import Hero from '@/components/Hero';
import Services from '@/components/Services';
import data from '@/data/site-data.json';

export default function Page() {
  const logos = [...data.logos, ...data.logos];
  return (<main>
    <Hero />
    <section className="fs-section narrow" aria-label="Client logos">
      <div className="fs-eyebrow">// Trusted by</div>
      <div className="marquee"><div className="marquee-track">
        {logos.map((l, i) => <span key={i} className="logo-item">{l.name}</span>)}
      </div></div>
    </section>
    <Services />
    <section className="fs-section narrow" id="work">
      <div className="fs-eyebrow">// Selected work</div><h2>Work that runs businesses</h2>
      <div className="work-grid">{data.work.map((w) => (
        <article key={w.title} className="work-card"><div className="tagline">{w.tag}</div><h3>{w.title}</h3><p>{w.text}</p></article>))}
      </div>
    </section>
    <section className="fs-section dark" id="contact">
      <div className="fs-eyebrow">// Say hello</div><h2>Let&apos;s build yours</h2>
      <p style={{marginTop:'1rem',maxWidth:'38rem'}}>Custom software, AI agents and automation, end to end.</p>
    </section>
    <footer className="fs-footer">FLINTSYNTAX · SOFTWARE · AI AGENTS · AUTOMATION</footer>
  </main>);
}
