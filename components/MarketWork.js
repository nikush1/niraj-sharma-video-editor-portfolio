import Link from 'next/link';
import Image from 'next/image';
import { PROJ, projectPath, projectPoster, formatDuration } from '@/lib/data';

// A few relevant case studies for an international page.
export default function MarketWork({ categories, title = 'Relevant work', limit = 6 }) {
  const items = PROJ
    .filter(project => project.c === 'sf' && project.categories?.some(category => categories.includes(category)))
    // Projects in the market's first-listed category come first, then featured work.
    .sort((a, b) => {
      const rank = project => Math.min(...(project.categories || []).map(c => categories.indexOf(c)).filter(i => i >= 0));
      return rank(a) - rank(b) || Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    })
    .slice(0, limit);
  if (!items.length) return null;
  return (
    <section className="market-work" aria-labelledby="market-work-title">
      <h2 id="market-work-title">{title}</h2>
      <div className="market-work-grid">
        {items.map(project => (
          <Link key={project.y} href={projectPath(project)} className="market-work-card">
            <span className="market-work-poster">
              <Image src={projectPoster(project)} alt="" fill sizes="(max-width: 650px) 45vw, 220px" />
            </span>
            <span className="market-work-title">{project.t}</span>
            <span className="market-work-meta">{project.language} · {formatDuration(project.seconds)}</span>
          </Link>
        ))}
      </div>
      <p className="case-all"><Link href="/work" className="underlined-link">See all {PROJ.length} projects</Link></p>
    </section>
  );
}
