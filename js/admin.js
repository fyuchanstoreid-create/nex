import {initializeApp,getApps} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {firebaseConfig} from './firebase-config.js';
const app=getApps().length?getApps()[0]:initializeApp(firebaseConfig),auth=getAuth(app);
const $=id=>document.getElementById(id),status=(id,msg)=>$(id).textContent=msg;
async function api(action,data={}){
 const user=auth.currentUser;if(!user)throw Error('Silakan login admin.');
 const token=await user.getIdToken(true);
 const r=await fetch('/api/admin',{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({action,...data})});
 const j=await r.json().catch(()=>({}));if(!r.ok||!j.ok)throw Error(j.error||'Permintaan gagal.');return j;
}
$('adminLogin').onclick=async()=>{try{status('adminStatus','Menghubungkan ke Google...');const provider=new GoogleAuthProvider();try{await signInWithPopup(auth,provider)}catch(e){if(['auth/popup-blocked','auth/popup-closed-by-user','auth/operation-not-supported-in-this-environment'].includes(e.code)){const {signInWithRedirect}=await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js');await signInWithRedirect(auth,provider)}else throw e}}catch(e){status('adminStatus',e.message)}};
$('adminLogout').onclick=()=>signOut(auth);
onAuthStateChanged(auth,async user=>{
 $('loginCard').classList.toggle('admin-hidden',!!user);$('dashboard').classList.toggle('admin-hidden',!user);
 if(user){$('adminEmail').textContent=user.email||'';try{await api('listUsers');await loadUsers();}catch(e){status('dashStatus',e.message)}}
});
async function loadUsers(){
 const result=await api('listUsers'),rows=$('userRows');rows.innerHTML='';
 if(!result.users.length){rows.innerHTML='<tr><td colspan="3">Belum ada akun.</td></tr>';return;}
 result.users.forEach(u=>{
  const tr=document.createElement('tr'),name=document.createElement('td'),state=document.createElement('td'),action=document.createElement('td'),btn=document.createElement('button');
  name.className='email-cell';name.textContent=(u.name?u.name+' · ':'')+u.email;state.textContent=u.premium?'Premium':'Free';btn.className='admin-btn '+(u.premium?'secondary':'');btn.textContent=u.premium?'Nonaktifkan':'Jadikan Premium';
  btn.onclick=async()=>{btn.disabled=true;try{const r=await api('setPremium',{uid:u.uid,enabled:!u.premium});status('dashStatus',r.message);await loadUsers();}catch(e){status('dashStatus',e.message)}};
  action.append(btn);tr.append(name,state,action);rows.append(tr);
 });
}
$('refreshUsers').onclick=()=>loadUsers().catch(e=>status('dashStatus',e.message));
$('amSend').onclick=async()=>{const b=$('amSend');b.disabled=true;try{const r=await api('amSend',{gmail:$('amGmail').value});status('amStatus',JSON.stringify(r.result||r)+' — Gunakan link terbaru segera; link verifikasi dapat kedaluwarsa.');}catch(e){status('amStatus',e.message)}finally{b.disabled=false}};
$('amVerify').onclick=async()=>{const b=$('amVerify');b.disabled=true;try{const r=await api('amVerif',{gmail:$('amGmail').value,link:$('amLink').value});status('amStatus',JSON.stringify(r.result||r)+' — Jika link expired, kirim permintaan AM baru lalu verifikasi link yang baru diterima.');}catch(e){status('amStatus',e.message+' Jika link sudah expired, link lama tidak dapat diaktifkan kembali; minta link AM baru.')}finally{b.disabled=false}};
$('saveBanner').onclick=async()=>{try{const r=await api('setBanner',{url:$('bannerUrl').value});status('bannerStatus',r.message);}catch(e){status('bannerStatus',e.message)}};
fetch('/api/admin').then(r=>r.json()).then(j=>{if(j.banner?.url)$('bannerUrl').value=j.banner.url;}).catch(()=>{});
