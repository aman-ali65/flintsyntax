'use client';
import { useEffect, useRef } from 'react';
import data from '@/data/site-data.json';
import RollingLabel from '@/components/RollingLabel';

const HEADLINE = ['Everything', 'your', 'business', 'needs', 'to'];

export default function Services() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('js-reveal');
    const items = el.querySelectorAll('.svc-reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((i) => i.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.18 }
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section className="fs-section svc" id="services" ref={ref} aria-label="Services">
      <div className="svc-head">
        <div>
          <div className="fs-eyebrow svc-reveal">{'// Our services'}</div>
          <h2 className="svc-title">
            {HEADLINE.map((w, i) => (
              <span key={w} className="svc-word svc-reveal" style={{ transitionDelay: `${i * 70}ms` }}>{w}&nbsp;</span>
            ))}
            <span className="svc-word svc-reveal svc-accent" style={{ transitionDelay: `${HEADLINE.length * 70}ms` }}>grow</span>
          </h2>
          <p className="svc-sub svc-reveal">From first idea to daily operations — software, AI agents and automation under one roof.</p>
        </div>
        <a className="svc-btn svc-reveal roll-btn" href="#contact"><RollingLabel>View All Services</RollingLabel></a>
      </div>
      <div className="svc-grid">
        {data.services.map((s, i) => (
          <article
            key={s.title}
            className={`svc-card svc-${s.theme} svc-reveal`}
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <div className="svc-top">
              <span className="svc-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {/* 3D glass icon: absolute corner art on desktop, sits beside the
                  heading on mobile where the plain icon used to be (Aman). */}
              <img className="svc-art" src={s.image} alt="" loading="lazy" />
              <h3>{s.title}</h3>
            </div>
            <p>{s.description}</p>
            <a className="svc-more u-link" href={s.href}><span>Learn More</span><span className="u-arrow" aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </section>
  );
}
