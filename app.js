(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const translations={
fr:{tagline:'Le marché près de vous',eyebrow:'BIENVENUE CHEZ VOUS',headline:'Tout ce que vous aimez,<br><em>près de chez vous.</em>',subhead:'Découvrez les boutiques et les créations tunisiennes.',explore:'EXPLORER',categories:'Catégories',seeAll:'Tout voir',all:'Tout',food:'Fait maison',craft:'Artisanat',fashion:'Mode',local:'Produits locaux',picked:'SÉLECTION DARNA',featured:'À découvrir',newest:'Les nouveautés ↓',homemade:'Fait maison',handmade:'Artisanal',pottery:'Vase en céramique',bag:'Sac tissé à la main',localTag:'Du terroir',olive:'Huile d’olive artisanale',sellerEyebrow:'VOUS AVEZ UN PROJET ?',sellerTitle:'Votre boutique mérite<br>sa place ici.',sellerCopy:'Présentez vos produits et trouvez vos clients.',openShop:'Ouvrir ma boutique',home:'Accueil',browse:'Explorer',chat:'Chat',myShop:'Ma boutique',account:'Compte',footer:'Le marché près de vous',localCreators:'CRÉATEURS TUNISIENS',storesTitle:'Boutiques à découvrir',storeFood:'Pâtisserie & fait maison',storeCraft:'Céramique artisanale',storeFashion:'Tissage & accessoires',search:'Rechercher un produit ou une boutique…',empty:'Aucun résultat pour cette recherche.',notice:'Cette fonctionnalité sera disponible bientôt.',support:'Support technique',about:'À propos de l’application',appSettings:'Paramètres de l’application',notificationSettings:'Paramètres des notifications',darkMode:'Mode sombre',languageSetting:'Langue',version:'Version',supportText:'Une question ou un problème ? Notre équipe support pourra vous aider.',supportPending:'Le canal de support sera bientôt disponible.',aboutText:'DARNA MALL rapproche les clients des boutiques, créateurs et petits projets tunisiens.',aboutTagline:'Votre boutique, dans votre poche.',notifOrders:'Mises à jour des commandes',notifMessages:'Nouveaux messages',notifOffers:'Offres et nouveautés',save:'Enregistrer',settingsSaved:'Préférences enregistrées.'},
ar:{tagline:'السوق قريب منك',eyebrow:'مرحباً بك في دارك',headline:'كل ما تحب،<br><em>قريب منك.</em>',subhead:'اكتشف المتاجر والمنتجات التونسية.',explore:'اكتشف',categories:'الأقسام',seeAll:'عرض الكل',all:'الكل',food:'مأكولات منزلية',craft:'صناعات يدوية',fashion:'أزياء',local:'منتجات محلية',picked:'اختيارات دارنا',featured:'اكتشف منتجاتنا',newest:'الأحدث ↓',homemade:'صنع منزلي',handmade:'صناعة يدوية',pottery:'مزهرية خزفية',bag:'حقيبة منسوجة يدوياً',localTag:'من خيراتنا',olive:'زيت زيتون حرفي',sellerEyebrow:'عندك مشروع؟',sellerTitle:'متجرك يستحق<br>مكانه هنا.',sellerCopy:'اعرض منتجاتك واعثر على حرفائك.',openShop:'افتح متجري',home:'الرئيسية',browse:'اكتشف',chat:'الدردشة',myShop:'متجري',account:'حسابي',footer:'السوق قريب منك',localCreators:'صنّاع تونسيون',storesTitle:'متاجر تستحق الاكتشاف',storeFood:'حلويات ومنتجات منزلية',storeCraft:'خزف وصناعات يدوية',storeFashion:'نسيج وإكسسوارات',search:'ابحث عن منتج أو متجر…',empty:'لا توجد نتائج لهذا البحث.',notice:'هذه الميزة ستكون متاحة قريباً.',support:'الدعم الفني',about:'حول التطبيق',appSettings:'إعدادات التطبيق',notificationSettings:'إعدادات الإشعارات',darkMode:'الوضع الداكن',languageSetting:'اللغة',version:'الإصدار',supportText:'هل لديك سؤال أو تواجه مشكلة؟ فريق الدعم سيساعدك.',supportPending:'قناة الدعم الفني ستكون متاحة قريباً.',aboutText:'دارنا مول يقرّب الحرفاء من المتاجر والصنّاع وأصحاب المشاريع التونسية.',aboutTagline:'متجرك في جيبك.',notifOrders:'تحديثات الطلبات',notifMessages:'الرسائل الجديدة',notifOffers:'العروض والمنتجات الجديدة',save:'حفظ',settingsSaved:'تم حفظ الإعدادات.'}
};
let lang=localStorage.getItem('darna-lang')||'fr';
function applyLanguage(){const t=translations[lang];document.documentElement.lang=lang;document.body.classList.toggle('rtl',lang==='ar');$$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(t[k])el.innerHTML=t[k]});$$('[data-placeholder]').forEach(el=>el.placeholder=t[el.dataset.placeholder]||'');$('#langBtn').textContent=lang==='fr'?'عربي':'Français';$('#splash-tagline').textContent=t.tagline}
applyLanguage();
let noticeTimer;function notice(message){const n=$('#notice');n.textContent=message||translations[lang].notice;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),2300)}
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

// Storefronts and independent carts: every cart is keyed by its store.
const storeProducts={
 'Dar Lella':[{name:'Kaak warka maison',price:18,unit:'TND',category:'Fait maison',place:'Tunis · La Marsa'}],
 'Atelier Nabeul':[{name:'Vase en céramique',price:35,unit:'TND',category:'Artisanal',place:'Nabeul'}],
 'Kairouan Créations':[{name:'Sac tissé à la main',price:42,unit:'TND',category:'Artisanal',place:'Kairouan'}],
 'Dar El Khir':[{name:'Huile d’olive artisanale',price:28,unit:'TND',category:'Du terroir',place:'Sfax'}]
};
let activeStore=null;
const cartKey='darna-store-carts-v1';
function getCarts(){try{return JSON.parse(localStorage.getItem(cartKey)||'{}')}catch(e){return {}}}
function saveCarts(c){localStorage.setItem(cartKey,JSON.stringify(c))}
function showView(content){$('#viewContent').innerHTML=content;$('#viewLayer').hidden=false;document.body.classList.add('view-open')}
function closeView(){$('#viewLayer').hidden=true;$('#viewContent').innerHTML='';document.body.classList.remove('view-open')}
$('#viewClose').addEventListener('click',closeView);
$('#viewLayer').addEventListener('click',e=>{if(e.target===$('#viewLayer'))closeView()});
function money(n){return n.toFixed(3).replace('.',',')}
function openStore(name){
 activeStore=name;const products=storeProducts[name]||[];const carts=getCarts();const cart=carts[name]||{};
 const rows=products.map((p,i)=>'<article class="store-product"><div class="store-product-art">'+(i===0?'✿':'✳')+'</div><div class="store-product-copy"><span>'+p.category+' · '+p.place+'</span><h3>'+p.name+'</h3><strong>'+money(p.price)+' <small>TND</small></strong></div><button class="add-to-cart" data-add-product="'+i+'" type="button">＋</button></article>').join('');
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 showView('<p class="eyebrow">BOUTIQUE</p><h2 id="viewTitle">'+name+'</h2><p class="view-subtitle">Bienvenue dans cette boutique. Les articles ajoutés ici restent dans le panier de cette boutique uniquement.</p><div class="store-product-list">'+rows+'</div><div class="store-view-actions"><button class="primary-action" id="openStoreCart" type="button">Voir le panier · '+count+'</button><button class="secondary-action" id="messageStore" type="button">Contacter la boutique</button></div>');
 $('[data-add-product]').forEach(btn=>btn.addEventListener('click',()=>{const idx=Number(btn.dataset.addProduct),c=getCarts();c[name]=c[name]||{};c[name][idx]=(c[name][idx]||0)+1;saveCarts(c);btn.textContent='✓';notice('Article ajouté au panier de '+name);}));
 $('#openStoreCart').addEventListener('click',()=>openCart(name));
 $('#messageStore').addEventListener('click',()=>openChat(name));
}
function openCart(name){
 const products=storeProducts[name]||[],cart=getCarts()[name]||{};let total=0;
 const rows=Object.entries(cart).filter(([i,q])=>q>0).map(([i,q])=>{const p=products[Number(i)];if(!p)return '';total+=p.price*q;return '<div class="cart-row"><div><strong>'+p.name+'</strong><span>'+money(p.price)+' TND × '+q+'</span></div><div class="cart-controls"><button data-qty="-1" data-index="'+i+'" type="button">−</button><b>'+q+'</b><button data-qty="1" data-index="'+i+'" type="button">＋</button></div></div>'}).join('');
 showView('<p class="eyebrow">VOTRE PANIER</p><h2 id="viewTitle">'+name+'</h2><p class="view-subtitle">Panier indépendant · les produits d’autres boutiques n’y sont pas mélangés.</p>'+(rows||'<p class="empty-state">Votre panier est vide.</p>')+'<div class="cart-total"><span>Total des articles</span><strong>'+money(total)+' TND</strong></div><button class="primary-action" id="checkoutBtn" type="button" '+(total?'':'disabled')+'>Continuer la commande</button>');
 $('[data-qty]').forEach(btn=>btn.addEventListener('click',()=>{const c=getCarts();c[name]=c[name]||{};const i=btn.dataset.index;c[name][i]=Math.max(0,(c[name][i]||0)+Number(btn.dataset.qty));if(!c[name][i])delete c[name][i];saveCarts(c);openCart(name)}));
 $('#checkoutBtn').addEventListener('click',()=>notice('La commande sera activée après la mise en place du compte client et du traitement des commandes.'));
}
function openChat(store){showView('<p class="eyebrow">MESSAGERIE DARNA</p><h2 id="viewTitle">Chat'+(store?' · '+store:'')+'</h2><p class="view-subtitle">La messagerie permettra aux clients et aux commerçants d’échanger directement. La connexion et le service de messages doivent encore être reliés pour envoyer et recevoir de vrais messages.</p><div class="chat-placeholder"><span>☏</span><strong>Votre espace de discussion</strong><small>Messagerie en préparation</small></div>')}
$('.store-card').forEach(card=>card.addEventListener('click',()=>openStore(card.dataset.storeName)));
$('[data-open-store]').forEach(btn=>btn.addEventListener('click',()=>openStore(btn.dataset.openStore)));
$('.product-card').forEach(card=>{const name=card.dataset.storeName;const title=card.querySelector('h3')?.textContent||'Produit';card.addEventListener('click',e=>{if(e.target.closest('.heart'))return;openStore(name)})});
$('#chatNav').addEventListener('click',()=>openChat());
$('#storeNav').addEventListener('click',()=>showView('<p class="eyebrow">ESPACE VENDEUR</p><h2 id="viewTitle">Ma boutique</h2><p class="view-subtitle">L’espace vendeur permettra de créer et gérer votre boutique. L’inscription et le tableau de bord seront reliés dans une prochaine étape.</p><button class="primary-action" id="sellerInterest" type="button">Découvrir l’espace vendeur</button>'));
$('#sellerBtn').addEventListener('click',()=>$('#storeNav').click());
$('#accountNav').addEventListener('click',()=>showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">Compte client</h2><p class="view-subtitle">La connexion client et l’enregistrement des coordonnées seront ajoutés avant l’activation des commandes.</p>'));
$('#addBtn').addEventListener('click',()=>{if(activeStore)openCart(activeStore);else notice('Ouvrez une boutique pour consulter son panier indépendant.')});
$('#sellerInterest')?.addEventListener('click',()=>notice('L’inscription vendeur sera bientôt disponible.'));


const drawer=$('#sideDrawer'),drawerBackdrop=$('#drawerBackdrop');
function openDrawer(){drawerBackdrop.hidden=false;drawer.classList.add('open');drawer.setAttribute('aria-hidden','false')}
function closeDrawer(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');drawerBackdrop.hidden=true}
$('#menuBtn').addEventListener('click',openDrawer);
$('#notificationBell').addEventListener('click',()=>document.querySelector('[data-page="notifications"]').click());$('#drawerClose').addEventListener('click',closeDrawer);drawerBackdrop.addEventListener('click',closeDrawer);
const darkKey='darna-dark-mode';
function setDark(on){document.body.classList.toggle('dark-mode',on);localStorage.setItem(darkKey,on?'1':'0');$('#themeState').textContent=on?'ON':'OFF';document.querySelector('meta[name="theme-color"]').content=on?'#101a17':'#123d32'}
setDark(localStorage.getItem(darkKey)==='1');
$('#drawerTheme').addEventListener('click',()=>setDark(!document.body.classList.contains('dark-mode')));
const prefKey='darna-notification-preferences';
function getNotificationPrefs(){try{return JSON.parse(localStorage.getItem(prefKey)||'{"orders":true,"messages":true,"offers":false}')}catch(e){return {orders:true,messages:true,offers:false}}}
function saveNotificationPrefs(){const p={orders:$('#notifOrders').checked,messages:$('#notifMessages').checked,offers:$('#notifOffers').checked};localStorage.setItem(prefKey,JSON.stringify(p));notice(translations[lang].settingsSaved)}
function page(title,body){closeDrawer();showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+title+'</h2>'+body)}
$('.drawer-link[data-page]').forEach(btn=>btn.addEventListener('click',()=>{
 const p=btn.dataset.page,t=translations[lang];
 if(p==='support')page(t.support,'<p class="view-subtitle">'+t.supportText+'</p><div class="settings-info"><strong>'+t.supportPending+'</strong><p>FAQ · Aide à l’utilisation · Signaler un problème</p></div>');
 if(p==='about')page(t.about,'<div class="about-brand"><img src="./Logodanrnamall.png" alt="DARNA MALL"><h3>'+t.aboutTagline+'</h3><p>'+t.aboutText+'</p><span>'+t.version+' 1.0 · Tunisia</span></div>');
 if(p==='settings')page(t.appSettings,'<div class="settings-list"><div class="setting-row"><span>'+t.languageSetting+'</span><button id="settingsLang" class="secondary-action" type="button">'+(lang==='fr'?'Français':'العربية')+'</button></div><div class="setting-row"><span>'+t.darkMode+'</span><button id="settingsTheme" class="secondary-action" type="button">'+(document.body.classList.contains('dark-mode')?'ON':'OFF')+'</button></div></div>');
 if(p==='notifications'){const n=getNotificationPrefs();page(t.notificationSettings,'<div class="settings-list"><label class="setting-row"><span>'+t.notifOrders+'</span><input id="notifOrders" type="checkbox" '+(n.orders?'checked':'')+'></label><label class="setting-row"><span>'+t.notifMessages+'</span><input id="notifMessages" type="checkbox" '+(n.messages?'checked':'')+'></label><label class="setting-row"><span>'+t.notifOffers+'</span><input id="notifOffers" type="checkbox" '+(n.offers?'checked':'')+'></label></div><button id="saveNotifPrefs" class="primary-action" type="button">'+t.save+'</button><p class="settings-hint">Ces préférences seront appliquées lorsque les notifications du compte seront connectées.</p>');$('#saveNotifPrefs').addEventListener('click',saveNotificationPrefs)}
 if(p==='settings'){$('#settingsLang').addEventListener('click',()=>{lang=lang==='fr'?'ar':'fr';localStorage.setItem('darna-lang',lang);applyLanguage();notice(translations[lang].settingsSaved);closeView()});$('#settingsTheme').addEventListener('click',()=>{setDark(!document.body.classList.contains('dark-mode'));$('#settingsTheme').textContent=document.body.classList.contains('dark-mode')?'ON':'OFF'})}
}));

if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
})();