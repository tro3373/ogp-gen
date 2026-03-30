import { describe, it, expect } from 'vitest';
import sharp from 'sharp';
import { generateCardSvg } from '../lib/card.mjs';
import { checkFonts, loadFonts } from '../lib/font.mjs';
import { render } from '../lib/renderer.mjs';

const fontsAvailable = () => checkFonts().length === 0;

async function createTestSvg() {
  const fonts = await loadFonts();
  return generateCardSvg({
    title: 'Test Title',
    subtitle: 'Test Subtitle',
    tags: ['test'],
    blogName: 'test.dev',
    fonts,
  });
}

describe('renderer', () => {
  it.skipIf(!fontsAvailable())(
    'generates a 1200x630 PNG with Playwright renderer',
    async () => {
      const svg = await createTestSvg();
      const pngBuffer = await render(svg, { lightweight: false });

      expect(pngBuffer).toBeInstanceOf(Buffer);
      const metadata = await sharp(pngBuffer).metadata();
      expect(metadata.width).toBe(1200);
      expect(metadata.height).toBe(630);
      expect(metadata.format).toBe('png');
    },
    30000,
  );

  it.skipIf(!fontsAvailable())(
    'generates a PNG with lightweight renderer',
    async () => {
      const svg = await createTestSvg();
      const pngBuffer = await render(svg, { lightweight: true });

      expect(pngBuffer).toBeInstanceOf(Buffer);
      const metadata = await sharp(pngBuffer).metadata();
      expect(metadata.format).toBe('png');
      expect(metadata.width).toBeGreaterThan(0);
      expect(metadata.height).toBeGreaterThan(0);
    },
    30000,
  );
});
