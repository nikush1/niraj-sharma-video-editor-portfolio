import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import ClientEffects from '@/components/ClientEffects';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import CasePlayer from '@/components/CasePlayer';
import StructuredData from '@/components/StructuredData';
import { PERSON_ID, absoluteUrl, buildMetadata, pageSchema } from '@/lib/seo';
import {
  PROJ, getProjectBySlug, projectPath, projectPoster, isCaseStudyIndexable, formatDuration, isoDuration,
} from '@/lib/data';

// Where to send someone who wants a video like this one.
const SERVICE_LINKS = {
  'd2c-meta': { href: '/services/meta-ads-video-editing', label: 'Meta ads video editing' },
  ugc: { href: '/services/ugc-video-editing', label: 'UGC video editing' },
};
const DEFAULT_SERVICE = { href: '/services', label: 'video editing services' };

function serviceFor(project) {
  const key = project.categories?.find(category => SERVICE_LINKS[category]);
  return key ? SERVICE_LINKS[key] : DEFAULT_SERVICE;
}

// Shortens text for search snippets without cutting a word in half.
const clip = (text, max) => (text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`);

const formatLabel = project => (project.c === 'sf' ? 'Short-form' : 'Long-form');
const sentence = text => (text && !/[.!?]$/.test(text) ? `${text}.` : text);

function describe(project) {
  if (project.summary) return project.summary;
  const parts = [
    sentence(project.purpose) || `A ${formatLabel(project).toLowerCase()} video edit: ${project.tags.join(', ')}.`,
    project.contribution && `My role: ${sentence(project.contribution.charAt(0).toLowerCase() + project.contribution.slice(1))}`,
    sentence(project.result),
  ].filter(Boolean);
  return parts.join(' ');
}

function relatedProjects(project) {
  const others = PROJ.filter(item => item.y !== project.y);
  const shared = others.filter(item => item.categories?.some(category => project.categories?.includes(category)));
  const sameFormat = others.filter(item => item.c === project.c && !shared.includes(item));
  return [...shared, ...sameFormat].slice(0, 3);
}

function CaseStory({ story }) {
  return (
    <section className="case-story" aria-labelledby="case-story-title">
      <p className="detail-eyebrow" id="case-story-title">Case study</p>
      <div className="case-story-grid">
        {story.brief && <div className="case-story-block"><h2>The brief</h2><p>{story.brief}</p></div>}
        {story.hook && <div className="case-story-block"><h2>The hook</h2><p>{story.hook}</p></div>}
      </div>
      {story.script?.length > 0 && (
        <div className="case-story-block">
          <h2>How the script flows</h2>
          <ol className="case-steps">{story.script.map(step => <li key={step}>{step}</li>)}</ol>
        </div>
      )}
      {story.edit?.length > 0 && (
        <div className="case-story-block">
          <h2>Editing decisions</h2>
          <ul className="detail-list">{story.edit.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      )}
      {story.why && <div className="case-story-block"><h2>Why it works</h2><p>{story.why}</p></div>}
    </section>
  );
}

export function generateStaticParams() {
  return PROJ.map(project => ({ slug: projectPath(project).split('/').pop() }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const path = projectPath(project);
  const description = clip(project.summary || `${describe(project)} Watch the ${formatDuration(project.seconds)} edit by Niraj Kumar Sharma.`, 158);
  const base = buildMetadata({
    title: `${project.t} | ${formatLabel(project)} Video Edit by Niraj Sharma`,
    description,
    path,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: 'video.other',
      images: [{ url: absoluteUrl(projectPoster(project)), width: 480, height: 360, alt: `${project.t} video preview` }],
    },
    twitter: { ...base.twitter, images: [absoluteUrl(projectPoster(project))] },
    // Pages without a written purpose and role stay out of search until those are added.
    ...(isCaseStudyIndexable(project) ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const path = projectPath(project);
  const poster = projectPoster(project);
  const service = serviceFor(project);
  const related = relatedProjects(project);
  const published = project.uploaded
    ? new Date(project.uploaded).toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' })
    : '';

  const facts = [
    project.featuring && ['Featuring', project.featuring],
    project.language && ['Language', project.language],
    ['Format', `${formatLabel(project)}${project.c === 'sf' ? ' · vertical 9:16' : ' · 16:9'}`],
    project.seconds && ['Length', formatDuration(project.seconds)],
    published && ['Published', published],
    project.contribution && ['My role', project.contribution],
    ['Tags', project.tags.join(' · ')],
  ].filter(Boolean);

  const videoSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${absoluteUrl(path)}#video`,
    name: project.t,
    description: describe(project),
    thumbnailUrl: [absoluteUrl(poster)],
    ...(project.uploaded ? { uploadDate: project.uploaded } : {}),
    ...(project.seconds ? { duration: isoDuration(project.seconds) } : {}),
    embedUrl: `https://www.youtube.com/embed/${project.y}`,
    url: absoluteUrl(path),
    editor: { '@id': PERSON_ID },
    inLanguage: 'en',
  };

  return (
    <>
      <StructuredData data={pageSchema({
        path,
        title: project.t,
        description: describe(project),
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: project.t, path },
        ],
      })} />
      {isCaseStudyIndexable(project) && <StructuredData data={videoSchema} />}
      <ClientEffects />
      <Header />
      <main id="main-content">
        <article className="detail-page case-page c">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/work">Work</Link>
            <span aria-hidden="true"> / </span>
            <span aria-current="page">{project.t}</span>
          </nav>

          <div className={`case-layout ${project.c === 'sf' ? 'is-portrait' : 'is-landscape'}`}>
            <CasePlayer project={project} poster={poster} />

            <div className="case-info">
              <p className="detail-eyebrow">{formatLabel(project)} edit · {project.tags[0]}</p>
              <h1>{project.t}</h1>
              <p className="detail-intro">{describe(project)}</p>

              <dl className="case-facts">
                {facts.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>

              <div className="case-actions">
                <Link href="/contact" className="pill-button coral-button" data-cta="case_quote">Get a quote for a video like this <span aria-hidden="true">→</span></Link>
                <a href={`https://www.youtube.com/watch?v=${project.y}`} target="_blank" rel="noopener noreferrer" className="underlined-link">Watch on YouTube ↗</a>
              </div>
              <p className="case-service">Looking for this kind of work? See <Link href={service.href}>{service.label}</Link>.</p>
            </div>
          </div>

          {project.results?.length > 0 && (
            <section className="case-results" aria-labelledby="case-results-title">
              <h2 id="case-results-title">Results</h2>
              <dl className="case-results-grid">
                {project.results.map(item => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                    {item.note && <p>{item.note}</p>}
                  </div>
                ))}
              </dl>
              {project.resultsSource && <p className="case-results-source">Source: {project.resultsSource}</p>}
            </section>
          )}

          {project.story && <CaseStory story={project.story} />}

          {related.length > 0 && (
            <section className="case-related" aria-labelledby="case-related-title">
              <h2 id="case-related-title">More work like this</h2>
              <div className="service-example-grid">
                {related.map(item => (
                  <Link className="service-example" key={item.y} href={projectPath(item)}>
                    <Image src={projectPoster(item)} alt="" width={480} height={360} sizes="(max-width: 700px) 90vw, 30vw" />
                    <span>{item.t}</span>
                    <span className="service-example-cta">{formatLabel(item)} · {formatDuration(item.seconds)} →</span>
                  </Link>
                ))}
              </div>
              <p className="case-all"><Link href="/work" className="underlined-link">See all {PROJ.length} projects</Link></p>
            </section>
          )}
        </article>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
