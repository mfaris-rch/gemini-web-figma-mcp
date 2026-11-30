# Prompt 3 — Contoh Lengkap: Website Laundry (Desktop + Mobile)

Ganti nama, alamat, nomor WA, dan harga dengan data aslimu sebelum paste ke Gemini.

```
Buatkan website laundry di Figma, untuk desktop DAN mobile.

Nama bisnis: Laundry Bersih Kilat
Lokasi: Purwokerto. Layanan: antar-jemput gratis area Purwokerto.
Target pengguna: mahasiswa & keluarga sibuk yang mau laundry cepat, harga jelas, tanpa ribet.

Buat 2 frame terpisah di file Figma yang sama:
1. Desktop — 1440px lebar
2. Mobile — 375px lebar
Isi kontennya sama, tapi layout mobile disesuaikan (1 kolom, CTA besar, menu hamburger). Jangan cuma mengecilkan versi desktop.

STRUKTUR WEBSITE (urut dari atas ke bawah):

1. HEADER / NAVBAR
Desktop: logo kiri, menu Layanan | Harga | Cara Order | Lokasi, tombol WA di kanan.
Mobile: logo kiri, ikon hamburger kanan, tombol "Pesan" yang sticky di bawah layar.

2. HERO
Headline: "Laundry Bersih, Dijemput & Diantar Sampai Rumah"
Sub-headline: "Cuci kering mulai Rp7.000/kg. Selesai 1 hari, antar-jemput gratis area Purwokerto."
2 tombol: "Pesan via WhatsApp" (utama) dan "Lihat Harga" (sekunder).
Tampilkan 3 bukti cepat di bawah tombol: "Gratis Antar-Jemput", "Selesai 1 Hari", "Bayar di Tempat / QRIS".
Jangan pakai foto stok generik — pakai placeholder kotak dengan label "Foto: tumpukan pakaian bersih".

3. CARA ORDER — 4 langkah, pakai nomor 1-2-3-4 yang besar:
1. Pesan via WhatsApp
2. Kurir jemput ke rumah/kos
3. Dicuci & disetrika
4. Diantar bersih & wangi

4. LAYANAN & HARGA — ini yang paling penting, harus jelas:
Buat tabel harga, bukan kartu hiasan:
- Cuci Kering: Rp7.000 /kg
- Cuci + Setrika: Rp10.000 /kg
- Setrika Saja: Rp5.000 /kg
- Dry Cleaning: Rp25.000 /item
- Cuci Sepatu: Rp30.000 /pasang
- Cuci Karpet: Rp15.000 /m2
Tiap baris ada nama layanan, harga, dan keterangan singkat (misal: "minimal 3 kg").

5. KENAPA KAMI — 3 poin saja, pakai angka nyata:
- Deterjen aman & wangi tahan lama
- Ditimbang di depan pelanggan
- Garansi cuci ulang kalau masih kotor

6. TESTIMONI — 3 testimoni singkat dengan nama + peran (mahasiswa, ibu rumah tangga, karyawan), jangan testimoni generik tanpa nama.

7. FORM ORDER SEDERHANA (di bawah harga, sebelum footer):
Judul: "Pesan Sekarang"
Field: Nama, Alamat Jemput, Pilih Layanan, Perkiraan Berat (kg), Pilih Jadwal Jemput (Hari ini / Besok, Pagi / Siang / Sore)
Tombol besar: "Kirim Pesanan via WhatsApp"
Di mobile, form ini 1 kolom dan tombolnya full-width.

8. LOKASI & JAM BUKA + FAQ
Alamat: Jl. Contoh No. 12, Purwokerto. Jam buka: Senin-Sabtu 08.00-20.00, Minggu 09.00-17.00.
FAQ 3 pertanyaan: "Berapa minimal order?", "Berapa lama selesai?", "Apakah ada antar-jemput?"

9. FOOTER
Nama, alamat, nomor WA, jam buka, dan link Layanan / Harga / Cara Order.

ATURAN USER-FRIENDLY — WAJIB:
- Harga harus kelihatan tanpa scroll jauh, jangan disembunyikan di bawah.
- Tombol utama harus besar, kontras, dan teksnya aksi jelas ("Pesan via WhatsApp", bukan "Submit" / "Klik di sini").
- Font minimal 16px untuk body di desktop, 15px di mobile. Kontras teks & background harus tinggi, jangan teks abu-abu muda di atas putih.
- Di mobile, semua tombol bisa diklik pakai jempol (minimal tinggi 48px), jarak antar tombol cukup.
- Navigasi sederhana, maksimal 4 menu utama. Jangan ada menu bertumpuk.

ATURAN ANTI-SLOP — WAJIB:
- JANGAN pakai gradient ungu-biru, JANGAN pakai background gradient.
- JANGAN pakai emoji sebagai ikon.
- JANGAN pakai lorem ipsum, semua teks pakai bahasa Indonesia nyata seperti di atas.
- JANGAN buat kartu generik dengan ikon bulat tanpa harga.
- Pakai warna: putih #FFFFFF, teks hitam #111111, aksen biru laundry #0E7490 saja. Jangan tambah warna lain.
- Pakai spacing konsisten 8 / 16 / 24 / 32, semua pakai Auto Layout, beri nama layer rapi (Header, Hero, Harga, Form-Order, dll).
- Buat Variables untuk warna utama dan harga, supaya gampang diubah.
```
