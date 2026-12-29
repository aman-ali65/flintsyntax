'use client';
import { useEffect, useState } from 'react';

/* Preloader — Exit B shutter (Aman approved 2026-12-29).
   Approved fix (Aman 2026-12-29): logo border-draw pehle frame se
   dikhta hai (progress 0.07 se shuru, font/script ka intezaar nahi,
   khaali neeli screen nahi). FLINTSYNTAX tabhi neeche se uthta hai
   jab Anton load ho jaye — font swap nahi dikhta. Counter sirf
   digits wala chhota local subset (anton-digits, ~1.3KB, preload)
   use karta hai. Exit sirf asal window load complete honay par
   (hard cap 15s), logo fill counter 80-90 ke andar poora.
   Counter smooth creep karta hai, final ramp rate-limited hai
   (70->97 jump nahi), normal net par minimum chhota hai taake
   preloader load ke baad lamba na rukay. Script React DOM
   mutate nahi karti: injected <style> se CSS vars badalti hai. */
const PL_SCRIPT = `(function(){
var w=window;w.__plLive=true;
var st=document.createElement('style');st.id='pl-live';document.head.appendChild(st);
var t0=performance.now(),p=0.07,dom=false,fonts=false,rock=false,exiting=false,res=0,wordCss='';
var loaded=document.readyState==='complete';
var reduced=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
try{new PerformanceObserver(function(l){res+=l.getEntries().length}).observe({type:'resource',buffered:true})}catch(e){}
function cap(){if(loaded)return 1;var c=0.50;if(dom)c=0.72;if(dom&&fonts)c=0.84;if(dom&&fonts&&rock)c=0.92;return c}
function showWord(){if(wordCss)return;
 wordCss=reduced?'.preloader .pl-word span{transform:none}'
  :'.preloader .pl-word span{animation:pl-rise .8s cubic-bezier(.22,1,.36,1) forwards;animation-delay:var(--d,0s)}';
 render()}
document.addEventListener('DOMContentLoaded',function(){dom=true;
 var img=document.querySelector('.rock img');
 if(!img||img.complete)rock=true;
 else{img.addEventListener('load',function(){rock=true});img.addEventListener('error',function(){rock=true})}});
if(document.fonts&&document.fonts.load){
 document.fonts.load('1em Anton').then(function(){fonts=true;showWord()});
 document.fonts.ready.then(function(){fonts=true});
}else{fonts=true;showWord()}
setTimeout(showWord,8000);
window.addEventListener('load',function(){loaded=true;dom=true;fonts=true;rock=true;showWord()});
var exitCss='';
function render(){st.textContent='.preloader .pl-path,.preloader .pl-num{animation:none}'
 +'.preloader{--pl-p:'+p.toFixed(4)+'}'
 +'.preloader .pl-num{--pl-n:'+Math.floor(p*100)+'}'+wordCss+exitCss}
render();
var last=performance.now();
var iv=setInterval(function(){
 var now=performance.now(),el=now-t0,c=cap();
 var dt=Math.min(500,Math.max(1,now-last));last=now;
 if(!exiting){
  var base=0.10+Math.min(res,40)*0.002;
  var f=1-Math.pow(1-base,dt/50);
  if(p<c){p+=(c-p)*f+0.0004*(dt/50);if(p>c)p=c}
  else if(!loaded&&p<0.94){p=Math.min(0.94,p+0.0006*(dt/50))}
  if((loaded&&el>=(reduced?300:850))||el>15000){
   exiting=true;w.__plExited=true;
   var from=p,ft=performance.now();
   var fv=setInterval(function(){
    var k=Math.min(1,(performance.now()-ft)/Math.min(1100,Math.max(400,(1-from)*3000)));
    p=from+(1-from)*k;render();
    if(k>=1){clearInterval(fv);
     exitCss='.preloader{transform:translateY(-102%);border-bottom-left-radius:2.25rem;'
      +'border-bottom-right-radius:2.25rem;box-shadow:0 30px 80px rgba(0,0,0,.55);animation:none}'
      +'body{overflow:auto!important}';
     render();
     setTimeout(function(){w.__plReveal=true;window.dispatchEvent(new Event('pl:reveal'))},450);
     setTimeout(function(){exitCss+='.preloader{visibility:hidden}';render()},700);
    }
   },16);
   clearInterval(iv);
  }
 }
 render();
},30);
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
    const safety = setTimeout(() => setGone(true), 17000);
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
