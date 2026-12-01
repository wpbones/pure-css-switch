/**
 * Compiles src/resources/assets/less/*.less into src/public/css: each sheet plain and minified
 * (.min.css). Replaces the gulp 4 pipeline, whose paths (./resources, ./public) no longer matched
 * the src/ layout and whose dependency tree carried the repository's Dependabot alerts.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import CleanCSS from 'clean-css';
import less from 'less';

const SRC = 'src/resources/assets/less';
const OUT = 'src/public/css';

for (const file of (await readdir(SRC)).filter((name) => name.endsWith('.less')).sort()) {
  const name = file.slice(0, -'.less'.length);
  const { css } = await less.render(await readFile(`${SRC}/${file}`, 'utf8'), {
    filename: `${SRC}/${file}`,
  });
  await writeFile(`${OUT}/${name}.css`, css);
  await writeFile(`${OUT}/${name}.min.css`, new CleanCSS().minify(css).styles);
  console.log(`${OUT}/${name}.css, ${name}.min.css`);
}
