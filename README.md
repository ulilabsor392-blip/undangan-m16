# Undangan Pernikahan Digital — Tema 3D Motion Maroon (M16)

Undangan web pernikahan siap pakai dan sangat mudah diedit dengan tampilan **split-screen desktop** (panel kiri sticky + kolom kanan scrollable `450px`) dan **mobile full-width**, lengkap dengan palet warna **Deep Maroon (`#550000`)**, **Blush Pink (`#F1E2E2`)**, ilustrasi Rumah Gadang & bunga peony, animasi burung & 3D zoom-through, musik latar, hitung mundur, galeri lightbox, amplop digital, RSVP/ucapan, serta **Panel Edit & Generator Link Tamu WhatsApp** langsung di browser.

## Struktur File
- `index.html` — Struktur halaman lengkap (Cover + 13 bagian undangan + Panel Edit)
- `styles.css` — Seluruh desain visual, responsivitas, animasi, dan tema warna
- `config.js` — **File utama untuk mengedit semua teks, tanggal, lokasi, rekening, foto, cerita cinta, galeri, dan musik**
- `app.js` — Logika interaktif (musik, countdown, slideshow, timeline, lightbox, salin rekening, RSVP/ucapan, panel edit & ekspor `config.js`)
- `assets/` — Ilustrasi latar, bunga peony transparan, dan foto contoh

## Cara Mengedit (2 Cara Mudah)

### Cara 1: Langsung dari Browser (Paling Mudah)
1. Buka undangan di browser (`index.html`).
2. Klik tombol **Edit Undangan** di pojok kiri bawah.
3. Ubah nama mempelai, orang tua, tanggal, lokasi, warna utama, musik MP3, ID YouTube, link Live Streaming, rekening bank, alamat kado, atau **upload foto langsung dari perangkat**.
4. Klik **Terapkan Perubahan** untuk melihat hasilnya seketika.
5. Buka tab **Ekspor** → klik **Unduh File config.js**, lalu timpa file `config.js` lama di folder proyek sebelum diunggah ke hosting agar perubahan bersifat permanen.

### Cara 2: Edit Langsung `config.js`
Buka file `config.js` dengan editor teks (VS Code, Notepad, dll.) lalu ganti isi di bagian:
- `cover`, `couple`, `quote`
- `countdown` (ubah `targetDate` dengan format `YYYY-MM-DDTHH:mm:ss+07:00`)
- `events` (Akad Nikah & Resepsi)
- `dresscode`, `liveStreaming`, `loveStory`, `video`, `gallery`
- `gift` (rekening BCA/BRI/BNI & alamat kado fisik)
- `music.audioUrl` (isi misalnya `"assets/musik.mp3"`; jika dikosongkan akan memutar alunan piano lembut otomatis)

## Cara Kirim Link dengan Nama Tamu
Tambahkan parameter `?to=Nama+Tamu` pada URL undangan, contohnya:
```
https://domain-anda.com/?to=Budi+Santoso
```
Anda juga dapat membuat banyak link sekaligus + teks pesan WhatsApp siap kirim lewat **Edit Undangan → Tab Link Tamu**.

## Cara Menjalankan Lokal
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser.

## Catatan Deploy
Folder ini 100% statis (tanpa backend/database rumit) sehingga bisa langsung diunggah ke:
- **Netlify** (drag & drop folder `undangan-m16`)
- **Vercel**
- **GitHub Pages**
- **Hosting cPanel** (upload ke `public_html`)

> Catatan: Ucapan & RSVP tersimpan secara otomatis di `localStorage` browser pengunjung. Jika ingin menyimpan ucapan secara terpusat lintas perangkat, Anda dapat menghubungkan form `wishes-form` di `app.js` ke Google Sheets (Apps Script), Firebase Firestore, atau Formspree/Supabase.
