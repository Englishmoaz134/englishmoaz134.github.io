var PLEO_PATH=(location.pathname.replace(/\/+$/,'')||'/');
/* Parléo — app shell + page helpers for the mobile reference design */
(function () {
  var P = (location.pathname || '/').replace(/\/+$/, '');
  if (!P) P = '/';
  var m = P.match(/^\/lesson\/(\d+)(?:\/([a-z]+))?$/);

  var IC = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.7 12 3.5l9 7.2"/><path d="M5.6 9.6V20.5h12.8V9.6"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.6A2.6 2.6 0 0 1 6.6 3H20v18H6.6A2.6 2.6 0 0 1 4 18.4z"/><path d="M4 17.4h16"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h8v4.2a4 4 0 0 1-8 0z"/><path d="M8 5.2H5.2v1.6A3.2 3.2 0 0 0 8.4 10"/><path d="M16 5.2h2.8v1.6A3.2 3.2 0 0 1 15.6 10"/><path d="M12 12.4V17"/><path d="M8.8 20.5h6.4"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.7"/><path d="M4.6 20.2a7.4 7.4 0 0 1 14.8 0"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M10.2 8.8 15.6 12l-5.4 3.2z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5 3.5 8 12 12.5 20.5 8z"/><path d="m3.5 12.6 8.5 4.5 8.5-4.5"/><path d="m3.5 16.8 8.5 4.5 8.5-4.5"/></svg>',
    read: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.4C10.4 4.9 8.2 4.3 4.6 4.3v13.4c3.6 0 5.8.6 7.4 2.1 1.6-1.5 3.8-2.1 7.4-2.1V4.3c-3.6 0-5.8.6-7.4 2.1z"/><path d="M12 6.4v13.4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.4h10"/><path d="M4 12h7"/><path d="M4 17.6h5"/><path d="m14.4 16.6 2.2 2.2 4-4.6"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.2V9h-4.8"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8 21 19.5H3z"/><path d="M12 9.4v4.2"/><path d="M12 16.6v.2"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.4"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r="1"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5h16"/><rect x="5.5" y="12" width="3.6" height="7.5" rx="1.2"/><rect x="10.2" y="7.5" width="3.6" height="12" rx="1.2"/><rect x="14.9" y="10" width="3.6" height="9.5" rx="1.2"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6.2 16.4v-5.2a5.8 5.8 0 0 1 11.6 0v5.2l1.4 1.9H4.8z"/><path d="M10 20.6h4"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9.5 5.5 7 6.5-7 6.5"/></svg>'
  };

  var STAGE = { words: 'الكلمات والجمل', pronunciation: 'النطق', reading: 'القراءة', practice: 'التدريبات', homework: 'الواجب', complete: 'الملخص' };
  var T = {
    '/': 'الرئيسية', '/course': 'الكورس', '/videos': 'الفيديوهات', '/grammar': 'القواعد',
    '/reading': 'المكتبة', '/tests': 'الاختبارات', '/review': 'مراجعة النهاردة',
    '/mistakes': 'دفتر الغلطات', '/placement': 'تحديد المستوى', '/progress': 'تقدّمي',
    '/account': 'حسابي', '/subscribe': 'الاشتراك', '/about': 'عن المنصة', '/login': 'الدخول',
    '/start': 'ابدأ', '/skills': 'المهارات', '/sounds': 'الحروف والأصوات', '/speak': 'تدريب النطق',
    '/mixed': 'تدريب مختلط', '/reading': 'المكتبة'
  };
  var title = T[P] || '';
  if (m) title = m[2] ? (STAGE[m[2]] || 'الدرس') : 'الوحدة ' + m[1];

  if (['/course', '/videos', '/subscribe', '/start', '/reading'].indexOf(P) >= 0) {
    document.body.classList.add('ds-photo');
  }
  if (P === '/login') document.body.classList.add('ds-login');
  if (P === '/start') document.body.classList.add('ds-start');
  if (P === '/videos') document.body.classList.add('ds-videos');
  if (P === '/subscribe') document.body.classList.add('ds-sub');

  function h(html) { var d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; }

  function build() {
    if (P !== '/' && P !== '/login') {
      var hdr = h('<div class="app-hdr">' +
        '<a class="app-back" href="#" aria-label="رجوع">' + IC.back + '</a>' +
        '<span class="app-title"></span>' +
        '<a class="app-bell" href="/progress" aria-label="تقدّمي">' + IC.bell + '</a>' +
        '</div>');
      hdr.querySelector('.app-title').textContent = title || 'Parléo';
      hdr.querySelector('.app-back').addEventListener('click', function (e) {
        e.preventDefault();
        if (history.length > 1) history.back(); else location.href = '/';
      });
      document.body.appendChild(hdr);
      document.body.classList.add('has-hdr');
      /* tab bar is built once, below, for every page */
    }
    if (P === '/course') {
      var tries = 0;
      (function wait() {
        if (document.querySelector('.fr-parts')) { courseFilter(); return; }
        if (++tries > 40) return;
        setTimeout(wait, 100);
      })();
    }
  }

  /* ---- ONE shared bottom tab bar for every page (single source) ---- */
  function buildTabs() {
    if (P === '/login') return;
    var old = document.querySelectorAll('.app-tabs'); for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
    var sides = document.querySelectorAll('.fr-side'); for (var j = 0; j < sides.length; j++) { if (sides[j].parentNode) sides[j].parentNode.removeChild(sides[j]); }
    var tabs = [
      ['/', 'الرئيسية', IC.home],
      ['/course', 'الكورس', IC.book],
      ['/videos', 'الفيديوهات', IC.play],
      ['/tests', 'الاختبارات', IC.check],
      ['/progress', 'تقدمي', IC.chart],
      ['/account', 'حسابي', IC.user]
    ];
    var on = '/';
    if (P === '/' ) on = '/';
    else if (P === '/videos' || P.indexOf('/video') === 0) on = '/videos';
    else if (P === '/tests' || P.indexOf('/test') === 0 || P === '/placement' || P === '/mixed') on = '/tests';
    else if (P === '/progress') on = '/progress';
    else if (P === '/account' || P.indexOf('/account') === 0 || P === '/profile') on = '/account';
    else if (P === '/course' || P.indexOf('/lesson') === 0 || P === '/grammar' || P === '/reading' || P === '/review' || P === '/mistakes' || P === '/speak' || P === '/sounds' || P === '/skills' || P === '/subscribe' || P === '/start') on = '/course';
    var bar = document.createElement('nav');
    bar.className = 'app-tabs';
    bar.setAttribute('aria-label', 'التنقل الرئيسي');
    tabs.forEach(function (t) {
      var a = document.createElement('a');
      a.href = t[0];
      a.className = 'tab' + (on === t[0] ? ' is-on' : '');
      if (on === t[0]) a.setAttribute('aria-current', 'page');
      a.innerHTML = '<span class="tab-ico">' + t[2] + '</span><span class="tab-lbl"></span>';
      a.querySelector('.tab-lbl').textContent = t[1];
      bar.appendChild(a);
    });
    document.body.appendChild(bar);
    document.body.classList.add('has-tabs');
  }
  buildTabs();

  function courseFilter() {
    var list = document.querySelector('.fr-parts');
    if (!list) return;
    var hero = document.querySelector('.fr-hero');
    var wrap = h('<div class="ds-filter"><input class="ds-search" type="search" placeholder="ابحث في الوحدات…" aria-label="ابحث في الوحدات">' +
      '<div class="ds-chips"><button type="button" class="ds-chip is-on" data-f="all">الكل</button>' +
      '<button type="button" class="ds-chip" data-f="free">مجاني</button>' +
      '<button type="button" class="ds-chip" data-f="paid">ضمن المستوى</button></div></div>');
    if (hero && hero.parentNode) hero.parentNode.insertBefore(wrap, hero.nextSibling);
    else list.parentNode.insertBefore(wrap, list);
    var q = '', f = 'all';
    function apply() {
      [].forEach.call(list.querySelectorAll('.fr-part'), function (el) {
        var t = el.textContent || '';
        var ok = (!q || t.indexOf(q) >= 0) && (f === 'all' || (f === 'free' ? t.indexOf('مجاني') >= 0 : t.indexOf('مجاني') < 0));
        el.style.display = ok ? '' : 'none';
      });
    }
    wrap.querySelector('.ds-search').addEventListener('input', function (e) { q = e.target.value.trim(); apply(); });
    [].forEach.call(wrap.querySelectorAll('.ds-chip'), function (b) {
      b.addEventListener('click', function () {
        [].forEach.call(wrap.querySelectorAll('.ds-chip'), function (x) { x.classList.remove('is-on'); });
        b.classList.add('is-on'); f = b.getAttribute('data-f'); apply();
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();

/* Latin numerals everywhere (parent decision 01:29): normalise any Arabic-Indic
   digits that still come from content into 0-9. */
(function(){
  var AR="\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669";
  function conv(t){ return t.replace(/[\u0660-\u0669]/g, function(d){ return String(AR.indexOf(d)); }); }
  function walk(n){
    if(n.nodeType===3){ var v=conv(n.nodeValue); if(v!==n.nodeValue) n.nodeValue=v; return; }
    if(n.nodeType!==1) return;
    var tag=n.tagName;
    if(tag==='SCRIPT'||tag==='STYLE'||tag==='CODE'||tag==='PRE'||tag==='INPUT'||tag==='TEXTAREA') return;
    for(var c=n.firstChild;c;c=c.nextSibling) walk(c);
  }
  function go(){ try{ walk(document.body); }catch(e){} }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
  var i=0, iv=setInterval(function(){ go(); if(++i>16) clearInterval(iv); },300);
})();

/* homepage marker (install bar only there) */
(function(){ if(location.pathname==='/') document.documentElement.classList.add('is-home'); })();

/* long hero note: 2 lines in the hero, full text in a details block below */
(function(){
  function go(){
    var note=document.querySelector('.fr-hero .fr-note');
    if(!note||note.dataset.dsDone) return;
    var sp=note.querySelector('span.fr-small');
    if(!sp||sp.textContent.length<140) return;
    var full=sp.textContent.trim();
    var d=document.createElement('details'); d.className='ds-hero-more';
    var sm=document.createElement('summary'); sm.className='fr-muted fr-small'; sm.style.cursor='pointer';
    sm.textContent='التفاصيل الكاملة';
    var pp=document.createElement('p'); pp.className='fr-muted fr-small'; pp.style.margin='8px 0 0';
    pp.textContent=full;
    d.appendChild(sm); d.appendChild(pp);
    note.parentNode.insertBefore(d, note.nextSibling);
    sp.style.setProperty('display','-webkit-box','important');
    sp.style.setProperty('-webkit-line-clamp','2','important');
    sp.style.setProperty('-webkit-box-orient','vertical','important');
    sp.style.setProperty('overflow','hidden','important');
    sp.style.setProperty('max-height','3.4em','important');
    note.dataset.dsDone='1';
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
  setTimeout(go,700); setTimeout(go,1800);
})();

/* install bar: homepage only */
(function(){
  function hide(){ if(location.pathname!=='/'){ var b=document.getElementById('pleoInstallBar'); if(b) b.style.display='none'; } }
  hide(); setTimeout(hide,600); setTimeout(hide,1500);
})();

/* kill the bundle's own bottom nav so only one bar exists */
(function(){
  function kill(){
    var els=document.querySelectorAll('.fr-side');
    for(var i=0;i<els.length;i++){ els[i].style.setProperty('display','none','important'); }
  }
  kill();
  try{ new MutationObserver(kill).observe(document.documentElement,{childList:true,subtree:true}); }catch(e){}
  setInterval(kill,800);
})();

/* price out of the hero into its own card (course + subscribe) */
(function(){
  function go(){
    if(location.pathname!=='/subscribe') return;
    var hero=document.querySelector('.fr-hero');
    var note=hero && hero.querySelector('.fr-note');
    if(!hero || !note || hero.dataset.dsSplit) return;
    var card=document.createElement('div');
    card.className='fr-card ds-price-card';
    card.appendChild(note);
    hero.parentNode.insertBefore(card, hero.nextSibling);
    hero.dataset.dsSplit='1';
    hero.classList.add('ds-hero-tight');
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
  setTimeout(go,700); setTimeout(go,1600); setTimeout(go,2600);
})();

/* install button: always visible unless already installed.
   Uses the native prompt when the browser offers it, otherwise sends to /app. */
(function(){
  var deferred=null;
  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone===true;
  if(standalone) return;
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); deferred=e; });
  window.addEventListener('appinstalled', function(){ deferred=null; var b=document.querySelector('.ds-install'); if(b) b.remove(); });
  function paint(){
    if(document.querySelector('.ds-install')) return;
    var host=document.querySelector('.app-hdr')||document.body;
    var btn=document.createElement('a');
    btn.className='ds-install'; btn.href='/app';
    btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:16px;height:16px"><path d="M12 3v11"/><path d="m7.5 10.5 4.5 4.5 4.5-4.5"/><path d="M4.5 20.5h15"/></svg><span>ثبّت التطبيق</span>';
    btn.addEventListener('click', function(ev){
      ev.preventDefault(); ev.stopPropagation();
      if(deferred){
        var d=deferred; deferred=null;
        d.prompt();
        d.userChoice.then(function(r){
          if(!r || r.outcome!=='accepted'){ location.assign('/app'); }
        }).catch(function(){ location.assign('/app'); });
      } else { location.assign('/app'); }
    });
    if(host.classList && host.classList.contains('app-hdr')) host.appendChild(btn); else document.body.appendChild(btn);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',paint); else paint();
  setTimeout(paint,800); setTimeout(paint,2000);
})();

/* register the service worker on every page (installability + offline + auto-update) */
(function(){
  if(!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function(){
    navigator.serviceWorker.register('/sw.js', {scope:'/', updateViaCache:'none'}).then(function(reg){
      try{ reg.update(); }catch(e){}
    }).catch(function(){});
  });
})();

/* let a waiting service worker take over, except while an exam page is open */
(function(){
  if(!('serviceWorker' in navigator)) return;
  function isExam(){ return /\/(test|exam)(\/|$)/.test(location.pathname); }
  navigator.serviceWorker.ready.then(function(reg){
    if(reg.waiting && !isExam()){ reg.waiting.postMessage({type:'SKIP_WAITING'}); }
    reg.addEventListener('updatefound', function(){
      var nw=reg.installing; if(!nw) return;
      nw.addEventListener('statechange', function(){
        if(nw.state==='installed' && reg.waiting && !isExam()){ reg.waiting.postMessage({type:'SKIP_WAITING'}); }
      });
    });
  }).catch(function(){});
})();

/* avatar initial + optional name in the home greeting (flag) */
window.PLEO_SHOW_NAME_IN_GREETING = true;
(function(){
  function apply(prof){
    if(!prof) return;
    var first=(prof.first||'').trim();
    if(!first) return;
    var ava=document.querySelector('.hm-ava');
    if(ava) ava.textContent=first.charAt(0);
    var g=document.querySelector('.hm-hi b');
    if(g && window.PLEO_SHOW_NAME_IN_GREETING){ g.textContent='مرحبا بك يا '+first; }
  }
  var cached=null;
  function setAv(){
    var ava=document.querySelector('.hm-ava');
    if(!ava) return;
    if(cached){ ava.textContent=cached.charAt(0); }
    else if(!ava.textContent.trim()){ ava.textContent='P'; }
  }
  function go(){
    if(location.pathname!=='/') return;
    fetch('/api/profile',{credentials:'same-origin'}).then(function(r){ return r.ok? r.json():null; }).then(function(pr){
      if(pr && pr.first) cached=pr.first.trim();
      apply(pr); setAv();
    }).catch(function(){ setAv(); });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',go); else go();
  setTimeout(go,900); setTimeout(setAv,1500); setTimeout(setAv,3000); setTimeout(setAv,5000);
  try{ new MutationObserver(setAv).observe(document.body,{childList:true,subtree:true}); }catch(e){}
})();

/* course page: level card + timeline list (model 2) */
(function(){
  function build(){
    if(PLEO_PATH!=='/course') return;
    var hero=document.querySelector('.fr-hero');
    if(!hero || document.querySelector('.ds-lvl')) return;
    var card=document.createElement('div');
    card.className='ds-lvl';
    card.innerHTML=
      '<div class="ds-lvl-top"><span class="ds-lvl-t">المستوى A1 - للمبتدئين</span>'+
      '<svg class="ds-lvl-flag" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="16" rx="2" fill="#fff"/><rect width="8" height="16" rx="2" fill="#0055A4"/><rect x="8" width="8" height="16" fill="#fff"/><rect x="16" width="8" height="16" rx="2" fill="#EF4135"/></svg></div>'+
      '<div class="ds-lvl-meta"><span id="dsLvlUnits">0 / 19 وحدة</span><span class="ds-dot">•</span><span id="dsLvlPct">0% مكتمل</span></div>'+
      '<div class="ds-lvl-bar"><i id="dsLvlBar" style="width:0%"></i></div>'+
      '<div class="ds-lvl-foot"><span class="ds-lvl-brand">PARLÉO • رحلة نحو الطلاقة</span><a class="ds-lvl-sub" href="/subscribe">اشترك</a></div>'+
      '<svg class="ds-lvl-eiffel" viewBox="0 0 60 100" aria-hidden="true"><path d="M30 4c2 0 3 2 3 5l-1 8h3l-2 10h2l-3 12h3l-4 16h4l-3 14h5l-2 12h4v5H22v-5h4l-2-12h5l-3-14h4l-4-16h3l-3-12h2l-2-10h3l-1-8c0-3 1-5 3-5z" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.6"/></svg>';
    // السعر في صفحة الاشتراك بس: نشيل جملة السعر من وصف الكورس
    function stripPrice(){
      var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null), n;
      while((n=w.nextNode())){
        if(n.nodeValue && n.nodeValue.indexOf('أول درس مجاني')>-1){
          n.nodeValue=n.nodeValue.replace(/أول درس مجاني[^.]*\.\s*/g,'');
        }
      }
    }
    stripPrice(); setTimeout(stripPrice,400); setTimeout(stripPrice,1200);
    try{ new MutationObserver(stripPrice).observe(document.body,{childList:true,subtree:true}); }catch(e){}
    hero.parentNode.insertBefore(card, hero);
    hero.style.display='none';
    var price=document.querySelector('.ds-price-card'); if(price) price.style.display='none';
    var search=document.querySelector('.ds-search'); if(search){ var w=search.closest('.ds-filter'); if(w) search.remove(); }
    // timeline markers + first-lesson accents
    var parts=document.querySelectorAll('.fr-part');
    parts.forEach(function(el,i){
      el.classList.add('ds-tl');
      if(i===0){ el.classList.add('ds-tl-first'); var b=document.createElement('span'); b.className='ds-free'; b.textContent='مجاني'; el.appendChild(b); }
    });
    // real progress
    fetch('/api/progress',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():null;}).then(function(j){
      var done=(j&&j.done&&j.done.length)||0, total=parts.length||19;
      var pct=Math.round(done/total*100);
      var u=document.getElementById('dsLvlUnits'), pc=document.getElementById('dsLvlPct'), bar=document.getElementById('dsLvlBar');
      if(u) u.textContent=done+' / '+total+' وحدة';
      if(pc) pc.textContent=pct+'% مكتمل';
      if(bar) bar.style.width=pct+'%';
    }).catch(function(){});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
  setTimeout(build,600); setTimeout(build,1500);
})();

/* videos page: hero + explainer cards (model 3) */
(function(){
  function build(){
    if(PLEO_PATH!=='/videos') return;
    document.body.classList.add('ds-vhero-on');
    if(document.querySelector('.ds-vhero')) return;
    var main=document.querySelector('.fr-main')||document.querySelector('main')||document.body;
    var old=document.querySelector('.fr-hero'); if(old) old.style.display='none';
    try{ new MutationObserver(function(){ if(PLEO_PATH==='/videos' && !document.body.classList.contains('ds-vhero-on')) document.body.classList.add('ds-vhero-on'); }).observe(document.body,{childList:true,subtree:true}); }catch(e){}
    var hero=document.createElement('div');
    hero.className='ds-vhero';
    hero.innerHTML=
      '<div class="ds-vhero-in">'+
      '<span class="ds-vchip">4 حلقات</span>'+
      '<p class="ds-vkicker">سلسلة الفيديوهات</p>'+
      '<h1 class="ds-vh1">فيديوهات المنهج</h1>'+
      '<p class="ds-vsub">أربع حلقات تعريفية بالترتيب، وكلها متاحة دلوقتي. فيديوهات شرح كل وحدة موجودة جوّه الدرس نفسه.</p>'+
      '<div class="ds-vbtns">'+
      '<a class="ds-vbtn p" href="/lesson/1"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6L19 12z"/></svg>ابدأ بالحلقة 1</a>'+
      '<a class="ds-vbtn s" href="/course"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.6A2.6 2.6 0 0 1 6.6 3H20v18H6.6A2.6 2.6 0 0 1 4 18.4z"/><path d="M4 17.4h16"/></svg>وحدات المنهج</a>'+
      '</div></div>';
    main.insertBefore(hero, main.firstChild);
    var sec=document.createElement('section');
    sec.className='ds-vsec';
    sec.innerHTML=
      '<h2 class="ds-vh2">الفيديو مش المنهج كله</h2>'+
      '<div class="ds-vdots"><i class="on"></i><i></i><i></i><i></i></div>'+
      '<div class="fr-card ds-vcard"><span class="ds-vico b"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.4"/><path d="M12 8v8"/><path d="M8 12h8"/></svg></span>'+
      '<div><b>الفرق بين الاتنين</b><p>المنهج 19 وحدة، كل وحدة فيها: شرح + تدريبات + قراءة + واجب + اختيار. السلسلة دي هي جزء الشرح بس، ومكانها جنب الوحدات مش بدالها.</p></div></div>'+
      '<div class="fr-card ds-vcard"><span class="ds-vico g"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M8 3v3"/><path d="M16 3v3"/><path d="m9 14 2 2 4-4"/></svg></span>'+
      '<div><b>المتاح دلوقتي</b><p>الحلقات الأربع متاحة، وفيديو شرح لكل وحدة من الـ19 موجود جوّه الدرس. كمان متاح: الحروف والأصوات، مكتبة القراءة، وتدريب النطق.</p></div></div>';
    hero.parentNode.insertBefore(sec, hero.nextSibling);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',build); else build();
  setTimeout(build,700); setTimeout(build,1600);
})();

/* boot watchdog: an installed app must never sit on the splash screen forever */
(function(){
  var p=PLEO_PATH;
  if(p.indexOf('/login')===0||p.indexOf('/reset')===0||p.indexOf('/offline')===0) return;
  var KEY='pleo_boot_fix';
  function stuck(){ var r=document.getElementById('root'); return !r || r.children.length===0; }
  function show(){
    if(document.getElementById('pleo-boot-fix')) return;
    var d=document.createElement('div');
    d.id='pleo-boot-fix'; d.setAttribute('dir','rtl');
    d.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:26px;font-family:inherit;text-align:center';
    d.innerHTML='<div style="font-weight:900;font-size:16px;color:#0f172a">التطبيق مش عارف يفتح</div>'+
      '<div style="font-size:13px;color:#475569;line-height:1.7;max-width:280px">غالبًا فيه نسخة قديمة متخزنة على الجهاز. اضغط الزرار وهيتصلح لوحده.</div>'+
      '<button id="pleo-boot-fix-btn" style="border:0;background:#1749D8;color:#fff;font-weight:900;font-size:14px;padding:12px 24px;border-radius:14px;box-shadow:0 10px 22px rgba(23,73,216,.3)">إصلاح وإعادة التحميل</button>';
    document.body.appendChild(d);
    document.getElementById('pleo-boot-fix-btn').addEventListener('click',function(){
      var go=function(){ location.replace(location.pathname+location.search); };
      try{ sessionStorage.removeItem(KEY); }catch(e){}
      try{
        if(navigator.serviceWorker&&navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({type:'PLEO_PURGE'});
        if(window.caches&&caches.keys){ caches.keys().then(function(k){return Promise.all(k.map(function(x){return caches.delete(x);}));}).then(go,go); return; }
      }catch(e){}
      go();
    });
  }
  setTimeout(function(){ if(stuck()) show(); },9000);
  setTimeout(function(){
    if(!stuck()) return;
    var tried=false; try{ tried=sessionStorage.getItem(KEY)==='1'; }catch(e){}
    if(tried) return;
    try{ sessionStorage.setItem(KEY,'1'); }catch(e){}
    location.reload();
  },13000);
})();

/* first-load progress + lite fallback for slow connections */
(function(){
  var p=PLEO_PATH;
  if(p.indexOf('/login')===0||p.indexOf('/reset')===0||p.indexOf('/offline')===0) return;
  try{
    if(new URLSearchParams(location.search).get('lite')==='1') document.documentElement.classList.add('pleo-lite');
  }catch(e){}
  function rootReady(){ var r=document.getElementById('root'); return r && r.children.length>0; }
  var bar=null;
  function showBar(){
    if(bar||rootReady()) return;
    bar=document.createElement('div');
    bar.id='pleo-bootbar';
    bar.style.cssText='position:fixed;top:0;left:0;right:0;height:3px;z-index:2147483646;background:rgba(23,73,216,.15);overflow:hidden';
    bar.innerHTML='<i style="display:block;height:100%;width:35%;background:linear-gradient(90deg,#1749D8,#2f66ff);border-radius:0 3px 3px 0;animation:pleoBoot 1.4s ease-in-out infinite"></i>';
    var st=document.createElement('style');
    st.textContent='@keyframes pleoBoot{0%{transform:translateX(-100%)}50%{transform:translateX(120%)}100%{transform:translateX(300%)}}';
    document.head.appendChild(st);
    document.body.appendChild(bar);
  }
  function hideBar(){ if(bar){ bar.remove(); bar=null; } }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',showBar); else showBar();
  var t=setInterval(function(){ if(rootReady()){ hideBar(); clearInterval(t); } },400);
  setTimeout(hideBar,20000);
  // 10s: offer a genuinely lighter page instead of a dead logo
  setTimeout(function(){
    if(rootReady()) return;
    var d=document.getElementById('pleo-boot-fix');
    if(!d) return;
    if(document.getElementById('pleo-lite-btn')) return;
    var b=document.createElement('a');
    b.id='pleo-lite-btn';
    b.href=location.pathname+'?lite=1';
    b.textContent='جرّب النسخة الخفيفة (من غير صور)';
    b.style.cssText='display:inline-block;margin-top:4px;border:1.5px solid #1749D8;color:#1749D8;font-weight:900;font-size:13px;padding:10px 18px;border-radius:14px;text-decoration:none';
    d.appendChild(b);
  },10000);
})();

/* automatic lite mode for slow connections or low-memory phones */
(function(){
  try{
    var q=new URLSearchParams(location.search);
    var forced=q.get('lite');
    var lite=false, remember=null;
    if(forced==='1'){ lite=true; remember='1'; }
    else if(forced==='0'){ lite=false; remember='0'; }
    else{
      var saved=null, savedAt=0;
      try{ saved=localStorage.getItem('pleo_lite'); savedAt=Number(localStorage.getItem('pleo_lite_at')||0); }catch(e){}
      if(saved==='1' && Date.now()-savedAt < 7*864e5){ lite=true; }
      else{
        var c=navigator.connection||navigator.mozConnection||navigator.webkitConnection;
        var et=c&&c.effectiveType;
        if((c&&c.saveData)||et==='slow-2g'||et==='2g'||et==='3g') lite=true;
        if(!lite && navigator.deviceMemory && navigator.deviceMemory<=2) lite=true;
        if(lite) remember='1';
      }
    }
    if(lite) document.documentElement.classList.add('pleo-lite');
    if(remember){ try{ localStorage.setItem('pleo_lite',remember); localStorage.setItem('pleo_lite_at',String(Date.now())); }catch(e){} }
  }catch(e){}
})();
