# Panduan Git Branch & Semantic Commit

Proyek ini menerapkan konvensi penamaan branch dan pesan commit berdasarkan [Semantic.txt](./Semantic.txt) dan divalidasi otomatis melalui Git Hooks di folder `.githooks/`.

## 1. Konvensi Penamaan Branch

Format: `<type>/<short-description>` (huruf kecil dengan tanda hubung `-`).

| Tipe | Kegunaan | Contoh |
|---|---|---|
| `feature/` | Pengembangan fitur baru | `feature/promo-eligibility` |
| `bugfix/` | Perbaikan bug | `bugfix/date-validation` |
| `hotfix/` | Perbaikan mendesak di produksi | `hotfix/search-crash` |
| `release/` | Persiapan rilis versi | `release/v1.0.0` |
| `docs/` | Perubahan dokumentasi | `docs/update-readme` |
| `refactor/` | Restrukturisasi kode | `refactor/search-state` |
| `test/` | Penambahan/perbaikan pengujian | `test/search-recovery` |
| `chore/` | Konfigurasi atau pemeliharaan | `chore/git-hooks` |

## 2. Konvensi Semantic Commit

Format: `<type>(optional-scope): <short-summary>`

Tipe yang diizinkan: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `perf`, `revert`, `build`, `ci`.

Contoh:
```bash
git commit -m "feat(search): add transparent status banner"
git commit -m "fix(form): prevent same origin and destination"
git commit -m "docs: update contributing guidelines"
```

Aturan utama:
- Gunakan kata kerja imperatif (*add*, *fix*, *update*).
- Usahakan panjang subjek **≤ 50 karakter** (maksimal 72 karakter).
- Buat commit atomik (satu perubahan logis per commit).

## 3. Mengaktifkan Hooks Setelah Clone Baru

Jika repositori ini di-clone di perangkat baru, jalankan sekali:

```bash
git config core.hooksPath .githooks
git config commit.template .gitmessage
```
