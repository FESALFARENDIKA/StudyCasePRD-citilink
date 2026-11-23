# Changelog

Seluruh perubahan penting pada proyek **Citilink Mobile — Transparansi Status Pencarian dan Pemulihan Kendala Tiket** dicatat secara terstruktur pada berkas ini.

Format pencatatan mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan konvensi Semantic Commit pada [Semantic.txt](./Semantic.txt) serta ketentuan pencatatan iterasi eksperimen pada `PRD Overview.pptx`.

---

## [0.3.0] - 2026-11-23

### Added
- Menambahkan versi dokumen PRD dalam format LaTeX ([PRD.tex](./PRD.tex)) dan hasil kompilasi PDF siap cetak ([PRD.pdf](./PRD.pdf)) mengikuti struktur 12 bab pada `PRD.md.docx`.
- Menambahkan kotak **User Needs Statement** sesuai format standar `[Pengguna] butuh cara untuk [kebutuhan/tindakan] agar bisa [tujuan/manfaat]` dari `PRD Overview.pptx` (Slide 4).
- Menambahkan berkas [CHANGELOG.md](./CHANGELOG.md) untuk mencatat riwayat iterasi, fitur, dan perbaikan eksperimen secara mendetail.

---

## [0.2.0] - 2026-11-23

### Added
- **Dual-Prototype View Switcher** (`4406e88` — `feat(ui): add website and mobile view switcher`):
  - Menambahkan bilah pemilih di bagian atas layar untuk berpindah langsung antara **Tampilan Mobile** dan **Tampilan Website** tanpa kehilangan data pencarian maupun status aktif.
  - Menambahkan tata letak **Tampilan Website** responsif layar penuh (navbar web, formulir pencarian grid horizontal, ringkasan & promo 2 kolom, serta tombol tampil/sembunyi panel Simulator UX).
  - Menyimpan preferensi tampilan aktif (`mobile` / `web`) di `localStorage`.

### Changed
- Menyesuaikan komponen [SearchForm.jsx](./citilink-mobile/src/components/SearchForm.jsx), [SearchStatusView.jsx](./citilink-mobile/src/components/SearchStatusView.jsx), dan [PromoView.jsx](./citilink-mobile/src/components/PromoView.jsx) agar mendukung `layoutMode="mobile"` dan `layoutMode="web"` secara adaptif.

---

## [0.1.0] - 2026-11-22

### Added
- **Dokumentasi & Tata Kelola Repositori** (`08e336f`, `e6cc94b`):
  - Menambahkan dokumen [PRD.txt](./PRD.txt), panduan [Semantic.txt](./Semantic.txt), [README.md](./README.md), [CONTRIBUTING.md](./CONTRIBUTING.md), dan `.gitignore`.
  - Mengonfigurasi Git Hooks otomatis (`.githooks/commit-msg` dan `.githooks/pre-push`) serta template `.gitmessage` untuk memvalidasi pesan commit semantic dan konvensi penamaan branch.
- **Fondasi Aplikasi Frontend** (`bc5837a`):
  - Menginisialisasi proyek **React + Vite + Tailwind CSS + Lucide Icons** pada folder `citilink-mobile/`.
- **Formulir Pencarian & Ringkasan Data (`FR-01`, `FR-06`)** (`8d2ec1e`):
  - Formulir pencarian tiket **Pulang-Pergi (PP)** & Sekali Jalan dengan 14 bandara domestik Citilink, pencarian bandara, tombol tukar asal/tujuan, validasi rute & tanggal, serta kartu **Ringkasan Data Pencarian** sebelum pencarian dijalankan.
- **Transparansi Status & Pemulihan Kendala (`FR-02`, `FR-03`, `FR-04`, `FR-05`, `NFR-06`)** (`714d91f`):
  - Implementasi 4 status pencarian terpisah (**Sedang Mencari**, **Pencarian Berhasil**, **Jadwal Tidak Ditemukan**, **Terjadi Kendala**) dengan ikon, teks eksplisit, dan warna (aksesibel).
  - Indikator progres bertahap 4 langkah, penghitung detik, dan pesan penenang jujur bila proses berlangsung lebih dari 3 detik (mengatasi temuan U1).
  - Pesan kendala berbahasa sederhana tanpa kode teknis serta aksi pemulihan: **Coba Pencarian Kembali**, **Ubah Rute**, **Ubah Tanggal**, geser tanggal cepat ±1 hari, **Kembali ke Formulir**, dan penyimpanan data otomatis (`localStorage`).
  - Penanganan khusus kendala berulang (Risiko #3) dengan informasi jujur tanpa janji palsu.
- **Informasi Promo & Simulator Pengujian UX (`FR-07`)** (`2e9f3d6`):
  - Halaman **Info Promo** lengkap dengan periode berlaku, rute yang memenuhi syarat, syarat & ketentuan, serta pengecekan kesesuaian otomatis terhadap data pencarian pengguna.
  - Panel **Simulator Pengujian UX** dengan 6 skenario uji (*Otomatis*, *Berhasil Normal*, *Pencarian Lama → Berhasil*, *Jadwal Tidak Ditemukan*, *Kendala → Pulih Saat Coba Lagi*, dan *Kendala Berulang*).

---

## Panduan Pembaruan Changelog

Setiap kali ada iterasi atau perbaikan baru, tambahkan entri di bawah bagian versi terbaru menggunakan kategori berikut:
- **Added**: Fitur atau berkas baru.
- **Changed**: Perubahan pada fitur yang sudah ada.
- **Fixed**: Perbaikan bug atau masalah UX.
- **Removed**: Fitur atau berkas yang dihapus.
