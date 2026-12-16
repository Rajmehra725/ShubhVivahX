/* ShubhVivah – tiny single-page PDF writer (JPEG embedded, no libraries) */
(function (G) {
'use strict';
function makePdf(canvas, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async blob => {
      if (!blob) return reject(new Error('canvas empty'));
      const jpg = new Uint8Array(await blob.arrayBuffer());
      const w = canvas.width, h = canvas.height;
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
      put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
      obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
      obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
      obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + w + ' ' + h + '] ' +
             '/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
      obj(4, '<< /Type /XObject /Subtype /Image /Width ' + w + ' /Height ' + h +
             ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpg.length + ' >>', jpg);
      const content = enc.encode('q\n' + w + ' 0 0 ' + h + ' 0 0 cm\n/Im0 Do\nQ\n');
      obj(5, '<< /Length ' + content.length + ' >>', content);
      const xref = pos;
      let x = 'xref\n0 6\n0000000000 65535 f \n';
      for (let i = 1; i <= 5; i++) x += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
      put(x);
      put('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF\n');
      const out = new Uint8Array(pos);
      let o = 0;
      parts.forEach(p => { out.set(p, o); o += p.length; });
      resolve(new Blob([out], {type: 'application/pdf'}));
    }, 'image/jpeg', quality || 0.92);
  });
}
G.SVP = {makePdf};
})(window);
