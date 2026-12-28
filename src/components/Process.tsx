'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import data from '@/data/site-data.json';

/* Our Process — white floating card (peek width) so it reads as its own
   light section after the midnight testimonials, never merged with it.
   Desktop: GSAP pin + scrub, active step advances with scroll.
   Mobile: vertical steps, active follows scroll into view. */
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
          return `top top+=${Math.round(window.innerHeight * 0.68 - offset)}`;
        },
        end: () => `+=${window.innerHeight * 1.6}`,
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const n = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          setActive(n);
          root.style.setProperty('--proc', String(self.progress));
        },
      });
      return () => { st.kill(); };
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          const n = Number((e.target as HTMLElement).dataset.i);
          setActive(n);
          root.style.setProperty('--proc', String((n + 1) / steps.length));
        }
      }),
      { rootMargin: '-40% 0px -40% 0px' },
    );
    root.querySelectorAll('.proc-step').forEach((el) => io.observe(el));
    return () => io.disconnect();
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
