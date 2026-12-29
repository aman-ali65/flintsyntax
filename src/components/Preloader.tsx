'use client';
import { useEffect, useState } from 'react';

/* Preloader — Exit B shutter (Aman approved 2026-12-29).
   Fast-feel fix (2026-12-29 complaint: site slow lagti hai):
   exit ab window load ka intezaar NAHI karta — window load logos,
   below-fold fonts aur JS chunks tak rukta tha, is liye normal net
   par bhi reveal ~2.5s aur 3G par ~10s ho jata tha, jabke hero
   bohat pehle tayyar hota tha. Ab exit hero-ready par hai:
   DOM + Anton + Inter + rock image. Aman 2026-12-29 raat: preloader
   "full bhag raha hai" — page load ho jaye to bhi animation ek baar
   POORI dikhni chahiye. Is liye progress 1.25s ki animation timeline
   se bandhi hai (time-ceiling): fast net par bhi logo draw+fill, naam
   ki rise aur counter 0->100 poora chalta hai, phir shutter. Slow net
   par milestone cap timeline se peeche rehta hai, yani extra wait
   nahi — jo dair hai wo asal load ki hai. Hard cap 6s. Baaki
   cheezen peeche load hoti rehti hain, user ko site mil jati hai.
   Progress render bhi halka hai: har 50ms poora <style> rewrite
   nahi hota (wo har dafa style recalc karata tha), sirf CSS
   variables element par set hote hain. */
const PL_SCRIPT = `(function(){
var w=window;w.__plLive=true;
var el=document.querySelector('.preloader');if(!el)return;
el.classList.add('pl-live');
var num=el.querySelector('.pl-num');
var t0=performance.now(),p=0.07,dom=false,anton=false,inter=false,rock=false,exiting=false,lastShown=-1,wordAt=0;
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function ready(){var r=dom&&anton&&inter&&rock;if(r&&!w.__plReadyAt)w.__plReadyAt=Math.round(performance.now());w.__plFlags=[dom,anton,inter,rock];return r}
function cap(){if(ready())return 1;var c=0.45;if(dom)c=0.68;if(dom&&anton)c=0.80;if(dom&&anton&&rock)c=0.90;return c}
function showWord(){if(!wordAt)wordAt=performance.now();el.classList.add('pl-word-in')}
document.addEventListener('DOMContentLoaded',function(){dom=true;
 var img=document.querySelector('.rock img');
 if(!img||img.complete)rock=true;
 else{img.addEventListener('load',function(){rock=true});img.addEventListener('error',function(){rock=true})}});
if(document.fonts&&document.fonts.load){
 document.fonts.load('1em Anton').then(function(){anton=true;showWord()});
 document.fonts.load('1em Inter').then(function(){inter=true});
}else{anton=true;inter=true;showWord()}
setTimeout(showWord,4000);
function render(){
 el.style.setProperty('--pl-p',p.toFixed(4));
 var n=Math.floor(p*100);
 if(num&&n!==lastShown){lastShown=n;num.style.setProperty('--pl-n',n)}
}
render();
var last=performance.now();
var iv=setInterval(function(){
 var now=performance.now(),elap=now-t0,c=cap();
 if(!reduced){var tt=Math.min(1,elap/1250);c=Math.min(c,0.07+0.93*(tt*tt*(3-2*tt)))}
 var dt=Math.min(500,Math.max(1,now-last));last=now;
 if(exiting)return;
 var f=1-Math.pow(0.88,dt/50);
 if(p<c){p+=(c-p)*f+0.0006*(dt/50);if(p>c)p=c}
 else if(!ready()&&p<0.94){p=Math.min(0.94,p+0.0008*(dt/50))}
 var wordDone=reduced||(wordAt&&now-wordAt>=1090);
 if((ready()&&wordDone&&elap>=(reduced?200:1250))||elap>6000){
  exiting=true;w.__plExited=true;w.__plExitAt=Math.round(performance.now());
  var from=p,ft=performance.now(),dur=reduced?60:Math.min(220,Math.max(80,(1-from)*900));
  var fv=setInterval(function(){
   var k=Math.min(1,(performance.now()-ft)/dur);
   p=from+(1-from)*k;render();
   if(k>=1){clearInterval(fv);
    el.classList.add('pl-exit');window.dispatchEvent(new Event('pl:exiting'));
    document.body.style.overflow='auto';
    setTimeout(function(){w.__plReveal=true;window.dispatchEvent(new Event('pl:reveal'))},reduced?60:240);
    setTimeout(function(){el.style.visibility='hidden'},reduced?120:560);
   }
  },16);
  clearInterval(iv);
 }
 render();
},50);
})();`;

export default function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const w = window as unknown as { __plLive?: boolean; __plExited?: boolean };
    if (w.__plExited) {
      const t = setTimeout(() => setGone(true), 800);
      return () => clearTimeout(t);
    }
    const onReveal = () => setTimeout(() => setGone(true), 350);
    window.addEventListener('pl:reveal', onReveal);
    const safety = setTimeout(() => setGone(true), 7000);
    return () => {
      window.removeEventListener('pl:reveal', onReveal);
      clearTimeout(safety);
    };
  }, []);

  if (gone) return null;
  return (
    <>
      <div className="preloader" aria-hidden="true">
        <svg className="pl-sym" viewBox="0 0 256 256">
          <g transform="translate(11.5 44)">
            <path className="pl-path p1" pathLength={100} d="M0 0H232L198 34H34V168H0Z" fill="#0944F3" stroke="#4E74F5" strokeWidth="3.5" />
            <path className="pl-path p2" pathLength={100} d="M96 34H130V67H233V168H96L130 134H200V101H96Z" fill="#FFFFFF" stroke="#FFFFFF" strokeWidth="3.5" />
            <path className="pl-path p3" pathLength={100} d="M34 67H80V101H34Z" fill="#8E7DFC" stroke="#8E7DFC" strokeWidth="3.5" />
          </g>
        </svg>
        <div className="pl-wordwrap">
          <div className="pl-word">
            {'FLINTSYNTAX'.split('').map((c, i) => (
              <span key={i} className={i >= 5 ? 'v' : undefined}>{c}</span>
            ))}
          </div>
        </div>
        <div className="pl-countwrap">
          <div className="pl-count"><span className="pl-num" /><small>%</small></div>
        </div>
        <noscript><style>{'.preloader{display:none!important}'}</style></noscript>
      </div>
      <script dangerouslySetInnerHTML={{ __html: PL_SCRIPT }} />
    </>
  );
}
