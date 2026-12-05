// Same-origin media download proxy for Instagram CDN URLs only.
export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).send('Method not allowed');
  let target;
  try { target = new URL(String(req.query.url || '')); } catch { return res.status(400).send('URL media tidak valid'); }
  const host = target.hostname.toLowerCase();
  const allowed = host === 'cdninstagram.com' || host.endsWith('.cdninstagram.com') || host === 'fbcdn.net' || host.endsWith('.fbcdn.net');
  if (target.protocol !== 'https:' || !allowed) return res.status(400).send('Host media tidak diizinkan');
  try {
    const upstream = await fetch(target.toString(), { headers: { 'User-Agent': 'Mozilla/5.0 NexToolsPro', 'Accept': '*/*' }, redirect: 'manual' });
    if (upstream.status >= 300 && upstream.status < 400) {
      const location = upstream.headers.get('location');
      if (!location) return res.status(502).send('Media redirect tidak valid');
      const redirected = new URL(location, target);
      const rh = redirected.hostname.toLowerCase();
      if (redirected.protocol !== 'https:' || !(rh === 'cdninstagram.com' || rh.endsWith('.cdninstagram.com') || rh === 'fbcdn.net' || rh.endsWith('.fbcdn.net'))) return res.status(502).send('Redirect media tidak diizinkan');
      return streamMedia(await fetch(redirected.toString(), { headers: { 'User-Agent': 'Mozilla/5.0 NexToolsPro', 'Accept': '*/*' } }), res, req.method);
    }
    return streamMedia(upstream, res, req.method);
  } catch (e) { return res.status(502).send('Gagal mengambil media: ' + e.message); }
}
function streamMedia(upstream, res, method) {
  if (!upstream.ok) return res.status(upstream.status).send('Server media menolak permintaan');
  const type = upstream.headers.get('content-type') || 'application/octet-stream';
  if (!/^(video\/|image\/|audio\/|application\/octet-stream)/i.test(type)) return res.status(415).send('Tipe media tidak didukung');
  const ext = type.includes('video') ? 'mp4' : type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : type.includes('jpeg') ? 'jpg' : type.includes('audio') ? 'mp3' : 'bin';
  res.setHeader('Content-Type', type);
  res.setHeader('Content-Disposition', `attachment; filename="nextools-instagram.${ext}"`);
  res.setHeader('Cache-Control', 'private, no-store');
  if (method === 'HEAD') return res.status(200).end();
  return upstream.arrayBuffer().then(b => res.status(200).send(Buffer.from(b))).catch(() => res.status(502).end('Download gagal'));
}
