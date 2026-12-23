(function(){
  var toCode=document.getElementById('toCode'), cardPw=document.getElementById('cardPw'), cardReg=document.getElementById('cardReg'),
      cardCode=document.getElementById('cardCode'), codeBack=document.getElementById('codeBack'),
      emC=document.getElementById('emC'), cdC=document.getElementById('cdC'), codeBtn=document.getElementById('codeBtn'),
      verBtn=document.getElementById('verBtn'), msgC=document.getElementById('msgC'), step=document.getElementById('codeStep');
  function say(t,bad){ msgC.textContent=t||''; msgC.className='msg'+(bad?' bad':' ok'); }
  function show(c){ [cardPw,cardReg,cardCode].forEach(function(x){ x.classList.add('hide'); }); c.classList.remove('hide'); }
  toCode.addEventListener('click',function(){ show(cardCode); emC.focus(); });
  codeBack.addEventListener('click',function(){ show(cardPw); });
  codeBtn.addEventListener('click', async function(){
    var email=(emC.value||'').trim().toLowerCase();
    if(!email||email.indexOf('@')<1){ say('اكتب إيميل صحيح',true); return; }
    codeBtn.disabled=true; say('بنبعت الكود…');
    try{
      var r=await fetch('/api/request-code',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:email,purpose:'reset'})});
      var j=await r.json().catch(function(){return{}});
      if(r.ok&&j.ok){ step.classList.remove('hide'); say('بعتنا كود على '+email+'. شوف الإيميل واكتبه تحت.'); cdC.focus(); }
      else if(j.error==='no_account'){ say('مفيش حساب بالإيميل ده. اعمل حساب جديد.',true); }
      else if(j.error==='cooldown'){ say('استنى شوية قبل ما تطلب كود تاني.',true); }
      else { say('مش قادرين نبعت الكود دلوقتي. جرب تاني.',true); }
    }catch(e){ say('مشكلة في الاتصال. جرب تاني.',true); }
    codeBtn.disabled=false;
  });
  verBtn.addEventListener('click', async function(){
    var email=(emC.value||'').trim().toLowerCase(), code=(cdC.value||'').trim();
    if(!/^[0-9]{6}$/.test(code)){ say('الكود 6 أرقام',true); return; }
    verBtn.disabled=true; say('بنتحقق…');
    try{
      var r=await fetch('/api/verify-code',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:email,code:code})});
      var j=await r.json().catch(function(){return{}});
      if(r.ok&&j.ok){ say('تمام، بنوديك…'); var n=new URLSearchParams(location.search).get('next')||'/'; location.href=n; }
      else if(j.error==='code_expired'){ say('الكود انتهت صلاحيته. اطلب كود جديد.',true); }
      else if(j.error==='bad_code'){ say('الكود غلط'+(j.remaining!=null?' — فاضل '+j.remaining+' محاولات':''),true); }
      else { say('مش قادرين نتحقق. جرب تاني.',true); }
    }catch(e){ say('مشكلة في الاتصال.',true); }
    verBtn.disabled=false;
  });
})();