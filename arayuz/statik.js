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
