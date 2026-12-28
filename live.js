(()=>{'use strict';
const API='https://darna-live-api.mmzhoussem.workers.dev';let room=null,role=null,store=null,sdk=null,discoveryTimer=null,discoveryBusy=false,pinUnsubscribe=null,liveProducts=[],liveTapUnsubscribe=null,presenceUnsubscribe=null,liveTapQueue=0,liveTapTimer=null,liveTapTotal=0,livePresenceInitial=true,liveCommentsUnsubscribe=null,liveCommentsEnabled=true,liveViewerIds=new Set(),livePeakViewers=0,livePinnedProduct=null,liveSessionId=null,liveStartedAtMs=0,autoExitHandled=false;
const $=s=>document.querySelector(s),ar=()=>document.documentElement.lang==='ar',tr=(a,f)=>ar()?a:f;
const safe=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const auth=()=>window.DarnaAuth;
function notify(e){const n=$('#notice');if(n){n.textContent=tr('تعذر تنفيذ العملية: ','Action impossible : ')+(e?.message||'');n.classList.add('show');setTimeout(()=>n.classList.remove('show'),4000)}}
async function user(){const a=auth();if(!a)throw Error('auth-unavailable');await a.ready;if(!a.getUser())await a.signIn();if(!a.getUser())throw Error('auth-required');return a.getUser()}
async function request(path,method='GET',body){const headers={'Content-Type':'application/json'};if(method!=='GET'){const current=await user();headers.Authorization='Bearer '+await current.getIdToken();}const target=API+path+(method==='GET'?(path.includes('?')?'&':'?')+'_liveRefresh='+Date.now():'');const r=await fetch(target,{method,cache:'no-store',headers,...(body?{body:JSON.stringify(body)}:{})});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||'api-'+r.status);return d}
async function sdkLoad(){if(!sdk)sdk=await import('https://cdn.jsdelivr.net/npm/livekit-client@2.26.3/+esm');return sdk}
function shell(html){const layer=$('#viewLayer');layer.classList.remove('live-fullscreen');$('#viewContent').innerHTML=html;layer.hidden=false;document.body.classList.add('view-open')}
// Firebase Auth is an ES module with top-level initialization; wait for its public API before Live queries.
async function waitForAuthReady(timeoutMs=15000){
 const started=Date.now();
 while(!window.DarnaAuth){
  if(Date.now()-started>timeoutMs)throw Error(tr('خدمة الحساب لم تصبح جاهزة. أعد تحميل التطبيق.','Le service de compte n’est pas prêt. Rechargez l’application.'));
  await new Promise(resolve=>setTimeout(resolve,50));
 }
 const service=window.DarnaAuth;
 let timer;
 try{
  await Promise.race([service.ready,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(tr('انتهت مهلة تهيئة الحساب.','Délai d’initialisation du compte dépassé.'))),timeoutMs)})]);
 }finally{clearTimeout(timer)}
 return service;
}
async function openPage(){
 await waitForAuthReady();
 if(discoveryTimer){clearInterval(discoveryTimer);discoveryTimer=null;}
 if(room)await leave(false);
 shell('<div class="live-page"><div class="live-page-top"><div><p class="eyebrow">DARNA MALL · LIVE</p><h2 id="viewTitle">DARNA LIVE</h2><p class="view-subtitle">'+tr('اكتشف البثوث المباشرة من متاجر دارنا وتابع المنتجات لحظة بلحظة.','Découvrez les boutiques en direct, leurs nouveautés et leurs produits en temps réel.')+'</p></div><span class="live-page-mark"><i></i> LIVE</span></div><div class="live-discovery-banner"><div class="live-banner-copy"><span>'+tr('تجربة التسوق المباشر','LE SHOPPING EN DIRECT')+'</span><strong>'+tr('متاجرك المفضلة، أقرب إليك.','Vos boutiques préférées, en temps réel.')+'</strong><small>'+tr('شاهد المنتجات واسأل أصحاب المتاجر مباشرة.','Regardez, posez vos questions et découvrez les produits.')+'</small></div><div class="live-banner-art">◉</div></div><div id="liveControls" class="live-controls"></div><section class="live-list-section"><div class="live-section-heading"><div><p class="eyebrow">'+tr('اكتشف الآن','À DÉCOUVRIR')+'</p><h3>'+tr('البثوث المباشرة','En direct maintenant')+'</h3></div><div class="live-list-tools"><span class="live-count" id="liveCount">…</span><button class="live-refresh-btn" id="liveRefresh" type="button" aria-label="Refresh live streams" title="Refresh">↻</button></div></div><div id="liveRoomsList"><div class="live-loading"></div></div></section><div class="live-how-card"><span class="live-how-icon">✦</span><div><strong>'+tr('تجربة مباشرة من متاجر دارنا','Le direct, au cœur des boutiques')+'</strong><p>'+tr('شاهد المنتجات وتفاعل مع أصحاب المتاجر أثناء البث.','Regardez les produits et échangez avec les vendeurs pendant le direct.')+'</p></div></div></div>');
 await refresh();
 discoveryTimer=setInterval(()=>{if(!document.hidden)refresh()},7000);
}
async function refresh(){
 const host=$('#liveRoomsList');if(!host||discoveryBusy)return;
 discoveryBusy=true;
 try{
  const [stores,data]=await Promise.all([auth().listPublicStores(),request('/api/live/rooms')]);
  const rooms=new Map((data.rooms||[]).map(x=>[String(x.name).replace(/^darna-/,''),x]));
  const seenOwners=new Set();const live=[...stores].sort((a,b)=>String(a.id).localeCompare(String(b.id))).filter(s=>{const owner=String(s.ownerUid||s.id);if(!rooms.has(owner)||seenOwners.has(owner))return false;seenOwners.add(owner);return true;});
  $('#liveCount').textContent=live.length+' LIVE';
  const owned=await auth().listOwnerStores(auth().getUser()?.uid);const own=(owned||[]).some(s=>s&&s.published===true);
  $('#liveControls').innerHTML=own?'<button type="button" class="primary-action live-start-btn" id="liveStart">● '+tr('ابدأ البث المباشر','Démarrer mon live')+'</button>':'';
  $('#liveStart')?.addEventListener('click',start);
  $('#liveRefresh')?.addEventListener('click',()=>refresh());
  if(!live.length){host.innerHTML='<div class="live-empty-state"><div class="live-empty-icon"><span></span><i></i></div><strong>'+tr('لا توجد بثوث مباشرة حالياً','Aucun live pour le moment')+'</strong><p>'+tr('عندما تبدأ المتاجر البث، ستجدها هنا.','Les lives des boutiques apparaîtront ici dès leur démarrage.')+'</p></div>';return}
  host.innerHTML='<div class="live-rooms-list">'+live.map(s=>'<article class="live-room-card"><div class="live-room-cover">'+(s.imageUrl?'<img src="'+safe(s.imageUrl)+'" alt="">':'✦')+'<b>● LIVE</b></div><div class="live-room-info"><strong>'+safe(s.store||s.owner||'DARNA')+'</strong><small>'+safe(s.city||'')+' · '+Math.max(1,Number(rooms.get(String(s.ownerUid||s.id))?.numParticipants)||0)+' '+tr('مشاهد','spectateurs')+'</small><button class="primary-action" data-watch="'+safe(s.id)+'" type="button">'+tr('شاهد البث','Regarder le live')+'</button></div></article>').join('')+'</div>';
  host.querySelectorAll('[data-watch]').forEach(b=>b.addEventListener('click',()=>watch(b.dataset.watch,live.find(s=>s.id===b.dataset.watch))));
 }catch(e){host.innerHTML='<div class="live-empty-state"><strong>'+tr('تعذر تحميل البثوث','Impossible de charger les lives')+'</strong><p>'+safe(e.message)+'</p><button class="secondary-action" id="liveRetry">'+tr('إعادة المحاولة','Réessayer')+'</button></div>';$('#liveRetry')?.addEventListener('click',refresh)}finally{discoveryBusy=false}
}
function roomScreen(s,r){
 const micIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8"/></svg>';
 const camIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="11" rx="2"/><path d="m16 11 5-3v9l-5-3z"/></svg>';
 const endIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="3"/></svg>';
 const soundIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6l-5 4H4zm12-2a6 6 0 0 1 0 8m2-11a10 10 0 0 1 0 14"/></svg>';
 const closeIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>';
 const controls=r==='seller'
 ?'<div class="live-top-controls"><button class="live-icon-btn" id="liveMic" type="button" aria-label="'+tr('كتم الميكروفون','Couper le micro')+'" title="'+tr('كتم الميكروفون','Couper le micro')+'">'+micIcon+'</button><button class="live-icon-btn" id="liveCam" type="button" aria-label="'+tr('إيقاف الكاميرا','Désactiver la caméra')+'" title="'+tr('إيقاف الكاميرا','Désactiver la caméra')+'">'+camIcon+'</button><button class="live-icon-btn live-icon-end" id="liveEnd" type="button" aria-label="'+tr('إنهاء البث','Terminer le live')+'" title="'+tr('إنهاء البث','Terminer le live')+'">'+endIcon+'</button></div>'
 :'<div class="live-top-controls"><button class="live-icon-btn" id="liveAudio" type="button" aria-label="'+tr('تشغيل الصوت','Activer le son')+'" title="'+tr('تشغيل الصوت','Activer le son')+'">'+soundIcon+'</button><button class="live-icon-btn live-icon-end" id="liveLeave" type="button" aria-label="'+tr('مغادرة البث','Quitter le live')+'" title="'+tr('مغادرة البث','Quitter le live')+'">'+closeIcon+'</button></div>';
 shell('<div class="live-room-screen live-fullscreen-screen"><div class="live-fullscreen-top"><div class="live-live-pill"><i></i> LIVE <span id="liveTapCount" class="live-tap-counter" aria-live="polite">♥ 0</span></div><div class="live-fullscreen-title"><strong id="liveBroadcasterName">'+safe(s.owner||s.store||tr('بث مباشر','Live'))+'</strong><small><span id="liveCountRoom">1</span> '+tr('مشاهد','spectateurs')+'</small></div>'+(r==='viewer'?'<button type="button" class="live-follow-owner" id="liveFollowOwner" hidden>＋ '+tr('متابعة','Suivre')+'</button>':'')+controls+'<button class="live-exit-top" id="liveBack" type="button" aria-label="'+tr('إغلاق','Fermer')+'">'+closeIcon+'</button></div><div class="live-join-notices" id="liveJoinNotices" aria-live="polite"></div><div class="live-stage" id="liveStage"><div class="live-stage-placeholder">'+tr('جاري الاتصال بالبث…','Connexion au direct…')+'</div></div>'+(r==='seller'?'<div class="live-pin-tools" id="livePinTools"><button type="button" id="livePinOpen">'+tr('تثبيت منتج','Épingler un produit')+'</button><div class="live-pin-picker" id="livePinPicker" hidden></div></div>':'<div id="livePinnedProduct" class="live-pinned-product" hidden></div>')+'<div class="live-comments-dock" id="liveComments"><div class="live-comments-heading-row"><div class="live-comments-heading">'+tr('تعليقات البث','Commentaires du direct')+'</div>'+(r==='seller'?'<button type="button" class="live-comments-toggle" id="liveCommentsToggle">'+tr('إيقاف التعليقات','Désactiver les commentaires')+'</button>':'')+'</div><div class="live-comments-list" id="liveCommentsList" aria-live="polite"><div class="live-comments-empty">'+tr('لا توجد تعليقات بعد. كن أول من يعلّق!','Aucun commentaire. Soyez le premier !')+'</div></div><form class="live-comment-form" id="liveCommentForm"><input id="liveCommentInput" type="text" maxlength="300" autocomplete="off" placeholder="'+tr('اكتب تعليقاً…','Écrire un commentaire…')+'"><button type="submit" id="liveCommentSend">'+tr('إرسال','Envoyer')+'</button></form></div></div>');
 $('#viewLayer').classList.add('live-fullscreen');
}
async function waitFor(promise,ms,message){let timer;try{return await Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(message)),ms)})])}finally{clearTimeout(timer)}}
async function connect(s,r){
 store=s;role=r;roomScreen(s,r);
 if(r==='seller'){try{const profile=await auth().getPublicProfile(auth().getUser()?.uid);const title=$('#liveBroadcasterName');if(title)title.textContent=profile?.name||profile?.displayName||auth().getUser()?.displayName||tr('صاحب الحساب','Votre compte')}catch(error){console.warn('Live host profile:',error)}}
 if(r==='viewer'){
  const ownerUid=String(s.ownerUid||s.id||'');const followButton=$('#liveFollowOwner');
  if(ownerUid&&ownerUid!==auth().getUser()?.uid&&followButton){try{
   const [profile,following]=await Promise.all([auth().getPublicProfile(ownerUid),auth().isFollowingOwner(ownerUid)]);
   const title=$('#liveBroadcasterName');if(title)title.textContent=profile?.name||profile?.displayName||s.owner||s.store||tr('صاحب البث','Hôte du live');
   followButton.hidden=false;followButton.dataset.following=String(following);followButton.textContent=following?'✓ '+tr('تتابعه','Abonné'):'＋ '+tr('متابعة','Suivre');
   followButton.addEventListener('click',async()=>{followButton.disabled=true;try{const was=followButton.dataset.following==='true';if(was)await auth().unfollowOwner(ownerUid);else await auth().followOwner(ownerUid);followButton.dataset.following=String(!was);followButton.textContent=!was?'✓ '+tr('تتابعه','Abonné'):'＋ '+tr('متابعة','Suivre')}catch(error){notify(error)}finally{followButton.disabled=false}});
  }catch(error){console.warn('Live broadcaster follow:',error)}}
 }
 let liveRoom=null,phase=tr('تحميل خدمة البث…','Chargement du service live…');
 const showPhase=message=>{const stage=$('#liveStage');if(stage)stage.innerHTML='<div class="live-stage-placeholder">'+safe(message)+'</div>'};
 try{
  if(r==='seller'){
   phase=tr('نطلب إذن الكاميرا والميكروفون…','Autorisation de la caméra et du micro…');showPhase(phase);
   if(!navigator.mediaDevices?.getUserMedia)throw Error(tr('المتصفح لا يدعم تشغيل الكاميرا. افتح التطبيق عبر HTTPS في Chrome.','Caméra indisponible. Ouvrez DARNA MALL en HTTPS dans Chrome.'));
   let permissionStream;
   try{permissionStream=await waitFor(navigator.mediaDevices.getUserMedia({video:true,audio:true}),30000,tr('لم يصل رد على طلب إذن الكاميرا والميكروفون.','Aucune réponse à la demande d’accès caméra/micro.'))}
   catch(permissionError){if(permissionError?.name==='NotAllowedError'||permissionError?.name==='PermissionDeniedError')throw Error(tr('تم رفض إذن الكاميرا أو الميكروفون. اسمح بهما من إعدادات الموقع في Chrome ثم أعد المحاولة.','Accès caméra/micro refusé. Autorisez-les dans les paramètres du site Chrome puis réessayez.'));throw permissionError}
   permissionStream.getTracks().forEach(track=>track.stop());
  }
  const S=await waitFor(sdkLoad(),20000,tr('انتهت مهلة تحميل خدمة البث','Délai de chargement du service live dépassé'));
  phase=tr('التحقق من صلاحية البث…','Vérification des autorisations…');showPhase(phase);
  const issued=await waitFor(request('/api/live/token','POST',{storeId:s.id,role:r}),20000,tr('انتهت مهلة الاتصال بخادم دارنا','Délai du serveur DARNA dépassé'));
  if(!issued?.serverUrl||!issued?.token)throw Error('live-token-response-invalid');
  liveRoom=new S.Room({adaptiveStream:true,dynacast:true});room=liveRoom;autoExitHandled=false;liveRoom.on(S.RoomEvent.Disconnected,()=>{if(r==='viewer'&&!autoExitHandled){autoExitHandled=true;leave(true).catch(error=>console.warn('Live auto-exit:',error))}});
  const count=()=>{const n=$('#liveCountRoom');if(n)n.textContent=String(1+liveRoom.remoteParticipants.size)};
   const ownUid=auth().getUser()?.uid||'';
   liveViewerIds=new Set();livePeakViewers=0;livePinnedProduct=null;liveTapTotal=0;liveTapQueue=0;liveSessionId=null;liveStartedAtMs=Date.now();livePresenceInitial=true;
   const tapLabel=$('#liveTapCount');if(tapLabel)tapLabel.textContent='♥ 0';
   if(liveTapUnsubscribe){liveTapUnsubscribe();liveTapUnsubscribe=null;}
   if(presenceUnsubscribe){presenceUnsubscribe();presenceUnsubscribe=null;}

  liveRoom.on(S.RoomEvent.TrackSubscribed,track=>{const stage=$('#liveStage');if(!stage)return;stage.querySelector('.live-stage-placeholder')?.remove();const media=track.attach();if(media instanceof HTMLVideoElement){media.autoplay=true;media.playsInline=true;media.className='live-video'}stage.appendChild(media)});
  liveRoom.on(S.RoomEvent.ParticipantConnected,count).on(S.RoomEvent.ParticipantDisconnected,count);
  phase=tr('الاتصال بغرفة البث…','Connexion à la salle de live…');showPhase(phase);
  try{await waitFor(liveRoom.prepareConnection(issued.serverUrl,issued.token),8000,tr('تعذر تجهيز الاتصال','Préparation réseau indisponible'))}catch(prewarmError){console.warn('LiveKit prewarm:',prewarmError)}
  await waitFor(liveRoom.connect(issued.serverUrl,issued.token,{maxRetries:1,websocketTimeout:20000,peerConnectionTimeout:20000}),45000,tr('انتهت مهلة الاتصال بـ LiveKit','Délai de connexion à LiveKit dépassé'));
  count();
  if(r==='seller'){
   const fresh=await auth().startLiveSession(s.id);liveSessionId=fresh.sessionId;liveStartedAtMs=Date.now();
  }else{
   const currentLive=await auth().getLiveSession(s.id);
   if(!currentLive?.liveActive||!currentLive.sessionId)throw Error(tr('انتهى هذا البث. ارجع إلى قائمة البثوث.','Ce live est terminé. Revenez à la liste.'));
   liveSessionId=currentLive.sessionId;
   liveStartedAtMs=currentLive.liveStartedAt?.toMillis?.()||Date.now();
  }
  if(liveTapUnsubscribe){liveTapUnsubscribe();liveTapUnsubscribe=null;}
  liveTapUnsubscribe=auth().listenLiveTaps(s.id,liveSessionId,total=>{liveTapTotal=total;const label=$('#liveTapCount');if(label)label.textContent='♥ '+total},error=>console.warn('Live tap counter:',error));
  try{
   presenceUnsubscribe=auth().listenLiveParticipants(s.id,liveSessionId,({participants,changes})=>{
    const viewers=participants.filter(person=>person.uid&&person.uid!==s.id);
    viewers.forEach(person=>liveViewerIds.add(person.uid));
    livePeakViewers=Math.max(livePeakViewers,viewers.length);
    if(!livePresenceInitial)changes.filter(change=>change.type==='added'&&change.uid!==ownUid&&change.uid!==s.id).forEach(change=>showJoinNotice(change.displayName||tr('مستخدم جديد','Un utilisateur')));
    livePresenceInitial=false;
   },error=>console.warn('Live presence:',error));
   await auth().enterLive(s.id,liveSessionId);
  }catch(error){console.warn('Live presence unavailable:',error)}
  bindLiveTapSurface();
  if(liveCommentsUnsubscribe){liveCommentsUnsubscribe();liveCommentsUnsubscribe=null;}
  liveCommentsUnsubscribe=auth().listenLiveComments(s.id,liveSessionId,renderLiveComments,error=>console.warn('Live comments:',error));
  bindLiveComments();setLiveCommentsState(true);
  if(pinUnsubscribe){pinUnsubscribe();pinUnsubscribe=null;}
  pinUnsubscribe=auth().listenLiveProduct(s.id,p=>{
   livePinnedProduct=p?.active?p:null;showPinnedProduct(p);setLiveCommentsState(p?.commentsEnabled!==false);
   if(r==='viewer'&&p&&p.liveActive===false&&!autoExitHandled){autoExitHandled=true;leave(true).catch(error=>console.warn('Live ended exit:',error))}
  },e=>console.warn('Live product sync:',e));
  if(r==='seller'){
   const ownerStores=(await auth().listOwnerStores(auth().getUser()?.uid)).filter(item=>item&&item.published===true);
   const productGroups=await Promise.all(ownerStores.map(async item=>({store:item,products:await auth().listProducts(item.id)})));
   liveProducts=productGroups.flatMap(group=>group.products.filter(p=>p.available!==false).map(p=>({...p,storeId:group.store.id,storeName:group.store.store||group.store.owner||'DARNA'})));
   const picker=$('#livePinPicker');
   if(picker)picker.innerHTML='<div class="live-pin-picker-head">'+tr('اختر منتجاً من أي متجر تملكه','Choisissez un produit dans vos boutiques')+'</div>'+liveProducts.map(p=>'<button type="button" class="live-pin-option" data-pin-store="'+safe(p.storeId)+'" data-pin-product="'+safe(p.id)+'">'+(p.imageUrl?'<img src="'+safe(p.imageUrl)+'" alt="">':'<span>✦</span>')+'<span><b>'+safe(p.name)+'</b><small>'+safe(p.storeName)+' · '+Number(p.discountPrice||p.price).toFixed(3)+' TND</small></span></button>').join('')+'<button type="button" class="live-unpin-option" id="liveUnpin">'+tr('إزالة المنتج المثبّت','Retirer le produit épinglé')+'</button>';
   $('#livePinOpen')?.addEventListener('click',()=>{picker.hidden=!picker.hidden});
   picker?.querySelectorAll('[data-pin-product]').forEach(b=>b.addEventListener('click',async()=>{const p=liveProducts.find(x=>x.id===b.dataset.pinProduct&&x.storeId===b.dataset.pinStore);if(!p)return;try{await auth().publishLiveProduct(s.id,p,p.storeId);picker.hidden=true}catch(e){notify(e)}}));
   $('#liveUnpin')?.addEventListener('click',async()=>{try{await auth().clearLiveProduct(s.id);picker.hidden=true}catch(e){notify(e)}});
  }
  if(r==='seller'){
   phase=tr('نطلب إذن الكاميرا والميكروفون…','Autorisation de la caméra et du micro…');showPhase(phase);
   await waitFor(liveRoom.localParticipant.enableCameraAndMicrophone(),30000,tr('انتهت مهلة تشغيل الكاميرا. تحقق من أذونات المتصفح.','Délai caméra dépassé. Vérifiez les autorisations du navigateur.'));
   const pub=liveRoom.localParticipant.getTrackPublication(S.Track.Source.Camera);if(pub?.track){const v=pub.track.attach();v.autoplay=true;v.muted=true;v.playsInline=true;v.className='live-video';$('#liveStage').replaceChildren(v)}
   $('#liveMic').onclick=async()=>{const on=liveRoom.localParticipant.isMicrophoneEnabled;await liveRoom.localParticipant.setMicrophoneEnabled(!on);$('#liveMic').innerHTML=on?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 4 16 16M9 9v3a3 3 0 0 0 5.1 2.1M15 9V6a3 3 0 0 0-5.8-1M5 11a7 7 0 0 0 12 5m2-5a7 7 0 0 1-.5 2.6M12 18v3m-4 0h8"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3m-4 0h8"/></svg>';$('#liveMic').setAttribute('aria-label',on?tr('تشغيل الميكروفون','Activer le micro'):tr('كتم الميكروفون','Couper le micro'))};
   $('#liveCam').onclick=async()=>{const on=liveRoom.localParticipant.isCameraEnabled;await liveRoom.localParticipant.setCameraEnabled(!on);$('#liveCam').innerHTML=on?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M16 10l5-3v9l-5-3M3 7h13v11H3z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="13" height="11" rx="2"/><path d="m16 11 5-3v9l-5-3z"/></svg>';$('#liveCam').setAttribute('aria-label',on?tr('تشغيل الكاميرا','Activer la caméra'):tr('إيقاف الكاميرا','Désactiver la caméra'))};
   $('#liveEnd').onclick=()=>{if(window.confirm(tr('هل تريد إنهاء البث نهائياً؟','Voulez-vous vraiment terminer le live ?')))end()};
  }else $('#liveAudio').onclick=async()=>{try{await liveRoom.startAudio();$('#liveAudio').remove()}catch(e){notify(e)}};
  $('#liveBack').onclick=()=>leave(true);$('#liveLeave')?.addEventListener('click',()=>{if(window.confirm(tr('هل تريد مغادرة البث؟','Quitter ce live ?')))leave(true)});
 }catch(e){
  console.error('DARNA LIVE connection failed at:',phase,e);
  notify(Error(phase+' — '+(e?.message||'unknown-error')));
  if(liveRoom){try{await liveRoom.disconnect()}catch(_){}}
  room=null;
  const stage=$('#liveStage');
  if(stage){stage.innerHTML='<div class="live-stage-placeholder"><strong>'+tr('تعذر بدء البث','Impossible de démarrer le live')+'</strong><p>'+safe(phase)+'<br>'+safe(e?.message||'')+'</p><button class="secondary-action" id="liveBackError" type="button">'+tr('العودة إلى البثوث','Retour aux lives')+'</button></div>';$('#liveBackError').onclick=()=>openPage()}
 }
}
async function start(){
 try{
  const current=await user();
  const owned=await auth().listOwnerStores(current.uid);
  const available=(owned||[]).filter(s=>s&&s.published===true).sort((a,b)=>String(a.id).localeCompare(String(b.id)));
  if(!available.length)throw Error(tr('لا يوجد لديك متجر منشور. أنشئ متجراً وانشره أولاً.','Vous n’avez aucune boutique publiée. Créez et publiez une boutique avant de démarrer.'));
  const anchor=available[0];
  const controls=$('#liveControls');if(!controls)throw Error('live-controls-unavailable');
  controls.innerHTML='<div class="live-starting-store">'+tr('جاري تجهيز بث حسابك…','Préparation de votre live…')+'</div>';
  connect({...anchor,broadcasterUid:current.uid},'seller');
 }catch(e){notify(e)}
}
async function watch(id,s){try{await user();await connect(s||{id,store:'DARNA LIVE'},'viewer')}catch(e){notify(e);await openPage()}}
function setLiveCommentsState(enabled){
 liveCommentsEnabled=enabled!==false;
 const form=$('#liveCommentForm'),input=$('#liveCommentInput'),send=$('#liveCommentSend'),toggle=$('#liveCommentsToggle');
 if(input){input.disabled=!liveCommentsEnabled;input.placeholder=liveCommentsEnabled?tr('اكتب تعليقاً…','Écrire un commentaire…'):tr('التعليقات مغلقة حالياً','Les commentaires sont désactivés');}
 if(send)send.disabled=!liveCommentsEnabled;
 if(toggle)toggle.textContent=liveCommentsEnabled?tr('إيقاف التعليقات','Désactiver les commentaires'):tr('تشغيل التعليقات','Activer les commentaires');
 const dock=$('#liveComments');if(dock)dock.classList.toggle('comments-disabled',!liveCommentsEnabled);
}
function renderLiveComments(comments){
 const host=$('#liveCommentsList');if(!host)return;
 if(!comments.length){host.innerHTML='<div class="live-comments-empty">'+tr('لا توجد تعليقات بعد. كن أول من يعلّق!','Aucun commentaire. Soyez le premier !')+'</div>';return;}
 host.innerHTML=comments.map(item=>'<div class="live-comment-item"><strong>'+safe(item.displayName||tr('مستخدم','Utilisateur'))+'</strong><span>'+safe(item.text||'')+'</span></div>').join('');
 host.scrollTop=host.scrollHeight;
}
function bindLiveComments(){
 const form=$('#liveCommentForm'),input=$('#liveCommentInput'),send=$('#liveCommentSend'),toggle=$('#liveCommentsToggle');
 form?.addEventListener('submit',async event=>{
  event.preventDefault();
  const message=String(input?.value||'').trim();
  if(!message||!liveCommentsEnabled||!store||!liveSessionId)return;
  send.disabled=true;
  try{await auth().sendLiveComment(store.id,liveSessionId,message);input.value='';}
  catch(error){notify(error)}
  finally{send.disabled=!liveCommentsEnabled}
 });
 toggle?.addEventListener('click',async()=>{
  if(!store||!liveSessionId)return;
  toggle.disabled=true;
  try{const next=!liveCommentsEnabled;await auth().setLiveCommentsEnabled(store.id,liveSessionId,next);setLiveCommentsState(next)}
  catch(error){notify(error)}
  finally{toggle.disabled=false}
 });
}
function showJoinNotice(name){
 const host=$('#liveJoinNotices');if(!host)return;
 const item=document.createElement('div');item.className='live-join-notice';item.textContent=tr('انضمّ ','')+name+tr(' إلى البث',' a rejoint le live');
 host.appendChild(item);setTimeout(()=>item.remove(),3200);
}
function showTapHeart(event){
 const screen=$('.live-room-screen');if(!screen)return;
 const rect=screen.getBoundingClientRect(),heart=document.createElement('span');
 heart.className='live-tap-heart';heart.textContent='♥';heart.style.left=(event.clientX-rect.left)+'px';heart.style.top=(event.clientY-rect.top)+'px';
 screen.appendChild(heart);setTimeout(()=>heart.remove(),900);
}
function bindLiveTapSurface(){
 const screen=$('.live-room-screen');if(!screen)return;
 screen.addEventListener('click',event=>{
  if(!room||!store||role!=='viewer')return;
  if(event.target.closest('.live-top-controls,.live-exit-top,.live-pinned-product,.live-pin-tools,.live-comments-dock,.live-product-modal-backdrop,button,a,input,textarea,select,[contenteditable="true"]'))return;
  showTapHeart(event);liveTapQueue=Math.min(200,liveTapQueue+1);
  if(!liveTapTimer)liveTapTimer=setTimeout(()=>{liveTapTimer=null;flushLiveTaps()},650);
 });
}
async function flushLiveTaps(){
 if(!liveTapQueue||!store)return;
 const batch=Math.min(20,liveTapQueue);liveTapQueue-=batch;
 try{await auth().recordLiveTaps(store.id,liveSessionId,batch)}
 catch(error){liveTapQueue+=batch;console.warn('Live taps write:',error)}
 if(liveTapQueue&&!liveTapTimer)liveTapTimer=setTimeout(()=>{liveTapTimer=null;flushLiveTaps()},700);
}
function showPinnedProduct(p){const host=$('#livePinnedProduct');if(!host)return;if(!p?.active){host.hidden=true;host.innerHTML='';return}host.hidden=false;host.innerHTML=(p.imageUrl?'<img src="'+safe(p.imageUrl)+'" alt="">':'<span class="live-pin-placeholder">✦</span>')+'<div><small>'+tr('المنتج المثبّت','PRODUIT À LA UNE')+'</small><strong>'+safe(p.productName)+'</strong><b>'+Number(p.discountPrice||p.price).toFixed(3)+' TND</b></div><button type="button" id="liveOpenPinned">'+tr('عرض المنتج','Voir le produit')+'</button>';$('#liveOpenPinned')?.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('darna:open-live-product',{detail:{storeId:p.productStoreId||store?.id,productId:p.productId}})));}
async function end(){
 const b=$('#liveEnd');if(b)b.disabled=true;
 try{
  await flushLiveTaps();
  const stats={totalTaps:liveTapTotal,uniqueViewers:liveViewerIds.size,peakViewers:livePeakViewers,durationSeconds:Math.max(0,Math.floor((Date.now()-liveStartedAtMs)/1000))};
  await auth().finishLiveSession(store.id,liveSessionId,stats);
  await request('/api/live/end','POST',{storeId:store.id});
  await leave(false);
  shell('<div class="live-page live-ended-summary"><p class="eyebrow">DARNA MALL · LIVE</p><h2 id="viewTitle">'+tr('انتهى البث بنجاح','Votre live est terminé')+'</h2><p class="view-subtitle">'+tr('هذه إحصائيات جلستك المباشرة.','Voici les statistiques de votre diffusion.')+'</p><div class="live-stats-grid"><div><strong>'+stats.uniqueViewers+'</strong><span>'+tr('مشاهد فريد','Spectateurs uniques')+'</span></div><div><strong>'+stats.peakViewers+'</strong><span>'+tr('أعلى عدد مشاهدين','Pic de spectateurs')+'</span></div><div><strong>'+stats.totalTaps+'</strong><span>'+tr('إجمالي التكبيسات','Total des taps')+'</span></div><div><strong>'+Math.floor(stats.durationSeconds/60)+' '+tr('د','min')+'</strong><span>'+tr('مدة البث','Durée du live')+'</span></div></div><button class="primary-action" id="liveEndSummaryBack" type="button">'+tr('العودة إلى البثوث','Retour aux lives')+'</button></div>');
  $('#liveEndSummaryBack')?.addEventListener('click',openPage);
 }catch(e){notify(e);if(b)b.disabled=false}
}
async function leave(back){
 autoExitHandled=true;
 if(liveTapTimer){clearTimeout(liveTapTimer);liveTapTimer=null;}
 if(liveTapQueue&&store&&role==='viewer'){try{await flushLiveTaps()}catch(error){console.warn('Live taps pending on exit:',error)}}
 if(presenceUnsubscribe){presenceUnsubscribe();presenceUnsubscribe=null;}
 if(liveTapUnsubscribe){liveTapUnsubscribe();liveTapUnsubscribe=null;}
 if(liveCommentsUnsubscribe){liveCommentsUnsubscribe();liveCommentsUnsubscribe=null;}
 if(pinUnsubscribe){pinUnsubscribe();pinUnsubscribe=null;}
 const currentStore=store?.id,currentSession=liveSessionId;
 if(currentStore&&currentSession){try{await auth().leaveLive(currentStore,currentSession)}catch(error){console.warn('Live presence cleanup:',error)}}
 const r=room;room=null;role=null;store=null;liveSessionId=null;
 if(r){try{await r.disconnect()}catch(e){}}
 if(back)await openPage()
}
window.DarnaLive={openPage,async getLiveCount(){await waitForAuthReady();const [stores,data]=await Promise.all([auth().listPublicStores(),request("/api/live/rooms")]);const owners=new Set();for(const s of stores){const owner=String(s.ownerUid||s.id);if((data.rooms||[]).some(x=>String(x.name).replace(/^darna-/,"")===owner))owners.add(owner)}return owners.size},getSupportContext(){
 if(!room||!store)return {isLive:false};
 return {isLive:true,role:role==="seller"?"seller":"viewer",storeName:String(store.store||store.owner||"DARNA").slice(0,80),sessionActive:!!liveSessionId,viewerCount:1+(room.remoteParticipants?.size||0),tapCount:liveTapTotal,commentsEnabled:liveCommentsEnabled,commentsCount:document.querySelectorAll("#liveCommentsList .live-comment-item").length,pinnedProduct:livePinnedProduct?{name:String(livePinnedProduct.productName||"").slice(0,100),price:Number(livePinnedProduct.discountPrice||livePinnedProduct.price)||null}:null};}};
})();