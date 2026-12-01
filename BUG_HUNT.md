# Tantangan Bug Hunt — Next.js 15 + Prisma 5 + Auth.js v5 + Supabase (JavaScript)

Branch: `tantangan/bug-hunt`

## Aturan Main
Di branch ini terdapat **5 bug tersembunyi** (campuran bug Next.js 15, keamanan Auth.js/Route Handler, kebocoran data RSC, dan koneksi database Supabase).

Tugasmu **bukan sekadar memperbaiki sampai aplikasi jalan**, tapi menemukan semuanya dan menuliskan di catatan / Pull Request kamu:
1. **Lokasi Bug:** Di file & baris mana bug-nya?
2. **Penjelasan (Maksimal 3 Kalimat):** Kenapa kode tersebut bermasalah? *(Gunakan bahasamu sendiri, jangan copy-paste mentah dari AI).*
3. **Bukti Reproduksi:** Lampirkan screenshot error / hasil `curl` / tangkapan DevTools sebelum bug diperbaiki.

> [!IMPORTANT]
> **Pembagian Level:**
> - **Tier 1 — Wajib (Basic):** Bug #1, Bug #2, Bug #5
> - **Tier 2 — Lanjutan (Challenge):** Bug #3, Bug #4

---

## Daftar Kasus Bug

### Bug #1 (Wajib): Halaman Detail Produk Error
- **Skenario:** Buka salah satu halaman detail produk di browser, misalnya `http://localhost:3000/products/1`.
- **Gejala:** Saat halaman dibuka di Next.js 15, muncul error atau warning di terminal/browser terkait pembacaan parameter route.

### Bug #2 (Wajib): Tombol Hapus Hilang, Tapi Produk Tetap Bisa Dihapus
- **Skenario:** Buka halaman utama `/` tanpa login. Tombol **Hapus** memang tidak muncul di UI (hanya ada di `/admin`).
- **Gejala:** Coba tembak endpoint `DELETE /api/products/1` langsung lewat `curl`, Postman, atau console DevTools tanpa login. Produk tetap terhapus dari database!

### Bug #3 (Lanjutan): Kebocoran Data Sensitif di Halaman Daftar User
- **Skenario:** Login sebagai admin, lalu buka halaman `/admin/users`.
- **Gejala:** Di layar browser memang hanya tampil `name`, `email`, dan `role` — terlihat aman. Tapi coba periksa **View Page Source** atau **Network tab** (response RSC payload) di DevTools!

### Bug #4 (Lanjutan): Halaman Akun Tidak Mau Redirect ke Login
- **Skenario:** Pastikan kamu dalam kondisi **belum login** (logout dulu jika perlu), lalu buka `http://localhost:3000/account`.
- **Gejala:** Seharusnya user otomatis diarahkan ke `/login`, tapi halaman malah tetap di `/account` dan menampilkan kotak pesan error `"Gagal memuat halaman akun!"`.

### Bug #5 (Wajib): Koneksi Database Penuh Saat Development
- **Skenario:** Jalankan `npm run dev`, lalu lakukan perubahan kode dan save berkali-kali (*Hot Reload*).
- **Gejala:** Awalnya lancar, tapi lama-kelamaan muncul error koneksi database penuh (`Too many clients` / connection pool exhausted) dari Supabase PostgreSQL.

---

## Cara Setup Branch Ini
1. Pastikan kamu sudah membuat branch kerja sendiri dari `tantangan/bug-hunt`:
   ```bash
   git checkout tantangan/bug-hunt
   git checkout -b fix/bug-hunt-nama-kamu
   ```
2. Salin `.env.example` ke `.env` dan isi koneksi Supabase + `AUTH_SECRET`, lalu jalankan:
   ```bash
   npm install
   npx prisma generate
   npx prisma db push
   npm run db:seed
   npm run dev
   ```
3. Perbaiki bug satu per satu, tulis catatan analisisnya, dan siapkan diri untuk **sesi review lisan** bersama mentor!
