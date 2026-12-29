'use client';
import { useEffect } from 'react';

/* Fast-feel: Services/Work ab server components hain (hydration
   halki), unke reveal + deferred icon/image fade ka kaam ye chhota
   client init karta hai. Behaviour pehle jaisa hi hai. */
export default function RevealInit() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanups: (() => void)[] = [];

    const setupReveal = (sectionSel: string, itemSel: string, threshold: number) => {
      const el = document.querySelector(sectionSel);
      if (!el) return;
      el.classList.add('js-reveal');
      const items = el.querySelectorAll(itemSel);
      if (reduced) { items.forEach((i) => i.classList.add('in')); return; }
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        }),
        { threshold },
      );
      items.forEach((i) => io.observe(i));
      cleanups.push(() => io.disconnect());
    };
    setupReveal('.svc', '.svc-reveal', 0.18);
    setupReveal('.wk', '.wk-reveal', 0.15);

    /* Services icons: src tab lage jab section qareeb aaye,
       load complete par fade-in (aadha icon na dikhe). */
    const svc = document.querySelector('.svc');
    if (svc) {
      const loadArt = () => svc.querySelectorAll<HTMLImageElement>('.svc-art[data-src]').forEach((img) => {
        img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
        img.src = img.dataset.src || '';
        img.removeAttribute('data-src');
        if (img.complete && img.naturalWidth) img.classList.add('loaded');
      });
      if (reduced) loadArt();
      else {
        const artIo = new IntersectionObserver(
          (entries) => entries.forEach((e) => {
            if (!e.isIntersecting) return;
            artIo.disconnect();
            loadArt();
          }),
          { rootMargin: '10% 0px 10% 0px' },
        );
        artIo.observe(svc);
        cleanups.push(() => artIo.disconnect());
      }
    }

    /* Work images blur-up fade. */
    document.querySelectorAll<HTMLImageElement>('.wk-img').forEach((img) => {
      if (img.complete && img.naturalWidth) img.classList.add('loaded');
      else img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
    });

    return () => cleanups.forEach((f) => f());
  }, []);
  return null;
}
