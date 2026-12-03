# Kiosk layer (`kx-`)

`src/kiosk.css` and `react/kiosk.tsx` style the 1080 × 1920 patient kiosk. Load
`kiosk.css` after `helyos.css`. Every size is in CSS pixels on the 1080-wide screen;
the 125 % and 150 % text sizes scale them through `--kx-scale`.

The rule for kiosk screens: **no inline styles for anything that does not change at
run time.** If a screen needs a look that is not here, add a well-named class here
(or a component), sync, and use it. Inline styles are kept only for values that are
measured or computed (a skeleton bone's width, a key's flex grow).

## React components

Labels always come in as props. The design system has no translations.

| Component | What it is |
|---|---|
| `Sheet` | Bottom sheet (Vaul). `title`, optional `lead`, `closeLabel`, `onClose`; optional `bar` (pinned under the title, e.g. a document switcher), `footer` (node, or `(close) => node` so a "Done" button plays the slide-down), `bodyRef` (the scrolling body), `className="kx-sheet--doc"` (tall fixed-height reading sheet for long documents). Use it directly; there are no per-screen wrappers. |
| `LinkButton` | Link-styled action inside running text (`kx-linkbtn`): stays inline and wraps with the sentence, ≥ 48 px touch target without changing line spacing. For consent lines such as "By continuing you agree to the [offer]". |
| `EmptyState` | Icon or picture, title, text, actions. `art` takes the inner SVG of a 24 × 24 line picture (drawn at 60 px, coloured by the tone); `raised` puts it on a white card for tinted screens; `tone="error"`. |
| `Steps` | Numbered progress strip (`kx-steps`). `steps` = labels, `current` = 1-based step, `label` = the list's accessible name. Marks the current step with `aria-current="step"`. |
| `RadioDot` | The round radio mark at the end of a choice row. `on`, `large` (34 px for profile rows). |
| `Stepper` | Quantity stepper − value + (`kx-stepper`): `value`, `min`, `max` (clamped; the button at a limit is disabled), `onChange`, `label` (group name), `decLabel` / `incLabel`; `compact` = 64 px buttons for list rows. Square ends, never a pill. |
| `Success` | "Done" strip with a tick on the accent wash, `role="status"`. |
| `TypedValue` | Read-only field that shows what the on-screen keyboard typed, with a caret and a placeholder. `big` (e-mail), `tall` (multi-line comment), `invalid`. |
| `TextKeyboard` | Full keyboard for free text or an e-mail address. `kind="text" \| "email"`, start `layout` (`ua` / `ru` / `en`; the layout key switches), `labels` for the key names. Calls `onKey` with the text to add, `BS` or `CLEAR`; use `applyKey()` to apply it. |
| `FlexKeyboard` | Lower-level keyboard where each key can grow (`FlexKey.grow`), be an alternate colour (`alt`) or have its own accessible name. `wide` = taller 84 px keys for the e-mail keyboard. `TextKeyboard` is built on it. |

## Class families

Grouped as in the "Screen building blocks" section of `src/kiosk.css`.

- **Screen frame** – `kx-screen` (+ `--subtle`, `--fixed`), `kx-scroll` (+ `--contain`), `kx-gutter`,
  `kx-body--fill/--snug/--stack/--tight/--panel`, `kx-group`, `kx-panel`, `kx-spacer`, `kx-sentinel`, `kx-block`.
- **Headings and type** – `kx-head--tint/--booking/--home/--doctor/--stepped`, `kx-head__aside`, `kx-head__row--wrap`,
  `kx-h1--xl/--lg/--sm/--xs`, `kx-h2--sm`, `kx-h3--lg`, `kx-lead--sm`, `kx-caption`, `kx-label--sm`, `kx-strong`,
  `kx-tag--md/--lg`, `kx-subhead`, `kx-link` (+ `--sm`, `--wrap`), `kx-textbtn`, `kx-footnote`.
- **Buttons and action rows** – `kx-btn--tall` (104 px / 30 px text), `--mid` (80 / 24), `--snug`, `--roomy`, `--wide`,
  `--dim` (looks disabled, still pressable); `kx-actions` (1 : 1.6, `--even`), `kx-actions-row`,
  `kx-actionbar` (sticky bottom bar, `--row`, `--pair`).
- **Chips** – `kx-chips--square` (radius-sm chips for filter rows, e.g. catalogue categories).
- **Forms** – `kx-stepper` (+ `--compact`, `__btn`, `__value`), `kx-field--tight`, `kx-field__error`, `kx-email-input`, `kx-typed*`, `kx-kbd--fluid`, `kx-kbd--wide`,
  `kx-radiolist`, `kx-radiorow`, `kx-radiodot`, `kx-switchrow`, `kx-success`, `kx-note`, `kx-notice--inline`, `kx-spin-row`.
- **Booking** – `kx-steps*`, `kx-steps-band`, `kx-chosen*`, `kx-select*`, `kx-dates`, `kx-datechip*`, `kx-slotday*`,
  `kx-timegrid` (+ `--3`, `--4`), `kx-timechip*`, `kx-slotchip*`, `kx-cal__*`, `kx-confirm*`, `kx-summary__*`, `kx-done__*`.
- **Doctor cards and profile** – `kx-cards*`, `kx-slotcard__*`, `kx-service__price`, `kx-doctor__*`, `kx-checklist`,
  `kx-folds` (on `hx-faq`), `kx-fold__*`, `kx-problem`.
- **Directions** – `kx-dirgrid*`, `kx-direction__body`, `kx-svcrow*`, `kx-rowarrow`, `kx-center*`.
- **Content screens** – `kx-promo__*`, `kx-promo-note*`, `kx-review*`, `kx-rating*`, `kx-mapframe`, `kx-pharmacy__*`,
  `kx-pharmacy-card*`, `kx-message*` (404 and crash screen).
- **Frame (menu, accessibility, idle)** – `kx-menu__*`, `kx-swatch--<theme>`, `kx-aa` (+ `--100/--125/--150`),
  `kx-rowcard--profile`, `kx-a11y__*`, `kx-themepreview--<theme>`, `kx-scrim--solid`, `kx-ending`.
- **Legal** – `kx-ack` (consent line under a sign-in action, no tick box), `kx-linkbtn`, `kx-legal` (long-form
  document text: `kx-legal__h2/__h3/__h4`, `__marker`, `__center`, `__right`, `__strong`, `__source`), `kx-legal-loading`,
  `kx-sheet--doc`, `kx-sheet__bar`, `kx-sheet__foot`, `kx-segmented--text` (wrapping labels, stacked at 125/150 %).
- **Skeletons** – `kx-bone--slot`, `--slot-lg`, `--inline`, `kx-skel-lines`, `kx-empty--raised`, `kx-empty__icon--error`.

State is set with `is-*` classes (`is-on`, `is-off`, `is-done`, `is-current`, `is-past`) or the
ARIA attribute the control already has (`aria-pressed`, `aria-checked`), never with inline colours.
