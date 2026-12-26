import Hero from '@/components/Hero';
import Services from '@/components/Services';
import TrustedBy from '@/components/TrustedBy';
import Work from '@/components/Work';

export default function Page() {
  return (<main>
    <Hero />
    <TrustedBy />
    <Services />
    <Work />
    <section className="fs-section dark" id="contact">
      <div className="fs-eyebrow">// Say hello</div><h2>Let&apos;s build yours</h2>
      <p style={{marginTop:'1rem',maxWidth:'38rem'}}>Custom software, AI agents and automation, end to end.</p>
    </section>
    <footer className="fs-footer">FLINTSYNTAX · SOFTWARE · AI AGENTS · AUTOMATION</footer>
  </main>);
}
