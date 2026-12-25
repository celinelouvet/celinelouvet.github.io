// @vitest-environment jsdom

import { cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { survey as highwayToFailSurvey } from 'src/data/talks/highwayToFail/survey.fr';

import { useSurveySankeyData } from './useSurveySankey.hook';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('useSurveySankeyData', () => {
  it('links every choice to the question it leads to, weighted by its answers', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(
            JSON.stringify([
              {
                surveyId: 'lyoncraft_2024',
                title: highwayToFailSurvey.title,
                values: { question1: 'yes', question2: 'no' },
              },
            ]),
          ),
      ),
    );

    const { result } = renderHook(() =>
      useSurveySankeyData('highway_to_fail', 'lyoncraft_2024'),
    );

    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current).toEqual({
      hasFoundSurvey: true,
      title: highwayToFailSurvey.title,
      loading: false,
      error: false,
      data: [
        ['From', 'To', 'Weight'],
        ['Envie de créer ?', 'Création faite ?', 1],
        ['Envie de créer ?', 'Pas envie', 0],
        ['Création faite ?', 'Réussite ?', 0],
        ['Création faite ?', 'Peur de l’echec ?', 1],
        ['Réussite ?', 'Réussite', 0],
        ['Réussite ?', 'Échec', 0],
        ['Peur de l’echec ?', 'Peur', 0],
        ['Peur de l’echec ?', 'Autre raison', 0],
      ],
    });
  });

  it('has no survey for a talk subject without one', () => {
    const { result } = renderHook(() => useSurveySankeyData('unknown_talk'));

    expect(result.current).toMatchObject({
      hasFoundSurvey: false,
      title: '',
      data: [['From', 'To', 'Weight']],
    });
  });

  it('has its title and rows from the first render', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('[]')),
    );
    const renders: { title: string; rowCount: number }[] = [];

    renderHook(() => {
      const { title, data } = useSurveySankeyData(
        'highway_to_fail',
        'lyoncraft_2024',
      );
      renders.push({ title, rowCount: data.length });
    });

    expect(renders[0]).toEqual({
      title: highwayToFailSurvey.title,
      rowCount: 9,
    });
  });
});
