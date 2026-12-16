/* ShubhVivah – QR code generator (byte mode, ECC M, versions 1–8), no libraries */
(function (G) {
'use strict';
/* --- Galois field --- */
const EXP = new Array(512), LOG = new Array(256);
(function () {
  let x = 1;
  for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();
const mul = (a, b) => (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];

function rsGenPoly(n) {
  let poly = [1];
  for (let i = 0; i < n; i++) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= mul(poly[j], EXP[i]);
    }
    poly = next;
  }
  return poly;
}
function rsEncode(data, eccLen) {
  const gen = rsGenPoly(eccLen);
  const res = new Array(eccLen).fill(0);
  for (const b of data) {
    const factor = b ^ res[0];
    res.shift(); res.push(0);
    for (let i = 0; i < eccLen; i++) res[i] ^= mul(gen[i + 1], factor);
  }
  return res;
}

/* --- version tables (ECC level M) --- */
/* [total codewords, data codewords, ecc per block, block groups [[count, dataPerBlock], ...]] */
const VER = {
  1:  { tot: 26,  ecc: 10, groups: [[1, 16]] },
  2:  { tot: 44,  ecc: 16, groups: [[1, 28]] },
  3:  { tot: 70,  ecc: 26, groups: [[1, 44]] },
  4:  { tot: 100, ecc: 18, groups: [[2, 32]] },
  5:  { tot: 134, ecc: 24, groups: [[2, 43]] },
  6:  { tot: 172, ecc: 16, groups: [[4, 27]] },
  7:  { tot: 196, ecc: 18, groups: [[4, 31]] },
  8:  { tot: 242, ecc: 22, groups: [[2, 38], [2, 39]] },
  9:  { tot: 292, ecc: 22, groups: [[3, 36], [2, 37]] },
  10: { tot: 346, ecc: 26, groups: [[4, 43], [1, 44]] }
};
const ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34],
                7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50] };

function dataCapacity(v) { return VER[v].groups.reduce((a, g) => a + g[0] * g[1], 0); }

function encode(text) {
  const bytes = new TextEncoder().encode(text);
  let ver = 1;
  while (ver <= 10 && 4 + (ver <= 9 ? 8 : 16) + bytes.length * 8 > dataCapacity(ver) * 8) ver++;
  if (ver > 10) throw new Error('too long for this QR encoder (max ~270 bytes)');
  const cap = dataCapacity(ver);
  const bits = [];
  const push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  push(4, 4);                            /* byte mode */
  push(bytes.length, ver <= 9 ? 8 : 16);
  for (const b of bytes) push(b, 8);
  const maxBits = cap * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0; for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
    data.push(v);
  }
  let pad = true;
  while (data.length < cap) { data.push(pad ? 0xEC : 0x11); pad = !pad; }

  /* split into blocks, add ECC, interleave */
  const blocks = [], eccs = [];
  let p = 0;
  for (const [count, per] of VER[ver].groups) {
    for (let i = 0; i < count; i++) {
      const blk = data.slice(p, p + per); p += per;
      blocks.push(blk);
      eccs.push(rsEncode(blk, VER[ver].ecc));
    }
  }
  const maxLen = Math.max(...blocks.map(b => b.length));
  const out = [];
  for (let i = 0; i < maxLen; i++) for (const b of blocks) if (i < b.length) out.push(b[i]);
  for (let i = 0; i < VER[ver].ecc; i++) for (const e of eccs) out.push(e[i]);
  return {ver, codewords: out};
}

/* --- matrix --- */
function build(text) {
  const {ver, codewords} = encode(text);
  const size = ver * 4 + 17;
  const m = Array.from({length: size}, () => new Array(size).fill(null));
  const set = (r, c, v) => { if (r >= 0 && c >= 0 && r < size && c < size) m[r][c] = v; };

  /* finders + separators */
  const finder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
      const rr = r0 + r, cc = c0 + c;
      if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
      const edge = (r >= 0 && r <= 6 && (c === 0 || c === 6)) || (c >= 0 && c <= 6 && (r === 0 || r === 6));
      const core = r >= 2 && r <= 4 && c >= 2 && c <= 4;
      set(rr, cc, edge || core ? 1 : 0);
    }
  };
  finder(0, 0); finder(0, size - 7); finder(size - 7, 0);

  /* timing */
  for (let i = 8; i < size - 8; i++) { set(6, i, i % 2 === 0 ? 1 : 0); set(i, 6, i % 2 === 0 ? 1 : 0); }

  /* alignment */
  const al = ALIGN[ver];
  for (const r of al) for (const c of al) {
    if ((r <= 8 && c <= 8) || (r <= 8 && c >= size - 9) || (r >= size - 9 && c <= 8)) continue;
    for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
      const ring = Math.max(Math.abs(dr), Math.abs(dc));
      set(r + dr, c + dc, ring === 2 || ring === 0 ? 1 : 0);
    }
  }

  /* reserve format areas + dark module */
  const reserve = [];
  for (let i = 0; i < 9; i++) { if (i !== 6) { reserve.push([8, i]); reserve.push([i, 8]); } }
  for (let i = 0; i < 8; i++) { reserve.push([8, size - 1 - i]); reserve.push([size - 1 - i, 8]); }
  reserve.forEach(([r, c]) => { if (m[r][c] === null) m[r][c] = 0; });
  set(size - 8, 8, 1);
  if (ver >= 7) {
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
      set(size - 11 + j, i, 0); set(i, size - 11 + j, 0);
    }
  }

  /* data placement */
  const bits = [];
  codewords.forEach(b => { for (let i = 7; i >= 0; i--) bits.push((b >> i) & 1); });
  let bi = 0, up = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let k = 0; k < size; k++) {
      const row = up ? size - 1 - k : k;
      for (const c of [col, col - 1]) {
        if (m[row][c] !== null) continue;
        m[row][c] = bi < bits.length ? bits[bi++] : 0;
      }
    }
    up = !up;
  }

  /* mask 0 (format info carries the mask id, so this always decodes) */
  const mask = 0;
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
    if (reserve.some(([rr, cc]) => rr === r && cc === c) || r === size - 8 && c === 8) continue;
    if (isFunction(r, c, size, ver, al)) continue;
    if ((r + c) % 2 === 0) m[r][c] ^= 1;
  }

  /* format info: ECC M (00) + mask */
  const fmtData = (0 << 3) | mask;
  let rem = fmtData;
  for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >> 9) * 0x537);
  const fmt = ((fmtData << 10) | rem) ^ 0x5412;
  const fbits = [];
  for (let i = 14; i >= 0; i--) fbits.push((fmt >> i) & 1);
  const posA = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
  const posB = [[size-1,8],[size-2,8],[size-3,8],[size-4,8],[size-5,8],[size-6,8],[size-7,8],
                [8,size-8],[8,size-7],[8,size-6],[8,size-5],[8,size-4],[8,size-3],[8,size-2],[8,size-1]];
  posA.forEach(([r, c], i) => set(r, c, fbits[i]));
  posB.forEach(([r, c], i) => set(r, c, fbits[i]));
  set(size - 8, 8, 1);

  return m;
}
function isFunction(r, c, size, ver, al) {
  if (r <= 8 && c <= 8) return true;
  if (r <= 8 && c >= size - 9) return true;
  if (r >= size - 9 && c <= 8) return true;
  if (r === 6 || c === 6) return true;
  for (const ar of al) for (const ac of al) {
    if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= size - 9) || (ar >= size - 9 && ac <= 8)) continue;
    if (Math.abs(r - ar) <= 2 && Math.abs(c - ac) <= 2) return true;
  }
  return false;
}

/* draw onto a canvas with a quiet zone */
function draw(canvas, text, opts) {
  const o = opts || {};
  const m = build(text);
  const n = m.length, q = o.quiet == null ? 4 : o.quiet;
  const total = n + q * 2;
  const px = Math.max(1, Math.floor((o.size || 512) / total));
  canvas.width = canvas.height = total * px;
  const x = canvas.getContext('2d');
  x.fillStyle = o.light || '#FFFFFF';
  x.fillRect(0, 0, canvas.width, canvas.height);
  x.fillStyle = o.dark || '#2E0F16';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (m[r][c]) x.fillRect((c + q) * px, (r + q) * px, px, px);
  }
  return canvas;
}

const _cache = {};
function canvas(text, size) {
  const key = text + '@' + size;
  if (_cache[key]) return _cache[key];
  try {
    const c = document.createElement('canvas');
    draw(c, text, {size: size || 512});
    _cache[key] = c;
    return c;
  } catch (e) { return null; }
}
G.SVQ = {encode, build, draw, canvas};
})(window);
