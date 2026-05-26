import { chromium } from 'playwright';
import sharp from 'sharp';
import { DESIGN } from './design.mjs';

export async function renderWithBrowser(svgString) {
  const svgBase64 = Buffer.from(svgString).toString('base64');
  const html = buildHtml(svgBase64);

  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({
      viewport: {
        width: DESIGN.ogp.w,
        height: DESIGN.ogp.h,
        deviceScaleFactor: 2,
      },
    });

    await page.setContent(html, { waitUntil: 'networkidle' });
    const screenshotBuffer = await page.screenshot({ type: 'png' });

    const resized = await sharp(screenshotBuffer)
      .resize(DESIGN.ogp.w, DESIGN.ogp.h)
      .png()
      .toBuffer();

    return resized;
  } finally {
    await browser.close();
  }
}

function buildHtml(svgBase64) {
  const { perspective } = DESIGN;
  const cardLeft = Math.round((DESIGN.ogp.w - DESIGN.card.w) / 2);
  const cardTop = Math.round((DESIGN.ogp.h - DESIGN.card.h) / 2);

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: ${DESIGN.ogp.w}px; height: ${DESIGN.ogp.h}px; overflow: hidden; }
</style>
</head>
<body>
<div id="bg" style="
  width: ${DESIGN.ogp.w}px;
  height: ${DESIGN.ogp.h}px;
  background: linear-gradient(135deg, ${DESIGN.bg.from}, ${DESIGN.bg.to});
  position: relative;
  overflow: hidden;
">
  <!-- Background pattern layer transformed to match the card -->
  <div style="
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    transform: perspective(${perspective.distance}) rotateX(${perspective.rotateX}) rotateY(${perspective.rotateY}) rotateZ(${perspective.rotateZ});
    transform-origin: center center;
  ">
    <!-- Faux text texture (looks like blurred prose) -->
    <svg width="100%" height="100%" style="position: absolute; top: 0; left: 0; opacity: ${DESIGN.bgText.opacity};" preserveAspectRatio="none">
      <defs>
        <pattern id="proseLines" x="0" y="0" width="220" height="18" patternUnits="userSpaceOnUse">
          <rect x="0" y="6" width="180" height="2" rx="1" fill="${DESIGN.bgText.color}" opacity="0.35"/>
          <rect x="0" y="12" width="140" height="2" rx="1" fill="${DESIGN.bgText.color}" opacity="0.25"/>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#proseLines)" />
    </svg>

    <!-- Dashed blue grid -->
    <svg width="100%" height="100%" style="position: absolute; top: 0; left: 0;" preserveAspectRatio="none">
      <defs>
        <pattern id="grid" x="0" y="0" width="${DESIGN.bgGrid.size}" height="${DESIGN.bgGrid.size}" patternUnits="userSpaceOnUse">
          <path d="M ${DESIGN.bgGrid.size} 0 L 0 0 0 ${DESIGN.bgGrid.size}"
                fill="none"
                stroke="${DESIGN.bgGrid.color}"
                stroke-width="1.5"
                stroke-dasharray="${DESIGN.bgGrid.dash}"
                opacity="${DESIGN.bgGrid.opacity}" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  </div>

  <!-- Card with perspective and soft shadow -->
  <img src="data:image/svg+xml;base64,${svgBase64}" style="
    position: absolute;
    top: ${cardTop}px;
    left: ${cardLeft}px;
    width: ${DESIGN.card.w}px;
    height: ${DESIGN.card.h}px;
    transform: perspective(${perspective.distance}) rotateX(${perspective.rotateX}) rotateY(${perspective.rotateY}) rotateZ(${perspective.rotateZ});
    transform-origin: center center;
    border-radius: 20px;
    box-shadow:
      20px 60px 100px -10px rgba(15, 23, 42, 0.22),
      10px 30px 60px -20px rgba(15, 23, 42, 0.18),
      4px 10px 24px -8px rgba(15, 23, 42, 0.10),
      0 2px 4px rgba(15, 23, 42, 0.06),
      0 0 0 1px rgba(15, 23, 42, 0.04);
  "/>
</div>
</body>
</html>`;
}
