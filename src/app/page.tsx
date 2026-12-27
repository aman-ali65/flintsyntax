import Hero from '@/components/Hero';
import Services from '@/components/Services';
import TrustedBy from '@/components/TrustedBy';
import Work from '@/components/Work';
import Testimonials from '@/components/Testimonials';
import Process from '@/components/Process';
import Faq from '@/components/Faq';
import Cta from '@/components/Cta';
import Footer from '@/components/Footer';

export default function Page() {
  return (<main>
    <Hero />
    <TrustedBy />
    <Services />
    <Work />
    <Testimonials />
    <Process />
    <Faq />
    <Cta />
    <Footer />
  </main>);
}
