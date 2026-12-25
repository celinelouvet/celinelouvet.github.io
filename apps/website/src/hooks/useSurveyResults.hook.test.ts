// @vitest-environment jsdom

import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { survey as highwayToFailSurvey } from 'src/data/talks/highwayToFail/survey.fr';

import { useSurveyResults } from './useSurveyResults.hook';

const surveyResults = [
  {
    surveyId: 'lyoncraft_2024',
    title: highwayToFailSurvey.title,
    values: { question1: 'yes', question2: 'no', question6: 'No time' },
  },
  {
    surveyId: 'lyoncraft_2024',
    title: highwayToFailSurvey.title,
    values: { question1: 'no' },
  },
];

const mixitResults = [
  {
    surveyId: 'mixit_2025',
    title: highwayToFailSurvey.title,
    values: { question1: 'yes' },
  },
];

const respondWith = (body: unknown) =>
  vi.fn(async () => new Response(JSON.stringify(body)));

type PendingResponse = {
  resolve: (response: Response) => void;
  reject: (error: Error) => void;
};

function fetchAnsweredOnDemand() {
  const pendingResponses = new Map<string, PendingResponse>();
  const fetch = vi.fn(
    (url: string) =>
      new Promise<Response>((resolve, reject) => {
        pendingResponses.set(new URL(url).pathname, { resolve, reject });
      }),
  );
  const respond = (path: string, body: unknown) =>
    act(async () => {
      pendingResponses.get(path)?.resolve(new Response(JSON.stringify(body)));
    });
  const fail = (path: string) =>
    act(async () => {
      pendingResponses.get(path)?.reject(new Error('Network error'));
    });
  return { fetch, respond, fail };
}

function renderSurveyResults(conventionId: string) {
  return renderHook(
    (props) => useSurveyResults('highway_to_fail', props.conventionId),
    { initialProps: { conventionId } },
  );
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('useSurveyResults', () => {
  it('counts the yes and no answers of every choice question', async () => {
    vi.stubGlobal('fetch', respondWith(surveyResults));

    const { result } = renderHook(() =>
      useSurveyResults('highway_to_fail', 'lyoncraft_2024'),
    );

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current).toEqual({
      surveyPoll: highwayToFailSurvey,
      loading: false,
      error: false,
      results: {
        question1: { yes: 1, no: 1 },
        question2: { yes: 0, no: 1 },
        question3: { yes: 0, no: 0 },
        question5: { yes: 0, no: 0 },
      },
    });
  });

  it('reads the results of the convention survey', async () => {
    const fetch = respondWith(surveyResults);
    vi.stubGlobal('fetch', fetch);

    const { result } = renderHook(() =>
      useSurveyResults('highway_to_fail', 'lyoncraft_2024'),
    );

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(fetch).toHaveBeenCalledWith(
      expect.stringMatching(/\/survey\/lyoncraft_2024$/),
      expect.anything(),
    );
  });

  it('reports a failed request', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        throw new Error('Network error');
      }),
    );

    const { result } = renderHook(() =>
      useSurveyResults('highway_to_fail', 'lyoncraft_2024'),
    );

    await waitFor(() => expect(result.current.error).toBe(true));
    expect(result.current.loading).toBe(true);
  });

  it('returns the survey poll from the first render', () => {
    vi.stubGlobal('fetch', respondWith(surveyResults));
    const renderedSurveyPolls: unknown[] = [];

    renderHook(() => {
      const { surveyPoll } = useSurveyResults(
        'highway_to_fail',
        'lyoncraft_2024',
      );
      renderedSurveyPolls.push(surveyPoll);
    });

    expect(renderedSurveyPolls[0]).toBe(highwayToFailSurvey);
  });

  describe('when the convention changes', () => {
    it('fetches the results of the new convention', async () => {
      const { fetch, respond } = fetchAnsweredOnDemand();
      vi.stubGlobal('fetch', fetch);
      const { result, rerender } = renderSurveyResults('lyoncraft_2024');
      await respond('/survey/lyoncraft_2024', surveyResults);

      rerender({ conventionId: 'mixit_2025' });
      await respond('/survey/mixit_2025', mixitResults);

      expect(result.current.loading).toBe(false);
      expect(result.current.results.question1).toEqual({ yes: 1, no: 0 });
    });

    it('loads again instead of showing the previous results', async () => {
      const { fetch, respond } = fetchAnsweredOnDemand();
      vi.stubGlobal('fetch', fetch);
      const { result, rerender } = renderSurveyResults('lyoncraft_2024');
      await respond('/survey/lyoncraft_2024', surveyResults);

      rerender({ conventionId: 'mixit_2025' });

      expect(result.current.loading).toBe(true);
      expect(result.current.results).toEqual({});
    });

    it('clears the error of the previous convention', async () => {
      const { fetch, respond, fail } = fetchAnsweredOnDemand();
      vi.stubGlobal('fetch', fetch);
      const { result, rerender } = renderSurveyResults('lyoncraft_2024');
      await fail('/survey/lyoncraft_2024');

      rerender({ conventionId: 'mixit_2025' });
      await respond('/survey/mixit_2025', mixitResults);

      expect(result.current.error).toBe(false);
      expect(result.current.loading).toBe(false);
    });

    it('ignores a late response for the previous convention', async () => {
      const { fetch, respond } = fetchAnsweredOnDemand();
      vi.stubGlobal('fetch', fetch);
      const { result, rerender } = renderSurveyResults('lyoncraft_2024');

      rerender({ conventionId: 'mixit_2025' });
      await respond('/survey/mixit_2025', mixitResults);
      await respond('/survey/lyoncraft_2024', surveyResults);

      expect(result.current.results.question1).toEqual({ yes: 1, no: 0 });
    });
  });
});
