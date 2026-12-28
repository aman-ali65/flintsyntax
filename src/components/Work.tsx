'use client';
import { useEffect, useRef } from 'react';
import data from '@/data/site-data.json';
import RollingLabel from '@/components/RollingLabel';

type WorkItem = (typeof data.work)[number];

function Card({ w, i, big }: { w: WorkItem; i: number; big?: boolean }) {
  return (
    <a
      className={`wk-card${big ? ' wk-big' : ''} wk-reveal`}
      style={{ transitionDelay: `${i * 110}ms` }}
      href={`/work/${w.slug}`}
      aria-label={`${w.title} case study`}
    >
      <span className="wk-imgwrap">
        <img className="wk-img" src={w.image} alt={`${w.title} preview`} loading="lazy" />
      </span>
      <span className={`wk-pill${big ? ' wk-pill-royal' : ''}`}>{w.category}</span>
      <span className="wk-ov">
        <span className="wk-ov-text">
          <span className="wk-title">{w.title}</span>
          {big
            ? <span className="wk-desc">{w.description}</span>
            : <span className="wk-tags">{w.tags}</span>}
          <span className="wk-meta">{w.meta}</span>
        </span>
        <span className="wk-arrow circle-arrow" aria-hidden="true"><span>↗</span><span>↗</span></span>
      </span>
    </a>
  );
}

export default function Work() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.add('js-reveal');
    const items = el.querySelectorAll('.wk-reveal');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      items.forEach((i) => i.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      }),
      { threshold: 0.15 }
    );
    items.forEach((i) => io.observe(i));

    /* Light parallax: flagship image drifts a touch slower than scroll. */
    const img = el.querySelector<HTMLElement>('.wk-big .wk-img');
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!img) return;
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
        img.style.transform = `scale(1.12) translateY(${(p - 0.5) * -3}%)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const [featured, ...rest] = data.work;
  const side = rest.slice(0, 2);
  const extra = rest.slice(2);

  return (
    <section className="fs-section wk" id="work" ref={ref} aria-label="Selected work">
      <div className="wk-head">
        <div>
          <div className="fs-eyebrow wk-reveal">{'// Selected work'}</div>
          <h2 className="wk-heading wk-reveal">Work that <span>ships</span></h2>
          <p className="wk-sub wk-reveal">
            Real systems, live for real clients — each with its own case study,
            live preview and client review.
          </p>
        </div>
        <a className="wk-btn wk-reveal roll-btn" href="#work"><RollingLabel>View All Projects</RollingLabel></a>
      </div>
      <div className="wk-grid">
        {featured && <Card w={featured} i={0} big />}
        <div className="wk-col">
          {side.map((w, i) => <Card key={w.slug} w={w} i={i + 1} />)}
        </div>
      </div>
      {extra.length > 0 && (
        <div className="wk-extra">
          {extra.map((w, i) => <Card key={w.slug} w={w} i={i + 3} />)}
        </div>
      )}
    </section>
  );
}
