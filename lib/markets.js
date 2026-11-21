// International market pages (/remote-video-editor and /remote-video-editor/<slug>).
// Each market has its own practical notes so the pages are genuinely different,
// not copies with a country name swapped. Edit freely; keep claims accurate.
//
// CHECK BEFORE PUBLISHING: the payment wording ("a platform we both use") and the
// NDA line are written as offers. Change them if they don't match how you work.

export const HOME_TIMEZONE = 'Asia/Kolkata';
export const HOME_CITY = 'Delhi NCR, India';

export const MARKETS = [
  {
    slug: 'india', adjective: 'Indian',
    country: 'India',
    short: 'India',
    headline: 'Video editor in India for D2C brands & agencies',
    homeMarket: true,
    cities: [
      { name: 'Delhi NCR', tz: 'Asia/Kolkata' },
      { name: 'Gurugram', tz: 'Asia/Kolkata' },
      { name: 'Mumbai', tz: 'Asia/Kolkata' },
      { name: 'Bengaluru', tz: 'Asia/Kolkata' },
      { name: 'Pune', tz: 'Asia/Kolkata' },
    ],
    currency: 'INR',
    title: 'Video Editor in India for D2C Brands | Hindi, Hinglish & English Ads',
    description: 'Video editor in Delhi NCR for Indian D2C brands, agencies and creators: Meta ads, UGC, Reels and podcasts in Hindi, Hinglish, English and regional mixes. Quotes in INR.',
    intro: 'I’m an in-house video editor at BeastLife in Gurugram, and I take freelance projects from D2C brands, agencies and creators across India: Delhi NCR, Mumbai, Bengaluru, Pune and beyond. Most of my Indian work is in Hindi or Hinglish, built for Reels and Meta ads.',
    notes: [
      { title: 'Hindi, Hinglish and regional mixes', text: 'Captions follow how your creator actually speaks: Hindi, Hinglish, English, or a mix with a regional language, as in my Pune restaurant promo with Marathi lines.' },
      { title: 'D2C ads from the inside', text: 'I edit performance creatives in-house for a D2C supplement brand, so comparison ads, ingredient explainers and packshot end cards are everyday work, not theory.' },
      { title: 'Disclosure-ready creator ads', text: 'Indian guidelines expect influencer ads to carry a clear disclosure label. Tell me your format (for example “#ad” or “Collaboration”) and it will be consistent across every version.' },
    ],
    workCategories: ['d2c-meta', 'brand-stories', 'creator'],
    faqs: [
      { q: 'Do you work with brands outside Delhi NCR?', a: 'Yes. Most projects are remote: footage and feedback move through Google Drive or a shared folder, so location doesn’t matter. For Delhi NCR teams, a meeting in person can be discussed.' },
      { q: 'Do you edit Hindi and Hinglish ads?', a: 'Yes. A large part of my portfolio is Hindi and Hinglish: supplement ads, finance and education reels, app-install ads and podcasts.' },
      { q: 'Do you quote in rupees?', a: 'Yes. Quotes are in INR, based on the footage, the number of variations, turnaround and revision rounds.' },
    ],
  },
  {
    slug: 'united-states', adjective: 'US',
    country: 'United States',
    short: 'US',
    cities: [
      { name: 'New York', tz: 'America/New_York' },
      { name: 'Austin', tz: 'America/Chicago' },
      { name: 'Los Angeles', tz: 'America/Los_Angeles' },
      { name: 'San Francisco', tz: 'America/Los_Angeles' },
    ],
    currency: 'USD',
    title: 'Remote Video Editor for US Brands | UGC & Meta Ads Editing',
    description: 'Remote UGC, Meta and TikTok ad editor for US D2C brands and agencies in New York, San Francisco, LA and beyond. US-style hooks, captions and quotes in USD.',
    intro: 'I edit UGC ads, Meta and TikTok creatives and product videos for US D2C brands and performance agencies, from New York to San Francisco. Most of my featured work is US-style English UGC: creator-led hooks, word-by-word captions and fast product proof.',
    notes: [
      { title: 'Built for US paid social', text: 'Edits are delivered in 9:16 for Reels, TikTok and Stories, with 4:5 and 1:1 cut-downs for feed placements when you need them. Captions use US spelling and are styled to work with the sound off.' },
      { title: 'Hook variations for testing', text: 'One batch of creator footage can become several opening hooks (problem-first, myth-busting, “This is Olivia” narrator, listicle), so your media buyer has real variations to test rather than one edit.' },
      { title: 'Disclosure-ready', text: 'US creator ads are expected to disclose the brand relationship clearly. Tell me how you label paid partnerships and I’ll keep the on-screen disclosure consistent across every version.' },
    ],
    workCategories: ['ugc', 'd2c-meta'],
    faqs: [
      { q: 'Can a video editor in India work with a US brand?', a: 'Yes. Footage and feedback are shared online (Google Drive, Dropbox, Frame.io or whatever your team uses), and India is ahead of every US time zone, so feedback sent at the end of your day can be worked on while you sleep.' },
      { q: 'Do you quote in US dollars?', a: 'Yes. Quotes are in USD, and payment is by international bank transfer or a payment platform we both use, agreed when we confirm the scope.' },
      { q: 'Do you edit TikTok and Meta ads for US agencies?', a: 'Yes. I edit creator-led UGC, product demos and hook variations sized for Meta, TikTok and YouTube Shorts placements.' },
    ],
  },
  {
    slug: 'united-kingdom', adjective: 'UK',
    country: 'United Kingdom',
    short: 'UK',
    cities: [
      { name: 'London', tz: 'Europe/London' },
      { name: 'Manchester', tz: 'Europe/London' },
    ],
    currency: 'GBP',
    title: 'Remote Video Editor for UK Brands | UGC & Social Ads Editing',
    description: 'Remote video editor for UK D2C brands and agencies in London and Manchester. UGC ads, Meta creatives and product videos with UK spelling, quoted in GBP.',
    intro: 'I work with UK brands and agencies on UGC ads, Meta creatives and product videos. Your afternoon overlaps with my evening, so we can review cuts live on the same day, and anything else moves forward overnight.',
    notes: [
      { title: 'Same-day overlap', text: 'The UK is 4.5–5.5 hours behind India depending on the season, which leaves a comfortable shared window in your afternoon for calls and quick review rounds.' },
      { title: 'UK spelling and tone', text: 'Captions and on-screen text use UK spelling (colour, favourite, optimise) and a tone that fits British audiences rather than a straight US cut.' },
      { title: 'Clearly labelled ads', text: 'UK rules expect influencer and creator ads to be obviously identifiable as ads. Share your labelling approach (for example “Ad” on screen) and I’ll apply it consistently.' },
    ],
    workCategories: ['ugc', 'd2c-meta', 'brand-stories'],
    faqs: [
      { q: 'What time zone overlap do we get with the UK?', a: 'India is 4.5 hours ahead of the UK in summer and 5.5 hours in winter, so your afternoon overlaps with my evening for live reviews.' },
      { q: 'Do you quote in pounds?', a: 'Yes. Quotes are in GBP, and payment is by international transfer or a payment platform we both use.' },
      { q: 'Can you sign an NDA?', a: 'If you need an NDA or data-processing terms, send them with your brief and we can agree them before footage is shared.' },
    ],
  },
  {
    slug: 'canada', adjective: 'Canadian',
    country: 'Canada',
    short: 'Canada',
    cities: [
      { name: 'Toronto', tz: 'America/Toronto' },
      { name: 'Vancouver', tz: 'America/Vancouver' },
    ],
    currency: 'CAD',
    title: 'Remote Video Editor for Canadian Brands | UGC & Meta Ads',
    description: 'Remote UGC and Meta ads editor for Canadian D2C brands and agencies in Toronto and Vancouver. English edits, French subtitles from your translations, quoted in CAD.',
    intro: 'I edit UGC ads, Meta creatives and product videos for Canadian D2C brands and agencies, in Toronto, Vancouver and across the country. North American-style UGC is the core of my portfolio.',
    notes: [
      { title: 'English and French versions', text: 'Edits are produced in English. If you supply French copy or translations, I can create French-subtitled versions of the same cut for bilingual campaigns.' },
      { title: 'Overnight turnaround rhythm', text: 'India is about 9.5–12.5 hours ahead of Canada, so feedback sent at the end of your day can be worked on overnight and be waiting for you in the morning.' },
      { title: 'Placement-ready exports', text: '9:16 masters with 4:5 and 1:1 versions for Meta and TikTok placements, named and organised so your team can upload without renaming files.' },
    ],
    workCategories: ['ugc', 'd2c-meta'],
    faqs: [
      { q: 'Do you work with Canadian time zones?', a: 'Yes. Toronto is about 9.5–10.5 hours behind India and Vancouver about 12.5–13.5 hours, so most work moves overnight, with calls in your morning or my late evening.' },
      { q: 'Can you deliver French versions?', a: 'Yes, as subtitled versions using French copy or translations you provide.' },
      { q: 'Do you quote in Canadian dollars?', a: 'Yes. Quotes are in CAD, with payment by international transfer or a payment platform we both use.' },
    ],
  },
  {
    slug: 'australia', adjective: 'Australian',
    country: 'Australia',
    short: 'Australia',
    cities: [
      { name: 'Sydney', tz: 'Australia/Sydney' },
      { name: 'Melbourne', tz: 'Australia/Melbourne' },
      { name: 'Brisbane', tz: 'Australia/Brisbane' },
    ],
    currency: 'AUD',
    title: 'Remote Video Editor for Australian Brands | UGC & Meta Ads',
    description: 'Remote video editor for Australian D2C brands and agencies in Sydney, Melbourne and Brisbane. UGC ads, Meta creatives and product videos, quoted in AUD.',
    intro: 'I edit UGC ads, Meta creatives and product videos for Australian brands and agencies. Australia is ahead of India, so your afternoon is my morning and we share most of a working day.',
    notes: [
      { title: 'A shared working day', text: 'Sydney is 4.5–5.5 hours ahead of India, so your afternoon overlaps with my morning and early afternoon for calls and quick revisions.' },
      { title: 'Australian tone and spelling', text: 'Captions use Australian/UK spelling and keep the casual, direct tone that works for Australian social audiences.' },
      { title: 'Clearly distinguishable ads', text: 'Australian advertising standards expect creator content that is advertising to be clearly identifiable. Share your disclosure approach and it will be applied to every version.' },
    ],
    workCategories: ['ugc', 'd2c-meta', 'brand-stories'],
    faqs: [
      { q: 'How does the time difference with Australia work?', a: 'Sydney and Melbourne are 4.5–5.5 hours ahead of India, so your afternoon is my morning. That leaves a good overlap for reviews on the same day.' },
      { q: 'Do you quote in Australian dollars?', a: 'Yes. Quotes are in AUD, with payment by international transfer or a payment platform we both use.' },
      { q: 'What do you need to start?', a: 'Raw footage, your audience, the offer and CTA, brand guidelines, approved claims and two or three reference ads you like.' },
    ],
  },
  {
    slug: 'germany', adjective: 'German',
    country: 'Germany',
    short: 'Germany',
    cities: [
      { name: 'Berlin', tz: 'Europe/Berlin' },
      { name: 'Munich', tz: 'Europe/Berlin' },
      { name: 'Hamburg', tz: 'Europe/Berlin' },
    ],
    currency: 'EUR',
    title: 'Remote Video Editor for German & EU Brands | Social Ads Editing',
    description: 'English-language UGC, SaaS and product ad editing for brands and startups in Berlin, Munich and Hamburg. German subtitles from your copy, quoted in EUR.',
    intro: 'I edit English-language UGC ads, SaaS explainers and product videos for German and European brands and startups. If your campaign runs in German, I can build subtitled versions from your approved copy.',
    notes: [
      { title: 'Good working overlap', text: 'Germany is 3.5–4.5 hours behind India, which gives a long shared window from your morning to mid-afternoon.' },
      { title: 'German versions from your copy', text: 'Edits are produced in English. With German copy or translations from your team, I create German-subtitled versions of the same cut, timed and styled to match.' },
      { title: 'Labelling and data care', text: 'German rules expect paid creator content to be clearly labelled (for example “Werbung” or “Anzeige”). Footage stays in your shared drive, and NDA or data-processing terms can be agreed before you share anything.' },
    ],
    workCategories: ['ugc', 'd2c-meta'],
    faqs: [
      { q: 'Do you edit videos in German?', a: 'I edit in English and create German-subtitled versions using German copy or translations that your team approves.' },
      { q: 'Do you quote in euros?', a: 'Yes. Quotes are in EUR, with payment by international transfer or a payment platform we both use.' },
      { q: 'How much do our working hours overlap?', a: 'Germany is 3.5 hours behind India in summer and 4.5 hours in winter, so your morning to mid-afternoon overlaps with my working day.' },
    ],
  },
  {
    slug: 'uae', adjective: 'Dubai & UAE',
    country: 'United Arab Emirates',
    short: 'UAE',
    cities: [
      { name: 'Dubai', tz: 'Asia/Dubai' },
      { name: 'Abu Dhabi', tz: 'Asia/Dubai' },
    ],
    currency: 'AED',
    title: 'Remote Video Editor for Dubai & UAE Brands | Ads, UGC, Reels',
    description: 'Video editor for Dubai and Abu Dhabi brands, restaurants and agencies: UGC ads, Meta creatives, restaurant promos and product videos. Almost the same working hours.',
    intro: 'I edit UGC ads, Meta creatives, restaurant and venue promos and product videos for brands and agencies in Dubai and Abu Dhabi. The UAE is just 1.5 hours behind India, so we work practically the same day.',
    notes: [
      { title: 'Nearly the same working day', text: 'Dubai is only 1.5 hours behind India, with no daylight-saving shifts, so calls, reviews and revisions happen in real time.' },
      { title: 'Hospitality and venue promos', text: 'Restaurant and venue promos need the place, the food and the directions to land fast. My restaurant work combines a creator walk-in, food close-ups and a clear location callout.' },
      { title: 'Arabic subtitles from your copy', text: 'With Arabic copy from your team, I can create subtitled versions alongside the English cut. Share your influencer disclosure and permit details in the brief so every version matches local rules.' },
    ],
    workCategories: ['brand-stories', 'd2c-meta', 'ugc'],
    faqs: [
      { q: 'How close are our working hours?', a: 'Very close. Dubai is 1.5 hours behind India all year, so we share almost the whole working day.' },
      { q: 'Do you quote in dirhams?', a: 'Quotes can be in AED or USD, with payment by international transfer or a payment platform we both use.' },
      { q: 'Do you edit restaurant and hospitality promos?', a: 'Yes. Creator walk-ins, food and ambience B-roll, location callouts and logo end cards, sized for Reels and TikTok.' },
    ],
  },
  {
    slug: 'singapore', adjective: 'Singapore',
    country: 'Singapore',
    short: 'Singapore',
    cities: [{ name: 'Singapore', tz: 'Asia/Singapore' }],
    currency: 'SGD',
    title: 'Remote Video Editor for Singapore Brands | UGC & Social Ads',
    description: 'Remote UGC, Meta and TikTok ad editor for Singapore brands, startups and agencies. Shared working day with India, English edits, quotes in SGD.',
    intro: 'I edit UGC ads, social creatives and product videos for brands, startups and agencies in Singapore. Singapore is just 2.5 hours ahead of India, so we share almost the whole working day.',
    notes: [
      { title: 'A shared working day', text: 'Singapore is 2.5 hours ahead of India all year, so your morning is my early morning and your afternoon overlaps fully with my working day.' },
      { title: 'English-first, multicultural audiences', text: 'Edits are in English, with captions kept clear and simple for a multilingual audience. Subtitled versions can be built from copy your team provides.' },
      { title: 'Regional campaign variations', text: 'One shoot can become separate cuts for different markets in the region: different hooks, offers or end cards, without re-editing from scratch.' },
    ],
    workCategories: ['ugc', 'd2c-meta'],
    faqs: [
      { q: 'How much do our working hours overlap?', a: 'Almost entirely. Singapore is 2.5 hours ahead of India with no daylight saving, so calls and reviews can happen in real time.' },
      { q: 'Do you quote in Singapore dollars?', a: 'Quotes can be in SGD or USD, with payment by international transfer or a payment platform we both use.' },
      { q: 'Can you create versions for other markets in the region?', a: 'Yes. Send the copy for each market and I’ll build the versions from the same master edit.' },
    ],
  },
  {
    slug: 'saudi-arabia', adjective: 'Saudi',
    country: 'Saudi Arabia',
    short: 'Saudi Arabia',
    cities: [
      { name: 'Riyadh', tz: 'Asia/Riyadh' },
      { name: 'Jeddah', tz: 'Asia/Riyadh' },
    ],
    currency: 'SAR',
    title: 'Remote Video Editor for Saudi Brands | Snapchat, TikTok & Meta Ads',
    description: 'Remote video editor for brands and agencies in Riyadh and Jeddah: vertical ads for Snapchat, TikTok and Meta, Arabic subtitles from your copy, quotes in SAR.',
    intro: 'I edit vertical ads, UGC and product videos for brands and agencies in Riyadh, Jeddah and across Saudi Arabia. Saudi Arabia is 2.5 hours behind India, so our working days overlap for most of the day.',
    notes: [
      { title: 'Vertical-first for Snapchat and TikTok', text: 'Snapchat and TikTok are central to social advertising in Saudi Arabia, so edits are built 9:16-first, with safe zones for each platform’s interface.' },
      { title: 'Arabic subtitles from your copy', text: 'Edits are produced in English or with your existing voiceover. With Arabic copy from your team, I add subtitled versions laid out for right-to-left reading.' },
      { title: 'Creator licensing in the brief', text: 'Creator ads in Saudi Arabia come with local licensing and disclosure requirements. Include your creator’s details and disclosure format in the brief so every version matches.' },
    ],
    workCategories: ['d2c-meta', 'ugc', 'brand-stories'],
    faqs: [
      { q: 'What is the time difference with Saudi Arabia?', a: 'Riyadh is 2.5 hours behind India all year, so we share most of the working day.' },
      { q: 'Do you quote in riyals?', a: 'Quotes can be in SAR or USD, with payment by international transfer or a payment platform we both use.' },
      { q: 'Do you edit Snapchat ads?', a: 'Yes. Vertical 9:16 edits with fast hooks and safe zones that keep captions and logos clear of the app interface.' },
    ],
  },
  {
    slug: 'netherlands', adjective: 'Dutch',
    country: 'Netherlands',
    short: 'Netherlands',
    cities: [
      { name: 'Amsterdam', tz: 'Europe/Amsterdam' },
      { name: 'Rotterdam', tz: 'Europe/Amsterdam' },
    ],
    currency: 'EUR',
    title: 'Remote Video Editor for Dutch & EU Startups | UGC, SaaS & Social Ads',
    description: 'Remote English-language video editor for startups, SaaS and D2C brands in Amsterdam and Rotterdam. UGC ads, SaaS explainers and Dutch subtitles from your copy, quoted in EUR.',
    intro: 'I edit English-language UGC ads, SaaS explainers and product videos for Dutch startups and brands, many of which sell across Europe in English first.',
    notes: [
      { title: 'English for pan-European campaigns', text: 'Many Dutch teams run English creatives across several EU markets. Edits are made for that: clear captions, simple on-screen English and versions per market when needed.' },
      { title: 'SaaS and product explainers', text: 'Short problem-and-solution ads with screen recordings and kinetic text cards, like my 20-second SaaS ad, work well for B2B and app launches.' },
      { title: 'Dutch subtitles and data care', text: 'Dutch-subtitled versions can be built from copy your team approves. Footage stays in your shared drive, and NDA or data-processing terms can be agreed first.' },
    ],
    workCategories: ['ugc', 'd2c-meta'],
    faqs: [
      { q: 'How much do our working hours overlap?', a: 'The Netherlands is 3.5 hours behind India in summer and 4.5 hours in winter, so your morning to mid-afternoon overlaps with my working day.' },
      { q: 'Do you quote in euros?', a: 'Yes. Quotes are in EUR, with payment by international transfer or a payment platform we both use.' },
      { q: 'Can you make versions for several EU countries?', a: 'Yes. Send the copy for each market and I’ll build subtitled or re-texted versions from one master edit.' },
    ],
  },
  {
    slug: 'new-zealand', adjective: 'New Zealand',
    country: 'New Zealand',
    short: 'New Zealand',
    cities: [
      { name: 'Auckland', tz: 'Pacific/Auckland' },
      { name: 'Wellington', tz: 'Pacific/Auckland' },
    ],
    currency: 'NZD',
    title: 'Remote Video Editor for New Zealand Brands | UGC & Meta Ads',
    description: 'Remote UGC and Meta ads editor for New Zealand brands and agencies in Auckland and Wellington. Your afternoon is my morning; quotes in NZD.',
    intro: 'I edit UGC ads, Meta creatives and product videos for New Zealand brands and agencies. New Zealand is well ahead of India, so your late afternoon is my morning and work moves forward while you sleep.',
    notes: [
      { title: 'Your afternoon, my morning', text: 'Auckland is 6.5–7.5 hours ahead of India. Feedback you send during your day can be worked on as my day starts and be ready by your next morning.' },
      { title: 'Local tone and spelling', text: 'Captions use NZ/UK spelling and the relaxed, direct tone that works for New Zealand audiences.' },
      { title: 'Identifiable ads', text: 'New Zealand advertising standards expect creator advertising to be clearly identifiable. Share your disclosure format and it will be applied to every version.' },
    ],
    workCategories: ['ugc', 'd2c-meta', 'brand-stories'],
    faqs: [
      { q: 'How does the time difference with New Zealand work?', a: 'Auckland is 6.5 hours ahead of India in winter and 7.5 hours in summer, so your afternoon overlaps with my morning.' },
      { q: 'Do you quote in New Zealand dollars?', a: 'Quotes can be in NZD or USD, with payment by international transfer or a payment platform we both use.' },
      { q: 'What do you need to start?', a: 'Raw footage, your audience, the offer and CTA, brand guidelines, approved claims and two or three reference ads you like.' },
    ],
  },
];

export const getMarket = slug => MARKETS.find(market => market.slug === slug);
export const marketPath = market => `/remote-video-editor/${market.slug}`;

// Times are calculated when the site is built, so they follow daylight saving.
function zoneTime(date, timeZone) {
  return new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit', hour12: true }).format(date);
}

// "When it's 9:00 AM in your city, it's X in India" for a few reference hours.
export function overlapRows(city, hours = [9, 13, 17]) {
  const now = new Date();
  return hours.map(hour => {
    // Find the UTC instant that is `hour`:00 in the city today.
    const base = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 12));
    const cityHour = Number(new Intl.DateTimeFormat('en-US', { timeZone: city.tz, hour: 'numeric', hourCycle: 'h23' }).format(base));
    const cityMinute = Number(new Intl.DateTimeFormat('en-US', { timeZone: city.tz, minute: 'numeric' }).format(base));
    const instant = new Date(base.getTime() + ((hour - cityHour) * 60 - cityMinute) * 60000);
    return { theirs: zoneTime(instant, city.tz), mine: zoneTime(instant, HOME_TIMEZONE) };
  });
}
