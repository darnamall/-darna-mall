import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, setPersistence, browserLocalPersistence, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc, collection, getDocs, query, where, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyDIHgC-_8-nVOqekm_fiJ2oAgFlZVWhXM0",authDomain:"darna-mall-216.firebaseapp.com",projectId:"darna-mall-216",storageBucket:"darna-mall-216.firebasestorage.app",messagingSenderId:"1097719045754",appId:"1:1097719045754:web:8ea04cb5154f149743e5c3"};
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app),provider=new GoogleAuthProvider();
provider.setCustomParameters({prompt:"select_account"});
let currentUser=null,resolveReady;
const ready=new Promise(resolve=>{resolveReady=resolve});
await setPersistence(auth,browserLocalPersistence);
try{await getRedirectResult(auth)}catch(error){console.error("Google redirect sign-in:",error)}
onAuthStateChanged(auth,user=>{currentUser=user;resolveReady(user);window.dispatchEvent(new CustomEvent("darna-auth-changed",{detail:{user}}))});
async function signIn(){try{return await signInWithPopup(auth,provider)}catch(error){if(["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(error.code)){await signInWithRedirect(auth,provider);return}throw error}}
async function saveStore(profile){if(!currentUser)throw new Error("auth-required");const ref=doc(db,"stores",currentUser.uid);const data={...profile,ownerUid:currentUser.uid,published:true,updatedAt:serverTimestamp()};if(!(await getDoc(ref)).exists())data.createdAt=serverTimestamp();await setDoc(ref,data,{merge:true});return currentUser.uid}
async function getMyStore(){if(!currentUser)return null;const snap=await getDoc(doc(db,"stores",currentUser.uid));return snap.exists()?{id:snap.id,...snap.data()}:null}
async function listPublicStores(){const snap=await getDocs(query(collection(db,"stores"),where("published","==",true)));return snap.docs.map(d=>({id:d.id,...d.data()})).filter(s=>s.published===true)}
async function listProducts(storeId){const snap=await getDocs(collection(db,"stores",storeId,"products"));return snap.docs.map(d=>({id:d.id,...d.data()}))}
async function saveProduct(storeId,product,id){if(!currentUser||currentUser.uid!==storeId)throw new Error("permission-denied");const ref=id?doc(db,"stores",storeId,"products",id):doc(collection(db,"stores",storeId,"products"));const data={...product,updatedAt:serverTimestamp()};if(!id)data.createdAt=serverTimestamp();await setDoc(ref,data,{merge:true});return ref.id}
async function removeProduct(storeId,id){if(!currentUser||currentUser.uid!==storeId)throw new Error("permission-denied");await deleteDoc(doc(db,"stores",storeId,"products",id))}
window.DarnaAuth={ready,signIn,signOut:()=>signOut(auth),getUser:()=>currentUser,saveStore,getMyStore,listPublicStores,listProducts,saveProduct,removeProduct};
