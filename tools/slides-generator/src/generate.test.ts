import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';

import { printPdf } from './generate.ts';

const PAGE_WITH_RESUME_PRINT_STYLESHEET = `<!doctype html><html><head><title>Deck</title><style>
  @media print { @page { size: A4 portrait; margin: 10mm; } }
  body { margin: 0; }
  section { width: 1600px; height: 900px; background: #f00; break-after: page; }
</style></head><body><section></section><section></section></body></html>`;

function mediaBoxes(pdf: Buffer): number[][] {
  return [...pdf.toString('latin1').matchAll(/\/MediaBox\s*\[([^\]]+)\]/g)].map(
    ([, box]) => (box ?? '').trim().split(/\s+/).map(Number),
  );
}

describe('printPdf', () => {
  let server: http.Server;
  let baseUrl: string;
  let outFolder: string;

  before(async () => {
    server = http.createServer((_, response) => {
      response
        .writeHead(200, { 'content-type': 'text/html' })
        .end(PAGE_WITH_RESUME_PRINT_STYLESHEET);
    });
    await new Promise<void>((resolve) => server.listen(0, resolve));
    baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`;
    outFolder = await fs.mkdtemp(path.join(os.tmpdir(), 'slides-'));
  });

  after(async () => {
    server.close();
    await fs.rm(outFolder, { recursive: true, force: true });
  });

  it('prints slides on 1600×900 pages with screen media, not the resume print stylesheet', async () => {
    await printPdf(baseUrl, 'deck', outFolder);

    const pdf = await fs.readFile(path.join(outFolder, 'Deck.pdf'));
    const boxes = mediaBoxes(pdf);
    assert.equal(boxes.length, 2);
    for (const [, , width, height] of boxes) {
      assert.equal(Math.round(width ?? 0), 1200);
      assert.equal(Math.round(height ?? 0), 675);
    }
  });

  it('rejects when the slides page cannot be loaded', async () => {
    const closedServer = http.createServer();
    await new Promise<void>((resolve) => closedServer.listen(0, resolve));
    const unreachableUrl = `http://localhost:${(closedServer.address() as AddressInfo).port}`;
    closedServer.close();

    await assert.rejects(
      printPdf(unreachableUrl, 'deck', outFolder),
      /ERR_CONNECTION_REFUSED/,
    );
  });
});
