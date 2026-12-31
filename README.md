# Penalaran Matematika Gacor Mister Jonas 1

Aplikasi web latihan dan try out **SNBT 2027 — Penalaran Matematika** yang disusun presisi dari naskah PDF unggahan (20 soal dalam 5 kelompok teks stimulus, acuan waktu 42,5 menit).

## Fitur Utama

- **Cover interaktif** dengan ilustrasi geometri & pola gelombang mekanis, kolom Nama Lengkap, pilihan Mode Latihan atau Mode Try Out, serta pengaturan durasi Try Out (bawaan **42,5 menit** sesuai PDF, dapat disesuaikan).
- **Transfer presisi seluruh 20 soal PDF** dalam 5 slide kelompok stimulus bersama (`TEKS 1` – `TEKS 5`), lengkap dengan gambar asli PDF beresolusi tinggi untuk diagram proyeksi (`TEKS 3`) dan grafik pasokan/terjual (`TEKS 4`), tabel pernyataan Ya/Tidak (`Soal 6` & `Soal 14`), serta notasi matematika KaTeX.
- **Mode Latihan**: koreksi langsung benar/salah setelah memilih jawaban dan tombol **Buka Pembahasan** tertutup secara bawaan di setiap soal.
- **Mode Try Out**: timer hitung mundur, fitur **Tandai Ragu-Ragu**, navigasi 20 soal, pengumpulan otomatis saat waktu habis, serta **Estimasi Skor IRT Latihan** (model 2PL EAP skala 200–800 dengan parameter awal asumsi) setelah selesai.
- **Pembahasan lengkap 8 bagian** untuk setiap soal (kunci, konsep utama, informasi stimulus, langkah formal, cara cepat SNBT, analisis pilihan lain, kesalahan umum, dan catatan editorial bila relevan).
- **Narator suara (Web Speech API)**: bacakan stimulus, soal, dan pembahasan dalam bahasa Indonesia dengan kontrol jeda, lanjutkan, berhenti, serta kecepatan baca.
- **Penyimpanan lokal (`localStorage`)**: progres Latihan dan Try Out tersimpan terpisah, mendukung **Lanjutkan Progres** dan **Reset Progres** dengan konfirmasi.
- **Responsif & Layar Penuh**: nyaman di ponsel maupun desktop, menghormati pengaturan `prefers-reduced-motion`, dan berjalan penuh tanpa API key eksternal.

## Menjalankan di Lokal

```bash
npm ci
npm run dev
```

Uji logika (unit test):

```bash
npx tsx --test src/utils/appLogic.test.ts
```

Uji build produksi:

```bash
npm run build
```

## Ekspor ke GitHub & Deploy ke Vercel

1. **Pastikan repository bersih** (folder `node_modules/`, `dist/`, dan file `.env` tidak di-commit; pastikan `package.json` dan `package-lock.json` ikut di-commit).
2. **Push ke GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial release: Penalaran Matematika Gacor Mister Jonas 1"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO-ANDA.git
   git push -u origin main
   ```
3. **Import ke Vercel**:
   - Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repository GitHub Anda.
   - Pengaturan build (otomatis terbaca dari `vercel.json`):
     - **Framework Preset**: `Vite`
     - **Install Command**: `npm ci`
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Node.js Version**: `20.x` atau `22.x`
   - Klik **Deploy**.

Tidak ada environment variable maupun API key rahasia yang diperlukan agar aplikasi dapat berjalan penuh di produksi.

## Catatan Estimasi Skor IRT

Estimasi skor pada rentang **200–800** dihitung menggunakan pendekatan **IRT 2PL (Expected A Posteriori)** dengan parameter daya pembeda (`a`) dan kesulitan (`b`) awal sebagai asumsi latihan. Skor ini **bukan** skor resmi SNBT/SNPMB.
