'use client';
// Page-level blocks. Default copy is Russian (the main site's default locale);
// every visible string is a prop, so UA/EN pages and the kiosk pass their own.
import * as React from 'react';
import { A, cx, telHref, type Link } from './core';
import { Breadcrumbs, Button, ImagePlaceholder, StatsRow, TextField, type Stat } from './primitives';

export interface PageHeroProps {
  crumbs?: Link[]; eyebrow?: string; title: string; lead?: string;
  primary?: Link; secondary?: Link & { icon?: 'phone' }; stats?: Stat[];
  image?: string; imageAlt?: string; imageLabel?: string; media?: React.ReactNode; simple?: boolean;
}
export function PageHero(p: PageHeroProps) {
  const media = p.media ?? (p.image ? <img className="hx-hero__img" src={p.image} alt={p.imageAlt ?? p.title} /> : p.simple ? null : <ImagePlaceholder label={p.imageLabel ?? 'ФОТО'} />);
  return (
    <section className="hx hx-hero">
      <div className="hx-container">
        {p.crumbs ? <Breadcrumbs items={p.crumbs} /> : null}
        <div className={cx('hx-hero__grid', !media && 'hx-hero__grid--single')}>
          <div>
            {p.eyebrow ? <div className="hx-pill">{p.eyebrow}</div> : null}
            <h1 className="hx-hero__title">{p.title}</h1>
            {p.lead ? <p className="hx-hero__lead">{p.lead}</p> : null}
            {p.primary || p.secondary ? (
              <div className="hx-hero__actions">
                {p.primary ? <Button href={p.primary.href ?? '#callback'}>{p.primary.label}</Button> : null}
                {p.secondary ? <Button variant="secondary" href={p.secondary.href} icon={p.secondary.icon}>{p.secondary.label}</Button> : null}
              </div>
            ) : null}
            {p.stats ? <StatsRow items={p.stats} /> : null}
          </div>
          {media}
        </div>
      </div>
    </section>
  );
}

export interface AmbulanceHeroProps {
  image?: string; imageAlt?: string; label?: string; title: string; accent?: string; titleEnd?: string; lead?: string;
  primary?: Link; phone?: string; chips?: string[]; sideTitle?: string; sideSub?: string;
}
/** Urgent-care hero on ambulance-blue with the ambulance photo bleeding in. */
export function AmbulanceHero(p: AmbulanceHeroProps) {
  return (
    <section className="hx hx-amb">
      {p.image ? <img className="hx-amb__img" src={p.image} alt={p.imageAlt ?? 'Карета скорой помощи «Гелиос»'} /> : null}
      <div className="hx-container hx-amb__in">
        <div className="hx-amb__copy">
          <div className="hx-amb__pill"><span className="hx-amb__dot" />{p.label ?? 'Работаем 24/7'}</div>
          <h1 className="hx-amb__title">
            {p.title}
            {p.accent ? <> <span className="hx-amb__accent">{p.accent}</span></> : null}
            {p.titleEnd ? ` ${p.titleEnd}` : null}
          </h1>
          {p.lead ? <p className="hx-amb__lead">{p.lead}</p> : null}
          <div className="hx-row">
            <Button variant="inverse" href={p.primary?.href ?? '#callback'}>{p.primary?.label ?? 'Получить консультацию'} →</Button>
            {p.phone ? <Button variant="call" href={telHref(p.phone)} icon="phone">{p.phone}</Button> : null}
          </div>
          {p.chips ? <div className="hx-amb__chips">{p.chips.map((c) => <span key={c} className="hx-amb__chip">{c}</span>)}</div> : null}
        </div>
        {p.sideTitle ? (
          <div className="hx-amb__side">
            <div className="hx-amb__side-title">{p.sideTitle}</div>
            {p.sideSub ? <div className="hx-amb__side-sub">{p.sideSub}</div> : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Thin 7-103 strip. Orange family = emergencies only. */
export function EmergencyBand({ phone = '7-103', title = 'Острая боль или травма?', text = 'Скорая помощь «Гелиос» и госпитализация в стационар — круглосуточно.', linkLabel }: { phone?: string; title?: string; text?: string; linkLabel?: string }) {
  return (
    <div className="hx hx-emb">
      <div className="hx-container hx-emb__in">
        <div className="hx-row" style={{ gap: '10px 14px' }}>
          <span className="hx-emb__dot" />
          <span className="hx-emb__num">{phone}</span>
          <span style={{ fontWeight: 600 }}>{title}</span>
          <span style={{ color: 'var(--text-muted)' }}>{text}</span>
        </div>
        <a className="hx-emb__link" href={telHref(phone)}>{linkLabel ?? `Позвонить ${phone} →`}</a>
      </div>
    </div>
  );
}

export interface SideCardProps {
  title?: string; text?: string; ctaLabel?: string; ctaHref?: string; phones?: string[];
  emergency?: boolean; emergencyLabel?: string; sticky?: boolean; links?: { title: string; items: Link[] };
}
export function SideCard(p: SideCardProps) {
  return (
    <aside className="hx hx-side" style={p.sticky === false ? undefined : { position: 'sticky', top: 150 }}>
      <div className="hx-side__box">
        <div className="hx-side__title">{p.title ?? 'Записаться на приём'}</div>
        <p className="hx-side__text">{p.text ?? 'Администратор перезвонит, подберёт врача и удобное время.'}</p>
        <Button href={p.ctaHref ?? '#callback'} size="sm" block>{p.ctaLabel ?? 'Записаться'}</Button>
        <div className="hx-side__phones">
          {(p.phones ?? []).map((ph) => <a key={ph} className="hx-tel" href={telHref(ph)}>{ph}</a>)}
          {p.emergency === false ? null : <a className="hx-side__em" href="tel:7103">{p.emergencyLabel ?? 'Скорая помощь 7-103'}</a>}
        </div>
      </div>
      {p.links ? (
        <div className="hx-side__links">
          <div className="hx-eyebrow" style={{ marginBottom: 10 }}>{p.links.title}</div>
          {p.links.items.map((l, i) => <A key={i} className="hx-side__link" href={l.href ?? '#'}>{l.label}</A>)}
        </div>
      ) : null}
    </aside>
  );
}

export interface FAQProps { items: { q: React.ReactNode; a: React.ReactNode | React.ReactNode[] }[]; defaultOpen?: number }
/** One item open at a time; "+" rotates to close. */
export function FAQ({ items, defaultOpen = 0 }: FAQProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const base = React.useId();
  return (
    <div className="hx hx-faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        const answers = Array.isArray(it.a) ? it.a : [it.a];
        return (
          <div key={i} className={cx('hx-faq__item', isOpen && 'is-open')}>
            <button type="button" className="hx-faq__q" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span className="hx-faq__qt">{it.q}</span>
              <span className="hx-faq__plus" aria-hidden="true">+</span>
            </button>
            <div id={id} className="hx-faq__a" role="region">
              <div>{answers.map((a, j) => <p key={j}>{a}</p>)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export interface CallbackBandProps {
  id?: string; title?: string; text?: string; phones?: string[];
  nameLabel?: string; phoneLabel?: string; submitLabel?: string; consent?: React.ReactNode;
  /** Called with the form values. Return/throw to drive the done/error state yourself via `sent` / `error`. */
  onSubmit?: (v: { name: string; phone: string }) => void | Promise<void>;
  sent?: boolean; sentTitle?: string; sentText?: string; error?: React.ReactNode;
}
/** Blue band with a short callback form. Real submission is the caller's job. */
export function CallbackBand(p: CallbackBandProps) {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    void p.onSubmit?.({ name: String(f.get('name') ?? ''), phone: String(f.get('phone') ?? '') });
  };
  return (
    <section id={p.id ?? 'callback'} className="hx hx-cb">
      <div className="hx-container hx-cb__grid">
        <div>
          <h2 className="hx-cb__title">{p.title ?? 'Запишитесь на приём'}</h2>
          <p className="hx-cb__text">{p.text ?? 'Оставьте номер телефона — администратор перезвонит, подберёт врача и удобное время.'}</p>
          <div className="hx-cb__phones">{(p.phones ?? []).map((ph) => <a key={ph} href={telHref(ph)}>{ph}</a>)}</div>
        </div>
        {p.sent ? (
          <div className="hx-cb__form">
            <div className="hx-cb__done">
              <div className="hx-side__title">{p.sentTitle ?? 'Спасибо!'}</div>
              <p className="hx-side__text" style={{ margin: 0 }}>{p.sentText ?? 'Администратор позвонит вам в ближайшее время.'}</p>
            </div>
          </div>
        ) : (
          <form className="hx-cb__form" onSubmit={submit}>
            {p.error}
            <TextField name="name" label={p.nameLabel ?? 'Ваше имя'} autoComplete="name" />
            <TextField name="phone" label={p.phoneLabel ?? 'Номер телефона'} type="tel" autoComplete="tel" required placeholder="+38 (0__) ___-__-__" />
            <Button type="submit" block>{p.submitLabel ?? 'Записаться'}</Button>
            <div className="hx-cb__consent">{p.consent ?? 'Нажимая кнопку, вы соглашаетесь с обработкой персональных данных.'}</div>
          </form>
        )}
      </div>
    </section>
  );
}

export interface HeaderProps {
  nav: Link[]; active?: string; cities?: { city: string; phones: string[] }[];
  logo?: string; logoAlt?: string; homeHref?: string;
  langs?: { code: string; href: string }[]; lang?: string;
  callbackLabel?: string; ctaLabel?: string; ctaHref?: string; emergencyPhone?: string;
}
/** Contact strip (cities, phones, languages) over logo + nav + 7-103 + CTA. */
export function Header(p: HeaderProps) {
  return (
    <header className="hx hx-hdr">
      <div className="hx-hdr__top">
        <div className="hx-container">
          <div className="hx-row" style={{ gap: '6px 22px' }}>
            {(p.cities ?? []).map((c) => (
              <span key={c.city}>
                <span className="hx-hdr__city">{c.city}</span>
                {c.phones.map((ph, j) => <React.Fragment key={ph}>{j ? ' · ' : ''}<a href={telHref(ph)}>{ph}</a></React.Fragment>)}
              </span>
            ))}
          </div>
          <div className="hx-row" style={{ gap: 16 }}>
            <a href={p.ctaHref ?? '#callback'}>{p.callbackLabel ?? 'Заказать обратный звонок'}</a>
            {p.langs ? (
              <div className="hx-hdr__langs" role="group" aria-label="Language">
                {p.langs.map((l) => <a key={l.code} className="hx-hdr__lang" href={l.href} aria-current={l.code === p.lang ? 'true' : undefined} hrefLang={l.code.toLowerCase()}>{l.code}</a>)}
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <div className="hx-container hx-hdr__main">
        <A href={p.homeHref ?? '/'} aria-label={p.logoAlt ?? 'Гелиос — на главную'}>
          {p.logo ? <img className="hx-hdr__logo" src={p.logo} alt={p.logoAlt ?? 'Гелиос'} /> : <span className="hx-display" style={{ fontSize: 24, fontWeight: 800, color: 'var(--brand-blue)' }}>Helyos</span>}
        </A>
        <nav className="hx-hdr__nav" aria-label="Main">
          {p.nav.map((n) => <A key={n.label} href={n.href ?? '#'} aria-current={n.label === p.active ? 'page' : undefined}>{n.label}</A>)}
        </nav>
        <div className="hx-hdr__actions">
          <a className="hx-hdr__em" href={telHref(p.emergencyPhone ?? '7-103')}><span className="hx-emb__dot" style={{ width: 7, height: 7 }} />{p.emergencyPhone ?? '7-103'}</a>
          <Button size="sm" href={p.ctaHref ?? '#callback'}>{p.ctaLabel ?? 'Записаться на приём'}</Button>
        </div>
      </div>
    </header>
  );
}
