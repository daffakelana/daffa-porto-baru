# Portofolio Daffa

Situs dan panel admin menggunakan SQLite bawaan Node.js. Konten awal berasal dari backup 19 September 2026.

## Menjalankan situs

Gunakan Node.js 22.13 atau lebih baru. Jalankan `npm ci` lalu `npm run dev`, dan buka [localhost:3000](http://localhost:3000). Untuk mode produksi, jalankan `npm run build` lalu `npm start`.

## Penyimpanan lokal

- `data/portfolio.sqlite` menyimpan proyek, koleksi, urutan, konten dua bahasa, pengaturan situs, dan metadata media.
- `media/` menyimpan berkas gambar asli dan unggahan baru. Sembilan gambar contoh dari backup ada di `media/dummy/`. Aplikasi menyajikannya melalui URL `/media/...`.
- Panel `/admin` memakai `ADMIN_PASSWORD` dan `ADMIN_SESSION_SECRET` di `.env.local`. Halaman publik bisa berjalan langsung dari berkas proyek.

Perubahan admin tersimpan di disk komputer yang menjalankan server. Untuk membuat salinan utuh, hentikan server lalu salin folder `data/` dan `media/` bersama-sama. Jika dihosting, gunakan disk persisten yang dapat ditulis agar perubahan admin bertahan setelah restart dan deploy.
