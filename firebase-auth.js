import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, setPersistence, browserLocalPersistence, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc, collection, getDocs, query, where, orderBy, limit, onSnapshot, serverTimestamp, deleteField, writeBatch, increment, runTransaction } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { getMessaging, getToken, isSupported, onMessage } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging.js";
const firebaseConfig={apiKey:"AIzaSyDIHgC-_8-nVOqekm_fiJ2oAgFlZVWhXM0",authDomain:"darna-mall-216.firebaseapp.com",projectId:"darna-mall-216",storageBucket:"darna-mall-216.firebasestorage.app",messagingSenderId:"1097719045754",appId:"1:1097719045754:web:8ea04cb5154f149743e5c3"};
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app),provider=new GoogleAuthProvider();
provider.setCustomParameters({prompt:"select_account"});
const NOTIFICATIONS_API="https://darna-mall-notifications.mmzhoussem.workers.dev";
const VAPID_PUBLIC_KEY="BEmjEIruZ02wvTtMt_Rk-M3tsiCZf0-iGWB5t94w62q24q1cz5wNcDxZfA6kJ9Kkf7_piQ5Ib6puBhdFpXxvQEA";
let messagingInstance=null,onMessageUnsubscribe=null;
async function postNotificationApi(path,body){if(!currentUser)throw new Error("auth-required");const idToken=await currentUser.getIdToken();const response=await fetch(NOTIFICATIONS_API+path,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+idToken},body:JSON.stringify(body)});const result=await response.json().catch(()=>({}));if(!response.ok)throw new Error(result.error||result.message||"notification-api-"+response.status);return result}
async function notifySafely(kind,data){try{const result=await postNotificationApi("/notify",{kind,...data});if(Number(result?.sent||0)<1){console.error("DARNA push delivery diagnostics:",{kind,sent:Number(result?.sent||0),devices:Number(result?.devices||0),failed:Number(result?.failed||0),errors:result?.errors||[]});window.dispatchEvent(new CustomEvent("darna-push-delivery",{detail:{kind,sent:Number(result?.sent||0),devices:Number(result?.devices||0),failed:Number(result?.failed||0),errors:result?.errors||[]}}))}return result}catch(error){console.error("DARNA push notification failed:",{kind,error:error?.message||String(error)});window.dispatchEvent(new CustomEvent("darna-push-delivery",{detail:{kind,error:error?.message||"unknown-error"}}));return null}}
async function registerPushToken(registration,preferences){if(!currentUser)throw new Error("auth-required");if(!("Notification"in window)||!("serviceWorker"in navigator))throw new Error("push-not-supported");if(Notification.permission!=="granted")throw new Error("notification-permission-not-granted");if(!(await isSupported()))throw new Error("push-not-supported");messagingInstance=messagingInstance||getMessaging(app);const token=await getToken(messagingInstance,{vapidKey:VAPID_PUBLIC_KEY,serviceWorkerRegistration:registration});if(!token)throw new Error("push-token-unavailable");await postNotificationApi("/register",{fcmToken:token,preferences});return token}
function attachForegroundPush(){if(!messagingInstance||onMessageUnsubscribe)return;onMessageUnsubscribe=onMessage(messagingInstance,payload=>{if(document.visibilityState==="visible"){const title=payload.data?.title||payload.notification?.title||"DARNA MALL",body=payload.data?.body||payload.notification?.body||"",notification=new Notification(title,{body,icon:"./Icondarnamall-192.png",data:payload.data||{}});notification.onclick=()=>{window.focus();notification.close();const link=payload.data?.link;if(link)window.location.href=link}}})}
async function enablePush(registration,preferences){if(!currentUser)throw new Error("auth-required");if(!("Notification"in window))throw new Error("push-not-supported");let permission=Notification.permission;if(permission!=="granted")permission=await Notification.requestPermission();if(permission!=="granted")throw new Error("notification-permission-denied");const reg=registration||await navigator.serviceWorker.ready;const prefs=preferences||{orders:true,messages:true,offers:false};localStorage.setItem("darna-notification-preferences",JSON.stringify(prefs));messagingInstance=messagingInstance||getMessaging(app);await registerPushToken(reg,prefs);attachForegroundPush();return true}
async function restorePushRegistration(user){if(!user||!("Notification"in window)||Notification.permission!=="granted"||!("serviceWorker"in navigator))return;try{const stored=localStorage.getItem("darna-notification-preferences"),prefs=stored?JSON.parse(stored):{orders:true,messages:true,offers:false};const reg=await navigator.serviceWorker.ready;messagingInstance=messagingInstance||getMessaging(app);await registerPushToken(reg,prefs);attachForegroundPush()}catch(error){console.warn("DARNA automatic push restoration:",error?.message||error)}}
async function syncPushPreferences(preferences){if(!currentUser||!("Notification"in window)||Notification.permission!=="granted")return false;const reg=await navigator.serviceWorker.ready;await registerPushToken(reg,preferences);return true}
let currentUser=null,resolveReady;
const ready=new Promise(resolve=>{resolveReady=resolve});
try{await setPersistence(auth,browserLocalPersistence)}catch(error){console.warn('Firebase persistence unavailable; continuing with the current auth session:',error)}
try{await getRedirectResult(auth)}catch(error){console.error("Google redirect sign-in:",error)}
async function syncUserProfile(user){
 if(!user)return;
 const ref=doc(db,"users",user.uid);
 try{
  const existing=await getDoc(ref),saved=existing.exists()?existing.data():{};
  const publicRef=doc(db,"publicProfiles",user.uid),publicSnap=await getDoc(publicRef),publicSaved=publicSnap.exists()?publicSnap.data():{};
  const customPhoto=String(saved.photoURL||publicSaved.photoURL||"");
  const profile={uid:user.uid,displayName:user.displayName||"",name:saved.name||user.displayName||"",email:user.email||"",photoURL:customPhoto||user.photoURL||"",coverURL:String(saved.coverURL||publicSaved.coverURL||""),updatedAt:serverTimestamp()};
  if(!existing.exists())profile.createdAt=serverTimestamp();
  await setDoc(ref,profile,{merge:true});
  await setDoc(publicRef,{uid:user.uid,name:profile.name||user.displayName||"",displayName:user.displayName||"",photoURL:profile.photoURL,coverURL:profile.coverURL,username:String(saved.username||publicSaved.username||"").slice(0,24),bio:String(saved.bio||publicSaved.bio||"").slice(0,240),updatedAt:serverTimestamp()},{merge:true});
 }catch(error){console.error("DARNA user profile sync:",error)}
}
onAuthStateChanged(auth,user=>{
 currentUser=user;
 resolveReady(user);
 window.dispatchEvent(new CustomEvent("darna-auth-changed",{detail:{user}}));
 if(user){syncUserProfile(user).catch(error=>console.error("DARNA user profile sync:",error));restorePushRegistration(user).catch(error=>console.warn("DARNA push restore:",error))}
});
const isSocialInAppBrowser=typeof navigator!=='undefined'&&/(FBAN|FBAV|Instagram)/i.test(navigator.userAgent||'');
async function signIn(){if(isSocialInAppBrowser){const arabic=(localStorage.getItem('darna-lang')||'ar')==='ar';throw new Error(arabic?'افتح الرابط في Chrome أو Safari لإكمال تسجيل الدخول باستخدام Google.':'Ouvrez ce lien dans Chrome ou Safari pour vous connecter avec Google.')}try{return await signInWithPopup(auth,provider)}catch(error){if(["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(error.code)){await signInWithRedirect(auth,provider);return}throw error}}
// Email/password sign-in can be added here later without changing the public auth API.
function stableCategory(value){const v=String(value||'').toLocaleLowerCase();if(['food','craft','fashion','local','services'].includes(v))return v;if(/food|cuisine|fait maison|مأكولات|منزلية|حلويات/.test(v))return 'food';if(/craft|artisan|حرف|صناع|خزف/.test(v))return 'craft';if(/fashion|mode|accessoire|أزياء|ملابس|نسيج/.test(v))return 'fashion';if(/local|terroir|محلي|بلدي/.test(v))return 'local';return 'services'}
async function ownsStore(storeId){if(!currentUser||!storeId)return false;const snap=await getDoc(doc(db,"stores",String(storeId)));return snap.exists()&&(snap.data().ownerUid===currentUser.uid||snap.id===currentUser.uid)}
async function saveStore(profile,storeId=null){if(!currentUser)throw new Error("auth-required");const creating=!storeId;const ref=creating?doc(collection(db,"stores")):doc(db,"stores",String(storeId));const targetId=ref.id;const existing=creating?null:await getDoc(ref);if(existing?.exists()&&!(existing.data().ownerUid===currentUser.uid||existing.id===currentUser.uid))throw new Error("permission-denied");if(!creating&&(!existing||!existing.exists()))throw new Error("store-not-found");const {phone,id,views,...publicProfile}=profile;const data={...publicProfile,category:stableCategory(profile.category),storeType:["classic","traiteur","couture","clothing"].includes(profile.storeType)?profile.storeType:"classic",ownerUid:currentUser.uid,approved:creating?false:profile.approved===true,published:creating?false:profile.published!==false,updatedAt:serverTimestamp()};if(existing?.exists()){data.phone=deleteField();data.views=deleteField();await setDoc(ref,data,{merge:true})}else{data.createdAt=serverTimestamp();await setDoc(ref,data)}if(String(phone||"").trim())await setDoc(doc(db,"stores",targetId,"private","contact"),{phone:String(phone).trim().slice(0,25),updatedAt:serverTimestamp()},{merge:true});return targetId}
async function deleteMyStore(storeId=null){if(!currentUser)throw new Error("auth-required");const targetId=String(storeId||currentUser.uid);if(!(await ownsStore(targetId)))throw new Error("permission-denied");const products=await getDocs(collection(db,"stores",targetId,"products")),requests=await getDocs(query(collection(db,"featured"),where("sellerUid","==",currentUser.uid)));const featured=requests.docs.filter(item=>item.data().storeId===targetId);for(const item of featured)await deleteDoc(item.ref);for(const item of products.docs)await deleteDoc(item.ref);await deleteDoc(doc(db,"stores",targetId,"private","contact")).catch(error=>{if(error.code!=="not-found")throw error});await deleteDoc(doc(db,"liveSessions",targetId)).catch(error=>{if(error.code!=="not-found")throw error});await deleteDoc(doc(db,"stores",targetId));return true}
async function getMyStore(storeId=null){if(!currentUser)return null;let snap;if(storeId){snap=await getDoc(doc(db,"stores",String(storeId)))}else{snap=await getDoc(doc(db,"stores",currentUser.uid));if(!snap.exists()){const legacy=await getDocs(query(collection(db,"stores"),where("ownerUid","==",currentUser.uid),limit(1)));snap=legacy.docs[0]||null}}if(!snap||!snap.exists())return null;const data=snap.data();if(data.ownerUid!==currentUser.uid&&snap.id!==currentUser.uid)return null;let phone=data.phone||"";try{const contact=await getDoc(doc(db,"stores",snap.id,"private","contact"));if(contact.exists())phone=contact.data().phone||phone}catch(error){console.warn("DARNA store contact unavailable:",error)}return{id:snap.id,...data,phone}}
async function publishLiveProduct(storeId,product,productStoreId=storeId){if(!(await ownsStore(storeId))||!(await ownsStore(productStoreId)))throw new Error("permission-denied");if(!product||!product.id)throw new Error("invalid-product");await setDoc(doc(db,"liveSessions",storeId),{storeId,active:true,productStoreId:String(productStoreId),productId:String(product.id),productName:String(product.name||"").slice(0,70),price:Number(product.price||0),discountPrice:product.discountPrice==null?null:Number(product.discountPrice),imageUrl:String(product.imageUrl||""),updatedAt:serverTimestamp()},{merge:true});}
async function clearLiveProduct(storeId){if(!(await ownsStore(storeId)))throw new Error("permission-denied");await setDoc(doc(db,"liveSessions",storeId),{storeId,active:false,updatedAt:serverTimestamp()},{merge:true});}
function listenLiveProduct(storeId,callback,onError){return onSnapshot(doc(db,"liveSessions",storeId),snap=>callback(snap.exists()?{id:snap.id,...snap.data()}:null),onError);}
async function startLiveSession(storeId){
 if(!(await ownsStore(storeId)))throw new Error("permission-denied");
 const sessionId=doc(collection(db,"liveSessions",storeId,"sessions")).id;
 await setDoc(doc(db,"liveSessions",storeId),{
  storeId,active:false,updatedAt:serverTimestamp(),
  liveActive:true,sessionId,liveStartedAt:serverTimestamp(),liveEndedAt:null,liveStats:null,commentsEnabled:true
 },{merge:true});
 return {sessionId};
}
async function getLiveSession(storeId){
 const snap=await getDoc(doc(db,"liveSessions",storeId));
 return snap.exists()?{id:snap.id,...snap.data()}:null;
}
async function finishLiveSession(storeId,sessionId,stats){
 if(!(await ownsStore(storeId)))throw new Error("permission-denied");
 if(!sessionId)throw new Error("live-session-id-required");
 await updateDoc(doc(db,"liveSessions",storeId),{
  liveActive:false,liveEndedAt:serverTimestamp(),liveStats:{
   totalTaps:Math.max(0,Math.floor(Number(stats?.totalTaps)||0)),
   uniqueViewers:Math.max(0,Math.floor(Number(stats?.uniqueViewers)||0)),
   peakViewers:Math.max(0,Math.floor(Number(stats?.peakViewers)||0)),
   durationSeconds:Math.max(0,Math.floor(Number(stats?.durationSeconds)||0))
  },updatedAt:serverTimestamp()
 });
}
async function recordLiveTaps(storeId,sessionId,count){
 if(!currentUser)throw new Error("auth-required");
 if(!sessionId||await ownsStore(storeId))throw new Error("live-taps-viewers-only");
 const amount=Math.floor(Number(count)||0);if(amount<1||amount>20)throw new Error("invalid-live-tap-batch");
 const displayName=String(currentUser.displayName||currentUser.email||"Client").slice(0,60);
 await setDoc(doc(db,"liveSessions",storeId,"sessions",sessionId,"taps",currentUser.uid),{uid:currentUser.uid,displayName,tapCount:increment(amount),updatedAt:serverTimestamp()},{merge:true});
}
function listenLiveTaps(storeId,sessionId,callback,onError){
 if(!sessionId){callback(0);return ()=>{};}
 return onSnapshot(collection(db,"liveSessions",storeId,"sessions",sessionId,"taps"),snap=>callback(snap.docs.reduce((sum,item)=>sum+Number(item.data().tapCount||0),0)),onError);
}
async function enterLive(storeId,sessionId){
 if(!currentUser)throw new Error("auth-required");
 if(!sessionId)throw new Error("live-session-id-required");
 const displayName=String(currentUser.displayName||currentUser.email||"Client").slice(0,60);
 await setDoc(doc(db,"liveSessions",storeId,"sessions",sessionId,"participants",currentUser.uid),{uid:currentUser.uid,displayName,joinedAt:serverTimestamp()});
 return currentUser.uid;
}
async function leaveLive(storeId,sessionId){
 if(!currentUser||!sessionId)return;
 await deleteDoc(doc(db,"liveSessions",storeId,"sessions",sessionId,"participants",currentUser.uid));
}
function listenLiveParticipants(storeId,sessionId,callback,onError){
 if(!sessionId){callback({participants:[],changes:[]});return ()=>{};}
 return onSnapshot(collection(db,"liveSessions",storeId,"sessions",sessionId,"participants"),snap=>callback({participants:snap.docs.map(item=>({id:item.id,...item.data()})),changes:snap.docChanges().map(change=>({type:change.type,id:change.doc.id,...change.doc.data()}))}),onError);
}
function listenLiveComments(storeId,sessionId,callback,onError){
 if(!sessionId){callback([]);return ()=>{};}
 const commentsQuery=query(collection(db,"liveSessions",storeId,"sessions",sessionId,"comments"),orderBy("createdAt","desc"),limit(60));
 return onSnapshot(commentsQuery,snap=>callback(snap.docs.map(item=>({id:item.id,...item.data()})).reverse()),onError);
}
async function sendLiveComment(storeId,sessionId,text){
 if(!currentUser)throw new Error("auth-required");
 const message=String(text||"").trim();
 if(!sessionId||!message||message.length>300)throw new Error("invalid-live-comment");
 const root=await getDoc(doc(db,"liveSessions",storeId));
 if(!root.exists()||root.data().liveActive!==true||root.data().sessionId!==sessionId)throw new Error("live-session-ended");
 if(root.data().commentsEnabled===false)throw new Error("live-comments-disabled");
 if(!(await ownsStore(storeId))){
  const participant=await getDoc(doc(db,"liveSessions",storeId,"sessions",sessionId,"participants",currentUser.uid));
  if(!participant.exists())throw new Error("live-participant-required");
 }
 const displayName=String(currentUser.displayName||currentUser.email||"Client").slice(0,60);
 const ref=await addDoc(collection(db,"liveSessions",storeId,"sessions",sessionId,"comments"),{
  uid:currentUser.uid,displayName,text:message,createdAt:serverTimestamp()
 });
 return ref.id;
}
async function setLiveCommentsEnabled(storeId,sessionId,enabled){
 if(!(await ownsStore(storeId)))throw new Error("permission-denied");
 if(!sessionId)throw new Error("live-session-id-required");
 const ref=doc(db,"liveSessions",storeId),snap=await getDoc(ref);
 if(!snap.exists()||snap.data().liveActive!==true||snap.data().sessionId!==sessionId)throw new Error("live-session-ended");
 await updateDoc(ref,{commentsEnabled:enabled===true,updatedAt:serverTimestamp()});
 return enabled===true;
}
async function listPublicStores(){const snap=await getDocs(query(collection(db,"stores"),where("published","==",true)));return snap.docs.map(d=>({id:d.id,...d.data()})).filter(s=>s.published===true)}
async function getFestivalSettings(){const snap=await getDoc(doc(db,"publicSettings","festivals"));return snap.exists()?snap.data():{occasions:[],autoActivate:true}}
async function listProducts(storeId){const snap=await getDocs(collection(db,"stores",storeId,"products"));return snap.docs.map(d=>({id:d.id,...d.data()}))}
async function getProductEngagement(storeId,productId){
 const base=doc(db,"stores",String(storeId),"products",String(productId));
 const likesRef=collection(base,"likes"),ratingsRef=collection(base,"ratings");
 const likeRef=currentUser?doc(base,"likes",currentUser.uid):null,ratingRef=currentUser?doc(base,"ratings",currentUser.uid):null;
 const [likes,ratings,ownLike,ownRating]=await Promise.all([getDocs(likesRef),getDocs(ratingsRef),likeRef?getDoc(likeRef):Promise.resolve(null),ratingRef?getDoc(ratingRef):Promise.resolve(null)]);
 const rows=ratings.docs.map(d=>({id:d.id,...d.data()})).filter(x=>Number.isInteger(x.stars)&&x.stars>=1&&x.stars<=5);
 const ratingCount=rows.length,ratingValue=ratingCount?rows.reduce((sum,x)=>sum+x.stars,0)/ratingCount:0;
 return{likesCount:likes.size,liked:!!ownLike?.exists(),ratings:rows,ratingCount,ratingValue,ownRating:ownRating?.exists()?Number(ownRating.data().stars)||0:0};
}
async function saveProductRating(storeId,productId,stars){
 if(!currentUser)throw new Error("auth-required");
 const value=Number(stars);if(!Number.isInteger(value)||value<1||value>5)throw new Error("invalid-rating");
 if(await ownsStore(String(storeId)))throw new Error("cannot-rate-own-product");
 const storeSnap=await getDoc(doc(db,"stores",String(storeId)));
 if(!storeSnap.exists()||storeSnap.data().published!==true)throw new Error("product-unavailable");
 const productSnap=await getDoc(doc(db,"stores",String(storeId),"products",String(productId)));
 if(!productSnap.exists()||productSnap.data().available===false)throw new Error("product-unavailable");
 const profile=await getUserProfile().catch(()=>null),authorName=String(profile?.name||currentUser.displayName||"Client DARNA").slice(0,80);
 await setDoc(doc(db,"stores",String(storeId),"products",String(productId),"ratings",currentUser.uid),{authorUid:currentUser.uid,authorName,stars:value,createdAt:serverTimestamp(),updatedAt:serverTimestamp()},{merge:true});
 return true;
}
async function toggleProductLike(storeId,productId){
 if(!currentUser)throw new Error("auth-required");
 const ref=doc(db,"stores",String(storeId),"products",String(productId),"likes",currentUser.uid),snap=await getDoc(ref);
 if(snap.exists()){await deleteDoc(ref);return false}
 await setDoc(ref,{uid:currentUser.uid,createdAt:serverTimestamp()});return true;
}
async function addProductComment(storeId,productId,text){
 if(!currentUser)throw new Error("auth-required");
 const body=String(text||"").trim();if(!body||body.length>500)throw new Error("invalid-comment");
 const profile=await getUserProfile().catch(()=>null),name=String(profile?.name||currentUser.displayName||"Client DARNA").slice(0,80);
 const ref=await addDoc(collection(db,"stores",String(storeId),"products",String(productId),"comments"),{authorUid:currentUser.uid,authorName:name,text:body,createdAt:serverTimestamp(),replyText:"",replyUid:"",replyAt:null});
 return ref.id;
}
async function replyProductComment(storeId,productId,commentId,text){
 if(!currentUser)throw new Error("auth-required");
 if(!(await ownsStore(String(storeId))))throw new Error("permission-denied");
 const body=String(text||"").trim();if(!body||body.length>500)throw new Error("invalid-reply");
 await updateDoc(doc(db,"stores",String(storeId),"products",String(productId),"comments",String(commentId)),{replyText:body,replyUid:currentUser.uid,replyAt:serverTimestamp()});
 return true;
}
async function saveProduct(storeId,product,id){if(!(await ownsStore(storeId)))throw new Error("permission-denied");const ref=id?doc(db,"stores",storeId,"products",id):doc(collection(db,"stores",storeId,"products"));const data={...product,updatedAt:serverTimestamp()};if(!id)data.createdAt=serverTimestamp();await setDoc(ref,data,{merge:true});return ref.id}
async function removeProduct(storeId,id){if(!(await ownsStore(storeId)))throw new Error("permission-denied");const requests=await getDocs(query(collection(db,"featured"),where("sellerUid","==",currentUser.uid)));const featured=requests.docs.filter(item=>item.data().storeId===String(storeId)&&item.data().productId===String(id));for(const item of featured)await deleteDoc(item.ref);await deleteDoc(doc(db,"stores",storeId,"products",id))}
async function listMyFeaturedRequests(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(query(collection(db,"featured"),where("sellerUid","==",currentUser.uid)));return snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))}
async function listMyOfficialPromotionRequests(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(query(collection(db,"officialPromotionRequests"),where("sellerUid","==",currentUser.uid)));return snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))}
async function requestOfficialPromotion(store,product,payment){if(!currentUser)throw new Error("auth-required");if(!(await ownsStore(store?.id)))throw new Error("permission-denied");if(!store?.published)throw new Error("store-not-published");if(!product?.id||product.available===false)throw new Error("product-unavailable");const type=payment?.promotionType,amount=Number(payment?.amount);if(!['image','video'].includes(type)||amount!==(type==='image'?5:10)||!['D17','Flouci'].includes(payment?.paymentMethod)||!String(payment?.paymentReference||'').trim()||!String(payment?.paymentProofUrl||'').startsWith('https://res.cloudinary.com/')||(type==='video'&&!String(payment?.sourceVideoUrl||'').startsWith('https://res.cloudinary.com/')))throw new Error('invalid-payment-details');const existing=await listMyOfficialPromotionRequests();if(existing.some(r=>r.storeId===String(store.id)&&r.productId===String(product.id)&&r.status!=='rejected'))throw new Error('official-promotion-request-exists');const ref=await addDoc(collection(db,'officialPromotionRequests'),{sellerUid:currentUser.uid,storeId:String(store.id),storeName:String(store.store||'').slice(0,70),storeCity:String(store.city||'').slice(0,50),productId:String(product.id),productName:String(product.name||'').slice(0,70),price:Number(product.price||0),discountPrice:product.discountPrice??null,imageUrl:String(product.imageUrl||''),category:String(product.category||store.category||'').slice(0,30),promotionType:type,amount,paymentMethod:payment.paymentMethod,paymentReference:String(payment.paymentReference).slice(0,100),paymentProofUrl:String(payment.paymentProofUrl),sourceVideoUrl:String(payment.sourceVideoUrl||''),paymentStatus:'submitted',status:'pending',createdAt:serverTimestamp(),updatedAt:serverTimestamp()});return ref.id}
async function requestFeaturedProduct(store,product,payment){if(!(await ownsStore(store.id)))throw new Error("permission-denied");if(!store.published)throw new Error("store-not-published");if(product.available===false)throw new Error("product-unavailable");if(!payment||![1,3,7].includes(Number(payment.days))||![2,5,10].includes(Number(payment.amount))||Number(payment.amount)!==({1:2,3:5,7:10}[Number(payment.days)])||!["D17","Flouci"].includes(payment.paymentMethod)||!String(payment.paymentReference||"").trim()||!String(payment.paymentProofUrl||"").startsWith("https://res.cloudinary.com/"))throw new Error("invalid-payment-details");const existing=await listMyFeaturedRequests();if(existing.some(r=>r.storeId===store.id&&r.productId===product.id&&["pending","approved"].includes(r.status)&&(!r.expiresAt||r.expiresAt.toMillis?.()>Date.now())))throw new Error("featured-request-exists");const ref=await addDoc(collection(db,"featured"),{sellerUid:currentUser.uid,storeId:store.id,storeName:String(store.store||"").slice(0,70),storeCity:String(store.city||"").slice(0,50),productId:String(product.id),productName:String(product.name||"").slice(0,70),price:Number(product.price||0),discountPrice:product.discountPrice??null,imageUrl:String(product.imageUrl||""),category:String(product.category||store.category||"").slice(0,30),packageDays:Number(payment.days),packageAmount:Number(payment.amount),paymentMethod:payment.paymentMethod,paymentReference:String(payment.paymentReference).slice(0,100),paymentProofUrl:String(payment.paymentProofUrl),paymentStatus:"submitted",status:"pending",createdAt:serverTimestamp(),updatedAt:serverTimestamp()});return ref.id}
async function listMonthlyAwards(){
 const now=Date.now();
 const snap=await getDocs(query(collection(db,"monthlyAwards"),where("status","==","active")));
 const rows=snap.docs.map(d=>({id:d.id,...d.data()})).filter(a=>!!a.awardWeek).filter(a=>{const start=a.startsAt?.toMillis?.()??(a.startsAt instanceof Date?a.startsAt.getTime():NaN);const end=a.expiresAt?.toMillis?.()??(a.expiresAt instanceof Date?a.expiresAt.getTime():NaN);return Number.isFinite(start)&&Number.isFinite(end)&&start<=now&&end>now;});
 const valid=await Promise.all(rows.map(async award=>{
  try{
   const storeSnap=await getDoc(doc(db,"stores",String(award.storeId)));
   if(!storeSnap.exists()){console.warn("DARNA monthly award skipped: store document missing",award.id,award.storeId);return null;}
   const store={id:storeSnap.id,...storeSnap.data()};
   if(store.published!==true){console.warn("DARNA monthly award skipped: store is not published",award.id,award.storeId,store.published);return null;}
   const ids=Array.isArray(award.productIds)?award.productIds.slice(0,8):[];
   const products=await Promise.all(ids.map(async id=>{const p=await getDoc(doc(db,"stores",store.id,"products",String(id)));if(!p.exists()){console.warn("DARNA monthly award product missing",award.id,id);return null;}if(p.data().available===false){console.warn("DARNA monthly award product unavailable",award.id,id);return null;}return {id:p.id,...p.data()}}));
   const candidateIds=Array.isArray(award.candidateStoreIds)?award.candidateStoreIds.slice(0,12):[award.storeId];
   const candidateStores=await Promise.all(candidateIds.map(async id=>{try{const s=await getDoc(doc(db,"stores",String(id)));if(!s.exists()||s.data().published!==true)return null;return {id:s.id,...s.data()}}catch(e){console.warn("DARNA award candidate skipped",id,e);return null}}));
   return {...award,store,products:products.filter(Boolean),candidateStores:candidateStores.filter(Boolean)};
  }catch(error){console.error("DARNA monthly award validation failed:",award.id,error);throw new Error("award "+award.id+": "+(error?.code||error?.message||"validation-failed"))}
 }));
 return valid.filter(a=>a&&a.products.length).sort((a,b)=>String(b.awardWeek||"").localeCompare(String(a.awardWeek||"")));
}
async function hasSeenWeeklyAwardCeremony(week){
 const key="darna-award-ceremony-v3:"+(currentUser?.uid||"guest")+":"+String(week||"");
 if(currentUser){try{const snap=await getDoc(doc(db,"awardCeremonyViews",currentUser.uid+"_"+String(week||"")+"_v3"));if(snap.exists())return true}catch(e){console.warn("Weekly ceremony server check unavailable; using device fallback",e)}}
 try{return localStorage.getItem(key)==="1"}catch(_){return false}
}
async function markWeeklyAwardCeremonySeen(week){
 const clean=String(week||"");if(!/^\d{4}-W\d{2}$/.test(clean))throw new Error("invalid-award-week");
 const key="darna-award-ceremony-v3:"+(currentUser?.uid||"guest")+":"+clean;
 if(currentUser){try{const ref=doc(db,"awardCeremonyViews",currentUser.uid+"_"+clean+"_v3"),snap=await getDoc(ref);if(!snap.exists())await setDoc(ref,{uid:currentUser.uid,week:clean,seenAt:serverTimestamp()});return true}catch(e){console.warn("Weekly ceremony server mark unavailable; using device fallback",e)}}
 try{localStorage.setItem(key,"1")}catch(_){}return true
}

function listenFeaturedProducts(callback,onError){return onSnapshot(query(collection(db,"featured"),where("status","==","approved")),async snap=>{const now=Date.now(),approved=snap.docs.map(d=>({id:d.id,...d.data()})).filter(r=>r.expiresAt?.toMillis?.()>now&&r.startsAt?.toMillis?.()<=now);const checked=await Promise.all(approved.map(async r=>{try{const productSnap=await getDoc(doc(db,"stores",r.storeId,"products",r.productId));if(!productSnap.exists())return null;const product=productSnap.data();if(product.available===false)return null;return {...r,productName:product.name||r.productName,price:Number(product.price??r.price??0),discountPrice:product.discountPrice??null,imageUrl:product.imageUrl||r.imageUrl||"",category:product.category||r.category||""}}catch(error){console.warn("Featured product validation:",r.id,error);return null}}));callback(checked.filter(Boolean).sort((a,b)=>(a.createdAt?.seconds||0)-(b.createdAt?.seconds||0)).slice(0,5))},onError)}
async function listFeaturedProducts(){const snap=await getDocs(query(collection(db,"featured"),where("status","==","approved")));const now=Date.now();const approved=snap.docs.map(d=>({id:d.id,...d.data()})).filter(r=>r.expiresAt?.toMillis?.()>now&&r.startsAt?.toMillis?.()<=now);const checked=await Promise.all(approved.map(async r=>{try{const productSnap=await getDoc(doc(db,"stores",r.storeId,"products",r.productId));if(!productSnap.exists())return null;const product=productSnap.data();if(product.available===false)return null;return {...r,productName:product.name||r.productName,price:Number(product.price??r.price??0),discountPrice:product.discountPrice??null,imageUrl:product.imageUrl||r.imageUrl||"",category:product.category||r.category||""}}catch(error){console.warn("Featured product validation:",r.id,error);return null}}));return checked.filter(Boolean).sort((a,b)=>(a.createdAt?.seconds||0)-(b.createdAt?.seconds||0)).slice(0,5)}

async function listStoreRatings(storeId){const snap=await getDocs(collection(db,"stores",storeId,"ratings"));return snap.docs.map(d=>({id:d.id,...d.data()}))}
async function saveStoreRating(storeId,stars){if(!currentUser)throw new Error("auth-required");if(!Number.isInteger(stars)||stars<1||stars>5)throw new Error("invalid-rating");if(await ownsStore(storeId))throw new Error("cannot-rate-own-store");await setDoc(doc(db,"stores",storeId,"ratings",currentUser.uid),{stars,updatedAt:serverTimestamp()})}
async function createPriceOffer(o){if(!currentUser)throw new Error("auth-required");const storeSnap=await getDoc(doc(db,"stores",String(o?.storeId||"")));if(!storeSnap.exists()||storeSnap.data().published!==true)throw new Error("store-unavailable");const sellerUid=String(storeSnap.data().ownerUid||o.storeId);if(!o||currentUser.uid===sellerUid)throw new Error("invalid-offer");const original=Number(o.originalPrice),price=Number(o.offerPrice);if(!Number.isFinite(original)||!Number.isFinite(price)||price<=0||price>=original)throw new Error("invalid-offer-price");const ref=await addDoc(collection(db,"priceOffers"),{storeId:o.storeId,sellerUid,customerUid:currentUser.uid,storeName:String(o.storeName||"").slice(0,70),customerName:String(currentUser.displayName||currentUser.email||"Client").slice(0,80),productId:String(o.productId).slice(0,128),productName:String(o.productName||"").slice(0,70),imageUrl:String(o.imageUrl||"").slice(0,500),originalPrice:original,offerPrice:Number(price.toFixed(3)),status:"pending",lastOfferBy:"customer",negotiationCount:1,createdAt:serverTimestamp(),updatedAt:serverTimestamp()});return ref.id}
async function listStorePriceOffers(storeId){if(!(await ownsStore(storeId)))throw new Error("permission-denied");const snap=await getDocs(query(collection(db,"priceOffers"),where("sellerUid","==",currentUser.uid)));return snap.docs.map(d=>({id:d.id,...d.data()})).filter(offer=>offer.storeId===String(storeId)).sort((x,y)=>(y.updatedAt?.seconds||0)-(x.updatedAt?.seconds||0))}
async function listCustomerPriceOffers(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(query(collection(db,"priceOffers"),where("customerUid","==",currentUser.uid)));return snap.docs.map(d=>({id:d.id,...d.data()})).sort((x,y)=>(y.updatedAt?.seconds||0)-(x.updatedAt?.seconds||0))}
async function respondPriceOffer(id,action,amount){if(!currentUser)throw new Error("auth-required");const ref=doc(db,"priceOffers",id),snap=await getDoc(ref);if(!snap.exists())throw new Error("offer-not-found");const o=snap.data(),seller=currentUser.uid===o.sellerUid,customer=currentUser.uid===o.customerUid;if(!seller&&!customer)throw new Error("permission-denied");const patch={updatedAt:serverTimestamp()};if(seller){if(o.status!=="pending"||o.lastOfferBy!=="customer")throw new Error("not-your-turn");if(action==="accept"){patch.status="accepted";patch.agreedPrice=o.offerPrice;patch.decidedBy="seller"}else if(action==="reject"){patch.status="rejected";patch.decidedBy="seller"}else if(action==="counter"){const n=Number(amount);if(!Number.isFinite(n)||n<=0||n>=o.originalPrice)throw new Error("invalid-counter-price");patch.counterPrice=Number(n.toFixed(3));patch.status="countered";patch.lastOfferBy="seller";patch.negotiationCount=(o.negotiationCount||1)+1}else throw new Error("invalid-action")}else{if(o.status!=="countered"||o.lastOfferBy!=="seller")throw new Error("not-your-turn");if(action==="accept-counter"){patch.status="accepted";patch.agreedPrice=o.counterPrice;patch.decidedBy="customer"}else if(action==="reject"){patch.status="rejected";patch.decidedBy="customer"}else if(action==="counter"){const n=Number(amount);if(!Number.isFinite(n)||n<=0||n>=o.originalPrice)throw new Error("invalid-counter-price");patch.offerPrice=Number(n.toFixed(3));patch.counterPrice=null;patch.status="pending";patch.lastOfferBy="customer";patch.negotiationCount=(o.negotiationCount||1)+1}else throw new Error("invalid-action")}await updateDoc(ref,patch);return true}
async function listMyLoyaltyTransactions(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(query(collection(db,"loyaltyTransactions"),where("customerUid","==",currentUser.uid)));return snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))}

async function createLoyaltyRedemption(storeId,rewardTitle,points){
 if(!currentUser)throw new Error("auth-required");
 const amount=Math.floor(Number(points)||0),title=String(rewardTitle||"").trim().slice(0,70);
 if(!storeId||!title||amount<1||amount>100000)throw new Error("invalid-loyalty-reward");
 const programSnap=await getDoc(doc(db,"loyaltyPrograms",String(storeId)));
 if(!programSnap.exists())throw new Error("loyalty-program-not-found");
 const program=programSnap.data();
 if(program.enabled!==true||program.adminEnabled!==true)throw new Error("loyalty-program-disabled");
 const reward=(Array.isArray(program.rewards)?program.rewards:[]).find(x=>String(x.title||"")===title&&Number(x.points)===amount);
 if(!reward)throw new Error("loyalty-reward-not-found");
 const rewardType=["discount_fixed","discount_percent","free_delivery","free_gift"].includes(reward.type)?reward.type:"free_gift";
 const rewardValue=Math.max(0,Math.min(1000,Number(reward.value)||0));
 const txSnap=await getDocs(query(collection(db,"loyaltyTransactions"),where("customerUid","==",currentUser.uid),where("storeId","==",String(storeId))));
 const balance=txSnap.docs.reduce((sum,d)=>sum+Number(d.data().points||0),0);
 if(balance<amount)throw new Error("loyalty-insufficient-points");
 const storeSnap=await getDoc(doc(db,"stores",String(storeId)));
 if(!storeSnap.exists())throw new Error("store-not-found");
 const store=storeSnap.data(),storeUid=String(store.ownerUid||storeId);
 if(storeUid===currentUser.uid)throw new Error("own-store");
 const ref=await addDoc(collection(db,"loyaltyRedemptions"),{storeId:String(storeId),storeUid,customerUid:currentUser.uid,customerName:String(currentUser.displayName||currentUser.email||"Client").slice(0,80),rewardTitle:title,points:amount,reward:{...reward},rewardType,rewardValue,status:"pending",createdAt:serverTimestamp()});
 return ref.id;
}
async function listAvailableLoyaltyCoupons(storeId){
 if(!currentUser)throw new Error("auth-required");
 const snap=await getDocs(query(collection(db,"loyaltyRedemptions"),where("customerUid","==",currentUser.uid),where("storeId","==",String(storeId))));
 return snap.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.status==="approved"&&x.couponStatus==="available");
}
async function listStoreLoyaltyRedemptions(storeId){
 if(!(await ownsStore(storeId)))throw new Error("permission-denied");
 const snap=await getDocs(query(collection(db,"loyaltyRedemptions"),where("storeUid","==",currentUser.uid)));
 return snap.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.storeId===String(storeId)).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
}
async function reviewLoyaltyRedemption(redemptionId,status){
 if(!currentUser)throw new Error("auth-required");
 if(!["approved","rejected"].includes(status))throw new Error("invalid-redemption-status");
 const ref=doc(db,"loyaltyRedemptions",String(redemptionId)),snap=await getDoc(ref);
 if(!snap.exists())throw new Error("redemption-not-found");
 const item=snap.data();
 if(!(await ownsStore(item.storeId))||item.storeUid!==currentUser.uid)throw new Error("permission-denied");
 if(item.status!=="pending")throw new Error("redemption-already-reviewed");
 const programSnap=await getDoc(doc(db,"loyaltyPrograms",String(item.storeId)));
 if(status==="approved"){
  if(!programSnap.exists()||programSnap.data().enabled!==true||programSnap.data().adminEnabled!==true)throw new Error("loyalty-program-disabled");
  if(!(Array.isArray(programSnap.data().rewards)?programSnap.data().rewards:[]).some(x=>String(x.title||"")===String(item.rewardTitle||"")&&Number(x.points)===Number(item.points)))throw new Error("loyalty-reward-not-found");
 }
 const batch=writeBatch(db);
 batch.update(ref,{status,reviewedAt:serverTimestamp(),reviewedBy:currentUser.uid,...(status==="approved"?{couponStatus:"available",rewardType:item.rewardType||item.reward?.type||"free_gift",rewardValue:Number(item.rewardValue??item.reward?.value)||0}:{})});
 if(status==="approved"){
  const txSnap=await getDocs(query(collection(db,"loyaltyTransactions"),where("customerUid","==",item.customerUid),where("storeId","==",item.storeId),where("storeUid","==",currentUser.uid)));
  const balance=txSnap.docs.reduce((sum,d)=>sum+Number(d.data().points||0),0);
  if(balance<Number(item.points||0))throw new Error("loyalty-insufficient-points");
  const txId=String(redemptionId)+"_redeem",txRef=doc(db,"loyaltyTransactions",txId);
  if((await getDoc(txRef)).exists())throw new Error("loyalty-redemption-already-deducted");
  batch.set(txRef,{storeId:String(item.storeId),storeUid:currentUser.uid,customerUid:String(item.customerUid),redemptionId:String(redemptionId),points:-Math.abs(Math.floor(Number(item.points))),type:"redeem",description:"Reward redeemed: "+String(item.rewardTitle||"").slice(0,70),createdAt:serverTimestamp(),createdBy:currentUser.uid});
 }
 await batch.commit();
 return true;
}
async function listActiveLoyaltyPrograms(){const snap=await getDocs(query(collection(db,"loyaltyPrograms"),where("enabled","==",true),where("adminEnabled","==",true)));return snap.docs.map(d=>({id:d.id,...d.data()})).filter(x=>x.enabled===true&&x.adminEnabled!==false)}
async function getMyLoyaltyProgram(){if(!currentUser)throw new Error("auth-required");const store=await getMyStore();if(!store)return null;const snap=await getDoc(doc(db,"loyaltyPrograms",store.id));return snap.exists()?{id:snap.id,...snap.data()}:null}
async function saveMyLoyaltyProgram(input){if(!currentUser)throw new Error("auth-required");const store=await getMyStore();if(!store)throw new Error("store-not-found");const pointsPerTnd=Number(input.pointsPerTnd),minimumOrder=Number(input.minimumOrder);if(!Number.isFinite(pointsPerTnd)||pointsPerTnd<0||pointsPerTnd>100||!Number.isFinite(minimumOrder)||minimumOrder<0||minimumOrder>10000)throw new Error("invalid-loyalty-settings");const rewards=(Array.isArray(input.rewards)?input.rewards:[]).map(x=>({title:String(x.title||"").trim().slice(0,70),points:Math.floor(Number(x.points)||0),description:String(x.description||"").trim().slice(0,180),type:["discount_fixed","discount_percent","free_delivery","free_gift"].includes(x.type)?x.type:"free_gift",value:Math.max(0,Math.min(1000,Number(x.value)||0)),...(x.type==="free_gift"&&x.giftProductId?{giftProductId:String(x.giftProductId).slice(0,128),giftProductName:String(x.giftProductName||"").slice(0,70),giftProductImageUrl:String(x.giftProductImageUrl||"").slice(0,500),giftProductPrice:Math.max(0,Number(x.giftProductPrice)||0)}:{})})).filter(x=>x.title&&x.points>0&&x.points<=100000).slice(0,20);const ref=doc(db,"loyaltyPrograms",store.id),previous=await getDoc(ref),data={storeId:store.id,storeUid:currentUser.uid,storeName:String(store.store||store.storeName||"").slice(0,70),enabled:input.enabled===true,pointsPerTnd,minimumOrder,rewards,updatedAt:serverTimestamp(),updatedBy:currentUser.uid};if(!previous.exists())Object.assign(data,{adminEnabled:true,adminNote:"",createdAt:serverTimestamp()});await setDoc(ref,data,{merge:true});return{id:store.id,...data}}
async function createOrder(order){
 if(!currentUser)throw new Error("auth-required");
 const storeId=String(order.storeId),storeSnap=await getDoc(doc(db,"stores",storeId));
 if(!storeSnap.exists()||storeSnap.data().published!==true)throw new Error("store-unavailable");
 const sellerUid=String(storeSnap.data().ownerUid||storeId);
 if(sellerUid===currentUser.uid)throw new Error("own-store");
 const orderRef=doc(collection(db,"orders")),batch=writeBatch(db);
 const payload={...order,sellerUid,customerUid:currentUser.uid,status:"pending",createdAt:serverTimestamp(),updatedAt:serverTimestamp()};
 if(order.loyaltyRedemptionId){
  const redemptionRef=doc(db,"loyaltyRedemptions",String(order.loyaltyRedemptionId)),redemptionSnap=await getDoc(redemptionRef);
  if(!redemptionSnap.exists())throw new Error("loyalty-coupon-not-found");
  const coupon=redemptionSnap.data();
  if(coupon.customerUid!==currentUser.uid||coupon.storeId!==storeId||coupon.status!=="approved"||coupon.couponStatus!=="available")throw new Error("loyalty-coupon-unavailable");
  const type=coupon.rewardType||"free_gift",value=Number(coupon.rewardValue)||0,sub=Number(order.subtotal),fee=Number(order.deliveryFee||0);
  const expectedDiscount=type==="discount_fixed"?Math.min(sub,value):type==="discount_percent"?Math.min(sub,Number((sub*value/100).toFixed(3))):0;
  const expectedDeliveryDiscount=type==="free_delivery"&&order.deliveryMethod==="delivery"?fee:0;
  const discount=Number(Number(order.loyaltyDiscount||0).toFixed(3)),deliveryDiscount=Number(Number(order.loyaltyDeliveryDiscount||0).toFixed(3));
  const expectedTotal=Number((sub-expectedDiscount+fee-expectedDeliveryDiscount).toFixed(3));
  if(discount!==Number(expectedDiscount.toFixed(3))||deliveryDiscount!==Number(expectedDeliveryDiscount.toFixed(3))||Number(Number(order.total).toFixed(3))!==expectedTotal)throw new Error("loyalty-coupon-total-mismatch");
  payload.loyaltyRewardType=type;payload.loyaltyRedemptionId=String(order.loyaltyRedemptionId);payload.loyaltyDiscount=discount;payload.loyaltyDeliveryDiscount=deliveryDiscount;
  if(type==="free_gift"){
   const gift=coupon.reward||{},giftId=String(gift.giftProductId||"");
   if(!giftId||!gift.giftProductName)throw new Error("loyalty-gift-not-configured");
   const giftSnap=await getDoc(doc(db,"stores",storeId,"products",giftId));
   if(!giftSnap.exists()||giftSnap.data().available===false||giftSnap.data().name!==gift.giftProductName)throw new Error("loyalty-gift-unavailable");
   const product=giftSnap.data();
   payload.items=[...(Array.isArray(order.items)?order.items:[]),{productId:giftId,name:String(product.name),quantity:1,unit:"piece",unitPrice:0,imageUrl:String(product.imageUrl||""),isLoyaltyGift:true}];
  }
  batch.update(redemptionRef,{couponStatus:"used",usedOrderId:orderRef.id,usedAt:serverTimestamp()});
 }else if(Number(order.loyaltyDiscount||0)!==0||Number(order.loyaltyDeliveryDiscount||0)!==0)throw new Error("loyalty-coupon-required");
 batch.set(orderRef,payload);
 await batch.commit();
 await notifySafely("order-created",{orderId:orderRef.id});
 return orderRef.id;
}
async function listCustomerOrders(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(query(collection(db,"orders"),where("customerUid","==",currentUser.uid)));return snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))}
async function listStoreOrders(storeId){if(!(await ownsStore(storeId)))throw new Error("permission-denied");const snap=await getDocs(query(collection(db,"orders"),where("sellerUid","==",currentUser.uid)));return snap.docs.map(d=>({id:d.id,...d.data()})).filter(order=>order.storeId===String(storeId)).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))}
async function getMyPendingOrderCount(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(query(collection(db,"orders"),where("sellerUid","==",currentUser.uid)));return snap.docs.filter(d=>d.data().status==="pending").length}
function listenStoreOrders(storeId,callback,onError){if(!currentUser)throw new Error("auth-required");return onSnapshot(query(collection(db,"orders"),where("sellerUid","==",currentUser.uid)),snap=>callback(snap.docs.map(d=>({id:d.id,...d.data()})).filter(order=>order.storeId===String(storeId)).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))),onError)}
async function updateOrderStatus(orderId,status,storeId=null){if(!currentUser)throw new Error("auth-required");if(!["confirmed","rejected","preparing","ready","completed"].includes(status))throw new Error("invalid-status");const orderRef=doc(db,"orders",orderId),orderSnap=await getDoc(orderRef);if(!orderSnap.exists())throw new Error("order-not-found");const order=orderSnap.data();if(order.sellerUid!==currentUser.uid||(storeId&&order.storeId!==String(storeId)))throw new Error("permission-denied");const batch=writeBatch(db);batch.update(orderRef,{status,updatedAt:serverTimestamp()});if(status==="completed"){const programSnap=await getDoc(doc(db,"loyaltyPrograms",String(order.storeId)));if(programSnap.exists()){const program=programSnap.data(),total=Number(order.total||0),points=Math.floor(total*Number(program.pointsPerTnd||0));if(program.enabled===true&&program.adminEnabled!==false&&total>=Number(program.minimumOrder||0)&&points>0){const txRef=doc(db,"loyaltyTransactions",orderId+"_earn"),txSnap=await getDoc(txRef);if(!txSnap.exists())batch.set(txRef,{storeId:String(order.storeId),storeUid:currentUser.uid,customerUid:String(order.customerUid),orderId:String(orderId),points,type:"earn",description:"Points earned for completed order",createdAt:serverTimestamp(),createdBy:currentUser.uid})}}}await batch.commit();await notifySafely("order-status",{orderId,status})}
async function getOrCreateConversation(store){if(!currentUser)throw new Error("auth-required");const ownerUid=String(store.ownerUid||store.id);if(currentUser.uid===ownerUid)throw new Error("own-store");const id=store.id+"_"+currentUser.uid;const ref=doc(db,"conversations",id);const snap=await getDoc(ref);if(!snap.exists())await setDoc(ref,{storeId:store.id,sellerUid:ownerUid,customerUid:currentUser.uid,storeName:store.store||"",sellerName:store.owner||"",customerName:String(currentUser.displayName||currentUser.email||"Client").slice(0,80),updatedAt:serverTimestamp(),lastMessage:""});return id}
async function listMyConversations(){if(!currentUser)throw new Error("auth-required");const [a,b]=await Promise.all([getDocs(query(collection(db,"conversations"),where("customerUid","==",currentUser.uid))),getDocs(query(collection(db,"conversations"),where("sellerUid","==",currentUser.uid)))]);const map=new Map();[...a.docs,...b.docs].forEach(d=>map.set(d.id,{id:d.id,...d.data()}));return [...map.values()].sort((x,y)=>(y.updatedAt?.seconds||0)-(x.updatedAt?.seconds||0))}
async function sendChatMessage(conversationId,text){if(!currentUser)throw new Error("auth-required");const clean=String(text||"").trim();if(!conversationId||!clean||clean.length>4000)throw new Error("invalid-message");const messageRef=await addDoc(collection(db,"conversations",conversationId,"messages"),{senderUid:currentUser.uid,senderName:String(currentUser.displayName||currentUser.email||"Utilisateur").slice(0,80),text:clean,createdAt:serverTimestamp()});try{await updateDoc(doc(db,"conversations",conversationId),{lastMessage:clean.slice(0,120),updatedAt:serverTimestamp()})}catch(error){console.warn("DARNA chat: message saved but conversation preview could not be updated:",error?.code||error?.message||error)}await notifySafely("message",{conversationId,messageId:messageRef.id});return messageRef.id}
async function getUnreadChatCount(seenIds=[]){if(!currentUser)throw new Error("auth-required");const conversations=await listMyConversations();const seen=new Set(Array.isArray(seenIds)?seenIds:[]);let count=0;await Promise.all(conversations.map(async conversation=>{try{const snap=await getDocs(query(collection(db,"conversations",conversation.id,"messages"),orderBy("createdAt","desc"),limit(1)));if(snap.empty)return;const latest=snap.docs[0];if(latest.data().senderUid!==currentUser.uid&&!seen.has(conversation.id+":"+latest.id))count++}catch(error){console.warn("DARNA unread chat count:",conversation.id,error?.message||error)}}));return count}
function listenChatMessages(conversationId,callback,onError){if(!currentUser)throw new Error("auth-required");return onSnapshot(query(collection(db,"conversations",conversationId,"messages"),orderBy("createdAt","asc")),snap=>callback(snap.docs.map(d=>({id:d.id,...d.data()}))),onError)}

async function reportStore(storeId,storeName,reason,details=''){if(!currentUser)throw new Error('auth-required');const cleanReason=String(reason||'').trim(),cleanDetails=String(details||'').trim();if(!cleanReason||cleanReason.length>80||cleanDetails.length>500)throw new Error('invalid-report');const ref=await addDoc(collection(db,'reports'),{storeId:String(storeId).slice(0,128),storeName:String(storeName||'').slice(0,70),reporterUid:currentUser.uid,reason:cleanReason,details:cleanDetails,createdAt:serverTimestamp()});return ref.id}
async function askSupportAI(messages,userRole,appContext={}){
 if(!currentUser)throw new Error("auth-required");
 const idToken=await currentUser.getIdToken();
 const response=await fetch("https://darna-mall-ai-support.mmzhoussem.workers.dev/chat",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+idToken},body:JSON.stringify({messages,userRole,appContext})});
 const result=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(result.error||"support-ai-"+response.status);
 return result;
}
async function getOrCreateSupportChat(userRole){
 if(!currentUser)throw new Error("auth-required");
 const ref=doc(db,"supportChats",currentUser.uid),snap=await getDoc(ref);
 if(!snap.exists())await setDoc(ref,{uid:currentUser.uid,userRole:userRole==="seller"?"seller":"customer",status:"active",aiMode:"ai",lastMessage:"",createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
 else if(!snap.data().aiMode)await updateDoc(ref,{aiMode:"ai",updatedAt:serverTimestamp()});
 return currentUser.uid;
}
async function getSupportChatState(){
 if(!currentUser)throw new Error("auth-required");
 const snap=await getDoc(doc(db,"supportChats",currentUser.uid));
 if(!snap.exists())throw new Error("support-chat-not-found");
 return {aiMode:snap.data().aiMode==="human"?"human":"ai",status:snap.data().status||"active"};
}
function listenSupportChatState(uid,callback,onError){
 return onSnapshot(doc(db,"supportChats",uid),snap=>{if(snap.exists())callback({aiMode:snap.data().aiMode==="human"?"human":"ai",status:snap.data().status||"active"})},onError);
}
async function sendSupportMessage(text,senderRole="user",meta={}){
 if(!currentUser)throw new Error("auth-required");
 const clean=String(text||"").trim();if(!clean||clean.length>1800)throw new Error("invalid-message");
 const uid=currentUser.uid,chatRef=doc(db,"supportChats",uid);
 const role=["user","assistant"].includes(senderRole)?senderRole:"user";
 const data={senderUid:role==="assistant"?"darna-ai":uid,senderRole:role,senderName:role==="assistant"?"DARNA AI":String(currentUser.displayName||currentUser.email||"Utilisateur").slice(0,80),text:clean,createdAt:serverTimestamp()};
 if(role==="assistant"&&meta.escalationRequested===true){data.escalationRequested=true;data.category=String(meta.category||"other");data.summary=String(meta.summary||"").slice(0,240);data.priority=String(meta.priority||"normal");}
 const batch=writeBatch(db),messageRef=doc(collection(db,"supportChats",uid,"messages"));
 batch.set(messageRef,data);batch.update(chatRef,{lastMessage:clean.slice(0,120),updatedAt:serverTimestamp()});await batch.commit();return messageRef.id;
}
function listenSupportMessages(uid,callback,onError){
 if(!currentUser||uid!==currentUser.uid)throw new Error("permission-denied");
 return onSnapshot(query(collection(db,"supportChats",uid,"messages"),orderBy("createdAt","asc")),snap=>callback(snap.docs.map(d=>({id:d.id,...d.data()}))),onError);
}
async function createSupportTicket(details){
 if(!currentUser)throw new Error("auth-required");
 if(details?.consent!==true)throw new Error("support-consent-required");
 const uid=currentUser.uid,chatRef=doc(db,"supportChats",uid),chatSnap=await getDoc(chatRef);
 if(!chatSnap.exists())throw new Error("support-chat-not-found");
 const recent=await getDocs(query(collection(db,"supportChats",uid,"messages"),orderBy("createdAt","desc")));
 const lastEscalation=recent.docs.map(d=>d.data()).find(m=>m.senderRole==="assistant"&&m.escalationRequested===true);
 if(!lastEscalation)throw new Error("support-escalation-not-found");
 const ticket=await addDoc(collection(db,"supportTickets"),{uid,chatId:uid,userRole:chatSnap.data().userRole||"customer",category:String(lastEscalation.category||"other"),summary:String(lastEscalation.summary||details.summary||"Assistance requise").slice(0,240),priority:["low","normal","high"].includes(lastEscalation.priority)?lastEscalation.priority:"normal",status:"open",consent:true,consentAt:serverTimestamp(),createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
 await updateDoc(chatRef,{status:"awaiting_admin",updatedAt:serverTimestamp()});
 return ticket.id;
}
async function getMySupportTickets(){
 if(!currentUser)throw new Error("auth-required");
 const snap=await getDocs(query(collection(db,"supportTickets"),where("uid","==",currentUser.uid)));
 return snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0));
}

async function getPublicProfile(uid){const snap=await getDoc(doc(db,"publicProfiles",String(uid)));return snap.exists()?snap.data():null}
async function getPublicStore(storeId){const snap=await getDoc(doc(db,"stores",String(storeId)));return snap.exists()?{id:snap.id,...snap.data()}:null}
async function listOwnerStores(uid){const owner=String(uid||"");if(!owner)return [];const isOwn=!!currentUser&&currentUser.uid===owner;let stores=[];if(isOwn){const snap=await getDocs(query(collection(db,"stores"),where("ownerUid","==",owner)));stores=snap.docs.map(d=>({id:d.id,...d.data()}));if(!stores.some(s=>s.id===owner)){const legacy=await getDoc(doc(db,"stores",owner));if(legacy.exists())stores.unshift({id:legacy.id,...legacy.data()})}}else{const publicStores=await listPublicStores();stores=publicStores.filter(s=>s.ownerUid===owner||s.id===owner)}return stores}
async function getFollowStats(uid){const [followers,following]=await Promise.all([getDocs(collection(db,"users",String(uid),"followers")),getDocs(collection(db,"users",String(uid),"following"))]);return{followers:followers.size,following:following.size}}
async function isFollowingOwner(ownerUid){if(!currentUser)throw new Error("auth-required");if(currentUser.uid===String(ownerUid))return false;const snap=await getDoc(doc(db,"users",currentUser.uid,"following",String(ownerUid)));return snap.exists()}
async function followOwner(ownerUid){if(!currentUser)throw new Error("auth-required");const owner=String(ownerUid);if(!owner||owner===currentUser.uid)throw new Error("cannot-follow-self");const profile=await getDoc(doc(db,"publicProfiles",owner));if(!profile.exists())throw new Error("profile-not-found");const batch=writeBatch(db);batch.set(doc(db,"users",owner,"followers",currentUser.uid),{followerUid:currentUser.uid,createdAt:serverTimestamp()});batch.set(doc(db,"users",currentUser.uid,"following",owner),{ownerUid:owner,createdAt:serverTimestamp()});await batch.commit();return true}
async function unfollowOwner(ownerUid){if(!currentUser)throw new Error("auth-required");const owner=String(ownerUid);if(owner===currentUser.uid)throw new Error("cannot-follow-self");const batch=writeBatch(db);batch.delete(doc(db,"users",owner,"followers",currentUser.uid));batch.delete(doc(db,"users",currentUser.uid,"following",owner));await batch.commit();return true}
async function listFollowingOwners(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(collection(db,"users",currentUser.uid,"following"));return snap.docs.map(d=>({uid:d.id,...d.data()}))}
async function listFavoriteKeys(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(collection(db,"users",currentUser.uid,"favorites"));return snap.docs.map(d=>d.id)}
async function saveFavorite(storeId,productId){if(!currentUser)throw new Error("auth-required");const key=String(storeId)+"_"+String(productId);await setDoc(doc(db,"users",currentUser.uid,"favorites",key),{storeId:String(storeId),productId:String(productId),createdAt:serverTimestamp()},{merge:true});return key}
async function removeFavorite(key){if(!currentUser)throw new Error("auth-required");await deleteDoc(doc(db,"users",currentUser.uid,"favorites",String(key)));return true}
async function getUserProfile(){if(!currentUser)throw new Error("auth-required");const snap=await getDoc(doc(db,"users",currentUser.uid));return snap.exists()?snap.data():null}
async function saveUserProfile(profile){
 if(!currentUser)throw new Error("auth-required");
 const previousUserSnap=await getDoc(doc(db,"users",currentUser.uid)),previousUser=previousUserSnap.exists()?previousUserSnap.data():{};
 const publicRef=doc(db,"publicProfiles",currentUser.uid),previousSnap=await getDoc(publicRef),previous=previousSnap.exists()?previousSnap.data():{};
 const photoURL=String(profile.photoURL??previous.photoURL??previousUser.photoURL??currentUser.photoURL??"").slice(0,500);
 const coverURL=String(profile.coverURL??previous.coverURL??previousUser.coverURL??"").slice(0,500);
 const username=String(profile.username??previous.username??"").trim().replace(/^@/,"").toLowerCase().slice(0,24);
 if(username&&!/^[a-z0-9_]{3,24}$/.test(username))throw new Error("invalid-username");
 const oldUsername=String(previous.username||"").trim().replace(/^@/,"").toLowerCase();
 const data={...profile,username,photoURL,coverURL,uid:currentUser.uid,updatedAt:serverTimestamp()};
 const userRef=doc(db,"users",currentUser.uid),usernameRef=username?doc(db,"usernames",username):null,oldUsernameRef=oldUsername&&oldUsername!==username?doc(db,"usernames",oldUsername):null;
 if(username){
  const legacyMatches=await getDocs(query(collection(db,"publicProfiles"),where("username","==",username),limit(3)));
  if(legacyMatches.docs.some(item=>item.id!==currentUser.uid))throw new Error("username-taken");
 }
 await runTransaction(db,async transaction=>{
  let reserved=null,oldReserved=null;
  if(username)reserved=await transaction.get(usernameRef);
  if(oldUsernameRef)oldReserved=await transaction.get(oldUsernameRef);
  if(reserved?.exists()&&reserved.data().uid!==currentUser.uid)throw new Error("username-taken");
  transaction.set(userRef,data,{merge:true});
  transaction.set(publicRef,{uid:currentUser.uid,name:String(profile.name??previous.name??currentUser.displayName??"").slice(0,80),displayName:String(currentUser.displayName||"").slice(0,80),photoURL,coverURL,username,bio:String(profile.bio??previous.bio??"").slice(0,240),updatedAt:serverTimestamp()},{merge:true});
  if(username&&!reserved?.exists())transaction.set(usernameRef,{uid:currentUser.uid,createdAt:serverTimestamp()});
  // Keep the previous username reserved by the same stable UID.
  // The edge router resolves this historical reservation to the current public profile.
  if(oldUsernameRef&&(!oldReserved?.exists()||oldReserved.data().uid===currentUser.uid)&&!oldReserved?.exists()){
   transaction.set(oldUsernameRef,{uid:currentUser.uid,createdAt:serverTimestamp()});
  }
 });
 return data;
}
window.DarnaAuth={ready,publishLiveProduct,clearLiveProduct,listenLiveProduct,startLiveSession,getLiveSession,finishLiveSession,recordLiveTaps,listenLiveTaps,enterLive,leaveLive,listenLiveParticipants,listenLiveComments,sendLiveComment,setLiveCommentsEnabled,signIn,signOut:()=>signOut(auth),enablePush,syncPushPreferences,getUser:()=>currentUser,getUserProfile,saveUserProfile,getPublicProfile,getPublicStore,listOwnerStores,getFollowStats,isFollowingOwner,followOwner,unfollowOwner,listFollowingOwners,listFavoriteKeys,saveFavorite,removeFavorite,reportStore,saveStore, getMyStore,deleteMyStore,listMyLoyaltyTransactions,createLoyaltyRedemption,listAvailableLoyaltyCoupons,listStoreLoyaltyRedemptions,reviewLoyaltyRedemption,listActiveLoyaltyPrograms,getMyLoyaltyProgram,saveMyLoyaltyProgram,listPublicStores,getFestivalSettings,listProducts,getProductEngagement,toggleProductLike,saveProductRating,addProductComment,replyProductComment,saveProduct,removeProduct,listMyFeaturedRequests,requestFeaturedProduct,listMyOfficialPromotionRequests,requestOfficialPromotion,listFeaturedProducts,listenFeaturedProducts,listMonthlyAwards,hasSeenWeeklyAwardCeremony,markWeeklyAwardCeremonySeen,listStoreRatings,saveStoreRating,createOrder,createPriceOffer,listStorePriceOffers,listCustomerPriceOffers,respondPriceOffer,listCustomerOrders,listStoreOrders,listenStoreOrders,getMyPendingOrderCount,updateOrderStatus,getOrCreateConversation,listMyConversations,getUnreadChatCount,sendChatMessage,listenChatMessages,askSupportAI,getOrCreateSupportChat,sendSupportMessage,listenSupportMessages,listenSupportChatState,getSupportChatState,createSupportTicket,getMySupportTickets};
