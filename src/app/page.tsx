import Hero from '@/components/Hero';
import Services from '@/components/Services';
import TrustedBy from '@/components/TrustedBy';
import Work from '@/components/Work';
import TechMarquee from '@/components/TechMarquee';
import Testimonials from '@/components/Testimonials';
import Process from '@/components/Process';
import Blog from '@/components/Blog';
import Faq from '@/components/Faq';
import Cta from '@/components/Cta';
import Footer from '@/components/Footer';
import PageAnimations from '@/components/PageAnimations';
import SmoothScroll from '@/components/SmoothScroll';
import RevealInit from '@/components/RevealInit';

export default function Page() {
  return (<main>
    <Hero />
    <TrustedBy />
    <Services />
    <Work />
    <TechMarquee />
    <Testimonials />
    <Process />
    <Blog />
    <Faq />
    <Cta />
    <Footer />
    <PageAnimations />
    <SmoothScroll />
    <RevealInit />
  </main>);
}
