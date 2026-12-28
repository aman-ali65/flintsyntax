'use client';
import data from '@/data/site-data.json';
import StrikeFlintButton from '@/components/StrikeFlintButton';
import RollingLabel from '@/components/RollingLabel';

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
        {/* Exact saved Strike Flint (Aman 2026-12-27): spark burst pehle
            dikhe, mailto burst ke baad khule — foran mailto se effect
            nazar hi nahi aata tha. */}
        <StrikeFlintButton className="cta-btn roll-btn" onClick={() => { window.setTimeout(() => { window.location.href = `mailto:${c.email}`; }, 580); }}>
          <RollingLabel><span aria-hidden="true">⚒</span> Strike Flint</RollingLabel>
        </StrikeFlintButton>
        <a className="cta-mail" href={`mailto:${c.email}`}>{c.email}</a>
      </div>
    </section>
  );
}
