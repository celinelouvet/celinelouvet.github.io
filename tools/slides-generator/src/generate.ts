import path from 'node:path';
import { Browser, launch, Page } from 'puppeteer';

import { prepareOutputFolder } from './folder.ts';

const width = 1600;
const height = 900;

async function openPage(browser: Browser): Promise<Page> {
  return new Promise((resolve, reject) => {
    console.info('[PDF] Opening page');

    browser
      .newPage()
      .then((page) => {
        page.once('response', (response) => {
          const code = response.status();

          if (code !== 200) {
            const text = response.statusText();
            return reject(text);
          }
          resolve(page);
        });
        page.on('error', (error: unknown) => reject(error));
        page.on('pageerror', (error: unknown) => reject(error));

        resolve(page);
      })
      .catch((error: unknown) => reject(error));
  });
}

async function emulateLightScreenEvenWhenPrinting(page: Page): Promise<void> {
  await page.emulateMediaFeatures([
    { name: 'prefers-color-scheme', value: 'light' },
  ]);
  await page.emulateMediaType('screen');
}

async function printPage(
  url: string,
  page: Page,
  outFolder: string,
): Promise<void> {
  try {
    console.log('[PDF] Generating PDF for page', { url });

    await page.goto(url, {
      waitUntil: 'networkidle2',
      timeout: 0,
    });
    await page.waitForNetworkIdle({ idleTime: 500 });

    const title = await page.title();
    const filename = title.replaceAll(' ', '_') + '.pdf';

    const filepath = path.join(path.resolve(outFolder), filename);

    console.log('[PDF] Page loaded', { url, title, filepath });

    await page.pdf({
      width,
      height,

      printBackground: true,
      path: filepath,
      margin: { top: 0, left: 0, bottom: 0, right: 0 },
      timeout: 0,
    });

    console.log('[PDF] PDF generated for page', { url, filepath });
  } catch (error: unknown) {
    console.error("[PDF] Couldn't print the page", { path: url, error });
    throw error;
  }
}

export async function printPdf(
  pageUrl: string,
  talkSubjectId: string,
  outFolder: string = '_generated',
): Promise<void> {
  console.log('[PDF] Generating slides', { pageUrl, talkSubjectId, outFolder });

  try {
    const urls = [
      `${pageUrl}/slides/${talkSubjectId}/print`,
      `${pageUrl}/slides/${talkSubjectId}/print-notes`,
    ];

    await prepareOutputFolder(outFolder);

    console.log(`[PDF] Generating ${urls.length} PDFs`);
    const browser = await launch({
      headless: true,
      args: [
        '--disable-gpu',
        '--disable-dev-shm-usage',
        '--disable-setuid-sandbox',
        '--no-sandbox',
      ],
    });

    try {
      const page = await openPage(browser);
      await page.setViewport({ width, height, deviceScaleFactor: 1 });
      await emulateLightScreenEvenWhenPrinting(page);
      page.setDefaultNavigationTimeout(0);

      for (const url of urls) {
        await printPage(url, page, outFolder);
      }
    } finally {
      await browser.close();
    }

    console.log('[PDF] Finished');
  } catch (error: unknown) {
    console.error(`Error while generating: ${error}`);
    throw error;
  }
}
