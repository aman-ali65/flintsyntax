'use client';
import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import data from '@/data/site-data.json';

/* Footer (Aman 2026-12-27): logo+naam description ke upar; copyright patti
   wordmark ke UPAR. Wordmark start par neeche clipped/chhupa, footer
   ScrollTrigger scrub par neeche se bahir nikal kar final mein POORA visible
   (kuch hidden nahi); A slow, X slowest (ms delay only), X final halka upar
   uniqueness ke liye; Option 1 white stroke, fill nahi. */
const WORD = 'FLINTSYNTAX';

export default function Footer() {
  const f = data.footer;
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const letters = root.querySelectorAll<HTMLElement>('.foot-letter');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      letters.forEach((el) => { el.style.transform = `translateY(${el.dataset.rest}%)`; });
      return;
    }
    /* Perf 2026-12-29: GSAP footer ke qareeb aane par hi load/setup. */
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, st]) => {
        if (cancelled) return;
        const gsap = g.default;
        gsap.registerPlugin(st.ScrollTrigger);
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.querySelector('.foot-word-wrap'),
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        });
        letters.forEach((el) => {
          const rest = Number(el.dataset.rest);
          const delay = Number(el.dataset.delay);
          tl.fromTo(el, { yPercent: rest + 115 }, { yPercent: rest, duration: 1, ease: 'none' }, delay);
        });
        cleanup = () => { tl.scrollTrigger?.kill(); tl.kill(); };
      });
    }, { rootMargin: '80% 0px 80% 0px' });
    io.observe(root);
    return () => { cancelled = true; io.disconnect(); cleanup?.(); };
  }, []);

  return (
    <footer className="foot" ref={rootRef}>
      <div className="foot-top">
        <div className="foot-intro">
          <a className="foot-brand" href="#" aria-label="FlintSyntax home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/flintsyntax-symbol-on-dark.svg" width={40} height={40} alt="" aria-hidden="true" />
            <span>Flint<em>Syntax</em></span>
          </a>
          <p>Software, AI agents and automation — built end to end, supported after launch.</p>
          <span className="foot-mail">{data.cta.email}</span>
        </div>
        <nav aria-label="Services"><h3>Services</h3>{f.services.map(s => <a key={s} className="foot-link" href="#services"><span className="foot-link-label">{s}</span><span className="takeoff" aria-hidden="true"><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span></span></a>)}</nav>
        <nav aria-label="Company"><h3>Company</h3>{f.company.map(s => <a key={s} className="foot-link" href={`#${s.toLowerCase()}`}>{/* Blog link baad mein, case-study pages ke saath */}<span className="foot-link-label">{s}</span><span className="takeoff" aria-hidden="true"><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span></span></a>)}</nav>
        <nav aria-label="Socials"><h3>Follow</h3>{f.socials.map(s => <a key={s} className="foot-link" href="#contact"><span className="foot-link-label">{s}</span><span className="takeoff" aria-hidden="true"><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span></span></a>)}</nav>
      </div>
      <div className="foot-base"><span>© {new Date().getFullYear()} FlintSyntax</span><span>Privacy · Terms</span></div>
      <div className="foot-word-wrap" aria-hidden="true">
        <div className="foot-word">
          {WORD.split('').map((ch, n) => (
            <span key={n} className="foot-letter"
              data-rest={ch === 'X' ? 0.2 : ch === 'A' ? 1.0 : 1.7}
              data-delay={ch === 'X' ? 0.08 : ch === 'A' ? 0.04 : 0}>{ch}</span>
          ))}
        </div>
      </div>
    </footer>
  );
}
