// ============ TOOLS ============
const TOOLS = {
  qrcode: {
    name: 'QR Generator', desc: 'Buat QR code dari teks/URL', icon: 'i-qr', cat: 'generate', tag: 'HOT',
    fields: [{key:'text', label:'Teks / URL', type:'text', placeholder:'https://contoh.com', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexray}/tools/qrcode?text=${encodeURIComponent(v.text)}`,
    resultType: 'image'
  },
  image2qr: {
    name: 'SS Web', desc: 'Screenshot website versi desktop atau phone', icon: 'i-image', cat: 'image', tag: 'NEW',
    fields: [
      {key:'url', label:'URL Website', type:'text', placeholder:'https://website-yang-ingin-di-screenshot.com', required:true},
      {key:'device', label:'Bentuk Screenshot', type:'select', options:['desktop','phone'], default:'desktop'}
    ],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexadev}/api/ss?url=${encodeURIComponent(v.url)}&device=${encodeURIComponent(v.device)}`,
    resultType: 'image'
  },
  emojigif: {
    name: 'Emoji GIF', desc: 'Emoji jadi GIF animasi', icon: 'i-smile', cat: 'generate',
    fields: [{key:'emoji', label:'Emoji', type:'text', placeholder:'Ketik atau paste emoji', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexray}/tools/emojigif?emoji=${encodeURIComponent(v.emoji)}`,
    resultType: 'image'
  },
  removebg: {
    name: 'Remove BG', desc: 'Hapus background dari link atau upload gambar', icon: 'i-scissors', cat: 'image', tag: 'AI',
    fields: [
      {key:'sourceUrl', label:'Link Gambar (opsional)', type:'text', placeholder:'https://contoh.com/gambar.jpg'},
      {key:'file', label:'Atau Upload Gambar', type:'file'}
    ],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexadev}/tools/remove/?url=${encodeURIComponent(v.sourceUrl || v.uploadedUrl || '')}`,
    resultType: 'image'
  },
  usernamegen: {
    name: 'Username Gen', desc: 'Generate username aesthetic', icon: 'i-user', cat: 'generate',
    fields: [
      {key:'name', label:'Nama Kamu', type:'text', placeholder:'fardiz', required:true},
      {key:'mode', label:'Mode', type:'select', options:['1','2','3','4','5'], default:'1'},
      {key:'theme', label:'Tema', type:'select', options:['dark','light','cyber','aesthetic','gaming'], default:'dark'}
    ],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexray}/tools/usernamegen?name=${encodeURIComponent(v.name)}&mode=${v.mode}&theme=${v.theme}`,
    resultType: 'json'
  },
  webtozip: {
    name: 'Web to Zip', desc: 'Website jadi file ZIP', icon: 'i-package', cat: 'generate',
    fields: [{key:'url', label:'URL Website', type:'text', placeholder:'https://contoh.com', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexray}/tools/webtozip?url=${encodeURIComponent(v.url)}`,
    resultType: 'link'
  },
  comic: {
    name: 'Text Comic', desc: 'Teks gaya comic 3D', icon: 'i-message', cat: 'text', tag: 'HOT',
    fields: [{key:'text', label:'Teks', type:'text', placeholder:'Fardiz', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexray}/textpro/comic?text=${encodeURIComponent(v.text)}`,
    resultType: 'image'
  },
  instagram: {
    name: 'IG Downloader', desc: 'Download foto/reels IG', icon: 'i-instagram', cat: 'download',
    fields: [{key:'url', label:'Link Instagram', type:'text', placeholder:'https://instagram.com/p/...', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexray}/downloader/instagram?url=${encodeURIComponent(v.url)}`,
    resultType: 'downloader'
  },
  tiktok: {
    name: 'TikTok DL', desc: 'Download video TikTok', icon: 'i-music', cat: 'download', tag: 'HOT',
    fields: [{key:'url', label:'Link TikTok', type:'text', placeholder:'https://tiktok.com/...', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexray}/downloader/tiktok?url=${encodeURIComponent(v.url)}`,
    resultType: 'downloader'
  },
  aio: {
    name: 'All-in-One DL', desc: 'Download dari semua platform', icon: 'i-globe', cat: 'download', tag: 'PRO',
    fields: [{key:'url', label:'Link Apapun', type:'text', placeholder:'https://...', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexray}/downloader/aio?url=${encodeURIComponent(v.url)}`,
    resultType: 'downloader'
  },

  spotifyplay: {
    name: 'Spotify Play', desc: 'Cari dan putar lagu dari Spotify', icon: 'i-music', cat: 'download', tag: 'NEW',
    fields: [{key:'q', label:'Judul lagu / artis', type:'text', placeholder:'Contoh: Hati-Hati di Jalan Tulus', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexadev}/api/spotifyplay?q=${encodeURIComponent(v.q)}`,
    resultType: 'downloader'
  },
  snaptik: {
    name: 'Snaptik', desc: 'Download video TikTok tanpa watermark', icon: 'i-download', cat: 'download', tag: 'NEW',
    fields: [{key:'url', label:'Link video TikTok', type:'text', placeholder:'https://www.tiktok.com/@user/video/...', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexadev}/api/snaptik/?url=${encodeURIComponent(v.url)}`,
    resultType: 'downloader'
  },
  mediafire: {
    name: 'MediaFire Download', desc: 'Ambil file dari tautan MediaFire', icon: 'i-download', cat: 'download', tag: 'NEW',
    fields: [{key:'url', label:'Link MediaFire', type:'text', placeholder:'https://www.mediafire.com/file/...', required:true}],
    buildURL: v => `${NEXTOOLS_CONFIG.apiBases.nexadev}/api/mediafire?url=${encodeURIComponent(v.url)}`,
    resultType: 'downloader'
  },
};

function icon(id, size){
  const s = size || 1;
  return `<svg style="width:${s}em;height:${s}em"><use href="#${id}"/></svg>`;
}

// Phone status indicators intentionally removed from the website UI.

// ============ BANNER ============
let currentSlide = 0;
const slides = document.querySelectorAll('#banner .banner-slide');
const dots = document.querySelectorAll('#bannerDots .banner-dot');
function goSlide(i){
  slides.forEach(s => s.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  slides[i].classList.add('active');
  dots[i].classList.add('active');
  currentSlide = i;
}
dots.forEach(d => d.onclick = () => goSlide(+d.dataset.i));
setInterval(() => goSlide((currentSlide + 1) % slides.length), 4000);

// ============ RENDER TOOLS ============
let currentCat = 'all';
let searchQuery = '';

function renderTools(){
  const grid = document.getElementById('grid');
  grid.innerHTML = '';
  let count = 0;
  Object.entries(TOOLS).forEach(([key, tool]) => {
    if (currentCat !== 'all' && tool.cat !== currentCat) return;
    if (searchQuery && !tool.name.toLowerCase().includes(searchQuery) && 
        !tool.desc.toLowerCase().includes(searchQuery)) return;
    count++;
    const card = document.createElement('div');
    card.className = 'tool-card';
    card.innerHTML = `
      ${tool.tag ? `<div class="tool-tag">${tool.tag}</div>` : ''}
      <div class="tool-icon">${icon(tool.icon)}</div>
      <div class="tool-name">${tool.name}</div>
      <div class="tool-desc">${tool.desc}</div>
    `;
    card.onclick = () => openTool(key);
    grid.appendChild(card);
  });
  if (count === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px 20px;color:var(--muted);font-size:13px">Tidak ada tool yang cocok</div>`;
  }
}
renderTools();

document.getElementById('tabs').addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  currentCat = tab.dataset.cat;
  renderTools();
});

document.getElementById('search').addEventListener('input', e => {
  searchQuery = e.target.value.toLowerCase().trim();
  renderTools();
});

// ============ MODAL ============
const modal = document.getElementById('modal');

function openTool(key){
  const tool = TOOLS[key];
  document.getElementById('modalTitle').innerHTML = `<div class="tool-icon">${icon(tool.icon)}</div> ${tool.name}`;
  
  let html = `<form id="toolForm">`;
  tool.fields.forEach(f => {
    html += `<div class="form-group"><label class="form-label">${f.label}</label>`;
    if (f.type === 'file') {
      html += `
        <div class="file-input-wrapper">
          <input type="file" id="f_${f.key}" accept="image/*">
          <label for="f_${f.key}" class="file-input-label" id="lbl_${f.key}">
            ${icon('i-upload')}
            <div>Tap untuk pilih gambar</div>
            <div style="font-size:10px;opacity:0.7">JPG, PNG, WEBP (max 10MB)</div>
          </label>
        </div>
        <img class="preview-img" id="prev_${f.key}">
      `;
    } else if (f.type === 'select') {
      html += `<select class="form-select" id="f_${f.key}">`;
      f.options.forEach(o => {
        html += `<option value="${o}" ${o === f.default ? 'selected' : ''}>${o}</option>`;
      });
      html += `</select>`;
    } else {
      html += `<input type="text" class="form-input" id="f_${f.key}" 
               placeholder="${f.placeholder||''}" autocomplete="off" autocapitalize="off">`;
    }
    html += `</div>`;
  });
  html += `<button type="submit" class="btn" id="submitBtn">${icon('i-play')} Proses Sekarang</button>`;
  html += `</form>`;
  html += `<div class="result" id="result"></div>`;
  html += `<div class="error-box" id="errorBox"></div>`;
  document.getElementById('modalBody').innerHTML = html;
  
  tool.fields.forEach(f => {
    if (f.type === 'file') {
      const inp = document.getElementById('f_' + f.key);
      const lbl = document.getElementById('lbl_' + f.key);
      const prev = document.getElementById('prev_' + f.key);
      inp.onchange = () => {
        const file = inp.files[0];
        if (file) {
          lbl.classList.add('has-file');
          lbl.innerHTML = `${icon('i-check')}<div>${file.name}</div><div style="font-size:10px">${(file.size/1024).toFixed(1)} KB</div>`;
          const reader = new FileReader();
          reader.onload = e => { prev.src = e.target.result; prev.style.display = 'block'; };
          reader.readAsDataURL(file);
        }
      };
    }
  });
  
  document.getElementById('toolForm').onsubmit = e => {
    e.preventDefault();
    processTool(key);
  };
  
  modal.classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModal(){
  modal.classList.remove('show');
  document.body.style.overflow = '';
}
modal.onclick = e => { if (e.target === modal) closeModal(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ============ UPLOAD ============
async function uploadImage(file){
  const fd = new FormData();
  fd.append('reqtype', 'fileupload');
  fd.append('fileToUpload', file);
  const r = await fetch(NEXTOOLS_CONFIG.apiBases.catboxUpload, { method: 'POST', body: fd });
  if (!r.ok) throw new Error('Upload gagal: ' + r.status);
  const url = (await r.text()).trim();
  if (!url.startsWith('http')) throw new Error('Upload gagal: ' + url.substring(0, 100));
  return url;
}

// ============ TELEGRAM ACTIVITY LOGGER ============
// Token disimpan di server (Vercel Environment Variables), tidak di HTML.
const ACTIVITY_LOG_ENDPOINT = NEXTOOLS_CONFIG.telegramLogEndpoint;
async function sendToolActivity(key, status, startedAt, errorMessage=''){
  const tool = TOOLS[key] || {};
  const payload = {
    tool: String(tool.name || key).slice(0,80), toolKey:String(key).slice(0,60),
    status:status==='success'?'success':'failed', durationMs:Math.max(0,Date.now()-startedAt),
    error:String(errorMessage||'').slice(0,240), page:location.pathname,
    time:new Date().toISOString(), userAgent:navigator.userAgent.slice(0,180),
    username:String(localStorage.getItem('nt_session')||'Guest').slice(0,40)
  };
  try{
    const response=await fetch(ACTIVITY_LOG_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),keepalive:true,credentials:'same-origin'});
    const result=await response.json().catch(()=>({}));
    if(!response.ok||!result.ok) console.warn('[NexTools] Telegram logger rejected:',response.status,result.error||'unknown');
    else console.info('[NexTools] Telegram activity delivered.');
  }catch(err){console.warn('[NexTools] Telegram logger unavailable:',err);}
}

// ============ PROCESS (KUNCI UTAMA) ============
async function processTool(key){
  const activityStartedAt = Date.now();
  let activityStatus = 'failed';
  let activityError = '';
  const tool = TOOLS[key];
  const btn = document.getElementById('submitBtn');
  const result = document.getElementById('result');
  const errorBox = document.getElementById('errorBox');
  result.classList.remove('show');
  errorBox.classList.remove('show');
  result.innerHTML = '';
  btn.disabled = true;
  btn.classList.add('loading');

  try {
    const values = {};
    for (const f of tool.fields) {
      if (f.type === 'file') {
        const input = document.getElementById('f_' + f.key);
        const file = input && input.files[0];
        if (file) {
          if (!file.type.startsWith('image/')) throw new Error('File harus berupa gambar.');
          if (file.size > 10 * 1024 * 1024) throw new Error('Gambar terlalu besar (maksimal 10MB).');
          values.uploadFile = file;
        }
      } else {
        const field = document.getElementById('f_' + f.key);
        const val = field ? field.value.trim() : '';
        if (!val && f.required) throw new Error(`${f.label} wajib diisi!`);
        if ((f.key === 'url' || f.key === 'sourceUrl' || f.key === 'link') && val) {
          let parsed;
          try { parsed = new URL(val); } catch { throw new Error('Masukkan URL yang valid.'); }
          if (!['http:', 'https:'].includes(parsed.protocol)) throw new Error('URL harus menggunakan http atau https.');
        }
        values[f.key] = val;
      }
    }

    if (key === 'removebg') {
      if (!values.sourceUrl && !values.uploadFile) throw new Error('Masukkan link gambar atau pilih gambar dari perangkat.');
      await processRemoveBg(values);
    } else if (key === 'image2qr') {
      await processScreenshot(values);
    } else {
      const apiURL = tool.buildURL(values);
      console.log('[NexTools] Request:', key, apiURL);
      if (tool.resultType === 'image') await showImageViaTag(apiURL);
      else if (tool.resultType === 'json') {
        try { showJSONResult(await fetchJSON(apiURL)); }
        catch (err) { if (key !== 'usernamegen') throw err; showJSONResult({status:true,result:makeUsernameSuggestions(values.name, values.theme)}); }
      }
      else if (tool.resultType === 'link') await processZipResult(apiURL);
      else if (key === 'spotifyplay') await processSpotifyPlay(apiURL, values.q);
      else if (tool.resultType === 'downloader') showDownloaderResult(await fetchJSON(apiURL), key);
    }

    activityStatus = 'success';
    result.classList.add('show');
    updateCounter();
    result.scrollIntoView({behavior:'smooth', block:'nearest'});
  } catch(err) {
    activityError = err && err.message ? err.message : 'Terjadi kesalahan.';
    console.error('[NexTools]', err);
    errorBox.innerHTML = `<b>${icon('i-alert')} Gagal</b>${escapeHtml(err.message || 'Terjadi kesalahan.')}`;
    errorBox.classList.add('show');
    clearTimeout(errorBox._hideTimer);
    errorBox._hideTimer = setTimeout(() => errorBox.classList.remove('show'), 6500);
    toast(err.message || 'Terjadi kesalahan', 'error');
  } finally {
    await sendToolActivity(key, activityStatus, activityStartedAt, activityError);
    btn.disabled = false;
    btn.classList.remove('loading');
  }
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 45000){
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try { return await fetch(url, {...options, signal: controller.signal}); }
  finally { clearTimeout(timer); }
}

function extractImageValue(data){
  if (typeof data === 'string') {
    const t = data.trim();
    if (/^(https?:\/\/|data:image\/)/i.test(t)) return t;
    try { return extractImageValue(JSON.parse(t)); } catch { return null; }
  }
  if (!data || typeof data !== 'object') return null;
  for (const k of ['result','url','image','imageUrl','img','output','screenshot','downloadUrl','data']) {
    if (data[k] != null) {
      const found = extractImageValue(data[k]);
      if (found) return found;
    }
  }
  return null;
}

async function displayApiResponse(response, label){
  if (!response.ok) throw new Error(`${label}: HTTP ${response.status}`);
  const type = (response.headers.get('content-type') || '').toLowerCase();
  if (type.startsWith('image/')) {
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    showBlobImage(objectUrl, blob.type.includes('gif') ? 'hasil.gif' : 'hasil.png');
    return;
  }
  const raw = await response.text();
  let data;
  try { data = JSON.parse(raw); } catch { data = raw; }
  const imageUrl = extractImageValue(data);
  if (imageUrl) { await showImageViaTag(imageUrl); return; }
  if (data && typeof data === 'object' && (data.error || data.message)) {
    throw new Error(String(data.error || data.message));
  }
  throw new Error(`${label}: API tidak mengembalikan gambar atau URL hasil. ${String(raw).slice(0,160)}`);
}

function showBlobImage(objectUrl, filename){
  const result = document.getElementById('result');
  result.innerHTML = `<div class="result-info success">${icon('i-check')} Berhasil!</div>
    <img src="${objectUrl}" class="result-img" alt="Hasil">
    <div class="result-actions"><a href="${objectUrl}" download="${filename}" class="btn-sm dl">${icon('i-download')} Download</a>
    <button class="btn-sm" type="button" onclick="copyText(${JSON.stringify(objectUrl)})">${icon('i-copy')} Copy URL</button></div>`;
  result.classList.add('show');
}

async function processScreenshot(values){
  const apiURL = TOOLS.image2qr.buildURL(values);
  console.log('[NexTools] SS Web:', apiURL);
  try {
    const response = await fetchWithTimeout(apiURL, {method:'GET', headers:{'Accept':'image/*, application/json'}}, 60000);
    await displayApiResponse(response, 'SS Web gagal');
  } catch (err) {
    // Jika CORS memblokir fetch, coba tampilkan endpoint sebagai gambar langsung.
    if (err.name === 'TypeError' || /fetch|network|CORS/i.test(err.message || '')) {
      await showImageViaTag(apiURL);
      return;
    }
    throw err;
  }
}

async function processRemoveBg(values){
  let imageUrl = values.sourceUrl;
  if (!imageUrl && values.uploadFile) {
    toast('Mengunggah gambar sementara...', 'info');
    imageUrl = await uploadImage(values.uploadFile);
  }
  if (!imageUrl) throw new Error('Masukkan link gambar atau pilih gambar dari perangkat.');
  const parsed = new URL(imageUrl);
  if (!['http:','https:'].includes(parsed.protocol)) throw new Error('URL gambar harus menggunakan http atau https.');
  // Use a same-origin Vercel function to avoid browser CORS failures.
  const apiURL = '/api/remove-bg?url=' + encodeURIComponent(imageUrl);
  const response = await fetchWithTimeout(apiURL, {headers:{'Accept':'image/*, application/json'}}, 90000);
  await displayApiResponse(response, 'Remove BG gagal');
}

function updateCounter(){
  let used = Number(document.getElementById('statUsed').textContent) || 0;
  try {
    used = (parseInt(localStorage.getItem('nt_used') || '0', 10) || 0) + 1;
    localStorage.setItem('nt_used', String(used));
  } catch {
    used += 1;
  }
  document.getElementById('statUsed').textContent = String(used);
}


// ============ SPOTIFY PLAY: PARSER KHUSUS ============
async function processSpotifyPlay(apiURL, query){
  const result = document.getElementById('result');
  result.innerHTML = `<div class="result-info">Mencari lagu dan menyiapkan audio...</div><div class="spotify-loading"><span></span></div>`;
  result.classList.add('show');

  const raw = await fetchText(apiURL);
  let data;
  try { data = JSON.parse(raw); }
  catch { throw new Error('Server Spotify tidak mengirim JSON yang valid: ' + raw.slice(0,140)); }

  const failed = data && typeof data === 'object' &&
    (data.success === false || data.status === false || data.ok === false || data.error);
  if (failed) throw new Error(String(data.message || data.error || 'API Spotify gagal memproses lagu.'));

  const audioKeys = ['audio','audioUrl','audio_url','audioLink','audio_link','mp3','mp3Url','mp3_url',
    'download','downloadUrl','download_url','downloadLink','download_link','play','playUrl','play_url',
    'url','src','link','file','stream','streamUrl','stream_url'];
  const imageKeys = ['thumbnail','thumb','cover','coverUrl','cover_url','image','imageUrl','image_url','artwork'];
  let found = null;
  const seen = new Set();

  function scan(node, depth=0, parentKey=''){
    if (!node || depth > 8 || found) return;
    if (typeof node === 'string') {
      if (/^https?:\/\//i.test(node)) {
        const audioContext = /audio|mp3|download|play|stream|music|song|track|result|data/i.test(parentKey);
        const audioExt = /\.(mp3|m4a|aac|ogg|wav|flac|opus)(\?|#|$)/i.test(node);
        if ((audioContext || audioExt) && !/\.(jpg|jpeg|png|webp|gif)(\?|#|$)/i.test(node)) {
          found = {url:node, title:'', artist:'', cover:''};
        }
      }
      return;
    }
    if (Array.isArray(node)) { node.forEach(v=>scan(v,depth+1,parentKey)); return; }
    if (typeof node !== 'object') return;

    const pickText = keys => {
      for (const k of keys) if (typeof node[k] === 'string' && node[k].trim()) return node[k].trim();
      return '';
    };
    const title = pickText(['title','name','track','song','judul']);
    const artist = pickText(['artist','artists','author',' penyanyi','singer']);
    const cover = pickText(imageKeys);
    for (const key of audioKeys) {
      const value = node[key];
      if (typeof value === 'string' && /^https?:\/\//i.test(value) && !seen.has(value)) {
        seen.add(value);
        found = {url:value,title,artist,cover};
        return;
      }
      if (value && typeof value === 'object') scan(value,depth+1,key);
      if (found) return;
    }
    for (const [key,value] of Object.entries(node)) {
      if (audioKeys.includes(key) || imageKeys.includes(key)) continue;
      scan(value,depth+1,key);
      if (found) {
        found.title = found.title || title;
        found.artist = found.artist || artist;
        found.cover = found.cover || cover;
        return;
      }
    }
  }
  scan(data);

  if (!found) {
    const message = data && (data.message || data.msg || data.status);
    throw new Error('Link audio tidak ditemukan pada respons API.' + (message ? ' Pesan server: ' + message : '') +
      ' Periksa panel response/debug atau format respons endpoint Spotify.');
  }

  const safeUrl = escapeHtml(found.url);
  const title = escapeHtml(found.title || query || 'Hasil Spotify');
  const artist = escapeHtml(found.artist || 'Spotify Play');
  const cover = found.cover ? `<img class="spotify-cover" src="${escapeHtml(found.cover)}" alt="Cover lagu" onerror="this.style.display='none'">` :
    `<div class="spotify-cover spotify-cover-fallback">♫</div>`;
  result.innerHTML = `
    <div class="spotify-player">
      <div class="spotify-track">${cover}
        <div class="spotify-track-info"><span class="spotify-kicker">NOW READY TO PLAY</span>
          <strong>${title}</strong><small>${artist}</small></div>
      </div>
      <audio class="spotify-audio" controls preload="metadata" src="${safeUrl}">Browser tidak mendukung pemutar audio.</audio>
      <div class="result-actions">
        <a class="btn-sm dl" href="${safeUrl}" target="_blank" rel="noopener">${icon('i-download')} Download Audio</a>
        <button class="btn-sm" type="button" onclick="copyText(${JSON.stringify(found.url)})">${icon('i-copy')} Copy Link</button>
      </div>
    </div>`;
  const player = result.querySelector('audio');
  player.addEventListener('error', () => {
    const note = document.createElement('div');
    note.className = 'spotify-error-note';
    note.textContent = 'Audio ditemukan, tetapi browser tidak dapat memutarnya. Coba Download Audio atau cek apakah URL audio masih aktif.';
    result.querySelector('.spotify-player').appendChild(note);
  }, {once:true});
}

// ============ IMAGE RESULT VIA IMG TAG (NO CORS!) ============
function showImageViaTag(apiURL){
  return new Promise((resolve, reject) => {
    const result = document.getElementById('result');
    result.innerHTML = `
      <div class="result-info">Memuat hasil...</div>
      <div style="position:relative;padding:40px;text-align:center">
        <div class="spinner" style="width:32px;height:32px;border:3px solid rgba(255,255,255,0.1);border-top-color:var(--primary);border-radius:50%;animation:spin .8s linear infinite;margin:0 auto"></div>
      </div>`;
    result.classList.add('show');

    const img = new Image();
    let settled = false;
    const finish = (ok) => {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      if (ok) {
        const isGif = /emojigif|\\.gif([?#]|$)/i.test(apiURL);
        const filename = 'nextools-' + Date.now() + (isGif ? '.gif' : '.png');
        result.innerHTML = `
          <div class="result-info success">${icon('i-check')} Berhasil${isGif ? ' (GIF)' : ''}!</div>
          <img src="${escapeHtml(apiURL)}" class="result-img" alt="Hasil">
          <div class="result-actions">
            <a href="${escapeHtml(apiURL)}" download="${filename}" class="btn-sm dl">${icon('i-download')} Download</a>
            <button class="btn-sm" type="button" onclick="copyText(${JSON.stringify(apiURL)})">${icon('i-copy')} Copy URL</button>
            <a href="${escapeHtml(apiURL)}" target="_blank" rel="noopener" class="btn-sm">${icon('i-external')} Buka</a>
          </div>`;
        resolve();
      } else {
        result.innerHTML = `
          <div class="result-info" style="color:var(--warning)">${icon('i-alert')} Hasil tidak bisa ditampilkan otomatis. Coba buka endpoint langsung.</div>
          <div class="result-actions">
            <a href="${escapeHtml(apiURL)}" target="_blank" rel="noopener" class="btn-sm dl">${icon('i-external')} Buka di Tab Baru</a>
            <button class="btn-sm" type="button" onclick="copyText(${JSON.stringify(apiURL)})">${icon('i-copy')} Copy URL</button>
          </div>
          <button class="debug-toggle" type="button" onclick="this.nextElementSibling.classList.toggle('show')">${icon('i-code')} Detail URL</button>
          <div class="debug-panel">${escapeHtml(apiURL)}</div>`;
        // Endpoint tetap bisa dibuka manual, jadi ini bukan kegagalan proses.
        resolve();
      }
    };

    const timeout = setTimeout(() => finish(false), 30000);
    img.onload = () => finish(true);
    img.onerror = () => finish(false);
    // Jangan gunakan crossOrigin: API gambar tanpa header CORS tetap bisa ditampilkan.
    img.src = apiURL;
  });
}

// ============ FETCH VIA PROXY (untuk JSON) ============
async function fetchJSON(url){
  const text = await fetchText(url);
  try {
    return JSON.parse(text);
  } catch {
    throw new Error('Response bukan JSON: ' + text.substring(0, 100));
  }
}

async function fetchText(url){
  const request = async (target, timeoutMs = 20000) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(target, {signal: controller.signal});
      const body = await response.text();
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${body.slice(0, 160)}`);
      return body;
    } finally {
      clearTimeout(timer);
    }
  };

  let directError;
  try {
    return await request(url);
  } catch (err) {
    // HTTP error dari API jangan disamarkan sebagai error CORS.
    if (/^HTTP 4\d\d:/.test(err.message)) throw new Error('API menolak permintaan. ' + err.message);
    directError = err;
  }

  const proxies = [
    NEXTOOLS_CONFIG.apiBases.allOrigins,
    NEXTOOLS_CONFIG.apiBases.corsProxy,
    NEXTOOLS_CONFIG.apiBases.codeTabs
  ];
  let lastError = directError;
  for (const proxy of proxies) {
    try {
      return await request(proxy + encodeURIComponent(url), 18000);
    } catch (err) {
      lastError = err;
    }
  }
  throw new Error('Tidak dapat menghubungi API (CORS/jaringan). Coba lagi atau buka endpoint secara langsung. ' + (lastError?.message || ''));
}

// Web-to-ZIP bisa mengembalikan file ZIP langsung, bukan teks/JSON.
async function processZipResult(apiURL){
  const result = document.getElementById('result');
  result.innerHTML = `<div class="result-info">Memproses website menjadi ZIP...</div>`;
  result.classList.add('show');

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60000);
    let response;
    try {
      response = await fetch(apiURL, {signal: controller.signal});
    } finally {
      clearTimeout(timer);
    }
    if (!response.ok) throw new Error(`API ZIP error: HTTP ${response.status}`);

    const type = (response.headers.get('content-type') || '').toLowerCase();
    if (type.includes('json') || type.includes('text/')) {
      const body = await response.text();
      let link = null;
      try { link = findURL(JSON.parse(body)); } catch {
        if (/^https?:\/\//i.test(body.trim())) link = body.trim();
      }
      if (link) {
        showLinkResult(link);
        return;
      }
      // Teks respons bukan link; tampilkan agar pesan API tetap terlihat.
      showLinkResult(body);
      return;
    }

    const blob = await response.blob();
    if (!blob.size) throw new Error('API mengembalikan file ZIP kosong.');
    const blobUrl = URL.createObjectURL(blob);
    const disposition = response.headers.get('content-disposition') || '';
    const match = disposition.match(/filename\\*?=(?:UTF-8''|")?([^";]+)/i);
    const filename = match ? decodeURIComponent(match[1].replace(/"/g, '').trim()) : 'website.zip';
    result.innerHTML = `
      <div class="result-info success">${icon('i-check')} ZIP berhasil dibuat (${(blob.size/1024/1024).toFixed(2)} MB)</div>
      <div class="result-actions">
        <a href="${blobUrl}" download="${escapeHtml(filename)}" class="btn-sm dl">${icon('i-download')} Download ZIP</a>
      </div>
      <div class="result-info">File dibuat langsung oleh API. Simpan file sebelum menutup halaman.</div>`;
  } catch (err) {
    // Navigasi langsung tetap dapat bekerja meskipun fetch diblokir CORS.
    result.innerHTML = `
      <div class="result-info" style="color:var(--warning)">${icon('i-alert')} Browser tidak dapat membaca file otomatis (${escapeHtml(err.message)}).</div>
      <div class="result-actions">
        <a href="${escapeHtml(apiURL)}" target="_blank" rel="noopener" class="btn-sm dl">${icon('i-download')} Buka / Download ZIP</a>
        <button class="btn-sm" type="button" onclick="copyText(${JSON.stringify(apiURL)})">${icon('i-copy')} Copy URL</button>
      </div>`;
  }
}

// ============ RENDER HASIL ============
function makeUsernameSuggestions(name, theme='aesthetic'){
  const clean = String(name||'user').toLowerCase().replace(/[^a-z0-9_]/g,'').slice(0,18) || 'user';
  const suffix = theme === 'gaming' ? ['x','plays','gg','zone','fps'] : theme === 'cyber' ? ['.exe','_404','byte','v2','nox'] : ['ly','vibes','daily','nova','.id'];
  return Array.from({length:10},(_,i)=>clean + suffix[i % suffix.length] + (i>4 ? String(7+i) : ''));
}

function showJSONResult(data){
  const result = document.getElementById('result');
  const suggestions = Array.isArray(data) ? data : (Array.isArray(data?.result) ? data.result : null);
  if (suggestions) {
    result.innerHTML = `<div class="result-info success">${icon('i-check')} 10 username berhasil dibuat</div><div class="username-suggestions">${suggestions.map((v,i)=>`<div class="username-suggestion"><span>${escapeHtml(String(v))}</span><button type="button" class="btn-sm" data-copy-value="${escapeHtml(String(v))}">${icon('i-copy')} Salin</button></div>`).join('')}</div>`;
    return;
  }
  const str = JSON.stringify(data, null, 2);
  result.innerHTML = `
    <div class="result-info success">${icon('i-check')} Response:</div>
    <pre style="background:var(--card2);padding:12px;border-radius:10px;font-size:11px;overflow-x:auto;max-height:300px;color:#a5f3fc;line-height:1.5;white-space:pre-wrap;word-break:break-all">${escapeHtml(str)}</pre>
    <div class="result-actions">
      <button class="btn-sm" onclick="copyText(${JSON.stringify(str)})">${icon('i-copy')} Copy JSON</button>
    </div>
  `;
}

function showLinkResult(text){
  const result = document.getElementById('result');
  let link = null;
  try {
    const json = JSON.parse(text);
    link = findURL(json);
  } catch {
    if (text.trim().startsWith('http')) link = text.trim();
  }
  if (link) {
    result.innerHTML = `
      <div class="result-info success">${icon('i-check')} Link siap:</div>
      <div style="padding:12px;background:var(--card2);border-radius:10px;font-size:11px;word-break:break-all;color:#a5f3fc;margin-bottom:12px;border:1px solid var(--border)">${escapeHtml(link)}</div>
      <div class="result-actions">
        <a href="${link}" target="_blank" class="btn-sm dl">${icon('i-download')} Download</a>
        <button class="btn-sm" onclick="copyText(${JSON.stringify(link)})">${icon('i-copy')} Copy</button>
      </div>
    `;
  } else {
    result.innerHTML = `
      <div class="result-info" style="color:var(--warning)">${icon('i-alert')} Response:</div>
      <pre style="background:var(--card2);padding:12px;border-radius:10px;font-size:10px;overflow-x:auto;max-height:300px;color:#a5f3fc;line-height:1.5;white-space:pre-wrap;word-break:break-all">${escapeHtml(text.substring(0, 3000))}</pre>
    `;
  }
}

function showDownloaderResult(data, toolKey){
  const result = document.getElementById('result');
  const items = extractMedia(data);
  
  if (items.length === 0) {
    result.innerHTML = `
      <div class="result-info" style="color:var(--warning)">${icon('i-alert')} Media tidak terdeteksi.</div>
      <button class="debug-toggle" onclick="this.nextElementSibling.classList.toggle('show')">
        ${icon('i-code')} Lihat Response
      </button>
      <div class="debug-panel">${escapeHtml(JSON.stringify(data, null, 2).substring(0, 3000))}</div>
    `;
    return;
  }
  
  let html = `<div class="result-info success">${icon('i-check')} Ditemukan ${items.length} media:</div>`;
  items.forEach((item, i) => {
    const downloadHref = toolKey === 'instagram' ? `/api/media?url=${encodeURIComponent(item.url)}` : item.url;
    const isImg = item.type === 'image';
    const isAudio = item.type === 'audio';
    const thumbHtml = item.thumb
      ? `<img src="${escapeHtml(item.thumb)}" onerror="this.outerHTML='<div class=\\'dl-item-icon\\'>${icon(isImg ? 'i-image' : (isAudio ? 'i-music' : 'i-video'))}</div>'">`
      : `<div class="dl-item-icon">${icon(isImg ? 'i-image' : (isAudio ? 'i-music' : 'i-video'))}</div>`;
    html += `
      <div class="dl-item">
        ${thumbHtml}
        <div class="dl-item-info">
          <div class="dl-item-title">${escapeHtml(item.title || 'Media ' + (i+1))}</div>
          <div class="dl-item-meta">${item.quality ? `<b style="color:var(--primary)">[${escapeHtml(item.quality)}]</b> · ` : ''}${isImg ? 'Gambar' : (isAudio ? 'Audio' : 'Video / File')}</div>
        </div>
        <a href="${escapeHtml(downloadHref)}" ${toolKey === 'instagram' ? 'download' : 'target="_blank" rel="noopener"'} class="dl-item-btn" aria-label="Download media">${icon('i-download')}</a>
      </div>
      ${isAudio ? `<audio class="result-audio" controls preload="none" src="${escapeHtml(item.url)}">Browser tidak mendukung audio.</audio>` : ''}
    `;
  });
  result.innerHTML = html;
}

function extractMedia(obj){
  const items = [];
  const seen = new Set();
  const urlKeys = ['url','download','downloadUrl','download_url','video','videoUrl','video_url','audio','audioUrl','audio_url','mp3','song','play','play_url','hd','sd','src','link','media','fileUrl','file_url','downloadLink','download_link','direct_link','directLink','audio_link'];
  
  function walk(o, depth){
    if (!o || depth > 6) return;
    if (Array.isArray(o)) { o.forEach(v => walk(v, depth+1)); return; }
    if (typeof o === 'object') {
      let mediaURL = null;
      for (const k of urlKeys) {
        if (typeof o[k] === 'string' && /^https?:\/\//i.test(o[k])) { mediaURL = o[k]; break; }
      }
      if (mediaURL && !seen.has(mediaURL)) {
        seen.add(mediaURL);
        const isImg = /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(mediaURL) || o.type === 'image' || o.type === 'photo';
        const isAudio = /\.(mp3|m4a|aac|ogg|wav|flac)(\?|$)/i.test(mediaURL) || /audio|music|song/i.test(String(o.type || o.format || ''));
        items.push({
          url: mediaURL,
          thumb: o.thumbnail || o.thumb || o.cover || o.thumbnailUrl || o.thumbnail_url || o.display_url || o.image || '',
          title: o.title || o.name || o.track || o.song || o.caption || o.desc || o.description || '',
          quality: o.quality || o.resolution || o.label || o.format || '',
          type: isImg ? 'image' : (isAudio ? 'audio' : 'video')
        });
      }
      for (const k in o) walk(o[k], depth+1);
    }
  }
  walk(obj, 0);
  return items;
}

function findURL(obj){
  if (typeof obj === 'string') {
    if (obj.startsWith('http') || obj.startsWith('data:')) return obj;
    return null;
  }
  if (!obj || typeof obj !== 'object') return null;
  for (const k of ['url','result','image','link','download','downloadUrl','download_url','zip','zipUrl','zip_url','src','data','file']) {
    if (obj[k]) {
      const r = findURL(obj[k]);
      if (r) return r;
    }
  }
  for (const k in obj) {
    const r = findURL(obj[k]);
    if (r) return r;
  }
  return null;
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// ============ TOAST & COPY ============
function toast(msg, type){
  const t = document.getElementById('toast');
  if (!t) return;
  const iconId = type === 'success' ? 'i-check' : type === 'error' ? 'i-alert' : 'i-info';
  clearTimeout(t._timer);
  t.innerHTML = `${icon(iconId)}<span>${escapeHtml(msg)}</span>`;
  t.className = 'toast ' + (type||'');
  requestAnimationFrame(() => t.classList.add('show'));
  t._timer = setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => { if (!t.classList.contains('show')) t.replaceChildren(); }, 450);
  }, 4200);
}

async function copyText(text){
  const value = String(text ?? '');
  const done = () => toast('Berhasil dicopy', 'success');
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      done();
      return true;
    }
  } catch (e) { /* fallback below */ }
  return fallbackCopy(value, done);
}
function fallbackCopy(text, cb){
  const ta = document.createElement('textarea');
  ta.value = String(text ?? '');
  ta.setAttribute('readonly','');
  ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
  document.body.appendChild(ta);
  ta.focus(); ta.select(); ta.setSelectionRange(0, ta.value.length);
  let copied = false;
  try { copied = document.execCommand('copy'); } catch (_) {}
  ta.remove();
  if (copied) { cb(); return true; }
  toast('Browser menolak akses salin. Tekan lama teks untuk menyalin.', 'error');
  return false;
}

document.addEventListener('click', (event) => {
  const copyButton = event.target.closest('[data-copy-value]');
  if (!copyButton) return;
  event.preventDefault();
  copyText(copyButton.getAttribute('data-copy-value') || '');
});

function showInfo(){
  toast('NexTools Pro v3.1 - Powered by Nexray API', 'info');
}


// ============ FIREBASE AUTH (initialized in module below) ============
let authMode = 'login';
const authScreen = document.getElementById('authScreen');
const authForm = document.getElementById('authForm');
function setAuthMode(mode){
  authMode=mode; window.authMode=mode; const signup=mode==='signup';
  document.getElementById('authEyebrow').textContent=signup?'GET STARTED':'WELCOME BACK';
  document.getElementById('authTitle').textContent=signup?'Buat akun baru':'Masuk ke akunmu';
  document.getElementById('authDesc').textContent=signup?'Daftar dengan email untuk menyimpan akun dan profilmu.':'Masuk dan gunakan semua tools produktivitas digitalmu.';
  document.getElementById('authSubmit').textContent=signup?'Daftar Sekarang  →':'Masuk Sekarang  →';
  document.getElementById('authSwitchText').textContent=signup?'Sudah punya akun?':'Belum punya akun?';
  document.getElementById('authSwitch').textContent=signup?'Masuk':'Buat akun';
  document.getElementById('authPassword').autocomplete=signup?'new-password':'current-password';
  document.getElementById('authError').classList.remove('show');
}
document.getElementById('authSwitch').addEventListener('click',()=>setAuthMode(authMode==='login'?'signup':'login'));
function showAuthError(message){const e=document.getElementById('authError');e.textContent=message;e.classList.add('show');}
function setSignedIn(user){
  const email=user?.email||'Pengguna'; const name=user?.displayName||email.split('@')[0]||'Pengguna';
  const label=document.getElementById('userLabel'); if(label) label.textContent=name;
  const avatar=document.getElementById('userAvatar'); if(avatar) avatar.textContent=name.charAt(0).toUpperCase();
  document.getElementById('profileName').textContent=name;
  document.getElementById('profileEmail').textContent=email;
  document.getElementById('profileAvatar').textContent=name.charAt(0).toUpperCase();
  document.getElementById('accountStatus').textContent='Terhubung';
  authScreen.style.display='none';document.body.style.overflow='';
  document.getElementById('welcomeToast').classList.add('show');
  setTimeout(()=>document.getElementById('welcomeToast').classList.remove('show'),2600);
}
function showLoginGate(){authScreen.style.display='flex';document.body.style.overflow='hidden';}
window.setSignedIn=setSignedIn;window.showLoginGate=showLoginGate;window.showAuthError=showAuthError;
function logout(){if(window.ntFirebaseSignOut) window.ntFirebaseSignOut();}

// ============ INIT ============
try {
  document.getElementById('statUsed').textContent = localStorage.getItem('nt_used') || '0';
} catch {
  document.getElementById('statUsed').textContent = '0';
}
document.getElementById('statTools').textContent = Object.keys(TOOLS).length;

// ============ HOME / JADWAL SHOLAT ============

const MYQURAN_BASE = NEXTOOLS_CONFIG.apiBases.myquran;
const PRAYER_TZ = NEXTOOLS_CONFIG.prayer.timezone;
const PRAYER_CITY_KEY = 'nt_myquran_jakarta_id';
const prayerNames = [
  {key:'subuh', label:'Subuh', aliases:['subuh','shubuh','fajr'], symbol:'🌅', note:'Sholat Subuh'},
  {key:'dzuhur', label:'Dzuhur', aliases:['dzuhur','zuhur','dhuhur','dhuhr'], symbol:'☀', note:'Sholat Dzuhur'},
  {key:'ashar', label:'Ashar', aliases:['ashar','asar','asr'], symbol:'◷', note:'Sholat Ashar'},
  {key:'maghrib', label:'Maghrib', aliases:['maghrib','magrib'], symbol:'🌇', note:'Sholat Maghrib'},
  {key:'isya', label:'Isya', aliases:['isya','isha'], symbol:'☾', note:'Sholat Isya'}
];
const mainPrayerKeys = ['subuh','dzuhur','ashar','maghrib','isya'];
let prayerDayData = null;
let prayerCountdownTimer = null;

function jakartaNowParts(){
  const parts = new Intl.DateTimeFormat('en-CA',{
    timeZone:PRAYER_TZ,year:'numeric',month:'2-digit',day:'2-digit',
    hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'
  }).formatToParts(new Date());
  const o={}; parts.forEach(p=>o[p.type]=p.value);
  return {year:+o.year,month:+o.month,day:+o.day,hour:+o.hour,minute:+o.minute,second:+o.second};
}
function cleanPrayerKey(v){return String(v||'').toLowerCase().replace(/[^a-z]/g,'');}
function normalizePrayerTime(value){
  if(value===undefined || value===null) return '';
  const m=String(value).match(/(?:^|\D)(\d{1,2}):(\d{2})(?::\d{2})?/);
  if(!m) return '';
  const h=Number(m[1]), minute=Number(m[2]);
  if(h>23 || minute>59) return '';
  return `${String(h).padStart(2,'0')}:${String(minute).padStart(2,'0')}`;
}
function getPrayerDateLabel(){
  return new Intl.DateTimeFormat('id-ID',{timeZone:PRAYER_TZ,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
}
function formatCountdown(ms){
  const sec=Math.max(0,Math.floor(ms/1000));
  const h=String(Math.floor(sec/3600)).padStart(2,'0');
  const m=String(Math.floor((sec%3600)/60)).padStart(2,'0');
  const s=String(sec%60).padStart(2,'0');
  return `${h}:${m}:${s}`;
}
function prayerTimeToDate(hhmm, parts){
  const [h,m]=hhmm.split(':').map(Number);
  return new Date(Date.UTC(parts.year,parts.month-1,parts.day,h-7,m,0));
}
function updateNextPrayer(){
  if(!prayerDayData) return;
  const p=jakartaNowParts(), now=Date.now();
  const candidates=mainPrayerKeys.map(key=>{
    const item=prayerDayData[key];
    return item ? {key,time:item,date:prayerTimeToDate(item,p)} : null;
  }).filter(Boolean);
  let next=candidates.find(x=>x.date.getTime()>now), prefix='';
  if(!next && candidates.length){const first=candidates[0];next={...first,date:new Date(first.date.getTime()+86400000)};prefix='Besok · ';}
  const nameEl=document.getElementById('nextPrayerName'), countEl=document.getElementById('nextPrayerCountdown'), hintEl=document.getElementById('nextPrayerHint');
  if(!next){nameEl.textContent='Belum tersedia';countEl.textContent='--:--:--';hintEl.textContent='Data waktu sholat belum lengkap';return;}
  nameEl.textContent=prayerNames.find(x=>x.key===next.key)?.label || next.key;
  countEl.textContent=formatCountdown(next.date.getTime()-now);
  hintEl.textContent=`${prefix}${next.time} WIB · Waktu menuju adzan`;
  document.querySelectorAll('.prayer-row').forEach(row=>row.classList.toggle('next',row.dataset.key===next.key));
}
function renderPrayerDay(row){
  const times={};
  prayerNames.forEach(p=>{
    const entry=Object.entries(row||{}).find(([k])=>cleanPrayerKey(k)===p.key || p.aliases.includes(cleanPrayerKey(k)));
    times[p.key]=entry?normalizePrayerTime(entry[1]):'';
  });
  const validCount=mainPrayerKeys.filter(k=>times[k]).length;
  if(validCount!==5) throw new Error('Respons MyQuran belum memuat lima waktu sholat lengkap.');
  prayerDayData=times;
  const list=document.getElementById('prayerList');
  const parts=jakartaNowParts(), nowMinutes=parts.hour*60+parts.minute;
  let currentKey='';
  for(const key of mainPrayerKeys){const [h,m]=times[key].split(':').map(Number);if(nowMinutes>=h*60+m)currentKey=key;}
  list.innerHTML=prayerNames.map(p=>{
    const [h,m]=times[p.key].split(':').map(Number), isCurrent=p.key===currentKey;
    return `<div class="prayer-row${isCurrent?' current':''}" data-key="${p.key}"><div class="prayer-name-wrap"><div class="prayer-symbol">${p.symbol}</div><div><div class="prayer-name">${p.label}</div><div class="prayer-note">${p.note}</div></div></div><div class="prayer-time">${times[p.key]}</div></div>`;
  }).join('');
  updateNextPrayer();
  if(prayerCountdownTimer) clearInterval(prayerCountdownTimer);
  prayerCountdownTimer=setInterval(updateNextPrayer,1000);
}
async function fetchPrayerJson(url){
  const response=await fetchWithTimeout(url,{headers:{'Accept':'application/json'}},15000);
  const payload=await response.json().catch(()=>({}));
  if(!response.ok || payload.status===false) throw new Error(payload.message || `HTTP ${response.status}`);
  return payload;
}
async function resolveJakartaCityId(){
  const cached=localStorage.getItem(PRAYER_CITY_KEY);
  if(cached) return cached;
  const payload=await fetchPrayerJson(`${MYQURAN_BASE}/sholat/kabkota/cari/${encodeURIComponent(NEXTOOLS_CONFIG.prayer.citySearch)}`);
  const locations=Array.isArray(payload.data)?payload.data:(Array.isArray(payload.data?.data)?payload.data.data:[]);
  if(!locations.length) throw new Error('Kota Jakarta tidak ditemukan pada daftar MyQuran.');
  const getName=x=>String(x.nama||x.kabko||x.kota||x.lokasi||x.name||x.label||'').toUpperCase();
  const chosen=locations.find(x=>getName(x)==='KOTA JAKARTA PUSAT') || locations.find(x=>getName(x)==='JAKARTA') || locations.find(x=>getName(x).includes('JAKARTA')) || locations[0];
  const id=chosen.id||chosen.ID||chosen.kode||chosen.value;
  if(!id) throw new Error('ID kota Jakarta tidak tersedia dari hasil pencarian MyQuran.');
  localStorage.setItem(PRAYER_CITY_KEY,String(id));
  return String(id);
}
async function loadPrayerSchedule(){
  const refresh=document.getElementById('prayerRefresh'), error=document.getElementById('prayerError'), list=document.getElementById('prayerList');
  refresh.classList.add('loading');error.hidden=true;
  document.getElementById('prayerDate').textContent=getPrayerDateLabel();
  list.innerHTML='<div class="prayer-loading"><span class="prayer-spinner"></span> Mengambil jadwal sholat MyQuran...</div>';
  try{
    const cityId=await resolveJakartaCityId();
    const payload=await fetchPrayerJson(`${MYQURAN_BASE}/sholat/jadwal/${encodeURIComponent(cityId)}/today?tz=${encodeURIComponent(PRAYER_TZ)}`);
    const data=payload.data||{};
    const schedule=data.jadwal||data.schedule||data;
    const dateKey=new Intl.DateTimeFormat('en-CA',{timeZone:PRAYER_TZ,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    const row=schedule[dateKey] || (Object.values(schedule).find(v=>v&&typeof v==='object'&&mainPrayerKeys.some(k=>v[k])));
    if(!row) throw new Error('Data jadwal hari ini tidak ditemukan pada respons MyQuran.');
    renderPrayerDay(row);
    const cityLabel=data.kabko||data.lokasi||data.kota||'Jakarta';
    document.querySelector('.prayer-city').innerHTML=`<svg class="ic"><use href="#i-pin"/></svg> ${escapeHtml(cityLabel)} · WIB`;
  }catch(err){
    list.innerHTML='<div class="prayer-loading">Jadwal belum dapat dimuat.</div>';
    error.hidden=false;error.textContent=`Gagal memuat jadwal sholat Jakarta. ${err.message||'Periksa koneksi internet lalu coba lagi.'}`;
    document.getElementById('nextPrayerName').textContent='Tidak tersedia';
    document.getElementById('nextPrayerCountdown').textContent='--:--:--';
    document.getElementById('nextPrayerHint').textContent='Jadwal belum berhasil dimuat';
    console.error('[NexTools] MyQuran prayer error:',err);
  }finally{refresh.classList.remove('loading');}
}
document.getElementById('prayerRefresh').addEventListener('click',loadPrayerSchedule);
loadPrayerSchedule();

// Carousel banner Home (terpisah dari banner Tools).
(function(){
  const slides=document.querySelectorAll('#homeBanner .banner-slide');
  const dots=document.querySelectorAll('#homeBannerDots .banner-dot');
  if(!slides.length || !dots.length) return;
  let active=0;
  function show(index){
    active=(index+slides.length)%slides.length;
    slides.forEach((el,i)=>el.classList.toggle('active',i===active));
    dots.forEach((el,i)=>el.classList.toggle('active',i===active));
  }
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>show(i)));
  setInterval(()=>show(active+1),4500);
})();

// ============ BOTTOM NAVIGATION ============
function switchMainPage(pageId){
  const valid=['homePage','toolsPage'];
  if(!valid.includes(pageId)) return;
  valid.forEach(id=>document.getElementById(id).hidden=(id!==pageId));
  document.querySelectorAll('.nav-item').forEach(btn=>btn.classList.toggle('active',btn.dataset.page===pageId));
  window.scrollTo({top:0,behavior:'auto'});
}
document.querySelectorAll('.nav-item').forEach(btn=>btn.addEventListener('click',()=>switchMainPage(btn.dataset.page)));

// Optional banner managed from the separate admin panel.
fetch('/api/admin').then(r=>r.ok?r.json():null).then(data=>{
  const url=data?.banner?.url;if(!url)return;
  document.querySelectorAll('#homeBanner,#banner').forEach(el=>{
    el.style.backgroundImage=`linear-gradient(90deg,rgba(8,12,24,.52),rgba(8,12,24,.16)),url("${url}")`;
    el.style.backgroundSize='cover';el.style.backgroundPosition='center';
    el.querySelectorAll('.banner-slide,.banner-dots').forEach(child=>child.style.display='none');
  });
}).catch(()=>{});


// ============ ACCOUNT DRAWER RELIABLE CONTROLS ============
(function initAccountDrawerControls(){
  const drawer=document.getElementById('accountDrawer');
  const backdrop=document.getElementById('drawerBackdrop');
  const openButton=document.getElementById('accountMenuButton');
  const closeButton=document.getElementById('closeAccountDrawer');
  if(!drawer || !backdrop) return;
  function openDrawer(){
    drawer.classList.add('open');
    backdrop.classList.add('show');
    document.body.classList.add('drawer-open');
    drawer.setAttribute('aria-hidden','false');
  }
  function closeDrawer(){
    drawer.classList.remove('open');
    backdrop.classList.remove('show');
    document.body.classList.remove('drawer-open');
    drawer.setAttribute('aria-hidden','true');
  }
  openButton?.addEventListener('click',openDrawer);
  closeButton?.addEventListener('click',closeDrawer);
  backdrop.addEventListener('click',closeDrawer);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && drawer.classList.contains('open')) closeDrawer();
  });
  // Close drawer after tapping any action inside it, except the upload control.
  drawer.querySelectorAll('button').forEach(button=>{
    if(button.id!=='drawerLogout') button.addEventListener('click',()=>{
      if(button.id==='closeAccountDrawer') closeDrawer();
    });
  });
  drawer.setAttribute('aria-hidden','true');
})();
