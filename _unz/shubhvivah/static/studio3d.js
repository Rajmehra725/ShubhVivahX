/* ShubhVivah 3D – cartoon wedding studio (Three.js, bundled locally, no backend) */
(function () {
'use strict';
const $ = s => document.querySelector(s);
if (!$('#s3d')) return;
const SV = window.SV || {root: '', lang: 'en', U: {}};
const U = SV.U || {};
const L = k => (U[k] != null ? U[k] : k);

/* ---------------- state ---------------- */
const DEF = {
  mode: 'cartoon', scene: 'mandap', anim: 'namaste', format: '9:16', dur: 12,
  brideOutfit: 'red', groomOutfit: 'ivory', jewellery: true, hairstyle: 'bun',
  bride: 'Priya', groom: 'Rohan', date: '14 February 2027', venue: 'The Grand Palace, Jaipur',
  lang: 'bi', textOn: true, petals: true
};
let P = Object.assign({}, DEF, (() => { try { return JSON.parse(localStorage.getItem('sv_3d') || '{}'); } catch (e) { return {}; } })());

const OUTFIT = {
  red:     {b: 0xB2384F, s: 0x8E1F38, gold: 0xE3B95A},
  maroon:  {b: 0x7A1F2E, s: 0x5E1624, gold: 0xD9B25F},
  pink:    {b: 0xE58FA0, s: 0xC96A80, gold: 0xF0D9A0},
  green:   {b: 0x2F6B4F, s: 0x1E4A35, gold: 0xD9B25F},
  ivory:   {b: 0xF1E3C9, s: 0xDAC29B, gold: 0xC9A227},
  royal:   {b: 0x1B3A6B, s: 0x0E2547, gold: 0xE3B95A},
  black:   {b: 0x1A1A1A, s: 0x0A0A0A, gold: 0xC9A227}
};

/* ---------------- three.js setup ---------------- */
const cv = $('#s3d');
const renderer = new THREE.WebGLRenderer({canvas: cv, antialias: true, preserveDrawingBuffer: true});
renderer.setPixelRatio(1);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 9 / 16, .1, 200);

function sizeFor(f) { return f === '16:9' ? [1920, 1080] : f === '1:1' ? [1080, 1080] : [1080, 1920]; }
function applySize() {
  const [w, h] = sizeFor(P.format);
  renderer.setSize(w, h, false);
  cv.width = w; cv.height = h;
  camera.aspect = w / h; camera.updateProjectionMatrix();
  layoutCamera();
}

/* ---------------- lights ---------------- */
const hemi = new THREE.HemisphereLight(0xfff6ea, 0x2A0A12, 1.05);
const key = new THREE.DirectionalLight(0xffe9c9, 1.85); key.position.set(2.6, 5.2, 4.4);
const fill = new THREE.DirectionalLight(0xffd9e0, .65); fill.position.set(-3.4, 2.4, 2.2);
const rim = new THREE.DirectionalLight(0xffc2a8, 1.0); rim.position.set(-2.5, 3.4, -4.2);
scene.add(hemi, key, fill, rim);
const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40),
  new THREE.MeshBasicMaterial({color: 0x000000, transparent: true, opacity: .22}));
shadow.rotation.x = -Math.PI / 2; shadow.position.y = -1.58; scene.add(shadow);

/* ---------------- backdrop ---------------- */
const world = new THREE.Group(); scene.add(world);
let backdrop = null, petals = null;

function mat(color, opts) { return new THREE.MeshStandardMaterial(Object.assign({color, roughness: .62, metalness: .05}, opts || {})); }
function goldMat() { return mat(OUTFIT[P.groomOutfit].gold, {metalness: .85, roughness: .28}); }

function buildBackdrop() {
  if (backdrop) { world.remove(backdrop); backdrop.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  backdrop = new THREE.Group();
  const dark = P.mode === 'premium';
  const floorCol = P.scene === 'garden' ? 0x2F4A32 : P.scene === 'night' ? 0x120A16 : 0x4A0F1C;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(14, 48), mat(floorCol, {roughness: .9}));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.6; backdrop.add(floor);

  /* mandap pillars */
  const pillars = P.scene === 'palace' ? 6 : 4;
  for (let i = 0; i < pillars; i++) {
    const a = (i / pillars) * Math.PI * 2 + Math.PI / pillars;
    const r = 3.1;
    const px = Math.cos(a) * r, pz = Math.sin(a) * r;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(.16, .19, 3.4, 14), mat(0xF3E3C3));
    col.position.set(px, .1, pz); backdrop.add(col);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.26, .26, .12, 14), goldMat());
    cap.position.set(px, 1.86, pz); backdrop.add(cap);
  }
  /* canopy */
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(3.5, 1.1, P.scene === 'palace' ? 8 : 6, 1, true),
    mat(P.scene === 'garden' ? 0x3E6B45 : 0x8E1F38, {side: THREE.DoubleSide}));
  canopy.position.y = 2.4; backdrop.add(canopy);

  /* fairy lights */
  const bulbGeo = new THREE.SphereGeometry(.045, 8, 8);
  const bulbMat = new THREE.MeshBasicMaterial({color: 0xFFE6A8});
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * Math.PI * 2, r = 3.2 + Math.random() * .3;
    const b = new THREE.Mesh(bulbGeo, bulbMat);
    b.position.set(Math.cos(a) * r, 2.1 - Math.random() * 1.6, Math.sin(a) * r);
    backdrop.add(b);
  }
  if (P.scene === 'night') {
    const stars = new THREE.Group();
    for (let i = 0; i < 120; i++) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(.02, 6, 6), new THREE.MeshBasicMaterial({color: 0xffffff}));
      s.position.set((Math.random() - .5) * 26, 1 + Math.random() * 9, -6 - Math.random() * 8);
      stars.add(s);
    }
    backdrop.add(stars);
  }
  world.add(backdrop);
}

/* ---------------- characters ---------------- */
function makePerson(kind) {
  const g = new THREE.Group();
  const o = OUTFIT[kind === 'bride' ? P.brideOutfit : P.groomOutfit];
  const seg = P.mode === 'premium' ? 32 : 20;
  const bride = kind === 'bride';
  const skin = mat(0xF7D9BC, {roughness: .88, metalness: 0});
  const cloth = mat(o.b, {roughness: .78});
  const cloth2 = mat(o.s, {roughness: .8});
  const gold = goldMat();
  const white = new THREE.MeshBasicMaterial({color: 0xFFFFFF});
  const dark = new THREE.MeshBasicMaterial({color: 0x241012});

  /* body: rounded torso + flared skirt (cute proportions, big head) */
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.27, .44, 6, seg), bride ? cloth2 : cloth);
  torso.position.y = .38; g.add(torso);
  const skirt = new THREE.Mesh(new THREE.ConeGeometry(.47, .80, seg, 1, false), bride ? cloth : mat(0xF3E7CF, {roughness: .82}));
  skirt.position.y = -.36; g.add(skirt);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(.455, .042, 8, seg), bride ? cloth : mat(0xF3E7CF));
  hem.rotation.x = Math.PI / 2; hem.position.y = -.75; g.add(hem);
  if (bride) {
    [.16, -.16].forEach(y => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.44 - Math.abs(y) * .5, .014, 6, seg), gold);
      ring.rotation.x = Math.PI / 2; ring.position.y = y - .3; g.add(ring);
    });
  } else {
    const sash = new THREE.Mesh(new THREE.BoxGeometry(.085, .52, .03), gold);
    sash.position.set(-.10, .36, .24); sash.rotation.z = .2; g.add(sash);
    for (let i = 0; i < 3; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(.017, 8, 8), gold);
      b.position.set(.03, .52 - i * .13, .24); g.add(b);
    }
  }
  /* neck + big cute head */
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.085, .095, .12, 12), skin);
  neck.position.y = .66; g.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(.33, seg, seg), skin);
  head.position.y = .98; head.scale.set(1, 1.02, .94); g.add(head);

  /* eyes: big, with iris, pupil and sparkle — the Pixar look */
  [-.125, .125].forEach(x => {
    const w = new THREE.Mesh(new THREE.SphereGeometry(.085, 18, 18), white);
    w.position.set(x, 1.00, .225); w.scale.set(1, 1.12, .55); g.add(w);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(.052, 16, 16), new THREE.MeshBasicMaterial({color: 0x4A2A18}));
    iris.position.set(x, .995, .285); iris.scale.set(1, 1, .5); g.add(iris);
    const pup = new THREE.Mesh(new THREE.SphereGeometry(.028, 12, 12), new THREE.MeshBasicMaterial({color: 0x140A08}));
    pup.position.set(x, .995, .305); g.add(pup);
    const spark = new THREE.Mesh(new THREE.SphereGeometry(.013, 8, 8), white);
    spark.position.set(x + .018, 1.018, .318); g.add(spark);
    const brow = new THREE.Mesh(new THREE.TorusGeometry(.045, .008, 6, 12, Math.PI * .8), dark);
    brow.position.set(x, 1.09, .255); brow.rotation.set(Math.PI * .1, 0, x > 0 ? .25 : -.25); g.add(brow);
    const blush = new THREE.Mesh(new THREE.SphereGeometry(.055, 10, 10),
      new THREE.MeshBasicMaterial({color: 0xE98C97, transparent: true, opacity: .30}));
    blush.position.set(x * 1.5, .92, .235); blush.scale.set(1, .65, .25); g.add(blush);
  });
  const nose = new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 10), skin);
  nose.position.set(0, .955, .305); g.add(nose);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(.062, .013, 6, 16, Math.PI), new THREE.MeshBasicMaterial({color: 0xA9485A}));
  smile.position.set(0, .905, .29); smile.rotation.z = Math.PI; g.add(smile);

  /* hair / turban */
  if (bride) {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(.342, seg, seg, 0, Math.PI * 2, 0, Math.PI * .40), mat(0x2A1712, {roughness: .95}));
    cap.position.y = 1.02; g.add(cap);
    /* two braids falling in front, like the reference */
    [-.23, .23].forEach((x, bi) => {
      for (let i = 0; i < 5; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(.062 - i * .006, 12, 12), mat(0x2A1712, {roughness: .95}));
        b.position.set(x * 1.15 + (bi ? -.018 : .018) * i, .74 - i * .115, .21 - i * .012); g.add(b);
      }
      const tie = new THREE.Mesh(new THREE.TorusGeometry(.035, .012, 6, 10), gold);
      tie.position.set(x, .36, .12); tie.rotation.x = Math.PI / 2; g.add(tie);
    });
    if (P.jewellery) {
      const tika = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 10), gold);
      tika.position.set(0, 1.22, .22); g.add(tika);
      [-.30, .30].forEach(x => {
        const ear = new THREE.Mesh(new THREE.TorusGeometry(.04, .011, 6, 12), gold);
        ear.position.set(x, .94, .04); g.add(ear);
      });
      const nk = new THREE.Mesh(new THREE.TorusGeometry(.14, .018, 8, seg), gold);
      nk.rotation.x = Math.PI / 2; nk.position.y = .62; g.add(nk);
    }
    const dup = new THREE.Mesh(new THREE.SphereGeometry(.36, seg, 16, 0, Math.PI * 2, 0, Math.PI * .42),
      mat(0xFFE7D6, {transparent: true, opacity: .22, side: THREE.DoubleSide}));
    dup.position.y = 1.06; g.add(dup);
  } else {
    const turban = new THREE.Mesh(new THREE.SphereGeometry(.355, seg, 16, 0, Math.PI * 2, 0, Math.PI * .5), mat(o.s, {roughness: .62}));
    turban.position.y = 1.06; turban.scale.set(1.04, .80, 1.04); g.add(turban);
    const band = new THREE.Mesh(new THREE.TorusGeometry(.30, .022, 8, seg), gold);
    band.rotation.x = Math.PI / 2; band.position.y = 1.09; g.add(band);
    if (P.jewellery) {
      const kalgi = new THREE.Mesh(new THREE.ConeGeometry(.05, .17, 10), gold);
      kalgi.position.set(0, 1.30, .06); g.add(kalgi);
    }
    const stache = new THREE.Mesh(new THREE.TorusGeometry(.055, .010, 6, 14, Math.PI * .9), dark);
    stache.position.set(0, .885, .30); stache.rotation.z = Math.PI; stache.rotation.x = -.15; g.add(stache);
  }

  /* arms */
  const arms = {};
  ['L', 'R'].forEach(side => {
    const pivot = new THREE.Group();
    pivot.position.set(side === 'L' ? -.30 : .30, .60, 0);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(.09, .10, 4, 12), bride ? cloth2 : cloth);
    sleeve.position.y = -.06; pivot.add(sleeve);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(.062, .34, 4, 12), skin);
    upper.position.y = -.24; pivot.add(upper);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.075, 12, 12), skin);
    hand.position.y = -.46; hand.scale.set(1, .92, .82); pivot.add(hand);
    if (P.jewellery) {
      const bangle = new THREE.Mesh(new THREE.TorusGeometry(.068, .012, 6, 12), gold);
      bangle.rotation.x = Math.PI / 2; bangle.position.y = -.40; pivot.add(bangle);
    }
    g.add(pivot); arms[side] = pivot;
  });
  g.userData.arms = arms;
  g.userData.kind = kind;
  return g;
}

const bride = makePerson('bride');
const groom = makePerson('groom');
const couple = new THREE.Group();
couple.add(bride, groom);
world.add(couple);
bride.position.set(-.62, 0, 0);
groom.position.set(.62, 0, 0);

/* ---------------- text overlay ---------------- */
let textPlane = null;
function buildText() {
  if (textPlane) { world.remove(textPlane); textPlane.material.map.dispose(); textPlane.material.dispose(); }
  if (!P.textOn) { textPlane = null; return; }
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 1024, 512);
  x.textAlign = 'center';
  x.fillStyle = '#FBE9C0';
  const hi = P.lang !== 'en';
  const names = hi ? (P.bride + '  &  ' + P.groom) : (P.bride + '  &  ' + P.groom);
  x.font = '600 96px "Cormorant Garamond", Georgia, serif';
  x.fillText(names, 512, 190);
  x.font = '400 44px "Cormorant Garamond", Georgia, serif';
  x.fillStyle = '#E3B95A';
  x.fillText(P.date, 512, 280);
  x.font = '400 36px "Noto Sans Devanagari", sans-serif';
  x.fillStyle = '#F3E3C3';
  x.fillText(P.venue, 512, 350);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.3),
    new THREE.MeshBasicMaterial({map: tex, transparent: true, depthWrite: false}));
  m.position.set(0, 3.15, .6);
  m.scale.set(.86, .86, 1);
  textPlane = m; world.add(m);
}

/* ---------------- petals ---------------- */
function buildPetals() {
  if (petals) { world.remove(petals); petals = null; }
  if (!P.petals) return;
  petals = new THREE.Group();
  const geo = new THREE.SphereGeometry(.045, 6, 6);
  for (let i = 0; i < 40; i++) {
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color: i % 2 ? 0xE58FA0 : 0xF2C46B, roughness: .8}));
    m.position.set((Math.random() - .5) * 5, Math.random() * 5, (Math.random() - .5) * 3);
    m.userData.sp = .4 + Math.random() * .8;
    petals.add(m);
  }
  world.add(petals);
}

/* ---------------- camera ---------------- */
function camZ() { return P.format === '16:9' ? 7.0 : P.format === '1:1' ? 7.8 : 9.0; }
function layoutCamera() {
  camera.position.set(0, 1.05, camZ());
  camera.lookAt(0, .82, 0);
}

/* ---------------- animation ---------------- */
let t0 = performance.now();
function pose(t) {
  const kids = couple.children;
  const arms = kids.map(k => k.userData.arms).filter(Boolean);
  const heads = kids.map(k => k.children.find(c => c.geometry && c.geometry.type === 'SphereGeometry' && Math.abs(c.position.y - .9) < .05)).filter(Boolean);
  couple.position.y = Math.sin(t * 1.5) * .022;
  arms.forEach((a, idx) => {
    const ph = idx * .45, s1 = Math.sin(t * 2 + ph), s2 = Math.sin(t * 2 + ph + .6);
    switch (P.anim) {
      case 'namaste':
        a.L.rotation.set(-1.28 + s1 * .04, 0, -.34); a.R.rotation.set(-1.28 + s2 * .04, 0, .34); break;
      case 'garland':
        a.L.rotation.set(-2.05 + Math.sin(t * 3) * .10, 0, -.26); a.R.rotation.set(-2.05 + Math.sin(t * 3 + .4) * .10, 0, .26); break;
      case 'dance':
        a.L.rotation.set(-.85 + s1 * .30, 0, -.95 + s1 * .35); a.R.rotation.set(-.85 + s2 * .30, 0, .95 - s2 * .35); break;
      case 'walk':
        a.L.rotation.set(s1 * .75, 0, -.16); a.R.rotation.set(-s1 * .75, 0, .16); break;
      case 'twirl':
        a.L.rotation.set(-.55 + s1 * .12, 0, -1.25 + s1 * .18); a.R.rotation.set(-.55 + s2 * .12, 0, 1.25 - s2 * .18);
        couple.rotation.y = t * .9; break;
      case 'hearts':
        a.L.rotation.set(-2.35 + s1 * .16, 0, -.22); a.R.rotation.set(-2.35 + s2 * .16, 0, .22);
        couple.position.y = Math.abs(Math.sin(t * 1.2)) * .06; break;
      default:
        a.L.rotation.set(-.12 + s1 * .05, 0, -.13 + s1 * .04); a.R.rotation.set(-.12 + s2 * .05, 0, .13 - s2 * .04);
    }
  });
  heads.forEach((h, i) => {
    h.rotation.z = Math.sin(t * 1.1 + i * .8) * .07;
    h.rotation.y = Math.sin(t * .8 + i) * .10;
  });
  if (P.anim !== 'twirl' && P.anim !== 'dance') couple.rotation.y = Math.sin(t * .35) * .07;
  if (petals) petals.children.forEach(m => {
    m.position.y -= .012 * m.userData.sp;
    m.rotation.z += .01; m.rotation.x += .004;
    if (m.position.y < -1.5) { m.position.y = 4.6; m.position.x = (Math.random() - .5) * 5; }
  });
  const push = 1 - Math.min(.10, t * .005);
  camera.position.z = camZ() * push;
  camera.position.x = Math.sin(t * .22) * .22;
  camera.position.y = 1.05 + Math.sin(t * .3) * .04;
  camera.lookAt(0, .84, 0);
}

/* ---------------- loop ---------------- */
let raf = 0, recording = false, startedAt = 0;
function loop() {
  raf = requestAnimationFrame(loop);
  const t = (performance.now() - t0) / 1000;
  pose(t);
  renderer.render(scene, camera);
}

/* ---------------- UI ---------------- */
function opts(map, cur) { return Object.keys(map).map(k => '<option value="' + k + '"' + (k === cur ? ' selected' : '') + '>' + map[k] + '</option>').join(''); }
function buildUI() {
  const panel = $('#s3dpanel');
  panel.innerHTML = `
<section class="sec"><h2>${L('s3dLook')}</h2>
  <label class="fld">${L('s3dMode')}<select id="mode">${opts({cartoon: L('s3dCartoon'), premium: L('s3dPremium')}, P.mode)}</select></label>
  <label class="fld">${L('s3dScene')}<select id="scene">${opts({mandap: L('s3dMandap'), palace: L('s3dPalace'), garden: L('s3dGarden'), night: L('s3dNight')}, P.scene)}</select></label>
  <label class="fld">${L('s3dAnim')}<select id="anim">${opts({namaste: L('s3dNamaste'), garland: L('s3dGarland'), dance: L('s3dDance'), walk: L('s3dWalk'), twirl: L('s3dTwirl'), hearts: L('s3dHearts'), idle: L('s3dIdle')}, P.anim)}</select></label>
</section>
<section class="sec"><h2>${L('s3dPeople')}</h2>
  <label class="fld">${L('s3dBride')}<input id="bride" value="${P.bride}"></label>
  <label class="fld">${L('s3dGroom')}<input id="groom" value="${P.groom}"></label>
  <label class="fld">${L('s3dBrideOutfit')}<select id="brideOutfit">${opts({red: 'Red lehenga', maroon: 'Maroon', pink: 'Pastel pink', green: 'Emerald', royal: 'Royal blue', ivory: 'Ivory'}, P.brideOutfit)}</select></label>
  <label class="fld">${L('s3dGroomOutfit')}<select id="groomOutfit">${opts({ivory: 'Ivory sherwani', red: 'Maroon', royal: 'Royal blue', black: 'Black gold', green: 'Emerald'}, P.groomOutfit)}</select></label>
  <label class="fld">${L('s3dJewel')}<select id="jewellery">${opts({1: L('aYes'), 0: L('aNo')}, P.jewellery ? 1 : 0)}</select></label>
  <label class="fld">${L('s3dHair')}<select id="hairstyle">${opts({bun: L('s3dBun'), open: L('s3dOpen')}, P.hairstyle)}</select></label>
</section>
<section class="sec"><h2>${L('content')}</h2>
  <label class="fld">${L('date')}<input id="date" value="${P.date}"></label>
  <label class="fld">${L('venue')}<input id="venue" value="${P.venue}"></label>
  <label class="fld">${L('s3dText')}<select id="textOn">${opts({1: L('aYes'), 0: L('aNo')}, P.textOn ? 1 : 0)}</select></label>
  <label class="fld">${L('s3dPetals')}<select id="petals">${opts({1: L('aYes'), 0: L('aNo')}, P.petals ? 1 : 0)}</select></label>
</section>
<section class="sec"><h2>${L('format')}</h2>
  <label class="fld">${L('s3dFormat')}<select id="format">${opts({'9:16': '9:16 · 1080×1920', '16:9': '16:9 · 1920×1080', '1:1': '1:1 · 1080×1080'}, P.format)}</select></label>
  <label class="fld">${L('s3dDur')} <b id="vDur">${P.dur}s</b><input type="range" id="dur" min="5" max="30" value="${P.dur}"></label>
  <div class="bt"><button class="btn" id="rec3d">${L('s3dRecord')}</button>
    <button class="btn alt" id="save3d">${L('save')}</button>
    <button class="btn alt" id="exp3d">${L('exp')}</button>
    <label class="btn alt imp">${L('imp')}<input type="file" id="imp3d" accept=".json,application/json" hidden></label></div>
  <p id="st3d" role="status" class="hint"></p>
</section>`;
  const bind = (id, fn, ev) => { const e = $('#' + id); if (e) e.addEventListener(ev || (e.tagName === 'SELECT' ? 'change' : 'input'), fn); };
  const say = m => { const s = $('#st3d'); if (s) s.textContent = m; };
  const save = () => { try { localStorage.setItem('sv_3d', JSON.stringify(P)); } catch (e) {} };

  bind('mode', e => { P.mode = e.target.value; rebuild(); save(); });
  bind('scene', e => { P.scene = e.target.value; buildBackdrop(); save(); });
  bind('anim', e => { P.anim = e.target.value; save(); });
  bind('bride', e => { P.bride = e.target.value; buildText(); save(); });
  bind('groom', e => { P.groom = e.target.value; buildText(); save(); });
  bind('brideOutfit', e => { P.brideOutfit = e.target.value; rebuildPeople(); save(); });
  bind('groomOutfit', e => { P.groomOutfit = e.target.value; rebuildPeople(); save(); });
  bind('jewellery', e => { P.jewellery = e.target.value === '1'; rebuildPeople(); save(); });
  bind('hairstyle', e => { P.hairstyle = e.target.value; rebuildPeople(); save(); });
  bind('date', e => { P.date = e.target.value; buildText(); save(); });
  bind('venue', e => { P.venue = e.target.value; buildText(); save(); });
  bind('textOn', e => { P.textOn = e.target.value === '1'; buildText(); save(); });
  bind('petals', e => { P.petals = e.target.value === '1'; buildPetals(); save(); });
  bind('format', e => { P.format = e.target.value; applySize(); save(); });
  bind('dur', e => { P.dur = +e.target.value; $('#vDur').textContent = P.dur + 's'; save(); });

  $('#save3d').onclick = () => { save(); say(L('saved')); };
  $('#exp3d').onclick = () => {
    const b = new Blob([JSON.stringify({schema: 3, project: P}, null, 1)], {type: 'application/json'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(b);
    a.download = 'shubhvivah-3d.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  };
  $('#imp3d').onchange = e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    f.text().then(t => {
      try { const j = JSON.parse(t); P = Object.assign({}, DEF, j.project || j); save(); buildUI(); rebuild(); applySize(); say(L('imported')); }
      catch (x) { say(L('bad')); }
    });
  };
  $('#rec3d').onclick = () => record(say);
}

function rebuildPeople() {
  world.remove(bride, groom, couple);
  couple.clear();
  const b2 = makePerson('bride'), g2 = makePerson('groom');
  b2.position.set(-.62, 0, 0); g2.position.set(.62, 0, 0);
  couple.add(b2, g2); world.add(couple);
  /* keep references for the animation loop */
  BRIDE = b2; GROOM = g2;
}
let BRIDE = bride, GROOM = groom;
function rebuild() { buildBackdrop(); rebuildPeople(); buildText(); buildPetals(); }

/* ---------------- record ---------------- */
async function record(say) {
  if (recording) return;
  const mt = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/webm;codecs=vp8', 'video/webm']
    .find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
  if (!mt) { say(L('nomr')); return; }
  recording = true;
  const btn = $('#rec3d'); if (btn) btn.disabled = true;
  say(L('rec'));
  const stream = cv.captureStream(30);
  const chunks = [];
  const mr = new MediaRecorder(stream, {mimeType: mt, videoBitsPerSecond: 6e6});
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  const done = new Promise(res => { mr.onstop = res; });
  mr.start();
  const started = performance.now();
  setTimeout(() => mr.stop(), P.dur * 1000);
  await done;
  const blob = new Blob(chunks, {type: mr.mimeType || mt.split(';')[0]});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'shubhvivah-3d.' + (mt.includes('mp4') ? 'mp4' : 'webm');
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  recording = false; if (btn) btn.disabled = false;
  say(L('done') + ' — ' + ((performance.now() - started) / 1000).toFixed(1) + 's · ' + (blob.size / 1048576).toFixed(1) + ' MB');
}

/* ---------------- boot ---------------- */
buildUI();
applySize();
rebuild();
t0 = performance.now();
loop();
window.addEventListener('resize', applySize);
})();
