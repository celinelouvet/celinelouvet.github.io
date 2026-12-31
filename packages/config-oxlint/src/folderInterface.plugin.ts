import { existsSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';

import { see } from './practices.config.ts';

interface SourceLiteral {
  type: string;
  value?: unknown;
  range: [number, number];
}
interface NodeWithSource {
  source?: SourceLiteral | null;
}
interface NoIndexBypassOptions {
  aliases?: Record<string, string>;
}
interface RuleContext {
  filename: string;
  options: readonly NoIndexBypassOptions[];
  report: (diagnostic: { node: SourceLiteral; message: string }) => void;
}

const INDEX_FILE = /^index(\.tsx?)?$/;

const packageRoots = new Map<string, string>();

const findPackageRoot = (dir: string): string => {
  const cached = packageRoots.get(dir);
  if (cached) return cached;
  const parent = dirname(dir);
  const root =
    existsSync(join(dir, 'package.json')) || parent === dir ? dir : findPackageRoot(parent);
  packageRoots.set(dir, root);
  return root;
};

const isInside = (path: string, dir: string) => path.startsWith(`${dir}${sep}`);

const hasIndex = (dir: string) =>
  existsSync(join(dir, 'index.ts')) || existsSync(join(dir, 'index.tsx'));

const isDirectory = (path: string) => existsSync(path) && statSync(path).isDirectory();

const resolveTarget = (
  specifier: string,
  importer: string,
  root: string,
  aliases: Record<string, string>,
) => {
  const path = specifier.split('?')[0] ?? specifier;
  if (path.startsWith('.')) return resolve(dirname(importer), path);
  const alias = Object.entries(aliases).find(([prefix]) => path.startsWith(prefix));
  return alias ? join(root, alias[1], path.slice(alias[0].length)) : undefined;
};

const findBypassedFolder = (target: string, importer: string, root: string) => {
  if (isDirectory(target) || INDEX_FILE.test(basename(target))) return undefined;
  for (let dir = dirname(target); dir === root || isInside(dir, root); dir = dirname(dir)) {
    if (hasIndex(dir)) return isInside(importer, dir) ? undefined : dir;
  }
  return undefined;
};

const noIndexBypass = {
  meta: {
    type: 'problem',
    docs: { description: 'Import a folder through its index.ts, not its files' },
    schema: [
      {
        type: 'object',
        properties: { aliases: { type: 'object', additionalProperties: { type: 'string' } } },
        additionalProperties: false,
      },
    ],
  },
  create(context: RuleContext) {
    const importer = resolve(context.filename);
    const root = findPackageRoot(dirname(importer));
    const aliases = context.options[0]?.aliases ?? {};

    const check = (source?: SourceLiteral | null) => {
      if (source?.type !== 'Literal' || typeof source.value !== 'string') return;
      const target = resolveTarget(source.value, importer, root, aliases);
      const folder = target && findBypassedFolder(target, importer, root);
      if (!folder) return;
      context.report({
        node: source,
        message: `'${source.value}' reaches past the index of ${relative(root, folder)}: import from the folder. ${see('naming/index-barrel-in-every-folder')}`,
      });
    };

    return {
      ImportDeclaration: (node: NodeWithSource) => check(node.source),
      ExportAllDeclaration: (node: NodeWithSource) => check(node.source),
      ExportNamedDeclaration: (node: NodeWithSource) => check(node.source),
      ImportExpression: (node: NodeWithSource) => check(node.source),
    };
  },
};

const folderInterfacePlugin = {
  meta: { name: 'folder-interface' },
  rules: { 'no-index-bypass': noIndexBypass },
};

export default folderInterfacePlugin;
