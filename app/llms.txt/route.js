// /llms.txt: a plain-text summary that AI assistants and AI search engines
// (ChatGPT, Perplexity, Claude, Gemini) can read to understand who this site is
// for and which pages to cite. Generated from the same data as the site.
import { SITE_URL } from '@/lib/seo';
import { PROJ, projectPath, formatDuration } from '@/lib/data';
import { MARKETS, marketPath } from '@/lib/markets';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    '# Niraj Kumar Sharma: remote video editor',
    '',
    '> Remote video editor for D2C brands and performance agencies worldwide. Edits UGC ads, Meta and TikTok creatives, product videos and podcasts. In-house video editor at BeastLife (India). Based in Delhi NCR, India (IST, UTC+5:30). Works in English and Hindi. Quotes in the client’s currency. Works with clients in any country, including India.',
    '',
    '## Services',
    `- [UGC video editing](${SITE_URL}/services/ugc-video-editing): creator-led ads, hook variations, captions and CTAs`,
    `- [Meta ads video editing](${SITE_URL}/services/meta-ads-video-editing): product demos, offer creatives, placement-ready exports`,
    `- [All services](${SITE_URL}/services): including monthly editing support for brands and agencies`,
    `- [How to brief a video ad editor](${SITE_URL}/resources/video-ad-editing-brief): checklist`,
    '',
    '## Hiring by country (works with clients worldwide)',
    `- [Remote video editor for international brands](${SITE_URL}/remote-video-editor)`,
    ...MARKETS.map(market => `- [${market.country}](${SITE_URL}${marketPath(market)}): ${market.cities.map(city => city.name).join(', ')}; quotes in ${market.currency}`),
    '',
    '## Case studies',
    ...PROJ.map(project => `- [${project.t}](${SITE_URL}${projectPath(project)}): ${formatDuration(project.seconds)}, ${project.language}. ${project.purpose}.`),
    '',
    '## Contact',
    `- [Contact form and WhatsApp](${SITE_URL}/contact)`,
    '- Email: nirajsharma.work@gmail.com',
    '- LinkedIn: https://www.linkedin.com/in/nirajsharmaeditor',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
