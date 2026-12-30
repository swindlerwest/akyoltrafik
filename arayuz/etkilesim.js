'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
$$('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',ic(el.dataset.i)));
const modal=$('#modal'),body=document.body,scene=$('.hero'),points=$('#points');
scene.style.setProperty('--scene-image','url("'+$('.frame>img').src+'")');
let cart=[],active=-1,notice,source=null,prior=-1;
const num=v=>Math.min(99999,Math.max(1,parseInt(v,10)||1));
const lineText=l=>products[l.id].name+(l.size?' ('+l.size+')':'')+' × '+l.q+' '+products[l.id].unit;
$('#shapes').innerHTML+=products.slice(0,12).map(p=>'<path data-item="'+p.id+'" d="'+p.d+'"/>').join('');
points.innerHTML=products.slice(0,12).map(p=>'<button aria-haspopup="dialog" aria-label="'+p.name+' ürününü incele" class="spot '+(p.x>72?'back':'')+'" data-item="'+p.id+'" style="left:'+p.x+'%;top:'+p.y+'%"><i></i><span class="tip">'+(p.id===2?'İkaz yeleği':p.name)+'</span></button>').join('');
points.classList.add('hint');
function light(n){
  active=n;
  if(n>=0)points.classList.remove('hint');
  $$('.frame [data-item]').forEach(el=>el.classList.toggle('lit',+el.dataset.item===n));
}
$$('.frame [data-item]').forEach(el=>{
  const enter=()=>{if(!modal.open)light(+el.dataset.item)};
  const leave=()=>{if(!modal.open)light(-1)};
  el.onpointerenter=e=>{if(e.pointerType==='mouse')enter()};
  el.onpointerleave=leave; el.onfocus=enter;el.onblur=leave;
});
$('#toggle').onclick=()=>{
  let hidden=scene.classList.toggle('noPoints');
  $('#toggle').setAttribute('aria-pressed',!hidden); light(-1);
  $('#toggle').innerHTML=ic(hidden?'eye-off':'eye')+(hidden?'Ürünleri göster':'12 ürün')
};
function head(title,small=false,back=false){
  return '<div class="modalhead">'+(back?'<button class="square" data-do="back" aria-label="Geri">'+ic('chevron-left')+'</button>':'')+(small?'<span class="micro">'+title+'</span>':'<h2 id="title">'+title+'</h2>')+'<button class="close" aria-label="Kapat" data-do="close">'+ic('x')+'</button></div>';
}
function show(html,float=false){
  clearTimeout(notice);$('#snack').classList.remove('show');
  if(!modal.open)source=document.activeElement;
  modal.className=float?'floating':'';modal.innerHTML=html;
  if(!modal.open){body.classList.add('lock');modal.showModal()}
  modal.scrollTop=0;modal.querySelector('.close').focus({preventScroll:true});
}
function hide(){if(modal.open)modal.close();body.classList.remove('lock');prior=-1;if(source?.isConnected&&source.focus)source.focus({preventScroll:true});light(-1)}
modal.oncancel=e=>{e.preventDefault();hide()};
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hide()}});
function stepper(n,key='q'){
  return '<div class="stepper" data-olcum-yok><button data-delta="-1" aria-label="Miktarı azalt">'+ic('minus')+'</button><input id="'+key+'" aria-label="Miktar" type="number" min="1" max="99999" inputmode="numeric" value="'+n+'"><button data-delta="1" aria-label="Miktarı artır">'+ic('plus')+'</button></div>'
}
const quick=()=>'<div class="quick" data-olcum-yok>'+[10,25,50,100].map(n=>'<button data-n="'+n+'">'+n+'</button>').join('')+'</div>';
let productId=0;
function detail(id,fromScene=false){
  const p=products[id];productId=id;const color='';
  if(fromScene){
    if(body.classList.contains('previewing'))$('#viewport').scrollTop=0;
    else if(window.scrollY>0)window.scrollTo({top:0,behavior:'instant'});
    light(id);
  }else light(-1);
  show(head(groups[p.g],true,prior>=0)+'<div class="inner"><div class="choice">'+img(id)+'<div><h2 id="title">'+p.name+'</h2><p>'+p.desc+'</p></div></div>'+color+'<div class="row">'+(p.opts?'<label>'+p.opt+'<select id="variant"><option value="">Sonra seç</option>'+p.opts.map(x=>'<option>'+x+'</option>').join('')+'</select></label>':'')+'<div class="field"><span>Miktar ('+p.unit+')</span>'+stepper(1)+'</div></div>'+quick()+'<button class="primary fill" data-do="add">'+ic('list-plus')+'Teklif listeme ekle</button>'+navlink(info[id].slug,'Ürün bilgileri ve toplu seçim','detailslink')+'</div>',fromScene);links();
}
function add(id,q,size=''){
  let item=cart.find(l=>l.id===id&&l.size===size);
  if(item)item.q=num(item.q+q);else cart.push({id,q:num(q),size});
  count();
}
function count(){
  $('#count').textContent=cart.length;
  $('#basket').setAttribute('aria-label','Teklif listem, '+cart.length+' kalem');
}
function sync(){
  if($('#q')) $$('.quick button').forEach(b=>b.classList.toggle('on',+b.dataset.n===+$('#q').value));
  const b=$('[data-do="batch"]');
  if(b){let n=$$('.check input:checked').length;b.disabled=!n;b.textContent=n?n+' ürünü listeye ekle':'Ürün seçin'}
}
function confirmAdd(){
  hide();
  $('#snack').innerHTML=ic('check')+'Listeye eklendi <button data-do="cart">Listeyi aç</button>';
  $('#snack').classList.add('show');notice=setTimeout(()=>$('#snack').classList.remove('show'),3600)
}
function list(){
  let items=cart.map((l,i)=>{
    const p=products[l.id];
    return '<div class="cartline" data-line="'+i+'">'+img(l.id)+'<div><strong>'+p.name+'</strong><div class="muted">'+(l.size?(p.opt+' ')+l.size+' · ':'')+p.unit+'</div>'+stepper(l.q,'entry'+i)+'</div><button data-remove="'+i+'" aria-label="'+p.name+' sil">'+ic('trash-2')+'</button></div>'
  }).join('');
  show(head('Teklif listem')+'<div class="inner">'+(items?items+'<div class="stick"><button class="dark fill" data-do="prepare">'+ic('file-text')+'Teklif mesajını hazırla</button><button class="fill" style="height:42px" data-do="more">Ürün ekle</button></div>':'<p>Listeniz boş. Sahnedeki artılardan birine dokunun veya kataloğu açın.</p><br><button class="primary fill" data-do="more">Kataloğu aç</button>')+'</div>');
}
async function copy(){
  const t=$('#message'),b=$('[data-do="copy"]');
  try{await navigator.clipboard.writeText(t.value);b.textContent='Kopyalandı'}
  catch{t.select();b.textContent=document.execCommand('copy')?'Kopyalandı':'Metni seçip kopyalayın'}
}
modal.addEventListener('change',e=>{
 const input=e.target;
 if(input.type==='number'){
   input.value=num(input.value);
   if(input.closest('.cartline'))cart[+input.closest('.cartline').dataset.line].q=num(input.value);
 }
 sync()
});
modal.addEventListener('input',sync);
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-item],button'); if(!el)return;
  const d=el.dataset;
  if(d.item!=null){detail(+d.item,!!el.closest('.frame'));return}
  if(d.delta||d.n){
    const input=d.n?$('#q'):el.parentElement.querySelector('input');
    input.value=d.n||num(+input.value+Number(d.delta));
    input.dispatchEvent(new Event('change',{bubbles:true}));return;
  }
  if(d.remove!=null){cart.splice(+d.remove,1);count();list();return}
  switch(d.do){
    case 'close':hide();break;
    case 'back':catalog(prior);break;
    case 'add':add(productId,$('#q').valueAsNumber,$('#variant')?.value||'');confirmAdd();break;
    case 'batch':$$('.check input:checked').forEach(b=>add(+b.value,[1,2,4].includes(products[+b.value].g)?$('#q').valueAsNumber:1));list();break;
    case 'cart':list();break;
    case 'more':go('katalog');break;
    case 'prepare':review();break;
    case 'copy':copy();break;
  }
});
$('#search').onclick=()=>catalog(0,true);
$('#catalog').onclick=()=>go('katalog');
$('#basket').onclick=list;$('#bulk').onclick=()=>bulk();

const preview=$('#preview'), viewport=$('#viewport'), phoneButton=$('#mobileview');
let priorScroll=0;
function closePreview(){
  if(preview.hidden)return;
  if(modal.open)hide();
  preview.hidden=true;
  viewport.scrollTop=0;
  body.classList.remove('previewing');
  phoneButton.setAttribute('aria-pressed','false');
  window.scrollTo({top:priorScroll,behavior:'instant'});
  if(phoneButton.offsetWidth)phoneButton.focus({preventScroll:true});
}
phoneButton.onclick=()=>{
  priorScroll=window.scrollY;
  phoneButton.setAttribute('aria-pressed','true');
  body.classList.add('previewing');
  viewport.scrollTop=0;
  preview.hidden=false;
  $('#exit').focus({preventScroll:true});
};
$('#exit').onclick=closePreview;
document.addEventListener('keydown',e=>{
  if(!preview.hidden && e.key==='Escape' && !modal.open)closePreview();
});
window.addEventListener('resize',()=>{if(window.innerWidth<=650&&!preview.hidden)closePreview()});

const home=$('#home'), sub=$('#subpage'), standalone=body.dataset.mode==='single', original=body.dataset.key;
function links(){
  if(standalone)$$('a[data-page]').forEach(a=>a.setAttribute('href',pageHref(a.dataset.page)));
}
function pageKey(){
  const key=location.hash.slice(1);
  return Object.hasOwn(pageData,key)?key:original;
}
let shown='';
function navigate(key,initial=false){
 if(!Object.hasOwn(pageData,key))return;
 if(modal.open)hide();
 home.hidden=key!=='index';sub.hidden=!home.hidden;
 if(home.hidden)sub.innerHTML=pageBody(key);
 if(!home.hidden)sub.innerHTML='';
 document.title=pageData[key][1]+' | Akyol Trafik';sub.dataset.bolum=pageData[key][0];
 $('meta[name=description]').content=pageData[key][2];
 $$('header [data-page]').forEach(a=>a.dataset.page===key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 shown=key;mountPage(key);links();
 if(!initial){viewport.scrollTop=0;window.scrollTo({top:0,behavior:'instant'});const h=$(key==='index'?'#home h1':'#subpage h1');if(h&&h.offsetWidth){h.tabIndex=-1;h.focus({preventScroll:true})}}
}
function setBranch(value){
 const map=$('#theMap'); if(!map)return;
 map.dataset.active=value;
 $$('.place').forEach((el,i)=>{el.classList.toggle('picked',+value===i);el.querySelector('button').setAttribute('aria-pressed',String(i===+value))});
 $$('.pin').forEach((el,i)=>el.setAttribute('aria-pressed',String(+value===i)));
}
function navMobile(){
  show(head('Menü')+`<div class="inner drawer"><a href="urunler/">${ic('layout-grid')}Ürün kataloğu</a>${['index',...menuKeys].map((k,i)=>navlink(k,ic(['house','map-pin','phone','building-2','book-open','map'][i])+pageData[k][0],shown===k?'selected':'')).join('')}<button data-open="bulk" class="primary">${ic('layers')}Toplu teklif al</button></div>`);
  links()
}
$('#menu').onclick=navMobile;

document.addEventListener('click',e=>{
 const a=e.target.closest('[data-page]'),branch=e.target.closest('[data-branch]'),act=e.target.closest('[data-open]'),cat=e.target.closest('[data-cat]');
 if(branch){setBranch(branch.dataset.branch);return}
 if(act){const action=act.dataset.open;if(action==='reset')setBranch('all');if(action==='bulk')bulk();if(action==='catalog')go('katalog');return}
 if(cat){go(categories[+cat.dataset.cat-1].slug);return}
 if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.button>0)return;
 e.preventDefault();
 const key=a.dataset.page;
 if(!standalone){
    try{history.pushState(null,'',a.href)}catch{location.hash=key}
 }else if(location.hash!=='#'+key){location.hash=key}
 navigate(key)
});
window.addEventListener('hashchange',()=>{if(pageKey()!==shown)navigate(pageKey())});
window.addEventListener('popstate',()=>{
 const file=location.pathname.split('/').pop().replace(/\.html$/,'');
 const key=standalone||location.hash?pageKey():file||'index';
 if(key!==shown)navigate(key)
});
// Katalog araması ve filtreler. Serbest arama metni HTML içine yazılmaz.
function clean(s){return s.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i')}
function matchItem(p,q){
 const text=clean([p.name,p.title,p.type,p.color,p.terms,p.short,p.opts?.join(' '),groups[p.g],p.g===2?'kkd kişisel koruyucu donanım':'',p.g===1?'iş giyimi iş kıyafeti':''].join(' '));
 return clean(q.trim()).split(/\s+/).every(t=>text.includes(t))
}
function go(k){if(location.hash!=='#'+k)location.hash=k;navigate(k)}
let incoming='', filters, sorting, lastList='', query='';
const initialFilters=()=>({type:[],color:[],opts:[],g:[]});
function choices(c){
 const by=k=>[...new Set(c.ids.flatMap(id=>products[id][k]).filter(Boolean))];
 return [[c.id?'type':'g',c.id?'Ürün grubu':'Kategori',c.id?by('type'):categories.map(x=>x.id)],['color','Renk',by('color')],['opts','Beden ve ölçü',by('opts')]].filter(([,t,a])=>a.length>1)
}
const pretty=(k,v)=>k==='g'?groups[v]:v;
const picked=f=>Object.entries(f).flatMap(([k,arr])=>arr.map(v=>[k,v]));
function controls(c,f){
 return `<div class="fcap"><strong>Filtreler</strong><button data-clear>Tümünü temizle</button></div>${choices(c).map(([k,label,vals])=>`<details open><summary>${label}${ic('chevron-down')}</summary><div class="choices ${k}">${vals.map(v=>`<label><input type="checkbox" data-filter="${k}" value="${v}" ${f[k].includes(String(v))?'checked':''}>${k==='color'?dot(v):''}<span>${pretty(k,v)}</span></label>`).join('')}</div></details>`).join('')}`
}
function matches(c,f){
 const items=(c.id?c.ids:ordered).map(id=>products[id]).filter(p=>matchItem(p,query)&&Object.entries(f).every(([k,a])=>!a.length||a.some(v=>k==='opts'?p.opts?.includes(v):String(p[k])===v)));
 if(sorting!=='suggest')items.sort((a,b)=>a.title.localeCompare(b.title,'tr')*(sorting==='asc'?1:-1));return items
}
function refresh(c,reset=false){
 const hits=matches(c,filters),tags=picked(filters);
 if(reset)$('#filters').innerHTML=controls(c,filters);
 $('#openFilters b').textContent=tags.length?'('+tags.length+')':'';
 $('#total').textContent=hits.length+' ürün';
 $('#chosen').innerHTML=tags.map(([k,v])=>`<button data-undo="${k}" value="${v}">${pretty(k,v)} ${ic('x')}</button>`).join('');
 $('#grid').innerHTML=hits.map(p=>tile(p.id)).join('')||`<div class="nohits">${ic('search')}<h2>Eşleşen ürün bulunamadı.</h2><p>Farklı bir ürün adı deneyin veya seçimleri temizleyin.</p><button class="dark" data-clear>Aramayı ve filtreleri temizle</button></div>`;
 links()
}
function tick(input,f){
 let k=input.dataset.filter;
 if(input.checked)f[k].push(input.value);else f[k]=f[k].filter(v=>v!==input.value)
}
function modalFilters(c){
 let draft=JSON.parse(JSON.stringify(filters));
 const paint=()=>{show(head('Filtrele')+'<div class="inner"><div id="mobileFilters">'+controls(c,draft)+'</div><div class="stick"><button id="applyFilters" class="primary fill"></button></div></div>');
 const countPreview=()=>$('#applyFilters').textContent=matches(c,draft).length+' ürünü göster';
 countPreview();$('#mobileFilters').onchange=e=>{tick(e.target,draft);countPreview()};
 $('#mobileFilters [data-clear]').onclick=()=>{draft=initialFilters();paint()};
 $('#applyFilters').onclick=()=>{filters=draft;hide();refresh(c,true)}
 };paint()
}
function setListing(c){
 if(lastList!==c.slug||incoming){filters=initialFilters();sorting='suggest';query=incoming;incoming='';lastList=c.slug}
 $('#term').value=query;$('#sort').value=sorting;
 $('#term').oninput=e=>{query=e.target.value;refresh(c)};
 $('#sort').onchange=e=>{sorting=e.target.value;refresh(c)};
 $('#filters').onchange=e=>{tick(e.target,filters);refresh(c)};
 $('#openFilters').onclick=()=>modalFilters(c);
 refresh(c,true);
}
function mountPage(k){
 const c=catBySlug(k),p=gear(k);
 if(c)setListing(c);
 if(p)mountDetail(p);
 $('#allProducts').toggleAttribute('data-active',!!c||!!p||k==='katalog');
 if(k==='katalog'){$('#finder').onsubmit=e=>{e.preventDefault();incoming=$('#finder input').value.trim();lastList='';go('tum-urunler')}}
 if(!p&&!c)lastList=''
}
const draftQty=new Map();
function mountDetail(p){
 let scenePhoto=false;
 const toggle=mode=>{
  scenePhoto=mode;$('.art').innerHTML=shot(p,mode);
  $$('[data-photo]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.photo===Number(mode)))
 };
 $$('[data-photo]').forEach(b=>b.onclick=()=>toggle(b.dataset.photo==='1'));
 $('[data-zoom]').onclick=()=>{show(head(p.title)+'<div class="poster">'+shot(p,scenePhoto)+'</div>');modal.classList.add('zoomed')};
 const vals=draftQty.get(p.id)||{};draftQty.set(p.id,vals);
 if($('#later'))$('#later').checked=!!vals.later;
 const numbers=()=>$$('#amounts input').map(i=>({size:i.dataset.size||'',q:Math.max(0,Math.min(99999,Math.floor(+i.value)||0))})).filter(l=>l.q>0);
 function sum(){
  const total=numbers().reduce((a,b)=>a+b.q,0);
  $('#qtyTotal').textContent=total+' '+p.unit;$('#put').disabled=!total;
 }
 function render(){
  const detailed=p.opts&&!$('#later')?.checked;
  $('#amounts').innerHTML=detailed?`<div class="matrix ${p.opts.length>8?'many':''}">${p.opts.map(opt=>`<label>${opt}<input type="number" min="0" max="99999" inputmode="numeric" aria-label="${p.opt} ${opt}, ${p.unit}" data-size="${opt}" value="${vals[opt]||''}" placeholder="0"></label>`).join('')}</div>`:`<div class="simple">${stepper(vals.general||1,'amount')}<div>${[10,25,50,100].map(n=>`<button data-scale="${n}">${n}</button>`).join('')}</div></div>`;
  $$('[data-scale]').forEach(b=>b.onclick=()=>{$('#amount').value=b.dataset.scale;vals.general=+b.dataset.scale;sum()});sum()
 }
 if($('#later'))$('#later').onchange=()=>{vals.later=$('#later').checked;render()};
 $('#amounts').oninput=e=>{
  const v=e.target;v.value=v.value?Math.max(0,Math.min(99999,Math.floor(+v.value))):'';vals[v.dataset.size||'general']=+v.value;sum()
 };
 $('#amounts').onchange=e=>{vals[e.target.dataset.size||'general']=+e.target.value;sum()};
 $('#put').onclick=()=>{numbers().forEach(l=>add(p.id,l.q,l.size));Object.keys(vals).forEach(k=>delete vals[k]);render();list()};
 render()
}
function catalog(g=0,focus=false){
 prior=g;light(-1);
 show(head('Ürün ara')+`<div class="inner"><label class="field"><input id="query" type="search" placeholder="Ürün adı, renk veya ölçü" aria-label="Ürün ara"></label><div id="results"></div><div class="stick">${navlink('katalog','Kataloğu aç '+ic('arrow-up-right'),'dark fill')}</div></div>`);
 const results=()=>{$('#results').innerHTML=ordered.map(id=>products[id]).filter(p=>(!g||p.g===g)&&matchItem(p,$('#query').value)).map(p=>navlink(p.slug,img(p.id)+p.title+ic('arrow-up-right'),'item')).join('')||'<p class="muted">Ürün bulunamadı. Farklı bir sözcük deneyin.</p>';links()};
 $('#query').oninput=results;results();if(focus)$('#query').focus()
}
function bulk(idx){
 const kit=presets[idx],checked=kit?.[1]||[];
 show(head('Toplu teklif')+`<div class="inner"><label class="field">Başlangıç listesi<select id="kit"><option value="">Kendim seçeceğim</option>${presets.map(([name],i)=>`<option value="${i}" ${i===idx?'selected':''}>${name}</option>`).join('')}</select></label>
 <div class="row people"><strong>Ekibiniz kaç kişi?</strong>${stepper(10)}</div>${quick()}<p class="muted">Kıyafet ve kişisel ekipmanlar kişi başına birer tane, saha malzemeleri birer adet eklenir. Miktarları listede değiştirebilirsiniz.</p>
 ${categories.map(c=>`<h3 class="bulkgroup">${c.name}</h3>${c.ids.map(id=>`<label class="check">${img(id)}${products[id].name}<input type="checkbox" value="${id}" ${checked.includes(id)?'checked':''}></label>`).join('')}`).join('')}<div class="stick"><button class="primary fill" data-do="batch" disabled>Ürün seçin</button></div></div>`);
 $('#kit').onchange=e=>{const n=$('#q').value;bulk(e.target.value===''?undefined:+e.target.value);$('#q').value=n;sync()};sync()
}
let note='',storeChoice='';
function review(){
 show(head('Teklif mesajı')+`<div class="inner review" data-clarity-mask="true"><label class="field">Şube tercihi<select id="storeChoice"><option value="">Fark etmez</option><option>İvedik OSB · Yenimahalle</option><option>Ahi Evran OSB · Sincan</option></select></label><label class="field">Teklif notu<input id="note" maxlength="350" placeholder="Logo baskısı, teslimat yeri, tarih…"></label>
 <label class="field">Mesaj önizlemesi<textarea readonly id="message"></textarea></label><p class="muted">Mesaj ortak WhatsApp hattında açılır. Son kontrolü yapıp siz gönderirsiniz. Bilgilerinizi nasıl kullandığımız: <a href="/kvkk-aydinlatma-metni/" target="_blank" rel="noopener" style="text-decoration:underline">KVKK metni</a></p><div class="reviewBtns"><button class="outline" data-do="copy">${ic('copy')}Kopyala</button><a id="sendWa" data-olcum="Hazır teklif mesajını WhatsApp’ta aç" class="primary" rel="noopener noreferrer" target="_blank">${WA}WhatsApp’ta aç</a></div><button class="fill" data-do="cart" style="height:44px">Listeyi düzenle</button></div>`);
 const compose=()=>{
 note=$('#note').value;storeChoice=$('#storeChoice').value;
 const txt='Merhaba Akyol Trafik,\n\nAşağıdaki ürünler için fiyat ve teslim tarihi öğrenebilir miyim?\n\n'+cart.map(lineText).join('\n')+(storeChoice?'\n\nŞube tercihi: '+storeChoice:'')+(note?'\nTalep: '+note:'')+'\n\nTeşekkürler.';
 $('#message').value=txt;$('#sendWa').href=whatsapp(txt)
 };$('#note').value=note;$('#storeChoice').value=storeChoice;$('#note').oninput=compose;$('#storeChoice').onchange=compose;compose()
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return;
 let d=b.dataset;
 if(d.kit!=null){bulk(+d.kit);return}
 if(b.closest('.browse')){
  const c=catBySlug(shown);if(!c)return;
  if(d.clear!==undefined){filters=initialFilters();$('#term').value=query='';refresh(c,true)}
  if(d.undo){filters[d.undo]=filters[d.undo].filter(v=>v!==b.value);refresh(c,true)}
 }
});
navigate(pageKey(),true);

