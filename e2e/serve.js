// Serves the web build of the app (default: ../web-build) on port 8765, with every unknown path
// answered by index.html, so that the app's own URLs (e.g. /settings/about) work when loaded directly.
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.resolve(process.argv[2] || path.join(__dirname, "..", "web-build"));
const port = Number(process.env.PORT || 8765);
const types = { ".html": "text/html", ".js": "application/javascript", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".ico": "image/x-icon", ".ttf": "font/ttf", ".svg": "image/svg+xml" };
const server = http.createServer((req, res) => {
  let f = path.join(root, decodeURIComponent(req.url.split("?")[0]));
  if (!f.startsWith(root) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    f = path.join(root, "index.html");
  }
  res.writeHead(200, { "Content-Type": types[path.extname(f)] || "application/octet-stream" });
  fs.createReadStream(f).pipe(res);
});
server.on("error", (e) => {
  if (e.code !== "EADDRINUSE") throw e;
  console.error(`port ${port} is taken: another e2e server is running (ciphwren-notes uses 8765, ciphwren-desktop 8766); set PORT/E2E_APP_URL`);
  process.exit(1);
});
server.listen(port, "127.0.0.1", () => console.log(`Serving ${root} on http://localhost:${port}`));
