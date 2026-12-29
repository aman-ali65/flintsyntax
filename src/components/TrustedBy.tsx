'use client';
import { useEffect, useRef } from 'react';
import LogoLoop from './LogoLoop';
import data from '@/data/site-data.json';

/* Trusted-by: React Bits LogoLoop (registry TS-CSS), full-width band.
   Real client logos from site-data, shown in one grey tone. */
export default function TrustedBy() {
  const ref = useRef<HTMLElement>(null);
  /* Phone par hover hota hi nahi — tap par wahi logo asal rang mein
     aaye (Aman 2026-12-29: sab logos real color mein nahi aa rahe).
     Clones समेत same logo ke saare items rang lete hain. */
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      const item = (e.target as HTMLElement).closest('.logoloop__item');
      const alt = item?.querySelector('img')?.alt;
      root.querySelectorAll('.logoloop__item.is-color').forEach((el) => el.classList.remove('is-color'));
      if (!alt) return;
      root.querySelectorAll('.logoloop__item').forEach((el) => {
        if (el.querySelector('img')?.alt === alt) el.classList.add('is-color');
      });
    };
    root.addEventListener('pointerdown', onDown);
    return () => root.removeEventListener('pointerdown', onDown);
  }, []);
  const logos = data.logos.map((l) => ({
    src: l.src,
    alt: l.name,
    title: l.name,
    ariaLabel: l.name,
    width: l.width,
    height: l.height,
  }));
  return (
    <section ref={ref} className="trusted" aria-label="Client logos">
      <div className="trusted-head">
        <div className="fs-eyebrow">{'// Trusted by'}</div>
      </div>
      <LogoLoop
        logos={logos}
        speed={70}
        direction="left"
        width="100%"
        logoHeight={52}
        gap={72}
        pauseOnHover
        fadeOut
        fadeOutWidth={0.08}
        scaleOnHover
        ariaLabel="Client logos"
      />
    </section>
  );
}
