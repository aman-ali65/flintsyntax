'use client';
import data from '@/data/site-data.json';
import StrikeFlintButton from '@/components/StrikeFlintButton';

/* CTA centre (Aman 2026-12-27): content centre align, right contact
   dabba removed — khali khali acha lagta hai jaisa pehle tha. */
export default function Cta() {
  const c = data.cta;
  return (
    <section className="cta" id="contact" aria-label="Start a project">
      <div className="cta-centre">
        <span className="fs-eyebrow">{'// Say hello'}</span>
        <h2 className="cta-heading">Let&apos;s build <span>yours.</span></h2>
        <p className="cta-sub">Tell us what you&apos;re building. We&apos;ll reply with a plan, a timeline and a fixed quote.</p>
        <StrikeFlintButton className="cta-btn" onClick={() => { window.location.href = `mailto:${c.email}`; }}>
          Strike Flint <span aria-hidden="true">→</span>
        </StrikeFlintButton>
        <a className="cta-mail" href={`mailto:${c.email}`}>{c.email}</a>
      </div>
    </section>
  );
}
