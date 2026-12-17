# Plan v2 — Mobile Modal Illustration Pack (unDraw-Grade, Dual-Theme PNG)

> [!NOTE]
> Status: **Selesai dieksekusi & terverifikasi (v2)** — seluruh 22 ilustrasi (44 SVG + 44 PNG transparan `640×480`), `manifest.json`, dan `preview.html` telah dibangun ulang dan lolos validasi visual Light & Dark modal.

**Design Read:**
Reading this as: dual-theme mobile modal illustration pack for app developers/users, with a clean unDraw-inspired editorial flat language, leaning toward anatomically proportioned faceless characters floating on pure transparent space (non-purple semantic palette).

---

## 1. Perbandingan Revisi: v1 → v2

| Aspek | Kondisi v1 (Sebelumnya) | Target v2 (Revisi Ini) |
|---|---|---|
| **Karakter & Gaya** | Figur boxy/kaku, lengan pipa tebal (`stroke-width: 6.8`), outline gelap/putih di seluruh tubuh & objek | **100% tanpa outline (pure unstroked flat)** + **siluet manusia anatomis ala unDraw (~7 kepala)**: bahu landai, pinggang/pinggul natural, lengan & kaki mengerucut (*tapered*), lutut/siku luwes, kedalaman murni dari *flat fill* & *tonal layering* |
| **Angka HTTP Error** | Menampilkan angka `404` di gambar & tag angka di dalam kartu modal | **0 angka di seluruh PNG**. Semua error HTTP digambarkan murni lewat metafora visual maknanya |
| **Tanah & Background** | Ada blob oval besar di belakang + garis horizontal tanah + bayangan alas kaki | **Dihapus total**. Nol blob background, nol garis tanah/lantai, nol alas kaki — ilustrasi melayang bersih di kanvas 100% transparan seperti unDraw |
| **Kontras Dark Theme** | Karakter gelap mengandalkan blob gelap di belakangnya | **Siluet terang alami langsung di atas modal gelap** (celana slate-terang, sepatu terang, rambut tone kontras, wireframe terang, aksen luminous) tanpa blob dan tanpa *white sticker outline* |

---

## 2. Design System v2 (unDraw-Grade Editorial Flat)

### 2.1 Kanvas, Transparansi & Aturan Garis
- **Master ViewBox:** `0 0 320 240` (`4:3`), diekspor ke **`640×480 px` PNG RGBA transparan**.
- **Safe Area:** Margin `10–12%` keliling (`x: 24..296`, `y: 20..220`), posisi komposisi terpusat secara optik.
- **Zero Backdrop / Zero Ground:** Hapus `backdropScene()` sepenuhnya. Tidak ada blob, garis lantai, maupun oval alas kaki.
- **Kebijakan Pure Flat (100% Tanpa Outline):**
  - **Seluruh elemen (karakter, smartphone, kartu UI, server, badge, ikon):** **100% tanpa outline / border garis**.
  - Batas & kedalaman bentuk dibentuk murni lewat kontras *flat fill* & lapisan warna (*elevated surface*, *bezel fill*, *soft accent tint*, dan *shadow layer* datar — mis. kaki belakang lebih gelap dari kaki depan, layar terang di dalam bezel gelap).

### 2.2 Anatomi Karakter Realistis (~7 Heads Tall)
Mengganti figur kaku v1 dengan siluet manusia proporsional ala [unDraw Page 2](https://undraw.co/illustrations/2):
- **Kepala & Rambut:** Kepala oval dengan dagu halus & leher natural (faceless), 4 variasi rambut berlapis organik (`swept`, `ponytail`, `shoulder`, `bun`).
- **Tubuh & Anggota Gerak:**
  - Torso dengan bahu miring, pinggang meramping halus, dan pilihan atasan (kemeja/outer/sweater aksen semantik + inner tee netral).
  - Lengan atas → tekukan siku → lengan bawah mengerucut → tangan halus (bukan garis stroke tunggal).
  - Paha → lutut → betis mengerucut → pergelangan kaki → sepatu datar/sneaker ramping dengan sol tipis.
- **8 Pose Organik Reusable:**
  1. `standingInspect` — berdiri *contrapposto* (berat di satu kaki), memegang kaca pembesar / mengamati layar.
  2. `leaningConfused` — condong ringan, satu tangan terbuka/di dagu dengan gestur bingung.
  3. `steppingBack` — langkah mundur ringan, tangan menahan di depan penghalang.
  4. `holdingPhone` — berdiri santai menatap smartphone di tangan.
  5. `reachingFix` — condong ke depan menjangkau/memperbaiki modul server atau kartu form.
  6. `celebrating` — postur tegak percaya diri, lengan terangkat luwes.
  7. `walkingAway` — langkah berjalan penuh dengan ayunan kaki & lengan natural, kepala sedikit menoleh.
  8. `closeupHandPhone` — tangan close-up elegan memegang smartphone (terinspirasi `Connection Failed` unDraw) agar komposisi paket tidak monoton.

### 2.3 Palet Dual-Theme Tanpa Background Blob (Semantik Non-Ungu)

Semua warna didesain langsung kontras ≥ 4.5:1 di atas permukaan modal tanpa bantuan background blob:

| Token | `for-light-theme` (`*_dark.png`)<br>Untuk Modal Terang (`#FFFFFF`) | `for-dark-theme` (`*_light.png`)<br>Untuk Modal Gelap (`#14171F`) |
|---|---|---|
| `uiFrame` (bezel HP / hardware frame) | `#232836` | `#3B445B` |
| `uiCard` (permukaan kartu/panel) | `#F1F3F8` *(kontras halus di atas modal `#FFFFFF` tanpa border)* | `#242A3A` *(elevated di atas modal `#14171F` tanpa border)* |
| `uiCardInner` (isi/layar dalam frame) | `#FFFFFF` | `#1B202D` |
| `uiMuted` (bar teks/skeleton) | `#B4BCCB` | `#6F7A96` |
| `hair` (rambut) | `#1B1E28` | `#96A0BA` *(atau warm taupe `#AC8F80`)* |
| `pantsFront` / `pantsBack` | `#2B3040` / `#1D212E` | `#C3CCE0` / `#95A1BC` |
| `shirtInner` | `#F4F6FA` | `#2E3548` |
| `shoes` (sepatu) | `#1A1D26` | `#E2E7F2` |
| `skin` (3 tone natural) | `#E9B59B`, `#D09474`, `#F2C6B0` | `#F0BFA6`, `#D99E80`, `#F5CEB8` |
| `badgeFg` (ikon dalam badge) | `#FFFFFF` | `#12151C` |

**Aksen Semantik Per Kategori:**
- **Error (`4xx`, `5xx`, `offline`, `delete`):** Light `#D94336` (soft `#FDE8E6`) · Dark `#FF7B6B` (soft `#3D2326`)
- **Success (`correct`, `success`):** Light `#0E8A7D` (soft `#DFF5F2`) · Dark `#34D3C0` (soft `#193534`)
- **Info (`question`, `app-update`):** Light `#2359D6` (soft `#E3ECFD`) · Dark `#6BA3FF` (soft `#1D2B45`)
- **Warning (`warning`, `logout`, `back`, `empty`):** Light `#D97706` (soft `#FEF1DC`) · Dark `#FBBF49` (soft `#3A2E1B`)

---

## 3. Breakdown 22 Ilustrasi (0 Angka HTTP, Pure Makna Visual)

Nama file tetap menggunakan slug kode (`http-404_dark.png`, dst.) untuk mapping kode aplikasi, tetapi **tidak ada satu pun angka kode HTTP di dalam gambar**.

### A. HTTP Client Errors (`4xx` — 8 Ilustrasi)

| # | Slug | Kategori | Makna Visual (Tanpa Angka) | Komposisi Karakter + Objek UI (Floating) |
|---|---|---|---|---|
| 1 | `http-400` | `error` | **Permintaan tidak valid / data rusak** | Karakter (`leaningConfused`, `swept`) menatap kartu dokumen retak miring dengan fragmen terlepas & badge `!` |
| 2 | `http-401` | `error` | **Sesi habis / belum autentikasi** | Karakter (`steppingBack`, `shoulder`) di samping smartphone layar profil terkunci gembok + kunci terlepas dengan garis putus-putus |
| 3 | `http-403` | `error` | **Akses dilarang / tanpa izin** | Karakter (`steppingBack`, `bun`) tertahan di depan kartu perisai keamanan tinggi berbadge larangan (`⊘`) |
| 4 | `http-404` | `error` | **Konten / halaman tidak ditemukan** | Karakter (`standingInspect`, `ponytail`) memegang kaca pembesar memeriksa jendela kosong dengan potongan puzzle hilang + daun kecil melayang *(tanpa angka 404)* |
| 5 | `http-408` | `error` | **Waktu permintaan habis (timeout)** | Karakter (`holdingPhone`, `swept`) menatap HP dengan garis sinyal putus-putus mengarah ke stopwatch/jam habis waktu |
| 6 | `http-409` | `error` | **Bentrok / konflik data** | Karakter (`reachingFix`, `shoulder`) memisahkan dua kartu dokumen yang bertabrakan miring dengan percikan `!` di titik temu |
| 7 | `http-422` | `error` | **Validasi input gagal** | Karakter (`reachingFix`, `bun`) menunjuk baris bawah kartu checklist mobile (2 baris atas valid `✓`, baris terakhir disorot aksen error `✕`) |
| 8 | `http-429` | `error` | **Terlalu banyak permintaan (rate limit)** | Karakter (`steppingBack`, `swept`) di depan antrean kartu request tertahan palang batas + badge jam tunggu |

### B. HTTP Server & Network Errors (`5xx` + Offline — 5 Ilustrasi)

| # | Slug | Kategori | Makna Visual (Tanpa Angka) | Komposisi Karakter + Objek UI (Floating) |
|---|---|---|---|---|
| 9 | `http-500` | `error` | **Kerusakan internal server** | Karakter (`reachingFix`, `ponytail`) memeriksa 3 modul server melayang dengan gear macet, garis kepulan tipis, & badge `!` |
| 10 | `http-502` | `error` | **Jembatan antar-server terputus** | Karakter (`leaningConfused`, `swept`) di antara 2 modul server yang kabel penghubungnya tercabut dengan percikan `!` |
| 11 | `http-503` | `error` | **Layanan sedang pemeliharaan / sibuk** | Karakter (`reachingFix`, `bun`) memegang kunci pas di samping modul server, kerucut maintenance, & gear |
| 12 | `http-504` | `error` | **Server tujuan terlalu lama merespons** | Close-up tangan (`closeupHandPhone`) memegang HP terhubung garis putus-putus ke modul server yang terhenti di ikon jam besar |
| 13 | `net-offline` | `error` | **Tidak ada koneksi internet** | Karakter (`holdingPhone`, `shoulder`) mengangkat HP ke arah awan terputus & ikon sinyal Wi-Fi dicoret |

### C. Status & Aksi Tambahan (9 Ilustrasi)

| # | Slug | Kategori | Makna Visual | Komposisi Karakter + Objek UI (Floating) |
|---|---|---|---|---|
| 14 | `action-question` | `info` | **Pertanyaan / konfirmasi** | Karakter (`standingInspect`, `shoulder`) bersandar dekat kartu dialog melayang berbadge `?` besar |
| 15 | `state-correct` | `success` | **Jawaban benar / terverifikasi** | Karakter (`celebrating`, `swept`) di samping kartu/perisai verifikasi dengan centang tegas & garis indikator cocok |
| 16 | `state-success` | `success` | **Proses berhasil (selebratif)** | Karakter (`celebrating`, `ponytail`) mengangkat tangan dekat kartu notifikasi `✓` besar + aksen selebrasi geometris halus |
| 17 | `action-logout` | `warning` | **Keluar dari akun** | Karakter (`walkingAway`, `swept`) melangkah pergi dari kartu profil menuju pintu lengkung terbuka berikon panah keluar |
| 18 | `action-back` | `warning` | **Kembali / batalkan perubahan** | Karakter (`walkingAway`, `bun`) melangkah mundur sambil menoleh ke kartu draf di bawah panah melengkung balik (U-turn) |
| 19 | `state-warning` | `warning` | **Peringatan sebelum aksi berisiko** | Karakter (`steppingBack`, `shoulder`) menatap segitiga peringatan melayang berinti `!` di depan kartu pengaturan |
| 20 | `action-delete` | `error` | **Hapus data permanen** | Karakter (`walkingAway`, `ponytail`) dekat tempat sampah minimalis terbuka dengan kartu dokumen miring masuk & badge `✕` |
| 21 | `state-empty` | `warning` | **Daftar / folder kosong** | Karakter (`standingInspect`, `swept`) melongok kotak/folder terbuka melayang dengan siluet kartu kosong lembut (*soft tinted cards* tanpa outline) |
| 22 | `app-update` | `info` | **Pembaruan aplikasi tersedia** | Karakter (`celebrating`, `bun`) di samping smartphone dengan panah naik pembaruan & bilah progres |

---

## 4. Pipeline & Opsi Pembuatan Aset

| Opsi Pipeline | Keunggulan | Risiko | Rekomendasi |
|---|---|---|---|
| **A. Vector-First SVG Anatomis v2 → PNG (Direkomendasikan)** | 100% konsisten di 22 scene, dual-theme deterministik dari 1 sumber, transparansi alpha bersih tanpa halo, mudah ubah palet kapan saja | Butuh ketelitian kurva Bézier anatomi agar tidak kaku | **Ya — mulai dengan Prototype 3 sampel dulu untuk validasi visual** |
| **B. AI Image Generator (`image-generator`) + Cutout Transparan** | Pose manusia sangat natural/organik | Sulit menjaga konsistensi gaya & pasangan Light/Dark identik di 44 file, rawan halo pinggir transparan | Cadangan jika hasil prototype vector belum cukup realistis |

---

## 5. Rencana File & Tahapan Eksekusi (Setelah Disetujui)

### File yang Akan Dirombak
1. `src/palette.mjs` — Token *pure flat layering* dual-theme tanpa blob & tanpa outline (`uiFrame`, `uiCard`, `uiCardInner`, `pantsFront/Back`, dll.).
2. `src/primitives.mjs` — Hapus `backdropScene()` & `vector404()`; bangun ulang `character()` anatomis 8 pose unstroked + seluruh komponen UI/perangkat/badge **100% tanpa outline**.
3. `src/scenes.mjs` — Susun ulang 22 scene melayang bebas (tanpa tanah, tanpa blob, tanpa angka HTTP).
4. `src/build.mjs` — Pertahankan generator 44 SVG + 44 PNG (`640×480` RGBA) & pindahkan label kode developer (`404`, `500`) di `preview.html` ke luar kartu modal agar isi modal murni sesuai wireframe (`Ilustrasi / Judul + Sub judul / Action Button`).

### Tahapan Eksekusi Bertahap (Fail-Fast)
- **Tahap 1 — Prototype 3 Sampel (6 PNG):** Rombak `palette.mjs` + `primitives.mjs`, render 3 sampel perwakilan (`http-404`, `http-500`, `state-success` dalam Light & Dark) lalu tampilkan untuk approval kualitas karakter sebelum lanjut ke 19 sisanya.
- **Tahap 2 — Produksi Penuh 22 Scene (44 PNG + 44 SVG):** Lengkapi 19 scene lainnya, update `manifest.json` & `preview.html`, jalankan `npm run build`.
- **Tahap 3 — Verifikasi & Visual QA:** Validasi header 44 PNG (`640×480`, RGBA color type `6`), cek langsung PNG hasil render & preview browser Light/Dark (nol angka error, nol tanah/blob, kontras tajam).
