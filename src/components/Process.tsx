'use client';
import { useEffect, useRef, useState } from 'react';
import data from '@/data/site-data.json';

/* Our Process — white floating card (peek width) so it reads as its own
   light section after the midnight testimonials, never merged with it.
   Desktop: GSAP pin + scrub, active step advances with scroll.
   Mobile: plain text stacking — line sticky, us ke neeche text 01
   rukta hai, scroll par agla text safed background se pichle ko
   poora hide karta hai, reverse par unstack (Aman 2026-12-28). */
export default function Process() {
  const steps = data.process;
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const desktop = window.matchMedia('(min-width: 56.3125em)').matches;
    /* Line active dot tak hi jaye (Aman 2026-12-29): pehle line shuru
       mein hi 25% par thi, yani step 01 par dot 02 tak pohanchi hui
       lagti thi. Ab progress dot CENTERS se map hota hai — step 01 par
       line dot 01 par, step 02 active hotay hi dot 02 par, isi tarah
       aage, aur aakhir mein poori line. Dots grid gap ki wajah se exact
       25/50/75 par nahi hotay, is liye asal positions measure karo.
       Mapping monotonic hai, line kabhi peeche jump nahi karti. */
    const lineAt = (progress: number, marks?: number[]) => {
      const track = root.querySelector<HTMLElement>('.proc-track');
      const dots = Array.from(root.querySelectorAll<HTMLElement>('.proc-dot'));
      if (!track || !dots.length) return progress;
      const tr = track.getBoundingClientRect();
      const points = dots.map((d) => {
        const r = d.getBoundingClientRect();
        return (r.left + r.width / 2 - tr.left) / tr.width;
      });
      points.push(1);
      /* marks = woh progress jahan line har dot par pohanchti hai.
         Desktop par step 25/50/75% par badalta hai, mobile par jab
         agla text aadha cover kar le. */
      const at = marks ?? points.map((_, i) => i / steps.length);
      const p = Math.min(1, Math.max(0, progress));
      let i = 0;
      while (i < at.length - 2 && p > at[i + 1]) i += 1;
      const span = Math.max(0.0001, at[i + 1] - at[i]);
      return points[i] + (points[i + 1] - points[i]) * Math.min(1, Math.max(0, (p - at[i]) / span));
    };
    root.style.setProperty('--proc', String(lineAt(0)));
    if (desktop && !reduced) {
      /* Perf 2026-12-29: GSAP + pin setup tab jab section qareeb aaye
         (rootMargin pin start se bohat pehle trigger karta hai, taake
         pin waqt par tayyar ho). Line/pin behaviour bilkul waisa hi. */
      let cancelled = false;
      let kill: (() => void) | undefined;
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, stMod]) => {
          if (cancelled) return;
          const gsap = g.default;
          gsap.registerPlugin(stMod.ScrollTrigger);
          const st = stMod.ScrollTrigger.create({
        trigger: root,
        start: () => {
          const steps = root.querySelector('.proc-steps');
          const offset = steps ? steps.getBoundingClientRect().top - root.getBoundingClientRect().top : 0;
          return `top top+=${Math.round(window.innerHeight * 0.5 - offset)}`;
        },
        end: () => `+=${window.innerHeight * 1.6}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onRefresh: (self) => {
          root.style.setProperty('--proc', String(lineAt(self.progress)));
        },
            onUpdate: (self) => {
              const n = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
              setActive(n);
              root.style.setProperty('--proc', String(lineAt(self.progress)));
            },
          });
          kill = () => { st.kill(); };
        });
      }, { rootMargin: '120% 0px 120% 0px' });
      io.observe(root);
      return () => { cancelled = true; io.disconnect(); kill?.(); };
    }
    /* Mobile stacking: sab text blocks ki height barabar karo
       (sab se lambe jitni) taake cover karne wala text pichle ko
       poora chhupa le, number samet. Koi negative margin nahi —
       shuru mein steps normal flow mein ek ke neeche ek hain. */
    const cards = Array.from(root.querySelectorAll<HTMLElement>('.proc-step'));
    const list = root.querySelector<HTMLElement>('.proc-steps');
    const measure = () => {
      root.style.removeProperty('--proc-card-h');
      const content = Math.max(...cards.map((c) => c.offsetHeight));
      root.style.setProperty('--proc-card-h', `${content}px`);
    };
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!cards.length || !list) return;
      const stickTop = parseFloat(getComputedStyle(cards[0]).top) || 0;
      const cardH = cards[0].offsetHeight;
      /* Active = sab se aakhri card jo aadha se zyada cover kar chuka */
      let n = 0;
      cards.forEach((c, i) => {
        if (c.getBoundingClientRect().top <= stickTop + cardH * 0.5) n = i;
      });
      setActive(n);
      /* Bar stack ke saath exit kare (Aman 2026-12-29 screenshot):
         steps list khatam honay par stack upar nikal jata tha lekin
         sticky track section ke aakhir tak ruki rehti thi — bar
         step 04 ke upar akeli ghoomti lagti thi. Ab jab stack
         release ho, track utna hi upar translate ho jati hai,
         bar apni jagah (text ke bilkul upar) fix rehti hai. */
      const track = root.querySelector<HTMLElement>('.proc-track');
      if (track) {
        const delta = Math.max(-(stickTop + 60), Math.min(0, cards[0].getBoundingClientRect().top - stickTop));
        track.style.transform = delta ? `translateY(${delta}px)` : '';
      }
      const travel = Math.max(1, list.offsetHeight - cardH);
      const done = Math.min(1, Math.max(0, (stickTop - list.getBoundingClientRect().top) / travel));
      const marks = [0, ...steps.slice(1).map((_, i) => (i + 0.5) / (steps.length - 1)), 1];
      root.style.setProperty('--proc', String(lineAt(done, marks)));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onResize = () => { measure(); update(); };
    measure();
    update();
    if (document.fonts?.ready) document.fonts.ready.then(() => { measure(); update(); });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [steps.length]);

  return (
    <section className="proc" id="process" aria-label="Our process" ref={rootRef}>
      <div className="proc-head">
        <span className="fs-eyebrow">// Our Process</span>
        <h2 className="proc-heading">A simple process for <span>big results</span></h2>
        <p className="proc-sub">No black box. You always know what stage we are at, what you get, and what comes next.</p>
      </div>
      <div className="proc-track" aria-hidden="true">
        <div className="proc-line"><i /></div>
        <div className="proc-dots">
          {steps.map((step, n) => (
            <span key={step.title} className={`proc-dot${n === active ? ' on' : ''}${n < active ? ' done' : ''}`} />
          ))}
        </div>
      </div>
      <ol className="proc-steps">
        {steps.map((s, n) => (
          <li key={s.title} data-i={n} className={`proc-step${n === active ? ' on' : ''}${n < active ? ' done' : ''}`}>
            <span className="proc-num">{String(n + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <p className="proc-get"><strong>You get:</strong> {s.get}</p>
          </li>
        ))}
      </ol>
      <div className="proc-count" aria-hidden="true">
        {String(active + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')} — {steps[active].title.toUpperCase()}
      </div>
    </section>
  );
}
