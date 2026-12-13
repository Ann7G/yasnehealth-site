/* Партнёры YASNE health.
   ?p=КОД в ссылке → код запоминается на 60 дней и подставляется после оплаты.
   Коды хранятся только в виде SHA-256, чтобы их нельзя было подсмотреть в коде страницы.
   Добавить: H['<sha256 кода в нижнем регистре>'] = {g:'Марины'} - «Подарок от …»: Марины, Андрея, салона «Лотос». */
(function(){
  var H = {
  };
  var K='yasne_partner', code=null;
  try{
    var q=new URLSearchParams(location.search).get('p');
    if(q){ code=q.trim().toLowerCase(); localStorage.setItem(K, JSON.stringify({c:code,t:Date.now()})); }
    else { var s=JSON.parse(localStorage.getItem(K)||'null'); if(s && Date.now()-s.t<60*864e5) code=s.c; }
  }catch(e){}
  function sha(t){ return crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)).then(function(b){ return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('') }) }
  /* Проверка кода: Promise → имя партнёра или null, если кода нет в списке */
  window.yasneCheckPartner = function(c){ c=(c||'').trim().toLowerCase(); if(!c) return Promise.resolve(null); return sha(c).then(function(h){ return H[h]||null }).catch(function(){ return null }) };
  window.YASNE_PARTNER = code ? {code:code.toUpperCase()} : null;
  if(!code || !document.body.hasAttribute('data-partner-banner')) return;
  yasneCheckPartner(code).then(function(n){
    if(!n) return;   /* неизвестный код - плашку не показываем */
    var b=document.createElement('div');
    b.setAttribute('role','note');
    b.style.cssText='position:sticky;top:0;z-index:50;background:#A0E4BE;color:#0A1A12;font:600 15px/1.4 Manrope,sans-serif;padding:12px 18px;text-align:center';
    b.textContent='🎁 '+'Подарок от '+n.g+': записи практикума «Детокс от диет», 4 гайда и +1 месяц приложения YASNE при покупке программы. Придёт после оплаты.';
    document.body.insertBefore(b, document.body.firstChild);
  });
})();
