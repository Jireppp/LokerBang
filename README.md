# Loker(end)

**Dynamic Multi-Portal Job Search & Curated Application Tracker**

Loker(end) adalah ruang kerja pencarian kerja berbasis Python, FastAPI, dan React yang menarik lowongan terbaru secara paralel dari **7 portal kerja Indonesia**, menyimpannya di cache lokal untuk ditinjau, dan menyinkronkan **hanya lowongan pilihan Anda** ke Google Sheets (`Job_Tracker`).

---

## Fitur Utama

- **Pencarian Dinamis & Fleksibel**
  - Masukkan kata kunci posisi bebas (*custom queries* seperti `Data Analyst`, `Frontend Developer`, `DevOps`, `UI/UX Designer`) atau gunakan 5 *preset* bawaan (`System Analyst`, `IoT Engineer`, `IT Support`, `Product Support`, `Technical Writer`).
  - Pilih wilayah target secara dinamis (`Bandung`, `Jakarta Raya`, `Remote`, `Semua Indonesia`, atau ketik kota lain seperti `Surabaya`, `Yogyakarta`), rentang umur lowongan (`3`, `7`, `14`, atau `30` hari), serta filter level pengalaman (`Semua Level` atau `Entry / Junior`).
- **7 Portal Kerja Paralel & Deduplikasi Otomatis**
  - Menarik lowongan secara bersamaan dari **LinkedIn**, **Jobstreet**, **Glints**, **Kalibrr**, **Dealls**, **Tech in Asia**, dan **Indeed** dengan normalisasi URL kanonik agar tidak terjadi duplikasi.
  - Menggunakan `httpx` untuk HTTP cepat serta fallback **Playwright Chromium** otomatis untuk portal berproteksi WAF/Cloudflare (`Glints`, `Indeed`).
- **Sinkronisasi Google Sheets Terkurasi (Anti-Sampah)**
  - Hasil penarikan baru (`Status: New`) disimpan di cache lokal (`backend/jobs_cache.json`) sehingga Google Sheets Anda tidak penuh oleh ratusan baris yang belum ditinjau.
  - Baris **hanya masuk ke Google Sheets (`Job_Tracker`)** saat Anda mengubah statusnya menjadi `Saved`, `Applied`, `Interview`, atau `Rejected`. Jika dikembalikan ke `New`, baris tersebut otomatis dilepas dari sheet.
- **Dashboard Web Interaktif (*Two-Zone Guide Desk*)**
  - Panel kontrol **Parameter Scraper** yang dapat dilipat (*collapsible*) agar daftar lowongan langsung mendominasi layar.
  - Filter instan berdasarkan status, kata kunci, kategori role dinamis, portal, dan wilayah.
  - Mendukung mode tampilan **Tabel** dan **Kartu** lengkap dengan pagination **10 / 25 / 50** per halaman.

---

## Struktur Proyek

```text
.
├── scraper.py              # Engine scraper paralel 7 portal, parser, & SheetsSync
├── backend/
│   ├── api.py              # FastAPI bridge (/api/jobs, /api/scrape, /api/jobs/status)
│   └── jobs_cache.json     # Cache lokal hasil penarikan lowongan
├── frontend/               # React 18 + TypeScript + Vite + Tailwind CSS dashboard
│   ├── index.html
│   └── src/
│       ├── App.tsx
│       ├── ScraperControls.tsx
│       ├── StatsCards.tsx
│       ├── JobTable.tsx
│       └── ...
├── tests/                  # Suite unit & integration test (pytest)
├── start-dashboard.ps1     # Skrip peluncur 1-klik Backend + Frontend (Windows)
├── requirements.txt        # Dependensi Python runtime
└── requirements-dev.txt    # Dependensi pengembangan & testing
```

---

## 1. Prasyarat & Instalasi

Pastikan **Python 3.10+** dan **Node.js 18+** sudah terpasang, lalu jalankan pada direktori proyek:

```powershell
# Dependensi Python & browser Playwright (fallback Glints / Indeed)
pip install -r requirements.txt
playwright install chromium

# Dependensi Frontend
cd frontend
npm install
cd ..
```

---

## 2. Konfigurasi Google Sheets (`Job_Tracker`)

Agar Loker(end) dapat menyinkronkan lowongan terkurasi ke Google Sheets:

1. **Siapkan Project di Google Cloud Console**
   - Aktifkan **Google Sheets API** dan **Google Drive API** di menu **APIs & Services > Library**.
2. **Buat Service Account & Unduh Key JSON**
   - Masuk ke **APIs & Services > Credentials > + CREATE CREDENTIALS > Service account**.
   - Isi nama service account (misalnya `lokerend-bot`), buat key bertipe **JSON** di tab **Keys**, lalu simpan file ke root proyek sebagai `service_account.json`. *(Jangan pernah meng-upload file ini ke repositori publik.)*
3. **Bagikan Spreadsheet ke Service Account**
   - Buka `service_account.json`, salin nilai `"client_email"`, lalu klik **Share** di Google Spreadsheet target Anda dengan akses **Editor**.
4. **Isi File `.env`**
   ```powershell
   Copy-Item .env.example .env
   ```
   Sesuaikan isi `.env`:
   - `SERVICE_ACCOUNT_FILE=service_account.json`
   - `SPREADSHEET_ID=<id_dari_url_spreadsheet_anda>`
   - `SHEET_NAME=Job_Tracker`

**Skema 10 Kolom `Job_Tracker`:**
`Timestamp_Scraped | Role_Category | Job_Title | Company | Location | Platform | Date_Posted | Experience_Level | Job_URL | Status`

---

## 3. Cara Menjalankan

### A. Web Dashboard + FastAPI Backend (Direkomendasikan)

**1-Klik via PowerShell:**
```powershell
.\start-dashboard.ps1
```

**Atau jalankan di 2 terminal terpisah:**
```powershell
# Terminal 1 — Backend API (Port 8000)
python -m uvicorn backend.api:app --host 127.0.0.1 --port 8000 --reload

# Terminal 2 — Frontend Dashboard (Port 5173)
cd frontend
npm run dev
```
Buka **`http://localhost:5173`** di browser Anda.

### B. Mode CLI (`scraper.py`)

```powershell
# Uji coba tanpa menulis ke Google Sheets
python scraper.py --dry-run

# Filter portal, role preset, atau rentang hari
python scraper.py --portals linkedin,jobstreet --roles system_analyst --days 7

# Nonaktifkan fallback Playwright (HTTP only)
python scraper.py --no-playwright
```

Log eksekusi CLI tersimpan otomatis pada `logs/scraper.log` (rotasi 1 MB × 3 file).

---

## 4. Pengujian & Build

```powershell
# Jalankan seluruh test Python (backend & scraper)
python -m pytest -v

# Verifikasi type-check & production build frontend
cd frontend
npm run build
```
