import type { OxlintOverride } from 'oxlint';

export const see = (topicAndId: string): string => `See docs/practices/${topicAndId}.md`;

const objectIntersection =
  'TSTypeAliasDeclaration:not([typeParameters]) > TSIntersectionType:not(:has(> TSTypeQuery))';
const propsWithChildrenOfLiteral =
  "TSTypeReference:matches([typeName.name='PropsWithChildren'], [typeName.right.name='PropsWithChildren']) > TSTypeParameterInstantiation > TSTypeLiteral";

const tsSyntaxRules = [
  {
    selector: "ExportSpecifier[exportKind='type']",
    message: `Export types with \`export type { X }\`. ${see('website/type-only-imports')}`,
  },
  {
    selector: `${objectIntersection} > TSTypeLiteral`,
    message: `Compose object types with \`interface X extends A {}\`. ${see('website/interface-for-object-types')}`,
  },
  {
    selector: `TSTypeAliasDeclaration > ${propsWithChildrenOfLiteral}, ${objectIntersection} > ${propsWithChildrenOfLiteral}`,
    message: `Declare props as \`interface XProps extends React.PropsWithChildren {}\`. ${see('website/interface-for-object-types')}`,
  },
  {
    selector:
      "TSInterfaceHeritage:matches([expression.name='PropsWithChildren'], [expression.property.name='PropsWithChildren']) > TSTypeParameterInstantiation > TSTypeLiteral",
    message: `Declare an interface's own fields in its body, not in \`extends\`. ${see('website/interface-for-object-types')}`,
  },
];

export const tsPracticesOverrides: OxlintOverride[] = [
  {
    files: ['**/*.{ts,tsx,mts}'],
    rules: {
      'import/no-default-export': 'error',
      'eslint-js/no-restricted-syntax': ['warn', ...tsSyntaxRules],
      'folder-interface/no-index-bypass': ['error', { aliases: { 'src/': 'src/' } }],
    },
  },
  {
    files: [
      '**/*.config.*',
      '**/.storybook/**',
      '**/*.stories.tsx',
      '**/slideDecks/**',
      '**/src/data/**',
      '**/src/locales/**',
      '**/src/App.tsx',
      '**/*.plugin.ts',
    ],
    rules: {
      'import/no-default-export': 'off',
    },
  },
  {
    files: [
      '**/*.stories.tsx',
      '**/*.test.{ts,tsx}',
      '**/fixtures*.{ts,tsx}',
      '**/*.fixtures.{ts,tsx}',
    ],
    rules: {
      'folder-interface/no-index-bypass': 'off',
    },
  },
];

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
    selector: 'VariableDeclarator[id.name=/^use[A-Z]/] > ArrowFunctionExpression.init',
    message: `Declare hooks with \`export function useX()\`. ${see('website/hook-function-declaration')}`,
  },
  {
    selector: "ObjectPattern > RestElement[argument.name='rest']",
    message: `Name rest props \`restProps\`. ${see('website/name-rest-props-rest-props')}`,
  },
  ...tsSyntaxRules,
  {
    selector: 'TSEnumDeclaration',
    message: `Use a string-literal union and a type guard instead of an enum. ${see('website/string-literal-unions-over-enums')}`,
  },
];

const refAsPropMessage = `Pass \`ref\` as a prop (React 19). ${see('website/core-component-shape')}`;

export const reactPracticesOverrides: OxlintOverride[] = [
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'eslint-js/no-restricted-syntax': ['warn', ...websiteSyntaxRules],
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
      'no-restricted-properties': [
        'error',
        { object: 'React', property: 'forwardRef', message: refAsPropMessage },
      ],
    },
  },
  {
    files: ['src/components/ui/**'],
    rules: {
      'no-restricted-properties': 'off',
    },
  },
];
