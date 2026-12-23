(function () {
  var load = document.getElementById('load');
  var app = document.getElementById('app');
  var first = document.getElementById('first');
  var last = document.getElementById('last');
  var phone = document.getElementById('phone');
  var emailEl = document.getElementById('email');
  var save = document.getElementById('save');
  var msg = document.getElementById('msg');
  var logout = document.getElementById('logout');

  function say(text, kind) {
    msg.textContent = text || '';
    msg.className = 'msg' + (kind ? ' ' + kind : '');
  }

  function fill(p) {
    first.value = p.first || '';
    last.value = p.last || '';
    phone.value = p.phone || '';
    emailEl.value = p.email || '';
    load.style.display = 'none';
    app.style.display = '';
  }

  fetch('/api/profile', { credentials: 'same-origin', headers: { Accept: 'application/json' } })
    .then(function (r) {
      if (r.status === 401) { window.location.replace('/login'); return null; }
      return r.json();
    })
    .then(function (p) {
      if (!p) return;
      if (p.error === 'store_not_configured') { load.textContent = 'الخدمة مش مظبوطة دلوقتي. جرّب بعد شوية.'; return; }
      fill(p);
    })
    .catch(function () {
      load.textContent = 'مش قادر أجيب بياناتك. اتأكد من النت وجرّب تاني.';
    });

  function fail(text) { say(text, 'bad'); }

  save.addEventListener('click', function () {
    var f = first.value.trim();
    var l = last.value.trim();
    var ph = phone.value.trim();
    if (f.length < 2) { fail('اكتب الاسم الأول.'); first.focus(); return; }
    if (l.length < 2) { fail('اكتب اسم العيلة.'); last.focus(); return; }
    var digits = ph.replace(/[\s().-]/g, '');
    if (ph && !/^(\+?2?0?1[0125][0-9]{8})$/.test(digits)) {
      fail('رقم الموبايل مش مظبوط. اكتبه زي 01012345678.');
      phone.focus();
      return;
    }
    save.disabled = true;
    say('بنحفظ...');
    fetch('/api/profile', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ first: f, last: l, phone: ph })
    })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); })
      .then(function (res) {
        if (res.status === 200 && res.j && res.j.ok) {
          fill(res.j.profile);
          say('اتحفظ. بياناتك اتحدّثت.', 'ok');
        } else if (res.status === 401) {
          window.location.replace('/login');
        } else if (res.j && res.j.error === 'bad_phone') {
          fail('رقم الموبايل مش مظبوط. اكتبه زي 01012345678.');
        } else if (res.j && res.j.error === 'bad_first') {
          fail('الاسم الأول مش مظبوط.');
        } else if (res.j && res.j.error === 'bad_last') {
          fail('اسم العيلة مش مظبوط.');
        } else {
          fail('مش قادر أحفظ دلوقتي. جرّب تاني.');
        }
      })
      .catch(function () { fail('مش قادر أحفظ دلوقتي. اتأكد من النت.'); })
      .then(function () { save.disabled = false; });
  });


  var cur = document.getElementById('cur');
  var nxt = document.getElementById('next');
  var nxt2 = document.getElementById('next2');
  var pwsave = document.getElementById('pwsave');
  var pwmsg = document.getElementById('pwmsg');
  function pwsay(text, kind) {
    if (!pwmsg) return;
    pwmsg.textContent = text || '';
    pwmsg.className = 'msg' + (kind ? ' ' + kind : '');
  }
  if (pwsave) {
    pwsave.addEventListener('click', function () {
      var c = cur.value;
      var n = nxt.value;
      if (!c) { pwsay('اكتب الباسورد الحالي.', 'bad'); cur.focus(); return; }
      if (n.length < 8) { pwsay('الباسورد الجديد لازم 8 حروف على الأقل.', 'bad'); nxt.focus(); return; }
      if (n !== nxt2.value) { pwsay('الباسورد الجديد مش زي التاني.', 'bad'); nxt2.focus(); return; }
      pwsave.disabled = true;
      pwsay('بنغيّر...');
      fetch('/api/change-password', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ current: c, next: n })
      })
        .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); })
        .then(function (res) {
          if (res.status === 200 && res.j && res.j.ok) {
            cur.value = ''; nxt.value = ''; nxt2.value = '';
            pwsay('اتغيّر. استخدم الباسورد الجديد المرة الجاية.', 'ok');
          } else if (res.status === 401 && res.j && res.j.error === 'bad_current') {
            pwsay('الباسورد الحالي غلط.', 'bad');
          } else if (res.j && res.j.error === 'weak_password') {
            pwsay('الباسورد الجديد لازم 8 حروف على الأقل.', 'bad');
          } else if (res.status === 401) {
            window.location.replace('/login');
          } else {
            pwsay('مش قادر أغيّره دلوقتي. جرّب تاني.', 'bad');
          }
        })
        .catch(function () { pwsay('مش قادر أغيّره. اتأكد من النت.', 'bad'); })
        .then(function () { pwsave.disabled = false; });
    });
  }

  logout.addEventListener('click', function () {
    logout.disabled = true;
    fetch('/api/logout', { method: 'POST', credentials: 'same-origin' })
      .catch(function () {})
      .then(function () {
        try {
          var kill = ['pleo_account', 'pleo_email', 'pleo:email'];
          for (var i = 0; i < window.localStorage.length; i += 1) {
            var k = window.localStorage.key(i);
            if (k && (k === 'pleo_account' || k === 'pleo_email' || k.indexOf('pleo:email') === 0)) kill.push(k);
          }
          kill.forEach(function (k) { window.localStorage.removeItem(k); });
          window.localStorage.removeItem('pleo_account');
        } catch (e) {}
        window.location.replace('/login?out=1');
      });
  });
})();
