# Crunch Bay – Cemilan Seru, Rasa Juara!

Website statis Crunch Bay yang siap di-deploy ke **GitHub Pages** maupun **Vercel**.

## Isi proyek
- `index.html` — halaman utama website.
- `.gitignore` — file/folder yang tidak perlu diunggah ke Git.

## Menjalankan di komputer
Buka `index.html` menggunakan browser.

## Deploy ke Vercel (cara mudah)
1. Ekstrak ZIP ini.
2. Masukkan folder proyek ke repository GitHub baru, misalnya `crunch-bay`.
3. Buka https://vercel.com/ lalu login menggunakan akun GitHub.
4. Klik **Add New → Project**.
5. Pilih repository `crunch-bay`, lalu klik **Import**.
6. Karena proyek ini berupa HTML statis, biarkan pengaturan framework sebagai **Other**. Tidak perlu Build Command dan Output Directory khusus; gunakan direktori root proyek.
7. Klik **Deploy**. Setelah selesai, Vercel akan memberikan alamat website.

Jika Vercel meminta pengaturan:
- Framework Preset: **Other**
- Root Directory: `./`
- Build Command: kosongkan / None
- Output Directory: kosongkan / default

## Deploy langsung dengan Vercel CLI (opsional)
Jika Node.js sudah terpasang, jalankan perintah berikut dari folder proyek:

```bash
npx vercel
```

Ikuti instruksi di terminal. Untuk menerbitkan versi production:

```bash
npx vercel --prod
```

## Deploy ke GitHub Pages
1. Buka repository GitHub yang berisi file proyek ini.
2. Masuk ke **Settings → Pages**.
3. Pada bagian Build and deployment, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
5. Tunggu proses selesai. GitHub akan menampilkan alamat website.

Website ini tidak memerlukan database, backend, atau proses build khusus untuk ditampilkan sebagai situs statis.
