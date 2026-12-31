# Website data

Applies to: `apps/website/src/data/**`, `**/fixtures*`. Talk data for slide decks: see also `docs/practices/slide-decks/`.

Read the practices relevant to your change.

| Practice                                                              | Rule                                                                                                 |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [data-types-in-models](data-types-in-models.md)                       | All website data types live in `data/models.ts`, composed with `extends`                             |
| [data-collections-snake-case-map](data-collections-snake-case-map.md) | Collections are `Map<string, X>` keyed by snake_case ids                                             |
| [localised-data-export-suffix](localised-data-export-suffix.md)       | Localised resume parts are suffixed `_fr` / `_en`; talk data is `<deck>TalkFr` / `<deck>SurveyFr`    |
| [data-dates-iso-strings](data-dates-iso-strings.md)                   | Dates are ISO strings                                                                                |
| [date-field-names-by-entity](date-field-names-by-entity.md)           | Date ranges are `Period` (`from`/`to`); conventions use `start`/`end`; talks and podcasts use `when` |
| [members-accept-undefined](../website/members-accept-undefined.md)    | Optional fields passed down as possibly-`undefined` props are `x?: T \| undefined` (`Period.to`)     |
| [fixtures-file-layout](fixtures-file-layout.md)                       | Fixtures go in `fixtures.ts`, or `fixtures/*.fixtures.ts` with a barrel                              |
