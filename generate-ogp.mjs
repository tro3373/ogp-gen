#!/usr/bin/env node

import { writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { parseCli } from './lib/cli.mjs';
import { loadFonts } from './lib/font.mjs';
import { generateCardSvg } from './lib/card.mjs';
import { render } from './lib/renderer.mjs';

async function main() {
  const opts = parseCli();
  const fonts = await loadFonts();

  console.log(`Generating OGP image: "${opts.title}"`);
  if (opts.lightweight) {
    console.log('Mode: lightweight (no browser)');
  }

  const svg = await generateCardSvg({
    title: opts.title,
    subtitle: opts.subtitle,
    tags: opts.tags,
    blogName: opts.blogName,
    titleSize: opts.titleSize,
    fonts,
  });

  const pngBuffer = await render(svg, { lightweight: opts.lightweight });

  await mkdir(dirname(opts.output), { recursive: true });
  await writeFile(opts.output, pngBuffer);

  console.log(`Done: ${opts.output}`);
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
