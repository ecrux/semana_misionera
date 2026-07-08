// Servidor estático sin dependencias para Railway.
// Sirve los archivos de /public. Railway asigna el puerto en process.env.PORT.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const ROOT = path.join(__dirname, 'public');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'text/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.webmanifest': 'application/manifest+json'
};

http.createServer((req, res) => {
  try {
    // healthcheck
    if (req.url === '/health') { res.writeHead(200); return res.end('ok'); }

    let urlPath = decodeURIComponent(req.url.split('?')[0]);
    if (urlPath === '/' || urlPath === '') urlPath = '/index.html';

    let filePath = path.join(ROOT, path.normalize(urlPath));
    if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }

    fs.stat(filePath, (err, st) => {
      if (err || !st.isFile()) filePath = path.join(ROOT, 'index.html'); // fallback SPA
      fs.readFile(filePath, (e, data) => {
        if (e) { res.writeHead(404); return res.end('No encontrado'); }
        const ext = path.extname(filePath).toLowerCase();
        res.writeHead(200, {
          'Content-Type': MIME[ext] || 'application/octet-stream',
          'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600'
        });
        res.end(data);
      });
    });
  } catch (_) { res.writeHead(500); res.end('Error'); }
}).listen(PORT, '0.0.0.0', () => console.log('Servidor activo en puerto ' + PORT));
