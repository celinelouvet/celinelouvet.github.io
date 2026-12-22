import { PNG } from 'pngjs';
import type { Browser, Page } from 'puppeteer';

import type { Viewport } from './routes.ts';

const DEFAULT_VIEWPORT: Viewport = { width: 1280, height: 800 };
const MAX_HEIGHT = 30_000;
const DOM_QUIET_MS = 2_000;
const DOM_MAX_WAIT_MS = 15_000;
const TILE_QUIET_MS = 300;

export type ColorScheme = 'light' | 'dark';
export type CaptureResult = { name: string; errors: string[]; png: Buffer };

// React reveals Suspense boundaries after the network is idle, and lazy slide visuals
// load when scrolled into view: wait until the DOM stops changing.
async function waitForQuietDom(page: Page, quietMs: number): Promise<void> {
  await page.evaluate(
    (quiet, max) =>
      new Promise<void>((resolve) => {
        let timer = setTimeout(done, quiet);
        const observer = new MutationObserver(() => {
          clearTimeout(timer);
          timer = setTimeout(done, quiet);
        });
        const deadline = setTimeout(done, max);
        function done() {
          observer.disconnect();
          clearTimeout(timer);
          clearTimeout(deadline);
          resolve();
        }
        observer.observe(document, {
          subtree: true,
          childList: true,
          attributes: true,
          characterData: true,
        });
      }),
    quietMs,
    DOM_MAX_WAIT_MS,
  );
}

// Full-page screenshots make Chrome enlarge the viewport, which re-renders the
// slides at the last moment. Scroll and stitch viewport screenshots instead.
async function stitchedScreenshot(
  page: Page,
  { width, height: viewportHeight }: Viewport,
): Promise<Buffer> {
  const pageHeight = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );
  const height = Math.min(pageHeight, MAX_HEIGHT);
  const image = new PNG({ width, height });

  for (let top = 0; top < height; top += viewportHeight) {
    const scrollY = await page.evaluate((y) => {
      window.scrollTo(0, y);
      return window.scrollY;
    }, top);
    await waitForQuietDom(page, TILE_QUIET_MS);
    const tile = PNG.sync.read(
      Buffer.from(await page.screenshot({ captureBeyondViewport: false })),
    );
    // The last tile may be scrolled less than asked: skip rows already copied.
    const skip = top - scrollY;
    const rows = Math.min(tile.height - skip, height - top);
    tile.data.copy(
      image.data,
      top * width * 4,
      skip * width * 4,
      (skip + rows) * width * 4,
    );
  }

  return PNG.sync.write(image);
}

export async function capture(
  browser: Browser,
  url: string,
  name: string,
  scheme: ColorScheme,
  viewport: Viewport = DEFAULT_VIEWPORT,
): Promise<CaptureResult> {
  // A fresh context per capture: no stored theme leaks between light and dark.
  const context = await browser.createBrowserContext();
  const errors: string[] = [];

  try {
    const page = await context.newPage();
    await page.setViewport(viewport);
    await page.emulateMediaFeatures([
      { name: 'prefers-color-scheme', value: scheme },
      { name: 'prefers-reduced-motion', value: 'reduce' },
    ]);

    page.on('pageerror', (error) => errors.push(`pageerror: ${String(error)}`));
    page.on('console', (message) => {
      if (message.type() === 'error') {
        errors.push(`console: ${message.text()}`);
      }
    });
    page.on('response', (response) => {
      if (response.status() >= 400) {
        errors.push(`http ${response.status()}: ${response.url()}`);
      }
    });

    await page.goto(url, { waitUntil: 'networkidle0', timeout: 60_000 });
    await waitForQuietDom(page, DOM_QUIET_MS);
    // Spinners and transitions would make every screenshot differ.
    await page.addStyleTag({
      content:
        '*, *::before, *::after { animation: none !important; transition: none !important; caret-color: transparent !important; scroll-behavior: auto !important; }',
    });

    return { name, errors, png: await stitchedScreenshot(page, viewport) };
  } finally {
    await context.close();
  }
}
