import {useEffect, useState, type RefObject} from 'react';

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Eases --mx, --my (pointer) and --sy (scroll), each from -1 to 1, on the element.
 * CSS multiplies them by each flower's depth. The loop runs only while they change.
 */
export const useParallax = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const el = ref.current;
    if (!el || calm()) return;
    const now = {mx: 0, my: 0, sy: 0};
    const goal = {mx: 0, my: 0, sy: 0};
    const keys = ['mx', 'my', 'sy'] as const;
    let frame = 0;
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));

    const tick = () => {
      frame = 0;
      let moving = false;
      for (const k of keys) {
        const gap = goal[k] - now[k];
        now[k] = Math.abs(gap) < 0.002 ? goal[k] : now[k] + gap * 0.1;
        moving ||= now[k] !== goal[k];
        el.style.setProperty(`--${k}`, now[k].toFixed(4));
      }
      if (moving) frame = requestAnimationFrame(tick);
    };
    const wake = () => { frame ||= requestAnimationFrame(tick); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      goal.mx = clamp((e.clientX / innerWidth) * 2 - 1);
      goal.my = clamp((e.clientY / innerHeight) * 2 - 1);
      wake();
    };
    const offset = (r: DOMRect) => (r.top + r.height / 2) / innerHeight - 0.5;
    const first = el.getBoundingClientRect();
    // What is on screen before any scrolling must sit exactly where it was drawn.
    const rest = first.top + scrollY < innerHeight ? offset(first) + scrollY / innerHeight : 0;
    const onScroll = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      goal.sy = clamp(offset(r) - rest);
      wake();
    };
    onScroll();
    addEventListener('pointermove', onMove, {passive: true});
    addEventListener('scroll', onScroll, {passive: true});
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', onMove);
      removeEventListener('scroll', onScroll);
    };
  }, [ref]);
};

/** Sets --p, the share of the page already scrolled, on the element. */
export const useProgress = (ref: RefObject<HTMLElement | null>) => {
  useEffect(() => {
    const onScroll = () => {
      const room = document.documentElement.scrollHeight - innerHeight;
      ref.current?.style.setProperty('--p', (room > 0 ? scrollY / room : 0).toFixed(4));
    };
    onScroll();
    addEventListener('scroll', onScroll, {passive: true});
    addEventListener('resize', onScroll);
    return () => {
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
    };
  }, [ref]);
};

/**
 * Lets [data-reveal] elements rise in on scroll. Only elements still below the
 * screen are hidden first, and only by script, so nothing depends on it to be read.
 */
export const useReveal = () => {
  useEffect(() => {
    if (calm()) return;
    const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
      .filter((el) => el.getBoundingClientRect().top > innerHeight);
    const seen = new IntersectionObserver((entries) => {
      for (const {isIntersecting, boundingClientRect, target} of entries) {
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        (target as HTMLElement).dataset.reveal = 'in';
        seen.unobserve(target);
      }
    }, {rootMargin: '0px 0px -8% 0px'});
    for (const el of items) {
      el.dataset.reveal = 'wait';
      seen.observe(el);
    }
    return () => {
      seen.disconnect();
      for (const el of items) el.dataset.reveal = 'in';
    };
  }, []);
};

/** Counts from zero to `end` the first time the element comes into view. */
export const useCount = (ref: RefObject<HTMLElement | null>, end: number) => {
  const [value, setValue] = useState(end);
  useEffect(() => {
    const el = ref.current;
    if (!el || calm() || el.getBoundingClientRect().top < innerHeight) return;
    let frame = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, Math.max(0, (t - start) / 1400));
        setValue(Math.round(end * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, end]);
  return value;
};
