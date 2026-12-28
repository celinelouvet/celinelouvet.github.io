import { execFile } from 'node:child_process';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

export const websiteDir = resolve(dirname(fileURLToPath(import.meta.url)), '../../../apps/website');

interface Diagnostic {
  code: string;
  severity: string;
  message: string;
  help?: string;
}

export interface Message {
  ruleId: string;
  severity: string;
  message: string;
}

const runOxlint = async (relPath: string): Promise<string> => {
  try {
    const { stdout } = await promisify(execFile)(
      'pnpm',
      ['exec', 'oxlint', '--type-aware', '--format', 'json', relPath],
      { cwd: websiteDir },
    );
    return stdout;
  } catch (error) {
    const { stdout } = error as { stdout?: string };
    if (!stdout) throw error;
    return stdout;
  }
};

export const lintFixture = async (relPath: string, code: string): Promise<Message[]> => {
  const fixtureFolder = `__fx${process.pid}__`;
  const processRelPath = relPath.replace('/__fx__', `/${fixtureFolder}`);
  const filePath = join(websiteDir, processRelPath);
  const fixtureDir = join(websiteDir, relPath.split('/__fx__')[0] ?? '', fixtureFolder);
  await mkdir(dirname(filePath), { recursive: true });
  try {
    await writeFile(filePath, code);
    const { diagnostics } = JSON.parse(await runOxlint(processRelPath)) as {
      diagnostics: Diagnostic[];
    };
    return diagnostics.map((d) => ({
      ruleId: d.code,
      severity: d.severity,
      message: `${d.message} ${d.help ?? ''}`,
    }));
  } finally {
    await rm(relPath.includes('/__fx__') ? fixtureDir : filePath, {
      recursive: true,
      force: true,
    });
  }
};
