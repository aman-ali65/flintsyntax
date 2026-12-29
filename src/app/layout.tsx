import type { Metadata } from 'next';
import './fonts.css';
import './hero.css';
import './trusted.css';
import './rolling.css';
import './preloader.css';
import Preloader from '@/components/Preloader';
export const metadata: Metadata = { title: 'FlintSyntax — Software, AI Agents & Automation', description: 'Custom software, WhatsApp AI agents and automation.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head>
    {/* Critical preloader CSS inline: pehla frame khaali neela nahi,
        logo border foran dikhta hai. Counter digits subset sab se
        pehle preload (1.3KB) taake number swap ke baghair aaye. */}
    <style dangerouslySetInnerHTML={{ __html: "@font-face{font-family:AntonDigits;font-display:block;src:url(/fonts/anton-digits.woff2) format('woff2')} :where(.preloader){--pl-p:.07;position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;flex-direction:column;background:#030927}:where(.pl-sym){width:clamp(9rem,34vw,15rem);height:auto}:where(.pl-path){stroke-dasharray:100;stroke-dashoffset:74;fill-opacity:0}:where(.pl-wordwrap){margin-top:1.1rem;overflow:hidden}:where(.pl-word){font-family:Anton,sans-serif;font-size:clamp(1.9rem,7vw,3.625rem);letter-spacing:.14em;display:flex;color:#fff;line-height:1.1}:where(.pl-word span){display:inline-block;transform:translateY(115%)}:where(.pl-countwrap){position:absolute;right:clamp(1.25rem,4vw,3.25rem);bottom:clamp(1rem,4vh,1.875rem)}:where(.pl-count){font-family:AntonDigits,Anton,sans-serif;font-size:clamp(3.5rem,14vw,7.375rem);line-height:1;color:#fff}" }} />
    <link rel="preload" as="font" href="/fonts/anton-digits.woff2" type="font/woff2" crossOrigin="anonymous" fetchPriority="high" />
    <link rel="preload" as="font" href="/fonts/anton.woff2" type="font/woff2" crossOrigin="anonymous" fetchPriority="high" />
    <link rel="preload" as="image" href="/assets/rock-960.webp" imageSrcSet="/assets/rock-640.webp 640w, /assets/rock-960.webp 960w, /assets/rock-1280.webp 1280w, /assets/rock-1600.webp 1600w" imageSizes="(max-width: 56.25em) 110vw, 62vw" type="image/webp" fetchPriority="high" />
    <link rel="preload" as="image" href="/assets/logos/recover.webp?v=6" fetchPriority="low" />
    <link rel="preload" as="image" href="/assets/logos/edtech-podcast.webp?v=6" fetchPriority="low" />
    <link rel="preload" as="image" href="/assets/logos/edruption.webp?v=6" fetchPriority="low" />
    <link rel="preload" as="image" href="/assets/logos/coventry-cars.webp?v=6" fetchPriority="low" />
    <link rel="preload" as="image" href="/assets/logos/innovation-egg.webp?v=6" fetchPriority="low" />
    <link rel="preload" as="style" href="/css/below.css?v=1" />
    <link rel="stylesheet" href="/css/below.css?v=1" media="print" />
    <script dangerouslySetInnerHTML={{ __html: "var b=document.querySelector('link[media=print][href*=below]');if(b){b.addEventListener('load',function(){b.media='all'});if(b.sheet)b.media='all'}" }} />
    <noscript><link rel="stylesheet" href="/css/below.css?v=1" /></noscript>
    <link rel="icon" href="/assets/flintsyntax-symbol-colour.svg" type="image/svg+xml" />
  </head><body><Preloader />{children}</body></html>);
}
