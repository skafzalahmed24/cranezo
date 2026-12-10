import { useEffect } from 'react';

/**
 * Page motion shared by the public pages: scroll reveals, card tilt with a cursor glow,
 * magnetic buttons and hero parallax. Reveals use the Web Animations API, so React re-renders
 * never leave an element stuck hidden, and content that arrives later is picked up too.
 * Nothing runs for visitors who ask their device for reduced motion.
 */
const EASE = 'cubic-bezier(.22, 1, .36, 1)';

const FROM = {
  up: { opacity: 0, translate: '0 34px' },
  left: { opacity: 0, translate: '-56px 0' },
  right: { opacity: 0, translate: '56px 0' },
  zoom: { opacity: 0, translate: '0 30px', scale: '.94' },
  blur: { opacity: 0, translate: '0 24px', filter: 'blur(10px)' },
};

// first match wins
const REVEALS = [
  ['.cz-about-split-rev .cz-about-media', 'right'],
  ['.cz-about-media, .cz-faq-media', 'left'],
  ['.cz-head', 'blur'],
  ['.cz-card, .cz-role-card, .cz-tier-card, .cz-contact-card, .cz-about-kpis > div, .cz-form', 'zoom'],
  ['.cz-app-feat-pill', 'right'],
  ['.cz-reveal, .cz-about-copy > *, .cz-check-list li, .cz-faq-item, .cz-legal-sec, .cz-cta-band-in, .cz-footer-grid > *', 'up'],
];
const ALL = REVEALS.map(([s]) => s).join(', ');

const TILT = '.cz-role-card, .cz-tier-card, .cz-grid .cz-card, .jn-bento article, .jn-steps li';
const MAGNET = '.cz-btn-primary:not(.cz-btn-lg):not(.cz-sp-submit), .jn-wa';

export function useMotion(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!root || calm || !('IntersectionObserver' in window) || !root.animate) return undefined;

    const seen = new WeakSet();
    const waiting = new Map();
    const io = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach((e) => {
        const anim = e.isIntersecting && waiting.get(e.target);
        if (!anim) return;
        io.unobserve(e.target);
        waiting.delete(e.target);
        anim.effect.updateTiming({ delay: Math.min(order++ * 90, 540) });
        anim.onfinish = () => anim.cancel(); // hand the element back to its own styles
        anim.play();
      });
    }, { rootMargin: '0px 0px -40px 0px' });

    const scan = () => root.querySelectorAll(ALL).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      const kind = REVEALS.find(([s]) => el.matches(s))[1];
      const anim = el.animate([FROM[kind], { opacity: 1, translate: '0 0', scale: '1', filter: 'blur(0)' }], { duration: 800, easing: EASE, fill: 'both' });
      anim.pause();
      waiting.set(el, anim);
      io.observe(el);
    });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let tilted = null;
    let pulled = null;
    const reset = () => {
      if (tilted) tilted.style.transform = '';
      if (pulled) pulled.style.translate = '';
      tilted = null;
      pulled = null;
    };
    const onMove = (e) => {
      const card = e.target.closest?.(TILT) || null;
      const button = e.target.closest?.(MAGNET) || null;
      if (card !== tilted || button !== pulled) reset();
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-6px)`;
        tilted = card;
      }
      if (button) {
        const r = button.getBoundingClientRect();
        button.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.16}px ${(e.clientY - r.top - r.height / 2) * 0.24}px`;
        pulled = button;
      }
    };
    if (fine) {
      root.addEventListener('pointermove', onMove);
      root.addEventListener('pointerleave', reset);
    }

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        root.style.setProperty('--sy', String(Math.min(window.scrollY, 900)));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      mo.disconnect();
      waiting.forEach((a) => a.cancel());
      cancelAnimationFrame(frame);
      reset();
      root.removeEventListener('pointermove', onMove);
      root.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', onScroll);
    };
  }, [rootRef]);
}
