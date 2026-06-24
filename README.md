# Web Undangan Pernikahan Digital

Aplikasi undangan pernikahan digital berbasis Next.js dengan fitur personalisasi tamu, countdown, RSVP, galeri foto, dan musik otomatis.

## Getting Started

Jalankan development server:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Untuk preview dengan nama tamu: `http://localhost:3000?to=Nama%20Tamu`

## Setup

Salin `.env.example` ke `.env.local` dan isi variabel yang diperlukan:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SITE_URL=https://undangan.domain-anda.com
NEXT_PUBLIC_RSVP_ENDPOINT=https://your-api.com/rsvp
```

## Kustomisasi Konten

Semua konten (nama mempelai, tanggal, lokasi, rekening, dll.) dikelola di satu file:

```
content/invitation.ts
```

Aset foto disimpan di `public/images/`, musik di `public/music/`.

---

## Konvensi Git Commit

Proyek ini menggunakan **Conventional Commits**:

```
<type>: <deskripsi singkat>
```

### Tipe Commit

| Tipe | Digunakan untuk |
|---|---|
| `feat` | Fitur baru (komponen, halaman, fungsi baru) |
| `fix` | Perbaikan bug |
| `chore` | Update aset, konten, dependensi, konfigurasi |
| `style` | Perubahan tampilan/styling tanpa logika baru |
| `refactor` | Restrukturisasi kode tanpa mengubah perilaku |
| `docs` | Update dokumentasi / README |
| `perf` | Optimasi performa |

### Contoh

```bash
# Fitur baru
git commit -m "feat: tambah section galeri dengan lightbox"

# Perbaikan bug
git commit -m "fix: perbaiki toggle musik yang tidak berfungsi setelah cover ditutup"

# Update konten & aset
git commit -m "chore: update foto cover, nama mempelai, dan musik"

# Perubahan styling
git commit -m "style: sesuaikan warna tombol RSVP dengan tema sage"

# Update konfigurasi
git commit -m "chore: tambah metadataBase untuk Open Graph"
```

### Aturan Tambahan

- Gunakan bahasa **Indonesia atau Inggris** secara konsisten dalam satu commit
- Deskripsi ditulis dengan huruf kecil
- Tidak perlu titik di akhir deskripsi
- Untuk perubahan besar, tambahkan body commit yang menjelaskan *apa* dan *mengapa*
