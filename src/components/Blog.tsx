import data from '@/data/site-data.json';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

/* Blog Option C asymmetric bento LOCKED (Aman 2026-12-27): midnight par,
   Process ke baad FAQ se pehle. Tall featured white card dark cover ke
   saath, right wide tint card, neeche unequal royal/white pair.
   Data site-data.json blog array se — pehla featured, agle teen bento
   slots, uske baad ke posts neeche list rows mein auto aa jate hain. */
type BlogPost = {
  title: string; category: string; excerpt: string; readTime: string;
  slug: string; theme?: string; featured?: boolean; demo?: boolean;
  coverEyebrow?: string; coverTitle?: string; coverFoot?: string;
};

export default function Blog() {
  const posts = data.blog as BlogPost[];
  const [featured, ...rest] = posts;
  const bento = rest.slice(0, 3);
  const more = rest.slice(3);
  const num = (i: number) => String(i + 1).padStart(2, '0');
  return (
    <section className="blog" id="blog" aria-label="Blog">
      <div className="blog-head">
        <div>
          <span className="blog-eyebrow">{'// Blog — demo posts'}</span>
          <h2 className="blog-heading">From the <span>Flint.</span></h2>
          <p className="blog-sub">Notes on building software, AI agents and automation.</p>
        </div>
        <a className="blog-viewall u-link" href="#blog">View all <span className="u-arrow" aria-hidden="true"><ArrowRight size="1.05em" strokeWidth={2.2} /></span></a>
      </div>

      <div className="blog-grid">
        <a className="blog-featured" href={`#blog`}>
          <span className="blog-cover">
            <span className="blog-cover-top">
              <span>{featured.coverEyebrow}</span>
              <span>No. 01</span>
            </span>
            <span className="blog-cover-title">
              {(featured.coverTitle ?? featured.title).split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
              <i aria-hidden="true">✦</i>
            </span>
            <span className="blog-cover-foot">
              <span>{featured.coverFoot}</span>
              <span>When the question came in</span>
            </span>
          </span>
          <span className="blog-meta">
            <span>01&nbsp;&nbsp;{'//'} {featured.category}</span>
            <span>{featured.readTime}</span>
          </span>
          <span className="blog-featured-title">{featured.title}</span>
          <span className="blog-excerpt">{featured.excerpt}</span>
          <span className="blog-read">Read the essay <span aria-hidden="true"><ArrowRight size="1.05em" strokeWidth={2.2} /></span></span>
        </a>

        <div className="blog-side">
          {bento[0] && (
            <a className="blog-card blog-card-wide blog-theme-tint" href="#blog">
              <span className="blog-card-meta">02&nbsp;&nbsp;{'//'} {bento[0].category}</span>
              <span className="blog-card-title">{bento[0].title}</span>
              <span className="blog-card-foot">
                <span>{bento[0].readTime}</span>
                <span className="blog-arrow circle-arrow" aria-hidden="true"><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span></span>
              </span>
              <span className="blog-ghost" aria-hidden="true">02</span>
            </a>
          )}
          <div className="blog-pair">
            {bento.slice(1).map((post, i) => (
              <a
                key={post.slug}
                className={`blog-card blog-theme-${post.theme ?? 'white'}${i === 0 ? ' blog-pair-wide' : ' blog-pair-narrow'}`}
                href="#blog"
              >
                <span className="blog-card-meta">{num(i + 2)}&nbsp;&nbsp;{'//'} {post.category}</span>
                <span className="blog-card-title">{post.title}</span>
                <span className="blog-card-foot">
                  <span>{post.readTime}</span>
                  <span className="blog-arrow circle-arrow" aria-hidden="true"><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span></span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {more.length > 0 && (
        <div className="blog-more">
          {more.map((post, i) => (
            <a key={post.slug} className="blog-row" href="#blog">
              <span className="blog-row-num">{num(i + 4)}</span>
              <span className="blog-row-title">{post.title}</span>
              <span className="blog-row-meta">{post.category} · {post.readTime}</span>
              <span className="blog-arrow circle-arrow" aria-hidden="true"><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span><span><ArrowUpRight size="1.05em" strokeWidth={2.2} /></span></span>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
