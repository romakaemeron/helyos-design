// Builds dist/ from tokens/tokens.json + src/*.css + assets/.
// No dependencies: plain Node 20+. Run `npm run build`.
//
//   dist/tokens.css      CSS variables, Light on :root, other themes on [data-theme]
//   dist/type.css        .hx-t-<style> text classes from the type scale
//   dist/fonts.css       self-hosted Manrope + IBM Plex Sans (Latin + Cyrillic)
//   dist/components.css  every hx- component and its states
//   dist/helyos.css      all of the above in one file: the one most projects load
//   dist/kiosk.css       kx- layer for the 1080×1920 touch kiosk (load after helyos.css)
//   dist/tokens.scss     the same values for Sass (maps + var() helpers + mixins)
//   dist/tokens.ts       the same values for TypeScript (MUI theme, Remotion videos)
//   dist/theme.js        no-flash theme picker for <head>, plus setTheme()
//   dist/fonts/, dist/logo/, dist/placeholders/ (no-photo images, one per theme)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const t = JSON.parse(readFileSync(join(root, 'tokens/tokens.json'), 'utf8'));
const out = join(root, 'dist');
const HEADER = `Helyos design system ${pkg.version} – GENERATED from tokens/tokens.json by scripts/build.mjs. Do not edit; change the source and rebuild.`;

const themes = t.color.themes.map((x) => x.id); // light, dark, contrast, contrast-dark
const perTheme = (list) => Object.fromEntries(themes.map((id) => [id, Object.fromEntries(list.map((x) => [x.name, typeof x.value === 'object' ? x.value[id] : x.value]))]));
const colors = perTheme(t.color.tokens);
const shadows = perTheme(t.shadow.tokens);
const flat = (k) => Object.fromEntries(t[k].tokens.map((x) => [x.name, x.value]));
const spacing = flat('spacing');
const radius = flat('radius');
const layout = flat('layout');
const fonts = t.type.families; // display, sans, mono
const typeStyles = Object.fromEntries(
  t.type.groups.flatMap((g) => g.styles.map((s) => [s.name, {
    family: g.family, fontSize: s.fontSize, lineHeight: s.lineHeight, fontWeight: s.fontWeight, letterSpacing: s.letterSpacing ?? 'normal',
  }])),
);
// Breakpoints from the guidelines ("Responsive"): under 1100px one column, under 760px phone sizes.
const breakpoints = { md: '760px', lg: '1100px', xl: '1320px' };

for (const id of themes) {
  const missing = t.color.tokens.filter((x) => typeof x.value === 'object' && !x.value[id]).map((x) => x.name);
  if (missing.length) throw new Error(`theme ${id} has no value for: ${missing.join(', ')}`);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const write = (name, body) => writeFileSync(join(out, name), body);
const decl = (obj, prefix = '') => Object.entries(obj).map(([k, v]) => `  --${prefix}${k}: ${v};`).join('\n');

// ---------- tokens.css ----------
const shared = [
  decl(spacing), decl(radius), decl(layout),
  decl({ 'font-display': fonts.display, 'font-sans': fonts.sans, 'font-mono': fonts.mono }),
  Object.entries(typeStyles).map(([n, s]) => decl({
    [`type-${n}-size`]: s.fontSize, [`type-${n}-line`]: s.lineHeight, [`type-${n}-weight`]: s.fontWeight, [`type-${n}-tracking`]: s.letterSpacing,
  })).join('\n'),
].join('\n');
const themeBlock = (id) => `${decl(colors[id])}\n${decl(shadows[id])}`;
let css = `/* ${HEADER} */\n/* Themes: set data-theme="dark|contrast|contrast-dark" on <html> or on any block. See theme.js. */\n`;
css += `:root, [data-theme="light"] {\n  color-scheme: light;\n${themeBlock('light')}\n}\n:root {\n${shared}\n}\n`;
for (const id of themes.filter((x) => x !== 'light')) {
  css += `[data-theme="${id}"] {\n  color-scheme: ${id.includes('dark') ? 'dark' : 'light'};\n${themeBlock(id)}\n}\n`;
}
write('tokens.css', css);

// ---------- type.css ----------
const fam = { display: 'var(--font-display)', sans: 'var(--font-sans)', mono: 'var(--font-mono)' };
let typeCss = `/* ${HEADER} */\n`;
for (const [n, s] of Object.entries(typeStyles)) {
  typeCss += `.hx-t-${n} { font-family: ${fam[s.family]}; font-size: var(--type-${n}-size); line-height: var(--type-${n}-line); font-weight: var(--type-${n}-weight); letter-spacing: var(--type-${n}-tracking);${n === 'eyebrow' ? ' text-transform: uppercase; color: var(--action);' : ''}${/^(display|h1|h2)/.test(n) ? ' text-wrap: balance;' : ''} }\n`;
}
write('type.css', typeCss);

// ---------- fonts.css ----------
const latin = 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD';
const cyr = 'U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116';
const face = (family, file, weight, range) => `@font-face { font-family: '${family}'; font-style: normal; font-weight: ${weight}; font-display: swap; src: url('./fonts/${file}') format('woff2'); unicode-range: ${range}; }`;
write('fonts.css', [
  `/* ${HEADER} */`,
  face('Manrope', 'manrope-cyrillic.woff2', '500 800', cyr),
  face('Manrope', 'manrope-latin.woff2', '500 800', latin),
  face('IBM Plex Sans', 'ibm-plex-sans-cyrillic.woff2', '400 600', cyr),
  face('IBM Plex Sans', 'ibm-plex-sans-latin.woff2', '400 600', latin),
].join('\n') + '\n');

// ---------- components.css ----------
const comp = readFileSync(join(root, 'src/components.css'), 'utf8') + '\n' + readFileSync(join(root, 'src/interaction.css'), 'utf8');
write('components.css', `/* ${HEADER} */\n${comp}`);
write('helyos.css', [readFileSync(join(out, 'fonts.css'), 'utf8'), css, typeCss, comp].join('\n'));
// Kiosk layer: loaded only by touch-screen apps, after helyos.css.
write('kiosk.css', `/* ${HEADER} */\n${readFileSync(join(root, 'src/kiosk.css'), 'utf8')}`);

// ---------- tokens.scss ----------
const sassMap = (o) => `(\n${Object.entries(o).map(([k, v]) => `  '${k}': ${v},`).join('\n')}\n)`;
let scss = `// ${HEADER}\n@use 'sass:map';\n// Prefer the CSS variables (hx-color('action') → var(--action)) so themes work;\n// the raw maps are for places CSS variables cannot go (media queries, colour maths).\n\n`;
scss += `$hx-themes: (\n${themes.map((id) => `  '${id}': ${sassMap({ ...colors[id], ...shadows[id] }).replace(/\n/g, '\n  ')},`).join('\n')}\n);\n`;
scss += `$hx-spacing: ${sassMap(spacing)};\n$hx-radius: ${sassMap(radius)};\n$hx-layout: ${sassMap(layout)};\n$hx-breakpoints: ${sassMap(breakpoints)};\n`;
scss += `$hx-font-display: ${fonts.display};\n$hx-font-sans: ${fonts.sans};\n$hx-font-mono: ${fonts.mono};\n`;
scss += `$hx-type: (\n${Object.entries(typeStyles).map(([n, s]) => `  '${n}': (family: ${s.family}, size: ${s.fontSize}, line: ${s.lineHeight}, weight: ${s.fontWeight}, tracking: ${s.letterSpacing}),`).join('\n')}\n);\n\n`;
scss += `@function hx-color($name) { @return var(--#{$name}); }\n@function hx-space($name) { @return var(--space-#{$name}); }\n@function hx-radius($name) { @return var(--radius-#{$name}); }\n\n`;
scss += `@mixin hx-down($bp) { @media (max-width: calc(#{map.get($hx-breakpoints, $bp)} - 0.02px)) { @content; } }\n@mixin hx-up($bp) { @media (min-width: map.get($hx-breakpoints, $bp)) { @content; } }\n`;
scss += `@mixin hx-type($name) {\n  $s: map.get($hx-type, $name);\n  @if map.get($s, family) == display { font-family: var(--font-display); } @else { font-family: var(--font-sans); }\n  font-size: var(--type-#{$name}-size); line-height: var(--type-#{$name}-line);\n  font-weight: var(--type-#{$name}-weight); letter-spacing: var(--type-#{$name}-tracking);\n}\n`;
// Sass projects that compile their own CSS emit the variables with `@include hx-css-variables;`
// at the root of their entry file (same output as tokens.css, generated from the same source).
scss += `\n@mixin hx-css-variables {\n${css.split('\n').filter((l) => !l.startsWith('/*')).join('\n')}}\n`;
write('tokens.scss', scss);

// ---------- tokens.ts ----------
const j = (o) => JSON.stringify(o, null, 2);
let ts = `// ${HEADER}\n\nexport const version = ${j(pkg.version)};\nexport const themeIds = ${j(themes)} as const;\nexport type ThemeId = (typeof themeIds)[number];\n\n`;
ts += `/** Colour and shadow values per theme. Use these where CSS variables cannot reach (MUI palette, canvas, video frames). */\nexport const themes = ${j(Object.fromEntries(themes.map((id) => [id, { ...colors[id], ...shadows[id] }])))} as const;\nexport type ColorToken = keyof (typeof themes)['light'];\n\n`;
ts += `export const spacing = ${j(spacing)} as const;\nexport const radius = ${j(radius)} as const;\nexport const layout = ${j(layout)} as const;\nexport const breakpoints = ${j(breakpoints)} as const;\nexport const fonts = ${j(fonts)} as const;\nexport const type = ${j(typeStyles)} as const;\nexport type TypeStyle = keyof typeof type;\n\n`;
ts += `/** var(--name): the themed value, for inline styles in apps that load tokens.css. */\nexport const cssVar = (name: ColorToken | \`space-\${string}\` | \`radius-\${string}\`) => \`var(--\${name})\`;\n`;
write('tokens.ts', ts);

// ---------- theme.js ----------
write('theme.js', `/* ${HEADER}
   Inline this in <head> BEFORE the stylesheet so the page never flashes the wrong theme.
   Follows the device (dark mode, "increase contrast") unless the visitor picked one,
   which is stored under localStorage "helyos-theme". */
(function () {
  var m = function (q) { return window.matchMedia && matchMedia(q).matches; };
  var saved = null; try { saved = localStorage.getItem('helyos-theme'); } catch (e) {}
  var dark = m('(prefers-color-scheme: dark)'), more = m('(prefers-contrast: more)');
  document.documentElement.dataset.theme = saved || (more ? (dark ? 'contrast-dark' : 'contrast') : (dark ? 'dark' : 'light'));
  window.helyosSetTheme = function (id) {
    document.documentElement.dataset.theme = id;
    try { id ? localStorage.setItem('helyos-theme', id) : localStorage.removeItem('helyos-theme'); } catch (e) {}
  };
})();
`);

// ---------- assets ----------
cpSync(join(root, 'assets/fonts'), join(out, 'fonts'), { recursive: true });
cpSync(join(root, 'assets/logo'), join(out, 'logo'), { recursive: true });
cpSync(join(root, 'assets/placeholders'), join(out, 'placeholders'), { recursive: true });
write('VERSION', `${pkg.version}\n`);

console.log(`helyos-design ${pkg.version}: built ${readdirSync(out).length} entries in dist/ (${themes.length} themes, ${t.color.tokens.length} colours, ${Object.keys(typeStyles).length} type styles)`);
