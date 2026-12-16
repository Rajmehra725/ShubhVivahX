/* ShubhVivah 2.0 – video studio: 20 scene-based invitation films (independent of the card collection) */
(function (G) {
'use strict';
G.SVDV = G.SVDV || {};
const D = G.SVD, PAL = D.PALMAP, fontStack = D.fontStack, rgba = D.rgba, shade = D.shade;
const ORN = D.ORN;

const PH = {
  sh:['Two hearts, one promise, a lifetime of togetherness.',
      'दो दिल, एक वादा, और सात जन्मों का साथ।'],
  bl:['With the blessings of the Almighty','॥ श्री गणेशाय नमः ॥'],
  ti:['Wedding Invitation','शुभ विवाह'],
  iv:['Together with their families, invite you to celebrate','सपरिवार आपको सादर आमंत्रित करते हैं'],
  cl:['We look forward to celebrating with you','आपके आगमन की प्रतीक्षा में']
};

/* ---------- 20 video concepts ---------- */
const VT = [
 {id:'royalpalace', n:['Royal Palace Cinematic','रॉयल पैलेस सिनेमैटिक'], pal:'royalred', motif:'arch',   anim:'zoom',   trans:'crossfade', f:{fh:['tiro','cinzel'],fn:['tiro','cinzel'],fb:['notoserifdev','cormorant']}},
 {id:'goldparticles', n:['Luxury Gold Particle','लक्ज़री गोल्ड पार्टिकल'], pal:'blackgold', motif:'particles', anim:'fade', trans:'dip', f:{fh:['notoserifdev','cinzel'],fn:['tiro','allura'],fb:['notoserifdev','librebask']}},
 {id:'floralbloom', n:['Floral Bloom','फ्लोरल ब्लूम'], pal:'pastelpink', motif:'floral', anim:'bloom', trans:'crossfade', f:{fh:['notoserifdev','playfair'],fn:['kalam','greatvibes'],fb:['mukta','lora']}},
 {id:'royalred', n:['Royal Red Traditional','रॉयल रेड पारंपरिक'], pal:'royalred', motif:'mandala', anim:'fade', trans:'dip', f:{fh:['tiro','cinzel'],fn:['tiro','cormorant'],fb:['notoserifdev','lora']}},
 {id:'ganeshopen', n:['Ganesh Blessing Opening','गणेश आशीर्वाद'], pal:'haldi', motif:'temple', anim:'wipe', trans:'crossfade', f:{fh:['notoserifdev','cinzel'],fn:['kalam','cinzel'],fb:['mukta','lora']}},
 {id:'lovestory', n:['Couple Love Story','कपल लव स्टोरी'], pal:'rosegold', motif:'wash', anim:'slide', trans:'slide', f:{fh:['notosansdev','playfair'],fn:['mukta','dancingscript'],fb:['hind','montserrat']}},
 {id:'elegantcine', n:['Elegant Cinematic','एलिगेंट सिनेमैटिक'], pal:'champagne', motif:'foil', anim:'zoom', trans:'crossfade', f:{fh:['notoserifdev','cinzel'],fn:['tiro','allura'],fb:['notoserifdev','librebask']}},
 {id:'moderntype', n:['Modern Typography Motion','मॉडर्न टाइपोग्राफ़ी'], pal:'ivory', motif:'none', anim:'track', trans:'wipe', f:{fh:['notosansdev','montserrat'],fn:['notosansdev','poppins'],fb:['hind','poppins']}},
 {id:'peacockfeather', n:['Royal Peacock Feather','रॉयल मोर पंख'], pal:'emerald', motif:'peacock', anim:'fade', trans:'crossfade', f:{fh:['tiro','cinzel'],fn:['tiro','playfair'],fb:['notoserifdev','lora']}},
 {id:'watercoloranim', n:['Watercolour Floral','वॉटरकलर फ्लोरल'], pal:'peach', motif:'wash', anim:'bloom', trans:'crossfade', f:{fh:['notoserifdev','playfair'],fn:['kalam','parisienne'],fb:['mukta','cormorant']}},
 {id:'destination', n:['Destination Wedding Film','डेस्टिनेशन वेडिंग'], pal:'navy', motif:'photo', anim:'slide', trans:'slide', f:{fh:['notosansdev','playfair'],fn:['tiro','greatvibes'],fb:['hind','poppins']}},
 {id:'vintagefilm', n:['Vintage Wedding Film','विंटेज वेडिंग फ़िल्म'], pal:'sand', motif:'lattice', anim:'fade', trans:'dip', f:{fh:['notoserifdev','librebask'],fn:['kalam','parisienne'],fb:['mukta','librebask']}},
 {id:'mandalamotion', n:['Royal Mandala Motion','रॉयल मंडल मोशन'], pal:'burgundy', motif:'mandala', anim:'zoom', trans:'crossfade', f:{fh:['tiro','cinzel'],fn:['tiro','cormorant'],fb:['notoserifdev','lora']}},
 {id:'champagnelux', n:['Champagne Gold Luxury','शैंपेन गोल्ड लक्ज़री'], pal:'champagne', motif:'deco', anim:'track', trans:'dip', f:{fh:['tiro','cinzel'],fn:['tiro','allura'],fb:['notoserifdev','librebask']}},
 {id:'pastelromance', n:['Pastel Romantic','पेस्टल रोमांटिक'], pal:'lavender', motif:'floral', anim:'bloom', trans:'crossfade', f:{fh:['notoserifdev','playfair'],fn:['kalam','dancingscript'],fb:['mukta','cormorant']}},
 {id:'grandindian', n:['Grand Indian Celebration','भव्य भारतीय उत्सव'], pal:'terracotta', motif:'temple', anim:'wipe', trans:'wipe', f:{fh:['notoserifdev','cinzel'],fn:['kalam','lora'],fb:['mukta','lora']}},
 {id:'minimalmotion', n:['Minimal Modern Motion','मिनिमल मॉडर्न मोशन'], pal:'ivory', motif:'none', anim:'track', trans:'wipe', f:{fh:['notosansdev','montserrat'],fn:['notosansdev','poppins'],fb:['hind','montserrat']}},
 {id:'slideshow', n:['Photo Slideshow','फोटो स्लाइडशो'], pal:'sage', motif:'photo', anim:'zoom', trans:'crossfade', f:{fh:['notoserifdev','lora'],fn:['tiro','greatvibes'],fb:['mukta','poppins']}},
 {id:'savethedate', n:['Save The Date Cinematic','सेव द डेट सिनेमैटिक'], pal:'blackgold', motif:'deco', anim:'zoom', trans:'dip', f:{fh:['notosansdev','cinzel'],fn:['notosansdev','montserrat'],fb:['hind','librebask']}},
 {id:'signaturestory', n:['Signature Couple Story','सिग्नेचर कपल स्टोरी'], pal:'burgundy', motif:'foil', anim:'fade', trans:'crossfade', f:{fh:['tiro','allura'],fn:['tiro','allura'],fb:['notoserifdev','cormorant']}},
 {id:'ganeshdevotion', n:['Ganesh Blessing Animation','गणेश वंदना'], pal:'haldi', motif:'om', anim:'fade', trans:'dip', f:{fh:['notoserifdev','cinzel'],fn:['kalam','lora'],fb:['mukta','librebask']}},
 {id:'radhakrishna', n:['Radha Krishna Devotional','राधा कृष्ण भक्ति'], pal:'navy', motif:'mandala', anim:'zoom', trans:'crossfade', f:{fh:['notoserifdev','playfair'],fn:['kalam','allura'],fb:['mukta','cormorant']}},
 {id:'shivparvati', n:['Shiv Parvati Traditional','शिव पार्वती'], pal:'sand', motif:'temple', anim:'fade', trans:'dip', f:{fh:['tiro','cinzel'],fn:['kalam','lora'],fb:['notoserifdev','librebask']}},
 {id:'ramsita', n:['Ram Sita Theme','राम सीता'], pal:'terracotta', motif:'kalash', anim:'wipe', trans:'crossfade', f:{fh:['notoserifdev','cinzel'],fn:['kalam','lora'],fb:['mukta','lora']}},
 {id:'mandap', n:['Traditional Mandap','पारंपरिक मंडप'], pal:'royalred', motif:'mandap', anim:'zoom', trans:'crossfade', f:{fh:['notoserifdev','cinzel'],fn:['tiro','cormorant'],fb:['notoserifdev','lora']}},
 {id:'baraat', n:['Cartoon Baraat Celebration','कार्टून बारात'], pal:'haldi', motif:'cartoon', anim:'bloom', trans:'wipe', f:{fh:['notosansdev','poppins'],fn:['mukta','dancingscript'],fb:['hind','montserrat']}},
 {id:'cartoonfilm', n:['Cartoon Wedding Film','कार्टून वेडिंग फ़िल्म'], pal:'pastelpink', motif:'cartoon', anim:'fade', trans:'crossfade', f:{fh:['notosansdev','playfair'],fn:['mukta','dancingscript'],fb:['hind','poppins']}},
 {id:'cartooncouple', n:['Cartoon Couple Story','कार्टून कपल स्टोरी'], pal:'pastelpink', motif:'cartoon', anim:'slide', trans:'crossfade', f:{fh:['notosansdev','playfair'],fn:['mukta','dancingscript'],fb:['hind','poppins']}},
 {id:'southindian', n:['South Indian Wedding','दक्षिण भारतीय शादी'], pal:'sage', motif:'kalash', anim:'fade', trans:'dip', f:{fh:['notoserifdev','lora'],fn:['kalam','librebask'],fb:['mukta','lora']}},
 {id:'punjabi', n:['Punjabi Wedding','पंजाबी शादी'], pal:'terracotta', motif:'bandhani', anim:'bloom', trans:'wipe', f:{fh:['notoserifdev','cinzel'],fn:['kalam','dancingscript'],fb:['mukta','montserrat']}},
 {id:'bengali', n:['Bengali Wedding','बंगाली शादी'], pal:'ivory', motif:'alpona', anim:'fade', trans:'crossfade', f:{fh:['notoserifdev','playfair'],fn:['kalam','cormorant'],fb:['mukta','librebask']}},
 {id:'sangeetfilm', n:['Sangeet Night Film','संगीत नाइट फ़िल्म'], pal:'sangeet', motif:'bokeh', anim:'bloom', trans:'crossfade', scenes:['open','cartoon','photo','date','venue','close'], f:{fh:['notosansdev','playfair'],fn:['mukta','dancingscript'],fb:['hind','montserrat']}},
 {id:'ringfilm', n:['Ring Ceremony Film','रिंग सेरेमनी फ़िल्म'], pal:'ringblush', motif:'ring', anim:'zoom', trans:'crossfade', scenes:['open','couple','photo','date','venue','close'], f:{fh:['notoserifdev','playfair'],fn:['kalam','allura'],fb:['mukta','lora']}},
 {id:'haldifilm', n:['Haldi Ceremony Film','हल्दी सेरेमनी फ़िल्म'], pal:'haldi', motif:'marigoldbg', anim:'bloom', trans:'wipe', scenes:['open','cartoon','photo','date','venue','close'], f:{fh:['notoserifdev','cinzel'],fn:['kalam','dancingscript'],fb:['mukta','lora']}},
 {id:'mehndifilm', n:['Mehndi Night Film','मेहंदी नाइट फ़िल्म'], pal:'mehndi', motif:'lattice', anim:'fade', trans:'crossfade', scenes:['open','photo','cartoon','date','venue','close'], f:{fh:['notoserifdev','playfair'],fn:['kalam','parisienne'],fb:['mukta','cormorant']}},
 {id:'engagementfilm', n:['Engagement Film','सगाई फ़िल्म'], pal:'rosegold', motif:'floral', anim:'zoom', trans:'crossfade', scenes:['open','couple','photo','date','venue','close'], f:{fh:['notoserifdev','playfair'],fn:['tiro','allura'],fb:['notoserifdev','librebask']}},
 {id:'bridegroomfilm', n:['Bride & Groom Intro','वधू और वर परिचय'], pal:'royalred', motif:'palace', anim:'zoom', trans:'crossfade', scenes:['open','bride','groom','shayari','date','close'], f:{fh:['tiro','cinzel'],fn:['tiro','cormorant'],fb:['notoserifdev','librebask']}},
 {id:'trendingreel', n:['Trending Reel','ट्रेंडिंग रील'], pal:'blackgold', motif:'bokeh', anim:'bloom', trans:'crossfade', scenes:['open','shayari','couple','photo','date','close'], f:{fh:['notosansdev','playfair'],fn:['tiro','allura'],fb:['notoserifdev','cormorant']}},
 {id:'shayarilove', n:['Shayari Love Story','शायरी लव स्टोरी'], pal:'rosegold', motif:'floral', anim:'fade', trans:'dip', scenes:['open','shayari','cartoon','shayari','date','close'], f:{fh:['notoserifdev','playfair'],fn:['kalam','parisienne'],fb:['mukta','lora']}},
 {id:'receptionfilm', n:['Reception Film','रिसेप्शन फ़िल्म'], pal:'blackgold', motif:'confetti', anim:'track', trans:'dip', scenes:['open','photo','couple','date','venue','close'], f:{fh:['notosansdev','montserrat'],fn:['notosansdev','cinzel'],fb:['hind','poppins']}},
 {id:'baraatfilm', n:['Baraat Film','बारात फ़िल्म'], pal:'marigold', motif:'confetti', anim:'bloom', trans:'wipe', scenes:['open','cartoon','photo','venue','close'], f:{fh:['notosansdev','poppins'],fn:['mukta','dancingscript'],fb:['hind','montserrat']}},
 {id:'shayarifilm', n:['Shayari Film','शायरी फ़िल्म'], pal:'ivory', motif:'sunburst', anim:'fade', trans:'crossfade', scenes:['open','shayari','photo','family','date','close'], f:{fh:['notosansdev','playfair'],fn:['notosansdev','librebask'],fb:['hind','lora']}}
];

const SCENES = [
  {k:'open',   label:['Opening','शुरुआत'],        dur:3.2},
  {k:'couple', label:['Couple names','नाम'],       dur:3.4},
  {k:'family', label:['Family invite','परिवार'],   dur:2.8},
  {k:'date',   label:['Date & time','तिथि'],       dur:3.0},
  {k:'venue',  label:['Venue','स्थान'],            dur:2.8},
  {k:'close',  label:['Closing','समापन'],          dur:3.0},
  {k:'photo',  label:['Photo','फोटो'],              dur:3.6},
  {k:'cartoon',label:['Cartoon couple','कार्टून जोड़ा'], dur:3.4},
  {k:'shayari',label:['Shayari','शायरी'], dur:4.2},
  {k:'bride', label:['Bride intro','वधू परिचय'], dur:3.2},
  {k:'groom', label:['Groom intro','वर परिचय'], dur:3.2}
];
function defaultScenes(vt) {
  const base = ['open','couple','family','date','venue','close'];
  let order = base.slice();
  if (vt && Array.isArray(vt.scenes) && vt.scenes.length) order = vt.scenes.slice();
  if (vt && vt.motif === 'cartoon') order = ['open','cartoon','family','date','venue','close'];
  if (vt && vt.motif === 'photo') order = ['open','couple','photo','date','venue','close'];
  return order.map(k => {
    const s = SCENES.find(x => x.k === k) || SCENES[0];
    return {k: s.k, dur: s.dur, on: true};
  });
}

/* ---------- helpers ---------- */
function txt(c, t, x, y, size, fam, weight, col, align, track) {
  c.font = (weight || '400') + ' ' + size + 'px ' + fam;
  c.fillStyle = col;
  c.textAlign = align || 'center';
  c.textBaseline = 'alphabetic';
  if (c.letterSpacing !== undefined) c.letterSpacing = (track || 0) + 'px';
  c.fillText(t, x, y);
  if (c.letterSpacing !== undefined) c.letterSpacing = '0px';
}
function wrap(c, t, mw) {
  const words = String(t).split(/\s+/).filter(Boolean), out = []; let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (line && c.measureText(test).width > mw) { out.push(line); line = w; } else line = test;
  }
  if (line) out.push(line);
  return out.length ? out : [''];
}
function para(c, t, x, y, size, fam, weight, col, mw, lh, track) {
  c.font = (weight || '400') + ' ' + size + 'px ' + fam;
  const lines = wrap(c, t, mw);
  lines.forEach((l, i) => txt(c, l, x, y + i * size * (lh || 1.4), size, fam, weight, col, 'center', track));
  return y + lines.length * size * (lh || 1.4);
}
function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

/* ---------- backgrounds ---------- */
function bg(c, W, H, P, motif, prog, vt) {
  const g = c.createLinearGradient(0, 0, W * .3, H);
  g.addColorStop(0, P.b1); g.addColorStop(1, P.b2);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save();
  if (motif === 'particles') {
    const n = 46;
    for (let i = 0; i < n; i++) {
      const seed = (i * 9301 + 49297) % 233280, r1 = seed / 233280;
      const r2 = ((i * 1237 + 71) % 997) / 997;
      const x = ((r1 + prog * .06) % 1) * W;
      const y = (1 - ((r2 + prog * .1 + r1 * .3) % 1)) * H;
      const rad = W * (.002 + r1 * .006);
      c.fillStyle = rgba(P.acc, .18 + r2 * .5);
      c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill();
    }
  } else if (motif === 'mandala') {
    const cx = W / 2, cy = H * .5, R = W * .62, rot = prog * .5;
    c.strokeStyle = rgba(P.acc, .13); c.lineWidth = W * .0016;
    [.3, .45, .6, .78, .95].forEach(k => { c.beginPath(); c.arc(cx, cy, R * k, 0, 7); c.stroke(); });
    for (let i = 0; i < 36; i++) {
      const a = rot + i * Math.PI / 18;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * R * .3, cy + Math.sin(a) * R * .3);
      c.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); c.stroke();
    }
    c.fillStyle = rgba(P.acc, .07);
    for (let i = 0; i < 24; i++) {
      const a = rot * .6 + i * Math.PI / 12;
      c.beginPath(); c.ellipse(cx + Math.cos(a) * R * .62, cy + Math.sin(a) * R * .62, R * .05, R * .11, a + Math.PI / 2, 0, 7); c.fill();
    }
  } else if (motif === 'peacock') {
    const cx = W / 2, cy = H * .12, R = W * .3, rot = (prog - .5) * .12;
    for (let i = -8; i <= 8; i++) {
      const a = -Math.PI / 2 + i * .075 + rot, len = R * (1 - Math.abs(i) * .04);
      const x = cx + Math.cos(a) * len, y = cy + Math.sin(a) * len * 1.5;
      c.strokeStyle = rgba(P.acc, .35); c.lineWidth = W * .0016;
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(x, y); c.stroke();
      c.fillStyle = rgba(P.acc, .38);
      c.beginPath(); c.ellipse(x, y, W * .012, W * .02, a + Math.PI / 2, 0, 7); c.fill();
    }
  } else if (motif === 'floral') {
    const s = .6 + prog * .6;
    c.globalAlpha = clamp(prog * 2, 0, 1) * .9;
    c.save(); c.translate(W / 2, H * .18); c.scale(s, s); c.translate(-W / 2, -H * .18);
    ORN.floral(c, W, H, P); c.restore(); c.globalAlpha = 1;
    c.save(); c.translate(W / 2, H * .84); c.scale(s * .8, s * .8); c.translate(-W / 2, -H * .84);
    c.globalAlpha = .7; ORN.lotus(c, W, H, P); c.restore(); c.globalAlpha = 1;
  } else if (motif === 'arch') {
    c.strokeStyle = rgba(P.acc, .55); c.lineWidth = W * .004;
    D.archPath(c, W * .08, H * .07, W * .84, H * .86, W * .34); c.stroke();
    c.strokeStyle = rgba(P.acc, .28); c.lineWidth = W * .0016;
    D.archPath(c, W * .105, H * .095, W * .79, H * .82, W * .31); c.stroke();
  } else if (motif === 'temple') {
    ORN.temple(c, W, H, P);
    c.globalAlpha = .5; ORN.lotus(c, W, H, P); c.globalAlpha = 1;
  } else if (motif === 'foil') {
    ORN.foil(c, W, H, P);
    const y = H * .5 + Math.sin(prog * Math.PI * 2) * H * .01;
    c.fillStyle = rgba(P.acc, .1); c.fillRect(0, y - H * .18, W, H * .36);
  } else if (motif === 'deco') {
    c.strokeStyle = rgba(P.acc, .4); c.lineWidth = W * .0018;
    for (let i = 0; i <= 12; i++) {
      const a = Math.PI + i * Math.PI / 12 + (prog - .5) * .08;
      c.beginPath();
      c.moveTo(W / 2 + Math.cos(a) * H * .55, H * 1.05 + Math.sin(a) * H * .55);
      c.lineTo(W / 2 + Math.cos(a) * H * .78, H * 1.05 + Math.sin(a) * H * .78);
      c.stroke();
    }
  } else if (motif === 'lattice') {
    ORN.lattice(c, W, H, P);
  } else if (motif === 'wash') {
    ORN.wash(c, W, H, P);
  } else if (motif === 'om') {
    omShape(c, W / 2, H * .22, W * .12, rgba(P.acc, .55));
    c.save(); c.globalAlpha = .5; D.ORN.temple(c, W, H, P); c.restore();
  } else if (motif === 'mandap') {
    mandapShape(c, W, H, P);
    c.save(); c.globalAlpha = .5; D.ORN.floral(c, W, H, P); c.restore();
  } else if (motif === 'kalash') {
    kalashShape(c, W / 2, H * .2, W * .07, P);
    c.save(); c.globalAlpha = .45; D.ORN.lotus(c, W, H, P); c.restore();
  } else if (motif === 'bandhani') {
    bandhaniPattern(c, W, H, P);
  } else if (motif === 'alpona') {
    alponaPattern(c, W, H, P);
  } else if (motif === 'cartoon') {
    c.fillStyle = rgba(P.acc, .10);
    c.beginPath(); c.arc(W / 2, H * .5, W * .38, 0, 7); c.fill();
  } else if (motif === 'photo') {
    c.fillStyle = rgba(P.acc, .06);
    c.fillRect(W * .06, H * .06, W * .88, H * .88);
    c.strokeStyle = rgba(P.acc, .35); c.lineWidth = W * .002;
    c.strokeRect(W * .06, H * .06, W * .88, H * .88);
  }
  c.restore();
  /* soft vignette */
  const vg = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .3, W / 2, H / 2, Math.max(W, H) * .75);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, P.dark ? 'rgba(0,0,0,.35)' : 'rgba(0,0,0,.10)');
  c.fillStyle = vg; c.fillRect(0, 0, W, H);
}


/* ---------- cultural motifs ---------- */
function omShape(c, x, y, r, col) {
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = r * .09; c.lineCap = 'round';
  /* stylised Om: lower curve, upper curve, tail, bindu */
  c.beginPath(); c.arc(x - r * .18, y + r * .28, r * .38, Math.PI * .15, Math.PI * 1.25); c.stroke();
  c.beginPath(); c.arc(x + r * .22, y + r * .28, r * .38, Math.PI * 1.05, Math.PI * .05); c.stroke();
  c.beginPath(); c.moveTo(x - r * .1, y + r * .28); c.bezierCurveTo(x + r * .1, y + r * .2, x + r * .1, y + r * .7, x + r * .45, y + r * .62); c.stroke();
  c.beginPath(); c.arc(x + r * .34, y - r * .34, r * .16, 0, 7); c.stroke();
  c.beginPath(); c.arc(x + r * .34, y - r * .34, r * .05, 0, 7); c.fill();
  c.restore();
}
function mandapShape(c, W, H, P) {
  const x0 = W * .14, x1 = W * .86, top = H * .2, base = H * .82;
  c.save(); c.strokeStyle = rgba(P.acc, .55); c.lineWidth = W * .003;
  c.strokeRect(x0, top, x1 - x0, base - top);
  /* canopy scallops */
  const n = 7, sw = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x0 + sw * (i + .5), top, sw / 2, Math.PI, 0, true); c.stroke(); }
  /* pillars */
  c.lineWidth = W * .0022;
  [x0, x1 - W * .03].forEach(px => { c.strokeRect(px, top, W * .03, base - top); });
  /* kalash on top */
  c.fillStyle = rgba(P.acc, .7);
  c.beginPath(); c.ellipse(W / 2, top - H * .035, W * .028, W * .034, 0, 0, 7); c.fill();
  c.beginPath(); c.arc(W / 2, top - H * .075, W * .012, 0, 7); c.fill();
  c.restore();
}
function kalashShape(c, x, y, r, P) {
  c.save(); c.fillStyle = rgba(P.acc, .8); c.strokeStyle = rgba(P.acc, .8); c.lineWidth = r * .08;
  c.beginPath(); c.ellipse(x, y + r * .2, r * .62, r * .55, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x - r * .35, y - r * .3); c.lineTo(x + r * .35, y - r * .3); c.lineTo(x + r * .2, y - r * .15); c.lineTo(x - r * .2, y - r * .15); c.closePath(); c.fill();
  c.beginPath(); c.arc(x, y - r * .55, r * .18, 0, 7); c.fill();
  /* mango leaves */
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(x + i * r * .3, y - r * .78, r * .1, r * .2, i * .5, 0, 7); c.fill(); }
  c.restore();
}
function bandhaniPattern(c, W, H, P) {
  c.save(); c.fillStyle = rgba(P.acc, .3);
  for (let x = W * .05; x < W; x += W * .055) for (let y = H * .05; y < H; y += W * .055) {
    const o = (Math.round(y / (W * .055)) % 2) * W * .0275;
    c.beginPath(); c.arc(x + o, y, W * .006, 0, 7); c.fill();
  }
  c.restore();
}
function alponaPattern(c, W, H, P) {
  c.save(); c.strokeStyle = rgba(P.acc, .35); c.lineWidth = W * .0022;
  const sw = W * .16;
  for (let i = 0; i < 2; i++) {
    const y = H * (i ? .9 : .1), dir = i ? -1 : 1;
    for (let x = 0; x < W; x += sw) {
      c.beginPath();
      c.moveTo(x, y);
      c.bezierCurveTo(x + sw * .3, y + dir * H * .03, x + sw * .7, y - dir * H * .03, x + sw, y);
      c.stroke();
      c.beginPath(); c.arc(x + sw / 2, y, W * .008, 0, 7); c.stroke();
    }
  }
  c.restore();
}


/* ---------- flat cartoon couple (original artwork, drawn in code) ---------- */
const _vi = {};
function vimg(src) { if (!_vi[src]) { const i = new Image(); i.onload = () => { if (G.__svRedraw) G.__svRedraw(); }; i.src = src; _vi[src] = i; } return _vi[src]; }

function person(c, x, y, h, P, kind, t, action) {
  const bob = Math.sin(t * Math.PI * 2) * h * .012;
  y += bob;
  const skin = '#F2D0B0', ink = '#3A2320';
  if (kind === 'bride') {
    c.fillStyle = '#B2384F';
    c.beginPath(); c.moveTo(x - h * .30, y); c.lineTo(x + h * .30, y); c.lineTo(x + h * .17, y - h * .56); c.lineTo(x - h * .17, y - h * .56); c.closePath(); c.fill();
    c.fillStyle = '#8E1F38'; c.fillRect(x - h * .14, y - h * .80, h * .28, h * .26);
    c.fillStyle = 'rgba(255,255,255,.5)';
    c.beginPath(); c.moveTo(x - h * .2, y - h * .84); c.quadraticCurveTo(x, y - h * 1.06, x + h * .2, y - h * .84);
    c.lineTo(x + h * .13, y - h * .2); c.lineTo(x - h * .13, y - h * .2); c.closePath(); c.fill();
    c.fillStyle = rgba(P.acc, .9);
    for (let i = -1; i <= 1; i++) { c.beginPath(); c.arc(x + i * h * .07, y - h * .68, h * .016, 0, 7); c.fill(); }
  } else {
    c.fillStyle = '#F1E3C9';
    c.beginPath(); c.moveTo(x - h * .26, y); c.lineTo(x + h * .26, y); c.lineTo(x + h * .21, y - h * .74); c.lineTo(x - h * .21, y - h * .74); c.closePath(); c.fill();
    c.fillStyle = '#DAC29B'; c.fillRect(x - h * .045, y - h * .74, h * .09, h * .74);
    c.fillStyle = '#B2384F';
    c.beginPath(); c.ellipse(x, y - h * .88, h * .23, h * .12, 0, 0, 7); c.fill();
    c.fillStyle = rgba(P.acc, .95); c.beginPath(); c.arc(x, y - h * .97, h * .05, 0, 7); c.fill();
  }
  c.fillStyle = skin; c.beginPath(); c.arc(x, y - h * 1.02, h * .19, 0, 7); c.fill();
  if (kind === 'bride') {
    c.fillStyle = '#2A1210';
    c.beginPath(); c.arc(x, y - h * 1.05, h * .2, Math.PI, 0); c.fill();
    c.beginPath(); c.arc(x - h * .17, y - h * .97, h * .055, 0, 7); c.fill();
  }
  c.fillStyle = ink;
  c.beginPath(); c.arc(x - h * .07, y - h * 1.04, h * .017, 0, 7); c.fill();
  c.beginPath(); c.arc(x + h * .07, y - h * 1.04, h * .017, 0, 7); c.fill();
  c.strokeStyle = '#B5716A'; c.lineWidth = h * .012;
  c.beginPath(); c.arc(x, y - h * .99, h * .05, .25, Math.PI - .25); c.stroke();
  /* arms by action */
  c.strokeStyle = skin; c.lineWidth = h * .05; c.lineCap = 'round';
  if (action === 'namaste') {
    c.beginPath(); c.moveTo(x - h * .2, y - h * .62); c.lineTo(x - h * .04, y - h * .5); c.stroke();
    c.beginPath(); c.moveTo(x + h * .2, y - h * .62); c.lineTo(x + h * .04, y - h * .5); c.stroke();
  } else if (action === 'garland') {
    c.beginPath(); c.moveTo(x - h * .2, y - h * .66); c.lineTo(x - h * .05, y - h * .86); c.stroke();
    c.beginPath(); c.moveTo(x + h * .2, y - h * .66); c.lineTo(x + h * .05, y - h * .86); c.stroke();
    c.strokeStyle = '#E8B54A'; c.lineWidth = h * .035;
    c.beginPath(); c.moveTo(x - h * .05, y - h * .86); c.quadraticCurveTo(x, y - h * .8, x + h * .05, y - h * .86); c.stroke();
  } else if (action === 'wave') {
    const w = Math.sin(t * Math.PI * 4) * .3;
    c.beginPath(); c.moveTo(x + h * .2, y - h * .66); c.lineTo(x + h * (.34 + w), y - h * 1.0); c.stroke();
    c.beginPath(); c.moveTo(x - h * .2, y - h * .66); c.lineTo(x - h * .3, y - h * .36); c.stroke();
  } else {
    c.beginPath(); c.moveTo(x - h * .2, y - h * .66); c.lineTo(x - h * .3, y - h * .4); c.stroke();
    c.beginPath(); c.moveTo(x + h * .2, y - h * .66); c.lineTo(x + h * .3, y - h * .4); c.stroke();
  }
}
function hearts(c, W, H, P, t) {
  for (let i = 0; i < 7; i++) {
    const ph = (t * .5 + i / 7) % 1;
    const x = W * (.25 + ((i * 37) % 50) / 100), y = H * (.72 - ph * .45);
    const s = W * .012 * (1 - ph * .4);
    c.fillStyle = rgba('#C2456A', .5 * (1 - ph));
    c.beginPath(); c.moveTo(x, y + s * .6);
    c.bezierCurveTo(x - s * 1.6, y - s * .4, x - s * .5, y - s * 1.5, x, y - s * .5);
    c.bezierCurveTo(x + s * .5, y - s * 1.5, x + s * 1.6, y - s * .4, x, y + s * .6);
    c.fill();
  }
}

/* ---------- scene drawing ---------- */
function scene(c, W, H, vt, p, sc, prog) {
  const P = p.pal || PAL[vt.pal] || PAL.ivory;
  const F = vt.f;
  const hi = p.lang === 'hi', en = p.lang === 'en', bi = p.lang === 'bi';
  const fh = s => fontStack(s === 'hi' ? F.fh[0] : F.fh[1], s);
  const fn = s => fontStack(s === 'hi' ? F.fn[0] : F.fn[1], s);
  const fb = s => fontStack(s === 'hi' ? F.fb[0] : F.fb[1], s);
  const a = ease(clamp(prog / .22, 0, 1)) * (1 - ease(clamp((prog - .82) / .18, 0, 1)) * .55);
  const zoom = 1.04 - .04 * ease(clamp(prog, 0, 1));
  const rise = (1 - ease(clamp(prog / .3, 0, 1))) * H * .05;

  bg(c, W, H, P, vt.motif, prog, vt);

  c.save();
  c.globalAlpha = a;
  if (vt.anim === 'zoom') { c.translate(W / 2, H / 2); c.scale(zoom, zoom); c.translate(-W / 2, -H / 2); }
  const dy = vt.anim === 'slide' ? rise : 0;
  const track = vt.anim === 'track' ? (1 - ease(clamp(prog / .6, 0, 1))) * W * .02 : 0;

  const cx = W / 2;
  if (sc.k === 'open' && p.godSrc) {
    const gw = W * .5, gh = gw * 1.18, gx = (W - gw) / 2, gy = H * .10;
    const gl = c.createRadialGradient(W / 2, gy + gh * .5, gw * .1, W / 2, gy + gh * .5, gw * .9);
    gl.addColorStop(0, rgba(P.acc, .22)); gl.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = gl; c.fillRect(gx - gw * .4, gy - gh * .1, gw * 1.8, gh * 1.3);
    const im = vimg(p.godSrc);
    c.save(); D.archPath(c, gx, gy, gw, gh, gw * .5); c.clip();
    if (im && im.complete && im.naturalWidth) {
      const sc2 = Math.max(gw / im.naturalWidth, gh / im.naturalHeight);
      c.drawImage(im, gx + (gw - im.naturalWidth * sc2) / 2, gy + (gh - im.naturalHeight * sc2) * .35, im.naturalWidth * sc2, im.naturalHeight * sc2);
    }
    c.restore();
    c.strokeStyle = rgba(P.acc, .9); c.lineWidth = W * .005;
    D.archPath(c, gx, gy, gw, gh, gw * .5); c.stroke();
  }
  if (sc.k === 'open' && p.photo && ['om','kalash','mandap','temple','mandala'].includes(vt.motif)) {
    const r = {x: W * .5 - W * .17, y: H * .1, w: W * .34, h: W * .34};
    c.save(); D.archPath(c, r.x, r.y, r.w, r.h, r.w * .5); c.clip();
    const im = vimg(p.photo);
    if (im && im.complete && im.naturalWidth) {
      const s2 = Math.max(r.w / im.naturalWidth, r.h / im.naturalHeight);
      c.drawImage(im, r.x + (r.w - im.naturalWidth * s2) / 2, r.y + (r.h - im.naturalHeight * s2) / 2, im.naturalWidth * s2, im.naturalHeight * s2);
    } else { c.fillStyle = rgba(P.acc, .15); c.fillRect(r.x, r.y, r.w, r.h); }
    c.restore();
    c.strokeStyle = rgba(P.acc, .85); c.lineWidth = W * .005;
    D.archPath(c, r.x, r.y, r.w, r.h, r.w * .5); c.stroke();
  }
  if (sc.k === 'open') {
    const bl = bi ? [PH.bl[1], PH.bl[0]] : hi ? [PH.bl[1]] : [PH.bl[0]];
    let y = H * .34;
    bl.forEach((t, i) => {
      txt(c, t, cx, y, W * (i ? .026 : .04), fb(i ? 'en' : 'hi'), '400', rgba(P.ink, .9), 'center', track * .5);
      y += W * (i ? .04 : .05);
    });
    const ti = bi ? [PH.ti[1], PH.ti[0]] : hi ? [PH.ti[1]] : [PH.ti[0]];
    y += H * .03;
    ti.forEach((t, i) => {
      txt(c, t, cx, y + dy, W * (i ? .062 : .1), fh(i ? 'en' : 'hi'), '600', P.head, 'center', track);
      y += W * (i ? .07 : .12);
    });
    c.strokeStyle = rgba(P.acc, .9); c.lineWidth = W * .002;
    c.beginPath(); c.moveTo(cx - W * .16, y + H * .01); c.lineTo(cx + W * .16, y + H * .01); c.stroke();
  }
  if (sc.k === 'couple') {
    const hb = (p.bride_hi || '').trim() || p.bride, hg = (p.groom_hi || '').trim() || p.groom;
    let y = H * .42;
    if (hi || bi) { txt(c, hb + ' & ' + hg, cx, y + dy, W * .095, fn('hi'), '400', P.head, 'center', track); y += W * .13; }
    if (!hi) { txt(c, p.bride + ' & ' + p.groom, cx, y + dy, W * (bi ? .062 : .095), fn('en'), '400', bi ? rgba(P.ink, .95) : P.head, 'center', track); y += W * .09; }
    c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .0018;
    c.beginPath(); c.moveTo(cx - W * .1, y); c.lineTo(cx + W * .1, y); c.stroke();
  }
  if (sc.k === 'family') {
    const j = bi ? [PH.iv[1], PH.iv[0]] : hi ? [PH.iv[1]] : [PH.iv[0]];
    let y = H * .4;
    j.forEach((t, i) => {
      y = para(c, t, cx, y + dy, W * (i ? .032 : .042), fb(i ? 'en' : 'hi'), '400', i ? rgba(P.ink, .85) : P.ink, W * .8, 1.4, track) + H * .02;
    });
    if (p.fam) para(c, p.fam, cx, y + H * .04, W * .04, fn(hi ? 'hi' : 'en'), '400', P.head, W * .8, 1.4, 0);
  }
  if (sc.k === 'date') {
    txt(c, hi ? 'तिथि' : 'Save the date', cx, H * .34, W * .03, fb(hi ? 'hi' : 'en'), '400', rgba(P.acc, .9), 'center', W * .006);
    para(c, p.date || '', cx, H * .46 + dy, W * .075, fh(hi ? 'hi' : 'en'), '600', P.head, W * .86, 1.25, track);
    if (p.time) txt(c, p.time, cx, H * .58, W * .038, fb(hi ? 'hi' : 'en'), '400', P.ink, 'center', 0);
  }
  if (sc.k === 'venue') {
    txt(c, hi ? 'स्थान' : 'Venue', cx, H * .36, W * .03, fb(hi ? 'hi' : 'en'), '400', rgba(P.acc, .9), 'center', W * .006);
    para(c, p.venue || '', cx, H * .46 + dy, W * .05, fn(hi ? 'hi' : 'en'), '400', P.head, W * .78, 1.45, track);
    if (p.msg) para(c, p.msg, cx, H * .62, W * .03, fb(hi ? 'hi' : 'en'), '400', rgba(P.ink, .8), W * .8, 1.5, 0);
  }
  if (sc.k === 'photo') {
    const ph = (p.photos || []).filter(Boolean);
    const r = {x: W * .1, y: H * .14, w: W * .8, h: H * .48, rad: W * .03};
    c.save();
    D.rrect(c, r.x, r.y, r.w, r.h, r.rad); c.clip();
    const im = ph.length ? vimg(ph[Math.min(ph.length - 1, Math.floor(prog * ph.length))]) : null;
    if (im && im.complete && im.naturalWidth) {
      const z = 1 + prog * .12;
      const s = Math.max(r.w / im.naturalWidth, r.h / im.naturalHeight) * z;
      const dw = im.naturalWidth * s, dh = im.naturalHeight * s;
      c.drawImage(im, r.x + (r.w - dw) * .5, r.y + (r.h - dh) * .5, dw, dh);
    } else {
      const g = c.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h);
      g.addColorStop(0, rgba(P.acc, .22)); g.addColorStop(1, rgba(P.acc, .05));
      c.fillStyle = g; c.fillRect(r.x, r.y, r.w, r.h);
      c.fillStyle = rgba(P.acc, .55); c.font = '400 ' + W * .03 + 'px ' + fb('en'); c.textAlign = 'center';
      c.fillText('+  Photo', r.x + r.w / 2, r.y + r.h / 2);
    }
    c.restore();
    c.strokeStyle = rgba(P.acc, .85); c.lineWidth = W * .004;
    D.rrect(c, r.x, r.y, r.w, r.h, r.rad); c.stroke();
    txt(c, p.bride + ' & ' + p.groom, cx, r.y + r.h + H * .09, W * .05, fn('en'), '400', P.head, 'center', track);
  }
  if (sc.k === 'bride' || sc.k === 'groom') {
    const isB = sc.k === 'bride';
    const label = isB ? (p.lang === 'hi' ? 'वधू' : 'The Bride') : (p.lang === 'hi' ? 'वर' : 'The Groom');
    const nm = isB ? ((p.lang !== 'en' && p.bride_hi) ? p.bride_hi : p.bride)
                   : ((p.lang !== 'en' && p.groom_hi) ? p.groom_hi : p.groom);
    const F = vt.f || {}, fnF = F.fn || ['tiro', 'allura'], fhF = F.fh || fnF;
    const a = Math.min(1, prog * 2.2);
    c.globalAlpha = a;
    c.textAlign = 'center';
    c.fillStyle = rgba(P.acc, .9);
    c.font = '400 ' + (W * .028) + 'px ' + fontStack(fhF[1], 'en');
    c.fillText(label.toUpperCase(), W / 2, H * .40 + (1 - a) * H * .02);
    c.fillStyle = P.head;
    c.font = '600 ' + (W * .085) + 'px ' + fontStack(fnF[0], 'hi');
    c.fillText(nm, W / 2, H * .50 + (1 - a) * H * .03);
    c.strokeStyle = rgba(P.acc, .75); c.lineWidth = W * .0022;
    const rw = W * .16 * a;
    c.beginPath(); c.moveTo(W / 2 - rw, H * .545); c.lineTo(W / 2 + rw, H * .545); c.stroke();
    c.globalAlpha = Math.max(0, Math.min(1, (prog - .35) / .4));
    c.fillStyle = P.ink; c.font = '400 ' + (W * .030) + 'px ' + fontStack((F.fb || fnF)[1], 'en');
    c.fillText(isB ? (p.msg ? '' : '') : '', W / 2, H * .60);
    c.globalAlpha = 1;
  }
  if (sc.k === 'shayari') {
    const line = (p.shayari || '').trim() || (p.lang === 'hi' ? PH.sh[1] : PH.sh[0]);
    const F = vt.f || {};
    const fbF = F.fb || ['notoserifdev', 'cormorant'];
    const fnF = F.fn || fbF;
    const fam = fontStack(fbF[0], 'hi');
    const size = W * .052, maxW = W * .74, lh = size * 1.5;
    c.font = '400 ' + size + 'px ' + fam;
    const words = line.split(/\s+/), lines = [];
    let cur = '';
    words.forEach(w => {
      const test = cur ? cur + ' ' + w : w;
      if (c.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
    });
    if (cur) lines.push(cur);
    const blockH = lines.length * lh;
    const y0 = H * .46 - blockH / 2;
    /* soft panel behind the couplet */
    const g = c.createLinearGradient(0, y0 - H * .07, 0, y0 + blockH + H * .05);
    g.addColorStop(0, rgba(P.b2, 0)); g.addColorStop(.5, rgba(P.b2, .55)); g.addColorStop(1, rgba(P.b2, 0));
    c.fillStyle = g; c.fillRect(0, y0 - H * .07, W, blockH + H * .12);
    /* opening quote */
    c.globalAlpha = Math.min(1, prog * 3);
    c.fillStyle = rgba(P.acc, .55);
    c.font = '600 ' + (W * .10) + 'px ' + fontStack('cormorant', 'en');
    c.textAlign = 'center'; c.fillText('“', W * .16, y0 - H * .005);
    /* lines reveal one after another */
    lines.forEach((ln, i) => {
      const a = Math.max(0, Math.min(1, (prog - i * .12) / .35));
      if (a <= 0) return;
      c.globalAlpha = a;
      c.fillStyle = i === lines.length - 1 ? P.head : P.ink;
      c.font = '400 ' + size + 'px ' + fam;
      c.textAlign = 'center';
      c.fillText(ln, W / 2, y0 + lh * (i + .8) + (1 - a) * H * .02);
    });
    /* gold rule that grows from the middle */
    const rw = W * .22 * Math.min(1, prog * 2);
    c.globalAlpha = Math.min(1, prog * 2); c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .0022;
    c.beginPath(); c.moveTo(W / 2 - rw, y0 + blockH + H * .035); c.lineTo(W / 2 + rw, y0 + blockH + H * .035); c.stroke();
    /* couple names under the rule */
    c.globalAlpha = Math.max(0, Math.min(1, (prog - .5) / .4));
    c.fillStyle = P.head; c.font = '600 ' + (W * .034) + 'px ' + fontStack(fnF[0], 'hi');
    const nm = (p.bride_hi && p.lang !== 'en' ? p.bride_hi : p.bride) + '  ·  ' +
               (p.groom_hi && p.lang !== 'en' ? p.groom_hi : p.groom);
    c.fillText(nm, W / 2, y0 + blockH + H * .095);
    c.globalAlpha = 1;
  }
  if (sc.k === 'cartoon') {
    /* beats: walk in -> namaste -> garland -> hearts */
    const walk = ease(clamp(prog / .3, 0, 1));
    const action = prog < .3 ? 'namaste' : prog < .62 ? 'garland' : 'wave';
    const h = H * .17;
    const bx = W * .36 + (1 - walk) * -W * .3, gx = W * .64 + (1 - walk) * W * .3;
    const by = H * .62 + Math.abs(Math.sin(prog * Math.PI * 6)) * H * .006 * (prog < .3 ? 1 : 0);
    /* falling petals */
    for (let i = 0; i < 14; i++) {
      const ph = (prog * .8 + i / 14) % 1;
      const px = W * (((i * 37) % 100) / 100), py = H * (ph * .9);
      c.fillStyle = rgba(i % 2 ? '#E58FA0' : '#F2C46B', .5 * (1 - ph));
      c.beginPath(); c.ellipse(px + Math.sin(ph * 6 + i) * W * .01, py, W * .009, W * .005, ph * 3, 0, 7); c.fill();
    }
    person(c, bx, by, h, P, 'bride', prog * 2, action);
    person(c, gx, by, h, P, 'groom', prog * 2 + .2, action);
    hearts(c, W, H, P, prog);
    txt(c, (p.bride_hi || p.bride) + ' & ' + (p.groom_hi || p.groom), cx, H * .76, W * .055, fn('hi'), '400', P.head, 'center', track);
    if (!hi) txt(c, p.bride + ' & ' + p.groom, cx, H * .8, W * .035, fn('en'), '400', rgba(P.ink, .9), 'center', 0);
  }
  if (sc.k === 'close' && p.qr && p.qr.on !== false && p.qr.text && G.SVQ) {
    const qs = W * .2, pad = qs * .1, box = qs + pad * 2, x = W / 2 - box / 2, y = H * .74;
    c.fillStyle = '#FFFFFF'; D.rrect(c, x, y, box, box, W * .012); c.fill();
    const qc = G.SVQ.canvas(p.qr.text, Math.round(qs));
    if (qc) c.drawImage(qc, x + pad, y + pad, qs, qs);
  }
  if (sc.k === 'close') {
    const cl = bi ? [PH.cl[1], PH.cl[0]] : hi ? [PH.cl[1]] : [PH.cl[0]];
    let y = H * .44;
    cl.forEach((t, i) => {
      y = para(c, t, cx, y + dy, W * (i ? .032 : .042), fb(i ? 'en' : 'hi'), '400', i ? rgba(P.ink, .85) : P.head, W * .8, 1.4, track) + H * .02;
    });
    txt(c, p.bride + ' & ' + p.groom, cx, H * .62, W * .045, fn('en'), '400', rgba(P.acc, .95), 'center', W * .004);
  }
  c.restore();
}

/* ---------- timeline ---------- */
function plan(vt, p) {
  const sc = (p && p.scenes && p.scenes.length) ? p.scenes : defaultScenes();
  const out = []; let t = 0;
  sc.forEach(s => {
    if (s.on === false) return;
    const dur = Math.max(1.2, Math.min(8, +s.dur || 3));
    out.push({k: s.k, t0: t, t1: t + dur, dur});
    t += dur;
  });
  if (!out.length) out.push({k:'open', t0:0, t1:3, dur:3});
  return out;
}
function total(p, vt) { const pl = plan(vt, p); return pl[pl.length - 1].t1; }

let off = null;
function renderFrame(c, W, H, vt, p, time) {
  const pl = plan(vt, p);
  const T = pl[pl.length - 1].t1;
  const t = Math.max(0, Math.min(T - .001, time));
  let i = pl.findIndex(s => t >= s.t0 && t < s.t1);
  if (i < 0) i = pl.length - 1;
  const sc = pl[i], prog = (t - sc.t0) / sc.dur;
  const P = p.pal || PAL[vt.pal] || PAL.ivory;
  scene(c, W, H, vt, p, sc, prog);
  /* transition into the next scene */
  const trans = p.trans || vt.trans;
  const next = pl[i + 1];
  if (next && prog > .82 && trans !== 'none') {
    const k = ease(clamp((prog - .82) / .18, 0, 1));
    if (!off || off.width !== W || off.height !== H) { off = document.createElement('canvas'); off.width = W; off.height = H; }
    const oc = off.getContext('2d');
    scene(oc, W, H, vt, p, next, 0);
    c.save();
    if (trans === 'crossfade' || trans === 'dip') c.globalAlpha = k;
    else if (trans === 'slide') { c.globalAlpha = 1; c.drawImage(off, (1 - k) * W * .18, 0); c.globalAlpha = k; c.drawImage(off, W * .18 * (1 - k), 0); }
    else if (trans === 'wipe') {
      c.globalAlpha = 1;
      c.save(); c.beginPath(); c.rect(0, 0, W * k, H); c.clip(); c.drawImage(off, 0, 0); c.restore();
      c.globalAlpha = 1;
    }
    if (trans !== 'wipe' && trans !== 'slide') c.drawImage(off, 0, 0);
    c.restore();
  }
}

G.SVDV = {VT, SCENES, defaultScenes, plan, total, renderFrame, scene};
})(window);
