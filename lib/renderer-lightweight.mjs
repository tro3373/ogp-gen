import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { DESIGN } from './design.mjs';

export async function renderLightweight(svgString) {
  const cardPng = rasterizeSvg(svgString, DESIGN.card.w, DESIGN.card.h);
  const bgPng = await createBackground();
  const cardWithShadow = await composeShadow(cardPng);

  const cardLeft = Math.round((DESIGN.ogp.w - DESIGN.card.w) / 2);
  const cardTop = Math.round((DESIGN.ogp.h - DESIGN.card.h) / 2);
  const shadowPad = 60;

  const result = await sharp(bgPng)
    .composite([
      {
        input: cardWithShadow,
        top: cardTop - shadowPad,
        left: cardLeft - shadowPad,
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
  const bgSvg = `<svg width="${DESIGN.ogp.w}" height="${DESIGN.ogp.h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${DESIGN.bg.from}" />
        <stop offset="100%" style="stop-color:${DESIGN.bg.to}" />
      </linearGradient>
      <pattern id="proseLines" x="0" y="0" width="220" height="18" patternUnits="userSpaceOnUse">
        <rect x="0" y="6" width="180" height="2" rx="1" fill="${DESIGN.bgText.color}" opacity="0.35"/>
        <rect x="0" y="12" width="140" height="2" rx="1" fill="${DESIGN.bgText.color}" opacity="0.25"/>
      </pattern>
      <pattern id="grid" x="0" y="0" width="${DESIGN.bgGrid.size}" height="${DESIGN.bgGrid.size}" patternUnits="userSpaceOnUse">
        <path d="M ${DESIGN.bgGrid.size} 0 L 0 0 0 ${DESIGN.bgGrid.size}"
              fill="none"
              stroke="${DESIGN.bgGrid.color}"
              stroke-width="1.5"
              stroke-dasharray="${DESIGN.bgGrid.dash}"
              opacity="${DESIGN.bgGrid.opacity}" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)" />
    <rect width="100%" height="100%" fill="url(#proseLines)" opacity="${DESIGN.bgText.opacity}" />
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>`;

  return rasterizeSvg(bgSvg, DESIGN.ogp.w, DESIGN.ogp.h);
}

async function composeShadow(cardPng) {
  const pad = 60;
  const w = DESIGN.card.w + pad * 2;
  const h = DESIGN.card.h + pad * 2;

  const shadowLayer = await sharp({
    create: {
      width: w,
      height: h,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: Buffer.from(
          `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
            <rect x="${pad + 14}" y="${pad + 12}" width="${DESIGN.card.w}" height="${DESIGN.card.h}" rx="20" fill="rgba(15,23,42,0.22)" />
          </svg>`,
        ),
        top: 0,
        left: 0,
      },
    ])
    .blur(28)
    .png()
    .toBuffer();

  return sharp(shadowLayer)
    .composite([
      {
        input: cardPng,
        top: pad,
        left: pad,
      },
    ])
    .png()
    .toBuffer();
}
