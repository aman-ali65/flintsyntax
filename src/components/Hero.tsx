'use client';
import { useEffect, useRef, useState } from 'react';
import data from '@/data/site-data.json';
import RollingLabel from '@/components/RollingLabel';
import { ChevronDown } from 'lucide-react';

const ICONS: Record<string, string> = {
  target: "<svg viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2' stroke-linecap='round'><circle cx='12' cy='12' r='9'/><circle cx='12' cy='12' r='4.5'/><circle cx='12' cy='12' r='1' fill='#fff'/></svg>",
  chat: "<svg viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z'/><circle cx='9' cy='12' r='1' fill='#fff'/><circle cx='13' cy='12' r='1' fill='#fff'/><circle cx='17' cy='12' r='1' fill='#fff'/></svg>",
  layers: "<svg viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2' stroke-linejoin='round'><path d='M12 3 21 8l-9 5-9-5 9-5z'/><path d='M3 13l9 5 9-5'/></svg>",
  nodes: "<svg viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2' stroke-linecap='round'><circle cx='5' cy='6' r='2.5'/><circle cx='19' cy='6' r='2.5'/><circle cx='12' cy='18' r='2.5'/><path d='M7.5 6h9M6.5 8l4 7.5M17.5 8l-4 7.5'/></svg>",
};

type PanelItem = { label: string; sub?: string; href: string; image?: string };
type NavPanel = { type: 'image' | 'list' | 'cards'; heading?: string; sub?: string; image?: string; href?: string; items?: PanelItem[] };
type NavItem = { eye: string; href: string; label: string; mobileChevron?: boolean; panel?: NavPanel };
/* Left menu bhi object keys se: site-data.json > menu.items
   { home: {...}, services: {...}, ... } — har key ke andar
   eye/label/href + panel (right side). Kuch hardcoded nahi;
   admin panel baad mein isi object ko edit/sync karega. */
const NAV = Object.values(data.menu.items) as NavItem[];
const NAV_SMALL = data.menu.small as { label: string; href: string }[];

/* Panel content ek hi jagah: desktop par right side, mobile par
   chevron accordion ke andar. Dono object se, items apne links. */
function PanelContent({ n, tabbable }: { n: NavItem; tabbable: boolean }) {
  const p = n.panel; if (!p) return null;
  const ti = tabbable ? 0 : -1;
  if (p.type === 'image') return (
    <a className="panel-image" href={p.href || n.href} tabIndex={ti}>
      <img data-src={p.image} width={465} height={348} alt="" loading="lazy" fetchPriority="low" decoding="async" />
      {p.heading && <span className="panel-image-text"><b>{p.heading}</b>{p.sub && <small>{p.sub}</small>}</span>}
    </a>);
  return (<>
    {p.heading && <div className="panel-heading">{p.heading}</div>}
    <div className="panel-items">{(p.items || []).map((it) => (
      <a key={it.label} className="panel-item" href={it.href} tabIndex={ti}>
        {it.image && <img data-src={it.image} width={480} height={270} alt="" loading="lazy" decoding="async" />}
        <span className="panel-item-text"><b>{it.label}</b>{it.sub && <small>{it.sub}</small>}</span>
        <span className="panel-arrow" aria-hidden="true">↗</span>
      </a>))}
    </div></>);
}

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeNav, setActiveNav] = useState(0);
  /* Mobile accordion: chevron tap par khulta hai, label apna link hai. */
  const [openAcc, setOpenAcc] = useState<number | null>(null);
  useEffect(() => {
    const root = rootRef.current; if (!root) return;
    const cleanups: (() => void)[] = [];
    const burger = root.querySelector<HTMLButtonElement>('.burger')!;
    const setNav = (o: boolean) => { document.body.classList.toggle('nav-open', o); burger.setAttribute('aria-expanded', String(o));
      /* Menu image sirf pehli baar menu khulne par load ho (perf). */
      if (o) { root.querySelectorAll<HTMLImageElement>('.pill-menu img[data-src]').forEach((mi) => { mi.src = mi.dataset.src || ''; mi.removeAttribute('data-src'); }); } };
    const onBurger = () => setNav(!document.body.classList.contains('nav-open'));
    burger.addEventListener('click', onBurger); cleanups.push(() => burger.removeEventListener('click', onBurger));
    root.querySelectorAll('[data-nav-close],.pill-panel a,.pill-acc a,.pill-small a,.pill-top .btn').forEach((el) => {
      const h = () => setNav(false); el.addEventListener('click', h); cleanups.push(() => el.removeEventListener('click', h));
    });
    let ticking = false;
    const onScroll = () => { ticking = false; const y = window.scrollY;
      if (y > 24) document.body.classList.add('logo-scrolled');
      else if (y < 8) document.body.classList.remove('logo-scrolled'); };
    const scrollH = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
    window.addEventListener('scroll', scrollH, { passive: true }); onScroll();
    cleanups.push(() => window.removeEventListener('scroll', scrollH));
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setNav(false); };
    document.addEventListener('keydown', esc); cleanups.push(() => document.removeEventListener('keydown', esc));

    /* Iridescence WebGL — same shader/palette as approved HTML hero */
    const VERT = 'attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
    const FRAG = `precision highp float;varying vec2 vUv;uniform vec2 uRes;uniform float uTime;uniform float uSeed;
 void main(){
  vec2 aspect=uRes/min(uRes.x,uRes.y);
  vec2 uv=(vUv*2.-1.)*aspect;
  float ang=.55+uSeed*.37; float c=cos(ang),s=sin(ang); uv=mat2(c,-s,s,c)*uv/1.58; uv+=vec2(uSeed*.83,uSeed*-1.17);
  float d=-uTime*(.26+uSeed*.035); float a=uSeed*2.2;
  for(int i=0;i<10;i++){float fi=float(i);a+=cos(fi-d-a*uv.x*.48);d+=sin(uv.y*fi+a);}
  d+=uTime*(.26+uSeed*.035);
  vec3 col=vec3(cos(uv*vec2(d,a))*.6+.4,cos(a+d)*.5+.5);
  col=cos(col*cos(vec3(d,a,2.5))*.5+.5);
  float t=clamp(col.r*.62+col.g*.30+col.b*.30-.30,0.,1.);
  t=pow(t,1.25);
  float fold=pow(.5+.5*sin((uv.x*1.4+uv.y*.8+d*.9+uSeed*3.1)*3.14159),6.);
  vec3 deep=vec3(.024,.133,.620); vec3 royal=vec3(.035,.267,.953);
  vec3 violet=vec3(.360,.340,.960); vec3 peri=vec3(.420,.560,.990);
  vec3 outc=mix(deep,royal,smoothstep(0.,.55,t));
  outc=mix(outc,violet,smoothstep(.58,.86,t));
  vec3 aqua=vec3(.10,.78,.92);
  outc=mix(outc,aqua,smoothstep(.70,.88,t)*.38*(1.-smoothstep(.88,1.,t)));
  outc=mix(outc,peri,smoothstep(.86,1.,t));
  outc+=vec3(.55,.62,1.)*fold*.13; outc=mix(outc,vec3(.01,.05,.38),smoothstep(.75,0.,t)*.35); gl_FragColor=vec4(outc,1.);
 }`;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0; const frames: (() => void)[] = [];
    root.querySelectorAll<HTMLCanvasElement>('canvas.irid').forEach((cv, idx) => {
      const gl = cv.getContext('webgl', { antialias: false, alpha: true }); if (!gl) return;
      const sh = (type: number, src: string) => { const o = gl.createShader(type)!; gl.shaderSource(o, src); gl.compileShader(o); return o; };
      const pr = gl.createProgram()!;
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(pr); gl.useProgram(pr);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uRes = gl.getUniformLocation(pr, 'uRes'), uTime = gl.getUniformLocation(pr, 'uTime'), uSeed = gl.getUniformLocation(pr, 'uSeed');
      gl.uniform1f(uSeed, idx + 1);
      /* Fast-feel: shader dhundla iridescence hai, 40% resolution par
         bilkul waisa dikhta hai lekin pixel work ~6 guna kam.
         Pehle 4 full-size canvases har frame main thread/GPU ko
         65-75ms long tasks mein phansaye rakhte thay. */
      const size = () => { const r = cv.getBoundingClientRect(); cv.width = Math.max(2, (r.width * 0.4) | 0); cv.height = Math.max(2, (r.height * 0.4) | 0); gl.viewport(0, 0, cv.width, cv.height); };
      size(); window.addEventListener('resize', size); cleanups.push(() => window.removeEventListener('resize', size));
      const t0 = performance.now() + idx * 7000;
      frames.push(() => { gl.useProgram(pr); gl.uniform2f(uRes, cv.width, cv.height);
        gl.uniform1f(uTime, reduced ? 4 : (performance.now() - t0) / 1000 + idx * 13.7);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); });
    });
    /* Perf: WebGL sirf tab chale jab hero screen par ho — scroll ke
       baad main thread/GPU free (TBT/long tasks kam). */
    let heroVisible = true;
    /* Preloader ke peeche WebGL nahi chalega (load/hydration se
       muqabla karta tha), reveal ke baad start. 30fps cap: shader
       slow drift hai, 60fps ka koi visual faida nahi tha. */
    let started = reduced || !(window as unknown as { __plLive?: boolean }).__plLive
      || !!(window as unknown as { __plReveal?: boolean }).__plReveal;
    let lastDraw = 0;
    const loop = (t: number) => {
      if (started && heroVisible && !document.hidden && t - lastDraw >= 33) {
        lastDraw = t; frames.forEach((f) => f());
      }
      if (!reduced) raf = requestAnimationFrame(loop);
    };
    if (reduced) frames.forEach((f) => f());
    else raf = requestAnimationFrame(loop);
    const onReveal = () => { started = true; };
    window.addEventListener('pl:reveal', onReveal);
    const startFallback = setTimeout(onReveal, 6000);
    cleanups.push(() => { cancelAnimationFrame(raf); window.removeEventListener('pl:reveal', onReveal); clearTimeout(startFallback); });
    const vio = new IntersectionObserver((es) => { heroVisible = es.some((e) => e.isIntersecting); }, { rootMargin: '10% 0px' });
    vio.observe(root); cleanups.push(() => vio.disconnect());

    /* Card rotation 6s, black card sync — data-driven count */
    const cards = [...root.querySelectorAll<HTMLElement>('.gcard')];
    let order = cards.map((_, i) => i);
    const paint = () => order.forEach((ci, pos) => { cards[ci].className = 'gcard pos' + Math.min(pos, 3); });
    paint();
    const blackCard = root.querySelector<HTMLElement>('#blackCard')!;
    const setBlack = (ci: number) => {
      const d = data.hero.cards[ci];
      root.querySelector('#blackNum')!.textContent = String(ci + 1).padStart(2, '0');
      root.querySelector('#blackTitle')!.textContent = d.blackTitle;
      root.querySelector('#blackText')!.textContent = d.blackText;
      root.querySelector('#blackIcon')!.innerHTML = ICONS[d.icon] || ICONS.target;
    };
    setBlack(0);
    if (!reduced && cards.length > 1) {
      const iv = setInterval(() => {
        const front = cards[order[0]];
        front.className = 'gcard exit';
        order = [...order.slice(1), order[0]];
        order.slice(0, 3).forEach((ci, pos) => { cards[ci].className = 'gcard pos' + pos; });
        blackCard.classList.add('swap-out');
        setTimeout(() => { setBlack(order[0]); blackCard.classList.remove('swap-out'); }, 460);
        setTimeout(() => { front.className = 'gcard pos3 noanim';
          requestAnimationFrame(() => front.classList.remove('noanim')); }, 850);
      }, 6000);
      cleanups.push(() => clearInterval(iv));
    }
    return () => cleanups.forEach((f) => f());
  }, []);

  const h = data.hero;
  return (
    <section className="sec hero home" ref={rootRef}>
      <header className="hdr">
        <svg className="notch" viewBox="0 0 612 48" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C30 0 26 48 56 48 L556 48 C586 48 582 0 612 0 Z" fill="#030927" /></svg>
        <svg className="notch-m" viewBox="0 0 360 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C26 0 18 40 44 40 L316 40 C342 40 334 0 360 0 Z" fill="#030927" /></svg>
        <div className="navbg" data-nav-close></div>
        <div className="pill">
          <div className="pill-top">
            <a className="logo-flip" href="#" aria-label="FlintSyntax home"><span className="logo-cube">
              <span className="logo-face logo-text"><img src="/assets/flintsyntax-wordmark-on-dark.svg" width={504} height={120} alt="FlintSyntax" /></span>
              <span className="logo-face logo-icon"><img src="/assets/flintsyntax-symbol-on-dark.svg" width={32} height={32} alt="" aria-hidden="true" /></span>
            </span></a>
            <div className="right"><a className="btn roll-btn" href="#contact"><RollingLabel>Let&apos;s Talk</RollingLabel></a>
              <button className="burger" aria-label="Menu" aria-expanded="false"><span></span></button></div>
          </div>
          <div className="pill-line"></div>
          <div className="pill-bottom"><div className="pill-bottom-in"><div className="pill-menu">
            <ul className="pill-links">{NAV.map((n, i) => (
              <li key={n.label} className={`${i === activeNav ? 'on' : ''}${openAcc === i ? ' acc-open' : ''}`}>
                <div className="pill-row">
                  {/* Label hamesha apna link hai (object href) — desktop
                      hover sirf right panel badalta hai, click link par. */}
                  <a href={n.href}
                    onMouseEnter={() => { if (matchMedia('(hover: hover)').matches) setActiveNav(i); }}
                    onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setActiveNav(i); }}
                    onClick={() => document.body.classList.remove('nav-open')}>
                    <span className="eye">{n.eye}</span><span className="big">{n.label}</span></a>
                  {/* Mobile: row ke samne chevron, tap par accordion list. */}
                  {n.panel && n.mobileChevron !== false && (
                    <button type="button" className="pill-chev" aria-expanded={openAcc === i}
                      aria-label={`${n.label} items`}
                      onClick={() => setOpenAcc(openAcc === i ? null : i)}>
                      <ChevronDown aria-hidden="true" />
                    </button>)}
                </div>
                {n.panel && n.mobileChevron !== false && (
                  <div className={`pill-acc panel-${n.panel.type}`} aria-hidden={openAcc !== i}>
                    <div className="pill-acc-in"><PanelContent n={n} tabbable={openAcc === i} /></div>
                  </div>)}
              </li>))}
            </ul>
            <div className="pill-small-m">{NAV_SMALL.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}</div>
            <div className="pill-visual">
              {NAV.map((n, i) => n.panel && (
                <div key={n.label} className={`pill-panel panel-${n.panel.type}${i === activeNav ? ' on' : ''}`} aria-hidden={i !== activeNav}>
                  <PanelContent n={n} tabbable={i === activeNav} />
                </div>))}
              <div className="pill-small">{NAV_SMALL.map((s) => <a key={s.label} href={s.href}>{s.label}</a>)}</div></div>
          </div></div></div>
        </div>
      </header>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true"><defs><filter id="fluidWarp" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="7" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="90" /></filter></defs></svg>
      <div className="swap-grid">
        <div className="swap-left">
          <div className="eyebrow">{h.eyebrow}</div>
          <h1>{h.headlineTop} <span>{h.headlineAccent}</span></h1>
          <p>{h.subtext}</p>
          <div className="swap-btns">{h.buttons.map((b) => <a key={b.label} className={`swap-btn roll-btn ${b.style}`} href={b.href}><RollingLabel>{b.label}</RollingLabel></a>)}</div>
          <div className="swap-stats">{h.stats.map((s) => <div key={s.title}><b>{s.title}</b><span>{s.text}</span></div>)}</div>
        </div>
        <div className="visual" aria-label="Layered glass cards">
          <div className="fluid-bg" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div className="stamp" aria-hidden="true"></div>
          <div className="stage" id="stage">
            {h.cards.map((c, i) => (
              <article key={i} className={`gcard pos${Math.min(i, 3)}`}><canvas className="irid"></canvas><div className="glare"></div>
                <h2>{c.lines.map((l, j) => <span key={j}>{l}{j < c.lines.length - 1 && <br />}</span>)}</h2></article>))}
          </div>
          <aside className="black" id="blackCard"><div className="swap"><div className="num"><span id="blackNum">01</span><span className="chip" id="blackIcon"></span></div>
            <h3 id="blackTitle">{h.cards[0].blackTitle}</h3><p id="blackText">{h.cards[0].blackText}</p></div></aside>
          <div className="rock"><img src="/assets/rock-960.webp" srcSet="/assets/rock-640.webp 640w, /assets/rock-960.webp 960w, /assets/rock-1280.webp 1280w, /assets/rock-1600.webp 1600w" sizes="(max-width: 56.25em) 110vw, 62vw" width={1600} height={462} fetchPriority="high" decoding="async" alt="" /></div>
        </div>
      </div>
    </section>
  );
}
