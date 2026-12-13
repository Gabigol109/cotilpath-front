#!/usr/bin/env node
/**
 * Servidor estático local para testar o build (dist/).
 * Não é usado em produção: no GitHub Pages quem serve os arquivos é o GitHub.
 *
 * Uso: npm run serve  (ou npm run dev, que faz build + serve)
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const root = path.resolve(process.cwd(), 'dist');
const portArgIndex = process.argv.indexOf('--port');
const port = Number(portArgIndex > -1 ? process.argv[portArgIndex + 1] : process.env.PORT || 4173);

if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error('[serve] dist/index.html não existe. Rode "npm run build" primeiro.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let file = path.join(root, urlPath);
  if (urlPath === '/' || urlPath.endsWith('/')) file = path.join(file, 'index.html');

  // Impede sair da pasta dist.
  if (!file.startsWith(root)) {
    res.writeHead(403).end('Forbidden');
    return;
  }
  if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 — arquivo não encontrado');
    return;
  }

  res.writeHead(200, {
    'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff'
  });
  fs.createReadStream(file).pipe(res);
});

server.listen(port, () => {
  console.log('[serve] http://localhost:' + port + ' (Ctrl+C para parar)');
});
