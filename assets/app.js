const $=id=>document.getElementById(id);
let products=[],stock={},chosen={};
const saved=localStorage.getItem('db-checklist');if(saved){try{chosen=JSON.parse(saved)||{}}catch{}}
let lang='en',dict={};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=k=>dict[k]||translations.en[k]||k;
let translations={};
async function init(){
 const tr=await fetch('assets/translations.json');translations=await tr.json();dict=translations.en;
 $('language').addEventListener('change',e=>{lang=e.target.value;dict=translations[lang]||translations.en;labels();});
 $('search').oninput=render;$('category').onchange=render;$('filter').onchange=render;
 $('customForm').onsubmit=e=>{e.preventDefault();let name=$('customName').value.trim();if(!name)return;chosen['custom-'+Date.now()]={name,qty:1,unit:'item',custom:true};save();$('customName').value='';renderList();};
 $('copy').onclick=copyList;$('whatsapp').onclick=share;
 await load();
}
function labels(){
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=t(el.dataset.t));
 document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=t(el.dataset.ph));
 renderCategories();render();
}
async function load(){
 try{
  let [p,s]=await Promise.all([fetch('api/products.php'),fetch('api/stock.php')]);let pj=await p.json(),sj=await s.json();
  if(!pj.ok)throw Error(pj.error);products=pj.products;stock={};(sj.stock||[]).forEach(x=>stock[x.product_id]=x);
  labels();
 }catch(e){$('products').innerHTML='<p class="error">Could not load the catalogue. Import the database SQL files and check config.php.</p>';console.error(e);}
}
function renderCategories(){
 let cats=[...new Set(products.map(p=>p.category))];
 $('category').innerHTML=`<option value="">${esc(t('all'))}</option>`+cats.map(c=>`<option>${esc(c)}</option>`).join('');
 $('nav').innerHTML=`<button data-cat="" class="cat active">${esc(t('allitems'))}</button>`+cats.map(c=>`<button class="cat" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
 $('nav').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('category').value=b.dataset.cat;render()});
}
function render(){
 if(!products.length)return;
 let q=$('search').value.toLowerCase(),cat=$('category').value,filter=$('filter').value;
 let rows=products.filter(p=>(!cat||p.category===cat)&&(`${p.name} ${p.brand_examples} ${p.category}`).toLowerCase().includes(q)&&(filter==='all'||(filter==='selected'&&chosen[p.id])||(filter==='out'&&stock[p.id]?.status==='out_of_stock')));
 $('products').innerHTML=rows.map(p=>{let st=stock[p.id]?.status;return `<article class="card"><div class="visual">${esc(p.icon)}</div><div class="info"><small>${esc(p.category)}</small><b>${esc(p.name)}</b><span>${esc(p.brand_examples)}</span><em class="${st==='out_of_stock'?'bad':st==='available'?'good':''}">${st==='out_of_stock'?t('stockout'):st==='available'?t('available'):'Stock not reported'}</em></div><div class="actions"><button class="add" data-add="${p.id}">${chosen[p.id]?'✓':t('addlist')}</button><button class="report" data-report="${p.id}" aria-label="Report stock">•••</button></div></article>`}).join('');
 $('count').textContent=rows.length+' shown';$('empty').hidden=rows.length>0;
 $('products').querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{let id=b.dataset.add;if(chosen[id])delete chosen[id];else{let p=products.find(x=>x.id==id);chosen[id]={qty:1,unit:p.unit}}save();render();});
 $('products').querySelectorAll('[data-report]').forEach(b=>b.onclick=()=>report(Number(b.dataset.report)));
 $('nav').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.cat===cat));
 renderList();
}
function save(){localStorage.setItem('db-checklist',JSON.stringify(chosen))}
function renderList(){
 let entries=Object.entries(chosen);
 $('selectedCount').textContent=entries.length+' items';
 $('list').innerHTML=entries.length?entries.map(([id,v])=>`<div class="listrow"><span>${esc(v.name||products.find(p=>p.id==id)?.name||'Item')}</span><div><input type="number" min="1" value="${Number(v.qty)||1}" data-qty="${id}"><small>${esc(v.unit||'item')}</small><button data-del="${id}">×</button></div></div>`).join(''):`<p class="muted">${esc(t('empty'))}</p>`;
 $('list').querySelectorAll('[data-qty]').forEach(x=>x.onchange=()=>{chosen[x.dataset.qty].qty=Math.max(1,Number(x.value)||1);save()});
 $('list').querySelectorAll('[data-del]').forEach(x=>x.onclick=()=>{delete chosen[x.dataset.del];save();render()});
}
async function report(id){
 let p=products.find(x=>x.id===id);let answer=prompt(`${p.name}\n1 = Out of stock\n2 = Available\n0 = Cancel`);if(!answer||answer==='0')return;
 let status=answer==='1'?'out_of_stock':answer==='2'?'available':null;if(!status){alert('Enter 1 or 2');return}
 let note=prompt(t('note'))||'';
 try{let r=await fetch('api/stock.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({product_id:id,status,note})});let j=await r.json();if(!j.ok)throw Error(j.error);alert(t('saved'));await load()}catch(e){alert(e.message)}
}
function message(){
 let lines=['🛒 GROCERY CHECKLIST',''];
 Object.entries(chosen).forEach(([id,v])=>{let p=products.find(x=>x.id==id);lines.push(`☐ ${v.name||p?.name||'Item'} — ${v.qty||1} ${v.unit||p?.unit||''}`)});
 let out=products.filter(p=>stock[p.id]?.status==='out_of_stock');
 if(out.length){lines.push('','⚠️ REPORTED OUT OF STOCK');out.forEach(p=>lines.push('• '+p.name+(stock[p.id].note?' — '+stock[p.id].note:'')))}
 lines.push('','Sent from Daily Basket');return lines.join('\n');
}
async function copyList(){try{await navigator.clipboard.writeText(message())}catch{let a=document.createElement('textarea');a.value=message();document.body.appendChild(a);a.select();document.execCommand('copy');a.remove()}alert('Checklist copied')}
function share(){location.href='https://wa.me/?text='+encodeURIComponent(message())}
init();
