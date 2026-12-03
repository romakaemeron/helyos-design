'use client';
import * as React from 'react';
import { A, cx, telHref, type Link } from './core';
import { Badge, ImagePlaceholder } from './primitives';

/** Hairline grid of links (directions, services). Cells share 1px borders. */
export function LinkGrid({ items, columns = 3, moreLabel = 'Подробнее' }: { items: (Link & { description?: string; more?: string })[]; columns?: 2 | 3 | 4; moreLabel?: string }) {
  return (
    <div className="hx hx-hgrid" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      {items.map((it, i) =>
        it.description ? (
          <A key={i} href={it.href ?? '#'} className="hx-lg__cell hx-lg__cell--desc">
            <span className="hx-lg__label">{it.label}</span>
            <span className="hx-lg__desc">{it.description}</span>
            <span className="hx-lg__more">{(it.more ?? moreLabel) + ' →'}</span>
          </A>
        ) : (
          <A key={i} href={it.href ?? '#'} className="hx-lg__cell">
            <span className="hx-lg__label">{it.label}</span>
            <span className="hx-lg__arrow" aria-hidden="true">→</span>
          </A>
        ),
      )}
    </div>
  );
}

/** Numbered steps or reasons ("01 Консультация", "02 Анализы"…). */
export function NumberedGrid({ items, columns }: { items: { title: string; text?: string }[]; columns?: 2 | 3 | 4 }) {
  const cols = columns ?? Math.min(4, Math.max(2, items.length));
  return (
    <div className="hx hx-hgrid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {items.map((it, i) => (
        <div key={i} className="hx-ng__cell">
          <div className="hx-ng__num">{String(i + 1).padStart(2, '0')}</div>
          <div className="hx-ng__title">{it.title}</div>
          {it.text ? <div className="hx-ng__text">{it.text}</div> : null}
        </div>
      ))}
    </div>
  );
}

const Maybe = ({ href, className, children }: { href?: string; className: string; children: React.ReactNode }) =>
  href ? <A href={href} className={className}>{children}</A> : <div className={className}>{children}</div>;

export interface DoctorCardProps { name: string; role?: string; experience?: string; experienceLabel?: (e: string) => string; photo?: string; href?: string }
/** Square portrait anchored to the top, experience badge, name, speciality. */
export function DoctorCard({ name, role, experience, experienceLabel = (e) => `Опыт работы ${e}`, photo, href }: DoctorCardProps) {
  return (
    <Maybe href={href} className="hx hx-card">
      {photo ? <img className="hx-doc__photo" src={photo} alt={name} /> : <ImagePlaceholder label="ПОРТРЕТ" height="auto" style={{ aspectRatio: '1 / 1', borderRadius: 0, border: 0 }} />}
      <div className="hx-doc__body">
        {experience ? <Badge>{experienceLabel(experience)}</Badge> : null}
        <div className="hx-doc__name">{name}</div>
        {role ? <div className="hx-doc__role">{role}</div> : null}
      </div>
    </Maybe>
  );
}

export function ImageCard({ title, text, image, imageHeight = 220, href }: { title: string; text?: string; image?: string; imageHeight?: number; href?: string }) {
  return (
    <Maybe href={href} className="hx hx-card">
      {image ? <img className="hx-card__img" src={image} alt="" style={{ height: imageHeight }} /> : <ImagePlaceholder height={imageHeight} style={{ borderRadius: 0, border: 0 }} />}
      <div className="hx-card__body">
        <div className="hx-card__title">{title}</div>
        {text ? <div className="hx-card__text">{text}</div> : null}
      </div>
    </Maybe>
  );
}

export function ArticleCard({ title, image, meta, excerpt, href = '#' }: { title: string; image?: string; meta?: string; excerpt?: string; href?: string }) {
  return (
    <A href={href} className="hx hx-art">
      {image ? <img className="hx-art__img" src={image} alt="" /> : <ImagePlaceholder label="ОБЛОЖКА" height="auto" style={{ aspectRatio: '16 / 10' }} />}
      {meta ? <div className="hx-art__meta">{meta}</div> : null}
      <div className="hx-art__title">{title}</div>
      {excerpt ? <p className="hx-card__text" style={{ margin: 0 }}>{excerpt}</p> : null}
    </A>
  );
}

/** Service + price rows. Prices are written "900 грн" with a non-breaking space. */
export function PriceList({ items }: { items: { name: React.ReactNode; price: string; tag?: string }[] }) {
  return (
    <div className="hx hx-prices">
      {items.map((it, i) => (
        <div key={i} className="hx-prices__row">
          <span className="hx-prices__name">{it.name}{it.tag ? <span className="hx-prices__tag">{it.tag}</span> : null}</span>
          <span className="hx-prices__price">{it.price}</span>
        </div>
      ))}
    </div>
  );
}

export function ReviewCard({ name, date, text, rating = 5, ratingLabel = (n) => `Оценка ${n} из 5` }: { name: string; date?: string; text: string; rating?: 1 | 2 | 3 | 4 | 5; ratingLabel?: (n: number) => string }) {
  return (
    <figure className="hx hx-review">
      <div role="img" aria-label={ratingLabel(rating)} className="hx-review__stars">{'★★★★★'.slice(0, rating)}</div>
      <blockquote className="hx-review__text">«{text}»</blockquote>
      <figcaption className="hx-review__foot">
        <span className="hx-review__name">{name}</span>
        {date ? <span className="hx-review__date">{date}</span> : null}
      </figcaption>
    </figure>
  );
}

export function BranchCard({ name, address, phones, note }: { name: string; address: string; phones?: string[]; note?: string }) {
  return (
    <div className="hx hx-branch">
      <div className="hx-branch__name">{name}</div>
      <div className="hx-branch__addr">{address}</div>
      {phones ? <div className="hx-branch__phones">{phones.map((p) => <a key={p} className="hx-tel" href={telHref(p)}>{p}</a>)}</div> : null}
      {note ? <div className="hx-branch__note">{note}</div> : null}
    </div>
  );
}

export interface ProseBlock { type: 'h2' | 'h3' | 'p' | 'ul' | 'img' | 'note'; text?: string; items?: string[]; src?: string; alt?: string }
/** Long-form text, 72ch. Pass blocks, or children (e.g. trusted HTML via dangerouslySetInnerHTML on a child). */
export function Prose({ blocks, children, className }: { blocks?: ProseBlock[]; children?: React.ReactNode; className?: string }) {
  return (
    <article className={cx('hx hx-prose', className)}>
      {children ?? (blocks ?? []).map((b, i) => {
        switch (b.type) {
          case 'h2': return <h2 key={i}>{b.text}</h2>;
          case 'h3': return <h3 key={i}>{b.text}</h3>;
          case 'ul': return <ul key={i}>{(b.items ?? []).map((t, j) => <li key={j}>{t}</li>)}</ul>;
          case 'img': return <figure key={i}><img src={b.src} alt={b.alt ?? ''} /></figure>;
          case 'note': return <div key={i} className="hx-note">{b.text}</div>;
          default: return <p key={i}>{b.text}</p>;
        }
      })}
    </article>
  );
}
