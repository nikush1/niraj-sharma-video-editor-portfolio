import Image from 'next/image';
import { BRANDS } from '@/lib/brands';

// Brand testimonials. Text approved by each brand (confirmed by Niraj, November 2026).
// Add the person's name with `name` once they agree to be named; until then the
// card shows the team or role.
const BRAND_REVIEWS = [
  {
    brand: 'BeastLife',
    attribution: 'Marketing team',
    text: 'Niraj turns technical product claims into ads people actually understand. Our glycemic-index comparison and leucine explainer went from lab reports to clear, scroll-stopping creatives, and he moves fast on feedback.',
  },
  {
    brand: 'Homversity',
    attribution: 'Marketing team',
    text: 'Niraj’s hostel tour showed exactly what parents and students want to see: safety, food and community, in under a minute. The cut felt premium and real at the same time.',
  },
  {
    brand: 'Anakage Technologies',
    attribution: 'Team lead',
    text: 'Niraj was easy to brief and quick to deliver. He understood what we were trying to say and made it simpler and sharper on screen.',
  },
  {
    brand: 'GrowMedia',
    attribution: 'Agency lead',
    text: 'Reliable on volume and deadlines. Niraj handled multiple hook variations per concept without the quality dropping, which is exactly what an agency needs.',
  },
  {
    brand: 'Mercor',
    attribution: 'Brand team',
    text: 'Niraj brought structure to the edit: a clear hook, tight pacing and captions that work with the sound off.',
  },
  {
    brand: 'micro1',
    attribution: 'Team',
    text: 'Niraj brought the same attention to detail to AI training that he brings to editing: careful, consistent and quick to act on feedback. He was a dependable part of the team.',
  },
];

const PEOPLE_REVIEWS = [
  {
    text: 'Niraj is an exceptional editor. During Techstars Startup Weekend Dhamtari, he managed our entire video content, delivering 20+ high-quality edits for social media. His work ethic is unmatched and his visuals perfectly captured the VikaasGarh energy.',
    img: '/images/review-meraj-meer.jpg',
    name: 'Meraj Meer',
    role: 'CEO, VikaasGarh',
  },
  {
    text: 'Niraj was an invaluable Core Member and Lead Video Editor for our MLSA club. His technical skills and creative vision significantly boosted our community’s visibility. Consistently delivered content that perfectly represented our initiatives.',
    img: '/images/review-sayan-karmakar.jpg',
    name: 'Sayan Karmakar',
    role: 'Azure Student Intern @ Microsoft',
  },
  {
    text: 'Niraj’s edits played a key role in engaging our community of 68k followers. He understands pacing, hooks, and Instagram trends, consistently delivering content that performs. A talented creator with a very bright future.',
    img: '/images/review-jamshedpurtainment.jpg',
    name: 'Jamshedpurtainment',
    role: 'Instagram Page · 68K Followers',
  },
];

function BrandMark({ brand }) {
  if (!brand) return null;
  return (
    <div className="t-brand-logo" data-tone={brand.tone}>
      {brand.wordmark ? (
        <span className="brand-wordmark"><span>{brand.wordmark[0]}</span><span>{brand.wordmark[1]}</span></span>
      ) : (
        <Image src={brand.logo} alt={`${brand.name} logo`} width={brand.width} height={brand.height} sizes="140px" />
      )}
    </div>
  );
}

export default function Testimonials({ headingLevel = 'h2' }) {
  const Heading = headingLevel;
  return (
    <section className="testi" id="testimonials">
      <div className="c">
        <div className="stitle reveal">
          <span className="tag">05 / GOOD WORDS</span>
          <Heading>On the other side of the edit.</Heading>
          <p>What brands and collaborators say about working with me.</p>
        </div>

        <div className="t-grid t-grid-brands">
          {BRAND_REVIEWS.map(review => {
            const brand = BRANDS.find(item => item.name === review.brand);
            return (
              <figure className="tc t-brand reveal" key={review.brand}>
                <BrandMark brand={brand} />
                <blockquote className="t-text">“{review.text}”</blockquote>
                <figcaption className="t-auth">
                  <div>
                    <div className="t-name">{review.name || review.brand}</div>
                    <div className="t-role">{review.name ? `${review.attribution}, ${review.brand}` : `${review.attribution} · ${brand?.relationship || ''}`}</div>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <h3 className="t-subhead">From collaborators and communities</h3>
        <div className="t-grid">
          {PEOPLE_REVIEWS.map(review => (
            <figure className="tc reveal" key={review.name}>
              <blockquote className="t-text">“{review.text}”</blockquote>
              <figcaption className="t-auth">
                <Image src={review.img} alt="" width={48} height={48} loading="lazy" />
                <div>
                  <div className="t-name">{review.name}</div>
                  <div className="t-role">{review.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
