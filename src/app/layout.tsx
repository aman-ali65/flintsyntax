import type { Metadata } from 'next';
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
    <link rel="preload" as="image" href="/assets/logos/recover.png?v=3" />
    <link rel="preload" as="image" href="/assets/logos/edtech-podcast.png?v=3" />
    <link rel="preload" as="image" href="/assets/logos/edruption.png?v=3" />
    <link rel="preload" as="image" href="/assets/logos/coventry-cars.webp?v=3" />
    <link rel="preload" as="image" href="/assets/logos/innovation-egg.png?v=3" />
    <link rel="icon" href="/assets/flintsyntax-symbol-colour.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
    <link href="https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;700&family=Oswald:wght@500;600;700&display=swap" rel="stylesheet" />
  </head><body><Preloader />{children}</body></html>);
}
