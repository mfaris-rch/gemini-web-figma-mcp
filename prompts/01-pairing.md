# Prompt 1 — Pairing & Tes Koneksi

Tempel ke chat Gemini web setelah connector Figma Console MCP ditambah dan plugin Figma Desktop Bridge dibuka di Cloud Mode.

## Pairing

```
Connect to my Figma plugin
```

Gemini akan minta izin `figma_pair_plugin` → pilih **Always allow**.
Gemini membalas kode pairing 6 karakter (hidup 5 menit). Masukkan kode itu ke plugin Figma → Connect.

## Tes status

```
Check Figma status
```

## Tes bikin frame

```
Create a simple frame with a blue background
```

Frame biru harus langsung muncul di canvas Figma Desktop.

## Kalau Gemini bilang sudah tampil tapi tidak ada apa-apa

Itu artinya Gemini tidak memanggil tool-nya. Kirim ulang dengan perintah eksplisit:

```
Tampilkan lagi dengan memanggil tool yang sesuai, jangan cuma teks. Pakai tool create / execute yang tersedia.
```
