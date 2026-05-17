# Panduan Ukuran Foto — Rupa Objects

> Dokumen ini adalah referensi wajib untuk fotografer dan editor foto. Setiap ukuran diturunkan langsung dari CSS layout dan aspect ratio yang digunakan di halaman. Jangan gunakan ukuran lain tanpa konfirmasi developer.

---

## Cara Membaca Dokumen Ini

- **Ukuran Upload** = resolusi file yang diunggah ke `/public/images/`
- **Aspect Ratio** = perbandingan lebar : tinggi yang harus diikuti agar tidak terpotong
- **Nama File** = sesuai dengan field `src` di data file, tidak boleh diubah
- Semua foto menggunakan `object-fit: cover` — area pinggir foto bisa terpotong saat resize. Posisikan **subjek di tengah atau sedikit di atas tengah**

---

## 1. Foto Karya (Objects)

Digunakan di dua tempat: **Hero Section** (karya unggulan) dan **Object Grid** (grid mosaic tiga kolom).

### 1A. Foto Utama Hero — `hero-main`

| Field | Nilai |
|---|---|
| **Nama File** | `/images/hero-main.jpg` |
| **Digunakan di** | `HeroSection.tsx` — kolom kanan, gambar dominan |
| **Aspect Ratio** | `3 : 4` (portrait tall) |
| **Ukuran Upload** | **900 × 1200 px** (min) / **1200 × 1600 px** (ideal) |
| **Min Height di layar** | 520px — gambar tidak boleh terlihat kosong |
| **Catatan** | Gambar sedikit overflow ke atas kolom (intentional). Pastikan area atas foto tidak ada elemen penting yang bisa terpotong. Latar foto sebaiknya netral/gelap agar kontras dengan background `#F7F4F0`. |

---

### 1B. Foto Object Grid

Grid tiga kolom asimetris (`1.4fr 1fr 1fr`) pada viewport 1440px lebar.

#### `obj-1` — WADAH TANAH LIAT A1 *(Karya Unggulan / Featured)*

| Field | Nilai |
|---|---|
| **Nama File** | `/images/placeholder-1.jpg` |
| **Posisi di Grid** | Kolom 1 — spans 2 baris (paling dominan) |
| **Aspect Ratio** | `3 : 7` (portrait sangat tall — tinggi 2× kartu biasa) |
| **Ukuran Upload** | **840 × 1960 px** (min) / **1200 × 2800 px** (ideal) |
| **Placeholder Warna** | `#888070` |
| **Catatan** | Karya ini paling terekspos karena ukurannya paling besar. Gunakan foto terbaik dengan komposisi yang kuat. Gunakan foto dengan **latar tone abu-tanah gelap** untuk kontras dengan grid. |

#### `obj-2` — NAMPAN KAYU JATI

| Field | Nilai |
|---|---|
| **Nama File** | `/images/placeholder-2.jpg` |
| **Posisi di Grid** | Kolom 2, Baris 1 |
| **Aspect Ratio** | `3 : 4` (portrait standard) |
| **Ukuran Upload** | **600 × 800 px** (min) / **900 × 1200 px** (ideal) |
| **Placeholder Warna** | `#C9BCA8` |
| **Catatan** | Foto benda dari sudut atas (45°) atau samping dengan latar bersih. |

#### `obj-3` — VAS TEKSTUR BATU

| Field | Nilai |
|---|---|
| **Nama File** | `/images/placeholder-3.jpg` |
| **Posisi di Grid** | Kolom 3, Baris 1 |
| **Aspect Ratio** | `3 : 4` (portrait standard) |
| **Ukuran Upload** | **600 × 800 px** (min) / **900 × 1200 px** (ideal) |
| **Placeholder Warna** | `#D0C8BC` |
| **Catatan** | Tampilkan tekstur permukaan keramik sebagai elemen utama. Macro shot dianjurkan untuk menampilkan detail batu. |

#### `obj-4` — MANGKUK KUNINGAN

| Field | Nilai |
|---|---|
| **Nama File** | `/images/placeholder-4.jpg` |
| **Posisi di Grid** | Kolom 2, Baris 2 |
| **Aspect Ratio** | `3 : 4` (portrait standard) |
| **Ukuran Upload** | **600 × 800 px** (min) / **900 × 1200 px** (ideal) |
| **Placeholder Warna** | `#6B6560` |
| **Catatan** | Foto menangkap kilap logam dengan pencahayaan satu arah. Latar gelap (charcoal/hitam) agar warna kuningan menonjol. |

#### `obj-5` — ANYAMAN BAMBU

| Field | Nilai |
|---|---|
| **Nama File** | `/images/placeholder-5.jpg` |
| **Posisi di Grid** | Kolom 3, Baris 2 |
| **Aspect Ratio** | `3 : 4` (portrait standard) |
| **Ukuran Upload** | **600 × 800 px** (min) / **900 × 1200 px** (ideal) |
| **Placeholder Warna** | `#111110` |
| **Catatan** | Tonjolkan pola anyaman heksagonal dari sudut yang memperlihatkan kedalaman struktur. |

---

### Ringkasan Cepat — Foto Karya

| ID | Nama File | Aspect Ratio | Ukuran Ideal |
|---|---|---|---|
| `obj-1` ⭐ | `placeholder-1.jpg` | **3 : 7** (featured) | 1200 × 2800 px |
| `obj-2` | `placeholder-2.jpg` | 3 : 4 | 900 × 1200 px |
| `obj-3` | `placeholder-3.jpg` | 3 : 4 | 900 × 1200 px |
| `obj-4` | `placeholder-4.jpg` | 3 : 4 | 900 × 1200 px |
| `obj-5` | `placeholder-5.jpg` | 3 : 4 | 900 × 1200 px |
| Hero | `hero-main.jpg` | 3 : 4 | 1200 × 1600 px |

---

## 2. Foto Pengrajin (Craftsmen)

Digunakan di **Craftsman Section** — panel kiri dari setiap profil yang di-pin saat scroll.

Layout: Kolom kiri (2fr) menampung gambar portrait. Pada viewport 1440px, kolom kiri berukuran sekitar **470px lebar** setelah dikurangi padding 80px label + 6rem padding dalam.

### `craft-1` — BAPAK WARYO *(Pengrajin Kayu)*

| Field | Nilai |
|---|---|
| **Nama File** | `/images/craftsman-1.jpg` |
| **Aspect Ratio** | `3 : 4` (portrait — sama dengan kartu karya) |
| **Ukuran Upload** | **700 × 930 px** (min) / **1000 × 1333 px** (ideal) |
| **Placeholder Warna** | `#C9BCA8` |
| **Panduan Foto** | Portrait lingkungan kerja: tampilkan tangan memegang pahat atau sedang mengerjakan potongan kayu. Latar: bengkel kayu alami. Ekspresi serius dan fokus. |

### `craft-2` — IBU NINING *(Keramik & Stoneware)*

| Field | Nilai |
|---|---|
| **Nama File** | `/images/craftsman-2.jpg` |
| **Aspect Ratio** | `3 : 4` (portrait) |
| **Ukuran Upload** | **700 × 930 px** (min) / **1000 × 1333 px** (ideal) |
| **Placeholder Warna** | `#888070` |
| **Panduan Foto** | Portrait saat bekerja di meja putar atau memoles benda keramik. Tangan berlumuran tanah liat adalah elemen visual yang kuat. Latar terang tapi tidak putih polos. |

### `craft-3` — MANG ASEP *(Anyaman Bambu)*

| Field | Nilai |
|---|---|
| **Nama File** | `/images/craftsman-3.jpg` |
| **Aspect Ratio** | `3 : 4` (portrait) |
| **Ukuran Upload** | **700 × 930 px** (min) / **1000 × 1333 px** (ideal) |
| **Placeholder Warna** | `#D0C8BC` |
| **Panduan Foto** | Portrait saat menganyam — tangan aktif memegang belahan bambu. Latar: anyaman bambu atau tumpukan material mentah. |

---

### Ringkasan Cepat — Foto Pengrajin

| ID | Nama File | Aspect Ratio | Ukuran Ideal |
|---|---|---|---|
| `craft-1` | `craftsman-1.jpg` | 3 : 4 | 1000 × 1333 px |
| `craft-2` | `craftsman-2.jpg` | 3 : 4 | 1000 × 1333 px |
| `craft-3` | `craftsman-3.jpg` | 3 : 4 | 1000 × 1333 px |

---

## 3. Foto Editorial Proses Kerja

Digunakan di **Process Section** — gambar landscape di bawah tiga langkah proses.

| Field | Nilai |
|---|---|
| **Nama File** | `/images/process-editorial.jpg` |
| **Digunakan di** | `ProcessSection.tsx` — gambar landscape penutup |
| **Aspect Ratio** | `16 : 7` (landscape lebar) |
| **Ukuran Upload** | **1600 × 700 px** (min) / **2400 × 1050 px** (ideal) |
| **Panduan Foto** | Wide shot suasana bengkel atau workshop: beberapa alat tersusun, tangan pengrajin di satu sisi frame. Komposisi rule-of-thirds. Jangan tampilkan wajah secara dominan — foto ini adalah tentang *proses*, bukan *orang*. |

---

## 4. Spesifikasi Teknis Umum

| Spesifikasi | Nilai |
|---|---|
| **Format file** | `.jpg` dengan kompresi 85–90% atau `.webp` |
| **Color space** | sRGB |
| **Resolusi (DPI)** | 72 dpi (screen only) |
| **Nama file** | lowercase, tanpa spasi, sesuai tabel di atas |
| **Lokasi simpan** | `/public/images/` di root proyek |
| **Max file size** | 500 KB per file (Next.js Image akan mengoptimasi lebih lanjut) |

> [!IMPORTANT]
> Next.js menggunakan komponen `<Image>` yang secara otomatis mengoptimasi ukuran gambar sesuai viewport. Unggah gambar dengan ukuran **ideal** (bukan minimum) agar kualitas tetap tajam di layar Retina/HiDPI.

> [!NOTE]
> Semua foto menggunakan `object-fit: cover` — bagian tepi foto mungkin terpotong. Pastikan elemen utama (karya atau wajah pengrajin) berada di **1/3 tengah frame** secara vertikal dan horizontal.

> [!TIP]
> Untuk konsistensi visual galeri, gunakan **pencahayaan satu arah** (side lighting atau window light) di semua foto produk. Hindari flash langsung. Background bervariasi diperbolehkan asal tone-nya masuk dalam palet: off-white, tanah, abu, hitam.
