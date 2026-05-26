import { parseArgs } from 'node:util';
import { DESIGN } from './design.mjs';

export function parseCli(argv = process.argv.slice(2)) {
  const { values, positionals } = parseArgs({
    args: argv,
    options: {
      subtitle: { type: 'string', default: '' },
      tags: { type: 'string', default: '' },
      'blog-name': { type: 'string', default: '' },
      'title-size': { type: 'string', default: '' },
      lightweight: { type: 'boolean', default: false },
      help: { type: 'boolean', short: 'h', default: false },
    },
    allowPositionals: true,
    strict: true,
  });

  if (values.help) {
    printUsage();
    process.exit(0);
  }

  const title = positionals[0];
  if (!title) {
    console.error('Error: title is required.');
    printUsage();
    process.exit(1);
  }

  const output = positionals[1] || 'out/ogp.png';
  const tags = values.tags ? values.tags.split(',').map((t) => t.trim()) : [];
  const titleSize = parseTitleSize(values['title-size']);

  return {
    title,
    output,
    subtitle: values.subtitle,
    tags,
    blogName: values['blog-name'],
    titleSize,
    lightweight: values.lightweight,
  };
}

function parseTitleSize(raw) {
  if (!raw) return DESIGN.title.fontSize;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) {
    console.error(`Error: invalid --title-size: ${raw}`);
    process.exit(1);
  }
  return n;
}

function printUsage() {
  console.log(`Usage: ogp-gen "title" [output.png] [options]

Options:
  --subtitle "text"     Subtitle text
  --tags "t1,t2,t3"     Comma-separated tags
  --blog-name "name"    Blog name displayed in the footer
  --title-size <px>     Title font size in px (default: ${DESIGN.title.fontSize})
  --lightweight         Generate with lightweight mode (no browser)
  -h, --help            Show this help`);
}
