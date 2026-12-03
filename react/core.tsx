'use client';
// Shared helpers for the React components. Markup and class names match
// src/components.css exactly, so a Blade or plain-HTML page that prints the same
// classes looks identical.
import * as React from 'react';

export const cx = (...a: Array<string | false | null | undefined>) => a.filter(Boolean).join(' ');

/** "7-103" → tel:7103; "+38 (067) 000 01 50" → tel:+380670000150 */
export const telHref = (p: string) => (p === '7-103' ? 'tel:7103' : 'tel:' + String(p).replace(/[^\d+]/g, ''));

export type Link = { label: string; href?: string };

/**
 * Which element renders links. Plain <a> by default; a Next.js app passes
 * next/link so navigation stays client-side:  <HelyosProvider link={NextLink}>
 */
type LinkLike = React.ElementType<React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }>;
const LinkContext = React.createContext<LinkLike>('a');
export function HelyosProvider({ link, children }: { link?: LinkLike; children: React.ReactNode }) {
  return <LinkContext.Provider value={link ?? 'a'}>{children}</LinkContext.Provider>;
}
/** An <a> that uses the app's link component for internal paths and a plain <a> for tel:, mailto:, # and external URLs. */
export function A({ href, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const L = React.useContext(LinkContext);
  const plain = L === 'a' || /^(tel:|mailto:|#|https?:)/.test(href);
  return plain ? <a href={href} {...rest} /> : <L href={href} {...rest} />;
}

export const PhoneIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

export const ErrorIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <circle cx={12} cy={12} r={9.5} />
    <path d="M12 7.5v5.5" strokeLinecap="round" />
    <circle cx={12} cy={16.5} r={0.6} fill="currentColor" />
  </svg>
);

export const ArrowIcon = ({ size = 20, strokeWidth = 2 }: { size?: number; strokeWidth?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
);
