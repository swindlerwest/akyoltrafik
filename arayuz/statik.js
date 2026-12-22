'use strict';
// Statik sayfalarda mobil menü
(()=>{
  const b=document.getElementById('menu'); if(!b)return;
  b.addEventListener('click',()=>{
    const open=document.body.classList.toggle('navopen');
    b.setAttribute('aria-expanded',String(open));
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&document.body.classList.contains('navopen')){document.body.classList.remove('navopen');b.setAttribute('aria-expanded','false');b.focus()}
  });
})();
// Ürün sayfasında küçük görsele basınca büyük görsel değişir
(()=>{
  const main=document.getElementById('mainpic'); if(!main)return;
  document.querySelectorAll('.thumbs button[data-src]').forEach(b=>b.addEventListener('click',()=>{
    main.src=b.dataset.src;
    document.querySelectorAll('.thumbs button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  }));
})();
