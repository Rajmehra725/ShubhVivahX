/* ShubhVivah – privacy-first analytics: Vercel Web Analytics + consent-gated visitor id */
(function () {
'use strict';
var KEY = 'sv_consent', VID = 'sv_vid';

function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

/* 1. Vercel Web Analytics (cookieless). The endpoint only exists on Vercel. */
function vercelAnalytics() {
  if (!/(^|\.)vercel\.app$/.test(location.hostname)) return;   /* stays silent elsewhere */
  var s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
}

/* 2. FingerprintJS – loaded only after the visitor says yes. Nothing is sent anywhere:
      the id stays in this browser and is used for your own project records. */
function visitorId() {
  if (read(KEY) !== 'yes') return;
  if (read(VID)) { window.SVVID = read(VID); return; }
  var s = document.createElement('script');
  s.src = (window.SV && SV.root ? SV.root : '') + 'static/vendor/fp.min.js';
  s.onload = function () {
    var FP = window.FingerprintJS || window.Fingerprint;
    if (!FP) return;
    FP.load().then(function (agent) {
      return agent.get();
    }).then(function (r) {
      window.SVVID = r.visitorId;
      store(VID, r.visitorId);
    }).catch(function () {});
  };
  document.head.appendChild(s);
}

function bar() {
  if (read(KEY)) return;
  var d = document.createElement('div');
  d.className = 'consent';
  d.innerHTML = '<p>May we count this visit? We use Vercel\'s cookieless analytics. ' +
    'A device id is stored on this browser only — nothing is uploaded.</p>' +
    '<button class="btn sm" data-a="yes">Allow</button>' +
    '<button class="btn alt sm" data-a="no">No thanks</button>';
  d.addEventListener('click', function (e) {
    var a = e.target && e.target.getAttribute('data-a');
    if (!a) return;
    store(KEY, a === 'yes' ? 'yes' : 'no');
    d.remove();
    if (a === 'yes') { vercelAnalytics(); visitorId(); }
  });
  document.body.appendChild(d);
}

vercelAnalytics();          /* cookieless page counts, no personal data */
if (read(KEY) === 'yes') visitorId();
if (!read(KEY)) setTimeout(bar, 1200);
})();
