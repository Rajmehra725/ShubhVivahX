/* ShubhVivah – simple background cut-out for plain / studio backdrops (no ML, no APIs) */
(function (G) {
'use strict';
function cut(src, tol) {
  return new Promise((resolve, reject) => {
    const im = new Image();
    im.onload = () => {
      const w = im.naturalWidth, h = im.naturalHeight;
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const x = c.getContext('2d'); x.drawImage(im, 0, 0);
      let data;
      try { data = x.getImageData(0, 0, w, h); } catch (e) { return reject(e); }
      const d = data.data, n = w * h, seen = new Uint8Array(n);
      /* reference colour = average of the four corners */
      const corners = [0, w - 1, (h - 1) * w, n - 1];
      let r0 = 0, g0 = 0, b0 = 0;
      corners.forEach(i => { r0 += d[i * 4]; g0 += d[i * 4 + 1]; b0 += d[i * 4 + 2]; });
      r0 /= 4; g0 /= 4; b0 /= 4;
      const t = tol * tol * 3;
      const near = i => {
        const dr = d[i * 4] - r0, dg = d[i * 4 + 1] - g0, db = d[i * 4 + 2] - b0;
        return dr * dr + dg * dg + db * db <= t;
      };
      const stack = [];
      for (let i = 0; i < w; i++) { stack.push(i, (h - 1) * w + i); }
      for (let j = 0; j < h; j++) { stack.push(j * w, j * w + w - 1); }
      while (stack.length) {
        const i = stack.pop();
        if (i < 0 || i >= n || seen[i]) continue;
        if (!near(i)) continue;
        seen[i] = 1; d[i * 4 + 3] = 0;
        const cx = i % w, cy = (i / w) | 0;
        if (cx > 0) stack.push(i - 1);
        if (cx < w - 1) stack.push(i + 1);
        if (cy > 0) stack.push(i - w);
        if (cy < h - 1) stack.push(i + w);
      }
      /* soften the cut edge */
      for (let i = 0; i < n; i++) {
        if (d[i * 4 + 3] !== 0) continue;
        const cx = i % w, cy = (i / w) | 0;
        for (const j of [i - 1, i + 1, i - w, i + w]) {
          if (j >= 0 && j < n && d[j * 4 + 3] > 0) { d[j * 4 + 3] = 150; }
        }
      }
      x.putImageData(data, 0, 0);
      resolve(c.toDataURL('image/png'));
    };
    im.onerror = () => reject(new Error('image'));
    im.src = src;
  });
}
G.SVC = {cut};
})(window);
