# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Pencari kerja pribadi (di bidang IT / hardware-IoT / product & technical documentation) yang menggunakan dashboard setiap hari untuk memindai lowongan kerja terbaru (<= 14 hari) dan melacak progres lamaran dari awal hingga tahap wawancara.

## Product Purpose

Loker(end) mengumpulkan lowongan kerja dari 7 portal kerja Indonesia secara paralel (LinkedIn, Jobstreet, Glints, Kalibrr, Dealls, Tech in Asia, Indeed) berdasarkan kata kunci dinamis maupun preset role, melakukan deduplikasi URL otomatis, menyimpannya di cache lokal (`backend/jobs_cache.json`), dan menyinkronkan hanya lowongan berstatus non-`New` (`Saved`, `Applied`, `Interview`, `Rejected`) ke Google Sheets (`Job_Tracker`) agar lembar kerja tetap bersih dan terkurasi.

## Positioning

Satu ruang kerja pelacakan lamaran pribadi dengan penarikan paralel 7 portal Indonesia yang langsung tersinkron dua arah ke Google Sheets `Job_Tracker` (10 kolom) tanpa menimpa status lamaran yang sudah ditandai pengguna.

## Operating Context

- Dipakai di browser desktop maupun layar lebih sempit dalam bahasa Indonesia (zona waktu WIB / UTC+7).
- Daftar lowongan aktif dan pembaruan status cepat adalah alur kerja utama harian; panel kontrol scraper (pilih role, lokasi, portal, sinkronkan, jalankan penarikan) dipakai berkala sehingga perlu tetap ringkas / dapat dilipat (*collapsible*) agar daftar lowongan langsung terlihat di viewport pertama.
- Pagination wajib mendukung pilihan **10, 25, dan 50** item per halaman (default **10** item per halaman) untuk menjaga panjang halaman tetap nyaman dipindai.
- Tersedia dua mode tampilan daftar lowongan: **Tabel** dan **Kartu**.

## Capabilities and Constraints

- **Stack existing**: React 18 + Vite + TypeScript + Tailwind CSS (`frontend/`) terhubung ke FastAPI (`backend/api.py`) dan Python scraper (`scraper.py`).
- **5 Kategori Role Target**: `System Analyst`, `IoT Engineer`, `IT Support`, `Product Support`, `Technical Writer`.
- **Wilayah Pantau**: `Bandung` (Bandung Raya) dan `Jakarta` (Jakarta & Bodetabek).
- **7 Portal Sumber**: `LinkedIn`, `Jobstreet`, `Glints`, `Kalibrr`, `Dealls`, `Tech in Asia`, `Indeed`.
- **Filter & Pencarian**: kata kunci bebas, kategori role, portal sumber, wilayah kerja, dan status lamaran.
- **Status Lamaran Valid**: `New`, `Saved`, `Applied`, `Interview`, `Rejected`.
- **Integrasi Backend**: Endpoint `/api/jobs`, `/api/scrape`, `/api/scrape/status`, `/api/jobs/status`, `/api/health` tetap kompatibel tanpa memutus sinkronisasi `Job_Tracker` dan `jobs_cache.json`.
- **Bahasa Antarmuka**: Bahasa Indonesia yang natural, ramah pengguna, dan jelas (menghindari jargon mesin yang kaku).

## Brand Commitments

- Nama produk: **Loker(end)** (dengan wordmark kapsul khas `Loker` + `(end)`).
- Tidak ada komitmen visual lama yang mengikat; gaya "Rim" lama yang terlalu kaku dan penuh sudut tajam (`border-radius: 0`) diganti dengan dunia visual baru yang lebih luwes, nyaman dipakai harian, dan berfokus pada daftar lowongan.

## Evidence on Hand

- Aplikasi berjalan penuh secara lokal (`frontend/` + `backend/api.py` + `scraper.py`).
- Data lowongan nyata tersedia saat backend membaca `backend/jobs_cache.json` atau Google Sheets `Job_Tracker`. Tidak ada klaim komersial, testimoni, atau metrik pemasaran buatan yang boleh ditambahkan.

## Product Principles

1. **Daftar lowongan adalah pusat perhatian**: Informasi lowongan, filter, pagination (10/25/50), dan pembaruan status selalu mendominasi ruang kerja; kontrol scraper hadir ringkas dan dapat dilipat.
2. **Nyaman dipindai setiap hari**: Tipografi, jarak antarbaris, dan kontras dirancang untuk pemindaian cepat tanpa terasa dingin, sempit, atau kaku seperti log terminal.
3. **Alur lamar tanpa hambatan**: Mengubah status (`New` → `Saved` → `Applied` → `Interview` / `Rejected`) dan membuka tautan lowongan harus terasa instan dan jelas umpan baliknya.
4. **Kejujuran data & status**: Status penarikan paralel 7 portal, jumlah lowongan, dan status koneksi Google Sheets vs cache lokal selalu tampil akurat.

## Accessibility & Inclusion

- Target sentuh kontrol interaktif nyaman diakses (>= 40–44px pada perangkat sentuh), kontras teks memenuhi standar keterbacaan WCAG AA, navigasi keyboard dan `focus-visible` jelas, serta menghormati `prefers-reduced-motion`.
