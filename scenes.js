/* Niraj Sharma — portfolio · scenes.js
   Two scroll-driven 3D scenes (three.js):
   1. #ribbon — a ribbon of video frames spirals around the viewer, then six land in a row you can click
   2. #tunnel — a curved hall lined with every cut; the scroll walks you through it
   Both read one number each (scroll progress 0..1), so scrolling back reverses them exactly. */
import * as THREE from 'three';

const $ = id => document.getElementById(id);
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const out = t => 1 - (1 - t) ** 3;
const span = (p, a, b) => clamp((p - a) / (b - a));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const DPR = () => Math.min(devicePixelRatio || 1, coarse ? 1.5 : 2);

const PROJ = window.PROJ || [];
const HERO_ID = 'PzYT1kpQOms';
const poster = p => `assets/images/hi/${p.y}.jpg`;
const SHORT = [PROJ.find(p => p.y === HERO_ID), ...PROJ.filter(p => !p.lf && p.y !== HERO_ID)].filter(Boolean);
const open = p => { if (p && window.__openProject) window.__openProject(p.y); };
/* the strongest short-form cuts; shuffled once per page load so the ribbon board and the tunnel never repeat each other */
const pick = ids => { const a = ids.map(id => PROJ.find(p => p.y === id)).filter(Boolean); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// the six featured cuts are always six different brands (one BeastLife); the rest of the pool follows
const BEST = [...pick(['PzYT1kpQOms', 'CqfDNE7-k-U', 'FlMux8C-Rls', '2dxQdMYQ0Xo', 'hankang-audible', 'bl-bali-protein']), ...pick(['ai-05', '_-4noehZq8I', 'hJQpDCiOeAE', 'ai-03', '3CpnoEG3v5w', 'xGTHW280XRo', '6DgyP7P9r6Y', 'ai-08', 'ai-09', 'kencos-pocket', 'whiteline-stock', 'oRjEKVOdTRk', '1C8wSecJ2Gg'])];
/* every card can play its own silent loop (media/<id>-loop.mp4, made by tools/make-media.sh) */
const loopVideo = (p, onFirstFrame) => {
  const v = document.createElement('video');
  v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
  v.preload = 'none'; v.src = `media/${p.y}-loop.mp4`;
  let first = true; v.addEventListener('playing', () => { if (!first) return; first = false; const t = new THREE.VideoTexture(v); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; onFirstFrame(t, v.videoWidth / v.videoHeight); });
  return v;
};
const want = (v, on) => { if (on && !reduced) { if (v.paused) v.play().catch(() => {}); } else if (!v.paused) v.pause(); };
const loadImg = (src) => new Promise(res => { const im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async'; im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
const progressOf = (track) => { const r = track.getBoundingClientRect(), room = r.height - innerHeight; return room > 0 ? clamp(-r.top / room) : 0; };
const watch = (el, margin = '25% 0px') => { const s = { on: false }; new IntersectionObserver(([e]) => { s.on = e.isIntersecting; }, { rootMargin: margin }).observe(el); return s; };
let webgl = true; try { const c = document.createElement('canvas'); webgl = !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { webgl = false; }
if (!webgl || !PROJ.length) document.documentElement.classList.add('no-3d');

/* =====================================================================================
   1. THE RIBBON
   ===================================================================================== */
function ribbon() {
  const stage = $('rbStage'), track = $('rbTrack'), canvas = $('rbGl');
  if (!stage) return;
  // a fresh shuffle of the strongest cuts on every visit; the first six are the ones that land on the board
  const WORK = BEST.slice(0, 12);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setClearColor(0, 0); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene(), FOV = 35, camera = new THREE.PerspectiveCamera(FOV, 1, .1, 100);

  /* the rail: a shallow arc close to the camera, then long runs far behind it */
  let path, PATH_L = 1; const SAMPLES = 1200, pathP = [], pathT = [], PH0 = -1.5, PH1 = Math.PI * 2 + 1.35;
  const buildPath = () => {
    const pts = [];
    for (let i = 0; i <= 160; i++) {
      const t = i / 160, ph = mix(PH0, PH1, t), cs = Math.cos(ph), u = 2 * t - 1;
      const depth = cs > 0 ? 7.6 + 16.4 * cs ** .9 : 7.6 + 2.2 * cs;
      const edge = .84 + .5 * span(.14 - t, 0, .14) + .8 * span(t, .84, 1);
      pts.push(new THREE.Vector3(edge * Math.sin(ph) * depth * .561, .5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * .63, -depth));
    }
    path = new THREE.CatmullRomCurve3(pts, false, 'centripetal'); path.arcLengthDivisions = 1500;
    PATH_L = path.getLength(); pathP.length = pathT.length = 0;
    for (let i = 0; i <= SAMPLES; i++) { const u = i / SAMPLES; pathP.push(path.getPointAt(u)); pathT.push(path.getTangentAt(u)); }
  };
  const at = (s, op, ot) => { const f = clamp(s / PATH_L) * SAMPLES, i = Math.min(SAMPLES - 1, Math.floor(f)), k = f - i; op.lerpVectors(pathP[i], pathP[i + 1], k); ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize(); };

  /* cards: upright 9:16 frames, since this is a reel editor's ribbon */
  const CARD_W = 1.02, CARD_H = 1.81, GAP = .05, STEP = CARD_W + GAP, NX = 16, NY = 3;
  const vs = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
  const fs = `uniform sampler2D map;uniform vec2 cover;uniform float aspect,ready,radius,lit;uniform vec3 tint;varying vec2 vUv;
  void main(){
    vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
    float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
    float px=fwidth(d),a=1.-smoothstep(-px,px,d);
    if(a<.01)discard;
    vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
    vec3 c=mix(vec3(.11,.07,.16),texture2D(map,(uv-.5)*cover+.5).rgb,ready);
    float edge=smoothstep(-.016-px,-.016,d);
    c=mix(c,tint,edge*(.18+lit*.82));
    gl_FragColor=vec4(c*(1.+lit*.12),a);
  }`;
  const cards = WORK.map((proj, i) => {
    const tex = new THREE.Texture(); tex.colorSpace = THREE.NoColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
    const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
    const mat = new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, transparent: true, side: THREE.DoubleSide,
      uniforms: { map: { value: tex }, cover: { value: new THREE.Vector2(1, 1) }, aspect: { value: CARD_W / CARD_H }, ready: { value: 0 }, radius: { value: .03 }, lit: { value: 0 }, tint: { value: new THREE.Color('#C6F36B') } } });
    const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; scene.add(mesh);
    const fit = (va) => { const ca = CARD_W / CARD_H; mat.uniforms.cover.value.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca); };
    loadImg(poster(proj)).then(im => { if (!im || mat.uniforms.map.value !== tex) return; tex.image = im; tex.needsUpdate = true; fit(im.naturalWidth / im.naturalHeight); mat.uniforms.ready.value = 1; dirty = true; });
    const vid = loopVideo(proj, (vt, va) => { mat.uniforms.map.value = vt; fit(va); mat.uniforms.ready.value = 1; dirty = true; });
    return { i, proj, geo, mat, mesh, vid, rect: null };
  });

  const GZ = 8; let W = 1, H = 1, asp = 1, cols = 6, rows = 1, tanH = .3153, dirty = true;
  const resize = () => {
    W = stage.clientWidth; H = stage.clientHeight; asp = W / H;
    renderer.setPixelRatio(DPR()); renderer.setSize(W, H, false);
    camera.aspect = asp; camera.fov = asp < 16 / 9 ? Math.atan(.561 / asp) * 360 / Math.PI : FOV; camera.updateProjectionMatrix();
    tanH = Math.tan(camera.fov * Math.PI / 360);
    cols = asp < .9 ? 3 : 6; rows = asp < .9 ? 2 : 1; dirty = true;
  };
  addEventListener('resize', resize); new ResizeObserver(resize).observe(stage); resize(); buildPath();
  const grid = (i) => {
    const vh = 2 * GZ * tanH, vw = vh * asp, gw = vw * (cols === 6 ? .86 : .88), gap = gw * .017;
    const cw = (gw - gap * (cols - 1)) / cols, ch = cw / (CARD_W / CARD_H), gh = ch * rows + gap * 1.6 * (rows - 1);
    const c = i % cols, r = Math.floor(i / cols);
    return { x: -gw / 2 + cw / 2 + c * (cw + gap), y: gh / 2 - ch / 2 - r * (ch + gap * 1.6), w: cw, h: ch, vw, vh, c, r, gh };
  };

  const op = new THREE.Vector3(), ot = new THREE.Vector3(), up = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), vp = new THREE.Vector3();
  const poseRibbon = (c, head) => {
    const pos = c.geo.attributes.position, centre = head - c.i * STEP;
    for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
      const k = iy * (NX + 1) + ix, lu = ix / NX - .5, lv = .5 - iy / NY;
      at(centre + lu * CARD_W, op, ot);
      up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
      vp.copy(op).addScaledVector(up, lv * CARD_H); pos.setXYZ(k, vp.x, vp.y, vp.z);
    }
    pos.needsUpdate = true;
  };
  const poseGrid = (c, q) => {
    const g = grid(c.i), pos = c.geo.attributes.position, mid = (cols - 1) / 2;
    const dx = (g.c - mid) * .5, dy = rows === 1 ? (g.c % 2 ? -1 : 1) : (g.r < rows / 2 ? 1 : -1);
    const ox = dx * g.vw * .4 * (1 - q), oy = dy * g.vh * .95 * (1 - q), tilt = (1 - q) * .3 * ((g.c - mid) / (mid || 1) || .4) * dy;
    const cs = Math.cos(tilt), sn = Math.sin(tilt);
    for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
      const k = iy * (NX + 1) + ix, x = (ix / NX - .5) * g.w, y = (.5 - iy / NY) * g.h;
      pos.setXYZ(k, g.x + ox + x * cs - y * sn, g.y + oy + x * sn + y * cs, -GZ - (1 - q) * .6 * Math.sin(ix / NX * Math.PI));
    }
    pos.needsUpdate = true; c.rect = g;
  };

  const l1 = $('rbL1'), l2 = $('rbL2'), cap = $('rbCap'), rule = $('rbRule'), landed = $('rbLanded'), nameEl = $('rbName');
  const RIB_A = .14, RIB_B = .63;
  let hover = null;
  const render = (pp) => {
    const rise = 1 - out(span(pp, 0, .12)), run = mix(-50, 76, span(pp, 0, .58));
    l1.style.transform = `translate3d(${run}vw,${rise * 9}vh,0)`; l2.style.transform = `translate3d(${-run}vw,${rise * 9}vh,0)`;
    cap.style.opacity = 1 - span(pp, .52, .57); cap.style.transform = `translate(-50%,calc(-50% + ${rise * 9}vh))`;
    const intro = 1 - span(pp, 0, .05); for (const id of ['rbHint', 'rbCross', 'rbGlow']) $(id).style.opacity = intro;
    const g0 = grid(0), below = 50 + (g0.gh / 2 / g0.vh) * 100 + 4;
    rule.style.top = below + '%'; rule.style.transform = `scaleX(${ease(span(pp, .72, .86))})`;
    landed.style.top = `calc(${below}% + 14px)`; landed.style.opacity = span(pp, .84, .92);
    const head = mix(0, PATH_L + cards.length * STEP, span(pp, RIB_A, RIB_B));
    for (const c of cards) {
      const s = head - c.i * STEP, end = PATH_L - CARD_W;
      if (s < end) { c.mesh.visible = s > CARD_W; c.rect = null; if (c.mesh.visible) poseRibbon(c, head); }
      else if (c.i < cols * rows) {
        const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (PATH_L + cards.length * STEP)), q = out(span(pp, st, st + .13));
        c.mesh.visible = q > .001; if (c.mesh.visible) poseGrid(c, q);
      } else { c.mesh.visible = false; c.rect = null; }
      c.mat.uniforms.lit.value += ((hover === c ? 1 : 0) - c.mat.uniforms.lit.value) * .2;
    }
    renderer.render(scene, camera);
  };

  /* hover names a landed card; a click plays it */
  const hit = (e) => {
    if (p < .86) return null; const b = stage.getBoundingClientRect(), nx = (e.clientX - b.left) / W - .5, ny = .5 - (e.clientY - b.top) / H; let h = null;
    for (const c of cards) { const g = c.rect; if (!g) continue; const x = nx * g.vw, y = ny * g.vh; if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) h = c; }
    return h;
  };
  stage.addEventListener('pointermove', e => {
    hover = hit(e); nameEl.style.opacity = hover ? 1 : 0; stage.dataset.cursor = hover ? 'play' : '';
    if (hover) { const b = stage.getBoundingClientRect(); nameEl.textContent = hover.proj.client; nameEl.style.transform = `translate(${e.clientX - b.left + 14}px,${e.clientY - b.top + 16}px)`; }
  });
  stage.addEventListener('pointerleave', () => { hover = null; nameEl.style.opacity = 0; });
  stage.addEventListener('click', e => { const h = hit(e); if (h) open(h.proj); });

  let target = 0, p = reduced ? 1 : 0, lastP = -1, playing = false; const vis = watch(track);
  const loop = () => {
    requestAnimationFrame(loop);
    if (!vis.on) { if (playing) { cards.forEach(c => want(c.vid, false)); playing = false; } return; }
    target = reduced ? 1 : progressOf(track); p += (target - p) * .09; if (Math.abs(target - p) < .00005) p = target;
    cards.forEach(c => want(c.vid, c.mesh.visible)); playing = cards.some(c => !c.vid.paused);
    const moving = playing || Math.abs(p - lastP) > .00002 || dirty || cards.some(c => Math.abs((hover === c ? 1 : 0) - c.mat.uniforms.lit.value) > .01);
    if (moving) { render(p); lastP = p; dirty = false; }
  };
  loop();
}

/* =====================================================================================
   2. THE TUNNEL
   ===================================================================================== */
function tunnel() {
  const stage = $('tnStage'), track = $('tnTrack'), canvas = $('tnGl');
  if (!stage) return;
  const BG = new THREE.Color('#150925');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setClearColor(BG, 1); renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(62, 1, .1, 140);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const curve = new THREE.CatmullRomCurve3([V(0, 0, 4), V(0, 0, -12), V(5, 1.2, -27), V(3, -1.6, -43), V(-6, .4, -57), V(-4, 2, -73), V(1, 0, -88), V(0, 0, -104)], false, 'centripetal');
  curve.arcLengthDivisions = 1200; const LEN = curve.getLength();
  const Y = V(0, 1, 0), T = V(), N = V(), B = V(), P = V(), rad = V(), circ = V();
  const frame = (u) => { curve.getPointAt(clamp(u), P); curve.getTangentAt(clamp(u), T); N.copy(Y).addScaledVector(T, -Y.dot(T)).normalize(); B.crossVectors(T, N).normalize(); };

  /* every picture goes into one atlas, so the whole hall is a single draw call */
  const items = [...PROJ.map(p => ({ src: poster(p), proj: p, label: p.client }))];
  const AC = 8, AR = Math.ceil(items.length / AC), CW = 256, CH = 320;
  const atlasCv = document.createElement('canvas'); atlasCv.width = AC * CW; atlasCv.height = AR * CH;
  const ax = atlasCv.getContext('2d'); ax.fillStyle = '#241338'; ax.fillRect(0, 0, atlasCv.width, atlasCv.height);
  const atlas = new THREE.CanvasTexture(atlasCv); atlas.colorSpace = THREE.NoColorSpace; atlas.minFilter = THREE.LinearFilter; atlas.magFilter = THREE.LinearFilter; atlas.generateMipmaps = false;
  let dirty = true;
  items.forEach((it, i) => loadImg(it.src).then(im => {
    if (!im) return; const cx = (i % AC) * CW, cy = Math.floor(i / AC) * CH, ia = im.naturalWidth / im.naturalHeight, ca = CW / CH;
    const sw = ia > ca ? im.naturalHeight * ca : im.naturalWidth, sh = ia > ca ? im.naturalHeight : im.naturalWidth / ca;
    ax.drawImage(im, (im.naturalWidth - sw) / 2, (im.naturalHeight - sh) / 2, sw, sh, cx, cy, CW, CH); atlas.needsUpdate = true; dirty = true;
  }));

  /* wall tiles: right wall, ceiling, left wall; the floor stays open */
  const R = 3.5, TW = 1.26, TH = 1.575, GAPA = .16, GAPC = .16, A0 = -.42, A1 = Math.PI + .42;
  const PER = Math.floor(R * (A1 - A0) / (TH + GAPC)), RINGS = Math.floor(LEN / (TW + GAPA)), COUNT = PER * RINGS;
  const geo = new THREE.PlaneGeometry(TW, TH);
  const aUv = new Float32Array(COUNT * 2), aId = new Float32Array(COUNT), tileItem = new Array(COUNT);
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: atlas }, cell: { value: new THREE.Vector2(1 / AC, 1 / AR) }, bg: { value: BG }, hover: { value: -1 }, mint: { value: new THREE.Color('#C6F36B') }, camPos: { value: V() } },
    vertexShader: `attribute vec2 aUv;attribute float aId;uniform vec3 camPos;varying vec2 vUv;varying vec2 vCell;varying float vId;varying float vDist;
      void main(){vUv=uv;vCell=aUv;vId=aId;vec4 wp=modelMatrix*instanceMatrix*vec4(position,1.);vDist=distance(wp.xyz,camPos);gl_Position=projectionMatrix*viewMatrix*wp;}`,
    fragmentShader: `uniform sampler2D map;uniform vec2 cell;uniform vec3 bg,mint;uniform float hover;varying vec2 vUv;varying vec2 vCell;varying float vId;varying float vDist;
      void main(){
        vec2 q=(abs(vUv-.5)-.5)*vec2(.8,1.)+.045;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.045;
        float px=fwidth(d),a=1.-smoothstep(-px,px,d);if(a<.01)discard;
        vec3 c=texture2D(map,vCell+vUv*cell).rgb;
        float h=1.-step(.5,abs(vId-hover));
        c=mix(c,mint,smoothstep(-.03-px,-.03,d)*h);
        c*=.78+h*.34;
        float fog=smoothstep(7.,46.,vDist);
        gl_FragColor=vec4(mix(c,bg,fog),1.);
      }`
  });
  const walls = new THREE.InstancedMesh(geo, mat, COUNT); walls.frustumCulled = false;
  const m4 = new THREE.Matrix4(), X = V(), Yx = V(), Z = V(), pos = V();
  for (let r = 0, n = 0; r < RINGS; r++) {
    frame((r + .5) * (TW + GAPA) / LEN);
    for (let k = 0; k < PER; k++, n++) {
      const th = A0 + (k + .5) / PER * (A1 - A0), cs = Math.cos(th), sn = Math.sin(th);
      rad.copy(B).multiplyScalar(cs).addScaledVector(N, sn); circ.copy(B).multiplyScalar(-sn).addScaledVector(N, cs);
      pos.copy(P).addScaledVector(rad, R); Z.copy(rad).negate();
      if (th > Math.PI / 2) { X.copy(T); Yx.copy(circ).negate(); } else { X.copy(T).negate(); Yx.copy(circ); }   // X x Y must point inward, at the viewer
      m4.makeBasis(X, Yx, Z).setPosition(pos); walls.setMatrixAt(n, m4);
      const id = (r * 5 + k * 7) % items.length; tileItem[n] = items[id]; aId[n] = n;
      aUv[n * 2] = (id % AC) / AC; aUv[n * 2 + 1] = 1 - (Math.floor(id / AC) + 1) / AR;
    }
  }
  geo.setAttribute('aUv', new THREE.InstancedBufferAttribute(aUv, 2)); geo.setAttribute('aId', new THREE.InstancedBufferAttribute(aId, 1));
  walls.instanceMatrix.needsUpdate = true; scene.add(walls);

  /* three featured cuts float in the hall; the caption panel names the one you are walking up to */
  const FEAT = [[.2, 1], [.43, -1], [.66, 1]].map(([u, side], i) => ({ proj: BEST[12 + i] || BEST[i], u, side })).filter(f => f.proj);
  FEAT.forEach(f => {
    const wide = !!f.proj.lf, w = wide ? 3.2 : 1.7, h = wide ? 1.8 : 3.02;
    const tex = new THREE.Texture(); tex.colorSpace = THREE.NoColorSpace; tex.minFilter = THREE.LinearFilter; tex.generateMipmaps = false;
    const fm = new THREE.ShaderMaterial({ transparent: true, uniforms: { map: { value: tex }, cover: { value: new THREE.Vector2(1, 1) }, asp: { value: w / h }, ready: { value: 0 }, coral: { value: new THREE.Color('#FF5C39') } },
      vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `uniform sampler2D map;uniform vec2 cover;uniform float asp,ready;uniform vec3 coral;varying vec2 vUv;
        void main(){vec2 q=(abs(vUv-.5)-.5)*vec2(asp,1.)+.04;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.04;float px=fwidth(d),a=1.-smoothstep(-px,px,d);if(a<.01)discard;
        vec3 c=mix(vec3(.14,.07,.22),texture2D(map,(vUv-.5)*cover+.5).rgb,ready);c=mix(c,coral,smoothstep(-.022-px,-.022,d));gl_FragColor=vec4(c,a);}` });
    const fit = (va) => { const ca = w / h; fm.uniforms.cover.value.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca); };
    loadImg(poster(f.proj)).then(im => { if (!im || fm.uniforms.map.value !== tex) return; tex.image = im; tex.needsUpdate = true; fit(im.naturalWidth / im.naturalHeight); fm.uniforms.ready.value = 1; dirty = true; });
    f.vid = loopVideo(f.proj, (vt, va) => { fm.uniforms.map.value = vt; fit(va); fm.uniforms.ready.value = 1; dirty = true; });
    f.mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), fm); frame(f.u);
    f.mesh.position.copy(P).addScaledVector(B, f.side * 1.25).addScaledVector(N, -.1);
    f.base = f.mesh.position.clone(); f.mesh.userData.proj = f.proj; scene.add(f.mesh);
  });
  /* light at the end */
  frame(.985); const glow = new THREE.Mesh(new THREE.CircleGeometry(9, 48), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color('#C6F36B') } },
    vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `uniform vec3 c;varying vec2 vUv;void main(){float d=distance(vUv,vec2(.5))*2.;gl_FragColor=vec4(c,pow(1.-clamp(d,0.,1.),1.6));}` }));
  glow.position.copy(P); glow.lookAt(P.clone().sub(T)); scene.add(glow);

  let W = 1, H = 1;
  const resize = () => { W = stage.clientWidth; H = stage.clientHeight; renderer.setPixelRatio(Math.min(DPR(), coarse ? 1.25 : 1.5)); renderer.setSize(W, H, false); camera.aspect = W / H; camera.fov = W / H < 1 ? 78 : 62; camera.updateProjectionMatrix(); dirty = true; };
  addEventListener('resize', resize); new ResizeObserver(resize).observe(stage); resize();

  const card = $('tnCard'), head = $('tnHead'), tcEl = $('tnTc'), nameEl = $('tnName'), hint = $('tnHint');
  const pad = n => String(Math.floor(n)).padStart(2, '0'), look = V(), eye = V(), ray = new THREE.Raycaster(), ptr = new THREE.Vector2(9, 9);
  let mx = 0, my = 0, smx = 0, smy = 0, shown = null, hoverItem = null, hoverFeat = null, ptrIn = false, ptrMoved = false;
  const render = (p, time) => {
    const u = mix(.012, .9, ease(p));
    frame(u); eye.copy(P); frame(u + .035); look.copy(P);
    smx += (mx - smx) * .06; smy += (my - smy) * .06;
    frame(u); eye.addScaledVector(B, smx * .7).addScaledVector(N, smy * .45 - .15);
    look.addScaledVector(B, smx * 2.6).addScaledVector(N, smy * 1.8);
    camera.position.copy(eye); camera.up.copy(N); camera.lookAt(look); camera.rotateZ(-smx * .05);
    mat.uniforms.camPos.value.copy(eye);
    let near = null;
    FEAT.forEach((f, i) => { f.mesh.position.copy(f.base); f.mesh.position.y += Math.sin(time * .9 + i * 2) * .08; f.mesh.lookAt(eye); const d = f.u - u; if (d > .012 && d < .15 && (!near || d < near.u - u)) near = f; });
    if (near !== shown) { shown = near; card.classList.toggle('on', !!near); if (near) { card.querySelector('.tn-k').textContent = `${near.proj.tags[0]} · ${near.proj.d}`.toUpperCase(); card.querySelector('.tn-t').textContent = near.proj.t; card.querySelector('.tn-s').textContent = near.proj.purpose; } }
    const k = span(p, .86, .97); head.style.opacity = k; head.style.transform = `translate(-50%,calc(-50% + ${(1 - k) * 40}px))`;
    hint.style.opacity = 1 - span(p, .04, .12); tcEl.textContent = `00:${pad(p * 10)} / 00:10`;
    /* what is under the pointer */
    if (ptrIn && ptrMoved) {
      ptrMoved = false; ray.setFromCamera(ptr, camera);
      const fh = ray.intersectObjects(FEAT.map(f => f.mesh), false)[0], wh = fh ? null : ray.intersectObject(walls, false)[0];
      hoverFeat = fh ? fh.object.userData.proj : null; hoverItem = wh && wh.distance < 16 ? tileItem[wh.instanceId] : null;
      mat.uniforms.hover.value = hoverItem ? wh.instanceId : -1;
      const label = hoverFeat ? hoverFeat.client : hoverItem ? hoverItem.label : '';
      nameEl.style.opacity = label ? 1 : 0; if (label) nameEl.textContent = label;
      stage.dataset.cursor = hoverFeat || (hoverItem && hoverItem.proj) ? 'play' : '';
    }
    renderer.render(scene, camera);
  };
  stage.addEventListener('pointermove', e => {
    const b = stage.getBoundingClientRect(); mx = (e.clientX - b.left) / W * 2 - 1; my = 1 - (e.clientY - b.top) / H * 2; ptr.set(mx, my); ptrIn = true; ptrMoved = true;
    nameEl.style.transform = `translate(${e.clientX - b.left + 14}px,${e.clientY - b.top + 16}px)`;
  });
  stage.addEventListener('pointerleave', () => { ptrIn = false; mx = my = 0; hoverItem = hoverFeat = null; mat.uniforms.hover.value = -1; nameEl.style.opacity = 0; });
  stage.addEventListener('click', e => { if (e.target.closest('.tn-play')) { if (shown) open(shown.proj); return; } if (hoverFeat) open(hoverFeat); else if (hoverItem && hoverItem.proj) open(hoverItem.proj); });

  let target = 0, p = reduced ? .5 : 0, lastP = -1; const vis = watch(track);
  const loop = (now) => {
    requestAnimationFrame(loop);
    if (!vis.on) { FEAT.forEach(f => want(f.vid, false)); return; }
    target = reduced ? .5 : progressOf(track); p += (target - p) * .08; if (Math.abs(target - p) < .00005) p = target;
    const uNow = mix(.012, .9, ease(p)); FEAT.forEach(f => want(f.vid, Math.abs(f.u - uNow) < .22));
    const still = !FEAT.some(f => !f.vid.paused) && Math.abs(p - lastP) < .00002 && Math.abs(mx - smx) < .002 && Math.abs(my - smy) < .002 && !dirty && !ptrMoved;
    if (still && reduced) return;
    render(p, now / 1000); lastP = p; dirty = false;
  };
  requestAnimationFrame(loop);
}

if (webgl && PROJ.length) {
  try { ribbon(); } catch (e) { console.error('ribbon scene failed', e); document.documentElement.classList.add('no-3d'); }
  try { tunnel(); } catch (e) { console.error('tunnel scene failed', e); document.documentElement.classList.add('no-3d'); }
}
