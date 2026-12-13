/* Партнёры YASNE health: ?p=КОД в ссылке → код запоминается на 60 дней и подставляется после оплаты */
(function(){
  var P = {
    /* 'код': 'Как показать клиентке' - заполняем, когда Анна утвердит партнёров */
  };
  var K='yasne_partner', code=null;
  try{
    var q=new URLSearchParams(location.search).get('p');
    if(q){ code=q.trim().toLowerCase(); localStorage.setItem(K, JSON.stringify({c:code,t:Date.now()})); }
    else { var s=JSON.parse(localStorage.getItem(K)||'null'); if(s && Date.now()-s.t<60*864e5) code=s.c; }
  }catch(e){}
  window.YASNE_PARTNER = code ? {code:code.toUpperCase(), name:P[code]||null} : null;
  window.yasnePartnerName = function(c){ c=(c||'').trim().toLowerCase(); return P[c]||null; };
  if(!code || !document.body.hasAttribute('data-partner-banner')) return;
  var n=P[code], b=document.createElement('div');
  b.setAttribute('role','note');
  b.style.cssText='position:sticky;top:0;z-index:50;background:#A0E4BE;color:#0A1A12;font:600 15px/1.4 Manrope,sans-serif;padding:12px 18px;text-align:center';
  b.textContent='🎁 '+(n?'Подарок от '+n+': ':(/^\d+$/.test(code)?'Тебя пригласила подруга - для тебя подарок: ':'Подарок от партнёра YASNE: '))+'записи практикума «Детокс от диет», 4 гайда и +1 месяц приложения YASNE при покупке программы. Придёт после оплаты.';
  document.body.insertBefore(b, document.body.firstChild);
})();
