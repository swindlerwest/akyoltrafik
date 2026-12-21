'use strict';
// Taslak ekleri: teklif sayacı değişince kısa vurgu
(()=>{
  const c=document.getElementById('count'); if(!c)return;
  let last=c.textContent;
  new MutationObserver(()=>{
    if(c.textContent===last)return;
    const up=+c.textContent>+last; last=c.textContent;
    if(!up)return;
    c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
  }).observe(c,{childList:true,characterData:true,subtree:true});
})();
// "Ürünleri incele" düğmesi statik ürün kataloğuna gider
(()=>{const b=document.getElementById('catalog');if(b)b.onclick=()=>{location.href='urunler/'}})();
