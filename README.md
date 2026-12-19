# Citilink Mobile — Transparansi Status Pencarian & Pemulihan Kendala Tiket (Eksperimen A: PRD Only)

> **Eksperimen A (PRD Only)** — Repositori prototipe aplikasi mobile & web responsif berbasis **React + Vite + Tailwind CSS** yang dikembangkan menggunakan dokumen **Product Requirements Document (PRD)** tanpa paket UX Skill tambahan.

- **Penyusun:** Fesal Farendika (NIM `202310370311337`) — Rekayasa Interaksi C
- **Live Website (GitHub Pages):** https://fesalfarendika.github.io/StudyCasePRD-citilink/
- **Repositori GitHub:** https://github.com/FESALFARENDIKA/StudyCasePRD-citilink
- **Changelog:** [CHANGELOG.md](./CHANGELOG.md)
- **Folder Proyek Aplikasi:** [citilink-mobile/](./citilink-mobile)

## Menjalankan Aplikasi Secara Lokal

```bash
cd citilink-mobile
npm install
npm run dev       # Jalankan server lokal di http://localhost:5173
npm run build     # Build produksi ke citilink-mobile/dist/
```

*(Di Windows PowerShell dengan ExecutionPolicy terbatas, gunakan `npm.cmd install` dan `npm.cmd run dev`.)*

## Deployment Web (GitHub Pages)

Repositori ini menggunakan workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) untuk membangun `citilink-mobile/dist` dan menerbitkannya otomatis ke GitHub Pages setiap kali ada `push` ke branch `main`.
- Pastikan di GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

---
# PRODUCT REQUIREMENTS DOCUMENT (PRD)

## Fitur: Transparansi Status Pencarian dan Pemulihan Kendala Tiket — Citilink Mobile

**Versi:** 1.0  
**Status:** Draft  
**Jenis Produk:** Pengembangan fitur pengalaman pengguna (UX) pada aplikasi mobile  
**Produk:** Citilink Mobile  
**Disusun oleh:** Fesal Farendika  
**NIM:** 202310370311337  
**Kelas:** Rekayasa Interaksi C

---

## 1. Product Overview

### 1.1 Latar Belakang

Citilink Mobile merupakan aplikasi yang digunakan pengguna untuk mencari informasi penerbangan, termasuk menentukan rute, tanggal keberangkatan, dan tanggal kepulangan. Dalam proses pencarian tiket pulang-pergi (PP), pengguna perlu memasukkan informasi perjalanan sebelum menjalankan pencarian dan melihat pilihan penerbangan yang tersedia.

Berdasarkan hasil UX Research pada Worksheet 5, ditemukan bahwa salah satu kendala yang dialami pengguna adalah proses pencarian yang membutuhkan waktu lama tanpa informasi status yang cukup jelas. Responden U1 menyampaikan bahwa aplikasi hanya menampilkan gambar loading dan tulisan masih mencari, sehingga pengguna tidak mengetahui apakah sistem masih memproses pencarian atau sedang mengalami kendala.

Kondisi tersebut membuat pengguna merasa tidak yakin ketika menunggu hasil pencarian. Pengguna juga membutuhkan informasi mengenai alasan hasil penerbangan belum muncul dan tindakan yang dapat dilakukan selanjutnya. Bahkan, pengguna dapat mempertimbangkan aplikasi lain apabila proses pencarian berlangsung terlalu lama.

Temuan tersebut diperkuat melalui Empathy Map dan User Journey Map pada Worksheet 6 dan Worksheet 7. Pengguna membutuhkan informasi status pencarian yang transparan, penjelasan kendala menggunakan bahasa sederhana, serta arahan tindakan yang dapat membantu melanjutkan pencarian.

Oleh karena itu, PRD ini mengusulkan pengembangan fitur **Transparansi Status Pencarian dan Pemulihan Kendala** pada Citilink Mobile. Fitur ini berfokus pada pemberian umpan balik selama pencarian berlangsung, penjelasan ketika hasil tidak muncul, dan kemudahan pengguna untuk melanjutkan pencarian.

### 1.2 Product Vision

Mewujudkan pengalaman pencarian tiket penerbangan yang informatif dan memberikan kepastian kepada pengguna melalui informasi status yang transparan, pesan kendala yang mudah dipahami, serta langkah pemulihan yang jelas ketika pencarian tidak berjalan sesuai harapan.

### 1.3 Target Pengguna

Target pengguna utama adalah pengguna Citilink Mobile yang melakukan pencarian penerbangan, khususnya mahasiswa atau pengguna sesekali yang mencari tiket untuk perjalanan pribadi seperti pulang kampung atau liburan.

Karakteristik target pengguna:

- Menggunakan smartphone untuk mencari informasi penerbangan.
- Tidak selalu menggunakan Citilink Mobile secara rutin.
- Melakukan pencarian dengan memasukkan kota asal, kota tujuan, tanggal keberangkatan, dan tanggal kepulangan.
- Membutuhkan informasi jadwal dan harga penerbangan yang sesuai dengan rencana perjalanan.
- Membutuhkan kepastian ketika proses pencarian berlangsung lama atau hasil tidak muncul.

---

## 2. User Problem

Berdasarkan hasil wawancara, Empathy Map, dan User Journey Map pada worksheet sebelumnya, ditemukan beberapa permasalahan yang berkaitan dengan pengalaman pencarian tiket.

1. Pengguna tidak mengetahui apakah proses pencarian masih berlangsung atau sedang mengalami kendala ketika loading berlangsung lama.
2. Informasi yang ditampilkan selama proses pencarian belum memberikan kepastian yang cukup kepada pengguna.
3. Pengguna tidak mengetahui alasan hasil penerbangan belum muncul, misalnya apakah jadwal tidak tersedia atau terdapat kendala dalam proses pencarian.
4. Pengguna membutuhkan petunjuk yang jelas mengenai tindakan selanjutnya ketika pencarian tidak memberikan hasil seperti yang diharapkan.
5. Pengguna berpotensi meninggalkan aplikasi dan mempertimbangkan layanan maskapai atau aplikasi tiket lain ketika proses pencarian terlalu lama.
6. Sebagian pengguna mengalami kebingungan ketika informasi promo yang diharapkan tidak muncul dan ketentuan promo tidak dipahami dengan jelas.

### Problem Statement

Pengguna Citilink Mobile membutuhkan informasi status pencarian yang jelas, penjelasan kendala yang mudah dipahami, dan arahan tindakan selanjutnya karena mereka mengalami ketidakpastian ketika proses pencarian tiket berlangsung lama atau hasil penerbangan belum muncul.

### Design Challenge

Bagaimana Citilink Mobile dapat memberikan umpan balik yang jelas dan menyediakan langkah pemulihan ketika pencarian tiket mengalami kendala agar pengguna tetap memahami kondisi pencarian dan mengetahui tindakan yang perlu dilakukan?

---

## 3. User Persona

**Nama:** Teddy Febriansyah (nama samaran)  
**Usia:** 20 tahun  
**Pekerjaan:** Mahasiswa  
**Produk yang digunakan:** Citilink Mobile

### Karakteristik

- Sesekali menggunakan Citilink Mobile untuk mengecek dan mencari tiket penerbangan.
- Menggunakan aplikasi ketika memiliki rencana perjalanan, seperti pulang kampung atau liburan.
- Memasukkan kota asal, kota tujuan, tanggal keberangkatan, dan tanggal kepulangan ketika mencari tiket PP.
- Memperhatikan pilihan jadwal dan harga penerbangan.
- Membutuhkan informasi yang jelas ketika hasil pencarian tidak muncul sesuai harapan.

### Goals

- Menemukan jadwal penerbangan yang sesuai dengan rute dan tanggal perjalanan.
- Memahami hasil pencarian tanpa harus menunggu dalam ketidakpastian.
- Mengetahui apakah pencarian masih berlangsung atau mengalami kendala.
- Menentukan tindakan selanjutnya ketika hasil pencarian belum muncul.
- Memperoleh informasi penerbangan dan promo yang mudah dipahami.

### Pain Points

- Tidak mengetahui apakah proses pencarian masih berjalan atau mengalami error.
- Tidak memperoleh penjelasan yang cukup ketika hasil penerbangan belum muncul.
- Bingung menentukan apakah perlu menunggu, memeriksa data, atau mencoba pencarian kembali.
- Dapat mempertimbangkan aplikasi lain ketika pencarian berlangsung terlalu lama.

### Needs

- Indikator status pencarian yang informatif dan transparan.
- Penjelasan kendala menggunakan bahasa sederhana.
- Petunjuk tindakan lanjutan yang jelas dan praktis.
- Kemudahan mencoba kembali tanpa mengisi ulang seluruh data pencarian.
- Alur pencarian tiket yang tetap sederhana dan mudah dipahami.

**Dasar Persona:** Persona disusun berdasarkan sintesis hasil wawancara U1–U5 dan Empathy Map pada Worksheet 5 dan Worksheet 6. Nama Teddy Febriansyah merupakan nama samaran yang digunakan dalam dokumentasi persona.

---

## 4. Product Goals

Produk memiliki tujuan sebagai berikut:

1. Memberikan informasi status pencarian tiket yang jelas selama proses berlangsung.
2. Membantu pengguna memahami kondisi ketika hasil pencarian belum muncul.
3. Mengurangi ketidakpastian pengguna ketika proses pencarian membutuhkan waktu lebih lama.
4. Memberikan arahan tindakan yang dapat dilakukan ketika terjadi kendala pencarian.
5. Memudahkan pengguna melanjutkan pencarian tanpa mengulang seluruh pengisian data.
6. Mempertahankan alur pencarian yang sederhana dan mudah dipahami.
7. Mendukung transparansi informasi promo sebagai kebutuhan pendukung pengalaman pencarian.

### Success Metrics

| Indikator | Target Awal |
|---|---|
| Pengguna dapat membedakan status pencarian yang berlangsung, berhasil, dan mengalami kendala | Divalidasi melalui usability testing |
| Pengguna dapat memahami pesan kendala yang ditampilkan | Divalidasi melalui usability testing |
| Pengguna dapat menentukan tindakan selanjutnya ketika pencarian mengalami kendala | Divalidasi melalui usability testing |
| Pengguna dapat mencoba kembali pencarian tanpa mengisi ulang seluruh data | Divalidasi melalui pengujian alur |
| Pengguna dapat menemukan informasi rute dan tanggal yang telah dimasukkan | Divalidasi melalui usability testing |
| Tingkat keberhasilan penyelesaian skenario pencarian tiket | Diukur melalui usability testing |

Catatan: Target numerik belum ditetapkan karena penelitian sebelumnya belum mengukur baseline keberhasilan, durasi pencarian, atau tingkat kesalahan secara kuantitatif. Target dapat ditentukan setelah pengujian awal dilakukan.

---

## 5. Functional Requirements

### FR-01: Pengisian Data Pencarian Penerbangan

Sistem harus memungkinkan pengguna memasukkan informasi penerbangan sebelum menjalankan pencarian tiket.

Data pencarian terdiri dari:

- Kota atau bandara asal.
- Kota atau bandara tujuan.
- Tanggal keberangkatan.
- Tanggal kepulangan.
- Jenis perjalanan pulang-pergi (PP).

Ketentuan:

- Pengguna dapat memilih kota atau bandara asal dan tujuan.
- Pengguna dapat menentukan tanggal keberangkatan dan kepulangan.
- Sistem memvalidasi kelengkapan informasi yang diperlukan sebelum pencarian dijalankan.
- Sistem menampilkan kembali informasi pencarian yang telah dipilih.
- Pengguna dapat memeriksa dan mengubah informasi sebelum menjalankan pencarian.

### FR-02: Informasi Status Pencarian

Sistem harus menampilkan informasi status selama proses pencarian tiket berlangsung.

Status pencarian meliputi:

- **Sedang Mencari:** Sistem sedang memproses permintaan pencarian penerbangan.
- **Pencarian Berhasil:** Sistem telah memperoleh hasil penerbangan untuk ditampilkan.
- **Jadwal Tidak Ditemukan:** Sistem tidak memperoleh jadwal penerbangan yang sesuai dengan kriteria pencarian.
- **Terjadi Kendala:** Sistem tidak dapat menyelesaikan pencarian karena terdapat kendala dalam proses.

Ketentuan:

- Status pencarian ditampilkan pada area yang mudah dilihat pengguna.
- Informasi status diperbarui sesuai kondisi proses pencarian.
- Sistem tidak boleh menampilkan status berhasil sebelum hasil pencarian tersedia.
- Sistem harus membedakan kondisi pencarian yang masih berlangsung dengan kondisi pencarian yang gagal atau tidak menemukan jadwal.
- Status yang ditampilkan harus menggunakan bahasa sederhana dan mudah dipahami.

### FR-03: Indikator Proses Pencarian

Sistem harus memberikan umpan balik kepada pengguna selama proses pencarian berlangsung.

Ketentuan:

- Sistem menampilkan indikator bahwa pencarian sedang berjalan.
- Indikator dilengkapi keterangan yang menjelaskan kondisi pencarian.
- Informasi yang ditampilkan tidak hanya berupa animasi loading tanpa penjelasan.
- Jika pencarian masih berlangsung, sistem tetap menampilkan status tersebut.
- Jika terjadi kendala, sistem mengubah informasi yang ditampilkan sesuai kondisi pencarian.

### FR-04: Pesan Kendala Pencarian

Sistem harus menampilkan pesan ketika pencarian tidak dapat diselesaikan atau hasil penerbangan belum tersedia.

Ketentuan:

- Pesan menjelaskan kondisi yang terjadi berdasarkan informasi yang diketahui sistem.
- Pesan menggunakan bahasa sederhana dan tidak hanya menampilkan kode teknis.
- Pesan membedakan kondisi jadwal tidak ditemukan dengan kegagalan proses pencarian.
- Sistem memberikan informasi apabila pengguna perlu memeriksa kembali data pencarian.
- Sistem tidak menampilkan penyebab yang belum dapat dipastikan oleh sistem.

### FR-05: Pemulihan Pencarian

Sistem harus menyediakan pilihan tindakan lanjutan ketika pencarian mengalami kendala.

Pilihan tindakan meliputi:

- Mencoba pencarian kembali.
- Mengubah kota asal atau tujuan.
- Mengubah tanggal keberangkatan atau kepulangan.
- Kembali ke formulir pencarian.

Ketentuan:

- Pilihan tindakan ditampilkan dengan label yang mudah dipahami.
- Pengguna dapat mencoba kembali pencarian dari kondisi kendala.
- Sistem mempertahankan data pencarian sebelumnya jika memungkinkan.
- Pengguna tidak perlu mengisi ulang seluruh informasi apabila hanya ingin mengulangi pencarian dengan data yang sama.

### FR-06: Ringkasan Data Pencarian

Sistem harus menyediakan informasi ringkas mengenai data penerbangan yang dimasukkan pengguna.

Ketentuan:

- Menampilkan kota atau bandara asal.
- Menampilkan kota atau bandara tujuan.
- Menampilkan tanggal keberangkatan.
- Menampilkan tanggal kepulangan.
- Memungkinkan pengguna memeriksa kembali informasi sebelum pencarian dijalankan.
- Memungkinkan pengguna mengubah informasi pencarian apabila terdapat kesalahan.

### FR-07: Informasi Promo

Sistem harus menyajikan informasi promo penerbangan secara jelas apabila promo tersedia.

Ketentuan:

- Informasi promo mencantumkan syarat dan ketentuan yang berlaku.
- Informasi promo mencantumkan periode berlakunya.
- Informasi rute atau penerbangan yang memenuhi ketentuan promo ditampilkan apabila tersedia.
- Informasi harus membantu pengguna memahami alasan promo dapat atau tidak dapat digunakan berdasarkan ketentuan yang tersedia.

Fitur ini merupakan kebutuhan pendukung dan bukan fokus utama pengembangan tahap pertama.

---

## 6. Non-Functional Requirements

### NFR-01: Usability

- Informasi status pencarian harus mudah ditemukan dan dipahami.
- Pesan kendala harus menggunakan bahasa sederhana.
- Pilihan tindakan lanjutan harus mudah dikenali.
- Pengguna dapat memahami kondisi pencarian tanpa memerlukan pengetahuan teknis.
- Alur pencarian tidak menambah langkah yang tidak diperlukan.

### NFR-02: Performance

- Sistem harus memberikan respons terhadap permintaan pencarian.
- Informasi status harus diperbarui sesuai perkembangan proses pencarian.
- Tampilan tidak boleh membuat pengguna menganggap pencarian berhasil ketika sistem masih memproses.
- Kinerja pencarian perlu dievaluasi melalui pengujian waktu respons pada tahap pengembangan.

### NFR-03: Reliability

- Informasi status harus sesuai dengan kondisi proses pencarian yang sebenarnya.
- Sistem harus menghindari tampilan status yang saling bertentangan.
- Data pencarian yang sedang digunakan harus tetap tersedia ketika pengguna memilih tindakan pemulihan, selama kondisi sistem memungkinkan.
- Kegagalan proses pencarian harus ditangani dengan pesan yang sesuai.

### NFR-04: Compatibility

- Fitur dapat digunakan pada perangkat yang mendukung aplikasi Citilink Mobile.
- Tampilan informasi status dan pesan kendala harus menyesuaikan ukuran layar perangkat.
- Elemen interaksi harus dapat digunakan melalui antarmuka mobile.

### NFR-05: Security

- Informasi pencarian pengguna harus diproses sesuai mekanisme keamanan aplikasi.
- Data pengguna tidak boleh ditampilkan kepada pengguna lain yang tidak berwenang.
- Pengelolaan data pencarian harus mengikuti kebijakan keamanan dan privasi aplikasi.

### NFR-06: Accessibility

- Teks status dan pesan kendala harus mudah dibaca.
- Informasi status tidak boleh hanya dibedakan menggunakan warna.
- Tombol tindakan harus memiliki label yang jelas.
- Ukuran dan penempatan elemen interaksi harus mendukung penggunaan melalui perangkat mobile.

---

## 7. Business Rules

1. Pengguna harus memasukkan informasi rute dan tanggal yang diperlukan sebelum menjalankan pencarian.
2. Tanggal keberangkatan dan tanggal kepulangan harus sesuai dengan aturan perjalanan yang berlaku pada sistem.
3. Status pencarian harus mengikuti kondisi proses yang sebenarnya.
4. Sistem hanya menampilkan status pencarian berhasil apabila hasil penerbangan telah tersedia.
5. Sistem membedakan hasil jadwal tidak ditemukan dengan kegagalan proses pencarian.
6. Pesan kendala hanya boleh menjelaskan penyebab yang dapat diketahui atau diverifikasi oleh sistem.
7. Pengguna dapat mencoba kembali pencarian ketika proses sebelumnya mengalami kendala.
8. Data pencarian sebelumnya dipertahankan apabila pengguna memilih tindakan mencoba kembali dan sistem memungkinkan.
9. Jika pengguna mengubah rute atau tanggal, sistem menjalankan pencarian berdasarkan informasi terbaru.
10. Informasi promo hanya ditampilkan sebagai informasi yang berlaku berdasarkan syarat dan periode yang ditentukan.

---

## 8. User Stories

**US-01: Melihat Status Pencarian**

Sebagai pengguna Citilink Mobile, saya ingin melihat status pencarian tiket secara jelas agar saya mengetahui apakah sistem masih memproses pencarian atau sedang mengalami kendala.

**US-02: Memahami Pesan Kendala**

Sebagai pengguna Citilink Mobile, saya ingin mendapatkan penjelasan ketika hasil pencarian tidak muncul agar saya dapat memahami kondisi yang terjadi tanpa harus menebak-nebak penyebabnya.

**US-03: Mendapatkan Arahan Tindakan**

Sebagai pengguna Citilink Mobile, saya ingin mendapatkan arahan tindakan ketika pencarian mengalami kendala agar saya mengetahui langkah yang harus dilakukan selanjutnya.

**US-04: Mencoba Kembali Pencarian**

Sebagai pengguna Citilink Mobile, saya ingin mencoba kembali pencarian tanpa mengisi ulang seluruh data agar saya dapat melanjutkan pencarian dengan lebih mudah.

**US-05: Memeriksa Data Penerbangan**

Sebagai pengguna Citilink Mobile, saya ingin memeriksa kembali kota asal, kota tujuan, tanggal keberangkatan, dan tanggal kepulangan agar informasi pencarian sesuai dengan rencana perjalanan saya.

**US-06: Memahami Informasi Promo**

Sebagai pengguna Citilink Mobile, saya ingin melihat syarat dan periode berlaku promo dengan jelas agar saya dapat mengetahui apakah promo tersebut sesuai dengan perjalanan yang saya rencanakan.

---

## 9. Scope

### In Scope

Pengembangan tahap pertama difokuskan pada:

- Informasi status pencarian tiket.
- Indikator proses pencarian yang informatif.
- Pembedaan status pencarian berlangsung, berhasil, jadwal tidak ditemukan, dan terjadi kendala.
- Pesan kendala menggunakan bahasa sederhana.
- Petunjuk tindakan lanjutan ketika pencarian mengalami kendala.
- Pilihan mencoba kembali pencarian.
- Pilihan mengubah rute dan tanggal pencarian.
- Mempertahankan data pencarian sebelumnya ketika memungkinkan.
- Ringkasan informasi rute dan tanggal perjalanan.

### Out of Scope

Fitur berikut tidak menjadi fokus pengembangan tahap pertama:

- Perubahan menyeluruh desain antarmuka Citilink Mobile.
- Pengembangan ulang sistem pemesanan dan pembayaran tiket.
- Pengembangan sistem pembayaran dan refund.
- Pengelolaan akun dan profil pengguna.
- Program loyalitas atau keanggotaan.
- Pengembangan chatbot berbasis AI.
- Perubahan sistem backend maskapai secara menyeluruh.
- Integrasi dengan aplikasi pemesanan tiket pihak ketiga.
- Pengembangan sistem rekomendasi harga penerbangan.
- Pengembangan fitur promo secara menyeluruh.

Catatan: Informasi promo tetap dicatat sebagai kebutuhan pendukung, tetapi implementasi lengkapnya dapat dipertimbangkan pada tahap pengembangan berikutnya.

---

## 10. Assumptions & Dependencies

### Assumptions

- Pengguna telah memiliki akses ke aplikasi Citilink Mobile.
- Pengguna menggunakan aplikasi melalui perangkat mobile.
- Pengguna telah mengetahui informasi dasar perjalanan yang akan dicari.
- Pengguna melakukan pencarian tiket dengan memasukkan kota asal, tujuan, dan tanggal perjalanan.
- Sistem pencarian memiliki informasi yang dapat digunakan untuk menentukan status proses.
- Sistem dapat membedakan kondisi pencarian yang masih berjalan, berhasil, tidak menemukan jadwal, dan mengalami kendala.
- Penyebab teknis suatu kendala tidak selalu dapat diketahui secara langsung oleh sistem, sehingga pesan harus disesuaikan dengan informasi yang tersedia.

### Dependencies

- Sistem pencarian penerbangan Citilink.
- Layanan data jadwal dan ketersediaan penerbangan.
- Layanan pemrosesan permintaan pencarian.
- Mekanisme penanganan kesalahan pada proses pencarian.
- Antarmuka aplikasi Citilink Mobile.
- Koneksi jaringan pengguna.
- Layanan informasi promo apabila fitur pendukung promo dikembangkan.

---

## 11. Expected Deliverables

Implementasi fitur diharapkan menghasilkan:

1. Tampilan formulir pencarian tiket pulang-pergi.
2. Tampilan ringkasan data pencarian.
3. Tampilan indikator proses pencarian.
4. Tampilan status pencarian yang sedang berlangsung.
5. Tampilan hasil pencarian penerbangan.
6. Tampilan informasi ketika jadwal penerbangan tidak ditemukan.
7. Tampilan pesan ketika proses pencarian mengalami kendala.
8. Pilihan tindakan untuk mencoba kembali pencarian.
9. Pilihan tindakan untuk mengubah rute dan tanggal.
10. Mekanisme mempertahankan data pencarian sebelumnya apabila memungkinkan.
11. Tampilan informasi promo dan ketentuannya sebagai pengembangan pendukung.

---

## 12. Product Acceptance Criteria

Fitur dinyatakan memenuhi kebutuhan produk apabila:

1. Pengguna dapat memasukkan kota asal dan tujuan serta tanggal keberangkatan dan kepulangan.
2. Pengguna dapat memeriksa kembali informasi pencarian sebelum menjalankan pencarian.
3. Sistem menampilkan informasi ketika proses pencarian sedang berlangsung.
4. Pengguna dapat membedakan status pencarian yang sedang berlangsung dengan pencarian yang telah selesai.
5. Sistem menampilkan hasil ketika pencarian berhasil memperoleh jadwal penerbangan.
6. Sistem menampilkan informasi yang jelas ketika jadwal penerbangan tidak ditemukan.
7. Sistem menampilkan pesan yang mudah dipahami ketika proses pencarian mengalami kendala.
8. Pesan kendala memberikan arahan tindakan yang dapat dilakukan pengguna.
9. Pengguna dapat mencoba kembali pencarian melalui pilihan tindakan yang tersedia.
10. Data pencarian sebelumnya tetap tersedia ketika pengguna mencoba kembali, selama kondisi sistem memungkinkan.
11. Pengguna dapat mengubah rute atau tanggal untuk menjalankan pencarian baru.
12. Informasi status tidak hanya bergantung pada warna atau animasi loading.
13. Seluruh elemen utama dapat digunakan dan dibaca melalui perangkat mobile.

---

## 13. Prioritas Pengembangan

Prioritas pengembangan ditentukan berdasarkan hasil UX Requirements pada Worksheet 8 dan tingkat pengaruhnya terhadap masalah utama pengguna.

| Prioritas | Kebutuhan | Dasar Penentuan |
|---|---|---|
| P1 – Tinggi | Informasi status pencarian yang jelas | Merupakan masalah utama yang ditemukan pada U1 dan menjadi Moment of Truth pada Worksheet 7. |
| P1 – Tinggi | Pesan kendala yang mudah dipahami | Membantu pengguna memahami kondisi ketika hasil pencarian belum muncul. |
| P1 – Tinggi | Arahan tindakan selanjutnya | Membantu pengguna menentukan langkah ketika pencarian mengalami kendala. |
| P1 – Tinggi | Indikator proses pencarian yang informatif | Mengurangi ketidakpastian selama pengguna menunggu hasil pencarian. |
| P2 – Sedang | Mempertahankan data pencarian saat mencoba kembali | Mempermudah pemulihan tanpa mengulang seluruh pengisian data. |
| P2 – Sedang | Ringkasan dan pemeriksaan data pencarian | Mempertahankan alur pencarian dasar yang sudah dapat dipahami pengguna. |
| P3 – Rendah | Informasi promo yang lebih transparan | Merupakan kebutuhan pendukung berdasarkan temuan U3, bukan fokus utama MOT. |

**Prioritas utama:** P1 – Transparansi status pencarian dan pemulihan kendala.

---

## 14. Risks & Limitations

### Risks

1. **Ketidaksesuaian status pencarian:** Informasi status yang ditampilkan tidak sesuai dengan kondisi proses sebenarnya dapat meningkatkan kebingungan pengguna.

   Mitigasi: Status harus bersumber dari kondisi proses pencarian yang dapat diverifikasi.

2. **Pesan kendala tidak informatif:** Pesan yang terlalu umum atau terlalu teknis dapat membuat pengguna tetap tidak memahami masalah.

   Mitigasi: Gunakan bahasa sederhana dan berikan tindakan lanjutan yang relevan.

3. **Pengulangan pencarian tidak berhasil:** Pengguna dapat mengalami kendala yang sama ketika mencoba kembali.

   Mitigasi: Tampilkan informasi kondisi pencarian dan jangan menjanjikan bahwa pengulangan selalu menyelesaikan masalah.

4. **Data pencarian tidak tersimpan:** Informasi rute dan tanggal dapat hilang ketika pengguna kembali ke formulir.

   Mitigasi: Pertahankan data pencarian sebelumnya apabila kondisi aplikasi memungkinkan.

### Limitations

- Penelitian sebelumnya menggunakan data kualitatif dari lima responden (U1–U5).
- Hasil penelitian tidak mewakili seluruh pengguna Citilink Mobile.
- Durasi loading belum diukur secara kuantitatif.
- Penyebab teknis proses pencarian yang lama belum dapat dipastikan dari hasil UX Research.
- Pengujian terhadap solusi yang diusulkan masih perlu dilakukan melalui prototype dan usability testing.
- Kebutuhan promo dan Customer Service merupakan temuan pendukung, bukan fokus utama PRD ini.

---

## 15. End of Document

**End of PRD v1.0**