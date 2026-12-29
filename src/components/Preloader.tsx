'use client';
import { useEffect, useState } from 'react';

/* Preloader — Exit B shutter (Aman approved 2026-12-29).
   Fix 2026-12-29 (Aman QA): pehle logo trace/counter sirf CSS timer par thay
   aur exit React bundle ke aanay par atka tha — 3G par logo flash mein ban
   jata tha aur counter 90 par ruk jata tha jabke page load ho raha hota tha.
   Ab ek chhoti inline script (bundle se pehle, parse ke waqt) asal load
   milestones se progress chalati hai: DOMContentLoaded, fonts, hero rock
   image, window load. Logo trace aur counter dono usi progress se juray
   hain, counter kisi number par lamba nahi rukta (milestone ke darmiyan
   dheere dheere creep karta hai). Exit par 'pl:reveal' event jata hai jab
   shutter guzar chuka ho — hero title animation us ke baad start hoti hai.
   Script React DOM ko mutate nahi karti (hydration safe): sirf ek injected
   <style> se CSS vars badalti hai. */
const PL_SCRIPT = `(function(){
var w=window;w.__plLive=true;
var st=document.createElement('style');st.id='pl-live';document.head.appendChild(st);
var t0=performance.now(),p=0,dom=false,fonts=false,rock=false,loaded=false,exiting=false,res=0,logos=false;
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
try{new PerformanceObserver(function(l){res+=l.getEntries().length}).observe({type:'resource',buffered:true})}catch(e){}
function cap(){if(loaded)return 1;var c=0.42;if(dom)c=0.66;if(dom&&fonts)c=0.8;if(dom&&fonts&&rock)c=0.93;return c}
document.addEventListener('DOMContentLoaded',function(){dom=true;
 var limgs=[].slice.call(document.querySelectorAll('.trusted .logoloop__item img'));
 var seen={},uniq=limgs.filter(function(i){var s=i.getAttribute('src');if(seen[s])return false;seen[s]=1;return true});
 var left=uniq.length;if(!left)logos=true;
 uniq.forEach(function(i){function done(){if(--left<=0)logos=true}
  if(i.complete&&i.naturalWidth)done();else{i.addEventListener('load',done);i.addEventListener('error',done)}});
 var img=document.querySelector('.rock img');
 if(!img||img.complete)rock=true;
 else{img.addEventListener('load',function(){rock=true});img.addEventListener('error',function(){rock=true})}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){fonts=true});else fonts=true;
window.addEventListener('load',function(){loaded=true;dom=true;fonts=true;rock=true;logos=true});
var exitCss='';
function render(){st.textContent='.preloader .pl-path,.preloader .pl-num{animation:none}'
 +'.preloader{--pl-p:'+p.toFixed(4)+'}'
 +'.preloader .pl-num{--pl-n:'+Math.floor(p*100)+'}'+exitCss}
render();
var iv=setInterval(function(){
 var el=performance.now()-t0,c=cap();
 if(!exiting){
  if(p<c){p+=(c-p)*(0.065+Math.min(res,40)*0.002)+0.0002;if(p>c)p=c}
  var ready=(loaded||(dom&&rock&&(fonts||el>2500)))&&(logos||el>4500);
  if((ready&&el>=(reduced?300:1050))||el>10000){
   exiting=true;w.__plExited=true;
   var from=p,ft=performance.now();
   var fv=setInterval(function(){
    var k=Math.min(1,(performance.now()-ft)/Math.max(320,(1-from)*900));
    p=from+(1-from)*k;render();
    if(k>=1){clearInterval(fv);
     exitCss='.preloader{transform:translateY(-102%);border-bottom-left-radius:2.25rem;'
      +'border-bottom-right-radius:2.25rem;box-shadow:0 30px 80px rgba(0,0,0,.55);animation:none}'
      +'body{overflow:auto!important}';
     render();
     setTimeout(function(){w.__plReveal=true;window.dispatchEvent(new Event('pl:reveal'))},620);
     setTimeout(function(){exitCss+='.preloader{visibility:hidden}';render()},950);
    }
   },30);
   clearInterval(iv);
  }
 }
 render();
},50);
})();`;

export default function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const w = window as unknown as { __plLive?: boolean; __plExited?: boolean };
    // Inline script exit sambhalti hai; React sirf DOM se hatata hai.
    if (w.__plExited) {
      const t = setTimeout(() => setGone(true), 1000);
      return () => clearTimeout(t);
    }
    const onReveal = () => setTimeout(() => setGone(true), 450);
    window.addEventListener('pl:reveal', onReveal);
    const safety = setTimeout(() => setGone(true), 12000);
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
              <span key={i} className={i >= 5 ? 'v' : undefined} style={{ animationDelay: `${0.35 + i * 0.05}s` }}>{c}</span>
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
