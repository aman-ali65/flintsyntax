'use client';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import data from '@/data/site-data.json';
import RollingLabel from '@/components/RollingLabel';

/* FAQ B dual-card LOCKED (Aman 2026-12-27, faq-b-final-v6): left bara
   white heading card + Reply Time royal blue + First Call white chhote
   cards, right bara white questions card. Just above CTA. */
export default function Faq() {
  const items = data.faq;
  const [open, setOpen] = useState(0);
  return (
    <section className="faq" id="faq" aria-label="Frequently asked questions">
      <div className="faq-left">
        <div className="faq-head-card">
          <span className="fs-eyebrow">{'// FAQ'}</span>
          <h2 className="faq-heading">Questions,<br />answered<br /><span>straight.</span></h2>
          <p className="faq-intro">Everything clients ask us before the first call — answered the way we&apos;d answer on it.</p>
          <div className="faq-ask-row">
            <a className="faq-ask-btn roll-btn" href={`mailto:${data.cta.email}`}><RollingLabel>Ask us</RollingLabel></a>
            <span className="faq-ask-mail">{data.cta.email}</span>
          </div>
        </div>
        <div className="faq-mini faq-mini-reply">
          <span className="faq-mini-eyebrow">{'// Reply time'}</span>
          <strong>{data.cta.replyTime}</strong>
          <p>A real person replies, not a bot.</p>
        </div>
        <div className="faq-mini faq-mini-call">
          <span className="faq-mini-eyebrow">{'// First call'}</span>
          <strong>{data.cta.firstCall}</strong>
          <p>Fixed quote in writing after it.</p>
        </div>
      </div>
      <div className="faq-list">
        {items.map((f, n) => (
          <div key={f.q} className={`faq-item${open === n ? ' on' : ''}`}>
            <button className="faq-q" onClick={() => setOpen(open === n ? -1 : n)} aria-expanded={open === n}>
              <span className="faq-num">{String(n + 1).padStart(2, '0')}</span>
              <span className="faq-qtext">{f.q}</span>
              <span className="faq-sign" aria-hidden="true">{open === n ? '−' : '+'}</span>
            </button>
            <div className="faq-a"><p>{f.a}</p></div>
          </div>
        ))}
        <div className="faq-still">
          <span>Still unsure?</span>
          <a className="u-link" href={`mailto:${data.cta.email}`}>Ask us <span className="u-arrow" aria-hidden="true"><ArrowRight size="1.05em" strokeWidth={2.2} /></span></a>
        </div>
      </div>
    </section>
  );
}
