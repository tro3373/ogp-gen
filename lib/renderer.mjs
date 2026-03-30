import { renderWithBrowser } from './renderer-browser.mjs';
import { renderLightweight } from './renderer-lightweight.mjs';

export async function render(svgString, { lightweight = false } = {}) {
  if (lightweight) {
    return renderLightweight(svgString);
  }
  return renderWithBrowser(svgString);
}
