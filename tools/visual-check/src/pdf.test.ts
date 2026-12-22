import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { PNG } from 'pngjs';
import { type Browser, launch } from 'puppeteer';

import { pdfCheckName, renderPdfPages } from './pdf.ts';

describe('renderPdfPages', () => {
  let browser: Browser;
  let pdf: Buffer;

  before(async () => {
    browser = await launch({ headless: true });
    const page = await browser.newPage();
    await page.setContent(
      '<style>@page{margin:0}body{margin:0}div{height:900px;background:#f00;break-after:page}div+div{background:#00f}</style><div></div><div></div>',
    );
    pdf = Buffer.from(
      await page.pdf({ width: 1600, height: 900, printBackground: true }),
    );
  });

  after(async () => {
    await browser.close();
  });

  it('renders one image per page', async () => {
    const pages = await renderPdfPages(pdf);

    assert.equal(pages.length, 2);
  });

  it('renders the page content', async () => {
    const [first, second] = await renderPdfPages(pdf);

    const red = PNG.sync.read(first!);
    const blue = PNG.sync.read(second!);
    const center =
      (Math.floor(red.height / 2) * red.width + Math.floor(red.width / 2)) * 4;
    assert.deepEqual([...red.data.subarray(center, center + 3)], [255, 0, 0]);
    assert.deepEqual([...blue.data.subarray(center, center + 3)], [0, 0, 255]);
  });

  it('renders at half the PDF size', async () => {
    const [first] = await renderPdfPages(pdf);

    const image = PNG.sync.read(first!);
    assert.equal(image.width, 800);
    assert.equal(image.height, 450);
  });
});

describe('pdfCheckName', () => {
  it('names a resume PDF after its generator and file', () => {
    assert.equal(
      pdfCheckName('resume-generator/_generated/LOUVET_Celine_FR.pdf'),
      'pdf-resume-LOUVET_Celine_FR',
    );
  });
  it('names a slides PDF after its talk subject and file, in ASCII', () => {
    assert.equal(
      pdfCheckName(
        'slides-generator/_generated/permissions-mysteries/Les_mystères_des_permissions.pdf',
      ),
      'pdf-slides-permissions-mysteries-Les_myst_res_des_permissions',
    );
  });
});
