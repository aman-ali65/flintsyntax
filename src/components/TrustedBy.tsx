'use client';
import LogoLoop from './LogoLoop';
import data from '@/data/site-data.json';

/* Trusted-by: React Bits LogoLoop (registry TS-CSS), full-width band.
   Placeholder text logos until Aman shares the real logo files —
   swap node for { src, alt } in site-data when files arrive. */
export default function TrustedBy() {
  const logos = data.logos.map((l) => ({
    node: <span className="logo-item">{l.name}</span>,
    title: l.name,
    ariaLabel: l.name,
  }));
  return (
    <section className="trusted" aria-label="Client logos">
      <div className="trusted-head">
        <div className="fs-eyebrow">{'// Trusted by'}</div>
      </div>
      <LogoLoop
        logos={logos}
        speed={70}
        direction="left"
        width="100%"
        logoHeight={30}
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
