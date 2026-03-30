import { parseArgs } from 'node:util';

export function parseCli(argv = process.argv.slice(2)) {
  const { values, positionals } = parseArgs({
    args: argv,
    options: {
      subtitle: { type: 'string', default: '' },
      tags: { type: 'string', default: '' },
      'blog-name': { type: 'string', default: '' },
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

  return {
    title,
    output,
    subtitle: values.subtitle,
    tags,
    blogName: values['blog-name'],
    lightweight: values.lightweight,
  };
}

function printUsage() {
  console.log(`Usage: ogp-gen "title" [output.png] [options]

Options:
  --subtitle "text"     Subtitle text
  --tags "t1,t2,t3"     Comma-separated tags
  --blog-name "name"    Blog name displayed in the footer
  --lightweight         Generate with lightweight mode (no browser)
  -h, --help            Show this help`);
}
