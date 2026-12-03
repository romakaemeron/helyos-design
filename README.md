# Helyos design system

The one place where the look of every Helyos Medical Center project is defined:
helyos.com.ua, the surgery site, landings, the patient kiosk, admin screens, videos.
Change a colour, a radius or a button here, sync, and every project follows.

Rules for writing, layout and imagery: [`docs/guidelines.md`](docs/guidelines.md) (read first),
[`docs/themes.md`](docs/themes.md), [`docs/pages.md`](docs/pages.md), [`docs/content.md`](docs/content.md),
[`docs/kiosk.md`](docs/kiosk.md) (the `kx-` kiosk layer: components and class families).

## What is in it

| Source | Built to `dist/` | Used by |
|---|---|---|
| `tokens/tokens.json` – colours (4 themes), type, spacing, radii, shadows, layout | `tokens.css` (CSS variables), `tokens.scss`, `tokens.ts`, `type.css` | everything |
| `src/components.css`, `src/interaction.css` – every `hx-` component and its states | `components.css` | every web project |
| `assets/fonts` – Manrope, IBM Plex Sans (Latin + Cyrillic, self-hosted) | `fonts/`, `fonts.css` | every web project |
| `assets/logo` | `logo/` | everything |
| – | `helyos.css` = fonts + tokens + type + components in one file | most projects load only this |
| – | `theme.js` – picks Light/Dark/High contrast before first paint | sites that support themes |
| `src/kiosk.css` – the `kx-` layer for the 1080 × 1920 touch kiosk: frame, big buttons, keypad, on-screen keyboard, tiles, sheets, screen building blocks (booking, doctor, content, menu), motion, text size 100/125/150 % | `kiosk.css` | the kiosk (load after `helyos.css`) |
| `react/` – the 25 website components + the kiosk set in `react/kiosk.tsx` (TopBar, BottomBar, KxButton, PageHead, Keypad, Keyboard, TextKeyboard, TypedValue, Steps, RadioDot, Success, Tile, PersonCard, RowCard, EmptyState, Modal, Sheet, Drawer, …) + `installRipple()` | (copied with `--react`) | kiosk, React sites, Remotion videos |

`tokens.json` is the same file as the *Helyos* design-system artifact in Claude
(the visual catalogue). Edit it in either place and keep the other in step.

## Use it in a project

Projects do not link to this repo at run time. Each one carries a **pinned copy**,
so a change here reaches a site only when that site is synced, tested and deployed:

```bash
npm install
npm run sync -- ../helyos/resources/helyos-design          # Laravel sites: CSS, Sass, fonts, logo
npm run sync -- ../HeliosKiosk/src/design --react          # React apps: + components
npm run sync -- ../helyos/resources/helyos-design --check  # fails if someone edited the copy
```

Then, per stack:

- **Plain HTML / Blade:** load `helyos.css`, print the markup from `docs/guidelines.md`
  (`<a class="hx-btn hx-btn--primary">`). Sass can `@use '…/helyos-design/tokens'` for
  `hx-color('action')`, `@include hx-type(h2)`, `@include hx-down(lg)`.
- **React / Next.js:** `import '…/design/helyos.css'` once, then
  `import { Button, FAQ, TextField } from '…/design/react'`. Wrap the app in
  `<HelyosProvider link={NextLink}>` so links stay client-side.
- **MUI:** build the palette from `themes.light` / `themes.dark` in `tokens.ts`.
- **Remotion / canvas / email:** use the raw values in `tokens.ts` (`themes.light.action`).

## Change the design

1. Edit `tokens/tokens.json` (colours, type…) or `src/*.css` (components).
2. `npm test` – rebuilds, checks WCAG contrast in all four themes, type-checks the React components.
3. Commit, bump `version` in `package.json` for anything visible.
4. `npm run sync -- <project>` for each project, check it there, deploy it the usual way.

Kiosk components hold no copy: every word comes in through props, so translations stay in the app.
Themes and text size are attributes on `<html>`: `data-theme="light|dark|contrast|contrast-dark"`,
`data-scale="100|125|150"` (the kiosk zooms the whole frame).

Naming: CSS variables are the token names (`--action`, `--surface-tint`); every class
starts with `hx-`, so nothing clashes with Bootstrap or a site's own styles.

## Licence

Code: MIT. Fonts: SIL Open Font License 1.1 (Manrope © The Manrope Project Authors,
IBM Plex © IBM Corp.). The Helyos name, logo and photographs belong to Helyos Medical
Center and are **not** covered by the MIT licence.
