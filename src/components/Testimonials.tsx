'use client';
import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import data from '@/data/site-data.json';

const BARS = [10,18,26,14,32,22,38,16,28,34,12,24,40,20,30,15,36,25,11,29,33,17,27,39,13,23,31,19,35,21,26,14,30,18,24,12];

export default function Testimonials() {
  const items = data.testimonials;
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const t = items[i];
  const go = (n: number) => { setPlaying(false); audioRef.current?.pause(); setI((n + items.length) % items.length); };
  const toggle = () => {
    if (!t.voiceSrc) { setPlaying(p => !p); return; }
    if (playing) audioRef.current?.pause(); else audioRef.current?.play();
    setPlaying(p => !p);
  };
  const parts = t.highlight && t.quote.includes(t.highlight) ? t.quote.split(t.highlight) : [t.quote];

  return (
    <section className="tm" id="testimonials" aria-label="Client testimonials">
      <div className="tm-top">
        <span className="tm-eyebrow">// TESTIMONIALS</span>
      </div>
      <div className="tm-grid">
        <div className="tm-left">
          <h2 className="tm-heading">Clients say it <span>Better.</span></h2>
          <p className="tm-sub">Real projects, real outcomes — told by the people who run them every day.</p>
          <div className="tm-nav">
              <button onClick={() => go(i - 1)} aria-label="Previous testimonial"><ArrowLeft size={18} strokeWidth={2.2} /></button>
              <button onClick={() => go(i + 1)} aria-label="Next testimonial"><ArrowRight size={18} strokeWidth={2.2} /></button>
              <span className="tm-dots">
                {items.map((_, n) => (
                  <button key={n} className={n === i ? 'on' : ''} onClick={() => go(n)} aria-label={`Testimonial ${n + 1}`} />
                ))}
              </span>
              <span className="tm-count">{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
            </div>
        </div>
        <div className="tm-right" key={i}>
          <div className="tm-mark" aria-hidden="true">“</div>
          <blockquote className="tm-quote">
            {parts.length > 1 ? <>{parts[0]}<em>{t.highlight}</em>{parts[1]}</> : t.quote}
          </blockquote>
          <div className="tm-meta">
            <span className="tm-avatar" aria-hidden="true">{t.name.charAt(0)}</span>
            <span className="tm-who"><strong>{t.name}</strong><small>{t.company} · {t.project}</small></span>
            <a className="tm-continue u-link" href={`/work/${t.caseStudySlug}`}><span>Continue to case study</span><span className="takeoff" aria-hidden="true"><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span></span></a>
          </div>
          <div className="tm-voice">
            <button className="tm-play" onClick={toggle} aria-label={playing ? 'Pause voice note' : 'Play voice note'}>
              {playing ? '❚❚' : '▶'}
            </button>
            <span className={`tm-wave${playing ? ' playing' : ''}`} aria-hidden="true">
              {BARS.map((h, n) => <i key={n} style={{ height: `${h / 26}rem`, animationDelay: `${n * 60}ms` }} />)}
            </span>
            <span className="tm-vmeta">{t.voiceDuration} · VOICE NOTE<small>{t.voiceSrc ? 'CLIENT RECORDING' : 'DEMO AUDIO'}</small></span>
          </div>
          {t.voiceSrc && <audio ref={audioRef} src={t.voiceSrc} onEnded={() => setPlaying(false)} preload="none" />}
        </div>
      </div>
    </section>
  );
}
