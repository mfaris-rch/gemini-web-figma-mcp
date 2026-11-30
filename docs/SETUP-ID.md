# Setup: Gemini Web + Figma MCP (Bahasa Indonesia)

Panduan ini sudah dicoba langsung 29 Nov 2026. Kalau ada langkah yang berbeda di akunmu, itu biasanya karena rollout fitur Gemini atau versi Figma Desktop.

## 1. Install Figma Desktop

1. Buka https://www.figma.com/downloads
2. Klik **Download for Windows** (file `FigmaSetup.exe`, ~155 MB). Syarat: Windows 10+ 64-bit.
3. Double-click installer, tunggu selesai, login akun Figma yang sama seperti di web.
4. Buka file yang sama seperti di web — file tetap di cloud, tidak perlu dipindah.

> Figma web saja **tidak cukup** untuk `figma-console-mcp`. README-nya menulis: “Figma Desktop installed (not just the web app)”.

## 2. Install Node.js 18+

Cek dulu di Command Prompt baru:

```cmd
node -v
npm -v
```

Kalau tidak muncul apa-apa, install lewat winget (Windows 11):

```cmd
winget install OpenJS.NodeJS.LTS
```

Tutup semua Command Prompt lama, buka yang baru, cek lagi `node -v`. Harusnya keluar misalnya `v26.13.1`.

## 3. Siapkan plugin Desktop Bridge

Di Command Prompt baru:

```cmd
npx -y figma-console-mcp@latest --print-path
```

Outputnya contoh:

```
C:\Users\ACER\.figma-console-mcp\plugin\manifest.json
```

Catat path itu.

Di Figma Desktop:

1. Klik logo Figma kiri atas → **Plugins → Development → Import plugin from manifest**
2. Di kolom **File name**, paste path di atas, Enter. Jangan double-click file-nya di Explorer Windows — itu akan memunculkan “Select an app to open this .json file”.
3. Jalankan plugin: **Plugins → Development → Figma Desktop Bridge**
4. Panel plugin akan muncul dengan status awal `Looking for your local server...` — itu normal, server lokal belum jalan. Kita akan pakai **Cloud Mode**, jadi lanjut ke langkah 4 dulu.

## 4. Buat Figma Personal Access Token (PAT)

1. Figma → foto profil kanan atas → **Settings → Security**
2. Scroll ke **Personal access tokens** → **Generate new token**
3. Nama: `Figma Console MCP`
4. **Expiration: ganti dari 1 day ke 90 days** (atau No expiration kalau ada). Kalau 1 day, token mati besok.
5. Centang scope ini:
   - `current_user:read`
   - `file_content:read`
   - `file_versions:read`
   - `file_comments:read`
   - `file_comments:write`
   - `file_metadata:read`
   - `library_assets:read`
   - `library_content:read`
   - `variables:read` / `variables:write` kalau ada
   - Bagian **Development** (`file_dev_resources`, `private_sandbox`), **Folders**, dan **Webhooks** tidak perlu dicentang.
6. Klik **Generate token**, copy token yang diawali `figd_...`, simpan di Notepad. Token cuma muncul sekali. **Jangan kirim token ke siapa pun, jangan commit ke GitHub.**

## 5. Tambah Custom Connector di Gemini web

1. Buka https://gemini.google.com → **Settings → Connectors → + Kustom**
   - Tombol ini ada di kanan atas halaman Connectors. Kalau belum muncul, fitur Custom MCP belum rollout ke akunmu.
2. Isi **URL Server MCP**:
   ```
   https://figma-console-mcp.southleft.com/mcp
   ```
3. Form Gemini web akan menampilkan **Client ID OAuth** dan **Rahasia klien OAuth**. **Jangan tempel token `figd_...` ke kolom itu** — itu bukan tempatnya. Kosongkan dulu, klik **Berikutnya**.
4. Akan muncul layar Google: “Tautkan Akun Google dan akun [Custom] Southleft Anda” → klik **Setuju / Lanjutkan**.
5. Akan muncul layar Figma: “Authorize access to Figma?” → klik **Continue to Figma**, login Figma, klik Allow.
6. Akan muncul layar “Simpan aplikasi kustom Anda” dengan nama **Figma Console MCP** dan **124 tindakan** (`figma_pair_plugin`, `figma_execute`, dll). Klik **Hubungkan**.

Kalau Gemini memaksa Client ID wajib diisi, berarti jalur Gemini web mentok di auth untuk akunmu. Jalur yang pasti jalan: Gemini CLI / Antigravity (lihat bagian Alternatif).

## 6. Pairing: Gemini → Figma Desktop

1. Di Figma Desktop, panel **Figma Desktop Bridge** harus masih terbuka. Klik ikon awan ☁️ / toggle **Cloud Mode** ke ON.
2. Di chat Gemini, kirim:
   ```
   Connect to my Figma plugin
   ```
3. Gemini akan minta izin: “Let Gemini use figma_pair_plugin?” → pilih **Always allow** (supaya tidak ditanya terus).
4. Gemini membalas dengan **kode pairing 6 karakter** (contoh: `E6U9YQ`). Kode ini hidup **5 menit**.
5. Masukkan kode itu ke panel plugin Figma → **Connect**.
6. Status berubah menjadi:
   ```
   Connected — AI...
   Connected to 1 AI app
   Cloud: connected
   ```

Jangan klik **Disconnect** selama mendesain.

## 7. Tes

Di Gemini:

```
Check Figma status
```

Lalu:

```
Create a simple frame with a blue background
```

Frame biru harus langsung muncul di canvas Figma Desktop.

## 8. Disconnect & konek lagi

- Klik **Disconnect** di plugin hanya memutus sesi pairing. Connector di Gemini dan plugin di Figma tetap ada.
- Untuk konek lagi: minta kode pairing baru ke Gemini dengan prompt yang sama, masukkan ke plugin. Tidak perlu install ulang, tidak perlu token baru (kecuali token sudah expired).

## Alternatif (lebih pasti, tanpa Gemini web)

**Gemini CLI:**
```bash
gemini mcp add -s user -e FIGMA_ACCESS_TOKEN=figd_... 
```

**Antigravity** — tambah JSON ke `%USERPROFILE%\.gemini\config\mcp_config.json`, dengan `"timeoutSeconds": 300` di server entry. Lihat dokumentasi paket `figma-console-mcp` di npm untuk contoh lengkapnya.

## Catatan soal Draw.io

Draw.io MCP resmi: https://github.com/jgraph/drawio-mcp, endpoint `https://mcp.draw.io/mcp`.

Di Gemini web, connector ini bisa ditambah (tanpa login, tanpa token), tapi **diagram tidak tampil inline** — Gemini hanya menjawab teks seolah-olah diagram sudah muncul. Itu karena Gemini web tidak mendukung rendering MCP Apps draw.io.

Solusi yang jalan: minta Gemini mengeluarkan kode Mermaid / XML-nya, lalu paste manual ke https://app.diagrams.net (Arrange → Insert → Advanced → Mermaid), atau buka file `.drawio` langsung di web.
