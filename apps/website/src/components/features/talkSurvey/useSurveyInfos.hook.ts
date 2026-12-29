import { SurveyState } from '@repo/models';
import type { SurveyByConvention, SurveyPoll } from '@repo/models';

import { useResume } from 'src/hooks';

const defaultSurveyId = 'default';
const emptySurvey = {
  surveyId: null,
  surveyPoll: null,
  state: SurveyState.InProgress,
};

function getId(id?: string | string[]): string | null {
  if (!id) {
    return null;
  }
  if (Array.isArray(id)) {
    return getId(id[0]);
  }

  return id;
}

function getState(survey?: SurveyByConvention): SurveyState {
  if (!survey) {
    return SurveyState.Unknown;
  }

  const now = new Date();
  const startDate = new Date(survey.opensAt);
  const endDate = new Date(survey.closesAt);

  if (startDate > now) {
    return SurveyState.NotStarted;
  }

  if (endDate < now) {
    return SurveyState.Completed;
  }

  return SurveyState.InProgress;
}

export function useSurveyInfos(
  talkSubjectId?: string | string[],
  conventionId?: string | string[],
): {
  surveyId: string | null;
  surveyPoll: SurveyPoll | null;
  state: SurveyState;
} {
  const { talkSubjects } = useResume();

  const parsedTalkSubjectId = getId(talkSubjectId);
  if (parsedTalkSubjectId === null) {
    return emptySurvey;
  }

  const talkSubject = talkSubjects.get(parsedTalkSubjectId);
  if (!talkSubject) {
    return emptySurvey;
  }

  const { survey: surveyPoll } = talkSubject;

  if (!surveyPoll) {
    return emptySurvey;
  }
  const parsedConventionId = getId(conventionId);
  if (parsedConventionId === null) {
    return {
      surveyId: parsedConventionId,
      surveyPoll,
      state: SurveyState.InProgress,
    };
  }

  const survey = surveyPoll.surveys.find(({ name }) => name === parsedConventionId);

  return {
    surveyId: survey?.name ?? defaultSurveyId,
    surveyPoll,
    state: getState(survey),
  };
}
