import { cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getDatabase } from 'firebase-admin/database';

function services() {
  if (!getApps().length) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!raw) throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON belum diatur di Vercel.');
    const serviceAccount = JSON.parse(raw);
    initializeApp({ credential: cert(serviceAccount), databaseURL: process.env.FIREBASE_DATABASE_URL });
  }
  return { auth: getAuth(), db: getDatabase() };
}
const sendJson=(res,status,data)=>res.status(status).json(data);
export default async function handler(req,res){
  if(req.method!=='POST' && req.method!=='GET') return sendJson(res,405,{ok:false,error:'Method tidak didukung.'});
  try{
    const {auth,db}=services();
    if(req.method==='GET'){
      const snap=await db.ref('siteConfig/banner').get();
      return sendJson(res,200,{ok:true,banner:snap.val()||null});
    }
    const action=String(req.body?.action||'');
    const token=String(req.headers.authorization||'').replace(/^Bearer\s+/i,'');
    if(!token) return sendJson(res,401,{ok:false,error:'Login admin diperlukan.'});
    const decoded=await auth.verifyIdToken(token);
    const admins=(process.env.ADMIN_EMAILS||'').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
    if(!decoded.email || !admins.includes(decoded.email.toLowerCase())) return sendJson(res,403,{ok:false,error:'Akun ini tidak memiliki akses admin.'});
    const body=req.body||{};
    if(action==='listUsers'){
      const all=[];let pageToken;
      do{const page=await auth.listUsers(1000,pageToken);all.push(...page.users);pageToken=page.pageToken;}while(pageToken);
      const records=await db.ref('users').get(), stored=records.val()||{};
      return sendJson(res,200,{ok:true,users:all.map(u=>({uid:u.uid,email:u.email||'',name:u.displayName||'',createdAt:u.metadata.creationTime, premium:Boolean(u.customClaims?.premium||stored[u.uid]?.premium)}))});
    }
    if(action==='setPremium'){
      const uid=String(body.uid||'').trim();if(!uid)return sendJson(res,400,{ok:false,error:'UID akun wajib diisi.'});
      const target=await auth.getUser(uid), enabled=Boolean(body.enabled);
      await auth.setCustomUserClaims(uid,{...(target.customClaims||{}),premium:enabled});
      await db.ref(`users/${uid}`).update({email:target.email||'',displayName:target.displayName||'',premium:enabled,updatedAt:Date.now()});
      return sendJson(res,200,{ok:true,message:enabled?'Akun berhasil dijadikan Premium.':'Status Premium berhasil dinonaktifkan.'});
    }
    if(action==='amSend'||action==='amVerif'){
      const gmail=String(body.gmail||'').trim().toLowerCase();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(gmail))return sendJson(res,400,{ok:false,error:'Alamat Gmail tidak valid.'});
      const apiKey=process.env.AM_API_KEY;if(!apiKey)return sendJson(res,503,{ok:false,error:'AM_API_KEY belum diatur di Vercel.'});
      const payload={gmail};
      if(action==='amVerif'){
        const link=String(body.link||'').trim();
        let parsed;try{parsed=new URL(link)}catch{return sendJson(res,400,{ok:false,error:'Link verifikasi tidak valid.'});}
        if(parsed.protocol!=='https:'||parsed.hostname!=='alight-creative.firebaseapp.com')return sendJson(res,400,{ok:false,error:'Gunakan link verifikasi resmi Alight Creative.'});
        payload.link=link;
      }
      const response=await fetch(`https://am.dapjisync.my.id/api/${action==='amSend'?'send':'verif'}`,{method:'POST',headers:{'Content-Type':'application/json','x-apikey':apiKey},body:JSON.stringify(payload)});
      const result=await response.json().catch(()=>({}));
      const providerMessage=String(result.message||result.error||result.msg||'');
      const expired=/expired|expire|kedaluwarsa|kadaluarsa|invalid.{0,12}link|link.{0,12}(invalid|expired)/i.test(providerMessage);
      if(expired || response.status===410){
        return sendJson(res,410,{ok:false,error:'Link AM sudah kedaluwarsa atau tidak valid. Kirim permintaan AM baru dan gunakan link terbaru.',provider:result});
      }
      if(response.ok && result.ok!==false && result.success!==false && action==='amVerif'){
        try{const target=await auth.getUserByEmail(gmail);await auth.setCustomUserClaims(target.uid,{...(target.customClaims||{}),premium:true});await db.ref(`users/${target.uid}`).update({email:gmail,premium:true,updatedAt:Date.now()});}catch(e){if(e.code!=='auth/user-not-found')throw e;}
      }
      const accepted=response.ok && result.ok!==false && result.success!==false;
      return sendJson(res,accepted?200:502,{ok:accepted,result,error:accepted?undefined:(providerMessage||'Layanan AM menolak permintaan.')});
    }
    if(action==='setBanner'){
      const url=String(body.url||'').trim();
      if(url && (!/^https:\/\//i.test(url)||url.length>2000))return sendJson(res,400,{ok:false,error:'URL banner harus HTTPS.'});
      await db.ref('siteConfig/banner').set(url?{url,updatedAt:Date.now(),updatedBy:decoded.email}:null);
      return sendJson(res,200,{ok:true,message:'Banner website diperbarui.'});
    }
    return sendJson(res,400,{ok:false,error:'Aksi tidak dikenal.'});
  }catch(error){return sendJson(res,500,{ok:false,error:error.message||'Terjadi kesalahan server.'});}
}
