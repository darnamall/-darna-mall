(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const translations={
fr:{tagline:'Le marché près de vous',eyebrow:'BIENVENUE CHEZ VOUS',headline:'Tout ce que vous aimez,<br><em>près de chez vous.</em>',subhead:'Découvrez les boutiques et les créations tunisiennes.',explore:'EXPLORER',categories:'Catégories',seeAll:'Tout voir',all:'Tout',food:'Fait maison',craft:'Artisanat',fashion:'Mode',local:'Produits locaux',picked:'SÉLECTION DARNA',featured:'À découvrir',newest:'Les nouveautés ↓',homemade:'Fait maison',handmade:'Artisanal',pottery:'Vase en céramique',bag:'Sac tissé à la main',localTag:'Du terroir',olive:'Huile d’olive artisanale',sellerEyebrow:'VOUS AVEZ UN PROJET ?',sellerTitle:'Votre boutique mérite<br>sa place ici.',sellerCopy:'Présentez vos produits et trouvez vos clients.',openShop:'Ouvrir ma boutique',home:'Accueil',browse:'Explorer',chat:'Chat',myShop:'Ma boutique',account:'Compte',footer:'Le marché près de vous',localCreators:'CRÉATEURS TUNISIENS',storesTitle:'Boutiques à découvrir',storeFood:'Pâtisserie & fait maison',storeCraft:'Céramique artisanale',storeFashion:'Tissage & accessoires',search:'Rechercher un produit ou une boutique…',empty:'Aucun résultat pour cette recherche.',notice:'Cette fonctionnalité sera disponible bientôt.'},
ar:{tagline:'السوق قريب منك',eyebrow:'مرحباً بك في دارك',headline:'كل ما تحب،<br><em>قريب منك.</em>',subhead:'اكتشف المتاجر والمنتجات التونسية.',explore:'اكتشف',categories:'الأقسام',seeAll:'عرض الكل',all:'الكل',food:'مأكولات منزلية',craft:'صناعات يدوية',fashion:'أزياء',local:'منتجات محلية',picked:'اختيارات دارنا',featured:'اكتشف منتجاتنا',newest:'الأحدث ↓',homemade:'صنع منزلي',handmade:'صناعة يدوية',pottery:'مزهرية خزفية',bag:'حقيبة منسوجة يدوياً',localTag:'من خيراتنا',olive:'زيت زيتون حرفي',sellerEyebrow:'عندك مشروع؟',sellerTitle:'متجرك يستحق<br>مكانه هنا.',sellerCopy:'اعرض منتجاتك واعثر على حرفائك.',openShop:'افتح متجري',home:'الرئيسية',browse:'اكتشف',chat:'الدردشة',myShop:'متجري',account:'حسابي',footer:'السوق قريب منك',localCreators:'صنّاع تونسيون',storesTitle:'متاجر تستحق الاكتشاف',storeFood:'حلويات ومنتجات منزلية',storeCraft:'خزف وصناعات يدوية',storeFashion:'نسيج وإكسسوارات',search:'ابحث عن منتج أو متجر…',empty:'لا توجد نتائج لهذا البحث.',notice:'هذه الميزة ستكون متاحة قريباً.'}
};
let lang=localStorage.getItem('darna-lang')||'fr';
function applyLanguage(){const t=translations[lang];document.documentElement.lang=lang;document.body.classList.toggle('rtl',lang==='ar');$$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(t[k])el.innerHTML=t[k]});$$('[data-placeholder]').forEach(el=>el.placeholder=t[el.dataset.placeholder]||'');$('#langBtn').textContent=lang==='fr'?'عربي':'Français';$('#splash-tagline').textContent=t.tagline}
applyLanguage();
let noticeTimer;function notice(){const n=$('#notice');n.textContent=translations[lang].notice;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),2300)}
// Always replay the animated splash when the installed PWA is opened.
// In a normal browser, keep the first-visit-only behavior.
const splash=$('#splash'),app=$('#app');
const isInstalledApp=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
const seen=localStorage.getItem('darna-splash-seen')==='1';
function reveal(){app.hidden=false;splash.classList.add('hide');setTimeout(()=>splash.remove(),700)}
if(seen&&!isInstalledApp){splash.remove();app.hidden=false}else{
 const word='DARNA MALL',target=$('#typed-word');let i=0;
 const type=()=>{target.textContent=word.slice(0,i++);if(i<=word.length)setTimeout(type,165)};
 type();setTimeout(()=>{localStorage.setItem('darna-splash-seen','1');reveal()},4200);
}
$('#langBtn').addEventListener('click',()=>{lang=lang==='fr'?'ar':'fr';localStorage.setItem('darna-lang',lang);applyLanguage()});
$('#searchInput').addEventListener('input',e=>{const q=e.target.value.trim().toLocaleLowerCase();let count=0;$('.product-card').forEach(card=>{const show=card.dataset.name.toLocaleLowerCase().includes(q)||card.textContent.toLocaleLowerCase().includes(q);card.hidden=!show;if(show)count++});$('.store-card').forEach(card=>{const show=card.dataset.store.toLocaleLowerCase().includes(q)||card.textContent.toLocaleLowerCase().includes(q);card.hidden=!show;if(show)count++});$('#emptyState').hidden=count!==0});
$$('.category').forEach(btn=>btn.addEventListener('click',()=>{$$('.category').forEach(x=>x.classList.remove('active'));btn.classList.add('active');const cat=btn.dataset.category;let count=0;$('.product-card').forEach(card=>{const show=cat==='all'||card.dataset.category===cat;card.hidden=!show;if(show)count++});$('.store-card').forEach(card=>card.hidden=cat!=='all');$('#emptyState').hidden=count!==0;$('#searchInput').value=''}));
$$('.heart').forEach(btn=>btn.addEventListener('click',()=>{btn.classList.toggle('liked');btn.textContent=btn.classList.contains('liked')?'♥':'♡'}));
['#sellerBtn','#addBtn','#chatNav','#storeNav','#accountNav'].forEach(s=>$(s).addEventListener('click',notice));
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
})();