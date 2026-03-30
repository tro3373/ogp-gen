import { describe, it, expect } from 'vitest';
import { generateCardSvg } from '../lib/card.mjs';
import { checkFonts, loadFonts } from '../lib/font.mjs';

const fontsAvailable = () => checkFonts().length === 0;

describe('generateCardSvg', () => {
  it.skipIf(!fontsAvailable())(
    'generates SVG when only title is provided',
    async () => {
      const fonts = await loadFonts();
      const svg = await generateCardSvg({
        title: 'Test Title',
        subtitle: '',
        tags: [],
        blogName: '',
        fonts,
      });

      expect(svg).toContain('<svg');
      expect(svg).toContain('900');
      expect(svg).toContain('470');
    },
  );

  it.skipIf(!fontsAvailable())(
    'generates SVG with all options',
    async () => {
      const fonts = await loadFonts();
      const svg = await generateCardSvg({
        title: 'Auto-generate OGP images with Satori',
        subtitle: 'A Vercel library that converts HTML and CSS to SVG',
        tags: ['satori', 'OGP', 'Node.js'],
        blogName: 'test.dev',
        fonts,
      });

      expect(svg).toContain('<svg');
      expect(svg.length).toBeGreaterThan(100);
    },
  );
});
