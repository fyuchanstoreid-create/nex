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
