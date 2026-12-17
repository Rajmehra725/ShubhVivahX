/* ShubhVivah 2.0 – app: editor, gallery, video maker, projects */
(() => {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const SV = window.SV, D = window.SVD, U = SV.U || {};
const VD = window.SVDV || {VT: [], SCENES: [], defaultScenes: () => [], plan: () => [], total: () => 12, renderFrame: () => {}};
const VT = VD.VT;
/* devotional artwork shipped with the site (prepared by tools/prepare_gods.py) */
const GODS = [['radhakrishna','Radha Krishna','राधा कृष्ण'],['shivparvati','Shiv Parvati','शिव पार्वती'],
  ['ramsita','Ram Sita','राम सीता'],['ganesh','Ganesh Ji','गणेश जी'],['vishnu','Vishnu Lakshmi','विष्णु लक्ष्मी'],
  ['rishi','Rishi Muni','ऋषि मुनि'],['devi','Devi Bride','देवी वधू'],['hanuman','Hanuman Ji','हनुमान जी'],
  ['baraat','Baraat','बारात']];
const GOD_TPL = {ganeshvandana:'ganesh', radhakrishna:'radhakrishna', shivparvati:'shivparvati',
  ramsita:'ramsita', lakshminarayan:'vishnu', devophoto:'ganesh', mandap:'ganesh', omtheme:'ganesh'};
const godSrc = id => id ? SV.root + 'static/gods/' + id + '.webp' : '';
const TPL = D.TEMPLATES, PAL = D.PAL, FM = D.FONTS;
const pg = document.body.dataset.page;
const L = k => (U[k] != null ? U[k] : k);

/* ---------------- storage ---------------- */
const ls = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
const del = k => { try { localStorage.removeItem(k); } catch (e) {} };

/* ---------------- project model ---------------- */
const DEF = {lang:'bi', tpl:0, palId:'', custom:null, bride:'Priya', groom:'Rohan', bride_hi:'प्रिया', groom_hi:'रोहन',
  date:'14 February 2027', time:'7:00 PM onwards', venue:'The Grand Palace, Jaipur, Rajasthan',
  fam:'With love: Sharma & Verma Families', msg:'Join us as we begin our journey together and celebrate with your blessings.',
  scale:100, size:'1080x1350', q:'720x1280', photo:'', photoPos:{x:.5,y:.5,z:1}, align:'center'};

const SIZES = ['1080x1350','1080x1920','1080x1080','1080x1600','1240x1748','1600x1080'];
const QS = ['1080x1920','1920x1080','1080x1080'];

function tplAt(i) { return TPL[Math.max(0, Math.min(TPL.length - 1, +i || 0))]; }
function tplFonts(t) { return {fhHi:t.fh[0], fhEn:t.fh[1], fnHi:t.fn[0], fnEn:t.fn[1], fbHi:t.fb[0], fbEn:t.fb[1]}; }

function norm(o) {
  const q = Object.assign({}, DEF, o || {}), d = {};
  d.tpl = Math.max(0, Math.min(TPL.length - 1, +q.tpl || 0));
  const T = tplAt(d.tpl), tf = tplFonts(T);
  d.palId = D.PALMAP[q.palId] ? q.palId : '';
  d.custom = q.custom && (q.custom.bg || q.custom.ink || q.custom.acc) ? {bg:q.custom.bg||'', ink:q.custom.ink||'', acc:q.custom.acc||''} : null;
  d.lang = ['bi','hi','en'].includes(q.lang) ? q.lang : 'bi';
  ['fhHi','fhEn','fnHi','fnEn','fbHi','fbEn'].forEach(k => {
    const ok = (k.endsWith('Hi') ? FM.hi : FM.en).some(f => f.id === q[k]);
    d[k] = ok ? q[k] : tf[k];
  });
  d.scale = Math.min(160, Math.max(60, +q.scale || 100));
  d.weight = ['400','600','700'].includes(q.weight) ? q.weight : '';
  d.ls = Math.min(20, Math.max(-5, +q.ls || 0));
  d.lh = Math.min(200, Math.max(80, +q.lh || 100));
  d.align = ['center','left','right'].includes(q.align) ? q.align : 'center';
  d.size = (SIZES.includes(q.size) || /^\d{3,4}x\d{3,4}$/.test(q.size || '')) ? q.size : '1080x1350';
  d.q = QS.includes(q.q) ? q.q : '1080x1920';
  d.photo = typeof q.photo === 'string' && q.photo.startsWith('data:image') ? q.photo : '';
  d.photoPos = {x:+((q.photoPos||{}).x ?? .5), y:+((q.photoPos||{}).y ?? .5), z:Math.min(2.5, Math.max(1, +((q.photoPos||{}).z) || 1))};
  d.vtpl = Math.max(0, Math.min(Math.max(0, VT.length - 1), +q.vtpl || 0));
  d.trans = ['crossfade','dip','slide','wipe','none'].includes(q.trans) ? q.trans : ((VT[d.vtpl]||{}).trans || 'crossfade');
  d.multi = q.multi !== false;
  d.page = Math.max(0, Math.min(4, +q.page || 0));
  d.events = Array.isArray(q.events) && q.events.length ? q.events.slice(0, 5).map(e => ({n: String(e.n || ''), d: String(e.d || ''), p: String(e.p || '')})) : null;
  const gm = GODS.find(x => x[0] === d.god);
  d.godNameHi = gm ? gm[2] : ''; d.godNameEn = gm ? gm[1] : '';
  d.qr = (q.qr && typeof q.qr.text === 'string' && q.qr.text.trim())
    ? {text: q.qr.text.slice(0, 300), pos: ['br','bl','tr','tl'].includes(q.qr.pos) ? q.qr.pos : 'br',
       size: Math.min(.26, Math.max(.08, +q.qr.size || .16)), on: q.qr.on !== false}
    : null;
  d.photoMode = ['none','auto','top','bottom','circle'].includes(q.photoMode) ? q.photoMode : 'auto';
  d.god = GODS.some(g => g[0] === q.god) ? q.god : '';
  d.godSrc = godSrc(d.god);
  d.audioLib = typeof q.audioLib === 'string' ? q.audioLib.slice(0, 40) : '';
  d.shayari = typeof q.shayari === 'string' ? q.shayari.slice(0, 300) : '';
  d.audioVol = Math.min(100, Math.max(0, +q.audioVol || 0)) || 100;
  d.photos = Array.isArray(q.photos) ? q.photos.filter(x => typeof x === 'string' && x.startsWith('data:image')).slice(0, 6) : [];
  d.scenes = Array.isArray(q.scenes) && q.scenes.length
    ? q.scenes.filter(x => x && x.k).slice(0, 8).map(x => ({k: String(x.k).slice(0, 12), dur: Math.min(8, Math.max(1.2, +x.dur || 3)), on: x.on !== false}))
    : VD.defaultScenes(VT[d.vtpl]);
  ['bride','groom','bride_hi','groom_hi','date','time','venue','fam','msg'].forEach(k => d[k] = typeof q[k] === 'string' ? q[k].slice(0, 400) : DEF[k]);
  const de = D.defaultEls(), src = Array.isArray(q.els) ? q.els : de;
  d.els = de.map(base => {
    const f = src.find(e => e && e.id === base.id) || {};
    return Object.assign({}, base, {
      vis: f.vis !== false, dx: +f.dx || 0, dy: +f.dy || 0,
      size: Math.min(2, Math.max(.5, +f.size || 1)), color: /^#[0-9a-f]{6}$/i.test(f.color || '') ? f.color : '',
      lh: 0, ls: 0, weight: ''
    });
  });
  (src.filter(e => e && e.role === 'custom' && e.id).slice(0, 8)).forEach(e => {
    d.els.push({id:String(e.id).slice(0,20), role:'custom', vis:e.vis !== false, dx:+e.dx||0, dy:+e.dy||0,
      size:Math.min(2, Math.max(.5, +e.size||1)), color:/^#[0-9a-f]{6}$/i.test(e.color||'')?e.color:'',
      text:{en:String((e.text||{}).en||'').slice(0,200), hi:String((e.text||{}).hi||'').slice(0,200)}});
  });
  return d;
}

function effPal() {
  const base = D.PALMAP[p.palId] || D.PALMAP[tplAt(p.tpl).pal] || D.PALMAP.ivory;
  if (!p.custom) return base;
  const bg = p.custom.bg || base.b1, ink = p.custom.ink || base.ink, acc = p.custom.acc || base.acc;
  return Object.assign({}, base, {b1:bg, b2:D.shade(bg, base.dark ? -.25 : -.14), ink:ink,
    head: p.custom.ink ? ink : base.head, acc:acc, dark: base.dark});
}

/* ---------------- render ---------------- */
let p = norm(ls('sv_cur') || {});
let T = tplAt(p.tpl);
let raf = 0, recording = false, curId = null, cvBound = false;
let ISV = false;

function view(pg) { return p; }
function project() { const q = Object.assign({}, p); q.pal = effPal(); return q; }
function thumbP(idx) { const t = tplAt(idx); return Object.assign({}, p, {tpl: idx, palId: '', custom: null, pal: D.PALMAP[t.pal]}); }
function drawStatic(c, t) {
  const q = project();
  if (ISV) {
    const vt = VT[q.vtpl] || VT[0];
    const T2 = VD.total(q, vt);
    VD.renderFrame(c.getContext('2d'), c.width, c.height, vt, q, t == null ? Math.min(T2 * .2, T2 - .05) : t);
  } else if (q.multi && D.renderPage) {
    D.renderPage(c.getContext('2d'), c.width, c.height, q, T, q.page || 0);
    p._rects = [];
  } else {
    D.render(c.getContext('2d'), c.width, c.height, q, T, null);
    p._rects = q._rects || [];
  }
}

/* ---------------- panel ---------------- */
function opt(v, t, sel) { return '<option value="' + v + '"' + (String(sel) === String(v) ? ' selected' : '') + '>' + t + '</option>'; }
function fontOpts(list, sel) { return list.map(f => opt(f.id, f.n, sel)).join(''); }

function panelHTML(isV) {
  const lang = SV.lang;
  const tplOpts = D.COLLS.map(([c, en, hi]) => {
    const items = TPL.filter(t => t.coll === c).map(t => opt(t.idx, t.n[lang === 'hi' ? 1 : 0], p.tpl)).join('');
    return '<optgroup label="' + (lang === 'hi' ? hi : en) + '">' + items + '</optgroup>';
  }).join('');
  const palOpts = '<option value="">' + L('themeAuto') + '</option>' +
    PAL.map(x => opt(x.id, x.n[lang === 'hi' ? 1 : 0], p.palId)).join('');
  const sizeOpts = SIZES.map(s => opt(s, s.replace('x', ' × '), p.size)).join('');
  const qOpts = QS.map(s => opt(s, s.replace('x', ' × '), p.q)).join('');
  return `
<section class="sec"><h2>${L('design')}</h2>
  <label class="fld">${L('template')}<select id="tplsel">${tplOpts}</select></label>
  <label class="fld">${L('theme')}<select id="palsel">${palOpts}</select></label>
  <div class="row3">
    <label class="fld">${L('bg')}<input type="color" id="cBg" value="${(p.custom && p.custom.bg) || effPal().b1}"></label>
    <label class="fld">${L('ink')}<input type="color" id="cInk" value="${(p.custom && p.custom.ink) || effPal().ink}"></label>
    <label class="fld">${L('accent')}<input type="color" id="cAcc" value="${(p.custom && p.custom.acc) || effPal().acc}"></label>
  </div>
  <button class="btn alt sm" id="palReset">${L('palReset')}</button>
  <label class="fld">${L('bgStyle')}<select data-k="orn">${['', 'plain','double','arch','mandala','peacock','floral','temple','lattice','deco','foil','lotus','wash','chain','palace','om','kalash','mandap','cartoon','bokeh','sunburst','rangoli','confetti','ring','marigoldbg'].map(k => opt(k, k ? L('bg_' + k) : L('bgAuto'), p.orn || '')).join('')}</select></label>
</section>

<section class="sec"><h2>${L('content')}</h2>
  <label class="fld">${L('lang')}<select data-k="lang">${opt('bi', L('bi'), p.lang)}${opt('hi', L('hi'), p.lang)}${opt('en', L('en'), p.lang)}</select></label>
  <div class="row2">
    <label class="fld">${L('bride')}<input data-k="bride" value="${esc(p.bride)}"></label>
    <label class="fld">${L('groom')}<input data-k="groom" value="${esc(p.groom)}"></label>
  </div>
  <div class="row2">
    <label class="fld">${L('bride_hi')}<input data-k="bride_hi" value="${esc(p.bride_hi)}"></label>
    <label class="fld">${L('groom_hi')}<input data-k="groom_hi" value="${esc(p.groom_hi)}"></label>
  </div>
  <div class="row2">
    <label class="fld">${L('date')}<input data-k="date" value="${esc(p.date)}"></label>
    <label class="fld">${L('time')}<input data-k="time" value="${esc(p.time)}"></label>
  </div>
  <label class="fld">${L('venue')}<input data-k="venue" value="${esc(p.venue)}"></label>
  <label class="fld">${L('fam')}<input data-k="fam" value="${esc(p.fam)}"></label>
  <label class="fld">${L('shayari')}<select id="shayari">${shayariOpts()}</select></label>
  <label class="fld">${L('msg')}<textarea data-k="msg" rows="3">${esc(p.msg)}</textarea></label>
</section>

<section class="sec"><h2>${L('type')}</h2>
  <div class="row2">
    <label class="fld">${L('hindi')} ${L('heading')}<select data-k="fhHi">${fontOpts(FM.hi, p.fhHi)}</select></label>
    <label class="fld">${L('english')} ${L('heading')}<select data-k="fhEn">${fontOpts(FM.en, p.fhEn)}</select></label>
  </div>
  <div class="row2">
    <label class="fld">${L('hindi')} ${L('names')}<select data-k="fnHi">${fontOpts(FM.hi, p.fnHi)}</select></label>
    <label class="fld">${L('english')} ${L('names')}<select data-k="fnEn">${fontOpts(FM.en, p.fnEn)}</select></label>
  </div>
  <div class="row2">
    <label class="fld">${L('hindi')} ${L('body')}<select data-k="fbHi">${fontOpts(FM.hi, p.fbHi)}</select></label>
    <label class="fld">${L('english')} ${L('body')}<select data-k="fbEn">${fontOpts(FM.en, p.fbEn)}</select></label>
  </div>
  <label class="fld">${L('size')} <b id="vScale">${p.scale}%</b><input type="range" min="60" max="160" value="${p.scale}" data-k="scale"></label>
  <div class="row2">
    <label class="fld">${L('weight')}<select data-k="weight">${opt('', L('auto'), p.weight)}${opt('400','400',p.weight)}${opt('600','600',p.weight)}${opt('700','700',p.weight)}</select></label>
    <label class="fld">${L('align')}<select data-k="align">${opt('center',L('center'),p.align)}${opt('left',L('left'),p.align)}${opt('right',L('right'),p.align)}</select></label>
  </div>
  <div class="row2">
    <label class="fld">${L('ls')} <b id="vLs">${p.ls}</b><input type="range" min="-5" max="20" value="${p.ls}" data-k="ls"></label>
    <label class="fld">${L('lh')} <b id="vLh">${p.lh}%</b><input type="range" min="80" max="200" value="${p.lh}" data-k="lh"></label>
  </div>
</section>

<section class="sec"><h2>${L('elements')}</h2>
  <ul id="ellist" class="elist"></ul>
  <div class="bt"><button class="btn alt sm" id="addText">+ ${L('addText')}</button>
  <button class="btn alt sm" id="undo">↶ ${L('undo')}</button><button class="btn alt sm" id="redo">↷ ${L('redo')}</button></div>
</section>

<section class="sec"><h2>${L('photo')}</h2>
  <label class="fld">${L('godArt')}<select id="godsel"><option value="">${L('godNone')}</option>${GODS.map(g => opt(g[0], g[SV.lang === 'hi' ? 2 : 1], p.god)).join('')}</select></label>
  <label class="fld">${L('upload')}<input type="file" id="photo" accept="image/*"></label>
  <label class="fld">${L('photoSlot')}<select data-k="photoMode">
    ${opt('auto', L('psAuto'), p.photoMode)}${opt('top', L('psTop'), p.photoMode)}${opt('bottom', L('psBottom'), p.photoMode)}
    ${opt('circle', L('psCircle'), p.photoMode)}${opt('none', L('psNone'), p.photoMode)}</select></label>
  <label class="fld">${L('zoom')} <b id="vZoom">${p.photoPos.z.toFixed(1)}×</b><input type="range" id="zoom" min="100" max="250" value="${Math.round(p.photoPos.z*100)}"></label>
  <div class="row2">
    <label class="fld">X<input type="range" id="px" min="0" max="100" value="${Math.round(p.photoPos.x*100)}"></label>
    <label class="fld">Y<input type="range" id="py" min="0" max="100" value="${Math.round(p.photoPos.y*100)}"></label>
  </div>
  <label class="fld">${L('cutTol')} <b id="vCut">32</b><input type="range" id="cutTol" min="6" max="90" value="32"></label>
  <div class="bt"><button class="btn alt sm" id="cutBg">${L('cutBg')}</button>
  <button class="btn alt sm" id="photoDel">${L('remove')}</button></div>
  <p class="hint">${L('cutHint')}</p>
</section>

<section class="sec"><h2>${L('qrTitle')}</h2>
  <label class="fld">${L('qrLink')}<input id="qrtext" type="url" inputmode="url" placeholder="https://" value="${esc(p.qr ? p.qr.text : '')}"></label>
  <div class="row2">
    <label class="fld">${L('qrPos')}<select id="qrpos">${['br','bl','tr','tl'].map(v => opt(v, L('qr_' + v), p.qr ? p.qr.pos : 'br')).join('')}</select></label>
    <label class="fld">${L('qrSize')} <b id="vQr">${p.qr ? Math.round(p.qr.size * 100) : 16}%</b><input type="range" id="qrsize" min="8" max="26" value="${p.qr ? Math.round(p.qr.size * 100) : 16}"></label>
  </div>
  <div class="bt"><button class="btn alt sm" id="qrdl">${L('qrDl')}</button>
    <button class="btn alt sm" id="qroff">${L('qrOff')}</button></div>
  <p class="hint">${L('qrHint')}</p>
</section>

<section class="sec"><h2>${L('pagesTitle')}</h2>
  <label class="fld">${L('multiSet')}<select data-k="multi">${opt('on', L('multiOn'), p.multi ? 'on' : 'off')}${opt('off', L('multiOff'), p.multi ? 'on' : 'off')}</select></label>
  <label class="fld">${L('showPage')}<select data-k="page">${[[0, L('pgCover')], [1, L('pgDeity')], [2, L('pgInvite')], [3, L('pgEvents')], [4, L('pgVenue')]].map(([i, t]) => opt(i, t, p.page)).join('')}</select></label>
  <p class="hint">${L('pagesHint')}</p>
</section>
<section class="sec"><h2>${L('format')}</h2>
  ${isV ? '<label class="fld">' + L('quality') + '<select data-k="q">' + qOpts + '</select></label>'
        : '<label class="fld">' + L('size') + '<select data-k="size">' + sizeOpts + '</select></label>' +
          '<div class="row3"><label class="fld">' + L('width') + '<input type="number" id="cw" min="400" max="4000" value="' + p.size.split('x')[0] + '"></label>' +
          '<label class="fld">' + L('height') + '<input type="number" id="ch" min="400" max="4000" value="' + p.size.split('x')[1] + '"></label>' +
          '<button class="btn alt sm" id="applySize" style="align-self:end">' + L('apply') + '</button></div>'}
</section>`;
}
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }


/* ---------------- video studio panel ---------------- */
function panelHTMLVideo() {
  const lang = SV.lang;
  const vtOpts = VT.map((v, i) => opt(i, v.n[lang === 'hi' ? 1 : 0], p.vtpl)).join('');
  const palOpts = '<option value="">' + L('themeAuto') + '</option>' + PAL.map(x => opt(x.id, x.n[lang === 'hi' ? 1 : 0], p.palId)).join('');
  const qOpts = QS.map(x => opt(x, x.replace('x', ' × '), p.q)).join('');
  const trOpts = [['crossfade', L('trCross')], ['dip', L('trDip')], ['slide', L('trSlide')], ['wipe', L('trWipe')], ['none', L('trNone')]]
    .map(([v, t]) => opt(v, t, p.trans)).join('');
  return `
<section class="sec"><h2>${L('videoTemplate')}</h2>
  <label class="fld">${L('template')}<select id="vtsel">${vtOpts}</select></label>
  <label class="fld">${L('theme')}<select id="palsel">${palOpts}</select></label>
  <div class="row3">
    <label class="fld">${L('bg')}<input type="color" id="cBg" value="${(p.custom && p.custom.bg) || effPal().b1}"></label>
    <label class="fld">${L('ink')}<input type="color" id="cInk" value="${(p.custom && p.custom.ink) || effPal().ink}"></label>
    <label class="fld">${L('accent')}<input type="color" id="cAcc" value="${(p.custom && p.custom.acc) || effPal().acc}"></label>
  </div>
  <button class="btn alt sm" id="palReset">${L('palReset')}</button>
  <label class="fld">${L('bgStyle')}<select data-k="orn">${['', 'plain','double','arch','mandala','peacock','floral','temple','lattice','deco','foil','lotus','wash','chain','palace','om','kalash','mandap','cartoon','bokeh','sunburst','rangoli','confetti','ring','marigoldbg'].map(k => opt(k, k ? L('bg_' + k) : L('bgAuto'), p.orn || '')).join('')}</select></label>
</section>

<section class="sec"><h2>${L('content')}</h2>
  <label class="fld">${L('lang')}<select data-k="lang">${opt('bi', L('bi'), p.lang)}${opt('hi', L('hi'), p.lang)}${opt('en', L('en'), p.lang)}</select></label>
  <div class="row2">
    <label class="fld">${L('bride')}<input data-k="bride" value="${esc(p.bride)}"></label>
    <label class="fld">${L('groom')}<input data-k="groom" value="${esc(p.groom)}"></label>
  </div>
  <div class="row2">
    <label class="fld">${L('bride_hi')}<input data-k="bride_hi" value="${esc(p.bride_hi)}"></label>
    <label class="fld">${L('groom_hi')}<input data-k="groom_hi" value="${esc(p.groom_hi)}"></label>
  </div>
  <div class="row2">
    <label class="fld">${L('date')}<input data-k="date" value="${esc(p.date)}"></label>
    <label class="fld">${L('time')}<input data-k="time" value="${esc(p.time)}"></label>
  </div>
  <label class="fld">${L('venue')}<input data-k="venue" value="${esc(p.venue)}"></label>
  <label class="fld">${L('fam')}<input data-k="fam" value="${esc(p.fam)}"></label>
  <label class="fld">${L('msg')}<textarea data-k="msg" rows="2">${esc(p.msg)}</textarea></label>
</section>

<section class="sec"><h2>${L('shayariTitle')}</h2>
  <label class="fld">${L('shayari')}<select id="shayari">${shayariOpts()}</select></label>
  <label class="fld">${L('shayariText')}<textarea id="shayaritxt" rows="3">${esc(p.shayari || '')}</textarea></label>
</section>
<section class="sec"><h2>${L('scenes')}</h2>
  <ul id="scenelist" class="elist"></ul>
  <label class="fld">${L('addScene')}<select id="addscene"><option value="">${L('addScenePick')}</option>${VD.SCENES.map(sc => '<option value="' + sc.k + '">' + sc.label[SV.lang === 'hi' ? 1 : 0] + '</option>').join('')}</select></label>
  <label class="fld">${L('transition')}<select data-k="trans">${trOpts}</select></label>
  <p class="hint">${L('total')} <b id="tot">${VD.total(p, VT[p.vtpl] || VT[0]).toFixed(1)}s</b></p>
</section>

<section class="sec"><h2>${L('type')}</h2>
  <div class="row2">
    <label class="fld">${L('hindi')} ${L('heading')}<select data-k="fhHi">${fontOpts(FM.hi, p.fhHi)}</select></label>
    <label class="fld">${L('english')} ${L('heading')}<select data-k="fhEn">${fontOpts(FM.en, p.fhEn)}</select></label>
  </div>
  <div class="row2">
    <label class="fld">${L('hindi')} ${L('names')}<select data-k="fnHi">${fontOpts(FM.hi, p.fnHi)}</select></label>
    <label class="fld">${L('english')} ${L('names')}<select data-k="fnEn">${fontOpts(FM.en, p.fnEn)}</select></label>
  </div>
  <div class="row2">
    <label class="fld">${L('hindi')} ${L('body')}<select data-k="fbHi">${fontOpts(FM.hi, p.fbHi)}</select></label>
    <label class="fld">${L('english')} ${L('body')}<select data-k="fbEn">${fontOpts(FM.en, p.fbEn)}</select></label>
  </div>
  <label class="fld">${L('combo')}<select id="combo">${comboOpts()}</select></label>
</section>

<section class="sec"><h2>${L('photo')}</h2>
  <label class="fld">${L('godArt')}<select id="godsel"><option value="">${L('godNone')}</option>${GODS.map(g => opt(g[0], g[SV.lang === 'hi' ? 2 : 1], p.god)).join('')}</select></label>
  <label class="fld">${L('uploadMulti')}<input type="file" id="photos" accept="image/*" multiple></label>
  <ul id="photolist" class="elist"></ul>
  <p class="hint">${L('photoHint')}</p>
</section>

<section class="sec"><h2>${L('audioTrack')}</h2>
  ${libInfo()}
  <label class="fld">${L('upload')} ${L('music')}<input type="file" id="music" accept="audio/*"></label>
  <label class="fld">${L('musicVol')} <b id="vAvol">${p.audioVol}%</b><input type="range" min="0" max="100" value="${p.audioVol}" data-k="audioVol"></label>
  <p class="hint">${L('audioHint')}</p>
</section>

<section class="sec"><h2>${L('qrTitle')}</h2>
  <label class="fld">${L('qrLink')}<input id="qrtext" type="url" inputmode="url" placeholder="https://" value="${esc(p.qr ? p.qr.text : '')}"></label>
  <div class="row2">
    <label class="fld">${L('qrPos')}<select id="qrpos">${['br','bl','tr','tl'].map(v => opt(v, L('qr_' + v), p.qr ? p.qr.pos : 'br')).join('')}</select></label>
    <label class="fld">${L('qrSize')} <b id="vQr">${p.qr ? Math.round(p.qr.size * 100) : 16}%</b><input type="range" id="qrsize" min="8" max="26" value="${p.qr ? Math.round(p.qr.size * 100) : 16}"></label>
  </div>
  <div class="bt"><button class="btn alt sm" id="qrdl">${L('qrDl')}</button>
    <button class="btn alt sm" id="qroff">${L('qrOff')}</button></div>
  <p class="hint">${L('qrHint')}</p>
</section>

<section class="sec"><h2>${L('pagesTitle')}</h2>
  <label class="fld">${L('multiSet')}<select data-k="multi">${opt('on', L('multiOn'), p.multi ? 'on' : 'off')}${opt('off', L('multiOff'), p.multi ? 'on' : 'off')}</select></label>
  <label class="fld">${L('showPage')}<select data-k="page">${[[0, L('pgCover')], [1, L('pgDeity')], [2, L('pgInvite')], [3, L('pgEvents')], [4, L('pgVenue')]].map(([i, t]) => opt(i, t, p.page)).join('')}</select></label>
  <p class="hint">${L('pagesHint')}</p>
</section>
<section class="sec"><h2>${L('format')}</h2>
  <label class="fld">${L('videoFormat')}<select data-k="q">${qOpts}</select></label>
</section>`;
}

/* extracted-audio library (saved by the audio tool) */
function libGet() { try { const v = JSON.parse(localStorage.getItem('sv_audio') || 'null'); return v && v.data ? v : null; } catch (e) { return null; } }
function libInfo() {
  const a = libGet();
  if (!a) return '<p class="hint">' + L('audioNone') + '</p>';
  return '<div class="libbox"><b>' + esc(a.name) + '</b> · ' + (+a.dur || 0).toFixed(1) + 's' +
    (p.audioLib ? ' <span class="ok">' + L('audioUsing') + '</span>' : '') +
    '<div class="bt"><button class="btn sm" id="useLib">' + (p.audioLib ? L('audioStop') : L('audioUse')) + '</button></div></div>';
}

/* wedding shayari — tap one and it becomes the card message */
const SHAYARI = [
 ['दो दिलों का मिलन आज हो रहा है, सात जन्मों का वादा आज हो रहा है।','Two hearts are joined today, a promise for seven lifetimes.'],
 ['तेरे संग हर रस्म सुहानी लगती है, तेरे बिना अधूरी हर कहानी लगती है।','Every ritual feels lovely with you; every story is unfinished without you.'],
 ['फूलों की खुशबू, दीयों की रोशनी, आपके आशीर्वाद से पूरी हो हमारी कहानी।','The scent of flowers, the glow of lamps — your blessings complete our story.'],
 ['हाथों में हाथ हो, साथ में सारा जहान हो, बस इतना ही सपना है।','Hand in hand, the whole world beside us — that is all we dream of.'],
 ['सात वचनों का बंधन, प्रेम का आंगन, आज से हम दो नहीं एक हैं।','A bond of seven vows, a courtyard of love — from today we are one, not two.'],
 ['मेहंदी की महक, संगीत की धुन, और आपका साथ — बस यही तो जन्नत है।','The scent of mehndi, the tune of sangeet, and your presence — that is heaven.'],
 ['दुआ है कि हर खुशी आपके कदम चूमे, और गम आपका चेहरा न देख सके।','A prayer that every joy kisses your feet, and sorrow never sees your face.'],
 ['रिश्ता यह नया सही, पर भरोसा पुराना है, दिल से दिल का यह वादा निभाना है।','The bond is new, but the trust is old — a heart-to-heart promise to keep.'],
 ['आज की रात चाँद भी शरमाया है, देखो हमारा सपना सच हो आया है।','Even the moon is shy tonight — our dream has come true.'],
 ['हल्दी की रस्म, रिंग की रस्म, सब में तेरा ही नाम लिखा है।','Haldi, ring, every ritual — your name is written in all of them.']
];
function shayariOpts() {
  return '<option value="">' + L('shayariNone') + '</option>' +
    SHAYARI.map((s, i) => '<option value="' + i + '">' + esc(s[SV.lang === 'hi' ? 0 : 1].slice(0, 46)) + '…</option>').join('');
}

/* ready-made font combinations */
const COMBOS = [
  ['royal',   ['tiro','cinzel','tiro','cinzel','notoserifdev','cormorant']],
  ['script',  ['notoserifdev','playfair','kalam','greatvibes','mukta','lora']],
  ['modern',  ['notosansdev','poppins','notosansdev','montserrat','hind','poppins']],
  ['luxe',    ['tiro','cinzel','tiro','allura','notoserifdev','librebask']],
  ['editorial',['notosansdev','playfair','notosansdev','librebask','hind','montserrat']],
  ['traditional',['notoserifdev','cinzel','kalam','lora','mukta','librebask']]
];
function comboOpts() { return '<option value="">' + L('comboNone') + '</option>' + COMBOS.map((c, i) => opt(i, L('combo_' + c[0]), '')).join(''); }

/* ---------------- scene timeline ---------------- */
function renderScenes() {
  const ul = $('#scenelist'); if (!ul) return;
  const cv = $('#cv');
  ul.innerHTML = '';
  const lbl = k => { const s = VD.SCENES.find(x => x.k === k) || {label:[k, k]}; return s.label[SV.lang === 'hi' ? 1 : 0]; };
  p.scenes.forEach((sc, i) => {
    const li = document.createElement('li');
    li.className = 'el' + (sc.on === false ? ' off' : '');
    const nm = document.createElement('span'); nm.className = 'nm';
    nm.textContent = lbl(sc.k);
    const dur = document.createElement('input');
    dur.type = 'range'; dur.min = 1.2; dur.max = 8; dur.step = .1; dur.value = sc.dur; dur.className = 'scdur';
    dur.title = sc.dur.toFixed(1) + 's';
    const tot = () => { const t = $('#tot'); if (t) t.textContent = VD.total(p, VT[p.vtpl] || VT[0]).toFixed(1) + 's'; };
    dur.oninput = () => { sc.dur = +dur.value; dur.title = sc.dur.toFixed(1) + 's'; tot(); commit(); drawStatic(cv); };
    const mk = (t, ti, fn) => { const b = document.createElement('button'); b.className = 'ic'; b.textContent = t; b.title = ti; b.onclick = fn; return b; };
    li.append(nm, dur,
      mk(sc.on === false ? '◌' : '◉', L('show'), () => { sc.on = sc.on === false; commit(); renderScenes(); drawStatic(cv); }),
      mk('↑', L('up'), () => { if (i > 0) { p.scenes.splice(i - 1, 0, p.scenes.splice(i, 1)[0]); commit(); renderScenes(); drawStatic(cv); } }),
      mk('↓', L('down'), () => { if (i < p.scenes.length - 1) { p.scenes.splice(i + 1, 0, p.scenes.splice(i, 1)[0]); commit(); renderScenes(); drawStatic(cv); } }));
    ul.append(li);
  });
  const t = $('#tot');
  if (t) t.textContent = VD.total(p, VT[p.vtpl] || VT[0]).toFixed(1) + 's';
}

/* ---------------- photo list (video slideshow) ---------------- */
function renderPhotos() {
  const ul = $('#photolist'); if (!ul) return;
  const cv = $('#cv');
  ul.innerHTML = '';
  if (!p.photos.length) { ul.innerHTML = '<li class="empty">' + L('noPhotos') + '</li>'; return; }
  p.photos.forEach((src, i) => {
    const li = document.createElement('li'); li.className = 'el';
    const im = document.createElement('img'); im.src = src; im.className = 'thumb';
    const nm = document.createElement('span'); nm.className = 'nm'; nm.textContent = L('photo') + ' ' + (i + 1);
    const mk = (t, ti, fn) => { const b = document.createElement('button'); b.className = 'ic'; b.textContent = t; b.title = ti; b.onclick = fn; return b; };
    li.append(im, nm,
      mk('↑', L('up'), () => { if (i > 0) { p.photos.splice(i - 1, 0, p.photos.splice(i, 1)[0]); commit(true); renderPhotos(); drawStatic(cv); } }),
      mk('↓', L('down'), () => { if (i < p.photos.length - 1) { p.photos.splice(i + 1, 0, p.photos.splice(i, 1)[0]); commit(true); renderPhotos(); drawStatic(cv); } }),
      mk('✕', L('del_'), () => { p.photos.splice(i, 1); commit(true); renderPhotos(); drawStatic(cv); }));
    ul.append(li);
  });
}

/* ---------------- element list ---------------- */
const ELNAME = {bless:'bless', title:'title', div:'divider', names:'names', join:'join', msg:'message', date:'date', time:'time', venue:'venue', fam:'family', custom:'custom'};
function renderEls() {
  const ul = $('#ellist'); if (!ul) return;
  ul.innerHTML = '';
  p.els.forEach((el, i) => {
    const li = document.createElement('li');
    li.className = 'el' + (el.vis === false ? ' off' : '');
    const name = document.createElement('span'); name.className = 'nm';
    name.textContent = el.role === 'custom' ? (L('custom') + ' ' + (el.text ? (el.text.en || el.text.hi || '').slice(0, 14) : '')) : L(ELNAME[el.role] || el.role);
    const mk = (txt, title, fn, cls) => { const b = document.createElement('button'); b.className = 'ic ' + (cls || ''); b.textContent = txt; b.title = title; b.onclick = fn; return b; };
    li.append(name,
      mk(el.vis === false ? '◌' : '◉', L('show'), () => { el.vis = el.vis === false; commit(false); }),
      mk('↑', L('up'), () => { if (i > 0) { p.els.splice(i - 1, 0, p.els.splice(i, 1)[0]); commit(false); } }),
      mk('↓', L('down'), () => { if (i < p.els.length - 1) { p.els.splice(i + 1, 0, p.els.splice(i, 1)[0]); commit(false); } }),
      mk('⧉', L('dup'), () => dupEl(el)),
      mk('✕', L('del_'), () => delEl(el, i)));
    ul.append(li);
  });
}
function dupEl(el) {
  if (p.els.length > 24) return;
  if (el.role === 'custom') {
    p.els.splice(p.els.indexOf(el) + 1, 0, Object.assign({}, el, {id:'c' + Date.now().toString(36), dx:(el.dx||0), dy:(el.dy||0) + 30, text:Object.assign({}, el.text)}));
  } else {
    const t = el.role === 'names' ? {en:p.bride + ' & ' + p.groom, hi:p.bride_hi + ' & ' + p.groom_hi} : {en:el.role, hi:el.role};
    p.els.push({id:'c' + Date.now().toString(36), role:'custom', vis:true, dx:0, dy:40, size:el.size || 1, color:'', text:t});
  }
  commit(false);
}
function delEl(el, i) {
  if (el.role === 'custom') p.els.splice(i, 1); else el.vis = false;
  commit(false);
}

/* ---------------- history ---------------- */
let hist = [], hpos = -1, tmr = 0;
function snapshot() { return JSON.stringify(p); }
function pushHist() {
  const s = snapshot();
  if (hist[hpos] === s) return;
  hist = hist.slice(0, hpos + 1); hist.push(s);
  if (hist.length > 40) hist.shift();
  hpos = hist.length - 1;
}
function commit(saveNow) {
  clearTimeout(tmr);
  tmr = setTimeout(() => { pushHist(); ls('sv_cur', p); }, 350);
  if (saveNow) { pushHist(); ls('sv_cur', p); }
  if ($('#ellist')) renderEls();
}
function undo() { if (hpos > 0) { hpos--; p = norm(JSON.parse(hist[hpos])); T = tplAt(p.tpl); editor(ISV); } }
function redo() { if (hpos < hist.length - 1) { hpos++; p = norm(JSON.parse(hist[hpos])); T = tplAt(p.tpl); editor(ISV); } }

/* ---------------- editor ---------------- */
function editor(isV) {
  const cv = $('#cv'), panel = $('#panel');
  const buildPanel = () => isV ? panelHTMLVideo() : panelHTML(false);
  panel.innerHTML = buildPanel();
  const size = () => { const [w, h] = (isV ? p.q : p.size).split('x').map(Number); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } };
  const R = (t) => { if (recording && t == null) return; cancelAnimationFrame(raf); if (t == null) drawStatic(cv); };
  const say = m => { const s = $('#st'); if (s) s.textContent = m; };

  const apply = (k, v) => {
    if (k === 'scale' || k === 'ls' || k === 'lh' || k === 'tpl' || k === 'page') v = +v;
    if (k === 'multi') v = v === 'on';
    if (k === 'tpl' && p.tpl === v) return;
    p[k] = v;
    if (k === 'tpl') { T = tplAt(v); Object.assign(p, tplFonts(T)); p.palId = ''; p.custom = null; const g = GOD_TPL[T.id]; if (g) { p.god = g; p.godSrc = godSrc(g); } panel.innerHTML = buildPanel(); wire(); }
    if (k === 'vtpl') { const vv = VT[v] || VT[0]; p.vtpl = v; p.trans = vv.trans; p.scenes = VD.defaultScenes(vv); Object.assign(p, {fhHi:vv.f.fh[0], fhEn:vv.f.fh[1], fnHi:vv.f.fn[0], fnEn:vv.f.fn[1], fbHi:vv.f.fb[0], fbEn:vv.f.fb[1]}); p.palId = ''; p.custom = null; panel.innerHTML = buildPanel(); wire(); }
    if (k === 'size' || k === 'q') size();
    if (k === 'lang') { p.lang = v; }
    commit();
    drawStatic(cv);
  };
  $$('[data-k]').forEach(e => {
    const h = () => apply(e.dataset.k, e.value);
    e.addEventListener('input', h); e.addEventListener('change', h);
  });
  const bind = (sel, fn) => { const e = $(sel); if (!e) return; e.addEventListener('input', fn); e.addEventListener('change', fn); };

  bind('#tplsel', e => apply('tpl', e.target.value));
  bind('#vtsel', e => apply('vtpl', e.target.value));
  if ($('#combo')) $('#combo').onchange = e => {
    const c = COMBOS[+e.target.value];
    if (c) { const k = c[1]; p.fhHi = k[0]; p.fhEn = k[1]; p.fnHi = k[2]; p.fnEn = k[3]; p.fbHi = k[4]; p.fbEn = k[5]; commit(true); panel.innerHTML = buildPanel(); wire(); drawStatic(cv); }
  };
  const qrSet = () => {
    const t = ($('#qrtext') && $('#qrtext').value.trim()) || '';
    if (!t) { p.qr = null; } else {
      p.qr = {text: t, pos: ($('#qrpos') && $('#qrpos').value) || 'br',
              size: ((+($('#qrsize') && $('#qrsize').value) || 16) / 100), on: true};
    }
    commit(); drawStatic(cv);
  };
  ['#qrtext', '#qrpos', '#qrsize'].forEach(sel => {
    const el = $(sel); if (!el) return;
    el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'input', () => {
      if (sel === '#qrsize') { const b = $('#vQr'); if (b) b.textContent = el.value + '%'; }
      qrSet();
    });
  });
  if ($('#qrdl')) $('#qrdl').onclick = () => {
    const t = ($('#qrtext') && $('#qrtext').value.trim()) || '';
    if (!t || !window.SVQ) { say(L('qrNeed')); return; }
    const c = window.SVQ.canvas(t, 900);
    if (c) c.toBlob(b => b && dl(b, 'shubhvivah-qr.png'), 'image/png');
  };
  if ($('#qroff')) $('#qroff').onclick = () => {
    p.qr = null; if ($('#qrtext')) $('#qrtext').value = ''; commit(true); drawStatic(cv);
  };
  if ($('#shayari')) $('#shayari').addEventListener('change', e => {
    const i = +e.target.value;
    if (isNaN(i) || !SHAYARI[i]) return;
    const txt = SHAYARI[i][SV.lang === 'hi' ? 0 : 1];
    if (isV) {
      p.shayari = txt;
      const ta = $('#shayaritxt'); if (ta) ta.value = txt;
    } else {
      p.msg = txt;
      const ta = $('[data-k="msg"]'); if (ta) ta.value = txt;
    }
    commit(true); drawStatic(cv);
  });
  if ($('#shayaritxt')) $('#shayaritxt').addEventListener('input', e => {
    p.shayari = e.target.value; commit(); drawStatic(cv);
  });
  if ($('#godsel')) $('#godsel').addEventListener('change', e => {
    p.god = e.target.value; p.godSrc = godSrc(p.god); commit(true); drawStatic(cv);
  });
  if ($('#useLib')) $('#useLib').onclick = () => { p.audioLib = p.audioLib ? '' : 'lib'; commit(true); panel.innerHTML = buildPanel(); wire(); };
  if ($('#addscene')) $('#addscene').addEventListener('change', e => {
    const k = e.target.value; if (!k) return;
    if (p.scenes.length >= 10) { e.target.value = ''; return; }
    const sc = VD.SCENES.find(x => x.k === k) || {k, dur: 3};
    p.scenes.push({k: sc.k, dur: sc.dur || 3, on: true});
    e.target.value = ''; commit(true); renderScenes(); drawStatic(cv);
  });
  if ($('#scenelist')) renderScenes();
  if ($('#photolist')) renderPhotos();
  if ($('#photos')) $('#photos').onchange = e => {
    const files = [...e.target.files].slice(0, 6); e.target.value = '';
    let left = 6 - p.photos.length;
    files.slice(0, Math.max(0, left)).forEach(f => {
      const r = new FileReader();
      r.onload = () => { p.photos.push(r.result); commit(true); renderPhotos(); drawStatic(cv); };
      r.readAsDataURL(f);
    });
    if (files.length > left) say(L('photoMax'));
  };
  bind('#palsel', e => { p.palId = e.target.value; p.custom = null; commit(); drawStatic(cv); });
  bind('#cBg', e => { p.custom = Object.assign({bg:'',ink:'',acc:''}, p.custom, {bg:e.target.value}); commit(); drawStatic(cv); });
  bind('#cInk', e => { p.custom = Object.assign({bg:'',ink:'',acc:''}, p.custom, {ink:e.target.value}); commit(); drawStatic(cv); });
  bind('#cAcc', e => { p.custom = Object.assign({bg:'',ink:'',acc:''}, p.custom, {acc:e.target.value}); commit(); drawStatic(cv); });
  if ($('#applySize')) $('#applySize').onclick = () => {
    const w = Math.min(4000, Math.max(400, +$('#cw').value || 1080)), h = Math.min(4000, Math.max(400, +$('#ch').value || 1350));
    p.size = w + 'x' + h; size(); commit(true); drawStatic(cv); say(w + ' × ' + h);
  };
  $('#palReset').onclick = () => { p.custom = null; p.palId = ''; commit(true); panel.innerHTML = buildPanel(); wire(); drawStatic(cv); };

  bind('#photo', e => {
    const f = e.target.files[0]; if (!f) return;
    if (f.size > 6e6) { say(L('photoBig')); return; }
    const r = new FileReader();
    r.onload = () => { p.photo = r.result; p.photoPos = {x:.5,y:.5,z:1}; commit(true); if (!['photo'].includes(T.lay)) { const pi = TPL.findIndex(t => t.lay === 'photo'); if (pi >= 0) { T = TPL[pi]; p.tpl = pi; } } panel.innerHTML = buildPanel(); wire(); drawStatic(cv); };
    r.readAsDataURL(f);
  });
  bind('#zoom', e => { p.photoPos.z = +e.target.value / 100; $('#vZoom').textContent = p.photoPos.z.toFixed(1) + '×'; commit(); drawStatic(cv); });
  bind('#px', e => { p.photoPos.x = +e.target.value / 100; commit(); drawStatic(cv); });
  bind('#py', e => { p.photoPos.y = +e.target.value / 100; commit(); drawStatic(cv); });
  if ($('#photoDel')) $('#photoDel').onclick = () => { p.photo = ''; commit(true); drawStatic(cv); };
  if ($('#cutTol')) $('#cutTol').oninput = e => { const b = $('#vCut'); if (b) b.textContent = e.target.value; };
  if ($('#cutBg')) $('#cutBg').onclick = async () => {
    if (!p.photo) { say(L('cutNoPhoto')); return; }
    say(L('cutWorking'));
    try {
      const out = await window.SVC.cut(p.photo, +($('#cutTol').value || 32));
      p.photo = out; commit(true); drawStatic(cv); say(L('cutDone'));
    } catch (e) { say(L('cutFail')); }
  };
  if ($('#addText')) $('#addText').onclick = () => {
    p.els.push({id:'c' + Date.now().toString(36), role:'custom', vis:true, dx:0, dy:60, size:1, color:'', text:{en:'New text', hi:'नया टेक्स्ट'}});
    commit(true); renderEls(); drawStatic(cv);
  };
  if ($('#undo')) $('#undo').onclick = undo;
  if ($('#redo')) $('#redo').onclick = redo;

  function wire() { editor(isV); }
  /* live sliders labels */
  const lb = (id, k, suf) => { const el = $('[data-k="' + k + '"]'); if (el) el.addEventListener('input', () => { const b = $(id); if (b) b.textContent = el.value + (suf || ''); }); };
  lb('#vScale', 'scale', '%'); lb('#vLs', 'ls', ''); lb('#vLh', 'lh', '%');

  /* drag elements on canvas */
  let drag = null;
  if (cvBound) { size(); renderEls(); drawStatic(cv); document.fonts.ready.then(() => drawStatic(cv)); }
  else { cvBound = true; bindDrag(); }
  function bindDrag() {
  cv.addEventListener('pointerdown', e => {
    const r = cv.getBoundingClientRect(), sx = cv.width / r.width, sy = cv.height / r.height;
    const x = (e.clientX - r.left) * sx, y = (e.clientY - r.top) * sy;
    const hits = (p._rects || []).filter(q => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h);
    if (!hits.length) return;
    const hit = hits[hits.length - 1];
    drag = {el: hit.el, x, y, dx: hit.el.dx || 0, dy: hit.el.dy || 0};
    cv.setPointerCapture(e.pointerId); cv.classList.add('dragging');
  });
  cv.addEventListener('pointermove', e => {
    if (!drag) return;
    const r = cv.getBoundingClientRect(), sx = cv.width / r.width, sy = cv.height / r.height;
    drag.el.dx = drag.dx + (e.clientX - r.left) * sx - drag.x;
    drag.el.dy = drag.dy + (e.clientY - r.top) * sy - drag.y;
    drawStatic(cv);
  });
  cv.addEventListener('pointerup', () => { if (drag) { drag = null; cv.classList.remove('dragging'); commit(); } });
  }

  window.__svRedraw = () => { const c = $('#cv'); if (c && !recording) drawStatic(c); };
  size(); renderEls(); drawStatic(cv);
  document.fonts.ready.then(() => drawStatic(cv));
  setTimeout(() => drawStatic(cv), 600);
  pushHist();
  document.body.classList.add('ready');

  /* ---------- actions ---------- */
  const fn = () => { const s = ((p.bride || '') + ' ' + (p.groom || '')).replace(/[^\w\u0900-\u097F-]+/g, '-').replace(/^-+|-+$/g, ''); return s || 'shubhvivah-invitation'; };
  const dl = (b, n) => { const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = n; a.style.display = 'none'; document.body.append(a); a.click(); setTimeout(() => { a.remove(); URL.revokeObjectURL(a.href); }, 4e3); };

  if (!isV) {
    $('#png').onclick = () => { drawStatic(cv); cv.toBlob(b => b && dl(b, fn() + '.png'), 'image/png'); say(L('exporting')); };
    $('#jpg').onclick = () => { drawStatic(cv); cv.toBlob(b => b && dl(b, fn() + '.jpg'), 'image/jpeg', .93); say(L('exporting')); };
    const pdfBtn = $('#pdf');
    if (pdfBtn) pdfBtn.onclick = async () => {
      drawStatic(cv); say(L('exporting'));
      try {
        let src = cv;
        if (p.multi && D.renderPage) {
          const q = project(), pages = [];
          for (let i = 0; i < 5; i++) {
            const c2 = document.createElement('canvas');
            c2.width = cv.width; c2.height = cv.height;
            D.renderPage(c2.getContext('2d'), c2.width, c2.height, q, T, i);
            pages.push(c2);
          }
          src = pages;
        }
        const blob = await window.SVP.makePdf(src, .92);
        dl(blob, fn() + '.pdf');
        say(L('pdfDone') + ' · ' + (blob.size / 1048576).toFixed(1) + ' MB');
      } catch (e) { say(L('pdfFail')); }
    };
  } else {
    const DUR = () => isV ? VD.total(p, VT[p.vtpl] || VT[0]) : 14;
    const play = end => {
      cancelAnimationFrame(raf);
      const t0 = performance.now(), total = DUR();
      const f = n => {
        const t = (n - t0) / 1000;
        drawStatic(cv, Math.min(t, total));
        if (t < total) raf = requestAnimationFrame(f); else if (end) end();
      };
      raf = requestAnimationFrame(f);
    };
    let auEl = null;
    const audioSrc = () => {
      const mf = $('#music') && $('#music').files[0];
      if (mf) return URL.createObjectURL(mf);
      const l = libGet();
      return (p.audioLib && l) ? l.data : null;
    };
    const audioStart = () => {
      const src = audioSrc(); if (!src) return;
      auEl = new Audio(src);
      auEl.loop = true; auEl.volume = (p.audioVol || 100) / 100;
      auEl.play().catch(() => {});
    };
    const audioStop = () => { if (auEl) { auEl.pause(); auEl.currentTime = 0; auEl = null; } };
    const DURV = () => VD.total(p, VT[p.vtpl] || VT[0]);
    $('#play').onclick = () => {
      if (recording) return;
      audioStart();
      play(() => audioStop());
    };
    $('#rec').onclick = async () => {
      if (recording) return;
      /* prefer the combination phones and WhatsApp actually play: H.264 + AAC, then VP8/Opus */
      const mt = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/webm;codecs=vp8,opus',
                  'video/webm;codecs=vp9,opus', 'video/mp4', 'video/webm']
        .find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m));
      if (!mt) { say(L('nomr')); return; }
      const rb = $('#rec'), pb = $('#play');
      recording = true; rb.disabled = true; pb.disabled = true; say(L('rec'));
      const st = cv.captureStream(30);
      let audioTracked = false;
      let au, ac;
      const mf = $('#music') && $('#music').files[0];
      const libA = !mf && p.audioLib ? libGet() : null;
      const done = () => { st.getTracks().forEach(t => t.stop()); if (au) { au.pause(); au.removeAttribute('src'); } if (ac) ac.close(); recording = false; rb.disabled = false; pb.disabled = false; };
      try {
        if (mf || libA) {
          ac = new (window.AudioContext || window.webkitAudioContext)();
          await ac.resume();
          au = new Audio(libA ? libA.data : URL.createObjectURL(mf));
          const src = ac.createMediaElementSource(au);
          const gain = ac.createGain();
          const total = DUR(), fade = Math.min(1, total * .1);
          gain.gain.setValueAtTime((p.audioVol || 100) / 100, ac.currentTime);
          gain.gain.setValueAtTime((p.audioVol || 100) / 100, ac.currentTime + Math.max(0, total - fade));
          gain.gain.linearRampToValueAtTime(0.0001, ac.currentTime + total);
          src.connect(gain);
          const dst = ac.createMediaStreamDestination();
          gain.connect(dst);
          dst.stream.getAudioTracks().forEach(t => { audioTracked = true; st.addTrack(t); });
        }
        const ch = [];
        const mr = new MediaRecorder(st, {mimeType: mt, videoBitsPerSecond: 8e6});
        mr.ondataavailable = e => e.data.size && ch.push(e.data);
        mr.onerror = () => { cancelAnimationFrame(raf); done(); say(L('nomr')); };
        mr.onstop = () => {
          const blob = new Blob(ch, {type: mr.mimeType || mt.split(';')[0]});
          const hasAudio = audioTracked && blob.size > 0;
          if (blob.size) dl(blob, fn() + (mt.includes('mp4') ? '.mp4' : '.webm'));
          const info = DUR().toFixed(1) + 's · ' + (blob.size / 1048576).toFixed(1) + ' MB · ' +
                       (hasAudio ? L('audioOk') : L('audioMissing'));
          done(); say(blob.size ? L('done') + ' — ' + info : L('nomr'));
        };
        mr.start();
        if (au) { au.loop = true; au.volume = (p.audioVol || 100) / 100; au.play(); }
        play(() => setTimeout(() => { try { mr.stop(); } catch (x) { done(); } }, 400));
      } catch (e) { cancelAnimationFrame(raf); done(); say(L('nomr')); }
    };
  }

  $('#save').onclick = () => {
    const list = ls('sv_p') || [], j = JSON.stringify(p);
    let i = curId ? list.findIndex(a => a.id === curId) : -1;
    if (i < 0) i = list.findIndex(a => a.type === pg && JSON.stringify(norm(a.p)) === j);
    const rec = {id: i < 0 ? Date.now().toString(36) : list[i].id, name: ((p.bride || '') + ' & ' + (p.groom || '')).trim(), type: pg, tpl: p.tpl, ts: Date.now(), p: Object.assign({}, p)};
    if (i < 0) list.unshift(rec); else list[i] = rec;
    curId = rec.id; ls('sv_p', list); ls('sv_cur', p); say(L('saved'));
  };
  $('#exp').onclick = () => dl(new Blob([JSON.stringify({schema:2, project: p}, null, 1)], {type: 'application/json'}), fn() + '.json');
  $('#imp').onchange = e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    f.text().then(t => {
      try {
        const j = JSON.parse(t); p = norm(j.project || j); T = tplAt(p.tpl); curId = null;
        ls('sv_cur', p); panel.innerHTML = buildPanel(); wire(); size(); renderEls(); drawStatic(cv); pushHist(); say(L('imported'));
      } catch (x) { say(L('bad')); }
    });
  };
}

/* ---------------- gallery ---------------- */
const FAV = () => ls('sv_fav') || [], REC = () => ls('sv_rec') || [];
function gallery() {
  const grid = $('#grid'), bar = $('#filters');
  const state = {coll:'all', pal:'all', lang:'all', q:'', sort:'featured'};
  bar.innerHTML =
    '<div class="chips" id="colls">' + [['all', L('all')]].concat(D.COLLS.map(c => [c[0], SV.lang === 'hi' ? c[2] : c[1]])).map(([v, t]) => '<button class="chip' + (v === 'all' ? ' on' : '') + '" data-coll="' + v + '">' + t + '</button>').join('') + '</div>' +
    '<div class="row3">' +
      '<label class="fld">' + L('theme') + '<select id="fPal"><option value="all">' + L('all') + '</option>' + PAL.map(x => opt(x.id, x.n[SV.lang === 'hi' ? 1 : 0], 'all')).join('') + '</select></label>' +
      '<label class="fld">' + L('lang') + '<select id="fLang">' + opt('all', L('all'), 'all') + opt('bi', L('bi'), 'all') + opt('hi', L('hi'), 'all') + opt('en', L('en'), 'all') + '</select></label>' +
      '<label class="fld">' + L('sort') + '<select id="fSort">' + opt('featured', L('featured'), 'featured') + opt('new', L('new'), 'featured') + opt('popular', L('popular'), 'featured') + opt('recent', L('recent'), 'featured') + opt('fav', L('fav'), 'featured') + '</select></label>' +
    '</div>' +
    '<label class="fld search">' + L('search') + '<input id="fq" type="search" placeholder="' + L('searchPh') + '"></label>';
  const favs = FAV(), recs = REC();
  const render = () => {
    let list = TPL.slice();
    if (state.coll !== 'all') list = list.filter(t => t.coll === state.coll);
    if (state.pal !== 'all') list = list.filter(t => t.pal === state.pal);
    if (state.q) list = list.filter(t => (t.n[0] + ' ' + t.n[1] + ' ' + t.coll).toLowerCase().includes(state.q.toLowerCase()));
    if (state.sort === 'new') list = list.slice().reverse();
    else if (state.sort === 'popular') list = list.slice().sort((a, b) => ((b.idx * 7) % 11) - ((a.idx * 7) % 11));
    else if (state.sort === 'recent') list = list.filter(t => recs.includes(t.idx)).concat(list.filter(t => !recs.includes(t.idx)));
    else if (state.sort === 'fav') list = list.filter(t => favs.includes(t.idx));
    if (state.sort === 'featured') list = list.filter(t => t.idx % 3 === 0).concat(list.filter(t => t.idx % 3 !== 0));
    grid.innerHTML = '';
    if (!list.length) { grid.innerHTML = '<p class="empty">' + L('noResults') + '</p>'; return; }
    list.forEach(t => {
      const fig = document.createElement('figure');
      const c = document.createElement('canvas'); c.width = 300; c.height = 375;
      D.render(c.getContext('2d'), c.width, c.height, Object.assign(thumbP(t.idx), state.lang === 'all' ? {} : {lang: state.lang}), t, null);
      const cap = document.createElement('figcaption');
      cap.innerHTML = '<b>' + esc(t.n[SV.lang === 'hi' ? 1 : 0]) + '</b><span>' + esc((D.COLLS.find(x => x[0] === t.coll) || [,'',''])[SV.lang === 'hi' ? 2 : 1]) + '</span>';
      const star = document.createElement('button');
      star.className = 'star' + (favs.includes(t.idx) ? ' on' : ''); star.textContent = '★'; star.title = L('fav');
      star.onclick = ev => { ev.stopPropagation(); const f = FAV(), i = f.indexOf(t.idx); if (i < 0) f.push(t.idx); else f.splice(i, 1); ls('sv_fav', f); star.classList.toggle('on'); };
      const use = document.createElement('button'); use.className = 'btn sm'; use.textContent = L('use');
      use.onclick = () => pickTemplate(t.idx);
      fig.append(c, cap, star, use);
      fig.onclick = () => preview(t.idx);
      grid.append(fig);
    });
  };
  const pickTemplate = idx => {
    const t = tplAt(idx);
    const gp = GOD_TPL[t.id];
    p = norm(Object.assign({}, p, {tpl: idx, palId: '', custom: null, god: gp || p.god}, tplFonts(t)));
    ls('sv_cur', p);
    const r = REC(), i = r.indexOf(idx); if (i >= 0) r.splice(i, 1); r.unshift(idx);
    ls('sv_rec', r.slice(0, 12));
    location.href = SV.root + SV.lang + '/card-maker/';
  };
  const preview = idx => {
    const t = tplAt(idx);
    const dlg = document.createElement('dialog');
    dlg.className = 'dlg';
    const c = document.createElement('canvas'); c.width = 540; c.height = 675;
    D.render(c.getContext('2d'), c.width, c.height, thumbP(idx), t, null);
    const h = document.createElement('h3'); h.textContent = t.n[SV.lang === 'hi' ? 1 : 0];
    const b1 = document.createElement('button'); b1.className = 'btn'; b1.textContent = L('use'); b1.onclick = () => pickTemplate(idx);
    const b2 = document.createElement('button'); b2.className = 'btn alt'; b2.textContent = L('close'); b2.onclick = () => dlg.close();
    const wrap = document.createElement('div'); wrap.className = 'dlgin'; wrap.append(h, c, b1, b2);
    dlg.append(wrap); document.body.append(dlg); dlg.showModal();
    dlg.onclose = () => dlg.remove();
  };
  $$('#colls .chip').forEach(ch => ch.onclick = () => {
    $$('#colls .chip').forEach(x => x.classList.remove('on'));
    ch.classList.add('on'); state.coll = ch.dataset.coll; render();
  });
  $('#fPal').onchange = e => { state.pal = e.target.value; render(); };
  $('#fLang').onchange = e => { state.lang = e.target.value; render(); };
  $('#fSort').onchange = e => { state.sort = e.target.value; render(); };
  $('#fq').oninput = e => { state.q = e.target.value.trim(); render(); };
  render();
}



/* ---------------- audio extraction tool ---------------- */
function audioPage() {
  const box = $('#apanel'); if (!box) return;
  const A = window.SVA;
  box.innerHTML = `
<section class="sec"><h2>${L('aStep1')}</h2>
  <label class="fld">${L('aChoose')}<input type="file" id="afile" accept="video/*,audio/*"></label>
  <video id="aprev" controls playsinline hidden style="width:100%;border-radius:10px;margin-top:.4rem"></video>
  <p id="ast" role="status" class="hint"></p>
  <div class="bt"><button class="btn" id="aextract" disabled>${L('aExtract')}</button></div>
  <p class="hint">${L('aNote')}</p>
</section>
<section class="sec"><h2>${L('aStep2')}</h2>
  <canvas id="awave" height="90" style="width:100%;height:90px;background:#FFFDF8;border:1px solid #F0E3CB;border-radius:10px"></canvas>
  <p class="hint" id="ainfo">—</p>
  <div class="row2">
    <label class="fld">${L('aStart')} <b id="vStart">0.0s</b><input type="range" id="astart" min="0" max="100" value="0"></label>
    <label class="fld">${L('aEnd')} <b id="vEnd">0.0s</b><input type="range" id="aend" min="0" max="100" value="100"></label>
  </div>
  <div class="row2">
    <label class="fld">${L('aVolume')} <b id="vVol">100%</b><input type="range" id="avol" min="0" max="150" value="100"></label>
    <label class="fld">${L('aLoop')}<select id="aloop"><option value="0">${L('aNo')}</option><option value="1">${L('aYes')}</option></select></label>
  </div>
  <div class="row2">
    <label class="fld">${L('aFadeIn')} <b id="vFi">0.0s</b><input type="range" id="afi" min="0" max="10" step="0.1" value="0"></label>
    <label class="fld">${L('aFadeOut')} <b id="vFo">0.0s</b><input type="range" id="afo" min="0" max="10" step="0.1" value="0"></label>
  </div>
  <div class="bt"><button class="btn" id="apreview" disabled>${L('aPreview')}</button>
    <button class="btn alt" id="awav" disabled>${L('aWav')}</button>
    <button class="btn alt" id="awebm" disabled>${L('aWebm')}</button></div>
  <div class="bt"><button class="btn" id="ause" disabled>${L('aUse')}</button>
    <a class="btn alt" id="agoto" href="${SV.root}${SV.lang}/video-maker/" hidden>${L('aGo')}</a></div>
  <audio id="aplay" controls hidden style="width:100%;margin-top:.4rem"></audio>
</section>`;

  let file = null, buffer = null, dur = 0;
  const say = m => { const e = $('#ast'); if (e) e.textContent = m; };
  const dl = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.style.display = 'none'; document.body.append(a); a.click(); setTimeout(() => { a.remove(); URL.revokeObjectURL(a.href); }, 4000); };
  const base = n => (n || 'audio').replace(/\.[^.]+$/, '').replace(/[^\w-]+/g, '-') || 'audio';

  function drawWave() {
    const c = $('#awave'); if (!c || !buffer) return;
    const w = c.clientWidth || 320, h = 90;
    c.width = w * 2; c.height = h * 2;
    const x = c.getContext('2d');
    x.scale(2, 2); x.clearRect(0, 0, w, h);
    const p = A.peaks(buffer, Math.min(400, Math.floor(w)));
    const s = (+$('#astart').value / 100) * dur, e = (+$('#aend').value / 100) * dur;
    x.fillStyle = 'rgba(94,22,36,.16)';
    p.forEach((v, i) => { const px = i / p.length * w; x.fillRect(px, h / 2 - v * h * .45, Math.max(1, w / p.length - .5), v * h * .9); });
    x.fillStyle = 'rgba(155,27,48,.75)';
    const x0 = s / dur * w, x1 = e / dur * w;
    p.forEach((v, i) => { const px = i / p.length * w; if (px < x0 || px > x1) return; x.fillRect(px, h / 2 - v * h * .45, Math.max(1, w / p.length - .5), v * h * .9); });
    x.strokeStyle = '#C49A3C'; x.lineWidth = 1;
    x.beginPath(); x.moveTo(x0, 0); x.lineTo(x0, h); x.moveTo(x1, 0); x.lineTo(x1, h); x.stroke();
  }
  function labels() {
    if (!dur) return;
    const s = (+$('#astart').value / 100) * dur, e = (+$('#aend').value / 100) * dur;
    $('#vStart').textContent = s.toFixed(1) + 's';
    $('#vEnd').textContent = e.toFixed(1) + 's';
    $('#vVol').textContent = $('#avol').value + '%';
    $('#vFi').textContent = (+$('#afi').value).toFixed(1) + 's';
    $('#vFo').textContent = (+$('#afo').value).toFixed(1) + 's';
    $('#ainfo').textContent = L('aDur') + ' ' + dur.toFixed(1) + 's · ' + L('aSel') + ' ' + Math.max(0, e - s).toFixed(1) + 's';
    drawWave();
  }
  const opts = () => ({
    start: (+$('#astart').value / 100) * dur,
    end: (+$('#aend').value / 100) * dur,
    volume: +$('#avol').value / 100,
    fadeIn: +$('#afi').value,
    fadeOut: +$('#afo').value,
    loop: $('#aloop').value === '1'
  });

  $('#afile').onchange = e => {
    file = e.target.files[0]; if (!file) return;
    buffer = null; $('#aextract').disabled = false;
    $('#aprev').hidden = !file.type.startsWith('video');
    if (file.type.startsWith('video')) $('#aprev').src = URL.createObjectURL(file);
    say(L('aReady') + ' ' + file.name + ' · ' + (file.size / 1048576).toFixed(1) + ' MB');
    ['#apreview', '#awav', '#awebm'].forEach(s => { const el = $(s); if (el) el.disabled = true; });
  };

  $('#aextract').onclick = async () => {
    if (!file) return;
    const btn = $('#aextract'); btn.disabled = true; say(L('aWorking'));
    try {
      let r = await A.decode(file);
      if (!r.buffer) {
        say(L('aFallback'));
        r = await A.capture(file, p => say(L('aWorking') + ' ' + Math.round(p * 100) + '%'));
      }
      if (!r.buffer) { say(L('aFail')); btn.disabled = false; return; }
      buffer = r.buffer; dur = buffer.duration;
      $('#aend').value = 100; $('#astart').value = 0;
      ['#apreview', '#awav', '#awebm', '#ause'].forEach(s => { const el = $(s); if (el) el.disabled = false; });
      labels();
      say(r.mode === 'capture' ? L('aDoneCapture') : L('aDone'));
    } catch (err) {
      say(L('aFail') + ' (' + (err.message || err) + ')');
    }
    btn.disabled = false;
  };

  ['#astart', '#aend', '#avol', '#afi', '#afo', '#aloop'].forEach(s => {
    const el = $(s); if (el) el.addEventListener('input', labels);
  });

  $('#apreview').onclick = async () => {
    if (!buffer) return;
    say(L('aRendering'));
    const out = await A.render(buffer, opts());
    const blob = A.wav(out);
    const au = $('#aplay'); au.hidden = false;
    au.src = URL.createObjectURL(blob); au.play();
    say(L('aPreviewing') + ' ' + out.duration.toFixed(1) + 's');
  };
  $('#ause').onclick = async () => {
    if (!buffer) return;
    say(L('aRendering'));
    const out = await A.render(buffer, opts());
    const blob = A.wav(out);
    const data = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
    if (data.length > 2600000) { say(L('aTooBig')); return; }
    try {
      localStorage.setItem('sv_audio', JSON.stringify({name: base(file && file.name), dur: out.duration, data}));
      say(L('aSavedStudio'));
      const g = $('#agoto'); if (g) g.hidden = false;
    } catch (e) { say(L('aTooBig')); }
  };
  $('#awav').onclick = async () => {
    if (!buffer) return; say(L('aRendering'));
    const out = await A.render(buffer, opts());
    dl(A.wav(out), base(file && file.name) + '.wav');
    say(L('aSaved') + ' WAV · ' + out.duration.toFixed(1) + 's');
  };
  $('#awebm').onclick = async () => {
    if (!buffer) return; say(L('aRendering'));
    const out = await A.render(buffer, opts());
    const blob = await A.toWebm(out, p => say(L('aRendering') + ' ' + Math.round(p * 100) + '%'));
    if (!blob) { say(L('aNoEncoder')); return; }
    dl(blob, base(file && file.name) + '.webm');
    say(L('aSaved') + ' WebM · ' + out.duration.toFixed(1) + 's');
  };
}

/* ---------------- video gallery ---------------- */
function vgallery() {
  const grid = $('#vgrid'), bar = $('#filters');
  const state = {q: ''};
  bar.innerHTML = '<label class="fld search">' + L('search') + '<input id="fq" type="search" placeholder="' + L('searchVPh') + '"></label>';
  const thumbP = () => Object.assign({}, p, {pal: null, palId: p.palId || ''});
  const pickVideo = i => {
    const v = VT[i];
    p = norm(Object.assign({}, p, {vtpl: i, trans: v.trans, scenes: VD.defaultScenes(v),
      fhHi: v.f.fh[0], fhEn: v.f.fh[1], fnHi: v.f.fn[0], fnEn: v.f.fn[1], fbHi: v.f.fb[0], fbEn: v.f.fb[1]}));
    ls('sv_cur', p);
    location.href = SV.root + SV.lang + '/video-maker/';
  };
  const render = () => {
    let list = VT.map((v, i) => ({v, i}));
    if (state.q) list = list.filter(x => (x.v.n[0] + ' ' + x.v.n[1]).toLowerCase().includes(state.q.toLowerCase()));
    grid.innerHTML = '';
    if (!list.length) { grid.innerHTML = '<p class="empty">' + L('noResults') + '</p>'; return; }
    list.forEach(({v, i}) => {
      const fig = document.createElement('figure');
      const c = document.createElement('canvas'); c.width = 270; c.height = 480;
      VD.renderFrame(c.getContext('2d'), 270, 480, v, thumbP(), VD.total(thumbP(), v) * .22);
      const cap = document.createElement('figcaption');
      cap.innerHTML = '<b>' + esc(v.n[SV.lang === 'hi' ? 1 : 0]) + '</b><span>' + L('video') + ' · ' + VD.total(thumbP(), v).toFixed(0) + 's</span>';
      const use = document.createElement('button'); use.className = 'btn sm'; use.textContent = L('useVideo');
      use.onclick = e => { e.stopPropagation(); pickVideo(i); };
      fig.append(c, cap, use);
      fig.onclick = () => pickVideo(i);
      grid.append(fig);
    });
  };
  $('#fq').oninput = e => { state.q = e.target.value.trim(); render(); };
  document.fonts.ready.then(render);
}


/* ---------------- wedding website maker ---------------- */
function websitePage() {
  const box = $('#wsite'); if (!box) return;
  const D0 = {bride:'Priya', groom:'Rohan', date:'2027-02-14T19:00', venue:'The Grand Palace, Jaipur',
    map:'https://maps.google.com/?q=Jaipur', msg:'Aapke aashirvaad ka intezaar hai.',
    events:[{n:'Haldi', d:'2027-02-12T10:00', p:'Ghar'},{n:'Mehndi', d:'2027-02-12T17:00', p:'Ghar'},
            {n:'Sangeet', d:'2027-02-13T19:00', p:'Banquet'},{n:'Wedding', d:'2027-02-14T19:00', p:'The Grand Palace'}]};
  let W = Object.assign({}, D0, (() => { try { return JSON.parse(localStorage.getItem('sv_site') || '{}'); } catch (e) { return {}; } })());
  const save = () => { try { localStorage.setItem('sv_site', JSON.stringify(W)); } catch (e) {} };
  const say = m => { const el = $('#wst'); if (el) el.textContent = m; };

  box.innerHTML = `
<div class="wsite-grid">
  <section class="sec"><h2>${L('wSiteDetails')}</h2>
    <label class="fld">${L('bride')}<input id="wBride" value="${esc(W.bride)}"></label>
    <label class="fld">${L('groom')}<input id="wGroom" value="${esc(W.groom)}"></label>
    <label class="fld">${L('date')}<input id="wDate" type="datetime-local" value="${esc(W.date)}"></label>
    <label class="fld">${L('venue')}<input id="wVenue" value="${esc(W.venue)}"></label>
    <label class="fld">${L('wMap')}<input id="wMap" value="${esc(W.map)}"></label>
    <label class="fld">${L('msg')}<textarea id="wMsg" rows="2">${esc(W.msg)}</textarea></label>
    <div id="wEvents"></div>
    <div class="bt"><button class="btn" id="wDown">${L('wDownload')}</button>
      <button class="btn alt" id="wShare">${L('wShare')}</button></div>
    <p class="hint" id="wst"></p>
  </section>
  <section class="sec"><h2>${L('wPreview')}</h2><div id="wPrev" class="wprev"></div>
    <p class="hint">${L('wNote')}</p></section>
</div>`;

  const renderEvents = () => {
    const wrap = $('#wEvents');
    wrap.innerHTML = '<h3 class="sub-h">' + L('wEvents') + '</h3>';
    W.events.forEach((ev, i) => {
      const row = document.createElement('div'); row.className = 'wevent';
      row.innerHTML = '<input class="we-n" value="' + esc(ev.n) + '" placeholder="Haldi">' +
        '<input class="we-d" type="datetime-local" value="' + esc(ev.d) + '">' +
        '<input class="we-p" value="' + esc(ev.p) + '" placeholder="Place">';
      row.querySelector('.we-n').oninput = e => { ev.n = e.target.value; save(); preview(); };
      row.querySelector('.we-d').oninput = e => { ev.d = e.target.value; save(); preview(); };
      row.querySelector('.we-p').oninput = e => { ev.p = e.target.value; save(); preview(); };
      wrap.append(row);
    });
  };

  const preview = () => {
    const qr = window.SVQ ? window.SVQ.canvas(W.map || 'https://shubhvivah.example', 320) : null;
    const qrImg = qr ? qr.toDataURL('image/png') : '';
    const rows = W.events.map(ev => '<li><b>' + esc(ev.n) + '</b><span>' +
      (ev.d ? new Date(ev.d).toLocaleString() : '') + ' · ' + esc(ev.p) + '</span></li>').join('');
    $('#wPrev').innerHTML =
      '<div class="wcard"><p class="wtag">' + L('wInvite') + '</p>' +
      '<h2 class="wnames">' + esc(W.bride) + ' &amp; ' + esc(W.groom) + '</h2>' +
      '<p class="wdate">' + (W.date ? new Date(W.date).toLocaleString() : '') + '</p>' +
      '<div class="wcount" id="wCount">--</div>' +
      '<ul class="wevents">' + rows + '</ul>' +
      '<p class="wvenue">' + esc(W.venue) + '</p>' +
      (qrImg ? '<img class="wqr" src="' + qrImg + '" alt="QR">' : '') +
      '<p class="wmsg">' + esc(W.msg) + '</p></div>';
    tick();
  };

  let timer = null;
  const tick = () => {
    clearInterval(timer);
    const el = $('#wCount'); if (!el) return;
    const upd = () => {
      const t = new Date(W.date).getTime() - Date.now();
      if (isNaN(t)) { el.textContent = '—'; return; }
      if (t <= 0) { el.textContent = L('wToday'); return; }
      const d = Math.floor(t / 864e5), h = Math.floor(t % 864e5 / 36e5), m = Math.floor(t % 36e5 / 6e4);
      el.textContent = d + 'd ' + h + 'h ' + m + 'm';
    };
    upd(); timer = setInterval(upd, 30000);
  };

  const bind = (id, key) => { const el = $('#' + id); if (el) el.oninput = e => { W[key] = e.target.value; save(); preview(); }; };
  ['wBride|bride', 'wGroom|groom', 'wDate|date', 'wVenue|venue', 'wMap|map', 'wMsg|msg'].forEach(x => { const [a, b] = x.split('|'); bind(a, b); });

  $('#wDown').onclick = () => {
    const qr = window.SVQ ? window.SVQ.canvas(W.map || 'https://shubhvivah.example', 400) : null;
    const qrImg = qr ? qr.toDataURL('image/png') : '';
    const evRows = W.events.map(ev => '<li><b>' + esc(ev.n) + '</b><span>' +
      (ev.d ? new Date(ev.d).toLocaleString() : '') + ' · ' + esc(ev.p) + '</span></li>').join('');
    const html = '<!doctype html><html lang="hi"><head><meta charset="utf-8">' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<title>' + esc(W.bride) + ' &amp; ' + esc(W.groom) + ' — ' + L('wInvite') + '</title>' +
      '<style>body{margin:0;font-family:Georgia,serif;background:#FFF9F0;color:#391321}' +
      '.w{max-width:520px;margin:0 auto;padding:32px 20px;text-align:center}' +
      '.arch{width:120px;height:120px;margin:0 auto 18px;border:3px solid #D5AD65;border-radius:60px 60px 6px 6px}' +
      'h1{font-size:34px;margin:6px 0 2px;color:#761C35}h2{font-size:20px;color:#761C35;margin:22px 0 6px}' +
      'p{margin:6px 0;font-size:15px;line-height:1.6}.c{font-size:22px;color:#761C35;margin:14px 0;font-weight:bold}' +
      'ul{list-style:none;padding:0;text-align:left;margin:8px 0}li{padding:8px 0;border-bottom:1px solid #EBCFD0;font-size:14px}' +
      'li b{display:block;color:#761C35}li span{color:#6B4A52}.q{margin:22px auto 8px;display:block;width:160px}' +
      '.f{margin-top:22px;font-size:12px;color:#8A6A1C}</style></head><body><div class="w">' +
      '<div class="arch"></div><p style="letter-spacing:.2em;font-size:12px;color:#8A6A1C">' + L('wInvite') + '</p>' +
      '<h1>' + esc(W.bride) + ' &amp; ' + esc(W.groom) + '</h1>' +
      '<p>' + (W.date ? new Date(W.date).toLocaleString() : '') + '</p>' +
      '<div class="c" id="cd">--</div>' +
      '<h2>' + L('wEvents') + '</h2><ul>' + evRows + '</ul>' +
      '<p><b>' + esc(W.venue) + '</b></p>' +
      '<p><a href="' + esc(W.map) + '" style="color:#761C35">' + L('wMap') + '</a></p>' +
      (qrImg ? '<img class="q" src="' + qrImg + '" alt="QR">' : '') +
      '<p>' + esc(W.msg) + '</p>' +
      '<p class="f">Made with ShubhVivah</p></div>' +
      '<script>var t=new Date("' + W.date + '").getTime();function u(){var d=t-Date.now();' +
      'if(isNaN(d)){document.getElementById("cd").textContent="";return}' +
      'if(d<=0){document.getElementById("cd").textContent="' + L('wToday') + '";return}' +
      'var D=Math.floor(d/864e5),H=Math.floor(d%864e5/36e5),M=Math.floor(d%36e5/6e4);' +
      'document.getElementById("cd").textContent=D+" days "+H+" h "+M+" m";}u();setInterval(u,30000);<' + '/script>' +
      '</body></html>';
    const blob = new Blob([html], {type: 'text/html'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'shubhvivah-invitation.html';
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    say(L('wSaved'));
  };
  $('#wShare').onclick = () => {
    const txt = W.bride + ' & ' + W.groom + ' — ' + (W.date ? new Date(W.date).toLocaleString() : '') + ' · ' + W.venue;
    const url = 'https://wa.me/?text=' + encodeURIComponent(txt);
    window.open(url, '_blank');
  };

  renderEvents(); preview();
}

/* ---------------- projects ---------------- */
function projects() {
  const list = ls('sv_p') || [], ul = $('#plist');
  const R = () => {
    ul.innerHTML = '';
    if (!list.length) { ul.innerHTML = '<li class="empty">' + L('none') + '</li>'; return; }
    list.forEach((j, i) => {
      const li = document.createElement('li');
      const c = document.createElement('canvas'); c.width = 90; c.height = 113;
      try { const t = tplAt(j.p && j.p.tpl || 0); D.render(c.getContext('2d'), 90, 113, norm(j.p), t, null); } catch (e) {}
      const nm = document.createElement('span'); nm.className = 'nm';
      nm.textContent = j.name + ' · ' + (j.type === 'video' ? L('video') : L('card')) + ' · ' + new Date(j.ts).toLocaleDateString();
      const o = document.createElement('button'); o.className = 'btn sm'; o.textContent = L('open');
      o.onclick = () => { ls('sv_open', j.id); ls('sv_cur', j.p); location.href = SV.root + SV.lang + '/' + (j.type === 'video' ? 'video-maker/' : 'card-maker/'); };
      const d = document.createElement('button'); d.className = 'btn alt sm'; d.textContent = L('del_');
      d.onclick = () => { if (!confirm(L('confirmDel'))) return; list.splice(i, 1); ls('sv_p', list); R(); };
      li.append(c, nm, o, d); ul.append(li);
    });
  };
  R();
}

/* ---------------- home teaser ---------------- */
function teaser() {
  const g = $('#teaser'); if (!g) return;
  const picks = [0, 8, 25, 30, 43, 50];
  const go = () => picks.forEach(i => {
    const t = tplAt(i), c = document.createElement('canvas');
    c.width = 300; c.height = 375;
    D.render(c.getContext('2d'), 300, 375, thumbP(i), t, null);
    const f = document.createElement('figure'); f.append(c);
    f.onclick = () => { location.href = SV.root + SV.lang + '/templates/'; };
    g.append(f);
  });
  document.fonts.ready.then(go);
}

/* ---------------- boot ---------------- */
if (pg === 'home') teaser();
else if (pg === 'templates') gallery();
else if (pg === 'vtemplates') vgallery();
else if (pg === 'audio') audioPage();
else if (pg === 'website') websitePage();

else if (pg === 'projects') projects();
else if (pg === 'card' || pg === 'video') {
  ISV = pg === 'video';
  curId = (() => { try { const v = ls('sv_open'); if (v) del('sv_open'); return v || null; } catch (e) { return null; } })();
  editor(ISV);
}
})();
