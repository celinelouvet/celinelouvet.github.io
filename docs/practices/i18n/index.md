# i18n

Applies to: `apps/website/src/locales/**`, `apps/website/src/lib/i18n/**`, and any component calling `useTranslation`.

Read the practices relevant to your change.

| Practice                                                                        | Rule                                                                                                              |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| [use-translation-namespace-key-prefix](use-translation-namespace-key-prefix.md) | Translate with `useTranslation('<namespace>', { keyPrefix: '<section>' })`; one namespace per JSON file           |
| [locale-namespaces-in-both-languages](locale-namespaces-in-both-languages.md)   | Every namespace and key exists in both `locales/en` and `locales/fr`; each locale `index.ts` ends with `as const` |
| [i18n-key-casing](i18n-key-casing.md)                                           | Keys are nested camelCase; plurals `_one` / `_other`; enum-mirroring keys UPPERCASE                               |
| [i18n-date-format-keys](i18n-date-format-keys.md)                               | Store full date formats as `"date"` keys and pass `dateFormat={t('date')}`                                        |
| [i18n-constants-file](i18n-constants-file.md)                                   | i18n constants live in `lib/i18n/constants.ts`                                                                    |
| [i18n-language-code-casing](i18n-language-code-casing.md)                       | Lowercase (`'fr'`) for i18n/locale codes, uppercase (`'FR'`) for display data                                     |
