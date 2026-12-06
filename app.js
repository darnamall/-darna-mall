(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const translations={
fr:{tagline:'Le marché près de vous',eyebrow:'BIENVENUE CHEZ VOUS',headline:'Tout ce que vous aimez,<br><em>près de chez vous.</em>',subhead:'Découvrez les boutiques et les créations tunisiennes.',explore:'EXPLORER',categories:'Catégories',seeAll:'Tout voir',all:'Tout',food:'Fait maison',craft:'Artisanat',fashion:'Mode',local:'Produits locaux',picked:'SÉLECTION DARNA',featured:'À découvrir',newest:'Les nouveautés ↓',homemade:'Fait maison',handmade:'Artisanal',pottery:'Vase en céramique',bag:'Sac tissé à la main',localTag:'Du terroir',olive:'Huile d’olive artisanale',sellerEyebrow:'VOUS AVEZ UN PROJET ?',sellerTitle:'Votre boutique mérite<br>sa place ici.',sellerCopy:'Présentez vos produits et trouvez vos clients.',openShop:'Ouvrir ma boutique',home:'Accueil',browse:'Explorer',chat:'Chat',myShop:'Ma boutique',account:'Compte',footer:'Le marché près de vous',localCreators:'CRÉATEURS TUNISIENS',storesTitle:'Boutiques à découvrir',storeFood:'Pâtisserie & fait maison',storeCraft:'Céramique artisanale',storeFashion:'Tissage & accessoires',search:'Rechercher un produit ou une boutique…',empty:'Aucun résultat pour cette recherche.',notice:'Cette fonctionnalité sera disponible bientôt.',support:'Support technique',about:'À propos de l’application',appSettings:'Paramètres de l’application',notificationSettings:'Paramètres des notifications',darkMode:'Mode sombre',languageSetting:'Langue',version:'Version',supportText:'Une question ou un problème ? Notre équipe support pourra vous aider.',supportPending:'Le canal de support sera bientôt disponible.',aboutText:'DARNA MALL rapproche les clients des boutiques, créateurs et petits projets tunisiens.',aboutTagline:'Votre boutique, dans votre poche.',notifOrders:'Mises à jour des commandes',notifMessages:'Nouveaux messages',notifOffers:'Offres et nouveautés',save:'Enregistrer',settingsSaved:'Préférences enregistrées.'},
ar:{tagline:'السوق قريب منك',eyebrow:'مرحباً بك في دارك',headline:'كل ما تحب،<br><em>قريب منك.</em>',subhead:'اكتشف المتاجر والمنتجات التونسية.',explore:'اكتشف',categories:'الأقسام',seeAll:'عرض الكل',all:'الكل',food:'مأكولات منزلية',craft:'صناعات يدوية',fashion:'أزياء',local:'منتجات محلية',picked:'اختيارات دارنا',featured:'اكتشف منتجاتنا',newest:'الأحدث ↓',homemade:'صنع منزلي',handmade:'صناعة يدوية',pottery:'مزهرية خزفية',bag:'حقيبة منسوجة يدوياً',localTag:'من خيراتنا',olive:'زيت زيتون حرفي',sellerEyebrow:'عندك مشروع؟',sellerTitle:'متجرك يستحق<br>مكانه هنا.',sellerCopy:'اعرض منتجاتك واعثر على حرفائك.',openShop:'افتح متجري',home:'الرئيسية',browse:'اكتشف',chat:'الدردشة',myShop:'متجري',account:'حسابي',footer:'السوق قريب منك',localCreators:'صنّاع تونسيون',storesTitle:'متاجر تستحق الاكتشاف',storeFood:'حلويات ومنتجات منزلية',storeCraft:'خزف وصناعات يدوية',storeFashion:'نسيج وإكسسوارات',search:'ابحث عن منتج أو متجر…',empty:'لا توجد نتائج لهذا البحث.',notice:'هذه الميزة ستكون متاحة قريباً.',support:'الدعم الفني',about:'حول التطبيق',appSettings:'إعدادات التطبيق',notificationSettings:'إعدادات الإشعارات',darkMode:'الوضع الداكن',languageSetting:'اللغة',version:'الإصدار',supportText:'هل لديك سؤال أو تواجه مشكلة؟ فريق الدعم سيساعدك.',supportPending:'قناة الدعم الفني ستكون متاحة قريباً.',aboutText:'دارنا مول يقرّب الحرفاء من المتاجر والصنّاع وأصحاب المشاريع التونسية.',aboutTagline:'متجرك في جيبك.',notifOrders:'تحديثات الطلبات',notifMessages:'الرسائل الجديدة',notifOffers:'العروض والمنتجات الجديدة',save:'حفظ',settingsSaved:'تم حفظ الإعدادات.'}
};
let lang=localStorage.getItem('darna-lang')||'fr';
function applyLanguage(){const t=translations[lang];document.documentElement.lang=lang;document.body.classList.toggle('rtl',lang==='ar');$$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(t[k])el.innerHTML=t[k]});$$('[data-placeholder]').forEach(el=>el.placeholder=t[el.dataset.placeholder]||'');$('#splash-tagline').textContent=t.tagline}
applyLanguage();
let pendingProtectedAction=null;
function requireLogin(action){const auth=window.DarnaAuth;if(!auth){notice(lang==='ar'?'جاري تجهيز تسجيل الدخول، حاول بعد لحظة.':'Connexion en cours, réessayez dans un instant.');return}auth.ready.then(user=>{if(user){action();return}pendingProtectedAction=action;showView('<p class="eyebrow">DARNA MALL · COMPTE</p><h2 id="viewTitle">'+(lang==='ar'?'تسجيل الدخول':'Connexion')+'</h2><p class="view-subtitle">'+(lang==='ar'?'سجّل الدخول بحساب Google للمتابعة.':'Connectez-vous avec Google pour continuer.')+'</p><button class="primary-action" id="googleSignIn" type="button">'+(lang==='ar'?'المتابعة باستخدام Google':'Continuer avec Google')+'</button><p class="settings-hint">'+(lang==='ar'?'يمكنك التصفح دون تسجيل الدخول.':'Vous pouvez parcourir le site sans vous connecter.')+'</p>');$('#googleSignIn').addEventListener('click',async()=>{const b=$('#googleSignIn');b.disabled=true;try{await auth.signIn()}catch(e){notice(e.message||'Google sign-in failed');b.disabled=false}})})}
window.addEventListener('darna-auth-changed',e=>{if(e.detail?.user&&pendingProtectedAction){const action=pendingProtectedAction;pendingProtectedAction=null;closeView();action()}});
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

$('#searchInput').addEventListener('input',e=>{const q=e.target.value.trim().toLocaleLowerCase();let count=0;$$('.product-card').forEach(card=>{const show=card.dataset.name.toLocaleLowerCase().includes(q)||card.textContent.toLocaleLowerCase().includes(q);card.hidden=!show;if(show)count++});$$('.store-card').forEach(card=>{const show=card.dataset.store.toLocaleLowerCase().includes(q)||card.textContent.toLocaleLowerCase().includes(q);card.hidden=!show;if(show)count++});$('#emptyState').hidden=count!==0});
$$('.category').forEach(btn=>btn.addEventListener('click',()=>{$$('.category').forEach(x=>x.classList.remove('active'));btn.classList.add('active');const cat=btn.dataset.category;let count=0;$$('.product-card').forEach(card=>{const show=cat==='all'||card.dataset.category===cat;card.hidden=!show;if(show)count++});$$('.store-card').forEach(card=>card.hidden=cat!=='all');$('#emptyState').hidden=count!==0;$('#searchInput').value=''}));
$$('.heart').forEach(btn=>btn.addEventListener('click',()=>{btn.classList.toggle('liked');btn.textContent=btn.classList.contains('liked')?'♥':'♡'}));

// Storefronts and independent carts: every cart is keyed by its store.
const storeProducts={};
const publicStores={};
let activeStore=null;
const cartKey='darna-store-carts-v1';
function getCarts(){try{return JSON.parse(localStorage.getItem(cartKey)||'{}')}catch(e){return {}}}
function saveCarts(c){localStorage.setItem(cartKey,JSON.stringify(c))}
function showView(content){$('#viewContent').innerHTML=content;$('#viewLayer').hidden=false;document.body.classList.add('view-open')}
function showSellerView(content){document.body.classList.add('seller-fullscreen');showView(content)}
function closeView(){$('#viewLayer').hidden=true;$('#viewContent').innerHTML='';document.body.classList.remove('view-open','seller-fullscreen')}
$('#viewClose').addEventListener('click',closeView);
$('#viewLayer').addEventListener('click',e=>{if(e.target===$('#viewLayer'))closeView()});
function money(n){return n.toFixed(3).replace('.',',')}
function openStore(name){
 activeStore=name;const products=storeProducts[name]||[];const carts=getCarts();const cart=carts[name]||{};
 const rows=products.filter(p=>p.available!==false).map((p,i)=>'<article class="store-product">'+(p.imageUrl?'<img class="store-product-art" src="'+safeText(p.imageUrl)+'" alt="">':'<div class="store-product-art">✳</div>')+'<div class="store-product-copy"><span>'+safeText(p.category||'')+' · '+safeText(p.place||'')+'</span><h3>'+safeText(p.name)+'</h3>'+(p.discountPrice?'<del>'+money(Number(p.price))+' TND</del> ':'')+'<strong>'+money(Number(p.discountPrice||p.price))+' <small>TND</small></strong><small>'+(p.deliveryAvailable?' · Livraison disponible':' · Retrait uniquement')+'</small></div><button class="add-to-cart" data-add-product="'+i+'" type="button">＋</button></article>').join('');
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 showView('<p class="eyebrow">BOUTIQUE</p><h2 id="viewTitle">'+name+'</h2><p class="view-subtitle">Bienvenue dans cette boutique. Les articles ajoutés ici restent dans le panier de cette boutique uniquement.</p><div class="store-product-list">'+rows+'</div><div class="store-view-actions"><button class="primary-action" id="openStoreCart" type="button">Voir le panier · '+count+'</button><button class="secondary-action" id="messageStore" type="button">Contacter la boutique</button></div>');
 $$('[data-add-product]').forEach(btn=>btn.addEventListener('click',()=>{const idx=Number(btn.dataset.addProduct),c=getCarts();c[name]=c[name]||{};c[name][idx]=(c[name][idx]||0)+1;saveCarts(c);btn.textContent='✓';notice('Article ajouté au panier de '+name);}));
 $('#openStoreCart').addEventListener('click',()=>openCart(name));
 $('#messageStore').addEventListener('click',()=>openChat(name));
}
function openCart(name){
 const products=storeProducts[name]||[],cart=getCarts()[name]||{};let total=0;
 const rows=Object.entries(cart).filter(([i,q])=>q>0).map(([i,q])=>{const p=products[Number(i)];if(!p)return '';total+=p.price*q;return '<div class="cart-row"><div><strong>'+p.name+'</strong><span>'+money(p.price)+' TND × '+q+'</span></div><div class="cart-controls"><button data-qty="-1" data-index="'+i+'" type="button">−</button><b>'+q+'</b><button data-qty="1" data-index="'+i+'" type="button">＋</button></div></div>'}).join('');
 showView('<p class="eyebrow">VOTRE PANIER</p><h2 id="viewTitle">'+name+'</h2><p class="view-subtitle">Panier indépendant · les produits d’autres boutiques n’y sont pas mélangés.</p>'+(rows||'<p class="empty-state">Votre panier est vide.</p>')+'<div class="cart-total"><span>Total des articles</span><strong>'+money(total)+' TND</strong></div><button class="primary-action" id="checkoutBtn" type="button" '+(total?'':'disabled')+'>Continuer la commande</button>');
 $$('[data-qty]').forEach(btn=>btn.addEventListener('click',()=>{const c=getCarts();c[name]=c[name]||{};const i=btn.dataset.index;c[name][i]=Math.max(0,(c[name][i]||0)+Number(btn.dataset.qty));if(!c[name][i])delete c[name][i];saveCarts(c);openCart(name)}));
 $('#checkoutBtn').addEventListener('click',()=>requireLogin(()=>notice(lang==='ar'?'تم تسجيل الدخول. سيُفعّل تأكيد الطلب بعد ربط نظام الطلبات.':'Connecté. La validation sera activée après la connexion du système de commandes.')));
}
function openChat(store){requireLogin(()=>openChatAuthenticated(store));return}
function openChatAuthenticated(store){showView('<p class="eyebrow">MESSAGERIE DARNA</p><h2 id="viewTitle">Chat'+(store?' · '+store:'')+'</h2><p class="view-subtitle">La messagerie permettra aux clients et aux commerçants d’échanger directement. La connexion et le service de messages doivent encore être reliés pour envoyer et recevoir de vrais messages.</p><div class="chat-placeholder"><span>☏</span><strong>Votre espace de discussion</strong><small>Messagerie en préparation</small></div>')}
async function renderMarketplace(){
 try{
  const auth=window.DarnaAuth;if(!auth?.listPublicStores)return;
  const stores=await auth.listPublicStores();const productsHost=$('#productGrid'),storesHost=$('#stores');
  productsHost.innerHTML='';storesHost.innerHTML='';
  Object.keys(storeProducts).forEach(k=>delete storeProducts[k]);Object.keys(publicStores).forEach(k=>delete publicStores[k]);
  for(const store of stores){
   publicStores[store.id]=store;const products=await auth.listProducts(store.id);storeProducts[store.id]=products.map(p=>({...p,price:Number(p.price),place:store.city||'',category:store.category||''}));
   const card=document.createElement('article');card.className='store-card';card.dataset.storeName=store.id;card.dataset.store=(store.store+' '+store.category+' '+store.city).toLowerCase();
   card.innerHTML='<div class="store-avatar store-four">✳</div><div class="store-details"><h3>'+safeText(store.store)+'</h3><p>'+safeText(store.category||'')+'</p><span>'+safeText(store.city||'')+'</span></div><span class="store-arrow">↗</span>';
   card.addEventListener('click',()=>openStore(store.id));storesHost.appendChild(card);
   for(const p of storeProducts[store.id]){
    if(p.available===false)continue;
    const product=document.createElement('article');product.className='product-card';product.dataset.name=(p.name+' '+store.store+' '+store.city).toLowerCase();product.dataset.category=(store.category||'').toLowerCase();product.dataset.storeName=store.id;
    product.innerHTML='<div class="product-photo">'+(p.imageUrl?'<img src="'+safeText(p.imageUrl)+'" alt="'+safeText(p.name)+'" style="width:100%;height:100%;object-fit:cover">':'<span class="photo-symbol">✳</span>')+(p.discountPrice?'<span class="product-tag">PROMO</span>':'')+'</div><div class="product-info"><p class="product-place">'+safeText(store.city||'')+'</p><h3>'+safeText(p.name)+'</h3><div class="product-bottom"><strong>'+(p.discountPrice?'<del>'+money(Number(p.price))+'</del> ':'')+money(Number(p.discountPrice||p.price))+' <small>TND</small></strong><span>'+(p.deliveryAvailable?'Livraison':'Retrait')+'</span></div></div>';
    product.addEventListener('click',()=>openStore(store.id));productsHost.appendChild(product);
   }
  }
  $('#emptyState').hidden=productsHost.children.length>0;
  if(!stores.length){storesHost.innerHTML='<p class="empty-state">'+(lang==='ar'?'لا توجد متاجر منشورة بعد.':'Aucune boutique publiée pour le moment.')+'</p>'}
  if(!productsHost.children.length){productsHost.innerHTML='<p class="empty-state">'+(lang==='ar'?'لا توجد منتجات منشورة بعد.':'Aucun produit publié pour le moment.')+'</p>'}
 }catch(error){console.error('Marketplace loading:',error);notice(lang==='ar'?'تعذر تحميل المتاجر حالياً.':'Impossible de charger les boutiques pour le moment.')}
}
window.addEventListener('darna-auth-changed',()=>renderMarketplace());
$('.store-card').forEach(card=>card.addEventListener('click',()=>openStore(card.dataset.storeName)));
$$('[data-open-store]').forEach(btn=>btn.addEventListener('click',()=>openStore(btn.dataset.openStore)));
$$('.product-card').forEach(card=>{const name=card.dataset.storeName;const title=card.querySelector('h3')?.textContent||'Produit';card.addEventListener('click',e=>{if(e.target.closest('.heart'))return;openStore(name)})});
$('#chatNav').addEventListener('click',()=>openChat());

const sellerProfileKey='darna-seller-profile-v1',sellerProductsKey='darna-seller-products-v1';
const sellerCopy={
 fr:{space:'ESPACE VENDEUR',create:'Créons votre boutique',intro:'Présentez votre activité aux clients de DARNA MALL.',storeName:'Nom de la boutique',ownerName:'Votre nom',phone:'Téléphone / WhatsApp',category:'Spécialité',city:'Ville / région',description:'Description de la boutique',createBtn:'Créer ma boutique',dashboard:'Tableau de bord',welcome:'Bienvenue',products:'Produits',orders:'Commandes',views:'Vues de la boutique',addProduct:'Ajouter un produit',manageProducts:'Mes produits',storeSettings:'Paramètres boutique',noProducts:'Vous n’avez pas encore ajouté de produits.',productName:'Nom du produit',price:'Prix (TND)',unit:'Unité de vente',piece:'À la pièce',kilo:'Au kilo',availability:'Produit disponible',saveProduct:'Enregistrer le produit',cancel:'Annuler',saved:'Boutique enregistrée sur cet appareil.',productSaved:'Produit ajouté à votre liste.',coming:'Cette rubrique sera activée avec le système de commandes.',empty:'Aucun produit pour le moment',categoryChoose:'Choisir une spécialité',food:'Cuisine & fait maison',craft:'Artisanat',fashion:'Mode & accessoires',local:'Produits locaux',services:'Services & événements'},
 ar:{space:'فضاء صاحب المشروع',create:'لننشئ متجرك',intro:'عرّف بنشاطك واعرض منتجاتك لحرفاء دارنا مول.',storeName:'اسم المتجر',ownerName:'اسمك الكامل',phone:'الهاتف / واتساب',category:'اختصاص المشروع',city:'المدينة / الولاية',description:'نبذة عن المتجر',createBtn:'إنشاء متجري',dashboard:'لوحة التحكم',welcome:'مرحباً',products:'المنتجات',orders:'الطلبات',views:'زيارات المتجر',addProduct:'إضافة منتج',manageProducts:'منتجاتي',storeSettings:'إعدادات المتجر',noProducts:'لم تضف أي منتجات بعد.',productName:'اسم المنتج',price:'السعر (د.ت)',unit:'طريقة البيع',piece:'بالحبة',kilo:'بالكيلوغرام',availability:'المنتج متوفر',saveProduct:'حفظ المنتج',cancel:'إلغاء',saved:'تم حفظ بيانات المتجر على هذا الجهاز.',productSaved:'تمت إضافة المنتج إلى قائمتك.',coming:'سيتم تفعيل هذا القسم عند ربط نظام الطلبات.',empty:'لا توجد منتجات حالياً',categoryChoose:'اختر الاختصاص',food:'مأكولات ومنتجات منزلية',craft:'صناعات يدوية',fashion:'أزياء وإكسسوارات',local:'منتجات محلية',services:'خدمات ومناسبات'}
};
const sellerText=()=>sellerCopy[lang]||sellerCopy.fr;
const readSellerProfile=()=>{try{return JSON.parse(localStorage.getItem(sellerProfileKey)||'null')}catch(e){return null}};
const readSellerProducts=()=>{try{return JSON.parse(localStorage.getItem(sellerProductsKey)||'[]')}catch(e){return []}};
const safeText=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function openSellerSpace(){requireLogin(openSellerSpaceAuthenticated)}
function openSellerSpaceAuthenticated(){
 const t=sellerText(),profile=readSellerProfile();
 if(!profile){
  showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+t.create+'</h2><p class="view-subtitle">'+t.intro+'</p><form id="sellerSetupForm" class="seller-form"><label>'+t.storeName+'<input name="store" required maxlength="50" placeholder="'+t.storeName+'"></label><label>'+t.ownerName+'<input name="owner" required maxlength="60" placeholder="'+t.ownerName+'"></label><label>'+t.phone+'<input name="phone" required inputmode="tel" maxlength="25" placeholder="+216"></label><label>'+t.category+'<select name="category" required><option value="">'+t.categoryChoose+'</option><option>'+t.food+'</option><option>'+t.craft+'</option><option>'+t.fashion+'</option><option>'+t.local+'</option><option>'+t.services+'</option></select></label><label>'+t.city+'<input name="city" required maxlength="50" placeholder="Tunis"></label><label>'+t.description+'<textarea name="description" rows="3" maxlength="240" placeholder="'+t.description+'"></textarea></label><button class="primary-action" type="submit">'+t.createBtn+'</button></form>');
  $('#sellerSetupForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const p={store:d.get('store').trim(),owner:d.get('owner').trim(),phone:d.get('phone').trim(),category:d.get('category'),city:d.get('city').trim(),description:d.get('description').trim()};if(!p.store||!p.owner||!p.phone||!p.category||!p.city)return;localStorage.setItem(sellerProfileKey,JSON.stringify(p));notice(t.saved);openSellerSpace()});
  return;
 }
 const products=readSellerProducts();
 showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+safeText(profile.store)+'</h2><p class="view-subtitle">'+t.welcome+' '+safeText(profile.owner)+' · '+safeText(profile.city)+'</p><div class="seller-dashboard-stats"><article><strong>'+products.length+'</strong><span>'+t.products+'</span></article><article><strong>—</strong><span>'+t.orders+'</span></article><article><strong>—</strong><span>'+t.views+'</span></article></div><div class="seller-dashboard-actions"><button class="primary-action" id="sellerAddProduct" type="button">＋ '+t.addProduct+'</button><button class="secondary-action" id="sellerOrders" type="button">'+t.orders+'</button><button class="secondary-action" id="sellerSettings" type="button">'+t.storeSettings+'</button></div><div class="seller-products-head"><h3>'+t.manageProducts+'</h3></div><div id="sellerProductList" class="seller-product-list">'+(products.length?products.map((p,i)=>'<article class="seller-product-row">'+(p.imageUrl?'<img class="seller-product-thumb" src="'+safeText(p.imageUrl)+'" alt="">':'<span class="seller-product-thumb seller-product-no-image">＋</span>')+'<div><strong>'+safeText(p.name)+'</strong><span>'+safeText(p.unitLabel)+' · '+safeText(p.price)+' TND</span></div><small>'+(p.available?'●':'○')+'</small></article>').join(''):'<p class="empty-state">'+t.noProducts+'</p>')+'</div><p class="settings-hint">'+(lang==='ar'?'هذه نسخة أولية تحفظ البيانات على هذا الجهاز فقط. ربط الحسابات وقاعدة البيانات والطلبات يأتي في مرحلة لاحقة.':'Version initiale : les données sont enregistrées sur cet appareil. Les comptes, la base de données et les commandes seront connectés ensuite.')+'</p>');
 $('#sellerAddProduct').addEventListener('click',()=>openSellerProductForm());
 $('#sellerOrders').addEventListener('click',()=>notice(t.coming));
 $('#sellerSettings').addEventListener('click',()=>showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+t.storeSettings+'</h2><p class="view-subtitle">'+safeText(profile.store)+' · '+safeText(profile.phone)+' · '+safeText(profile.category)+'</p><button class="secondary-action" id="sellerBack" type="button">'+t.cancel+'</button>'));
 $('#sellerBack')?.addEventListener('click',openSellerSpace);
}
function openSellerProductForm(){
 const t=sellerText();
 showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+t.addProduct+'</h2><form id="sellerProductForm" class="seller-form"><label>'+t.productName+'<input name="name" required maxlength="70"></label><label>'+t.price+'<input name="price" required type="number" min="0.001" step="0.001"></label><label>'+t.unit+'<select name="unit"><option value="piece">'+t.piece+'</option><option value="kilo">'+t.kilo+'</option></select></label><label class="seller-availability"><input name="available" type="checkbox" checked> '+t.availability+'</label><label>Photo du produit<input name="image" type="file" accept="image/jpeg,image/png,image/webp"></label><p class="settings-hint">JPG, PNG ou WebP · 8 Mo maximum</p><button class="primary-action" type="submit">'+t.saveProduct+'</button><button class="secondary-action" id="sellerCancelProduct" type="button">'+t.cancel+'</button></form>');
 $('#sellerProductForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,d=new FormData(form),list=readSellerProducts(),file=d.get('image'),button=form.querySelector('button[type="submit"]');let imageUrl='';if(file&&file.size){if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024){notice(lang==='ar'?'اختر صورة JPG أو PNG أو WebP بحجم لا يتجاوز 8 ميغابايت.':'Choisissez une image JPG, PNG ou WebP de 8 Mo maximum.');return}button.disabled=true;button.textContent=lang==='ar'?'جاري رفع الصورة…':'Envoi de la photo…';try{const payload=new FormData();payload.append('file',file);payload.append('upload_preset','darna_mall_upload');payload.append('folder','darna-mall');const response=await fetch('https://api.cloudinary.com/v1_1/qdzd5qtq/image/upload',{method:'POST',body:payload});const result=await response.json();if(!response.ok)throw new Error(result.error?.message||'Cloudinary upload failed');imageUrl=result.secure_url}catch(error){notice((lang==='ar'?'تعذر رفع الصورة: ':'Échec du téléversement : ')+(error.message||'Erreur'));button.disabled=false;button.textContent=t.saveProduct;return}}list.push({name:d.get('name').trim(),price:Number(d.get('price')).toFixed(3),unitLabel:d.get('unit')==='kilo'?t.kilo:t.piece,available:d.get('available')==='on',imageUrl});localStorage.setItem(sellerProductsKey,JSON.stringify(list));notice(t.productSaved);openSellerSpace()});
 $('#sellerCancelProduct').addEventListener('click',openSellerSpace);
}
$('#storeNav').addEventListener('click',openSellerSpace);
$('#sellerBtn').addEventListener('click',openSellerSpace);
$('#accountNav').addEventListener('click',()=>requireLogin(openAccountPage));
function openAccountPage(){const user=window.DarnaAuth?.getUser();const label=user?.displayName||user?.email||'';showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+(lang==='ar'?'حسابي':'Mon compte')+'</h2><p class="view-subtitle">'+safeText(label)+'</p><button class="secondary-action" id="logoutBtn" type="button">'+(lang==='ar'?'تسجيل الخروج':'Se déconnecter')+'</button>');$('#logoutBtn').addEventListener('click',async()=>{await window.DarnaAuth.signOut();closeView();notice(lang==='ar'?'تم تسجيل الخروج':'Vous êtes déconnecté.')})}
$('#addBtn').addEventListener('click',()=>{if(activeStore)openCart(activeStore);else notice('Ouvrez une boutique pour consulter son panier indépendant.')});
$('#sellerInterest')?.addEventListener('click',()=>notice('L’inscription vendeur sera bientôt disponible.'));


const drawer=$('#sideDrawer'),drawerBackdrop=$('#drawerBackdrop');
function openDrawer(){drawerBackdrop.hidden=false;drawer.classList.add('open');drawer.setAttribute('aria-hidden','false')}
function closeDrawer(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');drawerBackdrop.hidden=true}
$('#menuBtn').addEventListener('click',openDrawer);
$('#drawerClose').addEventListener('click',closeDrawer);drawerBackdrop.addEventListener('click',closeDrawer);
const darkKey='darna-dark-mode';
function setDark(on){document.body.classList.toggle('dark-mode',on);localStorage.setItem(darkKey,on?'1':'0');$('#themeState').textContent=on?'ON':'OFF';document.querySelector('meta[name="theme-color"]').content=on?'#101a17':'#123d32'}
setDark(localStorage.getItem(darkKey)==='1');
$('#drawerTheme').addEventListener('click',()=>setDark(!document.body.classList.contains('dark-mode')));
const prefKey='darna-notification-preferences';
function getNotificationPrefs(){try{return JSON.parse(localStorage.getItem(prefKey)||'{"orders":true,"messages":true,"offers":false}')}catch(e){return {orders:true,messages:true,offers:false}}}
function saveNotificationPrefs(){const p={orders:$('#notifOrders').checked,messages:$('#notifMessages').checked,offers:$('#notifOffers').checked};localStorage.setItem(prefKey,JSON.stringify(p));notice(translations[lang].settingsSaved)}
function page(title,body){closeDrawer();showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+title+'</h2>'+body)}
$$('.drawer-link[data-page]').forEach(btn=>btn.addEventListener('click',()=>{
 const p=btn.dataset.page,t=translations[lang];
 if(p==='support')page(t.support,'<p class="view-subtitle">'+t.supportText+'</p><div class="settings-info"><strong>'+t.supportPending+'</strong><p>FAQ · Aide à l’utilisation · Signaler un problème</p></div>');
 if(p==='about')page(t.about,'<div class="about-brand"><img src="./Logodanrnamall.png" alt="DARNA MALL"><h3>'+t.aboutTagline+'</h3><p>'+t.aboutText+'</p><span>'+t.version+' 1.0 · Tunisia</span></div>');
 if(p==='settings')page(t.appSettings,'<div class="settings-list"><div class="setting-row"><span>'+t.languageSetting+'</span><button id="settingsLang" class="secondary-action" type="button">'+(lang==='fr'?'Français':'العربية')+'</button></div><div class="setting-row"><span>'+t.darkMode+'</span><button id="settingsTheme" class="secondary-action" type="button">'+(document.body.classList.contains('dark-mode')?'ON':'OFF')+'</button></div></div>');
 if(p==='notifications'){const n=getNotificationPrefs();page(t.notificationSettings,'<div class="settings-list"><label class="setting-row"><span>'+t.notifOrders+'</span><input id="notifOrders" type="checkbox" '+(n.orders?'checked':'')+'></label><label class="setting-row"><span>'+t.notifMessages+'</span><input id="notifMessages" type="checkbox" '+(n.messages?'checked':'')+'></label><label class="setting-row"><span>'+t.notifOffers+'</span><input id="notifOffers" type="checkbox" '+(n.offers?'checked':'')+'></label></div><button id="saveNotifPrefs" class="primary-action" type="button">'+t.save+'</button><p class="settings-hint">Ces préférences seront appliquées lorsque les notifications du compte seront connectées.</p>');$('#saveNotifPrefs').addEventListener('click',saveNotificationPrefs)}
 if(p==='settings'){$('#settingsLang').addEventListener('click',()=>{lang=lang==='fr'?'ar':'fr';localStorage.setItem('darna-lang',lang);applyLanguage();notice(translations[lang].settingsSaved);closeView()});$('#settingsTheme').addEventListener('click',()=>{setDark(!document.body.classList.contains('dark-mode'));$('#settingsTheme').textContent=document.body.classList.contains('dark-mode')?'ON':'OFF'})}
}));

renderMarketplace();
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
})();