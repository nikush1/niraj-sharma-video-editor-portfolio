/* Niraj Sharma — portfolio · main.js
   Content lives in content.js (projects) and in the small lists just below. */
(() => {
  'use strict';
  gsap.registerPlugin(ScrollTrigger, Draggable);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches && !matchMedia('(pointer: coarse)').matches;
  const isMobile = () => !fine || innerWidth <= 900;
  const pad = n => String(Math.floor(n)).padStart(2, '0');
  const tc = s => `${pad(s / 60)}:${pad(s % 60)}`;
  const smpte = (t) => { const f = Math.floor((t % 1) * 25); t = Math.floor(t); return [t / 3600, (t % 3600) / 60, t % 60, f].map(pad).join(':'); };
  const clamp01 = x => Math.max(0, Math.min(1, x)), ease = x => x * x * (3 - 2 * x);
  const EASE = 'cubic-bezier(.16,1,.3,1)';
  const dark = () => document.documentElement.dataset.theme === 'dark';

  /* ---------- content ---------- */
  const PROJ = window.PROJ || [];
  const poster = p => `assets/images/hi/${p.y}.jpg`;   // sharp local frames (tools/fetch-thumbs: oar2 for Shorts, maxres for long-form)
  const byId = id => PROJ.find(p => p.y === id);
  const HERO_ID = '_-4noehZq8I';
  const SHORT = [byId(HERO_ID), ...PROJ.filter(p => !p.lf && p.y !== HERO_ID)].filter(Boolean);
  const LONG = PROJ.filter(p => p.lf);
  SHORT.forEach((p, i) => { p.no = i + 1; }); LONG.forEach((p, i) => { p.no = SHORT.length + i + 1; });
  const BRANDS = {
    1: [['BeastLife', 'in-house'], ['Anakage', 'freelance'], ['Homversity', 'freelance'], ['Mercor', 'collab'], ['GrowMedia', 'performance'], ['Media Magnetix', 'editor'], ['Techstars Startup Weekend', 'event films'], ['micro1', 'ai trainer'], ['MLSA Rungta', 'lead editor']]
  };
  const REVIEWS = [
    { n: 'BeastLife', r: 'Marketing team · In-house', row: 1, x: 'Niraj turns technical product claims into ads people actually understand. Our glycemic-index comparison and leucine explainer went from lab reports to clear, scroll-stopping creatives, and he moves fast on feedback.' },
    { n: 'Meraj Meer', r: 'CEO, VikaasGarh', i: 'review-meraj-meer.jpg', row: 1, x: 'Niraj is an exceptional editor. During Techstars Startup Weekend Dhamtari, he managed our entire video content, delivering 20+ high-quality edits for social media. His work ethic is unmatched.' },
    { n: 'Homversity', r: 'Marketing team · Freelance', row: 1, x: 'Niraj’s hostel tour showed exactly what parents and students want to see: safety, food and community, in under a minute. The cut felt premium and real at the same time.' },
    { n: 'GrowMedia', r: 'Agency lead', row: 1, x: 'Reliable on volume and deadlines. Niraj handled multiple hook variations per concept without the quality dropping, which is exactly what an agency needs.' },
    { n: 'Mercor', r: 'Brand team · Collaboration', row: 1, x: 'Niraj brought structure to the edit: a clear hook, tight pacing and captions that work with the sound off.' },
    { n: 'Sayan Karmakar', r: 'Azure Student Intern @ Microsoft', i: 'review-sayan-karmakar.jpg', row: 2, x: 'Niraj was an invaluable Core Member and Lead Video Editor for our MLSA club. His technical skills and creative vision significantly boosted our community’s visibility.' },
    { n: 'Anakage Technologies', r: 'Team lead · Freelance', row: 2, x: 'Niraj was easy to brief and quick to deliver. He understood what we were trying to say and made it simpler and sharper on screen.' },
    { n: 'Jamshedpurtainment', r: 'Instagram page · 68K followers', i: 'review-jamshedpurtainment.jpg', row: 2, x: 'Niraj’s edits played a key role in engaging our community of 68k followers. He understands pacing, hooks and Instagram trends, consistently delivering content that performs.' },
    { n: 'micro1', r: 'Team · AI Trainer', row: 2, x: 'Niraj brought the same attention to detail to AI training that he brings to editing: careful, consistent and quick to act on feedback.' }
  ];
  const TERM = [
    '<span class="prompt">$</span> niraj export "beastlife — glycemic index ad"',
    '<span class="prompt">&gt;</span> hook ................. <span class="val">belief challenged in line one</span> <span class="ok">✔</span>',
    '<span class="prompt">&gt;</span> captions ............. <span class="val">word-by-word · keyword pops</span> <span class="ok">✔</span>',
    '<span class="prompt">&gt;</span> motion ............... <span class="val">scale · graph · report zoom</span> <span class="ok">✔</span>',
    '<span class="prompt">&gt;</span> deliver .............. <span class="val">9:16 · 1080p · 0:49</span>'
  ];
  const GREET = [['HEY', 'ENGLISH', 'en'], ['नमस्ते', 'HINDI', 'hi'], ['HOLA', 'SPANISH', 'es'], ['BONJOUR', 'FRENCH', 'fr'], ['こんにちは', 'JAPANESE', 'ja'], ['HALLO', 'GERMAN', 'de'], ['CIAO', 'ITALIAN', 'it'], ['你好', 'CHINESE', 'zh'], ['OLÁ', 'PORTUGUESE', 'pt'], ['مرحبا', 'ARABIC', 'ar']];
  const KEYWORDS = ['video editor at BeastLife', 'the hook', 'Meta ads', 'UGC', 'brand videos', 'every cut has a job to do', 'GrowMedia', 'Delhi NCR', 'freelance projects worldwide'];

  /* ---------- theme ---------- */
  const themeBtn = $('.theme-switch'), root = document.documentElement;
  const showTheme = () => { themeBtn.setAttribute('aria-pressed', String(dark())); themeBtn.setAttribute('aria-label', dark() ? 'Switch to light mode' : 'Switch to dark mode'); };
  themeBtn.addEventListener('click', () => {
    const d = !dark(); root.classList.add('theme-anim');
    if (d) root.dataset.theme = 'dark'; else delete root.dataset.theme;
    try { localStorage.setItem('ns-theme', d ? 'dark' : 'light'); } catch (e) {}
    showTheme(); setTimeout(() => root.classList.remove('theme-anim'), 600);
  });
  showTheme();

  /* ---------- smooth scroll ---------- */
  ScrollTrigger.config({ ignoreMobileResize: true });
  let lenis = null;
  if (!reduced && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true }); window.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.addEventListener('refresh', () => lenis.resize());
  }
  const scrollToEl = (el, d = 1.5) => lenis ? lenis.scrollTo(el, { duration: d }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault(); scrollToEl(t);
  });

  /* ---------- grain ---------- */
  const grain = $('.grain');

  /* ---------- lightbox + case sheet ---------- */
  const lb = $('.lightbox'), lbStage = $('.lb-stage'), lbCase = $('.lb-case'), cs = $('.case');
  let lbItem = null;
  const chipsHTML = (a) => (a || []).map(c => `<span class="chip">${esc(c)}</span>`).join('');
  // every video is hosted on this site: media/<id>.mp4 (the full edit) and media/<id>-loop.mp4 (a silent preview)
  const media = p => `media/${p.y}.mp4`, loopOf = p => `media/${p.y}-loop.mp4`;
  const frame = (p, cls) => `<video class="${cls}" src="${esc(media(p))}" poster="${esc(poster(p))}" controls autoplay playsinline disablepictureinpicture disableremoteplayback controlslist="nodownload noplaybackrate noremoteplayback" title="${esc(p.t)}"></video>`;
  let lbReturn = null;
  const openLightbox = (p) => {
    lbReturn = document.activeElement; lbItem = p; lbStage.innerHTML = frame(p, p.lf ? 'wide' : 'tall');
    $('.lb-kicker').textContent = `${p.client} · ${p.lang} · ${p.d}`.toUpperCase();
    $('.lb-title').textContent = p.t; $('.lb-brief').textContent = p.sum || '';
    $('.lb-chips').innerHTML = chipsHTML(p.tags);
    $('.lb-full').href = `/work/${p.slug}/`;
    $('.lb-wa').href = 'https://wa.me/919693574910?text=' + encodeURIComponent(`Hi Niraj, I watched your "${p.t.replace(/[.]$/, '')}" edit on your site and want something like it for my brand.`);
    $('.lb-send').href = `/contact/?ref=${encodeURIComponent(p.slug)}`;
    lbCase.hidden = !p.story; lb.hidden = false; lenis?.stop(); $('.lb-close').focus();
  };
  const closeLightbox = () => { lb.hidden = true; lbStage.innerHTML = ''; if (cs.hidden) lenis?.start(); if (lbReturn && lbReturn.focus) lbReturn.focus({ preventScroll: true }); };
  // which hire buttons people press, so enquiries can be traced to the button that started them
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href]'); if (!a || !window.gtag) return; const h = a.getAttribute('href');
    if (h.startsWith('/contact/') || h === '#contact' || a.classList.contains('lb-wa') || a.classList.contains('fab')) gtag('event', 'hire_click', { video: a.closest('.lightbox') && lbItem ? lbItem.slug : undefined, where: a.closest('.lightbox') ? 'video_player' : a.closest('#contact') ? 'contact_section' : a.closest('#work') ? 'work' : a.closest('#cover') ? 'cover' : a.classList.contains('fab') ? 'floating_button' : 'other' }); });
  window.__openProject = (id) => { const pr = byId(id); if (pr) openLightbox(pr); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-open]'); if (b) window.__openProject(b.dataset.open); });
  $('.lb-close').addEventListener('click', closeLightbox);
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  const openCase = (p) => {
    const s = p.story || {};
    $('.case-title').innerHTML = `${esc(p.t.replace(/[.]$/, ''))}<span class="dot">.</span>`;
    $('.case-meta').textContent = `${p.client} · ${p.lang} · ${p.d} · ${p.year}`.toUpperCase();
    $('.case-brief').textContent = s.brief || p.sum || '';
    $$('.pola img', cs).forEach(im => { im.src = poster(p); });
    $('.case-hook').textContent = s.hook || '';
    $('.case-script').innerHTML = (s.script || []).map(x => `<li>${esc(x)}</li>`).join('');
    $('.case-edit').innerHTML = (s.edit || []).map(x => `<li>${esc(x)}</li>`).join('');
    $('.case-why').textContent = s.why || '';
    $('.case-chips').innerHTML = chipsHTML(p.tags); $('.case-full').href = `/work/${p.slug}/`;
    $('.case-n').textContent = `CASE ${pad(p.no)} / ${pad(PROJ.length)}`;
    const ph = $('.phone', cs); ph.classList.toggle('wide', !!p.lf); ph.classList.remove('is-playing');
    $('img', ph).src = poster(p); $('.phone-v', ph).innerHTML = ''; ph._p = p;
    cs.hidden = false; cs.scrollTop = 0; requestAnimationFrame(() => cs.classList.add('is-open')); lenis?.stop();
  };
  const closeCase = () => { cs.classList.remove('is-open'); cs.hidden = true; $('.phone-v', cs).innerHTML = ''; if (lb.hidden) lenis?.start(); };
  lbCase.addEventListener('click', () => { const it = lbItem; closeLightbox(); if (it) openCase(it); });
  $('.case-back').addEventListener('click', closeCase);
  $('.play-disc').addEventListener('click', () => { const ph = $('.phone', cs); $('.phone-v', ph).innerHTML = frame(ph._p, ''); ph.classList.add('is-playing'); });
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!lb.hidden) closeLightbox(); else if (!cs.hidden) closeCase(); });

  /* hover = it plays (the silent loop dropped into the card) */
  const hoverPlay = (el, p) => {
    if (!fine || reduced) return;
    let timer = 0, fr = null;
    el.addEventListener('pointerenter', () => {
      timer = setTimeout(() => {
        fr = document.createElement('video'); fr.tabIndex = -1; fr.setAttribute('aria-hidden', 'true');
        Object.assign(fr, { muted: true, loop: true, autoplay: true, playsInline: true, src: loopOf(p) });
        fr.addEventListener('playing', () => el.classList.add('is-playing'), { once: true });
        el.insertBefore(fr, el.children[1] || null);
      }, 380);
    });
    el.addEventListener('pointerleave', () => { clearTimeout(timer); el.classList.remove('is-playing'); if (fr) { fr.remove(); fr = null; } });
  };

  /* ---------- build: wall ---------- */
  const bindCard = (el, p) => { hoverPlay(el, p); el.addEventListener('click', () => openLightbox(p)); return el; };
  const screenCard = (p) => {
    const el = h(`<button class="screen" data-cursor="play" aria-label="Play ${esc(p.t)}">
      <img src="${esc(poster(p))}" alt="" loading="lazy" width="270" height="480">
      <span class="leak" aria-hidden="true"></span><span class="screen-n">${pad(p.no)}</span>
      ${p.no <= 2 ? '<span class="sticker sticker-coral" style="--r:6deg">FEATURED ◆</span>' : ''}
      <span class="cap"><b>${esc(p.t)}</b><span class="mono">${esc((p.tags || [])[0] || '')} · ${esc(p.d)}</span><span class="chips">${chipsHTML((p.tags || []).slice(1))}</span></span>
      <span class="tap-hint" aria-hidden="true">▶</span></button>`);
    return bindCard(el, p);
  };
  const rows = [1, 2, 3].map(n => $(`.wall-row[data-row="${n}"]`)).filter(Boolean);

  /* ---------- work deck: category cards stack as you scroll, each with a slider of looping previews ---------- */
  const deck = $('#deck');
  if (deck) {
    // a preview loop plays only while its tile is on screen, like a muted autoplay feed
    const loopIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && !reduced) v.play().catch(() => {}); else v.pause(); }), { threshold: 0.25 }) : null;
    // cover frames are light WebP copies, set only when a tile comes near the screen
    const setPoster = v => { const src = v.getAttribute('data-poster'); if (src) { v.poster = src; v.removeAttribute('data-poster'); } };
    const posterIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $$('video', e.target).forEach(setPoster); posterIO.unobserve(e.target); } }), { rootMargin: '700px 0px' }) : null;
    $$('.wcard', deck).forEach(c => { if (posterIO) posterIO.observe(c); else $$('video', c).forEach(setPoster); });
    $$('.slide video', deck).forEach(v => { if (loopIO) loopIO.observe(v); });
    $$('.slide[data-y]', deck).forEach(el => el.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const p = byId(el.dataset.y); if (!p) return; e.preventDefault(); openLightbox(p);
    }));
    $$('.wcard', deck).forEach(card => {
      const slider = $('.slider', card), prev = $('.prev', card), next = $('.next', card);
      const go = d => { const s = $('.slide', slider); if (s) slider.scrollBy({ left: d * (s.offsetWidth + 16), behavior: reduced ? 'auto' : 'smooth' }); };
      prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
      const upd = () => { const max = slider.scrollWidth - slider.clientWidth - 2; prev.disabled = slider.scrollLeft <= 2; next.disabled = slider.scrollLeft >= max; card.classList.toggle('fits', max <= 0); };
      slider.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); setTimeout(upd, 60);
      // drag the slider with a mouse; a drag never counts as a click
      let down = false, sx = 0, sl = 0, moved = false;
      slider.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; down = true; moved = false; sx = e.clientX; sl = slider.scrollLeft; });
      addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; slider.style.scrollSnapType = 'none'; } if (moved) slider.scrollLeft = sl - dx; });
      addEventListener('pointerup', () => { if (down) { down = false; slider.style.scrollSnapType = ''; } });
      slider.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    });
    const filters = $('#filters');
    if (filters) filters.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('button', filters).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      $$('.wcard', deck).forEach(c => c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f));
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  }
  /* the videos are the work: no "save video as", no dragging the file out */
  document.addEventListener('contextmenu', e => { if (e.target instanceof Element && e.target.closest('video, .slide, .lightbox')) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (e.target instanceof Element && e.target.closest('video, .slide')) e.preventDefault(); });

  /* ---------- build: proof, long-form, brands, reviews ---------- */
  if ($('.proof')) [HERO_ID, 'hJQpDCiOeAE', '6DgyP7P9r6Y'].map(byId).filter(Boolean).forEach(p => {
    const c = h(`<button class="proof-card" data-cursor="play" aria-label="Play ${esc(p.t)}"><span class="pc-bg" style="background-image:url('${esc(poster(p))}')"></span><img src="${esc(poster(p))}" alt="" loading="lazy"><span class="pc-cap"><b>${esc(p.client)}</b><span class="mono">${esc((p.tags || []).slice(1).join(' · '))}</span></span></button>`);
    hoverPlay(c, p); c.addEventListener('click', () => openLightbox(p)); $('.proof').appendChild(c);
  });
  if (LONG.length) {
    [['Podcasts', 'Cold-open hooks, animated title cards, multicam switching and reaction cutaways.', [LONG[0], LONG[1]]],
     ['News & vlogs', 'Two-camera discussions cut for clarity, and handheld footage shaped into one journey.', [LONG[3], LONG[2]]],
     ['Brand films & promos', 'Music-led tours and local promos where every shot answers a question a customer would ask.', [byId('xGTHW280XRo'), byId('CeClU1i5ToI')]]
    ].forEach(([title, brief, items]) => {
      if (!$('.cinema-list')) return;
      const li = h(`<li><h3>${esc(title)}</h3><p>${esc(brief)}</p><div class="watch"></div></li>`);
      items.filter(Boolean).forEach(p => { const b = h(`<button data-cursor="play"><i class="w-play" aria-hidden="true"></i><span>${esc(p.client.split(',')[0].replace(/ \(.*/, ''))}</span></button>`); b.addEventListener('click', () => openLightbox(p)); $('.watch', li).appendChild(b); });
      $('.cinema-list').appendChild(li);
    });
  }
  Object.entries(BRANDS).forEach(([n, list]) => {
    const one = list.map(([name, rel]) => `<span class="logo"><span class="logo-txt">${esc(name.toUpperCase())}</span><small>${esc(rel)}</small></span>`).join('');
    const lt = $(`.logo-row[data-row="${n}"] .logo-track`); if (lt) lt.innerHTML = one + one;
  });
  [1, 2].forEach(r => {
    const row = $(`.ew-row[data-row="${r}"]`), list = REVIEWS.filter(x => x.row === r);
    list.forEach(x => row.appendChild(h(`<figure class="ew"><blockquote>“${esc(x.x)}”</blockquote><figcaption>${x.i ? `<img src="assets/images/${x.i}" alt="" loading="lazy">` : ''}<span><b>${esc(x.n)}</b><span class="mono">${esc(x.r)}</span></span></figcaption></figure>`)));
  });

  /* ---------- custom cursor ---------- */
  const cur = $('.cursor');
  $$('.playhead, .cover-word .pl').forEach(el => { el.dataset.cursor = 'drag'; });
  $$('.sticker').forEach(s => { if (!s.closest('.screen')) s.dataset.cursor = 'drag'; });
  if (fine) {
    const label = $('.cursor-label');
    document.body.classList.add('has-cursor');
    const set = ['.cursor-dot', '.cursor-ring'].map(s => [gsap.quickSetter($(s), 'x', 'px'), gsap.quickSetter($(s), 'y', 'px')]);
    addEventListener('pointermove', e => { set.forEach(([x, y]) => { x(e.clientX); y(e.clientY); }); cur.classList.add('moved'); }, { passive: true });
    addEventListener('pointerover', e => {
      const t = e.target.closest?.('[data-cursor]');
      cur.className = 'cursor moved' + (cur.classList.contains('is-down') ? ' is-down' : '');
      if (e.target.closest?.('.timeline-sec, #cutroom, .hero') && !e.target.closest('.tl, .ed-win')) cur.classList.add('on-light');
      if (!t) return;
      const kind = t.dataset.cursor; cur.classList.add('is-' + kind);
      label.textContent = kind === 'play' ? '▶ PLAY' : kind === 'drag' ? '↔ DRAG' : '';
    });
    let downAt = 0, upT = 0;
    const up = () => { clearTimeout(upT); upT = setTimeout(() => cur.classList.remove('is-down'), Math.max(0, 120 - (performance.now() - downAt))); };
    addEventListener('pointerdown', (e) => {
      downAt = performance.now(); cur.classList.add('is-down');
      if (reduced || e.button !== 0) return;
      const p = document.createElement('span'); p.className = 'click-pulse' + (cur.classList.contains('on-light') || cur.classList.contains('is-pencil') ? ' on-light' : '');
      gsap.set(p, { x: e.clientX, y: e.clientY, scale: 0.55, opacity: 0.8, rotation: 0 }); document.body.appendChild(p);
      gsap.to(p, { scale: 1.8, opacity: 0, rotation: 45, duration: 0.75, ease: 'expo.out', onComplete: () => p.remove() });
    }, { passive: true });
    addEventListener('pointerup', up, { passive: true }); addEventListener('pointercancel', up, { passive: true });
    document.documentElement.addEventListener('pointerleave', () => cur.classList.add('is-out'));
    document.documentElement.addEventListener('pointerenter', () => cur.classList.remove('is-out'));
  }

  /* ---------- letter splitting (shared by the rise-in and the hover wobble) ---------- */
  const split = (el) => {
    if (!el || el.querySelector('.ch')) return;
    const walk = (node) => Array.from(node.childNodes).forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(w => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
          const word = document.createElement('span'); word.className = 'w'; word.style.whiteSpace = 'nowrap'; word.style.display = 'inline-block';
          Array.from(w).forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; word.appendChild(s); });
          frag.appendChild(word);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('caret')) walk(n);
    });
    walk(el);
  };

  /* ---------- loader, then the cover ---------- */
  const cover = $('#cover');
  const startCover = () => {
    document.body.classList.remove('is-loading'); cover.classList.add('ready');
    setTimeout(() => { const L = document.getElementById('loader'); if (L) L.remove(); }, 650);
    const letters = $$('.cover-word .pl');
    if (reduced) { letters.forEach(l => l.classList.add('in')); return; }
    letters.forEach((l, i) => setTimeout(() => l.classList.add('in'), 60 * i));
    $$('.sign-name tspan:not(.sp)').forEach((s, i) => { s.style.animationDelay = (1.0 + i * 0.12) + 's'; });
    const nm = $('.sign-name'), fit = () => { try { const b = $('text', nm).getBBox(); nm.setAttribute('viewBox', `${b.x - 3} ${b.y - 3} ${b.width + 6} ${b.height + 6}`); } catch (e) {} };
    fit(); document.fonts && document.fonts.ready.then(fit);
    letters.forEach(l => { l.style.transition = 'transform .8s var(--ease-out), opacity .6s'; });
  };
  let seen = false; try { seen = sessionStorage.getItem('ns-seen') === '1'; sessionStorage.setItem('ns-seen', '1'); } catch (e) {}
  if (reduced || seen) startCover();
  else gsap.timeline({ onComplete: startCover })
    .to('.loader-head', { y: innerHeight * 0.42, duration: 0.42, ease: 'bounce.out' })
    .to('.loader-head', { y: -300, duration: 0.3, ease: 'power2.in' }, '+=0.02');

  /* face swap: photo > high-contrast > duotone, carried by a rain of timecode characters, with pen scribbles */
  (() => {
    const stack = $('.face-stack'); if (!stack || reduced) return;
    const faces = $$('.face-img', stack);
    let i = 0, timer = 0, visible = true, busy = false;
    const cv = document.createElement('canvas'); cv.className = 'face-matrix'; stack.appendChild(cv);
    const CH = '0123456789:;◆▶■01FRAMECUT<>+=*'; const pick = () => CH[Math.random() * CH.length | 0];
    const matrix = (out, inn, done) => {
      const r = stack.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      const W = Math.max(1, Math.round(stack.offsetWidth * d)), H = Math.max(1, Math.round(stack.offsetHeight * d));
      cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
      const fs = Math.max(10 * d, W / 17), cols = Math.ceil(W / fs), rowsN = Math.ceil(H / fs), N = cols * 2;
      const ys = Array.from({ length: N }, (_, k) => (k < cols ? Math.random() * rowsN : Math.random() * rowsN - rowsN * 0.6));
      const sp = Array.from({ length: N }, () => 0.45 + Math.random() * 0.45), last = new Array(N).fill(-99);
      const col = Array.from({ length: cols }, (_, c) => (c % 3 === 1 ? '#FF5C39' : c % 3 === 2 ? '#C6F36B' : '#F6F1E7'));
      ctx.font = `500 ${fs * 0.9}px "DM Mono", monospace`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = 'rgba(21,9,37,.9)'; ctx.fillRect(0, 0, W, H);
      const T = 1000, t0 = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - t0) / T);
        ctx.fillStyle = 'rgba(21,9,37,.14)'; ctx.fillRect(0, 0, W, H);
        for (let k = 0; k < N; k++) {
          const c = k % cols, row = Math.floor(ys[k]);
          if (row !== last[k] && row >= 0 && row < rowsN) { ctx.fillStyle = 'rgba(21,9,37,1)'; ctx.fillRect(c * fs, row * fs, fs, fs); ctx.fillStyle = col[c]; ctx.fillText(pick(), c * fs + fs / 2, row * fs + fs / 2); last[k] = row; }
          ys[k] += sp[k]; if (ys[k] > rowsN + 3) { ys[k] = -Math.random() * rowsN * 0.3; last[k] = -99; }
        }
        const ss = (a, b, x) => ease(clamp01((x - a) / (b - a)));
        cv.style.opacity = (ss(0, 0.22, t) * (1 - ss(0.66, 1, t))).toFixed(3);
        out.style.opacity = (1 - ss(0.05, 0.35, t)).toFixed(3); inn.style.opacity = ss(0.45, 0.85, t).toFixed(3);
        if (t < 1) requestAnimationFrame(step); else done();
      };
      requestAnimationFrame(step);
    };
    const SCRIB = ['M2 12q3-7 6 0t6 0t6 0', 'M12 3l9 9-9 9-9-9z', 'M5 5l4 4M19 5l-4 4M12 2v6', 'M2 16l4-8 4 8 4-8 4 8 4-8', 'M6 6l12 12M18 6L6 18', 'M7 5l11 7-11 7z', 'M4 6h16v12H4zM4 10h16', 'M12 7a5 5 0 1 0 .01 0'];
    const INK = () => dark() ? ['#EFE9DD', '#FF5C39', '#B9A2FF'] : ['#15121A', '#FF5C39', '#6B4BE0'];
    const burst = () => {
      const r = stack.getBoundingClientRect(), hb = cover.getBoundingClientRect();
      const cx = r.left + r.width / 2 - hb.left, cy = r.top + r.height / 2 - hb.top, R = r.width / 2, ink = INK();
      for (let k = 0; k < 18; k++) {
        const a = k / 18 * Math.PI * 2 + (Math.random() - 0.5) * 0.3, size = R * (0.16 + Math.random() * 0.14);
        const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        el.setAttribute('viewBox', '0 0 24 24'); el.setAttribute('class', 'scribble');
        el.innerHTML = `<path d="${SCRIB[k % SCRIB.length]}" pathLength="100" fill="none" stroke="${ink[k % 3]}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
        el.style.width = el.style.height = size + 'px'; el.style.left = (cx - size / 2) + 'px'; el.style.top = (cy - size / 2) + 'px';
        cover.appendChild(el);
        const r0 = R * 1.08, r1 = R * (1.3 + Math.random() * 0.3);
        gsap.timeline({ delay: Math.random() * 0.25, onComplete: () => el.remove() })
          .fromTo(el, { x: Math.cos(a) * r0, y: Math.sin(a) * r0, rotation: Math.random() * 60 - 30, scale: 0.3, opacity: 0 }, { x: Math.cos(a) * r1, y: Math.sin(a) * r1, rotation: '+=' + (Math.random() * 120 - 60), scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' })
          .fromTo(el.firstChild, { strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 0)
          .to(el, { opacity: 0, scale: 0.8, duration: 0.4, ease: 'power1.in' }, 0.6);
      }
    };
    const onStart = () => cover.classList.contains('intro') && !cover.classList.contains('intro-landed');
    window.__faceReset = () => { if (busy) { setTimeout(window.__faceReset, 250); return; } faces.forEach((f, k) => { f.classList.toggle('on', k === 0); f.style.opacity = ''; }); i = 0; };
    const swap = () => {
      if (busy || !visible || document.hidden || onStart() || !cover.classList.contains('ready')) return;
      const n = (i + 1) % faces.length, out = faces[i], inn = faces[n]; busy = true;
      out.style.opacity = '1'; inn.style.opacity = '0'; out.classList.remove('on'); inn.classList.add('on'); i = n;
      matrix(out, inn, () => { out.style.opacity = ''; inn.style.opacity = ''; cv.style.opacity = '0'; busy = false; }); burst();
    };
    const start = () => { if (!timer) timer = setInterval(swap, 2800); }, stop = () => { clearInterval(timer); timer = 0; };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); }).observe(stack);
    stack.parentElement.addEventListener('pointerenter', () => { swap(); stop(); start(); });
  })();

  /* intro: the face sits big on a white screen with a typed greeting; scrolling lands it in the word */
  const introState = { p: 0 };
  (() => {
    if (reduced) return;
    const fo = $('.face-o'), nm = $('.sign-name'), say = $('.intro-say-t');
    const letters = $$('tspan:not(.sp)', nm), set = (k, v) => cover.style.setProperty(k, v);
    let G = null, landed = false;
    const apply = () => {
      if (!G) return;
      const p = introState.p, r = 1 - ease(clamp01((p - 0.04) / 0.82));
      set('--fx', (G.dx * r).toFixed(1) + 'px'); set('--fy', (G.dy * r).toFixed(1) + 'px'); set('--fs', (1 + (G.fs - 1) * r).toFixed(4));
      set('--bo', (1 - clamp01((p - 0.28) / 0.45)).toFixed(3)); set('--io', clamp01((p - 0.5) / 0.38).toFixed(3)); set('--go', (1 - clamp01(p / 0.12)).toFixed(3));
      const now = p > 0.9;
      if (now !== landed) { landed = now; cover.classList.toggle('intro-landed', now); if (!now && window.__faceReset) window.__faceReset(); }
      const full = p > 0.7;
      if (full !== cover.classList.contains('intro-full')) { if (full) letters.forEach((t, i) => { t.style.animationDelay = (i * 0.06) + 's'; }); cover.classList.toggle('intro-full', full); }
    };
    const measure = () => {
      const cta = $('.cover-cta'); if (cta) cta.style.display = 'none';   // keep the measured layout identical to the intro layout
      cover.classList.remove('intro');
      const c = cover.getBoundingClientRect(), s = fo.getBoundingClientRect();
      cover.classList.add('intro');
      if (cta) cta.style.display = '';
      if (!s.height || !c.width) return;
      const phone = innerWidth <= 900, vw = c.width, vh = Math.min(c.height, innerHeight);
      const H = phone ? Math.min(vh * 0.27, vw * 0.48) : Math.min(vh * 0.36, vw * 0.5), tcx = vw / 2, tcy = vh * (phone ? 0.34 : 0.35);
      G = { dx: tcx - (s.left + s.width / 2 - c.left), dy: tcy - (s.top + s.height / 2 - c.top), fs: H / s.height };
      set('--say-y', (tcy + H / 2 + H * 0.14 + vh * 0.03).toFixed(1) + 'px'); apply();
    };
    const dist = () => Math.round(innerHeight * (innerWidth <= 900 ? 0.6 : 0.5));
    window.__introPin = dist(); measure();
    gsap.to(introState, { p: 1, ease: 'none', onUpdate: apply,
      scrollTrigger: { trigger: cover, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: innerWidth <= 900 ? 0.9 : 0.55, refreshPriority: 50, invalidateOnRefresh: true, onRefresh: () => { window.__introPin = dist(); measure(); } } });
    document.fonts && document.fonts.ready.then(() => setTimeout(measure, 60)); setTimeout(measure, 1600);
    const lines = ["Hey, I'm Niraj.", 'Got footage?', 'I cut ads that sell.', 'Scroll. See the work.'];
    let li = 0, ci = 0, dir = 1;
    const type = () => {
      if (introState.p > 0.14 || document.hidden) { setTimeout(type, 400); return; }
      const L = lines[li]; ci += dir; say.textContent = L.slice(0, ci);
      let wait = dir > 0 ? 55 + Math.random() * 45 : 24;
      if (dir > 0 && ci >= L.length) { dir = -1; wait = 1500; } else if (dir < 0 && ci <= 0) { dir = 1; li = (li + 1) % lines.length; wait = 320; }
      setTimeout(type, wait);
    };
    setTimeout(type, 1500);
  })();
  if (reduced) $('.intro-say-t') && (window.__introPin = 0);

  /* the big letters can be dragged and spring back */
  if (!reduced) $$('.cover-word .pl').forEach(l => Draggable.create(l, {
    type: 'x,y', zIndexBoost: true, onPress() { gsap.killTweensOf(l); },
    onDrag() { gsap.set(l, { rotation: this.x * 0.08 }); },
    onRelease() { gsap.to(l, { x: 0, y: 0, rotation: 0, duration: 1.1, ease: 'elastic.out(1,0.35)' }); }
  }));

  /* ---------- hello ---------- */
  (() => {
    const fnd = $('.finder'), poses = $$('.pose'), poseN = $('.pose-n'), ftc = $('.finder-tc');
    let idx = 0, timer = 0, hovering = false, inView = false, started = false, t0 = performance.now();
    fnd.classList.add('silhouette');
    const running = () => started && inView && !hovering && !reduced;
    const show = (k) => { poses.forEach((p, n) => p.classList.toggle('is-on', n === k)); idx = k; poseN.textContent = `TAKE ${k + 1} / ${poses.length}`; };
    const sched = () => { clearTimeout(timer); if (running()) timer = setTimeout(() => { show((idx + 1) % poses.length); sched(); }, 3200); };
    fnd.addEventListener('pointerenter', () => { hovering = true; sched(); });
    fnd.addEventListener('pointerleave', () => { hovering = false; sched(); });
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; sched(); }, { rootMargin: '30% 0px' }).observe(fnd);
    ScrollTrigger.create({ trigger: fnd, start: 'top 80%', once: true, onEnter: () => { setTimeout(() => fnd.classList.remove('silhouette'), 150); setTimeout(() => { started = true; show(0); sched(); }, 900); } });
    if (!reduced) setInterval(() => { if (inView && !hovering) ftc.textContent = smpte((performance.now() - t0) / 1000); }, 80);
  })();
  (() => {
    const hs = $('.hello-say'), word = $('.hs-word'), tag = $('.hs-lang');
    let i = 0, busy = false, timer = 0, onScreen = false, hover = false;
    const set = (k) => { const [t, lang, code] = GREET[k]; word.textContent = t; word.lang = code; word.dir = code === 'ar' ? 'rtl' : 'ltr'; tag.textContent = lang; word.style.scale = '1'; const room = hs.clientWidth; if (room && word.scrollWidth > room) word.style.scale = (room / word.scrollWidth).toFixed(3); };
    const next = () => {
      if (busy) return; busy = true; i = (i + 1) % GREET.length;
      if (reduced) { set(i); busy = false; return; }
      gsap.timeline({ onComplete: () => { busy = false; } })
        .to(word, { yPercent: -45, opacity: 0, rotationX: 70, duration: 0.22, ease: 'power2.in' }).add(() => set(i))
        .fromTo(word, { yPercent: 45, opacity: 0, rotationX: -70 }, { yPercent: 0, opacity: 1, rotationX: 0, duration: 0.42, ease: 'back.out(1.8)' })
        .fromTo(tag, { opacity: 0, x: -6 }, { opacity: 1, x: 0, duration: 0.3 }, '<');
    };
    const loop = () => { clearTimeout(timer); if (!onScreen || reduced) return; timer = setTimeout(() => { next(); loop(); }, hover ? 650 : 2000); };
    hs.addEventListener('click', () => { next(); loop(); });
    hs.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = true; next(); loop(); } });
    hs.addEventListener('pointerleave', () => { hover = false; loop(); });
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; loop(); }, { threshold: 0.3 }).observe(hs);
  })();
  $$('.hello-copy p:not(.lead)').forEach(p => {
    let html = p.innerHTML; KEYWORDS.forEach(k => { html = html.replace(k, `<span class="kw">${k}</span>`); }); p.innerHTML = html;
    const kws = $$('.kw', p); let timers = [];
    p.addEventListener('pointerenter', () => { timers.forEach(clearTimeout); timers = kws.map((k, i) => setTimeout(() => k.classList.add('on'), reduced ? 0 : i * 60)); });
    p.addEventListener('pointerleave', () => { timers.forEach(clearTimeout); kws.forEach(k => k.classList.remove('on')); });
  });
  const tiles = $$('.tile');
  ScrollTrigger.create({ trigger: '.skills', start: 'top 85%', once: true, onEnter: () => tiles.forEach((t, i) => setTimeout(() => t.classList.add('in'), Math.floor(i / 4) * 220 + (i % 4) * 40)) });
  if (fine && !reduced) tiles.forEach(t => {
    const b = $('b', t);
    t.addEventListener('pointermove', (e) => { const r = t.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5; gsap.to(b, { rotateY: nx * 40, rotateX: -ny * 40, z: 26, scale: 1.08, transformPerspective: 400, duration: 0.35, ease: 'power2.out', overwrite: 'auto' }); });
    t.addEventListener('pointerleave', () => gsap.to(b, { rotateY: 0, rotateX: 0, z: 0, scale: 1, duration: 0.7, ease: 'elastic.out(1,0.5)', overwrite: 'auto' }));
  });
  const ruler = $('.table-ruler');
  const marks = () => { ruler.textContent = ''; for (let i = 0, n = Math.ceil(ruler.clientWidth / 120); i <= n; i++) { const s = document.createElement('span'); s.style.left = (i * 120) + 'px'; s.textContent = tc(i * 5); ruler.appendChild(s); } };
  marks(); addEventListener('resize', marks);
  if ($('.slate')) ScrollTrigger.create({ trigger: '.slate', start: 'top 78%', once: true, onEnter: () => setTimeout(() => $('.slate').classList.add('clapped'), 350) });
  $$('.stat b').forEach(b => {
    const end = +b.dataset.count, dec = +(b.dataset.dec || 0), pre = b.dataset.pre || '', suf = b.dataset.suf || '';
    const show = v => { b.innerHTML = pre + v.toFixed(dec) + (suf ? `<small>${suf}</small>` : ''); };
    ScrollTrigger.create({ trigger: b, start: 'top 90%', once: true, onEnter: () => {
      if (reduced) { show(end); return; }
      const o = { v: +(b.dataset.from || 0) }; gsap.to(o, { v: end, duration: 1.4, ease: 'power2.out', onUpdate: () => show(o.v) });
    } });
  });

  /* ---------- band: the name rides a travelling wave behind the keyframe ---------- */
  (() => {
    if (!$('.marquee-name')) return;
    const band = $('.marquee-name'), track = $('.marquee-track', band);
    $$('.marquee-item', band).forEach(it => { const txt = it.textContent; it.textContent = ''; for (const c of txt) { const s = document.createElement('span'); s.className = 'mch'; s.textContent = c; it.appendChild(s); } });
    const chs = $$('.mch', band), LOOP = 16;
    let offs = [], ws = [], amp = 0, loopW = 1, pos = 0, last = 0, onScreen = true;
    const measure = () => {
      amp = parseFloat(getComputedStyle(band).fontSize) * 0.16;
      const fromTrack = (c) => { let x = 0, n = c; while (n && n !== track) { x += n.offsetLeft; n = n.offsetParent; } return x; };
      offs = chs.map(fromTrack); ws = chs.map(c => c.offsetWidth); loopW = track.scrollWidth / 2 || 1;
    };
    const wave = () => {
      const now = performance.now(), dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
      if (!onScreen) return;
      if (!reduced) pos = (pos + dt * loopW / LOOP) % loopW;
      const W = band.clientWidth || 1, tx = -pos, k = Math.PI * 2 * 1.25 / W, ph = now / 1000 * 0.9;
      track.style.transform = `translate3d(${tx.toFixed(2)}px,0,0)`;
      for (let n = 0; n < chs.length; n++) {
        const x = offs[n] + ws[n] / 2 + tx; if (x < -ws[n] * 2 || x > W + ws[n] * 2) continue;
        const y = amp * Math.sin(x * k + ph), rot = Math.atan(amp * k * Math.cos(x * k + ph)) * 180 / Math.PI;
        chs[n].style.transform = `translateY(${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg)`;
      }
    };
    measure(); document.fonts && document.fonts.ready.then(() => { measure(); wave(); });
    addEventListener('resize', () => { measure(); wave(); }); addEventListener('load', measure);
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; last = 0; }).observe(band);
    reduced ? wave() : gsap.ticker.add(wave);
    if (!reduced) gsap.to('.band-key', { rotation: '+=8', yoyo: true, repeat: -1, duration: 3.2, ease: 'sine.inOut' });
  })();

  /* ---------- hero: the editing monitor ---------- */
  (() => {
    if (!$('#hero')) return;
    const hero = $('#hero'), ed = $('.editor'), tracks = $('.ed-tracks'), rul = $('.ed-ruler');
    const names = ['BeastLife', 'Arc8', 'Fenvio', 'David', 'Cafely', 'Laundrin’', 'ClickUp', 'White Lotus', 'Homversity', 'Dot & Key', 'Master App', 'Joyride'];
    let seed = 11; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const lane = (name, cls, o = {}) => {
      const row = document.createElement('div'); row.className = 'ed-track'; row.dataset.name = name;
      let x = o.start || 0, k = o.offset || 0;
      while (x < 100) {
        const w = Math.min(100 - x, (o.min || 5) + rnd() * (o.span || 9));
        const c = document.createElement('span'); c.className = 'ed-clip ' + cls; c.style.left = x + '%'; c.style.width = (w - 0.3) + '%';
        if (cls === 'a') { let d = 'M0 12'; for (let i = 0; i <= 40; i++) { const a = 2 + rnd() * 9; d += ` L${i * 2.5} ${12 - a} L${i * 2.5 + 1.2} ${12 + a}`; } c.innerHTML = `<svg viewBox="0 0 100 24" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="rgba(226,255,170,.8)" stroke-width=".8"/></svg>`; }
        else { const i = k++ % names.length; c.innerHTML = (o.thumbs && SHORT[i] ? `<img src="${esc(poster(SHORT[i]))}" alt="" loading="lazy">` : '') + esc(names[i]); }
        row.appendChild(c); x += w + (o.gap ? rnd() * o.gap : 0);
      }
      tracks.appendChild(row);
    };
    lane('V3', 'fx', { start: 6, min: 4, span: 6, gap: 14, offset: 5 }); lane('V2', 'v2', { start: 2, min: 6, span: 8, gap: 6, offset: 3 });
    lane('V1', 'v', { min: 7, span: 6, thumbs: true }); lane('A1', 'a', { min: 14, span: 18 }); lane('A2', 'a', { min: 30, span: 40 });
    const DUR = 45; for (let i = 0; i <= 4; i++) { const m = document.createElement('span'); m.style.left = (i * 25) + '%'; m.textContent = smpte(DUR * i / 4).slice(3, 8); rul.appendChild(m); }
    const imgs = $$('.ed-video img', ed), bg = $('.ed-bg', ed), nameEl = $('.ed-name', ed), tcEl = $('.ed-tc', ed), head = $('.ed-head', ed), btnPlay = $('.ed-play', ed);
    let n = -1, flip = 0, t = 0, last = 0, onScreen = false, paused = false, lastShot = -1;
    const show = (k) => { n = (k + SHORT.length) % SHORT.length; const p = SHORT[n], a = imgs[flip], b = imgs[1 - flip]; b.src = poster(p); b.classList.add('on'); a.classList.remove('on'); flip = 1 - flip; bg.style.backgroundImage = `url("${poster(p)}")`; nameEl.textContent = p.t; };
    show(0);
    const paint = () => {
      const now = performance.now(), dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
      if (!onScreen || paused || reduced) return;
      t = (t + dt) % DUR; tcEl.textContent = smpte(t); head.style.setProperty('--x', (t / DUR) * tracks.getBoundingClientRect().width + 'px');
      const shot = Math.floor(t / 2.5); if (shot !== lastShot) { if (lastShot >= 0) show(n + 1); lastShot = shot; }
    };
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; last = 0; }, { rootMargin: '20% 0px' }).observe(hero);
    gsap.ticker.add(paint);
    btnPlay.addEventListener('click', () => { paused = !paused; btnPlay.textContent = paused ? '▶' : '❚❚'; btnPlay.setAttribute('aria-label', paused ? 'Play the selects' : 'Pause the selects'); });
    $('.ed-next', ed).addEventListener('click', () => show(n + 1));
    $('.ed-full', ed).addEventListener('click', () => openLightbox(SHORT[n]));
    $('.btn-reel').addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); openLightbox(SHORT[0]); });
  })();
  $$('.typed').forEach(el => {
    const text = el.dataset.type; let i = 0;
    if (reduced) { el.textContent = text; return; }
    ScrollTrigger.create({ trigger: el, start: 'top 95%', once: true, onEnter: () => { const tick = () => { el.textContent = text.slice(0, ++i); if (i < text.length) setTimeout(tick, 45 + Math.random() * 25); }; tick(); } });
  });

  /* ---------- waveform dividers ---------- */
  $$('.wv').forEach((w, wi) => {
    const n = +w.dataset.n || 90; let seed = 3 + wi * 17; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const base = Array.from({ length: n }, (_, i) => 0.18 + 0.82 * Math.pow(Math.abs(Math.sin(i * 0.23 + wi) * 0.6 + Math.sin(i * 0.071 + wi * 2) * 0.4), 1.2) * (0.55 + rnd() * 0.45));
    const bars = base.map(b => { const i = document.createElement('i'); i.style.setProperty('--s', b.toFixed(3)); w.appendChild(i); return i; });
    if (reduced) return;
    let on = false; new IntersectionObserver(([e]) => { on = e.isIntersecting; }, { rootMargin: '10% 0px' }).observe(w);
    setInterval(() => { if (!on || document.hidden) return; const t = performance.now() / 1000; bars.forEach((b, i) => b.style.setProperty('--s', Math.min(1, base[i] * (0.62 + 0.38 * Math.sin(t * 1.7 + i * 0.5) * Math.sin(t * 0.6 + i * 0.13) + Math.random() * 0.18)).toFixed(3))); }, 380);
  });

  /* ---------- wall + reviews: rows drift with the scroll and roll like a drum ---------- */
  if (!reduced && !isMobile() && rows.length) {
    rows.forEach(row => gsap.fromTo(row, { xPercent: row.dataset.dir < 0 ? 0 : -12 }, { xPercent: row.dataset.dir < 0 ? -16 : 4, ease: 'none', scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'bottom top', scrub: 0.6 } }));
    const drum = (el, a) => el && gsap.fromTo(el, { rotateX: a }, { rotateX: -a * 0.6, ease: 'none', transformPerspective: 2600, transformOrigin: '50% 50%', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    drum($('.wall-rows'), 5);
    rows.forEach(row => Draggable.create(row, { type: 'x', dragClickables: true, allowContextMenu: true,
      bounds: { minX: -Math.max(0, row.scrollWidth - innerWidth * 0.7), maxX: innerWidth * 0.2 },
      onDragStart() { row.classList.add('is-dragging'); }, onDragEnd() { row.classList.remove('is-dragging'); } }));
  }
  if (!reduced) {
    const rise = (el, a) => el && gsap.fromTo(el, { rotateX: a, transformOrigin: '50% 100%' }, { rotateX: 0, ease: 'none', transformPerspective: 1100, scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 58%', scrub: 0.6 } });
    rise($('.terminal'), 12); rise($('.tl'), 10);
    gsap.from($$('.sg'), { rotateX: -85, opacity: 0, transformOrigin: '50% 0%', transformPerspective: 800, duration: 0.9, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: '.skill-groups', start: 'top 88%', once: true } });
  }
  const tilt = (sel, max = 8) => {
    if (!fine || reduced) return;
    document.addEventListener('pointermove', (e) => { const el = e.target.closest?.(sel); if (!el) return; const r = el.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5; gsap.to(el, { rotateY: nx * max * 2, rotateX: -ny * max * 2, transformPerspective: 900, duration: 0.4, overwrite: 'auto' }); }, { passive: true });
    document.addEventListener('pointerout', (e) => { const el = e.target.closest?.(sel); if (el && !el.contains(e.relatedTarget)) gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.6, ease: 'power3.out' }); });
  };
  tilt('.screen'); tilt('.proof-card', 6); tilt('.letterbox', 3);

  /* ---------- process ---------- */
  const termCode = $('.term-body code');
  const typeTerminal = async () => {
    if (reduced) { termCode.innerHTML = TERM.join('\n'); return; }
    for (const html of TERM) {
      const tmp = document.createElement('div'); tmp.innerHTML = html; const plain = tmp.textContent; let shown = '';
      const line = document.createElement('span'); termCode.appendChild(line);
      for (let i = 0; i < plain.length; i++) { shown += plain[i]; line.textContent = shown; await new Promise(r => setTimeout(r, 18 + Math.random() * 26)); }
      line.innerHTML = html; termCode.appendChild(document.createTextNode('\n')); await new Promise(r => setTimeout(r, 240));
    }
  };
  if ($('.terminal')) ScrollTrigger.create({ trigger: '.terminal', start: 'top 75%', once: true, onEnter: typeTerminal });
  (() => {
    const pipe = $('.pipe'), nodes = $$('.node', pipe), rail = $('.pipe-rail'), read = $('.pipe-read');
    const no = $('.pr-no b'), title = $('.pr-title'), text = $('.pr-text'), tools = $('.pr-tools');
    let hover = null, pinned = null, scrolled = 0, shown = -1;
    const place = () => { if (shown < 0 || !rail.offsetWidth) return; const r = rail.getBoundingClientRect(), n = nodes[shown].getBoundingClientRect(); rail.style.setProperty('--x', Math.max(0, Math.min(r.width, n.left + n.width / 2 - r.left)).toFixed(1) + 'px'); };
    const show = () => {
      const i = hover !== null ? hover : pinned !== null ? pinned : scrolled; if (i === shown) return; shown = i;
      nodes.forEach((n, k) => n.classList.toggle('cur', k === i));
      const d = nodes[i].dataset; no.textContent = pad(i + 1); title.textContent = d.title; text.textContent = d.text; tools.textContent = '';
      d.tools.split('|').forEach(t => { const s = document.createElement('span'); s.textContent = t; tools.appendChild(s); });
      if (!reduced) [title, text, tools].forEach((el, k) => el.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 320, delay: k * 50, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
      place();
    };
    if (reduced) nodes.forEach(n => n.classList.add('on'));
    else ScrollTrigger.create({ trigger: '.pipeline', start: 'top 85%', end: 'bottom 35%', scrub: true, onUpdate: (s) => { const n = Math.round(s.progress * nodes.length); nodes.forEach((el, i) => el.classList.toggle('on', i < n)); const lastOn = Math.max(0, n - 1); if (lastOn !== scrolled) { scrolled = lastOn; pinned = null; show(); } } });
    nodes.forEach((n, i) => {
      n.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { hover = i; show(); } });
      n.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || reduced) return; const b = n.getBoundingClientRect(); n.style.setProperty('--mx', (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3)); n.style.setProperty('--my', (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3)); });
      n.addEventListener('pointerleave', () => { n.style.removeProperty('--mx'); n.style.removeProperty('--my'); });
      n.addEventListener('click', () => { pinned = i; show(); });
      n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pinned = i; show(); } else if (e.key === 'ArrowRight' && nodes[i + 1]) nodes[i + 1].focus(); else if (e.key === 'ArrowLeft' && nodes[i - 1]) nodes[i - 1].focus(); });
    });
    $('.pipeline').addEventListener('pointerleave', () => { if (hover !== null) { hover = null; show(); } });
    addEventListener('resize', place, { passive: true }); show();
  })();

  /* ---------- timeline index: the playhead is the page scroll, and it can be dragged ---------- */
  (() => {
    if (!$('.tl')) return;
    const path = $('.wave path'); let d = 'M0 20', seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let x = 0; x <= 1000; x += 4) { const a = 4 + rnd() * 15 * (0.6 + 0.4 * Math.sin(x / 60)); d += ` L${x} ${20 - a} L${x + 2} ${20 + a}`; }
    path.setAttribute('d', d);
    const tl = $('.tl'), ph = $('.playhead'), clips = $$('.clip'), laneEl = $('.tl-lane');
    const bounds = () => { const t = tl.getBoundingClientRect(), l = laneEl.getBoundingClientRect(); return { x0: l.left - t.left, w: l.width, abs: l.left }; };
    let dragging = false;
    const place = (p) => { const b = bounds(); gsap.set(ph, { x: b.x0 + p * b.w - 60 }); ph.setAttribute('aria-valuenow', Math.round(p * 100)); const abs = b.abs + p * b.w; clips.forEach(c => { const r = c.getBoundingClientRect(); c.classList.toggle('lit', abs >= r.left && abs <= r.right); }); };
    const max = () => document.documentElement.scrollHeight - innerHeight;
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => { if (!dragging) place(max() > 0 ? scrollY / max() : 0); } });
    place(0);
    if (!isMobile()) Draggable.create(ph, { type: 'x', bounds: tl, cursor: 'ew-resize', onPress() { dragging = true; },
      onDrag() { const b = bounds(), p = gsap.utils.clamp(0, 1, (this.x + 60 - b.x0) / b.w); lenis ? lenis.scrollTo(p * max(), { immediate: true }) : scrollTo(0, p * max()); place(p); },
      onRelease() { dragging = false; } });
    ph.addEventListener('keydown', (e) => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const step = (e.key === 'ArrowRight' ? 1 : -1) * max() * 0.04; lenis ? lenis.scrollTo(scrollY + step) : scrollBy(0, step); });
  })();
  $$('.logo-track').forEach(t => { t.addEventListener('pointerenter', () => { t.style.animationDuration = '20s'; }); t.addEventListener('pointerleave', () => { t.style.animationDuration = ''; }); });

  /* ---------- scene 2: the razor passes and uncovers the line ---------- */
  (() => {
    if (!$('#handover')) return;
    const sec = $('#handover'), pin = $('.scene-pin', sec), head = $('.scene-head', sec), DUR = 10;
    const set = (p) => {
      const W = pin.clientWidth, hx = -40 + ease(p) * (W + 80), hr = head.getBoundingClientRect(), pr = pin.getBoundingClientRect();
      pin.style.setProperty('--hx', hx.toFixed(1) + 'px');
      head.style.setProperty('--rv', gsap.utils.clamp(-10, 112, (pr.left + hx - hr.left) / (hr.width || 1) * 100).toFixed(1) + '%');
      $('.tc-cur', sec).textContent = tc(p * DUR);
    };
    if (reduced) { head.style.setProperty('--rv', '112%'); return; }
    set(0);
    ScrollTrigger.create({ trigger: sec, start: 'top top', end: isMobile() ? '+=90%' : '+=170%', pin: pin, scrub: 0.6, refreshPriority: 1, onUpdate: (s) => set(s.progress), onRefresh: (s) => set(s.progress) });
  })();

  /* ---------- contact ---------- */
  (() => {
    const tape = $('.tape'), stub = $('.tape-stub'), box = $('.qr');
    const makeQR = () => { if (typeof qrcode !== 'function') return; const q = qrcode(0, 'M'); q.addData(stub.href); q.make(); box.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true }); const svg = $('svg', box); if (svg) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', 'QR code linking to the resume'); } }
    new IntersectionObserver((es, io) => { if (!es[0].isIntersecting) return; io.disconnect(); const sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js'; sc.onload = makeQR; document.head.appendChild(sc); }, { rootMargin: '100% 0px' }).observe(tape);
    const eject = () => { if (tape.classList.contains('ejected')) return; tape.classList.add('ejected'); setTimeout(() => tape.classList.remove('ejected'), 2600); };
    stub.addEventListener('click', eject);
    if (fine && !reduced) {
      const c = $('#contact');
      c.addEventListener('pointermove', (e) => { const r = tape.getBoundingClientRect(), nx = (e.clientX - (r.left + r.width / 2)) / innerWidth, ny = (e.clientY - (r.top + r.height / 2)) / innerHeight; gsap.to(tape, { rotateY: nx * 14, rotateX: -ny * 10, rotation: -2 + nx * 2, transformPerspective: 1000, duration: 0.5, overwrite: 'auto' }); });
      c.addEventListener('pointerleave', () => gsap.to(tape, { rotateY: 0, rotateX: 0, rotation: -2, duration: 0.8, ease: 'power3.out' }));
    }
  })();

  /* ---------- polish: progress, dock, reveals, headline rises ---------- */
  const bar = $('.progress i'), dock = $('.dock'), pill = $('.dock-pill'), links = $$('a', dock), secs = links.map(a => $(a.getAttribute('href'))), scenes = $$('.scene'), heroEl = $('#hero');
  const fab = $('.fab'), contactEl = $('#contact');
  let lastY = scrollY, idle = 0, active = -2, queued = false, rescue = () => {};
  const movePill = () => { const a = links[active]; if (!a) { pill.style.opacity = 0; return; } pill.style.opacity = 1; pill.style.width = a.offsetWidth + 'px'; pill.style.translate = a.offsetLeft + 'px 0'; if (dock.scrollWidth > dock.clientWidth + 2) dock.scrollTo({ left: a.offsetLeft - (dock.clientWidth - a.offsetWidth) / 2, behavior: reduced ? 'auto' : 'smooth' }); };
  const setActive = (i) => { if (i === active) return; active = i; links.forEach((a, k) => a.classList.toggle('is-active', k === i)); movePill(); };
  const blocked = () => {
    if (scrollY < innerHeight * 0.6 + (window.__introPin || 0)) return true;
    if (innerWidth <= 900) { if (scrollY > document.documentElement.scrollHeight - innerHeight - 70) return true; const hr = heroEl && heroEl.getBoundingClientRect(); if (hr && hr.top < innerHeight * 0.5 && hr.bottom > innerHeight * 0.75) return true; }
    const mid = innerHeight * 0.5; return scenes.some(s => { const r = s.getBoundingClientRect(); return r.top < mid && r.bottom > mid; });
  };
  const showDock = () => dock.classList.remove('is-hidden'), hideDock = () => !dock.contains(document.activeElement) && dock.classList.add('is-hidden');
  const update = () => {
    queued = false; const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.scale = (max > 0 ? clamp01(y / max) : 0).toFixed(4) + ' 1';
    let c = -1; const line = innerHeight * 0.45; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top <= line) c = i; }); setActive(c);
    if (blocked() || y > lastY + 4) hideDock(); else if (y < lastY - 4) showDock();
    if (fab) { const ct = contactEl.getBoundingClientRect().top; fab.classList.toggle('is-hidden', y < (window.__introPin || 0) * 0.9 || ct < innerHeight * 0.75); }
    lastY = y; clearTimeout(idle); idle = setTimeout(() => { if (!blocked()) showDock(); rescue(); }, 650);
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener('resize', () => { movePill(); update(); }); dock.addEventListener('focusin', showDock);
  document.fonts && document.fonts.ready.then(movePill); update();

  const typeEls = $$('.label, .h-big:not(.hello-say), .h-mid, .contact-head, .scene-head span, .folio-big, .slate-big, .stat b');
  if (!reduced) {
    typeEls.forEach(split);
    const ITEMS = ['.hello-copy > :not(h2)', '.hello-side > :not(h2)', '.slate', '.table-props > *', '.sec-head > .hand-note', '.wall-row .screen', '.terminal', '.pipe-label', '.pipeline .node', '.proof .proof-card', '.letterbox', '.triptych', '.cinema-brief', '.cinema .hand-note', '.filmstrip', '.cinema-list > li', '.timeline-sec .tl', '.brands-label', '.logo-row', '.ew-row .ew', '.tape', '.contact-btns .btn'].join(',');
    const GROUPS = '.hello-copy, .hello-side, .table-props, .wall-row, .pipeline, .proof, .cinema-list, .ew-drum, .contact-btns';
    const done = new WeakSet(), members = new Map();
    const play = (el, i) => { el.classList.remove('rv-wait'); el.animate([{ opacity: 0, translate: '0 28px' }, {}], { duration: 760, delay: Math.min(i, 7) * 70, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }); };
    const io = new IntersectionObserver((es) => es.forEach(e => { if (!e.isIntersecting) return; const g = e.target; io.unobserve(g); done.add(g); (members.get(g) || []).forEach(play); members.delete(g); }), { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$(ITEMS).forEach(el => { const g = el.closest(GROUPS) || el; el.classList.add('rv-wait'); if (!members.has(g)) { members.set(g, []); io.observe(g); } members.get(g).push(el); });
    const onScreen = (el) => { const b = el.getBoundingClientRect(); return b.bottom > 0 && b.top < innerHeight && b.right > 0 && b.left < innerWidth; };
    const heads = $$('.sec-head').filter(x => $('.label', x));
    const playHead = (hd) => { if (!hd.classList.contains('sh-wait')) return; hd.classList.remove('sh-wait'); $$('.label .ch', hd).forEach((c, i) => c.animate([{ translate: '0 115%' }, {}], { duration: 950, delay: 140 + Math.min(i, 30) * 26, easing: EASE, fill: 'backwards' })); };
    const headIO = new IntersectionObserver((es) => es.forEach(e => { if (e.isIntersecting) { headIO.unobserve(e.target); playHead(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.25 });
    heads.forEach(hd => { hd.classList.add('sh-wait'); headIO.observe(hd); });
    const risers = $$('.h-big:not(.hello-say), .h-mid, .contact-head, .folio-big, .slate-big');
    const riseIO = new IntersectionObserver((es) => es.forEach(e => { if (!e.isIntersecting) return; const x = e.target; riseIO.unobserve(x); x.classList.remove('rise-wait'); $$('.ch', x).forEach((c, i) => c.animate([{ opacity: 0, translate: '0 .55em' }, {}], { duration: 820, delay: Math.min(i, 26) * 30, easing: EASE, fill: 'backwards' })); }), { rootMargin: '0px 0px -6% 0px', threshold: 0.2 });
    risers.forEach(x => { x.classList.add('rise-wait'); riseIO.observe(x); });
    rescue = () => {
      members.forEach((arr, g) => { if (onScreen(g)) { io.unobserve(g); done.add(g); arr.forEach(play); members.delete(g); } });
      heads.forEach(hd => { if (hd.classList.contains('sh-wait') && onScreen(hd)) playHead(hd); });
      risers.forEach(x => { if (x.classList.contains('rise-wait') && onScreen(x)) x.classList.remove('rise-wait'); });
    };
    /* letters lean away from the pointer */
    if (fine) {
      let mx = -999, my = -999, act = [], moved = false;
      addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; moved = true; }, { passive: true });
      const HOST = '.label, .h-big, .h-mid, .scene-head, .folio-big, .slate-big, .stat';
      gsap.ticker.add(() => {
        if (mx < -100 || (!moved && !act.length)) return; moved = false;
        const near = document.elementFromPoint(mx, my), host = near && near.closest && near.closest(HOST), now = new Set();
        (host ? $$('.ch', host) : []).forEach(c => { const r = c.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - mx, r.top + r.height / 2 - my); if (d < 90) { now.add(c); const k = 1 - d / 90; gsap.to(c, { y: -8 * k, rotation: (c.textContent.charCodeAt(0) % 2 ? 6 : -6) * k, duration: 0.25, overwrite: 'auto' }); c.classList.add('flash'); } });
        act.forEach(c => { if (!now.has(c)) { gsap.to(c, { y: 0, rotation: 0, duration: 0.6, ease: 'elastic.out(1,0.45)', overwrite: 'auto' }); c.classList.remove('flash'); } });
        act = [...now];
      });
    }
  }
  /* contact headline: a light travels along the handwriting (or follows the pointer) */
  (() => {
    const head = $('.contact-head'); if (reduced) return;
    let chs = [], pts = [], W = 1, H = 1, seen = false, pointer = null, lastMove = 0, t0 = performance.now(), raf = 0;
    const measure = () => { chs = $$('.ch', head).filter(c => !c.closest('.dot')); const r = head.getBoundingClientRect(); W = r.width || 1; H = r.height || 1; pts = chs.map(c => { const b = c.getBoundingClientRect(); return [b.left + b.width / 2 - r.left, b.top + b.height / 2 - r.top]; }); chs.forEach((c, i) => c.style.setProperty('--p', clamp01(pts[i][0] / W).toFixed(3))); };
    const light = (x, y, R, power) => chs.forEach((c, i) => { const d = Math.hypot(pts[i][0] - x, (pts[i][1] - y) * 1.15), k = Math.pow(Math.max(0, 1 - d / R), 1.6) * power; c.style.setProperty('--k', k.toFixed(3)); c.style.setProperty('--k2', Math.max(0, k * 2 - 1).toFixed(3)); });
    const tick = (now) => {
      raf = seen ? requestAnimationFrame(tick) : 0; if (!chs.length) return;
      if (pointer && now - lastMove < 1600) { light(pointer[0], pointer[1], W * 0.2, 1); return; }
      const T = 5200, u = ((now - t0) % T) / T, run = Math.min(1, u / 0.72), e = ease(run);
      light(-W * 0.15 + e * W * 1.3, H * (0.5 + 0.22 * Math.sin(run * Math.PI * 2)), W * 0.24, u < 0.72 ? 0.8 : 0);
    };
    head.addEventListener('pointermove', (e) => { const r = head.getBoundingClientRect(); pointer = [e.clientX - r.left, e.clientY - r.top]; lastMove = performance.now(); }, { passive: true });
    head.addEventListener('pointerleave', () => { pointer = null; t0 = performance.now(); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf) { measure(); t0 = performance.now(); raf = requestAnimationFrame(tick); } }, { threshold: 0.15 }).observe(head);
    addEventListener('resize', measure); document.fonts && document.fonts.ready.then(measure);
  })();

  /* magnetic buttons (the fill grows from where the pointer came in), stickers can be flicked, tickers speed up */
  if (fine && !reduced) $$('.btn').forEach(b => {
    const xTo = gsap.quickTo(b, 'x', { duration: 0.4, ease: 'power3' }), yTo = gsap.quickTo(b, 'y', { duration: 0.4, ease: 'power3' });
    b.addEventListener('pointerenter', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--fx', ((e.clientX - r.left) / r.width * 100) + '%'); b.style.setProperty('--fy', ((e.clientY - r.top) / r.height * 100) + '%'); });
    b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2), k = Math.min(1, 60 / Math.max(Math.hypot(dx, dy), 1)); xTo(gsap.utils.clamp(-12, 12, dx * 0.25 * k)); yTo(gsap.utils.clamp(-12, 12, dy * 0.35 * k)); });
    b.addEventListener('pointerleave', () => { xTo(0); yTo(0); });
  });
  if (!reduced) {
    $$('.sticker').forEach(s => { if (s.closest('.screen')) return; Draggable.create(s, { type: 'x,y', onRelease() { gsap.to(s, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1,0.4)' }); } }); });
    $$('.ticker, .filmstrip, .contact-bg').forEach(t => { const anims = () => t.getAnimations({ subtree: true }); t.addEventListener('pointerenter', () => anims().forEach(a => a.updatePlaybackRate(2))); t.addEventListener('pointerleave', () => anims().forEach(a => a.updatePlaybackRate(1))); });
  }

  ScrollTrigger.sort(); ScrollTrigger.refresh();
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();

/* showreel: autoplays when it scrolls into view. Sound is on whenever the browser
   allows it (the visitor has clicked/tapped the site); otherwise it plays muted with a
   "Tap for sound" button. Pauses when scrolled away. */
(() => {
  const figs = [...document.querySelectorAll('figure.story-reel')];
  figs.forEach(fig => {
    const v = fig.querySelector('video'), b = fig.querySelector('.sr-play');
    if (!v || !b) return;
    v.preload = 'metadata';
    const snd = document.createElement('button');
    snd.type = 'button'; snd.className = 'sr-sound mono'; snd.setAttribute('data-cursor', 'play');
    snd.innerHTML = '<span aria-hidden="true">🔊</span> Tap for sound';
    fig.querySelector('.sr-frame').appendChild(snd);
    const playing = () => { fig.classList.add('playing'); fig.classList.toggle('muted', v.muted); v.controls = !v.muted; };
    const withSound = (restart) => { if (restart) v.currentTime = 0; v.muted = false; return v.play().then(playing); };
    const tryPlay = () => withSound(false).catch(() => { v.muted = true; return v.play().then(playing).catch(() => {}); });
    b.addEventListener('click', () => { figs.forEach(o => { const ov = o.querySelector('video'); if (ov && ov !== v) ov.pause(); }); withSound(v.muted && v.currentTime > 0.5).catch(() => {}); });
    snd.addEventListener('click', () => withSound(true).catch(() => {}));
    v.addEventListener('volumechange', () => { fig.classList.toggle('muted', v.muted); if (!v.muted) v.controls = true; });
    v.addEventListener('play', playing);
    v.addEventListener('ended', () => { fig.classList.remove('playing', 'muted'); v.controls = false; v.currentTime = 0; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(e => {
        if (e.isIntersecting && e.intersectionRatio >= 0.55) { if (v.paused && !v.ended) tryPlay(); }
        else if (!e.isIntersecting || e.intersectionRatio < 0.2) { if (!v.paused) v.pause(); }
      }), {threshold: [0, 0.2, 0.55]}).observe(fig);
    }
  });
  // the browser allows sound after the visitor's first click/tap/key anywhere: switch it on by itself
  const unlock = () => {
    ['pointerdown', 'touchend', 'keydown'].forEach(t => removeEventListener(t, unlock, true));
    figs.forEach(fig => {
      const v = fig.querySelector('video');
      if (!v) return;
      const r = fig.getBoundingClientRect(), visible = r.bottom > 0 && r.top < innerHeight;
      if (v.muted) { v.muted = false; if (v.paused && visible) v.play().catch(() => {}); }
      else if (v.paused && visible && !v.ended) v.play().catch(() => {});
    });
  };
  ['pointerdown', 'touchend', 'keydown'].forEach(t => addEventListener(t, unlock, true));
  document.querySelectorAll('[data-story-jump]').forEach(a => a.addEventListener('click', e => {
    const fig = document.querySelector(a.getAttribute('href'));
    if (!fig) return;
    e.preventDefault();
    const v = fig.querySelector('video');
    if (v) { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); }  // the click itself allows sound
    if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(fig, { offset: -Math.max(80, (innerHeight - fig.offsetHeight) / 2) }); else fig.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }));
})();
