import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { DESIGN } from './design.mjs';

export async function renderLightweight(svgString) {
  const cardPng = rasterizeSvg(svgString, DESIGN.card.w, DESIGN.card.h);
  const bgPng = await createBackground();

  const result = await sharp(bgPng)
    .composite([
      {
        input: await applyPerspective(cardPng),
        top: 80,
        left: 150,
      },
    ])
    .png()
    .toBuffer();

  return result;
}

function rasterizeSvg(svgString, width, height) {
  const resvg = new Resvg(svgString, {
    fitTo: { mode: 'width', value: width },
  });
  const pngData = resvg.render();
  return pngData.asPng();
}

async function createBackground() {
  const dotsSvg = `<svg width="${DESIGN.ogp.w}" height="${DESIGN.ogp.h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${DESIGN.bg.from}" />
        <stop offset="100%" style="stop-color:${DESIGN.bg.to}" />
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="40%">
        <stop offset="0%" style="stop-color:rgba(99,102,241,0.15)" />
        <stop offset="100%" style="stop-color:transparent" />
      </radialGradient>
      <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.08)" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)" />
    <rect width="100%" height="100%" fill="url(#dots)" />
    <ellipse cx="600" cy="315" rx="300" ry="200" fill="url(#glow)" />
  </svg>`;

  return rasterizeSvg(dotsSvg, DESIGN.ogp.w, DESIGN.ogp.h);
}

async function applyPerspective(cardPng) {
  const shadowBlur = await sharp({
    create: {
      width: DESIGN.card.w + 40,
      height: DESIGN.card.h + 80,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0.3 },
    },
  })
    .blur(30)
    .png()
    .toBuffer();

  const cardWithShadow = await sharp(shadowBlur)
    .composite([
      {
        input: cardPng,
        top: 0,
        left: 20,
      },
    ])
    .png()
    .toBuffer();

  return cardWithShadow;
}
