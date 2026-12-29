import { ArrowRight } from 'lucide-react';
import data from '@/data/site-data.json';
import RollingLabel from '@/components/RollingLabel';

export default function Services() {

  return (
    <section className="fs-section svc" id="services" aria-label="Services">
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
