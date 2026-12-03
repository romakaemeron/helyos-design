# Helyos

The design system for Центр хирургии и реабилитации «Гелиос» (Helyos Medical Center), Dnipro and Samar. Use it for every Helyos project: the main site helyos.com.ua, landings (urgent surgery and others), the pharmacy Аптека Пілюля, admin screens, print and social posts. It was extracted from the 2026 redesign of helyos.com.ua. That redesign is the reference implementation: the project "Helyos clinic website redesign" has 51 pages built with these rules.

Read this file first. Then read **Content and data** (`content.md`) before you write any copy, and **Page templates** (`pages.md`) before you lay out a page. Each component's guidelines contain copy-ready markup.

## Character

A calm, clinical, trustworthy clinic site. The look comes from four things:

- **White and pale-blue grounds**, separated by hairlines, not shadows.
- **One blue** for action. The orange-red is used only for emergencies (7-103).
- **Manrope headings over IBM Plex Sans text.** Tight, slightly negative tracking on headings, generous line height in body text.
- **Small radii** (3-8px) and 1px hairline grids where cards share borders.

It should read like a good hospital, not a startup or a spa. There are no gradients, glows, emoji, illustrations of doctors or stock "smiling family" heroes. Real photos of the clinic, the doctors and the ambulance come first.

## Colour

Four themes: Light (the default), Dark, High contrast and High contrast dark. Every colour token has a value in each, so a component written with tokens works in all four without changes. How to switch them is in "Themes and accessibility". The tokens are in the Colors tab, and these are the rules:

| Role | Token | Notes |
| --- | --- | --- |
| Brand | `brand-blue` #1397D4, `brand-teal` #2BB6C9 | The logo's colours. Use them for fills, large numbers and the stats band. Never for small text: white on brand-blue is only 3.3:1. |
| Action | `action` #0C74A8, hover `action-hover` #0A6290, pressed `action-pressed` #08537A | Primary buttons, links, eyebrows, active chips. This is the accessible working blue. |
| Text | `ink`, `text-body`, `text-secondary`, `text-muted` | Headings `ink`, prose `text-body`, cards `text-secondary`, leads and meta `text-muted`. |
| Grounds | `surface`, `surface-tint`, `surface-subtle`, `surface-footer` | Alternate white and tinted sections down the page. Two tinted sections never sit next to each other without a border. |
| Lines | `border`, `border-strong`, `input-border`, `divider` | `border` for cards and grids, `border-strong` for secondary buttons and chips, `input-border` for text inputs (3:1, so the field edge is visible), `divider` for rows inside a card. |
| On action | `on-action` | Text on any `action` fill. White in light themes, near-black in dark ones, where the action blue turns light. Never hard-code `#fff` on a blue button. |
| Emergency | `emergency`, `emergency-text`, `emergency-bg`, `emergency-border`, `call-orange` | Only for 7-103, the ambulance and urgent care. Never decorative. |
| Error | `error`, `error-text`, `error-bg`, `error-border`, `error-ring` | Form mistakes and failed submissions only. Red, so it never gets confused with the orange emergency family. |
| Ambulance | `ambulance-blue` #2F64AA | The background colour of the ambulance photo. Use it behind that photo so the image blends in. |

**A note on the source site.** The 2026 redesign used `brand-blue` for buttons and 13px labels. Those pairs fail WCAG AA (3.3:1). New work uses `action` for anything with text. Change existing pages to `action` the next time they're touched.

## Type

- **Headings:** Manrope 700. Display 58px on the home or landing hero, h1 48px, h2 40px (34px beside a sidebar), prose h2 30px, card titles 17-21px. Tracking -0.015 to -0.025em. Add `text-wrap: balance` on h1 and h2.
- **Text:** IBM Plex Sans 400/500/600. Lead 19px/1.6, prose 17px/1.75 (max 72ch), body 15px/1.6, caption 13px.
- **Eyebrow:** 13px, 600, uppercase, 0.08em tracking, in `action`, placed above every section title.
- **Numbers** (stats, prices) are set in Manrope 700. Prices are written `900 грн` with a non-breaking space before грн.
- Load both families from Google Fonts: `Manrope:wght@400;500;600;700;800`, `IBM+Plex+Sans:wght@400;500;600`, and `IBM+Plex+Mono:wght@400` for placeholders. Cyrillic is supported.

## Layout

- **Container:** max 1320px, 40px side padding (20px under 1100px).
- **Sections:** 88px vertical padding (72px for compact ones).
- **Page hero:** a two-column grid, `1fr 500px`, with a 72px gap and a 440px minimum height, on `surface-tint`.
- **Content with sidebar:** `minmax(0,1fr) 360px` with an 80px gap. The sidebar is sticky at 150px from the top (header 126px plus 24px).
- **Card grids:** 3 or 4 columns with a 24px gap. *Hairline grids* (cells joined by 1px lines) use `gap: 1px` on a `border` background, with `overflow: hidden` and `radius-md` on the wrapper.
- **Responsive:** under 1100px every grid becomes one column, h1 drops to 34px and h2 to 26px. Under 760px h1 is 28px and card padding is 22px.

## Shape and depth

Radii: 3px for chips and badges, 4px for buttons and inputs, 6px for cards and images, 8px for large media. Cards have a 1px `border` and no shadow. Shadows appear only on a form or photo that floats over a hero or the blue callback band (`shadow-raised`, `shadow-on-blue`). Hover states change the border to `action` or the background to `surface-tint`. Nothing lifts or scales.

## Iconography

The site uses almost no icons. Use them only where they help scanning:

- phone, clock, map pin, check and arrow, as inline SVG strokes, 1.6-2px, 16-20px, in `currentColor`;
- `→` as a text arrow in links ("Все врачи →");
- `+` that rotates 45° to close an FAQ item.

No emoji and no icon fonts. The ★★★★★ rating in review cards is text in `action`, with `aria-label="Оценка 5 из 5"`.

## Imagery

Use real photos from the clinic: the operating theatre, wards, branches, the doctors and the ambulance. Doctor portraits are square crops anchored to the top (`object-position: center top`). Never stretch a photo or crop off a face. When a photo is missing, use the striped placeholder (see Image placeholder) with a mono label that says what belongs there, such as "ФОТО — операционная". Don't fill the space with stock photos.

The ambulance photo (Assets → Photography) has a `ambulance-blue` background. Put it on that colour with a horizontal mask fade so it bleeds into the band.

## Assets

- **Logos:** `helyos-logo.svg`, in full colour (`brand-blue` and `brand-teal`). Show it at 44px high in the header and 48px in the footer. Don't recolour it or put it on blue: on a blue ground, use a white-panel header instead.
- **Photography:** `ambulance.jpg`, the main image for urgent care and ambulance pages.

## Accessibility

Text must be 4.5:1 (3:1 at 24px and up) in Light and Dark, and 7:1 in the two high contrast themes. Form control borders and focus rings need 3:1. Use real `<a>` and `<button>` elements, always pair `<label>` with `<input>`, and use `<details>`/`<summary>` for FAQ items. Give icon-only buttons an `aria-label` and decorative SVGs `aria-hidden`. The touch target minimum is 44px. Phone numbers are `tel:` links.

## Using the components

The components are in `components/bundle.js` as `window.Helyos`. There are 25 React 18 components (Header, PageHero, AmbulanceHero, Button, FAQ, CallbackBand, TextField, Alert and the rest). `components/bundle.css` holds all the interactive states: button and link hover, card border hover, the hairline-grid cell tint with a sliding arrow, the FAQ open animation, pressed chips, input focus rings, input error states and the pulsing 7-103 dot. All colours come from tokens, so every component follows the active theme. Every interactive element also has a pressed (`:active`) state, one step darker than hover: buttons scale down to 97% with a Material-style ripple fill from the press point, chips and cards move down 1px, link arrows push further right, and rows and grid cells fill with blue-wash. The press movement is turned off under `prefers-reduced-motion`. Props are typed in `components/index.d.ts`.

To use them, load tokens.css, bundle.css and React 18 with ReactDOM, then bundle.js, then render `React.createElement(Helyos.FAQ, { items: [...] })`. In a Claude Design canvas, mount them by name. Every class is prefixed `hx-`, so it won't clash with page styles.

## Quick start (markup)

Pages are built with inline styles (Claude Design `.dc.html`) or with tokens.css variables (`var(--action)`). Copy the markup from each component's guidelines. They use literal hex values so they work without tokens.css. If you build on tokens.css, swap them for the variables.
