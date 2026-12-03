// Copies the built system into a project as a pinned, read-only vendor folder.
//
//   npm run sync -- ../helyos/resources/helyos-design          (Laravel: CSS/Sass/fonts/logo)
//   npm run sync -- ../HeliosKiosk/src/design --react          (React apps: + components)
//   npm run sync -- <dir> --check                              (exit 1 if <dir> differs: someone edited the copy)
//
// The folder is wholly owned by this script: it is replaced on every sync, and a
// stamp file records the version and commit, so each project shows exactly which
// design-system version it runs. Change the design HERE, never in a copy.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith('--'));
const withReact = args.includes('--react');
const check = args.includes('--check');
if (!target) { console.error('usage: npm run sync -- <target-dir> [--react] [--check]'); process.exit(2); }
const dest = resolve(process.cwd(), target);
const STAMP = 'HELYOS-DESIGN.txt';

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
let commit = 'uncommitted';
try {
  commit = execSync('git rev-parse --short HEAD', { cwd: root }).toString().trim();
  if (execSync('git status --porcelain', { cwd: root }).toString().trim()) commit += '+local-changes';
} catch { /* not a git checkout */ }

const files = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? files(p) : [p];
});
const hashTree = (dir) => {
  const h = createHash('sha256');
  for (const f of files(dir).filter((f) => !f.endsWith(STAMP)).sort()) h.update(relative(dir, f)).update(readFileSync(f));
  return h.digest('hex').slice(0, 16);
};

if (check) {
  const stamp = existsSync(join(dest, STAMP)) ? readFileSync(join(dest, STAMP), 'utf8') : '';
  const want = /content-hash: (\w+)/.exec(stamp)?.[1];
  const got = existsSync(dest) ? hashTree(dest) : 'missing';
  if (!want || want !== got) { console.error(`${dest}: edited by hand or out of date (stamp ${want ?? 'none'}, files ${got}). Re-run sync from helyos-design.`); process.exit(1); }
  console.log(`${dest}: matches ${/version: (.+)/.exec(stamp)?.[1]}`);
  process.exit(0);
}

execSync('node scripts/build.mjs', { cwd: root, stdio: 'inherit' });
if (existsSync(dest) && !existsSync(join(dest, STAMP)) && readdirSync(dest).length) {
  console.error(`${dest} exists and was not made by this script; refusing to overwrite it.`);
  process.exit(1);
}
rmSync(dest, { recursive: true, force: true });
mkdirSync(dest, { recursive: true });
cpSync(join(root, 'dist'), dest, { recursive: true });
if (withReact) cpSync(join(root, 'react'), join(dest, 'react'), { recursive: true });
const hash = hashTree(dest);
writeFileSync(join(dest, STAMP), [
  'Helyos design system – a COPY. Do not edit files in this folder.',
  'Change github.com/romakaemeron/helyos-design, then run there:',
  `  npm run sync -- ${relative(root, dest)}${withReact ? ' --react' : ''}`,
  '',
  `version: ${pkg.version} (${commit})`,
  `content-hash: ${hash}`,
  '',
].join('\n'));
console.log(`synced ${pkg.version} (${commit}) → ${dest}${withReact ? ' (with React components)' : ''}`);
