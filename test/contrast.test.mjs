// Guards the accessibility promise in docs/themes.md: a token edit that breaks
// contrast in any of the four themes fails `npm test` before it reaches a site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const t = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
const themes = t.color.themes.map((x) => x.id);
const c = (name, theme) => {
  const tok = t.color.tokens.find((x) => x.name === name);
  assert.ok(tok, `unknown token ${name}`);
  return typeof tok.value === 'object' ? tok.value[theme] : tok.value;
};
const lum = (hex) => {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const TEXT = ['ink', 'text-body', 'text-secondary', 'text-muted', 'action', 'action-hover', 'emergency-text', 'error-text'];
const GROUNDS = ['surface', 'surface-tint', 'surface-subtle'];

for (const theme of themes) {
  const hc = theme.startsWith('contrast');
  const min = hc ? 7 : 4.5;
  test(`${theme}: text tokens reach ${min}:1 on every ground`, () => {
    for (const fg of TEXT) for (const bg of GROUNDS) {
      const r = ratio(c(fg, theme), c(bg, theme));
      assert.ok(r >= min, `${fg} on ${bg} is ${r.toFixed(2)}:1`);
    }
  });
  test(`${theme}: on-action text on action fills`, () => {
    for (const bg of ['action', 'action-hover', 'action-pressed']) {
      const r = ratio(c('on-action', theme), c(bg, theme));
      assert.ok(r >= 4.5, `on-action on ${bg} is ${r.toFixed(2)}:1`);
    }
  });
  test(`${theme}: input borders are visible`, () => {
    const r = ratio(c('input-border', theme), c('surface', theme));
    assert.ok(r >= (hc ? 4.5 : 3), `input-border is ${r.toFixed(2)}:1`);
  });
}
