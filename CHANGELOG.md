# Changelog

Catatan lengkap seluruh iterasi, penambahan fitur, perbaikan, dan verifikasi pada proyek **Citilink Mobile — Transparansi Status Pencarian dan Pemulihan Kendala Tiket** dari awal pengembangan hingga saat ini.

Format mengacu pada [Keep a Changelog](https://keepachangelog.com/id/1.1.0/), konvensi Semantic Commit pada [Semantic.txt](./Semantic.txt), serta ketentuan pencatatan perubahan eksperimen pada `PRD Overview.pptx` (Slide 11).

---

## Ringkasan Riwayat Versi & Commit

| Versi | Tanggal | Ringkasan Perubahan | Commit Hash |
|---|---|---|---|
| `v0.1.0` | 2026-11-22 | Rilis awal prototipe Citilink Mobile (`FR-01`–`FR-07`, `NFR-01`–`NFR-06`) & Simulator UX | `8d2ec1e`, `714d91f`, `2e9f3d6`, `bc5837a` |
| `v0.1.1` | 2026-11-22 | Inisialisasi Git, dokumentasi repo, Git Hooks Semantic Commit/Branch, & upload ke GitHub | `08e336f`, `e6cc94b` |
| `v0.2.0` | 2026-11-23 | Penambahan dua tipe prototipe: pemilih **Tampilan Mobile** & **Tampilan Website** | `4406e88` |
| `v0.3.0` | 2026-11-23 | Evaluasi PRD, konversi ke LaTeX (`PRD.tex`), kompilasi PDF (`PRD.pdf`), & pembuatan Changelog | `4a4dc7e`, `6cc6e5e` |
| `v0.3.1` | 2026-11-23 | Pelengkapan kronologi detail seluruh iterasi pengembangan dari awal sampai saat ini | `a7d8f2c` |
| `v0.4.0` | 2026-12-19 | Penambahan deployment GitHub Pages (`deploy.yml`, `base: './'`) dan PRD lengkap di `README.md` | *(commit terbaru)* |

---

## Riwayat Lengkap Iterasi (Kronologis: Awal → Saat Ini)

### [0.4.0] - 2026-12-19 — Deployment GitHub Pages & PRD Lengkap di README
**Tujuan:** Menyediakan tautan website aktif untuk pengujian dan penilaian akhir serta menyatukan dokumen PRD lengkap ke dalam `README.md`.

#### Added
- `.github/workflows/deploy.yml`: Workflow GitHub Actions otomatis untuk membangun `citilink-mobile/dist` dan menerbitkannya ke GitHub Pages (`https://fesalfarendika.github.io/StudyCasePRD-citilink/`).
- Menambahkan konfigurasi `base: './'` pada `citilink-mobile/vite.config.js` agar seluruh aset statis termuat dengan benar di subpath GitHub Pages.

#### Changed
- Memuat isi lengkap **Product Requirements Document (PRD v1.0)** beserta tautan website live langsung ke dalam [README.md](./README.md).

---

### [0.1.0] - 2026-11-22 (17:16 – 17:23 WIB) — Awal Pengembangan Prototipe
**Tujuan:** Membangun aplikasi prototipe berdasarkan dokumen [PRD.txt](./PRD.txt) untuk mengatasi masalah ketidakpastian status pencarian dan pemulihan kendala tiket pada Citilink Mobile.

#### Added
- **Inisialisasi Proyek (`bc5837a`)**:
  - Membuat proyek frontend berbasis **React + Vite + Tailwind CSS v4 + Lucide Icons** di folder `citilink-mobile/`.
  - Mengonfigurasi palet warna Citilink (`#008641`, `#006b34`, `#8dc63f`), tipografi `Plus Jakarta Sans`, dan gaya responsif mobile-first pada `citilink-mobile/src/index.css` dan `citilink-mobile/index.html`.
- **Data Penerbangan, Formulir PP, & Ringkasan (`8d2ec1e` — `FR-01`, `FR-06`)**:
  - `citilink-mobile/src/data/flightData.js` (298 baris): 14 bandara domestik Citilink, generator jadwal penerbangan deterministik (`QG xxx`), 4 promo dengan fungsi evaluasi kelayakan otomatis, dan 6 skenario simulasi UX.
  - `citilink-mobile/src/components/AirportPickerModal.jsx` (144 baris): Modal/bottom-sheet pencarian bandara berdasarkan kota, nama bandara, provinsi, atau kode IATA, serta pencegahan pemilihan asal = tujuan.
  - `citilink-mobile/src/components/SearchForm.jsx` (365 baris): Formulir pencarian Pulang-Pergi (PP) & Sekali Jalan, tombol tukar rute, validasi tanggal sesuai Business Rules #1–#2, dan kartu akses cepat ke Info Promo.
  - `citilink-mobile/src/components/SearchSummaryCard.jsx` (111 baris): Ringkasan rute, tanggal berangkat/pulang, dan jenis perjalanan sebelum maupun selama pencarian.
- **Transparansi Status & Pemulihan Kendala (`714d91f` — `FR-02`, `FR-03`, `FR-04`, `FR-05`, `NFR-06`)**:
  - `citilink-mobile/src/components/SearchStatusView.jsx` (707 baris):
    - 4 status pencarian terpisah (*Sedang Mencari*, *Pencarian Berhasil*, *Jadwal Tidak Ditemukan*, *Terjadi Kendala*) dengan ikon, label teks eksplisit, dan `aria-live="polite"` (tidak hanya mengandalkan warna).
    - Progres bertahap 4 langkah, penghitung waktu (detik), dan pesan penenang jujur saat pencarian melebihi 3 detik (menjawab temuan U1).
    - Pembedaan jelas antara *Jadwal Tidak Ditemukan* vs *Terjadi Kendala*, pesan bahasa sederhana tanpa kode teknis, serta penanganan jujur untuk kendala berulang (Risiko #3).
    - Aksi pemulihan langsung: **Coba Pencarian Kembali**, **Ubah Rute**, **Ubah Tanggal**, geser tanggal cepat ±1 hari, dan **Kembali ke Formulir**.
  - `citilink-mobile/src/components/QuickEditModal.jsx` (238 baris): Modal ubah rute/tanggal langsung dari halaman status tanpa mengisi ulang data lain.
- **Informasi Promo & Simulator Pengujian UX (`2e9f3d6` — `FR-07`)**:
  - `citilink-mobile/src/components/PromoView.jsx` (159 baris): Daftar promo lengkap dengan syarat & ketentuan, periode berlaku, rute yang memenuhi syarat, tombol salin kode, dan penjelasan otomatis mengapa promo bisa/belum bisa digunakan.
  - `citilink-mobile/src/components/SimulatorPanel.jsx` (119 baris): Panel pengujian UX dengan 6 skenario (*Otomatis*, *Berhasil Normal*, *Pencarian Lama → Berhasil*, *Jadwal Tidak Ditemukan*, *Kendala → Pulih Saat Coba Lagi*, *Kendala Berulang*) serta daftar cek cakupan `FR-01`–`FR-07`.
  - `citilink-mobile/src/App.jsx` (359 baris): Orkestrasi alur pencarian, penyimpanan otomatis data pencarian ke `localStorage` (mitigasi Risiko #4), bingkai layar smartphone 400px untuk preview desktop, dan navigasi bawah mobile.

#### Fixed
- Menambahkan state `searchRunId` sebagai `key` pada `SearchStatusView` di `App.jsx` agar pilihan penerbangan Pergi/Pulang otomatis di-reset setiap kali pengguna menjalankan pencarian baru atau mencoba kembali.

#### Verified
- Kompilasi produksi `npm.cmd run build` berhasil tanpa error (`689 ms`).
- Server pengembangan berjalan dan diverifikasi di `http://localhost:5173/`.

---

### [0.1.1] - 2026-11-22 (17:31 – 17:33 WIB) — Setup Git, Semantic Hooks, & Upload GitHub
**Tujuan:** Mengunggah aplikasi ke repositori GitHub dan menegakkan standar penamaan branch serta pesan commit sesuai [Semantic.txt](./Semantic.txt).

#### Added
- Dokumentasi repositori (`08e336f`): `.gitignore`, `README.md`, `CONTRIBUTING.md`, `PRD.txt`, dan `Semantic.txt`.
- Otomatisasi validasi Semantic Git (`e6cc94b`):
  - `.githooks/commit-msg`: Memvalidasi format `<type>(optional-scope): <short-summary>` dengan tipe valid (`feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `revert`, `build`, `ci`) dan batas panjang subjek.
  - `.githooks/pre-push`: Memvalidasi nama branch saat push (`feature/`, `bugfix/`, `hotfix/`, `release/`, `docs/`, `refactor/`, `test/`, `chore/`).
  - `.gitmessage`: Template pesan commit otomatis.

#### Removed
- Menghapus berkas sisa template bawaan Vite yang tidak digunakan (`citilink-mobile/src/App.css` dan `citilink-mobile/src/assets/`).

#### Verified
- Seluruh 6 commit awal (`08e336f` s.d. `bc5837a`) lolos validasi hook `.githooks/commit-msg` dan berhasil di-push ke `https://github.com/FESALFARENDIKA/StudyCasePRD-citilink.git` (branch `main`).

---

### [0.2.0] - 2026-11-23 (08:24 – 08:27 WIB) — Dual Prototype: Mobile & Website
**Tujuan:** Menyediakan dua tipe prototipe yang dapat dipilih langsung oleh pengguna/penguji: **Tampilan Mobile** dan **Tampilan Website**.

#### Added
- **Prototype View Switcher (`4406e88`)**:
  - Menambahkan bilah pemilih di bagian atas `App.jsx` untuk berpindah antara **Tampilan Mobile** (bingkai smartphone + bottom nav) dan **Tampilan Website** (layar penuh responsif + top navbar website).
  - Menambahkan tombol tampilkan/sembunyikan panel **Simulator UX** pada mode Website.
  - Menyimpan pilihan tampilan aktif di `localStorage` (`citilink_prototype_view_v1`) dengan sinkronisasi penuh data pencarian, status, dan skenario simulasi antar kedua mode.

#### Changed
- `citilink-mobile/src/components/SearchForm.jsx`: Menambahkan `layoutMode="web"` dengan grid horizontal 12-kolom (Asal ↔ Tujuan, Tanggal, Penumpang sejajar) serta tata letak 2-kolom untuk Ringkasan Data & Banner Promo.
- `citilink-mobile/src/components/SearchStatusView.jsx`: Menambahkan header/breadcrumb bergaya web pada `layoutMode="web"`.
- `citilink-mobile/src/components/PromoView.jsx`: Menambahkan grid 2-kolom untuk kartu promo pada `layoutMode="web"`.

#### Verified
- Kompilasi produksi `npm.cmd run build` berhasil tanpa error (`1,64 s`).
- Commit `4406e88` lolos validasi semantic hook dan berhasil di-push ke `origin/main`.

---

### [0.3.0] - 2026-11-23 (08:31 – 08:35 WIB) — Evaluasi PRD, LaTeX, PDF, & Changelog Awal
**Tujuan:** Menyelaraskan dokumen PRD dengan template `PRD.md.docx` dan materi `PRD Overview.pptx`, lalu menyusun versi LaTeX yang rapi dan siap cetak.

#### Added
- `PRD.tex` & `PRD.pdf` (`4a4dc7e`):
  - Mengonversi seluruh isi `PRD.txt` ke dokumen LaTeX (`PRD.tex`) mengikuti struktur 12 bab `PRD.md.docx` ditambah Bab 13 (*Prioritas Pengembangan*) dan Bab 14 (*Risks & Limitations*).
  - Menambahkan blok **User Needs Statement** sesuai formula standar Slide 4 `PRD Overview.pptx`: `[Pengguna] butuh cara untuk [kebutuhan/tindakan] agar bisa [tujuan/manfaat]`.
  - Mengompilasi `PRD.tex` menggunakan `pdflatex` (MiKTeX) menjadi `PRD.pdf` (12 halaman, ukuran A4, aksen warna Citilink, tabel `booktabs`/`tabularx`, header & footer otomatis).
- `CHANGELOG.md` (`6cc6e5e`): Menambahkan pencatatan versi awal proyek.

---

### [0.3.1] - 2026-11-23 (08:36 WIB) — Pelengkapan Kronologi Detail Changelog
**Tujuan:** Melengkapi `CHANGELOG.md` agar memuat seluruh riwayat iterasi dari awal pengembangan (`v0.1.0`) hingga kondisi terbaru secara rinci untuk dokumentasi eksperimen.

#### Changed
- Memperluas [CHANGELOG.md](./CHANGELOG.md) dengan tabel ringkasan versi & commit hash, uraian kronologis per iterasi (tujuan, daftar berkas & jumlah baris, perbaikan internal, serta hasil verifikasi).
