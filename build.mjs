import { readFile, writeFile, mkdir, copyFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import esbuild from 'esbuild';
import { compile } from 'tailwindcss';

const root = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(root, 'src');
const require = createRequire(import.meta.url);

await esbuild.build({
  entryPoints: [path.join(src, 'main.jsx')],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['es2020'],
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
  outfile: path.join(root, 'app.js'),
  logLevel: 'warning',
});

const tailwindIndex = require.resolve('tailwindcss/index.css');
const compiler = await compile(await readFile(path.join(src, 'styles.css'), 'utf8'), {
  base: src,
  async loadStylesheet(id, base) {
    const file = id === 'tailwindcss' ? tailwindIndex : path.resolve(base, id);
    return { path: file, base: path.dirname(file), content: await readFile(file, 'utf8') };
  },
});

const sources = await Promise.all(['main.jsx', 'data.js', 'index.html'].map(f => readFile(path.join(src, f), 'utf8')));
const candidates = new Set(sources.join('\n').match(/[^\s"'`{}<>;]+/g));
const css = await esbuild.transform(compiler.build([...candidates]), { loader: 'css', minify: true });
await writeFile(path.join(root, 'styles.css'), css.code);

await copyFile(path.join(src, 'index.html'), path.join(root, 'index.html'));
await mkdir(path.join(root, 'img'), { recursive: true });
for (const f of await readdir(path.join(src, 'img'))) {
  await copyFile(path.join(src, 'img', f), path.join(root, 'img', f));
}
console.log('Built index.html, app.js and styles.css');
