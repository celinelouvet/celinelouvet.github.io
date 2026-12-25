import {
  type SurveyPoll,
  type SurveyPollChoiceQuestion,
  type SurveyResult,
  asSurveyResults,
} from '@repo/models';
import * as React from 'react';

import { useSurveyInfos } from 'src/components/features/talkSurvey/useSurveyInfos.hook';
import { useApi } from 'src/hooks';

type ChoiceValue = 'yes' | 'no';
type ReducedResults = Record<string, Record<ChoiceValue, number>>;
type QuestionToShow = {
  id: string;
  question: SurveyPollChoiceQuestion;
};

export const filterQuestionsToShow = (
  questions: SurveyPoll['questions'],
): QuestionToShow[] =>
  [...questions.entries()]
    .filter(([, question]) => question.type === 'choice')
    .map(([id, question]) => ({
      id,
      question: question as SurveyPollChoiceQuestion,
    }));

const initiateResults = (questionsToShow: QuestionToShow[]) =>
  questionsToShow.reduce((acc: ReducedResults, { id }) => {
    acc[id] = { no: 0, yes: 0 };

    return acc;
  }, {} as ReducedResults);

const reduceResults = (
  results: SurveyResult[],
  questionsToShow: QuestionToShow[],
): ReducedResults => {
  const initialResults = initiateResults(questionsToShow);

  return results.reduce((acc: ReducedResults, result: SurveyResult) => {
    Object.entries(result.values).forEach(([id, value]) => {
      if (value === 'yes' || value === 'no') {
        const accQuestion = acc[id];
        const result = accQuestion[value];
        accQuestion[value] = result + 1;
      }
    });
    return acc;
  }, initialResults);
};

export function useSurveyResults(
  talkSubjectId?: string | string[],
  conventionId?: string | string[],
) {
  const { surveyId, surveyPoll } = useSurveyInfos(talkSubjectId, conventionId);
  const { get } = useApi();

  const [results, setResults] = React.useState<ReducedResults>({});
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(false);

  const [requestedSurvey, setRequestedSurvey] = React.useState({
    surveyId,
    surveyPoll,
  });
  if (
    surveyId !== requestedSurvey.surveyId ||
    surveyPoll !== requestedSurvey.surveyPoll
  ) {
    setRequestedSurvey({ surveyId, surveyPoll });
    setResults({});
    setLoading(true);
    setError(false);
  }

  React.useEffect(() => {
    if (surveyPoll === null) {
      return;
    }

    let isSurveyStillRequested = true;
    const questionsToShow = filterQuestionsToShow(surveyPoll.questions);
    const path = surveyId !== null ? `/survey/${surveyId}` : '/survey';

    get(path)
      .then((res) => res.json())
      .then((data) => {
        if (!isSurveyStillRequested) {
          return;
        }
        const allSurveyResults = asSurveyResults(data);
        setResults(reduceResults(allSurveyResults, questionsToShow));
        setLoading(false);
      })
      .catch(() => {
        if (isSurveyStillRequested) {
          setError(true);
        }
      });

    return () => {
      isSurveyStillRequested = false;
    };
  }, [get, surveyId, surveyPoll]);

  return { surveyPoll, results, loading, error };
}
