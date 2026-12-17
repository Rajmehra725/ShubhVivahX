/* ShubhVivah – tiny single-page PDF writer (JPEG embedded, no libraries) */
(function (G) {
'use strict';
function makePdf(canvases, quality) {
  if (!Array.isArray(canvases)) canvases = [canvases];
  return new Promise((resolve, reject) => {
   Promise.all(canvases.map(cv => new Promise(res => cv.toBlob(res, 'image/jpeg', quality || .92)))).then(async blobs => {
      if (blobs.some(b => !b)) return reject(new Error('canvas empty'));
      const jpgs = await Promise.all(blobs.map(b => b.arrayBuffer().then(a => new Uint8Array(a))));
      const dims = canvases.map(cv => [cv.width, cv.height]);
      const enc = new TextEncoder();
      const parts = [], offsets = [];
      let pos = 0;
      const put = (data) => {
        const bytes = typeof data === 'string' ? enc.encode(data) : data;
        parts.push(bytes); pos += bytes.length;
      };
      const obj = (n, body, stream) => {
        offsets[n] = pos;
        put(n + ' 0 obj\n' + body + '\n');
        if (stream) { put('stream\n'); put(stream); put('\nendstream\n'); }
        put('endobj\n');
      };
      const N = canvases.length;
      const pageIds = [], imgIds = [], cntIds = [];
      let nid = 4;
      for (let i = 0; i < N; i++) { imgIds.push(nid++); cntIds.push(nid++); pageIds.push(nid++); }
      put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
      obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
      obj(2, '<< /Type /Pages /Kids [' + pageIds.map(i => i + ' 0 R').join(' ') + '] /Count ' + N + ' >>');
      for (let i = 0; i < N; i++) {
        const [w, h] = dims[i], jpg = jpgs[i];
        obj(pageIds[i], '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + w + ' ' + h + '] ' +
            '/Resources << /XObject << /Im0 ' + imgIds[i] + ' 0 R >> >> /Contents ' + cntIds[i] + ' 0 R >>');
        obj(imgIds[i], '<< /Type /XObject /Subtype /Image /Width ' + w + ' /Height ' + h +
            ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>', jpg);
        const content = enc.encode('q\n' + w + ' 0 0 ' + h + ' 0 0 cm\n/Im0 Do\nQ\n');
        obj(cntIds[i], '<< /Length ' + content.length + ' >>', content);
      }
      const xref = pos;
      const total = nid;
      let x = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
      for (let i = 1; i < total; i++) x += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
      put(x);
      put('trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
      const out = new Uint8Array(pos);
      let o = 0;
      parts.forEach(p => { out.set(p, o); o += p.length; });
      resolve(new Blob([out], {type: 'application/pdf'}));
    });
  });
}
G.SVP = {makePdf};
})(window);
