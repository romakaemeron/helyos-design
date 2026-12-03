// Material-style press ripple: a circle grows from the press point and fades on
// release. One delegated listener for the whole page, so it also works on markup
// that React did not render. components.css + interaction.css style .hx-ripple.
//
//   installRipple()                          → every .hx-btn and .hx-rip (websites)
//   installRipple({ selector: KIOSK_PRESSABLES }) → every pressable thing (kiosk)
// Turned off by prefers-reduced-motion in the CSS (the colour change stays).

export const KIOSK_PRESSABLES = 'button, a[href], [role="tab"], [role="radio"], [role="option"], [role="switch"], .hx-rip';

let installed = false;

export function installRipple(opts: { selector?: string } = {}): () => void {
  if (typeof document === 'undefined' || installed) return () => {};
  installed = true;
  const selector = opts.selector ?? '.hx-btn, .hx-rip';

  const onDown = (e: PointerEvent) => {
    if (e.button !== 0 || !(e.target instanceof Element)) return;
    const t = e.target.closest<HTMLElement>(selector);
    if (!t || t.hasAttribute('data-no-ripple')) return;
    if ((t as HTMLButtonElement).disabled || t.getAttribute('aria-disabled') === 'true') return;
    if (!t.classList.contains('hx-btn')) t.classList.add('hx-rip');

    const r = t.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const d = 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
    const s = document.createElement('span');
    s.className = 'hx-ripple';
    s.setAttribute('aria-hidden', 'true');
    s.style.width = s.style.height = `${d}px`;
    s.style.left = `${x - d / 2}px`;
    s.style.top = `${y - d / 2}px`;
    t.appendChild(s);

    const born = Date.now();
    let gone = false;
    const release = () => {
      if (gone) return;
      gone = true;
      document.removeEventListener('pointerup', release);
      document.removeEventListener('pointercancel', release);
      t.removeEventListener('pointerleave', release);
      setTimeout(() => {
        s.classList.add('is-out');
        setTimeout(() => s.remove(), 400);
      }, Math.max(0, 220 - (Date.now() - born)));
    };
    document.addEventListener('pointerup', release);
    document.addEventListener('pointercancel', release);
    t.addEventListener('pointerleave', release);
  };

  document.addEventListener('pointerdown', onDown, { passive: true });
  return () => {
    document.removeEventListener('pointerdown', onDown);
    installed = false;
  };
}
