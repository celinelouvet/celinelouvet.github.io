// Compares the PDFs the resume and slides generators wrote to their
// `_generated` folders with the references, page by page.
import fs from 'node:fs/promises';
import path from 'node:path';
import { argv } from 'node:process';
import { parseArgs } from 'node:util';

import { diff, isChanged } from './compare.ts';
import { pdfCheckName, renderPdfPages } from './pdf.ts';

const { values } = parseArgs({
  args: argv.slice(2),
  options: {
    update: { type: 'boolean', default: false },
    out: { type: 'string', default: '_generated' },
  },
  strict: true,
});

const toolsFolder = path.resolve('..');
const GENERATED_FOLDERS = [
  'resume-generator/_generated',
  'slides-generator/_generated',
];
const referencesFolder = path.resolve('references');
const outFolder = path.resolve(values.out);

async function generatedPdfs(): Promise<string[]> {
  const files: string[] = [];
  for (const folder of GENERATED_FOLDERS) {
    const entries = await fs.readdir(path.join(toolsFolder, folder), {
      recursive: true,
    });
    files.push(
      ...entries
        .filter((entry) => entry.endsWith('.pdf'))
        .map((entry) => `${folder}/${entry}`),
    );
  }
  return files.sort();
}

async function readReference(name: string): Promise<Buffer | null> {
  try {
    return await fs.readFile(path.join(referencesFolder, `${name}.png`));
  } catch {
    return null;
  }
}

async function referencePageCount(name: string): Promise<number> {
  const entries = await fs.readdir(referencesFolder).catch(() => []);
  return entries.filter((entry) => entry.startsWith(`${name}-p`)).length;
}

async function main(): Promise<number> {
  await fs.mkdir(referencesFolder, { recursive: true });
  await fs.mkdir(outFolder, { recursive: true });
  const changed: string[] = [];
  const files = await generatedPdfs();
  if (files.length === 0) {
    console.error('[PDF] No generated PDF found');
    return 1;
  }

  for (const file of files) {
    const name = pdfCheckName(file);
    const pages = await renderPdfPages(
      await fs.readFile(path.join(toolsFolder, file)),
    );
    if (values.update) {
      // Drop the pages of the previous reference, in case the PDF got shorter.
      for (const entry of await fs.readdir(referencesFolder)) {
        if (entry.startsWith(`${name}-p`)) {
          await fs.rm(path.join(referencesFolder, entry));
        }
      }
    } else {
      const expected = await referencePageCount(name);
      if (expected !== pages.length) {
        changed.push(`${name} (${expected} → ${pages.length} pages)`);
      }
    }
    for (const [index, png] of pages.entries()) {
      const pageName = `${name}-p${String(index + 1).padStart(3, '0')}`;
      await fs.writeFile(path.join(outFolder, `${pageName}.png`), png);
      if (values.update) {
        await fs.writeFile(path.join(referencesFolder, `${pageName}.png`), png);
        continue;
      }
      const reference = await readReference(pageName);
      if (!reference) {
        continue;
      }
      const { changedPixels, diffPng } = diff(reference, png);
      if (isChanged(changedPixels)) {
        changed.push(`${pageName} (${changedPixels} px)`);
        if (diffPng) {
          await fs.writeFile(
            path.join(outFolder, `${pageName}-diff.png`),
            diffPng,
          );
        }
      }
    }
  }

  const report = [
    '# PDF check',
    '',
    `PDFs: ${files.length}`,
    '',
    `## Changed PDF pages (${changed.length})`,
    '',
    ...changed.map((line) => `- ${line}`),
  ];
  const reportFile = path.join(outFolder, 'pdf-report.md');
  await fs.writeFile(reportFile, `${report.join('\n')}\n`);
  console.log(`[PDF] ${files.length} PDFs, ${changed.length} changed pages`, {
    report: reportFile,
  });
  return 0;
}

try {
  process.exit(await main());
} catch (error) {
  console.error('[PDF] PDF check failed', { error });
  process.exit(1);
}
