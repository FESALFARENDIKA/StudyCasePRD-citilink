# Citilink Mobile — Transparansi Status Pencarian & Pemulihan Kendala Tiket

Prototipe aplikasi mobile berbasis **React + Vite + Tailwind CSS** yang dikembangkan berdasarkan dokumen [PRD.txt](./PRD.txt) (Mata Kuliah Rekayasa Interaksi).

## Latar Belakang & Tujuan

Berdasarkan temuan UX Research pada Citilink Mobile, pengguna sering mengalami ketidakpastian ketika pencarian tiket pulang-pergi (PP) berlangsung lama tanpa penjelasan status yang jelas. Aplikasi ini mengimplementasikan:

- **FR-01**: Formulir pencarian penerbangan Pulang-Pergi (PP) lengkap dengan pemilihan bandara domestik dan validasi rute/tanggal.
- **FR-02 & FR-03**: Transparansi 4 status pencarian (*Sedang Mencari*, *Pencarian Berhasil*, *Jadwal Tidak Ditemukan*, *Terjadi Kendala*) beserta indikator progres bertahap yang aksesibel (ikon + teks, tidak hanya mengandalkan warna).
- **FR-04 & FR-05**: Pesan kendala berbahasa sederhana tanpa kode teknis serta aksi pemulihan langsung (*Coba Pencarian Kembali*, *Ubah Rute*, *Ubah Tanggal*, *Kembali ke Formulir*) dengan data pencarian tetap tersimpan.
- **FR-06**: Ringkasan data pencarian sebelum dan selama proses pencarian berlangsung.
- **FR-07**: Informasi promo transparan lengkap dengan syarat, periode berlaku, dan pengecekan kesesuaian otomatis terhadap pencarian pengguna.
- **Simulator Pengujian UX**: Panel skenario untuk menguji kondisi normal, pencarian lama (kasus U1), jadwal kosong, kendala sementara, dan kendala berulang (Risiko #3).

## Menjalankan Aplikasi Secara Lokal

```bash
cd citilink-mobile
npm install
npm run dev
```

*(Di Windows PowerShell dengan ExecutionPolicy terbatas, gunakan `npm.cmd install` dan `npm.cmd run dev`.)*

## Alur Commit & Push (Semantic)

Repositori ini menggunakan Git Hooks otomatis (`.githooks/commit-msg` dan `.githooks/pre-push`) untuk menegakkan standar di [Semantic.txt](./Semantic.txt) dan [CONTRIBUTING.md](./CONTRIBUTING.md).

```bash
# Contoh membuat branch baru
git checkout -b feature/nama-fitur

# Contoh commit semantic
git add .
git commit -m "feat(search): add new filter option"

# Push ke remote
git push -u origin feature/nama-fitur
```
