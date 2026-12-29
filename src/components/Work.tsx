'use client';
import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import data from '@/data/site-data.json';
import RollingLabel from '@/components/RollingLabel';

type WorkItem = (typeof data.work)[number];

function Card({ w, i, big }: { w: WorkItem; i: number; big?: boolean }) {
  return (
    <a
      className={`wk-card${big ? ' wk-big' : ''}`}
      style={{ transitionDelay: `${i * 110}ms` }}
      href={`/work/${w.slug}`}
      aria-label={`${w.title} case study`}
    >
      {/* Blur-up (Aman QA 2026-12-29): 3G par image aadhi aadhi na dikhe —
          tiny blur placeholder peeche, asal image load complete par fade-in. */}
      <span
        className="wk-imgwrap"
        style={w.blur ? { backgroundImage: `url(${w.blur})` } : undefined}
      >
        <img
          className="wk-img"
          src={w.image}
          srcSet={`${w.image.replace('.webp', '-480.webp')} 480w, ${w.image.replace('.webp', '-720.webp')} 720w, ${w.image} 960w`}
          sizes="(max-width: 36em) 92vw, (max-width: 52em) 55vw, 48vw"
          width={960}
          height={720}
          alt={`${w.title} preview`}
          loading="lazy"
          fetchPriority="low"
          decoding="async"
          ref={(img) => { if (img?.complete && img.naturalWidth) img.classList.add('loaded'); }}
          onLoad={(e) => e.currentTarget.classList.add('loaded')}
        />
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
        <span className="wk-arrow circle-arrow" aria-hidden="true"><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span></span>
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

    return () => io.disconnect();
  }, []);

  const [featured, ...rest] = data.work;
  const side = rest.slice(0, 2);
  const extra = rest.slice(2);

  return (
    <section className="fs-section wk" id="work" ref={ref} aria-label="Selected work">
      <div className="wk-head">
        <div>
          <div className="fs-eyebrow wk-reveal">{'// Selected work'}</div>
          <h2 className="wk-heading">Work that <span>ships</span></h2>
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
