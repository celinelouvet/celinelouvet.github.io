// @vitest-environment jsdom

import { SurveyState } from '@repo/models';
import { act, cleanup, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { survey as highwayToFailSurvey } from 'src/data/talks/highwayToFail/survey.fr';

import { useSurveyPoll } from './useSurveyPoll.hook';
import type { SurveyAnswer } from './useSurveyPoll.hook';

const renderSurveyPoll = () => renderHook(() => useSurveyPoll('highway_to_fail', 'lyoncraft_2024'));

const renderSurveyPollFor = (conventionId?: string) =>
  renderHook((props) => useSurveyPoll('highway_to_fail', props.conventionId), {
    initialProps: { conventionId },
  });

const answersOf = (survey: Map<string, SurveyAnswer>) =>
  Object.fromEntries(
    [...survey.entries()].map(([id, { answer, shown }]) => [id, { answer, shown }]),
  );

afterEach(() => {
  cleanup();
});

describe('useSurveyPoll', () => {
  it('has no survey without a convention', () => {
    const { result } = renderHook(() => useSurveyPoll('highway_to_fail'));

    expect(result.current).toMatchObject({
      surveyId: null,
      surveyPoll: null,
      surveyState: SurveyState.Unknown,
      survey: new Map(),
    });
  });

  it('opens the convention survey on its first question', () => {
    const { result } = renderSurveyPoll();

    expect(result.current).toMatchObject({
      surveyId: 'lyoncraft_2024',
      surveyPoll: highwayToFailSurvey,
      surveyState: SurveyState.Completed,
    });
    expect(answersOf(result.current.survey)).toMatchObject({
      question1: { answer: null, shown: true },
      question2: { answer: null, shown: false },
      submit1: { answer: null, shown: false },
    });
  });

  it('shows the question a choice leads to', () => {
    const { result } = renderSurveyPoll();

    act(() => result.current.setAnswer('question1', 'yes'));

    expect(answersOf(result.current.survey)).toMatchObject({
      question1: { answer: 'yes', shown: true },
      question2: { answer: null, shown: true },
      submit1: { answer: null, shown: false },
    });
  });

  it('clears the answers that followed a changed choice', () => {
    const { result } = renderSurveyPoll();

    act(() => result.current.setAnswer('question1', 'yes'));
    act(() => result.current.setAnswer('question2', 'yes'));
    act(() => result.current.setAnswer('question1', 'no'));

    expect(answersOf(result.current.survey)).toMatchObject({
      question1: { answer: 'no', shown: true },
      question2: { answer: null, shown: false },
      question3: { answer: null, shown: false },
      submit1: { answer: null, shown: true },
    });
  });

  it('shows the question a text answer leads to', () => {
    const { result } = renderSurveyPoll();

    act(() => result.current.setAnswer('question1', 'yes'));
    act(() => result.current.setAnswer('question2', 'yes'));
    act(() => result.current.setAnswer('question3', 'no'));
    act(() => result.current.setAnswer('question4', 'Bad timing'));

    expect(answersOf(result.current.survey)).toMatchObject({
      question4: { answer: 'Bad timing', shown: true },
      submit3: { answer: null, shown: true },
    });
  });

  it('returns the answers along the answered path', () => {
    const { result } = renderSurveyPoll();

    act(() => result.current.setAnswer('question1', 'yes'));
    act(() => result.current.setAnswer('question2', 'no'));
    act(() => result.current.setAnswer('question5', 'no'));
    act(() => result.current.setAnswer('question6', 'No time'));

    let surveyResult: ReturnType<typeof result.current.getResults>;
    act(() => {
      surveyResult = result.current.getResults();
    });

    expect(surveyResult!).toEqual({
      surveyId: 'lyoncraft_2024',
      title: highwayToFailSurvey.title,
      values: {
        question1: 'yes',
        question2: 'no',
        question5: 'no',
        question6: 'No time',
      },
    });
  });

  it('opens the first question from the first render', () => {
    const renderedSurveys: Map<string, SurveyAnswer>[] = [];

    renderHook(() => {
      const { survey } = useSurveyPoll('highway_to_fail', 'lyoncraft_2024');
      renderedSurveys.push(survey);
    });

    expect(answersOf(renderedSurveys[0])).toMatchObject({
      question1: { answer: null, shown: true },
    });
  });

  it('restarts the survey when the convention changes', () => {
    const { result, rerender } = renderSurveyPollFor('lyoncraft_2024');
    act(() => result.current.setAnswer('question1', 'yes'));

    rerender({ conventionId: 'mixit_2025' });

    expect(result.current.surveyId).toBe('mixit_2025');
    expect(answersOf(result.current.survey)).toMatchObject({
      question1: { answer: null, shown: true },
      question2: { answer: null, shown: false },
    });
  });

  it('has no survey once the convention is gone', () => {
    const { result, rerender } = renderSurveyPollFor('lyoncraft_2024');

    rerender({ conventionId: undefined });

    expect(result.current).toMatchObject({
      surveyId: null,
      surveyPoll: null,
      surveyState: SurveyState.Unknown,
      survey: new Map(),
    });
  });
});
