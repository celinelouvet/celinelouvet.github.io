import { execFile } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

export const websiteDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../../apps/website');
const fixtureFolder = `__fx${process.pid}__`;

export const apiDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../../apps/api');

interface Diagnostic {
  code: string;
  filename: string;
  severity: string;
  message: string;
  help?: string;
}

export interface Message {
  filename: string;
  ruleId: string;
  severity: string;
  message: string;
}

const runOxlint = async (
  relPath: string,
  extraArgs: string[] = [],
  packageDir = websiteDir,
): Promise<string> => {
  try {
    const { stdout } = await promisify(execFile)(
      'pnpm',
      ['exec', 'oxlint', '--type-aware', '--format', 'json', ...extraArgs, relPath],
      { cwd: packageDir },
    );
    return stdout;
  } catch (error) {
    const { stdout } = error as { stdout?: string };
    if (!stdout) throw error;
    return stdout;
  }
};

const withFixture = async <T>(
  relPath: string,
  code: string,
  run: (processRelPath: string, filePath: string) => Promise<T>,
): Promise<T> => {
  const processRelPath = relPath.replace('/__fx__', `/${fixtureFolder}`);
  const filePath = join(websiteDir, processRelPath);
  const fixtureDir = join(websiteDir, relPath.split('/__fx__')[0] ?? '', fixtureFolder);
  await mkdir(dirname(filePath), { recursive: true });
  try {
    await writeFile(filePath, code);
    return await run(processRelPath, filePath);
  } finally {
    await rm(relPath.includes('/__fx__') ? fixtureDir : filePath, {
      recursive: true,
      force: true,
    });
  }
};

export const lintFixture = async (relPath: string, code: string): Promise<Message[]> =>
  withFixture(relPath, code, async (processRelPath) => {
    const { diagnostics } = JSON.parse(await runOxlint(processRelPath)) as {
      diagnostics: Diagnostic[];
    };
    return diagnostics.map((d) => ({
      filename: d.filename,
      ruleId: d.code,
      severity: d.severity,
      message: `${d.message} ${d.help ?? ''}`,
    }));
  });

export const fixFixture = async (relPath: string, code: string): Promise<string> =>
  withFixture(relPath, code, async (processRelPath, filePath) => {
    await runOxlint(processRelPath, ['--fix']);
    return readFile(filePath, 'utf8');
  });

export const lintFixtureFiles = async (
  files: Record<string, string>,
  packageDir = websiteDir,
): Promise<Message[]> => {
  const fixtureDir = join(packageDir, 'src', fixtureFolder);
  try {
    for (const [relPath, code] of Object.entries(files)) {
      const filePath = join(fixtureDir, relPath);
      await mkdir(dirname(filePath), { recursive: true });
      await writeFile(filePath, code.replaceAll('__fx__', fixtureFolder));
    }
    const { diagnostics } = JSON.parse(
      await runOxlint(join('src', fixtureFolder), [], packageDir),
    ) as { diagnostics: Diagnostic[] };
    return diagnostics.map((d) => ({
      filename: d.filename.replace(`src/${fixtureFolder}/`, ''),
      ruleId: d.code,
      severity: d.severity,
      message: d.message.replaceAll(fixtureFolder, '__fx__'),
    }));
  } finally {
    await rm(fixtureDir, { recursive: true, force: true });
  }
};
