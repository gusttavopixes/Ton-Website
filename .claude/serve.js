// Servidor local do "Ton Site Teste", só para visualizar o site nesta máquina.
// Uso, na pasta do site:  node .claude/serve.js [porta]   ->   http://localhost:8080/
// Serve a pasta do site como ela está, sem alterar nada, e atende pedidos por trecho (Range), que os vídeos usam.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), PORT = Number(process.argv[2] || process.env.PORT || 8080);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.map': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.avif': 'image/avif', '.ico': 'image/x-icon', '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf', '.wasm': 'application/wasm',
};

function handle(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch (e) { res.writeHead(400); return res.end(); }
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(ROOT, rel);
  // Nada fora da pasta do site, nem a própria pasta .claude.
  if (!file.startsWith(ROOT + path.sep) || file.startsWith(path.join(ROOT, '.claude') + path.sep)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Não encontrado'); }
    const size = st.size, head = { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache', 'Last-Modified': st.mtime.toUTCString() };
    let start = 0, end = size - 1, status = 200;
    const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
    if (m && (m[1] || m[2])) {
      if (m[1]) { start = Number(m[1]); if (m[2]) end = Math.min(Number(m[2]), size - 1); } else start = Math.max(0, size - Number(m[2]));
      if (start > end || start >= size) { res.writeHead(416, { 'Content-Range': 'bytes */' + size }); return res.end(); }
      status = 206; head['Content-Range'] = `bytes ${start}-${end}/${size}`;
    }
    head['Content-Length'] = size ? end - start + 1 : 0;
    res.writeHead(status, head);
    if (req.method === 'HEAD' || !size) return res.end();
    fs.createReadStream(file, { start, end }).on('error', () => res.destroy()).pipe(res);
  });
}

// Só na própria máquina (127.0.0.1 e ::1): nada fica exposto na rede, e o firewall não pergunta nada.
let up = 0;
for (const host of ['127.0.0.1', '::1']) {
  const s = http.createServer(handle);
  s.on('error', e => {
    if (host === '::1') return; // máquina sem IPv6: segue só com 127.0.0.1
    console.error(e.code === 'EADDRINUSE' ? `A porta ${PORT} já está em uso. Use outra, por exemplo: node .claude/serve.js 8081` : e.message);
    process.exit(1);
  });
  s.listen(PORT, host, () => { if (++up === 1) console.log(`Site em http://localhost:${PORT}/  (Ctrl+C para parar)`); });
}
