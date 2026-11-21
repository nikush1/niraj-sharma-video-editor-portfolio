// Add approved work here. Optional: featured, brief, contribution, result.
// Set viewsVerified/resultVerified only after checking evidence and permission to publish.
// uploaded/seconds come from each YouTube video page and feed the video search markup.
// A project gets a search-indexed case-study page at /work/<slug> once it has
// BOTH a purpose and a contribution line; add a `result` line too when you can show one.
// Optional fields: summary (page intro + search description), featuring, language,
// story { brief, hook, script[], edit[], why } (the case-study section).
//
// RESULTS: only add numbers you can show from your own dashboards (Meta Ads Manager,
// YouTube Studio, Instagram Insights) and have permission to share. Nothing shows
// until you add them. Example, inside a project:
//   results: [
//     { label: 'Views', value: '1.2M' },
//     { label: 'ROAS', value: '2.4x' },
//     { label: 'Link CTR', value: '1.8%' },
//     { label: 'Hook rate', value: '31%', note: '3-second views ÷ impressions' },
//   ],
//   resultsSource: 'Meta Ads Manager · 14-day campaign, Oct 2026',
const ytPoster = id => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

// Written from each video's own voiceover and on-screen frames (November 2026).
// Product names are what is said or shown in the video. They describe what is
// featured, not who hired you: confirm before calling any of them a client.
export const PROJ = [
  {
    t: 'Creatine Gummies UGC Ad: Focus, Not Just Muscle', slug: 'creatine-gummies-ugc-ad',
    c: 'sf', y: 'PzYT1kpQOms', short: true, featured: true, categories: ['ugc', 'd2c-meta'],
    featuring: 'Arc8 nano-creatine gummies', language: 'English',
    summary: 'A 29-second UGC ad that reframes creatine as a focus supplement for long workdays, not just a gym product. A creator-led talking head, cut with gym, desk and product B-roll and bold red keyword captions.',
    purpose: 'UGC performance ad that repositions creatine gummies for mental focus',
    contribution: 'Edit, word-by-word captions, red keyword pops, B-roll cutaways, text cards and product end shot',
    tags: ['UGC Ad', 'Supplements', 'Meta Ads'],
    story: {
      brief: 'Turn a creator’s kitchen-counter talking head into a fast, scroll-stopping ad that sells creatine to people who don’t lift: busy professionals who hit an afternoon slump.',
      hook: '“Most people think creatine is just for building muscle…” The first frame challenges a belief and puts the word CREATINE on screen in big red type before the viewer can scroll.',
      script: ['Myth-busting hook: creatine isn’t only for muscle', 'Twist: your brain stores creatine too', 'Personal reason: focus during long workdays', 'Product proof: nano-creatine formula, zinc and taurine', 'Benefit moment: steadier at 3 pm, more present in meetings', 'Objection handling: no stimulants, no crash', 'CTA: feel sharper without the jitters'],
      edit: ['Word-by-word captions with key benefits (BRAIN, NO CRASH, SHARPER) enlarged in red above the speaker', 'Gym B-roll for the “building muscle” myth, then office B-roll for the real use case, so the visuals carry the reframe', 'Full-screen grid-paper text cards for ingredient call-outs (zinc and taurine)', 'Punch-in zooms and a light-leak transition to reset attention around the midpoint', 'Ends on a product close-up so the last frame is the pack'],
      why: 'The edit makes the repositioning visible: viewers see the gym, then the desk, and the captions do the selling even with the sound off.',
    },
    v: '', d: '0:29', poster: ytPoster('PzYT1kpQOms'), uploaded: '2026-10-13T10:55:34-07:00', seconds: 29,
  },
  {
    t: 'pH-Adjusting Lipstick UGC Ad for Women Over 40', slug: 'ph-lipstick-ugc-ad',
    c: 'sf', y: 'CqfDNE7-k-U', short: true, featured: true, categories: ['ugc', 'd2c-meta'],
    featuring: 'Fenvio True Tone lipstick', language: 'English',
    summary: 'A 30-second beauty UGC ad built around a relatable pain point: a drawer full of lipsticks that never worked. Selfie demos, a gold product hero shot and two-font keyword captions carry the story.',
    purpose: 'Beauty UGC ad that sells a pH-adjusting lipstick through a relatable frustration',
    contribution: 'Edit, word-by-word captions with serif keyword styling, B-roll inserts and macro product shots',
    tags: ['UGC Ad', 'Beauty', 'Meta Ads'],
    story: {
      brief: 'Speak to women over 40 who have given up on lipstick, and make one product feel like the exception.',
      hook: '“Every lipstick I’ve bought since turning 40 has ended up in my junk drawer…” It opens on a specific, visual frustration, then the edit shows the actual drawer.',
      script: ['Pain point: lipsticks that end up unused', 'Proof of the problem: “20 lipsticks in my bathroom drawer”', 'Product reveal: a shade that adjusts to your pH', 'Benefits: no settling into lip lines, no drying out', 'Social proof: “I actually get compliments now”', 'CTA: stop wasting money, find your shade'],
      edit: ['White lowercase captions with emotional keywords switched to a gold serif italic for a premium feel', 'Literal B-roll for each claim: the junk drawer, the bathroom vanity, selfie application close-ups', 'A macro gold hero shot at the product reveal so the name lands on screen', 'Ends on the speaker with the product name in large gold text'],
      why: 'Showing the drawer makes the problem believable, and the premium type treatment lets a casual selfie video still feel like a beauty brand.',
    },
    v: '', d: '0:30', poster: ytPoster('CqfDNE7-k-U'), uploaded: '2026-10-13T11:01:00-07:00', seconds: 30,
  },
  {
    t: 'High-Protein Ice Cream Taste-Test Ad: 3 Reasons Format', slug: 'protein-ice-cream-taste-test-ad',
    c: 'sf', y: 'fSxG9_S59F0', short: true, featured: true, categories: ['ugc', 'd2c-meta'],
    featuring: 'David high-protein ice cream pints', language: 'English',
    summary: 'A 75-second taste-test ad structured as “3 reasons why”, with numbered badges, nutrition-label inserts and flavour-by-flavour reactions to keep a longer UGC video moving.',
    purpose: 'Listicle-style UGC taste test that sells a high-protein dessert',
    contribution: 'Edit, numbered listicle graphics, word-by-word captions, label close-ups and annotation',
    tags: ['UGC Ad', 'Food & Beverage', 'Taste Test'],
    story: {
      brief: 'Keep a 75-second creator taste test watchable and make the macros (30 g protein, about 210–260 calories a pint) impossible to miss.',
      hook: '“Three reasons why these new pints are my go-to sweet treat”, with numbered badges 1, 2, 3 on screen from the first second so viewers know exactly what they’ll get.',
      script: ['Reason 1: the macros (30 g protein, 210–260 calories per pint)', 'Reason 2: the flavours actually taste good', 'Taste test: vanilla bean, triple chocolate, cookie dough', 'Reason 3: an easier way to get protein than another shake or bar', 'CTA: a protein dessert that doesn’t taste like diet food'],
      edit: ['Numbered gold badges that return at each reason, so the structure stays clear', 'Close-up of the nutrition facts panel when the numbers are spoken, with a drawn circle on the label', 'Serif keyword emphasis on tasting words (smooth, creamy, best texture)', 'Jump cuts between bites to keep reactions tight, and a warm flash to move between sections'],
      why: 'A listicle frame gives a long ad a progress bar the viewer can feel, and label close-ups turn spoken claims into visual proof.',
    },
    v: '', d: '1:15', poster: ytPoster('fSxG9_S59F0'), uploaded: '2026-10-13T11:10:03-07:00', seconds: 75,
  },
  {
    t: 'Vietnamese Coffee Story-Led UGC Ad', slug: 'vietnamese-coffee-ugc-ad',
    c: 'sf', y: 'FlMux8C-Rls', short: true, featured: true, categories: ['ugc', 'd2c-meta'],
    featuring: 'Saigon OG coffee by Cafely', language: 'English',
    summary: 'A 23-second nostalgia-driven coffee ad: a creator’s personal story about a friend’s mum’s Vietnamese coffee, cut with a full brewing sequence and neon keyword headlines.',
    purpose: 'Story-led UGC ad that sells authenticity through personal memory',
    contribution: 'Edit, neon keyword headlines, product sticker overlay and brewing-process B-roll',
    tags: ['UGC Ad', 'Coffee', 'Storytelling'],
    story: {
      brief: 'Sell a traditional Vietnamese coffee to people who already know what “real” tastes like, in under 25 seconds.',
      hook: '“I grew up around a tight Asian community…” It opens with a personal story instead of a product pitch, with the key phrase in big neon-yellow type.',
      script: ['Personal memory: a friend’s mum’s coffee set the standard', 'Product: the first one that brings back those mornings', 'Taste: bold up front, smooth arabica finish', 'Credibility: traditional roasting methods passed down for generations', 'CTA: if you grew up on it, you know the difference'],
      edit: ['Neon-yellow caps for the emotional phrases, small captions for the rest', 'A full process sequence (open bag, grounds, brew, drip, cup) that makes the product feel crafted', 'A product sticker beside the word COFFEE for brand recall', 'Lifestyle cutaways (sipping at a laptop, on the sofa) to close on everyday use'],
      why: 'The brewing sequence gives a short ad texture and ritual, which is exactly what “traditional” coffee is selling.',
    },
    v: '', d: '0:23', poster: ytPoster('FlMux8C-Rls'), uploaded: '2026-10-13T11:24:56-07:00', seconds: 23,
  },
  {
    t: 'Fabric Refresher Ad: “This Is Olivia” Story Format', slug: 'fabric-refresher-story-ad',
    c: 'sf', y: 'X6TkWMEiLxM', short: true, featured: true, categories: ['ugc', 'd2c-meta'],
    featuring: 'Laundrin’ fabric refresher', language: 'English',
    summary: 'A 42-second third-person story ad (“This is Olivia”) about a musty small-apartment closet, solved with a fabric refresher. Narrative B-roll, yellow keyword pops and product hero shots.',
    purpose: 'Narrator-style story ad that sells a home fragrance product through a relatable problem',
    contribution: 'Edit, narrative B-roll sequencing, yellow keyword captions, text cards and product hero shots',
    tags: ['Story Ad', 'Home & Lifestyle', 'Meta Ads'],
    story: {
      brief: 'Make a fabric spray feel like a premium fragrance while keeping the problem (small closet, musty clothes) relatable.',
      hook: '“This is Olivia. Why did nobody tell her…?” A named character and an unanswered question in the first two seconds, with her name in big yellow type.',
      script: ['Character intro: meet Olivia', 'Problem: her closet makes clean clothes smell bad', 'Context: lots of clothes, small apartment', 'Solution: a fabric refresher kept in the closet', 'Sensory benefit: boutique-style floral scent, light not overpowering', 'Payoff: opening the closet feels like a designer dressing room'],
      edit: ['Third-person narration over B-roll, so it plays like a mini story rather than a testimonial', 'Yellow outlined keyword pops (clean, refresher, high-end, fresh) over small running captions', 'White text cards to pace the story beats', 'Ends on a diffuser and spray product still for recall'],
      why: 'The narrator format lets one script work with any on-screen talent, which makes it easy to test multiple creators for one brand.',
    },
    v: '', d: '0:42', poster: ytPoster('X6TkWMEiLxM'), uploaded: '2026-10-13T11:29:35-07:00', seconds: 42,
  },
  {
    t: 'ClickUp AI Agents SaaS Ad: 20-Second Problem/Solution', slug: 'clickup-ai-agents-saas-ad',
    c: 'sf', y: '2dxQdMYQ0Xo', short: true, featured: true, categories: ['ugc', 'd2c-meta'],
    featuring: 'ClickUp AI agents', language: 'English',
    summary: 'A 20-second SaaS ad that names one pain (chasing project updates) and shows the fix on screen: acted frustration, laptop screen capture and kinetic one-word red text cards.',
    purpose: 'Short SaaS performance ad built on a single pain point',
    contribution: 'Edit, kinetic text cards, screen-capture inserts, chunked captions and fast pacing',
    tags: ['SaaS Ad', 'B2B', 'Short Form'],
    story: {
      brief: 'Explain an AI feature in 20 seconds without losing a non-technical viewer.',
      hook: '“This is Josh. His project delays aren’t caused by the work, they’re caused by the updates.” The reframe is the hook, and the word “caused” lands on its own text card.',
      script: ['Character and pain: delays come from updates, not work', 'Switch: he moves his workflows into ClickUp', 'Feature: AI agents summarise updates and track changes', 'Proof: it has full context of the work', 'CTA: spend less time chasing updates'],
      edit: ['Acted B-roll (head on desk, slumped) to make the frustration instantly readable', 'Laptop screen capture of the actual workflow and AI agents panel', 'Full-screen dotted-grid cards with single red words for rhythm', 'Sentence-chunk captions for clarity on a short runtime'],
      why: 'One problem, one feature, one CTA. The single-word cards make a software ad feel as punchy as a consumer one.',
    },
    v: '', d: '0:20', poster: ytPoster('2dxQdMYQ0Xo'), uploaded: '2026-10-13T11:34:26-07:00', seconds: 20,
  },
  {
    t: 'BeastLife Mass Gainer: Glycemic Index Comparison Ad', slug: 'beastlife-mass-gainer-glycemic-index-ad',
    c: 'sf', y: '_-4noehZq8I', short: true, featured: true, categories: ['d2c-meta'],
    featuring: 'BeastLife Anabolic Mass Gainer', language: 'Hindi / English',
    summary: 'A 49-second comparison ad for BeastLife: a lab report shows the glycemic index of a big-brand mass gainer (71.39) against BeastLife’s (46.05), brought to life with motion graphics and a packshot end card.',
    purpose: 'Comparison ad that turns a lab report into a clear reason to switch brands',
    contribution: 'Edit and motion graphics: comparison scale, graph overlay, report zoom, picture-in-picture face cam and packshot end card',
    tags: ['BeastLife', 'Supplements', 'Motion Graphics'],
    story: {
      brief: 'Make a technical metric (glycemic index) easy to understand and trust, and use it to challenge the assumption that a bigger brand is safer.',
      hook: '“We all assume the big reputed brand is automatically the safe choice, right?” A belief the viewer holds, challenged in the first line.',
      script: ['Assumption: big brand = safe choice', 'Setup: a head-to-head comparison', 'Explain the metric: how fast carbs spike blood sugar', 'The numbers: 71.39 vs 46.05', 'What it means: steady energy instead of a sugar rush', 'Differentiators: millet-based, no maltodextrin, 92 g carbs, 22 g protein', 'CTA: flip the tub and check the label'],
      edit: ['An animated balance scale weighing the two tubs to make the comparison literal', 'A magnifier zoom on the lab report so 71.39 and 46.05 read as evidence', 'A line graph drawn over the speaker to explain the sugar spike', 'A circular picture-in-picture face cam over graphics so the presenter never disappears', 'Packshot card with key claims and marketplace icons, then the logo'],
      why: 'Lab numbers are persuasive only if people can read them. The magnifier and scale graphics turn a dry report into a 2-second visual verdict.',
    },
    v: '', d: '0:49', uploaded: '2026-09-29T01:37:26-07:00', seconds: 49,
  },
  {
    t: 'BeastLife Performance Protein: Leucine Explainer Ad', slug: 'beastlife-protein-leucine-explainer',
    c: 'sf', y: 'hJQpDCiOeAE', short: true, categories: ['d2c-meta'],
    featuring: 'BeastLife Performance Protein', language: 'Hindi',
    summary: 'A 40-second Hindi explainer ad that teaches why leucine is the “switch” for muscle building, using a light-switch-and-fan visual metaphor, 3D text and a label zoom, then shows BeastLife’s 2.3 g per scoop.',
    purpose: 'Education-first protein ad that sells on one ingredient spec',
    contribution: 'Edit and VFX: 3D intro, glowing keyword text, visual-metaphor B-roll, muscle-highlight overlay and label zoom',
    tags: ['BeastLife', 'Supplements', 'Explainer'],
    story: {
      brief: 'Explain an amino acid to a general gym audience in Hindi, then make BeastLife’s leucine content the obvious takeaway.',
      hook: 'A 3D shaker bottle among glowing molecules opens the video, before the presenter says a word, setting up a science-backed tone.',
      script: ['Basics: protein is made of amino acids', 'Key idea: leucine switches on muscle building', 'Metaphor: like current that makes a fan spin', 'Problem: many big-brand proteins are low in leucine', 'Spec: 2–2.5 g needed, 2.3 g per scoop and 25 g protein', 'CTA: check the leucine on your protein label'],
      edit: ['A finger flipping a switch with an electric spark running to a ceiling fan, a literal version of the spoken metaphor', 'Recurring glowing 3D “Leucine” text to anchor the key word', 'A red muscle-highlight overlay on a lifter to show where it works', 'Product slide-in and a magnifier zoom that lands on leucine on the label'],
      why: 'Translating the science into an everyday image (a switch and a fan) makes the spec memorable, so the label check at the end feels earned.',
    },
    v: '', d: '0:40', uploaded: '2026-06-25T04:42:34-07:00', seconds: 40,
  },
  {
    t: 'White Lotus Pune: Restaurant Influencer Promo', slug: 'white-lotus-pune-restaurant-promo',
    c: 'sf', y: 'CeClU1i5ToI', short: true, categories: ['brand-stories'],
    featuring: 'White Lotus restaurant, Swargate, Pune', language: 'Hindi / Marathi / English',
    summary: 'A 34-second influencer promo for White Lotus near Swargate, Pune, showing six ambiences, mocktails and an in-house bakery, with mixed-language captions and a logo end card.',
    purpose: 'Local restaurant promo designed to drive visits from Pune audiences',
    contribution: 'Edit, mixed-language captions, location and food B-roll, logo badge and end card',
    tags: ['Restaurant', 'Influencer Promo', 'Local Business'],
    story: {
      brief: 'Give a local restaurant a creator-style reel that feels native to Pune Instagram and makes the location easy to remember.',
      hook: '“Pune-kar, this is the perfect place…” A direct local call-out, with “Heart of PUNE” in big yellow type.',
      script: ['Local hook: a perfect place in the heart of Pune', 'Directions: five minutes from Swargate and Saras Baug', 'Highlights: six ambiences, food and mocktails', 'Bonus: an in-house bakery for fresh desserts', 'Endorsement and CTA: definitely visit'],
      edit: ['A White Lotus logo badge pinned at the top so the brand is visible from second one', 'Mixed Hindi, Marathi and English captions to match how the creator speaks', 'Text placed behind the Swargate statue for a polished, layered look', 'Food, mocktail and bakery close-ups to make the menu the hero', 'Black logo end card'],
      why: 'Local promos work when the place is easy to find and the food looks real. Landmark B-roll and on-screen directions handle both.',
    },
    v: '', d: '0:34', uploaded: '2026-04-16T15:15:02-07:00', seconds: 34,
  },
  {
    t: 'How a YouTuber Built a Candy Brand: Creator Marketing Explainer', slug: 'youtuber-candy-brand-explainer',
    c: 'sf', y: '6DgyP7P9r6Y', short: true, categories: ['creator'],
    featuring: 'Ryan Trahan and Joyride candy (case study)', language: 'English',
    summary: 'A 54-second explainer on how a YouTuber turned his audience into a candy brand, with a launch video that got over 4 million views in under 24 hours. Kinetic typography, cut-out photos and thumbnail stacks, with a comment-keyword CTA.',
    purpose: 'Lead-generation explainer for a marketing agency, using a creator case study',
    contribution: 'Edit and motion graphics: kinetic typography, white-canvas graphic scenes, cut-outs and thumbnail cards',
    tags: ['Explainer', 'Creator Economy', 'Motion Graphics'],
    story: {
      brief: 'Turn a talking-head lesson about creator-led brands into a reel that feels like a mini documentary, and drive comments for a lead magnet.',
      hook: '“This YouTuber just landed a multi-million-dollar candy brand.” Stacked kinetic words animate in around the product in the first frames.',
      script: ['Headline: a YouTuber launched a multi-million-dollar candy brand', 'Who: the creator and his love for sweets', 'Proof: launch video with 4M+ views in under 24 hours', 'Lesson 1: creative challenges and engaging stories', 'Lesson 2: relatability and behind-the-scenes involvement', 'CTA: comment the keyword to get the viral content guide'],
      edit: ['Kinetic typography mixing bold sans caps with a yellow italic script', 'Cut-out photos on colour blocks and YouTube thumbnail card stacks as visual evidence', 'White-canvas motion-graphic scenes between talking-head sections', 'Word-by-word captions, ending on a clear comment-keyword CTA'],
      why: 'Documentary-style graphics borrow credibility from the case study, and a comment CTA turns views into leads.',
    },
    v: '', d: '0:54', uploaded: '2026-04-16T15:16:19-07:00', seconds: 54,
  },
  {
    t: 'Master App Install Ad: Genuine Online Data-Entry Jobs (Hindi)', slug: 'master-app-install-ad',
    c: 'sf', y: 'DwVaIbKH3oo', short: true, categories: ['d2c-meta'],
    featuring: 'Master App', language: 'Hindi',
    summary: 'A 30-second Hindi app-install ad that warns about fake job portals and positions Master App as the guide to verified data-entry work. Green-screen composite, money graphics, phone screen recordings and a Google Play end card.',
    purpose: 'App-install performance ad for a Hindi-speaking audience',
    contribution: 'Edit and compositing: green-screen background, picture-in-picture cards, typing animation, screen-recording inserts and app-store end card',
    tags: ['App Install Ad', 'Hindi', 'Performance'],
    story: {
      brief: 'Drive installs from people searching for online work, while building trust in a category full of scams.',
      hook: '“You want online data-entry jobs but keep finding fake websites.” The viewer’s exact search problem, with a “Data Entry Jobs” card above the presenter.',
      script: ['Pain: fake job websites everywhere', 'Reassurance: some verified sites genuinely pay', 'Desire: ₹200–₹500 per day', 'Solution: Master App has the full guide', 'What you learn: safe boards, how to apply, first project without registration fees', 'CTA: install now'],
      edit: ['A green-screen composite so the presenter sits in a clean branded space', 'Picture-in-picture cards above his head that illustrate each line (fake website, verified sites)', 'A ₹200 → ₹500 graphic with falling-money overlay for the earning promise', 'Phone screen recordings of the app as proof', 'A Google Play “Download Now” end card held for about 4 seconds'],
      why: 'App ads live or die on trust and clarity. Showing the app itself, plus a long, clean install card, reduces drop-off at the final step.',
    },
    v: '', d: '0:30', uploaded: '2026-01-27T14:16:29-08:00', seconds: 30,
  },
  {
    t: '“I Don’t Believe in Damage Control”: Sunscreen Creator Collab', slug: 'sunscreen-creator-collab',
    c: 'sf', y: '3CpnoEG3v5w', categories: ['brand-stories', 'ugc'],
    featuring: 'Dot & Key Watermelon Cooling Sunscreen', language: 'Hindi / English',
    summary: 'A 48-second creator collab that sells sunscreen through a life philosophy (prevent, don’t repair), told by a creator living alone in Bangalore. Lifestyle montage, stacked word callouts and product demo close-ups.',
    purpose: 'Creator-led brand collaboration that integrates a product into a personal story',
    contribution: 'Edit, lifestyle B-roll montage, word callouts, sticker and framed picture-in-picture, product demo shots',
    tags: ['Creator Collab', 'Skincare', 'Instagram Reels'],
    story: {
      brief: 'Integrate a sunscreen into a creator’s own voice so it feels like advice, not an ad.',
      hook: '“I don’t believe in damage control anymore…” A bold personal statement, with ANYMORE in yellow caps.',
      script: ['Philosophy: prevent damage instead of controlling it', 'Life examples: tracking money, health check-ups, saying no faster', 'Reason: fixing things later costs more, emotionally, financially, physically', 'Bridge: the same goes for skin under the harsh Bangalore sun', 'Product: watermelon cooling sunscreen, light and non-sticky', 'Close: prevention so there’s nothing to control later'],
      edit: ['A lifestyle montage for each “I prevent” line (walking, studying, a drink, an outdoor shoot)', 'Stacked “Emotionally / Financially / Physically” callouts beside the speaker', 'A sun emoji sticker and pink framed picture-in-picture for the skincare turn', 'Product close-ups and application on skin'],
      why: 'Leading with the creator’s philosophy keeps the audience watching; by the time the product appears it is the natural conclusion of the story.',
    },
    v: '450K', d: '0:48', uploaded: '2026-03-05T09:43:31-08:00', seconds: 48,
  },
  {
    t: 'Shawarma Marinade Jar: Founder-Style Product Ad', slug: 'shawarma-marinade-founder-ad',
    c: 'sf', y: 'qv5gOU396iM', categories: ['ugc', 'd2c-meta'],
    featuring: 'Syrian shawarma marinade', language: 'English',
    summary: 'A 31-second founder-style ad for a shawarma marinade jar: the problem (shawarma is tricky at home), the product, then a full cook-along from marinating to wrapping.',
    purpose: 'Founder-voice food product ad that shows the product in use',
    contribution: 'Edit, punch-in hook, phrase captions, ingredient styling and cooking-process montage',
    tags: ['Food Product', 'Founder Ad', 'D2C'],
    story: {
      brief: 'Show that a jar makes restaurant-style shawarma easy at home, and make the food look irresistible.',
      hook: '“Making shawarma at home can be tricky…” It opens on a blurred punch-in that snaps into focus with the line.',
      script: ['Problem: shawarma is hard to get right at home', 'Founder line: “that’s why I created this jar”', 'Promise: garlic and spices perfectly balanced', 'Process: marinate, cook, wrap', 'Payoff: Syrian flavour at home'],
      edit: ['Product pack shots on a smoky background and with fresh ingredients', 'A step-by-step cooking montage (marinate, pan, grill, wrap, plate)', 'A flash transition into the cooking section', 'Ends with the founder holding the jar to camera'],
      why: 'Food ads sell on appetite. A complete cook-along proves how easy it is and ends on the most mouth-watering frame.',
    },
    v: '750K', d: '0:31', uploaded: '2026-03-05T09:52:31-08:00', seconds: 31,
  },
  {
    t: 'Low-Price ETFs for 2026: Hindi Finance Reel', slug: 'low-price-etf-finance-reel',
    c: 'sf', y: '1C8wSecJ2Gg', categories: ['creator'],
    featuring: 'ETF list: Tata Silver and Gold, Nifty 50, Midcap 150, Smallcap 250', language: 'Hindi',
    summary: 'A 47-second Hindi finance reel that hooks penny-stock searchers and redirects them to low-priced ETFs. Split-screen layout, ETF price screenshots with highlighter sweeps, and a save-this CTA.',
    purpose: 'Finance education reel built to earn saves and follows',
    contribution: 'Edit, split-screen layout, screenshot inserts with highlights, colour keyword text and stock-chart B-roll',
    tags: ['Finance', 'Hindi', 'Educational Reel'],
    story: {
      brief: 'Make a list of ETF names easy to follow and worth saving, for viewers who came looking for cheap penny stocks.',
      hook: '“You’re probably looking for a ₹10 penny stock too…” It meets the search intent, with PENNY STOCK over chart footage, then pivots.',
      script: ['Hook: everyone wants a ₹10 penny stock', 'Pivot: ETFs priced ₹10–20 with strong returns', 'Example: a silver ETF up 160% in a year', 'Countdown: gold and silver, top 50, midcap 150, smallcap 250', 'CTA: save the reel so you don’t forget the names'],
      edit: ['Top/bottom split screen so data and speaker are visible together', 'Real price-card screenshots with highlighter sweeps on each ETF name', 'Yellow and green keyword text (₹10–₹20, RETURN, TOP 50, MIDCAP)', 'Flash and light-leak transitions between list items'],
      why: 'Finance reels get saved when the information is scannable. The split screen and highlighted screenshots make every name readable on pause.',
    },
    v: '320K', d: '0:47', uploaded: '2026-02-05T04:18:06-08:00', seconds: 47,
  },
  {
    t: 'Homversity Student Hostel: Cinematic Tour', slug: 'homversity-hostel-cinematic-tour',
    c: 'sf', y: 'xGTHW280XRo', categories: ['brand-stories'],
    featuring: 'Homversity student hostel', language: 'Hindi',
    summary: 'A 42-second music-led tour of a Homversity student hostel: gimbal walkthroughs of study, dining and social spaces with label lower-thirds, a resident interview and rapid one-word testimonials.',
    purpose: 'Brand film that sells a student hostel on safety, comfort and community',
    contribution: 'Edit, music-led pacing, label lower-thirds, logo watermark, interview and rapid testimonial cuts',
    tags: ['Homversity', 'Real Estate', 'Brand Film'],
    story: {
      brief: 'Show parents and students that the hostel is safe, comfortable and social, in under a minute.',
      hook: 'A music-led opening on smooth gimbal shots, with “Safe. Managed. Student Friendly” as the first label: the parent’s first question answered first.',
      script: ['Safety and management', 'Study spaces designed for productivity', 'Common areas and a games zone', 'Hygienic, freshly prepared meals and dining', 'Resident interview: “describe it in a few words”', 'Quick testimonials: pool table, ambience, prime location, hygienic food', 'Close: Live Smart, Live Comfortable'],
      edit: ['A clean white-and-blue label lower-third for each space, like a property listing', 'A Homversity logo watermark throughout', 'Gimbal B-roll cut to the music', 'Rapid one-word cuts of different residents for social proof', 'Fade to black on the brand line'],
      why: 'Each shot answers a specific question a parent would ask, and real residents saying one word each feels more honest than a scripted endorsement.',
    },
    v: '1.2M', d: '0:42', uploaded: '2025-12-31T13:14:13-08:00', seconds: 42,
  },
  {
    t: '“Soch Ke Dekho”: The Creator Economy Explained (Hindi)', slug: 'creator-economy-explainer-hindi',
    c: 'sf', y: 'oRjEKVOdTRk', categories: ['creator'],
    featuring: 'Creator economy explainer', language: 'Hindi',
    summary: 'A 60-second Hindi explainer on why celebrities now collaborate with creators and why creators are becoming brands. Two-tier captions, news-style cutaways, screen recordings and a composited guest appearance.',
    purpose: 'Personal-brand explainer reel that ends on a call to start creating',
    contribution: 'Edit, two-tier Hinglish captions, archival cutaways, Instagram screen recordings, compositing and punch-ins',
    tags: ['Personal Brand', 'Creator Economy', 'Hindi'],
    story: {
      brief: 'Turn a creator-economy talking point into a fast, story-led reel with a motivational close.',
      hook: '“Soch ke dekho: one guy went viral on Instagram just by playing two stones…” A curiosity story, with the key words in big yellow type over street-performer footage.',
      script: ['Story: a street performer goes viral, gets noticed by Sonu Nigam, releases a song on T-Series', 'Insight: celebrities now collaborate with creators', 'Scale: the creator economy and how fast it’s growing', 'Examples: creators launching their own brands', 'Why brands care: better ROI than scattered marketing', 'CTA: stop scrolling, pick up your phone and create'],
      edit: ['Two-tier captions: a small white line with a big yellow keyword underneath', 'Curved and tilted text for energy', 'News-style photo cutaways and Instagram profile screen recordings as proof', 'A composited “guest” appearing behind the speaker for each named example', 'Money-rain overlay on the earnings line, plus punch-in zooms'],
      why: 'Real names and screen recordings make a big claim feel factual, and the playful compositing keeps a 60-second talk from feeling like a lecture.',
    },
    v: '900K', d: '1:00', uploaded: '2025-12-31T13:04:18-08:00', seconds: 60,
  },
  {
    t: 'CUET 241/250: Exam Prep Reel with Book Recommendation', slug: 'cuet-general-test-prep-reel',
    c: 'sf', y: 'or90OeGLYc0', categories: ['creator'],
    featuring: 'CUET General Test guidebook', language: 'Hindi',
    summary: 'A 69-second education reel: a student who scored 241/250 in the CUET General Test explains why to prepare alongside board exams, then recommends one guidebook. Score hook graphic, list builds and product close-ups.',
    purpose: 'Education reel that sells a prep book through a topper’s credibility',
    contribution: 'Edit, score hook graphic, motion-graphic list builds, keyword captions, meme insert and book close-ups',
    tags: ['Education', 'Book Promotion', 'Hindi'],
    story: {
      brief: 'Use a real result to build trust, create urgency for students who plan to start after boards, and land a book recommendation.',
      hook: '“I scored 241 out of 250 in CUET General Aptitude…” The score appears as a big red 241/250 graphic with a trophy, so the credibility comes before the advice.',
      script: ['Proof: 241/250 in General Aptitude', 'Urgency: toppers prepare alongside boards, not after', 'Difficulty: GK, current affairs, reasoning, MCQs, negative marking', 'Approach: consistency and the right resources', 'Product: one book with theory, mock papers and previous years’ papers', 'Close: don’t wait until after boards'],
      edit: ['A big red score graphic with a trophy sticker as the hook', 'A “General Aptitude Test” card that builds topic pills one by one, with Negative Marking in red', 'Black-and-white shots and a meme insert for the “you’re already behind” beat', 'Close-ups of the guidebook sections and a search-bar style “Book” pill at the end'],
      why: 'Leading with a verifiable score makes the recommendation credible, and the list-build graphic explains the exam faster than words could.',
    },
    v: '680K', d: '1:09', uploaded: '2026-02-05T04:16:59-08:00', seconds: 69,
  },
  {
    t: 'Blossom Wall Light: Unboxing and Glow Reveal Reel', slug: 'blossom-wall-light-reveal-reel',
    c: 'sf', y: '8S-O_Ef4JsM', short: true, categories: ['creator'],
    featuring: 'Blossom branch wall light', language: 'Music only',
    summary: 'A 23-second music-only home decor reel: unbox, mount and switch on a blossom-branch wall light, with a hard cut from daylight to a warm glow, ending on a “comment for links” card.',
    purpose: 'Affiliate-style home decor reel built around a before/after reveal',
    contribution: 'Edit, music sync, unboxing sequence, day-to-night reveal, emoji title and CTA end card',
    tags: ['Home Decor', 'Product Reveal', 'Music-led'],
    story: {
      brief: 'Make a decor product look magical with no voiceover, and drive comments for product links.',
      hook: 'An emoji title (“The prettiest wall decor light”) over the parcel being opened. The promise is on screen before the product is.',
      script: ['Unbox the parcel', 'Unpack the blossom branches', 'Mount them on a plain white wall', 'Switch on with the remote', 'Reveal: the lights glowing in the dark', 'CTA: comment for links'],
      edit: ['Hands-on close-ups that make the setup look simple', 'A hard cut from daylight to darkness timed to the music for the reveal', 'Warm, moody glow detail shots', 'A long black “Comment For Links” end card'],
      why: 'With no voiceover, the before/after cut is the whole pitch, so it is timed to the music for maximum payoff.',
    },
    v: '', d: '0:23', uploaded: '2026-06-26T04:59:53-07:00', seconds: 23,
  },
  {
    t: 'Rented Apartment Decor Haul: Living-Alone Reel', slug: 'rented-apartment-decor-haul',
    c: 'sf', y: 'QmaPm88kB6I', short: true, categories: ['creator'],
    featuring: 'Apartment decor haul', language: 'English',
    summary: 'A 54-second, humour-led decor haul from a 25-year-old living alone in a rented flat: lamps, a mirror, plants, planters and storage, item by item, ending on a self-deprecating punchline card.',
    purpose: 'Relatable lifestyle reel for home decor and affiliate content',
    contribution: 'Edit, item-by-item pacing, sentence captions, before/after setup reveals and humorous end cards',
    tags: ['Home Decor', 'Lifestyle', 'Haul'],
    story: {
      brief: 'Make a list of purchases entertaining enough to watch to the end, with personality instead of hard selling.',
      hook: '“I’m a 25-year-old corporate guy living alone in a rented apartment.” An instantly relatable identity in one line.',
      script: ['Identity: corporate guy, rented flat, living alone', 'Item 1: star-shaped bedside lamp (“even my landlord would approve”)', 'Item 2: bathroom mirror storage', 'Item 3: plants, “the only roommates I can handle”', 'Items 4–6: planters, a red storage rack, a dish rack turned book holder', 'Small upgrades, then the punchline: “see you when I financially recover”'],
      edit: ['A clean cut for each item so the list moves quickly', 'Small yellow italic captions that keep the jokes readable', 'Setup and reveal shots for each product in place', 'Black end cards timed for the punchline'],
      why: 'Humour keeps a haul from feeling like a catalogue, and ending on a joke makes people rewatch and share.',
    },
    v: '', d: '0:54', uploaded: '2026-06-26T04:59:09-07:00', seconds: 54,
  },
  {
    t: 'Master Trading in 2025: Podcast for Advait Corporates', slug: 'master-trading-2025-podcast',
    c: 'lf', y: 'HTPKNvnLcF8', categories: ['youtube-long'],
    featuring: 'Advait Corporates (YouTube)', language: 'Hindi',
    summary: 'A 25-minute Hindi trading and investing podcast for beginners, students and homemakers, edited with a cold-open hook, an animated title sequence, multicam switching and reaction cutaways.',
    purpose: 'Long-form YouTube podcast edit for a trading education channel',
    contribution: 'Podcast edit: cold open, animated title cards, chart graphic, multicam switching, reaction cutaways and end card',
    tags: ['Podcast', 'Finance', 'YouTube'],
    story: {
      brief: 'Package a long beginner-friendly trading conversation so new viewers know in the first minute why it’s worth 25 minutes.',
      hook: 'The episode opens with the host’s summary (starting from zero, income for students and homemakers, handling profit and loss), then a punchy guest moment: “Are you really making this much profit?”',
      script: ['Cold open: host summary and a high-interest clip', 'Animated title sequence', 'Starting from zero as a beginner', 'Trading for students and homemakers', 'Long-term investing examples', 'Handling losses and profits emotionally', 'Regulation: SEBI complaints and why forex is restricted in India'],
      edit: ['Animated white title cards (TRADING, ZERO) with a line-and-dot motion style', 'A candlestick-chart graphic in the intro', 'Multicam: two guest angles and one host angle, cut on reactions', 'Clean, warm colour across the set and a closing Thank You card'],
      why: 'A strong cold open does the job of a trailer, and steady multicam switching keeps a 25-minute conversation feeling alive.',
    },
    v: '120K', d: '24:45', uploaded: '2025-06-04T21:36:18-07:00', seconds: 1485,
  },
  {
    t: 'Let’s Talk Gynae: Podcast with Dr. Aakansha Sahu', slug: 'lets-talk-gynae-podcast',
    c: 'lf', y: 'ZvZzvUsiP1o', categories: ['youtube-long'],
    featuring: 'Spreadly Bharat (YouTube)', language: 'Hindi',
    summary: 'A 24-minute Hindi health podcast with gynaecologist Dr. Aakansha Sahu covering infertility, pregnancy care and thyroid, edited for clarity with a topic title, two-angle guest coverage and host cutaways.',
    purpose: 'Long-form medical podcast edit for a Hindi health channel',
    contribution: 'Podcast edit: topic title overlay, two-angle guest coverage, host reaction cutaways, multicam switching and warm grade',
    tags: ['Podcast', 'Healthcare', 'YouTube'],
    story: {
      brief: 'Keep a sensitive medical conversation calm, clear and trustworthy for a general Hindi-speaking audience.',
      hook: 'It opens straight on the most-searched topic, a clear definition of infertility, with a script “Infertility” title on screen.',
      script: ['Infertility: what it means and when to seek help', 'Lifestyle precautions: smoking, caffeine, alcohol', 'What gynaecology and obstetrics actually are', 'Training, work culture and stipends for doctors', 'Thyroid and diet in pregnancy, and screening high-risk mothers'],
      edit: ['Topic-first opening with a title overlay', 'Alternating wide and tight angles on the doctor to keep a single speaker engaging', 'Host reaction cutaways between two separate sets', 'A soft, warm grade suited to a health topic'],
      why: 'For medical content, restraint builds trust. Clean angles and minimal graphics keep attention on the expert.',
    },
    v: '85K', d: '24:08', uploaded: '2025-07-17T04:15:08-07:00', seconds: 1448,
  },
  {
    t: 'IIT Kanpur Hackathon Travel Vlog', slug: 'iit-kanpur-hackathon-vlog',
    c: 'lf', y: 'qJqqkw1suTk', categories: ['youtube-long'],
    featuring: 'Our team’s hackathon trip', language: 'Hindi',
    summary: 'A 7.5-minute vlog following a five-person team to a hackathon at IIT Kanpur: the train journey, campus life, a late-night garba event, the build and the result, cut chronologically from handheld footage.',
    purpose: 'Personal travel and event vlog for YouTube',
    contribution: 'Edit: chronological story structure, selfie-vlog pacing, location B-roll and episode-style intro',
    tags: ['Vlog', 'Hackathon', 'YouTube'],
    story: {
      brief: 'Turn hours of handheld phone footage from a hackathon trip into a watchable story with a beginning, middle and end.',
      hook: 'An episode-style teaser: “Five people are going to IIT Kanpur. How will it feel, what will their journey be?”',
      script: ['Teaser and team introductions', 'Train journey and arrival', 'Campus tour and late-night college life', 'Garba night', 'Hackathon work session', 'Result: “we lost, but we gave it 100%”', 'Goodbye at the station'],
      edit: ['Chronological day-to-night structure so the trip reads as one story', 'Selfie talking moments used as chapter transitions', 'Location B-roll of the station, rickshaw ride and campus roads', 'Straight cuts to keep the documentary feel natural'],
      why: 'A clear journey structure, with a setup and an honest result, turns raw travel footage into something people watch to the end.',
    },
    v: '45K', d: '7:33', uploaded: '2025-10-08T22:30:33-07:00', seconds: 453,
  },
  {
    t: 'Semiconductor Hub and Air India 171: Vistaar News Discussion', slug: 'vistaar-news-semiconductor-air-india-discussion',
    c: 'lf', y: 'mXu6Hybmy3U', categories: ['youtube-long'],
    featuring: 'Vistaar News (YouTube)', language: 'Hindi',
    summary: 'A 15-minute Hindi news discussion for Vistaar News covering Chhattisgarh’s planned semiconductor hub, the Air India 171 investigation and other current affairs, edited as a two-camera conversation.',
    purpose: 'Long-form news discussion edit for a regional news channel',
    contribution: 'Edit: two-camera multicam switching, reaction cutaways and colour matching across two sets',
    tags: ['News', 'Interview', 'YouTube'],
    story: {
      brief: 'Edit a multi-topic current-affairs conversation into a clean, easy-to-follow discussion for a news audience.',
      hook: 'It opens straight on the first question: Chhattisgarh is getting a major semiconductor factory, so what does it mean for the state?',
      script: ['Chhattisgarh’s semiconductor hub and investment plans', 'Why Raipur, and the role of the Shivnath river', 'Air India 171: black box recovery and the investigation timeline', 'Other recent news and public-safety discussion'],
      edit: ['Two-camera switching between a side-on guest angle and a frontal host angle', 'Reaction cutaways to keep a long Q&A dynamic', 'Consistent colour across two different studio sets'],
      why: 'News discussions need clarity over flash. Tight question-to-answer cutting keeps a 15-minute conversation moving.',
    },
    v: '65K', d: '15:05', uploaded: '2025-07-11T07:31:04-07:00', seconds: 905,
  },
];

export const THUMBS = [
  { i: '/images/thumbnail-01.jpg',  t: 'Fitness Challenge YouTube Thumbnail' },
  { i: '/images/thumbnail-02.jpg',  t: 'Chhath Puja Special YouTube Thumbnail' },
  { i: '/images/thumbnail-03.jpg',  t: 'Event Highlights YouTube Thumbnail' },
  { i: '/images/thumbnail-04.jpg',  t: 'Cana Event YouTube Thumbnail' },
  { i: '/images/thumbnail-05.jpg',  t: 'Hostel Vlog YouTube Thumbnail' },
  { i: '/images/thumbnail-06.jpg',  t: 'Corporate Vlog YouTube Thumbnail' },
  { i: '/images/thumbnail-07.jpg',  t: 'Daily Vlog YouTube Thumbnail' },
  { i: '/images/thumbnail-08.jpg',  t: 'College Vlog YouTube Thumbnail' },
  { i: '/images/thumbnail-09.jpg',   t: 'College Event YouTube Thumbnail' },
  { i: '/images/thumbnail-10.jpg',  t: 'Garba Night YouTube Thumbnail' },
];

export const FAQS = [
  { q: 'Can we work together remotely?', a: 'Yes. I work with international brands, creators and agencies. Share your location, preferred working hours and delivery schedule so we can confirm the overlap and scope.' },
  { q: 'How do you price a project?', a: 'Pricing depends on the footage, editing complexity, number of variations, turnaround and revision rounds. Send a brief and reference videos so I can quote the actual scope.' },
  { q: 'Can we start with a paid trial?', a: 'Yes. We can begin with one clearly scoped paid edit to check the creative fit and feedback process before discussing ongoing work.' },
  { q: 'How do delivery and revisions work?', a: 'We agree the first-cut deadline and included revision rounds before starting. Please share consolidated feedback; new concepts or extra versions can be scoped separately.' },
  { q: 'What do you need before editing starts?', a: 'Raw footage, the intended audience, product details, brand guidelines, references and a clear goal. For ads, include the offer, CTA and any approved claims. Existing creative results are useful if you can share them.' },
  { q: 'Do you offer monthly editing support?', a: 'Yes. We can agree a monthly scope based on the number of concepts, hook variations, video lengths and formats you need. Share your expected volume and budget for a tailored quote.' },
  { q: 'Are you open to remote editing roles?', a: 'I’m open to discussing suitable remote video editing opportunities. Please include the company, role description, salary range, time zone and expected hours. I currently work full-time at BeastLife, so start dates and availability need to be discussed.' },
];


// Case-study page helpers. The slug comes from the title; if you rename a
// project after its page is live, add `slug: 'old-slug'` to keep its address.
export function projectSlug(project) {
  if (project.slug) return project.slug;
  return project.t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/['’]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
export const projectPath = project => `/work/${projectSlug(project)}`;
export const getProjectBySlug = slug => PROJ.find(project => projectSlug(project) === slug);
export const isCaseStudyIndexable = project => Boolean(project.purpose && project.contribution);
export const projectPoster = project => project.poster || `/images/work-${project.y}.jpg`;

export function formatDuration(seconds) {
  if (!seconds) return '';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${m}:${String(s).padStart(2, '0')}`;
}
export function isoDuration(seconds) {
  if (!seconds) return undefined;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}${s || (!h && !m) ? `${s}S` : ''}`;
}
