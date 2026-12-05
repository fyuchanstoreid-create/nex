# NexTools Pro — separated frontend/backend

## Folder structure
- `index.html`: page structure only; loads external CSS and JS.
- `css/styles.css`: all page styles.
- `js/config.js`: public API origins and non-secret client settings.
- `js/app.js`: tools and page behavior.
- `js/firebase-config.js`: Firebase Web App config (public client config).
- `js/firebase-auth.js`: Firebase Authentication and Storage integration.
- `js/boot.js`: loading and welcome animation.
- `api/telegram-log.js`: Vercel serverless function; reads Telegram secrets from Environment Variables.
- `firebase-storage.rules`: example Storage security rules.

## Firebase setup
1. Open `js/firebase-config.js`. Replace the four `GANTI_...` values with the Web App config from Firebase Console > Project settings > Your apps.
2. In Firebase Authentication, enable Email/Password and Google providers. Add your Vercel domain to Authorized domains.
3. Create/enable Firebase Storage. Deploy the rules in `firebase-storage.rules` from Firebase Console > Storage > Rules.
4. Firebase Web API key is intentionally in the browser config: it identifies the Firebase project; it is not a server secret. Protect data with Authentication, Storage Rules, and (if used) Firestore Rules. Never put service-account JSON or private keys in this folder.

## API configuration
Edit `js/config.js` to change public API base URLs. Browser-called APIs and their URLs are visible to visitors; moving them to a separate file improves maintainability, not secrecy. If an API provider gives you a private API key, do not put it in `js/config.js` or `app.js`; create a Vercel `/api/...` server function and store the key in Vercel Environment Variables.

## Telegram logging
1. In Vercel Project > Settings > Environment Variables, set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`.
2. Do not add either value to HTML, CSS, or any file under `js/`.
3. Deploy/redeploy after changing Environment Variables.
4. Confirm `api/telegram-log.js` is deployed at `/api/telegram-log`.

## Deploy to Vercel
Upload/deploy the contents of this folder as the project root (not the enclosing folder if your deployment setup expects the root files). Keep `index.html`, `api/`, `css/`, and `js/` at the same root level.

## Notes
- Firebase browser config is public by design; access control comes from Firebase security rules.
- The third-party tools APIs, MyQuran endpoint, and upload service are public browser requests. Their availability and CORS policies are controlled by those providers.
- The Telegram function logs the tool status; browser logging can fail if the visitor is offline or the Vercel function/Telegram is unavailable.


## CSS tidak terbaca? (perbaikan)
- Pastikan `index.html` berada satu tingkat dengan folder `css/` dan `js/`.
- File CSS harus bernama persis `css/styles.css` (huruf kecil).
- HTML menggunakan jalur relatif `./css/styles.css?v=2` agar dapat dimuat pada root domain maupun subpath.
- Deploy seluruh isi ZIP ini, bukan hanya `index.html`.
- Setelah deploy, hard refresh browser atau hapus cache.
- Tes langsung `https://DOMAIN-KAMU/css/styles.css?v=2`. Jika tampil sebagai teks CSS, file sudah ditemukan; jika 404, struktur upload/root directory Vercel masih salah.


## Admin Panel, Premium AM, dan banner website
- Panel admin terpisah: buka `https://DOMAIN-KAMU/admin.html`.
- Username label admin ditampilkan sebagai **FyuXzar** (`fyuxzar030483`). Login tetap memakai Google; username tersebut bukan password.
- Tambahkan email Google admin yang benar ke Environment Variable Vercel `ADMIN_EMAILS` (bisa beberapa email, pisahkan dengan koma).
- Buat Firebase Service Account dari Firebase Console > Project settings > Service accounts > Generate new private key. Simpan seluruh JSON sebagai satu nilai Environment Variable Vercel bernama `FIREBASE_SERVICE_ACCOUNT_JSON`. Jangan unggah file JSON ke folder publik.
- Atur `FIREBASE_DATABASE_URL` ke URL Realtime Database project ini dan `AM_API_KEY` ke API key AM. Jangan masukkan API key ke file frontend.
- Pastikan domain Vercel ditambahkan pada Firebase Authentication > Settings > Authorized domains dan Google provider aktif.
- Deploy ulang setelah mengatur Environment Variables. Backend `/api/admin` memeriksa Firebase ID token dan email admin yang diizinkan.
- Daftar akun di panel berasal dari Firebase Authentication. Tombol Premium menyetel custom claim `premium` dan menyimpan status di Realtime Database `users/{uid}`. Setelah status berubah, pengguna perlu login ulang / refresh token untuk melihat claim terbaru.
- Fitur AM mengirim dan memverifikasi permintaan melalui server Vercel. Jika verifikasi AM sukses dan Gmail cocok dengan akun Firebase, sistem otomatis mengaktifkan custom claim Premium.
- Banner website diatur dengan URL gambar HTTPS di panel admin; banner profil akun tetap merupakan fitur terpisah.
- Jangan pernah membagikan service-account JSON atau AM API key. Karena API key pernah dikirim dalam chat, sebaiknya buat/rotasi key baru di penyedia AM lalu simpan key baru hanya di Vercel.

## Catatan Google Login
- Jika popup Google diblokir browser, aplikasi mencoba beralih ke metode redirect.
- Bila masih gagal, cek Firebase Authentication: Google provider aktif, Authorized domains berisi domain persis yang digunakan, dan OAuth consent/configuration project masih valid.
- Jalankan website melalui HTTPS (Vercel), bukan membuka `index.html` langsung dari penyimpanan HP.


## Google Login: tampilkan domain Vercel (reverse proxy Firebase)

Paket ini sudah disiapkan untuk domain `nextools-pro-three.vercel.app`:
- `js/firebase-config.js` memakai `authDomain: "nextools-pro-three.vercel.app"`.
- `vercel.json` meneruskan `/__/auth/*` secara transparan ke `https://faizcraftmc-acc42.firebaseapp.com/__/auth/*`. Jangan ubah ini menjadi redirect 301/302.

Setelah upload seluruh isi ZIP ke root project Vercel dan deploy:
1. Firebase Console > Authentication > Settings > Authorized domains: pastikan `nextools-pro-three.vercel.app` ada.
2. Google Cloud Console > APIs & Services > Credentials > OAuth 2.0 Client ID (Web client yang dipakai provider Google Firebase): tambahkan Authorized redirect URI persis `https://nextools-pro-three.vercel.app/__/auth/handler`.
3. Pertahankan URI lama `https://faizcraftmc-acc42.firebaseapp.com/__/auth/handler` jika masih digunakan oleh aplikasi lain atau alur lama.
4. Pastikan Google provider tetap aktif di Firebase Authentication.
5. Tunggu deployment Vercel selesai, lalu tes login Google pada domain Vercel.

Jika muncul `redirect_uri_mismatch`, berarti URI pada langkah 2 belum ditambahkan ke OAuth Web Client yang benar. Jika `/__/auth/handler` menghasilkan 404/NOT_FOUND, pastikan `vercel.json` berada di root deployment (selevel dengan `index.html`) dan redeploy.

Catatan: reverse proxy ini membuat alur Firebase Auth menggunakan domain Vercel pada browser. Firebase tetap menjadi penyedia autentikasi di belakang layar; project ID dan endpoint layanan Firebase lain tidak berubah.


## Update 5 Desember 2026
- Admin panel sekarang tersedia melalui `/admin.html` (file `admin.html` harus berada sejajar dengan `index.html`).
- Instagram download menggunakan route same-origin `/api/media` untuk mengunduh URL CDN Instagram yang didukung. Jika provider mengubah host/CDN atau link media sudah kedaluwarsa, minta hasil download baru.
- Remove BG upload memakai Catbox sebagai penyimpanan sementara, lalu mengirim URL gambar ke endpoint Remove BG. Pastikan API Catbox dan endpoint NexaDev masih aktif serta menerima request dari domain deployment.
- Username Gen mempunyai fallback lokal jika API eksternal gagal.
- Link AM ditentukan masa berlakunya oleh penyedia AM. Link yang sudah expired tidak bisa dipulihkan dari website; kirim permintaan AM baru dan verifikasi link terbaru.
- Tema UI diseragamkan menjadi putih, biru, dan ungu.
