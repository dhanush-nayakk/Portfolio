import { useEffect } from 'react';

const SPEED = 26; // px per second
const HOLD_TOP = 2200; // ms
const HOLD_END = 1800;

// Scrolls an element down slowly, then glides back to the top and starts again.
// It waits while someone is pointing at it, touching it or moving through it with the keyboard.
const useAutoScroll = (ref, on) => {
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return undefined;

    let raf = 0;
    let last = performance.now();
    let holdUntil = last + HOLD_TOP;
    let pos = el.scrollTop; // scrollTop gets rounded, so the exact position is kept here
    let returning = false;
    let busy = el.matches(':hover');
    const hold = (ms) => {
      holdUntil = performance.now() + ms;
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (busy || now < holdUntil || el.matches(':focus-visible') || el.querySelector(':focus-visible')) {
        pos = el.scrollTop;
        return;
      }
      if (Math.abs(el.scrollTop - pos) > 2) pos = el.scrollTop; // scrolled or resized meanwhile

      const max = el.scrollHeight - el.clientHeight;
      if (returning) {
        pos = Math.max(0, pos - Math.max(60, pos * 4) * dt);
        if (pos === 0) {
          returning = false;
          hold(HOLD_TOP);
        }
      } else {
        pos = Math.min(max, pos + SPEED * dt);
        if (pos >= max - 0.5) {
          returning = true;
          hold(HOLD_END);
        }
      }
      el.scrollTop = pos;
    };

    const onEnter = (e) => {
      if (e.pointerType === 'mouse') busy = true;
    };
    const onLeave = (e) => {
      if (e.pointerType !== 'mouse') return;
      busy = false;
      hold(600);
    };
    const onTouchStart = () => {
      busy = true;
    };
    const onTouchEnd = () => {
      busy = false;
      hold(3000); // long enough for a flick to settle and be read
    };
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', onTouchEnd);

    // Only runs while it can be seen
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = performance.now();
      if (entry.isIntersecting) raf = requestAnimationFrame(frame);
    });
    observer.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [ref, on]);
};

export default useAutoScroll;
