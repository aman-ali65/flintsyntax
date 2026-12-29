'use client';
import { useEffect, useRef } from 'react';
import data from '@/data/site-data.json';

/* Tech-stack dual tilted marquee (V3, Aman 2026-12-27): full-bleed break
   after Selected Work, rear royal straight band, front white tilted band
   overlapping it, rows move in opposite directions and speed up / slow
   down with scroll velocity. Peek break is intentional for this band only.
   Lower row is never clipped: container padding covers the rotation drop. */
function Row({ items, cls }: { items: string[]; cls: string }) {
  const seq = (hidden: boolean) => (
    <div className="tmq-seq" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <span className="tmq-item" key={t}>{t}<i aria-hidden="true">◆</i></span>
      ))}
    </div>
  );
  return (
    <div className={`tmq-band ${cls}`}>
      <div className="tmq-track">{seq(false)}{seq(true)}</div>
    </div>
  );
}

export default function TechMarquee() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    /* Perf 2026-12-29: GSAP tab load/setup ho jab marquee qareeb aaye,
       initial bundle/TBT mein nahi. Animation bilkul waisa hi. */
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
        if (cancelled) return;
        const gsap = g.default;
        gsap.registerPlugin(st.ScrollTrigger);
        const mobile = window.matchMedia('(max-width: 56.25em)').matches;
        const base = mobile ? 0.55 : 1;
        const tracks = root.querySelectorAll<HTMLElement>('.tmq-track');
        const tweens = [
          gsap.fromTo(tracks[0], { xPercent: 0 }, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 }),
          gsap.fromTo(tracks[1], { xPercent: -50 }, { xPercent: 0, duration: 26, ease: 'none', repeat: -1 }),
        ];
        tweens.forEach((t) => t.timeScale(base));
        let target = base;
        const trigger = st.ScrollTrigger.create({
          trigger: root,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            target = base + Math.min(3.2, Math.abs(self.getVelocity()) / 900);
          },
        });
        const tick = () => {
          target += (base - target) * 0.04;
          tweens.forEach((t) => t.timeScale(t.timeScale() + (target - t.timeScale()) * 0.08));
          root.dataset.speed = target.toFixed(2);
        };
        gsap.ticker.add(tick);
        cleanup = () => { gsap.ticker.remove(tick); trigger.kill(); tweens.forEach((t) => t.kill()); };
      });
    }, { rootMargin: '60% 0px 60% 0px' });
    io.observe(root);
    return () => { cancelled = true; io.disconnect(); cleanup?.(); };
  }, []);

  return (
    <section className="tmq" aria-label="Our tech stack" ref={rootRef}>
      <Row items={data.tech.rowA} cls="tmq-rear" />
      <Row items={data.tech.rowB} cls="tmq-front" />
    </section>
  );
}
