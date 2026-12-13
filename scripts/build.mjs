#!/usr/bin/env node
/**
 * Build do front-end público.
 *
 * O que faz:
 *  1. lê PUBLIC_API_URL (do ambiente ou de um .env local, nunca versionado);
 *  2. valida a URL (https em produção; http://localhost permitido em desenvolvimento);
 *  3. copia index.html, css/ e js/ para dist/;
 *  4. gera dist/config.js com a URL pública da API;
 *  5. injeta a Content-Security-Policy no HTML final;
 *  6. compila o Tailwind CSS localmente (sem CDN) para dist/css/tailwind.css.
 *
 * Nada aqui deve conter segredo: todos os arquivos gerados são públicos.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const dist = path.join(root, 'dist');
const args = new Set(process.argv.slice(2));

function loadDotEnv() {
  const file = path.join(root, '.env');
  if (!fs.existsSync(file)) return;
  const lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    let value = match[2];
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (!(match[1] in process.env)) process.env[match[1]] = value;
  }
}

function fail(message) {
  console.error('\n[build] ERRO: ' + message + '\n');
  process.exit(1);
}

function normalizeApiUrl() {
  const raw = String(process.env.PUBLIC_API_URL || '').trim().replace(/\/+$/, '');
  if (!raw) return '';
  const isLocal = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(raw);
  const isHttps = /^https:\/\/[^\s/]+/i.test(raw);
  if (!isLocal && !isHttps) {
    fail('PUBLIC_API_URL deve ser uma URL https:// (ou http://localhost em desenvolvimento). Recebido: ' + raw);
  }
  if (raw.includes(' ')) fail('PUBLIC_API_URL não pode conter espaços.');
  return raw;
}

function copyRecursive(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
    const src = path.join(from, entry.name);
    const dst = path.join(to, entry.name);
    if (entry.isDirectory()) copyRecursive(src, dst);
    else fs.copyFileSync(src, dst);
  }
}

function buildCsp(apiUrl) {
  const connect = apiUrl ? "connect-src 'self' " + new URL(apiUrl).origin : "connect-src 'self'";
  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "img-src 'self' data:",
    "font-src 'self' https://fonts.gstatic.com",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "script-src 'self'",
    connect,
    "form-action 'self'"
  ].join('; ');
}

function injectCsp(html, apiUrl) {
  const marker = /<!--\s*CSP[\s\S]*?-->/;
  if (!marker.test(html)) fail('marcador de CSP não encontrado em index.html');
  const meta = '<meta http-equiv="Content-Security-Policy" content="' + buildCsp(apiUrl) + '">';
  return html.replace(marker, meta);
}

function runTailwind() {
  const cli = path.join(root, 'node_modules', 'tailwindcss', 'lib', 'cli.js');
  if (!fs.existsSync(cli)) {
    fail('Tailwind CSS não instalado. Rode "npm install" antes do build.');
  }
  const result = spawnSync(process.execPath, [
    cli,
    '-i', './src/tailwind.css',
    '-o', './dist/css/tailwind.css',
    '--config', './tailwind.config.js',
    '--minify'
  ], { cwd: root, stdio: 'inherit' });
  if (result.status !== 0) fail('falha ao compilar o Tailwind CSS.');
}

function main() {
  loadDotEnv();
  const apiUrl = normalizeApiUrl();

  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(path.join(dist, 'css'), { recursive: true });
  fs.mkdirSync(path.join(dist, 'js'), { recursive: true });

  const html = injectCsp(fs.readFileSync(path.join(root, 'index.html'), 'utf8'), apiUrl);
  fs.writeFileSync(path.join(dist, 'index.html'), html, 'utf8');

  fs.copyFileSync(path.join(root, 'css', 'app.css'), path.join(dist, 'css', 'app.css'));
  copyRecursive(path.join(root, 'js'), path.join(dist, 'js'));

  const config = '/* Gerado por scripts/build.mjs. Nao editar manualmente. */\n' +
    'window.COTILPATH_API = ' + JSON.stringify(apiUrl) + ';\n';
  fs.writeFileSync(path.join(dist, 'config.js'), config, 'utf8');

  runTailwind();

  if (!apiUrl) {
    console.warn('[build] AVISO: PUBLIC_API_URL não definida. O site abre, mas login/cadastro ficam desativados.');
  } else {
    console.log('[build] API configurada: ' + apiUrl);
  }
  const size = (f) => (fs.statSync(path.join(dist, f)).size / 1024).toFixed(1) + ' KB';
  console.log('[build] dist/index.html  ' + size('index.html'));
  console.log('[build] dist/config.js    ' + size('config.js'));
  console.log('[build] dist/css/app.css  ' + size('css/app.css'));
  console.log('[build] dist/css/tailwind.css ' + size('css/tailwind.css'));
  console.log('[build] OK');

  if (args.has('--serve')) {
    spawnSync(process.execPath, [path.join(root, 'scripts', 'serve.mjs')], {
      cwd: root,
      stdio: 'inherit'
    });
  }
}

main();
