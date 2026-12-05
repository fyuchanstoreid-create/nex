// Expose auth helpers for Firebase module callbacks.
window.setSignedIn=setSignedIn;window.showLoginGate=showLoginGate;window.showAuthError=showAuthError;window.authMode=authMode;
const boot=document.getElementById('bootScreen');
window.addEventListener('load',()=>setTimeout(()=>{boot.classList.add('done');document.getElementById('welcomeToast').classList.add('show');setTimeout(()=>document.getElementById('welcomeToast').classList.remove('show'),2400);},1250));
