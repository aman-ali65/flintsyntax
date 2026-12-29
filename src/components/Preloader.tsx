'use client';
import { useEffect, useRef, useState } from 'react';

/* Preloader — Exit B shutter (Aman approved 2026-12-29).
   Intro animation CSS se chalti hai (JS bundle aanay se pehle bhi, slow net par
   blank nahi lagta): logo outline draw + fill, FLINTSYNTAX neeche se, counter
   90 tak. JS asal window load + kam se kam 0.3s par counter 100 karke shutter
   slide-up exit karta hai. */
export default function Preloader() {
  const [gone, setGone] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const start = performance.now();
    // Exit DOM ready + chhoti si settle par (window load fonts/images par atka
    // rehta hai, hero us se pehle tayyar hota hai)
    let readyAt = document.readyState !== 'loading' ? performance.now() : 0;
    const onDom = () => { readyAt = performance.now(); };
    if (!readyAt) document.addEventListener('DOMContentLoaded', onDom);
    let loaded = false;
    const safety = setTimeout(() => { loaded = true; }, 8000);
    const iv = setInterval(() => {
      if ((loaded || (readyAt && performance.now() - readyAt >= 400)) && performance.now() - start >= 300) {
        clearInterval(iv);
        stage.classList.add('pl-exit');
        setTimeout(() => setGone(true), 850);
      }
    }, 50);
    return () => {
      clearInterval(iv);
      clearTimeout(safety);
      document.removeEventListener('DOMContentLoaded', onDom);
    };
  }, []);

  if (gone) return null;
  return (
    <div className="preloader" ref={stageRef} aria-hidden="true">
      <svg className="pl-sym" viewBox="0 0 256 256">
        <g transform="translate(11.5 44)">
          <path className="pl-path p1" pathLength={100} d="M0 0H232L198 34H34V168H0Z" fill="#0944F3" stroke="#4E74F5" strokeWidth="2.5" />
          <path className="pl-path p2" pathLength={100} d="M96 34H130V67H233V168H96L130 134H200V101H96Z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="2.5" />
          <path className="pl-path p3" pathLength={100} d="M34 67H80V101H34Z" fill="#8E7DFC" stroke="#8E7DFC" strokeWidth="2.5" />
        </g>
      </svg>
      <div className="pl-wordwrap">
        <div className="pl-word">
          {'FLINTSYNTAX'.split('').map((c, i) => (
            <span key={i} className={i >= 5 ? 'v' : undefined} style={{ animationDelay: `${0.45 + i * 0.045}s` }}>{c}</span>
          ))}
        </div>
      </div>
      <div className="pl-countwrap">
        <div className="pl-count"><span className="pl-num" /><small>%</small></div>
      </div>
      <noscript><style>{'.preloader{display:none!important}'}</style></noscript>
    </div>
  );
}
