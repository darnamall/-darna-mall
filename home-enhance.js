(()=>{"use strict";
const $=id=>document.getElementById(id);
const input=$("homeSearchInput"),box=$("homeSuggest");
if(!input||!box)return;
const ar=()=>document.documentElement.lang==="ar";
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=v=>String(v??"").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/œ/g,"oe").replace(/\s+/g," ").trim();
let index=null,loading=null,results=[];
async function load(){
 const A=window.DarnaAuth;
 if(index)return index;
 if(loading)return loading;
 if(!A?.listPublicStores)return null;
 loading=(async()=>{
  const stores=await A.listPublicStores();
  const groups=await Promise.all(stores.map(async s=>({s,products:await A.listProducts(s.id).catch(()=>[])})));
  index=groups.flatMap(({s,products})=>[
   {type:"store",storeId:s.id,id:"",name:s.store||"Boutique",sub:s.city||"Tunisie",img:s.imageUrl||"",terms:norm([s.store,s.city,s.category,s.description].join(" "))},
   ...products.filter(p=>p.available!==false).map(p=>({type:"product",storeId:s.id,id:p.id,name:p.name||"Produit",sub:s.store||"",img:p.imageUrl||"",terms:norm([p.name,s.store,s.city,p.category,p.details].join(" "))}))
  ]);
  return index;
 })().catch(error=>{console.warn("DARNA header search:",error);return null}).finally(()=>{loading=null});
 return loading;
}
function hide(){box.hidden=true}
function show(){
 const words=norm(input.value).split(" ").filter(Boolean);
 if(!words.length||document.activeElement!==input){hide();return}
 box.hidden=false;
 if(!index){box.innerHTML='<p>'+(ar()?"جارٍ تحميل البحث…":"Chargement de la recherche…")+'</p>';load().then(()=>{if(document.activeElement===input)show()});return}
 results=index.map(item=>{
  let score=0;
  for(const word of words){
   if(item.terms.includes(word))score+=item.terms.startsWith(word)?4:2;
   else return null;
  }
  return {item,score};
 }).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,8).map(x=>x.item);
 box.innerHTML=results.length?results.map((x,i)=>'<button type="button" data-hit="'+i+'">'+(x.img?'<img src="'+esc(x.img)+'" alt="">':'<i>✦</i>')+'<span><strong>'+esc(x.name)+'</strong><small>'+esc(x.sub)+(x.type==="store"?(ar()?" · متجر":" · Boutique"):"")+'</small></span></button>').join(""):'<p>'+(ar()?"لا توجد نتائج":"Aucun résultat")+'</p>';
}
input.addEventListener("focus",()=>{load().then(show);show()});
input.addEventListener("input",show);
input.addEventListener("keydown",e=>{if(e.key==="Escape"){hide();input.blur()}if(e.key==="Enter"&&results[0]){e.preventDefault();open(results[0])}});
function open(hit){hide();input.blur();if(hit.type==="store")window.DarnaOpenStore?.(hit.storeId);else window.DarnaOpenProduct?.(hit.storeId,hit.id)}
box.addEventListener("click",e=>{const b=e.target.closest("[data-hit]");if(b&&results[Number(b.dataset.hit)])open(results[Number(b.dataset.hit)])});
document.addEventListener("pointerdown",e=>{if(!e.target.closest("#homeSearch,#homeSuggest"))hide()});
window.addEventListener("darna-auth-changed",()=>{index=null;if(document.activeElement===input)load().then(show)});
const updatePlaceholder=()=>{input.placeholder=ar()?"ابحث عن منتج أو متجر…":"Chercher un produit ou une boutique…"};
new MutationObserver(updatePlaceholder).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});updatePlaceholder();
})();