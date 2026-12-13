(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const translations={
fr:{tagline:'Le marché près de vous',drawerWelcome:'Bienvenue chez vous',drawerSubtitle:'Votre espace DARNA MALL',drawerYourSpace:'VOTRE ESPACE',drawerInformation:'INFORMATIONS & PARAMÈTRES',drawerOrders:'Mes commandes',drawerLogout:'Se connecter / Se déconnecter',eyebrow:'BIENVENUE CHEZ VOUS',headline:'Tout ce que vous aimez,<br><em>près de chez vous.</em>',subhead:'Découvrez les boutiques et les créations tunisiennes.',explore:'EXPLORER',categories:'Catégories',seeAll:'Tout voir',all:'Tout',food:'Fait maison',craft:'Artisanat',fashion:'Mode',local:'Produits locaux',services:'Services',picked:'SÉLECTION DARNA',featured:'À découvrir',featuredBannerTitle:'À LA UNE',featuredEyebrow:'LA SÉLECTION DU MOMENT',featuredBannerText:'Les projets tunisiens arrivent bientôt sur cette vitrine.',featuredHeroCopy:'Les pépites des boutiques tunisiennes, en vedette.',discoverEyebrow:'BIEN PLUS QU’UN MARCHÉ',discoverTitle:'Découvrez DARNA MALL',discoverCount:'3 SERVICES',newest:'Les nouveautés ↓',privacy:'Politique de confidentialité',terms:'Conditions d’utilisation',contact:'Contact',homemade:'Fait maison',handmade:'Artisanal',pottery:'Vase en céramique',bag:'Sac tissé à la main',localTag:'Du terroir',olive:'Huile d’olive artisanale',sellerEyebrow:'VOUS AVEZ UN PROJET ?',sellerTitle:'Votre boutique mérite<br>sa place ici.',sellerCopy:'Présentez vos produits et trouvez vos clients.',openShop:'Ouvrir ma boutique',home:'Accueil',browse:'Explorer',chat:'Chat',myShop:'Ma boutique',account:'Compte',footer:'Le marché près de vous',localCreators:'CRÉATEURS TUNISIENS',storesTitle:'Boutiques à découvrir',storeFood:'Pâtisserie & fait maison',storeCraft:'Céramique artisanale',storeFashion:'Tissage & accessoires',search:'Rechercher un produit ou une boutique…',empty:'Aucun résultat pour cette recherche.',notice:'Cette fonctionnalité sera disponible bientôt.',support:'Support technique',about:'À propos de l’application',appSettings:'Paramètres de l’application',notificationSettings:'Paramètres des notifications',darkMode:'Mode sombre',languageSetting:'Langue',version:'Version',supportText:'Une question ou un problème ? Notre équipe support pourra vous aider.',supportPending:'Le canal de support sera bientôt disponible.',aboutText:'DARNA MALL rapproche les clients des boutiques, créateurs et petits projets tunisiens.',aboutTagline:'Votre boutique, dans votre poche.',notifOrders:'Mises à jour des commandes',notifMessages:'Nouveaux messages',notifOffers:'Offres et nouveautés',save:'Enregistrer',settingsSaved:'Préférences enregistrées.'},
ar:{tagline:'السوق قريب منك',drawerWelcome:'مرحباً بك في دارنا',drawerSubtitle:'مساحتك في دارنا مول',drawerYourSpace:'مساحتك',drawerInformation:'المعلومات والإعدادات',drawerOrders:'طلباتي',drawerLogout:'تسجيل الدخول / تسجيل الخروج',eyebrow:'مرحباً بك في دارك',headline:'كل ما تحب،<br><em>قريب منك.</em>',subhead:'اكتشف المتاجر والمنتجات التونسية.',explore:'اكتشف',categories:'الأقسام',seeAll:'عرض الكل',all:'الكل',food:'مأكولات منزلية',craft:'صناعات يدوية',fashion:'أزياء',local:'منتجات محلية',services:'خدمات',picked:'اختيارات دارنا',featured:'اكتشف منتجاتنا',featuredBannerTitle:'في الواجهة',featuredEyebrow:'اختيارات هذا الأسبوع',featuredBannerText:'قريباً، مساحة متحركة لعرض المشاريع التونسية.',featuredHeroCopy:'اكتشف اختيارات مميزة من المتاجر التونسية.',discoverEyebrow:'أكثر من مجرد سوق',discoverTitle:'اكتشف خدمات دارنا مول',discoverCount:'3 خدمات',newest:'الأحدث ↓',privacy:'سياسة الخصوصية',terms:'شروط الاستخدام',contact:'اتصل بنا',homemade:'صنع منزلي',handmade:'صناعة يدوية',pottery:'مزهرية خزفية',bag:'حقيبة منسوجة يدوياً',localTag:'من خيراتنا',olive:'زيت زيتون حرفي',sellerEyebrow:'عندك مشروع؟',sellerTitle:'متجرك يستحق<br>مكانه هنا.',sellerCopy:'اعرض منتجاتك واعثر على حرفائك.',openShop:'افتح متجري',home:'الرئيسية',browse:'اكتشف',chat:'الدردشة',myShop:'متجري',account:'حسابي',footer:'السوق قريب منك',localCreators:'صنّاع تونسيون',storesTitle:'متاجر تستحق الاكتشاف',storeFood:'حلويات ومنتجات منزلية',storeCraft:'خزف وصناعات يدوية',storeFashion:'نسيج وإكسسوارات',search:'ابحث عن منتج أو متجر…',empty:'لا توجد نتائج لهذا البحث.',notice:'هذه الميزة ستكون متاحة قريباً.',support:'الدعم الفني',about:'حول التطبيق',appSettings:'إعدادات التطبيق',notificationSettings:'إعدادات الإشعارات',darkMode:'الوضع الداكن',languageSetting:'اللغة',version:'الإصدار',supportText:'هل لديك سؤال أو تواجه مشكلة؟ فريق الدعم سيساعدك.',supportPending:'قناة الدعم الفني ستكون متاحة قريباً.',aboutText:'دارنا مول يقرّب الحرفاء من المتاجر والصنّاع وأصحاب المشاريع التونسية.',aboutTagline:'متجرك في جيبك.',notifOrders:'تحديثات الطلبات',notifMessages:'الرسائل الجديدة',notifOffers:'العروض والمنتجات الجديدة',save:'حفظ',settingsSaved:'تم حفظ الإعدادات.'}
};
let lang=localStorage.getItem('darna-lang')||'fr';
function applyLanguage(){const t=translations[lang];document.documentElement.lang=lang;document.body.classList.toggle('rtl',lang==='ar');$$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(t[k])el.innerHTML=t[k]});$$('[data-placeholder]').forEach(el=>el.placeholder=t[el.dataset.placeholder]||'');$('#splash-tagline').textContent=t.tagline;renderDarnaServices()}
function renderDarnaServices(){
 const host=$('#darnaServices');if(!host)return;
 const items=lang==='ar'?[
 ['⌖','DARNA EXPRESS','اكتشف المشاريع القريبة منك','express'],
 ['▤','DARNA DEVIS','اطلب عروض الأسعار وقارنها','devis'],
 ['↗','DARNA SOCIAL PROMOTION','روّج منتجات المتاجر على صفحات دارنا','social-promotion']
 ]:[
 ['⌖','DARNA EXPRESS','Découvrez les projets près de vous','express'],
 ['▤','DARNA DEVIS','Demandez et comparez des devis','devis'],
 ['↗','DARNA SOCIAL PROMOTION','Mise en avant des produits sur les réseaux','social-promotion']
 ];
 host.innerHTML=items.map((x,i)=>'<button class="darna-service-card" type="button" data-feature-space="'+x[3]+'" aria-label="'+x[1]+' · '+(lang==='ar'?'مساحة قيد التجهيز':'Espace en préparation')+'"><span class="darna-service-icon" aria-hidden="true">'+x[0]+'</span><span class="darna-service-copy"><strong>'+x[1]+'</strong><small>'+x[2]+'</small><em>'+(lang==='ar'?'مساحة قيد التجهيز':'Espace en préparation')+'</em></span><span class="darna-service-index">'+String(i+1).padStart(2,'0')+'</span></button>').join('');
 host.querySelectorAll('[data-feature-space]').forEach(button=>button.addEventListener('click',()=>notice(lang==='ar'?'هذه المساحة محجوزة وسيتم تفعيلها عند تطوير الخدمة.':'Cet espace est réservé et sera activé lors du développement du service.')));
}
applyLanguage();
let pendingProtectedAction=null;
function requireLogin(action){
 const auth=window.DarnaAuth;
 if(!auth){notice(lang==='ar'?'خدمة تسجيل الدخول غير جاهزة. أعد تحميل التطبيق.':'Service de connexion indisponible. Rechargez l’application.');return}
 const current=auth.getUser?.();
 if(current){Promise.resolve().then(action).catch(error=>{console.error('DARNA protected action:',error);notice((lang==='ar'?'تعذر تنفيذ العملية: ':'Action impossible : ')+(error.message||''))});return}
 auth.ready.then(user=>{
  if(user){return action()}
  pendingProtectedAction=action;
  showView('<p class="eyebrow">DARNA MALL · COMPTE</p><h2 id="viewTitle">'+(lang==='ar'?'تسجيل الدخول':'Connexion')+'</h2><p class="view-subtitle">'+(lang==='ar'?'سجّل الدخول بحساب Google للمتابعة.':'Connectez-vous avec Google pour continuer.')+'</p><button class="primary-action" id="googleSignIn" type="button">'+(lang==='ar'?'المتابعة باستخدام Google':'Continuer avec Google')+'</button><p class="settings-hint">'+(lang==='ar'?'يمكنك التصفح دون تسجيل الدخول.':'Vous pouvez parcourir le site sans vous connecter.')+'</p>');
  $('#googleSignIn').addEventListener('click',async()=>{const b=$('#googleSignIn');b.disabled=true;try{await auth.signIn()}catch(e){notice(e.message||(lang==='ar'?'فشل تسجيل الدخول باستخدام Google':'Échec de la connexion Google'));b.disabled=false}});
 }).catch(error=>{console.error('DARNA auth readiness:',error);notice(lang==='ar'?'تعذر التحقق من تسجيل الدخول. أعد المحاولة.':'Impossible de vérifier la connexion. Réessayez.')});
}
window.addEventListener('darna-auth-changed',e=>{if(e.detail?.user&&pendingProtectedAction){const action=pendingProtectedAction;pendingProtectedAction=null;closeView();action()}});
let noticeTimer;function notice(message){const n=$('#notice');n.textContent=message||translations[lang].notice;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),2300)}
// Play the animated splash only on the first visit, including installed PWA launches.
const splash=$('#splash'),app=$('#app');
const seen=localStorage.getItem('darna-splash-seen')==='1';
function reveal(){app.hidden=false;splash.classList.add('hide');setTimeout(()=>splash.remove(),700)}
if(seen){splash.remove();app.hidden=false}else{
 const word='DARNA MALL',target=$('#typed-word');let i=0;
 const type=()=>{target.textContent=word.slice(0,i++);if(i<=word.length)setTimeout(type,165)};
 type();setTimeout(()=>{localStorage.setItem('darna-splash-seen','1');reveal()},4200);
}

function categoryKey(value){const v=String(value||'').trim().toLocaleLowerCase();if(['food','craft','fashion','local','services'].includes(v))return v;if(/food|cuisine|fait maison|مأكولات|منزلية|حلويات/.test(v))return 'food';if(/craft|artisan|حرف|صناع|خزف/.test(v))return 'craft';if(/fashion|mode|accessoire|أزياء|ملابس|نسيج/.test(v))return 'fashion';if(/local|terroir|محلي|بلدي/.test(v))return 'local';if(/service|خدمات|مناسبات/.test(v))return 'services';return 'other'}
function categoryLabel(value){const key=categoryKey(value);return translations[lang][key]||String(value||'')}
const governorates=[['Tunis','تونس'],['Ariana','أريانة'],['Ben Arous','بن عروس'],['Manouba','منوبة'],['Nabeul','نابل'],['Zaghouan','زغوان'],['Bizerte','بنزرت'],['Béja','باجة'],['Jendouba','جندوبة'],['Le Kef','الكاف'],['Siliana','سليانة'],['Sousse','سوسة'],['Monastir','المنستير'],['Mahdia','المهدية'],['Sfax','صفاقس'],['Kairouan','القيروان'],['Kasserine','القصرين'],['Sidi Bouzid','سيدي بوزيد'],['Gabès','قابس'],['Medenine','مدنين'],['Tataouine','تطاوين'],['Gafsa','قفصة'],['Tozeur','توزر'],['Kebili','قبلي']];
function governorateOptions(selected=''){const found=governorates.find(x=>x.includes(String(selected||'')));const current=found?found[0]:String(selected||'');return '<option value="">'+(lang==='ar'?'اختر الولاية':'Choisir un gouvernorat')+'</option>'+(current&&!found?'<option selected value="'+safeText(current)+'">'+safeText(current)+'</option>':'')+governorates.map(([fr,ar])=>'<option value="'+fr+'" '+(current===fr?'selected':'')+'>'+(lang==='ar'?ar:fr)+'</option>').join('')}
function governorateLabel(value){const item=governorates.find(x=>x.includes(String(value||'')));return item?(lang==='ar'?item[1]:item[0]):String(value||'')}

let activeCategory='all';
function applyMarketplaceFilters(){const q=$('#searchInput').value.trim().toLocaleLowerCase();let visible=0;$$('.product-card,.store-card').forEach(card=>{const matchesCategory=activeCategory==='all'||card.dataset.category===activeCategory;const searchable=(card.dataset.name||card.dataset.store||'')+' '+card.textContent;const matchesSearch=!q||searchable.toLocaleLowerCase().includes(q);card.hidden=!(matchesCategory&&matchesSearch);if(!card.hidden)visible++});$('#emptyState').hidden=visible!==0}
$('#searchInput').addEventListener('input',applyMarketplaceFilters);
$$('.category').forEach(btn=>btn.addEventListener('click',()=>{$$('.category').forEach(x=>x.classList.remove('active'));btn.classList.add('active');activeCategory=btn.dataset.category;applyMarketplaceFilters()}));


// Storefronts and independent carts: every cart is keyed by its store.
const storeProducts={};
const publicStores={};
$('#productGrid').innerHTML='';$('#stores').innerHTML='';
let activeStore=null,chatUnsubscribe=null,sellerSubView=false;
function stopChatListener(){if(chatUnsubscribe){chatUnsubscribe();chatUnsubscribe=null}}
const cartKey='darna-store-carts-v1';
function getCarts(){try{return JSON.parse(localStorage.getItem(cartKey)||'{}')}catch(e){return {}}}
function saveCarts(c){localStorage.setItem(cartKey,JSON.stringify(c))}
function showView(content){$('#viewContent').innerHTML=content;$('#viewLayer').hidden=false;document.body.classList.add('view-open')}
function showSellerView(content){document.body.classList.add('seller-fullscreen');showView(content)}
function closeView(){const returnToSeller=sellerSubView;sellerSubView=false;stopChatListener();$('#viewLayer').hidden=true;$('#viewContent').innerHTML='';document.body.classList.remove('view-open','seller-fullscreen');if(returnToSeller&&window.DarnaAuth?.getUser())openSellerSpaceAuthenticated()}
$('#viewClose').addEventListener('click',closeView);
$('#viewLayer').addEventListener('click',e=>{if(e.target===$('#viewLayer'))closeView()});
function money(n){return n.toFixed(3).replace('.',',')}
function showLiveProductModal(content){
 const screen=document.querySelector('.live-room-screen');if(!screen)return false;
 screen.querySelector('#liveProductModal')?.remove();
 const modal=document.createElement('div');modal.id='liveProductModal';modal.className='live-product-modal-backdrop';
 modal.innerHTML='<section class="live-product-modal" role="dialog" aria-modal="true" aria-label="'+(lang==='ar'?'تفاصيل المنتج والطلب':'Détails du produit et commande')+'"><button class="live-product-modal-close" type="button" aria-label="'+(lang==='ar'?'إغلاق':'Fermer')+'">×</button><div class="live-product-modal-content">'+content+'</div></section>';
 modal.addEventListener('click',event=>{if(event.target===modal||event.target.closest('.live-product-modal-close'))modal.remove()});
 modal.querySelector('.live-product-modal')?.addEventListener('click',event=>event.stopPropagation());
 screen.appendChild(modal);return true;
}
function renderProductSurface(content,liveOverlay){if(!liveOverlay||!showLiveProductModal(content))showView(content)}
function openProduct(storeId,productId,directPurchase=false,liveOverlay=false){
 const products=storeProducts[storeId]||[],p=products.find(x=>x.id===productId);if(!p)return;
 const store=publicStores[storeId]||{},cart=getCarts()[storeId]||{};
 const content='<p class="eyebrow">'+(lang==='ar'?'منتج':'PRODUIT')+'</p><h2 id="viewTitle">'+safeText(p.name)+'</h2><div class="product-detail">'+(p.imageUrl?'<img class="product-detail-image" src="'+safeText(p.imageUrl)+'" alt="'+safeText(p.name)+'">':'<div class="product-detail-image product-detail-placeholder">✳</div>')+'<div class="product-detail-info"><strong class="product-detail-price">'+money(Number(p.discountPrice||p.price))+' TND</strong>'+(p.discountPrice?'<del>'+money(Number(p.price))+' TND</del>':'')+'<p>'+safeText(p.unitLabel|| (p.unit==='kilo'?(lang==='ar'?'بالكيلوغرام':'Au kilo'):(lang==='ar'?'بالحبة':'À la pièce')))+'</p><p>'+(p.available===false?(lang==='ar'?'غير متوفر حالياً':'Indisponible'):(lang==='ar'?'متوفر':'Disponible'))+'</p><p>'+(p.deliveryAvailable?(lang==='ar'?'التوصيل متاح · معلوم التوصيل ':'Livraison disponible · Frais ')+money(Number(p.deliveryFee||0))+' TND':(lang==='ar'?'الاستلام من المتجر':'Retrait en boutique'))+'</p><p class="product-detail-store">'+(lang==='ar'?'المتجر: ':'Boutique : ')+'<button type="button" class="text-link" id="productStoreLink">'+safeText(store.store||storeId)+'</button></p></div></div><div class="product-detail-actions"><button class="primary-action" id="detailAddCart" type="button" '+(p.available===false?'disabled':'')+'>'+(directPurchase?(lang==='ar'?'اشترِ الآن':'Acheter maintenant'):(lang==='ar'?'أضف إلى السلة':'Ajouter au panier'))+'</button><button class="secondary-action" id="detailViewStore" type="button">'+(lang==='ar'?'زيارة المتجر':'Voir la boutique')+'</button></div>';
 renderProductSurface(content,liveOverlay);
 $('#productStoreLink')?.addEventListener('click',()=>{if(liveOverlay)document.querySelector('#liveProductModal')?.remove();openStore(storeId)});
 $('#detailViewStore')?.addEventListener('click',()=>{if(liveOverlay)document.querySelector('#liveProductModal')?.remove();openStore(storeId)});
 $('#detailAddCart')?.addEventListener('click',()=>{if(directPurchase){requireLogin(()=>openCheckout(storeId,[{...p,quantity:1,unitPrice:Number(p.discountPrice||p.price)}],liveOverlay));return}const c=getCarts();c[storeId]=c[storeId]||{};c[storeId][productId]=(c[storeId][productId]||0)+1;saveCarts(c);notice(lang==='ar'?'تمت إضافة المنتج إلى السلة.':'Produit ajouté au panier.');if(liveOverlay)document.querySelector('#liveProductModal')?.remove();openStore(storeId)});
}
window.addEventListener('darna:open-live-product',async event=>{
 const data=event.detail||{},storeId=String(data.storeId||''),productId=String(data.productId||'');
 if(!storeId||!productId)return;
 try{
  if(!storeProducts[storeId]?.some(product=>product.id===productId))storeProducts[storeId]=await window.DarnaAuth.listProducts(storeId);
  if(!publicStores[storeId]){
   const stores=await window.DarnaAuth.listPublicStores();
   const found=stores.find(item=>item.id===storeId);
   if(found)publicStores[storeId]=found;
  }
  openProduct(storeId,productId,true,true);
 }catch(error){console.error('DARNA LIVE product open:',error);notice(lang==='ar'?'تعذر فتح المنتج حالياً.':'Impossible d’ouvrir ce produit pour le moment.')}
});

async function openStore(name){
 activeStore=name;const store=publicStores[name]||{},products=storeProducts[name]||[],cart=getCarts()[name]||{};
 const rows=products.map(p=>p.available===false?'':'<article class="store-product"><button class="store-product-open" data-open-product="'+safeText(p.id)+'" type="button">'+(p.imageUrl?'<img class="store-product-art" src="'+safeText(p.imageUrl)+'" alt="">':'<div class="store-product-art">✳</div>')+'<div class="store-product-copy"><strong>'+safeText(p.name)+'</strong>'+(p.discountPrice?'<del>'+money(Number(p.price))+' TND</del> ':'')+'<b>'+money(Number(p.discountPrice||p.price))+' <small>TND</small></b><small>'+(p.deliveryAvailable?(lang==='ar'?' · التوصيل متاح':' · Livraison disponible'):(lang==='ar'?' · الاستلام فقط':' · Retrait uniquement'))+'</small></div></button><button class="add-to-cart" data-add-product="'+safeText(p.id)+'" type="button">＋</button></article>').join('');
 const count=Object.values(cart).reduce((x,y)=>x+y,0);
 showView('<p class="eyebrow">'+(lang==='ar'?'المتجر':'BOUTIQUE')+'</p><h2 id="viewTitle">'+safeText(store.store||name)+'</h2><p class="view-subtitle">'+safeText(store.description|| (lang==='ar'?'اكتشف منتجات هذا المتجر وتواصل مع صاحبه.':'Découvrez les produits de cette boutique et contactez son propriétaire.'))+'</p><div id="storeRatingSummary" class="store-rating-summary">'+(lang==='ar'?'جاري تحميل التقييمات…':'Chargement des avis…')+'</div><div class="store-product-list">'+(rows||'<p class="empty-state">'+(lang==='ar'?'لا توجد منتجات متاحة حالياً.':'Aucun produit disponible pour le moment.')+'</p>')+'</div><section class="store-review"><h3>'+(lang==='ar'?'قيّم هذا المتجر':'Évaluer cette boutique')+'</h3><p>'+(lang==='ar'?'اختر تقييماً من نجمة إلى خمس نجوم.':'Donnez une note de 1 à 5 étoiles.')+'</p><div class="store-rating-input">'+[1,2,3,4,5].map(n=>'<button type="button" data-store-rating="'+n+'" aria-label="'+n+' étoiles">★</button>').join('')+'</div><button class="primary-action" id="submitStoreRating" type="button">'+(lang==='ar'?'إرسال التقييم':'Envoyer mon avis')+'</button></section><div class="store-view-actions"><button class="secondary-action" id="chatWithStore" data-chat-store="'+safeText(name)+'" type="button">'+(lang==='ar'?'تحدث مع صاحب المتجر':'Contacter la boutique')+'</button><button class="secondary-action" id="reportStoreBtn" type="button">'+(lang==='ar'?'الإبلاغ عن المتجر':'Signaler la boutique')+'</button><button class="primary-action" id="openStoreCart" type="button">'+(lang==='ar'?'سلة المتجر':'Panier')+' · '+count+'</button></div>');
 const chatButton=$('#chatWithStore');
 if(chatButton)chatButton.addEventListener('click',e=>{
  e.preventDefault();
  const storeId=chatButton.dataset.chatStore;
  if(!storeId){notice(lang==='ar'?'تعذر تحديد المتجر. أعد فتح صفحة المتجر.':'Boutique introuvable. Rouvrez sa page.');return}
  requireLogin(()=>startStoreChat(storeId));
 });

 $$('[data-open-product]').forEach(btn=>btn.addEventListener('click',()=>openProduct(name,btn.dataset.openProduct)));
 $$('[data-add-product]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.addProduct,c=getCarts();c[name]=c[name]||{};c[name][id]=(c[name][id]||0)+1;saveCarts(c);btn.textContent='✓';const count=Object.values(c[name]).reduce((sum,q)=>sum+q,0);$('#openStoreCart').textContent=(lang==='ar'?'السلة':'Panier')+' · '+count;notice(lang==='ar'?'تمت الإضافة إلى السلة.':'Article ajouté au panier.')}));
 $('#openStoreCart').addEventListener('click',()=>openCart(name));$('#reportStoreBtn').addEventListener('click',()=>requireLogin(()=>openStoreReport(name)));
 let selectedRating=0;$$('[data-store-rating]').forEach(btn=>btn.addEventListener('click',()=>{selectedRating=Number(btn.dataset.storeRating);$$('[data-store-rating]').forEach(x=>x.classList.toggle('selected',Number(x.dataset.storeRating)<=selectedRating))}));
 $('#submitStoreRating').addEventListener('click',()=>{if(!selectedRating){notice(lang==='ar'?'اختر عدد النجوم أولاً.':'Choisissez une note.');return}requireLogin(async()=>{try{await window.DarnaAuth.saveStoreRating(name,selectedRating);notice(lang==='ar'?'شكراً على تقييمك.':'Merci pour votre avis.');const ratings=await window.DarnaAuth.listStoreRatings(name);renderStoreRatingSummary(ratings)}catch(error){notice((lang==='ar'?'تعذر حفظ التقييم: ':'Impossible d’enregistrer : ')+(error.message||''))}})});
 try{renderStoreRatingSummary(await window.DarnaAuth.listStoreRatings(name))}catch(error){$('#storeRatingSummary').textContent=lang==='ar'?'التقييمات غير متاحة حالياً.':'Avis indisponibles.'}
}
function openStoreReport(storeId){const store=publicStores[storeId]||{};showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+(lang==='ar'?'الإبلاغ عن متجر':'Signaler une boutique')+'</h2><p class="view-subtitle">'+safeText(store.store||storeId)+'</p><form id="storeReportForm" class="seller-form"><label>'+(lang==='ar'?'سبب البلاغ':'Motif du signalement')+'<select name="reason" required><option value="">'+(lang==='ar'?'اختر السبب':'Choisir un motif')+'</option><option value="fraud">'+(lang==='ar'?'احتيال أو تضليل':'Fraude ou tromperie')+'</option><option value="inappropriate">'+(lang==='ar'?'محتوى غير مناسب':'Contenu inapproprié')+'</option><option value="fake">'+(lang==='ar'?'متجر أو منتجات وهمية':'Boutique ou produits fictifs')+'</option><option value="other">'+(lang==='ar'?'سبب آخر':'Autre')+'</option></select></label><label>'+(lang==='ar'?'تفاصيل إضافية':'Détails complémentaires')+'<textarea name="details" maxlength="500"></textarea></label><button class="primary-action" type="submit">'+(lang==='ar'?'إرسال البلاغ':'Envoyer le signalement')+'</button></form>');$('#storeReportForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,d=new FormData(form),button=form.querySelector('button[type="submit"]');button.disabled=true;try{await window.DarnaAuth.reportStore(storeId,store.store||storeId,d.get('reason'),d.get('details'));notice(lang==='ar'?'تم إرسال البلاغ، شكراً لك.':'Signalement envoyé. Merci.');closeView()}catch(error){notice((lang==='ar'?'تعذر إرسال البلاغ: ':'Échec du signalement : ')+(error.message||''));button.disabled=false}})}
function renderStoreRatingSummary(ratings){const host=$('#storeRatingSummary');if(!host)return;const count=ratings.length,avg=count?ratings.reduce((sum,x)=>sum+Number(x.stars||0),0)/count:0;host.innerHTML=count?'<span class="rating-stars">'+('★'.repeat(Math.round(avg)))+('☆'.repeat(5-Math.round(avg)))+'</span> <strong>'+avg.toFixed(1)+'/5</strong> · '+count+' '+(lang==='ar'?'تقييم':'avis'):(lang==='ar'?'لا توجد تقييمات بعد':'Aucun avis pour le moment')}
function openCart(name){
 const products=storeProducts[name]||[],cart=getCarts()[name]||{};let total=0;
 const rows=Object.entries(cart).filter(([i,q])=>q>0).map(([i,q])=>{const p=products.find(product=>String(product.id)===String(i));if(!p)return '';const unitPrice=Number(p.discountPrice||p.price);total+=unitPrice*q;return '<div class="cart-row"><div><strong>'+safeText(p.name)+'</strong><span>'+money(unitPrice)+' TND × '+q+'</span></div><div class="cart-controls"><button data-qty="-1" data-index="'+safeText(i)+'" type="button">−</button><b>'+q+'</b><button data-qty="1" data-index="'+safeText(i)+'" type="button">＋</button></div></div>'}).join('');
 showView('<p class="eyebrow">'+(lang==='ar'?'سلتك':'VOTRE PANIER')+'</p><h2 id="viewTitle">'+safeText(publicStores[name]?.store||name)+'</h2><p class="view-subtitle">'+(lang==='ar'?'هذه سلة خاصة بهذا المتجر، ويمكنك إضافة عدة منتجات قبل تأكيد الطلب.':'Panier de cette boutique : ajoutez plusieurs produits avant de confirmer.')+'</p>'+(rows||'<p class="empty-state">'+(lang==='ar'?'سلتك فارغة.':'Votre panier est vide.')+'</p>')+'<div class="cart-total"><span>'+(lang==='ar'?'مجموع المنتجات':'Total des articles')+'</span><strong>'+money(total)+' TND</strong></div>'+(rows?'<button class="primary-action" id="checkoutOrder" type="button">'+(lang==='ar'?'تأكيد الطلب':'Passer la commande')+'</button>':'') );
 if(rows)$('#checkoutOrder').addEventListener('click',()=>requireLogin(()=>openCheckout(name)));
 $$('[data-qty]').forEach(btn=>btn.addEventListener('click',()=>{const c=getCarts();c[name]=c[name]||{};const i=btn.dataset.index;c[name][i]=Math.max(0,(c[name][i]||0)+Number(btn.dataset.qty));if(!c[name][i])delete c[name][i];saveCarts(c);openCart(name)}));
}
let featuredIndex=0;
async function renderFeaturedCarousel(){
 const host=$('#featuredCarousel');if(!host||!window.DarnaAuth?.listFeaturedProducts)return;
 try{
  const items=(await window.DarnaAuth.listFeaturedProducts()).filter(item=>publicStores[item.storeId]?.published===true);
  if(!items.length){host.innerHTML='<p class="featured-empty">'+(lang==='ar'?'ستظهر هنا المنتجات المختارة بعد موافقة الإدارة.':'Les produits sélectionnés apparaîtront ici après validation.')+'</p>';return}
  host.innerHTML=items.map((item,index)=>{
   const store=publicStores[item.storeId]||{};
   const price=Number(item.discountPrice||item.price||0);
   const oldPrice=item.discountPrice&&Number(item.price)>price?'<del>'+money(Number(item.price))+' TND</del> ':'';
   return '<article class="featured-slide"><img class="featured-slide-image" src="'+safeText(item.imageUrl||'')+'" alt="'+safeText(item.productName)+'" loading="'+(index<2?'eager':'lazy')+'"><div class="featured-slide-copy"><span class="featured-pill">✦ À LA UNE</span><h3>'+safeText(item.productName)+'</h3><p>'+safeText(item.storeName||store.store||'')+' · '+safeText(item.storeCity||store.city||'')+'</p><strong>'+oldPrice+money(price)+' TND</strong><button class="primary-action" type="button" data-featured-open="'+index+'">'+(lang==='ar'?'اكتشف المنتج':'Découvrir le produit')+' ↗</button></div></article>';
  }).join('');
  host.querySelectorAll('[data-featured-open]').forEach(button=>button.addEventListener('click',()=>{
   const item=items[Number(button.dataset.featuredOpen)];
   if(storeProducts[item.storeId]?.some(p=>p.id===item.productId))openProduct(item.storeId,item.productId);
   else openStore(item.storeId);
  }));
 }catch(error){console.warn('À LA UNE:',error);host.innerHTML='<p class="featured-empty">'+(lang==='ar'?'تعذر تحميل المنتجات المميزة حالياً.':'Impossible de charger la sélection pour le moment.')+'</p>'}
}

function createMarketplaceProductCard(storeId,p,store,category){
 const product=document.createElement('article');product.className='product-card';product.dataset.name=(p.name+' '+store.store+' '+store.city).toLowerCase();product.dataset.category=category;product.dataset.storeName=storeId;
 product.innerHTML='<div class="product-photo">'+(p.imageUrl?'<img src="'+safeText(p.imageUrl)+'" alt="'+safeText(p.name)+'" style="width:100%;height:100%;object-fit:cover">':'<span class="photo-symbol">✳</span>')+(p.discountPrice?'<span class="product-tag">PROMO</span>':'')+'</div><div class="product-info"><p class="product-place">'+safeText(store.city||'')+' · <button class="text-link" data-store-link="'+safeText(storeId)+'" type="button">'+safeText(store.store)+'</button></p><h3>'+safeText(p.name)+'</h3><div class="product-bottom"><strong>'+(p.discountPrice?'<del>'+money(Number(p.price))+'</del> ':'')+money(Number(p.discountPrice||p.price))+' <small>TND</small></strong><span>'+(p.deliveryAvailable?'Livraison':'Retrait')+'</span></div></div>';
 product.addEventListener('click',e=>{if(e.target.closest('[data-store-link]'))return;openProduct(storeId,p.id,true)});product.querySelector('[data-store-link]').addEventListener('click',e=>{e.stopPropagation();openStore(storeId)});return product;
}
async function renderMarketplace(){
 try{
  const auth=window.DarnaAuth;if(!auth?.listPublicStores)return;
  const stores=await auth.listPublicStores();const productsHost=$('#productGrid'),storesHost=$('#stores');
  productsHost.innerHTML='';storesHost.innerHTML='';
  Object.keys(storeProducts).forEach(k=>delete storeProducts[k]);Object.keys(publicStores).forEach(k=>delete publicStores[k]);
  const storeData=await Promise.all(stores.map(async store=>{const [products,ratings]=await Promise.all([auth.listProducts(store.id),auth.listStoreRatings(store.id).catch(error=>{console.warn('Store ratings:',store.id,error);return []})]);const ratingCount=ratings.length,ratingAverage=ratingCount?ratings.reduce((sum,r)=>sum+Number(r.stars||0),0)/ratingCount:0;return {store,products,ratingCount,ratingAverage}}));
  let displayedProducts=0;const HOME_PRODUCT_LIMIT=30;
  for(const entry of storeData){
   const store=entry.store,category=categoryKey(store.category);publicStores[store.id]=store;storeProducts[store.id]=entry.products.map(p=>({...p,price:Number(p.price),place:store.city||'',category}));
   const card=document.createElement('article');card.className='store-card';card.dataset.storeName=store.id;card.dataset.category=category;card.dataset.store=(store.store+' '+categoryLabel(store.category)+' '+store.city).toLowerCase();
   card.innerHTML='<div class="store-avatar store-four">'+(store.imageUrl?'<img src="'+safeText(store.imageUrl)+'" alt="'+safeText(store.store)+'">':'✳')+'</div><div class="store-details"><h3>'+safeText(store.store)+'</h3><p>'+safeText(categoryLabel(store.category))+'</p><span>'+safeText(governorateLabel(store.city))+'</span><small class="store-card-rating">'+(entry.ratingCount?'★ '+entry.ratingAverage.toFixed(1)+'/5 · '+entry.ratingCount+' '+(lang==='ar'?'تقييم':'avis'):(lang==='ar'?'لا توجد تقييمات':'Pas encore d’avis'))+'</small></div><span class="store-arrow">↗</span>';
   card.addEventListener('click',()=>openStore(store.id));storesHost.appendChild(card);
   for(const p of storeProducts[store.id]){
    if(p.available===false||displayedProducts>=HOME_PRODUCT_LIMIT)continue;
    productsHost.appendChild(createMarketplaceProductCard(store.id,p,store,category));
    const sectionKey=p.discountPrice?'promo':(p.marketplaceSection||'');
    const target=sectionKey==='promo'?'promoProducts':sectionKey==='traiteur'?'traiteurProducts':sectionKey==='fetes'?'fetesProducts':'';
    if(target){const section=document.getElementById(target);if(section)section.appendChild(createMarketplaceProductCard(store.id,p,store,category))}
    displayedProducts++;
   }
  }
  applyMarketplaceFilters();
  $('#emptyState').hidden=productsHost.children.length>0;
  if(!stores.length){storesHost.innerHTML='<p class="empty-state">'+(lang==='ar'?'لا توجد متاجر منشورة بعد.':'Aucune boutique publiée pour le moment.')+'</p>'}
  if(!productsHost.children.length){productsHost.innerHTML='<p class="empty-state">'+(lang==='ar'?'لا توجد منتجات منشورة بعد.':'Aucun produit publié pour le moment.')+'</p>'}
  await renderFeaturedCarousel();
 }catch(error){console.error('Marketplace loading:',error);notice(lang==='ar'?'تعذر تحميل المتاجر حالياً.':'Impossible de charger les boutiques pour le moment.')}
}
window.addEventListener('darna-auth-changed',()=>renderMarketplace());
$$('.store-card').forEach(card=>card.addEventListener('click',()=>openStore(card.dataset.storeName)));
$$('[data-open-store]').forEach(btn=>btn.addEventListener('click',()=>openStore(btn.dataset.openStore)));
$$('.product-card').forEach(card=>{const name=card.dataset.storeName;const title=card.querySelector('h3')?.textContent||'Produit';card.addEventListener('click',e=>{openStore(name)})});


const sellerProfileKey='darna-seller-profile-v2';
let sellerOrdersLiveUnsubscribe=null;
const sellerCopy={
 fr:{space:'ESPACE VENDEUR',create:'Créons votre boutique',intro:'Présentez votre activité aux clients de DARNA MALL.',storeName:'Nom de la boutique',ownerName:'Votre nom',phone:'Téléphone / WhatsApp',category:'Spécialité',city:'Ville / région',description:'Description de la boutique',createBtn:'Créer ma boutique',dashboard:'Tableau de bord',welcome:'Bienvenue',products:'Produits',orders:'Commandes',addProduct:'Ajouter un produit',manageProducts:'Mes produits',storeSettings:'Paramètres boutique',noProducts:'Vous n’avez pas encore ajouté de produits.',productName:'Nom du produit',price:'Prix (TND)',unit:'Unité de vente',piece:'À la pièce',kilo:'Au kilo',availability:'Produit disponible',saveProduct:'Enregistrer le produit',cancel:'Annuler',saved:'Boutique enregistrée sur cet appareil.',productSaved:'Produit ajouté à votre liste.',coming:'Cette rubrique sera activée avec le système de commandes.',empty:'Aucun produit pour le moment',categoryChoose:'Choisir une spécialité',food:'Cuisine & fait maison',craft:'Artisanat',fashion:'Mode & accessoires',local:'Produits locaux',services:'Services & événements',storeType:'Type d’activité',chooseStoreType:'Choisir le type de boutique',classicStore:'Boutique classique',couture:'Couture & retouches',clothingSeller:'Vente de vêtements',specialties:'Spécialités proposées',traiteurSpecialties:'Plats, pâtisseries, buffets, menus et événements',coutureSpecialties:'Confection, retouches, vêtements sur mesure',clothingSpecialties:'Vêtements femme, homme, enfant, accessoires',serviceModes:'Modes de service',serviceModesHint:'Retrait, livraison, sur place…',leadTime:'Délai de préparation',leadTimeHint:'Ex. 24 h, 48 h, sur commande',capacity:'Capacité (personnes), si applicable',productKind:'Type de produit',productDetails:'Détails / composition',serves:'Nombre de personnes',preparationTime:'Délai de préparation',sizes:'Tailles / mesures'},
 ar:{space:'فضاء صاحب المشروع',create:'لننشئ متجرك',intro:'عرّف بنشاطك واعرض منتجاتك لحرفاء دارنا مول.',storeName:'اسم المتجر',ownerName:'اسمك الكامل',phone:'الهاتف / واتساب',category:'اختصاص المشروع',city:'المدينة / الولاية',description:'نبذة عن المتجر',createBtn:'إنشاء متجري',dashboard:'لوحة التحكم',welcome:'مرحباً',products:'المنتجات',orders:'الطلبات',addProduct:'إضافة منتج',manageProducts:'منتجاتي',storeSettings:'إعدادات المتجر',noProducts:'لم تضف أي منتجات بعد.',productName:'اسم المنتج',price:'السعر (د.ت)',unit:'طريقة البيع',piece:'بالحبة',kilo:'بالكيلوغرام',availability:'المنتج متوفر',saveProduct:'حفظ المنتج',cancel:'إلغاء',saved:'تم حفظ بيانات المتجر على هذا الجهاز.',productSaved:'تمت إضافة المنتج إلى قائمتك.',coming:'سيتم تفعيل هذا القسم عند ربط نظام الطلبات.',empty:'لا توجد منتجات حالياً',categoryChoose:'اختر الاختصاص',food:'مأكولات ومنتجات منزلية',craft:'صناعات يدوية',fashion:'أزياء وإكسسوارات',local:'منتجات محلية',services:'خدمات ومناسبات',storeType:'نوع النشاط',chooseStoreType:'اختر نوع المتجر',classicStore:'متجر عادي',couture:'خياطة وتعديلات',clothingSeller:'بيع الملابس',specialties:'الاختصاصات والخدمات',traiteurSpecialties:'أطباق، حلويات، بوفيهات، قوائم وخدمات مناسبات',coutureSpecialties:'تفصيل، تعديلات، ملابس حسب الطلب',clothingSpecialties:'ملابس نساء، رجال، أطفال وإكسسوارات',serviceModes:'طرق تقديم الخدمة',serviceModesHint:'استلام، توصيل، في مكان المناسبة…',leadTime:'مدة التحضير',leadTimeHint:'مثلاً 24 ساعة أو 48 ساعة أو حسب الطلب',capacity:'القدرة الاستيعابية بالأشخاص',productKind:'نوع المنتج',productDetails:'التفاصيل / المكونات',serves:'عدد الأشخاص',preparationTime:'مدة التحضير',sizes:'المقاسات / الأحجام'}
};
const sellerText=()=>sellerCopy[lang]||sellerCopy.fr;
const readSellerProfile=(uid=window.DarnaAuth?.getUser()?.uid)=>{if(!uid)return null;try{return JSON.parse(localStorage.getItem(sellerProfileKey+':'+uid)||'null')}catch(e){return null}};

const safeText=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function openSellerSpace(){requireLogin(openSellerSpaceAuthenticated)}
async function openSellerSpaceAuthenticated(){
 if(sellerOrdersLiveUnsubscribe){sellerOrdersLiveUnsubscribe();sellerOrdersLiveUnsubscribe=null}
 sellerSubView=false;const t=sellerText();let profile;
 showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+(lang==='ar'?'جاري فتح متجرك…':'Ouverture de votre boutique…')+'</h2><p class="view-subtitle">'+(lang==='ar'?'نحمّل بيانات متجرك ومنتجاتك.':'Chargement de votre boutique et de vos produits.')+'</p><div class="seller-loading"><span></span></div>');
 try{profile=await Promise.race([window.DarnaAuth.getMyStore(),new Promise((_,reject)=>setTimeout(()=>reject(new Error("انتهت مهلة الاتصال بقاعدة البيانات. تحقق من الإنترنت ثم أعد المحاولة.")),12000))])}catch(error){showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+(lang==='ar'?'لم نتمكن من فتح المتجر':'Impossible d’ouvrir la boutique')+'</h2><p class="view-subtitle">'+safeText(error.message||(lang==='ar'?'خطأ في قاعدة البيانات':'Erreur Firestore'))+'</p><button class="primary-action" id="sellerRetry" type="button">'+(lang==='ar'?'إعادة المحاولة':'Réessayer')+'</button>');$('#sellerRetry').addEventListener('click',openSellerSpaceAuthenticated);return}
 if(profile){const uid=window.DarnaAuth.getUser()?.uid;if(uid)localStorage.setItem(sellerProfileKey+':'+uid,JSON.stringify(profile))}
 if(!profile){
  let customerProfile={};try{customerProfile=await Promise.race([window.DarnaAuth.getUserProfile(),new Promise((_,reject)=>setTimeout(()=>reject(new Error('profile-timeout')),4000))])||{}}catch(error){console.warn('DARNA seller setup profile prefill:',error)}
  showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+t.create+'</h2><p class="view-subtitle">'+t.intro+'</p><form id="sellerSetupForm" class="seller-form"><label>'+t.storeName+'<input name="store" required maxlength="50"></label><label>'+t.ownerName+'<input name="owner" required maxlength="60"></label><label>'+t.phone+'<input name="phone" required inputmode="tel" maxlength="25" value="'+safeText(customerProfile.phone||'')+'" placeholder="+216"></label><label>'+t.storeType+'<select name="storeType" id="sellerStoreType" required><option value="">'+t.chooseStoreType+'</option><option value="classic">'+t.classicStore+'</option><option value="traiteur">TRAITEUR</option><option value="couture">'+t.couture+'</option><option value="clothing">'+t.clothingSeller+'</option></select></label><div id="classicCategoryField"><label>'+t.category+'<select name="category"><option value="">'+t.categoryChoose+'</option><option value="food">'+t.food+'</option><option value="craft">'+t.craft+'</option><option value="fashion">'+t.fashion+'</option><option value="local">'+t.local+'</option><option value="services">'+t.services+'</option></select></label></div><div id="specializedStoreFields" hidden><label id="specialtyLabel">'+t.specialties+'<textarea name="specialties" rows="3" maxlength="500"></textarea></label><label>'+t.serviceModes+'<input name="serviceModes" maxlength="180" placeholder="'+t.serviceModesHint+'"></label><label>'+t.leadTime+'<input name="leadTime" maxlength="80" placeholder="'+t.leadTimeHint+'"></label><label id="capacityField">'+t.capacity+'<input name="capacity" type="number" min="1" max="5000"></label></div><label>'+t.city+'<select name="city" required>'+governorateOptions()+'</select></label><label>'+t.description+'<textarea name="description" rows="3" maxlength="240"></textarea></label><button class="primary-action" type="submit">'+t.createBtn+'</button></form>');
  const setupForm=$('#sellerSetupForm'),typeSelect=$('#sellerStoreType'),classicField=$('#classicCategoryField'),specialFields=$('#specializedStoreFields'),specialtyLabel=$('#specialtyLabel'),capacityField=$('#capacityField');
  const updateStoreTypeFields=()=>{const type=typeSelect.value,isClassic=type==='classic',isTraiteur=type==='traiteur';classicField.hidden=!isClassic;specialFields.hidden=isClassic;setupForm.querySelector('[name="category"]').required=isClassic;specialtyLabel.firstChild.textContent=isTraiteur?t.traiteurSpecialties:type==='couture'?t.coutureSpecialties:type==='clothing'?t.clothingSpecialties:t.specialties;capacityField.hidden=!isTraiteur;};
  typeSelect.addEventListener('change',updateStoreTypeFields);updateStoreTypeFields();
  setupForm.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(setupForm),storeType=d.get('storeType');if(!storeType)return;const category=storeType==='traiteur'?'food':storeType==='couture'?'services':storeType==='clothing'?'fashion':d.get('category');const p={store:d.get('store').trim(),owner:d.get('owner').trim(),phone:d.get('phone').trim(),storeType,category,city:d.get('city').trim(),description:d.get('description').trim(),specialties:String(d.get('specialties')||'').trim(),serviceModes:String(d.get('serviceModes')||'').trim(),leadTime:String(d.get('leadTime')||'').trim(),capacity:storeType==='traiteur'&&d.get('capacity')?Number(d.get('capacity')):null};try{await window.DarnaAuth.saveStore(p);localStorage.setItem(sellerProfileKey+':'+window.DarnaAuth.getUser().uid,JSON.stringify(p));notice(lang==='ar'?'تم إنشاء متجرك ونشره.':'Votre boutique a été créée et publiée.');renderMarketplace();openSellerSpaceAuthenticated()}catch(error){notice((lang==='ar'?'تعذر حفظ المتجر: ':'Impossible d’enregistrer : ')+(error.message||''))}});
  return;
 }
 const storeId=profile.id||window.DarnaAuth.getUser()?.uid;if(!storeId){notice(lang==='ar'?'الحساب غير معروف':'Compte non identifié');return}
 let products=[],featuredRequests=[],storeOrders=[];
 try{products=await window.DarnaAuth.listProducts(storeId)}catch(error){console.error('DARNA products load failed:',error);showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+(lang==='ar'?'تعذر تحميل المنتجات':'Impossible de charger les produits')+'</h2><p class="view-subtitle">'+safeText(error.code||error.message||'Firestore')+'</p><button class="primary-action" id="sellerRetry" type="button">'+(lang==='ar'?'إعادة المحاولة':'Réessayer')+'</button>');$('#sellerRetry').addEventListener('click',openSellerSpaceAuthenticated);return}
 try{featuredRequests=await window.DarnaAuth.listMyFeaturedRequests()}catch(error){console.warn('DARNA featured requests unavailable; product management remains enabled:',error)}
 try{storeOrders=await window.DarnaAuth.listStoreOrders(storeId)}catch(error){console.warn('DARNA seller orders unavailable; product management remains enabled:',error)}
 const pendingOrders=storeOrders.filter(order=>order.status==='pending').length;
 const featuredByProduct=new Map();featuredRequests.forEach(r=>{if(!featuredByProduct.has(r.productId))featuredByProduct.set(r.productId,r)});
 
 showSellerView('<div class="seller-workspace"><aside class="seller-sidebar"><div class="seller-brand"><b>D</b><span>DARNA<small>SELLER STUDIO</small></span></div><div class="seller-side-store"><strong>'+safeText(profile.store)+'</strong><small>'+safeText(governorateLabel(profile.city))+'</small></div><nav class="seller-workspace-nav"><button class="active" type="button">⌂ '+(lang==='ar'?'الرئيسية':'Accueil')+'</button><button type="button" id="sellerNavProducts">▦ '+t.products+'</button><button type="button" id="sellerNavOrders">▤ '+(lang==='ar'?'الطلبات':'Commandes')+' <b>'+pendingOrders+'</b></button><button type="button" id="sellerNavInbox">✉ '+(lang==='ar'?'الرسائل':'Messages')+'</button><button type="button" id="sellerNavLive">◉ DARNA LIVE</button></nav><button class="seller-sidebar-settings" id="sellerSettings">⚙ '+t.storeSettings+'</button></aside><main class="seller-workspace-main"><header class="seller-workspace-top"><div><p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+safeText(profile.store)+'</h2><p class="view-subtitle">'+t.welcome+' '+safeText(profile.owner)+' · '+safeText(governorateLabel(profile.city))+'</p></div><button class="seller-add-top" id="sellerAddProduct" type="button">＋ '+t.addProduct+'</button></header><section class="seller-welcome-card"><small>SELLER STUDIO</small><h3>'+(lang==='ar'?'كل متجرك في مكان واحد':'Tout votre commerce, au même endroit')+'</h3><p>'+(lang==='ar'?'أدر منتجاتك وطلباتك وتواصل مع زبائنك بسهولة.':'Gérez vos produits, commandes et échanges avec vos clients.')+'</p></section><section class="seller-metrics"><article><span>'+t.products+'</span><strong>'+products.length+'</strong></article><article><span>'+(lang==='ar'?'طلبات معلّقة':'Commandes en attente')+'</span><strong>'+pendingOrders+'</strong></article><article><span>'+(lang==='ar'?'حالة المتجر':'Statut')+'</span><strong class="seller-status-value">'+(profile.published===false?(lang==='ar'?'مخفي':'Masqué'):(lang==='ar'?'منشور':'En ligne'))+'</strong></article></section><section class="seller-quick-actions"><button id="sellerQuickOrders" type="button"><strong>▤ '+(lang==='ar'?'إدارة الطلبات':'Gérer les commandes')+'</strong><small>'+(lang==='ar'?'متابعة طلبات الزبائن':'Suivre les commandes')+'</small></button><button id="sellerQuickMessages" type="button"><strong>✉ '+(lang==='ar'?'رسائل الزبائن':'Messages clients')+'</strong><small>'+(lang==='ar'?'التواصل مع زبائنك':'Échanger avec vos clients')+'</small></button><button id="sellerQuickSettings" type="button"><strong>⚙ '+(lang==='ar'?'إعدادات المتجر':'Paramètres boutique')+'</strong><small>'+(lang==='ar'?'تحديث معلومات متجرك':'Modifier vos informations')+'</small></button></section><section id="sellerProductsSection" class="seller-products-section"><div class="seller-products-head"><h3>'+t.manageProducts+'</h3><button class="secondary-action" id="sellerAddProductSecondary" type="button">＋ '+t.addProduct+'</button></div><div id="sellerProductList" class="seller-product-list">'+(products.length?products.map(p=>sellerProductRow(p,t,featuredByProduct.get(p.id))).join(''):'<p class="empty-state">'+t.noProducts+'</p>')+'</div></section></main></div>');
 const goOrders=()=>openOrdersPage('seller'),goMessages=()=>openChatPage(),goSettings=()=>openSellerSettings(profile);
 $('#sellerAddProduct').addEventListener('click',()=>openSellerProductForm());
 $('#sellerAddProductSecondary').addEventListener('click',()=>openSellerProductForm());
 $('#sellerSettings').addEventListener('click',goSettings);
 $('#sellerQuickSettings').addEventListener('click',goSettings);
 $('#sellerQuickOrders').addEventListener('click',goOrders);
 $('#sellerNavOrders').addEventListener('click',goOrders);
 $('#sellerQuickMessages').addEventListener('click',goMessages);
 $('#sellerNavInbox').addEventListener('click',goMessages);
 $('#sellerNavProducts').addEventListener('click',()=>$('#sellerProductsSection').scrollIntoView({behavior:'smooth'}));
 $('#sellerNavLive').addEventListener('click',()=>window.DarnaLive?.openPage?window.DarnaLive.openPage():notice(lang==='ar'?'خدمة البث غير جاهزة.':'DARNA LIVE indisponible.'));

  try{
   await window.DarnaAuth.sendSupportMessage(text,"user");
   let state=await window.DarnaAuth.getSupportChatState();
   if(state.aiMode==="human")return;
   const context=supportHistory.slice(-10).map(m=>({role:m.senderRole==="assistant"||m.senderRole==="admin"?"assistant":"user",content:m.text}));
   if(!context.length||context[context.length-1].role!=="user"||context[context.length-1].content!==text)context.push({role:"user",content:text});
   const appContext={page:document.querySelector("#viewTitle")?.textContent||"",live:window.DarnaLive?.getSupportContext?.()||null};
   const result=await window.DarnaAuth.askSupportAI(context,role,appContext);
   state=await window.DarnaAuth.getSupportChatState();
   if(state.aiMode==="human")return;
   await window.DarnaAuth.sendSupportMessage(result.reply,"assistant",{escalationRequested:result.escalate===true,category:result.category,summary:result.summary,priority:result.priority});
  }catch(error){
   console.error("DARNA AI support:",error);
   let humanMode=false;try{humanMode=(await window.DarnaAuth.getSupportChatState()).aiMode==="human"}catch(e){}
   if(!humanMode){try{await window.DarnaAuth.sendSupportMessage(lang==="ar"?"أعتذر، المساعد غير متاح مؤقتاً. حاول مرة أخرى بعد قليل.":"Désolé, l’assistant est temporairement indisponible. Réessayez dans un instant.","assistant")}catch(e){}notice(lang==="ar"?"تعذر الاتصال بالمساعد الذكي حالياً.":"Le service DARNA AI est momentanément indisponible.")}
  }finally{supportBusy=false;sendButton.disabled=false;input.disabled=false;input.value="";input.focus()}
 }
 supportUnsubscribe=window.DarnaAuth.listenSupportMessages(user.uid,renderSupportMessages,error=>notice(error.message||"Support error"));
 supportStateUnsubscribe=window.DarnaAuth.listenSupportChatState(user.uid,state=>{const label=$("#supportModeStatus");if(label)label.textContent=state.aiMode==="human"?(lang==="ar"?"الإدارة تتولى المحادثة · الذكاء متوقف":"Un agent vous répond · DARNA AI en pause"):(lang==="ar"?"المساعد الذكي متاح":"Assistant intelligent disponible")},error=>console.warn("Support state:",error));
 form.addEventListener("submit",e=>{e.preventDefault();const text=input.value;input.value="";submitSupportText(text)});
 const close=$("#viewClose");if(close)close.addEventListener("click",()=>{if(supportUnsubscribe)supportUnsubscribe();if(supportStateUnsubscribe)supportStateUnsubscribe()},{once:true});
}
const drawer=$('#sideDrawer'),drawerBackdrop=$('#drawerBackdrop');
let drawerScrollY=0;
function openDrawer(){
  if(drawer.classList.contains('open'))return;
  drawerScrollY=window.scrollY||window.pageYOffset||0;
  document.body.style.position='fixed';
  document.body.style.top='-'+drawerScrollY+'px';
  document.body.style.left='0';
  document.body.style.right='0';
  document.body.style.width='100%';
  document.body.style.overflow='hidden';
  drawerBackdrop.hidden=false;
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden','false');
  $('#menuBtn').setAttribute('aria-expanded','true');
}
function closeDrawer(){
  if(!drawer.classList.contains('open'))return;
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden','true');
  drawerBackdrop.hidden=true;
  $('#menuBtn').setAttribute('aria-expanded','false');
  document.body.style.position='';
  document.body.style.top='';
  document.body.style.left='';
  document.body.style.right='';
  document.body.style.width='';
  document.body.style.overflow='';
  window.scrollTo(0,drawerScrollY);
}
$('#menuBtn').addEventListener('click',openDrawer);
$('#accountQuickBtn').addEventListener('click',()=>requireLogin(openAccountPage));
$('#awardsQuickBtn').addEventListener('click',()=>notice(lang==='ar'?'DARNA AWARDS: المساحة قيد التجهيز.':'DARNA AWARDS : espace en préparation.'));
function openDarnaLivePage(){if(window.DarnaLive?.openPage){window.DarnaLive.openPage().catch(error=>console.error('DARNA LIVE:',error));return}notice(lang==='ar'?'خدمة البث لم تكتمل بعد. أعد تحميل التطبيق.':'Le service Live est en cours de chargement. Réessayez.');}
$('#liveNav').addEventListener('click',openDarnaLivePage);
$('#loyaltyNav').addEventListener('click',()=>notice(lang==='ar'?'DARNA FIDÉLITÉ: المساحة قيد التجهيز.':'DARNA FIDÉLITÉ : espace en préparation.'));
$('#drawerClose').addEventListener('click',closeDrawer);drawerBackdrop.addEventListener('click',closeDrawer);
$('#drawerLogout').addEventListener('click',async()=>{const auth=window.DarnaAuth;if(!auth?.getUser()){closeDrawer();requireLogin(openAccountPage);return}const button=$('#drawerLogout');button.disabled=true;try{await auth.signOut();closeDrawer();notice(lang==='ar'?'تم تسجيل الخروج':'Vous êtes déconnecté.')}catch(error){notice((lang==='ar'?'تعذر تسجيل الخروج: ':'Impossible de se déconnecter : ')+(error.message||''))}finally{button.disabled=false}});
const darkKey='darna-dark-mode';
function setDark(on){document.body.classList.toggle('dark-mode',on);localStorage.setItem(darkKey,on?'1':'0');$('#themeState').textContent=on?'ON':'OFF';document.querySelector('meta[name="theme-color"]').content=on?'#101a17':'#123d32'}
setDark(localStorage.getItem(darkKey)==='1');
$('#drawerTheme').addEventListener('click',()=>setDark(!document.body.classList.contains('dark-mode')));
const prefKey='darna-notification-preferences';
function getNotificationPrefs(){try{return JSON.parse(localStorage.getItem(prefKey)||'{"orders":true,"messages":true,"offers":false}')}catch(e){return {orders:true,messages:true,offers:false}}}
async function saveNotificationPrefs(){const p={orders:$('#notifOrders').checked,messages:$('#notifMessages').checked,offers:$('#notifOffers').checked};localStorage.setItem(prefKey,JSON.stringify(p));try{await window.DarnaAuth?.syncPushPreferences(p);notice(translations[lang].settingsSaved)}catch(error){notice((lang==='ar'?'تعذر تحديث تفضيلات الإشعارات: ':'Impossible de synchroniser les préférences : ')+(error.message||''))}}
function page(title,body){closeDrawer();showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+title+'</h2>'+body)}
$$('[data-page]').forEach(btn=>btn.addEventListener('click',()=>{
 const p=btn.dataset.page,t=translations[lang];
 if(p==='account'){closeDrawer();requireLogin(openAccountPage);return}
 if(p==='orders'){closeDrawer();requireLogin(()=>openOrdersPage('customer'));return}
 if(p==='shop'){closeDrawer();openSellerSpace();return}
 if(p==='chat'){closeDrawer();requireLogin(openChatPage);return}
 if(p==='support'){closeDrawer();requireLogin(openSupportCenter)}
 if(p==='about')page(t.about,'<div class="about-brand"><img src="./Logodanrnamall.png" alt="DARNA MALL"><h3>'+t.aboutTagline+'</h3><p>'+t.aboutText+'</p><span>'+t.version+' 1.0 · Tunisia</span></div>');
 if(p==='privacy')page(t.privacy,lang==='ar'?'<div class="legal-copy"><p><strong>آخر تحديث: ديسمبر 2026</strong></p><p>تحترم دارنا مول خصوصيتك. تجمع المنصة المعلومات التي تقدمها عند استخدام الحساب أو إتمام الطلبات، ومنها الاسم ورقم الهاتف والعنوان، إضافة إلى معلومات حساب Google الأساسية مثل البريد الإلكتروني والاسم وصورة الحساب.</p><p>نستخدم هذه البيانات لتسجيل الدخول، وإدارة المتاجر والطلبات والمحادثات، والتواصل بشأن الطلبات، وتحسين الخدمة وحمايتها.</p><p>تُحفظ بيانات الحساب والمتاجر والطلبات والمحادثات في Firebase. وقد تُرفع صور المنتجات إلى Cloudinary. لا نطلب بيانات الدفع البنكي داخل التطبيق حالياً.</p><p>تُشارك بيانات الطلب الضرورية، مثل الاسم والهاتف والعنوان وملاحظات الطلب، مع صاحب المتجر المعني لتنفيذ الطلب. ولا ينبغي أن تكون بيانات الاتصال الخاصة بصاحب المتجر متاحة للعامة.</p><p>يمكنك طلب تصحيح بياناتك أو حذف حسابك عبر التواصل مع فريق المنصة. قد نحتفظ ببعض سجلات الطلبات أو البلاغات عند الحاجة التشغيلية أو القانونية.</p></div>':'<div class="legal-copy"><p><strong>Dernière mise à jour : décembre 2026</strong></p><p>DARNA MALL respecte votre vie privée. La plateforme traite les informations que vous fournissez lors de l’utilisation du compte ou d’une commande : nom, numéro de téléphone et adresse, ainsi que les informations de base du compte Google (nom, adresse e-mail et photo de profil).</p><p>Ces données servent à l’authentification, à la gestion des boutiques, commandes et conversations, au suivi des commandes et à la sécurité du service.</p><p>Les données de compte, boutiques, commandes et conversations sont stockées dans Firebase. Les images de produits peuvent être hébergées sur Cloudinary. L’application ne demande actuellement aucune donnée de carte bancaire.</p><p>Les informations nécessaires à une commande, notamment le nom, le téléphone, l’adresse et la note, sont communiquées au vendeur concerné afin de traiter cette commande. Les coordonnées privées du vendeur ne doivent pas être publiques.</p><p>Vous pouvez demander la rectification de vos données ou la suppression de votre compte en contactant l’équipe de la plateforme. Certaines données de commande ou de signalement peuvent être conservées pour des raisons opérationnelles ou légales.</p></div>');
 if(p==='contact')page(t.contact,'<div class="settings-info"><p>'+(lang==='ar'?'للتواصل مع فريق DARNA MALL، استخدم مركز الدعم الفني من القائمة.':'Pour contacter l’équipe DARNA MALL, utilisez le centre de support technique depuis le menu.')+'</p></div>');
 if(p==='terms')page(t.terms,lang==='ar'?'<div class="legal-copy"><p><strong>آخر تحديث: ديسمبر 2026</strong></p><p>دارنا مول منصة لعرض المتاجر والمنتجات التونسية وربط الزبائن بأصحاب المشاريع. تصفح المتاجر متاح للجميع، بينما تتطلب الطلبات والدردشة وإدارة المتجر تسجيل الدخول.</p><p>يتحمل صاحب المتجر مسؤولية دقة الأسعار والوصف والصور والتوفر ومعلومات التوصيل، ومسؤولية تنفيذ الطلبات والالتزام بالقوانين المعمول بها.</p><p>على الزبون تقديم معلومات اتصال وعنوان صحيحة عند الطلب. يتم الاتفاق على تفاصيل التسليم والدفع عند الاستلام مباشرة مع المتجر.</p><p>يُمنع نشر محتوى مضلل أو غير قانوني أو انتهاك حقوق الآخرين. يمكن الإبلاغ عن المتاجر المخالفة، وقد تتخذ المنصة إجراءات مراجعة أو تقييد عند الضرورة.</p><p>قد تتغير ميزات المنصة أو تتوقف مؤقتاً لأعمال الصيانة. استخدامك للخدمة يعني موافقتك على هذه الشروط.</p></div>':'<div class="legal-copy"><p><strong>Dernière mise à jour : décembre 2026</strong></p><p>DARNA MALL est une plateforme de découverte des boutiques et produits tunisiens. La navigation est publique ; les commandes, conversations et outils vendeur nécessitent une connexion.</p><p>Chaque vendeur est responsable de l’exactitude des prix, descriptions, photos, disponibilités et conditions de livraison, ainsi que du traitement des commandes et du respect des lois applicables.</p><p>Le client doit fournir des coordonnées et une adresse exactes. Les modalités de livraison et le paiement à la réception sont convenus directement avec la boutique.</p><p>Il est interdit de publier des contenus trompeurs, illégaux ou portant atteinte aux droits d’autrui. Les utilisateurs peuvent signaler une boutique ; la plateforme peut examiner les signalements et prendre des mesures appropriées.</p><p>Les fonctionnalités peuvent évoluer ou être temporairement indisponibles pour maintenance. L’utilisation du service implique l’acceptation de ces conditions.</p></div>');
 if(p==='contact')page(t.contact,lang==='ar'?'<div class="legal-copy"><p>للاستفسار عن طلب، افتح صفحة المتجر واستخدم زر الدردشة للتواصل مباشرة مع صاحبه.</p><p>للإبلاغ عن متجر، استخدم زر «الإبلاغ عن المتجر» داخل صفحة المتجر.</p><p>للمساعدة التقنية أو مشكلة في الحساب، استخدم نموذج الدعم داخل التطبيق. سيتم تفعيل قناة الدعم المباشر لاحقاً.</p></div>':'<div class="legal-copy"><p>Pour une question concernant une commande, ouvrez la boutique concernée et utilisez le bouton Chat pour contacter directement le vendeur.</p><p>Pour signaler une boutique, utilisez le bouton « Signaler la boutique » depuis sa page.</p><p>Pour une difficulté technique ou liée à votre compte, utilisez l’espace d’assistance dans l’application. Un canal de support direct sera ajouté ultérieurement.</p></div>');
 if(p==='settings')page(t.appSettings,'<div class="settings-list"><div class="setting-row"><span>'+t.languageSetting+'</span><button id="settingsLang" class="secondary-action" type="button">'+(lang==='fr'?'Français':'العربية')+'</button></div><div class="setting-row"><span>'+t.darkMode+'</span><button id="settingsTheme" class="secondary-action" type="button">'+(document.body.classList.contains('dark-mode')?'ON':'OFF')+'</button></div></div>');
 if(p==='notifications'){const n=getNotificationPrefs();const permission=('Notification'in window)?Notification.permission:'unsupported';const permissionText=permission==='granted'?(lang==='ar'?'إشعارات الهاتف مفعّلة':'Notifications du téléphone activées'):permission==='denied'?(lang==='ar'?'الإشعارات محظورة من إعدادات المتصفح':'Notifications bloquées dans le navigateur'):permission==='unsupported'?(lang==='ar'?'هذا المتصفح لا يدعم الإشعارات':'Navigateur non compatible'):(lang==='ar'?'لم يتم تفعيل إشعارات الهاتف بعد':'Notifications du téléphone non activées');page(t.notificationSettings,'<div class="settings-info"><strong id="pushStatus">'+permissionText+'</strong><p>'+(lang==='ar'?'فعّل الإشعارات لتصلك التنبيهات حتى عندما يكون التطبيق مغلقاً، على الأجهزة والمتصفحات المدعومة.':'Activez les notifications pour recevoir des alertes même lorsque l’application est fermée, sur les appareils et navigateurs compatibles.')+'</p></div><p id="pushFeedback" class="settings-hint" role="status" aria-live="polite"></p><button id="enablePhoneNotifications" class="primary-action" type="button">'+(lang==='ar'?'تفعيل إشعارات الهاتف':'Activer les notifications du téléphone')+'</button><div class="settings-list"><label class="setting-row"><span>'+t.notifOrders+'</span><input id="notifOrders" type="checkbox" '+(n.orders?'checked':'')+'></label><label class="setting-row"><span>'+t.notifMessages+'</span><input id="notifMessages" type="checkbox" '+(n.messages?'checked':'')+'></label><label class="setting-row"><span>'+t.notifOffers+'</span><input id="notifOffers" type="checkbox" '+(n.offers?'checked':'')+'></label></div><button id="saveNotifPrefs" class="primary-action" type="button">'+t.save+'</button><p class="settings-hint">'+(lang==='ar'?'يجب السماح بالإشعارات من المتصفح. لا نطلب الإذن إلا عند ضغطك على زر التفعيل.':'L’autorisation du navigateur est nécessaire. Elle n’est demandée qu’après votre clic.')+'</p>');$('#enablePhoneNotifications').addEventListener('click',async()=>{const b=$('#enablePhoneNotifications'),feedback=$('#pushFeedback');b.disabled=true;feedback.textContent=lang==='ar'?'جارٍ تهيئة الإشعارات وتسجيل هذا الجهاز…':'Préparation des notifications et enregistrement de cet appareil…';try{if(!window.DarnaAuth||typeof window.DarnaAuth.enablePush!=='function')throw new Error('firebase-auth-not-ready');if(!('serviceWorker'in navigator))throw new Error('service-worker-not-supported');const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(new Error('service-worker-timeout')),12000))]);await window.DarnaAuth.enablePush(reg,getNotificationPrefs());$('#pushStatus').textContent=lang==='ar'?'تم تسجيل هذا الجهاز للإشعارات':'Cet appareil est enregistré pour les notifications';feedback.textContent=lang==='ar'?'نجح التسجيل. سنرسل إشعاراً عند حدوث طلب أو رسالة جديدة.':'Enregistrement réussi. Vous recevrez une alerte lors d’une nouvelle commande ou d’un message.';notice(lang==='ar'?'تم تفعيل إشعارات الهاتف.':'Notifications activées.')}catch(error){console.error('DARNA push activation failed:',error);const messages={'auth-required':lang==='ar'?'انتهت جلسة تسجيل الدخول. أعد تسجيل الدخول ثم حاول مجدداً.':'Session expirée. Reconnectez-vous puis réessayez.','push-not-supported':lang==='ar'?'هذا المتصفح لا يدعم خدمة الإشعارات المطلوبة.':'Ce navigateur ne prend pas en charge les notifications push.','notification-permission-denied':lang==='ar'?'لم يتم السماح بالإشعارات من المتصفح.':'Autorisation des notifications refusée.','notification-permission-not-granted':lang==='ar'?'إذن الإشعارات غير مفعّل.':'Permission de notification non accordée.','firebase-auth-not-ready':lang==='ar'?'خدمة تسجيل الدخول لم تجهز بعد. أعد تحميل التطبيق.':'Le service de connexion n’est pas prêt. Rechargez l’application.','service-worker-not-supported':lang==='ar'?'المتصفح لا يدعم تشغيل الإشعارات في الخلفية.':'Service Worker non pris en charge.','service-worker-timeout':lang==='ar'?'تأخر تشغيل خدمة التطبيق. أعد تحميل الصفحة وحاول مجدداً.':'Le service de l’application tarde à démarrer. Rechargez la page.'};feedback.textContent=messages[error.message]||(lang==='ar'?'فشل التسجيل: ':'Échec de l’enregistrement : ')+(error.message||'unknown-error');}finally{b.disabled=false}});$('#saveNotifPrefs').addEventListener('click',saveNotificationPrefs)}
 if(p==='settings'){$('#settingsLang').addEventListener('click',()=>{lang=lang==='fr'?'ar':'fr';localStorage.setItem('darna-lang',lang);applyLanguage();notice(translations[lang].settingsSaved);closeView()});$('#settingsTheme').addEventListener('click',()=>{setDark(!document.body.classList.contains('dark-mode'));$('#settingsTheme').textContent=document.body.classList.contains('dark-mode')?'ON':'OFF'})}
}));

renderMarketplace();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
})();