(function () {
  var em = document.getElementById('em2');
  var pw = document.getElementById('pw');
  var msg = document.getElementById('msg3');
  var cardPw = document.getElementById('cardPw');
  var cardReg = document.getElementById('cardReg');
  var em3 = document.getElementById('em3');
  var pw3 = document.getElementById('pw3');
  var pw4 = document.getElementById('pw4');
  var msg4 = document.getElementById('msg4');
  var busy = false;
  try {
    if (window.location.search.indexOf('out=1') >= 0) {
      if (em) em.value = '';
      if (pw) pw.value = '';
      if (em3) em3.value = '';
      if (pw3) pw3.value = '';
      if (pw4) pw4.value = '';
    }
  } catch (e0) {}

  function say(el, text, bad) {
    if (!el) return;
    el.textContent = text || '';
    el.className = 'msg' + (text ? (bad ? ' bad' : ' ok') : '');
  }
  function post(url, body) {
    return fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) {
      return r.json().then(function (d) { return { s: r.status, d: d }; });
    });
  }
  function show(which) {
    if (cardPw) cardPw.className = 'card' + (which === 'pw' ? '' : ' hide');
    if (cardReg) cardReg.className = 'card' + (which === 'reg' ? '' : ' hide');
  }
  function nextPath() {
    try {
      var q = new URLSearchParams(window.location.search).get('next');
      if (q && q.charAt(0) === '/' && q.charAt(1) !== '/') return q;
    } catch (e) {}
    return '/';
  }
  function migrateThenGo() {
    var go = function () { window.location.replace(nextPath()); };
    var raw = null;
    try { raw = window.localStorage.getItem('fr-a1-progress.v1'); } catch (e) {}
    if (!raw) { go(); return; }
    var p = null;
    try { p = JSON.parse(raw); } catch (e) { p = null; }
    if (!p || typeof p !== 'object') { go(); return; }
    post('/api/progress', {
      done: Array.isArray(p.done) ? p.done : [],
      cur: p.cur || null,
      srs: Number(p.srs) || 0
    }).then(go, go);
  }

  var pwBtn = document.getElementById('pwBtn');
  if (pwBtn) pwBtn.addEventListener('click', function () {
    if (busy) return;
    var email = (em && em.value || '').trim();
    if (!email) { say(msg, 'اكتب إيميلك الأول.', true); return; }
    if (!(pw && pw.value)) { say(msg, 'اكتب الباسورد.', true); return; }
    busy = true; say(msg, '');
    post('/api/login', { email: email, password: pw.value }).then(function (o) {
      busy = false;
      if (o.s === 200 && o.d.ok) { migrateThenGo(); return; }
      if (o.d.error === 'invalid_credentials') say(msg, 'الباسورد غلط. جرب تاني.', true);
      else if (o.d.error === 'no_account') { if (em3) em3.value = email; show('reg'); say(msg4, 'الإيميل دا مش مسجل عندنا. اكتب باسورد واضغط «اعمل حساب» وهيتعمل على طول.', true); }
      else if (o.d.error === 'claim_required') { if (em3) em3.value = email; show('reg'); say(msg4, 'الإيميل دا متسجل عندنا من غير باسورد. اكتب باسورد واضغط «اعمل حساب» وهيتفعّل.', true); }
      else if (o.d.error === 'missing_password') say(msg, 'اكتب الباسورد.', true);
      else if (o.d.error === 'bad_email') say(msg, 'اكتب إيميل صح، زي name@example.com.', true);
      else if (o.d.error === 'too_many_requests') say(msg, 'جرّبت كتير. استنى ربع ساعة وجرب تاني.', true);
      else say(msg, 'حصلت مشكلة. جرب تاني.', true);
    }).catch(function () { busy = false; say(msg, 'مش قادر أوصل للسيرفر.', true); });
  });

  var toReg = document.getElementById('toReg2');
  if (toReg) toReg.addEventListener('click', function () { if (em3 && em) em3.value = em.value; show('reg'); say(msg4, ''); });
  var regBack = document.getElementById('regBack');
  if (regBack) regBack.addEventListener('click', function () { show('pw'); say(msg4, ''); });

  var regBtn = document.getElementById('regBtn');
  if (regBtn) regBtn.addEventListener('click', function () {
    if (busy) return;
    var email = (em3 && em3.value || '').trim();
    if (!email) { say(msg4, 'اكتب إيميلك الأول.', true); return; }
    if ((pw3 && pw3.value || '').length < 8) { say(msg4, 'الباسورد 8 حروف على الأقل.', true); return; }
    if (pw3.value !== pw4.value) { say(msg4, 'الباسوردين مش زي بعض.', true); return; }
    busy = true; say(msg4, '');
    post('/api/register', { email: email, password: pw3.value }).then(function (o) {
      busy = false;
      if (o.s === 201 && o.d.ok) { migrateThenGo(); return; }
      if (o.d.error === 'email_taken') say(msg4, 'الإيميل ده معمول له حساب بالفعل. سجّل دخول.', true);
      else if (o.d.error === 'weak_password') say(msg4, 'الباسورد 8 حروف على الأقل.', true);
      else if (o.d.error === 'bad_email') say(msg4, 'اكتب إيميل صح، زي name@example.com.', true);
      else say(msg4, 'حصلت مشكلة. جرب تاني.', true);
    }).catch(function () { busy = false; say(msg4, 'مش قادر أوصل للسيرفر. جرب تاني.', true); });
  });

  fetch('/api/session', { credentials: 'same-origin' })
    .then(function (r) { return r.json(); })
    .then(function (d) { if (d && d.authed) window.location.replace(nextPath()); })
    .catch(function () {});
})();
