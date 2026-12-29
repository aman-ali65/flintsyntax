'use client';
import { useEffect, useRef, type ReactNode } from 'react';

/* Rolling buttons (Aman 2026-12-29): sirf text nahi, POORA button
   cube flip hota hai. Cube ki dono faces yahin banti hain; button
   ki asal styling (background, padding, radius, border) computed
   style se faces par copy hoti hai, phir button khud transparent
   wrapper ban jata hai. Sirf .roll-btn walay buttons par. */
export default function RollingLabel({ children, textOnly = false }: { children: ReactNode; textOnly?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (textOnly) return;
    const cube = ref.current; const btn = cube?.closest<HTMLElement>('.roll-btn');
    if (!cube || !btn) return;
    const faces = cube.querySelectorAll<HTMLElement>('.roll-face');
    const cs = getComputedStyle(btn);
    faces.forEach((f, i) => {
      /* Pehli face button jaisi; dusri face ka rang alag hai
         (rolling.css ke --roll-b-* variables), is liye us par
         background/border-colour copy nahi hota. */
      if (i === 0) {
        f.style.backgroundColor = cs.backgroundColor;
        f.style.backgroundImage = cs.backgroundImage;
      }
      f.style.padding = cs.padding;
      f.style.borderRadius = cs.borderRadius;
      f.style.borderWidth = cs.borderTopWidth;
      f.style.borderStyle = cs.borderTopStyle;
      if (i === 0) f.style.borderColor = cs.borderTopColor;
      f.style.boxSizing = 'border-box';
    });
    btn.classList.add('roll-cube-btn');
    /* Face height wrapper ke baad measure karo, warna padding double
       gin kar button lamba ho jata hai. Fixed-height button
       (Let's Talk) ke liye btn ki height hi face ki height hai. */
    const h = Math.max(btn.offsetHeight, faces[0].offsetHeight);
    faces.forEach((f) => { f.style.height = `${h}px`; });
    const sync = () => cube.style.setProperty('--roll-d', `${faces[0].offsetHeight / 2}px`);
    sync();
    const ro = new ResizeObserver(sync); ro.observe(faces[0]);
    return () => ro.disconnect();
  }, [textOnly]);
  if (textOnly) return (
    <span className="roll-text"><span className="roll-text-inner">
      <span className="roll-text-line">{children}</span>
      <span className="roll-text-line" aria-hidden="true">{children}</span>
    </span></span>
  );
  return (
    <span className="roll-cube" ref={ref}>
      <span className="roll-face roll-face-a">{children}</span>
      <span className="roll-face roll-face-b" aria-hidden="true">{children}</span>
    </span>
  );
}
