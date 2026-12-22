# Naming

Applies to: every new or renamed file, folder, exported identifier, key or id.

Read the practices relevant to your change.

| Practice | Rule |
|---|---|
| [camel-case-folder-names](camel-case-folder-names.md) | Folders are camelCase (`pageContainer`, `surveyResults`); vendored `components/ui` stays kebab-case |
| [file-name-casing](file-name-casing.md) | Component files PascalCase; other modules camelCase; API operation files a camelCase verb; model files the PascalCase type name |
| [file-name-suffixes](file-name-suffixes.md) | Mark file roles with `.recipe.ts`, `.slot-recipe.ts`, `.override.tsx`, `.stories.tsx`, `.hook.ts`, `.config.ts`, `.fixtures.ts`, `.component.tsx`, `data.<lang>.ts`, `talk.fr.ts` |
| [index-barrel-in-every-folder](index-barrel-in-every-folder.md) | Every folder exposes an `index.ts` barrel |
| [slide-file-name-pattern](slide-file-name-pattern.md) | Slide files are `<Section><n>.tsx`, with a letter only for reveal steps; the section title slide is `Title.tsx` |
| [ordered-folder-number-prefix](ordered-folder-number-prefix.md) | Ordered sub-folders are number-prefixed: `1_mvpVersion`, `2_finalVersion` |
| [breakpoint-names](breakpoint-names.md) | Breakpoint folders and suffixes are `aboveLg`, `belowLg`, `belowMd`, `betweenMdAndLg`, `print` |
| [component-identifier-names](component-identifier-names.md) | Components are PascalCase named exports; presentational split `XInner`; Chakra imports aliased `ChakraX`; layouts `SlideContent<Layout>`; views `SlideDeckFor<View>` |
| [part-component-name-suffixes](part-component-name-suffixes.md) | Name parts with `*Details`, `*Header`, `*Content`, `*Text`, `*Picture`, `*Link`, `*List` |
| [type-name-suffixes](type-name-suffixes.md) | Types are `XProps`, `XVariantProps`, `XParts`, `UseXProps`, `XInput` (inputs), `RawX` (untyped DB rows) |
| [recipe-variable-names](recipe-variable-names.md) | Recipes are `xRecipe` / `xSlotRecipe` |
| [zod-schema-and-validator-names](zod-schema-and-validator-names.md) | zod schemas are camelCase `xSchema` with `type X = z.infer<typeof xSchema>`; validators are `asX` |
| [verb-entity-function-names](verb-entity-function-names.md) | Functions are `verb + Entity [+ ByX]` (`listSurveyResultsBySurveyId`); factories `createX` |
| [screaming-case-only-for-config](screaming-case-only-for-config.md) | SCREAMING_CASE only for config/env-like values (`DEFAULT_NAMESPACE`, `KIND`); camelCase otherwise |
| [boolean-name-prefixes](boolean-name-prefixes.md) | No `is` prefix for data fields (`coming`, `availableForCfp`); `is` prefix for guards and functions (`isColorMode()`, `isBrowser`) |
| [enum-naming-style](enum-naming-style.md) | Enums only in `@repo/models`, PascalCase members with matching string values; the website uses string-literal unions |
| [repo-package-naming](repo-package-naming.md) | Packages and tools are named `@repo/<name>`; apps have bare names |
| [id-casing-by-place](id-casing-by-place.md) | Data ids snake_case; deck keys and URL segments kebab-case; route params camelCase |
| [localised-export-names](localised-export-names.md) | `_fr` / `_en` for resume data parts (`experiences_fr`); `<deck>TalkFr` / `<deck>SurveyFr` for talk data |
| [i18n-key-naming](i18n-key-naming.md) | i18n keys are nested camelCase, with `_one` / `_other` plurals and UPPERCASE enum-mirroring keys |
| [language-code-casing](language-code-casing.md) | Lowercase for i18n/locale codes (`'fr'`), uppercase for display data (`'FR'`) |
| [env-globals-and-kinds-casing](env-globals-and-kinds-casing.md) | Env vars UPPER_SNAKE; client globals `__X__`; Datastore kinds PascalCase (`SurveyResults`, `Tracking`) |
| [dotted-semantic-tokens](dotted-semantic-tokens.md) | Semantic theme tokens are dotted (`summary.space`, `picture.size.half`) |
| [use-glossary-terms](use-glossary-terms.md) | Name domain concepts with the glossary terms (first column); avoid the synonyms in the last column |
