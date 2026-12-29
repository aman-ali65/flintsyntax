'use client';
import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import data from '@/data/site-data.json';
import RollingLabel from '@/components/RollingLabel';

export default function Services() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('js-reveal');
    const items = el.querySelectorAll('.svc-reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((i) => i.classList.add('in'));
      el.querySelectorAll<HTMLImageElement>('.svc-art[data-src]').forEach((img) => {
        img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
        img.src = img.dataset.src || '';
        if (img.complete && img.naturalWidth) img.classList.add('loaded');
      });
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.18 }
    );
    items.forEach((i) => io.observe(i));
    /* Perf 2026-12-29: icons ka src tab lage jab Services qareeb aaye —
       sirf loading=lazy par Chrome unhein initial load mein hi utha
       leta tha (235KB). Ab initial network mein icons nahi hain. */
    const artIo = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        artIo.disconnect();
        el.querySelectorAll<HTMLImageElement>('.svc-art[data-src]').forEach((img) => {
          /* Blur-up fade (Aman QA 2026-12-29): icon aadha na dikhe,
             load complete par fade-in ho. */
          img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
          img.src = img.dataset.src || '';
          img.removeAttribute('data-src');
          if (img.complete && img.naturalWidth) img.classList.add('loaded');
        });
      }),
      { rootMargin: '10% 0px 10% 0px' }
    );
    artIo.observe(el);
    return () => { io.disconnect(); artIo.disconnect(); };
  }, []);

  return (
    <section className="fs-section svc" id="services" ref={ref} aria-label="Services">
      <div className="svc-head">
        <div>
          <div className="fs-eyebrow svc-reveal">{'// Our services'}</div>
          <h2 className="svc-title">Everything your business needs to <span className="svc-accent">grow</span></h2>
          <p className="svc-sub svc-reveal">From first idea to daily operations — software, AI agents and automation under one roof.</p>
        </div>
        <a className="svc-btn svc-reveal roll-btn" href="#contact"><RollingLabel>View All Services</RollingLabel></a>
      </div>
      <div className="svc-grid">
        {data.services.map((s, i) => (
          <article
            key={s.title}
            className={`svc-card svc-${s.theme}`}
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="svc-top">
              <span className="svc-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {/* 3D glass icon: absolute corner art on desktop, sits beside the
                  heading on mobile where the plain icon used to be (Aman). */}
              <img className="svc-art" data-src={s.image} width={320} height={360} alt="" loading="lazy" fetchPriority="low" decoding="async" />
              <h3>{s.title}</h3>
            </div>
            <p>{s.description}</p>
            <a className="svc-more u-link" href={s.href}><span>Learn More</span><span className="u-arrow" aria-hidden="true"><ArrowRight size="1.05em" strokeWidth={2.2} /></span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
