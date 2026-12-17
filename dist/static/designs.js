/* ShubhVivah 2.0 – design system: palettes, fonts, ornaments, frames, layouts, templates */
(function (G) {
'use strict';
G.SVD = G.SVD || {};

/* ---------- palettes ---------- */
const PAL = [
 {id:'royalred',  n:['Royal Red','रॉयल रेड'],        b1:'#8B1A2E', b2:'#42070F', ink:'#FBE9C0', head:'#F6DFA6', acc:'#E3B95A', dark:1},
 {id:'burgundy',  n:['Burgundy Gold','बरगंडी गोल्ड'], b1:'#5E1624', b2:'#25060D', ink:'#F3E3C3', head:'#EBCB8B', acc:'#C49A3C', dark:1},
 {id:'champagne', n:['Champagne','शैंपेन'],           b1:'#F7EBD3', b2:'#DFC69A', ink:'#4A1520', head:'#6B2410', acc:'#8F6B1E', dark:0},
 {id:'rosegold',  n:['Rose Gold','रोज़ गोल्ड'],       b1:'#FBE6DE', b2:'#DFAFA6', ink:'#5A1E28', head:'#7D3F4B', acc:'#B76E79', dark:0},
 {id:'ivory',     n:['Ivory','आइवरी'],               b1:'#FFFCF4', b2:'#F1E7D4', ink:'#2E0F16', head:'#5E1624', acc:'#C49A3C', dark:0},
 {id:'pastelpink',n:['Pastel Pink','पेस्टल पिंक'],   b1:'#FDEBF0', b2:'#F4C6D2', ink:'#5A1F2E', head:'#8A2E44', acc:'#C4808F', dark:0},
 {id:'sage',      n:['Sage Green','सेज ग्रीन'],      b1:'#F0F4E8', b2:'#D3E0C3', ink:'#2F3D2A', head:'#3F5137', acc:'#6F7F45', dark:0},
 {id:'emerald',   n:['Emerald','एमराल्ड'],           b1:'#0E3B2E', b2:'#04201A', ink:'#EAF6EE', head:'#CFE9D6', acc:'#C9A227', dark:1},
 {id:'lavender',  n:['Lavender','लैवेंडर'],          b1:'#F3EEF9', b2:'#DACFEE', ink:'#3B2A4A', head:'#553B6E', acc:'#8E79A8', dark:0},
 {id:'peach',     n:['Peach','पीच'],                 b1:'#FFF0E4', b2:'#F6CDB1', ink:'#4A2418', head:'#6E3421', acc:'#C4744A', dark:0},
 {id:'navy',      n:['Navy Blue','नेवी ब्लू'],       b1:'#14213D', b2:'#070E1F', ink:'#FDF0D5', head:'#F3DDA0', acc:'#E5B94E', dark:1},
 {id:'blackgold', n:['Black Gold','ब्लैक गोल्ड'],    b1:'#141414', b2:'#000000', ink:'#F5EFE2', head:'#E8D6A6', acc:'#C9A227', dark:1},
 {id:'terracotta',n:['Terracotta','टेराकोटा'],       b1:'#C8553D', b2:'#8A3626', ink:'#FFF3E4', head:'#FFE4C8', acc:'#F6CE96', dark:1},
 {id:'haldi',     n:['Traditional Yellow','हल्दी पीला'], b1:'#FFE27A', b2:'#F2AE00', ink:'#4A1D0A', head:'#5E1624', acc:'#8A5A00', dark:0},
 {id:'sand',      n:['Warm Sand','वार्म सैंड'],      b1:'#F0E5D3', b2:'#D6C2A4', ink:'#3A2B22', head:'#4E3A2C', acc:'#A9803F', dark:0},
 {id:'royalblue', n:['Royal Blue','रॉयल ब्लू'],      b1:'#1B3A6B', b2:'#0A1B36', ink:'#EAF1FB', head:'#F0D9A0', acc:'#D9B25F', dark:1},
 {id:'marigold',  n:['Marigold','गेंदा'],            b1:'#FFB020', b2:'#D97706', ink:'#3D1A05', head:'#5E1624', acc:'#8A3E00', dark:0},
 {id:'mint',      n:['Mint','मिंट'],                 b1:'#EAF7F1', b2:'#C7E7DA', ink:'#1F3B33', head:'#2C5449', acc:'#4E8C7A', dark:0},
 {id:'dustyrose', n:['Dusty Rose','डस्टी रोज़'],     b1:'#F3DCDA', b2:'#D9AEAC', ink:'#4A2226', head:'#6B3038', acc:'#A9605F', dark:0},
 {id:'copper',    n:['Copper','कॉपर'],               b1:'#B87333', b2:'#7A4318', ink:'#FFF2E2', head:'#FFE0BE', acc:'#F2C08A', dark:1},
 {id:'mehndi',    n:['Mehndi Green','मेहंदी ग्रीन'],  b1:'#4E6B3A', b2:'#2C3F22', ink:'#F3F6E8', head:'#E7EBC8', acc:'#D9B25F', dark:1},
 {id:'sangeet',   n:['Sangeet Violet','संगीत वायलेट'],b1:'#4B2E6B', b2:'#241436', ink:'#F6EDFB', head:'#F0D9A0', acc:'#D9A7E0', dark:1},
 {id:'creamfloral', n:['Cream Floral','क्रीम फ्लोरल'], b1:'#FDF6E7', b2:'#F1E1C6', ink:'#6B1220', head:'#8E1F38', acc:'#C9A227', dark:0},
 {id:'blushcream',  n:['Blush Cream','ब्लश क्रीम'],   b1:'#FEF2EF', b2:'#F3D9D3', ink:'#6B1220', head:'#A33049', acc:'#C9A227', dark:0},
 {id:'ringblush', n:['Ring Blush','रिंग ब्लश'],       b1:'#FDECEF', b2:'#F3C9CF', ink:'#5A1E28', head:'#8A2E44', acc:'#C08A93', dark:0}
];
const PALMAP = {}; PAL.forEach(p => PALMAP[p.id] = p);

/* ---------- font library ---------- */
const FONTS = {
 hi:[{id:'tiro',    f:'Tiro Devanagari Hindi', n:'Tiro'},
     {id:'notoserifdev', f:'Noto Serif Devanagari', n:'Noto Serif'},
     {id:'notosansdev',  f:'Noto Sans Devanagari',  n:'Noto Sans'},
     {id:'mukta',    f:'Mukta', n:'Mukta'},
     {id:'hind',     f:'Hind', n:'Hind'},
     {id:'kalam',    f:'Kalam', n:'Kalam'}],
 en:[{id:'greatvibes',   f:'Great Vibes', n:'Great Vibes'},
     {id:'cormorant',    f:'Cormorant Garamond', n:'Cormorant'},
     {id:'playfair',     f:'Playfair Display', n:'Playfair'},
     {id:'cinzel',       f:'Cinzel', n:'Cinzel'},
     {id:'poppins',      f:'Poppins', n:'Poppins'},
     {id:'montserrat',   f:'Montserrat', n:'Montserrat'},
     {id:'lora',         f:'Lora', n:'Lora'},
     {id:'librebask',    f:'Libre Baskerville', n:'Libre Baskerville'},
     {id:'dancingscript',f:'Dancing Script', n:'Dancing Script'},
     {id:'allura',       f:'Allura', n:'Allura'},
     {id:'parisienne',   f:'Parisienne', n:'Parisienne'}]
};
const FMAP = {hi:{}, en:{}};
FONTS.hi.forEach(x => FMAP.hi[x.id] = x.f);
FONTS.en.forEach(x => FMAP.en[x.id] = x.f);
const FALL_HI = '"Noto Serif Devanagari","Tiro Devanagari Hindi",serif';
const FALL_EN = '"Cormorant Garamond",Georgia,serif';
/* full canvas font stack: chosen face first, then same-script + cross-script fallbacks */
function fontStack(id, script) {
  const own = (FMAP[script] && FMAP[script][id]) || (FMAP.en[id] || FMAP.hi[id]) || '';
  return '"' + own + '","' + (script === 'hi' ? 'Noto Sans Devanagari' : 'Cormorant Garamond') + '",' +
         (script === 'hi' ? FALL_HI : FALL_EN);
}

/* ---------- colour helpers ---------- */
function hex2rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)]; }
function rgba(h, a) { const [r,g,b] = hex2rgb(h); return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')'; }
function shade(h, k) { const [r,g,b] = hex2rgb(h); const f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return '#' + [f(r),f(g),f(b)].map(v => v.toString(16).padStart(2,'0')).join(''); }

/* ---------- geometry helpers ---------- */
function rrect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
  c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
  c.closePath();
}
function archPath(c, x, y, w, h, r) { /* top rounded arch, square bottom */
  r = Math.min(r, w / 2);
  c.beginPath();
  c.moveTo(x, y + h); c.lineTo(x, y + r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h); c.closePath();
}
function petal(c, cx, cy, rx, ry, rot) { c.save(); c.translate(cx, cy); c.rotate(rot); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.restore(); }
function fillPetal(c, cx, cy, rx, ry, rot) { c.beginPath(); c.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); c.fill(); }

/* =====================================================================
   ORNAMENTS – drawn behind the text.  Every one takes (c, W, H, P, o)
   P = palette, o = {alpha}
   ===================================================================== */
const ORN = {};

/* two rules + corner dots */
ORN.plain = (c, W, H, P) => {
  c.save(); c.strokeStyle = rgba(P.acc, .75); c.lineWidth = W * .003;
  c.strokeRect(W * .05, H * .045, W * .9, H * .91);
  c.restore();
};

/* classical double rule with corner squares */
ORN.double = (c, W, H, P) => {
  c.save(); c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .0035;
  c.strokeRect(W * .035, H * .028, W * .93, H * .944);
  c.lineWidth = W * .0014; c.strokeStyle = rgba(P.acc, .55);
  c.strokeRect(W * .055, H * .045, W * .89, H * .91);
  c.fillStyle = rgba(P.acc, .9);
  [[.035,.028],[.965,.028],[.035,.972],[.965,.972]].forEach(([a,b]) => {
    c.beginPath(); c.arc(W * a, H * b, W * .007, 0, 7); c.fill();
  });
  c.restore();
};

/* rounded arch frame + keystone */
ORN.arch = (c, W, H, P) => {
  c.save(); c.strokeStyle = rgba(P.acc, .85); c.lineWidth = W * .004;
  archPath(c, W * .07, H * .06, W * .86, H * .88, W * .3); c.stroke();
  c.strokeStyle = rgba(P.acc, .5); c.lineWidth = W * .0016;
  archPath(c, W * .095, H * .082, W * .81, H * .84, W * .275); c.stroke();
  c.fillStyle = rgba(P.acc, .9);
  c.beginPath(); c.moveTo(W / 2, H * .042); c.lineTo(W / 2 + W * .012, H * .062); c.lineTo(W / 2, H * .082); c.lineTo(W / 2 - W * .012, H * .062); c.closePath(); c.fill();
  c.restore();
};

/* radial mandala behind the names */
ORN.mandala = (c, W, H, P) => {
  const cx = W / 2, cy = H * .45, R = W * .34;
  c.save(); c.translate(cx, cy);
  c.strokeStyle = rgba(P.acc, .10); c.lineWidth = W * .0016;
  [.42, .58, .74, .9].forEach(k => { c.beginPath(); c.arc(0, 0, R * k, 0, 7); c.stroke(); });
  for (let i = 0; i < 32; i++) {
    const a = i * Math.PI / 16, L = R * (i % 2 ? .8 : 1);
    c.beginPath(); c.moveTo(Math.cos(a) * R * .42, Math.sin(a) * R * .42);
    c.lineTo(Math.cos(a) * L, Math.sin(a) * L); c.stroke();
  }
  c.fillStyle = rgba(P.acc, .06);
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; fillPetal(c, Math.cos(a) * R * .68, Math.sin(a) * R * .68, R * .055, R * .12, a + Math.PI / 2); }
  c.restore();
};

/* peacock feather fan at the top + paisley corners */
ORN.peacock = (c, W, H, P) => {
  const cx = W / 2, cy = H * .145, R = W * .155;
  c.save();
  for (let i = -7; i <= 7; i++) {
    const a = -Math.PI / 2 + i * .085, len = R * (1 - Math.abs(i) * .05);
    const x = cx + Math.cos(a) * len, y = cy + Math.sin(a) * len * .95;
    c.strokeStyle = rgba(P.acc, .45); c.lineWidth = W * .0016;
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(x, y); c.stroke();
    /* feather body */
    c.fillStyle = rgba(P.acc, .16);
    c.beginPath(); c.ellipse(x, y, W * .013, W * .021, a + Math.PI / 2, 0, 7); c.fill();
    /* eye */
    c.fillStyle = rgba(P.acc, .55);
    c.beginPath(); c.ellipse(x, y, W * .0085, W * .0145, a + Math.PI / 2, 0, 7); c.fill();
    c.fillStyle = rgba(P.dark ? '#2A0A10' : '#FFFFFF', .75);
    c.beginPath(); c.ellipse(x, y, W * .0042, W * .0078, a + Math.PI / 2, 0, 7); c.fill();
    c.fillStyle = rgba(P.acc, .9);
    c.beginPath(); c.arc(x, y, W * .0022, 0, 7); c.fill();
  }
  /* body */
  c.fillStyle = rgba(P.acc, .2);
  c.beginPath(); c.ellipse(cx, cy + W * .012, W * .016, W * .026, 0, 0, 7); c.fill();
  /* corner paisleys */
  [[.09, .93, .12, 1], [.91, .93, -.12, -1]].forEach(([x, y, rot, dir]) => {
    c.save(); c.translate(W * x, H * y); c.rotate(rot * dir);
    c.strokeStyle = rgba(P.acc, .45); c.lineWidth = W * .0022;
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(W * .07, -W * .02, W * .08, -W * .09, W * .01, -W * .1);
    c.bezierCurveTo(-W * .05, -W * .1, -W * .05, -W * .02, W * .005, -W * .03); c.stroke();
    c.restore();
  });
  c.restore();
};

/* botanical corner sprays */
ORN.floral = (c, W, H, P) => {
  c.save();
  const spray = (x, y, sx, sy) => {
    c.save(); c.translate(x, y); c.scale(sx, sy);
    c.strokeStyle = rgba(P.acc, .55); c.lineWidth = W * .0022;
    c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(W * .09, -W * .03, W * .13, -W * .1, W * .1, -W * .17); c.stroke();
    c.fillStyle = rgba(P.acc, .45);
    for (let i = 0; i < 5; i++) {
      const t = i / 4, px = W * (.03 + t * .07), py = -W * (.03 + t * .11);
      fillPetal(c, px, py - W * .012, W * .017, W * .008, -.6 - t);
      fillPetal(c, px, py + W * .012, W * .017, W * .008, .6 + t);
    }
    for (let i = 0; i < 3; i++) {
      const px = W * (.06 + i * .028), py = -W * (.12 + i * .03);
      c.fillStyle = rgba(P.acc, .3);
      for (let k = 0; k < 5; k++) { const a = k * Math.PI * .4; fillPetal(c, px + Math.cos(a) * W * .012, py + Math.sin(a) * W * .012, W * .011, W * .008, a); }
      c.fillStyle = rgba(P.acc, .6); c.beginPath(); c.arc(px, py, W * .004, 0, 7); c.fill();
    }
    c.restore();
  };
  spray(W * .04, H * .055, 1, 1); spray(W * .96, H * .055, -1, 1);
  spray(W * .04, H * .945, 1, -1); spray(W * .96, H * .945, -1, -1);
  c.restore();
};

/* south-indian gopuram silhouette */
ORN.temple = (c, W, H, P) => {
  c.save(); c.strokeStyle = rgba(P.acc, .7); c.lineWidth = W * .0022;
  const cx = W / 2, top = H * .035, base = H * .13, tiers = 5;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers, halfW = W * (.075 - t * .045), y0 = top + (base - top) * t;
    c.strokeRect(cx - halfW, y0, halfW * 2, (base - top) / tiers * .92);
    c.beginPath(); c.moveTo(cx - halfW, y0); c.lineTo(cx, y0 - W * .012); c.lineTo(cx + halfW, y0); c.stroke();
  }
  c.beginPath(); c.moveTo(cx, top - W * .02); c.lineTo(cx + W * .008, top); c.lineTo(cx - W * .008, top); c.closePath();
  c.fillStyle = rgba(P.acc, .8); c.fill();
  c.beginPath(); c.moveTo(W * .1, base); c.lineTo(W * .9, base); c.stroke();
  c.restore();
};

/* mehndi lattice – faint all over, stronger near the edges */
ORN.lattice = (c, W, H, P) => {
  c.save(); c.strokeStyle = rgba(P.acc, .07); c.lineWidth = W * .0012;
  const step = W * .055;
  for (let x = -H; x < W + H; x += step) {
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x + H * .35, H); c.stroke();
    c.beginPath(); c.moveTo(x, 0); c.lineTo(x - H * .35, H); c.stroke();
  }
  c.strokeStyle = rgba(P.acc, .2);
  [[0,0,W*.07,H],[W-W*.07,0,W*.07,H],[0,0,W,H*.06],[0,H-H*.06,W,H*.06]].forEach(([x,y,w,h]) => {
    c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip();
    for (let i = -h; i < w + h; i += step) {
      c.beginPath(); c.moveTo(x + i, y); c.lineTo(x + i + h * .6, y + h); c.stroke();
      c.beginPath(); c.moveTo(x + i, y); c.lineTo(x + i - h * .6, y + h); c.stroke();
    }
    c.restore();
  });
  c.restore();
};

/* art-deco fan kept inside the bottom margin + stepped corners */
ORN.deco = (c, W, H, P) => {
  c.save(); c.strokeStyle = rgba(P.acc, .5); c.lineWidth = W * .0018;
  const cx = W / 2, cy = H * 1.02, r0 = H * .80, r1 = H * .94;
  for (let i = 0; i <= 16; i++) {
    const a = Math.PI + i * Math.PI / 16;
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
    c.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    c.stroke();
  }
  c.strokeStyle = rgba(P.acc, .35);
  c.beginPath(); c.arc(cx, cy, H * .72, Math.PI, 0, true); c.stroke();
  c.lineWidth = W * .0022; c.strokeStyle = rgba(P.acc, .6);
  [[0,0,1,1],[W,0,-1,1],[0,H,1,-1],[W,H,-1,-1]].forEach(([x,y,sx,sy]) => {
    c.beginPath();
    c.moveTo(x + sx * W * .05, y + sy * H * .02); c.lineTo(x + sx * W * .05, y + sy * H * .07);
    c.lineTo(x + sx * W * .11, y + sy * H * .07); c.stroke();
  });
  c.restore();
};

/* brushed gold foil band top and bottom */
ORN.foil = (c, W, H, P) => {
  c.save();
  const band = (y, h) => {
    const g = c.createLinearGradient(0, y, W, y + h);
    g.addColorStop(0, rgba(P.acc, .10)); g.addColorStop(.35, rgba(P.acc, .55));
    g.addColorStop(.5, rgba(shade(P.acc, .35), .8)); g.addColorStop(.65, rgba(P.acc, .5));
    g.addColorStop(1, rgba(P.acc, .10));
    c.fillStyle = g; c.fillRect(0, y, W, h);
    c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .0016;
    c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.moveTo(0, y + h); c.lineTo(W, y + h); c.stroke();
  };
  band(H * .045, H * .014); band(H * .941, H * .014);
  c.restore();
};

/* lotus at the foot of the card */
ORN.lotus = (c, W, H, P) => {
  const cx = W / 2, cy = H * .955, R = W * .085;
  c.save(); c.translate(cx, cy);
  c.strokeStyle = rgba(P.acc, .6); c.lineWidth = W * .0022;
  for (let i = -3; i <= 3; i++) {
    const a = i * .32, len = R * (1 - Math.abs(i) * .12);
    c.save(); c.rotate(a);
    c.beginPath(); c.moveTo(0, 0);
    c.bezierCurveTo(-len * .45, -len * .7, -len * .2, -len * 1.25, 0, -len * 1.3);
    c.bezierCurveTo(len * .2, -len * 1.25, len * .45, -len * .7, 0, 0); c.stroke();
    c.restore();
  }
  c.fillStyle = rgba(P.acc, .8); c.beginPath(); c.arc(0, -R * .18, W * .006, 0, 7); c.fill();
  c.restore();
};

/* soft watercolour washes */
ORN.wash = (c, W, H, P) => {
  c.save();
  const blob = (x, y, r, a) => {
    for (let i = 5; i > 0; i--) { c.fillStyle = rgba(P.acc, a * (i / 5) * .16); c.beginPath(); c.ellipse(x, y, r * (i / 5), r * (i / 5) * .82, .4, 0, 7); c.fill(); }
  };
  blob(W * .12, H * .10, W * .26, 1); blob(W * .9, H * .16, W * .2, .8);
  blob(W * .86, H * .94, W * .26, .9); blob(W * .1, H * .9, W * .18, .7);
  blob(W * .5, H * .5, W * .34, .45);
  c.restore();
};


/* palace frame: layered arch, side pillars, scalloped crown, base line */
ORN.palace = (c, W, H, P) => {
  c.save();
  const x0 = W * .085, x1 = W * .915, top = H * .055, bot = H * .945;
  c.strokeStyle = rgba(P.acc, .85); c.lineWidth = W * .0034;
  archPath(c, x0, top, x1 - x0, bot - top, W * .30); c.stroke();
  c.strokeStyle = rgba(P.acc, .45); c.lineWidth = W * .0015;
  archPath(c, x0 + W * .018, top + H * .016, x1 - x0 - W * .036, bot - top - H * .032, W * .285); c.stroke();
  /* rosettes where the arch springs from the pillars */
  const cy = top + (bot - top) * .30;
  [x0 + W * .012, x1 - W * .012].forEach(px => {
    c.strokeStyle = rgba(P.acc, .6); c.lineWidth = W * .0016;
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      c.beginPath(); c.ellipse(px + Math.cos(a) * W * .012, cy + Math.sin(a) * W * .012, W * .008, W * .004, a, 0, 7); c.stroke();
    }
    c.fillStyle = rgba(P.acc, .8); c.beginPath(); c.arc(px, cy, W * .004, 0, 7); c.fill();
  });
  /* side pillars */
  [x0 + W * .012, x1 - W * .012].forEach(px => {
    c.strokeStyle = rgba(P.acc, .55); c.lineWidth = W * .0018;
    c.beginPath(); c.moveTo(px, top + H * .1); c.lineTo(px, bot - H * .03); c.stroke();
    c.fillStyle = rgba(P.acc, .7);
    c.fillRect(px - W * .008, top + H * .095, W * .016, H * .012);
    c.fillRect(px - W * .008, bot - H * .042, W * .016, H * .012);
  });
  /* base */
  c.strokeStyle = rgba(P.acc, .6); c.lineWidth = W * .0022;
  c.beginPath(); c.moveTo(W * .2, bot - H * .012); c.lineTo(W * .8, bot - H * .012); c.stroke();
  c.fillStyle = rgba(P.acc, .85);
  c.beginPath(); c.moveTo(W / 2, bot - H * .028); c.lineTo(W / 2 + W * .012, bot - H * .012); c.lineTo(W / 2, bot + H * .004); c.lineTo(W / 2 - W * .012, bot - H * .012); c.closePath(); c.fill();
  c.restore();
};

/* repeating diamond chain along all four edges */
ORN.chain = (c, W, H, P) => {
  c.save(); c.fillStyle = rgba(P.acc, .55); c.strokeStyle = rgba(P.acc, .45); c.lineWidth = W * .0014;
  const step = W * .052, r = W * .009;
  for (let x = W * .06; x < W * .94; x += step) {
    [H * .045, H * .955].forEach(y => {
      c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r, y); c.lineTo(x, y + r); c.lineTo(x - r, y); c.closePath(); c.fill();
    });
  }
  for (let y = H * .09; y < H * .91; y += step) {
    [W * .045, W * .955].forEach(x => {
      c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r, y); c.lineTo(x, y + r); c.lineTo(x - r, y); c.closePath(); c.fill();
    });
  }
  c.restore();
};

/* flat cartoon couple, drawn in code – used by cartoon card layouts */
ORN.cartoon = (c, W, H, P) => {
  const h = W * .30, y = H * .86;
  const person = (x, kind) => {
    const skin = '#F2D0B0', ink = '#3A2320';
    if (kind === 'bride') {
      c.fillStyle = '#B2384F';
      c.beginPath(); c.moveTo(x - h * .30, y); c.lineTo(x + h * .30, y); c.lineTo(x + h * .17, y - h * .56); c.lineTo(x - h * .17, y - h * .56); c.closePath(); c.fill();
      c.fillStyle = '#8E1F38'; c.fillRect(x - h * .14, y - h * .80, h * .28, h * .26);
      c.fillStyle = 'rgba(255,255,255,.5)';
      c.beginPath(); c.moveTo(x - h * .2, y - h * .84); c.quadraticCurveTo(x, y - h * 1.06, x + h * .2, y - h * .84);
      c.lineTo(x + h * .13, y - h * .2); c.lineTo(x - h * .13, y - h * .2); c.closePath(); c.fill();
    } else {
      c.fillStyle = '#F1E3C9';
      c.beginPath(); c.moveTo(x - h * .26, y); c.lineTo(x + h * .26, y); c.lineTo(x + h * .21, y - h * .74); c.lineTo(x - h * .21, y - h * .74); c.closePath(); c.fill();
      c.fillStyle = '#DAC29B'; c.fillRect(x - h * .045, y - h * .74, h * .09, h * .74);
      c.fillStyle = '#B2384F'; c.beginPath(); c.ellipse(x, y - h * .88, h * .23, h * .12, 0, 0, 7); c.fill();
      c.fillStyle = rgba(P.acc, .95); c.beginPath(); c.arc(x, y - h * .97, h * .05, 0, 7); c.fill();
    }
    c.fillStyle = skin; c.beginPath(); c.arc(x, y - h * 1.02, h * .19, 0, 7); c.fill();
    if (kind === 'bride') { c.fillStyle = '#2A1210'; c.beginPath(); c.arc(x, y - h * 1.05, h * .2, Math.PI, 0); c.fill(); }
    c.fillStyle = ink;
    c.beginPath(); c.arc(x - h * .07, y - h * 1.04, h * .017, 0, 7); c.fill();
    c.beginPath(); c.arc(x + h * .07, y - h * 1.04, h * .017, 0, 7); c.fill();
    c.strokeStyle = '#B5716A'; c.lineWidth = h * .012; c.beginPath(); c.arc(x, y - h * .99, h * .05, .25, Math.PI - .25); c.stroke();
    c.strokeStyle = skin; c.lineWidth = h * .05; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - h * .2, y - h * .62); c.lineTo(x - h * .04, y - h * .5); c.stroke();
    c.beginPath(); c.moveTo(x + h * .2, y - h * .62); c.lineTo(x + h * .04, y - h * .5); c.stroke();
  };
  person(W * .42, 'bride'); person(W * .58, 'groom');
};

/* trending background treatments */
ORN.bokeh = (c, W, H, P) => {
  c.save();
  for (let i = 0; i < 26; i++) {
    const a = (i * 9301 + 49297) % 233280, b = (i * 4021 + 7919) % 174763;
    const x = (a / 233280) * W, y = (b / 174763) * H, r = W * (.02 + ((i % 5) * .012));
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(P.acc, .16)); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  c.restore();
};
ORN.sunburst = (c, W, H, P) => {
  const cx = W / 2, cy = H * .42;
  c.save(); c.strokeStyle = rgba(P.acc, .10); c.lineWidth = W * .012;
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12;
    c.beginPath(); c.moveTo(cx + Math.cos(a) * W * .05, cy + Math.sin(a) * W * .05);
    c.lineTo(cx + Math.cos(a) * W, cy + Math.sin(a) * W); c.stroke();
  }
  c.restore();
};
ORN.rangoli = (c, W, H, P) => {
  const cx = W / 2, cy = H * .5, R = W * .46;
  c.save(); c.strokeStyle = rgba(P.acc, .22); c.lineWidth = W * .0022;
  [.28, .46, .64, .82, 1].forEach(k => { c.beginPath(); c.arc(cx, cy, R * k, 0, 7); c.stroke(); });
  c.fillStyle = rgba(P.acc, .14);
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8;
    c.beginPath(); c.arc(cx + Math.cos(a) * R * .72, cy + Math.sin(a) * R * .72, R * .05, 0, 7); c.fill();
    c.beginPath(); c.arc(cx + Math.cos(a + .2) * R * .44, cy + Math.sin(a + .2) * R * .44, R * .03, 0, 7); c.fill();
  }
  c.restore();
};
ORN.ring = (c, W, H, P) => {
  const cx = W / 2, cy = H * .16, r = W * .05;
  c.save(); c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .004;
  c.beginPath(); c.arc(cx, cy, r, 0, 7); c.stroke();
  c.beginPath(); c.arc(cx, cy, r * .72, 0, 7); c.stroke();
  c.fillStyle = rgba(P.acc, .55);
  c.beginPath(); c.moveTo(cx, cy - r * 1.5); c.lineTo(cx + r * .34, cy - r * .95);
  c.lineTo(cx - r * .34, cy - r * .95); c.closePath(); c.fill();
  c.restore();
};
ORN.marigoldbg = (c, W, H, P) => {
  c.save();
  for (let i = 0; i < 22; i++) {
    const a = (i * 9301 + 49297) % 233280, b = (i * 4021 + 7919) % 174763;
    const x = (a / 233280) * W, y = (b / 174763) * H, r = W * .012;
    c.fillStyle = rgba('#F08A24', .22);
    for (let k = 0; k < 8; k++) { const ang = k * Math.PI / 4; c.beginPath(); c.ellipse(x + Math.cos(ang) * r, y + Math.sin(ang) * r, r * .7, r * .38, ang, 0, 7); c.fill(); }
  }
  c.restore();
};
ORN.confetti = (c, W, H, P) => {
  c.save();
  for (let i = 0; i < 60; i++) {
    const a = (i * 7919 + 104729) % 233280, b = (i * 3571 + 6151) % 174763;
    const x = (a / 233280) * W, y = (b / 174763) * H, r = W * .006;
    c.fillStyle = rgba([P.acc, P.head, P.ink][i % 3], .28);
    c.save(); c.translate(x, y); c.rotate((i % 9) * .35); c.fillRect(-r, -r / 2, r * 2, r); c.restore();
  }
  c.restore();
};

/* cream floral corners (like a hand-painted card) */
ORN.floralcream = (c, W, H, P) => {
  const spray = (x, y, sgn, flip) => {
    c.save(); c.translate(x, y); c.rotate(flip ? Math.PI / 2 : 0); c.scale(sgn, 1);
    c.strokeStyle = 'rgba(107,120,80,.55)'; c.lineWidth = W * .0022;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(W * .10, W * .05, W * .20, W * .015); c.stroke();
    for (let i = 0; i < 7; i++) {
      const t = i / 6, px = W * .20 * t, py = W * .015 * Math.sin(t * 3);
      const r = W * (.012 + .006 * Math.sin(i));
      c.fillStyle = i % 2 ? 'rgba(196,90,120,.45)' : 'rgba(232,150,170,.5)';
      for (let k = 0; k < 5; k++) {
        const a = k * Math.PI * 2 / 5;
        c.beginPath(); c.ellipse(px + Math.cos(a) * r, py + Math.sin(a) * r, r * .8, r * .5, a, 0, 7); c.fill();
      }
      c.fillStyle = 'rgba(201,162,39,.75)';
      c.beginPath(); c.arc(px, py, r * .3, 0, 7); c.fill();
    }
    c.fillStyle = 'rgba(120,140,90,.35)';
    for (let i = 0; i < 5; i++) {
      const px = W * .04 * i, py = W * .035 + i * W * .01;
      c.beginPath(); c.ellipse(px, py, W * .022, W * .010, -.5, 0, 7); c.fill();
    }
    c.restore();
  };
  spray(W * .02, H * .03, 1, false);
  spray(W * .98, H * .03, -1, false);
  spray(W * .02, H * .97, 1, true);
  spray(W * .98, H * .97, -1, true);
};
/* gold hexagon frame around the couple names */
ORN.hex = (c, W, H, P) => {
  const cx = W / 2, cy = H * .50, R = W * .30;
  c.save(); c.strokeStyle = rgba(P.acc, .85); c.lineWidth = W * .0030;
  [1, .94].forEach(k => {
    c.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI / 6 + i * Math.PI / 3;
      const x = cx + Math.cos(a) * R * k, y = cy + Math.sin(a) * R * 1.18 * k;
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.closePath(); c.stroke();
  });
  c.restore();
};
/* gold ring of dots – devotional page */
ORN.ganeshring = (c, W, H, P) => {
  const cx = W / 2, cy = H * .46, R = W * .27;
  c.save();
  c.strokeStyle = rgba(P.acc, .55); c.lineWidth = W * .0022;
  c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
  c.beginPath(); c.arc(cx, cy, R * 1.10, 0, 7); c.stroke();
  c.fillStyle = rgba(P.acc, .5);
  for (let i = 0; i < 48; i++) {
    const a = i * Math.PI / 24;
    c.beginPath(); c.arc(cx + Math.cos(a) * R * 1.16, cy + Math.sin(a) * R * 1.16, W * .0035, 0, 7); c.fill();
  }
  c.restore();
};
/* sacred motifs – abstract and respectful, no figurative deity artwork */
ORN.om = (c, W, H, P) => {
  const x = W / 2, y = H * .16, r = W * .075;
  c.save(); c.strokeStyle = rgba(P.acc, .7); c.fillStyle = rgba(P.acc, .7);
  c.lineWidth = r * .1; c.lineCap = 'round';
  c.beginPath(); c.arc(x - r * .18, y + r * .3, r * .38, Math.PI * .15, Math.PI * 1.25); c.stroke();
  c.beginPath(); c.arc(x + r * .22, y + r * .3, r * .38, Math.PI * 1.05, Math.PI * .05); c.stroke();
  c.beginPath(); c.moveTo(x - r * .1, y + r * .3); c.bezierCurveTo(x + r * .1, y + r * .2, x + r * .1, y + r * .72, x + r * .45, y + r * .64); c.stroke();
  c.beginPath(); c.arc(x + r * .34, y - r * .36, r * .16, 0, 7); c.stroke();
  c.beginPath(); c.arc(x + r * .34, y - r * .36, r * .05, 0, 7); c.fill();
  c.strokeStyle = rgba(P.acc, .5); c.lineWidth = W * .0018;
  c.beginPath(); c.moveTo(W * .3, y + r * 1.1); c.lineTo(W * .7, y + r * 1.1); c.stroke();
  c.restore();
};
ORN.kalash = (c, W, H, P) => {
  const x = W / 2, y = H * .13, r = W * .055;
  c.save(); c.fillStyle = rgba(P.acc, .55); c.strokeStyle = rgba(P.acc, .7); c.lineWidth = r * .08;
  c.beginPath(); c.ellipse(x, y + r * .3, r * .62, r * .55, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x - r * .36, y - r * .3); c.lineTo(x + r * .36, y - r * .3); c.lineTo(x + r * .2, y - r * .12); c.lineTo(x - r * .2, y - r * .12); c.closePath(); c.fill();
  c.beginPath(); c.arc(x, y - r * .55, r * .18, 0, 7); c.fill();
  for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(x + i * r * .3, y - r * .8, r * .1, r * .2, i * .5, 0, 7); c.fill(); }
  c.restore();
};
ORN.mandap = (c, W, H, P) => {
  const x0 = W * .14, x1 = W * .86, top = H * .07, base = H * .9;
  c.save(); c.strokeStyle = rgba(P.acc, .6); c.lineWidth = W * .0026;
  c.strokeRect(x0, top, x1 - x0, base - top);
  const n = 7, sw = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { c.beginPath(); c.arc(x0 + sw * (i + .5), top, sw / 2, Math.PI, 0, true); c.stroke(); }
  c.lineWidth = W * .0018;
  [x0, x1 - W * .028].forEach(px => c.strokeRect(px, top, W * .028, base - top));
  c.fillStyle = rgba(P.acc, .7);
  c.beginPath(); c.ellipse(W / 2, top - H * .018, W * .022, W * .026, 0, 0, 7); c.fill();
  c.restore();
};

/* floral photo frame – used by photo layouts */
ORN.photoframe = (c, W, H, P, o) => {
  const r = o && o.rect; if (!r) return;
  c.save(); c.strokeStyle = rgba(P.acc, .9); c.lineWidth = W * .006;
  rrect(c, r.x, r.y, r.w, r.h, r.rad); c.stroke();
  c.strokeStyle = rgba(P.acc, .45); c.lineWidth = W * .0018;
  rrect(c, r.x - W * .012, r.y - W * .012, r.w + W * .024, r.h + W * .024, r.rad + W * .01); c.stroke();
  c.restore();
};

/* ---------- frames (drawn on top of everything) ---------- */
const FRAME = {
  none: () => {},
  line: (c, W, H, P) => { c.save(); c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .0022; c.strokeRect(W * .045, H * .03, W * .91, H * .94); c.restore(); },
  double: (c, W, H, P) => {
    c.save(); c.strokeStyle = rgba(P.acc, .85); c.lineWidth = W * .0034; c.strokeRect(W * .035, H * .025, W * .93, H * .95);
    c.lineWidth = W * .0014; c.strokeStyle = rgba(P.acc, .5); c.strokeRect(W * .052, H * .04, W * .896, H * .92); c.restore();
  },
  dots: (c, W, H, P) => {
    c.save(); c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .009; c.lineCap = 'round';
    c.setLineDash([1, W * .018]); c.strokeRect(W * .05, H * .035, W * .9, H * .93); c.setLineDash([]); c.restore();
  },
  scallop: (c, W, H, P) => {
    c.save(); c.strokeStyle = rgba(P.acc, .7); c.lineWidth = W * .0022;
    const n = 22, step = W * .9 / n, y0 = H * .045;
    c.beginPath(); for (let i = 0; i < n; i++) { c.arc(W * .05 + step * (i + .5), y0, step / 2, Math.PI, 0, true); }
    c.stroke();
    c.beginPath(); for (let i = 0; i < n; i++) { c.arc(W * .05 + step * (i + .5), H * .955, step / 2, 0, Math.PI, true); }
    c.stroke(); c.restore();
  },
  flourish: (c, W, H, P) => {
    c.save(); c.strokeStyle = rgba(P.acc, .7); c.lineWidth = W * .0022;
    const corner = (x, y, sx, sy) => {
      c.beginPath(); c.moveTo(x, y + sy * H * .09); c.bezierCurveTo(x + sx * W * .02, y + sy * H * .02, x + sx * W * .09, y + sy * H * .02, x + sx * W * .11, y);
      c.stroke();
      c.beginPath(); c.arc(x + sx * W * .045, y + sy * H * .045, W * .006, 0, 7); c.fill();
    };
    c.fillStyle = rgba(P.acc, .8);
    corner(W * .04, H * .035, 1, 1); corner(W * .96, H * .035, -1, 1);
    corner(W * .04, H * .965, 1, -1); corner(W * .96, H * .965, -1, -1);
    c.restore();
  }
};

/* =====================================================================
   CONTENT MODEL
   ===================================================================== */
const ROLES = ['bless','title','div','names','join','msg','date','time','venue','fam','custom'];
const ROLE_INFO = {
  bless:{kind:'fb', sz:.034, g:0, w:'400', col:'ink'},
  title:{kind:'fh', sz:.080, g:0, w:'600', col:'head'},
  div:  {kind:'fh', sz:.030, g:0, w:'400', col:'acc'},
  names:{kind:'fn', sz:.100, g:1, w:'400', col:'head'},
  join: {kind:'fb', sz:.031, g:2, w:'400', col:'ink'},
  msg:  {kind:'fb', sz:.031, g:2, w:'400', col:'ink', lh:1.5},
  date: {kind:'fh', sz:.050, g:3, w:'600', col:'head'},
  time: {kind:'fb', sz:.034, g:3, w:'400', col:'ink'},
  venue:{kind:'fb', sz:.034, g:4, w:'400', col:'ink'},
  fam:  {kind:'fb', sz:.029, g:4, w:'400', col:'acc'},
  custom:{kind:'fb', sz:.032, g:4, w:'400', col:'ink'}
};
function defaultEls() {
  return ['bless','title','div','names','join','msg','date','time','venue','fam']
    .map(r => ({id:r, role:r, vis:true, dx:0, dy:0, size:1, color:'', lh:0, ls:0}));
}
const PH = {bl:['With the blessings of the Almighty','॥ श्री गणेशाय नमः ॥'],
            ti:['Wedding Invitation','शुभ विवाह'],
            iv:['Together with their families, invite you to celebrate','सपरिवार आपको सादर आमंत्रित करते हैं']};

/* resolve an element to the lines it shows */
function elLines(el, p) {
  const bi = p.lang === 'bi', hi = p.lang === 'hi', en = p.lang === 'en';
  const both = (a, b) => (bi ? [{t:b, script:'hi'}, {t:a, script:'en', k:.62}] : hi ? [{t:b, script:'hi'}] : [{t:a, script:'en'}]);
  const L = [];
  switch (el.role) {
    case 'bless': L.push(...both(PH.bl[0], PH.bl[1])); break;
    case 'title': L.push(...both(PH.ti[0], PH.ti[1])); break;
    case 'names': {
      const hb = (p.bride_hi || '').trim(), hg = (p.groom_hi || '').trim();
      const eb = (p.bride || '').trim(), eg = (p.groom || '').trim();
      if (hi) { if (hb || hg) L.push({pair:[hb || eb, hg || eg], script:'hi'}); }
      else if (en) { L.push({pair:[eb, eg], script:'en'}); }
      else {
        if (hb || hg) L.push({pair:[hb || eb, hg || eg], script:'hi'});
        if (eb || eg) L.push({pair:[eb, eg], script:'en', k:.62});
      }
      break;
    }
    case 'join': L.push(...both(PH.iv[0], PH.iv[1])); break;
    case 'msg': if (p.msg) L.push({t:p.msg, script: hi ? 'hi' : 'en'}); break;
    case 'date': if (p.date) L.push({t:p.date, script: hi ? 'hi' : 'en'}); break;
    case 'time': if (p.time) L.push({t:p.time, script: hi ? 'hi' : 'en'}); break;
    case 'venue': if (p.venue) L.push({t:p.venue, script: hi ? 'hi' : 'en'}); break;
    case 'fam': if (p.fam) L.push({t:p.fam, script: hi ? 'hi' : 'en'}); break;
    case 'custom': {
      const tx = el.text || {en:'', hi:''};
      if (hi) { if (tx.hi || tx.en) L.push({t: tx.hi || tx.en, script:'hi'}); }
      else if (en) { if (tx.en) L.push({t: tx.en, script:'en'}); }
      else { if (tx.hi) L.push({t:tx.hi, script:'hi'}); if (tx.en) L.push({t:tx.en, script:'en', k:.62}); }
      break;
    }
  }
  return L.filter(l => (l.pair ? (l.pair[0] || l.pair[1]) : (l.t && String(l.t).trim())));
}

function wrapText(c, t, mw) {
  const words = String(t).split(/\s+/).filter(Boolean), out = [];
  let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (line && c.measureText(test).width > mw) { out.push(line); line = w; } else line = test;
  }
  if (line) out.push(line);
  return out.length ? out : [''];
}

/* measure every visible element into lines */
function prep(c, W, p, T) {
  const out = [];
  const mw = W * (T.mw || .74);
  (p.els || defaultEls()).forEach(el => {
    if (el.vis === false) return;
    const info = ROLE_INFO[el.role] || ROLE_INFO.custom;
    if (el.role === 'div') { out.push({el, role:'div', h:W * .05, gap:W * .018, g:0, lines:[]}); return; }
    const raw = elLines(el, p);
    if (!raw.length) return;
    const kind = el.kind || info.kind;
    const sz = info.sz * (el.size || 1) * ((p.scale || 100) / 100) * (T.sc || 1);
    const weight = el.weight || p.weight || info.w;
    const lh = (el.lh || info.lh || 1.34) * ((p.lh || 100) / 100);
    const lines = [];
    raw.forEach(l => {
      const script = l.script;
      const fam = fontStack(script === 'hi' ? (el.fontHi || p[kind + 'Hi']) : (el.fontEn || p[kind + 'En']), script);
      const size = W * sz * (l.k || 1);
      if (l.pair) {
        const a = l.pair[0], b = l.pair[1];
        c.font = weight + ' ' + size + 'px ' + fam;
        const full = a && b ? a + ' & ' + b : (a || b);
        if (c.measureText(full).width <= mw * 1.05) lines.push({pair:[a, b], size, fam, weight, script});
        else {
          if (a) lines.push({t:a, size, fam, weight, script});
          if (b) lines.push({t:b, size, fam, weight, script});
        }
      } else {
        c.font = weight + ' ' + size + 'px ' + fam;
        wrapText(c, l.t, mw).forEach(t => lines.push({t, size, fam, weight, script}));
      }
    });
    const h = lines.reduce((a, l) => a + l.size * lh, 0);
    out.push({el, role: el.role, info, lines, lh, weight, kind, h, ls: el.ls || p.ls || 0,
              gap: W * (info.g === 0 ? .016 : .021), g: info.g,
              col: el.color || info.col});
  });
  return out;
}

/* ---------- painting ---------- */
function colOf(P, key) { return key === 'head' ? P.head : key === 'acc' ? P.acc : key === 'ink' ? P.ink : key; }
function paint(c, b, x, y, align, P, k) {
  if (b.role === 'div') return 0;
  const col = b._col, acc = P.acc;
  let yy = y;
  b.lines.forEach(l => {
    const sz = l.size * k;
    if (l.pair) {
      const a = l.pair[0] || '', bb = l.pair[1] || '';
      c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      c.font = l.weight + ' ' + sz + 'px ' + l.fam;
      const wa = a ? c.measureText(a).width : 0, wb = bb ? c.measureText(bb).width : 0;
      const ampSz = sz * .46, gap = sz * .20;
      c.font = '400 ' + ampSz + 'px ' + fontStack('cormorant', 'en');
      const wamp = a && bb ? c.measureText('&').width : 0;
      const total = wa + wb + wamp + (a && bb ? gap * 2 : 0);
      let xx = align === 'center' ? x - total / 2 : align === 'right' ? x - total : x;
      const base = yy + sz * .82;
      if (a) { c.font = l.weight + ' ' + sz + 'px ' + l.fam; c.fillStyle = col; c.fillText(a, xx, base); xx += wa + gap; }
      if (a && bb) { c.font = '400 ' + ampSz + 'px ' + fontStack('cormorant','en'); c.fillStyle = acc; c.fillText('&', xx, base); xx += wamp + gap; }
      if (bb) { c.font = l.weight + ' ' + sz + 'px ' + l.fam; c.fillStyle = col; c.fillText(bb, xx, base); }
      yy += sz * b.lh;
      return;
    }
    c.textAlign = align; c.textBaseline = 'alphabetic';
    c.font = l.weight + ' ' + sz + 'px ' + l.fam;
    c.fillStyle = col;
    if (c.letterSpacing !== undefined) c.letterSpacing = ((b.ls || 0) * sz / 100) + 'px';
    c.fillText(l.t, x, yy + sz * .82);
    yy += sz * b.lh;
  });
  if (c.letterSpacing !== undefined) c.letterSpacing = '0px';
  return yy - y;
}
function rule(c, x1, x2, y, col, wdt) {
  c.save(); c.strokeStyle = col; c.lineWidth = wdt; c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke(); c.restore();
}
function diamond(c, x, y, r, col) {
  c.save(); c.fillStyle = col; c.beginPath();
  c.moveTo(x, y - r); c.lineTo(x + r, y); c.lineTo(x, y + r); c.lineTo(x - r, y); c.closePath(); c.fill(); c.restore();
}
function divider(c, W, y, col) {
  const cx = W / 2, d = W * .02, e = W * .13;
  rule(c, cx - d - e, cx - d, y, col, W * .0022);
  rule(c, cx + d, cx + d + e, y, col, W * .0022);
  diamond(c, cx, y, W * .013, col);
}

/* vertical stack – the workhorse of most layouts */
function stackDraw(c, W, H, P, B, o, t) {
  const k = o.k || 1, align = o.align || 'center', ax = o.x != null ? o.x : W / 2;
  let y = o.y;
  B.forEach(b => {
    const u = t == null ? 1 : Math.max(0, Math.min(1, (t - b.g * 3) / .9));
    const dy = (1 - u) * H * .02;
    b._col = colOf(P, b.col);
    b._acc = P.acc;
    c.globalAlpha = u;
    if (b.role === 'div') { if (u > 0) divider(c, W, y + dy + b.h * k * .5, b._col); }
    else {
      const h = paint(c, b, ax + (b.el.dx || 0), y + dy + (b.el.dy || 0), align, P, k);
      b.rect = {x: ax + (b.el.dx || 0), y: y + dy + (b.el.dy || 0), w: W * .66, h, align};
    }
    c.globalAlpha = 1;
    y += b.h * k + b.gap * k * (o.gapK || 1);
  });
  return y - o.y;
}
function totalH(B, k, gapK) { const g = gapK || 1; let s = 0; B.forEach((b, i) => { s += b.h * k + (i < B.length - 1 ? b.gap * k * g : 0); }); return s; }
function pickRole(B, r) { return B.filter(b => b.role === r); }
function rest(B, skip) { return B.filter(b => skip.indexOf(b.role) < 0); }
function fit(B, avail, gapK) {
  const th = totalH(B, 1, gapK);
  if (!th) return 1;
  return Math.max(.55, Math.min(1.35, avail / th));
}

/* =====================================================================
   LAYOUTS   (c, W, H, P, T, B, t, A)   A = {y0,y1} usable band
   ===================================================================== */
const LAY = {};

LAY.stack = (c, W, H, P, T, B, t, A) => {
  const k = fit(B, (A.y1 - A.y0) * .96, 1);
  const al = (p_glob && p_glob.align) || 'center';
  const ax = al === 'left' ? W * .13 : al === 'right' ? W * .87 : W / 2;
  stackDraw(c, W, H, P, B, {y: A.y0 + ((A.y1 - A.y0) - totalH(B, k, 1)) / 2, k, align: al, x: ax}, t);
};

LAY.topbottom = (c, W, H, P, T, B, t, A) => {
  const top = rest(B, ['names','join','msg','date','time','venue','fam','custom']);
  const mid = pickRole(B, 'names');
  const bot = rest(B, ['bless','title','div','names']);
  stackDraw(c, W, H, P, top, {y: A.y0, k: fit(top, H * .2, 1)}, t);
  stackDraw(c, W, H, P, mid, {y: H * .40, k: fit(mid, H * .22, 1)}, t);
  const botY = A.y1 - totalH(bot, fit(bot, H * .34, 1), 1);
  stackDraw(c, W, H, P, bot, {y: Math.max(H * .64, botY), k: fit(bot, H * .34, 1)}, t);
};

LAY.band = (c, W, H, P, T, B, t, A) => {
  const top = rest(B, ['names','join','msg','date','time','venue','fam','custom']);
  stackDraw(c, W, H, P, top, {y: A.y0 + H * .02, k: fit(top, H * .2, 1)}, t);
  const y0 = H * .40, y1 = H * .55, N = pickRole(B, 'names')[0];
  rule(c, W * .08, W * .92, y0, rgba(P.acc, .85), W * .0024);
  rule(c, W * .08, W * .92, y1, rgba(P.acc, .85), W * .0024);
  c.save(); c.fillStyle = rgba(P.acc, .06); c.fillRect(W * .08, y0, W * .84, y1 - y0); c.restore();
  if (N) {
    N._col = colOf(P, N.col); N._acc = P.acc;
    const k = Math.min(1.15, (y1 - y0) * .86 / (N.h || 1));
    const u = t == null ? 1 : Math.max(0, Math.min(1, (t - N.g * 3) / .9));
    c.globalAlpha = u;
    N.rect = {x: W / 2, y: y0, w: W * .5, h: y1 - y0, align:'center'};
    let yy = (y0 + y1) / 2 - N.h * k / 2;
    N.lines.forEach(l => {
      if (l.pair) {
        const a = l.pair[0] || '', bb = l.pair[1] || '', sz = l.size * k;
        c.font = l.weight + ' ' + sz + 'px ' + l.fam;
        const wa = c.measureText(a).width, wb = c.measureText(bb).width, gap = sz * .18;
        c.font = '400 ' + sz * .46 + 'px ' + fontStack('cormorant','en');
        const wamp = c.measureText('&').width;
        let xx = W / 2 - (wa + wb + wamp + gap * 2) / 2;
        c.textAlign = 'left'; c.fillStyle = N._col;
        c.font = l.weight + ' ' + sz + 'px ' + l.fam; if (a) c.fillText(a, xx, yy + sz * .82);
        xx += wa + gap;
        c.font = '400 ' + sz * .46 + 'px ' + fontStack('cormorant','en'); c.fillStyle = P.acc;
        c.fillText('&', xx, yy + sz * .82); xx += wamp + gap;
        c.font = l.weight + ' ' + sz + 'px ' + l.fam; c.fillStyle = N._col;
        if (bb) c.fillText(bb, xx, yy + sz * .82);
        yy += sz * N.lh;
      } else {
        c.font = l.weight + ' ' + l.size * k + 'px ' + l.fam; c.fillStyle = N._col; c.textAlign = 'center';
        c.fillText(l.t, W / 2, yy + l.size * k * .82); yy += l.size * k * N.lh;
      }
    });
    c.globalAlpha = 1;
  }
  const bot = rest(B, ['bless','title','div','names']);
  const k2 = fit(bot, (A.y1 - H * .6) * .95, 1);
  stackDraw(c, W, H, P, bot, {y: H * .61, k: k2}, t);
};

LAY.arch = (c, W, H, P, T, B, t, A) => {
  const top = pickRole(B, 'bless').concat(pickRole(B, 'title'));
  stackDraw(c, W, H, P, top, {y: A.y0, k: fit(top, H * .16, 1)}, t);
  const mid = pickRole(B, 'names').concat(pickRole(B, 'div'), pickRole(B, 'join'), pickRole(B, 'msg'));
  stackDraw(c, W, H, P, mid, {y: H * .34, k: fit(mid, H * .3, 1)}, t);
  const bot = rest(B, ['bless','title','div','names','join','msg']);
  stackDraw(c, W, H, P, bot, {y: H * .72, k: fit(bot, H * .21, 1)}, t);
};

LAY.editorial = (c, W, H, P, T, B, t, A) => {
  const k = fit(B, (A.y1 - A.y0) * .95, 1);
  stackDraw(c, W, H, P, B, {y: A.y0 + ((A.y1 - A.y0) - totalH(B, k, 1)) / 2, k, align:'left', x: W * .12}, t);
  rule(c, W * .12, W * .21, A.y0 - H * .01, rgba(P.acc, .9), W * .007);
};

LAY.masthead = (c, W, H, P, T, B, t, A) => {
  const bl = pickRole(B, 'bless'), ti = pickRole(B, 'title');
  stackDraw(c, W, H, P, bl, {y: A.y0, k: fit(bl, H * .06, 1)}, t);
  const kt = fit(ti, H * .16, 1) * 1.2;
  const tiY = A.y0 + H * .055;
  stackDraw(c, W, H, P, ti, {y: tiY, k: kt}, t);
  const ruleY = tiY + totalH(ti, kt, 1) + H * .015;
  rule(c, W * .1, W * .9, ruleY, rgba(P.acc, .9), W * .003);
  const mid = pickRole(B, 'names').concat(pickRole(B, 'join'));
  stackDraw(c, W, H, P, mid, {y: Math.max(H * .36, ruleY + H * .03), k: fit(mid, H * .2, 1)}, t);
  const bot = rest(B, ['bless','title','div','names','join']);
  stackDraw(c, W, H, P, bot, {y: H * .66, k: fit(bot, H * .27, 1)}, t);
};

LAY.date = (c, W, H, P, T, B, t, A) => {
  const top = pickRole(B, 'bless').concat(pickRole(B, 'title'));
  stackDraw(c, W, H, P, top, {y: A.y0 + H * .04, k: fit(top, H * .2, 1)}, t);
  const mid = pickRole(B, 'names');
  stackDraw(c, W, H, P, mid, {y: H * .31, k: fit(mid, H * .16, 1)}, t);
  const d = pickRole(B, 'date');
  stackDraw(c, W, H, P, d, {y: H * .54, k: Math.min(1.35, fit(d, H * .13, 1) * 1.35)}, t);
  const bot = rest(B, ['bless','title','names','date','div']);
  stackDraw(c, W, H, P, bot, {y: H * .66, k: fit(bot, H * .26, 1)}, t);
};

LAY.photo = (c, W, H, P, T, B, t, A) => {
  const ph = H * .31;
  const r = {x: W * .1, y: A.y0 + H * .01, w: W * .8, h: ph, rad: W * .035};
  G.SVD._photoRect = r;
  drawPhoto(c, W, H, P, p_glob, r, T);
  ORN.photoframe(c, W, H, P, {rect: r});
  const y0 = r.y + r.h + H * .05;
  const k = fit(B, (A.y1 - y0) * .98, 1);
  stackDraw(c, W, H, P, B, {y: y0, k: Math.min(k, 1.2)}, t);
};

LAY.ribbon = (c, W, H, P, T, B, t, A) => {
  const top = pickRole(B, 'bless').concat(pickRole(B, 'title'));
  stackDraw(c, W, H, P, top, {y: A.y0 + H * .02, k: fit(top, H * .16, 1)}, t);
  const y0 = H * .37, y1 = H * .53, N = pickRole(B, 'names')[0];
  c.save();
  const g = c.createLinearGradient(W * .1, 0, W * .9, 0);
  g.addColorStop(0, rgba(P.acc, .16)); g.addColorStop(.5, rgba(P.acc, .42)); g.addColorStop(1, rgba(P.acc, .16));
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(W * .06, y0); c.lineTo(W * .94, y0); c.lineTo(W * .89, (y0 + y1) / 2); c.lineTo(W * .94, y1);
  c.lineTo(W * .06, y1); c.lineTo(W * .11, (y0 + y1) / 2); c.closePath(); c.fill();
  c.strokeStyle = rgba(P.acc, .9); c.lineWidth = W * .0022; c.stroke();
  c.restore();
  if (N) {
    N._col = colOf(P, N.col); N._acc = P.acc;
    const k = Math.min(1.2, (y1 - y0) * .82 / (N.h || 1));
    const u = t == null ? 1 : Math.max(0, Math.min(1, (t - N.g * 3) / .9));
    c.globalAlpha = u;
    N.rect = {x: W / 2, y: y0, w: W * .6, h: y1 - y0, align:'center'};
    paint(c, N, W / 2, (y0 + y1) / 2 - N.h * k / 2, 'center', P, k);
    c.globalAlpha = 1;
  }
  const bot = rest(B, ['bless','title','div','names']);
  stackDraw(c, W, H, P, bot, {y: H * .58, k: fit(bot, H * .34, 1)}, t);
};

LAY.panel = (c, W, H, P, T, B, t, A) => {
  const top = Math.min(A.y0, H * .08), bot = Math.max(A.y1, H * .92);
  c.save();
  c.fillStyle = P.dark ? rgba(shade(P.b1, .1), .45) : 'rgba(255,255,255,.55)';
  rrect(c, W * .1, top, W * .8, bot - top, W * .022); c.fill();
  c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .0024; c.stroke();
  c.restore();
  const k = fit(B, (bot - top) * .86, 1);
  const al = (p_glob && p_glob.align) || 'center';
  const ax = al === 'left' ? W * .16 : al === 'right' ? W * .84 : W / 2;
  stackDraw(c, W, H, P, B, {y: top + ((bot - top) - totalH(B, k, 1)) / 2 + H * .01, k, align: al, x: ax}, t);
};

/* ---------- photo drawing ---------- */
let p_glob = null;
function drawPhoto(c, W, H, P, p, r, T) {
  c.save();
  if (r.rad) rrect(c, r.x, r.y, r.w, r.h, r.rad); else c.rect(r.x, r.y, r.w, r.h);
  c.clip();
  const im = p && p.photo ? IMG(p.photo) : null;
  if (im && im.complete && im.naturalWidth) {
    const pos = p.photoPos || {x:.5, y:.5, z:1};
    const s = Math.max(r.w / im.naturalWidth, r.h / im.naturalHeight) * (pos.z || 1);
    const dw = im.naturalWidth * s, dh = im.naturalHeight * s;
    c.drawImage(im, r.x + (r.w - dw) * pos.x, r.y + (r.h - dh) * pos.y, dw, dh);
  } else {
    const g = c.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h);
    g.addColorStop(0, rgba(P.acc, .20)); g.addColorStop(1, rgba(P.acc, .05));
    c.fillStyle = g; c.fillRect(r.x, r.y, r.w, r.h);
    c.fillStyle = rgba(P.acc, .5);
    c.font = '400 ' + W * .03 + 'px ' + fontStack('cormorant','en');
    c.textAlign = 'center';
    c.fillText('+  Photo', r.x + r.w / 2, r.y + r.h / 2 + W * .01);
  }
  c.restore();
}
const _imgs = {};
function IMG(src) { if (!_imgs[src]) { const i = new Image(); i.onload = () => { if (G.__svRedraw) G.__svRedraw(); }; i.src = src; _imgs[src] = i; } return _imgs[src]; }

/* subtle paper grain + light bloom, drawn under the artwork */
function paper(c, W, H, P) {
  const g = c.createRadialGradient(W * .5, H * .18, 0, W * .5, H * .18, W * 1.15);
  g.addColorStop(0, rgba(shade(P.b1, .10), .45));
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .05; c.fillStyle = P.dark ? '#FFFFFF' : '#000000';
  const n = 900;
  for (let i = 0; i < n; i++) {
    const a = (i * 9301 + 49297) % 233280, b = (i * 4021 + 7919) % 174763;
    c.fillRect((a / 233280) * W, (b / 174763) * H, 1.4, 1.4);
  }
  c.restore();
}

/* =====================================================================
   MAIN RENDER
   ===================================================================== */
const ORN_PAD = {temple:{t:.16}, peacock:{t:.13}, arch:{t:.095}, foil:{t:.10, b:.10}, lotus:{b:.09}, photoframe:{t:.02}};

function render(c, W, H, p, T, t) {
  p_glob = p;
  const P = p.pal || PALMAP[p.palId] || PALMAP[T.pal] || PALMAP.ivory;
  const ORN_KEY = p.orn || T.orn;
  const pad = ORN_PAD[ORN_KEY] || {};
  const A = {y0: H * (pad.t || .07), y1: H * (1 - (pad.b || .07))};
  /* optional photo slot: the couple's own picture on any design */
  const pm = p.photoMode || T.slot || 'none';
  if (pm !== 'none' && pm !== 'auto' && T.lay !== 'photo') {
    const r = pm === 'circle'
      ? {x: W * .5 - W * .16, y: A.y0 + H * .015, w: W * .32, h: W * .32, rad: W * .16}
      : pm === 'top'
        ? {x: W * .26, y: A.y0 + H * .01, w: W * .48, h: H * .24, rad: W * .03}
        : {x: W * .26, y: A.y1 - H * .25, w: W * .48, h: H * .24, rad: W * .03};
    drawPhoto(c, W, H, P, p, r, T);
    ORN.photoframe(c, W, H, P, {rect: r});
    if (pm === 'top' || pm === 'circle') A.y0 = r.y + r.h + H * .03;
    else A.y1 = r.y - H * .03;
  }
  c.save();
  if (p.bg) { c.fillStyle = p.bg; c.fillRect(0, 0, W, H); }
  else {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, P.b1); g.addColorStop(1, P.b2);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  paper(c, W, H, P);
  if (ORN_KEY && ORN[ORN_KEY]) { c.save(); ORN[ORN_KEY](c, W, H, P, {}); c.restore(); }
  /* devotional artwork, framed in a temple arch at the top */
  if (p.godSrc && T.lay !== 'photo') {
    const gw = W * .42, gh = gw * 1.15, gx = (W - gw) / 2, gy = A.y0 + H * .004;
    const glow = c.createRadialGradient(W / 2, gy + gh * .55, gw * .1, W / 2, gy + gh * .55, gw * .85);
    glow.addColorStop(0, rgba(P.acc, .18)); glow.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = glow; c.fillRect(gx - gw * .4, gy - gh * .1, gw * 1.8, gh * 1.3);
    const im = IMG(p.godSrc);
    c.save(); archPath(c, gx, gy, gw, gh, gw * .5); c.clip();
    if (im && im.complete && im.naturalWidth) {
      const sc = Math.max(gw / im.naturalWidth, gh / im.naturalHeight);
      const dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
      c.drawImage(im, gx + (gw - dw) / 2, gy + (gh - dh) * .35, dw, dh);
    } else { c.fillStyle = rgba(P.acc, .12); c.fillRect(gx, gy, gw, gh); }
    c.restore();
    c.save(); c.strokeStyle = rgba(P.acc, .9); c.lineWidth = W * .004;
    archPath(c, gx, gy, gw, gh, gw * .5); c.stroke();
    c.strokeStyle = rgba(P.acc, .45); c.lineWidth = W * .0016;
    archPath(c, gx - W * .008, gy - W * .008, gw + W * .016, gh + W * .016, gw * .52); c.stroke();
    c.restore();
    A.y0 = gy + gh + H * .018;
  }

  const B = prep(c, W, p, T);
  (LAY[T.lay] || LAY.stack)(c, W, H, P, T, B, t, A);
  p._rects = B.filter(b => b.rect).map(b => {
    const r = b.rect, x0 = r.align === 'left' ? r.x : r.align === 'right' ? r.x - r.w : r.x - r.w / 2;
    return {el: b.el, x: x0, y: r.y, w: r.w, h: Math.max(r.h, 10)};
  });
  if (p.qr && p.qr.on !== false && p.qr.text && G.SVQ) {
    const qs = W * (p.qr.size || .16), pad = qs * .09, box = qs + pad * 2;
    const pos = p.qr.pos || 'br';
    const x = pos[1] === 'l' ? W * .055 : W * .945 - box;
    const y = pos[0] === 't' ? H * .045 : H * .955 - box;
    c.save();
    c.fillStyle = '#FFFFFF'; rrect(c, x, y, box, box, W * .012); c.fill();
    c.strokeStyle = rgba(P.acc, .8); c.lineWidth = W * .0022; c.stroke();
    const qc = G.SVQ.canvas(p.qr.text, Math.round(qs));
    if (qc) c.drawImage(qc, x + pad, y + pad, qs, qs);
    c.restore();
  }
  if (T.fr && FRAME[T.fr]) FRAME[T.fr](c, W, H, P);
  c.restore();
  return B;
}

G.SVD.ROLES = ROLES; G.SVD.ROLE_INFO = ROLE_INFO; G.SVD.defaultEls = defaultEls;
G.SVD.prep = prep; G.SVD.render = render; G.SVD.LAY = LAY; G.SVD.PH = PH; G.SVD.wrapText = wrapText;
/* =====================================================================
   TEMPLATE LIBRARY – 54 designs across 7 collections
   [id, en, hi, collection, palette, layout, ornament, frame, {fh,fn,fb}]
   ===================================================================== */
const ROY={fh:['tiro','cinzel'],fn:['tiro','cormorant'],fb:['notoserifdev','cormorant']};
const ROY2={fh:['notoserifdev','cinzel'],fn:['tiro','playfair'],fb:['notoserifdev','librebask']};
const FLO={fh:['notoserifdev','playfair'],fn:['kalam','greatvibes'],fb:['mukta','lora']};
const FLO2={fh:['notosansdev','lora'],fn:['kalam','parisienne'],fb:['hind','cormorant']};
const MIN={fh:['notosansdev','poppins'],fn:['notosansdev','montserrat'],fb:['hind','poppins']};
const MIN2={fh:['notosansdev','playfair'],fn:['notosansdev','librebask'],fb:['hind','montserrat']};
const LUX={fh:['notoserifdev','cinzel'],fn:['tiro','allura'],fb:['notoserifdev','librebask']};
const LUX2={fh:['tiro','cinzel'],fn:['tiro','cormorant'],fb:['notoserifdev','lora']};
const TRA={fh:['notoserifdev','cinzel'],fn:['kalam','lora'],fb:['mukta','lora']};
const TRA2={fh:['kalam','lora'],fn:['kalam','cormorant'],fb:['mukta','librebask']};
const CRE={fh:['notosansdev','playfair'],fn:['mukta','dancingscript'],fb:['hind','montserrat']};
const CRE2={fh:['notosansdev','montserrat'],fn:['notosansdev','montserrat'],fb:['hind','poppins']};
const PHO={fh:['notosansdev','montserrat'],fn:['tiro','greatvibes'],fb:['hind','poppins']};

const TPL_TABLE = [
 ['maharaja','Maharaja Royal Red','महाराजा रॉयल रेड','royal','royalred','stack','double','double',ROY],
 ['rajwada','Rajwada Palace','राजवाड़ा पैलेस','royal','champagne','arch','arch','double',ROY2],
 ['mughal','Mughal Gold','मुग़ल गोल्ड','royal','burgundy','band','foil','line',ROY],
 ['burgundy','Royal Burgundy','रॉयल बरगंडी','royal','burgundy','panel','mandala','double',LUX2],
 ['heritage','Heritage Ivory','हेरिटेज आइवरी','royal','ivory','stack','temple','double',ROY2],
 ['peacock','Royal Peacock','रॉयल मोर','royal','emerald','arch','peacock','flourish',ROY2],
 ['palacearch','Palace Arch','पैलेस आर्च','royal','royalred','arch','arch','flourish',LUX],
 ['antiquegold','Antique Gold','एंटीक गोल्ड','royal','champagne','topbottom','deco','double',ROY],
 ['rosegarden','Pink Rose Garden','गुलाब बाग़','floral','pastelpink','stack','floral','double',FLO],
 ['pastelfloral','Pastel Floral','पेस्टल फ्लोरल','floral','lavender','panel','wash','line',FLO2],
 ['watercolor','Watercolour Flowers','वॉटरकलर फूल','floral','peach','editorial','wash','none',CRE],
 ['marigold','Marigold Celebration','गेंदा उत्सव','floral','haldi','stack','floral','scallop',FLO],
 ['botanical','Botanical Green','बॉटनिकल ग्रीन','floral','sage','topbottom','floral','line',FLO2],
 ['lavgarden','Lavender Garden','लैवेंडर गार्डन','floral','lavender','ribbon','floral','dots',FLO2],
 ['peachblossom','Peach Blossom','आड़ू फूल','floral','peach','arch','floral','flourish',FLO],
 ['lotus','Lotus Elegance','कमल शोभा','floral','ivory','panel','lotus','double',LUX2],
 ['minimalivory','Minimal Ivory','मिनिमल आइवरी','minimal','ivory','editorial','plain','line',MIN],
 ['modernbeige','Modern Beige','मॉडर्न बेज','minimal','sand','stack','plain','none',MIN],
 ['editorial','Editorial Typography','एडिटोरियल टाइप','minimal','ivory','editorial','deco','none',MIN2],
 ['cleanwhite','Clean White','क्लीन व्हाइट','minimal','ivory','panel','plain','line',MIN],
 ['modernarch','Modern Arch','मॉडर्न आर्च','minimal','sand','arch','arch','line',MIN],
 ['blackgoldmini','Contemporary Black & Gold','कंटेम्पररी ब्लैक गोल्ड','minimal','blackgold','band','deco','line',CRE2],
 ['eleganttype','Elegant Typography','एलिगेंट टाइप','minimal','ivory','topbottom','plain','line',MIN2],
 ['softpastel','Soft Pastel','सॉफ्ट पेस्टल','minimal','pastelpink','stack','wash','none',MIN],
 ['champagnegold','Champagne Gold','शैंपेन गोल्ड','luxury','champagne','ribbon','foil','double',LUX],
 ['rosegold','Rose Gold Luxury','रोज़ गोल्ड लक्ज़री','luxury','rosegold','panel','mandala','double',LUX2],
 ['emeraldgold','Emerald Gold','एमराल्ड गोल्ड','luxury','emerald','stack','foil','double',LUX],
 ['midnight','Midnight Navy','मिडनाइट नेवी','luxury','navy','arch','deco','double',LUX],
 ['pearl','Pearl White','पर्ल व्हाइट','luxury','ivory','band','mandala','dots',LUX],
 ['blackgold','Black Gold Signature','ब्लैक गोल्ड सिग्नेचर','luxury','blackgold','masthead','deco','line',CRE2],
 ['velvet','Velvet Burgundy','वेलवेट बरगंडी','luxury','burgundy','panel','lattice','flourish',LUX],
 ['goldfoil','Golden Foil','गोल्डन फॉइल','luxury','champagne','topbottom','foil','double',ROY2],
 ['ganesh','Ganesh Blessings','गणेश आशीर्वाद','traditional','haldi','stack','temple','double',TRA],
 ['mandala','Traditional Mandala','पारंपरिक मंडल','traditional','royalred','panel','mandala','double',TRA2],
 ['rajasthani','Rajasthani Heritage','राजस्थानी विरासत','traditional','terracotta','topbottom','lattice','scallop',TRA2],
 ['temple','South Indian Temple','दक्षिण भारतीय मंदिर','traditional','sand','stack','temple','line',LUX],
 ['kalamkari','Kalamkari Art','कलमकारी कला','traditional','terracotta','editorial','lattice','line',TRA2],
 ['tradpeacock','Traditional Peacock','पारंपरिक मोर','traditional','navy','arch','peacock','double',TRA],
 ['mehndi','Mehndi Pattern','मेहंदी पैटर्न','traditional','sage','band','lattice','dots',TRA],
 ['folk','Indian Folk Art','भारतीय लोक कला','traditional','haldi','ribbon','lotus','scallop',TRA2],
 ['cinematic','Cinematic Wedding','सिनेमैटिक वेडिंग','creative','blackgold','masthead','deco','none',CRE2],
 ['magazine','Magazine Cover','मैगज़ीन कवर','creative','navy','masthead','deco','line',CRE2],
 ['illustrated','Illustrated Couple','इलस्ट्रेटेड कपल','creative','pastelpink','ribbon','floral','none',CRE],
 ['savethedate','Save The Date','सेव द डेट','creative','ivory','date','deco','none',MIN2],
 ['destination','Destination Wedding','डेस्टिनेशन वेडिंग','creative','peach','photo','wash','none',CRE2],
 ['lovestory','Modern Love Story','मॉडर्न लव स्टोरी','creative','lavender','editorial','wash','none',CRE],
 ['photowedding','Photo Wedding Invitation','फोटो वेडिंग कार्ड','creative','ivory','photo','photoframe','none',PHO],
 ['vintage','Vintage Romance','विंटेज रोमांस','creative','sand','topbottom','floral','flourish',TRA2],
 ['conpastel','Contemporary Pastel','कंटेम्पररी पेस्टल','creative','pastelpink','band','plain','line',MIN],
 ['signature','Signature Couple Edition','सिग्नेचर कपल एडिशन','creative','burgundy','stack','foil','flourish',LUX],
 ['photo1','Photo Elegance','फोटो एलिगेंस','photo','ivory','photo','photoframe','none',PHO],
 ['photo2','Floral Photo Frame','फ्लोरल फोटो फ्रेम','photo','sage','photo','photoframe','none',FLO],
 ['photo3','Golden Photo Arch','गोल्डन फोटो आर्च','photo','champagne','photo','photoframe','double',LUX],
 ['photo4','Midnight Photo','मिडनाइट फोटो','photo','navy','photo','photoframe','none',LUX],
 ['rajpalace','Royal Rajasthani Palace','रॉयल राजस्थानी महल','royal','royalred','stack','palace','flourish',ROY],
 ['mughalpalace','Mughal Luxury Palace','मुग़ल लक्ज़री महल','royal','burgundy','panel','palace','chain',LUX2],
 ['gildedarch','Champagne Gold Grand','शैंपेन गोल्ड ग्रैंड','luxury','champagne','arch','palace','chain',LUX],
 ['peacockgrand','Peacock Grand','मोर ग्रैंड','royal','emerald','stack','peacock','chain',ROY2],
 ['heritagechain','Vintage Heritage','विंटेज विरासत','creative','sand','topbottom','chain','floral',TRA2],
 ['rosegoldarch','Rose Gold Arch','रोज़ गोल्ड आर्च','luxury','rosegold','arch','arch','chain',LUX2],
 ['ganeshvandana','Ganesh Vandana','गणेश वंदना','devotional','haldi','stack','om','double',TRA],
 ['radhakrishna','Radha Krishna','राधा कृष्ण','devotional','royalblue','panel','mandala','flourish',TRA2],
 ['shivparvati','Shiv Parvati','शिव पार्वती','devotional','sand','stack','temple','line',LUX],
 ['ramsita','Ram Sita','राम सीता','devotional','terracotta','topbottom','kalash','scallop',TRA2],
 ['lakshminarayan','Lakshmi Narayan','लक्ष्मी नारायण','devotional','rosegold','arch','kalash','double',LUX],
 ['omtheme','Om Symbol','ॐ','devotional','ivory','editorial','om','none',MIN2],
 ['mandap','Sacred Mandap','पवित्र मंडप','traditional','royalred','arch','mandap','flourish',ROY],
 ['bengali','Bengali Wedding','बंगाली शादी','traditional','ivory','editorial','floral','line',FLO2],
 ['marathi','Marathi Wedding','मराठी शादी','traditional','sage','stack','mandap','dots',TRA],
 ['gujarati','Gujarati Wedding','गुजराती शादी','traditional','marigold','band','lattice','scallop',TRA2],
 ['punjabi','Punjabi Wedding','पंजाबी शादी','traditional','terracotta','ribbon','floral','flourish',CRE],
 ['marwari','Marwari Wedding','मारवाड़ी शादी','traditional','burgundy','panel','lattice','chain',LUX2],
 ['couplephoto','Couple Photo Card','जोड़े की फोटो कार्ड','photo','ivory','stack','plain','double',PHO],
 ['cartooncard','Cartoon Couple Card','कार्टून जोड़ा कार्ड','photo','pastelpink','stack','cartoon','dots',CRE],
 ['devophoto','Devotional Photo Card','भक्ति फोटो कार्ड','devotional','haldi','stack','om','double',TRA],
 ['sangeet','Sangeet Night','संगीत नाइट','ceremony','sangeet','masthead','bokeh','chain',CRE2],
 ['ringceremony','Ring Ceremony','रिंग सेरेमनी','ceremony','ringblush','panel','ring','double',FLO],
 ['haldi','Haldi Ceremony','हल्दी सेरेमनी','ceremony','haldi','stack','marigoldbg','scallop',TRA],
 ['mehndi','Mehndi Night','मेहंदी नाइट','ceremony','mehndi','editorial','lattice','dots',TRA2],
 ['engagement','Engagement','सगाई','ceremony','rosegold','arch','floral','flourish',LUX],
 ['reception','Reception','रिसेप्शन','ceremony','blackgold','band','confetti','line',CRE2],
 ['shayricard','Shayari Card','शायरी कार्ड','ceremony','ivory','editorial','sunburst','none',MIN2],
 ['haldigarden','Haldi Garden','हल्दी गार्डन','ceremony','marigold','topbottom','rangoli','scallop',TRA],
 ['tilak','Tilak Ceremony','तिलक समारोह','ceremony','burgundy','panel','kalash','double',TRA],
 ['roka','Roka Ceremony','रोका समारोह','ceremony','champagne','band','chain','line',ROY],
 ['ganeshsthapana','Ganesh Sthapana','गणेश स्थापना','devotional','haldi','stack','om','scallop',TRA],
 ['varmala','Varmala','वरमाला','ceremony','rosegold','arch','floral','flourish',FLO],
 ['vidaai','Vidaai','विदाई','ceremony','sand','editorial','wash','line',MIN2],
 ['grihapravesh','Griha Pravesh','गृह प्रवेश','ceremony','mehndi','stack','temple','double',TRA],
 ['creamfloral','Cream Floral Hexagon','क्रीम फ्लोरल','floral','creamfloral','stack','hex','none',FLO],
 ['blushfloral','Blush Floral Arch','ब्लश फ्लोरल','floral','blushcream','arch','floralcream','none',FLO],
 ['ganeshshloka','Ganesh Shloka Page','गणेश श्लोक','devotional','creamfloral','stack','ganeshring','none',TRA],
 ['creamphoto','Cream Photo Card','क्रीम फोटो कार्ड','photo','creamfloral','photo','floralcream','none',LUX]
];
const TEMPLATES = TPL_TABLE.map((t, i) => ({
  idx: i, id: t[0], n: [t[1], t[2]], coll: t[3], pal: t[4], lay: t[5], orn: t[6], fr: t[7],
  fh: t[8].fh, fn: t[8].fn, fb: t[8].fb, mw: .74, sc: 1
}));
const COLLS = [
  ['royal','Royal Indian','शाही भारतीय'], ['floral','Floral & Botanical','फूल-पत्ती'],
  ['minimal','Minimal & Modern','मिनिमल मॉडर्न'], ['luxury','Luxury','लक्ज़री'],
  ['ceremony','Ceremonies','रस्में'], ['devotional','Devotional','धार्मिक'], ['traditional','Traditional Indian','पारंपरिक भारतीय'], ['creative','Trending Creative','ट्रेंडिंग क्रिएटिव'],
  ['photo','Photo Invitations','फोटो निमंत्रण']
];
G.SVD.TEMPLATES = TEMPLATES; G.SVD.COLLS = COLLS;

/* =====================================================================
   MULTI-PAGE SET  (cover, invitation, events, venue)
   ===================================================================== */
const HIN = {
  cover: 'शुभ विवाह', inv: 'निमंत्रण', ev: 'शुभ कार्यक्रम', ven: 'स्थान',
  bless: '॥ श्री गणेशाय नमः ॥', wait: 'आपके आगमन की प्रतीक्षा में',
  withfam: 'सपरिवार सादर आमंत्रित करते हैं'
};
function pageBg(c, W, H, P) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, P.b1); g.addColorStop(1, P.b2);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (G.SVD.paper) G.SVD.paper(c, W, H, P);
}
function goldLine(c, W, y, w, col) {
  c.strokeStyle = col; c.lineWidth = W * .0022;
  c.beginPath(); c.moveTo(W / 2 - w / 2, y); c.lineTo(W / 2 + w / 2, y); c.stroke();
  c.beginPath(); c.arc(W / 2, y, W * .006, 0, 7); c.fillStyle = col; c.fill();
}
function renderPage(c, W, H, p, T, page) {
  const P = p.pal || PALMAP[p.palId] || PALMAP[T.pal] || PALMAP.ivory;
  const fh = (hi) => fontStack((T.fh || ['tiro', 'cinzel'])[hi ? 0 : 1], hi ? 'hi' : 'en');
  const fn = (hi) => fontStack((T.fn || ['tiro', 'allura'])[hi ? 0 : 1], hi ? 'hi' : 'en');
  const fb = (hi) => fontStack((T.fb || ['notoserifdev', 'cormorant'])[hi ? 0 : 1], hi ? 'hi' : 'en');
  pageBg(c, W, H, P);
  if (T.orn && ORN[T.orn]) { c.save(); c.globalAlpha = .85; ORN[T.orn](c, W, H, P, {}); c.restore(); }
  c.textAlign = 'center';

  if (page === 0) {                       /* cover */
    c.fillStyle = P.ink; c.font = '400 ' + (W * .030) + 'px ' + fb(true);
    c.fillText(HIN.bless, W / 2, H * .20);
    c.fillStyle = P.head; c.font = '600 ' + (W * .11) + 'px ' + fh(true);
    c.fillText(HIN.cover, W / 2, H * .38);
    c.strokeStyle = rgba(P.acc, .8);
    goldLine(c, W, H * .43, W * .34, rgba(P.acc, .8));
    c.fillStyle = P.head; c.font = '600 ' + (W * .075) + 'px ' + fn(true);
    c.fillText((p.bride_hi || p.bride) + '  व  ' + (p.groom_hi || p.groom), W / 2, H * .56);
    c.fillStyle = P.ink; c.font = '400 ' + (W * .034) + 'px ' + fb(true);
    c.fillText(p.date_hi || p.date, W / 2, H * .65);
    c.fillStyle = rgba(P.ink, .85); c.font = '400 ' + (W * .028) + 'px ' + fb(true);
    c.fillText(HIN.withfam, W / 2, H * .74);
  } else if (page === 1) {                /* deity page */
    const im = p.godSrc ? IMG(p.godSrc) : null;
    const cx = W / 2, cy = H * .44, R = W * .27;
    c.save();
    c.strokeStyle = rgba(P.acc, .55); c.lineWidth = W * .0022;
    [1, 1.10].forEach(k => { c.beginPath(); c.arc(cx, cy, R * k, 0, 7); c.stroke(); });
    c.fillStyle = rgba(P.acc, .5);
    for (let i = 0; i < 48; i++) { const a = i * Math.PI / 24; c.beginPath(); c.arc(cx + Math.cos(a) * R * 1.16, cy + Math.sin(a) * R * 1.16, W * .0035, 0, 7); c.fill(); }
    c.beginPath(); c.arc(cx, cy, R * .97, 0, 7); c.clip();
    if (im && im.complete && im.naturalWidth) {
      const sc = Math.max((R * 2) / im.naturalWidth, (R * 2) / im.naturalHeight);
      const dw = im.naturalWidth * sc, dh = im.naturalHeight * sc;
      c.drawImage(im, cx - dw / 2, cy - dh / 2, dw, dh);
    } else {
      c.fillStyle = rgba(P.acc, .18); c.fillRect(cx - R, cy - R, R * 2, R * 2);
      c.fillStyle = rgba(P.acc, .75); c.font = '600 ' + (W * .20) + 'px ' + fh(true);
      c.textAlign = 'center'; c.fillText('ॐ', cx, cy + W * .07);
    }
    c.restore();
    c.textAlign = 'center';
    c.fillStyle = P.ink; c.font = '400 ' + (W * .028) + 'px ' + fb(true);
    c.fillText(HIN.bless, W / 2, H * .14);
    c.fillStyle = P.head; c.font = '600 ' + (W * .070) + 'px ' + fh(true);
    c.fillText(p.godNameHi || p.godNameEn || 'श्री गणेश जी', W / 2, H * .79);
    goldLine(c, W, H * .835, W * .26, rgba(P.acc, .8));
    c.fillStyle = P.ink; c.font = '400 ' + (W * .030) + 'px ' + fb(true);
    c.fillText((p.bride_hi || p.bride) + '  व  ' + (p.groom_hi || p.groom), W / 2, H * .88);
  } else if (page === 2) {                /* main invitation */
    G.SVD.render(c, W, H, Object.assign({}, p, { qr: null, godSrc: p.godSrc }), T, null);
    return;
  } else if (page === 3) {                /* events */
    c.fillStyle = P.head; c.font = '600 ' + (W * .070) + 'px ' + fh(true);
    c.fillText(HIN.ev, W / 2, H * .17);
    goldLine(c, W, H * .215, W * .26, rgba(P.acc, .8));
    const evs = (p.events && p.events.length) ? p.events : [
      { n: 'हल्दी', d: '12 फ़रवरी 2027', p: 'निवास' },
      { n: 'मेहंदी', d: '12 फ़रवरी 2027', p: 'निवास' },
      { n: 'संगीत', d: '13 फ़रवरी 2027', p: 'बैंक्वेट' },
      { n: 'विवाह', d: '14 फ़रवरी 2027', p: 'द ग्रैंड पैलेस' }
    ];
    let y = H * .30;
    evs.slice(0, 5).forEach(e => {
      c.fillStyle = P.head; c.font = '600 ' + (W * .044) + 'px ' + fh(true);
      c.fillText(e.n || '', W / 2, y);
      c.fillStyle = P.ink; c.font = '400 ' + (W * .030) + 'px ' + fb(true);
      c.fillText((e.d || '') + (e.p ? '  ·  ' + e.p : ''), W / 2, y + H * .038);
      y += H * .105;
    });
    c.fillStyle = rgba(P.ink, .85); c.font = '400 ' + (W * .028) + 'px ' + fb(true);
    c.fillText((p.bride_hi || p.bride) + ' व ' + (p.groom_hi || p.groom), W / 2, H * .86);
  } else {                                /* venue + QR */
    c.fillStyle = P.head; c.font = '600 ' + (W * .070) + 'px ' + fh(true);
    c.fillText(HIN.ven, W / 2, H * .19);
    goldLine(c, W, H * .235, W * .24, rgba(P.acc, .8));
    c.fillStyle = P.ink; c.font = '500 ' + (W * .038) + 'px ' + fb(true);
    c.fillText(p.venue || '', W / 2, H * .34);
    c.fillStyle = rgba(P.ink, .85); c.font = '400 ' + (W * .028) + 'px ' + fb(true);
    c.fillText(p.time || '', W / 2, H * .40);
    if (p.qr && p.qr.text && G.SVQ) {
      const qs = W * .26, pad = qs * .09, box = qs + pad * 2, x = W / 2 - box / 2, y = H * .47;
      c.fillStyle = '#FFFFFF'; rrect(c, x, y, box, box, W * .012); c.fill();
      const qc = G.SVQ.canvas(p.qr.text, Math.round(qs));
      if (qc) c.drawImage(qc, x + pad, y + pad, qs, qs);
    }
    c.fillStyle = P.head; c.font = '400 ' + (W * .032) + 'px ' + fb(true);
    c.fillText(HIN.wait, W / 2, H * .78);
    c.fillStyle = P.ink; c.font = '600 ' + (W * .038) + 'px ' + fn(true);
    c.fillText((p.bride_hi || p.bride) + '  व  ' + (p.groom_hi || p.groom), W / 2, H * .84);
  }
  if (T.fr && FRAME[T.fr]) { c.save(); FRAME[T.fr](c, W, H, P); c.restore(); }
}

G.SVD = Object.assign(G.SVD, {PAL, PALMAP, FONTS, FMAP, renderPage, fontStack, rgba, shade, rrect, archPath, ORN, FRAME});
})(window);
