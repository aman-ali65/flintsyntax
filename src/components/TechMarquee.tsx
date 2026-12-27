'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
    gsap.registerPlugin(ScrollTrigger);
    const mobile = window.matchMedia('(max-width: 56.25em)').matches;
    const base = mobile ? 0.55 : 1;
    const tracks = root.querySelectorAll<HTMLElement>('.tmq-track');
    // Row A travels right-to-left, row B left-to-right (opposite).
    const tweens = [
      gsap.fromTo(tracks[0], { xPercent: 0 }, { xPercent: -50, duration: 22, ease: 'none', repeat: -1 }),
      gsap.fromTo(tracks[1], { xPercent: -50 }, { xPercent: 0, duration: 26, ease: 'none', repeat: -1 }),
    ];
    tweens.forEach((t) => t.timeScale(base));
    let target = base;
    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        // Scroll fast -> marquee fast; settle back to base when scroll slows.
        target = base + Math.min(3.2, Math.abs(self.getVelocity()) / 900);
      },
    });
    const tick = () => {
      target += (base - target) * 0.04;
      tweens.forEach((t) => t.timeScale(t.timeScale() + (target - t.timeScale()) * 0.08));
      root.dataset.speed = target.toFixed(2);
    };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); tweens.forEach((t) => t.kill()); };
  }, []);

  return (
    <section className="tmq" aria-label="Our tech stack" ref={rootRef}>
      <Row items={data.tech.rowA} cls="tmq-rear" />
      <Row items={data.tech.rowB} cls="tmq-front" />
    </section>
  );
}
