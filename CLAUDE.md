# CLAUDE.md — Web Undangan Pernikahan Digital

Panduan untuk Claude Code dalam membangun aplikasi undangan pernikahan digital. Baca dokumen ini sebelum menulis kode dan patuhi semua konvensi di sini.

---

## 1. Ringkasan Proyek

Membangun **web undangan pernikahan digital** (bukan company profile — yang itu sudah ada terpisah). Fokus produk ini adalah halaman undangan langsung yang dibuka tamu, dengan personalisasi nama tamu lewat URL.

**Karakter utama:**
- Mobile-first, dioptimalkan untuk layar HP (desktop hanya tampil sebagai kartu terpusat / "phone frame" di tengah layar).
- Tema **elegan, mewah-dekoratif** dengan ornamen floral.
- Animasi melimpah namun ringan dan tidak membebani performa.
- Halaman **Cover (sampul)** dulu; setelah diklik baru masuk ke isi undangan.

---

## 2. Tech Stack

- **Next.js** (App Router, versi terbaru stabil) + TypeScript.
- **Tailwind CSS** untuk styling.
- **Framer Motion** untuk animasi (ringan, declarative, mendukung `whileInView`).
- **Lucide-react** untuk ikon.
- Font via `next/font` (Google Fonts) — lihat Bagian Tipografi.
- Tidak ada database internal; RSVP dikirim ke **API/endpoint eksternal milik user** (lihat Bagian RSVP).

> Jangan menambah library berat tanpa alasan. Hindari animasi yang menyebabkan layout shift atau jank di HP kelas menengah.

---

## 3. Bahasa Konten

**Bilingual: Indonesia + Inggris.**
- Siapkan struktur konten yang mudah di-toggle (mis. objek `content.id` dan `content.en`, atau tampilkan ID sebagai utama dengan EN sebagai subteks pada bagian tertentu).
- Sediakan **language switcher** sederhana (toggle ID / EN) yang persistent selama sesi.
- Semua teks hard-coded harus berasal dari satu file konten terpusat (`/content/invitation.ts`), bukan tersebar di komponen, agar mudah diedit user.

---

## 4. Palet Warna — Sage Green & Cream

Definisikan sebagai CSS variables / Tailwind theme extend.

| Token | Hex | Penggunaan |
|---|---|---|
| `sage-deep` | `#5A6B54` | Heading, aksen kuat, teks penting |
| `sage` | `#7D8F76` | Aksen utama, garis, ikon |
| `sage-soft` | `#A8B5A0` | Border halus, dekorasi sekunder |
| `cream` | `#F5F1E8` | Background utama |
| `cream-warm` | `#EDE6D6` | Background section selang-seling |
| `ivory` | `#FBF9F4` | Kartu, area konten |
| `gold-muted` | `#B89B6E` | Aksen ornamen, garis pemisah mewah |
| `text-body` | `#3F463B` | Teks paragraf |
| `text-muted` | `#6F7568` | Teks sekunder |

Nuansa keseluruhan: natural, lembut, hangat, elegan. Gunakan banyak ruang kosong (whitespace) dan ornamen floral tipis sebagai pemanis, bukan memenuhi layar.

---

## 5. Tipografi — Mewah Dekoratif

- **Display / Nama mempelai:** font script atau serif dekoratif elegan (mis. *Cormorant Garamond* untuk serif, atau *Pinyon Script* / *Great Vibes* untuk nama mempelai).
- **Heading section:** serif elegan (*Cormorant Garamond* / *Playfair Display*).
- **Body:** serif/sans bersih dan mudah dibaca di HP (*EB Garamond* atau *Lato*).
- Ukuran nama mempelai harus besar dan jadi focal point. Gunakan letter-spacing dan line-height yang lega untuk kesan mewah.

---

## 6. Ornamen & Dekorasi Floral

- Gunakan ornamen floral SVG (sudut, divider, border kartu) berwarna `sage-soft` / `gold-muted` dengan opacity rendah.
- Buat komponen reusable: `<FloralDivider />`, `<FloralCorner />`, `<SectionOrnament />`.
- Ornamen sebaiknya berupa **inline SVG** (bukan PNG besar) agar ringan dan crisp di retina.
- Animasikan ornamen secara halus (fade + slight scale saat masuk viewport), jangan berlebihan.

---

## 7. Struktur Halaman & Alur

### 7.1 Cover (Sampul) — tampil pertama
- Foto besar mempelai sebagai latar (full-screen, overlay gradient gelap-lembut agar teks terbaca).
- Teks: "The Wedding of", nama kedua mempelai (besar, dekoratif), tanggal.
- **Personalisasi tamu:** baca query param `?to=Nama`. Tampilkan blok "Kepada Yth. / Dear" + nama tamu (decode URL, fallback ke "Tamu Undangan" / "Our Beloved Guest" bila kosong).
- Tombol **"Buka Undangan" / "Open Invitation"**.
- Saat tombol diklik:
  1. Cover beranimasi keluar (slide-up / fade + scale).
  2. **Background music mulai diputar** (lihat Bagian 8).
  3. Body undangan ter-reveal; aktifkan scroll (sebelum dibuka, body terkunci `overflow-hidden`).
- Cover memakai `position: fixed` overlay di atas konten; konten di belakang baru bisa di-scroll setelah cover terbuka.

### 7.2 Isi Undangan (urutan section)
1. **Quote / Ayat Pembuka** — kutipan singkat tentang pernikahan (sediakan placeholder yang mudah diganti; bila bernuansa religius, buat netral/teredit).
2. **Foto Mempelai** — foto + nama lengkap mempelai pria & wanita, nama orang tua, opsional handle Instagram.
3. **Love Story** — timeline kisah (vertical timeline dengan node, mis. "Pertama Bertemu", "Jadian", "Lamaran"). Tiap item beranimasi saat masuk viewport.
4. **Countdown Timer** — hitung mundur ke tanggal & jam hari-H (hari : jam : menit : detik), real-time.
5. **Waktu Acara** — dua acara terpisah: **Akad** dan **Resepsi**. Tiap acara: nama acara, hari/tanggal, jam, tempat.
6. **Lokasi & Maps** — embed Google Maps (iframe) + tombol **"Buka di Google Maps" / "Open in Maps"** (link `https://maps.google.com/?q=...` atau share link). Boleh per-acara bila lokasinya berbeda.
7. **Galeri Foto** — grid/masonry beberapa foto, dengan lightbox saat diklik. Lazy-load semua gambar.
8. **Amplop Digital / Hadiah** — kartu rekening bank (nama bank, no. rekening, atas nama) + tombol **salin nomor**; opsional alamat pengiriman kado.
9. **RSVP** — form (lihat Bagian 9).
10. **Footer / Ucapan Terima Kasih** — pesan penutup, nama mempelai, ornamen floral, kredit halus.

> Setiap section punya ornamen pembatas dan animasi reveal saat masuk viewport.

---

## 8. Background Music

- Audio mulai **saat tombol cover diklik** (mematuhi autoplay policy browser — interaksi user dulu).
- Floating button (pojok bawah, mis. kiri/kanan) untuk **play/pause / mute-unmute**, dengan ikon yang beranimasi berputar saat memutar.
- File audio di `/public/music/` (format `.mp3`, kompres ukuran wajar). Loop otomatis.
- State musik tidak boleh mengganggu scroll/performa.

---

## 9. RSVP — Kirim ke API/Endpoint Sendiri

**Field form:**
- Nama (text, prefill dari `?to=` bila ada).
- Kehadiran (radio: Hadir / Tidak Hadir — "Attending / Not Attending").
- Jumlah tamu (number / select, mis. 1–5).
- Ucapan & doa (textarea).

**Perilaku:**
- Kirim `POST` JSON ke endpoint yang dikonfigurasi via env var `NEXT_PUBLIC_RSVP_ENDPOINT` (jangan hard-code URL).
- Tampilkan state: idle → loading (spinner) → success (pesan terima kasih + animasi) / error (pesan retry).
- Validasi sederhana di client (nama wajib, kehadiran wajib).
- **Buku tamu / wishes wall:** bila endpoint mengembalikan daftar ucapan (`GET`), tampilkan list ucapan tamu di bawah form (scrollable, dengan animasi). Bila endpoint belum siap, sediakan fallback graceful (sembunyikan list).
- Jangan menyimpan data sensitif di client; tidak ada autentikasi.

Contoh payload:
```json
{
  "name": "string",
  "attendance": "yes" | "no",
  "guestCount": 2,
  "message": "string",
  "submittedAt": "ISO-8601"
}
```

---

## 10. Animasi — Banyak tapi Ringan

- Gunakan **Framer Motion** dengan `whileInView` + `viewport={{ once: true }}` agar reveal hanya sekali dan hemat performa.
- Pola animasi yang diizinkan: fade-in, slide-up halus, stagger pada list, parallax ringan pada foto cover, floating ornamen, scale lembut.
- **Hindari:** animasi yang memicu reflow terus-menerus, animasi `width/height/top/left` (pakai `transform` & `opacity` saja), animasi berat saat scroll di setiap frame.
- Hormati `prefers-reduced-motion`: matikan/redam animasi bila user mengaktifkannya.
- Target: smooth 60fps di HP kelas menengah. Jangan animasikan terlalu banyak elemen serentak.

---

## 11. Performa & Kualitas

- **next/image** untuk semua foto (lazy load, ukuran responsif, format modern). Sediakan blur placeholder.
- Kompres semua aset; ornamen pakai SVG inline.
- Code-split section berat bila perlu (dynamic import untuk galeri/maps).
- Lighthouse mobile target: Performance ≥ 90, Accessibility ≥ 90.
- Aksesibilitas: alt text pada foto, kontras warna cukup, tombol punya label, fokus keyboard terlihat.
- SEO/social: Open Graph meta (judul, deskripsi, gambar cover) agar preview cantik saat dibagikan di WhatsApp.

---

## 12. Konfigurasi Konten (WAJIB terpusat)

Semua data variabel disimpan di `/content/invitation.ts` agar user mudah edit tanpa menyentuh komponen:
- Nama mempelai (pria & wanita), nama orang tua, foto, IG.
- Tanggal & jam Akad dan Resepsi, nama & alamat tempat, link & embed Maps.
- Item love story (judul, tanggal, deskripsi, foto).
- Daftar foto galeri.
- Data rekening amplop digital.
- Quote pembuka, pesan footer.
- Teks bilingual (id/en) untuk semua label UI.

Sediakan juga `.env.example`:
```
NEXT_PUBLIC_RSVP_ENDPOINT=
```

---

## 13. Struktur Folder yang Disarankan

```
/app
  layout.tsx
  page.tsx              # render Cover + Invitation
/components
  Cover.tsx
  sections/
    OpeningQuote.tsx
    Couple.tsx
    LoveStory.tsx
    Countdown.tsx
    EventTime.tsx
    LocationMaps.tsx
    Gallery.tsx
    DigitalEnvelope.tsx
    Rsvp.tsx
    Footer.tsx
  ui/
    FloralDivider.tsx
    FloralCorner.tsx
    MusicButton.tsx
    LanguageToggle.tsx
    SectionWrapper.tsx   # wrapper + animasi reveal
/content
  invitation.ts
/lib
  useGuestName.ts        # baca ?to=
  useCountdown.ts
/public
  images/  music/
```

---

## 14. Aturan Kerja untuk Claude Code

1. Mobile-first selalu; uji di lebar ~375px. Desktop = kartu terpusat (maks ~480px) dengan latar elegan di sisinya.
2. Jangan hard-code teks/konten di komponen — ambil dari `/content/invitation.ts`.
3. Jangan hard-code URL RSVP — pakai env var.
4. Pakai placeholder foto (`/public/images/placeholder-*.jpg`) bila aset belum ada, jangan menunda build.
5. Patuhi `prefers-reduced-motion` dan target performa.
6. Tulis komponen kecil, reusable, typed. Tanpa `any` kecuali terpaksa.
7. Setelah membangun tiap section, pastikan tidak ada error build dan animasi reveal bekerja.
8. Konfirmasi ke user untuk: file audio, foto-foto, isi konten asli, dan spesifikasi endpoint RSVP (struktur request/response).

---

## 15. Definition of Done

- Cover personalisasi `?to=` berfungsi; klik membuka isi + memulai musik.
- Semua 10 section tampil sesuai urutan, responsif di HP, dengan animasi ringan.
- Countdown real-time akurat ke tanggal hari-H.
- Maps embed + tombol "Buka di Maps" berfungsi.
- Galeri lightbox + lazy load berjalan.
- Tombol salin nomor rekening berfungsi.
- Form RSVP mengirim ke endpoint, menampilkan loading/success/error.
- Toggle bahasa ID/EN berfungsi menyeluruh.
- Lighthouse mobile Performance & Accessibility ≥ 90.
- Tidak ada error console / build.
