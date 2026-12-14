// Servidor local de la landing: lee ./ en cada petición, así que basta recargar el navegador.
// Uso: node scripts/serve-landing.js   (puerto 4000, o PORT)
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { extname, join } from "node:path";

const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".txt": "text/plain", ".xml": "application/xml", ".js": "text/javascript" };
const port = process.env.PORT || 4000;
createServer((req, res) => {
  let p = decodeURIComponent(req.url.split("?")[0]);
  if (p.endsWith("/")) p += "index.html";
  const f = join(".", p);
  if (p.includes("..") || !existsSync(f)) { res.writeHead(404).end("No existe"); return; }
  let body = readFileSync(f);
  if (/\.(html|txt|xml)$/.test(f)) body = body.toString().replaceAll("__SITE_URL__", `http://localhost:${port}`).replaceAll("__APP_URL__", "https://ya-cobre.onrender.com");
  res.writeHead(200, { "content-type": types[extname(f)] || "application/octet-stream", "cache-control": "no-store" }).end(body);
}).listen(port, () => console.log(`Landing en http://localhost:${port}`));
