'use client';
import { useEffect } from 'react';

/* Lenis smooth scroll (Aman 2026-12-29) + GSAP ScrollTrigger sync:
   lenis scroll -> ScrollTrigger.update, gsap ticker -> lenis.raf,
   lagSmoothing(0) taake pin/scrub (Process), marquee velocity aur
   footer scrub smooth scroll ke saath exact rahen.
   Reduced-motion par bilkul nahi lagta. Touch par native scroll
   rehta hai (syncTouch off) — mobile stacking/sticky waisa hi.
   Preloader ke dauran stopped, reveal par start. */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let destroy: (() => void) | undefined;
    let started = false;
    /* Fast-feel: Lenis/GSAP chunks reveal se pehle load/parse nahi
       hote — pehla scroll ya reveal ke baad idle par aate hain,
       taake hero reveal ke waqt main thread khaali ho. */
    const start = () => {
      if (started || cancelled) return;
      started = true;
      cleanupTriggers();
      load();
    };
    const onInteract = () => start();
    const idle = () => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: object) => number }).requestIdleCallback;
      if (ric) ric(() => start(), { timeout: 1200 });
      else setTimeout(start, 400);
    };
    const onRevealStart = () => idle();
    window.addEventListener('wheel', onInteract, { passive: true, once: true });
    window.addEventListener('touchstart', onInteract, { passive: true, once: true });
    window.addEventListener('keydown', onInteract, { once: true });
    window.addEventListener('pl:reveal', onRevealStart, { once: true });
    const fallback = setTimeout(start, 6000);
    const cleanupTriggers = () => {
      window.removeEventListener('wheel', onInteract);
      window.removeEventListener('touchstart', onInteract);
      window.removeEventListener('keydown', onInteract);
      window.removeEventListener('pl:reveal', onRevealStart);
      clearTimeout(fallback);
    };
    if (!(window as unknown as { __plLive?: boolean }).__plLive) idle();
    const load = () => Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([lenisMod, g, st]) => {
        if (cancelled) return;
        const gsap = g.default;
        gsap.registerPlugin(st.ScrollTrigger);
        const lenis = new lenisMod.default({
          duration: 1.15,
          smoothWheel: true,
          syncTouch: false,
        });
        lenis.on('scroll', st.ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        /* Anchor links Lenis se smooth jayen (CSS smooth-behavior
           Lenis ke saath double-animation karti hai). */
        const onClick = (e: MouseEvent) => {
          const a = (e.target as Element).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
          if (!a) return;
          const id = a.getAttribute('href');
          if (!id || id === '#') return;
          const el = document.querySelector(id);
          if (!el) return;
          e.preventDefault();
          lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.2 });
          history.replaceState(null, '', id);
        };
        document.addEventListener('click', onClick);

        /* Preloader / menu khula ho to scroll ruka rahe */
        const syncLock = () => {
          const locked = !!document.querySelector('.preloader') || document.body.classList.contains('nav-open');
          if (locked) lenis.stop(); else lenis.start();
        };
        syncLock();
        const mo = new MutationObserver(syncLock);
        mo.observe(document.body, { attributes: true, attributeFilter: ['class'], childList: true });
        const onReveal = () => { syncLock(); st.ScrollTrigger.refresh(); };
        window.addEventListener('pl:reveal', onReveal);
        st.ScrollTrigger.refresh();

        destroy = () => {
          document.removeEventListener('click', onClick);
          window.removeEventListener('pl:reveal', onReveal);
          mo.disconnect();
          gsap.ticker.remove(raf);
          lenis.destroy();
        };
      },
    );
    return () => { cancelled = true; cleanupTriggers(); destroy?.(); };
  }, []);
  return null;
}
