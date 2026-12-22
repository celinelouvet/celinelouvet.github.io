// Slide decks are keyed in kebab-case (components/slideDecks/index.ts);
// talk subjects in snake_case (data/parts/talkSubjects.ts).
export const TALK_IDS = [
  'highway-to-fail',
  'choice-must-go-on',
  'permissions-mysteries',
];

// Only talk subjects with a survey have convention pages; the first convention of each survey.
const SURVEYS = [
  {
    talkSubjectId: 'highway_to_fail',
    deck: 'highway-to-fail',
    conventionId: 'lyoncraft_2024',
  },
];

export function websiteRoutes(): string[] {
  const routes = [
    '/',
    '/resume',
    '/resume/print/fr',
    '/resume/print/en',
    '/talks',
    '/slides',
  ];

  for (const talk of TALK_IDS) {
    for (const page of ['content', 'notes', 'print', 'print-notes']) {
      routes.push(`/slides/${talk}/${page}`);
    }
  }

  for (const { talkSubjectId, deck, conventionId } of SURVEYS) {
    routes.push(
      `/talks/${talkSubjectId}`,
      `/talks/${talkSubjectId}/${conventionId}`,
      `/talks/${talkSubjectId}/${conventionId}/results`,
      `/talks/${talkSubjectId}/${conventionId}/sankey`,
      `/slides/${deck}/results/${conventionId}`,
    );
  }

  return routes;
}

export const SEEDED_SURVEY_IDS = SURVEYS.map(
  ({ conventionId }) => conventionId,
);

export type Viewport = { width: number; height: number };

// Slide pages are laid out for the slide size the PDF generator prints at.
export function viewportFor(route: string): Viewport {
  return route.startsWith('/slides/')
    ? { width: 1600, height: 900 }
    : { width: 1280, height: 800 };
}
