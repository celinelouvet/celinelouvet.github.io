import type { ChoiceValue, SurveyPoll, SurveyPollChoiceQuestion } from '@repo/models';
import * as React from 'react';

import { highwayToFailSurveyFr as survey } from 'src/data/talks/highwayToFail';

import { useSurveyResults } from './useSurveyResults.hook';

interface QuestionToShow {
  id: string;
  question: SurveyPollChoiceQuestion;
}

type DataNode = [string, string, number | string];

const questionsToShow = filterQuestionsToShow(survey.questions);

export function useSurveySankeyData(
  talkSubjectId?: string | string[],
  conventionId?: string | string[],
) {
  const { surveyPoll, loading, results, error } = useSurveyResults(talkSubjectId, conventionId);

  const hasFoundSurvey = surveyPoll !== null;
  const data = React.useMemo(
    () => buildSankeyData(hasFoundSurvey ? questionsToShow : [], results),
    [hasFoundSurvey, results],
  );

  return {
    hasFoundSurvey,
    title: hasFoundSurvey ? survey.title : '',
    loading,
    error,
    data,
  };
}

function buildSankeyData(
  questions: QuestionToShow[],
  results: Record<string, Record<ChoiceValue, number>>,
): DataNode[] {
  const links = questions.flatMap(({ id: sourceId, question }) => {
    const questionResults = results[sourceId] ?? ({} as Record<ChoiceValue, number>);

    return question.choices.map(
      (choice) =>
        [
          getSankey(sourceId),
          getSankey(choice.next),
          questionResults[choice.value],
        ] satisfies DataNode,
    );
  });
  return [['From', 'To', 'Weight'], ...links];
}

function filterQuestionsToShow(questions: SurveyPoll['questions']): QuestionToShow[] {
  return [...questions.entries()]
    .filter(([, question]) => question.type === 'choice')
    .map(([id, question]) => ({
      id,
      question: question as SurveyPollChoiceQuestion,
    }));
}

function getSankey(id: string): string {
  return survey.questions.get(id)?.sankey ?? id;
}
