# Deadline.in

## Menjalankan aplikasi

Ekstrak semua isi ZIP dalam satu folder dan buka index.html di browser modern. Biarkan folder assets, file app.js, dan style.css berada di lokasi semula. Tidak ada paket yang harus diinstal.

## Deploy sebagai website statis

Gunakan folder hasil ekstraksi sebagai direktori publik di hosting statis. Pastikan index.html berada di tingkat teratas bersama app.js, style.css, dan folder assets. Tidak ada perintah build, database, atau API key yang diperlukan. README.md dapat disimpan di luar direktori publik.

## Mulai memakai

- Pilih Pengaturan untuk mengubah nama, memilih tema, atau menghapus data contoh yang belum kamu ubah.
- Tambahkan mata kuliah melalui tombol + di sidebar. Di layar kecil, buka sidebar dari pojok kiri atas.
- Klik Tugas baru atau tekan N. Masukkan nama, tanggal, jam opsional, catatan, prioritas, dan status.
- Di Daftar, klik judul untuk mengedit. Klik label mata kuliah, prioritas, atau status untuk mengubahnya langsung. Angka di sidebar menghitung tugas aktif.
- Di Papan, seret kartu ke kolom yang sesuai. Di HP, ketuk judul kartu dan ubah status.
- Di Kalender, klik angka tanggal untuk daftar tugas atau klik ruang kosong pada tanggal untuk membuat tugas.
- Tekan Ctrl K atau gunakan Cari tugas untuk mencari di semua mata kuliah.
- Lonceng menampilkan tugas lewat waktu, hari ini, dan besok dalam aplikasi. Tidak ada notifikasi ketika aplikasi ditutup. Jam mengikuti waktu perangkat.
- Tugas yang dihapus masuk ke Sampah dan bisa dipulihkan sebelum dihapus permanen.

## Menjaga data

Aplikasi menggunakan localStorage di browser. Tidak ada sinkronisasi antarperangkat atau akun. Nama di bagian profil hanya untuk tampilan. Jika situs dipublikasikan, setiap pengunjung mengelola data masing-masing di browsernya. Orang yang memakai profil browser dan alamat yang sama dapat mengakses tugas yang tersimpan.

Pilih Pengaturan lalu Ekspor cadangan JSON sebelum berpindah alamat, berganti perangkat, memindahkan file, atau membersihkan browser. Pilih Impor cadangan JSON di tempat baru. Impor mengganti data saat ini setelah dikonfirmasi. Hindari mode penyamaran untuk penggunaan jangka panjang. Simpan file cadangan secara pribadi.

## Struktur

- index.html memuat halaman utama.
- style.css mengatur tata letak dan tema.
- app.js berisi logika tugas dan penyimpanan.
- assets memuat ilustrasi serta font Inter dengan lisensi pada OFL.txt.
