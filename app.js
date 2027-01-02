(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
function optimizeImageUrl(value,width=900){
 const raw=String(value||'').trim();if(!raw)return '';
 try{
  const url=new URL(raw,document.baseURI);
  if(url.hostname!=='res.cloudinary.com')return raw;
  const marker='/image/upload/',at=url.pathname.indexOf(marker);if(at<0)return raw;
  const tail=url.pathname.slice(at+marker.length),first=tail.split('/')[0];
  if(/^(?:a_|b_|c_|dpr_|e_|f_|fl_|g_|h_|l_|o_|q_|r_|t_|u_|w_)/.test(first))return raw;
  url.pathname=url.pathname.slice(0,at+marker.length)+'f_auto,q_auto,w_'+Math.max(320,Math.min(1600,Number(width)||900))+',c_limit/'+tail;
  return url.href;
 }catch(error){return raw}
}
function safeImage(value,width=900){return safeText(optimizeImageUrl(value,width))}
const translations={
fr:{feed:'Feed',favorites:'Favoris',searchNavLabel:'Recherche',tagline:'Le marché près de vous',drawerWelcome:'Bienvenue chez vous',drawerSubtitle:'Votre espace DARNA MALL',drawerYourSpace:'VOTRE ESPACE',drawerInformation:'INFORMATIONS & PARAMÈTRES',drawerOrders:'Mes commandes',drawerLogout:'Se connecter / Se déconnecter',drawerTutorial:'Visite guidée',eyebrow:'BIENVENUE CHEZ VOUS',headline:'Tout ce que vous aimez,<br><em>près de chez vous.</em>',subhead:'Découvrez les boutiques et les créations tunisiennes.',explore:'EXPLORER',categories:'Catégories',seeAll:'Tout voir',all:'Tout',food:'Fait maison',craft:'Artisanat',fashion:'Mode',local:'Produits locaux',services:'Services',picked:'SÉLECTION DARNA',featured:'À découvrir',featuredBannerTitle:'À LA UNE',featuredEyebrow:'LA SÉLECTION DU MOMENT',featuredBannerText:'Les projets tunisiens arrivent bientôt sur cette vitrine.',featuredHeroCopy:'Les pépites des boutiques tunisiennes, en vedette.',discoverEyebrow:'BIEN PLUS QU’UN MARCHÉ',discoverTitle:'Découvrez DARNA MALL',discoverCount:'3 SERVICES',newest:'Les nouveautés ↓',privacy:'Politique de confidentialité',terms:'Conditions d’utilisation',contact:'Contact',homemade:'Fait maison',handmade:'Artisanal',pottery:'Vase en céramique',bag:'Sac tissé à la main',localTag:'Du terroir',olive:'Huile d’olive artisanale',sellerEyebrow:'VOUS AVEZ UN PROJET ?',sellerTitle:'Votre boutique mérite<br>sa place ici.',sellerCopy:'Présentez vos produits et trouvez vos clients.',openShop:'Ouvrir ma boutique',home:'Accueil',browse:'Explorer',chat:'Chat',myShop:'Ma boutique',account:'Compte',footer:'Le marché près de vous',localCreators:'CRÉATEURS TUNISIENS',storesTitle:'Boutiques à découvrir',storeFood:'Pâtisserie & fait maison',storeCraft:'Céramique artisanale',storeFashion:'Tissage & accessoires',search:'Rechercher un produit ou une boutique…',empty:'Aucun résultat pour cette recherche.',notice:'Cette fonctionnalité sera disponible bientôt.',support:'Support technique',about:'À propos de l’application',appSettings:'Paramètres de l’application',notificationSettings:'Paramètres des notifications',darkMode:'Mode sombre',languageSetting:'Langue',version:'Version',supportText:'Une question ou un problème ? Notre équipe support pourra vous aider.',supportPending:'Le canal de support sera bientôt disponible.',aboutText:'DARNA MALL rapproche les clients des boutiques, créateurs et petits projets tunisiens.',aboutTagline:'Votre boutique, dans votre poche.',notifOrders:'Mises à jour des commandes',notifMessages:'Nouveaux messages',notifOffers:'Offres et nouveautés',save:'Enregistrer',settingsSaved:'Préférences enregistrées.',seasonEyebrow:"CÉLÉBRONS ENSEMBLE",seasonTitle:"Fêtes et saisons",seasonCopy:"Idées et créations pour chaque saison",seasonEmpty:"Les produits de la saison apparaîtront ici.",promoEyebrow:"OFFRES À NE PAS RATER",promoTitle:"Promotions",promoCopy:"Les bonnes affaires du moment",promoEmpty:"Les offres promotionnelles apparaîtront ici.",expressLoading:"DARNA EXPRESS · Recherche des projets…",live:"Live",myProfile:"Mon profil",loyalty:"Fidélité",drawerSocial:"NOS RÉSEAUX",sellerEyebrow:"VOUS AVEZ UN PROJET ?",sellerTitle:"Votre boutique mérite<br>sa place ici.",sellerCopy:"Présentez vos produits et trouvez vos clients.",openShop:"Ouvrir ma boutique",awards:"Récompenses"},
ar:{feed:'Feed',favorites:'المفضلة',searchNavLabel:'البحث',tagline:'السوق قريب منك',drawerWelcome:'مرحباً بك في دارنا',drawerSubtitle:'مساحتك في دارنا مول',drawerYourSpace:'مساحتك',drawerInformation:'المعلومات والإعدادات',drawerOrders:'طلباتي',drawerLogout:'تسجيل الدخول / تسجيل الخروج',drawerTutorial:'الدليل التعليمي',eyebrow:'مرحباً بك في دارك',headline:'كل ما تحب،<br><em>قريب منك.</em>',subhead:'اكتشف المتاجر والمنتجات التونسية.',explore:'اكتشف',categories:'الأقسام',seeAll:'عرض الكل',all:'الكل',food:'مأكولات منزلية',craft:'صناعات يدوية',fashion:'أزياء',local:'منتجات محلية',services:'خدمات',picked:'اختيارات دارنا',featured:'اكتشف منتجاتنا',featuredBannerTitle:'في الواجهة',featuredEyebrow:'اختيارات هذا الأسبوع',featuredBannerText:'قريباً، مساحة متحركة لعرض المشاريع التونسية.',featuredHeroCopy:'اكتشف اختيارات مميزة من المتاجر التونسية.',discoverEyebrow:'أكثر من مجرد سوق',discoverTitle:'اكتشف خدمات دارنا مول',discoverCount:'3 خدمات',newest:'الأحدث ↓',privacy:'سياسة الخصوصية',terms:'شروط الاستخدام',contact:'اتصل بنا',homemade:'صنع منزلي',handmade:'صناعة يدوية',pottery:'مزهرية خزفية',bag:'حقيبة منسوجة يدوياً',localTag:'من خيراتنا',olive:'زيت زيتون حرفي',sellerEyebrow:'عندك مشروع؟',sellerTitle:'متجرك يستحق<br>مكانه هنا.',sellerCopy:'اعرض منتجاتك واعثر على حرفائك.',openShop:'افتح متجري',home:'الرئيسية',browse:'اكتشف',chat:'الدردشة',myShop:'متجري',account:'حسابي',footer:'السوق قريب منك',localCreators:'صنّاع تونسيون',storesTitle:'متاجر تستحق الاكتشاف',storeFood:'حلويات ومنتجات منزلية',storeCraft:'خزف وصناعات يدوية',storeFashion:'نسيج وإكسسوارات',search:'ابحث عن منتج أو متجر…',empty:'لا توجد نتائج لهذا البحث.',notice:'هذه الميزة ستكون متاحة قريباً.',support:'الدعم الفني',about:'حول التطبيق',appSettings:'إعدادات التطبيق',notificationSettings:'إعدادات الإشعارات',darkMode:'الوضع الداكن',languageSetting:'اللغة',version:'الإصدار',supportText:'هل لديك سؤال أو تواجه مشكلة؟ فريق الدعم سيساعدك.',supportPending:'قناة الدعم الفني ستكون متاحة قريباً.',aboutText:'دارنا مول يقرّب الحرفاء من المتاجر والصنّاع وأصحاب المشاريع التونسية.',aboutTagline:'متجرك في جيبك.',notifOrders:'تحديثات الطلبات',notifMessages:'الرسائل الجديدة',notifOffers:'العروض والمنتجات الجديدة',save:'حفظ',settingsSaved:'تم حفظ الإعدادات.',seasonEyebrow:"لنحتفل معاً",seasonTitle:"الأعياد والمواسم",seasonCopy:"أفكار وإبداعات تناسب كل موسم",seasonEmpty:"ستظهر هنا منتجات الموسم.",promoEyebrow:"عروض لا تفوّت",promoTitle:"العروض والتخفيضات",promoCopy:"أفضل العروض الحالية",promoEmpty:"ستظهر العروض هنا.",expressLoading:"دارنا إكسبرس · جارٍ البحث عن المشاريع…",live:"مباشر",myProfile:"ملفي الشخصي",loyalty:"الوفاء",drawerSocial:"حساباتنا",sellerEyebrow:"عندك مشروع؟",sellerTitle:"متجرك يستحق<br>مكانه هنا.",sellerCopy:"اعرض منتجاتك واعثر على حرفائك.",openShop:"افتح متجري",awards:"الجوائز"}
};
let lang=localStorage.getItem('darna-lang')||'fr';
function applyLanguage(){const t=translations[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.classList.toggle('rtl',lang==='ar');document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(t[k])el.innerHTML=t[k]});document.querySelectorAll('[data-placeholder]').forEach(el=>el.placeholder=t[el.dataset.placeholder]||'');const splash=$('#splash-tagline');if(splash)splash.textContent=t.tagline;const toggle=$('#languageToggle');if(toggle){toggle.textContent=lang==='ar'?'FR':'ع';toggle.setAttribute('aria-label',lang==='ar'?'Passer en français':'التبديل إلى العربية');toggle.setAttribute('title',toggle.getAttribute('aria-label'))}renderDarnaServices()}
function switchLanguage(){lang=lang==='ar'?'fr':'ar';localStorage.setItem('darna-lang',lang);applyLanguage();if(!$('#viewLayer').hidden)closeView();notice(lang==='ar'?'تم تغيير لغة التطبيق إلى العربية.':'La langue de l’application est passée au français.');renderMarketplace().catch(error=>console.warn('Language refresh:',error));}
$('#languageToggle')?.addEventListener('click',switchLanguage);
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
 host.innerHTML=items.map((x,i)=>'<button class="darna-service-card" type="button" data-feature-space="'+x[3]+'" aria-label="'+x[1]+' · '+(lang==='ar'?'اكتشف الآن':'Explorer')+'"><span class="darna-service-icon" aria-hidden="true">'+x[0]+'</span><span class="darna-service-copy"><strong>'+x[1]+'</strong><small>'+x[2]+'</small><em>'+(lang==='ar'?'اكتشف الآن':'Explorer')+'</em></span><span class="darna-service-index">'+String(i+1).padStart(2,'0')+'</span></button>').join('');
 host.querySelectorAll('[data-feature-space]').forEach(button=>button.addEventListener('click',()=>{if(button.dataset.featureSpace==='express')openExpressExplorer()}));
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
  showView('<p class="eyebrow">DARNA MALL · COMPTE</p><h2 id="expressTitle">'+(lang==='ar'?'تسجيل الدخول':'Connexion')+'</h2><p class="view-subtitle">'+(lang==='ar'?'سجّل الدخول بحساب Google للمتابعة.':'Connectez-vous avec Google pour continuer.')+'</p><button class="primary-action" id="googleSignIn" type="button">'+(lang==='ar'?'المتابعة باستخدام Google':'Continuer avec Google')+'</button><p class="settings-hint">'+(lang==='ar'?'يمكنك التصفح دون تسجيل الدخول.':'Vous pouvez parcourir le site sans vous connecter.')+'</p>');
  $('#googleSignIn').addEventListener('click',async()=>{const b=$('#googleSignIn');b.disabled=true;try{await auth.signIn()}catch(e){notice(e.message||(lang==='ar'?'فشل تسجيل الدخول باستخدام Google':'Échec de la connexion Google'));b.disabled=false}});
 }).catch(error=>{console.error('DARNA auth readiness:',error);notice(lang==='ar'?'تعذر التحقق من تسجيل الدخول. أعد المحاولة.':'Impossible de vérifier la connexion. Réessayez.')});
}
function maybePromptPushActivation(user){
 if(!user||!('Notification'in window)||Notification.permission!=='default')return;
 const snoozeUntil=Number(localStorage.getItem('darna-push-prompt-snooze-until')||0);
 if(Date.now()<snoozeUntil||document.getElementById('darnaPushPrompt'))return;
 const arabic=lang==='ar';
 const panel=document.createElement('aside');
 panel.id='darnaPushPrompt';
 panel.setAttribute('role','dialog');
 panel.setAttribute('aria-live','polite');
 panel.style.cssText='position:fixed;z-index:9999;left:16px;right:16px;bottom:calc(18px + env(safe-area-inset-bottom));max-width:520px;margin:auto;padding:18px 18px 16px;border:1px solid rgba(215,183,106,.65);border-radius:18px;background:linear-gradient(145deg,#123d32,#09251f);color:#fff;box-shadow:0 16px 48px rgba(0,0,0,.32);direction:'+ (arabic?'rtl':'ltr') +';font-family:inherit';
 panel.innerHTML='<div style="display:flex;align-items:flex-start;gap:12px"><span aria-hidden="true" style="font-size:25px;line-height:1">🔔</span><div style="flex:1;min-width:0"><strong style="display:block;color:#f1d58b;font-size:15px">'+(arabic?'فعّل إشعارات دارنا مول':'Activez les notifications DARNA MALL')+'</strong><p style="margin:6px 0 13px;color:#f2f4ef;font-size:13px;line-height:1.6">'+(arabic?'تصلك تنبيهات الطلبات والرسائل حتى عندما لا يكون التطبيق مفتوحاً.':'Recevez les alertes de commandes et de messages, même lorsque l’application est fermée.')+'</p><div style="display:flex;gap:9px;flex-wrap:wrap"><button id="darnaPushPromptEnable" type="button" style="border:0;border-radius:10px;padding:10px 15px;background:#d7b76a;color:#102a22;font-weight:800;cursor:pointer">'+(arabic?'تفعيل الإشعارات':'Activer les notifications')+'</button><button id="darnaPushPromptLater" type="button" style="border:1px solid #ffffff55;border-radius:10px;padding:10px 13px;background:transparent;color:#fff;font-weight:600;cursor:pointer">'+(arabic?'لاحقاً':'Plus tard')+'</button></div><p id="darnaPushPromptStatus" style="margin:9px 0 0;color:#f1d58b;font-size:12px" aria-live="polite"></p></div></div>';
 document.body.appendChild(panel);
 const enable=panel.querySelector('#darnaPushPromptEnable'),later=panel.querySelector('#darnaPushPromptLater'),status=panel.querySelector('#darnaPushPromptStatus');
 later.addEventListener('click',()=>{localStorage.setItem('darna-push-prompt-snooze-until',String(Date.now()+7*24*60*60*1000));panel.remove()});
 enable.addEventListener('click',async()=>{
  enable.disabled=true;status.textContent=arabic?'جارٍ تفعيل الإشعارات…':'Activation des notifications…';
  try{
   await window.DarnaAuth.enablePush(null,getNotificationPrefs());
   localStorage.removeItem('darna-push-prompt-snooze-until');
   localStorage.setItem('darna-push-enabled','1');
   panel.remove();
   notice(arabic?'تم تفعيل الإشعارات على هذا الجهاز.':'Notifications activées sur cet appareil.');
  }catch(error){
   console.error('DARNA first-login push activation:',error);
   status.textContent=error?.message==='notification-permission-denied'?(arabic?'لم تسمح بالإشعارات. يمكنك تفعيلها لاحقاً من إعدادات الهاتف.':'Autorisation refusée. Vous pourrez l’activer dans les paramètres du téléphone.'):(arabic?'تعذر التسجيل. أعد المحاولة أو فعّلها من الإعدادات.':'Échec de l’enregistrement. Réessayez ou activez-les dans les paramètres.');
   enable.disabled=false;
  }
 });
}
window.addEventListener('darna-auth-changed',e=>{
 if(e.detail?.user){
  maybeQueueWelcomeTour(e.detail.user);
  setTimeout(()=>maybePromptPushActivation(e.detail.user),1200);
  if(pendingProtectedAction){const action=pendingProtectedAction;pendingProtectedAction=null;closeView();action()}
 }
});
let noticeTimer;function notice(message){const n=$('#notice');n.textContent=message||translations[lang].notice;n.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.classList.remove('show'),2300)}
// DARNA MALL public access mode. Set to 'maintenance' only during a planned outage.
// Public mode is intentional: the 26 December 2026 launch date has passed.
const APP_ACCESS_MODE='public'; // 'public' | 'maintenance'
const splash=$('#splash'),app=$('#app');
function showAppAfterLaunch(){
 splash?.remove();
 if(app)app.hidden=false;
}
if(APP_ACCESS_MODE==='maintenance'){
 splash?.remove();
 if(app)app.hidden=true;
}else{
 showAppAfterLaunch();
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
const productShareContexts=Object.create(null);
$('#productGrid').innerHTML='';$('#stores').innerHTML='';
let activeStore=null,chatUnsubscribe=null,sellerSubView=false;
const navSeenKey=uid=>"darna-chat-seen-v1-"+String(uid||"");
function getSeenChatIds(uid){try{return JSON.parse(localStorage.getItem(navSeenKey(uid))||"[]")}catch{return []}}
function markChatSeen(conversationId,messageId){const uid=window.DarnaAuth?.getUser()?.uid;if(!uid||!conversationId||!messageId)return;const ids=getSeenChatIds(uid),key=conversationId+":"+messageId;if(!ids.includes(key)){ids.push(key);localStorage.setItem(navSeenKey(uid),JSON.stringify(ids.slice(-500)))}refreshNavBadges()}
function setNavBadge(id,count){const el=document.getElementById(id);if(!el)return;const n=Math.max(0,Number(count)||0);el.textContent=n>99?"99+":String(n);el.hidden=n<1}
let navBadgeTimer=null,navBadgeBusy=false,navBadgeRefreshQueued=false;
async function refreshNavBadges(){const auth=window.DarnaAuth,user=auth?.getUser();if(!auth){["chatNavBadge","liveNavBadge"].forEach(id=>setNavBadge(id,0));return}if(navBadgeBusy){navBadgeRefreshQueued=true;return}navBadgeBusy=true;try{const livePromise=window.DarnaLive?.getLiveCount?window.DarnaLive.getLiveCount().catch(e=>{console.warn("Live badge:",e);return 0}):Promise.resolve(0);if(!user){const live=await livePromise;setNavBadge("chatNavBadge",0);setNavBadge("liveNavBadge",live);return}const [unread,live]=await Promise.all([
 auth.getUnreadChatCount(getSeenChatIds(user.uid)).catch(e=>{console.warn("Chat badge:",e);return 0}),
 livePromise
]);setNavBadge("chatNavBadge",unread);setNavBadge("liveNavBadge",live)}finally{navBadgeBusy=false;if(navBadgeRefreshQueued){navBadgeRefreshQueued=false;Promise.resolve().then(refreshNavBadges)}}}
window.addEventListener("darna-auth-changed",()=>{if(navBadgeTimer)clearInterval(navBadgeTimer);refreshNavBadges();navBadgeTimer=setInterval(()=>{if(!document.hidden)refreshNavBadges()},15000)});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)refreshNavBadges()});
function stopChatListener(){if(chatUnsubscribe){chatUnsubscribe();chatUnsubscribe=null}}
const cartKey='darna-store-carts-v1';
function getCarts(){try{return JSON.parse(localStorage.getItem(cartKey)||'{}')}catch(e){return {}}}
function saveCarts(c){localStorage.setItem(cartKey,JSON.stringify(c))}
const darnaViewStack=[];
function showView(content){
 const layer=$('#viewLayer'),host=$('#viewContent');
 if(!layer.hidden){
  const previous=document.createDocumentFragment();
  while(host.firstChild)previous.appendChild(host.firstChild);
  darnaViewStack.push({content:previous,sellerFullscreen:document.body.classList.contains('seller-fullscreen'),sellerSubView});
 }else{
  darnaViewStack.length=0;
 }
 host.innerHTML=content;
 layer.hidden=false;
 document.body.classList.add('view-open');
 try{history.pushState({darnaView:true,depth:darnaViewStack.length+1},'',location.href)}catch(error){console.warn('DARNA navigation history:',error)}
}
window.DarnaShowView=showView;
function showSellerView(content){showView(content);document.body.classList.add('seller-fullscreen')}
function finishCloseView(){
 const returnToSeller=sellerSubView;
 sellerSubView=false;
 stopChatListener();
 if(guidedTourActive){localStorage.setItem(guidedTourSeenKey(guidedTourUserId),'1');guidedTourActive=false;guidedTourUserId=''}
 $('#viewLayer').hidden=true;
 $('#viewContent').innerHTML='';
 document.body.classList.remove('view-open','seller-fullscreen');
 darnaViewStack.length=0;
 if(returnToSeller&&window.DarnaAuth?.getUser())openSellerSpaceAuthenticated();
 tryShowPendingWelcomeTour();
 window.DarnaProductSeoReset?.();
}
function restorePreviousView(){
 if(!darnaViewStack.length){finishCloseView();return}
 const previous=darnaViewStack.pop(),host=$('#viewContent');
 host.replaceChildren(previous.content);
 document.body.classList.toggle('seller-fullscreen',previous.sellerFullscreen);
 document.body.classList.add('view-open');
 sellerSubView=previous.sellerSubView;
}
window.addEventListener('popstate',()=>{
 if($('#viewLayer').hidden)return;
 if(darnaViewStack.length)restorePreviousView();
 else finishCloseView();
});
function closeView(){
 if(guidedTourActive){localStorage.setItem(guidedTourSeenKey(guidedTourUserId),'1');guidedTourActive=false;guidedTourUserId=''}
 if(history.state?.darnaView){history.back();return}
 restorePreviousView();
}
let guidedTourActive=false,guidedTourUserId='';
let pendingWelcomeTourUser=null;
const guidedTourRolloutAt=Date.parse('2026-12-19T13:00:00+01:00');
const guidedTourSeenKey=uid=>'darna-guided-tour-v1-'+String(uid||'guest');
const guidedTourSteps=[
 {icon:'⌕',titleAr:'اكتشف المتاجر والمنتجات',titleFr:'Découvrez les boutiques et produits',bodyAr:'تصفّح المتاجر التونسية، اكتشف الأقسام والعروض والمواسم، واستعمل البحث للوصول بسرعة لما تحب.',bodyFr:'Parcourez les boutiques tunisiennes, découvrez les catégories, promotions et saisons, puis utilisez la recherche pour trouver ce que vous aimez.'},
 {icon:'⌂',titleAr:'ادخل إلى أي متجر',titleFr:'Entrez dans une boutique',bodyAr:'اضغط على بطاقة المتجر لمشاهدة معلوماته ومنتجاته، والتعرّف على صاحبه ومتابعته.',bodyFr:'Ouvrez une boutique pour voir ses informations et ses produits, découvrir son propriétaire et le suivre.'},
 {icon:'🛒',titleAr:'اشترِ بسهولة',titleFr:'Commandez facilement',bodyAr:'اختر المنتج واتبع خطوات الطلب. يمكنك جمع عدة منتجات في سلة المتجر نفسه، ثم تأكيد معلومات التوصيل.',bodyFr:'Choisissez un produit et suivez les étapes de commande. Vous pouvez regrouper plusieurs produits d’une même boutique dans le panier.'},
 {icon:'✉',titleAr:'تواصل وتابع طلباتك',titleFr:'Échangez et suivez vos commandes',bodyAr:'استعمل الدردشة للتواصل مع أصحاب المشاريع، وتابع حالة طلباتك من ملفك الشخصي.',bodyFr:'Utilisez le chat pour contacter les vendeurs et suivez vos commandes depuis votre profil.'},
 {icon:'◉',titleAr:'عِش تجربة دارنا',titleFr:'Vivez l’expérience DARNA',bodyAr:'اكتشف البث المباشر وتفاعل مع أصحاب المتاجر، واجمع نقاط الوفاء واستبدلها بمكافآت لدى المتجر نفسه.',bodyFr:'Découvrez les lives, échangez avec les boutiques, gagnez des points de fidélité et échangez-les contre des récompenses dans la même boutique.'},
 {icon:'✦',titleAr:'عندك مشروع؟ افتح متجرك',titleFr:'Vous avez un projet ? Ouvrez votre boutique',bodyAr:'من «ملفي الشخصي» أنشئ متجرك، أضف منتجاتك، ثم تابع الطلبات وأدر نشاطك من لوحة متجرك.',bodyFr:'Depuis « Mon profil », créez votre boutique, ajoutez vos produits et gérez vos commandes depuis votre espace vendeur.'}
];
function renderGuidedTourStep(index){
 const step=guidedTourSteps[index],ar=lang==='ar',last=index===guidedTourSteps.length-1;
 const dots=guidedTourSteps.map((_,i)=>'<span class="guided-tour-dot '+(i===index?'active':'')+'"></span>').join('');
 $('#viewContent').innerHTML='<div class="guided-tour"><p class="eyebrow">DARNA MALL · '+(ar?'دليل البداية':'GUIDE DE DÉMARRAGE')+'</p><div class="guided-tour-progress"><span>'+(index+1)+' / '+guidedTourSteps.length+'</span><div>'+dots+'</div></div><div class="guided-tour-icon">'+step.icon+'</div><h2 id="viewTitle">'+(ar?step.titleAr:step.titleFr)+'</h2><p class="guided-tour-copy">'+(ar?step.bodyAr:step.bodyFr)+'</p><div class="guided-tour-actions">'+(index?'<button class="secondary-action" id="tourPrev" type="button">'+(ar?'السابق':'Précédent')+'</button>':'')+'<button class="primary-action" id="tourNext" type="button">'+(last?(ar?'ابدأ الاستكشاف':'Commencer'):(ar?'التالي':'Suivant'))+'</button></div><button class="guided-tour-skip" id="tourSkip" type="button">'+(ar?'تخطي الجولة':'Passer le tutoriel')+'</button></div>';
 $('#tourNext').addEventListener('click',()=>{if(last){closeView();return}renderGuidedTourStep(index+1)});
 $('#tourPrev')?.addEventListener('click',()=>renderGuidedTourStep(index-1));
 $('#tourSkip').addEventListener('click',closeView);
}
function openGuidedTour(){
 guidedTourActive=true;guidedTourUserId=window.DarnaAuth?.getUser()?.uid||'guest';
 renderGuidedTourStep(0);$('#viewLayer').hidden=false;document.body.classList.add('view-open');
}
function maybeQueueWelcomeTour(user){
 if(!user?.uid)return;
 const createdAt=Date.parse(user.metadata?.creationTime||'');
 if(!Number.isFinite(createdAt)||createdAt<guidedTourRolloutAt)return;
 if(localStorage.getItem(guidedTourSeenKey(user.uid))==='1')return;
 pendingWelcomeTourUser=user;
 tryShowPendingWelcomeTour();
}
function tryShowPendingWelcomeTour(){
 if(!pendingWelcomeTourUser||!$('#viewLayer').hidden)return;
 if($('#app').hidden)return;
 const user=pendingWelcomeTourUser;
 setTimeout(()=>{
  if(pendingWelcomeTourUser?.uid!==user.uid||!$('#viewLayer').hidden)return;
  pendingWelcomeTourUser=null;guidedTourActive=true;guidedTourUserId=user.uid;renderGuidedTourStep(0);$('#viewLayer').hidden=false;document.body.classList.add('view-open');
 },450);
}
function closeView(){
 const returnToSeller=sellerSubView;sellerSubView=false;stopChatListener();
 if(guidedTourActive){localStorage.setItem(guidedTourSeenKey(guidedTourUserId),'1');guidedTourActive=false;guidedTourUserId=''}
 $('#viewLayer').hidden=true;$('#viewContent').innerHTML='';document.body.classList.remove('view-open','seller-fullscreen');
 if(returnToSeller&&window.DarnaAuth?.getUser())openSellerSpaceAuthenticated();
 tryShowPendingWelcomeTour();
}
$('#viewClose').addEventListener('click',closeView);
$('#viewLayer').addEventListener('click',e=>{if(e.target===$('#viewLayer'))closeView()});
function money(n){return n.toFixed(3).replace('.',',')}
function productPromoLabel(p){if(p?.promoType==='bundle'&&p.packQuantity&&p.packPrice)return (lang==='ar'?'Pack '+p.packQuantity+' بسعر '+money(Number(p.packPrice))+' د.ت':'Pack '+p.packQuantity+' · '+money(Number(p.packPrice))+' TND');if(p?.promoType==='fixed'&&p.discountPrice)return (lang==='ar'?'سعر خاص':'Prix spécial');if(p?.promoType==='percentage'&&p.discountPercent)return '-'+Number(p.discountPercent)+'%';if(p?.discountPrice)return (lang==='ar'?'عرض خاص':'Offre spéciale');return ''}
function productQuantityTotal(p,quantity){const q=Math.max(0,Number(quantity)||0),price=Number(p.discountPrice||p.price||0);if(p.promoType==='bundle'&&Number(p.packQuantity)>1&&Number(p.packPrice)>0){const packs=Math.floor(q/Number(p.packQuantity)),rest=q%Number(p.packQuantity);return packs*Number(p.packPrice)+rest*Number(p.price||0)}return q*price}
function productEventLabel(p){const labels={'new-year':lang==='ar'?'رأس السنة':'Nouvel An',ramadan:lang==='ar'?'رمضان':'Ramadan','eid-fitr':lang==='ar'?'عيد الفطر':'Aïd el-Fitr','eid-adha':lang==='ar'?'عيد الأضحى':'Aïd el-Adha','mothers-day':lang==='ar'?'عيد الأم':'Fête des mères',wedding:lang==='ar'?'أعراس':'Mariage',birthday:lang==='ar'?'أعياد ميلاد':'Anniversaire',graduation:lang==='ar'?'تخرّج':'Diplômes',other:p?.eventName|| (lang==='ar'?'مناسبة أخرى':'Autre occasion')};return p?.eventCategory&&p.eventCategory!=='none'?labels[p.eventCategory]||'':''}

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
function getProductSurfaceRoot(liveOverlay){return (liveOverlay?document.querySelector('#liveProductModal .live-product-modal-content'):null)||$('#viewContent')||document}
async function loadProductEngagement(storeId,productId,store,root=document){
 const find=selector=>root.querySelector(selector);
 const host=find('#productEngagement');if(!host)return;
 const A=window.DarnaAuth;if(!A?.getProductEngagement)return;
 try{
  const data=await A.getProductEngagement(storeId,productId),user=A.getUser?.(),ownerUid=String(store.ownerUid||storeId),isOwner=!!user&&user.uid===ownerUid;
  const like=find('#productLikeButton'),count=find('#productLikeCount'),summary=find('#productRatingSummary'),submit=find('#submitProductRating'),ratingButtons=[...root.querySelectorAll('[data-product-rating]')];
  if(like){like.textContent=(data.liked?'♥ ':'♡ ')+(lang==='ar'?'إعجاب':'J’aime');like.classList.toggle('is-liked',data.liked)}
  if(count)count.textContent=data.likesCount+' '+(lang==='ar'?'إعجاب':'J’aime');
  window.DarnaProductSeoSetRating?.(storeId,productId,data.ratingCount,data.ratingValue);
  if(summary)summary.innerHTML=data.ratingCount?'<span class="rating-stars">'+('★'.repeat(Math.round(data.ratingValue)))+('☆'.repeat(5-Math.round(data.ratingValue)))+'</span> <strong>'+data.ratingValue.toFixed(1)+'/5</strong> · '+data.ratingCount+' '+(lang==='ar'?'تقييم':'évaluations'):(lang==='ar'?'لا توجد تقييمات بعد':'Aucune évaluation pour le moment');
  ratingButtons.forEach(button=>{const n=Number(button.dataset.productRating);button.classList.toggle('selected',n<=data.ownRating);button.setAttribute('aria-pressed',String(n===data.ownRating))});
  if(submit){submit.disabled=isOwner;submit.textContent=isOwner?(lang==='ar'?'لا يمكنك تقييم منتجك':'Vous ne pouvez pas évaluer votre produit'):(data.ownRating?(lang==='ar'?'تحديث تقييمي':'Modifier mon évaluation'):(lang==='ar'?'إرسال التقييم':'Envoyer mon évaluation'))}
 }catch(error){console.warn('DARNA product engagement:',error);const summary=find('#productRatingSummary');if(summary)summary.textContent=lang==='ar'?'تعذر تحميل التقييمات حالياً.':'Impossible de charger les évaluations.'}
}
function openProduct(storeId,productId,directPurchase=false,liveOverlay=false){
 const products=storeProducts[storeId]||[],p=products.find(x=>String(x.id)===String(productId));if(!p)return;
 const store=publicStores[storeId]||{},cart=getCarts()[storeId]||{};Promise.resolve(window.DarnaAuth?.getPublicProfile(store.ownerUid||storeId)).then(async owner=>{const ownerStores=await window.DarnaAuth?.listOwnerStores(store.ownerUid||storeId).catch(()=>[])||[];productShareContexts[String(storeId)]={owner,ownerStores,products};if(!liveOverlay)window.DarnaProductSeoSet?.(storeId,store,p,owner,ownerStores,products)}).catch(()=>{productShareContexts[String(storeId)]={owner:null,ownerStores:[store],products};if(!liveOverlay)window.DarnaProductSeoSet?.(storeId,store,p,null,[store],products)});
 const galleryImages=[...new Set([p.imageUrl,...(Array.isArray(p.images)?p.images:[])].filter(Boolean))].slice(0,5);
 const galleryMarkup=galleryImages.length?'<div class="product-gallery"><div class="product-gallery-main"><img class="product-detail-image" data-product-gallery-main src="'+safeImage(galleryImages[0])+'" width="800" height="800" loading="lazy" decoding="async" alt="'+safeText(p.name)+'"></div><div class="product-gallery-thumbs">'+galleryImages.map((url,index)=>'<button type="button" class="product-gallery-thumb '+(index===0?'active':'')+'" data-product-gallery="'+index+'" aria-label="Photo '+(index+1)+'"><img src="'+safeImage(url)+'" width="800" height="800" loading="lazy" decoding="async" alt=""></button>').join('')+'</div></div>':'<div class="product-detail-image product-detail-placeholder">✳</div>';
 const relatedCategory=String(p.category||store.category||'').trim().toLowerCase();
 const relatedProducts=Object.entries(storeProducts).flatMap(([relatedStoreId,items])=>items.filter(item=>item.available!==false&&!(String(relatedStoreId)===String(storeId)&&String(item.id)===String(productId))&&(String(relatedStoreId)===String(storeId)||(relatedCategory&&String(item.category||publicStores[relatedStoreId]?.category||'').trim().toLowerCase()===relatedCategory))).map(item=>({storeId:relatedStoreId,product:item,store:publicStores[relatedStoreId]||{}}))).sort((a,b)=>Number(String(b.storeId)===String(storeId))-Number(String(a.storeId)===String(storeId))).slice(0,4);
 const relatedMarkup=!liveOverlay&&relatedProducts.length?'<section class="related-products"><h3>'+(lang==='ar'?'منتجات قد تعجبك':'Vous aimerez aussi')+'</h3><div class="related-products-grid">'+relatedProducts.map(item=>'<button type="button" class="related-product-card" data-related-product="'+safeText(item.storeId)+'|'+safeText(item.product.id)+'">'+(item.product.imageUrl?'<img src="'+safeImage(item.product.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'<span class="related-product-placeholder">✦</span>')+'<strong>'+safeText(item.product.name)+'</strong><small>'+money(Number(item.product.discountPrice||item.product.price))+' TND</small></button>').join('')+'</div></section>':'';

 const content='<p class="eyebrow">'+(lang==='ar'?'منتج':'PRODUIT')+'</p><div class="product-detail-heading"><h2 id="viewTitle">'+safeText(p.name)+'</h2><div id="productRatingSummary" class="product-rating-summary product-rating-summary-hero">'+(lang==='ar'?'جاري تحميل التقييمات…':'Chargement des évaluations…')+'</div></div><div class="product-detail">'+galleryMarkup+'<div class="product-detail-info">'+(productEventLabel(p)?'<p class="product-event-label">'+safeText(productEventLabel(p))+'</p>':'')+(productPromoLabel(p)?'<p class="product-promo-label">'+safeText(productPromoLabel(p))+'</p>':'')+'<strong class="product-detail-price">'+money(Number(p.discountPrice||p.price))+' TND</strong>'+(p.discountPrice?'<del>'+money(Number(p.price))+' TND</del>':'')+(p.details?'<section class="product-detail-description"><h3>'+(lang==='ar'?'وصف المنتج':'Description')+'</h3><p>'+safeText(p.details)+'</p></section>':'')+(p.sizes?'<section class="product-detail-sizes"><h3>'+(lang==='ar'?'المقاسات المتوفرة':'Tailles disponibles')+'</h3><p>'+safeText(p.sizes)+'</p></section>':'')+(p.brand?'<p class="product-detail-brand">'+(lang==='ar'?'العلامة التجارية: ':'Marque : ')+safeText(p.brand)+'</p>':'')+(p.returnPolicyCategory==='MerchantReturnNotPermitted'?'<p class="product-return-policy">'+(lang==='ar'?'الإرجاع غير متاح لهذا المنتج':'Retours non acceptés pour ce produit')+'</p>':p.returnPolicyCategory==='MerchantReturnFiniteReturnWindow'&&Number(p.merchantReturnDays)>0?'<p class="product-return-policy">'+(lang==='ar'?'الإرجاع متاح خلال ':'Retours acceptés sous ')+Number(p.merchantReturnDays)+' '+(lang==='ar'?'يوماً':'jours')+'</p>':'')+'<p>'+safeText(p.unitLabel|| (p.unit==='kilo'?(lang==='ar'?'بالكيلوغرام':'Au kilo'):(lang==='ar'?'بالحبة':'À la pièce')))+'</p><p>'+(p.available===false?(lang==='ar'?'غير متوفر حالياً':'Indisponible'):(lang==='ar'?'متوفر':'Disponible'))+'</p><p>'+(p.deliveryAvailable?(lang==='ar'?'التوصيل متاح · معلوم التوصيل ':'Livraison disponible · Frais ')+money(Number(p.deliveryFee||0))+' TND':(lang==='ar'?'الاستلام من المتجر':'Retrait en boutique'))+'</p><p class="product-detail-store">'+(lang==='ar'?'المتجر: ':'Boutique : ')+'<button type="button" class="text-link" data-store-profile-link>'+safeText(store.store||storeId)+'</button></p></div></div><div class="product-detail-actions"><label class="product-quantity-choice">'+(lang==='ar'?'الكمية':'Quantité')+'<input id="detailQuantity" type="number" min="1" max="99" value="1"></label><div class="product-purchase-buttons"><button class="primary-action product-buy-now" id="detailAddCart" type="button" '+(p.available===false?'disabled':'')+'>'+(lang==='ar'?'اشترِ الآن':'Acheter maintenant')+' <span aria-hidden="true">→</span></button><button class="secondary-action product-add-to-cart" id="detailAddToCart" type="button" '+(p.available===false?'disabled':'')+'>'+(lang==='ar'?'أضف إلى السلة':'Ajouter au panier')+'</button></div><button class="secondary-action" id="detailOfferPrice" type="button" '+(p.available===false?'disabled':'')+'>'+(lang==='ar'?'اقترح سعرك':'Proposer mon prix')+'</button><button class="secondary-action" id="detailViewStore" type="button">'+(lang==='ar'?'زيارة المتجر':'Voir la boutique')+'</button><button class="secondary-action" id="detailShareProduct" type="button">'+(lang==='ar'?'مشاركة المنتج':'Partager le produit')+'</button></div><section id="productEngagement" class="product-engagement"><div class="product-engagement-top"><button type="button" id="productLikeButton">♡ '+(lang==='ar'?'إعجاب':'J’aime')+'</button><span id="productLikeCount">…</span></div><div class="product-rating-panel"><h3>'+(lang==='ar'?'تقييم المنتج':'Évaluation du produit')+'</h3><p class="product-rating-help">'+(lang==='ar'?'شارك رأيك لمساعدة الآخرين على الاختيار.':'Partagez votre avis pour aider les autres à choisir.')+'</p><div class="product-rating-input" role="group" aria-label="'+(lang==='ar'?'اختر تقييمك':'Votre note')+'">'+[1,2,3,4,5].map(n=>'<button type="button" data-product-rating="'+n+'" aria-label="'+n+' étoiles" title="'+n+'/5">★</button>').join('')+'</div><button class="secondary-action" id="submitProductRating" type="button">'+(lang==='ar'?'إرسال التقييم':'Envoyer mon évaluation')+'</button></div></section>'+relatedMarkup;
 renderProductSurface(content,liveOverlay);
 const surfaceRoot=getProductSurfaceRoot(liveOverlay),findSurface=selector=>surfaceRoot.querySelector(selector),allSurface=selector=>[...surfaceRoot.querySelectorAll(selector)];
 loadProductEngagement(storeId,productId,store,surfaceRoot);
 findSurface('#productLikeButton')?.addEventListener('click',async()=>{const A=window.DarnaAuth;if(!A?.getUser?.()){document.querySelector('#drawerLogout')?.click();return}const button=findSurface('#productLikeButton');button.disabled=true;try{await A.toggleProductLike(storeId,productId);await loadProductEngagement(storeId,productId,store,surfaceRoot)}catch(error){notice(lang==='ar'?'تعذر تسجيل الإعجاب. حاول مرة أخرى.':'Impossible d’enregistrer le J’aime. Réessayez.')}finally{button.disabled=false}});
 let selectedProductRating=0;
 allSurface('[data-product-rating]').forEach(button=>button.addEventListener('click',()=>{selectedProductRating=Number(button.dataset.productRating);allSurface('[data-product-rating]').forEach(item=>{item.classList.toggle('selected',Number(item.dataset.productRating)<=selectedProductRating);item.setAttribute('aria-pressed',String(Number(item.dataset.productRating)===selectedProductRating))})}));
 findSurface('#submitProductRating')?.addEventListener('click',()=>{if(!selectedProductRating){notice(lang==='ar'?'اختر عدد النجوم أولاً.':'Choisissez une note.');return}const A=window.DarnaAuth;if(!A?.getUser?.()){document.querySelector('#drawerLogout')?.click();return}const button=findSurface('#submitProductRating');button.disabled=true;requireLogin(async()=>{try{await A.saveProductRating(storeId,productId,selectedProductRating);notice(lang==='ar'?'شكراً على تقييمك.':'Merci pour votre évaluation.');await loadProductEngagement(storeId,productId,store,surfaceRoot)}catch(error){notice((lang==='ar'?'تعذر حفظ التقييم: ':'Impossible d’enregistrer : ')+(error.message||''))}finally{button.disabled=false}})});
 const selectGalleryImage=index=>{const url=galleryImages[index],main=surfaceRoot.querySelector('[data-product-gallery-main]');if(!url||!main)return;main.src=url;main.classList.remove('is-zoomed');surfaceRoot.querySelectorAll('[data-product-gallery]').forEach(item=>item.classList.toggle('active',Number(item.dataset.productGallery)===index))};
 allSurface('[data-product-gallery]').forEach(button=>button.addEventListener('click',()=>selectGalleryImage(Number(button.dataset.productGallery))));
 const galleryMain=findSurface('[data-product-gallery-main]');let galleryTouchX=0,swipeHandled=false;
 galleryMain?.addEventListener('click',()=>{if(swipeHandled){swipeHandled=false;return}galleryMain.classList.toggle('is-zoomed')});
 galleryMain?.addEventListener('touchstart',event=>{galleryTouchX=event.changedTouches[0]?.clientX||0;swipeHandled=false},{passive:true});
 galleryMain?.addEventListener('touchend',event=>{const delta=(event.changedTouches[0]?.clientX||0)-galleryTouchX;if(Math.abs(delta)>45&&galleryImages.length>1){const current=Math.max(0,galleryImages.indexOf(galleryMain.getAttribute('src')));selectGalleryImage((current+(delta<0?1:-1)+galleryImages.length)%galleryImages.length);swipeHandled=true}},{passive:true});
 allSurface('[data-related-product]').forEach(button=>button.addEventListener('click',()=>{const [relatedStoreId,relatedProductId]=button.dataset.relatedProduct.split('|');openProduct(relatedStoreId,relatedProductId)}));
 findSurface('[data-store-profile-link]')?.addEventListener('click',()=>{if(liveOverlay)document.querySelector('#liveProductModal')?.remove();openStore(storeId)});
 findSurface('#detailOfferPrice')?.addEventListener('click',()=>requireLogin(()=>{
  const price=Number(p.discountPrice||p.price);
  renderProductSurface('<p class="eyebrow">DARNA MALL · NÉGOCIATION</p><h2 id="viewTitle">'+(lang==='ar'?'اقترح سعرك':'Proposer mon prix')+'</h2><p class="view-subtitle">'+safeText(p.name)+' · '+money(price)+' TND</p><form id="priceOfferForm" class="price-offer-form"><label for="priceOfferInput">'+(lang==='ar'?'السعر الذي تقترحه (د.ت)':'Votre proposition (TND)')+'</label><input id="priceOfferInput" name="price" type="number" min="0.001" max="'+price+'" step="0.001" required><p class="settings-hint">'+(lang==='ar'?'سيصل عرضك إلى صاحب المتجر في قسم الطلبات.':'Votre proposition sera envoyée au vendeur dans ses commandes.')+'</p><button class="primary-action" type="submit">'+(lang==='ar'?'إرسال العرض':'Envoyer la proposition')+'</button></form>',liveOverlay);
  getProductSurfaceRoot(liveOverlay).querySelector('#priceOfferForm')?.addEventListener('submit',async e=>{e.preventDefault();const amount=Number(getProductSurfaceRoot(liveOverlay).querySelector('#priceOfferInput')?.value),button=e.currentTarget.querySelector('button[type=submit]');if(!Number.isFinite(amount)||amount<=0||amount>=price){notice(lang==='ar'?'يجب أن يكون عرضك أقل من السعر المعروض.':'Votre offre doit être inférieure au prix affiché.');return}button.disabled=true;try{await window.DarnaAuth.createPriceOffer({storeId,sellerUid:storeId,storeName:store.store||storeId,productId,productName:p.name,imageUrl:p.imageUrl||'',originalPrice:price,offerPrice:amount});notice(lang==='ar'?'تم إرسال عرضك إلى صاحب المتجر.':'Proposition envoyée au vendeur.');if(liveOverlay)document.querySelector('#liveProductModal')?.remove();else openOrdersPage('customer')}catch(error){notice((lang==='ar'?'تعذر إرسال العرض: ':'Envoi impossible : ')+(error.message||''));button.disabled=false}});
 }));

 findSurface('#detailViewStore')?.addEventListener('click',()=>{if(liveOverlay)document.querySelector('#liveProductModal')?.remove();openStore(storeId)});
 findSurface('#detailShareProduct')?.addEventListener('click',()=>shareProductLink(storeId,p));
 findSurface('#detailAddCart')?.addEventListener('click',()=>{const quantity=Math.max(1,Math.min(99,Number(findSurface('#detailQuantity')?.value)||1));requireLogin(()=>openCheckout(storeId,[{...p,quantity,unitPrice:Number(p.discountPrice||p.price)}],liveOverlay));});
 findSurface('#detailAddToCart')?.addEventListener('click',()=>{const quantity=Math.max(1,Math.min(99,Number(findSurface('#detailQuantity')?.value)||1)),carts=getCarts();carts[storeId]=carts[storeId]||{};carts[storeId][String(productId)]=Math.min(99,(Number(carts[storeId][String(productId)])||0)+quantity);saveCarts(carts);notice(lang==='ar'?'تمت إضافة المنتج إلى سلة هذا المتجر.':'Produit ajouté au panier de cette boutique.');});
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
 const owner=await window.DarnaAuth?.getPublicProfile(store.ownerUid||name).catch(()=>null);
 const ownerStores=await window.DarnaAuth?.listOwnerStores(store.ownerUid||name).catch(()=>[])||[];
 const rows=products.map(p=>p.available===false?'':'<article class="store-product"><a class="store-product-open" href="'+safeText(window.DarnaProductSeoUrl?.(name,store,p,owner,ownerStores,products)||'#')+'" data-open-product="'+safeText(p.id)+'">'+(p.imageUrl?'<img class="store-product-art" src="'+safeImage(p.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'<div class="store-product-art">✳</div>')+'<div class="store-product-copy"><strong>'+safeText(p.name)+'</strong>'+(p.discountPrice?'<del>'+money(Number(p.price))+' TND</del> ':'')+'<b>'+money(Number(p.discountPrice||p.price))+' <small>TND</small></b>'+(productPromoLabel(p)?'<em>'+safeText(productPromoLabel(p))+'</em>':'')+(productEventLabel(p)?'<small>'+safeText(productEventLabel(p))+'</small>':'')+'<small>'+(p.deliveryAvailable?(lang==='ar'?' · التوصيل متاح':' · Livraison disponible'):(lang==='ar'?' · الاستلام فقط':' · Retrait uniquement'))+'</small></div></a><button class="add-to-cart" data-add-product="'+safeText(p.id)+'" type="button">＋</button></article>').join('');
 const count=Object.values(cart).reduce((x,y)=>x+y,0);
 showView('<p class="eyebrow">'+(lang==='ar'?'المتجر':'BOUTIQUE')+'</p><h2 id="viewTitle">'+safeText(store.store||name)+'</h2><p class="view-subtitle">'+safeText(store.description|| (lang==='ar'?'اكتشف منتجات هذا المتجر وتواصل مع صاحبه.':'Découvrez les produits de cette boutique et contactez son propriétaire.'))+'</p>'+(store.facebookUrl||store.instagramUrl||store.tiktokUrl?'<nav class="store-social-links" aria-label="Réseaux sociaux">'+(store.facebookUrl?'<a href="'+safeText(store.facebookUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>':'')+(store.instagramUrl?'<a href="'+safeText(store.instagramUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>':'')+(store.tiktokUrl?'<a href="'+safeText(store.tiktokUrl)+'" target="_blank" rel="noopener noreferrer" aria-label="TikTok">♪</a>':'')+'</nav>':'')+'<div id="storeRatingSummary" class="store-rating-summary">'+(lang==='ar'?'جاري تحميل التقييمات…':'Chargement des avis…')+'</div><div class="store-product-list">'+(rows||'<p class="empty-state">'+(lang==='ar'?'لا توجد منتجات متاحة حالياً.':'Aucun produit disponible pour le moment.')+'</p>')+'</div><section class="store-review"><h3>'+(lang==='ar'?'قيّم هذا المتجر':'Évaluer cette boutique')+'</h3><p>'+(lang==='ar'?'اختر تقييماً من نجمة إلى خمس نجوم.':'Donnez une note de 1 à 5 étoiles.')+'</p><p id="storeRatingHint" class="store-rating-hint" aria-live="polite"></p><div class="store-rating-input">'+[1,2,3,4,5].map(n=>'<button type="button" data-store-rating="'+n+'" aria-label="'+n+' étoiles">★</button>').join('')+'</div><button class="primary-action" id="submitStoreRating" type="button">'+(lang==='ar'?'إرسال التقييم':'Envoyer mon avis')+'</button></section><div class="store-view-actions"><button class="secondary-action" id="chatWithStore" data-chat-store="'+safeText(name)+'" type="button">'+(lang==='ar'?'تحدث مع صاحب المتجر':'Contacter la boutique')+'</button><button class="secondary-action" id="reportStoreBtn" type="button">'+(lang==='ar'?'الإبلاغ عن المتجر':'Signaler la boutique')+'</button><button class="primary-action" id="openStoreCart" type="button">'+(lang==='ar'?'سلة المتجر':'Panier')+' · '+count+'</button></div>');
 const chatButton=$('#chatWithStore');
 if(chatButton)chatButton.addEventListener('click',e=>{
  e.preventDefault();
  const storeId=chatButton.dataset.chatStore;
  if(!storeId){notice(lang==='ar'?'تعذر تحديد المتجر. أعد فتح صفحة المتجر.':'Boutique introuvable. Rouvrez sa page.');return}
  requireLogin(()=>startStoreChat(storeId));
 });

 $('[data-open-product]').forEach(btn=>btn.addEventListener('click',event=>{event.preventDefault();openProduct(name,btn.dataset.openProduct)}));
 $$('[data-add-product]').forEach(btn=>btn.addEventListener('click',()=>{const id=btn.dataset.addProduct,c=getCarts();c[name]=c[name]||{};c[name][id]=(c[name][id]||0)+1;saveCarts(c);btn.textContent='✓';const count=Object.values(c[name]).reduce((sum,q)=>sum+q,0);$('#openStoreCart').textContent=(lang==='ar'?'السلة':'Panier')+' · '+count;notice(lang==='ar'?'تمت الإضافة إلى السلة.':'Article ajouté au panier.')}));
 $('#openStoreCart').addEventListener('click',()=>openCart(name));$('#reportStoreBtn').addEventListener('click',()=>requireLogin(()=>openStoreReport(name)));
 const ratingUser=window.DarnaAuth?.getUser?.()||null;
  const isStoreOwner=!!ratingUser&&(String(store.ownerUid||'')===ratingUser.uid||String(name)===ratingUser.uid);
  const ratingHint=$('#storeRatingHint'),ratingButtons=$$('[data-store-rating]'),submitRating=$('#submitStoreRating');
  let selectedRating=0;
  if(isStoreOwner){
   ratingHint.textContent=lang==='ar'?'لا يمكنك تقييم متجرك الخاص.':'Vous ne pouvez pas évaluer votre propre boutique.';
   ratingButtons.forEach(btn=>btn.disabled=true);submitRating.disabled=true;
  }else if(!ratingUser){
   ratingHint.textContent=lang==='ar'?'سجّل الدخول لتتمكن من تقييم هذا المتجر.':'Connectez-vous pour pouvoir évaluer cette boutique.';
  }else{
   ratingHint.textContent=lang==='ar'?'يمكنك تعديل تقييمك في أي وقت.':'Vous pouvez modifier votre note à tout moment.';
  }
  ratingButtons.forEach(btn=>btn.addEventListener('click',()=>{
   if(isStoreOwner)return;
   selectedRating=Number(btn.dataset.storeRating);
   ratingButtons.forEach(item=>item.classList.toggle('selected',Number(item.dataset.storeRating)<=selectedRating));
  }));
  async function loadStoreRatings(){
   const summary=$('#storeRatingSummary');if(!summary)return;
   summary.textContent=lang==='ar'?'جاري تحميل التقييمات…':'Chargement des avis…';
   try{
    const ratings=await Promise.race([window.DarnaAuth.listStoreRatings(name),new Promise((_,reject)=>setTimeout(()=>reject(new Error('ratings-timeout')),10000))]);
    if(!summary.isConnected||activeStore!==name)return;
    renderStoreRatingSummary(Array.isArray(ratings)?ratings:[]);
    if(ratingUser){
     const ownRating=(ratings||[]).find(item=>item.id===ratingUser.uid);
     if(ownRating&&Number.isInteger(Number(ownRating.stars))&&Number(ownRating.stars)>=1&&Number(ownRating.stars)<=5){
      selectedRating=Number(ownRating.stars);
      ratingButtons.forEach(item=>item.classList.toggle('selected',Number(item.dataset.storeRating)<=selectedRating));
      if(ratingHint)ratingHint.textContent=lang==='ar'?'سبق أن قيّمت هذا المتجر، يمكنك تعديل تقييمك.':'Vous avez déjà évalué cette boutique. Vous pouvez modifier votre note.';
     }
    }
   }catch(error){
    console.error('DARNA store ratings loading:',name,error);
    if(!summary.isConnected||activeStore!==name)return;
    summary.textContent=lang==='ar'?'تعذر تحميل التقييمات.':'Impossible de charger les avis.';
    const retry=document.createElement('button');retry.type='button';retry.className='secondary-action';retry.textContent=lang==='ar'?'إعادة المحاولة':'Réessayer';
    retry.addEventListener('click',()=>loadStoreRatings());summary.append(' ',retry);
   }
  }
  submitRating.addEventListener('click',()=>{
   if(isStoreOwner)return;
   if(!selectedRating){notice(lang==='ar'?'اختر عدد النجوم أولاً.':'Choisissez une note.');return}
   requireLogin(async()=>{
    const user=window.DarnaAuth?.getUser?.();
    if(!user){notice(lang==='ar'?'سجّل الدخول أولاً.':'Connectez-vous pour continuer.');return}
    if(String(store.ownerUid||'')===user.uid||String(name)===user.uid){notice(lang==='ar'?'لا يمكنك تقييم متجرك الخاص.':'Vous ne pouvez pas évaluer votre propre boutique.');return}
    submitRating.disabled=true;
    try{
     await window.DarnaAuth.saveStoreRating(name,selectedRating);
     notice(lang==='ar'?'شكراً على تقييمك.':'Merci pour votre avis.');
     await loadStoreRatings();
    }catch(error){
     console.error('DARNA store rating save:',name,error);
     const messages={'cannot-rate-own-store':lang==='ar'?'لا يمكنك تقييم متجرك الخاص.':'Vous ne pouvez pas évaluer votre propre boutique.','auth-required':lang==='ar'?'سجّل الدخول أولاً.':'Connectez-vous pour continuer.','permission-denied':lang==='ar'?'ليس لديك إذن لإرسال هذا التقييم. تحقق من قواعد Firebase المنشورة.':'Autorisation refusée. Vérifiez les règles Firebase publiées.'};
     notice(messages[error.message]||(lang==='ar'?'تعذر حفظ التقييم: ':'Impossible d’enregistrer : ')+(error.message||''));
    }finally{submitRating.disabled=false}
   });
  });
  await loadStoreRatings();
}
window.DarnaOpenStore=(storeId)=>openStore(storeId);
window.DarnaOpenProduct=async(storeId,productId)=>{storeId=String(storeId);productId=String(productId);try{if(!publicStores[storeId])publicStores[storeId]=await window.DarnaAuth.getPublicStore(storeId);if(!storeProducts[storeId])storeProducts[storeId]=await window.DarnaAuth.listProducts(storeId);if(!storeProducts[storeId].some(item=>String(item.id)===productId))storeProducts[storeId]=await window.DarnaAuth.listProducts(storeId);if(storeProducts[storeId].some(item=>String(item.id)===productId))openProduct(storeId,productId);else notice(lang==='ar'?'المنتج غير متاح حالياً.':'Produit indisponible.')}catch(error){console.warn('DARNA open product:',error);notice(lang==='ar'?'تعذر فتح المنتج حالياً.':'Impossible d’ouvrir ce produit.')}};
function openStoreReport(storeId){const store=publicStores[storeId]||{};showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+(lang==='ar'?'الإبلاغ عن متجر':'Signaler une boutique')+'</h2><p class="view-subtitle">'+safeText(store.store||storeId)+'</p><form id="storeReportForm" class="seller-form"><label>'+(lang==='ar'?'سبب البلاغ':'Motif du signalement')+'<select name="reason" required><option value="">'+(lang==='ar'?'اختر السبب':'Choisir un motif')+'</option><option value="fraud">'+(lang==='ar'?'احتيال أو تضليل':'Fraude ou tromperie')+'</option><option value="inappropriate">'+(lang==='ar'?'محتوى غير مناسب':'Contenu inapproprié')+'</option><option value="fake">'+(lang==='ar'?'متجر أو منتجات وهمية':'Boutique ou produits fictifs')+'</option><option value="other">'+(lang==='ar'?'سبب آخر':'Autre')+'</option></select></label><label>'+(lang==='ar'?'تفاصيل إضافية':'Détails complémentaires')+'<textarea name="details" maxlength="500"></textarea></label><button class="primary-action" type="submit">'+(lang==='ar'?'إرسال البلاغ':'Envoyer le signalement')+'</button></form>');$('#storeReportForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,d=new FormData(form),button=form.querySelector('button[type="submit"]');button.disabled=true;try{await window.DarnaAuth.reportStore(storeId,store.store||storeId,d.get('reason'),d.get('details'));notice(lang==='ar'?'تم إرسال البلاغ، شكراً لك.':'Signalement envoyé. Merci.');closeView()}catch(error){notice((lang==='ar'?'تعذر إرسال البلاغ: ':'Échec du signalement : ')+(error.message||''));button.disabled=false}})}
function renderStoreRatingSummary(ratings){const host=$('#storeRatingSummary');if(!host)return;const valid=(Array.isArray(ratings)?ratings:[]).filter(item=>Number.isInteger(Number(item.stars))&&Number(item.stars)>=1&&Number(item.stars)<=5),count=valid.length,avg=count?valid.reduce((sum,x)=>sum+Number(x.stars),0)/count:0;host.textContent='';if(!count){host.textContent=lang==='ar'?'لا توجد تقييمات بعد':'Aucun avis pour le moment';return}const stars=document.createElement('span');stars.className='rating-stars';stars.textContent='★'.repeat(Math.round(avg))+'☆'.repeat(5-Math.round(avg));const score=document.createElement('strong');score.textContent=' '+avg.toFixed(1)+'/5';host.append(stars,score,document.createTextNode(' · '+count+' '+(lang==='ar'?'تقييم':'avis')))}
function openCart(name){
 const products=storeProducts[name]||[],cart=getCarts()[name]||{};let total=0;
 const rows=Object.entries(cart).filter(([i,q])=>q>0).map(([i,q])=>{const p=products.find(product=>String(product.id)===String(i));if(!p)return '';const lineTotal=productQuantityTotal(p,q),unitPrice=q?lineTotal/q:0;total+=lineTotal;return '<div class="cart-row"><div><strong>'+safeText(p.name)+'</strong><span>'+money(lineTotal)+' TND · '+q+' '+(lang==='ar'?'قطعة':'article(s)')+(productPromoLabel(p)?' · '+safeText(productPromoLabel(p)):'')+'</span></div><div class="cart-controls"><button data-qty="-1" data-index="'+safeText(i)+'" type="button">−</button><b>'+q+'</b><button data-qty="1" data-index="'+safeText(i)+'" type="button">＋</button></div></div>'}).join('');
 showView('<p class="eyebrow">'+(lang==='ar'?'سلتك':'VOTRE PANIER')+'</p><h2 id="viewTitle">'+safeText(publicStores[name]?.store||name)+'</h2><p class="view-subtitle">'+(lang==='ar'?'هذه سلة خاصة بهذا المتجر، ويمكنك إضافة عدة منتجات قبل تأكيد الطلب.':'Panier de cette boutique : ajoutez plusieurs produits avant de confirmer.')+'</p>'+(rows||'<p class="empty-state">'+(lang==='ar'?'سلتك فارغة.':'Votre panier est vide.')+'</p>')+'<div class="cart-total"><span>'+(lang==='ar'?'مجموع المنتجات':'Total des articles')+'</span><strong>'+money(total)+' TND</strong></div>'+(rows?'<button class="primary-action" id="checkoutOrder" type="button">'+(lang==='ar'?'تأكيد الطلب':'Passer la commande')+'</button>':'') );
 if(rows)$('#checkoutOrder').addEventListener('click',()=>requireLogin(()=>openCheckout(name)));
 $$('[data-qty]').forEach(btn=>btn.addEventListener('click',()=>{const c=getCarts();c[name]=c[name]||{};const i=btn.dataset.index;c[name][i]=Math.max(0,(c[name][i]||0)+Number(btn.dataset.qty));if(!c[name][i])delete c[name][i];saveCarts(c);openCart(name)}));
}
function openCartOverview(){
 const carts=getCarts(),entries=Object.entries(carts).map(([storeId,items])=>({storeId,items,count:Object.values(items||{}).reduce((sum,q)=>sum+Math.max(0,Number(q)||0),0)})).filter(item=>item.count>0);
 if(!entries.length){notice(lang==='ar'?'سلة التسوق فارغة حالياً.':'Votre panier est vide pour le moment.');return}
 const current=entries.find(item=>item.storeId===activeStore);
 if(current){openCart(current.storeId);return}
 if(entries.length===1){openCart(entries[0].storeId);return}
 showView('<p class="eyebrow">DARNA MALL · PANIER</p><h2 id="viewTitle">'+(lang==='ar'?'سلال التسوق':'Vos paniers')+'</h2><p class="view-subtitle">'+(lang==='ar'?'كل متجر له سلة مستقلة. اختر السلة التي تريد فتحها.':'Chaque boutique possède son propre panier. Choisissez celui à ouvrir.')+'</p><div class="cart-store-chooser">'+entries.map(item=>'<button class="cart-store-choice" data-cart-store="'+safeText(item.storeId)+'" type="button"><span>'+safeText(publicStores[item.storeId]?.store||item.storeId)+'</span><strong>'+item.count+' '+(lang==='ar'?'منتج':'article(s)')+' ↗</strong></button>').join('')+'</div>');
 $$('[data-cart-store]').forEach(button=>button.addEventListener('click',()=>openCart(button.dataset.cartStore)));
}
let featuredIndex=0,featuredTimer=null,featuredUnsubscribe=null;
let awardCeremonyRunning=false;
function awardWeekNow(){const p=new Intl.DateTimeFormat("en-CA",{timeZone:"Africa/Tunis",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date()),o=Object.fromEntries(p.map(x=>[x.type,x.value])),d=new Date(Date.UTC(+o.year,+o.month-1,+o.day)),thursday=new Date(d);thursday.setUTCDate(d.getUTCDate()+3-((d.getUTCDay()+6)%7));const isoYear=thursday.getUTCFullYear(),jan4=new Date(Date.UTC(isoYear,0,4)),week1=new Date(jan4);week1.setUTCDate(jan4.getUTCDate()-((jan4.getUTCDay()+6)%7));return isoYear+"-W"+String(1+Math.floor((thursday-week1)/604800000)).padStart(2,"0")}
async function showWeeklyAwardCeremony(award){
 const api=window.DarnaAuth;
 if(awardCeremonyRunning||!api?.hasSeenWeeklyAwardCeremony||!api?.markWeeklyAwardCeremonySeen||award.status!=="active"||award.ceremonyEnabled===false)return;
 try{if(await api.hasSeenWeeklyAwardCeremony(award.awardWeek))return}catch(e){console.warn("Award ceremony check:",e);return}
 const candidates=(Array.isArray(award.candidateStores)&&award.candidateStores.length?award.candidateStores:[award.store]).filter(Boolean),winner=award.store;
 if(!winner||!candidates.some(s=>s.id===winner.id))return;
 awardCeremonyRunning=true;
 const ar=lang==="ar",root=document.createElement("section");
 root.className="award-ceremony";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label",ar?"حفل جوائز دارنا مول":"DARNA MALL Awards Ceremony");
 root.innerHTML='<div class="award-ceremony-lights" aria-hidden="true"></div><div class="award-ceremony-confetti" aria-hidden="true"></div><div class="award-ceremony-inner"><div class="award-ceremony-brand"><span class="award-ceremony-brand-mark">DM</span><span>DARNA MALL</span><small>WEEKLY AWARDS</small></div><div class="award-ceremony-eyebrow">'+(ar?"ليلة التميّز والإبداع":"A CELEBRATION OF EXCELLENCE")+'</div><h1 class="award-ceremony-title">'+(ar?"لحظة… نستعدّ للتتويج":"THE MOMENT IS ALMOST HERE")+'</h1><p class="award-ceremony-subtitle">'+(ar?"هذا الأسبوع تألّقت متاجرنا… وحان وقت الاحتفال بها":"This week, our boutiques shined. Let’s celebrate them.")+'</p><div class="award-ceremony-progress"><i></i></div><div class="award-ceremony-stage"><div class="award-ceremony-intro"><div class="award-ceremony-laurel">✦</div><strong>'+(ar?"من بين أفضل المتاجر":"AMONG OUR BEST BOUTIQUES")+'</strong><span>'+(ar?"نقدّم لكم المتاجر المرشّحة لهذا الأسبوع":"Presenting this week’s nominees")+'</span></div></div><div class="award-ceremony-actions"><button class="award-ceremony-sound" type="button" aria-pressed="false">♫ '+(ar?"الصوت":"Sound")+'</button><button class="award-ceremony-skip" type="button">'+(ar?"تجاوز الحفل":"Skip ceremony")+' ↗</button></div><div class="award-ceremony-footer">'+(ar?"دارنا مول — المحل متاعك":"DARNA MALL — YOUR PLACE TO SHOP")+'</div></div>';
 document.body.appendChild(root);
 try{await api.markWeeklyAwardCeremonySeen(award.awardWeek)}catch(e){console.warn("Award ceremony mark:",e)}
 const stage=root.querySelector(".award-ceremony-stage"),progress=root.querySelector(".award-ceremony-progress i"),actions=root.querySelector(".award-ceremony-actions"),title=root.querySelector(".award-ceremony-title"),subtitle=root.querySelector(".award-ceremony-subtitle"),safe=s=>safeText(s||"");
 let timer=null,closed=false,audio=null,audioOn=false,step=0;
 const close=()=>{if(closed)return;closed=true;if(timer)clearInterval(timer);if(audio){try{audio.close()}catch(e){}}root.remove();awardCeremonyRunning=false};
 const playFanfare=()=>{try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!audio)audio=new C();if(audio.state==="suspended")audio.resume();const now=audio.currentTime;[523.25,659.25,783.99,1046.5].forEach((hz,i)=>{const o=audio.createOscillator(),g=audio.createGain();o.type="sine";o.frequency.value=hz;g.gain.setValueAtTime(.0001,now+i*.19);g.gain.exponentialRampToValueAtTime(.075,now+i*.19+.04);g.gain.exponentialRampToValueAtTime(.0001,now+i*.19+.42);o.connect(g);g.connect(audio.destination);o.start(now+i*.19);o.stop(now+i*.19+.45)})}catch(e){console.warn("Award sound unavailable:",e)}};
 const soundBtn=actions.querySelector(".award-ceremony-sound");soundBtn.onclick=()=>{audioOn=!audioOn;soundBtn.setAttribute("aria-pressed",String(audioOn));soundBtn.classList.toggle("is-on",audioOn);soundBtn.textContent=(audioOn?"♫ ":"♩ ")+(ar?(audioOn?"الصوت يعمل":"الصوت متوقف"):(audioOn?"Sound on":"Sound off"));if(audioOn)playFanfare()};
 actions.querySelector(".award-ceremony-skip").onclick=close;
 const draw=(s,w)=>{stage.innerHTML='<div class="award-ceremony-candidate '+(w?"award-ceremony-winner":"")+'"><div class="award-ceremony-candidate-label">'+(w?(ar?"المتجر المتوّج":"THE WINNING BOUTIQUE"):(ar?"متجر مرشّح":"NOMINATED BOUTIQUE"))+'</div><div class="award-ceremony-avatar">'+(s.imageUrl?'<img src="'+safe(s.imageUrl)+'" alt="">':'<span>✦</span>')+'</div><strong>'+safe(s.store||s.storeName||s.name||"")+'</strong><small>'+safe(s.city||"")+'</small>'+(w?'<div class="award-ceremony-winner-seal">★</div>':'')+'</div>'};
 const reveal=()=>{if(closed)return;if(timer)clearInterval(timer);timer=null;draw(winner,true);root.classList.add("is-revealing");title.textContent=ar?"والفائز هو…":"AND THE WINNER IS…";subtitle.textContent=ar?"أفضل متجر في دارنا مول لهذا الأسبوع":"DARNA MALL BOUTIQUE OF THE WEEK";progress.style.width="100%";if(audioOn)playFanfare();actions.innerHTML='<button class="award-ceremony-sound" type="button" aria-pressed="'+audioOn+'">'+(audioOn?"♫ ":"♩ ")+(ar?(audioOn?"الصوت يعمل":"تشغيل الصوت"):(audioOn?"Sound on":"Sound"))+'</button><button class="award-ceremony-primary" type="button">'+(ar?"اكتشف المتجر الفائز":"VISIT THE WINNER")+' ↗</button><button class="award-ceremony-skip" type="button">'+(ar?"إغلاق":"Close")+'</button>';actions.children[0].onclick=()=>{audioOn=!audioOn;actions.children[0].setAttribute("aria-pressed",String(audioOn));actions.children[0].textContent=(audioOn?"♫ ":"♩ ")+(ar?(audioOn?"الصوت يعمل":"الصوت متوقف"):(audioOn?"Sound on":"Sound off"));if(audioOn)playFanfare()};actions.children[1].onclick=()=>{close();document.querySelector("[data-award-store]")?.click()};actions.children[2].onclick=close};
 const pool=candidates.filter(s=>s.id!==winner.id);if(!pool.length){draw(winner,false);timer=setTimeout(reveal,6500);return}
 const sequence=[],target=Math.max(12,Math.min(18,pool.length*2));for(let i=0;i<target;i++)sequence.push(pool[i%pool.length]);
 timer=setTimeout(()=>{if(closed)return;title.textContent=ar?"هؤلاء هم نجوم هذا الأسبوع":"MEET THIS WEEK’S NOMINEES";subtitle.textContent=ar?"كل متجر يستحقّ التقدير… لكن لقباً واحداً ينتظر صاحبه":"Every nominee deserves recognition. One will take the title.";let n=0;draw(sequence[0],false);timer=setInterval(()=>{if(closed)return;n++;if(n>=sequence.length){reveal();return}draw(sequence[n],false);progress.style.width=Math.round(n/sequence.length*88)+"%"},850)},2400);
}
async function renderMonthlyAward(){
 const host=$("#monthlyAward");if(!host||!window.DarnaAuth?.listMonthlyAwards)return;
 try{
  const awards=await window.DarnaAuth.listMonthlyAwards();
  if(!awards.length){host.innerHTML="";host.hidden=true;return}
  host.hidden=false;
  const award=awards[0],store=award.store||{},products=award.products||[];
  showWeeklyAwardCeremony(award);
  host.innerHTML='<section class="monthly-award-card"><div class="monthly-award-heading"><span>🏆 '+(lang==="ar"?"أفضل متجر هذا الأسبوع":"MEILLEURE BOUTIQUE DE LA SEMAINE")+'</span><small>'+safeText(award.awardWeek||"")+'</small></div><div class="monthly-award-store"><div class="monthly-award-store-identity">'+(store.imageUrl?'<img src="'+safeImage(store.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'<span class="monthly-award-store-placeholder">✦</span>')+'<div><h2>'+safeText(store.store||award.storeName||"DARNA MALL")+'</h2><p>'+safeText(store.city||award.storeCity||"")+'</p></div></div><button type="button" class="monthly-award-visit" data-award-store>'+ (lang==="ar"?"زيارة المتجر":"Visiter la boutique") +' ↗</button></div><div class="monthly-award-products">'+products.map(p=>'<button type="button" class="monthly-award-product" data-award-product="'+safeText(p.id)+'">'+(p.imageUrl?'<img src="'+safeImage(p.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'<span class="monthly-award-product-placeholder">✦</span>')+'<strong>'+safeText(p.name||"")+'</strong><b>'+money(Number(p.discountPrice||p.price||0))+' TND</b></button>').join("")+'</div></section>';
  host.querySelector("[data-award-store]")?.addEventListener("click",()=>openStore(award.storeId));
  host.querySelectorAll("[data-award-product]").forEach(b=>b.addEventListener("click",()=>openProduct(award.storeId,b.dataset.awardProduct)));
 }catch(error){console.error("DARNA monthly award display failed:",error);host.hidden=false;host.innerHTML='<div class="monthly-award-card"><div class="monthly-award-heading"><span>🏆 DARNA AWARDS</span></div><p style="margin:12px 0;color:#fff">تعذر تحميل جائزة الأسبوع حالياً.</p><small style="color:#f0d58d;direction:ltr;display:block;overflow-wrap:anywhere">' + safeText(error?.code||error?.message||"unknown-error") + '</small></div>'}
}
function renderFeaturedCarousel(itemsOverride){
 const host=$('#featuredCarousel');if(!host||!window.DarnaAuth?.listenFeaturedProducts)return;
 if(!Array.isArray(itemsOverride)){
  if(!featuredUnsubscribe)featuredUnsubscribe=window.DarnaAuth.listenFeaturedProducts(items=>renderFeaturedCarousel(items),error=>console.warn('À LA UNE live updates:',error));
  return;
 }
 const items=itemsOverride.filter(item=>publicStores[item.storeId]?.published===true);
 if(featuredTimer){clearInterval(featuredTimer);featuredTimer=null}
 if(!items.length){host.innerHTML='<p class="featured-empty">'+(lang==='ar'?'ستظهر هنا المنتجات المختارة بعد موافقة الإدارة.':'Les produits sélectionnés apparaîtront ici après validation.')+'</p>';return}
 featuredIndex=Math.min(featuredIndex,items.length-1);
 const show=index=>{
  featuredIndex=(index+items.length)%items.length;
  const item=items[featuredIndex],store=publicStores[item.storeId]||{},price=Number(item.discountPrice||item.price||0);
  const oldPrice=item.discountPrice&&Number(item.price)>price?'<del>'+money(Number(item.price))+' TND</del> ':'';
  host.innerHTML='<article class="featured-slide" aria-live="polite"><img class="featured-slide-image" src="'+safeImage(item.imageUrl||'',1200)+'" width="900" height="600" fetchpriority="high" decoding="async" alt="'+safeText(item.productName)+'"><div class="featured-slide-copy"><span class="featured-pill">✦ À LA UNE</span><h3>'+safeText(item.productName)+'</h3><p>'+safeText(item.storeName||store.store||'')+' · '+safeText(item.storeCity||store.city||'')+'</p><strong>'+oldPrice+money(price)+' TND</strong><button class="primary-action" type="button" data-featured-open>'+(lang==='ar'?'اكتشف المنتج':'Découvrir le produit')+' ↗</button></div></article><div class="featured-controls"><button class="featured-arrow" type="button" data-featured-prev aria-label="'+(lang==='ar'?'السابق':'Précédent')+'">‹</button><div class="featured-dots">'+items.map((_,i)=>'<button type="button" class="featured-dot '+(i===featuredIndex?'active':'')+'" data-featured-index="'+i+'" aria-label="'+(lang==='ar'?'العنصر ':'Élément ')+(i+1)+'" aria-current="'+(i===featuredIndex?'true':'false')+'"></button>').join('')+'</div><span>'+(featuredIndex+1)+' / '+items.length+'</span><button class="featured-arrow" type="button" data-featured-next aria-label="'+(lang==='ar'?'التالي':'Suivant')+'">›</button></div>';
  host.querySelector('[data-featured-open]')?.addEventListener('click',()=>{if(storeProducts[item.storeId]?.some(p=>p.id===item.productId))openProduct(item.storeId,item.productId);else openStore(item.storeId)});
  host.querySelector('[data-featured-prev]')?.addEventListener('click',()=>show(featuredIndex-1));
  host.querySelector('[data-featured-next]')?.addEventListener('click',()=>show(featuredIndex+1));
  host.querySelectorAll('[data-featured-index]').forEach(button=>button.addEventListener('click',()=>show(Number(button.dataset.featuredIndex))));
 };
 show(featuredIndex);
 const stop=()=>{if(featuredTimer){clearInterval(featuredTimer);featuredTimer=null}};
 const start=()=>{stop();if(items.length>1&&!document.hidden)featuredTimer=setInterval(()=>show(featuredIndex+1),5000)};
 host.onpointerenter=stop;host.onpointerleave=start;host.onfocusin=stop;host.onfocusout=start;host.ontouchstart=stop;host.ontouchend=()=>setTimeout(start,1800);start();
}
function renderExpressHome(){
 const auth=window.DarnaAuth;
 const render=()=>{
  const categories=[['all',lang==='ar'?'الكل':'Tout'],['traiteur','TRAITEUR'],['promo','PROMO'],['fetes',lang==='ar'?'أعياد ومناسبات':'Fêtes & événements'],['food',translations[lang].food],['craft',translations[lang].craft],['fashion',translations[lang].fashion],['local',translations[lang].local],['services',translations[lang].services],['other',lang==='ar'?'متنوع':'Autres']];
  const regions=[...new Set(Object.values(publicStores).map(s=>String(s.city||'').trim()).filter(Boolean))].sort((x,y)=>x.localeCompare(y));
  const expressHost=$('#expressHome');if(!expressHost)return;
  expressHost.innerHTML='<section class="express-explorer"><div class="express-hero"><div class="express-hero-orb">⌖</div><p class="eyebrow">DARNA MALL · EXPRESS</p><h2 id="viewTitle">'+(lang==='ar'?'اكتشف المشاريع القريبة منك':'Explorez les projets près de vous')+'</h2><p>'+(lang==='ar'?'ابحث بين المنتجات والمتاجر التونسية، واكتشف كل منتج حسب القسم والمنطقة.':'Recherchez parmi les produits et boutiques, par catégorie et par région.')+'</p><div class="express-search"><span>⌕</span><input id="expressSearch" type="search" placeholder="'+(lang==='ar'?'شنوة تحب تكتشف؟ منتج، متجر، قسم…':'Un produit, une boutique, une catégorie…')+'" autocomplete="off"><button id="expressClear" type="button" aria-label="'+(lang==='ar'?'مسح البحث':'Effacer')+'">×</button></div><label class="express-region-label">'+(lang==='ar'?'المنطقة':'Région')+'<select id="expressRegion"><option value="">'+(lang==='ar'?'كل تونس':'Toute la Tunisie')+'</option>'+regions.map(r=>'<option value="'+safeText(r)+'">'+safeText(governorateLabel(r))+'</option>').join('')+'</select></label></div><div class="express-category-row" id="expressCategories">'+categories.map(([key,label])=>'<button type="button" class="express-category '+(key==='all'?'active':'')+'" data-express-category="'+key+'">'+safeText(label)+'</button>').join('')+'</div><div class="express-results-head"><div><p class="eyebrow">'+(lang==='ar'?'اكتشف واختار':'TROUVEZ VOTRE PÉPITE')+'</p><h3>'+(lang==='ar'?'منتجات ومتاجر':'Produits & boutiques')+'</h3></div><span id="expressCount"></span></div><div class="express-product-grid" id="expressProducts"></div><div class="express-empty" id="expressEmpty" hidden><span>⌕</span><strong>'+(lang==='ar'?'ما لقيناش نتائج':'Aucun résultat trouvé')+'</strong><p>'+(lang==='ar'?'جرّب كلمة أخرى أو غيّر القسم والمنطقة.':'Essayez un autre mot ou modifiez la catégorie et la région.')+'</p></div><p class="express-footnote">'+(lang==='ar'?'النتائج تعرض المنتجات المتاحة من المتاجر المنشورة.':'Résultats issus des boutiques publiées et des produits disponibles.')+'</p></section>';
  let selected='all';
  const input=$('#expressSearch'),region=$('#expressRegion'),grid=$('#expressProducts');
  const products=[];
  Object.entries(publicStores).forEach(([storeId,store])=>(storeProducts[storeId]||[]).forEach(p=>{if(p.available===false)return;products.push({storeId,store,p,category:categoryKey(p.category||store.category)});}));
  const draw=()=>{
   const q=input.value.trim().toLocaleLowerCase(),r=region.value;
   const matches=products.filter(x=>{
    const hay=[x.p.name,x.p.description,x.p.details,x.store.store,x.store.city,categoryLabel(x.p.category||x.store.category),x.p.category].join(' ').toLocaleLowerCase();
    const specialMatch=selected==='promo'?(!!x.p.discountPrice||x.p.promoType==='bundle'):selected==='traiteur'?(x.store.storeType==='traiteur'||x.p.marketplaceSection==='traiteur'):selected==='fetes'?(x.p.marketplaceSection==='fetes'||(x.p.eventCategory&&x.p.eventCategory!=='none')):x.category===selected;
    return (selected==='all'||specialMatch)&&(!r||x.store.city===r)&&(!q||hay.includes(q));
   });
   grid.innerHTML=matches.map(x=>'<article class="express-product-card" data-express-product="'+safeText(x.p.id)+'" data-express-store="'+safeText(x.storeId)+'"><button class="express-product-open" type="button" aria-label="'+safeText(x.p.name)+'"><div class="express-product-image">'+(x.p.imageUrl?'<img src="'+safeImage(x.p.imageUrl)+'" width="800" height="800" decoding="async" alt="'+safeText(x.p.name)+'" loading="lazy">':'<span>✳</span>')+(productPromoLabel(x.p)?'<b>PROMO</b>':'')+'</div><div class="express-product-info"><span class="express-product-category">'+safeText(categoryLabel(x.p.category||x.store.category)|| (lang==='ar'?'متنوع':'Autres'))+'</span><h4>'+safeText(x.p.name)+'</h4><p>'+safeText(x.store.store)+' · '+safeText(governorateLabel(x.store.city||''))+'</p><strong>'+money(Number(x.p.discountPrice||x.p.price||0))+' <small>TND</small></strong>'+(productPromoLabel(x.p)?'<em>'+safeText(productPromoLabel(x.p))+'</em>':'')+(productEventLabel(x.p)?'<small>'+safeText(productEventLabel(x.p))+'</small>':'')+'</div></button></article>').join('');
   $('#expressCount').textContent=matches.length+' '+(lang==='ar'?'منتج':'produit(s)');
   $('#expressEmpty').hidden=matches.length>0;
   grid.querySelectorAll('[data-express-product]').forEach(card=>card.addEventListener('click',()=>openProduct(card.dataset.expressStore,card.dataset.expressProduct,true)));
  };
  $('#expressCategories').querySelectorAll('[data-express-category]').forEach(btn=>btn.addEventListener('click',()=>{$('#expressCategories').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===btn));selected=btn.dataset.expressCategory;draw()}));
  input.addEventListener('input',draw);region.addEventListener('change',draw);
  $('#expressClear').addEventListener('click',()=>{input.value='';region.value='';selected='all';$('#expressCategories').querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.expressCategory==='all'));draw();input.focus()});
  draw();
 };
 // DARNA EXPRESS is rendered from the home marketplace. Calling renderMarketplace()
 // here would recurse because renderMarketplace() calls renderExpressHome() on completion.
 render();
}
function openExpressExplorer(){const section=$('#expressHome'),scroller=$('#app');if(!section||!scroller)return;const sectionTop=section.getBoundingClientRect().top-scroller.getBoundingClientRect().top+scroller.scrollTop;scroller.scrollTo({top:Math.max(0,sectionTop),behavior:'auto'});}
function createMarketplaceProductCard(storeId,p,store,category){
 const product=document.createElement('article');product.className='product-card';product.dataset.name=(p.name+' '+store.store+' '+store.city).toLowerCase();product.dataset.category=category;product.dataset.storeName=storeId;
 product.innerHTML='<div class="product-photo">'+(p.imageUrl?'<img src="'+safeImage(p.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="'+safeText(p.name)+'" style="width:100%;height:100%;object-fit:cover">':'<span class="photo-symbol">✳</span>')+(productPromoLabel(p)?'<span class="product-tag">'+safeText(productPromoLabel(p))+'</span>':'')+'</div><div class="product-info">'+(productEventLabel(p)?'<p class="product-event-label">'+safeText(productEventLabel(p))+'</p>':'')+'<p class="product-place">'+safeText(store.city||'')+' · <button class="text-link" data-store-link="'+safeText(storeId)+'" type="button">'+safeText(store.store)+'</button></p><h3>'+safeText(p.name)+'</h3><div class="product-bottom"><strong>'+(p.discountPrice?'<del>'+money(Number(p.price))+'</del> ':'')+money(Number(p.discountPrice||p.price))+' <small>TND</small></strong><span>'+(p.deliveryAvailable?'Livraison':'Retrait')+'</span></div></div>';
 product.addEventListener('click',e=>{if(e.target.closest('[data-store-link]'))return;openProduct(storeId,p.id,true)});product.querySelector('[data-store-link]').addEventListener('click',e=>{e.stopPropagation();openStore(storeId)});return product;
}
function createMarketplaceFeedPost(storeId,p,store,entry,category){
 const post=document.createElement('article');
 post.className='product-card feed-post';
 post.dataset.name=(p.name+' '+store.store+' '+store.city+' '+(p.details||'')).toLocaleLowerCase();
 post.dataset.category=category;
 post.dataset.storeName=storeId;
 const rating=entry.ratingCount
  ?'<span class="feed-rating-stars" aria-label="'+entry.ratingAverage.toFixed(1)+' sur 5">★ ★ ★ ★ ★</span><strong>'+entry.ratingAverage.toFixed(1)+'/5</strong><small>· '+entry.ratingCount+' '+(lang==='ar'?'تقييم':'avis')+'</small>'
  :(lang==='ar'?'لا توجد تقييمات بعد':'Aucun avis pour le moment');
 post.innerHTML=
  '<header class="feed-store-head">'+
   '<span class="feed-store-avatar">'+(store.imageUrl?'<img src="'+safeImage(store.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':safeText((store.store||'D').slice(0,1).toUpperCase()))+'</span>'+
   '<span class="feed-store-meta"><button class="text-link feed-store-name" data-store-link="'+safeText(storeId)+'" type="button">'+safeText(store.store)+'</button><span class="feed-store-rating">'+rating+'</span></span>'+
   '<span class="feed-store-mark" aria-hidden="true">✦</span>'+
  '</header>'+
  '<div class="feed-product-photo">'+(p.imageUrl?'<img src="'+safeImage(p.imageUrl)+'" width="800" height="800" decoding="async" alt="'+safeText(p.name)+'" loading="lazy">':'<span>✳</span>')+(productPromoLabel(p)?'<span class="product-tag">'+safeText(productPromoLabel(p))+'</span>':'')+'</div>'+
  '<div class="feed-product-copy">'+
   (productEventLabel(p)?'<p class="product-event-label">'+safeText(productEventLabel(p))+'</p>':'')+
   '<h3>'+safeText(p.name)+'</h3>'+
   '<p class="feed-product-description">'+safeText(p.details|| (lang==='ar'?'اكتشف تفاصيل هذا المنتج لدى المتجر.':'Découvrez les détails de ce produit auprès de la boutique.'))+'</p>'+
   '<div class="feed-product-footer"><strong>'+(p.discountPrice?'<del>'+money(Number(p.price))+'</del> ':'')+money(Number(p.discountPrice||p.price))+' <small>TND</small></strong><div class="feed-product-actions"><button class="feed-view-product" type="button">'+(lang==='ar'?'عرض المنتج':'Voir le produit')+' <span>↗</span></button><button class="feed-order-product" data-feed-order type="button">'+(lang==='ar'?'اطلب الآن':'Commander')+'</button></div></div>'+
  '</div>';
 post.addEventListener('click',event=>{if(event.target.closest('[data-store-link],[data-feed-order]'))return;openProduct(storeId,p.id,true)});
 post.querySelector('[data-store-link]').addEventListener('click',event=>{event.stopPropagation();openStore(storeId)});
 post.querySelector('[data-feed-order]')?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();if(p.available===false){notice(lang==='ar'?'هذا المنتج غير متوفر حالياً.':'Ce produit est indisponible.');return}requireLogin(()=>openCheckout(storeId,[{...p,quantity:1,unitPrice:Number(p.discountPrice||p.price)}]))});
 return post;
}
function festivalDateValue(value,isEnd=false){
 if(!value)return NaN;
 if(/^\d{4}-\d{2}-\d{2}$/.test(String(value)))return new Date(String(value)+(isEnd?'T23:59:59.999':'T00:00:00')).getTime();
 const time=Date.parse(value);return Number.isFinite(time)?time:NaN;
}
function renderSeasonSchedule(settings){
 const section=$('.season-zone');if(!section)return [];
 const now=Date.now(),items=Array.isArray(settings?.occasions)?settings.occasions:[];
 const active=items.filter(item=>{
  if(item.enabled===false)return false;
  if(settings?.autoActivate===false)return true;
  const start=festivalDateValue(item.startAt||item.start,false),end=festivalDateValue(item.endAt||item.end,true);
  return Number.isFinite(start)&&Number.isFinite(end)&&now>=start&&now<=end;
 });
 section.hidden=active.length===0;
 if(window.__darnaFestivalTimer)clearTimeout(window.__darnaFestivalTimer);
 if(settings?.autoActivate!==false){
  const boundaries=items.filter(item=>item.enabled!==false).flatMap(item=>{const start=festivalDateValue(item.startAt||item.start,false),end=festivalDateValue(item.endAt||item.end,true);return [start,end+1].filter(time=>Number.isFinite(time)&&time>now)});
  if(boundaries.length){const next=Math.min(...boundaries);window.__darnaFestivalTimer=setTimeout(()=>renderMarketplace(),Math.min(Math.max(1000,next-now+250),2147483647))}
 }
 const heading=section.querySelector('[data-i18n="seasonTitle"]'),copy=section.querySelector('.zone-subtitle');
 let badge=section.querySelector('.season-active-events');
 if(!badge){badge=document.createElement('div');badge.className='season-active-events';const zoneHeading=section.querySelector('.zone-heading');if(zoneHeading)zoneHeading.insertAdjacentElement('afterend',badge)}
 const lead=active[0]||null;
 const eventText=[lead?.name,lead?.category,lead?.theme].filter(Boolean).join(' ').toLocaleLowerCase();
 const category=String(lead?.category||'').toLowerCase();
 const name=String(lead?.name||'').toLocaleLowerCase();
 const match=(pattern)=>pattern.test(eventText);
 let eventType='other';
 if(category==='new-year'||match(/new.?year|nouvel.?an|bonne.?ann[eé]e|رأس.?السنة|راس.?السنة|السنة.?الجديدة/))eventType='new-year';
 else if(category==='ramadan'||match(/ramadan|رمضان/))eventType='ramadan';
 else if(category==='eid-fitr'||match(/a[iï]d.?el.?fitr|عيد.?الفطر/))eventType='eid-fitr';
 else if(category==='eid-adha'||match(/a[iï]d.?el.?adha|عيد.?الأضحى|عيد.?الاضحى/))eventType='eid-adha';
 else if(category==='valentines-day'||category==='saint-valentin'||match(/valentine|saint.?valentin|f[eê]te.?des.?amoureux|عيد.?الحب/))eventType='valentines-day';
 else if(category==='mothers-day'||match(/mother.?s.?day|f[eê]te.?des.?m[eè]res|عيد.?الأم/))eventType='mothers-day';
 else if(match(/mawlid|mouled|المولد|عصيدة.?الزقوقو/))eventType='mawlid';
 else if(match(/back.?to.?school|rentr[eé]e|school|العودة.?المدرسية|المدرسة/))eventType='school';
 else if(match(/summer|[eé]t[eé]|الصيف/))eventType='summer';
 else if(category==='wedding'||match(/wedding|mariage|عرس|زفاف/))eventType='wedding';
 else if(category==='birthday'||match(/birthday|anniversaire|عيد.?ميلاد/))eventType='birthday';
 else if(category==='graduation'||match(/graduation|dipl[oô]me|تخرّج|تخرج/))eventType='graduation';
 section.dataset.seasonTheme=lead?.theme||'emerald';
 section.dataset.seasonEvent=eventType;
 section.classList.toggle('season-new-year',eventType==='new-year');
 section.classList.toggle('season-themed',!!lead);
 const frame=section.querySelector('.season-frame');
 if(frame){
  let festive=frame.querySelector('.season-festive-layer');
  const ornaments={
   'new-year':'<span class="sf-clock ny-clock">12:00</span><span class="sf-symbol ny-firework ny-firework-one">✳</span><span class="sf-symbol ny-firework ny-firework-two">✴</span><span class="sf-fall">✦　·　✧　·　✦</span><span class="sf-fall sf-fall-two">·　✧　·　✦</span>',
   'ramadan':'<span class="sf-moon">☾</span><span class="sf-lantern sf-one">🪔</span><span class="sf-lantern sf-two">🪔</span><span class="sf-stars">✦　✧　✦　✧　✦</span>',
   'eid-fitr':'<span class="sf-moon">☾</span><span class="sf-balloons">🎈　🎈</span><span class="sf-sweets">🍬　🍪　🍬</span><span class="sf-stars">✦　✧　✦</span>',
   'eid-adha':'<span class="sf-moon">☾</span><span class="sf-sheep">🐑</span><span class="sf-pattern">✧　❈　✧　❈</span>',
   'mawlid':'<span class="sf-bowl">🥣</span><span class="sf-candles">🕯　🕯</span><span class="sf-stars">✦　✧　✦</span>',
   'school':'<span class="sf-school">🎒　✏️　📚</span><span class="sf-school-fall">✎　▤　✦</span>',
   'summer':'<span class="sf-sun">☀</span><span class="sf-waves">〰　〰　〰</span><span class="sf-beach">🌊　☼</span>',
   'valentines-day':'<span class="sf-valentine-roses">🌹　💐　🌹</span><span class="sf-valentine-hearts">♥　♡　♥　♡　♥</span><span class="sf-valentine-love">💌　❤</span>',
   'mothers-day':'<span class="sf-flowers">🌸　🌷　🌸</span><span class="sf-hearts">♥　♡　♥</span>',
   'wedding':'<span class="sf-rings">♕　❀　♕</span><span class="sf-hearts">♡　♥　♡</span>',
   'birthday':'<span class="sf-cake">🎂</span><span class="sf-balloons">🎈　🎈</span><span class="sf-fall">✦　·　✧　·</span>',
   'graduation':'<span class="sf-cap">🎓</span><span class="sf-stars">✦　✧　✦　✧</span>',
   'other':'<span class="sf-balloons">🎈　🎈</span><span class="sf-fall">✦　·　✧　·　✦</span><span class="sf-stars">✧　✦　✧</span>'
  };
  const layerMarkup='<div class="sf-ribbon ny-ribbon ny-ribbon-left"></div><div class="sf-ribbon ny-ribbon ny-ribbon-right"></div><div class="sf-lights ny-light-string"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><span class="sf-hanging ny-hanging ny-hanging-left">✦</span><span class="sf-hanging ny-hanging ny-hanging-right">❋</span>'+(ornaments[eventType]||ornaments.other);
  if(lead){
   if(!festive){festive=document.createElement('div');festive.className='season-festive-layer';festive.setAttribute('aria-hidden','true');frame.insertBefore(festive,frame.firstChild)}
   festive.dataset.event=eventType;festive.innerHTML=layerMarkup;
  }else if(festive){festive.remove()}
  if(lead){
   section.classList.remove('season-in-view');
   if(window.__darnaSeasonObserver)window.__darnaSeasonObserver.disconnect();
   if('IntersectionObserver' in window){window.__darnaSeasonObserver=new IntersectionObserver(entries=>entries.forEach(entry=>section.classList.toggle('season-in-view',entry.isIntersecting)),{threshold:.12});window.__darnaSeasonObserver.observe(section)}
   else section.classList.add('season-in-view');
   if(!section.dataset.seasonEntrancePlayed){section.dataset.seasonEntrancePlayed='1';section.classList.add('season-entrance');setTimeout(()=>section.classList.remove('season-entrance'),1300)}
  }else{section.classList.remove('season-in-view','season-entrance')}
 }
 if(active.length){
  if(heading)heading.textContent=active.length===1?active[0].name:(lang==='ar'?'مناسباتنا الحالية':'Nos fêtes du moment');
  if(copy)copy.textContent=active.map(x=>x.name).join(' · ');
  badge.innerHTML=active.map(x=>'<span class="season-active-chip"><i></i>'+safeText(x.name)+'</span>').join('');
  section.classList.add('season-is-active');
 }else{
  if(heading)heading.textContent=lang==='ar'?'الأعياد والمواسم':'Fêtes & occasions';
  if(copy)copy.textContent=lang==='ar'?'أفكار وإبداعات تناسب كل موسم':'Des idées et créations pour chaque saison';
  badge.innerHTML='';
  section.classList.remove('season-is-active');
 }
 return active;
}
async function renderMarketplace(){
 try{
  const auth=window.DarnaAuth;if(!auth?.listPublicStores)return;
  const [stores,festivalSettings]=await Promise.all([auth.listPublicStores(),auth.getFestivalSettings?auth.getFestivalSettings().catch(error=>{console.warn('Festival schedule:',error);return null}):Promise.resolve(null)]);const activeFestivals=renderSeasonSchedule(festivalSettings);const productsHost=$('#productGrid'),storesHost=$('#stores'),feedHost=$('#productFeedList');
  productsHost.innerHTML='';storesHost.innerHTML='';if(feedHost)feedHost.innerHTML='';
  const fetesHost=$('#fetesProducts'),promoHost=$('#promoProducts');
  if(fetesHost)fetesHost.innerHTML='';if(promoHost)promoHost.innerHTML='';
  Object.keys(storeProducts).forEach(k=>delete storeProducts[k]);Object.keys(publicStores).forEach(k=>delete publicStores[k]);
  const storeData=await Promise.all(stores.map(async store=>{const [products,ratings]=await Promise.all([auth.listProducts(store.id),auth.listStoreRatings(store.id).catch(error=>{console.warn('Store ratings:',store.id,error);return []})]);const ratingCount=ratings.length,ratingAverage=ratingCount?ratings.reduce((sum,r)=>sum+Number(r.stars||0),0)/ratingCount:0;return {store,products,ratingCount,ratingAverage}}));
  let displayedProducts=0;const HOME_PRODUCT_LIMIT=30;
  for(const entry of storeData){
   const store=entry.store,category=categoryKey(store.category);publicStores[store.id]=store;storeProducts[store.id]=entry.products.map(p=>({...p,price:Number(p.price),place:store.city||'',category}));
   const card=document.createElement('article');card.className='store-card';card.dataset.storeName=store.id;card.dataset.category=category;card.dataset.store=(store.store+' '+categoryLabel(store.category)+' '+store.city).toLowerCase();
   card.innerHTML='<div class="store-avatar store-four">'+(store.imageUrl?'<img src="'+safeImage(store.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="'+safeText(store.store)+'">':'✳')+'</div><div class="store-details"><h3>'+safeText(store.store)+'</h3><p>'+safeText(categoryLabel(store.category))+'</p><span>'+safeText(governorateLabel(store.city))+'</span><small class="store-card-rating">'+(entry.ratingCount?'★ '+entry.ratingAverage.toFixed(1)+'/5 · '+entry.ratingCount+' '+(lang==='ar'?'تقييم':'avis'):(lang==='ar'?'لا توجد تقييمات':'Pas encore d’avis'))+'</small></div><span class="store-arrow">↗</span>';
   card.addEventListener('click',()=>openStore(store.id));storesHost.appendChild(card);
   for(const p of storeProducts[store.id]){
    if(p.available===false)continue;
    const isPromo=(Number(p.discountPrice)>0&&Number(p.discountPrice)<Number(p.price))||(p.promoType==='bundle'&&Number(p.packPrice)>0);
    const isFetes=activeFestivals.length?(activeFestivals.some(event=>!event.category?(p.eventCategory&&p.eventCategory!=='none'):event.category!=='other'?p.eventCategory===event.category:(p.eventCategory==='other'&&String(p.eventName||'').trim().toLocaleLowerCase()===String(event.name||'').trim().toLocaleLowerCase()))):(p.marketplaceSection==='fetes'||(p.eventCategory&&p.eventCategory!=='none'));
    if(isFetes&&fetesHost)fetesHost.appendChild(createMarketplaceProductCard(store.id,p,store,category));
    if(isPromo&&promoHost)promoHost.appendChild(createMarketplaceProductCard(store.id,p,store,category));
    if(feedHost)feedHost.appendChild(createMarketplaceFeedPost(store.id,p,store,entry,category));
    if(displayedProducts<HOME_PRODUCT_LIMIT){productsHost.appendChild(createMarketplaceProductCard(store.id,p,store,category));displayedProducts++}
   }
  }
  applyMarketplaceFilters();
  $('#emptyState').hidden=productsHost.children.length>0;
  const fetesEmpty=$('#fetesEmpty'),promoEmpty=$('#promoEmpty'),feedEmpty=$('#feedEmpty');
  if(feedEmpty)feedEmpty.hidden=!!feedHost?.children.length;
  if(fetesEmpty)fetesEmpty.hidden=!!fetesHost?.children.length;
  if(promoEmpty)promoEmpty.hidden=!!promoHost?.children.length;
  if(!stores.length){storesHost.innerHTML='<p class="empty-state">'+(lang==='ar'?'لا توجد متاجر منشورة بعد.':'Aucune boutique publiée pour le moment.')+'</p>'}
  if(!productsHost.children.length){productsHost.innerHTML='<p class="empty-state">'+(lang==='ar'?'لا توجد منتجات منشورة بعد.':'Aucun produit publié pour le moment.')+'</p>'}
  renderExpressHome();
  await renderFeaturedCarousel();
  await renderMonthlyAward();
 }catch(error){console.error('Marketplace loading:',error);notice(lang==='ar'?'تعذر تحميل المتاجر حالياً.':'Impossible de charger les boutiques pour le moment.')}
}
window.addEventListener('darna-auth-changed',()=>renderMarketplace());
$$('.store-card').forEach(card=>card.addEventListener('click',()=>openStore(card.dataset.storeName)));
$$('[data-open-store]').forEach(btn=>btn.addEventListener('click',()=>openStore(btn.dataset.openStore)));
$$('.product-card').forEach(card=>{const name=card.dataset.storeName;const title=card.querySelector('h3')?.textContent||'Produit';card.addEventListener('click',e=>{openStore(name)})});


const sellerProfileKey='darna-seller-profile-v2';
let sellerOrdersLiveUnsubscribe=null;
let activeSellerStoreId=null;
const sellerCopy={
 fr:{space:'ESPACE VENDEUR',create:'Créons votre boutique',intro:'Présentez votre activité aux clients de DARNA MALL.',storeName:'Nom de la boutique',ownerName:'Votre nom',phone:'Téléphone / WhatsApp',category:'Spécialité',city:'Ville / région',description:'Description de la boutique',createBtn:'Créer ma boutique',dashboard:'Tableau de bord',welcome:'Bienvenue',products:'Produits',orders:'Commandes',addProduct:'Ajouter un produit',manageProducts:'Mes produits',storeSettings:'Paramètres boutique',noProducts:'Vous n’avez pas encore ajouté de produits.',productName:'Nom du produit',productDescription:'Description du produit',productDescriptionExample:'Ex. : Sac fait main en cuir, disponible en noir et beige.',price:'Prix (TND)',unit:'Unité de vente',piece:'À la pièce',kilo:'Au kilo',availability:'Produit disponible',saveProduct:'Enregistrer le produit',cancel:'Annuler',saved:'Boutique enregistrée sur cet appareil.',productSaved:'Produit ajouté à votre liste.',coming:'Cette rubrique sera activée avec le système de commandes.',empty:'Aucun produit pour le moment',categoryChoose:'Choisir une spécialité',food:'Cuisine & fait maison',craft:'Artisanat',fashion:'Mode & accessoires',local:'Produits locaux',services:'Services & événements',storeType:'Type d’activité',chooseStoreType:'Choisir le type de boutique',classicStore:'Boutique classique',couture:'Couture & retouches',clothingSeller:'Vente de vêtements',specialties:'Spécialités proposées',traiteurSpecialties:'Plats, pâtisseries, buffets, menus et événements',coutureSpecialties:'Confection, retouches, vêtements sur mesure',clothingSpecialties:'Vêtements femme, homme, enfant, accessoires',serviceModes:'Modes de service',serviceModesHint:'Retrait, livraison, sur place…',leadTime:'Délai de préparation',leadTimeHint:'Ex. 24 h, 48 h, sur commande',capacity:'Capacité (personnes), si applicable',productKind:'Type de produit',productDetails:'Détails / composition',serves:'Nombre de personnes',preparationTime:'Délai de préparation',sizes:'Tailles / mesures'},
 ar:{space:'فضاء صاحب المشروع',create:'لننشئ متجرك',intro:'عرّف بنشاطك واعرض منتجاتك لحرفاء دارنا مول.',storeName:'اسم المتجر',ownerName:'اسمك الكامل',phone:'الهاتف / واتساب',category:'اختصاص المشروع',city:'المدينة / الولاية',description:'نبذة عن المتجر',createBtn:'إنشاء متجري',dashboard:'لوحة التحكم',welcome:'مرحباً',products:'المنتجات',orders:'الطلبات',addProduct:'إضافة منتج',manageProducts:'منتجاتي',storeSettings:'إعدادات المتجر',noProducts:'لم تضف أي منتجات بعد.',productName:'اسم المنتج',productDescription:'وصف المنتج',productDescriptionExample:'مثال: حقيبة يدوية من الجلد، متوفرة بالأسود والبيج.',price:'السعر (د.ت)',unit:'طريقة البيع',piece:'بالحبة',kilo:'بالكيلوغرام',availability:'المنتج متوفر',saveProduct:'حفظ المنتج',cancel:'إلغاء',saved:'تم حفظ بيانات المتجر على هذا الجهاز.',productSaved:'تمت إضافة المنتج إلى قائمتك.',coming:'سيتم تفعيل هذا القسم عند ربط نظام الطلبات.',empty:'لا توجد منتجات حالياً',categoryChoose:'اختر الاختصاص',food:'مأكولات ومنتجات منزلية',craft:'صناعات يدوية',fashion:'أزياء وإكسسوارات',local:'منتجات محلية',services:'خدمات ومناسبات',storeType:'نوع النشاط',chooseStoreType:'اختر نوع المتجر',classicStore:'متجر عادي',couture:'خياطة وتعديلات',clothingSeller:'بيع الملابس',specialties:'الاختصاصات والخدمات',traiteurSpecialties:'أطباق، حلويات، بوفيهات، قوائم وخدمات مناسبات',coutureSpecialties:'تفصيل، تعديلات، ملابس حسب الطلب',clothingSpecialties:'ملابس نساء، رجال، أطفال وإكسسوارات',serviceModes:'طرق تقديم الخدمة',serviceModesHint:'استلام، توصيل، في مكان المناسبة…',leadTime:'مدة التحضير',leadTimeHint:'مثلاً 24 ساعة أو 48 ساعة أو حسب الطلب',capacity:'القدرة الاستيعابية بالأشخاص',productKind:'نوع المنتج',productDetails:'التفاصيل / المكونات',serves:'عدد الأشخاص',preparationTime:'مدة التحضير',sizes:'المقاسات / الأحجام'}
};
const sellerText=()=>sellerCopy[lang]||sellerCopy.fr;
const readSellerProfile=(uid=window.DarnaAuth?.getUser()?.uid)=>{if(!uid)return null;try{return JSON.parse(localStorage.getItem(sellerProfileKey+':'+uid)||'null')}catch(e){return null}};

function normalizeSocialUrl(value,platform){const raw=String(value||'').trim();if(!raw)return '';let url;try{url=new URL(/^https?:\/\//i.test(raw)?raw:'https://'+raw)}catch(error){throw new Error(lang==='ar'?'رابط '+platform+' غير صالح.':'Lien '+platform+' invalide.')}if(url.protocol!=='https:')throw new Error(lang==='ar'?'يجب أن يبدأ الرابط بـ HTTPS.':'Le lien doit utiliser HTTPS.');const host=url.hostname.toLowerCase().replace(/^www\./,'');const allowed={facebook:['facebook.com','m.facebook.com','fb.com','fb.me'],instagram:['instagram.com'],tiktok:['tiktok.com','vm.tiktok.com']}[platform];if(!allowed.some(domain=>host===domain||host.endsWith('.'+domain)))throw new Error(lang==='ar'?'أدخل رابط '+platform+' الرسمي فقط.':'Saisissez un lien officiel '+platform+' uniquement.');return url.href.slice(0,300)}
const safeText=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function openSellerSpace(){requireLogin(openSellerSpaceAuthenticated)}
async function openSellerSpaceAuthenticated(selectedStoreId=null,createNew=false){
 if(sellerOrdersLiveUnsubscribe){sellerOrdersLiveUnsubscribe();sellerOrdersLiveUnsubscribe=null}
 sellerSubView=false;const t=sellerText();let profile;
 showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+(lang==='ar'?'جاري فتح متجرك…':'Ouverture de votre boutique…')+'</h2><p class="view-subtitle">'+(lang==='ar'?'نحمّل بيانات متجرك ومنتجاتك.':'Chargement de votre boutique et de vos produits.')+'</p><div class="seller-loading"><span></span></div>');
 try{profile=createNew?null:await Promise.race([window.DarnaAuth.getMyStore(selectedStoreId),new Promise((_,reject)=>setTimeout(()=>reject(new Error("انتهت مهلة الاتصال بقاعدة البيانات. تحقق من الإنترنت ثم أعد المحاولة.")),12000))]);if(selectedStoreId&&!profile)throw new Error(lang==='ar'?'هذا المتجر غير موجود أو لا تملك صلاحية إدارته.':'Cette boutique est introuvable ou vous ne pouvez pas la gérer.')}catch(error){showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+(lang==='ar'?'لم نتمكن من فتح المتجر':'Impossible d’ouvrir la boutique')+'</h2><p class="view-subtitle">'+safeText(error.message||(lang==='ar'?'خطأ في قاعدة البيانات':'Erreur Firestore'))+'</p><button class="primary-action" id="sellerRetry" type="button">'+(lang==='ar'?'إعادة المحاولة':'Réessayer')+'</button>');$('#sellerRetry').addEventListener('click',()=>openSellerSpaceAuthenticated(selectedStoreId,createNew));return}
 if(profile){activeSellerStoreId=String(profile.id);localStorage.setItem(sellerProfileKey+':'+activeSellerStoreId,JSON.stringify(profile));const uid=window.DarnaAuth.getUser()?.uid;if(uid)localStorage.setItem(sellerProfileKey+':'+uid,JSON.stringify(profile))}
 if(!profile){
  let customerProfile={};try{customerProfile=await Promise.race([window.DarnaAuth.getUserProfile(),new Promise((_,reject)=>setTimeout(()=>reject(new Error('profile-timeout')),4000))])||{}}catch(error){console.warn('DARNA seller setup profile prefill:',error)}
  showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+t.create+'</h2><p class="view-subtitle">'+t.intro+'</p><form id="sellerSetupForm" class="seller-form"><label>'+t.storeName+'<input name="store" required maxlength="50"></label><label>'+t.ownerName+'<input name="owner" required maxlength="60"></label><label>'+t.phone+'<input name="phone" required inputmode="tel" maxlength="25" value="'+safeText(customerProfile.phone||'')+'" placeholder="+216"></label><label>'+t.storeType+'<select name="storeType" id="sellerStoreType" required><option value="">'+t.chooseStoreType+'</option><option value="classic">'+t.classicStore+'</option><option value="traiteur">TRAITEUR</option><option value="couture">'+t.couture+'</option><option value="clothing">'+t.clothingSeller+'</option></select></label><div id="classicCategoryField"><label>'+t.category+'<select name="category"><option value="">'+t.categoryChoose+'</option><option value="food">'+t.food+'</option><option value="craft">'+t.craft+'</option><option value="fashion">'+t.fashion+'</option><option value="local">'+t.local+'</option><option value="services">'+t.services+'</option></select></label></div><div id="specializedStoreFields" hidden><label id="specialtyLabel">'+t.specialties+'<textarea name="specialties" rows="3" maxlength="500"></textarea></label><label>'+t.serviceModes+'<input name="serviceModes" maxlength="180" placeholder="'+t.serviceModesHint+'"></label><label>'+t.leadTime+'<input name="leadTime" maxlength="80" placeholder="'+t.leadTimeHint+'"></label><label id="capacityField">'+t.capacity+'<input name="capacity" type="number" min="1" max="5000"></label></div><label>'+t.city+'<select name="city" required>'+governorateOptions()+'</select></label><label>'+t.description+'<textarea name="description" rows="3" maxlength="240"></textarea></label><button class="primary-action" type="submit">'+t.createBtn+'</button></form>');
  const setupForm=$('#sellerSetupForm'),typeSelect=$('#sellerStoreType'),classicField=$('#classicCategoryField'),specialFields=$('#specializedStoreFields'),specialtyLabel=$('#specialtyLabel'),capacityField=$('#capacityField');
  const updateStoreTypeFields=()=>{const type=typeSelect.value,isClassic=type==='classic',isTraiteur=type==='traiteur';classicField.hidden=!isClassic;specialFields.hidden=isClassic;setupForm.querySelector('[name="category"]').required=isClassic;specialtyLabel.firstChild.textContent=isTraiteur?t.traiteurSpecialties:type==='couture'?t.coutureSpecialties:type==='clothing'?t.clothingSpecialties:t.specialties;capacityField.hidden=!isTraiteur;};
  typeSelect.addEventListener('change',updateStoreTypeFields);updateStoreTypeFields();
  setupForm.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(setupForm),storeType=d.get('storeType');if(!storeType)return;const category=storeType==='traiteur'?'food':storeType==='couture'?'services':storeType==='clothing'?'fashion':d.get('category');const p={store:d.get('store').trim(),owner:d.get('owner').trim(),phone:d.get('phone').trim(),storeType,category,city:d.get('city').trim(),description:d.get('description').trim(),specialties:String(d.get('specialties')||'').trim(),serviceModes:String(d.get('serviceModes')||'').trim(),leadTime:String(d.get('leadTime')||'').trim(),capacity:storeType==='traiteur'&&d.get('capacity')?Number(d.get('capacity')):null};try{const createdStoreId=await window.DarnaAuth.saveStore(p);localStorage.setItem(sellerProfileKey+':'+createdStoreId,JSON.stringify({...p,id:createdStoreId}));notice(lang==='ar'?'تم إنشاء متجرك ونشره.':'Votre boutique a été créée et publiée.');renderMarketplace();openSellerSpaceAuthenticated(createdStoreId)}catch(error){notice((lang==='ar'?'تعذر حفظ المتجر: ':'Impossible d’enregistrer : ')+(error.message||''))}});
  return;
 }
 const storeId=profile.id||window.DarnaAuth.getUser()?.uid;if(!storeId){notice(lang==='ar'?'الحساب غير معروف':'Compte non identifié');return}
 let products=[],featuredRequests=[],officialPromotionRequests=[],storeOrders=[];
 try{products=await window.DarnaAuth.listProducts(storeId)}catch(error){console.error('DARNA products load failed:',error);showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+(lang==='ar'?'تعذر تحميل المنتجات':'Impossible de charger les produits')+'</h2><p class="view-subtitle">'+safeText(error.code||error.message||'Firestore')+'</p><button class="primary-action" id="sellerRetry" type="button">'+(lang==='ar'?'إعادة المحاولة':'Réessayer')+'</button>');$('#sellerRetry').addEventListener('click',openSellerSpaceAuthenticated);return}
 try{featuredRequests=await window.DarnaAuth.listMyFeaturedRequests()}catch(error){console.warn('DARNA featured requests unavailable; product management remains enabled:',error)}
 try{officialPromotionRequests=await window.DarnaAuth.listMyOfficialPromotionRequests()}catch(error){console.warn('DARNA official promotion requests unavailable; product management remains enabled:',error)}
 try{storeOrders=await window.DarnaAuth.listStoreOrders(storeId)}catch(error){console.warn('DARNA seller orders unavailable; product management remains enabled:',error)}
 const pendingOrders=storeOrders.filter(order=>order.status==='pending').length;
 const featuredByProduct=new Map();featuredRequests.forEach(r=>{if(!featuredByProduct.has(r.productId))featuredByProduct.set(r.productId,r)});const officialPromotionByProduct=new Map();officialPromotionRequests.forEach(r=>{if(!officialPromotionByProduct.has(r.productId)||officialPromotionByProduct.get(r.productId).status==='rejected')officialPromotionByProduct.set(r.productId,r)});
 
 let liveInfo=null;try{liveInfo=await window.DarnaAuth.getLiveSession(storeId)}catch(error){console.warn('DARNA seller live summary unavailable:',error)}
 const liveStats=liveInfo?.liveStats||null;
 const liveSummary=liveStats
  ? '<div class="seller-live-stats"><article><strong>'+Number(liveStats.uniqueViewers||0)+'</strong><span>'+(lang==='ar'?'مشاهدون فريدون':'Spectateurs uniques')+'</span></article><article><strong>'+Number(liveStats.peakViewers||0)+'</strong><span>'+(lang==='ar'?'أعلى عدد مشاهدين':'Pic de spectateurs')+'</span></article><article><strong>'+Number(liveStats.totalTaps||0)+'</strong><span>'+(lang==='ar'?'التكبيسات':'Taps')+'</span></article><article><strong>'+Math.floor(Number(liveStats.durationSeconds||0)/60)+' '+(lang==='ar'?'د':'دقيقة')+'</strong><span>'+(lang==='ar'?'مدة آخر بث':'Durée du dernier live')+'</span></article></div>'
  : '<p class="seller-live-empty">'+(liveInfo?.liveActive?(lang==='ar'?'البث المباشر جارٍ الآن.':'Un direct est en cours.'):(lang==='ar'?'لا توجد إحصائيات بث محفوظة بعد.':'Aucune statistique de live enregistrée pour le moment.'))+'</p>';
 showSellerView('<div class="seller-workspace"><aside class="seller-sidebar"><div class="seller-brand"><b>D</b><span>DARNA<small>SELLER STUDIO</small></span></div><div class="seller-side-store"><strong>'+safeText(profile.store)+'</strong><small>'+safeText(governorateLabel(profile.city))+'</small></div><nav class="seller-workspace-nav"><button type="button" id="sellerNavSettings"><span class="seller-nav-icon">⚙</span><span class="seller-nav-label">'+(lang==='ar'?'الإعدادات':'Paramètres')+'</span></button><button type="button" id="sellerOrders"><span class="seller-nav-icon">▤</span><span class="seller-nav-label">'+(lang==='ar'?'الطلبات':'Commandes')+'</span><b class="seller-order-badge">'+pendingOrders+'</b></button><button type="button" id="sellerInbox"><span class="seller-nav-icon">✉</span><span class="seller-nav-label">'+(lang==='ar'?'المحادثات':'Messages')+'</span></button><button type="button" id="sellerNavHome"><span class="seller-nav-icon">⌂</span><span class="seller-nav-label">'+(lang==='ar'?'الرئيسية':'Accueil')+'</span></button><button type="button" id="sellerNavProducts"><span class="seller-nav-icon">▦</span><span class="seller-nav-label">'+t.products+'</span></button></nav><div class="seller-sidebar-footer"><span>DARNA MALL</span><small>Votre boutique, votre espace</small></div></aside><main class="seller-workspace-main"><header class="seller-workspace-top"><div class="seller-profile-hero">'+(profile.imageUrl?'<img class="seller-store-avatar" src="'+safeImage(profile.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="'+safeText(profile.store)+'">':'<div class="seller-store-avatar seller-store-avatar-empty">✦</div>')+'<div class="seller-profile-copy"><p class="eyebrow">DARNA MALL · SELLER STUDIO</p><h2 id="viewTitle">'+safeText(profile.store)+'</h2><p class="view-subtitle">'+safeText(profile.description|| (lang==='ar'?'أضف نبذة عن متجرك من الإعدادات.':'Ajoutez une présentation de votre boutique dans les paramètres.'))+'</p><small>'+safeText(governorateLabel(profile.city))+'</small></div></div></header><section class="seller-metrics"><article><span>'+t.products+'</span><strong>'+products.length+'</strong></article><article><span>'+(lang==='ar'?'طلبات قيد الانتظار':'Commandes en attente')+'</span><strong>'+pendingOrders+'</strong></article><article><span>'+(lang==='ar'?'حالة المتجر':'Statut boutique')+'</span><strong class="seller-status-value">'+(profile.published===false?(lang==='ar'?'مخفي':'Masquée'):(lang==='ar'?'منشور':'En ligne'))+'</strong></article></section><section class="seller-live-summary"><div class="seller-live-heading"><div><p class="eyebrow">DARNA LIVE</p><h3>'+(lang==='ar'?'إحصائيات آخر بث':'Dernier direct')+'</h3></div><span class="seller-live-status">'+(liveInfo?.liveActive?'● LIVE':(lang==='ar'?'آخر بث محفوظ':'Historique'))+'</span></div>'+liveSummary+'</section><section id="sellerProductsSection" class="seller-products-section"><div class="seller-products-head"><h3>'+t.manageProducts+'</h3><button class="secondary-action" id="sellerAddProductSecondary" type="button">＋ '+t.addProduct+'</button></div><div id="sellerProductList" class="seller-product-list">'+(products.length?products.map(p=>sellerProductRow(p,t,featuredByProduct.get(p.id),officialPromotionByProduct.get(p.id))).join(''):'<p class="empty-state">'+t.noProducts+'</p>')+'</div></section></main></div>');
 $('#sellerNavSettings').addEventListener('click',()=>openSellerSettings(profile));
 $('#sellerOrders').addEventListener('click',()=>openOrdersPage('seller',storeId));
 $('#sellerInbox').addEventListener('click',openChatPage);
 $('#sellerAddProductSecondary').addEventListener('click',()=>openSellerProductForm());
 $('#sellerNavProducts').addEventListener('click',()=>$('#sellerProductsSection').scrollIntoView({behavior:'smooth',block:'start'}));
 $('#sellerNavHome').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
 try{
  sellerOrdersLiveUnsubscribe=window.DarnaAuth.listenStoreOrders(storeId,orders=>{
   const count=orders.filter(order=>order.status==='pending').length;
   const button=$('#sellerOrders');if(!button)return;
   button.replaceChildren(document.createTextNode(lang==='ar'?'الطلبات':'Commandes'));
   if(count){const badge=document.createElement('span');badge.className='order-count-badge';badge.setAttribute('aria-label',count+' '+(lang==='ar'?'طلبات جديدة':'nouvelles commandes'));badge.textContent=String(count);button.appendChild(badge)}
  },error=>{
   console.error('DARNA live orders listener failed:',error);
   notice((lang==='ar'?'تعذر تحديث الطلبات مباشرة: ':'Mise à jour des commandes impossible : ')+(error?.code||error?.message||'Firestore'));
  });
 }catch(error){
  console.error('DARNA live orders listener could not start:',error);
  notice((lang==='ar'?'تعذر تشغيل التحديث المباشر: ':'Connexion temps réel impossible : ')+(error?.code||error?.message||'Firestore'));
 }
 document.querySelectorAll('#sellerProductList [data-promote-product]').forEach(b=>b.addEventListener('click',()=>openProductPromotion(storeId,b.dataset.promoteProduct)));
 document.querySelectorAll('#sellerProductList [data-edit-product]').forEach(b=>b.addEventListener('click',()=>openSellerProductForm(products.find(p=>p.id===b.dataset.editProduct))));
 $$('#sellerProductList [data-share-product]').forEach(b=>b.addEventListener('click',()=>{const product=products.find(p=>p.id===b.dataset.shareProduct);if(product)shareProductLink(storeId,product)}));
 $$('#sellerProductList [data-featured-request]').forEach(b=>b.addEventListener('click',()=>{const product=products.find(p=>p.id===b.dataset.featuredRequest);if(product)openFeaturedPurchase(storeId,product,profile)}));
  $$('#sellerProductList [data-official-promotion]').forEach(b=>b.addEventListener('click',()=>{const product=products.find(p=>p.id===b.dataset.officialPromotion);if(product)openOfficialPromotionPurchase(storeId,product,profile)}));
 $$('#sellerProductList [data-delete-product]').forEach(b=>b.addEventListener('click',async()=>{if(!confirm(lang==='ar'?'هل تريد حذف هذا المنتج؟':'Supprimer ce produit ?'))return;try{await window.DarnaAuth.removeProduct(storeId,b.dataset.deleteProduct);notice(lang==='ar'?'تم حذف المنتج.':'Produit supprimé.');openSellerSpaceAuthenticated(storeId);renderMarketplace()}catch(error){notice(error.message||(lang==='ar'?'تعذر حذف المنتج':'Échec de la suppression'))}}));
}

function promotionProductUrl(storeId,productId,store,product,owner,ownerStores,products){
 const hierarchical=window.DarnaProductSeoShareUrl?.(storeId,store,product,owner,ownerStores,products);
 if(hierarchical)return hierarchical;
 const url=new URL('/','https://app.darnamall.tn');
 url.searchParams.set('product',String(storeId||''));
 url.searchParams.set('id',String(productId||product?.id||''));
 return url.href;
}
function shareProductLink(storeId,product){
 const store=publicStores[storeId]||{},context=productShareContexts[String(storeId)]||{},owner=context.owner||null,ownerStores=context.ownerStores||[store],products=context.products||storeProducts[storeId]||[];
 const url=context.owner?window.DarnaProductSeoShareUrl?.(storeId,store,product,owner,ownerStores,products):null;
 let shareUrl=url||new URL('/','https://app.darnamall.tn').href;
 if(!url){const fallback=new URL(shareUrl);fallback.searchParams.set('product',String(storeId));fallback.searchParams.set('id',String(product.id));shareUrl=fallback.href;}
 const title=product.name||'DARNA MALL',textValue=lang==='ar'?'اكتشف هذا المنتج على DARNA MALL':'Découvrez ce produit sur DARNA MALL';
 // Call the native share sheet synchronously inside the user's click gesture.
 if(typeof navigator.share==='function'){
  try{const pending=navigator.share({title,text:textValue,url:shareUrl});Promise.resolve(pending).catch(error=>{if(error?.name!=='AbortError'){console.warn('DARNA product share:',error);copyProductShareUrl(shareUrl)}})}
  catch(error){if(error?.name!=='AbortError')copyProductShareUrl(shareUrl)}
  return;
 }
 copyProductShareUrl(shareUrl);
}
function copyProductShareUrl(url){
 if(navigator.clipboard?.writeText){navigator.clipboard.writeText(url).then(()=>notice(lang==='ar'?'تم نسخ رابط المنتج.':'Lien du produit copié.')).catch(()=>window.prompt(lang==='ar'?'انسخ رابط المنتج':'Copiez le lien du produit',url));return}
 window.prompt(lang==='ar'?'انسخ رابط المنتج':'Copiez le lien du produit',url);
}
function promotionImageUrl(storeId,productId){return 'https://app.darnamall.tn/image/'+encodeURIComponent(storeId)+'/'+encodeURIComponent(productId)}
function openSharedProductRoute(){
 const raw=location.hash.slice(1);if(!raw.startsWith('product='))return;
 const params=new URLSearchParams(raw),storeId=params.get('product'),productId=params.get('id');
 if(!storeId||!productId)return;
 const product=storeProducts[storeId]?.find(item=>String(item.id)===String(productId));
 if(product&&publicStores[storeId])openProduct(storeId,productId,true);
}
function wrapPosterText(ctx,text,x,y,maxWidth,lineHeight,maxLines=2){
 const words=String(text||'').split(/\s+/);let line='',lines=[];
 for(const word of words){const test=line?line+' '+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word}else line=test}
 if(line)lines.push(line);lines.slice(0,maxLines).forEach((item,i)=>ctx.fillText(item,x,y+i*lineHeight));
}
async function buildPromotionPoster(store,product,storeId){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1350;
 const ctx=canvas.getContext('2d');if(!ctx)throw new Error('canvas-unavailable');
 const round=(x,y,w,h,r,fill,stroke=null,lw=2)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.lineWidth=lw;ctx.strokeStyle=stroke;ctx.stroke()}};
 const gold='#dfc28a',ivory='#fffaf0',green='#10392f';
 const bg=ctx.createLinearGradient(0,0,1080,1350);bg.addColorStop(0,'#1c5945');bg.addColorStop(.48,'#0d382d');bg.addColorStop(1,'#061e19');ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1350);
 // Soft light pools and a refined geometric pattern.
 const glow=ctx.createRadialGradient(540,470,60,540,470,720);glow.addColorStop(0,'#ffffff14');glow.addColorStop(1,'#ffffff00');ctx.fillStyle=glow;ctx.fillRect(0,0,1080,1350);
 ctx.save();ctx.globalAlpha=.13;ctx.strokeStyle=gold;ctx.lineWidth=2;
 for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(540,500,260+i*75,0,Math.PI*2);ctx.stroke()}
 ctx.restore();
 round(28,28,1024,1294,34,null,'#d7bb83',3);round(43,43,994,1264,28,null,'#d7bb8355',1);
 // Official DARNA MALL logo from the app's own brand assets.
 ctx.textAlign='center';
 let logoDrawn=false;
 try{
  const brandLogo=new Image();brandLogo.src=new URL('Logodanrnamall.webp',document.baseURI).href;
  await new Promise((resolve,reject)=>{brandLogo.onload=resolve;brandLogo.onerror=reject});
  const maxW=360,maxH=104,scale=Math.min(maxW/brandLogo.naturalWidth,maxH/brandLogo.naturalHeight);
  const logoW=brandLogo.naturalWidth*scale,logoH=brandLogo.naturalHeight*scale;
  ctx.drawImage(brandLogo,540-logoW/2,38+(maxH-logoH)/2,logoW,logoH);logoDrawn=true;
 }catch(error){console.warn('DARNA MALL logo could not be loaded for poster:',error)}
 if(!logoDrawn){ctx.fillStyle=gold;ctx.font='800 42px Arial';ctx.fillText('DARNA MALL',540,105)}
 ctx.fillStyle='#f7edda';ctx.font='500 21px Arial';ctx.fillText(lang==='ar'?'المحل متاعك':'VOTRE BOUTIQUE, PARTOUT AVEC VOUS',540,153);
 round(355,174,370,52,26,gold);
 ctx.fillStyle=green;ctx.font='800 21px Arial';ctx.fillText(lang==='ar'?'اختيار من متجرك':'SÉLECTION DE VOTRE BOUTIQUE',540,208);
 // Main product photo in an elegant ivory gallery frame.
 round(75,242,930,700,36,'#fffaf0','#e5d1a9',3);
 round(91,258,898,668,26,'#f4f0e7');
 let imageDrawn=false;
 if(product.imageUrl){
  try{
   const img=new Image();img.crossOrigin='anonymous';img.src=promotionImageUrl(storeId,product.id);
   await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject});
   const box={x:105,y:272,w:870,h:640},scale=Math.min(box.w/img.naturalWidth,box.h/img.naturalHeight);
   const w=img.naturalWidth*scale,h=img.naturalHeight*scale;
   ctx.save();ctx.beginPath();ctx.roundRect(box.x,box.y,box.w,box.h,20);ctx.clip();ctx.fillStyle='#f4f0e7';ctx.fillRect(box.x,box.y,box.w,box.h);ctx.drawImage(img,box.x+(box.w-w)/2,box.y+(box.h-h)/2,w,h);ctx.restore();imageDrawn=true;
  }catch(error){console.warn('Promotion poster product image could not be loaded:',error)}
 }
 if(!imageDrawn){ctx.fillStyle='#e8e1d3';ctx.font='700 52px Arial';ctx.textAlign='center';wrapPosterText(ctx,product.name,540,530,740,66,3)}
 // Discount / pack badge.
 const base=Number(product.price||0),discount=Number(product.discountPrice||0),hasDiscount=discount>0&&discount<base;
 const isPack=product.promoType==='bundle'&&Number(product.packQuantity)>1&&Number(product.packPrice)>0;
 if(hasDiscount||isPack){
  round(755,280,190,72,24,'#b58c4d');
  ctx.fillStyle='#102f26';ctx.textAlign='center';ctx.font='800 24px Arial';
  const badgeText=hasDiscount?(lang==='ar'?'تخفيض':'PROMO'):('PACK '+product.packQuantity);
  ctx.fillText(badgeText,850,325);
  if(hasDiscount){ctx.font='800 20px Arial';ctx.fillText('-'+Math.round((1-discount/base)*100)+'%',850,350)}
 }
 // Product title.
 const event=productEventLabel(product);
 ctx.textAlign='center';ctx.fillStyle=ivory;ctx.font='800 46px Arial';wrapPosterText(ctx,product.name,540,1005,880,54,2);
 if(event){round(320,1025,440,46,23,'#d8bd87');ctx.fillStyle=green;ctx.font='700 20px Arial';ctx.fillText(event,540,1055)}
 // Price presented in a distinct gold capsule.
 round(145,1090,790,126,34,'#f8f0df','#d6b879',3);
 ctx.textAlign='center';ctx.fillStyle='#6d542b';ctx.font='700 20px Arial';ctx.fillText(lang==='ar'?'السعر':'PRIX',540,1123);
 const shownPrice=hasDiscount?discount:base;
 ctx.fillStyle=green;ctx.font='900 62px Arial';ctx.fillText(money(shownPrice)+' TND',540,1182);
 if(hasDiscount){ctx.fillStyle='#7c7568';ctx.font='24px Arial';ctx.fillText((lang==='ar'?'بدلاً من ':'Au lieu de ')+money(base)+' TND',540,1247);ctx.strokeStyle='#b65e46';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(440,1238);ctx.lineTo(640,1238);ctx.stroke()}
 else if(isPack){ctx.fillStyle=ivory;ctx.font='700 23px Arial';ctx.fillText((lang==='ar'?'عرض ':'OFFRE ')+product.packQuantity+' · '+money(Number(product.packPrice))+' TND',540,1248)}
 // Footer signature and fine gold ornaments.
 ctx.fillStyle=gold;ctx.font='700 24px Arial';ctx.fillText(String(store.store||'DARNA MALL').slice(0,48),540,1290);
 ctx.fillStyle='#ffffffc9';ctx.font='18px Arial';ctx.fillText(lang==='ar'?'اكتشفه الآن على DARNA MALL':'À DÉCOUVRIR SUR DARNA MALL',540,1320);
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve({canvas,blob}):reject(new Error('poster-export-failed')),'image/png'));
}
async function openProductPromotion(storeId,productId){
 const product=(storeProducts[storeId]||[]).find(item=>String(item.id)===String(productId)),store=publicStores[storeId]||{};
 if(!product||product.available===false){notice(lang==='ar'?'هذا المنتج غير متاح للترويج.':'Ce produit ne peut pas être promu.');return}
 const A=window.DarnaAuth,owner=await A?.getPublicProfile(store.ownerUid||storeId).catch(()=>null),ownerStores=await A?.listOwnerStores(store.ownerUid||storeId).catch(()=>[])||[],products=storeProducts[storeId]||await A?.listProducts(storeId)||[],link=window.DarnaProductSeoShareUrl?.(storeId,store,product,owner,ownerStores,products)||promotionProductUrl(storeId,productId,store,product,owner,ownerStores,products),caption=lang==='ar'?'اكتشفوا '+product.name+' من '+(store.store||'متجرنا')+' على DARNA MALL.':'Découvrez '+product.name+' chez '+(store.store||'notre boutique')+' sur DARNA MALL.';
 showSellerView('<div class="promotion-studio"><p class="eyebrow">DARNA MALL · SOCIAL PROMOTION</p><h2 id="viewTitle">'+(lang==='ar'?'إنشاء إعلان منتجك':'Créer votre publicité')+'</h2><p class="view-subtitle">'+(lang==='ar'?'نصمّم إعلانك تلقائياً بهوية دارنا مول.':'Votre visuel est généré automatiquement aux couleurs de DARNA MALL.')+'</p><div class="promotion-poster-preview" id="promotionPosterPreview"><span>'+(lang==='ar'?'جاري تصميم الإعلان…':'Création du visuel…')+'</span></div><p class="promotion-product-meta"><strong>'+safeText(product.name)+'</strong><span>'+money(Number(product.discountPrice||product.price||0))+' TND</span></p><label class="promotion-caption-label">'+(lang==='ar'?'نص المنشور':'Texte de la publication')+'<textarea id="promotionCaption" rows="3" maxlength="500">'+safeText(caption)+'</textarea></label><div class="promotion-actions"><button class="primary-action" id="promotionDownload" type="button" disabled>'+(lang==='ar'?'حفظ صورة الإعلان':'Télécharger le visuel')+'</button><button class="secondary-action" id="promotionShareImage" type="button" disabled>'+(lang==='ar'?'مشاركة الصورة':'Partager l’image')+'</button><button class="secondary-action" id="promotionFacebook" type="button">'+(lang==='ar'?'فتح Facebook':'Ouvrir Facebook')+'</button><button class="secondary-action" id="promotionCopyLink" type="button">'+(lang==='ar'?'نسخ رابط المنتج':'Copier le lien produit')+'</button></div><p class="settings-hint">'+(lang==='ar'?'شارك صورة الإعلان PNG من قائمة المشاركة في الهاتف؛ رابط Facebook وحده لا يرفق الصورة تلقائياً.':'Partagez le visuel PNG via le menu de partage du téléphone ; le lien Facebook seul ne joint pas automatiquement l’image.')+'</p></div>');
 const preview=$('#promotionPosterPreview'),download=$('#promotionDownload'),share=$('#promotionShareImage');
 let posterFile=null;
 try{
  const result=await buildPromotionPoster(store,product,storeId);
  posterFile=new File([result.blob],'darna-mall-'+String(product.id).replace(/[^a-z0-9_-]/gi,'').slice(0,40)+'.png',{type:'image/png'});
  const image=document.createElement('img');image.alt='DARNA MALL social promotion';image.src=URL.createObjectURL(result.blob);preview.replaceChildren(image);
  download.disabled=false;share.disabled=false;
  download.addEventListener('click',()=>{const a=document.createElement('a');a.href=image.src;a.download=posterFile.name;a.click()});
  share.addEventListener('click',async()=>{const textValue=$('#promotionCaption').value.trim();try{if(navigator.canShare?.({files:[posterFile]})){await navigator.share({files:[posterFile],title:product.name,text:textValue,url:link})}else if(navigator.share){await navigator.share({title:product.name,text:textValue,url:link})}else{const a=document.createElement('a');a.href=image.src;a.download=posterFile.name;a.click();notice(lang==='ar'?'حُفظت الصورة. شاركها من هاتفك.':'Visuel téléchargé. Partagez-le depuis votre téléphone.')}}catch(error){if(error.name!=='AbortError')notice((lang==='ar'?'تعذرت المشاركة: ':'Partage impossible : ')+(error.message||''))}});
 }catch(error){console.error('DARNA promotion poster:',error);preview.textContent=lang==='ar'?'تعذر إنشاء الصورة. تحقق من رابط صورة المنتج.':'Impossible de créer le visuel. Vérifiez la photo du produit.';notice(lang==='ar'?'تعذر تجهيز الإعلان.':'Impossible de préparer la publicité.')}
 $('#promotionFacebook').addEventListener('click',async()=>{const textValue=$('#promotionCaption').value.trim();if(posterFile&&navigator.canShare?.({files:[posterFile]})){try{await navigator.share({files:[posterFile],title:product.name,text:textValue,url:link});return}catch(error){if(error.name==='AbortError')return}}if(posterFile){const blobUrl=URL.createObjectURL(posterFile),a=document.createElement('a');a.href=blobUrl;a.download=posterFile.name;a.click();setTimeout(()=>URL.revokeObjectURL(blobUrl),30000)}window.open('https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(link),'_blank','noopener,noreferrer');notice(lang==='ar'?'تم تنزيل تصميم الإعلان. أرفق صورة PNG في منشور Facebook ثم انشر الرابط.':'Le visuel PNG est téléchargé. Ajoutez-le au post Facebook puis partagez le lien.');});
 $('#promotionCopyLink').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(link);notice(lang==='ar'?'تم نسخ رابط المنتج.':'Lien du produit copié.')}catch(error){const input=document.createElement('input');input.value=link;document.body.appendChild(input);input.select();document.execCommand('copy');input.remove();notice(lang==='ar'?'تم نسخ الرابط.':'Lien copié.')}});
}


function openOfficialPromotionPurchase(storeId,product,store){
 if(!product||product.available===false||store?.published===false){notice(lang==='ar'?'هذا المنتج أو المتجر غير متاح للترويج.':'Ce produit ou cette boutique n’est pas disponible.');return}
 const modal=document.createElement('div');modal.className='featured-purchase-backdrop';modal.innerHTML='<div class="featured-purchase official-promotion-purchase"><button type="button" class="featured-purchase-close" aria-label="Close">×</button><p class="eyebrow">DARNA MALL · PROMOTION OFFICIELLE</p><h2>'+(lang==='ar'?'اطلب نشر منتجك على صفحتنا الرسمية':'Demander une publication officielle')+'</h2><p class="view-subtitle">'+(lang==='ar'?'إدارة دارنا مول تتولى التصميم والنشر مع رابط منتجك المباشر.':'DARNA MALL prépare le visuel et publie votre produit avec son lien direct.')+'</p><div class="featured-purchase-product">'+(product.imageUrl?'<img src="'+safeImage(product.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'')+'<div><strong>'+safeText(product.name)+'</strong><small>'+money(Number(product.discountPrice||product.price||0))+' TND</small></div></div><form id="officialPromotionForm"><label>'+(lang==='ar'?'نوع الإعلان':'Format de publicité')+'<select id="officialPromotionType" required><option value="image">'+(lang==='ar'?'تصميم صورة — 5 د.ت':'Visuel image — 5 TND')+'</option><option value="video">'+(lang==='ar'?'فيديو — 10 د.ت':'Vidéo — 10 TND')+'</option></select></label><div class="featured-payment-box"><strong>'+(lang==='ar'?'الدفع عبر D17 أو Flouci':'Paiement par D17 ou Flouci')+'</strong><p>D17 / Flouci : <b dir="ltr">28013199</b></p><small id="officialPromotionAmount">'+(lang==='ar'?'المبلغ المطلوب: 5 د.ت':'Montant à payer : 5 TND')+'</small></div><label>'+(lang==='ar'?'طريقة الدفع':'Mode de paiement')+'<select id="officialPromotionPaymentMethod" required><option value="D17">D17</option><option value="Flouci">Flouci</option></select></label><label>'+(lang==='ar'?'مرجع العملية / رقم التحويل':'Référence de paiement')+'<input id="officialPromotionPaymentReference" required maxlength="100" placeholder="'+(lang==='ar'?'أدخل مرجع العملية':'Référence de transaction')+'"></label><label>'+(lang==='ar'?'صورة إثبات الدفع':'Capture du paiement')+'<input id="officialPromotionPaymentProof" type="file" accept="image/png,image/jpeg,image/webp" required></label><label id="officialPromotionVideoField" hidden>'+(lang==='ar'?'ارفع فيديو المنتج (حتى 50 ميغابايت)':'Téléversez la vidéo du produit (50 Mo maximum)')+'<input id="officialPromotionVideo" type="file" accept="video/mp4,video/webm,video/quicktime"></label><p class="settings-hint">'+(lang==='ar'?'في خيار الصورة، نعتمد صورة المنتج الموجودة في متجرك ونصممها نحن. في خيار الفيديو، أرسل الفيديو الأصلي وسنتولى تجهيزه ونشره.':'Pour une image, nous utilisons la photo du produit et créons le visuel. Pour une vidéo, envoyez la vidéo source ; notre équipe la prépare et la publie.')+'</p><label class="featured-terms"><input id="officialPromotionTerms" type="checkbox" required> '+(lang==='ar'?'أؤكد صحة الدفع وأوافق على مراجعة الإدارة قبل النشر.':'Je confirme le paiement et j’accepte la vérification avant publication.')+'</label><button class="primary-action" id="officialPromotionSubmit" type="submit">'+(lang==='ar'?'إرسال طلب النشر':'Envoyer la demande')+'</button></form></div>';
 document.body.appendChild(modal);modal.addEventListener('click',event=>{if(event.target===modal||event.target.closest('.featured-purchase-close'))modal.remove()});
 const type=modal.querySelector('#officialPromotionType'),videoField=modal.querySelector('#officialPromotionVideoField'),amount=modal.querySelector('#officialPromotionAmount'),form=modal.querySelector('#officialPromotionForm'),submit=modal.querySelector('#officialPromotionSubmit');
 type.addEventListener('change',()=>{const video=type.value==='video';videoField.hidden=!video;modal.querySelector('#officialPromotionVideo').required=video;amount.textContent=lang==='ar'?'المبلغ المطلوب: '+(video?10:5)+' د.ت':'Montant à payer : '+(video?10:5)+' TND'});
 form.addEventListener('submit',async event=>{event.preventDefault();const video=type.value==='video',proof=modal.querySelector('#officialPromotionPaymentProof').files?.[0],videoFile=modal.querySelector('#officialPromotionVideo').files?.[0],reference=modal.querySelector('#officialPromotionPaymentReference').value.trim();if(!proof||!reference||!modal.querySelector('#officialPromotionTerms').checked||(video&&!videoFile))return;if(proof.size>8*1024*1024){notice(lang==='ar'?'حجم إثبات الدفع يجب ألا يتجاوز 8 ميغابايت.':'La preuve de paiement ne doit pas dépasser 8 Mo.');return}if(video&&(!videoFile.type.startsWith('video/')||videoFile.size>50*1024*1024)){notice(lang==='ar'?'اختر فيديو صالحاً لا يتجاوز 50 ميغابايت.':'Choisissez une vidéo valide de 50 Mo maximum.');return}submit.disabled=true;submit.textContent=lang==='ar'?'جارٍ إرسال الطلب…':'Envoi en cours…';try{const upload=async(file,folder,resourceType)=>{const data=new FormData();data.append('file',file);data.append('upload_preset','darna_mall_upload');data.append('folder',folder);const response=await fetch('https://api.cloudinary.com/v1_1/qdzd5qtq/'+resourceType+'/upload',{method:'POST',body:data});const result=await response.json();if(!response.ok)throw new Error(result.error?.message||'upload-failed');return result.secure_url};const paymentProofUrl=await upload(proof,'darna-mall/social-promotion-payments','image');let sourceVideoUrl='';if(video)sourceVideoUrl=await upload(videoFile,'darna-mall/social-promotion-videos','video');await window.DarnaAuth.requestOfficialPromotion(store,product,{promotionType:video?'video':'image',amount:video?10:5,paymentMethod:modal.querySelector('#officialPromotionPaymentMethod').value,paymentReference:reference,paymentProofUrl,sourceVideoUrl});notice(lang==='ar'?'تم إرسال طلب الترويج الرسمي مع إثبات الدفع. ستراجعه الإدارة.':'Demande envoyée avec justificatif. L’administration va la vérifier.');modal.remove();openSellerSpaceAuthenticated(storeId)}catch(error){console.error('DARNA official promotion request:',error);notice((lang==='ar'?'تعذر إرسال الطلب: ':'Échec de la demande : ')+(error.message||''));submit.disabled=false;submit.textContent=lang==='ar'?'إرسال طلب النشر':'Envoyer la demande'}});
}

function openFeaturedPurchase(storeId,product,store){
 const plans=[{days:1,price:2,label:lang==='ar'?'يوم واحد':'1 jour'},{days:3,price:5,label:lang==='ar'?'3 أيام':'3 jours'},{days:7,price:10,label:lang==='ar'?'أسبوع':'1 semaine'}];
 const modal=document.createElement('div');modal.className='featured-purchase-backdrop';modal.innerHTML='<div class="featured-purchase"><button type="button" class="featured-purchase-close" aria-label="Close">×</button><p class="eyebrow">DARNA MALL · À LA UNE</p><h2 id="viewTitle">'+(lang==='ar'?'روّج منتجك في الواجهة':'Promouvoir dans À LA UNE')+'</h2><p class="view-subtitle">'+(lang==='ar'?'اختر مدة الظهور ثم ادفع وأرسل إثبات الدفع.':'Choisissez la durée, payez puis envoyez votre justificatif.')+'</p>'+'<div class="featured-purchase-product">'+(product.imageUrl?'<img src="'+safeImage(product.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'')+'<div><strong>'+safeText(product.name)+'</strong><small>'+money(Number(product.discountPrice||product.price||0))+' TND</small></div></div><form id="featuredPurchaseForm"><label>'+(lang==='ar'?'مدة العرض':'Durée')+'<select id="featuredPlan" required><option value="1">'+(lang==='ar'?'يوم — 2 د.ت':'1 jour — 2 TND')+'</option><option value="3">'+(lang==='ar'?'3 أيام — 5 د.ت':'3 jours — 5 TND')+'</option><option value="7">'+(lang==='ar'?'أسبوع — 10 د.ت':'1 semaine — 10 TND')+'</option></select></label><div class="featured-payment-box"><strong>'+(lang==='ar'?'الدفع عبر D17 أو Flouci':'Paiement par D17 ou Flouci')+'</strong><p>D17 / Flouci : <b dir="ltr">28013199</b></p><small>'+(lang==='ar'?'أرسل المبلغ المحدد إلى الرقم أعلاه ثم أرفق إثبات الدفع.':'Envoyez le montant au numéro ci-dessus puis joignez le justificatif.')+'</small></div><label>'+(lang==='ar'?'طريقة الدفع':'Mode de paiement')+'<select id="featuredPaymentMethod" required><option value="D17">D17</option><option value="Flouci">Flouci</option></select></label><label>'+(lang==='ar'?'مرجع العملية / رقم التحويل':'Référence de paiement')+'<input id="featuredPaymentReference" required maxlength="100" placeholder="'+(lang==='ar'?'أدخل مرجع العملية':'Référence de transaction')+'"></label><label>'+(lang==='ar'?'صورة إثبات الدفع':'Capture du paiement')+'<input id="featuredPaymentProof" type="file" accept="image/png,image/jpeg,image/webp" required></label><p class="featured-refund-note">'+(lang==='ar'?'إذا لم يتحقق أي بيع مؤهل للمنتج خلال مدة الحملة، يحق لك طلب استرجاع 50% من المبلغ وفق شروط التحقق ومراجعة الإدارة.':'Si aucune vente éligible n’est réalisée pendant la campagne, vous pouvez demander le remboursement de 50 % du montant, après vérification et validation par l’administration.')+'</p><label class="featured-terms"><input id="featuredTerms" type="checkbox" required> '+(lang==='ar'?'أؤكد صحة الدفع وتوفر المنتج طوال الحملة وأوافق على الشروط.':'Je confirme le paiement, la disponibilité du produit pendant la campagne et j’accepte les conditions.')+'</label><button class="primary-action" id="featuredSubmit" type="submit" >'+(lang==='ar'?'إرسال الطلب بعد الدفع':'Envoyer la demande après paiement')+'</button></form></div>';document.body.appendChild(modal);modal.addEventListener('click',event=>{if(event.target===modal||event.target.closest('.featured-purchase-close'))modal.remove()});
 const form=modal.querySelector('#featuredPurchaseForm'),submit=modal.querySelector('#featuredSubmit');
 form.addEventListener('submit',async event=>{event.preventDefault();const days=Number(modal.querySelector('#featuredPlan').value),plan=plans.find(p=>p.days===days),file=modal.querySelector('#featuredPaymentProof').files?.[0],reference=modal.querySelector('#featuredPaymentReference').value.trim();if(!plan||!file||!reference||!modal.querySelector('#featuredTerms').checked)return;if(file.size>8*1024*1024){notice(lang==='ar'?'حجم الصورة يجب ألا يتجاوز 8 ميغابايت.':'La preuve ne doit pas dépasser 8 Mo.');return}submit.disabled=true;submit.textContent=lang==='ar'?'جارٍ إرسال الطلب…':'Envoi en cours…';try{const data=new FormData();data.append('file',file);data.append('upload_preset','darna_mall_upload');data.append('folder','darna-mall/featured-payments');const response=await fetch('https://api.cloudinary.com/v1_1/qdzd5qtq/image/upload',{method:'POST',body:data});const uploaded=await response.json();if(!response.ok)throw new Error(uploaded.error?.message||'upload-failed');await window.DarnaAuth.requestFeaturedProduct(store,product,{days,amount:plan.price,paymentMethod:modal.querySelector('#featuredPaymentMethod').value,paymentReference:reference,paymentProofUrl:uploaded.secure_url});notice(lang==='ar'?'تم إرسال طلب À LA UNE مع إثبات الدفع، بانتظار مراجعة الإدارة.':'Demande À LA UNE envoyée avec justificatif, en attente de validation.');modal.remove();openSellerSpaceAuthenticated(storeId)}catch(error){notice((lang==='ar'?'تعذر إرسال الطلب: ':'Échec de la demande : ')+(error.message==='featured-request-exists'?(lang==='ar'?'يوجد طلب سابق قيد المعالجة أو حملة نشطة.':'Une demande est déjà en cours ou une campagne est active.'):error.message||''));submit.disabled=false;submit.textContent=lang==='ar'?'إرسال الطلب بعد الدفع':'Envoyer la demande après paiement'}});
}
function sellerProductRow(p,t,request,officialRequest){const status=request?.status,activeRequest=status==='pending'||(status==='approved'&&(!request.expiresAt||request.expiresAt.toMillis?.()>Date.now())),requestLabel=status==='pending'?(lang==='ar'?'قيد المراجعة':'En attente'):status==='approved'?(lang==='ar'?'مقبول في الواجهة':'Approuvé À LA UNE'):status==='rejected'?(lang==='ar'?'مرفوض — يمكنك إعادة الطلب':'Refusé — nouvelle demande possible'):'';const officialActive=officialRequest&&officialRequest.status!=='rejected',officialLabel=officialRequest?.status==='pending'?(lang==='ar'?'الترويج الرسمي: بانتظار مراجعة الدفع':'Promotion officielle : paiement à vérifier'):officialRequest?.status==='in_design'?(lang==='ar'?'الترويج الرسمي: قيد التجهيز':'Promotion officielle : en préparation'):officialRequest?.status==='ready_to_publish'?(lang==='ar'?'الترويج الرسمي: جاهز للنشر':'Promotion officielle : prête à publier'):officialRequest?.status==='published'?(lang==='ar'?'تم النشر في الصفحة الرسمية':'Publiée sur la page officielle'):'';return '<article class="seller-product-row">'+(p.imageUrl?'<img class="seller-product-thumb" src="'+safeImage(p.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'<span class="seller-product-thumb seller-product-no-image">＋</span>')+'<div><strong>'+safeText(p.name)+'</strong><span>'+money(Number(p.discountPrice||p.price))+' TND'+(p.discountPrice?' · PROMO':'')+' · '+(p.deliveryAvailable?(lang==='ar'?'توصيل':'Livraison'):(lang==='ar'?'دون توصيل':'Sans livraison'))+'</span><small>'+(p.available?'● '+(lang==='ar'?'متوفر':'Disponible'):'○ '+(lang==='ar'?'غير متوفر':'Indisponible'))+'</small></div><div class="seller-product-controls">'+(activeRequest?'<small class="featured-request-status">'+requestLabel+'</small>':'<button class="secondary-action" data-featured-request="'+safeText(p.id)+'" type="button">'+(lang==='ar'?'طلب À LA UNE':'Demander À LA UNE')+'</button>')+(officialActive?'<small class="official-promotion-status">'+officialLabel+'</small>':'<button class="secondary-action official-promotion-btn" data-official-promotion="'+safeText(p.id)+'" type="button">✦ '+(lang==='ar'?'اطلب النشر في صفحة دارنا مول':'Demander la publication officielle')+'</button>')+'<button class="secondary-action promotion-open-btn" data-promote-product="'+safeText(p.id)+'" type="button">↗ '+(lang==='ar'?'روّج':'Promouvoir')+'</button><button class="secondary-action" data-share-product="'+safeText(p.id)+'" type="button">↗ '+(lang==='ar'?'مشاركة الرابط':'Partager le lien')+'</button><button class="secondary-action" data-edit-product="'+safeText(p.id)+'" type="button">'+(lang==='ar'?'تعديل':'Modifier')+'</button><button class="secondary-action" data-delete-product="'+safeText(p.id)+'" type="button">'+(lang==='ar'?'حذف':'Supprimer')+'</button></div></article>'}
function openSellerSettings(profile){sellerSubView=true;const t=sellerText();showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+t.storeSettings+'</h2><form id="sellerSettingsForm" class="seller-form"><label>'+t.storeName+'<input name="store" required maxlength="50" value="'+safeText(profile.store)+'"></label><label>'+t.ownerName+'<input name="owner" required maxlength="60" value="'+safeText(profile.owner||'')+'"></label><label>'+t.phone+'<input name="phone" required value="'+safeText(profile.phone)+'"></label><label>'+t.city+'<select name="city" required>'+governorateOptions(profile.city)+'</select></label><label>'+(lang==='ar'?'نبذة عن المتجر':'Présentation de la boutique')+'<textarea name="description" maxlength="240" rows="4">'+safeText(profile.description||'')+'</textarea></label><section class="seller-social-settings"><h3>'+(lang==='ar'?'روابطي الاجتماعية':'Mes réseaux sociaux')+'</h3><p class="settings-hint">'+(lang==='ar'?'أضف روابط صفحات متجرك. ستظهر للزبائن الأيقونات التي أضفتها فقط.':'Ajoutez les liens de votre boutique. Seuls les réseaux renseignés seront visibles.')+'</p><label>Facebook<input name="facebookUrl" type="url" maxlength="300" placeholder="https://facebook.com/…" value="'+safeText(profile.facebookUrl||'')+'"></label><label>Instagram<input name="instagramUrl" type="url" maxlength="300" placeholder="https://instagram.com/…" value="'+safeText(profile.instagramUrl||'')+'"></label><label>TikTok<input name="tiktokUrl" type="url" maxlength="300" placeholder="https://tiktok.com/@…" value="'+safeText(profile.tiktokUrl||'')+'"></label></section><div class="seller-image-setting"><label>'+(lang==='ar'?'صورة المتجر':'Photo de la boutique')+'<input name="storeImage" type="file" accept="image/jpeg,image/png,image/webp"></label>'+(profile.imageUrl?'<img class="store-settings-preview" src="'+safeImage(profile.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="'+safeText(profile.store)+'">':'<div class="store-settings-placeholder">'+(lang==='ar'?'لم تضف صورة بعد':'Aucune photo pour le moment')+'</div>')+'</div><p class="settings-hint">'+(lang==='ar'?'JPG أو PNG أو WebP · الحد الأقصى 8 ميغابايت':'JPG, PNG ou WebP · 8 Mo maximum')+'</p><label class="seller-availability"><input name="published" type="checkbox" '+(profile.published!==false?'checked':'')+'> '+(lang==='ar'?'متجري منشور للعامة':'Boutique visible publiquement')+'</label><button class="primary-action" type="submit">'+t.save+'</button></form><section class="seller-danger-zone"><h3>'+(lang==='ar'?'حذف المتجر':'Supprimer la boutique')+'</h3><p>'+(lang==='ar'?'سيتم حذف المتجر ومنتجاته. ستبقى الطلبات السابقة والمحادثات محفوظة لحماية حقوق الزبائن. يمكنك إنشاء متجر جديد بعد ذلك.':'La boutique et ses produits seront supprimés. Les anciennes commandes et conversations seront conservées pour protéger les clients. Vous pourrez ensuite créer une nouvelle boutique.')+'</p><button class="seller-danger-button" id="sellerDeleteStore" type="button">'+(lang==='ar'?'حذف المتجر نهائياً':'Supprimer définitivement ma boutique')+'</button></section>');$('#sellerSettingsForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,d=new FormData(form),button=form.querySelector('button[type="submit"]'),file=d.get('storeImage'),next={...profile,store:d.get('store').trim(),owner:d.get('owner').trim(),phone:d.get('phone').trim(),city:d.get('city').trim(),description:d.get('description').trim(),facebookUrl:normalizeSocialUrl(d.get('facebookUrl'),'facebook'),instagramUrl:normalizeSocialUrl(d.get('instagramUrl'),'instagram'),tiktokUrl:normalizeSocialUrl(d.get('tiktokUrl'),'tiktok'),published:d.get('published')==='on'};if(file&&file.size){if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024){notice(lang==='ar'?'اختر صورة JPG أو PNG أو WebP بحجم لا يتجاوز 8 ميغابايت.':'Choisissez une image JPG, PNG ou WebP de 8 Mo maximum.');return}button.disabled=true;button.textContent=lang==='ar'?'جاري رفع الصورة…':'Envoi de la photo…';try{const payload=new FormData();payload.append('file',file);payload.append('upload_preset','darna_mall_upload');payload.append('folder','darna-mall/stores');const response=await fetch('https://api.cloudinary.com/v1_1/qdzd5qtq/image/upload',{method:'POST',body:payload});const result=await response.json();if(!response.ok)throw new Error(result.error?.message||'Cloudinary upload failed');next.imageUrl=result.secure_url}catch(error){notice((lang==='ar'?'تعذر رفع صورة المتجر: ':'Échec du téléversement : ')+(error.message||'Erreur'));button.disabled=false;button.textContent=t.save;return}}try{await window.DarnaAuth.saveStore(next,profile.id);localStorage.setItem(sellerProfileKey+':'+profile.id,JSON.stringify({...next,id:profile.id}));notice(lang==='ar'?'تم تحديث بيانات المتجر وصورته.':'Boutique mise à jour.');renderMarketplace();openSellerSpaceAuthenticated(profile.id)}catch(error){notice((lang==='ar'?'تعذر الحفظ: ':'Échec de l’enregistrement : ')+(error.message||''));button.disabled=false;button.textContent=t.save}});$('#sellerDeleteStore').addEventListener('click',async()=>{const warning=lang==='ar'?'هل أنت متأكد؟ سيتم حذف المتجر وكل منتجاته. الطلبات والمحادثات السابقة ستبقى محفوظة.':'Confirmer la suppression ? La boutique et ses produits seront supprimés. Les commandes et conversations resteront conservées.';if(!window.confirm(warning))return;if(!window.confirm(lang==='ar'?'تأكيد أخير: لا يمكن التراجع عن حذف المتجر.':'Dernière confirmation : cette suppression est irréversible.'))return;const button=$('#sellerDeleteStore');button.disabled=true;button.textContent=lang==='ar'?'جاري حذف المتجر…':'Suppression…';try{await window.DarnaAuth.deleteMyStore(profile.id);localStorage.removeItem(sellerProfileKey+':'+profile.id);const uid=window.DarnaAuth.getUser()?.uid;if(uid&&uid===profile.id)localStorage.removeItem(sellerProfileKey+':'+uid);activeSellerStoreId=null;notice(lang==='ar'?'تم حذف المتجر ومنتجاته. يمكنك الآن إنشاء متجر جديد.':'Boutique supprimée. Vous pouvez ensuite en créer une nouvelle.');renderMarketplace();openMyProfile()}catch(error){notice((lang==='ar'?'تعذر حذف المتجر: ':'Suppression impossible : ')+(error.message||''));button.disabled=false;button.textContent=lang==='ar'?'حذف المتجر نهائياً':'Supprimer définitivement ma boutique'}})}

function openSellerProductForm(existing=null){
 sellerSubView=true;const t=sellerText(),user=window.DarnaAuth.getUser(),storeId=activeSellerStoreId||user?.uid,profile=readSellerProfile(storeId)||readSellerProfile(user?.uid);
 if(!storeId){notice(lang==='ar'?'الحساب غير معروف':'Compte non identifié');return}
 const type=profile?.storeType||'classic',p=existing||{name:'',price:'',unit:'piece',unitLabel:t.piece,available:true,deliveryAvailable:false,deliveryFee:'',discountPercent:0,discountPrice:null,promoType:'none',eventCategory:'none',eventName:'',imageUrl:'',productKind:'',details:'',serves:'',preparationTime:'',sizes:''};
 const kindOptions=type==='traiteur'?['طبق / وجبة','قائمة طعام','بوفيه','حلويات','خدمة مناسبات']:type==='couture'?['تفصيل حسب الطلب','تعديلات وإصلاح','ملابس جاهزة','خدمة خياطة']:type==='clothing'?['ملابس نسائية','ملابس رجالية','ملابس أطفال','أحذية وإكسسوارات']:['منتج عادي'];
 const kindSelect='<label>'+t.productKind+'<select name="productKind">'+kindOptions.map(v=>'<option value="'+safeText(v)+'" '+(p.productKind===v?'selected':'')+'>'+safeText(v)+'</option>').join('')+'</select></label>';
 const legacyPromo=p.promoType||(Number(p.discountPercent)>0?'percentage':Number(p.discountPrice)>0?'fixed':'none');
 const eventOptions=[['none',lang==='ar'?'لا توجد مناسبة':'Aucune'],['new-year',lang==='ar'?'رأس السنة':'Nouvel An'],['ramadan',lang==='ar'?'رمضان':'Ramadan'],['eid-fitr',lang==='ar'?'عيد الفطر':'Aïd el-Fitr'],['eid-adha',lang==='ar'?'عيد الأضحى':'Aïd el-Adha'],['valentines-day',lang==='ar'?'عيد الحب':'Saint-Valentin'],['mothers-day',lang==='ar'?'عيد الأم':'Fête des mères'],['wedding',lang==='ar'?'أعراس':'Mariage'],['birthday',lang==='ar'?'أعياد ميلاد':'Anniversaire'],['graduation',lang==='ar'?'تخرّج':'Remise des diplômes'],['other',lang==='ar'?'مناسبة أخرى':'Autre occasion']];
 showSellerView('<p class="eyebrow">'+t.space+'</p><h2 id="viewTitle">'+(existing?(lang==='ar'?'تعديل المنتج':'Modifier le produit'):t.addProduct)+'</h2><form id="sellerProductForm" class="seller-form"><label>'+t.productName+'<input name="name" required maxlength="70" value="'+safeText(p.name)+'"></label>'+kindSelect+'<label>'+t.price+'<input name="price" required type="number" min="0.001" step="0.001" value="'+safeText(p.price)+'"></label><label>'+(lang==='ar'?'العلامة التجارية (اختياري)':'Marque du produit (facultatif)')+'<input name="brand" maxlength="80" value="'+safeText(p.brand||'')+'" placeholder="'+(lang==='ar'?'اسم العلامة التجارية':'Nom de la marque')+'"></label><label>GTIN (facultatif)<input name="gtin" inputmode="numeric" pattern="(?:[0-9]{8}|[0-9]{12,14})" maxlength="14" value="'+safeText(p.gtin||'')+'" placeholder="EAN / UPC / GTIN"></label><label>'+t.unit+'<select name="unit"><option value="piece" '+(p.unit!=='kilo'?'selected':'')+'>'+t.piece+'</option><option value="kilo" '+(p.unit==='kilo'?'selected':'')+'>'+t.kilo+'</option></select></label><label>'+(lang==='ar'?'يتبع لأي عيد أو مناسبة؟':'Fête ou occasion associée')+'<select name="eventCategory">'+eventOptions.map(([v,l])=>'<option value="'+v+'" '+((p.eventCategory||'none')===v?'selected':'')+'>'+l+'</option>').join('')+'</select></label><label id="eventNameField" '+((p.eventCategory||'none')!=='other'?'hidden':'')+'>'+(lang==='ar'?'اسم المناسبة':'Nom de l’occasion')+'<input name="eventName" maxlength="60" value="'+safeText(p.eventName||'')+'" placeholder="'+(lang==='ar'?'مثلاً: عيد الاستقلال أو حفل خاص':'Ex. : fête nationale, événement spécial')+'"></label><label>'+(lang==='ar'?'وصف المنتج':'Description du produit')+'<textarea name="details" rows="3" maxlength="500" required minlength="10" placeholder="'+t.productDescriptionExample+'">'+safeText(p.details||'')+'</textarea><small class="settings-hint">'+t.productDescriptionExample+'</small></label>'+(type==='traiteur'?'<label>'+t.serves+'<input name="serves" type="number" min="1" max="5000" value="'+safeText(p.serves||'')+'"></label><label>'+t.preparationTime+'<input name="preparationTime" maxlength="80" value="'+safeText(p.preparationTime||profile?.leadTime||'')+'"></label>':'')+'<label>'+(lang==='ar'?'المقاسات المتوفرة':'Tailles disponibles')+'<input name="sizes" maxlength="180" placeholder="'+(lang==='ar'?'مثال: 38، 39، 40، 41، 42':'Ex. : 38, 39, 40, 41, 42')+'" value="'+safeText(p.sizes||'')+'"></label><section class="product-promo-editor"><h3>'+(lang==='ar'?'العرض الترويجي':'Offre promotionnelle')+'</h3><label>'+(lang==='ar'?'نوع العرض':'Type de promotion')+'<select name="promoType"><option value="none" '+(legacyPromo==='none'?'selected':'')+'>'+(lang==='ar'?'بدون عرض':'Aucune promotion')+'</option><option value="percentage" '+(legacyPromo==='percentage'?'selected':'')+'>'+(lang==='ar'?'تخفيض بنسبة مئوية':'Réduction en pourcentage')+'</option><option value="fixed" '+(legacyPromo==='fixed'?'selected':'')+'>'+(lang==='ar'?'سعر مخفّض دون نسبة':'Prix réduit sans pourcentage')+'</option><option value="bundle" '+(legacyPromo==='bundle'?'selected':'')+'>'+(lang==='ar'?'Pack: أكثر من قطعة بسعر خاص':'Pack : plusieurs articles à prix spécial')+'</option></select></label><label id="promoPercentField" '+(legacyPromo!=='percentage'?'hidden':'')+'>'+(lang==='ar'?'نسبة التخفيض (%)':'Pourcentage de remise (%)')+'<input name="discountPercent" type="number" min="1" max="90" step="1" value="'+safeText(p.discountPercent||'10')+'"></label><label id="promoFixedField" '+(legacyPromo!=='fixed'?'hidden':'')+'>'+(lang==='ar'?'السعر بعد التخفيض (د.ت)':'Nouveau prix (TND)')+'<input name="promoFixedPrice" type="number" min="0.001" step="0.001" value="'+safeText(p.promoType==='fixed'?p.discountPrice||'':(p.discountPrice||''))+'"></label><div id="promoBundleFields" '+(legacyPromo!=='bundle'?'hidden':'')+'><label>'+(lang==='ar'?'عدد القطع في العرض':'Nombre d’articles dans le pack')+'<select name="packQuantity"><option value="2" '+(Number(p.packQuantity||2)===2?'selected':'')+'>2</option><option value="3" '+(Number(p.packQuantity||2)===3?'selected':'')+'>3</option></select></label><label>'+(lang==='ar'?'سعر الـ Pack كاملاً (د.ت)':'Prix total du pack (TND)')+'<input name="packPrice" type="number" min="0.001" step="0.001" value="'+safeText(p.packPrice||'')+'"></label></div><p class="settings-hint">'+(lang==='ar'?'العرض يطبق على الكمية المطلوبة؛ سعر الـ Pack هو مجموع القطع المحددة.':'Le prix du pack correspond au total pour le nombre d’articles indiqué.')+'</p></section><label class="seller-availability"><input name="available" type="checkbox" '+(p.available!==false?'checked':'')+'> '+t.availability+'</label><label class="seller-availability"><input name="deliveryAvailable" type="checkbox" '+(p.deliveryAvailable?'checked':'')+'> '+(lang==='ar'?'التوصيل متاح لهذا المنتج':'Livraison disponible')+'</label><label>'+(lang==='ar'?'معلوم التوصيل (د.ت)':'Frais de livraison (TND)')+'<input name="deliveryFee" type="number" min="0" step="0.001" value="'+safeText(p.deliveryFee||'0')+'"></label><label>'+(lang==='ar'?'سياسة الإرجاع':'Politique de retour')+'<select name="returnPolicyCategory"><option value="" '+(!p.returnPolicyCategory?'selected':'')+'>'+(lang==='ar'?'غير محددة':'Non précisée')+'</option><option value="MerchantReturnNotPermitted" '+(p.returnPolicyCategory==='MerchantReturnNotPermitted'?'selected':'')+'>'+(lang==='ar'?'لا نقبل الإرجاع':'Aucun retour accepté')+'</option><option value="MerchantReturnFiniteReturnWindow" '+(p.returnPolicyCategory==='MerchantReturnFiniteReturnWindow'?'selected':'')+'>'+(lang==='ar'?'الإرجاع خلال مدة محددة':'Retours acceptés sous délai')+'</option></select></label><label id="returnDaysField" '+(p.returnPolicyCategory!=='MerchantReturnFiniteReturnWindow'?'hidden':'')+'>'+(lang==='ar'?'مدة الإرجاع بالأيام':'Délai de retour (jours)')+'<input name="merchantReturnDays" type="number" min="1" max="365" step="1" value="'+safeText(p.merchantReturnDays||'')+'"></label><label>'+(lang==='ar'?'صور المنتج (حتى 5 صور)':'Photos du produit (5 maximum)')+'<input name="images" type="file" accept="image/jpeg,image/png,image/webp" multiple></label>'+(Array.isArray(p.images)&&p.images.length?'<div class="seller-product-gallery-preview">'+p.images.slice(0,5).map(url=>'<img src="'+safeImage(url)+'" width="800" height="800" loading="lazy" decoding="async" alt="">').join('')+'</div>':p.imageUrl?'<img class="seller-product-thumb" style="width:110px;height:110px" src="'+safeImage(p.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'')+'<p class="settings-hint">'+(lang==='ar'?'اختر حتى 5 صور. اختيار صور جديدة يستبدل معرض الصور الحالي. JPG أو PNG أو WebP · 8 ميغابايت لكل صورة':'Choisissez jusqu’à 5 photos. Une nouvelle sélection remplace la galerie actuelle. JPG, PNG ou WebP · 8 Mo par photo')+'</p><button class="primary-action" type="submit">'+t.saveProduct+'</button><button class="secondary-action" id="sellerCancelProduct" type="button">'+t.cancel+'</button></form>');
 const form=$('#sellerProductForm'),promoSelect=form.elements.promoType,eventSelect=form.elements.eventCategory,returnSelect=form.elements.returnPolicyCategory;
 const syncOfferFields=()=>{const mode=promoSelect.value;$('#promoPercentField').hidden=mode!=='percentage';$('#promoFixedField').hidden=mode!=='fixed';$('#promoBundleFields').hidden=mode!=='bundle'};
 const syncEventField=()=>{$('#eventNameField').hidden=eventSelect.value!=='other'};
 const syncReturnField=()=>{$('#returnDaysField').hidden=returnSelect.value!=='MerchantReturnFiniteReturnWindow'};returnSelect.addEventListener('change',syncReturnField);syncReturnField();
 promoSelect.addEventListener('change',syncOfferFields);eventSelect.addEventListener('change',syncEventField);syncOfferFields();syncEventField();
 form.addEventListener('submit',async e=>{
  e.preventDefault();const d=new FormData(form),files=[...(form.elements.images?.files||[])],button=form.querySelector('button[type="submit"]'),productName=String(d.get('name')||'').trim(),productDetails=String(d.get('details')||'').trim(),price=Number(d.get('price')),promoType=String(d.get('promoType')||'none'),discountPercent=promoType==='percentage'?Math.min(90,Math.max(1,Number(d.get('discountPercent')||0))):0;
  if(productName.length<2||productDetails.length<10){notice(lang==='ar'?'أدخل اسماً واضحاً ووصفاً لا يقل عن 10 أحرف.':'Saisissez un nom clair et une description d’au moins 10 caractères.');return}
  if(!Number.isFinite(price)||price<=0){notice(lang==='ar'?'أدخل سعراً صحيحاً.':'Saisissez un prix valide.');return}
  let discountPrice=null,packQuantity=null,packPrice=null;
  if(promoType==='fixed'){discountPrice=Number(d.get('promoFixedPrice'));if(!Number.isFinite(discountPrice)||discountPrice<=0||discountPrice>=price){notice(lang==='ar'?'يجب أن يكون السعر المخفّض أقل من السعر الأصلي.':'Le prix promotionnel doit être inférieur au prix initial.');return}}
  if(promoType==='bundle'){packQuantity=Number(d.get('packQuantity'));packPrice=Number(d.get('packPrice'));if(![2,3].includes(packQuantity)||!Number.isFinite(packPrice)||packPrice<=0||packPrice>=price*packQuantity){notice(lang==='ar'?'أدخل سعراً صحيحاً للـ Pack ويجب أن يكون أقل من مجموع الأسعار الأصلية.':'Saisissez un prix de pack valide, inférieur au total des prix initiaux.');return}}
  if(promoType==='percentage')discountPrice=Number((price*(1-discountPercent/100)).toFixed(3));
  if(files.length>5){notice(lang==='ar'?'يمكن إضافة 5 صور كحد أقصى.':'Vous pouvez ajouter 5 photos maximum.');return}
  if(files.some(file=>!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024)){notice(lang==='ar'?'كل صورة يجب أن تكون JPG أو PNG أو WebP وأقل من 8 ميغابايت.':'Chaque photo doit être JPG, PNG ou WebP et peser 8 Mo maximum.');return}
  let images=Array.isArray(p.images)&&p.images.length?p.images.slice(0,5):(p.imageUrl?[p.imageUrl]:[]);
  if(files.length){
   button.disabled=true;button.textContent=lang==='ar'?'جاري رفع الصور…':'Envoi des photos…';
   try{images=await Promise.all(files.map(async file=>{const payload=new FormData();payload.append('file',file);payload.append('upload_preset','darna_mall_upload');payload.append('folder','darna-mall');const response=await fetch('https://api.cloudinary.com/v1_1/qdzd5qtq/image/upload',{method:'POST',body:payload});const result=await response.json();if(!response.ok)throw new Error(result.error?.message||'Cloudinary upload failed');return result.secure_url}))}
   catch(error){notice((lang==='ar'?'تعذر رفع الصور: ':'Échec du téléversement : ')+(error.message||'Erreur'));button.disabled=false;button.textContent=t.saveProduct;return}
  }
  const imageUrl=images[0]||p.imageUrl||'';
  const gtin=String(d.get('gtin')||'').replace(/\s+/g,'');if(gtin&&!/^(?:[0-9]{8}|[0-9]{12,14})$/.test(gtin)){notice(lang==='ar'?'أدخل GTIN صحيحاً من 8 أو 12 أو 13 أو 14 رقماً.':'Saisissez un GTIN valide de 8, 12, 13 ou 14 chiffres.');return}const returnPolicyCategory=String(d.get('returnPolicyCategory')||'');const merchantReturnDays=returnPolicyCategory==='MerchantReturnFiniteReturnWindow'?Number(d.get('merchantReturnDays')||0):null;if(returnPolicyCategory==='MerchantReturnFiniteReturnWindow'&&(!Number.isInteger(merchantReturnDays)||merchantReturnDays<1||merchantReturnDays>365)){notice(lang==='ar'?'حدد مدة إرجاع بين يوم و365 يوماً.':'Indiquez un délai de retour entre 1 et 365 jours.');return}const product={name:productName,brand:String(d.get('brand')||'').trim().slice(0,80),gtin,returnPolicyCategory,merchantReturnDays,price:Number(price.toFixed(3)),unit:d.get('unit'),unitLabel:d.get('unit')==='kilo'?t.kilo:t.piece,available:d.get('available')==='on',deliveryAvailable:d.get('deliveryAvailable')==='on',deliveryFee:Number(d.get('deliveryFee')||0),promoType,discountPercent,discountPrice,packQuantity,packPrice,eventCategory:String(d.get('eventCategory')||'none'),eventName:String(d.get('eventName')||'').trim().slice(0,60),imageUrl,images,category:profile?.category||'',place:profile?.city||'',productKind:String(d.get('productKind')||'').slice(0,40),details:productDetails.slice(0,500),serves:d.get('serves')?Number(d.get('serves')):null,preparationTime:String(d.get('preparationTime')||'').trim().slice(0,80),sizes:String(d.get('sizes')||'').trim().slice(0,180)};
  try{await window.DarnaAuth.saveProduct(storeId,product,existing?.id);notice(lang==='ar'?(existing?'تم تحديث المنتج.':'تمت إضافة المنتج.'): (existing?'Produit mis à jour.':'Produit ajouté.'));renderMarketplace();openSellerSpaceAuthenticated(storeId)}catch(error){notice((lang==='ar'?'تعذر حفظ المنتج: ':'Impossible d’enregistrer le produit : ')+(error.message||''));button.disabled=false;button.textContent=t.saveProduct}
 });
 $('#sellerCancelProduct').addEventListener('click',()=>openSellerSpaceAuthenticated(storeId));
}
async function openCheckout(storeId,directItems=null,liveOverlay=false){
 let customerProfile={};try{customerProfile=await window.DarnaAuth.getUserProfile()||{}}catch(error){console.warn('DARNA customer profile load:',error)}
 const store=publicStores[storeId],products=storeProducts[storeId]||[],cart=getCarts()[storeId]||{};
 const items=directItems?directItems.map(p=>({productId:String(p.id||p.productId||''),name:p.name,quantity:p.quantity||1,unit:p.unit||'piece',unitPrice:Number(p.unitPrice??p.discountPrice??p.price),packQuantity:p.packQuantity||null,packPrice:p.packPrice||null,deliveryAvailable:p.deliveryAvailable===true,deliveryFee:Number(p.deliveryFee||0)})):Object.entries(cart).filter(([i,q])=>q>0).map(([i,q])=>{const p=products.find(product=>String(product.id)===String(i));return p?{productId:String(p.id||i),name:p.name,quantity:q,unit:p.unit||'piece',unitPrice:Number(p.discountPrice||p.price),packQuantity:p.packQuantity||null,packPrice:p.packPrice||null,deliveryAvailable:p.deliveryAvailable===true,deliveryFee:Number(p.deliveryFee||0)}:null}).filter(Boolean);
 if(!items.length){notice(lang==="ar"?"السلة فارغة":"Votre panier est vide.");return}
 const subtotal=items.reduce((sum,p)=>sum+(p.packQuantity&&p.packPrice?Math.floor(p.quantity/p.packQuantity)*p.packPrice+(p.quantity%p.packQuantity)*p.unitPrice:p.unitPrice*p.quantity),0),canDeliver=items.every(p=>p.deliveryAvailable);
 let coupons=[];try{coupons=await window.DarnaAuth.listAvailableLoyaltyCoupons(storeId)}catch(error){console.warn('DARNA loyalty coupons:',error)}
 const couponOptions=coupons.map(c=>'<option value="'+safeText(c.id)+'">'+safeText(c.rewardTitle)+' · '+Number(c.points||0)+' pts</option>').join('');
 const couponLabel=lang==='ar'?'استعمال مكافأة من هذا المتجر':'Utiliser une récompense de cette boutique';
 const totalsHtml='<div class="cart-total"><span>'+(lang==='ar'?'مجموع المنتجات':'Sous-total')+'</span><strong>'+money(subtotal)+' TND</strong></div><div class="cart-total" id="loyaltyDiscountRow" hidden><span>'+(lang==='ar'?'تخفيض المكافأة':'Réduction fidélité')+'</span><strong id="loyaltyDiscountAmount">−0 TND</strong></div><div class="cart-total"><span>'+(lang==='ar'?'التوصيل':'Livraison')+'</span><strong id="checkoutDeliveryAmount">—</strong></div><div class="cart-total"><span>'+(lang==='ar'?'المجموع النهائي':'Total à payer')+'</span><strong id="checkoutFinalTotal">'+money(subtotal)+' TND</strong></div>';
 renderProductSurface('<p class="eyebrow">DARNA MALL · COMMANDE</p><h2 id="viewTitle">'+(lang==='ar'?'تأكيد الطلب':'Confirmer la commande')+'</h2><p class="view-subtitle">'+safeText(store?.store||storeId)+'</p><form id="checkoutForm" class="seller-form"><label>'+(lang==='ar'?'الاسم الكامل':'Nom complet')+'<input name="customerName" required maxlength="80" value="'+safeText(customerProfile.name||window.DarnaAuth.getUser()?.displayName||'')+'"></label><label>'+(lang==='ar'?'رقم الهاتف':'Téléphone')+'<input name="phone" required inputmode="tel" maxlength="25" value="'+safeText(customerProfile.phone||'')+'" placeholder="+216"></label><label>'+(lang==='ar'?'طريقة الاستلام':'Mode de réception')+'<select name="method">'+(canDeliver?'<option value="delivery">'+(lang==='ar'?'توصيل إلى العنوان':'Livraison à domicile')+'</option>':'')+'<option value="pickup">'+(lang==='ar'?'استلام من المتجر':'Retrait auprès de la boutique')+'</option></select></label>'+(coupons.length?'<label>'+couponLabel+'<select name="loyaltyCoupon"><option value="">'+(lang==='ar'?'بدون مكافأة':'Aucune récompense')+'</option>'+couponOptions+'</select></label><div id="loyaltyGiftPreview" class="loyalty-gift-preview" hidden></div>':'')+'<label>'+(lang==='ar'?'العنوان / المنطقة':'Adresse / région')+'<textarea name="address" rows="2" maxlength="240" placeholder="'+(lang==='ar'?'العنوان بالتفصيل':'Adresse complète')+'">'+safeText(customerProfile.address||'')+'</textarea></label><label>'+(lang==='ar'?'ملاحظة لصاحب المتجر':'Note pour la boutique')+'<textarea name="note" rows="2" maxlength="300"></textarea></label><p class="settings-hint">'+(lang==='ar'?'الدفع عند الاستلام.':'Paiement à la réception (espèces).')+'</p><div id="checkoutTotals">'+totalsHtml+'</div><button class="primary-action" type="submit">'+(lang==='ar'?'إرسال الطلب':'Envoyer la commande')+'</button></form>',liveOverlay);
 const checkoutRoot=getProductSurfaceRoot(liveOverlay),findCheckout=selector=>checkoutRoot.querySelector(selector),form=findCheckout('#checkoutForm'),round=n=>Number(Number(n||0).toFixed(3));
 if(!form){notice(lang==='ar'?'تعذر فتح نموذج الطلب. أعد المحاولة.':'Impossible d’ouvrir le formulaire de commande. Réessayez.');return;}
 function quote(){
  const method=form.elements.method.value,fee=method==='delivery'?Math.max(...items.map(p=>p.deliveryFee),0):0,couponId=form.elements.loyaltyCoupon?.value||'',coupon=coupons.find(c=>c.id===couponId);
  let discount=0,deliveryDiscount=0;
  if(coupon){const type=coupon.rewardType||'free_gift',value=Number(coupon.rewardValue)||0;if(type==='discount_fixed')discount=Math.min(subtotal,value);else if(type==='discount_percent')discount=Math.min(subtotal,round(subtotal*value/100));else if(type==='free_delivery'&&method==='delivery')deliveryDiscount=fee}
  const total=round(subtotal-discount+fee-deliveryDiscount);
  const giftPreview=findCheckout('#loyaltyGiftPreview'),gift=coupon?.reward?.giftProductName?coupon.reward:null;
  if(giftPreview){giftPreview.hidden=!(coupon&&(coupon.rewardType||coupon.reward?.type)==='free_gift'&&gift);giftPreview.innerHTML=gift?'<div class="loyalty-gift-preview-card">'+(gift.giftProductImageUrl?'<img src="'+safeImage(gift.giftProductImageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="'+safeText(gift.giftProductName)+'">':'')+'<span>'+(lang==='ar'?'هدية مجانية':'Cadeau offert')+'</span><strong>'+safeText(gift.giftProductName)+'</strong><small>'+(lang==='ar'?'ستضاف إلى طلبك بسعر 0 د.ت':'Ajouté à votre commande · 0 TND')+'</small></div>':''}
  findCheckout('#loyaltyDiscountRow').hidden=!(coupon&&(discount>0||deliveryDiscount>0));
  findCheckout('#loyaltyDiscountAmount').textContent='−'+money(discount+deliveryDiscount)+' TND';
  findCheckout('#checkoutDeliveryAmount').textContent=money(fee-deliveryDiscount)+' TND';
  findCheckout('#checkoutFinalTotal').textContent=money(total)+' TND';
  return{fee,discount:round(discount),deliveryDiscount:round(deliveryDiscount),total,coupon};
 }
 form.elements.method.addEventListener('change',quote);
 form.elements.loyaltyCoupon?.addEventListener('change',quote);
 quote();
 form.addEventListener('submit',async e=>{
  e.preventDefault();const d=new FormData(form),method=d.get('method');
  if(method==='delivery'&&!d.get('address').trim()){notice(lang==='ar'?'أدخل عنوان التوصيل':'Veuillez saisir l’adresse de livraison.');return}
  const q=quote(),button=form.querySelector('button[type="submit"]');button.disabled=true;button.textContent=lang==='ar'?'جاري إرسال الطلب…':'Envoi…';
  try{
   const order={storeId,sellerUid:storeId,storeName:store?.store||'',customerName:d.get('customerName').trim(),customerPhone:d.get('phone').trim(),address:d.get('address').trim(),deliveryMethod:method,deliveryFee:q.fee,items:items.map(({deliveryAvailable,deliveryFee,...item})=>item),subtotal:round(subtotal),total:q.total,note:d.get('note').trim(),paymentMethod:'cash_on_delivery'};
   if(q.coupon){order.loyaltyRedemptionId=q.coupon.id;order.loyaltyDiscount=q.discount;order.loyaltyDeliveryDiscount=q.deliveryDiscount}
   if(!window.DarnaAuth?.getUser?.())throw new Error('auth-required');
   const id=await window.DarnaAuth.createOrder(order);
   try{await window.DarnaAuth.saveUserProfile({name:d.get('customerName').trim(),phone:d.get('phone').trim(),address:d.get('address').trim()})}catch(profileError){console.warn('DARNA customer profile save:',profileError)}
   if(!directItems){const carts=getCarts();delete carts[storeId];saveCarts(carts)}
   renderProductSurface('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+(lang==='ar'?'تم إرسال طلبك':'Commande envoyée')+'</h2><p class="view-subtitle">'+(lang==='ar'?'رقم الطلب: ':'Référence : ')+safeText(id)+'</p><p>'+(lang==='ar'?'سيتواصل معك صاحب المتجر لتأكيد الطلب.':'Le vendeur vous contactera pour confirmer la commande.')+'</p><button class="primary-action" id="myOrdersAfterCheckout" type="button">'+(lang==='ar'?'طلباتي':'Mes commandes')+'</button>',liveOverlay);findCheckout('#myOrdersAfterCheckout')?.addEventListener('click',()=>openOrdersPage('customer'));
  }catch(error){console.error('DARNA checkout submit failed:',error);const code=String(error?.code||error?.message||'').toLowerCase();let message=error?.message||'unknown-error';if(code.includes('permission-denied'))message=lang==='ar'?'رفضت صلاحيات Firebase حفظ الطلب. يلزم نشر قواعد Firestore الصحيحة.':'Firebase a refusé l’enregistrement. Les règles Firestore doivent être publiées.';else if(code.includes('auth-required'))message=lang==='ar'?'انتهت جلسة الدخول. سجّل الدخول ثم أعد المحاولة.':'Votre session a expiré. Reconnectez-vous puis réessayez.';else if(code.includes('store-unavailable'))message=lang==='ar'?'المتجر غير منشور أو غير متاح حالياً.':'Cette boutique n’est pas publiée ou n’est plus disponible.';else if(code.includes('own-store'))message=lang==='ar'?'لا يمكنك طلب منتج من متجرك.':'Vous ne pouvez pas commander dans votre propre boutique.';notice((lang==='ar'?'تعذر إرسال الطلب: ':'Échec de la commande : ')+message);button.disabled=false;button.textContent=lang==='ar'?'إرسال الطلب':'Envoyer la commande'}
 });
}
function orderStatusLabel(status){const ar={pending:'في الانتظار',confirmed:'تم التأكيد',rejected:'مرفوض',preparing:'قيد التحضير',ready:'جاهز',completed:'مكتمل'};const fr={pending:'En attente',confirmed:'Confirmée',rejected:'Refusée',preparing:'En préparation',ready:'Prête',completed:'Terminée'};return safeText((lang==='ar'?ar:fr)[status]||'—')}
async function openOrdersPage(mode,activeStoreId=null){
 sellerSubView=mode==='seller';const user=window.DarnaAuth.getUser(),seller=mode==='seller',storeId=seller?String(activeStoreId||user.uid):null;
 showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+(lang==='ar'?(seller?'طلبات متجري':'طلباتي'):(seller?'Commandes de ma boutique':'Mes commandes'))+'</h2><p class="view-subtitle">'+(lang==='ar'?'جاري تحميل الطلبات…':'Chargement…')+'</p>');
 try{
  const [orders,offers]=await Promise.all([seller?window.DarnaAuth.listStoreOrders(storeId):window.DarnaAuth.listCustomerOrders(),seller?window.DarnaAuth.listStorePriceOffers(storeId):window.DarnaAuth.listCustomerPriceOffers()]);
  const offerHtml=offers.map(o=>{
   const labels={pending:lang==='ar'?'بانتظار رد صاحب المتجر':'En attente du vendeur',countered:lang==='ar'?'صاحب المتجر اقترح سعراً':'Contre-proposition reçue',accepted:lang==='ar'?'تم الاتفاق':'Accord conclu',rejected:lang==='ar'?'انتهى التفاوض':'Négociation terminée'};
   let controls='';
   if(seller&&o.status==='pending')controls='<div class="order-actions"><button class="primary-action" data-price-action="accept" data-price-id="'+safeText(o.id)+'">'+(lang==='ar'?'قبول العرض':'Accepter')+'</button><button class="secondary-action" data-price-action="counter" data-price-id="'+safeText(o.id)+'">'+(lang==='ar'?'اقتراح سعر آخر':'Proposer un autre prix')+'</button><button class="secondary-action" data-price-action="reject" data-price-id="'+safeText(o.id)+'">'+(lang==='ar'?'رفض':'Refuser')+'</button></div>';
   if(!seller&&o.status==='countered')controls='<div class="order-actions"><button class="primary-action" data-price-action="accept-counter" data-price-id="'+safeText(o.id)+'">'+(lang==='ar'?'قبول السعر المقترح':'Accepter le prix')+'</button><button class="secondary-action" data-price-action="counter" data-price-id="'+safeText(o.id)+'">'+(lang==='ar'?'اقتراح سعر آخر':'Faire une autre offre')+'</button><button class="secondary-action" data-price-action="reject" data-price-id="'+safeText(o.id)+'">'+(lang==='ar'?'إنهاء التفاوض':'Terminer')+'</button></div>';
   return '<article class="order-card price-offer-card"><span class="price-offer-kicker">NÉGOCIATION · DARNA MALL</span><strong>'+safeText(seller?(o.customerName||'Client'):o.storeName)+'</strong><span>'+safeText(o.productName)+'</span><small>'+(lang==='ar'?'السعر الأصلي: ':'Prix initial : ')+money(Number(o.originalPrice))+' TND</small><span>'+(lang==='ar'?'عرض الزبون: ':'Offre client : ')+money(Number(o.offerPrice))+' TND</span>'+(o.counterPrice?'<span>'+(lang==='ar'?'عرض صاحب المتجر: ':'Contre-offre : ')+money(Number(o.counterPrice))+' TND</span>':'')+'<small>'+safeText(labels[o.status]||o.status)+'</small>'+(o.status==='accepted'?'<strong class="offer-agreed">'+(lang==='ar'?'السعر المتفق عليه: ':'Prix convenu : ')+money(Number(o.agreedPrice))+' TND</strong>':'')+controls+(!seller&&o.status==='accepted'?'<button class="primary-action" data-price-checkout="'+safeText(o.id)+'" type="button">'+(lang==='ar'?'متابعة الطلب بهذا السعر':'Commander à ce prix')+'</button>':'')+'</article>';
  }).join('');
  const normalHtml=orders.map(o=>{const phone=String(o.customerPhone||'').trim(),phoneDigits=phone.replace(/\D/g,''),wa=phoneDigits.length===8?'216'+phoneDigits:phoneDigits;const dt=o.createdAt?.toDate?o.createdAt.toDate():o.createdAt?.seconds?new Date(o.createdAt.seconds*1000):null;let sellerActions='';if(seller){let statusActions='';if(o.status==='pending')statusActions='<button class="primary-action" data-order-status="confirmed" data-order-id="'+safeText(o.id)+'">'+(lang==='ar'?'قبول الطلب':'Accepter')+'</button><button class="secondary-action" data-order-status="rejected" data-order-id="'+safeText(o.id)+'">'+(lang==='ar'?'رفض':'Refuser')+'</button>';else if(o.status==='confirmed')statusActions='<button class="primary-action" data-order-status="preparing" data-order-id="'+safeText(o.id)+'">'+(lang==='ar'?'جهّز الطلب':'Préparer la commande')+'</button>';else if(o.status==='preparing')statusActions='<button class="primary-action" data-order-status="ready" data-order-id="'+safeText(o.id)+'">'+(lang==='ar'?'خلص الطلب · جاهز':'Marquer comme prête')+'</button>';else if(o.status==='ready')statusActions='<button class="primary-action" data-order-status="completed" data-order-id="'+safeText(o.id)+'">'+(lang==='ar'?'تم التسليم':'Marquer comme terminée')+'</button>';sellerActions='<div class="order-actions">'+statusActions+(phone?'<a class="secondary-action" href="tel:'+safeText(phone.replace(/[^0-9+]/g,''))+'">'+(lang==='ar'?'اتصل':'Appeler')+'</a>':'')+(wa?'<a class="secondary-action" href="https://wa.me/'+safeText(wa)+'" target="_blank" rel="noopener noreferrer">'+(lang==='ar'?'أرسل واتساب':'WhatsApp')+'</a>':'')+'</div>'}return '<article class="order-card"><strong>'+safeText(seller?o.customerName:o.storeName)+'</strong><span>'+(lang==='ar'?'رقم الطلب: ':'Commande : ')+safeText(o.id)+'</span><small>'+(dt?safeText(dt.toLocaleString(lang==='ar'?'ar-TN':'fr-FR')):'—')+'</small><span>'+safeText((o.items||[]).map(i=>i.name+' × '+i.quantity+(i.isLoyaltyGift?(lang==='ar'?' 🎁 هدية مجانية':' 🎁 Cadeau offert'):'')).join('، '))+'</span><span>'+money(Number(o.total||0))+' TND · '+orderStatusLabel(o.status)+'</span><small>'+safeText(phone)+' · '+safeText(o.address||'')+'</small>'+sellerActions+'</article>'}).join('');
  $('#viewContent').innerHTML='<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+(lang==='ar'?(seller?'طلبات متجري':'طلباتي'):(seller?'Commandes de ma boutique':'Mes commandes'))+'</h2><h3 class="orders-subheading">'+(lang==='ar'?'عروض التفاوض':'Négociation des prix')+'</h3>'+(offerHtml||'<p class="empty-state">'+(lang==='ar'?'لا توجد عروض تفاوض حالياً.':'Aucune offre pour le moment.')+'</p>')+'<h3 class="orders-subheading">'+(lang==='ar'?'الطلبات العادية':'Commandes classiques')+'</h3>'+(normalHtml||'<p class="empty-state">'+(lang==='ar'?'لا توجد طلبات عادية.':'Aucune commande classique.')+'</p>');
  $$('[data-order-status]').forEach(b=>b.addEventListener('click',async()=>{b.disabled=true;try{await window.DarnaAuth.updateOrderStatus(b.dataset.orderId,b.dataset.orderStatus,storeId);openOrdersPage(mode,storeId)}catch(e){notice(e.message||'Error');b.disabled=false}}));
  $$('[data-price-action]').forEach(b=>b.addEventListener('click',async()=>{const act=b.dataset.priceAction;let n=null;if(act==='counter'){const raw=prompt(lang==='ar'?'أدخل السعر الجديد بالدينار التونسي':'Entrez le nouveau prix en TND');if(raw===null)return;n=Number(String(raw).replace(',','.'));if(!Number.isFinite(n)||n<=0){notice(lang==='ar'?'السعر غير صالح':'Prix invalide');return}}b.disabled=true;try{await window.DarnaAuth.respondPriceOffer(b.dataset.priceId,act,n);openOrdersPage(mode)}catch(e){notice((lang==='ar'?'تعذر تحديث العرض: ':'Erreur : ')+(e.message||''));b.disabled=false}}));
  $$('[data-price-checkout]').forEach(b=>b.addEventListener('click',async()=>{const offer=offers.find(x=>x.id===b.dataset.priceCheckout);if(!offer)return;b.disabled=true;try{const products=await window.DarnaAuth.listProducts(offer.storeId),p=products.find(x=>x.id===offer.productId);if(!p)throw new Error('product-unavailable');openCheckout(offer.storeId,[{...p,quantity:1,unitPrice:Number(offer.agreedPrice)}],false)}catch(e){notice((lang==='ar'?'تعذر متابعة الطلب: ':'Erreur : ')+(e.message||''));b.disabled=false}}));
 }catch(error){notice((lang==='ar'?'تعذر تحميل الطلبات: ':'Impossible de charger : ')+(error.message||''))}
}
async function startStoreChat(storeId){
 try{const store=publicStores[storeId];if(!store)throw new Error('Boutique introuvable');const id=await window.DarnaAuth.getOrCreateConversation(store);openChatConversation(id,store.store||storeId)}catch(error){notice((lang==='ar'?'تعذر فتح المحادثة: ':'Impossible d’ouvrir le chat : ')+(error.message||''))}
}
async function openChatPage(){
 sellerSubView=document.body.classList.contains('seller-fullscreen');showView('<p class="eyebrow">DARNA MALL · CHAT</p><h2 id="viewTitle">'+(lang==='ar'?'الدردشة':'Chat')+'</h2><p class="view-subtitle">'+(lang==='ar'?'جاري تحميل محادثاتك…':'Chargement de vos conversations…')+'</p>');
 try{const conversations=await window.DarnaAuth.listMyConversations();$('#viewContent').innerHTML='<p class="eyebrow">DARNA MALL · CHAT</p><h2 id="viewTitle">'+(lang==='ar'?'الدردشة':'Chat')+'</h2>'+(conversations.length?conversations.map(c=>'<button class="chat-thread-button" data-chat-id="'+safeText(c.id)+'" type="button"><strong>'+safeText(c.sellerUid===window.DarnaAuth.getUser().uid?(c.customerName||'Client'):(c.storeName||'Boutique'))+'</strong><span>'+safeText(c.lastMessage||'—')+'</span></button>').join(''):'<p class="empty-state">'+(lang==='ar'?'لا توجد محادثات بعد. افتح متجراً واضغط على تحدث مع صاحب المتجر.':'Aucune conversation. Ouvrez une boutique et choisissez Contacter la boutique.')+'</p>');$$('[data-chat-id]').forEach(b=>b.addEventListener('click',()=>openChatConversation(b.dataset.chatId,b.querySelector('strong').textContent)))}catch(error){notice((lang==='ar'?'تعذر تحميل المحادثات: ':'Impossible de charger les conversations : ')+(error.message||''))}
}
function openChatConversation(id,title){
 stopChatListener();showView('<p class="eyebrow">DARNA MALL · CHAT</p><h2 id="viewTitle">'+safeText(title)+'</h2><div id="chatMessages" class="chat-messages"><p class="empty-state">…</p></div><form id="chatSendForm" class="chat-send-form"><input name="message" maxlength="4000" required placeholder="'+(lang==='ar'?'اكتب رسالتك…':'Votre message…')+'"><button class="primary-action" type="submit">'+(lang==='ar'?'إرسال':'Envoyer')+'</button></form>');
 chatUnsubscribe=window.DarnaAuth.listenChatMessages(id,messages=>{const host=$('#chatMessages');if(!host)return;const latest=messages[messages.length-1];if(latest)markChatSeen(id,latest.id);host.innerHTML=messages.map(m=>'<div class="chat-bubble '+(m.senderUid===window.DarnaAuth.getUser().uid?'mine':'')+'"><small>'+safeText(m.senderName||'')+'</small><p>'+safeText(m.text)+'</p></div>').join('')||'<p class="empty-state">'+(lang==='ar'?'ابدأ المحادثة برسالة.':'Commencez la conversation.')+'</p>';host.scrollTop=host.scrollHeight},error=>notice(error.message||(lang==='ar'?'خطأ في المحادثة':'Erreur de discussion')));
 $('#chatSendForm').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,input=form.elements.message,text=input.value.trim();if(!text)return;const button=form.querySelector('button');button.disabled=true;try{await window.DarnaAuth.sendChatMessage(id,text);input.value=''}catch(error){notice((lang==='ar'?'تعذر إرسال الرسالة: ':'Échec de l’envoi : ')+(error.message||''))}finally{button.disabled=false;input.focus()}});
}

async function openMyProfile(){
 const auth=window.DarnaAuth,user=auth?.getUser();
 if(!user){requireLogin(openMyProfile);return}
 sellerSubView=false;
 showSellerView('<div class="my-profile-loading"><span class="eyebrow">DARNA MALL · MY PROFILE</span><h2 id="viewTitle">'+(lang==='ar'?'ملفي الشخصي':'My Profile')+'</h2><p>'+(lang==='ar'?'جاري تحميل ملفك ومتاجرك…':'Chargement de votre profil et de vos boutiques…')+'</p></div>');
 try{
  const [publicProfile,userProfile,stats,stores,currentStore]=await Promise.all([
   auth.getPublicProfile(user.uid),auth.getUserProfile(),auth.getFollowStats(user.uid),auth.listOwnerStores(user.uid),auth.getMyStore()
  ]);
  const profile=publicProfile||{},displayName=profile.name||userProfile?.name||user.displayName||'';
  const uploadProfileImage=async(file,folder)=>{
   if(!file||!file.size)return null;
   if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024)throw new Error(lang==='ar'?'اختر صورة JPG أو PNG أو WebP بحجم لا يتجاوز 8 ميغابايت.':'Image JPG, PNG ou WebP uniquement, 8 Mo maximum.');
   const payload=new FormData();payload.append('file',file);payload.append('upload_preset','darna_mall_upload');payload.append('folder','darna-mall/'+folder);
   const response=await fetch('https://api.cloudinary.com/v1_1/qdzd5qtq/image/upload',{method:'POST',body:payload});
   const result=await response.json();if(!response.ok)throw new Error(result.error?.message||'Cloudinary upload failed');return result.secure_url;
  };
  const allStores=[...stores];
  if(currentStore&&!allStores.some(s=>s.id===currentStore.id))allStores.unshift(currentStore);
  const storeCards=allStores.map(s=>'<button class="my-profile-store-card" type="button" data-my-profile-store="'+safeText(s.id)+'"><span class="my-profile-store-image">'+(s.imageUrl?'<img src="'+safeImage(s.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'<span>✦</span>')+'</span><span class="my-profile-store-info"><strong>'+safeText(s.store||'DARNA MALL')+'</strong><small>'+safeText(s.category||'')+' · '+safeText(s.city||'')+'</small></span><span class="my-profile-store-manage">'+(lang==='ar'?'إدارة المتجر':'Gérer')+' ↗</span></button>').join('');
  const editForm='<form id="myProfileEditForm" class="my-profile-edit-form"><h3>'+(lang==='ar'?'تعديل الملف الشخصي':'Modifier le profil')+'</h3><label>'+(lang==='ar'?'الاسم الظاهر':'Nom affiché')+'<input name="name" required maxlength="80" value="'+safeText(displayName)+'"></label><label>'+(lang==='ar'?'اسم المستخدم':'Nom d’utilisateur')+'<input name="username" maxlength="24" placeholder="username" value="'+safeText(profile.username||'')+'"></label><label>'+(lang==='ar'?'نبذة عنك':'Bio')+'<textarea name="bio" maxlength="240" rows="3">'+safeText(profile.bio||'')+'</textarea></label><button class="primary-action" type="submit">'+(lang==='ar'?'حفظ التعديلات':'Enregistrer')+'</button></form>';
  showSellerView('<section class="my-profile-page"><div class="my-profile-cover" style="'+(profile.coverURL?'background-image:linear-gradient(90deg,#0c2d2590,#174b3b55),url('+safeText(profile.coverURL)+')':'')+'"><span>DARNA MALL · COMMUNITY</span><label class="my-profile-cover-edit" for="myProfileCoverUpload">✎ '+(lang==='ar'?'تغيير الغلاف':'Changer la couverture')+'</label><input id="myProfileCoverUpload" class="my-profile-file-input" type="file" accept="image/jpeg,image/png,image/webp"></div><div class="my-profile-identity"><div class="my-profile-avatar">'+(profile.photoURL||user.photoURL?'<img src="'+safeImage(profile.photoURL||user.photoURL)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'<span>✦</span>')+'</div><label class="my-profile-avatar-edit" for="myProfilePhotoUpload" title="Changer la photo">✎</label><input id="myProfilePhotoUpload" class="my-profile-file-input" type="file" accept="image/jpeg,image/png,image/webp"><div class="my-profile-identity-copy"><h2 id="viewTitle">'+safeText(displayName|| (lang==='ar'?'مستخدم دارنا مول':'DARNA MALL member'))+'</h2><p>@'+safeText(profile.username||'darna-member')+'</p></div><button id="myProfileEditToggle" class="my-profile-edit-toggle" type="button">'+(lang==='ar'?'تعديل الملف':'Modifier')+'</button></div><p class="my-profile-bio">'+safeText(profile.bio|| (lang==='ar'?'أهلاً بك في مجتمع دارنا مول.':'Bienvenue dans la communauté DARNA MALL.'))+'</p><div class="my-profile-stats"><div><strong>'+stats.followers+'</strong><span>'+(lang==='ar'?'المتابعون':'Abonnés')+'</span></div><div><strong>'+stats.following+'</strong><span>'+(lang==='ar'?'أتابع':'Abonnements')+'</span></div><div><strong>'+allStores.length+'</strong><span>'+(lang==='ar'?'متاجري':'Boutiques')+'</span></div></div><div id="myProfileEditMount" hidden>'+editForm+'</div><div class="my-profile-section-head"><div><span class="eyebrow">MY BUSINESS</span><h3>'+(lang==='ar'?'متاجري':'Mes boutiques')+'</h3></div><span class="my-profile-store-count">'+allStores.length+'</span></div><div class="my-profile-store-list">'+(storeCards||'<div class="my-profile-empty"><span>✦</span><strong>'+(lang==='ar'?'لم تنشئ متجرك بعد':'Vous n’avez pas encore de boutique')+'</strong><p>'+(lang==='ar'?'ابدأ مشروعك وافتح محلك داخل دارنا مول.':'Lancez votre projet et ouvrez votre boutique sur DARNA MALL.')+'</p></div>')+'</div><div class="my-profile-actions"><button class="primary-action" id="myProfileCreateStore" type="button"><span>＋</span> '+(lang==='ar'?'إنشاء متجر جديد':'Créer une boutique')+'</button><button class="secondary-action" id="myProfileOrders" type="button">'+(lang==='ar'?'طلباتي':'Mes commandes')+'</button><button class="secondary-action" id="myProfileAccount" type="button">'+(lang==='ar'?'بيانات الحساب والعنوان':'Coordonnées et adresse')+'</button></div></section>');
  const uploadAndSaveProfileImage=async(input,field,folder)=>{
   const file=input?.files?.[0];if(!file)return;
   notice(field==='photoURL'?(lang==='ar'?'جاري تحديث الصورة الشخصية…':'Mise à jour de la photo…'):(lang==='ar'?'جاري تحديث صورة الغلاف…':'Mise à jour de la couverture…'));
   input.disabled=true;
   try{const url=await uploadProfileImage(file,folder);await auth.saveUserProfile({[field]:url});notice(lang==='ar'?'تم تحديث الصورة بنجاح.':'Image mise à jour.');openMyProfile()}
   catch(error){notice((lang==='ar'?'تعذر تحديث الصورة: ':'Échec de la mise à jour : ')+(error.message||''));input.disabled=false;input.value=''}
  };
  $('#myProfilePhotoUpload')?.addEventListener('change',e=>uploadAndSaveProfileImage(e.currentTarget,'photoURL','profiles/avatars'));
  $('#myProfileCoverUpload')?.addEventListener('change',e=>uploadAndSaveProfileImage(e.currentTarget,'coverURL','profiles/covers'));
  $('#myProfileEditToggle')?.addEventListener('click',()=>{const mount=$('#myProfileEditMount');mount.hidden=!mount.hidden;$('#myProfileEditToggle').textContent=mount.hidden?(lang==='ar'?'تعديل الملف':'Modifier'):(lang==='ar'?'إغلاق التعديل':'Fermer')});
  $('#myProfileEditForm')?.addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(e.currentTarget),b=e.currentTarget.querySelector('button[type=submit]');b.disabled=true;try{await auth.saveUserProfile({name:String(d.get('name')||'').trim(),username:String(d.get('username')||'').trim().replace(/^@/,''),bio:String(d.get('bio')||'').trim()});notice(lang==='ar'?'تم تحديث ملفك الشخصي.':'Profil mis à jour.');openMyProfile()}catch(err){notice((lang==='ar'?'تعذر حفظ الملف: ':'Enregistrement impossible : ')+(err.message||''));b.disabled=false}});
  document.querySelectorAll('[data-my-profile-store]').forEach(b=>b.addEventListener('click',()=>openSellerSpaceAuthenticated(b.dataset.myProfileStore)));
  $('#myProfileCreateStore')?.addEventListener('click',()=>openSellerSpaceAuthenticated(null,true));
  $('#myProfileOrders')?.addEventListener('click',()=>openOrdersPage('customer'));
  $('#myProfileAccount')?.addEventListener('click',openAccountPage);
 }catch(error){
  showSellerView('<p class="eyebrow">DARNA MALL · MY PROFILE</p><h2 id="viewTitle">'+(lang==='ar'?'تعذر فتح ملفك الشخصي':'Profil indisponible')+'</h2><p class="view-subtitle">'+safeText(error.message||'Firestore')+'</p><button class="primary-action" id="myProfileRetry" type="button">'+(lang==='ar'?'إعادة المحاولة':'Réessayer')+'</button>');
  $('#myProfileRetry')?.addEventListener('click',openMyProfile);
 }
}
$('#profileNav').addEventListener('click',openMyProfile);
$('#sellerBtn').addEventListener('click',openMyProfile);

$('#chatNav')?.addEventListener('click',()=>requireLogin(openChatPage));

async function openAccountPage(){const user=window.DarnaAuth?.getUser();let profile={};try{profile=await window.DarnaAuth.getUserProfile()||{}}catch(error){notice(lang==='ar'?'تعذر تحميل بيانات الحساب.':'Impossible de charger le profil.')}const label=user?.displayName||user?.email||'';showView('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+(lang==='ar'?'حسابي':'Mon compte')+'</h2><p class="view-subtitle">'+safeText(label)+'</p><form id="customerProfileForm" class="seller-form"><label>'+(lang==='ar'?'الاسم الكامل':'Nom complet')+'<input name="name" required maxlength="80" value="'+safeText(profile.name||user?.displayName||'')+'"></label><label>'+(lang==='ar'?'الهاتف / واتساب':'Téléphone / WhatsApp')+'<input name="phone" required inputmode="tel" maxlength="25" value="'+safeText(profile.phone||'')+'" placeholder="+216"></label><label>'+(lang==='ar'?'العنوان':'Adresse')+'<textarea name="address" maxlength="240">'+safeText(profile.address||'')+'</textarea></label><button class="primary-action" type="submit">'+(lang==='ar'?'حفظ بياناتي':'Enregistrer mes informations')+'</button></form><button class="secondary-action" id="customerOrders" type="button">'+(lang==='ar'?'طلباتي':'Mes commandes')+'</button><button class="secondary-action" id="logoutBtn" type="button">'+(lang==='ar'?'تسجيل الخروج':'Se déconnecter')+'</button>');$('#customerProfileForm').addEventListener('submit',async e=>{e.preventDefault();const d=new FormData(e.currentTarget),button=e.currentTarget.querySelector('button[type="submit"]');button.disabled=true;try{await window.DarnaAuth.saveUserProfile({name:d.get('name').trim(),phone:d.get('phone').trim(),address:d.get('address').trim()});closeView();notice(lang==='ar'?'تم حفظ بياناتك.':'Profil enregistré.')}catch(error){notice((lang==='ar'?'تعذر حفظ البيانات: ':'Impossible d’enregistrer : ')+(error.message||''))}finally{button.disabled=false}});$('#customerOrders').addEventListener('click',()=>openOrdersPage('customer'));$('#logoutBtn').addEventListener('click',async()=>{await window.DarnaAuth.signOut();closeView();notice(lang==='ar'?'تم تسجيل الخروج':'Vous êtes déconnecté.')})}
$('#addBtn').setAttribute('aria-label',lang==='ar'?'سلة التسوق':'Panier');
$('#addBtn').addEventListener('click',openCartOverview);
$('#notificationsQuickBtn')?.addEventListener('click',()=>document.querySelector('[data-page="notifications"]')?.click());
$('#homeNav')?.addEventListener('click',()=>{document.querySelectorAll('.bottom-nav .nav-item').forEach(x=>x.classList.remove('selected'));$('#homeNav').classList.add('selected');window.scrollTo({top:0,behavior:'smooth'});closeView()});
$$('[data-i18n="newest"]').forEach(btn=>btn.addEventListener('click',()=>{const grid=$('#productGrid');$$('.product-card').sort((a,b)=>Number(b.dataset.createdAt||0)-Number(a.dataset.createdAt||0)).forEach(card=>grid.appendChild(card));notice(lang==='ar'?'تم ترتيب المنتجات من الأحدث إلى الأقدم.':'Produits triés du plus récent au plus ancien.')}));




async function openSupportCenter(){
 const user=window.DarnaAuth?.getUser();if(!user){requireLogin(openSupportCenter);return}
 let role="customer";try{if(await window.DarnaAuth.getMyStore())role="seller"}catch(error){}
 try{await window.DarnaAuth.getOrCreateSupportChat(role)}catch(error){notice((lang==="ar"?"تعذر فتح الدعم: ":"Impossible d’ouvrir le support : ")+(error.message||""));return}
 let activeTicket=null;try{activeTicket=(await window.DarnaAuth.getMySupportTickets()).find(t=>["open","in_progress","waiting_user"].includes(t.status))||null}catch(error){}
 showView('<p class="eyebrow">DARNA MALL · SUPPORT</p><h2 id="viewTitle">DARNA AI</h2><p class="view-subtitle">'+(lang==="ar"?"المساعد الذكي الرسمي لدارنا مول · متاح لمساعدتك":"Votre assistant intelligent officiel · disponible pour vous aider")+'</p><div class="support-ai-intro"><span class="support-ai-avatar">✦</span><div><strong>DARNA AI</strong><small id="supportModeStatus">'+(lang==="ar"?"المساعد الذكي متاح":"Assistant intelligent disponible")+'</small></div></div><div id="supportMessages" class="support-messages"><p class="empty-state">…</p></div><div id="supportConsent" class="support-consent" hidden></div><form id="supportSendForm" class="support-send-form"><input name="message" maxlength="1800" required placeholder="'+(lang==="ar"?"اكتب سؤالك أو مشكلتك…":"Décrivez votre question ou votre problème…")+'"><button class="primary-action" type="submit">'+(lang==="ar"?"إرسال":"Envoyer")+'</button></form><p class="support-privacy">'+(lang==="ar"?"لا تشارك كلمات المرور أو رموز التحقق أو بياناتك البنكية.":"Ne partagez jamais vos mots de passe, codes de vérification ou données bancaires.")+'</p>');
 let supportHistory=[],supportUnsubscribe=null,supportStateUnsubscribe=null,supportBusy=false,supportTicketId=activeTicket?.id||null;
 const host=$("#supportMessages"),consent=$("#supportConsent"),form=$("#supportSendForm"),input=form.elements.message,sendButton=form.querySelector("button");
 if(activeTicket){consent.hidden=false;consent.innerHTML='<strong>'+(lang==="ar"?"لديك تذكرة دعم قيد المتابعة":"Vous avez déjà un ticket en cours")+"</strong><p>"+(lang==="ar"?"رقم التذكرة: ":"Référence : ")+safeText(activeTicket.id)+" · "+safeText(activeTicket.status)+"</p>"}
 function renderSupportMessages(messages){
  supportHistory=messages;
  host.innerHTML=messages.map(m=>'<article class="support-bubble '+(m.senderRole==="user"?"mine":m.senderRole==="admin"?"admin":"")+'"><small>'+safeText(m.senderRole==="assistant"?"DARNA AI":m.senderRole==="admin"?(m.senderName||"Support DARNA MALL"):(lang==="ar"?"أنت":"Vous"))+'</small><p>'+safeText(m.text)+'</p></article>').join("")||'<p class="empty-state">'+(lang==="ar"?"مرحباً! أنا DARNA AI. أخبرني كيف أستطيع مساعدتك.":"Bonjour ! Je suis DARNA AI. Expliquez-moi comment je peux vous aider.")+'</p>';
  host.scrollTop=host.scrollHeight;
  const latestMessage=messages[messages.length-1];const escalation=latestMessage?.senderRole==="assistant"&&latestMessage.escalationRequested===true?latestMessage:null;
  if(escalation&&!supportTicketId){
   consent.hidden=false;
   consent.innerHTML='<strong>'+(lang==="ar"?"هل توافق على إنشاء تذكرة دعم؟":"Souhaitez-vous créer un ticket de support ?")+'</strong><p>'+safeText(escalation.summary||escalation.text)+'</p><div class="support-consent-actions"><button type="button" class="primary-action" id="supportConfirmTicket">'+(lang==="ar"?"نعم، أرسل البلاغ":"Oui, créer le ticket")+'</button><button type="button" class="secondary-action" id="supportDeclineTicket">'+(lang==="ar"?"ليس الآن":"Pas maintenant")+'</button></div>';
   $("#supportConfirmTicket").onclick=async()=>{const b=$("#supportConfirmTicket");b.disabled=true;try{supportTicketId=await window.DarnaAuth.createSupportTicket({consent:true,summary:escalation.summary});consent.innerHTML='<strong>'+(lang==="ar"?"تم إرسال البلاغ بنجاح":"Ticket envoyé avec succès")+'</strong><p>'+(lang==="ar"?"رقم التذكرة: ":"Référence : ")+safeText(supportTicketId)+'</p>';notice(lang==="ar"?"تم إرسال تذكرتك إلى فريق DARNA MALL.":"Votre ticket a été transmis à l’équipe DARNA MALL.")}catch(error){notice((lang==="ar"?"تعذر إنشاء التذكرة: ":"Impossible de créer le ticket : ")+(error.message||""));b.disabled=false}};
   $("#supportDeclineTicket").onclick=async()=>{consent.hidden=true;await submitSupportText(lang==="ar"?"لا، أريد متابعة المحادثة.":"Non, je souhaite continuer la conversation.")};
  }else if(!supportTicketId){consent.hidden=true}
 }
 async function submitSupportText(value){
  const text=String(value||"").trim();if(!text||supportBusy)return;
  supportBusy=true;sendButton.disabled=true;input.disabled=true;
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
/* Recover the document scroll if a previous full-screen/drawer state was left behind. */
function restoreMainPageScroll(){
 if(drawer.classList.contains('open')||!$('#viewLayer').hidden)return;
 const body=document.body;
 const wasFixed=body.style.position==='fixed';
 const savedY=wasFixed?Math.abs(parseFloat(body.style.top)||0):(window.scrollY||window.pageYOffset||0);
 body.classList.remove('drawer-open','seller-fullscreen','view-open');
 body.style.position='';
 body.style.top='';
 body.style.left='';
 body.style.right='';
 body.style.width='';
 body.style.height='';
 body.style.overflow='';
 drawerBackdrop.hidden=true;
 if(wasFixed)window.scrollTo(0,savedY);
}
restoreMainPageScroll();
window.addEventListener('pageshow',restoreMainPageScroll);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)restoreMainPageScroll()});
function openDrawer(){
  if(drawer.classList.contains('open'))return;
  drawerScrollY=window.scrollY||window.pageYOffset||0;
  document.body.style.position='fixed';
  document.body.style.top='-'+drawerScrollY+'px';
  document.body.style.left='0';
  document.body.style.right='0';
  document.body.style.width='100%';
  document.body.style.overflow='hidden';
  drawer.inert=false;
  drawerBackdrop.hidden=false;
  drawer.classList.add('open');
  document.body.classList.add('drawer-open');
  drawer.setAttribute('aria-hidden','false');
  $('#menuBtn').setAttribute('aria-expanded','true');
  $('#drawerClose').focus({preventScroll:true});
}
function closeDrawer(){
  if(!drawer.classList.contains('open'))return;
  drawer.classList.remove('open');
  document.body.classList.remove('drawer-open');
  drawer.setAttribute('aria-hidden','true');
  drawer.inert=true;
  drawerBackdrop.hidden=true;
  $('#menuBtn').setAttribute('aria-expanded','false');
  document.body.style.position='';
  document.body.style.top='';
  document.body.style.left='';
  document.body.style.right='';
  document.body.style.width='';
  document.body.style.overflow='';
  window.scrollTo(0,drawerScrollY);
  $('#menuBtn').focus({preventScroll:true});
}

$('#menuBtn').addEventListener('click',openDrawer);
const drawerBoutiqueToggle=$('#drawerMyBoutiqueToggle');
const drawerBoutiquesList=$('#drawerMyBoutiquesList');
let drawerBoutiquesLoadedFor='';
async function loadDrawerMyBoutiques(){
 const user=window.DarnaAuth?.getUser();
 if(!user){drawerBoutiquesList.innerHTML='<p class="drawer-my-boutiques-status">'+(lang==='ar'?'سجّل الدخول لعرض متاجرك.':'Connectez-vous pour voir vos boutiques.')+'</p><button class="drawer-my-boutique-login" type="button">'+(lang==='ar'?'تسجيل الدخول':'Se connecter')+'</button>';drawerBoutiquesList.querySelector('button')?.addEventListener('click',()=>{closeDrawer();requireLogin(openMyProfile)});return}
 drawerBoutiquesList.innerHTML='<p class="drawer-my-boutiques-status">'+(lang==='ar'?'جاري تحميل متاجرك…':'Chargement de vos boutiques…')+'</p>';
 try{
  const stores=await window.DarnaAuth.listOwnerStores(user.uid);
  const current=await window.DarnaAuth.getMyStore().catch(()=>null);
  const all=[...stores];
  if(current&&!all.some(store=>store.id===current.id))all.unshift(current);
  drawerBoutiquesLoadedFor=user.uid;
  if(!all.length){
   drawerBoutiquesList.innerHTML='<p class="drawer-my-boutiques-status">'+(lang==='ar'?'ما عندك متاجر حالياً.':'Vous n’avez pas encore de boutique.')+'</p><button class="drawer-my-boutique-create" type="button">＋ '+(lang==='ar'?'إنشاء متجر':'Créer une boutique')+'</button>';
   drawerBoutiquesList.querySelector('button')?.addEventListener('click',()=>{closeDrawer();openSellerSpaceAuthenticated(null,true)});return;
  }
  drawerBoutiquesList.innerHTML=all.map(store=>'<button class="drawer-store-item" type="button" data-drawer-store="'+safeText(store.id)+'"><span class="drawer-store-avatar">'+(store.imageUrl?'<img src="'+safeImage(store.imageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="">':'✦')+'</span><span class="drawer-store-copy"><strong>'+safeText(store.store||'DARNA MALL')+'</strong><small>'+safeText([store.category,store.city].filter(Boolean).join(' · '))+'</small></span><b>›</b></button>').join('')+'<button class="drawer-my-boutique-create" type="button">＋ '+(lang==='ar'?'إنشاء متجر جديد':'Créer une boutique')+'</button>';
  drawerBoutiquesList.querySelectorAll('[data-drawer-store]').forEach(button=>button.addEventListener('click',()=>{const id=button.dataset.drawerStore;closeDrawer();openSellerSpaceAuthenticated(id)}));
  drawerBoutiquesList.querySelector('.drawer-my-boutique-create')?.addEventListener('click',()=>{closeDrawer();openSellerSpaceAuthenticated(null,true)});
 }catch(error){drawerBoutiquesList.innerHTML='<p class="drawer-my-boutiques-status">'+(lang==='ar'?'تعذر تحميل المتاجر. أعد المحاولة.':'Impossible de charger les boutiques.')+'</p><button class="drawer-my-boutique-retry" type="button">'+(lang==='ar'?'إعادة المحاولة':'Réessayer')+'</button>';drawerBoutiquesList.querySelector('button')?.addEventListener('click',loadDrawerMyBoutiques)}
}
drawerBoutiqueToggle?.addEventListener('click',()=>{
 const expanded=drawerBoutiqueToggle.getAttribute('aria-expanded')==='true';
 drawerBoutiqueToggle.setAttribute('aria-expanded',String(!expanded));
 drawerBoutiquesList.hidden=expanded;
 $('#drawerMyBoutiqueChevron').textContent=expanded?'⌄':'⌃';
 if(!expanded&&drawerBoutiquesLoadedFor!==window.DarnaAuth?.getUser()?.uid)loadDrawerMyBoutiques();
});

$('#accountQuickBtn')?.addEventListener('click',openMyProfile);
function openAwardsGuide(){
 const ar=lang==='ar';
 const backdrop=document.createElement('div');backdrop.className='awards-guide-backdrop';backdrop.setAttribute('role','presentation');
 backdrop.innerHTML='<section class="awards-guide-modal" role="dialog" aria-modal="true" aria-labelledby="awardsGuideTitle" dir="'+(ar?'rtl':'ltr')+'"><button type="button" class="awards-guide-close" aria-label="'+(ar?'إغلاق':'Fermer')+'">×</button><div class="awards-guide-kicker">🏆 DARNA MALL</div><h2 id="awardsGuideTitle">'+(ar?'دليل DARNA AWARDS':'Guide DARNA AWARDS')+'</h2><p class="awards-guide-intro">'+(ar?'مسابقة أسبوعية نحتفي فيها بالمتاجر المتميزة ونمنح متجراً واحداً فرصة الظهور في واجهة دارنا مول.':'Un rendez-vous hebdomadaire pour célébrer les boutiques remarquables et offrir à une boutique une visibilité spéciale sur DARNA MALL.')+'</p><div class="awards-guide-section"><h3>'+(ar?'🎯 ما هي الفعالية؟':'🎯 Le principe')+'</h3><p>'+(ar?'كل أسبوع تختار إدارة دارنا مول متجراً فائزاً. يحصل المتجر على مساحة مميزة داخل التطبيق لعرض متجره وما يصل إلى 8 منتجات مختارة.':'Chaque semaine, l’équipe DARNA MALL sélectionne une boutique. Elle bénéficie d’un espace mis en avant dans l’application pour présenter sa boutique et jusqu’à 8 produits.')+'</p></div><div class="awards-guide-section"><h3>'+(ar?'🌟 كيف تزيد فرص فوز متجرك؟':'🌟 Comment augmenter vos chances ?')+'</h3><ul>'+(ar?'<li>أكمل معلومات متجرك وأضف صوراً واضحة واحترافية.</li><li>حافظ على منتجات متوفرة وأسعار ومعلومات دقيقة.</li><li>قدّم خدمة جيدة وسرعة في الرد على العملاء.</li><li>اهتم بجودة الطلبات والتقييمات الحقيقية ورضا العملاء.</li><li>حدّث متجرك باستمرار والتزم بقواعد دارنا مول.</li>':'<li>Complétez votre boutique avec des photos soignées et des informations précises.</li><li>Gardez vos produits disponibles et vos prix à jour.</li><li>Répondez rapidement et prenez soin de vos clients.</li><li>Privilégiez la qualité des commandes et les avis authentiques.</li><li>Actualisez votre boutique et respectez les règles de DARNA MALL.</li>')+'</ul></div><div class="awards-guide-section"><h3>'+(ar?'🗓️ متى وكيف يتم الاختيار؟':'🗓️ Quand et comment ?')+'</h3><p>'+(ar?'تُعتمد دورة أسبوعية من الاثنين إلى الأحد. تراجع الإدارة نشاط المتاجر وجودة الخدمة والالتزام، ثم تعتمد الفائز يدوياً. لا يوجد فوز تلقائي بمجرد التسجيل أو كثرة النقرات أو شراء منتج.':'La période hebdomadaire va du lundi au dimanche. L’équipe examine l’activité, la qualité du service et le respect des règles, puis valide le gagnant manuellement. L’inscription, les clics ou l’achat d’un produit ne garantissent pas la victoire.')+'</p></div><div class="awards-guide-section"><h3>'+(ar?'🎁 ماذا يحصل عليه الفائز؟':'🎁 Que gagne la boutique ?')+'</h3><p>'+(ar?'ظهور مميز داخل تطبيق الزبائن طوال فترة الجائزة، مع إبراز المتجر والمنتجات التي تعتمدها الإدارة.':'Une mise en avant dans l’application client pendant la période de récompense, avec la boutique et les produits retenus par l’équipe.')+'</p></div><div class="awards-guide-note">'+(ar?'⚖️ النزاهة والشفافية: المشاركة لا تتطلب دفع رسوم، ولا يمكن شراء الفوز. تحتفظ الإدارة بحق مراجعة المشاركات واستبعاد التلاعب أو التقييمات غير الحقيقية.':'⚖️ Équité et transparence : la participation est gratuite et la victoire ne s’achète pas. DARNA MALL peut vérifier les participations et écarter toute manipulation ou faux avis.')+'</div><p class="awards-guide-foot">'+(ar?'للمشاركة: أنشئ متجرك، انشر منتجاتك، وواصل تقديم تجربة ممتازة لعملائك.':'Pour participer : créez votre boutique, publiez vos produits et offrez la meilleure expérience à vos clients.')+'</p></section>';
 document.body.appendChild(backdrop);document.body.classList.add('awards-guide-open');
 const close=()=>{backdrop.remove();document.body.classList.remove('awards-guide-open');document.removeEventListener('keydown',onKey)};
 const onKey=e=>{if(e.key==='Escape')close()};
 backdrop.querySelector('.awards-guide-close').addEventListener('click',close);
 backdrop.addEventListener('click',e=>{if(e.target===backdrop)close()});
 document.addEventListener('keydown',onKey);backdrop.querySelector('.awards-guide-close').focus();
}
$('#awardsQuickBtn').addEventListener('click',openAwardsGuide);
$('#drawerAwardsBtn')?.addEventListener('click',()=>{closeDrawer();openAwardsGuide()});
document.querySelectorAll('.drawer-group-toggle').forEach(button=>button.addEventListener('click',()=>{const panel=document.getElementById(button.getAttribute('aria-controls'));const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));panel.hidden=expanded;button.querySelector('b').textContent=expanded?'⌄':'⌃'}));
async function openLoyaltyPage(){
 const auth=window.DarnaAuth;
 showView('<p class="eyebrow">DARNA MALL · FIDÉLITÉ</p><h2 id="viewTitle">'+(lang==='ar'?'الوفاء والمكافآت':'Fidélité & récompenses')+'</h2><p class="view-subtitle">'+(lang==='ar'?'جارٍ تحميل برامج المتاجر المشاركة…':'Chargement des programmes des boutiques…')+'</p>');
 try{
  if(!auth?.listActiveLoyaltyPrograms)throw new Error("loyalty-service-not-ready");
  const programs=await auth.listActiveLoyaltyPrograms(),user=auth.getUser?.();
  let transactions=[];
  if(user&&auth.listMyLoyaltyTransactions){try{transactions=await auth.listMyLoyaltyTransactions()}catch(error){console.error('DARNA loyalty transactions:',error)}}
  const pointsByStore=new Map();transactions.forEach(x=>pointsByStore.set(x.storeId,(pointsByStore.get(x.storeId)||0)+Number(x.points||0)));
  const totalPoints=transactions.reduce((sum,x)=>sum+Number(x.points||0),0);
  const historyHTML=transactions.slice(0,20).map(x=>'<li><strong>'+safeText(x.description||x.type||"Loyalty")+'</strong><span>'+(Number(x.points)>0?"+":"")+Number(x.points)+' pts</span></li>').join("");
  let ownStore=null,ownProgram=null;
  if(user){
   try{ownStore=await auth.getMyStore?.()}catch(error){console.error('DARNA loyalty own store:',error)}
   if(ownStore&&auth.getMyLoyaltyProgram){try{ownProgram=await auth.getMyLoyaltyProgram()}catch(error){console.error('DARNA loyalty own program:',error)}}
  }
  const rewardsHTML=(p,balance)=>(Array.isArray(p.rewards)?p.rewards:[]).map(r=>'<li>'+(r.type==='free_gift'&&r.giftProductImageUrl?'<img class="loyalty-gift-thumb" src="'+safeImage(r.giftProductImageUrl)+'" width="800" height="800" loading="lazy" decoding="async" alt="'+safeText(r.giftProductName||r.title)+'">':'')+'<strong>'+safeText(r.giftProductName&&r.type==='free_gift'?r.giftProductName:r.title)+'</strong><span>'+Number(r.points||0)+' '+(lang==='ar'?'نقطة':'points')+'</span>'+(r.type==='free_gift'?'<small>'+(lang==='ar'?'هدية مجانية من المتجر':'Cadeau offert par la boutique')+'</small>':(r.description?'<small>'+safeText(r.description)+'</small>':''))+(user?'<button type="button" class="secondary-action loyalty-redeem-btn" data-store="'+safeText(p.storeId||p.id)+'" data-title="'+safeText(r.title)+'" data-points="'+Number(r.points||0)+'" '+(balance<Number(r.points||0)?'disabled':'')+'>'+(lang==='ar'?'طلب المكافأة':'Demander')+'</button>':'')+'</li>').join('');
  const cards=programs.map(p=>{const balance=Number(pointsByStore.get(p.storeId||p.id)||0);return '<article class="loyalty-card"><div class="loyalty-card-mark">✦</div><div class="loyalty-card-main"><span class="loyalty-kicker">'+(lang==='ar'?'متجر مشارك':'BOUTIQUE PARTICIPANTE')+'</span><h3>'+safeText(p.storeName||p.storeId)+'</h3><p>'+(lang==='ar'?'تجمع ':'Cumulez ')+Number(p.pointsPerTnd||0)+' '+(lang==='ar'?'نقطة لكل دينار':'point(s) par TND')+(Number(p.minimumOrder||0)>0?' · '+(lang==='ar'?'الحد الأدنى ':'Minimum ')+Number(p.minimumOrder).toFixed(3)+' TND':'')+'</p><strong class="loyalty-balance">'+balance+' '+(lang==='ar'?'نقطة في رصيدك':'points dans votre solde')+'</strong>'+(rewardsHTML(p,balance)?'<ul class="loyalty-rewards">'+rewardsHTML(p,balance)+'</ul>':'<small>'+(lang==='ar'?'لم يضف المتجر مكافآت بعد.':'Aucune récompense ajoutée pour le moment.')+'</small>')+'</div></article>'}).join('');
  let ownerForm='',ownerProducts=[];
  if(ownStore){
   try{ownerProducts=await auth.listProducts(ownStore.id);storeProducts[ownStore.id]=ownerProducts}catch(error){console.warn('DARNA loyalty gift products:',error)}
   const giftProductOptions=ownerProducts.filter(p=>p.available!==false).map(p=>'<option value="'+safeText(p.id)+'">'+safeText(p.name)+' · '+money(Number(p.discountPrice||p.price||0))+' TND</option>').join('');
   const current=ownProgram||{enabled:false,pointsPerTnd:1,minimumOrder:0,rewards:[]};
   const existingRewards=Array.isArray(current.rewards)?current.rewards:[];
   const rewardRows=existingRewards.map((r,i)=>'<li data-reward-index="'+i+'"><strong>'+safeText(r.title)+'</strong><span>'+Number(r.points||0)+' pts</span><small>'+safeText(r.description||'')+'</small><button type="button" class="secondary-action loyalty-remove-reward" data-index="'+i+'">'+(lang==='ar'?'حذف':'Supprimer')+'</button></li>').join('');
   ownerForm='<section class="loyalty-owner"><div><span class="loyalty-kicker">'+(lang==='ar'?'مساحة صاحب المتجر':'ESPACE VENDEUR')+'</span><h3>'+(lang==='ar'?'برنامج الوفاء لمتجرك':'Le programme de fidélité de votre boutique')+'</h3><p>'+(lang==='ar'?'فعّل البرنامج واختر مكافآت جاهزة لزبائنك.':'Activez le programme et choisissez des récompenses prédéfinies.')+'</p></div><form id="loyaltyOwnerForm" class="loyalty-form"><label>'+(lang==='ar'?'تفعيل البرنامج':'Activer le programme')+'<select name="enabled"><option value="true" '+(current.enabled?'selected':'')+'>'+(lang==='ar'?'مفعّل':'Activé')+'</option><option value="false" '+(!current.enabled?'selected':'')+'>'+(lang==='ar'?'متوقف':'Désactivé')+'</option></select></label><label>'+(lang==='ar'?'عدد النقاط لكل دينار':'Points par TND')+'<input name="pointsPerTnd" type="number" min="0" max="100" step="0.1" value="'+Number(current.pointsPerTnd||0)+'" required></label><label>'+(lang==='ar'?'الحد الأدنى للطلب (د.ت)':'Commande minimale (TND)')+'<input name="minimumOrder" type="number" min="0" max="10000" step="0.001" value="'+Number(current.minimumOrder||0)+'" required></label><div class="loyalty-reward-builder"><h4>'+(lang==='ar'?'اختر مكافأة جاهزة':'Choisir une récompense')+'</h4><label>'+(lang==='ar'?'نوع المكافأة':'Type de récompense')+'<select name="rewardType"><option value="discount_fixed">'+(lang==='ar'?'تخفيض بمبلغ محدد':'Réduction montant fixe')+'</option><option value="discount_percent">'+(lang==='ar'?'تخفيض بالنسبة المئوية':'Réduction en pourcentage')+'</option><option value="free_delivery">'+(lang==='ar'?'توصيل مجاني':'Livraison gratuite')+'</option><option value="free_gift">'+(lang==='ar'?'هدية مجانية':'Cadeau gratuit')+'</option></select></label><label id="loyaltyGiftProductField" hidden>'+(lang==='ar'?'اختر منتج الهدية من متجرك':'Choisir le cadeau dans votre boutique')+'<select name="giftProductId"><option value="">'+(lang==='ar'?'اختر المنتج':'Choisir un produit')+'</option>'+giftProductOptions+'</select></label><label>'+(lang==='ar'?'قيمة التخفيض':'Valeur de la réduction')+'<input name="rewardValue" type="number" min="0" max="1000" step="0.001" value="5"></label><label>'+(lang==='ar'?'النقاط المطلوبة':'Points nécessaires')+'<input name="rewardPoints" type="number" min="1" max="100000" step="1" value="50" required></label><button type="button" class="secondary-action" id="addLoyaltyReward">'+(lang==='ar'?'إضافة المكافأة':'Ajouter la récompense')+'</button><ul id="loyaltyRewardChoices" class="loyalty-rewards">'+(rewardRows||'<li>'+(lang==='ar'?'لم تختر مكافآت بعد':'Aucune récompense sélectionnée')+'</li>')+'</ul><textarea name="rewardsData" hidden>'+safeText(JSON.stringify(existingRewards))+'</textarea></div><button class="primary-action" type="submit">'+(lang==='ar'?'حفظ برنامج متجري':'Enregistrer mon programme')+'</button></form><div id="loyaltyRedemptionQueue" class="loyalty-redemption-queue"></div></section>';
  }
  $('#viewContent').innerHTML='<p class="eyebrow">DARNA MALL · FIDÉLITÉ</p><h2 id="viewTitle">'+(lang==='ar'?'الوفاء والمكافآت':'Fidélité & récompenses')+'</h2><section class="loyalty-hero"><div class="loyalty-hero-icon">✦</div><span>DARNA FIDÉLITÉ</span><h3>'+(lang==='ar'?'كل طلب يقربك من مكافأتك':'Chaque commande vous rapproche de votre récompense')+'</h3><p>'+(lang==='ar'?'اكتشف المتاجر التي تشارك في برنامج الوفاء ومكافآتها.':'Découvrez les boutiques participantes, leurs barèmes et leurs récompenses.')+'</p></section>'+(user?'<section class="loyalty-wallet"><span>'+(lang==='ar'?'رصيد نقاطك الإجمالي':'VOTRE SOLDE TOTAL')+'</span><strong>'+totalPoints+'</strong><small>'+(lang==='ar'?'نقطة مكتسبة من الطلبات المكتملة':'points gagnés sur les commandes terminées')+'</small></section>':'')+'<div class="loyalty-section-head"><h3>'+(lang==='ar'?'المتاجر المشاركة':'Boutiques participantes')+'</h3><span>'+programs.length+'</span></div><div class="loyalty-grid">'+(cards||'<p class="empty-state">'+(lang==='ar'?'لا توجد متاجر مشاركة حالياً.':'Aucune boutique participante pour le moment.')+'</p>')+'</div>'+(user?'<section class="loyalty-owner"><h3>'+(lang==='ar'?'سجل النقاط':'Historique des points')+'</h3><ul class="loyalty-rewards">'+(historyHTML||'<li>'+(lang==='ar'?'لا توجد حركات بعد':'Aucune opération')+'</li>')+'</ul></section>':'')+(user?ownerForm:'<p class="settings-hint">'+(lang==='ar'?'سجّل الدخول لإدارة برنامج الوفاء الخاص بمتجرك.':'Connectez-vous pour gérer le programme de votre boutique.')+'</p>')+'<p class="loyalty-note">'+(lang==='ar'?'تُضاف النقاط بعد تأكيد إتمام الطلب من المتجر. لكل متجر رصيد مستقل، وسيظهر هنا سجل نقاطك.':'Les points sont ajoutés lorsque la boutique confirme la fin de la commande. Chaque boutique possède un solde indépendant.')+'</p>';
  const loyaltyOwnerForm=$('#loyaltyOwnerForm');
  const giftField=loyaltyOwnerForm?.querySelector('#loyaltyGiftProductField');
  loyaltyOwnerForm?.elements.rewardType?.addEventListener('change',()=>{if(giftField)giftField.hidden=loyaltyOwnerForm.elements.rewardType.value!=='free_gift'});
  loyaltyOwnerForm?.querySelector('#addLoyaltyReward')?.addEventListener('click',()=>{
   const form=loyaltyOwnerForm,type=form.elements.rewardType.value,points=Math.floor(Number(form.elements.rewardPoints.value)||0),value=Number(form.elements.rewardValue.value)||0;
   if(points<1){notice(lang==='ar'?'أدخل عدد نقاط صحيحاً.':'Saisissez un nombre de points valide.');return}
   if((type==='discount_fixed'||type==='discount_percent')&&value<=0){notice(lang==='ar'?'أدخل قيمة التخفيض.':'Saisissez la valeur de la réduction.');return}
   if(type==='discount_percent'&&value>100){notice(lang==='ar'?'النسبة لا يمكن أن تتجاوز 100%.':'Le pourcentage ne peut pas dépasser 100%.');return}
   const giftProduct=type==='free_gift'?ownerProducts.find(p=>String(p.id)===String(form.elements.giftProductId?.value||'')):null;
   if(type==='free_gift'&&!giftProduct){notice(lang==='ar'?'اختر منتجاً متوفراً من متجرك ليكون الهدية.':'Choisissez un produit disponible dans votre boutique.');return}
   const labels={discount_fixed:lang==='ar'?'تخفيض '+value+' د.ت':'Réduction '+value+' TND',discount_percent:lang==='ar'?'تخفيض '+value+'%':'Réduction '+value+'%',free_delivery:lang==='ar'?'توصيل مجاني':'Livraison gratuite',free_gift:lang==='ar'?'هدية مجانية: '+giftProduct.name:'Cadeau : '+giftProduct.name};
   const rewards=JSON.parse(form.elements.rewardsData.value||'[]');
   if(rewards.length>=20){notice(lang==='ar'?'الحد الأقصى 20 مكافأة.':'Maximum 20 récompenses.');return}
   rewards.push({title:labels[type],points,description:labels[type],type,value:type==='discount_fixed'||type==='discount_percent'?value:0,...(giftProduct?{giftProductId:String(giftProduct.id),giftProductName:String(giftProduct.name),giftProductImageUrl:String(giftProduct.imageUrl||''),giftProductPrice:Number(giftProduct.discountPrice||giftProduct.price||0)}:{})});
   form.elements.rewardsData.value=JSON.stringify(rewards);
    form.querySelector('#loyaltyRewardChoices').innerHTML=rewards.map((r,i)=>'<li data-reward-index="'+i+'"><strong>'+safeText(r.title)+'</strong><span>'+Number(r.points)+' pts</span><small>'+safeText(r.description||'')+'</small><button type="button" class="secondary-action loyalty-remove-reward" data-index="'+i+'">'+(lang==='ar'?'حذف':'Supprimer')+'</button></li>').join('')||'<li>'+(lang==='ar'?'لم تختر مكافآت بعد':'Aucune récompense sélectionnée')+'</li>';
  });
  loyaltyOwnerForm?.querySelector('#loyaltyRewardChoices')?.addEventListener('click',event=>{
   const button=event.target.closest('.loyalty-remove-reward');if(!button)return;
   const form=loyaltyOwnerForm,rewards=JSON.parse(form.elements.rewardsData.value||'[]'),index=Number(button.dataset.index);
   if(!Number.isInteger(index)||index<0||index>=rewards.length)return;
   rewards.splice(index,1);form.elements.rewardsData.value=JSON.stringify(rewards);
   const list=form.querySelector('#loyaltyRewardChoices');
   list.innerHTML=rewards.map((r,i)=>'<li data-reward-index="'+i+'"><strong>'+safeText(r.title)+'</strong><span>'+Number(r.points)+' pts</span><small>'+safeText(r.description||'')+'</small><button type="button" class="secondary-action loyalty-remove-reward" data-index="'+i+'">'+(lang==='ar'?'حذف':'Supprimer')+'</button></li>').join('')||'<li>'+(lang==='ar'?'لم تختر مكافآت بعد':'Aucune récompense sélectionnée')+'</li>';
  });
  loyaltyOwnerForm?.addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget,button=form.querySelector('button[type="submit"]');button.disabled=true;try{const rewards=JSON.parse(form.elements.rewardsData.value||'[]');await auth.saveMyLoyaltyProgram({enabled:form.elements.enabled.value==='true',pointsPerTnd:Number(form.elements.pointsPerTnd.value),minimumOrder:Number(form.elements.minimumOrder.value),rewards});notice(lang==='ar'?'تم حفظ برنامج الوفاء لمتجرك.':'Programme de fidélité enregistré.');await openLoyaltyPage()}catch(error){console.error('DARNA loyalty save:',error);notice((lang==='ar'?'تعذر حفظ البرنامج: ':'Enregistrement impossible : ')+(error.message||''));button.disabled=false}});

  document.querySelectorAll('.loyalty-redeem-btn').forEach(button=>button.addEventListener('click',async function(){
   button.disabled=true;
   try{await auth.createLoyaltyRedemption(button.dataset.store,button.dataset.title,Number(button.dataset.points));notice(lang==='ar'?'تم إرسال طلب المكافأة إلى المتجر.':'Demande envoyée à la boutique.');await openLoyaltyPage()}
   catch(error){notice((lang==='ar'?'تعذر طلب المكافأة: ':'Demande impossible : ')+(error.message||''));button.disabled=false}
  }));
  if(ownStore&&auth.listStoreLoyaltyRedemptions){
   const queue=$('#loyaltyRedemptionQueue');
   if(queue){
    let requests=[];
    try{requests=await auth.listStoreLoyaltyRedemptions(ownStore.id)}catch(error){console.error('DARNA loyalty redemption queue:',error);queue.innerHTML='<p class="settings-hint">'+(lang==='ar'?'تعذر تحميل طلبات المكافآت حالياً.':'Impossible de charger les demandes pour le moment.')+'</p>'}
    if(requests.length||!queue.innerHTML)queue.innerHTML=requests.map(x=>'<div class="loyalty-redemption-row"><strong>'+safeText(x.rewardTitle)+'</strong><span>'+Number(x.points)+' pts · '+safeText(x.customerName||'Client')+'</span>'+(x.status==='pending'?'<button class="secondary-action loyalty-review-btn" data-id="'+safeText(x.id)+'" data-status="approved">Approuver</button><button class="secondary-action loyalty-review-btn" data-id="'+safeText(x.id)+'" data-status="rejected">Refuser</button>':'<small>'+safeText(x.status)+'</small>')+'</div>').join('')||'<p class="settings-hint">Aucune demande.</p>';
    queue.querySelectorAll('.loyalty-review-btn').forEach(button=>button.addEventListener('click',async function(){
     button.disabled=true;
     try{await auth.reviewLoyaltyRedemption(button.dataset.id,button.dataset.status);notice(lang==='ar'?'تمت معالجة الطلب.':'Demande traitée.');await openLoyaltyPage()}
     catch(error){notice((lang==='ar'?'تعذر معالجة الطلب: ':'Traitement impossible : ')+(error.message||''));button.disabled=false}
    }));
   }
  }
 }catch(error){console.error('DARNA loyalty page:',error);const target=$('#viewContent');if(!target){notice((lang==='ar'?'تعذر تحميل برامج الوفاء: ':'Erreur Fidélité : ')+(error.code||error.message||String(error)));return}target.innerHTML='<p class="eyebrow">DARNA MALL · FIDÉLITÉ</p><h2 id="viewTitle">'+(lang==='ar'?'الوفاء والمكافآت':'Fidélité & récompenses')+'</h2><p class="empty-state">'+(lang==='ar'?'تعذر تحميل برامج الوفاء. تحقق من تسجيل الدخول أو أعد المحاولة.':'Impossible de charger les programmes de fidélité. Vérifiez la connexion ou réessayez.')+'</p><small class="loyalty-diagnostic">Diagnostic : '+safeText(error.code||error.message||String(error))+'</small><button class="secondary-action" id="retryLoyalty">'+(lang==='ar'?'إعادة المحاولة':'Réessayer')+'</button>';const retry=$('#retryLoyalty');if(retry)retry.onclick=openLoyaltyPage}
}
function openDarnaLivePage(){if(window.DarnaLive?.openPage){window.DarnaLive.openPage().catch(error=>console.error('DARNA LIVE:',error));return}notice(lang==='ar'?'خدمة البث لم تكتمل بعد. أعد تحميل التطبيق.':'Le service Live est en cours de chargement. Réessayez.');}
$('#liveNav')?.addEventListener('click',openDarnaLivePage);
$('#loyaltyNav')?.addEventListener('click',openLoyaltyPage);
$('#drawerClose').addEventListener('click',closeDrawer);drawerBackdrop.addEventListener('click',closeDrawer);
$('#drawerTutorial')?.addEventListener('click',()=>{closeDrawer();openGuidedTour()});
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
 if(p==='account'){closeDrawer();openMyProfile();return}
 if(p==='orders'){closeDrawer();requireLogin(()=>openOrdersPage('customer'));return}
 if(p==='shop'){closeDrawer();openMyProfile();return}
 if(p==='chat'){closeDrawer();requireLogin(openChatPage);return}
 if(p==='live'){closeDrawer();openDarnaLivePage();return}
 if(p==='loyalty'){closeDrawer();openLoyaltyPage();return}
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

renderMarketplace().then(openSharedProductRoute);
window.DarnaAuth?.ready?.then(user=>{if(user)setTimeout(()=>maybePromptPushActivation(user),1800)}).catch(()=>{});
window.addEventListener('hashchange',openSharedProductRoute);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg.update()).catch(()=>{}));
})();