import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const FONTS_DIR = join(__dirname, '..', 'fonts');

const FONT_FILES = {
  bold: 'NotoSansJP-Bold.ttf',
  regular: 'NotoSansJP-Regular.ttf',
};

export function checkFonts() {
  const missing = [];
  for (const [key, filename] of Object.entries(FONT_FILES)) {
    const path = join(FONTS_DIR, filename);
    if (!existsSync(path)) {
      missing.push({ key, filename, path });
    }
  }
  return missing;
}

export async function loadFonts() {
  const missing = checkFonts();
  if (missing.length > 0) {
    console.error('Error: Font files not found.\n');
    for (const { filename } of missing) {
      console.error(`  - fonts/${filename}`);
    }
    console.error(`
Please prepare the font files:

  Recommended: Download Noto Sans JP from Google Fonts
    https://fonts.google.com/noto/specimen/Noto+Sans+JP
    -> Place NotoSansJP-Bold.ttf and NotoSansJP-Regular.ttf in fonts/`);
    process.exit(1);
  }

  const bold = await readFile(join(FONTS_DIR, FONT_FILES.bold));
  const regular = await readFile(join(FONTS_DIR, FONT_FILES.regular));

  return [
    { name: 'Noto Sans JP', data: bold, weight: 700, style: 'normal' },
    { name: 'Noto Sans JP', data: regular, weight: 400, style: 'normal' },
  ];
}
