// Articles under /resources/<slug>/ (built by tools/build-seo.mjs).
// Blocks: ['p', html] · ['h3', text] · ['ul'|'ol', [html…]] · ['table', [head…], [[cell…]…], caption?]
//         ['callout', title, html] · ['video', projectId, caption] · ['hooks', [[projectId, type, why]…]] · ['svg', key, caption]
// Paragraph html is trusted (written here), so links can be inline.

const brief = '<a href="/resources/video-ad-editing-brief/">video ad editing brief checklist</a>';
const contact = '<a href="/contact/">send me a brief</a>';

export const ARTICLES = [
  {
    slug: 'ugc-video-editor-cost',
    title: 'UGC Video Editor Cost in 2026: India vs US Rates',
    h1: 'How much does a UGC video editor cost in 2026?',
    eyebrow: 'Pricing guide · D2C brands & agencies',
    description: 'What a UGC and Meta ad video editor costs in 2026: typical per-video, hourly and monthly rates in India, the US and at agencies, and what changes the price.',
    intro: 'Short answer: a freelance editor in India usually charges a few thousand rupees per short ad, a US freelancer charges tens to a few hundred dollars, and an agency charges more. The real price depends on what one “video” includes. Here is how the numbers break down, written by an editor who quotes these jobs every week.',
    published: '2026-12-06',
    image: 'PzYT1kpQOms',
    faqs: [
      ['How much does it cost to edit one UGC ad?', 'For a 15–60 second ad from organised footage, typical public rates in 2026 run from roughly ₹1,500–₹10,000 with a freelancer in India, about $50–$500 with a freelancer in the US or UK, and from about $300 upward with an agency. Hook variations, motion graphics and rush delivery push the price up.'],
      ['Is it cheaper to hire a video editor from India?', 'Usually, yes. Open-market rates for editors in South Asia are commonly quoted around $15–$30 an hour, against roughly $25–$150 an hour in the US. Check that the editor has real performance-ad examples, not only vlogs or weddings, and agree feedback times across time zones.'],
      ['Does the editor’s price include the UGC creator?', 'No. The creator films the footage and is paid separately, often with extra fees for paid-ad usage rights. The editor turns that footage into ads: selects, hook, pacing, captions, graphics, sound and exports.'],
      ['Should I pay per video or a monthly retainer?', 'Pay per video while you test an editor. Move to a monthly scope once you need a steady number of concepts and hook variations every month; it usually lowers the cost per video and gets you faster turnarounds.']
    ],
    sections: [
      ['The short answer: typical 2026 rates', [
        ['table', ['Who edits', 'Typical price for one 15–60 s ad', 'Typical hourly rate'], [
          ['Freelancer in India', '≈ ₹1,500 – ₹10,000 (≈ $18 – $120)', '≈ $15 – $30'],
          ['Freelancer in the US / UK', '≈ $50 – $500', '≈ $25 – $150 (mid-level ≈ $60 – $110)'],
          ['Creative agency', '≈ $300 – $1,500+', 'Usually quoted per project']
        ], 'Ranges from public 2026 freelance rate guides and marketplace listings. They are market ranges, not quotes.'],
        ['p', 'Why such a wide range? A short ad takes an experienced editor roughly one to four hours, depending on how organised the footage is and how much text, motion and sound design the ad needs. Multiply that by the editor’s hourly rate and you land inside the ranges above. A cheap price usually means a simple cut with auto-captions; a high one usually includes hook strategy, several versions and custom graphics.']
      ]],
      ['What actually changes the price', [
        ['ul', [
          '<b>Hook variations.</b> One concept with three different openings is three exports and more thinking. It often costs less than three separate ads, but more than one.',
          '<b>The state of the footage.</b> Clean selects with a script are fast. Forty minutes of raw creator takes need someone to find the story first.',
          '<b>Captions, motion and graphics.</b> Word-by-word captions, product callouts, price slams and animated offer cards add time per second of video.',
          '<b>Formats.</b> A 9:16 master plus 4:5 and 1:1 versions is more work than one vertical file, especially when text has to be re-positioned for each crop.',
          '<b>Sound.</b> Music choice and licensing, SFX on key moments and a clean voice mix take time but are what make an ad feel finished.',
          '<b>Turnaround and revisions.</b> Same-day delivery and open-ended revision rounds cost more. Agree the number of rounds before work starts.',
          '<b>AI footage.</b> AI UGC or AI-influencer ads add generation time on top of the edit, but can replace a shoot entirely.'
        ]]
      ]],
      ['Editor cost vs. UGC creator cost', [
        ['p', 'These are two different bills. The <b>creator</b> films the footage and is paid for the content and, for ads, for usage rights. The <b>editor</b> turns that footage into ads that hold attention: picking the best takes, building the hook, pacing, captions, graphics, sound and exports for each placement.'],
        ['p', 'Many brands overpay for creators and underinvest in the edit. The same footage can perform very differently depending on the first three seconds, which is the editor’s job. See <a href="/resources/ugc-ad-hook-examples/">15 UGC ad hooks with real examples</a> for what that looks like in practice.']
      ]],
      ['Per video, per hour or monthly?', [
        ['table', ['Model', 'Best for', 'Watch out for'], [
          ['Per video', 'Trying a new editor; one-off launches', 'Make sure “one video” includes the formats and revisions you need'],
          ['Hourly', 'Unclear or changing scope', 'Hard to budget; ask for an estimate first'],
          ['Monthly scope', 'Brands testing several new ads every month', 'Agree volume, formats and turnaround in writing']
        ]],
        ['p', 'A good path is one paid trial edit, then a monthly scope once the creative fit and feedback process work.']
      ]],
      ['An example of what a performance edit includes', [
        ['video', '_-4noehZq8I', 'A 49-second Meta ad I edited for BeastLife: belief-breaking hook, line-art graphics, a report zoom for proof and a clear call to action.'],
        ['p', 'Everything in that ad was a decision someone paid for: which line opens it, when the graphic appears, what gets cut. That is the difference between an editor who trims footage and one who builds ads. The full breakdown is in the <a href="/work/beastlife-mass-gainer-glycemic-index-ad/">case study</a>.']
      ]],
      ['How to get an accurate quote', [
        ['ol', [
          'Say what the ad must do and who it is for.',
          'Share the footage (or a sample) and two or three reference ads you like.',
          'List the deliverables: concepts, hook variations, lengths and aspect ratios.',
          'Give the deadline with a timezone, and the number of revision rounds you expect.',
          'Share a budget range so the scope can be matched to it.'
        ]],
        ['p', `The ${brief} has a copyable template for all of this.`],
        ['callout', 'Want a quote for your footage?', `I edit UGC and Meta ads for D2C brands and agencies worldwide, from India. ${contact.charAt(0).toUpperCase() + contact.slice(1)} with the footage and deliverables and I will quote the actual scope.`]
      ]]
    ]
  },

  {
    slug: 'ugc-ad-hook-examples',
    title: '15 UGC Ad Hooks That Work, With Real Ad Examples',
    h1: '15 UGC ad hooks that work (with real examples)',
    eyebrow: 'Creative guide · Meta, Reels & TikTok ads',
    description: '15 proven UGC ad hook types with real examples from Meta ads I edited: belief breakers, call-outs, story openers, proof-first, offers and pattern interrupts.',
    intro: 'The hook is the first one to three seconds of an ad: the line, the picture and the on-screen text that decide whether someone keeps watching. These 15 hooks all come from ads I edited for brands and creators. Each one works for a specific reason, and each links to the full breakdown.',
    published: '2026-12-06',
    image: 'X6TkWMEiLxM',
    faqs: [
      ['What is a hook in a UGC ad?', 'The first one to three seconds: the opening line, the first frame and the on-screen text. Its only job is to make the right viewer stop scrolling and keep watching long enough to hear the message.'],
      ['How long should an ad hook be?', 'Aim to land the idea within about three seconds, and put the key words on screen in the first second for people watching without sound.'],
      ['How many hooks should I test per ad?', 'A common approach is three hook variations per concept, keeping the body and call to action the same, so the test tells you which opening works.'],
      ['How do I know if a hook works?', 'Watch the share of people who keep watching past the first three seconds (often called hook rate: 3-second views divided by impressions) alongside click-through and cost per purchase.']
    ],
    sections: [
      ['Belief breakers: say what the viewer assumes, then break it', [
        ['hooks', [
          ['PzYT1kpQOms', 'Break a common belief', 'Everyone has heard creatine is for muscle. Saying it, then promising a twist, makes the viewer wait for the twist.'],
          ['_-4noehZq8I', 'Challenge a safe choice', '“The big brand is the safe choice, right?” turns a comparison ad into a question the viewer now has to resolve.']
        ]]
      ]],
      ['Call-outs: name the exact viewer or search', [
        ['hooks', [
          ['CqfDNE7-k-U', 'Name the audience', '“Since turning 40” filters for the buyer in two words, then the junk drawer shows their own problem.'],
          ['CeClU1i5ToI', 'Name the city', '“Hey Punekars” makes a local promo feel personal before the venue is even shown.'],
          ['DwVaIbKH3oo', 'Say what they searched', 'The opening line is the exact phrase people type when looking for online jobs.'],
          ['1C8wSecJ2Gg', 'Name the temptation', 'He calls out the ₹10 penny stock the viewer is secretly looking for, then offers the better option.']
        ]]
      ]],
      ['Story openers: start a story, not an ad', [
        ['hooks', [
          ['X6TkWMEiLxM', 'Introduce a character', '“This is Olivia. Why did nobody tell her…” sets up a person and an unanswered question at once.'],
          ['FlMux8C-Rls', 'Origin story', '“I grew up around a tight Asian community…” sounds like a memory, so viewers lower their ad guard.'],
          ['QmaPm88kB6I', 'Relatable identity', '“25-year-old corporate guy living alone” is a whole audience described in one line.']
        ]]
      ]],
      ['Proof and promise: show the result or the structure first', [
        ['hooks', [
          ['or90OeGLYc0', 'Proof before advice', 'A score counter rolling to 241/250 earns the right to give study advice.'],
          ['fSxG9_S59F0', 'Promise a list', '“Three reasons why” with a big ① badge tells viewers how long to stay and what they get.'],
          ['3CpnoEG3v5w', 'Bold opinion', '“I don’t believe in damage control anymore” is a stance people want explained.']
        ]]
      ]],
      ['Pattern interrupts and offers: a first frame you have to finish', [
        ['hooks', [
          ['ai-05', 'Impossible situation', 'A man taped to a chair at an open plane door. Nobody scrolls past the next two seconds.'],
          ['bl-wellness-bogo', 'Show the offer as a trick', 'One tub becomes two on camera: the visual gag is the buy-one-get-one offer.'],
          ['ai-01', 'Price in the first second', 'For a sale, the number is the hook. ₹1,799 lands in huge type before the viewer can scroll.']
        ]]
      ]],
      ['How to write and edit a hook that holds', [
        ['ol', [
          '<b>Open on the strongest line, not the introduction.</b> Cut “Hi guys, so today…”; start on the claim, question or result.',
          '<b>Put the key words on screen in the first second.</b> Many people watch muted. One or two words in big type (CREATINE, NOBODY, ₹1,799) carry the hook without sound.',
          '<b>Make the first frame tell the story.</b> The thumbnail-like first frame should already show the problem, the product or the twist.',
          '<b>Cut early.</b> A visual change within the first second (a cut, a zoom, a graphic) resets attention.',
          '<b>Keep text inside the safe zone.</b> Hooks covered by the username or caption bar fail. See <a href="/resources/meta-ad-video-specs/">Meta ad video specs and safe zones</a>.',
          '<b>Test three openings per concept.</b> Same body, same call to action, three different first three seconds.'
        ]],
        ['callout', 'Have footage that needs a better opening?', `I cut hook-first UGC and Meta ads for D2C brands worldwide. See more in my <a href="/services/ugc-video-editing/">UGC editing service</a>, or ${contact}.`]
      ]]
    ]
  },

  {
    slug: 'meta-ad-video-specs',
    title: 'Meta Ad Video Specs 2026: Sizes, Lengths & Safe Zones',
    h1: 'Meta ad video specs for 2026: sizes, lengths and safe zones',
    eyebrow: 'Technical guide · Facebook & Instagram ads',
    description: 'Meta ad video specs for 2026 in one place: aspect ratios and sizes per placement, file limits, recommended lengths, the unified 9:16 safe zone and export settings.',
    intro: 'Every Facebook and Instagram video ad needs the right shape, size and safe margins, or Meta crops it and covers your text with buttons. This is the checklist I use when exporting Meta ads in 2026, with the numbers that matter and the ones that are worth double-checking in Ads Manager.',
    published: '2026-12-06',
    image: 'bl-bali-protein',
    faqs: [
      ['What is the best video size for Meta ads?', 'Make a 9:16 vertical master (1080×1920, or 1440×2560 for extra sharpness) for Stories and Reels, and a 4:5 version (1080×1350 or 1440×1800) for Facebook and Instagram Feed.'],
      ['What is the Meta Reels safe zone?', 'Since March 2026 Meta uses one safe zone for Facebook and Instagram Stories and Reels. A widely used guide is to keep text, logos and calls to action out of roughly the top 14%, the bottom 35% and 6% on each side of a 9:16 frame. Ads Manager’s safe-zone overlay shows the exact area.'],
      ['How long should a Meta video ad be?', 'Technical limits are long and vary by placement, but most direct-response ads perform best when the message lands in about 15–30 seconds, with the hook in the first three seconds.'],
      ['What file format should I export for Meta ads?', 'MP4 (or MOV) with H.264 video and AAC audio. Files can be up to 4 GB, but a well-compressed 1080p ad is usually far smaller.']
    ],
    sections: [
      ['Sizes by placement (quick table)', [
        ['table', ['Placement', 'Aspect ratio', 'Recommended size', 'Minimum'], [
          ['Facebook & Instagram Feed', '4:5 (1:1 also works)', '1440 × 1800', '1080 × 1350'],
          ['Facebook & Instagram Stories', '9:16', '1440 × 2560', '1080 × 1920'],
          ['Facebook & Instagram Reels', '9:16', '1440 × 2560', '1080 × 1920'],
          ['Carousel cards', '1:1', '1080 × 1080', '1080 × 1080']
        ], 'Sizes as listed in Meta’s ad specs and 2026 spec guides. Meta updates these; check the Ads Guide before a big launch.'],
        ['p', 'In practice: edit one 9:16 master, then make a 4:5 version for Feed. Keep the important action near the centre so both crops work without re-shooting.']
      ]],
      ['File format and limits', [
        ['ul', [
          '<b>Container:</b> MP4 or MOV.',
          '<b>Video codec:</b> H.264 is the safe choice; keep a constant frame rate (25 or 30 fps is fine).',
          '<b>Audio:</b> AAC, stereo, 48 kHz.',
          '<b>File size:</b> up to 4 GB.',
          '<b>Captions:</b> burn them into the video for muted viewing, or upload an SRT file as well.'
        ]]
      ]],
      ['How long should the video be?', [
        ['p', 'Meta’s technical limits are generous and differ by placement (Feed allows very long videos; Stories and Reels limits have changed several times), so confirm the current limit in Ads Manager. The more useful question is how long the ad needs to be: most direct-response ads work best at around 15–30 seconds, with longer cuts (45–90 seconds) reserved for story-led or explainer ads that keep earning attention.'],
        ['p', 'Whatever the length, the first three seconds decide whether anyone sees the rest. See <a href="/resources/ugc-ad-hook-examples/">15 UGC ad hooks that work</a>.']
      ]],
      ['The 9:16 safe zone (Stories and Reels)', [
        ['svg', 'safezone', 'Keep text, logos and CTAs inside the clear area. At 1080 × 1920: about 270 px at the top, 670 px at the bottom and 65 px on each side.'],
        ['p', 'In March 2026 Meta merged the Facebook and Instagram Stories and Reels safe zones into one 9:16 zone. Meta describes it in words (keep the top, bottom and sides free of key elements) and shows it as an overlay in Ads Manager; the percentages above are the widely used working numbers. The bottom margin is the big one, because the caption, call-to-action button and username sit there.'],
        ['p', 'Meta may also zoom your video slightly on phones taller than 9:16, which crops the edges. Anything outside the safe zone can disappear, so keep faces, products and text away from the borders.']
      ]],
      ['A real example', [
        ['video', 'bl-bali-protein', 'A 9:16 BeastLife ad I edited: hook text, labels and the price card all sit inside the safe zone, clear of the caption bar and buttons.'],
        ['p', 'Read the <a href="/work/beastlife-performance-protein-bali-black-friday/">full case study</a> for the edit decisions behind it.']
      ]],
      ['My export checklist for Meta ads', [
        ['ol', [
          '9:16 master at 1080 × 1920 (or 1440 × 2560), plus a 4:5 Feed version.',
          'H.264 MP4, constant frame rate, AAC 48 kHz audio.',
          'Hook text on screen in the first second, inside the safe zone.',
          'Captions burned in and checked against the bottom 35%.',
          'Voice clear over music; overall loudness around −14 LUFS so it is neither quiet nor clipped on phones.',
          'Logo and offer visible in the last seconds, away from the CTA button.',
          'Preview with Ads Manager’s safe-zone overlay before publishing.'
        ]],
        ['p', `For the full list of what to send an editor (footage, claims, deliverables), use the ${brief}.`],
        ['callout', 'Need ads exported right for every placement?', `I deliver every Meta ad in the sizes and safe zones each placement needs. See my <a href="/services/meta-ads-video-editing/">Meta ads editing service</a>, or ${contact}.`]
      ]]
    ]
  }
];

// 9:16 safe-zone diagram (proportions: top 14%, bottom 35%, sides 6%)
export const SVGS = {
  safezone: `<svg class="art-svg" viewBox="0 0 270 480" role="img" aria-label="9:16 frame with safe zone: top 14 percent, bottom 35 percent and 6 percent on each side kept free">
<rect x="1" y="1" width="268" height="478" rx="14" fill="#15121A"/>
<rect x="1" y="1" width="268" height="67" rx="14" fill="#FF5C39" opacity=".85"/>
<rect x="1" y="312" width="268" height="167" rx="14" fill="#FF5C39" opacity=".85"/>
<rect x="1" y="68" width="16" height="244" fill="#FF5C39" opacity=".55"/><rect x="253" y="68" width="16" height="244" fill="#FF5C39" opacity=".55"/>
<rect x="17" y="68" width="236" height="244" fill="#C6F36B"/>
<text x="135" y="40" text-anchor="middle" font-family="DM Mono, monospace" font-size="13" fill="#15121A">TOP 14% · ~270 px</text>
<text x="135" y="185" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="22" fill="#15121A">SAFE ZONE</text>
<text x="135" y="206" text-anchor="middle" font-family="DM Mono, monospace" font-size="11" fill="#15121A">text · logo · offer · CTA</text>
<text x="135" y="390" text-anchor="middle" font-family="DM Mono, monospace" font-size="13" fill="#15121A">BOTTOM 35% · ~670 px</text>
<text x="135" y="410" text-anchor="middle" font-family="DM Mono, monospace" font-size="10" fill="#15121A">caption · username · CTA button</text>
</svg>`
};
