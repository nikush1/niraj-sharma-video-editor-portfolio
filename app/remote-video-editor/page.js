import Link from 'next/link';
import ClientEffects from '@/components/ClientEffects';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import MarketWork from '@/components/MarketWork';
import TimeZoneChecker from '@/components/TimeZoneChecker';
import StructuredData from '@/components/StructuredData';
import { SEO_PAGES, PERSON_ID, absoluteUrl, buildMetadata, pageSchema } from '@/lib/seo';
import { MARKETS, marketPath, overlapRows, HOME_CITY } from '@/lib/markets';

const seo = SEO_PAGES.find(page => page.path === '/remote-video-editor');
export const metadata = buildMetadata(seo);

const STEPS = [
  { title: 'Send the brief', text: 'Share your goal, audience, offer, references and a link to the raw footage (Google Drive, Dropbox, Frame.io or whatever your team uses).' },
  { title: 'Agree scope and price', text: 'I confirm the deliverables, number of hook variations, formats, turnaround and revision rounds, and quote in your currency.' },
  { title: 'First cut while you sleep', text: 'For the US, Canada and the UK, India is ahead of you, so a brief sent at the end of your day can be in progress before your next morning.' },
  { title: 'One consolidated feedback round', text: 'Comment on timestamps or a shared doc. Revisions are made against your notes, then final exports are delivered in every placement size you need.' },
];

const FAQS = [
  { q: 'Why hire a remote video editor from India?', a: 'You get an editor who works in your language and ad formats, with a time difference that lets work move forward overnight for teams in North America and Europe.' },
  { q: 'Which countries do you work with?', a: 'Any country. Work is shared online, so location doesn’t matter. The guides on this page cover common markets (India, the US, the UK, Canada, Australia, New Zealand, Germany, the Netherlands, the UAE, Saudi Arabia and Singapore), and the time-zone checker shows the overlap for anywhere else.' },
  { q: 'Can we start with a paid trial?', a: 'Yes. One clearly scoped paid edit is the easiest way to check the creative fit and the feedback process before discussing monthly work.' },
  { q: 'What do you need before editing starts?', a: 'Raw footage, the audience, product details, brand guidelines, references and a clear goal. For ads, include the offer, the CTA and any approved claims.' },
];

export default function RemoteHubPage() {
  const reference = MARKETS.map(market => ({ market, row: overlapRows(market.cities[0], [9])[0] }));
  return (
    <>
      <StructuredData data={pageSchema({
        ...seo,
        breadcrumbs: [{ name: 'Home', path: '/' }, { name: 'Remote video editor', path: '/remote-video-editor' }],
      })} />
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${absoluteUrl('/remote-video-editor')}#service`,
        name: 'Remote video editing for international brands and agencies',
        serviceType: 'Video editing',
        description: seo.description,
        url: absoluteUrl('/remote-video-editor'),
        provider: { '@id': PERSON_ID },
        areaServed: [{ '@type': 'Place', name: 'Worldwide' }, ...MARKETS.map(market => ({ '@type': 'Country', name: market.country }))],
        availableLanguage: ['English', 'Hindi'],
      }} />
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: FAQS.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
      }} />
      <ClientEffects />
      <Header />
      <main id="main-content">
        <article className="detail-page market-page c">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true"> / </span>
            <span aria-current="page">Remote video editor</span>
          </nav>

          <header className="detail-header">
            <p className="detail-eyebrow">Remote · Worldwide · English &amp; Hindi</p>
            <h1>Remote video editor for brands &amp; agencies worldwide</h1>
            <p className="detail-intro">
              I edit UGC ads, Meta, TikTok and Snapchat creatives, product videos and podcasts for brands and agencies anywhere:
              from India to the US, Europe, the Middle East and Asia-Pacific. I’m based in {HOME_CITY}, work in English and Hindi,
              and most of my featured work is US-style UGC advertising.
            </p>
            <div className="case-actions">
              <Link href="/contact" className="pill-button coral-button" data-cta="remote_quote">Get a quote <span aria-hidden="true">→</span></Link>
              <Link href="/work" className="underlined-link">See the work</Link>
            </div>
          </header>

          <section className="market-regions" aria-labelledby="regions-title">
            <h2 id="regions-title">Guides by region</h2>
            <div className="market-region-grid">
              {reference.map(({ market, row }) => (
                <Link key={market.slug} href={marketPath(market)} className="market-region">
                  <span className="market-region-name">{market.country}</span>
                  <span className="market-region-cities">{market.cities.map(city => city.name).join(' · ')}</span>
                  <span className="market-region-time">9:00 AM in {market.cities[0].name} = {row.mine} IST · {market.currency}</span>
                  <span className="market-region-link">Guide for {market.short} teams →</span>
                </Link>
              ))}
            </div>
          </section>

          <TimeZoneChecker />

          <section className="market-steps" aria-labelledby="steps-title">
            <h2 id="steps-title">How remote projects work</h2>
            <ol className="case-steps">
              {STEPS.map(step => <li key={step.title}><span><b>{step.title}.</b> {step.text}</span></li>)}
            </ol>
          </section>

          <MarketWork categories={['ugc', 'd2c-meta', 'brand-stories']} title="Selected work for international campaigns" />

          <section className="detail-section market-faq" aria-labelledby="remote-faq-title">
            <h2 id="remote-faq-title">Common questions</h2>
            {FAQS.map(faq => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </section>
        </article>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
