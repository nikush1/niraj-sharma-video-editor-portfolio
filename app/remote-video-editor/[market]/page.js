import Link from 'next/link';
import { notFound } from 'next/navigation';
import ClientEffects from '@/components/ClientEffects';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import MarketWork from '@/components/MarketWork';
import StructuredData from '@/components/StructuredData';
import { PERSON_ID, absoluteUrl, buildMetadata, pageSchema } from '@/lib/seo';
import { MARKETS, getMarket, marketPath, overlapRows, HOME_CITY } from '@/lib/markets';

export function generateStaticParams() {
  return MARKETS.map(market => ({ market: market.slug }));
}

export async function generateMetadata({ params }) {
  const { market: slug } = await params;
  const market = getMarket(slug);
  if (!market) notFound();
  return buildMetadata({ title: market.title, description: market.description, path: marketPath(market) });
}

export default async function MarketPage({ params }) {
  const { market: slug } = await params;
  const market = getMarket(slug);
  if (!market) notFound();
  const path = marketPath(market);
  const cityNames = market.cities.map(city => city.name);
  // One row per distinct time zone, labelled with every city in it.
  const zones = [...new Map(market.cities.map(city => [city.tz, city])).values()].map(city => ({
    label: market.cities.filter(item => item.tz === city.tz).map(item => item.name).join(' / '),
    rows: overlapRows(city),
  }));
  const others = MARKETS.filter(item => item.slug !== market.slug);

  return (
    <>
      <StructuredData data={pageSchema({
        path,
        title: market.title,
        description: market.description,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Remote video editor', path: '/remote-video-editor' },
          { name: market.country, path },
        ],
      })} />
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${absoluteUrl(path)}#service`,
        name: `Remote video editing for ${market.country} brands`,
        serviceType: 'Video editing',
        description: market.description,
        url: absoluteUrl(path),
        provider: { '@id': PERSON_ID },
        areaServed: [{ '@type': 'Country', name: market.country }, ...market.cities.map(city => ({ '@type': 'City', name: city.name }))],
        availableLanguage: ['English', 'Hindi'],
      }} />
      <StructuredData data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: market.faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
      }} />
      <ClientEffects />
      <Header />
      <main id="main-content">
        <article className="detail-page market-page c">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true"> / </span>
            <Link href="/remote-video-editor">Remote video editor</Link><span aria-hidden="true"> / </span>
            <span aria-current="page">{market.country}</span>
          </nav>

          <header className="detail-header">
            <p className="detail-eyebrow">{market.homeMarket ? 'Based in India' : 'Remote'} · {cityNames.join(' · ')}</p>
            <h1>{market.headline || `Remote video editor for ${market.adjective} brands & agencies`}</h1>
            <p className="detail-intro">{market.intro}</p>
            <div className="case-actions">
              <Link href="/contact" className="pill-button coral-button" data-cta={`market_quote_${market.slug}`}>Get a quote in {market.currency} <span aria-hidden="true">→</span></Link>
              <Link href="/work" className="underlined-link">See the work</Link>
            </div>
          </header>

          <section className="market-notes" aria-label={`Working with ${market.country} teams`}>
            {market.notes.map(note => (
              <div className="market-note" key={note.title}>
                <h2>{note.title}</h2>
                <p>{note.text}</p>
              </div>
            ))}
          </section>

          {!market.homeMarket && <section className="market-time" aria-labelledby="market-time-title">
            <h2 id="market-time-title">Your time vs. mine</h2>
            <p className="market-time-intro">I’m based in {HOME_CITY} (IST, UTC+5:30). Times below are for this season and follow daylight saving.</p>
            <div className="market-time-grid">
              {zones.map(zone => (
                <table className="market-time-table" key={zone.label}>
                  <caption>{zone.label}</caption>
                  <thead><tr><th scope="col">Your time</th><th scope="col">India (IST)</th></tr></thead>
                  <tbody>{zone.rows.map(row => <tr key={row.theirs}><td>{row.theirs}</td><td>{row.mine}</td></tr>)}</tbody>
                </table>
              ))}
            </div>
          </section>}

          <MarketWork categories={market.workCategories} title={`Work that fits ${market.short} campaigns`} />

          <section className="detail-section market-faq" aria-labelledby="market-faq-title">
            <h2 id="market-faq-title">Questions from {market.short} teams</h2>
            {market.faqs.map(faq => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </section>

          <nav className="market-others" aria-label="Other regions">
            <span>Other regions:</span>
            {others.map(item => <Link key={item.slug} href={marketPath(item)}>{item.country}</Link>)}
          </nav>
        </article>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
