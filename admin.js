(function () {
  var app = document.getElementById('app');
  var deny = document.getElementById('deny');
  var usersEl = document.getElementById('users');
  var addMsg = document.getElementById('addMsg');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; });
  }
  function when(iso) {
    if (!iso) return '';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '';
    var mm = d.getMinutes() < 10 ? '0' + d.getMinutes() : d.getMinutes();
    return ar(d.getDate()) + '/' + ar(d.getMonth() + 1) + ' ' + ar(d.getHours()) + ':' + mm;
  }

  function render(users) {
    if (!users.length) {
      usersEl.innerHTML = '<p class="muted">مفيش مستخدمين.</p>';
      return;
    }
    usersEl.innerHTML = users.map(function (u) {
      return '<div class="row" style="flex-direction:column;align-items:stretch;gap:6px">' +
        '<div style="display:flex;justify-content:space-between;gap:8px">' +
          '<span dir="ltr">' + esc(u.email) + '</span>' +
          '<span class="muted">' + (u.plan === 'full' ? 'مشترك' : 'مجاني') + ' · ' + (u.disabled ? 'معطّل' : 'مفعّل') + (u.added_at ? ' · ' + when(u.added_at) : '') + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<button class="ghost" style="margin:0" data-act="toggle" data-email="' + esc(u.email) + '" data-disabled="' + (u.disabled ? '1' : '0') + '">' +
            (u.disabled ? 'فعّل' : 'عطّل') +
          '</button>' +
          '<button class="ghost" style="margin:0" data-act="plan" data-email="' + esc(u.email) + '" data-plan="' + (u.plan === 'full' ? 'full' : 'free') + '">' +
            (u.plan === 'full' ? 'شيل الاشتراك' : 'فعّل الاشتراك') +
          '</button>' +
          '<button class="ghost" style="margin:0" data-act="delete" data-email="' + esc(u.email) + '">احذف</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function load() {
    fetch('/api/admin', { credentials: 'same-origin' })
      .then(function (r) { if (r.status === 401) { throw new Error('owner_only'); } return r.json(); })
      .then(function (d) {
        app.style.display = 'block';
        deny.style.display = 'none';
        render(d.users || []);
      })
      .catch(function () {
        app.style.display = 'none';
        deny.style.display = 'block';
      });
  }

  usersEl.addEventListener('click', function (ev) {
    var btn = ev.target.closest('button[data-act]');
    if (!btn) return;
    var email = btn.getAttribute('data-email');
    var act = btn.getAttribute('data-act');
    if (act === 'delete' && !window.confirm('تحذف ' + email + ' نهائيًا؟')) return;
    var opts = { method: 'DELETE', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email }) };
    if (act === 'toggle') {
      opts.method = 'PATCH';
      opts.body = JSON.stringify({ email: email, disabled: btn.getAttribute('data-disabled') !== '1' });
    }
    if (act === 'plan') {
      opts.method = 'PATCH';
      opts.body = JSON.stringify({ email: email, plan: btn.getAttribute('data-plan') === 'full' ? 'free' : 'full' });
    }
    btn.disabled = true;
    fetch('/api/admin', opts)
      .then(function (r) { return r.json().then(function (d) { return { s: r.status, d: d }; }); })
      .then(function (o) {
        btn.disabled = false;
        if (o.s === 200) load();
        else if (o.d.error === 'cannot_remove_owner' || o.d.error === 'cannot_disable_owner') alert('إيميل صاحب المنصة مينفعش يتعطّل أو يتحذف.');
        else alert('حصلت مشكلة. جرب تاني.');
      })
      .catch(function () { btn.disabled = false; alert('مش قادر أوصل للسيرفر.'); });
  });

  document.getElementById('addBtn').addEventListener('click', function () {
    var email = document.getElementById('newEmail').value.trim();
    addMsg.textContent = '';
    addMsg.className = 'msg';
    fetch('/api/admin', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email })
    })
      .then(function (r) { return r.json().then(function (d) { return { s: r.status, d: d }; }); })
      .then(function (o) {
        if (o.s === 200 && o.d.ok) {
          addMsg.textContent = 'اتضاف: ' + o.d.email;
          addMsg.className = 'msg ok';
          document.getElementById('newEmail').value = '';
          load();
        } else if (o.d.error === 'already_exists') {
          addMsg.textContent = 'الإيميل ده مضاف بالفعل.';
          addMsg.className = 'msg bad';
        } else if (o.d.error === 'bad_email') {
          addMsg.textContent = 'اكتب إيميل صح.';
          addMsg.className = 'msg bad';
        } else {
          addMsg.textContent = 'حصلت مشكلة. جرب تاني.';
          addMsg.className = 'msg bad';
        }
      })
      .catch(function () {
        addMsg.textContent = 'مش قادر أوصل للسيرفر.';
        addMsg.className = 'msg bad';
      });
  });

  var peopleEl = document.getElementById('people');
  var totalsEl = document.getElementById('totals');
  var STAGE_AR = {
    intro: 'بداية الدرس', words: 'الكلمات والجمل', pronunciation: 'النطق',
    reading: 'القراءة', practice: 'التدريبات', homework: 'الواجب', complete: 'الملخص'
  };

  function arDigits(s) {
    return String(s == null ? '' : s).replace(/[0-9]/g, function (d) { return '0123456789'[+d]; });
  }
  function dateShort(iso) {
    if (!iso) return '—';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    try {
      return d.toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' +
        d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return d.toISOString().slice(0, 10); }
  }
  function progressText(p) {
    var done = p.done || [];
    if (p.cur) {
      return 'واقف عند الدرس ' + arDigits(p.cur.n) + ' · ' + (STAGE_AR[p.cur.stage] || p.cur.stage);
    }
    if (done.length) return 'خلّص ' + arDigits(done.length) + ' درس' + (done.length === 1 ? '' : '') + ' كلهم';
    return 'لسه ما بدأش';
  }
  function testsText(t) {
    t = t || {};
    if (!t.count) return 'مفيش اختبارات';
    var s = arDigits(t.count) + ' اختبار · متوسط ' + arDigits(t.avg) + '٪';
    if (t.last_total) s += ' · آخر واحد ' + arDigits(t.last_right) + '/' + arDigits(t.last_total);
    return s;
  }

  function renderPeople(d) {
    var t = d.totals || {};
    totalsEl.innerHTML =
      '<div class="row"><span>المسجّلين</span><strong>' + arDigits(t.registered || 0) + '</strong></div>' +
      '<div class="row"><span>دخلوا النهاردة</span><strong>' + arDigits(t.active_today || 0) + '</strong></div>' +
      '<div class="row"><span>خلّصوا اختبار</span><strong>' + arDigits(t.completed_any_test || 0) + '</strong></div>';

    var people = d.people || [];
    if (!people.length) {
      peopleEl.innerHTML = '<p class="muted">مفيش حد مسجّل لسه.</p>';
      return;
    }
    peopleEl.innerHTML = people.map(function (p) {
      var name = ((p.first || '') + ' ' + (p.last || '')).trim();
      return '<div class="row" style="flex-direction:column;align-items:stretch;gap:8px;padding:14px 0">' +
        '<div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline">' +
          '<strong style="font-size:15px">' + esc(name || 'من غير اسم') + '</strong>' +
          '<span class="muted" dir="ltr" style="font-size:12.5px">' + esc(p.email) + '</span>' +
        '</div>' +
        '<div class="muted" style="font-size:13px" dir="ltr">' + esc(p.phone || '—') + '</div>' +
        '<div class="muted" style="font-size:13px">تقدّمه: ' + progressText(p) + '</div>' +
        '<div class="muted" style="font-size:13px">' + testsText(p.tests) + '</div>' +
        '<div class="muted" style="font-size:12.5px">اتسجّل: ' + dateShort(p.created_at) + ' · آخر نشاط: ' + dateShort(p.last_activity || p.last_login || p.last_seen) + '</div>' +
        (p.disabled ? '<div class="muted" style="font-size:12.5px;color:#b91c1c">الحساب معطّل</div>' : '') +
      '</div>';
    }).join('');
  }

  function loadPeople() {
    fetch('/api/admin-people', { credentials: 'same-origin' })
      .then(function (r) { return r.json().then(function (d) { return { s: r.status, d: d }; }); })
      .then(function (o) {
        if (o.s === 200) renderPeople(o.d);
        else {
          totalsEl.innerHTML = '<p class="muted">مش قادر أجيب الأرقام.</p>';
          peopleEl.innerHTML = '<p class="muted">مش قادر أجيب البيانات.</p>';
        }
      })
      .catch(function () {
        totalsEl.innerHTML = '<p class="muted">مش قادر أجيب الأرقام.</p>';
        peopleEl.innerHTML = '<p class="muted">مش قادر أجيب البيانات.</p>';
      });
  }

  document.getElementById('refresh').addEventListener('click', function () { load(); loadPeople(); });
  load();
  loadPeople();
})();
