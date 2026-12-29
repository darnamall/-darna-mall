(()=>{"use strict";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const safe=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ar=()=>(localStorage.getItem("darna-lang")||"fr")==="ar";
function openLayer(content){const host=$("#viewContent"),layer=$("#viewLayer");if(!host||!layer)return;host.innerHTML=content;layer.hidden=false;document.body.classList.add("view-open")}
function askLogin(){$("#drawerLogout")?.click()}
async function showProfile(uid){
 const A=window.DarnaAuth;if(!A)return;
 openLayer('<p class="eyebrow">DARNA MALL · PROFILE</p><h2 id="viewTitle">'+(ar()?"الملف الشخصي":"Profil public")+'</h2><p class="view-subtitle">'+(ar()?"جاري تحميل الملف والمتاجر…":"Chargement du profil et des boutiques…")+'</p>');
 try{
  const [p,stats,following,stores]=await Promise.all([A.getPublicProfile(uid),A.getFollowStats(uid),A.getUser()?A.isFollowingOwner(uid):false,A.listOwnerStores(uid)]);
  const name=p?.name||p?.displayName||(ar()?"صاحب المشروع":"Créateur DARNA");
  const own=A.getUser()?.uid===uid;
  const cards=stores.map(s=>'<a class="owner-store-card" href="'+safe(window.DarnaStoreUrl?.(s.id,s,p,stores)||'#')+'" data-profile-store="'+safe(s.id)+'">'+(s.imageUrl?'<img src="'+safe(s.imageUrl)+'" alt="">':'<span class="owner-store-placeholder">✦</span>')+'<span><strong>'+safe(s.store)+'</strong><small>'+safe(s.category||"")+' · '+safe(s.city||"")+'</small></span><b>↗</b></a>').join("");
  openLayer('<p class="eyebrow">DARNA MALL · PROFILE</p><div class="owner-profile-hero">'+(p?.photoURL?'<img src="'+safe(p.photoURL)+'" alt="">':'<span class="owner-profile-placeholder">✦</span>')+'<div><h2 id="viewTitle">'+safe(name)+'</h2><p>'+safe(p?.username?"@"+p.username:"")+'</p></div></div><p class="owner-profile-bio">'+safe(p?.bio||"")+'</p><div class="owner-profile-stats"><div><strong>'+stats.followers+'</strong><span>'+(ar()?"المتابعون":"Abonnés")+'</span></div><div><strong>'+stats.following+'</strong><span>'+(ar()?"يتابع":"Abonnements")+'</span></div><div><strong>'+stores.length+'</strong><span>'+(ar()?"المتاجر":"Boutiques")+'</span></div></div>'+(own?'<form id="publicProfileEdit" class="seller-form"><h3>'+(ar()?"تعديل ملفي العام":"Modifier mon profil public")+'</h3><label>'+(ar()?"الاسم الظاهر":"Nom affiché")+'<input name="name" maxlength="80" value="'+safe(p?.name||p?.displayName||"")+'"></label><label>'+(ar()?"اسم المستخدم":"Nom d’utilisateur")+'<input name="username" maxlength="24" minlength="3" pattern="[A-Za-z0-9_]{3,24}" autocomplete="username" value="'+safe(p?.username||"")+'"></label><label>'+(ar()?"نبذة قصيرة":"Présentation")+'<textarea name="bio" maxlength="240">'+safe(p?.bio||"")+'</textarea></label><button class="primary-action" type="submit">'+(ar()?"حفظ الملف":"Enregistrer le profil")+'</button></form>':'<button class="primary-action owner-profile-follow" id="profileFollow" type="button">'+(following?(ar()?"إلغاء المتابعة":"Ne plus suivre"):(ar()?"متابعة":"Suivre"))+'</button>')+'<button class="secondary-action" id="sharePublicProfile" type="button">'+(ar()?"مشاركة الملف الشخصي":"Partager le profil")+'</button><h3 class="owner-profile-stores-title">'+(ar()?"متاجر هذا المستخدم":"Ses boutiques")+'</h3><div class="owner-profile-stores">'+(cards||'<p class="empty-state">'+(ar()?"لا توجد متاجر منشورة حالياً.":"Aucune boutique publiée pour le moment.")+'</p>')+'</div>');
  $("#profileFollow")?.addEventListener("click",async()=>{const user=A.getUser();if(!user){askLogin();return}const b=$("#profileFollow");b.disabled=true;try{const active=await A.isFollowingOwner(uid);if(active)await A.unfollowOwner(uid);else await A.followOwner(uid);const [next,updated]=await Promise.all([A.isFollowingOwner(uid),A.getFollowStats(uid)]);b.textContent=next?(ar()?"إلغاء المتابعة":"Ne plus suivre"):(ar()?"متابعة":"Suivre");const count=$$(".owner-profile-stats strong")[0];if(count)count.textContent=updated.followers}catch(e){alert((ar()?"تعذرت المتابعة: ":"Action impossible : ")+(e.message||""))}finally{b.disabled=false}});
  $("#publicProfileEdit")?.addEventListener("submit",async e=>{e.preventDefault();const d=new FormData(e.currentTarget),b=e.currentTarget.querySelector("button[type=submit]");b.disabled=true;try{await A.saveUserProfile({name:String(d.get("name")||"").trim(),username:String(d.get("username")||"").trim().replace(/^@/,""),bio:String(d.get("bio")||"").trim()});await showProfile(uid)}catch(err){const message=err.message==="username-taken"?(ar()?"اسم المستخدم مستعمل بالفعل. اختر اسماً آخر.":"Ce nom d’utilisateur est déjà pris. Choisissez-en un autre."):err.message==="invalid-username"?(ar()?"اسم المستخدم من 3 إلى 24 حرفاً إنجليزياً أو رقماً أو _.":"Utilisez 3 à 24 lettres, chiffres ou _ pour le nom d’utilisateur."):(err.message||"");alert((ar()?"تعذر الحفظ: ":"Enregistrement impossible : ")+message)}finally{b.disabled=false}});
  $("#sharePublicProfile")?.addEventListener("click",async()=>{const url=window.DarnaProfileUrl?.(uid,p)||location.href,title=name,text=ar()?"شاهد الملف الشخصي على DARNA MALL":"Découvrez ce profil sur DARNA MALL";try{if(navigator.share)await navigator.share({title,text,url});else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);alert(ar()?"تم نسخ رابط الملف الشخصي.":"Lien du profil copié.")}else window.prompt(ar()?"انسخ الرابط":"Copiez le lien",url)}catch(error){if(error?.name!=="AbortError")alert(ar()?"تعذرت مشاركة الرابط.":"Impossible de partager le lien.")}});
  document.querySelectorAll("[data-profile-store]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();window.DarnaOpenStore?.(b.dataset.profileStore)}));
 }catch(e){openLayer('<p class="eyebrow">DARNA MALL</p><h2 id="viewTitle">'+(ar()?"الملف غير متاح":"Profil indisponible")+'</h2><p class="view-subtitle">'+safe(e.message||"Firestore")+'</p>')}
}
async function attachStoreOwner(){
 const view=$("#viewContent"),chat=view?.querySelector("#chatWithStore"),rating=view?.querySelector("#storeRatingSummary");
 if(!view||!chat||!rating)return;
 const storeId=chat.dataset.chatStore;if(!storeId)return;
 const existing=[...view.querySelectorAll(".store-owner-panel")];
 if(existing.length){existing.slice(1).forEach(panel=>panel.remove());return}
 if(view.dataset.ownerPanelLoading==="1")return;
 view.dataset.ownerPanelLoading="1";
 try{
  const store=await window.DarnaAuth.getPublicStore(storeId);if(!store||$("#viewContent")!==view)return;
  const uid=String(store.ownerUid||storeId),profile=await window.DarnaAuth.getPublicProfile(uid),stats=await window.DarnaAuth.getFollowStats(uid);
  const following=window.DarnaAuth.getUser()?await window.DarnaAuth.isFollowingOwner(uid):false;
  if($("#viewContent")!==view||view.querySelector(".store-owner-panel"))return;
  const panel=document.createElement("section");panel.className="store-owner-panel";panel.dataset.ownerUid=uid;
  panel.innerHTML='<div class="store-owner-avatar">'+(profile?.photoURL?'<img src="'+safe(profile.photoURL)+'" alt="">':"✦")+'</div><div class="store-owner-main"><small>'+(ar()?"صاحب المشروع":"CRÉATEUR")+'</small><button type="button" class="store-owner-name">'+safe(profile?.name||profile?.displayName||store.owner||"")+'</button><span class="store-owner-count">'+stats.followers+" "+(ar()?"متابع":"abonnés")+'</span></div><button class="store-follow-button '+(following?"is-following":"")+'" type="button">'+(following?(ar()?"إلغاء المتابعة":"Suivi"):(ar()?"متابعة":"Suivre"))+'</button>';
  rating.parentNode.insertBefore(panel,rating);
  panel.querySelector(".store-owner-name").addEventListener("click",()=>showProfile(uid));
  panel.querySelector(".store-follow-button").addEventListener("click",async e=>{const b=e.currentTarget,A=window.DarnaAuth;if(!A.getUser()){askLogin();return}b.disabled=true;try{const active=await A.isFollowingOwner(uid);if(active)await A.unfollowOwner(uid);else await A.followOwner(uid);const [next,updated]=await Promise.all([A.isFollowingOwner(uid),A.getFollowStats(uid)]);b.textContent=next?(ar()?"إلغاء المتابعة":"Suivi"):(ar()?"متابعة":"Suivre");b.classList.toggle("is-following",next);panel.querySelector(".store-owner-count").textContent=updated.followers+" "+(ar()?"متابع":"abonnés")}catch(err){alert((ar()?"تعذرت المتابعة: ":"Action impossible : ")+(err.message||""))}finally{b.disabled=false}});
 }catch(e){console.warn("DARNA owner panel:",e)}
 finally{if($("#viewContent")===view)delete view.dataset.ownerPanelLoading}
}
function attachAccountProfile(){
 const view=$("#viewContent"),orders=view?.querySelector("#customerOrders");
 if(!view||!orders||view.querySelector("#openPublicProfile"))return;
 const b=document.createElement("button");b.id="openPublicProfile";b.className="secondary-action";b.type="button";b.textContent=ar()?"ملفي الشخصي العام":"Mon profil public";
 orders.parentNode.insertBefore(b,orders);b.addEventListener("click",()=>{const uid=window.DarnaAuth?.getUser()?.uid;if(uid)showProfile(uid)});
}
window.DarnaShowProfile=showProfile;
window.DarnaProfileUrl=uid=>{const url=new URL(location.pathname,location.origin);url.searchParams.set('profile',String(uid));return url.href};
function openProfileRoute(){const uid=new URL(location.href).searchParams.get('profile');if(uid)showProfile(uid)}
window.DarnaAuth?.ready?.then(openProfileRoute).catch(()=>{});
window.addEventListener('darna-auth-changed',openProfileRoute);
function scan(){attachStoreOwner();attachAccountProfile()}
const target=$("#viewContent");if(target)new MutationObserver(scan).observe(target,{childList:true,subtree:true});
window.addEventListener("darna-auth-changed",scan);document.addEventListener("DOMContentLoaded",scan);scan();
})();