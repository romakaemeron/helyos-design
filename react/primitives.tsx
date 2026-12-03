'use client';
import * as React from 'react';
import { A, cx, ErrorIcon, PhoneIcon, type Link } from './core';

export interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'inverse' | 'call' | 'outline-light' | 'link';
  href?: string;
  icon?: 'phone' | React.ReactNode;
  size?: 'md' | 'sm';
  block?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
  children?: React.ReactNode;
}
/** Primary action, secondary, white on blue, orange call button, or a text link with an arrow. */
export function Button({ variant = 'primary', href, icon, size, block, type = 'button', disabled, onClick, className, style, children, ...aria }: ButtonProps) {
  if (variant === 'link') {
    return (
      <A href={href ?? '#'} className={cx('hx-link', className)} style={style} onClick={onClick} {...aria}>
        {children} <span className="hx-arrow" aria-hidden="true">→</span>
      </A>
    );
  }
  const cls = cx('hx-btn', `hx-btn--${variant}`, size === 'sm' && 'hx-btn--sm', block && 'hx-btn--block', className);
  const body = <>{icon === 'phone' ? <PhoneIcon /> : icon}{children}</>;
  if (href) return <A href={href} className={cls} style={style} onClick={onClick} {...aria}>{body}</A>;
  return <button type={type} className={cls} style={style} onClick={onClick} disabled={disabled} {...aria}>{body}</button>;
}

export function Badge({ tone = 'info', children }: { tone?: 'info' | 'emergency'; children?: React.ReactNode }) {
  return <span className={cx('hx-badge', tone === 'emergency' && 'hx-badge--emergency')}>{children}</span>;
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx('hx-eyebrow', className)}>{children}</div>;
}

export interface SectionHeaderProps { eyebrow?: string; title: React.ReactNode; size?: 'lg' | 'md'; action?: Link; as?: 'h1' | 'h2' | 'h3' }
export function SectionHeader({ eyebrow, title, size = 'lg', action, as: H = 'h2' }: SectionHeaderProps) {
  return (
    <div className={cx('hx-sh', size === 'md' && 'hx-sh--md')}>
      <div>
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <H className="hx-sh__title">{title}</H>
      </div>
      {action ? <Button variant="link" href={action.href}>{action.label}</Button> : null}
    </div>
  );
}

export function Breadcrumbs({ items, label = 'Breadcrumbs' }: { items: Link[]; label?: string }) {
  return (
    <nav aria-label={label} className="hx-crumbs">
      {items.map((it, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={i}>
            {i ? <span aria-hidden="true">/</span> : null}
            {last || !it.href ? <span aria-current={last ? 'page' : undefined}>{it.label}</span> : <A href={it.href}>{it.label}</A>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

export interface Stat { value: string; label: string }
export function StatsRow({ items, variant = 'row' }: { items: Stat[]; variant?: 'row' | 'band' }) {
  const cells = items.map((s, i) => (
    <div key={i}>
      <div className="hx-stats__value">{s.value}</div>
      <div className="hx-stats__label">{s.label}</div>
    </div>
  ));
  const cols = { gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` };
  if (variant === 'band') {
    return (
      <section className="hx-stats--band" style={{ padding: '48px 0' }}>
        <div className="hx-container">
          <div className="hx-stats hx-stats--band" style={{ ...cols, padding: 0 }}>{cells}</div>
        </div>
      </section>
    );
  }
  return <div className="hx-stats" style={cols}>{cells}</div>;
}

/** Striped stand-in for a photo that does not exist yet. The label says what belongs there. */
export function ImagePlaceholder({ label = 'ФОТО', height = 380, style }: { label?: string; height?: number | string; style?: React.CSSProperties }) {
  return (
    <div className="hx-ph" style={{ height, ...style }} role="img" aria-label={label}>
      <span className="hx-ph__label">{label}</span>
    </div>
  );
}

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  /** Helper text under the field (muted). Replaced by error when both are set. */
  hint?: string;
  /** Error message: red border, aria-invalid, announced to screen readers. */
  error?: string;
}
export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField({ label, hint, error, required, id: idProp, type = 'text', className, ...input }, ref) {
  const auto = React.useId();
  const id = idProp ?? auto;
  const msgId = `${id}-msg`;
  const invalid = !!error;
  const msg = error || hint;
  return (
    <div className={cx('hx-field', invalid && 'hx-field--error', className)}>
      <label className="hx-label" htmlFor={id}>
        {label}
        {required ? <span className="hx-req" aria-hidden="true"> *</span> : null}
      </label>
      <input ref={ref} id={id} className="hx-input" type={type} required={required} aria-required={required || undefined}
        aria-invalid={invalid || undefined} aria-describedby={msg ? msgId : undefined} {...input} />
      {msg ? (
        <div id={msgId} className={cx('hx-field__msg', invalid && 'hx-field__msg--error')} role={invalid ? 'alert' : undefined}>
          {invalid ? <ErrorIcon size={15} /> : null}
          <span>{msg}</span>
        </div>
      ) : null}
    </div>
  );
});

/** Form-level error: say what went wrong and what to do ("call +38 …"). */
export function Alert({ tone = 'error', title, children, className }: { tone?: 'error'; title?: React.ReactNode; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cx('hx hx-alert', `hx-alert--${tone}`, className)} role="alert">
      <ErrorIcon size={18} />
      <div>
        {title ? <strong style={{ display: 'block', fontWeight: 600 }}>{title}</strong> : null}
        {children}
      </div>
    </div>
  );
}

export interface FilterChipsProps<T extends string = string> {
  options: T[] | { value: T; label: React.ReactNode }[];
  value?: T;
  defaultValue?: T;
  onChange?: (v: T) => void;
  label?: string;
  className?: string;
}
/** A row of pressable chips; one is selected (aria-pressed). Controlled or uncontrolled. */
export function FilterChips<T extends string = string>({ options, value, defaultValue, onChange, label = 'Filter', className }: FilterChipsProps<T>) {
  const opts = (options as Array<T | { value: T; label: React.ReactNode }>).map((o) => (typeof o === 'string' ? { value: o, label: o } : o));
  const [own, setOwn] = React.useState<T | undefined>(defaultValue ?? opts[0]?.value);
  const current = value !== undefined ? value : own;
  return (
    <div className={cx('hx hx-chips', className)} role="group" aria-label={label}>
      {opts.map((o) => (
        <button key={o.value} type="button" className="hx-chip" aria-pressed={o.value === current}
          onClick={() => { setOwn(o.value); onChange?.(o.value); }}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
