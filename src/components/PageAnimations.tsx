'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

/* Aman approved 2026-12-28, sirf ye chaar:
   1) Hero title bottom mask reveal, line by line
   2) Section headings same mask reveal
   3) Cards clip-path se khulen, halka stagger, fade nahi
   4) Work images scroll par halka parallax
   Revert point: 5253ebe33dedc86cc76ea7d52954b9daf889739a
   Content server-rendered visible hai; hiding sirf JS ke baad hoti hai,
   reduced-motion par kuch hide/animate nahi hota. */
const HEADINGS = [
  '.svc-title',
  '.wk-heading',
  '.tm-heading',
  '.proc-heading',
  '.blog-heading',
  '.faq-heading',
  '.cta-heading',
];
const CARD_GROUPS = [
  '.svc-card',
  '.wk-card',
  '.blog-featured, .blog-card',
];

export default function PageAnimations() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const splits: SplitText[] = [];

    const ctx = gsap.context(() => {
      /* 1 + 2 — mask reveal: har line mask ke neeche se upar aati hai */
      const revealHeading = (el: Element, hero = false) => {
        const split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'mask-line',
          autoSplit: true,
          aria: 'auto',
          /* onSplit se tween return karna zaroori hai: font load/resize par
             autoSplit lines dobara banata hai aur GSAP progress sync rakhta
             hai, warna lines aadhi atki reh jati hain. */
          onSplit: (self) =>
            gsap.fromTo(
              self.lines,
              { yPercent: 115 },
              {
                yPercent: 0,
                duration: hero ? 0.9 : 0.9,
                ease: 'power4.out',
                stagger: 0.11,
                delay: 0,
                scrollTrigger: hero
                  ? undefined
                  : { trigger: el, start: 'top 86%', once: true },
              },
            ),
        });
        splits.push(split);
      };

      const heroTitle = document.querySelector('.swap-left h1');
      if (heroTitle) revealHeading(heroTitle, true);
      HEADINGS.forEach((sel) => {
        const el = document.querySelector(sel);
        if (el) revealHeading(el);
      });

      /* 3 — cards clip-path se neeche se khulte hain, opacity touch nahi */
      CARD_GROUPS.forEach((sel) => {
        const cards = gsap.utils.toArray<HTMLElement>(sel);
        cards.forEach((card) => {
          const radius = getComputedStyle(card).borderTopLeftRadius || '1.4rem';
          gsap.set(card, { clipPath: `inset(0.01% 0.02% 100% 0.03% round ${radius})` });
        });
        ScrollTrigger.batch(cards, {
          start: 'top 88%',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, {
              clipPath: (i, target) =>
                `inset(0.01% 0.02% 0.01% 0.03% round ${getComputedStyle(target as HTMLElement).borderTopLeftRadius || '1.4rem'})`,
              duration: 0.95,
              ease: 'power4.out',
              stagger: 0.1,
              overwrite: true,
              onComplete: () => gsap.set(batch, { clearProps: 'clipPath' }),
            }),
        });
      });

      /* 4 — Work images halka parallax, card ke andar hi rehta hai */
      gsap.utils.toArray<HTMLElement>('.wk-card').forEach((card) => {
        const img = card.querySelector('.wk-img');
        if (!img) return;
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.14 },
          {
            yPercent: 4,
            scale: 1.14,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          },
        );
      });

      if (document.fonts?.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
    });

    return () => {
      ctx.revert();
      splits.forEach((s) => { s.kill(); s.revert(); });
    };
  }, []);

  return null;
}
