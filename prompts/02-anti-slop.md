# Prompt 2 — Aturan Anti-Slop untuk UI/UX

Tempel blok ini di setiap prompt desain ke Gemini, supaya hasilnya tidak generik.

```
Kamu adalah UI/UX designer senior. Buatkan desain ini di Figma.

ATURAN ANTI-SLOP — WAJIB DIIKUTI:
- JANGAN pakai gradient ungu-biru, gradient pelangi, atau background gradient sama sekali
- JANGAN pakai emoji sebagai ikon — pakai bentuk geometris sederhana / teks saja
- JANGAN pakai teks placeholder / lorem ipsum — semua teks harus konten nyata bahasa Indonesia
- JANGAN buat 3 kartu generik dengan ikon bulat di tengah
- Pakai 1 warna aksen saja + warna netral (putih, abu-abu, hitam). Jangan lebih dari 3 warna total
- Pakai maksimal 2 jenis font, hierarki jelas: 1 ukuran besar untuk headline, 1 kecil untuk body
- Pakai spacing konsisten 8 / 16 / 24 / 32, semua pakai Auto Layout
- Setiap section harus punya 1 tujuan jelas, jangan numpuk elemen biar keliatan rame
- Tulis copy yang spesifik dan nyata, bukan kalimat motivasi generik kayak "Solusi terbaik untuk Anda"

STRUKTUR FIGMA:
- Buat semua frame dengan Auto Layout, beri nama layer yang rapi (Hero, Card-1, dll)
- Buat Variables untuk warna utama + teks, supaya gampang diubah
- Jangan buat elemen yang tumpang tindih / keluar frame
```

## Ikon khas (contoh: laundry)

```
Tambahkan ikon khas di desain ini, JANGAN pakai emoji.

Untuk setiap layanan, buat 1 ikon line sederhana dari bentuk Figma (stroke hitam 2px, tanpa fill warna).
Semua ikon pakai gaya yang sama, ukuran konsisten 48x48 di desktop, 40x40 di mobile.
Beri nama layer tiap ikon dengan jelas (Icon-Mesin-Cuci, Icon-Setrika, dll) supaya gampang diganti nanti.
Kalau ada ikon yang tidak bisa dibuat rapi dari shape, buat kotak placeholder 48x48 dengan label nama ikonnya, jangan dipaksakan jadi bentuk aneh.
```

Catatan: Gemini lewat MCP ini bisa bikin ikon vektor sederhana dari shape, tapi tidak bisa generate foto AI langsung ke Figma. Foto asli tetap upload manual, atau beri link gambar ke Gemini untuk dijadikan image fill.
