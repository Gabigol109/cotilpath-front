import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const clientSource = fs.readFileSync(path.join(root, 'js', 'api-client.js'), 'utf8');
const TOKEN_KEY = 'cotilpath.token';

function loadClient(options = {}) {
  const store = new Map();
  if (options.token) store.set(TOKEN_KEY, options.token);
  const events = [];
  const sandbox = {
    COTILPATH_API: options.api === undefined ? 'https://api.example.com' : options.api,
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k)
    },
    fetch: options.fetchImpl,
    AbortController,
    setTimeout,
    clearTimeout,
    CustomEvent,
    dispatchEvent: (event) => {
      events.push(event.type);
      return true;
    },
    console,
    JSON,
    Promise,
    Error,
    String,
    Object,
    Array,
    Number
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(clientSource, sandbox, { filename: 'api-client.js' });
  return { api: sandbox.CotilPathApi, store, events };
}

function response(status, body) {
  return new Response(body === undefined ? null : JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

/* ------------------------------------------------------------------ *
 * Estrutura estática
 * ------------------------------------------------------------------ */

test('index.html não tem script inline nem CSS inline', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const scriptTags = [...html.matchAll(/<script\b([^>]*)>/gi)].map((m) => m[1]);
  assert.ok(scriptTags.length >= 3, 'esperava os 3 scripts externos');
  for (const attrs of scriptTags) {
    assert.match(attrs, /\bsrc=/, 'todo <script> deve ser externo: ' + attrs);
  }
  assert.equal(/<style\b/i.test(html), false, 'o CSS deve estar em css/app.css');
  assert.equal(/\son[a-z]+\s*=/i.test(html), false, 'não deve haver handlers inline (CSP)');
});

test('index.html referencia os arquivos do build', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const ref of ['css/app.css', 'css/tailwind.css', 'js/api-client.js', 'js/app.js', 'config.js']) {
    assert.ok(html.includes(ref), 'faltou referência a ' + ref);
  }
  assert.ok(!html.includes('cdn.tailwindcss.com'), 'o CDN do Tailwind não deve ser usado');
});

test('front-end público não contém segredos nem acesso direto ao banco', () => {
  const files = [
    'index.html',
    'js/app.js',
    'js/api-client.js',
    'css/app.css',
    'scripts/build.mjs',
    'scripts/serve.mjs'
  ];
  const forbidden = [
    /DB_PASSWORD/i,
    /JWT_SECRET/i,
    /mysql2?:\/\//i,
    /BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/i,
    /sk-[A-Za-z0-9]{16,}/,
    /rejectUnauthorized\s*:\s*false/
  ];
  for (const file of files) {
    const content = fs.readFileSync(path.join(root, file), 'utf8');
    for (const pattern of forbidden) {
      assert.equal(pattern.test(content), false, file + ' contém padrão proibido: ' + pattern);
    }
  }
});

/* ------------------------------------------------------------------ *
 * Cliente HTTP
 * ------------------------------------------------------------------ */

test('cliente sem PUBLIC_API_URL falha com mensagem clara', async () => {
  const { api } = loadClient({ api: '' });
  await assert.rejects(api.request('/api/saude'), (err) => {
    assert.equal(err.code, 'unconfigured');
    assert.equal(err.status, 0);
    assert.match(err.msg, /não foi configurado/i);
    return true;
  });
});

test('GET envia Authorization e retorna JSON', async () => {
  let seen;
  const { api } = loadClient({
    token: 'token-123',
    fetchImpl: async (url, init) => {
      seen = { url, init };
      return response(200, { usuario: { id: 1 } });
    }
  });
  const data = await api.me();
  assert.deepEqual(data, { usuario: { id: 1 } });
  assert.equal(seen.url, 'https://api.example.com/api/auth/me');
  assert.equal(seen.init.headers.Authorization, 'Bearer token-123');
  assert.equal(seen.init.credentials, 'omit');
  assert.equal(seen.init.cache, 'no-store');
});

test('URL base com barra final é normalizada', async () => {
  let url;
  const { api } = loadClient({
    api: 'https://api.example.com///',
    fetchImpl: async (u) => { url = u; return response(200, {}); }
  });
  await api.health();
  assert.equal(url, 'https://api.example.com/api/saude');
});

test('POST serializa o corpo como JSON', async () => {
  let seen;
  const { api } = loadClient({
    fetchImpl: async (url, init) => {
      seen = { url, init };
      return response(201, { token: 'abc' });
    }
  });
  const out = await api.login({ email: 'a@b.com', senha: 'segredo123' });
  assert.equal(out.token, 'abc');
  assert.equal(seen.init.method, 'POST');
  assert.equal(seen.init.headers['Content-Type'], 'application/json');
  assert.equal(seen.init.body, JSON.stringify({ email: 'a@b.com', senha: 'segredo123' }));
  assert.equal(seen.init.headers.Authorization, undefined, 'login não deve enviar token');
});

test('erro HTTP usa a mensagem da API', async () => {
  const { api } = loadClient({
    fetchImpl: async () => response(409, { erro: 'Este e-mail já está cadastrado.' })
  });
  await assert.rejects(api.register({}), (err) => {
    assert.equal(err.status, 409);
    assert.equal(err.msg, 'Este e-mail já está cadastrado.');
    return true;
  });
});

test('429 sem corpo usa mensagem de muitas tentativas', async () => {
  const { api } = loadClient({ fetchImpl: async () => response(429) });
  await assert.rejects(api.login({}), (err) => {
    assert.equal(err.status, 429);
    assert.match(err.msg, /Muitas tentativas/);
    return true;
  });
});

test('401 em rota autenticada limpa o token e avisa a interface', async () => {
  const { api, store, events } = loadClient({
    token: 'expirado',
    fetchImpl: async () => response(401, { erro: 'Sessão expirada.' })
  });
  await assert.rejects(api.me(), (err) => err.status === 401);
  assert.equal(store.has(TOKEN_KEY), false);
  assert.deepEqual(events, ['cotilpath:session-expired']);
});

test('401 no login não dispara o evento de sessão expirada', async () => {
  const { api, events } = loadClient({
    fetchImpl: async () => response(401, { erro: 'E-mail ou senha inválidos.' })
  });
  await assert.rejects(api.login({ email: 'a@b.com', senha: 'x' }));
  assert.deepEqual(events, []);
});

test('falha de rede vira erro amigável', async () => {
  const { api } = loadClient({
    fetchImpl: async () => { throw new TypeError('fetch failed'); }
  });
  await assert.rejects(api.health(), (err) => {
    assert.equal(err.code, 'network');
    assert.equal(err.status, 0);
    assert.match(err.msg, /Não foi possível conectar/);
    return true;
  });
});

test('timeout aborta a requisição', async () => {
  const { api } = loadClient({
    fetchImpl: (url, init) => new Promise((resolve, reject) => {
      init.signal.addEventListener('abort', () => {
        const err = new Error('aborted');
        err.name = 'AbortError';
        reject(err);
      });
    })
  });
  await assert.rejects(api.request('/api/saude', { timeout: 20 }), (err) => {
    assert.equal(err.code, 'timeout');
    assert.equal(err.status, 0);
    return true;
  });
});

test('resposta 200 que não é JSON é rejeitada', async () => {
  const { api } = loadClient({ fetchImpl: async () => new Response('<html>erro</html>', { status: 200 }) });
  await assert.rejects(api.health(), (err) => {
    assert.equal(err.code, 'invalid-json');
    return true;
  });
});

test('getToken/setToken/clearToken controlam a chave pública', () => {
  const { api, store } = loadClient();
  assert.equal(api.getToken(), '');
  api.setToken('abc');
  assert.equal(store.get(TOKEN_KEY), 'abc');
  assert.equal(api.getToken(), 'abc');
  api.clearToken();
  assert.equal(api.getToken(), '');
});

/* ------------------------------------------------------------------ *
 * Build (quando dist/ existir)
 * ------------------------------------------------------------------ */

test('build gera config.js público e CSP restritiva', (t) => {
  const dist = path.join(root, 'dist');
  if (!fs.existsSync(path.join(dist, 'index.html'))) {
    t.skip('dist/ ausente — rode "npm run build" antes dos testes');
    return;
  }
  const config = fs.readFileSync(path.join(dist, 'config.js'), 'utf8');
  assert.match(config, /^\/\*[\s\S]*\*\/\nwindow\.COTILPATH_API = "";|window\.COTILPATH_API = "https?:\/\/[^"]+";/);

  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
  assert.ok(csp, 'CSP não injetada');
  assert.match(csp[1], /default-src 'self'/);
  assert.match(csp[1], /script-src 'self'/);
  assert.equal(/unsafe-eval/.test(csp[1]), false);
  assert.equal(/script-src[^;]*unsafe-inline/.test(csp[1]), false);
});
