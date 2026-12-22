import { describe, expect, it } from '@jest/globals';
import request from 'supertest';

import { createServer } from './server';

const app = createServer();

// The emulator is eventually consistent for non-ancestor queries.
const waitFor = async <T>(
  read: () => Promise<T>,
  isReady: (value: T) => boolean,
  timeoutMs = 2000,
): Promise<T> => {
  const start = Date.now();
  let value = await read();
  while (!isReady(value) && Date.now() - start < timeoutMs) {
    await new Promise((resolve) => setTimeout(resolve, 100));
    value = await read();
  }
  return value;
};

const getSurvey = async (surveyId: string) =>
  (await request(app).get(`/survey/${surveyId}`)).body as unknown[];

describe('GET /test', () => {
  it('answers that the server started', async () => {
    const response = await request(app).get('/test');

    expect(response.status).toBe(200);
    expect(response.text).toBe('Server started');
  });
});

describe('POST /logger', () => {
  it('stores a log', async () => {
    const response = await request(app)
      .post('/logger')
      .send({ message: 'hello', metadata: { page: 'home' } });

    expect(response.status).toBe(201);
  });

  it('rejects an invalid body', async () => {
    const response = await request(app).post('/logger').send({});

    expect(response.status).toBe(400);
  });
});

describe('survey results', () => {
  const result = { surveyId: 's1', title: 'T', values: { q1: 'yes' } };

  it('POST /survey stores a result retrievable by id', async () => {
    const created = await request(app).post('/survey').send(result);
    expect(created.status).toBe(201);

    const results = await waitFor(
      () => getSurvey('s1'),
      (body) => body.length > 0,
    );

    expect(results).toEqual([expect.objectContaining(result)]);
  });

  it('POST /survey rejects an invalid result', async () => {
    const response = await request(app)
      .post('/survey')
      .send({ surveyId: 's1' });

    expect(response.status).toBe(400);
  });

  it('GET /survey lists all results', async () => {
    const response = await waitFor(
      () => request(app).get('/survey'),
      (res) => (res.body as unknown[]).length > 0,
    );

    expect(response.status).toBe(200);
    expect(response.body).toEqual(
      expect.arrayContaining([expect.objectContaining(result)]),
    );
  });

  it('POST /survey/update rejects a body without ids', async () => {
    const response = await request(app).post('/survey/update').send({});

    expect(response.status).toBe(400);
  });

  it('POST /survey/update moves results to the new survey id', async () => {
    const response = await request(app)
      .post('/survey/update')
      .send({ oldSurveyId: 's1', newSurveyId: 's2' });
    expect(response.status).toBe(200);

    const moved = await waitFor(
      () => getSurvey('s2'),
      (body) => body.length > 0,
    );
    const left = await waitFor(
      () => getSurvey('s1'),
      (body) => body.length === 0,
    );

    expect(moved).toHaveLength(1);
    expect(left).toEqual([]);
  });
});
