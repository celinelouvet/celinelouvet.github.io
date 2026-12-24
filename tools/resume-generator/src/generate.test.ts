import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';

import { printPdf } from './generate.ts';

const RESUME_PAGE = `<!doctype html><html><head><title>Resume</title></head>
<body><h1>Resume</h1></body></html>`;

async function listen(server: http.Server): Promise<string> {
  await new Promise<void>((resolve) => server.listen(0, resolve));
  return `http://localhost:${(server.address() as AddressInfo).port}`;
}

describe('printPdf', () => {
  let server: http.Server;
  let baseUrl: string;
  let outFolder: string;

  before(async () => {
    server = http.createServer((_, response) => {
      response.writeHead(200, { 'content-type': 'text/html' }).end(RESUME_PAGE);
    });
    baseUrl = await listen(server);
    outFolder = await fs.mkdtemp(path.join(os.tmpdir(), 'resume-'));
  });

  after(async () => {
    server.close();
    await fs.rm(outFolder, { recursive: true, force: true });
  });

  it('has written the French and English PDFs when it resolves', async () => {
    await printPdf(baseUrl, outFolder);

    const files = await fs.readdir(outFolder);
    assert.ok(files.includes('LOUVET_Celine_FR.pdf'));
    assert.ok(files.includes('LOUVET_Celine_EN.pdf'));
  });

  it('rejects when the resume page cannot be loaded', async () => {
    const closedServer = http.createServer();
    const unreachableUrl = await listen(closedServer);
    closedServer.close();

    await assert.rejects(
      printPdf(unreachableUrl, outFolder),
      /ERR_CONNECTION_REFUSED/,
    );
  });
});
