# Design System — Object & Void
> Patokan desain global untuk seluruh halaman. Semua keputusan visual, tipografi, animasi, dan interaksi harus merujuk dokumen ini. Tidak ada pengecualian tanpa alasan eksplisit.

---

## 1. Filosofi Visual

Konsep utama adalah **galeri seni kontemporer yang dijual secara digital** — halaman ini harus terasa seperti ruang pameran, bukan toko. Setiap produk diperlakukan seperti karya seni: diberi ruang bernapas, cahaya yang tepat, dan konteks naratif.

Tiga prinsip yang tidak boleh dilanggar:
- **Void sebagai elemen aktif** — whitespace bukan kekosongan, melainkan napas yang disengaja. Elemen yang "mengapung" di ruang kosong justru lebih kuat dari elemen yang berdesakan
- **Object over catalog** — produk tidak ditampilkan sebagai inventory. Setiap benda memiliki nama, material, asal, dan cerita — bukan hanya harga
- **Tension melalui kontras tipografi** — headline condensed bold berukuran ekstrem dibenturkan dengan italic serif kecil. Ketegangan itulah yang menciptakan kepribadian

---

## 2. Token Warna Global

Semua warna didefinisikan sebagai CSS custom properties di `:root` dalam file global CSS. Tidak ada hardcode warna di level komponen.

```css
:root {
  /* Background */
  --color-bg-primary: #F7F4F0;       /* Off-white hangat — latar utama galeri */
  --color-bg-dark: #111110;          /* Near-black — latar untuk panel gelap, footer */
  --color-bg-surface: #EDE9E3;       /* Permukaan sedikit lebih gelap — hover state, strip */
  --color-bg-object: #C9BCA8;        /* Warna placeholder benda/foto — tone tanah netral */

  /* Typographic / Content */
  --color-ink-primary: #111110;      /* Teks utama */
  --color-ink-secondary: #888070;    /* Teks pendukung, caption, label muted */
  --color-ink-muted: #C9BCA8;        /* Teks sangat muted, dekoratif */
  --color-ink-inverse: #F7F4F0;      /* Teks di atas latar gelap */
  --color-ink-inverse-muted: #6B6560; /* Teks muted di atas latar gelap */

  /* Accent — berubah per koleksi, ini adalah default */
  --color-accent: #C9BCA8;           /* Satu aksen tanah — border aktif, highlight tipis */

  /* Border */
  --color-border: #D0C8BC;           /* Border utama — halus, seperti garis pensil */
  --color-border-strong: #111110;    /* Border tegas — digunakan hemat untuk emphasis */
}
```

> **Aturan warna:** Palet ini dirancang monokromatik hangat dengan satu aksen tanah. Tidak ada warna sekunder yang mencolok. Jika ingin mengganti tone brand per koleksi musim, cukup ubah `--color-accent` dan `--color-bg-object` di `:root`.

---

## 3. Tipografi

### Font Stack

```css
--font-display: 'Bebas Neue', 'Arial Narrow', sans-serif;   /* Headline — condensed, uppercase ekstrem */
--font-editorial: 'EB Garamond', Georgia, serif;             /* Italic kecil — kontras dramatis dengan display */
--font-body: 'DM Sans', system-ui, sans-serif;               /* Body, UI, label — ringan dan bersih */
```

### Skala & Peran Tipografi

| Peran | Font | Gaya | Keterangan |
|---|---|---|---|
| Hero headline | `--font-display` | Regular (Bebas Neue hanya punya satu weight) | Ukuran sangat besar, line-height sangat ketat (0.85–0.9) |
| Aksen italic hero | `--font-editorial` | Italic | Dipasangkan dengan display untuk kontras — ukuran jauh lebih kecil |
| Judul karya / produk | `--font-body` | Light (300), UPPERCASE | Letter-spacing longgar, ukuran kecil — seperti label museum |
| Nama section | `--font-display` | Regular | Besar tapi lebih kecil dari hero |
| Body copy | `--font-body` | Regular (400) | Line-height longgar, warna `--color-ink-secondary` |
| Caption / material | `--font-body` | Light (300) | Sangat kecil, warna `--color-ink-muted` |
| Label navigasi | `--font-body` | Regular, UPPERCASE | Letter-spacing sangat longgar, ukuran minimal |
| Harga | `--font-editorial` | Italic | Harga diperlakukan sebagai informasi sekunder, bukan CTA — italic serif kecil |

### Aturan Tipografi
- Bebas Neue **selalu uppercase** — ini sifat bawaan font, manfaatkan bukan lawan
- Harga dalam italic serif kecil — ini sinyal bahwa nilai bukan fokus utama, melainkan karya itu sendiri
- Label produk (nama karya) dalam uppercase body dengan letter-spacing longgar — seperti label museum
- Campuran dua font yang kontras (`--font-display` besar vs `--font-editorial` italic kecil) adalah identitas utama — jangan diencerkan dengan font ketiga
- Teks body selalu rata kiri (`text-align: left`), tidak pernah center kecuali untuk elemen dekoratif tunggal

---

## 4. Sistem Grid & Layout

### Prinsip Grid
Layout menggunakan **CSS Grid yang sengaja tidak simetris**. Tidak ada kolom yang harus sama lebar. Ketidaksimetrisan menciptakan ketegangan visual yang terasa seperti kurasi galeri, bukan template.

### Pola Kolom yang Digunakan

```css
/* Hero — berat di kiri, lighter di kanan */
grid-template-columns: 5fr 4fr;

/* Daftar karya — kolom besar untuk karya utama, dua kolom kecil */
grid-template-columns: 1.4fr 1fr 1fr;

/* Section cerita — kolom label sempit, kolom konten lebar */
grid-template-columns: 1fr 2.5fr;

/* Footer — empat kolom */
grid-template-columns: 2fr 1fr 1fr 1fr;
```

### Prinsip Overlap
Elemen **boleh dan dianjurkan untuk overlap secara intentional**:
- Gambar produk yang sedikit keluar dari batas kolom
- Headline yang "memotong" ke area gambar
- Label yang diposisikan `absolute` di atas elemen lain

Overlap ini **diatur via CSS `position: absolute/relative`**, bukan CSS Grid overlap — agar lebih mudah dikontrol per breakpoint.

### Void yang Disengaja
Beberapa area layar dibiarkan kosong tanpa konten. Ini bukan kesalahan layout — ini desain. Jangan isi setiap area kosong dengan dekorasi atau konten tambahan.

### Border sebagai Divider
Gunakan `border` sebagai pemisah halus antar area, bukan sebagai bingkai tegas. Border di sini lebih tipis dan lebih samar dari Proposal 1 — karakternya seperti garis pensil, bukan garis cetak.

---

## 5. Sistem Animasi & Interaksi

Semua animasi menggunakan **GSAP** sebagai engine utama. Filosofi animasi di sini berbeda dari editorial makanan — di sini animasi harus terasa **lambat, serius, dan penuh perhatian**, seperti seseorang yang memegang benda seni dengan hati-hati.

### Dependencies
```
gsap
@gsap/react
gsap/ScrollTrigger
gsap/SplitText
lenis
```

### Pola Animasi per Elemen

#### Hero Headline — Character Stagger Reveal
Headline dipecah per **karakter** (bukan per kata) menggunakan `SplitText`. Setiap karakter muncul dari `y: 100%` dengan stagger sangat kecil dan durasi sedang. Kesan: aksara yang mengkristalisasi satu per satu.

```js
const split = new SplitText(headlineRef, { type: "chars" });
gsap.from(split.chars, {
  yPercent: 100,
  opacity: 0,
  stagger: 0.03,
  duration: 0.7,
  ease: "power2.out",
});
```

#### Gambar Karya — Curtain Reveal
Setiap gambar dibungkus dalam container dengan `overflow: hidden`. Saat masuk viewport, gambar di dalamnya melakukan translate dari bawah (bukan clip-path) sementara container tetap diam — efek: tirai yang terangkat, gambar yang muncul dari balik layar.

```js
gsap.from(imageInnerRef, {
  yPercent: 30,
  duration: 1.4,
  ease: "power3.out",
  scrollTrigger: {
    trigger: containerRef,
    start: "top 80%",
  },
});
```

#### Label Karya — Fade Slide dari Kiri
Label nama karya dan material muncul dengan `x: -12px` ke `x: 0` dan `opacity: 0` ke `1`, setelah gambar selesai masuk. Stagger antar baris label.

#### Transisi Section — Pinned Reveal
Section "Tentang Pengrajin" menggunakan ScrollTrigger `pin` — section di-pin sementara konten di dalamnya muncul secara bertahap seiring scroll. Efek: seperti slide presentasi yang "diceritakan" per scroll unit.

#### Hover pada Item Karya
- Gambar melakukan `scale: 1.04` dengan durasi lambat (`duration: 0.8`, ease `power2.out`) di dalam container yang overflow hidden — tidak ada elemen lain yang bergerak
- Label nama karya: warna berubah dari `--color-ink-secondary` ke `--color-ink-primary`
- Harga: muncul dari `opacity: 0` ke `1` saat hover — secara default harga hampir tidak terlihat, baru muncul saat user aktif

#### Navigasi — Underline Draw
Link navigasi menggunakan pseudo-element `::after` yang melakukan `scaleX` dari 0 ke 1. Tapi di sini `transform-origin: right` saat mouse leave — efek: garis "masuk dari kiri, keluar ke kanan".

#### Custom Cursor
Cursor berupa **lingkaran kosong** (ring, bukan dot solid) berukuran sedang yang mengikuti mouse dengan lerp lambat (`gsap.quickTo()` dengan lagRatio tinggi). Kesan: benda berat yang mengikuti dengan sedikit keterlambatan.

Saat hover di atas gambar karya:
- Ring membesar dan teks "LIHAT" muncul di dalamnya
- Seluruh perubahan dengan durasi lambat dan ease sangat smooth

Saat hover di atas tombol CTA:
- Ring menjadi solid (filled) dengan warna `--color-ink-primary`
- Teks tombol berubah warna ke `--color-ink-inverse`

```js
// Implementasi dasar — detail sesuai komponen cursor
const xTo = gsap.quickTo(cursorRef, "x", { duration: 0.6, ease: "power3" });
const yTo = gsap.quickTo(cursorRef, "y", { duration: 0.6, ease: "power3" });
window.addEventListener("mousemove", (e) => {
  xTo(e.clientX);
  yTo(e.clientY);
});
```

### Smooth Scroll
Gunakan **Lenis** dengan konfigurasi `lerp` yang lebih rendah dari default (sekitar 0.06–0.08) untuk efek scroll yang terasa berat dan mewah — seperti halaman majalah yang dibalik perlahan. Integrasikan dengan GSAP ScrollTrigger.

---

## 6. Komponen — Prinsip Reusability

### Komponen yang Harus Dibuat

| Nama Komponen | Deskripsi |
|---|---|
| `<NavBar />` | Navigasi global, menerima prop `links[]` dan `ctaLabel` |
| `<HeroSection />` | Hero dengan headline condensed, italic subtitle, statistik — menerima data via props |
| `<GalleryImage />` | Wrapper gambar dengan curtain reveal, scale hover — menerima `src`, `alt`, `aspectRatio` |
| `<ObjectCard />` | Satu karya: gambar + label nama + material + harga hover — menerima `ObjectItem` type |
| `<ObjectGrid />` | Container mosaic grid yang me-render array `ObjectCard` |
| `<CraftsmanProfile />` | Blok profil pengrajin: nama, keahlian, deskripsi singkat, gambar portrait |
| `<SectionIntro />` | Pasangan label kecil + heading display besar — digunakan berulang di setiap section |
| `<StatBar />` | Label + nilai besar dalam `--font-display` + garis pembatas — untuk statistik hero |
| `<ProcessStep />` | Satu langkah proses: nomor besar + judul + deskripsi |
| `<FooterGallery />` | Footer gelap multi-kolom dengan brand statement dan link navigasi |
| `<CursorRing />` | Custom cursor ring yang mengikuti mouse dengan lerp |

### Aturan Komponen
- Semua data karya/produk berasal dari `/data/objects.ts` dengan TypeScript interface `ObjectItem`
- Semua data pengrajin berasal dari `/data/craftsmen.ts` dengan TypeScript interface `CraftsmanItem`
- Animasi GSAP didefinisikan dalam custom hooks — tidak inline di JSX
- Komponen tidak boleh tahu tentang warna spesifik — hanya CSS variables
- `<GalleryImage />` harus menerima `priority` prop untuk gambar above-the-fold

---

## 7. Struktur File yang Direkomendasikan

```
/
├── app/
│   ├── globals.css          ← :root CSS variables, reset, tipografi global
│   ├── layout.tsx           ← Font loading, Lenis init, CursorRing global
│   └── page.tsx             ← Komposisi section
├── components/
│   ├── ui/                  ← GalleryImage, SectionIntro, StatBar, ProcessStep
│   ├── sections/            ← HeroSection, ObjectGrid, CraftsmanSection, FooterGallery
│   └── cursor/              ← CursorRing component
├── hooks/
│   ├── useCharReveal.ts     ← SplitText per karakter
│   ├── useCurtainReveal.ts  ← Curtain image reveal
│   ├── useStaggerEntry.ts   ← Stagger fade entry
│   ├── usePinnedSection.ts  ← ScrollTrigger pin
│   └── useCursorRing.ts     ← Cursor ring logic
├── data/
│   ├── objects.ts           ← Array karya dengan type ObjectItem
│   └── craftsmen.ts         ← Array pengrajin dengan type CraftsmanItem
├── types/
│   └── index.ts             ← Shared TypeScript interfaces
└── lib/
    └── gsap.ts              ← GSAP instance + plugin registration terpusat
```

---

## 8. Tech Stack

| Layer | Pilihan | Alasan |
|---|---|---|
| Framework | **Next.js 15+ (App Router)** | SSR, image optimization, font loading |
| Styling | **CSS Modules + Global CSS Variables** | Scoping per komponen, token global mudah diubah |
| Animasi | **GSAP + ScrollTrigger + SplitText** | Standar industri, kontrol penuh atas timing |
| Smooth scroll | **Lenis** | Lerp scroll yang mewah, terintegrasi GSAP |
| Tipografi | **next/font** | Zero layout shift, optimal loading |
| Gambar | **next/image** | Optimasi otomatis, placeholder blur |
| Bahasa | **TypeScript** | Type safety untuk ObjectItem, CraftsmanItem, props |

---

## 9. Hal yang Dilarang

- ❌ Jangan tampilkan harga secara prominent — harga adalah informasi sekunder, muncul saat hover dalam italic kecil
- ❌ Jangan gunakan grid simetris untuk tampilan produk — mosaic asimetris adalah identitas
- ❌ Jangan gunakan warna accent yang mencolok — palet harus tetap monokromatik hangat
- ❌ Jangan tambahkan dekorasi untuk mengisi whitespace — void adalah desain, bukan kesalahan
- ❌ Jangan gunakan `box-shadow` sebagai efek estetika — zero shadow policy
- ❌ Jangan gunakan `border-radius` besar — maksimal `border-radius: 2px` untuk gambar, elemen lain sharp
- ❌ Jangan hardcode konten di JSX — semua dari data files
- ❌ Jangan gunakan animasi yang cepat dan bouncy — semua ease harus `power2` ke atas, durasi minimal 0.6s
- ❌ Jangan tampilkan lebih dari satu aksen warna dalam satu viewport — restraint adalah kemewahan