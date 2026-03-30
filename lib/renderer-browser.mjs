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
  <!-- Dot grid pattern -->
  <svg width="100%" height="100%" style="position: absolute; top: 0; left: 0; opacity: 0.15;">
    <defs>
      <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.5)" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#dots)" />
  </svg>

  <!-- Glow effect -->
  <div style="
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 600px;
    height: 400px;
    background: radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%);
    pointer-events: none;
  "></div>

  <!-- Card with perspective -->
  <img src="data:image/svg+xml;base64,${svgBase64}" style="
    position: absolute;
    top: 80px;
    left: 150px;
    width: ${DESIGN.card.w}px;
    height: ${DESIGN.card.h}px;
    transform: perspective(${perspective.distance}) rotateX(${perspective.rotateX}) rotateY(${perspective.rotateY});
    transform-origin: center center;
    border-radius: 24px;
    box-shadow:
      0 60px 120px rgba(0,0,0,0.6),
      0 20px 40px rgba(0,0,0,0.4),
      0 0 0 1px rgba(255,255,255,0.05);
  "/>
</div>
</body>
</html>`;
}
