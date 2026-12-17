import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(fileURLToPath(import.meta.url));
const out = await build({
  entryPoints: [join(root, 'src/main.js')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  write: false,
  legalComments: 'none',
  logLevel: 'warning',
});
const js = out.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const tpl = await readFile(join(root, 'src/template.html'), 'utf8');
const html = tpl.replace('/*__BUNDLE__*/', () => js);
await writeFile(join(root, 'index.html'), html);
console.log(`built index.html  ${(html.length / 1024).toFixed(0)} KB`);
