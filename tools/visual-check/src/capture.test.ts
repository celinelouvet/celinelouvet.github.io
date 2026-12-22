import assert from 'node:assert/strict';
import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, describe, it } from 'node:test';
import { PNG } from 'pngjs';
import { type Browser, launch } from 'puppeteer';

import { capture } from './capture.ts';

const pages: Record<string, string> = {
  '/clean': '<p>ok</p>',
  '/console-error': '<script>console.error("x")</script>',
  '/throws': '<script>throw new Error("boom")</script>',
  '/tall':
    '<div style="height:200000px;background:linear-gradient(red,blue)"></div>',
  '/animated':
    '<style>@keyframes hide{from{opacity:0}to{opacity:0}}body{margin:0}div{width:100px;height:100px;background:#f00;animation:hide 1000s infinite}</style><div></div>',
  '/late':
    '<style>body{margin:0}div{width:100px;height:100px;background:#fff}</style><div></div><script>setTimeout(() => { document.querySelector("div").style.background = "#f00"; }, 1500)</script>',
  '/resize':
    '<style>body{margin:0}div{width:100px;height:100px;background:#f00}</style><div></div><div style="height:3000px"></div><script>addEventListener("resize", () => { const d = document.querySelector("div"); d.style.visibility = "hidden"; setTimeout(() => { d.style.visibility = "visible"; }, 1000); })</script>',
  '/scheme':
    '<style>body{background:#fff}@media (prefers-color-scheme: dark){body{background:#000}}</style><p>scheme</p>',
};

describe('capture', () => {
  let server: Server;
  let browser: Browser;
  let baseUrl: string;

  before(async () => {
    server = createServer((req, res) => {
      if (req.url === '/favicon.ico') {
        res.writeHead(204).end();
        return;
      }
      const body = pages[req.url ?? ''];
      res.writeHead(body ? 200 : 404, { 'content-type': 'text/html' });
      res.end(body ?? 'not found');
    });
    await new Promise<void>((resolve) => server.listen(0, resolve));
    baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`;
    browser = await launch({ headless: true });
  });

  after(async () => {
    await browser.close();
    server.close();
  });

  it('reports no errors on a clean page', async () => {
    const result = await capture(browser, `${baseUrl}/clean`, 'clean', 'light');

    assert.deepEqual(result.errors, []);
    assert.ok(result.png.length > 0);
  });

  it('reports console errors', async () => {
    const result = await capture(
      browser,
      `${baseUrl}/console-error`,
      'c',
      'light',
    );

    assert.ok(result.errors.length > 0);
  });

  it('reports uncaught page errors', async () => {
    const result = await capture(browser, `${baseUrl}/throws`, 't', 'light');

    assert.ok(result.errors.length > 0);
  });

  it('reports failed responses', async () => {
    const result = await capture(browser, `${baseUrl}/missing`, 'm', 'light');

    assert.ok(result.errors.length > 0);
  });

  it('captures a page taller than the screenshot limit', async () => {
    const result = await capture(browser, `${baseUrl}/tall`, 'tall', 'light');

    assert.deepEqual(result.errors, []);
    assert.ok(result.png.length > 0);
  });

  it('turns animations off before the screenshot', async () => {
    const result = await capture(browser, `${baseUrl}/animated`, 'a', 'light');

    const image = PNG.sync.read(result.png);
    const center = (50 * image.width + 50) * 4;
    assert.deepEqual([...image.data.subarray(center, center + 3)], [255, 0, 0]);
  });

  it('waits for content rendered after the network is idle', async () => {
    const result = await capture(browser, `${baseUrl}/late`, 'l', 'light');

    const image = PNG.sync.read(result.png);
    const center = (50 * image.width + 50) * 4;
    assert.deepEqual([...image.data.subarray(center, center + 3)], [255, 0, 0]);
  });

  it('captures tall pages after they re-render for the full height', async () => {
    const result = await capture(browser, `${baseUrl}/resize`, 'r', 'light');

    const image = PNG.sync.read(result.png);
    const center = (50 * image.width + 50) * 4;
    assert.deepEqual([...image.data.subarray(center, center + 3)], [255, 0, 0]);
  });

  it('dark capture differs from light capture', async () => {
    const light = await capture(browser, `${baseUrl}/scheme`, 's', 'light');
    const dark = await capture(browser, `${baseUrl}/scheme`, 's', 'dark');

    assert.notDeepEqual(light.png, dark.png);
  });
});
