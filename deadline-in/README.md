# deadline.in

Ruang kerja berisi halaman dan blok untuk mencatat tenggat. Mirip cara kerja Notion, tampilan sendiri.
Tanpa dependensi, tanpa database. Data tersimpan di browser (localStorage), cadangan lewat Ekspor/Impor JSON.

## Jalankan lokal
    npm start        # http://localhost:3000

## Deploy (Scalingo atau host Node apa pun)
    git init && git add . && git commit -m "deadline.in"
    scalingo create nama-app
    git push scalingo master      # atau main, sesuai nama cabangmu

Platform membaca `package.json` (Node) dan `Procfile` (`web: node server.js`), lalu memberi `PORT` sendiri.
Cek hidup: `/healthz`.

## Isi
- `server.js`  server statis kecil, header keamanan + CSP
- `public/`    `index.html`, `style.css`, `app.js`, `theme.js`

## Alasan desain (satu baris per keputusan)
- Kertas hangat + tinta gelap: halaman catatan harus nyaman dibaca lama.
- Aksen merah hanya untuk tenggat mendesak (H-2 atau lebih dekat) dan ".in": merah = perhatikan ini.
- Cap "H-3" bertepi tebal: satu motif khas, dari kebiasaan menghitung mundur hari di Indonesia.
- Judul serif sistem, isi sans sistem: tanpa unduhan font, cepat, berkarakter lewat judul.
- Tanpa ikon: label teks lebih jelas daripada glyph generik.
- Tema terang dan gelap: tidak ada alasan merek untuk satu tema saja, jadi pengguna memilih.
- Logo: teks "deadline.in" sebagai placeholder, belum ada logo final.

## Batas yang diketahui
- Data per browser. Ganti perangkat = Ekspor lalu Impor.
- Belum ada: halaman bersarang, seret-lepas, pengingat/notifikasi, login.
