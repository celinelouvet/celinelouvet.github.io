import fs from 'node:fs/promises';
import path from 'node:path';
import { argv } from 'node:process';
import { parseArgs } from 'node:util';
import { launch } from 'puppeteer';

import { type CaptureResult, type ColorScheme, capture } from './capture.ts';
import { diff, isChanged } from './compare.ts';
import { newErrors } from './errors.ts';
import { type Viewport, viewportFor, websiteRoutes } from './routes.ts';
import { storyIds } from './stories.ts';
import { withTimeout } from './timeout.ts';

const { values } = parseArgs({
  args: argv.slice(2),
  options: {
    baseUrl: { type: 'string', default: 'http://localhost:4173' },
    storybookUrl: { type: 'string', default: 'http://localhost:6007' },
    update: { type: 'boolean', default: false },
    out: { type: 'string', default: '_generated' },
  },
  strict: true,
});

const referencesFolder = path.resolve('references');
const outFolder = path.resolve(values.out);
const CONCURRENCY = 4;
const CAPTURE_TIMEOUT_MS = 3 * 60 * 1000;

type Job = {
  name: string;
  url: string;
  scheme: ColorScheme;
  viewport?: Viewport;
};

const slug = (route: string) =>
  route.replace(/^\//, '').replace(/[^a-zA-Z0-9_-]+/g, '-') || 'home';

async function jobs(): Promise<Job[]> {
  const routeJobs = websiteRoutes().flatMap((route) =>
    (['light', 'dark'] as const).map((scheme) => ({
      name: `route-${slug(route)}-${scheme}`,
      url: `${values.baseUrl}${route}`,
      scheme,
      viewport: viewportFor(route),
    })),
  );
  const stories = await storyIds(values.storybookUrl);
  const storyJobs = stories.map((id) => ({
    name: `story-${id}`,
    url: `${values.storybookUrl}/iframe.html?id=${id}&viewMode=story`,
    scheme: 'light' as const,
  }));
  return [...routeJobs, ...storyJobs];
}

async function readReference(name: string): Promise<Buffer | null> {
  try {
    return await fs.readFile(path.join(referencesFolder, `${name}.png`));
  } catch {
    return null;
  }
}

const knownErrorsFile = path.join(referencesFolder, 'errors.json');

// Errors already present when references were taken; only new ones fail the check.
async function readKnownErrors(): Promise<Record<string, string[]> | null> {
  try {
    const content = await fs.readFile(knownErrorsFile, 'utf8');
    return JSON.parse(content) as Record<string, string[]>;
  } catch {
    return null;
  }
}

async function main(): Promise<number> {
  await fs.rm(outFolder, { recursive: true, force: true });
  await fs.mkdir(outFolder, { recursive: true });
  await fs.mkdir(referencesFolder, { recursive: true });

  const queue = await jobs();
  console.log(`[CHECK] Capturing ${queue.length} pages`, {
    update: values.update,
  });

  const browser = await launch({ headless: true });
  const results: (Omit<CaptureResult, 'png'> & { png: Buffer | null })[] = [];
  try {
    // The Storybook dev server compiles on first request: warm it up, discard the result.
    const firstStory = queue.find(({ name }) => name.startsWith('story-'));
    if (firstStory) {
      await withTimeout(
        capture(browser, firstStory.url, firstStory.name, 'light'),
        CAPTURE_TIMEOUT_MS,
        firstStory.name,
      ).catch(() => null);
    }
    const workers = Array.from({ length: CONCURRENCY }, async () => {
      for (let job = queue.shift(); job; job = queue.shift()) {
        try {
          results.push(
            await withTimeout(
              capture(browser, job.url, job.name, job.scheme, job.viewport),
              CAPTURE_TIMEOUT_MS,
              job.name,
            ),
          );
        } catch (error) {
          results.push({
            name: job.name,
            errors: [`capture failed: ${String(error)}`],
            png: null,
          });
        }
      }
    });
    await Promise.all(workers);
  } finally {
    await browser.close();
  }

  results.sort((a, b) => a.name.localeCompare(b.name));
  const report: string[] = ['# Visual check', ''];
  const pagesWithErrors = results.filter(({ errors }) => errors.length > 0);
  if (values.update) {
    const known = Object.fromEntries(
      results.map(({ name, errors }) => [name, errors]),
    );
    await fs.writeFile(knownErrorsFile, `${JSON.stringify(known, null, 2)}\n`);
  }
  const knownErrors = await readKnownErrors();
  const withErrors = results
    .map(({ name, errors }) => ({
      name,
      errors: newErrors(knownErrors ? (knownErrors[name] ?? []) : null, errors),
    }))
    .filter(({ errors }) => errors.length > 0);
  const changed: string[] = [];

  for (const { name, png } of results) {
    if (!png) {
      continue;
    }
    await fs.writeFile(path.join(outFolder, `${name}.png`), png);
    if (values.update) {
      await fs.writeFile(path.join(referencesFolder, `${name}.png`), png);
      continue;
    }
    const reference = await readReference(name);
    if (!reference) {
      changed.push(`${name} (no reference)`);
      continue;
    }
    const { changedPixels, diffPng } = diff(reference, png);
    if (isChanged(changedPixels)) {
      changed.push(`${name} (${changedPixels} px)`);
      if (diffPng) {
        await fs.writeFile(path.join(outFolder, `${name}-diff.png`), diffPng);
      }
    }
  }

  report.push(
    `Captured: ${results.length}`,
    `Pages with errors, known ones included: ${pagesWithErrors.length}`,
    '',
    `## New errors (${withErrors.length})`,
    '',
  );
  for (const { name, errors } of withErrors) {
    report.push(`- ${name}`, ...errors.map((error) => `  - ${error}`));
  }
  report.push(
    '',
    `## Changed images (${changed.length})`,
    '',
    ...changed.map((line) => `- ${line}`),
  );
  await fs.writeFile(
    path.join(outFolder, 'report.md'),
    `${report.join('\n')}\n`,
  );

  console.log(
    `[CHECK] ${withErrors.length} pages with new errors, ${changed.length} changed images`,
    {
      report: path.join(outFolder, 'report.md'),
    },
  );
  return withErrors.length > 0 ? 1 : 0;
}

try {
  process.exit(await main());
} catch (error) {
  console.error('[CHECK] Visual check failed', { error });
  process.exit(1);
}
