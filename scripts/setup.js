// Setup helper: checks Node >= 18 and prints the Figma plugin manifest path.
// It does NOT run the MCP server and does NOT handle any Figma token.
// Token handling stays manual in Figma Settings, as described in docs/SETUP-ID.md.
const { execSync } = require("node:child_process");

const major = Number(process.versions.node.split(".")[0]);
if (major < 18) {
  console.error(`Node.js 18+ dibutuhkan, yang terdeteksi: ${process.versions.node}`);
  process.exit(1);
}
console.log(`Node.js OK: ${process.versions.node}`);
console.log("Jalankan: npm run figma:print-path");
console.log("Lalu import manifest itu di Figma Desktop: Plugins -> Development -> Import plugin from manifest");
try {
  const out = execSync("npx -y figma-console-mcp@latest --print-path", { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  console.log(out);
} catch (e) {
  console.error("Gagal menjalankan figma-console-mcp --print-path. Coba jalankan manual: npx -y figma-console-mcp@latest --print-path");
  process.exit(1);
}
