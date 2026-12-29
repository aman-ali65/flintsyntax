import type { Metadata } from 'next';
import './fonts.css';
import './hero.css';
import './services.css';
import './trusted.css';
import './work.css';
import './marquee.css';
import './testimonials.css';
import './process.css';
import './blog.css';
import './faq.css';
import './cta.css';
import './rolling.css';
import './arrows.css';
import './anim.css';
import './preloader.css';
import Preloader from '@/components/Preloader';
export const metadata: Metadata = { title: 'FlintSyntax — Software, AI Agents & Automation', description: 'Custom software, WhatsApp AI agents and automation.' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head>
    <link rel="preload" as="image" href="/assets/rock.webp" type="image/webp" fetchPriority="high" />
    <link rel="preload" as="image" href="/assets/logos/recover.webp?v=4" />
    <link rel="preload" as="image" href="/assets/logos/edtech-podcast.webp?v=4" />
    <link rel="preload" as="image" href="/assets/logos/edruption.webp?v=4" />
    <link rel="preload" as="image" href="/assets/logos/coventry-cars.webp?v=4" />
    <link rel="preload" as="image" href="/assets/logos/innovation-egg.webp?v=4" />
    <link rel="icon" href="/assets/flintsyntax-symbol-colour.svg" type="image/svg+xml" />
    <link rel="preload" as="font" href="/fonts/anton.woff2" type="font/woff2" crossOrigin="anonymous" />
    <link rel="preload" as="font" href="/fonts/inter.woff2" type="font/woff2" crossOrigin="anonymous" />
  </head><body><Preloader />{children}</body></html>);
}
