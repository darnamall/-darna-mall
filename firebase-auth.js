import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, onAuthStateChanged, setPersistence, browserLocalPersistence, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const firebaseConfig={apiKey:"AIzaSyDIHgC-_8-nVOqekm_fiJ2oAgFlZVWhXM0",authDomain:"darna-mall-216.firebaseapp.com",projectId:"darna-mall-216",storageBucket:"darna-mall-216.firebasestorage.app",messagingSenderId:"1097719045754",appId:"1:1097719045754:web:8ea04cb5154f149743e5c3"};
const app=initializeApp(firebaseConfig),auth=getAuth(app),provider=new GoogleAuthProvider();
provider.setCustomParameters({prompt:"select_account"});
let currentUser=null,resolveReady;
const ready=new Promise(resolve=>{resolveReady=resolve});
await setPersistence(auth,browserLocalPersistence);
try{await getRedirectResult(auth)}catch(error){console.error("Google redirect sign-in:",error)}
onAuthStateChanged(auth,user=>{currentUser=user;resolveReady(user);window.dispatchEvent(new CustomEvent("darna-auth-changed",{detail:{user}}))});
async function signIn(){try{return await signInWithPopup(auth,provider)}catch(error){if(["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request"].includes(error.code)){await signInWithRedirect(auth,provider);return}throw error}}
window.DarnaAuth={ready,signIn,signOut:()=>signOut(auth),getUser:()=>currentUser};
