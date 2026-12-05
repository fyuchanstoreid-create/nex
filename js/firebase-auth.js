import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { firebaseConfig as importedFirebaseConfig } from './firebase-config.js';
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, signInWithRedirect, getRedirectResult, signOut, updateProfile } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js';
// Ganti nilai di bawah dengan konfigurasi Firebase milik project kamu (Firebase Console > Project settings > Your apps).
const firebaseConfig = importedFirebaseConfig;
const configured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && !firebaseConfig.apiKey.startsWith('GANTI_') && !firebaseConfig.projectId.startsWith('GANTI_'));
let auth=null, storage=null;
const errorText = (e) => ({'auth/popup-blocked':'Popup Google diblokir browser. Coba izinkan popup atau gunakan login redirect.','auth/popup-closed-by-user':'Jendela Google ditutup sebelum login selesai.','auth/unauthorized-domain':'Domain website belum ditambahkan di Firebase Authentication > Settings > Authorized domains.','auth/operation-not-allowed':'Aktifkan Google pada Firebase Authentication > Sign-in method.','auth/email-already-in-use':'Email sudah terdaftar. Silakan masuk.','auth/invalid-credential':'Email atau password salah.','auth/weak-password':'Password minimal 6 karakter.','auth/popup-closed-by-user':'Jendela Google ditutup sebelum login selesai.','auth/unauthorized-domain':'Domain website belum ditambahkan di Firebase Authentication > Settings > Authorized domains.'}[e?.code] || e?.message || 'Terjadi kesalahan autentikasi.');
if(configured){
  const app=getApps().length?getApps()[0]:initializeApp(firebaseConfig);auth=getAuth(app);storage=getStorage(app);
  onAuthStateChanged(auth,async user=>{if(user){window.setSignedIn(user);try{const claims=await user.getIdTokenResult(true);document.getElementById('accountStatus').textContent=claims.claims.premium?'Premium':'Terhubung';}catch{}document.getElementById('firebaseNote').textContent='Akun tersinkron dengan Firebase.';}else{document.getElementById('accountStatus').textContent='Belum login';window.showLoginGate();}});
}else{
  document.getElementById('firebaseNote').textContent='Firebase belum dikonfigurasi. Isi js/firebase-config.js sebelum login digunakan.';
  window.showLoginGate();
}
window.ntFirebaseSignOut=()=>auth?signOut(auth):Promise.resolve();
document.getElementById('authForm').addEventListener('submit',async e=>{
  e.preventDefault();if(!auth){window.showAuthError('Firebase belum dikonfigurasi. Isi js/firebase-config.js terlebih dahulu.');return;}
  const email=document.getElementById('authEmail').value.trim(),password=document.getElementById('authPassword').value;
  const submit=document.getElementById('authSubmit');submit.disabled=true;submit.textContent='Memproses...';
  try{
    if(window.authMode==='signup'){
      const cred=await createUserWithEmailAndPassword(auth,email,password);
      await updateProfile(cred.user,{displayName:email.split('@')[0]});
    }else await signInWithEmailAndPassword(auth,email,password);
  }catch(err){window.showAuthError(errorText(err));}
  finally{submit.disabled=false;submit.textContent=window.authMode==='signup'?'Daftar Sekarang  →':'Masuk Sekarang  →';}
});
document.getElementById('googleAuth').addEventListener('click',async()=>{
  if(!auth){window.showAuthError('Firebase belum dikonfigurasi. Isi js/firebase-config.js terlebih dahulu.');return;}
  const provider=new GoogleAuthProvider();provider.setCustomParameters({prompt:'select_account'});
  const button=document.getElementById('googleAuth');button.disabled=true;button.classList.add('is-loading');
  try{await signInWithPopup(auth,provider);}
  catch(err){
    if(['auth/popup-blocked','auth/operation-not-supported-in-this-environment','auth/cancelled-popup-request'].includes(err?.code)){
      try{await signInWithRedirect(auth,provider);return;}catch(redirectError){window.showAuthError(errorText(redirectError));}
    }else window.showAuthError(errorText(err));
  }finally{button.disabled=false;button.classList.remove('is-loading');}
});
getRedirectResult(auth).catch(err=>window.showAuthError(errorText(err)));
// Drawer profile/banner controls
document.getElementById('accountMenuButton').addEventListener('click',()=>{document.getElementById('accountDrawer').classList.add('open');document.getElementById('drawerBackdrop').classList.add('show');});
function closeDrawer(){document.getElementById('accountDrawer').classList.remove('open');document.getElementById('drawerBackdrop').classList.remove('show');}
document.getElementById('closeAccountDrawer').addEventListener('click',closeDrawer);document.getElementById('drawerBackdrop').addEventListener('click',closeDrawer);
document.getElementById('drawerLogout').addEventListener('click',async()=>{closeDrawer();if(auth)await signOut(auth);});
document.getElementById('bannerUpload').addEventListener('change',async e=>{
  const file=e.target.files?.[0];if(!file)return;if(!auth?.currentUser||!storage){alert('Login Firebase terlebih dahulu.');return;}if(!file.type.startsWith('image/')){alert('Pilih file gambar.');return;}if(file.size>4*1024*1024){alert('Ukuran banner maksimal 4 MB.');return;}
  const label=document.querySelector('.drawer-upload');label.textContent='Mengunggah banner...';
  try{const path=ref(storage,`profile-banners/${auth.currentUser.uid}/banner`);await uploadBytes(path,file,{contentType:file.type});const url=await getDownloadURL(path);document.getElementById('profileBanner').style.backgroundImage=`linear-gradient(0deg,rgba(0,0,0,.45),transparent),url("${url}")`;localStorage.setItem('nt_profile_banner_'+auth.currentUser.uid,url);label.textContent='✓ Banner berhasil diperbarui';}
  catch(err){label.textContent='＋ Ganti banner profil';alert('Gagal upload banner: '+errorText(err));}
});
if(auth) onAuthStateChanged(auth,async user=>{if(user){try{const saved=await getDownloadURL(ref(storage,`profile-banners/${user.uid}/banner`));document.getElementById('profileBanner').style.backgroundImage=`linear-gradient(0deg,rgba(0,0,0,.45),transparent),url("${saved}")`;}catch{}}});
