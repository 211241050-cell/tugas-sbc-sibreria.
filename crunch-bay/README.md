# Crunch Bay – Cemilan Seru, Rasa Juara!

Website statis Crunch Bay yang siap di-deploy ke **GitHub Pages** maupun **Vercel**.
Tanpa database, backend, maupun proses build.

## Isi proyek
```
crunch-bay/
├── index.html      → halaman utama website
├── assets/         → semua foto produk, logo, foto pemilik, dan video review
├── vercel.json     → pengaturan Vercel (clean URLs)
├── .nojekyll       → agar GitHub Pages menyajikan file apa adanya
├── .gitignore      → file yang tidak perlu diunggah ke Git
└── README.md
```

> Penting: folder `assets/` harus ikut terunggah. Tanpa folder ini gambar dan video tidak tampil.

## Menjalankan di komputer
Buka `index.html` dengan browser (klik dua kali). Pastikan folder `assets/` berada di sebelahnya.

## Mengganti foto atau video
Timpa file di folder `assets/` dengan nama file yang sama, lalu commit. Tidak perlu mengubah kode.

## Deploy ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `crunch-bay`.
2. Klik **Add file → Upload files**, lalu seret **semua isi** folder ini (termasuk folder `assets`) dan klik **Commit changes**.
3. Masuk ke **Settings → Pages**.
4. Pada **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu 1–2 menit. Alamat website akan muncul di halaman yang sama, biasanya `https://USERNAME.github.io/crunch-bay/`.

## Deploy ke Vercel
1. Pastikan proyek sudah ada di repository GitHub (langkah 1–2 di atas).
2. Buka https://vercel.com/ dan login dengan akun GitHub.
3. Klik **Add New → Project**, pilih repository `crunch-bay`, lalu **Import**.
4. Pengaturan yang dipakai:
   - Framework Preset: **Other**
   - Root Directory: `./`
   - Build Command: kosongkan
   - Output Directory: kosongkan
5. Klik **Deploy**. Vercel akan memberikan alamat website.

### Alternatif: Vercel CLI
Jika Node.js sudah terpasang, jalankan dari folder proyek:

```bash
npx vercel          # pratinjau
npx vercel --prod   # production
```
