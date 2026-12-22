import { createCanvas } from '@napi-rs/canvas';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

// Half the CSS pixel size (PDF units are points: 72 per inch, CSS pixels are 96) is
// enough to spot a blank, broken or shifted page, and keeps references small.
const SCALE = (96 / 72) * 0.5;

export async function renderPdfPages(pdf: Buffer): Promise<Buffer[]> {
  const loadingTask = getDocument({ data: new Uint8Array(pdf) });
  const pages: Buffer[] = [];

  try {
    const document = await loadingTask.promise;
    for (let number = 1; number <= document.numPages; number++) {
      const page = await document.getPage(number);
      const viewport = page.getViewport({ scale: SCALE });
      const canvas = createCanvas(
        Math.round(viewport.width),
        Math.round(viewport.height),
      );
      await page.render({
        canvas: canvas as unknown as HTMLCanvasElement,
        canvasContext: canvas.getContext(
          '2d',
        ) as unknown as CanvasRenderingContext2D,
        viewport,
      }).promise;
      pages.push(await canvas.encode('png'));
      page.cleanup();
    }
  } finally {
    await loadingTask.destroy();
  }

  return pages;
}

// `<generator>-generator/_generated/[<talk subject>/]<file>.pdf` → `pdf-<generator>-[<talk subject>-]<file>`
export function pdfCheckName(relativePath: string): string {
  const [generator = '', , ...rest] = relativePath.split('/');
  const parts = [generator.replace(/-generator$/, ''), ...rest];
  return `pdf-${parts.join('-').replace(/\.pdf$/, '')}`
    .normalize('NFC')
    .replace(/[^A-Za-z0-9_-]/g, '_');
}
