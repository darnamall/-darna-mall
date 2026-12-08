import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, setPersistence, browserLocalPersistence, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc, collection, getDocs, query, where, orderBy, onSnapshot, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyDIHgC-_8-nVOqekm_fiJ2oAgFlZVWhXM0",authDomain:"darna-mall-216.firebaseapp.com",projectId:"darna-mall-216",storageBucket:"darna-mall-216.firebasestorage.app",messagingSenderId:"1097719045754",appId:"1:1097719045754:web:8ea04cb5154f149743e5c3"};
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app),provider=new GoogleAuthProvider();
provider.setCustomParameters({prompt:"select_account"});
let currentUser=null,resolveReady;
const ready=new Promise(resolve=>{resolveReady=resolve});
await setPersistence(auth,browserLocalPersistence);
try{await getRedirectResult(auth)}catch(error){console.error("Google redirect sign-in:",error)}
async function syncUserProfile(user){
 if(!user)return;
 const ref=doc(db,"users",user.uid);
 try{
  const existing=await getDoc(ref);
  const profile={uid:user.uid,displayName:user.displayName||"",name:existing.exists()?(existing.data().name||user.displayName||""):(user.displayName||""),email:user.email||"",photoURL:user.photoURL||"",updatedAt:serverTimestamp()};
  if(!existing.exists())profile.createdAt=serverTimestamp();
  await setDoc(ref,profile,{merge:true});
 }catch(error){console.error("DARNA user profile sync:",error)}
}
onAuthStateChanged(auth,async user=>{currentUser=user;await syncUserProfile(user);resolveReady(user);window.dispatchEvent(new CustomEvent("darna-auth-changed",{detail:{user}}))});
async function signIn(){try{return await signInWithPopup(auth,provider)}catch(error){if(["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(error.code)){await signInWithRedirect(auth,provider);return}throw error}}
async function saveStore(profile){if(!currentUser)throw new Error("auth-required");const ref=doc(db,"stores",currentUser.uid);const data={...profile,ownerUid:currentUser.uid,published:profile.published!==false,updatedAt:serverTimestamp()};if(!(await getDoc(ref)).exists())data.createdAt=serverTimestamp();await setDoc(ref,data,{merge:true});return currentUser.uid}
async function getMyStore(){if(!currentUser)return null;const snap=await getDoc(doc(db,"stores",currentUser.uid));return snap.exists()?{id:snap.id,...snap.data()}:null}
async function listPublicStores(){const snap=await getDocs(query(collection(db,"stores"),where("published","==",true)));return snap.docs.map(d=>({id:d.id,...d.data()})).filter(s=>s.published===true)}
async function listProducts(storeId){const snap=await getDocs(collection(db,"stores",storeId,"products"));return snap.docs.map(d=>({id:d.id,...d.data()}))}
async function saveProduct(storeId,product,id){if(!currentUser||currentUser.uid!==storeId)throw new Error("permission-denied");const ref=id?doc(db,"stores",storeId,"products",id):doc(collection(db,"stores",storeId,"products"));const data={...product,updatedAt:serverTimestamp()};if(!id)data.createdAt=serverTimestamp();await setDoc(ref,data,{merge:true});return ref.id}
async function removeProduct(storeId,id){if(!currentUser||currentUser.uid!==storeId)throw new Error("permission-denied");await deleteDoc(doc(db,"stores",storeId,"products",id))}

async function listStoreRatings(storeId){const snap=await getDocs(collection(db,"stores",storeId,"ratings"));return snap.docs.map(d=>({id:d.id,...d.data()}))}
async function saveStoreRating(storeId,stars){if(!currentUser)throw new Error("auth-required");if(!Number.isInteger(stars)||stars<1||stars>5)throw new Error("invalid-rating");if(currentUser.uid===storeId)throw new Error("cannot-rate-own-store");await setDoc(doc(db,"stores",storeId,"ratings",currentUser.uid),{stars,updatedAt:serverTimestamp()})}
async function createOrder(order){if(!currentUser)throw new Error("auth-required");if(order.storeId!==order.sellerUid)throw new Error("invalid-store");const ref=await addDoc(collection(db,"orders"),{...order,customerUid:currentUser.uid,status:"pending",createdAt:serverTimestamp(),updatedAt:serverTimestamp()});return ref.id}
async function listCustomerOrders(){if(!currentUser)throw new Error("auth-required");const snap=await getDocs(query(collection(db,"orders"),where("customerUid","==",currentUser.uid)));return snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))}
async function listStoreOrders(storeId){if(!currentUser||currentUser.uid!==storeId)throw new Error("permission-denied");const snap=await getDocs(query(collection(db,"orders"),where("sellerUid","==",storeId)));return snap.docs.map(d=>({id:d.id,...d.data()})).sort((a,b)=>(b.createdAt?.seconds||0)-(a.createdAt?.seconds||0))}
async function updateOrderStatus(orderId,status){if(!currentUser)throw new Error("auth-required");if(!["confirmed","rejected","preparing","ready","completed"].includes(status))throw new Error("invalid-status");await updateDoc(doc(db,"orders",orderId),{status,updatedAt:serverTimestamp()})}
async function getOrCreateConversation(store){if(!currentUser)throw new Error("auth-required");if(currentUser.uid===store.id)throw new Error("own-store");const id=store.id+"_"+currentUser.uid;const ref=doc(db,"conversations",id);const snap=await getDoc(ref);if(!snap.exists())await setDoc(ref,{storeId:store.id,sellerUid:store.id,customerUid:currentUser.uid,storeName:store.store||"",sellerName:store.owner||"",customerName:currentUser.displayName||currentUser.email||"Client",updatedAt:serverTimestamp(),lastMessage:""});return id}
async function listMyConversations(){if(!currentUser)throw new Error("auth-required");const [a,b]=await Promise.all([getDocs(query(collection(db,"conversations"),where("customerUid","==",currentUser.uid))),getDocs(query(collection(db,"conversations"),where("sellerUid","==",currentUser.uid)))]);const map=new Map();[...a.docs,...b.docs].forEach(d=>map.set(d.id,{id:d.id,...d.data()}));return [...map.values()].sort((x,y)=>(y.updatedAt?.seconds||0)-(x.updatedAt?.seconds||0))}
async function sendChatMessage(conversationId,text){if(!currentUser)throw new Error("auth-required");const clean=String(text||"").trim();if(!clean||clean.length>4000)throw new Error("invalid-message");await addDoc(collection(db,"conversations",conversationId,"messages"),{senderUid:currentUser.uid,senderName:currentUser.displayName||currentUser.email||"Utilisateur",text:clean,createdAt:serverTimestamp()});await updateDoc(doc(db,"conversations",conversationId),{lastMessage:clean.slice(0,120),updatedAt:serverTimestamp()})}
function listenChatMessages(conversationId,callback,onError){if(!currentUser)throw new Error("auth-required");return onSnapshot(query(collection(db,"conversations",conversationId,"messages"),orderBy("createdAt","asc")),snap=>callback(snap.docs.map(d=>({id:d.id,...d.data()}))),onError)}

async function getUserProfile(){if(!currentUser)throw new Error("auth-required");const snap=await getDoc(doc(db,"users",currentUser.uid));return snap.exists()?snap.data():null}
async function saveUserProfile(profile){if(!currentUser)throw new Error("auth-required");const data={...profile,uid:currentUser.uid,updatedAt:serverTimestamp()};await setDoc(doc(db,"users",currentUser.uid),data,{merge:true});return data}
window.DarnaAuth={ready,signIn,signOut:()=>signOut(auth),getUser:()=>currentUser,getUserProfile,saveUserProfile,saveStore,getMyStore,listPublicStores,listProducts,saveProduct,removeProduct,listStoreRatings,saveStoreRating,createOrder,listCustomerOrders,listStoreOrders,updateOrderStatus,getOrCreateConversation,listMyConversations,sendChatMessage,listenChatMessages};
