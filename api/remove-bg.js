// Same-origin proxy for NexTools Remove Background.
// The browser calls /api/remove-bg; this function calls the provider server-side,
// avoiding browser CORS restrictions on api.nexadev.my.id.
export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).send('Method not allowed');
  const raw = String(req.query?.url || '');
  let image;
  try { image = new URL(raw); } catch { return res.status(400).send('URL gambar tidak valid'); }
  if (!['http:', 'https:'].includes(image.protocol)) {
    return res.status(400).send('URL gambar harus menggunakan HTTP atau HTTPS');
  }
  if (image.username || image.password) return res.status(400).send('URL dengan kredensial tidak diizinkan');

  const upstreamUrl = 'https://api.nexadev.my.id/tools/remove/?url=' + encodeURIComponent(image.toString());
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 85000);
  try {
    const upstream = await fetch(upstreamUrl, {
      method: 'GET',
      headers: { 'Accept': 'image/*, application/json', 'User-Agent': 'NexTools-Pro/1.0' },
      signal: controller.signal
    });
    const contentType = upstream.headers.get('content-type') || 'application/octet-stream';
    const body = Buffer.from(await upstream.arrayBuffer());
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Content-Type', contentType);
    if (!upstream.ok) {
      return res.status(upstream.status).send(body.toString('utf8').slice(0, 1200) || 'Penyedia Remove BG gagal memproses gambar');
    }
    if (!/^(image\/|application\/json|text\/)/i.test(contentType)) {
      return res.status(502).send('Respons penyedia Remove BG tidak dikenali');
    }
    return res.status(200).send(body);
  } catch (error) {
    const message = error?.name === 'AbortError'
      ? 'Penyedia Remove BG terlalu lama merespons. Coba lagi.'
      : 'Tidak dapat menghubungi penyedia Remove BG: ' + String(error?.message || error);
    return res.status(502).send(message);
  } finally {
    clearTimeout(timer);
  }
}
