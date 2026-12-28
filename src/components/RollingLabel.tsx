import type { ReactNode } from 'react';

/* Rolling text (Aman file ROLLING_EFFECT.txt): hover/focus/tap par
   label rotateX roll hokar wahi label dobara aata hai. Sirf
   background-colour buttons par use hota hai; arrow/underline links
   par nahi (unki alag animation baad mein). */
export default function RollingLabel({ children }: { children: ReactNode }) {
  return (
    <span className="roll-label">
      <span className="roll-face roll-face-a">{children}</span>
      <span className="roll-face roll-face-b" aria-hidden="true">{children}</span>
    </span>
  );
}
