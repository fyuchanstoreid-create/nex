// Vercel Serverless Function: /api/telegram-log
// Environment variables: TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID
export default async function handler(req, res) {
  if (req.method === 'GET') {
    const configured = Boolean(process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID);
    return res.status(configured ? 200 : 503).json({ ok: configured, configured, endpoint: '/api/telegram-log', hint: configured ? 'Environment variables terbaca. Gunakan POST untuk uji pengiriman.' : 'Periksa TELEGRAM_BOT_TOKEN dan TELEGRAM_CHAT_ID lalu redeploy.' });
  }
  if (req.method !== 'POST') return res.status(405).json({ ok:false, error:'Method not allowed' });
  const token=process.env.TELEGRAM_BOT_TOKEN, chatId=process.env.TELEGRAM_CHAT_ID;
  if(!token||!chatId) return res.status(503).json({ok:false,error:'Environment variable belum terbaca oleh deployment ini. Pastikan Production env lalu redeploy.'});
  let body=req.body;
  if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({ok:false,error:'JSON body tidak valid'})}}
  body=body&&typeof body==='object'?body:{};
  const clean=(v,n)=>String(v==null?'':v).replace(/[\u0000-\u001f\u007f]/g,' ').slice(0,n);
  const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const tool=clean(body.tool,80)||'Unknown tool', key=clean(body.toolKey,60)||'-';
  const ok=body.status==='success', status=ok?'BERHASIL':'GAGAL';
  const duration=Number.isFinite(Number(body.durationMs))?Math.max(0,Math.min(3600000,Number(body.durationMs))):0;
  const username=clean(body.username,40)||'Guest', error=clean(body.error,240);
  const page=clean(body.page,100)||'/', time=clean(body.time,50)||new Date().toISOString();
  const ua=clean(body.userAgent,180)||'Tidak diketahui';
  const ip=clean(req.headers['x-forwarded-for']||req.headers['x-real-ip']||'Tidak tersedia',100).split(',')[0];
  const message=['🧩 <b>NEXTOOLS PRO — AKTIVITAS TOOLS</b>','',`🛠 <b>Tool:</b> ${esc(tool)}`,`🔑 <b>Key:</b> <code>${esc(key)}</code>`,`👤 <b>Pengguna:</b> ${esc(username)}`,`${ok?'✅':'❌'} <b>Status:</b> ${status}`,`⏱ <b>Durasi:</b> ${duration} ms`,`🕒 <b>Waktu:</b> ${esc(time)}`,`🌐 <b>Halaman:</b> ${esc(page)}`,`📡 <b>IP:</b> ${esc(ip)}`,`📱 <b>Perangkat:</b> ${esc(ua)}`,...(error?[`⚠️ <b>Error:</b> ${esc(error)}`]:[])].join('\n');
  try{
    const tg=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({chat_id:chatId,text:message,parse_mode:'HTML',disable_web_page_preview:true})});
    const result=await tg.json().catch(()=>({}));
    if(!tg.ok||!result.ok){const description=clean(result.description||`Telegram HTTP ${tg.status}`,180);return res.status(502).json({ok:false,error:description,telegramCode:result.error_code||tg.status});}
    return res.status(200).json({ok:true,messageId:result.result?.message_id});
  }catch(e){return res.status(502).json({ok:false,error:'Tidak dapat terhubung ke Telegram API.'});}
}
