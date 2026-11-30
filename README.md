# Gemini Web + Figma MCP

Hubungkan **Gemini web (gemini.google.com)** ke **Figma** lewat MCP, supaya Gemini bisa bikin / ubah desain langsung di canvas Figma Desktop.

Cara ini sudah dicoba langsung 29 Nov 2026 dan **berhasil connect**: Gemini web → Cloud Mode → Figma Desktop Bridge, pairing code 6 karakter, status `Connected — Cloud: connected`.

> Repo ini bukan server MCP baru. Repo ini adalah **panduan + template prompt** yang memakai server MCP Figma Console yang di-install lewat npm (`figma-console-mcp`, lihat `package.json`).
> Server itu yang bisa tulis ke Figma. Figma MCP resmi (baca saja) ada di `https://mcp.figma.com/mcp`.

## Cara install cepat

```bash
npm install
npm run setup
# atau langsung:
npm run figma:print-path
```

Lalu import manifest yang tampil di Figma Desktop: Plugins → Development → Import plugin from manifest.

## Yang kamu butuhkan

- Akun Figma (gratis cukup)
- Figma Desktop (Windows 10+ 64-bit / macOS 13+)
- Node.js 18+ (`node -v`)
- Akun Google untuk Gemini web
- Figma Personal Access Token (PAT, diawali `figd_`)

## Ringkasnya

```
Gemini web
  → Settings → Connectors → + Custom
  → https://figma-console-mcp.southleft.com/mcp
  → OAuth Figma (Continue to Figma)
  → Prompt: "Connect to my Figma plugin"
  → Kode pairing 6 karakter dari Gemini
  → Figma Desktop Bridge plugin, Cloud Mode ON, masukkan kode
  → Connected — Cloud: connected
```

Detail langkah demi langkah: [docs/SETUP-ID.md](docs/SETUP-ID.md)

## Kenapa bukan Figma web saja?

`figma-console-mcp` butuh **Figma Desktop**, bukan Figma web saja. Plugin Desktop Bridge-nya adalah jembatan WebSocket lokal di laptop (port 9223-9232) ke MCP server. File Figma-nya tetap sama (di cloud), jadi yang dibuat di Desktop langsung kelihatan juga di web.

Kalau cuma mau **baca** desain dari Figma web, pakai Figma MCP resmi (`https://mcp.figma.com/mcp`) — itu tidak butuh Desktop.

## File di repo ini

```
.
├── README.md
├── package.json             # dependency figma-console-mcp + script setup
├── scripts/
│   └── setup.js             # cek Node 18+ + print manifest path
├── docs/
│   └── SETUP-ID.md          # Panduan lengkap, langkah demi langkah (Bahasa Indonesia)
├── prompts/
│   ├── 01-pairing.md        # Prompt pairing + tes koneksi
│   ├── 02-anti-slop.md      # Aturan anti-slop untuk UI/UX
│   └── 03-laundry-website.md # Contoh lengkap: website laundry desktop + mobile
├── .gitignore
└── LICENSE
```

## Prompt cepat

**Pairing:**
```
Connect to my Figma plugin
```

**Tes koneksi:**
```
Check Figma status
```

**Tes bikin frame:**
```
Create a simple frame with a blue background
```

## Catatan penting

- **Jangan pernah commit token `figd_...` ke GitHub.** Token cuma dimasukkan di Gemini web dan di Notepad lokal.
- Kode pairing 6 karakter cuma hidup **5 menit** dan sekali pakai. Kalau expired, minta lagi ke Gemini dengan prompt yang sama.
- Disconnect di plugin tidak menghapus connector di Gemini atau plugin di Figma. Untuk konek lagi, minta kode pairing baru saja.
- Gemini web di repo ini **tidak** didukung resmi oleh dokumentasi server MCP-nya (dokumentasi itu cuma menyebut Claude.ai, v0, Replit, Lovable). Tapi cara di atas terbukti jalan di Gemini web pada 29 Nov 2026, dengan 124 tools terdeteksi (`figma_pair_plugin`, `figma_execute`, dll).
- Draw.io MCP (`https://mcp.draw.io/mcp`) **tidak** bisa tampil inline di Gemini web — Gemini cuma bisa kasih kode Mermaid/XML-nya, lalu paste manual ke https://app.diagrams.net. Lihat catatan di `docs/SETUP-ID.md`.

## Lisensi

MIT — lihat [LICENSE](LICENSE).
