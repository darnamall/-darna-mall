(()=>{'use strict';
const API='https://darna-live-api.mmzhoussem.workers.dev';let room=null,role=null,store=null,sdk=null;
const $=s=>document.querySelector(s),ar=()=>document.documentElement.lang==='ar',tr=(a,f)=>ar()?a:f;
const safe=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const auth=()=>window.DarnaAuth;
function notify(e){const n=$('#notice');if(n){n.textContent=tr('تعذر تنفيذ العملية: ','Action impossible : ')+(e?.message||'');n.classList.add('show');setTimeout(()=>n.classList.remove('show'),4000)}}
async function user(){const a=auth();if(!a)throw Error('auth-unavailable');await a.ready;if(!a.getUser())await a.signIn();if(!a.getUser())throw Error('auth-required');return a.getUser()}
async function request(path,method='GET',body){const headers={'Content-Type':'application/json'};if(method!=='GET'){const current=await user();headers.Authorization='Bearer '+await current.getIdToken();}const r=await fetch(API+path,{method,headers,...(body?{body:JSON.stringify(body)}:{})});const d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||'api-'+r.status);return d}
async function sdkLoad(){if(!sdk)sdk=await import('https://cdn.jsdelivr.net/npm/livekit-client@2.26.3/+esm');return sdk}
function shell(html){const layer=$('#viewLayer');layer.classList.remove('live-fullscreen');$('#viewContent').innerHTML=html;layer.hidden=false;document.body.classList.add('view-open')}
async function openPage(){
 if(room)await leave(false);
 shell('<div class="live-page"><div class="live-page-top"><div><p class="eyebrow">DARNA MALL · LIVE</p><h2 id="viewTitle">DARNA LIVE</h2><p class="view-subtitle">'+tr('اكتشف البثوث المباشرة من متاجر دارنا وتابع المنتجات لحظة بلحظة.','Découvrez les boutiques en direct, leurs nouveautés et leurs produits en temps réel.')+'</p></div><span class="live-page-mark"><i></i> LIVE</span></div><div class="live-discovery-banner"><div class="live-banner-copy"><span>'+tr('تجربة التسوق المباشر','LE SHOPPING EN DIRECT')+'</span><strong>'+tr('متاجرك المفضلة، أقرب إليك.','Vos boutiques préférées, en temps réel.')+'</strong><small>'+tr('شاهد المنتجات واسأل أصحاب المتاجر مباشرة.','Regardez, posez vos questions et découvrez les produits.')+'</small></div><div class="live-banner-art">◉</div></div><div id="liveControls" class="live-controls"></div><section class="live-list-section"><div class="live-section-heading"><div><p class="eyebrow">'+tr('اكتشف الآن','À DÉCOUVRIR')+'</p><h3>'+tr('البثوث المباشرة','En direct maintenant')+'</h3></div><span class="live-count" id="liveCount">…</span></div><div id="liveRoomsList"><div class="live-loading"></div></div></section><div class="live-how-card"><span class="live-how-icon">✦</span><div><strong>'+tr('تجربة مباشرة من متاجر دارنا','Le direct, au cœur des boutiques')+'</strong><p>'+tr('شاهد المنتجات وتفاعل مع أصحاب المتاجر أثناء البث.','Regardez les produits et échangez avec les vendeurs pendant le direct.')+'</p></div></div></div>');
 await refresh();
}
async function refresh(){
 const host=$('#liveRoomsList');if(!host)return;
 try{
  const [stores,data]=await Promise.all([auth().listPublicStores(),request('/api/live/rooms')]);
  const rooms=new Map((data.rooms||[]).map(x=>[String(x.name).replace(/^darna-/,''),x]));
  const live=stores.filter(s=>rooms.has(s.id)&&Number(rooms.get(s.id).numParticipants)>0);
  $('#liveCount').textContent=live.length+' LIVE';
  const own=stores.find(s=>s.id===auth().getUser()?.uid);
  $('#liveControls').innerHTML=own?'<button type="button" class="primary-action live-start-btn" id="liveStart">● '+tr('ابدأ البث المباشر','Démarrer mon live')+'</button>':'';
  $('#liveStart')?.addEventListener('click',start);
  if(!live.length){host.innerHTML='<div class="live-empty-state"><div class="live-empty-icon"><span></span><i></i></div><strong>'+tr('لا توجد بثوث مباشرة حالياً','Aucun live pour le moment')+'</strong><p>'+tr('عندما تبدأ المتاجر البث، ستجدها هنا.','Les lives des boutiques apparaîtront ici dès leur démarrage.')+'</p></div>';return}
  host.innerHTML='<div class="live-rooms-list">'+live.map(s=>'<article class="live-room-card"><div class="live-room-cover">'+(s.imageUrl?'<img src="'+safe(s.imageUrl)+'" alt="">':'✦')+'<b>● LIVE</b></div><div class="live-room-info"><strong>'+safe(s.store||s.owner||'DARNA')+'</strong><small>'+safe(s.city||'')+' · '+Number(rooms.get(s.id).numParticipants)+' '+tr('متصل','connectés')+'</small><button class="primary-action" data-watch="'+safe(s.id)+'" type="button">'+tr('شاهد البث','Regarder le live')+'</button></div></article>').join('')+'</div>';
  host.querySelectorAll('[data-watch]').forEach(b=>b.addEventListener('click',()=>watch(b.dataset.watch,live.find(s=>s.id===b.dataset.watch))));
 }catch(e){host.innerHTML='<div class="live-empty-state"><strong>'+tr('تعذر تحميل البثوث','Impossible de charger les lives')+'</strong><p>'+safe(e.message)+'</p><button class="secondary-action" id="liveRetry">'+tr('إعادة المحاولة','Réessayer')+'</button></div>';$('#liveRetry')?.addEventListener('click',refresh)}
}
function roomScreen(s,r){
 shell('<div class="live-room-screen live-fullscreen-screen"><div class="live-fullscreen-top"><div class="live-live-pill"><i></i> LIVE</div><div class="live-fullscreen-title"><strong>'+safe(s.store||tr('بث مباشر','Live'))+'</strong><small><span id="liveCountRoom">1</span> '+tr('مشاهد','spectateurs')+'</small></div><button class="live-exit-top" id="liveBack" type="button" aria-label="'+tr('إغلاق','Fermer')+'">×</button></div><div class="live-stage" id="liveStage"><div class="live-stage-placeholder">'+tr('جاري الاتصال بالبث…','Connexion au direct…')+'</div></div><div class="live-fullscreen-bottom"><div class="live-fullscreen-hint" id="liveHint">'+(r==='seller'?tr('أنت الآن تستعد لبدء البث','Préparation de votre direct'):tr('أنت تشاهد بثًا مباشرًا','Vous regardez un direct'))+'</div><div class="live-room-actions">'+(r==='seller'?'<button class="live-control-btn" id="liveMic" type="button"><span>🎙</span><small>'+tr('كتم الصوت','Micro')+'</small></button><button class="live-control-btn" id="liveCam" type="button"><span>📷</span><small>'+tr('إيقاف الكاميرا','Caméra')+'</small></button><button class="live-control-btn live-control-end" id="liveEnd" type="button"><span>■</span><small>'+tr('إنهاء البث','Terminer')+'</small></button>':'<button class="live-control-btn" id="liveAudio" type="button"><span>🔊</span><small>'+tr('تشغيل الصوت','Activer le son')+'</small></button><button class="live-control-btn live-control-end" id="liveLeave" type="button"><span>×</span><small>'+tr('مغادرة البث','Quitter')+'</small></button>')+'</div></div></div>');
 $('#viewLayer').classList.add('live-fullscreen');
}
async function waitFor(promise,ms,message){let timer;try{return await Promise.race([promise,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error(message)),ms)})])}finally{clearTimeout(timer)}}
async function connect(s,r){
 store=s;role=r;roomScreen(s,r);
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
  liveRoom=new S.Room({adaptiveStream:true,dynacast:true});room=liveRoom;
  const count=()=>{const n=$('#liveCountRoom');if(n)n.textContent=String(1+liveRoom.remoteParticipants.size)};
  liveRoom.on(S.RoomEvent.TrackSubscribed,track=>{const stage=$('#liveStage');if(!stage)return;stage.querySelector('.live-stage-placeholder')?.remove();const media=track.attach();if(media instanceof HTMLVideoElement){media.autoplay=true;media.playsInline=true;media.className='live-video'}stage.appendChild(media)});
  liveRoom.on(S.RoomEvent.ParticipantConnected,count).on(S.RoomEvent.ParticipantDisconnected,count);
  phase=tr('الاتصال بغرفة البث…','Connexion à la salle de live…');showPhase(phase);
  try{await waitFor(liveRoom.prepareConnection(issued.serverUrl,issued.token),8000,tr('تعذر تجهيز الاتصال','Préparation réseau indisponible'))}catch(prewarmError){console.warn('LiveKit prewarm:',prewarmError)}\n  await waitFor(liveRoom.connect(issued.serverUrl,issued.token,{maxRetries:1,websocketTimeout:20000,peerConnectionTimeout:20000}),45000,tr('انتهت مهلة الاتصال بـ LiveKit','Délai de connexion à LiveKit dépassé'));
  count();
  if(r==='seller'){
   phase=tr('نطلب إذن الكاميرا والميكروفون…','Autorisation de la caméra et du micro…');showPhase(phase);
   await waitFor(liveRoom.localParticipant.enableCameraAndMicrophone(),30000,tr('انتهت مهلة تشغيل الكاميرا. تحقق من أذونات المتصفح.','Délai caméra dépassé. Vérifiez les autorisations du navigateur.'));
   const pub=liveRoom.localParticipant.getTrackPublication(S.Track.Source.Camera);if(pub?.track){const v=pub.track.attach();v.autoplay=true;v.muted=true;v.playsInline=true;v.className='live-video';$('#liveStage').replaceChildren(v)}
   $('#liveMic').onclick=async()=>{const on=liveRoom.localParticipant.isMicrophoneEnabled;await liveRoom.localParticipant.setMicrophoneEnabled(!on);$('#liveMic').textContent=on?'🎙 '+tr('تشغيل الصوت','Activer le micro'):'🎙 '+tr('كتم الصوت','Couper le micro')};
   $('#liveCam').onclick=async()=>{const on=liveRoom.localParticipant.isCameraEnabled;await liveRoom.localParticipant.setCameraEnabled(!on);$('#liveCam').textContent=on?'📷 '+tr('تشغيل الكاميرا','Activer caméra'):'📷 '+tr('إيقاف الكاميرا','Désactiver caméra')};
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
async function start(){try{await user();const s=await auth().getMyStore();if(!s||s.published!==true)throw Error(tr('أنشئ متجرك وانشره أولاً','Créez et publiez votre boutique avant de démarrer'));await connect(s,'seller')}catch(e){notify(e)}}
async function watch(id,s){try{await user();await connect(s||{id,store:'DARNA LIVE'},'viewer')}catch(e){notify(e);await openPage()}}
async function end(){const b=$('#liveEnd');b.disabled=true;try{await request('/api/live/end','POST',{storeId:store.id});await leave(false);await openPage()}catch(e){notify(e);b.disabled=false}}
async function leave(back){const r=room;room=null;role=null;store=null;if(r){try{await r.disconnect()}catch(e){}}if(back)await openPage()}
window.DarnaLive={openPage};
})();