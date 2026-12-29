# Website

Applies to: `apps/website/src/{components,hooks,pages,theme,lib}/**`, `apps/website/src/App.tsx`. Slide decks have their own folder: `docs/practices/slide-decks/index.md`.

Read the practices relevant to your change.

| Practice                                                                                  | Rule                                                                                                                         |
| ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| [component-folder-layout](component-folder-layout.md)                                     | One camelCase folder per component: `Name.tsx`, `Name.recipe.ts` / `Name.slot-recipe.ts`, `Name.stories.tsx`, `index.ts`     |
| [core-components-by-category](core-components-by-category.md)                             | Group core components by category folder (disclosure, feedback, layout…)                                                     |
| [sub-components-in-parts-folder](sub-components-in-parts-folder.md)                       | Put sub-components in a `parts/` folder with its own barrel, not `components/`                                               |
| [export-recipes-from-component-index](export-recipes-from-component-index.md)             | A component's `index.ts` exports its `recipe` / `slotRecipe` map; barrels merge them up to the theme                         |
| [barrel-export-style](barrel-export-style.md)                                             | Leaf barrels `export { X } from './X'`; top-level barrels `export *`                                                         |
| [no-default-exports](no-default-exports.md)                                               | No default exports, except App, data, locale indexes, slides, story `meta` and oxlint plugins                                |
| [treat-chakra-ui-snippets-as-vendored](treat-chakra-ui-snippets-as-vendored.md)           | Don't restyle `components/ui/*` Chakra CLI snippets to house conventions                                                     |
| [core-component-forward-ref-shape](core-component-forward-ref-shape.md)                   | Core components: `React.forwardRef` named function, `restProps`, `useRecipe` / `useSlotRecipe`, `css={styles}`               |
| [name-rest-props-rest-props](name-rest-props-rest-props.md)                               | Name rest props `restProps`, never `rest`                                                                                    |
| [feature-component-named-function](feature-component-named-function.md)                   | Feature components: `export const X: React.FC<XProps> = function X(…)`                                                       |
| [split-container-and-inner-component](split-container-and-inner-component.md)             | Split a hook-using container `X` from a presentational `XInner`                                                              |
| [compound-components-attach-parts](compound-components-attach-parts.md)                   | Compound components spread the Chakra namespace and attach parts                                                             |
| [responsive-variants-in-breakpoint-folders](responsive-variants-in-breakpoint-folders.md) | Responsive variants in `aboveLg/`, `belowMd/`… folders, chosen with `useBreakpointValue`                                     |
| [forward-ref-props-interface](forward-ref-props-interface.md)                             | forwardRef props: `export interface XProps extends ChakraProps, React.PropsWithChildren<XVariantProps>`                      |
| [fc-props-local-type](fc-props-local-type.md)                                             | FC props: local `type XProps = {…}`                                                                                          |
| [satisfies-for-literal-data](satisfies-for-literal-data.md)                               | Use `satisfies` rather than annotations for literal data and configs                                                         |
| [string-literal-unions-over-enums](string-literal-unions-over-enums.md)                   | String-literal unions plus a type guard, not enums                                                                           |
| [type-only-imports](type-only-imports.md)                                                 | Types: top-level `import type { X }` / `export type { X }`, never an inline `type`                                           |
| [react-namespace-import](react-namespace-import.md)                                       | `import * as React from 'react'`; call `React.useState`, `React.lazy`…                                                       |
| [src-alias-imports](src-alias-imports.md)                                                 | `src/...` across modules, `./` within a module, no `../`                                                                     |
| [styles-in-recipes-for-core-components](styles-in-recipes-for-core-components.md)         | Core styles in recipe files; feature components use inline style props                                                       |
| [light-dark-brand-colors](light-dark-brand-colors.md)                                     | Colors as `{ base: 'brand.200', _dark: 'brand.800' }` on `brand.100`–`brand.900`                                             |
| [override-chakra-built-ins](override-chakra-built-ins.md)                                 | Customise Chakra built-ins in `components/core/override/<name>/`                                                             |
| [hook-file-naming](hook-file-naming.md)                                                   | Hook files `useX.hook.ts`; app-wide hooks in `hooks/`, a feature's hooks in that feature, re-exported by name from the index |
| [hook-function-declaration](hook-function-declaration.md)                                 | Declare hooks as `export function useX()`                                                                                    |
| [hooks-return-objects](hooks-return-objects.md)                                           | Hooks return objects (`{ log }`)                                                                                             |
| [hook-params-use-x-props](hook-params-use-x-props.md)                                     | Type hook object parameters `UseXProps`                                                                                      |
| [test-hooks-with-render-hook](test-hooks-with-render-hook.md)                             | Test hooks in `useX.hook.test.ts` next to the hook: jsdom per file, `renderHook`, `fetch` stubbed with `vi.stubGlobal`       |
| [call-api-through-use-api](call-api-through-use-api.md)                                   | Call the API only through `useApi()`; validate responses with `asX`                                                          |
| [lazy-load-pages](lazy-load-pages.md)                                                     | Lazy-load every page in `App.tsx` inside `<Suspense fallback={<Loading />}>`                                                 |
| [route-param-and-segment-casing](route-param-and-segment-casing.md)                       | Route params camelCase (`:talkSubjectId`), URL segments kebab-case (`print-notes`)                                           |
| [page-composition](page-composition.md)                                                   | Pages compose `<Header />` + `<PageContainer>` + feature content                                                             |
| [bare-page-component-names](bare-page-component-names.md)                                 | Page components have bare names; alias colliding feature imports                                                             |
