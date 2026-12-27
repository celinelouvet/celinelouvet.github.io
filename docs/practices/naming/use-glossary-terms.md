---
id: use-glossary-terms
title: Use the glossary terms
stage: standard
applies_to: [typescript, json]
file_patterns: ["apps/**/*.ts", "apps/**/*.tsx", "packages/**/*.ts", "tools/**/*.ts", "apps/website/src/locales/**/*.json"]
created: 2026-12-22
enforcement: review
lint: none
paths:
  - "apps/**/*.ts"
  - "apps/**/*.tsx"
  - "packages/**/*.ts"
  - "tools/**/*.ts"
  - "apps/website/src/locales/**/*.json"
---

# Use the glossary terms

## Rule

Name domain concepts with the terms in the first column of this table; avoid the ones in the last column.

| Term                                       | Meaning                                                                                | Avoid                        |
| ------------------------------------------ | -------------------------------------------------------------------------------------- | ---------------------------- |
| Talk subject (`talkSubjectId`)             | The reusable topic of a talk; its id is the deck key and the slides route param        | "subject" alone, `talkId`    |
| Talk                                       | One delivery of a talk subject at a convention (`subjectId` + `conventionId` + `when`) |                              |
| Convention (`conventionId`)                | The event (conference, meetup) where a talk is given                                   | "event"                      |
| Slide deck                                 | `Slide[]` + metadata for a talk subject                                                |                              |
| Section                                    | Folder of slides opening with a title slide                                            |                              |
| Slide                                      | `{ content, note }`                                                                    |                              |
| Content / Note                             | What the audience sees / speaker notes                                                 |                              |
| View                                       | Render mode: `content`, `notes`, `print`, `printNotes`                                 |                              |
| Survey                                     | Audience questionnaire for a talk, per convention                                      | "poll"                       |
| Survey result                              | One submission (`surveyId`, `title`, `values`)                                         |                              |
| Version (`VERSION_NAME`)                   | Deployed branch name that partitions Datastore data                                    |                              |
| Tracking                                   | Analytics log entry sent from the browser                                              |                              |
| Resume                                     | The whole CV data object                                                               | "CV" (except UI copy)        |
| Experience / Role / Task / Project / Stack | CV job entries and their parts                                                         | "technos"                    |
| Volunteering                               | Association roles                                                                      |                              |
| Podcast                                    | Interview appearance                                                                   | "Interviews" (UI label only) |
| Biography / Description / Summary          | Three distinct text blocks                                                             |                              |
| Period (`from` / `to`)                     | Date range; conventions use `start`/`end`, talks and podcasts `when`                   |                              |
| coming / toCome / alreadyDone              | Upcoming vs past items                                                                 |                              |

## Rationale

Each concept had several synonyms in the code ("subject", `talkId`, "poll", "event"). One term per concept keeps identifiers, data and docs searchable and stops two names drifting into two meanings.

## Examples

### Bad

```tsx
// apps/website/src/components/features/slides/Presenter.tsx (older)
talkId: string;
onClick: (talkId: string, withNotes: boolean) => void;
```

### Good

```tsx
// apps/website/src/pages/Talk.tsx
const { talkSubjectId } = useParams();
// …
<TalkContent resume={resume} talkSubjectId={talkSubjectId} />
```

## Enforcement

### Automated

- Linter rule: `none`: no lint rule checks domain vocabulary

### AI Review Instructions

When reviewing a PR that touches files matching `apps/**/*.ts` or `apps/**/*.tsx` or `packages/**/*.ts` or `tools/**/*.ts` or `apps/website/src/locales/**/*.json`, check for:

- [ ] A new identifier, type, route param or data field using a term from the Avoid column (`talkId`, `subject` alone, `event`, `poll`, `cv`, `technos`)
- [ ] A new identifier giving a glossary concept another name (e.g. `deck` for a slide deck id, `talk` for a talk subject)
- [ ] "CV" and "Interviews" are fine in UI copy (i18n values)
- [ ] Do not flag existing names untouched by the PR (`SurveyPoll`, `TalkSurveyPoll`, `Presenter.tsx` `talkId`, `Stack.technos`)

Flag any violations with a reference to this practice and a suggestion for how to fix it.

## Stage History

| Stage    | Date       | Notes               |
| -------- | ---------- | ------------------- |
| Standard | 2026-12-22 | Extracted from code |
