'use client';
import { useEffect } from 'react';

/* Aman 2026-12-28: sirf ye do rakhe, cards clip-path aur Work
   parallax usi din hata diye (cards normal, images normal).
   1) Hero title bottom mask reveal, line by line
   2) Section headings same mask reveal
   Revert point: 5253ebe33dedc86cc76ea7d52954b9daf889739a
   Content server-rendered visible hai; hiding sirf JS ke baad hoti hai,
   reduced-motion par kuch hide/animate nahi hota.
   Perf (2026-12-29): GSAP/SplitText initial bundle se bahar hai —
   dynamic import se hero ke liye aata hai, aur har below-fold heading
   ka SplitText tabhi banta hai jab heading viewport ke qareeb aaye.
   Pehle saare 8 headings ek saath split hotay thay, yehi desktop
   TBT (260ms) ki bari wajah thi. Design/animation bilkul waisa hi. */
const HEADINGS = [
  '.svc-title',
  '.wk-heading',
  '.tm-heading',
  '.proc-heading',
  '.blog-heading',
  '.faq-heading',
  '.cta-heading',
];

type GsapBundle = {
  gsap: typeof import('gsap').default;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
  SplitText: typeof import('gsap/SplitText').SplitText;
};

let bundlePromise: Promise<GsapBundle> | null = null;
function loadGsap(): Promise<GsapBundle> {
  if (!bundlePromise) {
    bundlePromise = Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
    ]).then(([g, st, sp]) => {
      g.default.registerPlugin(st.ScrollTrigger, sp.SplitText);
      return { gsap: g.default, ScrollTrigger: st.ScrollTrigger, SplitText: sp.SplitText };
    });
  }
  return bundlePromise;
}

export default function PageAnimations() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    const splits: InstanceType<GsapBundle['SplitText']>[] = [];

    /* Hero title animation preloader shutter guzarne ke BAAD start ho
       (Aman QA 2026-12-29: pehle shutter aadha guzra hota tha aur title
       animation pehle chal jati thi, user title dekh hi nahi pata tha).
       Split setup pehle ho jata hai (lines chhupi hui), play 'pl:reveal'
       par hota hai jo inline preloader script shutter exit ke ~620ms
       baad bhejti hai. */
    const w = window as unknown as { __plReveal?: boolean };
    let revealed = !!w.__plReveal || !document.querySelector('.preloader');
    let heroTween: { play: () => void } | null = null;
    const onReveal = () => {
      revealed = true;
      heroTween?.play();
    };
    window.addEventListener('pl:reveal', onReveal);
    const revealFallback = setTimeout(onReveal, 11000);

    const revealHeading = ({ gsap, SplitText }: GsapBundle, el: Element, hero = false) => {
      if (cancelled) return;
      const split = SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'mask-line',
        autoSplit: true,
        aria: 'auto',
        onSplit: (self) => {
          const tween = gsap.fromTo(
            self.lines,
            { yPercent: 115 },
            {
              yPercent: 0,
              duration: 0.9,
              ease: 'power4.out',
              stagger: 0.11,
              delay: 0,
              paused: hero && !revealed,
              scrollTrigger: hero
                ? undefined
                : { trigger: el, start: 'top 86%', once: true },
            },
          );
          if (hero) heroTween = tween;
          return tween;
        },
      });
      splits.push(split);
    };

    const heroTitle = document.querySelector('.swap-left h1');
    if (heroTitle) loadGsap().then((b) => revealHeading(b, heroTitle, true));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          loadGsap().then((b) => revealHeading(b, e.target));
        });
      },
      { rootMargin: '45% 0px 45% 0px' },
    );
    HEADINGS.forEach((sel) => {
      const el = document.querySelector(sel);
      if (el) io.observe(el);
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (bundlePromise) bundlePromise.then((b) => b.ScrollTrigger.refresh());
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('pl:reveal', onReveal);
      clearTimeout(revealFallback);
      io.disconnect();
      splits.forEach((s) => { s.kill(); s.revert(); });
    };
  }, []);

  return null;
}
