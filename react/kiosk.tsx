'use client';
// Kiosk components (1080 × 1920 touch screen). Styles: dist/kiosk.css, loaded
// after helyos.css. They hold no copy of their own: every visible word comes in
// through props, so the app's translations stay the only place text lives.
import * as React from 'react';
import { createPortal } from 'react-dom';
import { Drawer as Vaul } from 'vaul';
import { A, cx } from './core';

/* ---------- Icons (24-unit, stroke = currentColor) ----------------------- */
type IconName = 'back' | 'arrow' | 'menu' | 'home' | 'exit' | 'a11y' | 'search' | 'close' | 'error' | 'info' | 'lock'
  | 'shield' | 'speaker' | 'backspace' | 'sort' | 'calendar' | 'clock' | 'pin' | 'mail' | 'star' | 'check' | 'empty-search' | 'offline' | 'user' | 'phone' | 'plus' | 'filter' | 'chevron' | 'globe' | 'pharmacy'
  | 'bag' | 'minus' | 'trash';
const PATHS: Record<IconName, React.ReactNode> = {
  back: <><path d="M19 12H5" /><path d="M11 6l-6 6 6 6" /></>,
  arrow: <><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></>,
  menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  home: <><path d="M4 11l8-7 8 7" /><path d="M6 10v10h12V10" /><path d="M10 20v-6h4v6" /></>,
  exit: <><path d="M9 4H5v16h4" /><path d="M14 8l4 4-4 4" /><path d="M18 12H9" /></>,
  a11y: <><circle cx="12" cy="4.5" r="1.6" /><path d="M5 8.5l7 1.5 7-1.5" /><path d="M12 10v5" /><path d="M8.5 21l3.5-6 3.5 6" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
  close: <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>,
  error: <><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5" /><path d="M12 16.5h.01" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8h.01" /></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  shield: <><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" /><path d="M9 12l2 2 4-4" /></>,
  speaker: <><path d="M11 5 6 9H3v6h3l5 4V5z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></>,
  backspace: <><path d="M21 5H9l-6 7 6 7h12z" /><path d="M17 9l-6 6" /><path d="M11 9l6 6" /></>,
  sort: <><path d="M7 4v16" /><path d="M3 16l4 4 4-4" /><path d="M17 20V4" /><path d="M13 8l4-4 4 4" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17" /><path d="M8 3v4" /><path d="M16 3v4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  pin: <><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5 12 13l8.5-6.5" /></>,
  star: <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  'empty-search': <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /><path d="M8.5 8.5l5 5" /><path d="M13.5 8.5l-5 5" /></>,
  offline: <><path d="M2 8.5a15 15 0 0 1 20 0" /><path d="M5 12a10 10 0 0 1 14 0" /><path d="M8.5 15.5a5 5 0 0 1 7 0" /><path d="M12 19h.01" /><path d="M3 3l18 18" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  filter: <><path d="M4 6h16" /><path d="M7 12h10" /><path d="M10 18h4" /></>,
  chevron: <path d="M9 6l6 6-6 6" />,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9" /><path d="M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9" /></>,
  // Pharmacy: the equal-armed pharmacy cross as an outline (not the protected red-cross emblem).
  pharmacy: <path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z" />,
  // Reservation basket: a carrier bag (not a shopping cart – the kiosk only reserves, payment is at the counter).
  bag: <><path d="M5 8h14l-1 12.5H6z" /><path d="M9 10V6.5a3 3 0 0 1 6 0V10" /></>,
  minus: <path d="M5 12h14" />,
  trash: <><path d="M4 7h16" /><path d="M10 7V4.5h4V7" /><path d="M6.5 7l1 13h9l1-13" /><path d="M10 11v5.5" /><path d="M14 11v5.5" /></>,
};
export function Icon({ name, size = 30, strokeWidth = 1.9, className, style }: { name: IconName; size?: number; strokeWidth?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill={name === 'star' ? 'currentColor' : 'none'} stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} style={style}>{PATHS[name]}</svg>
  );
}
export type { IconName };

/* ---------- Buttons ------------------------------------------------------ */
export interface KxButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'xl' | 'lg' | 'md' | 'sm' | 'bar' | 'icon';
  block?: boolean;
  href?: string;
  icon?: IconName;
  busy?: boolean;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  type?: 'button' | 'submit';
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
  'aria-pressed'?: boolean;
  /** The button opens a sheet or dialog. */
  'aria-haspopup'?: 'dialog';
  children?: React.ReactNode;
}
/** The one kiosk button. `busy` shows a spinner and blocks presses; `disabled` greys it out. */
export function KxButton({ variant = 'primary', size = 'xl', block, href, icon, busy, disabled, onClick, type = 'button', className, style, children, ...aria }: KxButtonProps) {
  const cls = cx('hx-btn', `hx-btn--${variant}`, 'kx-btn', `kx-btn--${size}`, block && 'kx-btn--block', variant === 'secondary' && icon && 'kx-btn--accent-icon', className);
  const body = <>{busy ? <span className="kx-spinner" aria-hidden="true" /> : icon ? <Icon name={icon} /> : null}{children}</>;
  if (href && !disabled && !busy) return <A href={href} className={cls} style={style} onClick={onClick} {...aria}>{body}</A>;
  return <button type={type} className={cls} style={style} onClick={onClick} disabled={disabled || busy} aria-busy={busy || undefined} {...aria}>{body}</button>;
}

/* ---------- Frame -------------------------------------------------------- */
export function TopBar({ left, logo, right }: { left?: React.ReactNode; logo: React.ReactNode; right?: React.ReactNode }) {
  return <header className="kx-topbar"><div>{left}</div><div className="kx-topbar__logo">{logo}</div><div>{right}</div></header>;
}
export function BottomBar({ left, center, right }: { left?: React.ReactNode; center?: React.ReactNode; right?: React.ReactNode }) {
  return <footer className="kx-bottombar"><div>{left}</div><div>{center}</div><div>{right}</div></footer>;
}
/** Equaliser shown while the screen is read aloud. */
export const Equaliser = () => <span className="kx-eq" aria-hidden="true"><span /><span /><span /></span>;

/* ---------- Headings ----------------------------------------------------- */
export interface PageHeadProps { eyebrow?: React.ReactNode; eyebrowIcon?: IconName; title: React.ReactNode; lead?: React.ReactNode; aside?: React.ReactNode; hero?: boolean; children?: React.ReactNode; className?: string }
/** Page title block: eyebrow, h1, optional lead, a right-aligned aside (counts), and children (search, chips). */
export function PageHead({ eyebrow, eyebrowIcon, title, lead, aside, hero, children, className }: PageHeadProps) {
  return (
    <section className={cx('kx-head', 'kx-anim-head', hero && 'kx-head--hero', className)}>
      {eyebrow ? <p className="kx-eyebrow">{eyebrowIcon ? <Icon name={eyebrowIcon} size={22} strokeWidth={2} /> : null}{eyebrow}</p> : null}
      {aside ? <div className="kx-head__row"><h1 className="kx-h1">{title}</h1><div className="kx-meta kx-head__aside">{aside}</div></div> : <h1 className="kx-h1">{title}</h1>}
      {lead ? <p className="kx-lead">{lead}</p> : null}
      {children}
    </section>
  );
}

/* ---------- Notices ------------------------------------------------------ */
export function Notice({ tone = 'neutral', icon, title, children, small, className }: { tone?: 'neutral' | 'error' | 'info'; icon?: IconName; title?: React.ReactNode; children?: React.ReactNode; small?: boolean; className?: string }) {
  const ic = icon ?? (tone === 'error' ? 'error' : 'info');
  return (
    <div className={cx('kx-notice', tone !== 'neutral' && `kx-notice--${tone}`, small && 'kx-notice--small', 'kx-swap', className)} role={tone === 'error' ? 'alert' : undefined}>
      <Icon name={ic} size={small ? 30 : 34} strokeWidth={1.8} />
      <div className="kx-notice__body">
        {title ? <div className="kx-notice__title">{title}</div> : null}
        {children ? <div className="kx-notice__text">{children}</div> : null}
      </div>
    </div>
  );
}

/* ---------- Phone / code entry ------------------------------------------ */
export function Keypad({ onKey, clearLabel, backLabel }: { onKey: (k: string) => void; clearLabel: string; backLabel: string }) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'B'];
  return (
    <div className="kx-keypad kx-stagger">
      {keys.map((k) => (
        <button key={k} type="button" className="hx-chip" onClick={() => onKey(k === 'C' ? 'CLEAR' : k === 'B' ? 'BS' : k)}
          aria-label={k === 'C' ? clearLabel : k === 'B' ? backLabel : k}>
          {k === 'C' ? <span className="kx-keypad__word">{clearLabel}</span> : k === 'B' ? <Icon name="backspace" size={40} strokeWidth={1.8} /> : <span className="kx-keypad__digit">{k}</span>}
        </button>
      ))}
    </div>
  );
}
/** 9 national digits → "+380 (98) 450-10-09", with underscores for the missing ones. */
export const formatUaPhone = (digits: string) => {
  const s = digits.padEnd(9, '_');
  return `+380 (${s.slice(0, 2)}) ${s.slice(2, 5)}-${s.slice(5, 7)}-${s.slice(7, 9)}`;
};
export function BigValue({ id, label, value, invalid }: { id: string; label: string; value: React.ReactNode; invalid?: boolean }) {
  return (
    <div className="kx-field kx-swap">
      <label htmlFor={id} className="kx-label">{label}</label>
      <output id={id} className="kx-bigvalue" aria-invalid={invalid || undefined} aria-live="polite">{value}</output>
    </div>
  );
}
export function CodeCells({ label, value, length = 6, invalid }: { label: string; value: string; length?: number; invalid?: boolean }) {
  return (
    <div className="kx-field kx-swap">
      <div className="kx-label">{label}</div>
      <div className="kx-cells kx-stagger" aria-invalid={invalid || undefined} aria-label={label} role="group" style={{ ['--kx-cells' as string]: length }}>
        {Array.from({ length }, (_, i) => <div key={i} className={cx('kx-cell', !invalid && i === value.length && 'is-current')}>{value[i] ?? ''}</div>)}
      </div>
    </div>
  );
}

/* ---------- Search + on-screen keyboard --------------------------------- */
export interface SearchFieldProps { value: string; placeholder: string; label: string; clearLabel: string; active?: boolean; onFocus?: () => void; onClear?: () => void; onChange?: (v: string) => void }
/** A search box that never opens the system keyboard (inputMode="none"); pair it with <Keyboard>. */
export function SearchField({ value, placeholder, label, clearLabel, active, onFocus, onClear, onChange }: SearchFieldProps) {
  return (
    <label className={cx('kx-search', active && 'is-active')}>
      <Icon name="search" size={34} strokeWidth={2} />
      <span className="hx-sr-only">{label}</span>
      <input type="search" inputMode="none" autoComplete="off" value={value} placeholder={placeholder}
        onFocus={onFocus} onClick={onFocus} onChange={(e) => onChange?.(e.target.value)} />
      {value ? <button type="button" className="hx-btn hx-btn--secondary kx-swap" onClick={onClear} aria-label={clearLabel}><Icon name="close" size={28} strokeWidth={2} /></button> : null}
    </label>
  );
}

export const KEYBOARD_LAYOUTS = {
  ua: ['йцукенгшщзхї', 'фівапролджє', 'ячсмитьбю'],
  ru: ['йцукенгшщзхъ', 'фывапролджэ', 'ячсмитьбю'],
  en: ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'],
} as const;
export type KeyboardLayout = keyof typeof KEYBOARD_LAYOUTS;
/** Label of the layout-switch key that leads TO a layout. */
export const KEYBOARD_NAMES: Record<KeyboardLayout, string> = { ua: 'УКР', ru: 'РУС', en: 'ENG' };
/** Layout-switch order: Ukrainian ↔ English is one tap (e-mails, Latin names), Russian after English. */
export const nextKeyboardLayout = (l: KeyboardLayout): KeyboardLayout => (l === 'ua' ? 'en' : l === 'en' ? 'ru' : 'ua');
/** The extra letter key next to space: ’ (Ukrainian apostrophe), ё (Russian), - (English). */
export const KEYBOARD_EXTRA: Record<KeyboardLayout, string> = { ua: '’', ru: 'ё', en: '-' };
export interface KeyboardProps {
  layout?: KeyboardLayout;
  /** Called with a character, ' ', 'BS', 'CLEAR' or 'DONE'. */
  onKey: (k: string) => void;
  /** Shows a layout switch key when given. */
  onLayout?: (next: KeyboardLayout) => void;
  labels: { keyboard: string; backspace: string; clear: string; space: string; done: string; apostrophe: string };
}
export function Keyboard({ layout = 'ua', onKey, onLayout, labels }: KeyboardProps) {
  const rows = KEYBOARD_LAYOUTS[layout];
  const next = nextKeyboardLayout(layout);
  const k = (label: string, w: number, code = label, o: { alt?: boolean; primary?: boolean; aria?: string } = {}) => (
    <button key={code + label} type="button" className={cx(o.primary ? 'hx-btn hx-btn--primary' : 'hx-chip', (o.alt || o.primary) && 'kx-kbd__alt')}
      style={{ width: w }} aria-label={o.aria ?? label} onMouseDown={(e) => e.preventDefault()} onClick={() => onKey(code)}>{label}</button>
  );
  return (
    <div className="kx-kbd" role="group" aria-label={labels.keyboard}>
      <div className="kx-kbd__row">{rows[0].split('').map((c) => k(c, 78))}</div>
      <div className="kx-kbd__row">{rows[1].split('').map((c) => k(c, 78))}</div>
      <div className="kx-kbd__row">{rows[2].split('').map((c) => k(c, 78))}{k('⌫', 160, 'BS', { alt: true, aria: labels.backspace })}</div>
      <div className="kx-kbd__row">
        {k(labels.clear, 200, 'CLEAR', { alt: true })}
        {onLayout ? <button type="button" className="hx-chip kx-kbd__alt" style={{ width: 100 }} onMouseDown={(e) => e.preventDefault()} onClick={() => onLayout(next)}>{KEYBOARD_NAMES[next]}</button> : null}
        {k(labels.space, onLayout ? 352 : 460, ' ', { alt: true, aria: labels.space })}
        {k(KEYBOARD_EXTRA[layout], 78, KEYBOARD_EXTRA[layout], layout === 'ua' ? { aria: labels.apostrophe } : {})}
        {k(labels.done, 240, 'DONE', { primary: true })}
      </div>
    </div>
  );
}
/** Applies a Keyboard key to a string. */
export const applyKey = (value: string, key: string, max = 80) =>
  key === 'BS' ? value.slice(0, -1) : key === 'CLEAR' ? '' : key === 'DONE' ? value : (value + key).slice(0, max);

/** One key of a FlexKeyboard. `code` is what onKey receives (default: the label); `grow` = width in letter keys. */
export interface FlexKey { label: string; code?: string; grow?: number; alt?: boolean; aria?: string }
/**
 * Keyboard whose keys share the row width (flex), so it fits inside a sheet and at 150 % text size.
 * `wide`: keys up to 84px instead of 78, 22px labels on the wide keys, labels never wrap.
 */
export function FlexKeyboard({ rows, label, onKey, wide }: { rows: FlexKey[][]; label: string; onKey: (code: string) => void; wide?: boolean }) {
  return (
    <div className={cx('kx-kbd', 'kx-kbd--fluid', wide && 'kx-kbd--wide')} role="group" aria-label={label}>
      {rows.map((row, i) => (
        <div key={i} className="kx-kbd__row">
          {row.map((k) => {
            const code = k.code ?? k.label;
            return (
              <button key={code + k.label} type="button" className={cx('hx-chip', k.alt && 'kx-kbd__alt')}
                style={k.grow != null && k.grow !== 1 ? { ['--kx-grow' as string]: k.grow } : undefined}
                aria-label={k.aria ?? k.label} onMouseDown={(e) => e.preventDefault()} onClick={() => onKey(code)}>
                {k.label}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
export interface TextKeyboardProps {
  /** `text`: letters of the chosen layout + punctuation and a layout switch. `email`: digits, Latin letters, @ . _ - and ".com". */
  kind: 'text' | 'email';
  /** Layout to open with (`text` only). */
  layout?: KeyboardLayout;
  /** Called with a character, ' ', 'BS' or 'CLEAR' (apply it with applyKey). */
  onKey: (code: string) => void;
  labels: { keyboard: string; backspace: string; clear: string; space: string; layout: string; apostrophe: string };
}
/** On-screen keyboard for typing inside a sheet (review text, an e-mail address); pair it with <TypedValue>. */
export function TextKeyboard({ kind, layout: initial = 'ua', onKey, labels }: TextKeyboardProps) {
  const [layout, setLayout] = React.useState<KeyboardLayout>(initial);
  const letters = (s: string): FlexKey[] => s.split('').map((c) => ({ label: c }));
  const bs: FlexKey = { label: '⌫', code: 'BS', grow: 2, alt: true, aria: labels.backspace };
  let rows: FlexKey[][];
  if (kind === 'email') {
    const [r1, r2, r3] = KEYBOARD_LAYOUTS.en;
    rows = [
      letters('1234567890'),
      letters(r1),
      letters(r2),
      [...letters(r3), bs],
      [{ label: labels.clear, code: 'CLEAR', grow: 2.2, alt: true }, { label: '@' }, { label: '.' }, { label: '_' }, { label: '-' }, { label: '.com', grow: 1.6, alt: true }, { label: '@gmail.com', grow: 3, alt: true }],
    ];
  } else {
    const [r1, r2, r3] = KEYBOARD_LAYOUTS[layout];
    rows = [
      letters(r1),
      letters(r2),
      [...letters(r3), bs],
      [
        { label: KEYBOARD_NAMES[nextKeyboardLayout(layout)], code: 'LAYOUT', grow: 1.4, alt: true, aria: labels.layout },
        { label: ',' },
        { label: labels.space, code: ' ', grow: 5, alt: true },
        { label: '.' }, { label: '!' }, { label: '?' },
        layout === 'ua' ? { label: '’', aria: labels.apostrophe } : { label: KEYBOARD_EXTRA[layout] },
      ],
    ];
  }
  return <FlexKeyboard rows={rows} label={labels.keyboard} onKey={(code) => (code === 'LAYOUT' ? setLayout(nextKeyboardLayout) : onKey(code))} />;
}
/** Typed text with a caret: the kiosk keyboard types it, so it is an <output>, not an input. */
export function TypedValue({ id, value, placeholder, invalid, big, tall }: { id: string; value: string; placeholder?: string; invalid?: boolean; big?: boolean; tall?: boolean }) {
  return (
    <output id={id} aria-live="polite" className={cx('kx-input', 'kx-typed', big && 'kx-typed--big', tall && 'kx-typed--tall')} data-invalid={invalid || undefined}>
      {value ? value : placeholder ? <span className="kx-typed__placeholder">{placeholder}</span> : null}
      <span aria-hidden="true" className="kx-typed__caret" />
    </output>
  );
}

/* ---------- Chips, segmented, switch, tabs ------------------------------ */
export interface ChipOption<T extends string> { value: T; label: React.ReactNode; ariaLabel?: string }
export function ChipGroup<T extends string>({ options, value, onChange, label, tall, className }: { options: ChipOption<T>[]; value: T; onChange: (v: T) => void; label: string; tall?: boolean; className?: string }) {
  return (
    <div className={cx('kx-chips', className)} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" className={cx('hx-chip', tall && 'kx-chip--tall')} aria-pressed={value === o.value} aria-label={o.ariaLabel} onClick={() => onChange(o.value)}>{o.label}</button>
      ))}
    </div>
  );
}
/** `className="kx-segmented--text"` = longer labels that may wrap (stacks at 125/150 %). */
export function Segmented<T extends string>({ options, value, onChange, label, className }: { options: Array<{ value: T; big: React.ReactNode; small?: React.ReactNode }>; value: T; onChange: (v: T) => void; label: string; className?: string }) {
  return (
    <div className={cx('kx-segmented', className)} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          <span className="kx-segmented__big">{o.big}</span>{o.small ? <span className="kx-segmented__small">{o.small}</span> : null}
        </button>
      ))}
    </div>
  );
}
export function SwitchRow({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="hx-chip kx-switchrow" onClick={() => onChange(!checked)}>
      <span>{children}</span><span className="kx-switch" aria-hidden="true"><span /></span>
    </button>
  );
}
export function Tabs<T extends string>({ tabs, value, onChange, label }: { tabs: Array<{ value: T; label: React.ReactNode }>; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div className="kx-tabs" role="tablist" aria-label={label}>
      {tabs.map((t) => <button key={t.value} type="button" role="tab" aria-selected={value === t.value} onClick={() => onChange(t.value)}>{t.label}</button>)}
    </div>
  );
}

/** Quantity stepper: − value +. The value is clamped to [min, max]; a button at its limit is disabled.
 *  Square ends (radius-sm), never a pill. `compact` = 64 px buttons for list rows (basket lines). */
export function Stepper({ value, min = 1, max = 10, onChange, label, decLabel, incLabel, compact, className }: {
  value: number; min?: number; max?: number; onChange: (v: number) => void; label: string; decLabel: string; incLabel: string; compact?: boolean; className?: string;
}) {
  const set = (v: number) => onChange(Math.min(max, Math.max(min, v)));
  return (
    <div className={cx('kx-stepper', compact && 'kx-stepper--compact', className)} role="group" aria-label={label}>
      <button type="button" className="kx-stepper__btn" onClick={() => set(value - 1)} disabled={value <= min} aria-label={decLabel}>
        <Icon name="minus" size={30} strokeWidth={2.2} />
      </button>
      <output className="kx-stepper__value" aria-live="polite">{value}</output>
      <button type="button" className="kx-stepper__btn" onClick={() => set(value + 1)} disabled={value >= max} aria-label={incLabel}>
        <Icon name="plus" size={30} strokeWidth={2.2} />
      </button>
    </div>
  );
}

/* ---------- Cards -------------------------------------------------------- */
export const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');

/** Round photo, or initials (`label` overrides the ones taken from `name`). */
export function Avatar({ name, label, photo, size = 104 }: { name: string; label?: string; photo?: string | null; size?: number }) {
  return <span className="kx-avatar" aria-hidden="true" style={{ ['--kx-avatar' as string]: `${size}px` }}>{photo ? <img src={photo} alt="" /> : label ?? initials(name)}</span>;
}
export interface DoctorPhotoProps {
  /** Photo URL; missing or failing to load shows the theme's no-photo illustration. */
  src?: string | null;
  /** Doctor's name – the image's alt text. */
  name: string;
  /** Square size in px, or "fill" to fill the parent (cards). */
  size?: number | 'fill';
  radius?: number;
  className?: string;
}
/** A doctor's photo, or the theme-aware no-photo illustration (never initials). */
export function DoctorPhoto({ src, name, size = 160, radius, className }: DoctorPhotoProps) {
  const [broken, setBroken] = React.useState(false);
  React.useEffect(() => setBroken(false), [src]);
  // A fixed size goes through --kx-photo-size and "fill" through a class, so kiosk.css can lay photos out per text size.
  const style: React.CSSProperties = { ...(size === 'fill' ? null : { ['--kx-photo-size' as string]: `${size}px` }), ...(radius != null ? { ['--kx-photo-radius' as string]: `${radius}px` } : null) };
  const none = !src || broken;
  return (
    <span className={cx('kx-photo', size === 'fill' && 'kx-photo--fill', none && 'kx-photo--none', className)} style={style} role={none ? 'img' : undefined} aria-label={none ? name : undefined}>
      {none ? null : <img src={src!} alt={name} loading="lazy" onError={() => setBroken(true)} />}
    </span>
  );
}
export interface PersonCardProps { href: string; name: string; text?: React.ReactNode; photo?: string | null; tag?: React.ReactNode; onClick?: () => void }
/** Doctor card in a 3-column grid: square photo (or the no-photo illustration), tag, name, role. */
export function PersonCard({ href, name, text, photo, tag, onClick }: PersonCardProps) {
  return (
    <A href={href} className="hx-card kx-card" onClick={onClick}>
      <DoctorPhoto className="kx-card__photo" src={photo} name={name} size="fill" radius={0} />
      <div className="kx-card__body">
        {tag ? <span className="kx-tag">{tag}</span> : null}
        <div className="kx-card__title">{name}</div>
        {text ? <div className="kx-card__text">{text}</div> : null}
      </div>
    </A>
  );
}
export interface RowCardProps { title: React.ReactNode; meta?: React.ReactNode; lead?: React.ReactNode; href?: string; onClick?: () => void; role?: string; arrow?: boolean; className?: string }
/** Full-width tappable row: avatar or icon, title, meta, arrow. */
export function RowCard({ title, meta, lead, href, onClick, role, arrow = true, className }: RowCardProps) {
  const body = <>{lead}<span className="kx-rowcard__main"><span className="kx-rowcard__title">{title}</span>{meta ? <span className="kx-rowcard__meta">{meta}</span> : null}</span>{arrow ? <Icon name="arrow" size={36} strokeWidth={2} /> : null}</>;
  if (href) return <A href={href} className={cx('hx-card kx-rowcard', className)} onClick={onClick} role={role}>{body}</A>;
  return <button type="button" className={cx('hx-card kx-rowcard', className)} onClick={onClick} role={role}>{body}</button>;
}
export interface TileProps { href: string; title: React.ReactNode; img: string; big?: boolean; height: number; imgWidth: number; imgTop: number; span?: number; onClick?: () => void }
/** Illustrated home tile: the picture fills the card, the title sits on a soft fade. */
export function Tile({ href, title, img, big, height, imgWidth, imgTop, span, onClick }: TileProps) {
  return (
    <A href={href} className={cx('kx-tile', big && 'kx-tile--big')} onClick={onClick}
      style={{ ['--kx-tile-h' as string]: `${height}px`, gridColumn: span ? `span ${span}` : undefined }}>
      {imgWidth < 100 ? <img className="kx-tile__bg" src={img} alt="" aria-hidden="true" /> : null}
      <img className={cx('kx-tile__img', imgWidth < 100 && 'kx-tile__img--inset')} src={img} alt="" style={{ width: `${imgWidth}%`, left: `${(100 - imgWidth) / 2}%`, top: `calc(${imgTop}px / var(--kx-zoom, 1))` }} />
      <span className="kx-tile__blur" aria-hidden="true" />
      <span className="kx-tile__fade" aria-hidden="true" />
      <span className="kx-tile__text"><span className="kx-tile__title">{title}</span><Icon name="arrow" size={34} strokeWidth={2.2} /></span>
    </A>
  );
}

/* ---------- Empty / loading --------------------------------------------- */
export interface EmptyStateProps {
  icon?: IconName;
  /** A picture that is not in the icon set: the inside of a 24-unit stroked SVG (paths, circles). Wins over `icon`. */
  art?: React.ReactNode;
  tone?: 'error';
  /** 96px from the top instead of 120, text up to 680px wide (inside a list area: promotions, reviews, promo booking). */
  raised?: boolean;
  title: React.ReactNode;
  text?: React.ReactNode;
  actions?: React.ReactNode;
}
export function EmptyState({ icon = 'empty-search', art, tone, raised, title, text, actions }: EmptyStateProps) {
  return (
    <div className={cx('kx-empty', raised && 'kx-empty--raised', 'kx-swap', tone === 'error' && 'kx-empty--error')} role={tone === 'error' ? 'alert' : 'status'}>
      <div className="kx-empty__icon">
        {art ? <svg aria-hidden="true" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">{art}</svg>
          : <Icon name={icon} size={60} strokeWidth={1.6} />}
      </div>
      <h2 className="kx-empty__title">{title}</h2>
      {text ? <p className="kx-empty__text">{text}</p> : null}
      {actions ? <div className="kx-empty__actions">{actions}</div> : null}
    </div>
  );
}
/** Skeleton grid of person cards while a list loads. */
export function CardSkeletons({ count = 9, label, cols = 3 }: { count?: number; label: string; cols?: number }) {
  return (
    <div className="kx-grid kx-stagger kx-swap" aria-busy="true" aria-label={label} style={{ ['--kx-cols' as string]: cols }}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="kx-skelcard kx-skeleton">
          <div className="kx-bone kx-skelcard__photo" />
          <div style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="kx-bone" style={{ height: 22, width: '85%' }} />
            <div className="kx-bone" style={{ height: 22, width: '60%' }} />
            <div className="kx-bone kx-bone--soft" style={{ height: 16, width: '70%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
/** Skeleton rows for list screens. */
export function RowSkeletons({ count = 5, label, height = 140 }: { count?: number; label: string; height?: number }) {
  return (
    <div className="kx-list kx-stagger kx-swap" aria-busy="true" aria-label={label}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="kx-skelcard kx-skeleton" style={{ height, display: 'flex', alignItems: 'center', gap: 28, padding: '0 32px' }}>
          <div className="kx-bone" style={{ width: 88, height: 88, borderRadius: 44, flex: 'none' }} />
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="kx-bone" style={{ height: 26, width: '55%' }} />
            <div className="kx-bone kx-bone--soft" style={{ height: 20, width: '35%' }} />
          </div>
        </div>
      ))}
    </div>
  );
}
export function LoadMore({ children }: { children: React.ReactNode }) {
  return <div className="kx-loadmore kx-swap" role="status"><span className="kx-spinner" aria-hidden="true" />{children}</div>;
}

/* ---------- Overlays ----------------------------------------------------- */
function useEscape(onClose?: () => void) {
  React.useEffect(() => {
    if (!onClose) return;
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);
}
/** Overlays render inside the kiosk frame (`.kx-app`), not under a page: that keeps the
 *  text-size zoom and lets the dimming cover the top and bottom bars too. */
function useOverlayRoot(): HTMLElement | null {
  const [el, setEl] = React.useState<HTMLElement | null>(null);
  React.useEffect(() => { setEl((document.querySelector('.kx-app') as HTMLElement | null) ?? document.body); }, []);
  return el;
}
/** Open on mount; closing plays Vaul's slide-out first, then calls onClose (which unmounts). */
function useClosingSheet(onClose: () => void) {
  const [open, setOpen] = React.useState(true);
  const done = React.useRef(false);
  const finish = React.useCallback(() => { if (!done.current) { done.current = true; onClose(); } }, [onClose]);
  // The button that opened the sheet keeps focus while Vaul hides the rest of the page
  // from assistive tech (aria-hidden) – browsers warn and screen readers lose their place.
  // Let go of it first; Vaul then moves focus into the sheet.
  React.useLayoutEffect(() => { (document.activeElement as HTMLElement | null)?.blur?.(); }, []);
  React.useEffect(() => {
    if (open) return;
    const t = window.setTimeout(finish, 700); // safety net if no animation end arrives (reduced motion)
    return () => window.clearTimeout(t);
  }, [open, finish]);
  return {
    close: () => setOpen(false),
    root: { open, onOpenChange: (o: boolean) => { if (!o) setOpen(false); }, onAnimationEnd: (o: boolean) => { if (!o) finish(); } },
  };
}

export interface ModalProps { title: React.ReactNode; text?: React.ReactNode; top?: React.ReactNode; actions: React.ReactNode; alert?: boolean; onClose?: () => void; children?: React.ReactNode }
/** Centred dialog for a decision that must not be swiped away (idle warning, confirm cancel). */
export function Modal({ title, text, top, actions, alert, onClose, children }: ModalProps) {
  useEscape(onClose);
  const id = React.useId();
  const root = useOverlayRoot();
  if (!root) return null;
  return createPortal(
    <div className="kx-scrim kx-scrim--center" onClick={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
      <div className="kx-modal" role={alert ? 'alertdialog' : 'dialog'} aria-modal="true" aria-labelledby={`${id}t`} aria-describedby={text ? `${id}d` : undefined}>
        {top}
        <h2 id={`${id}t`} className="kx-modal__title">{title}</h2>
        {text ? <p id={`${id}d`} className="kx-modal__text">{text}</p> : null}
        {children}
        <div className="kx-modal__actions">{actions}</div>
      </div>
    </div>,
    root,
  );
}

export interface SheetProps {
  title: React.ReactNode;
  /** Short line under the title. */
  lead?: React.ReactNode;
  closeLabel: string;
  /** Called after the sheet has slid away (close button, swipe down, tap outside, Escape). */
  onClose: () => void;
  /** false = no swipe / outside tap (only the buttons close it), e.g. while sending. */
  dismissible?: boolean;
  children: React.ReactNode;
  /** Pinned between the title and the scrolling body (e.g. a document switcher). */
  bar?: React.ReactNode;
  /** Pinned under the scrolling body. A function gets `close`, so a "Done" button plays the slide-down too. */
  footer?: React.ReactNode | ((close: () => void) => React.ReactNode);
  /** The scrolling body, e.g. to scroll it back to the top. */
  bodyRef?: React.Ref<HTMLDivElement>;
  /** `kx-sheet--doc` = tall reading sheet for long documents (fixed height, wrapping title). */
  className?: string;
}
/** Bottom sheet built on Vaul: drag the handle or the sheet down to close, with momentum;
 *  inner content scrolls and only drags the sheet once scrolled to the top. */
export function Sheet({ title, lead, closeLabel, onClose, dismissible = true, children, bar, footer, bodyRef, className }: SheetProps) {
  const { close, root } = useClosingSheet(onClose);
  const container = useOverlayRoot();
  return (
    <Vaul.Root {...root} dismissible={dismissible} repositionInputs={false}>
      <Vaul.Portal container={container}>
        <Vaul.Overlay className="kx-scrim kx-vaul-scrim" />
        <Vaul.Content className={cx('kx-sheet', className)} aria-describedby={undefined}>
          <div className="kx-sheet__handle" aria-hidden="true" />
          <div className="kx-sheet__head">
            <div className="kx-sheet__titles">
              <Vaul.Title className="kx-h2 kx-sheet__title">{title}</Vaul.Title>
              {lead ? <Vaul.Description className="kx-sheet__lead">{lead}</Vaul.Description> : null}
            </div>
            <KxButton variant="secondary" size="icon" onClick={close} aria-label={closeLabel} disabled={!dismissible}><Icon name="close" size={30} strokeWidth={2} /></KxButton>
          </div>
          {bar ? <div className="kx-sheet__bar">{bar}</div> : null}
          <div ref={bodyRef} className="kx-sheet__body">{children}</div>
          {footer ? <div className="kx-sheet__foot">{typeof footer === 'function' ? footer(close) : footer}</div> : null}
        </Vaul.Content>
      </Vaul.Portal>
    </Vaul.Root>
  );
}
/** A link-styled action inside running text (e.g. a document name in a consent line). It stays
 *  inline and wraps with the sentence; its padding makes a ≥ 48 px tall touch target without
 *  changing the line spacing. Use it on a few words, never on a whole paragraph. */
export function LinkButton({ onClick, children, className, ...aria }: { onClick: () => void; children: React.ReactNode; className?: string; 'aria-label'?: string; 'aria-haspopup'?: 'dialog' }) {
  return (
    <span role="button" tabIndex={0} className={cx('kx-linkbtn', className)} onClick={onClick} {...aria}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onClick(); } }}>{children}</span>
  );
}
/** Side drawer from the right (menu), built on Vaul: swipe right to close. */
export function Drawer({ title, closeLabel, onClose, children, footer }: { title: React.ReactNode; closeLabel: string; onClose: () => void; children: React.ReactNode; footer?: React.ReactNode }) {
  const { close, root } = useClosingSheet(onClose);
  const container = useOverlayRoot();
  return (
    <Vaul.Root {...root} direction="right">
      <Vaul.Portal container={container}>
        <Vaul.Overlay className="kx-scrim kx-vaul-scrim" />
        <Vaul.Content className="kx-drawer" aria-describedby={undefined}>
          <div className="kx-drawer__head">
            <Vaul.Title className="kx-h2">{title}</Vaul.Title>
            <KxButton variant="secondary" size="icon" onClick={close} aria-label={closeLabel}><Icon name="close" size={30} strokeWidth={2} /></KxButton>
          </div>
          <div className="kx-drawer__body kx-stagger">{children}</div>
          {footer ? <div className="kx-drawer__foot kx-swap">{footer}</div> : null}
        </Vaul.Content>
      </Vaul.Portal>
    </Vaul.Root>
  );
}
/** Draining ring with the seconds left in the middle. */
export function CountdownRing({ seconds, total }: { seconds: number; total: number }) {
  const c = 377;
  return (
    <div className="kx-countdown-ring">
      <svg aria-hidden="true" width="168" height="168" viewBox="0 0 136 136">
        <circle cx="68" cy="68" r="60" fill="none" strokeWidth="8" style={{ stroke: 'var(--k-divider)' }} />
        <circle className="kx-countdown" cx="68" cy="68" r="60" fill="none" strokeWidth="8" strokeLinecap="round" strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.max(0, seconds) / total)} style={{ stroke: 'var(--k-accent)' }} />
      </svg>
      <div className="kx-countdown-ring__n" aria-hidden="true">{Math.max(0, seconds)}</div>
    </div>
  );
}
export function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return <h3 id={id} className="kx-section-title">{children}</h3>;
}

/* ---------- Booking / forms ---------------------------------------------- */
/** Progress strip of a multi-step flow ("1 · Doctor  2 · Time  3 · Confirm"): steps up to `current` are filled. */
export function Steps({ steps, current, label }: { steps: React.ReactNode[]; current: number; label: string }) {
  return (
    <ol className="kx-steps" aria-label={label}>
      {steps.map((step, i) => {
        const n = i + 1;
        return (
          <li key={i} className={cx('kx-steps__item', n <= current && 'is-done', n === current && 'is-current')} aria-current={n === current ? 'step' : undefined}>
            <div className="kx-steps__bar" />
            <span className="kx-steps__label">{n} · {step}</span>
          </li>
        );
      })}
    </ol>
  );
}
/** Radio mark for list rows with role="radio" (branch list, patient profiles). `large` = 34px. */
export const RadioDot = ({ on, large }: { on: boolean; large?: boolean }) => (
  <span aria-hidden="true" className={cx('kx-radiodot', large && 'kx-radiodot--lg', on && 'is-on')} />
);
/** "Done" strip in the wash colour (review added, e-mail sent). */
export function Success({ children }: { children: React.ReactNode }) {
  return <div className="kx-success kx-swap" role="status"><Icon name="check" size={28} strokeWidth={2} />{children}</div>;
}
