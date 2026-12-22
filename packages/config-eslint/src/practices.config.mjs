//@ts-check

// Lint rules enforcing the practices in docs/practices/.
// Each rule's message points to the practice it enforces.

import tseslint from 'typescript-eslint';

// docs/practices/website/no-default-exports.md
export const tsPracticesConfig = tseslint.config(
  {
    files: ['**/*.{ts,tsx,mts}'],
    rules: {
      'import-x/no-default-export': 'error',
    },
  },
  {
    // Files where a framework or a convention requires a default export.
    files: [
      '**/*.config.*',
      '**/eslint.config.mjs',
      '**/.storybook/**',
      '**/*.stories.tsx',
      '**/slideDecks/**',
      '**/src/data/**',
      '**/src/locales/**',
      '**/src/App.tsx',
      '**/src/lib/i18n/config.ts',
    ],
    rules: {
      'import-x/no-default-export': 'off',
    },
  },
);

/** @param {string} topicAndId */
const see = (topicAndId) => `See docs/practices/${topicAndId}.md`;

const restSelector = {
  selector: "ObjectPattern > RestElement[argument.name='rest']",
  message: `Name rest props \`restProps\`. ${see('website/name-rest-props-rest-props')}`,
};

const websiteSyntaxRules = [
  {
    selector:
      "ImportDeclaration[source.value='react'][importKind!='type'] > ImportDefaultSpecifier",
    message: `Use \`import * as React from 'react'\`. ${see('website/react-namespace-import')}`,
  },
  {
    selector:
      "ImportDeclaration[source.value='react'][importKind!='type'] > ImportSpecifier[importKind!='type']",
    message: `Use \`import * as React from 'react'\` and \`React.x\`. ${see('website/react-namespace-import')}`,
  },
  {
    selector:
      "VariableDeclarator[id.typeAnnotation.typeAnnotation.typeName.right.name='FC'] > ArrowFunctionExpression.init",
    message: `Write \`React.FC\` components as named functions: \`= function X() {}\`. ${see('website/feature-component-named-function')}`,
  },
  {
    selector:
      "VariableDeclarator[id.typeAnnotation.typeAnnotation.typeName.name='FC'] > ArrowFunctionExpression.init",
    message: `Write \`FC\` components as named functions: \`= function X() {}\`. ${see('website/feature-component-named-function')}`,
  },
  {
    selector:
      'VariableDeclarator[id.name=/^use[A-Z]/] > ArrowFunctionExpression.init',
    message: `Declare hooks with \`export function useX()\`. ${see('website/hook-function-declaration')}`,
  },
  restSelector,
  {
    selector: 'TSEnumDeclaration',
    message: `Use a string-literal union and a type guard instead of an enum. ${see('website/string-literal-unions-over-enums')}`,
  },
];

export const reactPracticesConfig = tseslint.config(
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': ['warn', ...websiteSyntaxRules],
      'no-restricted-imports': [
        'warn',
        {
          patterns: [
            {
              regex: '(^|/)components/loading$',
              message: `Import \`Loading\` from 'src/components/features'. ${see('slide-decks/slide-loading-import')}`,
            },
            {
              regex: '^\\.\\./',
              message: `Use the \`src/...\` alias instead of \`../\`. ${see('website/src-alias-imports')}`,
            },
          ],
        },
      ],
    },
  },
  {
    // Vendored Chakra snippets keep their `rest` naming.
    // Flat config replaces rule options, so restate the other selectors.
    files: ['src/components/ui/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'warn',
        ...websiteSyntaxRules.filter((rule) => rule !== restSelector),
      ],
    },
  },
);
