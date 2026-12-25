import {
  type SurveyPoll,
  type SurveyPollQuestion,
  type SurveyResult,
  SurveyState,
} from '@repo/models';
import * as React from 'react';

import { useSurveyInfos } from './useSurveyInfos.hook';

type AnswerValue = 'yes' | 'no' | string;
export type SurveyAnswer = {
  question: SurveyPollQuestion;
  answer: AnswerValue | null;
  shown: boolean;
};
type SurveyAnswers = Map<string, SurveyAnswer>;

function buildInitialAnswers(surveyPoll: SurveyPoll | null): SurveyAnswers {
  if (surveyPoll === null) {
    return new Map();
  }
  return new Map(
    [...surveyPoll.questions.entries()].map(([key, question]) => [
      key,
      { question, answer: null, shown: key === 'question1' },
    ]),
  );
}

function getNextQuestionId(
  answers: SurveyAnswers,
  questionId: string,
  value: AnswerValue | null,
): string | null {
  const questionState = answers.get(questionId);
  if (!questionState) {
    return null;
  }

  const { question } = questionState;
  if (question.type === 'text') {
    return question.next;
  }
  if (question.type === 'choice') {
    const choice = question.choices.find((c) => c.value === value);
    return choice ? choice.next : null;
  }
  return null;
}

function clearAnswerAndFollowingOnes(
  answers: SurveyAnswers,
  questionId: string | null,
) {
  let currentQuestionId = questionId;
  while (currentQuestionId !== null) {
    const questionState = answers.get(currentQuestionId);
    if (!questionState) {
      return;
    }

    const nextQuestionId = getNextQuestionId(
      answers,
      currentQuestionId,
      questionState.answer,
    );
    answers.set(currentQuestionId, {
      question: questionState.question,
      answer: null,
      shown: false,
    });
    currentQuestionId = nextQuestionId;
  }
}

function answerAndShowNextQuestion(
  answers: SurveyAnswers,
  questionId: string,
  value: AnswerValue | null,
) {
  const questionState = answers.get(questionId);
  if (!questionState) {
    return;
  }

  const { question } = questionState;
  if (question.type === 'choice') {
    question.choices.forEach((choice) => {
      const nextQuestionState = answers.get(choice.next);
      if (nextQuestionState) {
        answers.set(choice.next, {
          ...nextQuestionState,
          shown: choice.value === value,
        });
      }
    });
  }
  if (question.type === 'text') {
    const nextQuestionState = answers.get(question.next);
    if (nextQuestionState) {
      answers.set(question.next, { ...nextQuestionState, shown: true });
    }
  }

  answers.set(questionId, { ...questionState, answer: value, shown: true });
}

function collectAnsweredPath(answers: SurveyAnswers): Map<string, AnswerValue> {
  const collected = new Map<string, AnswerValue>();
  let currentQuestionId: string | null = 'question1';
  while (currentQuestionId !== null) {
    const questionState = answers.get(currentQuestionId);
    if (
      !questionState ||
      questionState.answer === null ||
      questionState.question.type === 'submit'
    ) {
      break;
    }

    collected.set(currentQuestionId, questionState.answer);
    currentQuestionId = getNextQuestionId(
      answers,
      currentQuestionId,
      questionState.answer,
    );
  }
  return collected;
}

export function useSurveyPoll(
  talkSubjectId?: string | string[],
  conventionId?: string | string[],
) {
  const surveyInfos = useSurveyInfos(talkSubjectId, conventionId);
  const hasSurvey =
    surveyInfos.surveyId !== null && surveyInfos.surveyPoll !== null;
  const surveyId = hasSurvey ? surveyInfos.surveyId : null;
  const surveyPoll = hasSurvey ? surveyInfos.surveyPoll : null;
  const surveyState = hasSurvey ? surveyInfos.state : SurveyState.Unknown;

  const [answeredSurvey, setAnsweredSurvey] = React.useState({
    surveyId,
    surveyPoll,
  });
  const [survey, setSurvey] = React.useState(() =>
    buildInitialAnswers(surveyPoll),
  );
  if (
    surveyId !== answeredSurvey.surveyId ||
    surveyPoll !== answeredSurvey.surveyPoll
  ) {
    setAnsweredSurvey({ surveyId, surveyPoll });
    setSurvey(buildInitialAnswers(surveyPoll));
  }

  const [results, setResults] = React.useState<Map<string, AnswerValue>>(
    new Map(),
  );

  const setAnswer = React.useCallback(
    (questionId: string | null, value: AnswerValue | null) => {
      if (questionId === null) {
        return;
      }
      const questionState = survey.get(questionId);
      if (!questionState) {
        return;
      }

      const answers = new Map(survey);
      if (
        value !== questionState.answer &&
        (questionState.answer !== null || questionState.shown)
      ) {
        clearAnswerAndFollowingOnes(answers, questionId);
      }
      answerAndShowNextQuestion(answers, questionId, value);
      setSurvey(answers);
    },
    [survey],
  );

  const getResults = React.useCallback(() => {
    if (surveyId === null || surveyPoll === null) {
      return;
    }
    const allResults = new Map([...results, ...collectAnsweredPath(survey)]);
    setResults(allResults);

    return {
      surveyId,
      title: surveyPoll.title,
      values: Object.fromEntries(allResults.entries()),
    } satisfies SurveyResult;
  }, [surveyId, surveyPoll, survey, results]);

  return {
    surveyId,
    surveyPoll,
    surveyState,
    survey,
    setAnswer,
    getResults,
  };
}
