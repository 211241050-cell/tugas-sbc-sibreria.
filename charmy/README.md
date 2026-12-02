# Charmy – Gantungan Kunci Lucu, Kecil Mungil Bahagia Besar

Website statis Charmy yang siap di-deploy ke **GitHub Pages** maupun **Vercel**.
Tanpa database, backend, maupun proses build.

## Isi proyek
```
charmy/
├── index.html      → halaman utama website
├── assets/         → logo dan foto produk
├── vercel.json     → pengaturan Vercel (clean URLs)
├── .nojekyll       → agar GitHub Pages menyajikan file apa adanya
├── .gitignore
└── README.md
```

> Penting: folder `assets/` harus ikut terunggah. Tanpa folder ini gambar tidak tampil.

## Menjalankan di komputer
Buka `index.html` dengan browser. Pastikan folder `assets/` berada di sebelahnya.

## Mengganti foto
Timpa file di folder `assets/` dengan nama file yang sama, lalu commit.

## Deploy ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `charmy`.
2. Klik **Add file → Upload files**, seret **semua isi** folder ini (termasuk `assets`), lalu **Commit changes**.
3. Buka **Settings → Pages**.
4. Pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
5. Tunggu 1–2 menit. Alamatnya biasanya `https://USERNAME.github.io/charmy/`.

## Deploy ke Vercel
1. Pastikan proyek sudah ada di repository GitHub.
2. Buka https://vercel.com/ dan login dengan GitHub.
3. **Add New → Project**, pilih repository `charmy`, lalu **Import**.
4. Framework Preset: **Other**. Root Directory: `./`. Build Command dan Output Directory dikosongkan.
5. Klik **Deploy**.

Alternatif lewat CLI: `npx vercel` (pratinjau) dan `npx vercel --prod` (production).
