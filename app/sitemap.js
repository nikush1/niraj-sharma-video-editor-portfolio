import { SEO_PAGES, absoluteUrl } from '@/lib/seo';
import { PROJ, projectPath, isCaseStudyIndexable } from '@/lib/data';
import { MARKETS, marketPath } from '@/lib/markets';

export default function sitemap() {
  // Update this date only when these pages are meaningfully changed.
  // Do not replace it with the build time or change it solely to appear fresh.
  const pages = SEO_PAGES.map(page => ({
    url: absoluteUrl(page.path),
    lastModified: '2026-09-29',
  }));
  // Only case studies with a written purpose and role are listed (the rest are noindex).
  const caseStudies = PROJ.filter(isCaseStudyIndexable).map(project => ({
    url: absoluteUrl(projectPath(project)),
    lastModified: (project.uploaded || '2026-09-29').slice(0, 10),
  }));
  const markets = MARKETS.map(market => ({ url: absoluteUrl(marketPath(market)), lastModified: '2026-11-22' }));
  return [...pages, ...markets, ...caseStudies];
}
