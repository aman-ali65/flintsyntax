'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
    if (desktop && !reduced) {
      gsap.registerPlugin(ScrollTrigger);
      const st = ScrollTrigger.create({
        trigger: root,
        start: () => {
          const steps = root.querySelector('.proc-steps');
          const offset = steps ? steps.getBoundingClientRect().top - root.getBoundingClientRect().top : 0;
          return `top top+=${Math.round(window.innerHeight * 0.55 - offset)}`;
        },
        end: () => `+=${window.innerHeight * 1.6}`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const n = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          setActive(n);
          /* Line shuru mein .25 par hoti hai (step 01 ka segment), is liye
             progress ko .25 se 1 tak map karo — warna pin start par line
             wapas peeche ja kar phir aage aati thi, bug feel hota tha
             (Aman QA 2026-12-29). Mobile mapping bhi yehi hai. */
          root.style.setProperty('--proc', String(0.25 + self.progress * 0.75));
        },
      });
      return () => { st.kill(); };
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
      const travel = Math.max(1, list.offsetHeight - cardH);
      const done = Math.min(1, Math.max(0, (stickTop - list.getBoundingClientRect().top) / travel));
      root.style.setProperty('--proc', String(0.25 + done * 0.75));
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
