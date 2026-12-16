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
  for (const ref of ['css/app.css', 'css/tailwind.css', 'js/api-client.js', 'js/questions.js', 'js/app.js', 'config.js']) {
    assert.ok(html.includes(ref), 'faltou referência a ' + ref);
  }
  assert.ok(html.indexOf('js/questions.js') < html.indexOf('js/app.js'), 'questions.js deve vir antes de app.js');
  assert.ok(!html.includes('cdn.tailwindcss.com'), 'o CDN do Tailwind não deve ser usado');
});

test('index.html usa a tipografia institucional e metadados formais', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.match(html, /family=Montserrat/, 'Montserrat deve ser a fonte do site');
  assert.equal(/Bricolage|Fredoka|Space Grotesk|DM Sans/.test(html), false, 'fontes antigas não devem voltar');
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /<meta name="theme-color" content="#960000">/);
  assert.match(html, /<meta name="description"/);
});

test('front-end público não contém segredos nem acesso direto ao banco', () => {
  const files = [
    'index.html',
    'js/app.js',
    'js/api-client.js',
    'js/questions.js',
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

test('updateProfile envia PATCH em /api/auth/me com o token', async () => {
  let seen;
  const { api } = loadClient({
    token: 'token-perfil',
    fetchImpl: async (url, init) => {
      seen = { url, init };
      return response(200, { usuario: { id: 1, ano: 2 } });
    }
  });
  const out = await api.updateProfile({ nome: 'Ana', vestibular: 'ENEM', curso: 'Direito', ano: 2 });
  assert.equal(out.usuario.ano, 2);
  assert.equal(seen.url, 'https://api.example.com/api/auth/me');
  assert.equal(seen.init.method, 'PATCH');
  assert.equal(seen.init.headers.Authorization, 'Bearer token-perfil');
  assert.equal(seen.init.body, JSON.stringify({ nome: 'Ana', vestibular: 'ENEM', curso: 'Direito', ano: 2 }));
});

/* ------------------------------------------------------------------ *
 * Banco de questões e identidade visual
 * ------------------------------------------------------------------ */

function loadQuestions() {
  const sandbox = {};
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  const source = fs.readFileSync(path.join(root, 'js', 'questions.js'), 'utf8');
  vm.runInContext(source, sandbox, { filename: 'questions.js' });
  return sandbox.COTILPATH_QUESTIONS;
}

test('banco tem 76 questões separadas por ano', () => {
  const questions = loadQuestions();
  assert.ok(Array.isArray(questions), 'COTILPATH_QUESTIONS deve ser uma lista');
  assert.equal(questions.length, 76);
  const byYear = { 1: 0, 2: 0, 3: 0 };
  for (const q of questions) byYear[q.ano] += 1;
  assert.deepEqual(byYear, { 1: 16, 2: 30, 3: 30 });
});

test('cada questão é válida e completa', () => {
  const questions = loadQuestions();
  const ids = new Set();
  const enunciados = new Set();
  for (const q of questions) {
    assert.match(q.id, /^v\d{2}$/, 'id fora do padrão: ' + q.id);
    assert.equal(ids.has(q.id), false, 'id repetido: ' + q.id);
    ids.add(q.id);

    assert.equal(typeof q.materia, 'string');
    assert.ok(q.materia.trim().length >= 3, 'matéria vazia em ' + q.id);
    assert.equal(typeof q.assunto, 'string');
    assert.ok(q.assunto.trim().length >= 2, 'assunto vazio em ' + q.id);

    assert.equal(typeof q.enunciado, 'string');
    assert.ok(q.enunciado.trim().length >= 20, 'enunciado curto em ' + q.id);
    const key = q.enunciado.trim().toLowerCase();
    assert.equal(enunciados.has(key), false, 'enunciado repetido em ' + q.id);
    enunciados.add(key);

    assert.ok(Array.isArray(q.alternativas));
    assert.ok(q.alternativas.length >= 4 && q.alternativas.length <= 5, 'alternativas em ' + q.id);
    for (const alt of q.alternativas) {
      assert.equal(typeof alt, 'string');
      assert.ok(alt.trim().length > 0, 'alternativa vazia em ' + q.id);
    }

    assert.equal(Number.isInteger(q.correta), true, 'correta não inteira em ' + q.id);
    assert.ok(q.correta >= 0 && q.correta < q.alternativas.length, 'correta fora do intervalo em ' + q.id);

    assert.equal(typeof q.explicacao, 'string');
    assert.ok(q.explicacao.trim().length >= 20, 'explicação curta em ' + q.id);
    assert.equal(typeof q.imagem, 'string');
  }
  assert.deepEqual([...new Set(questions.map((q) => q.materia))], ['Matemática'], 'banco deve ser só de Matemática');
});

test('CSS usa o tema formal e só anima a entrada do C', () => {
  const css = fs.readFileSync(path.join(root, 'css', 'app.css'), 'utf8');
  assert.match(css, /--primary:#960000/);
  assert.match(css, /--primary-dark:#6b0f1f/);
  assert.match(css, /--accent:#7ec8e3/);
  assert.match(css, /Montserrat/);

  assert.equal(/gradient\(/.test(css), false, 'sem gradientes');
  const keyframes = [...css.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]);
  assert.deepEqual(keyframes, ['cDraw'], 'só a animação do C deve existir');
  assert.match(css, /#c-intro svg\{[^}]*animation:cDraw/);

  assert.match(css, /body\.pv-running #pv-root\{[^}]*position:fixed/, 'prova deve isolar a tela');
  assert.match(css, /body\.pv-running #fo-fabs,body\.pv-running #fo-panel\{display:none\}/, 'atalhos escondidos durante a prova');
  assert.match(css, /#fo-fabs \.btn\{[^}]*border-radius:50%/, 'atalhos voltam a ser botões redondos');

  for (const antigo of ['#grad-bar', '#toys', '#x-mascot', '.puff', '.feat-box', '.bl-blob', 'toyFloat']) {
    assert.equal(css.includes(antigo), false, 'resíduo visual antigo: ' + antigo);
  }
  assert.equal(/:hover[^{]*\{[^}]*transform:scale/.test(css), false, 'sem hovers com escala');
});

test('app.js implementa tela cheia, aviso de ano e configurações', () => {
  const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
  assert.match(app, /requestFullscreen/);
  assert.match(app, /exitFullscreen/);
  assert.match(app, /fullscreenchange/);
  assert.match(app, /pv-fsov/);
  assert.match(app, /role="alertdialog"/);
  assert.match(app, /window\.pvSetAno/);

  assert.match(app, /q\.ano > studentYear/);
  assert.match(app, /pv-note/);
  assert.match(app, /data-form="profile"/);
  assert.match(app, /CP\.updateProfile/);
  assert.match(app, /data-act="go" data-v="config" role="menuitem">Configurações/);
  assert.match(app, /if \(v === 'config'\)/);
  assert.match(app, /if \(!S\.logged\) v = 'login'/);
  assert.match(app, /else \{ S\.sec = 'config'; v = 'dash'; \}/);
  assert.match(app, /pvIsRunning/);
  assert.match(app, /classList\.toggle\('pv-running'/);
  assert.match(app, /fabN\.textContent = openN \? '✕' : '📝'/, 'Notas volta ao ícone anterior');
  assert.match(app, /fabF\.textContent = openF \? '✕' : '🍅'/, 'Foco volta ao ícone anterior');
  assert.match(app, /c-logo-ring/);
  assert.match(app, /c-logo-dot/);
  assert.match(app, /stroke-width="18"/);
  assert.match(app, /rotate\(49\.5 50 50\)/);
  const dash = app.match(/stroke-dasharray="([^"]+)"/)[1].split(/\s+/).map(Number);
  assert.equal(dash.length, 12, 'anel com 6 segmentos e o vão do C');
  const dashSum = dash.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(dashSum - 2 * Math.PI * 39) < 0.05, 'padrão fecha a circunferência');
  assert.ok(dash[11] > dash[1] * 8, 'abertura do C muito maior que as lacunas');
  assert.match(app, /fill="#ed1c24"/);
  assert.equal(app.includes('c-path'), false, 'animação antiga do C removida');

  for (const antigo of ['Fredoka', 'Bricolage', 'x-mascot', 'grad-bar', 'toys-on', 'confete']) {
    assert.equal(app.includes(antigo), false, 'resíduo antigo em app.js: ' + antigo);
  }
});

test('menu lateral fica só na Área do aluno, sem Área do aluno e Configurações', () => {
  const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'css', 'app.css'), 'utf8');

  const sideNav = app.match(/function sideNav\(\) \{[\s\S]*?\n\}/)[0];
  assert.match(sideNav, /NAV\.map\(\(n\) => `<button data-act="sec"/);
  assert.equal(sideNav.includes('Área do aluno'), false, 'sidebar não deve exibir Área do aluno');
  assert.equal(sideNav.includes('Configurações'), false, 'sidebar não deve exibir Configurações');
  assert.match(sideNav, /S\.sec === n\[0\]/, 'só marca a seção ativa no painel do aluno');

  assert.equal((app.match(/\$\{sideNav\(\)\}/g) || []).length, 1, 'sidebar renderizada uma única vez');
  const dash = app.match(/function dash\(\) \{[\s\S]*?\n\}/)[0];
  assert.match(dash, /\$\{sideNav\(\)\}/, 'sidebar fica dentro da Área do aluno');
  assert.equal(app.includes('app-shell'), false, 'sem sidebar global nas páginas públicas');
  assert.match(app, /\$\('#app'\)\.innerHTML = header\(\) \+ drawer\(\) \+ v \+/, 'home e demais páginas voltam ao layout sem sidebar');
  assert.equal(app.includes('dash-mobile-nav'), false, 'sidebar não é trocada por seletor no celular');
  assert.equal(app.includes('data-act="secpick"'), false);
  assert.match(app, /if \(a === 'sec'\) \{[\s\S]*?if \(!S\.logged\) \{ go\('login'\); return; \}[\s\S]*?S\.view = 'dash'/, 'item lateral abre a seção no painel ou pede login');
  assert.match(app, /else if \(v === 'dash'\) S\.sec = 'plano'/, 'Página de estudos abre o plano do dia');

  const drawer = app.match(/function drawer\(\) \{[\s\S]*?\n\}/)[0];
  assert.match(drawer, /Área do aluno/, 'gaveta com o botão de 3 linhas restaurada');
  assert.match(drawer, /data-s="config"', 'Configurações'/, 'gaveta restaurada com Configurações');

  assert.equal(css.includes('.dash-nav{display:none}'), false, 'sidebar não some em telas menores');
  assert.match(css, /\.dash-nav\{[\s\S]*?display:flex/, 'sidebar visível em telas pequenas');
  assert.match(css, /@media \(min-width:46rem\)\{[\s\S]*?\.dash-body-grid\{grid-template-columns:15\.5rem minmax\(0,1fr\)/, 'sidebar vira coluna lateral na Área do aluno');
});

test('contagem regressiva usa o artigo certo do vestibular', () => {
  const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
  assert.match(app, /const ARTIGO = \{ ENEM: 'o', FUVEST: 'a', UNICAMP: 'a', UNESP: 'a' \}/);
  assert.match(app, /Hoje é o dia \$\{comArtigoDe\(S\.exam\)\}/);
  assert.match(app, /para \$\{comArtigo\(S\.exam\)\}/);
  assert.match(app, /Até \$\{comArtigo\(S\.exam\)\}/);
});

test('home nao tem secao de planos pagos', () => {
  const app = fs.readFileSync(path.join(root, 'js', 'app.js'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'css', 'app.css'), 'utf8');
  for (const antigo of ['x-planos', 'Começar no Pro', 'R$ 29', 'Mais escolhido', 'Valores de exemplo']) {
    assert.equal(app.includes(antigo), false, 'resíduo de planos em app.js: ' + antigo);
  }
  assert.equal(css.includes('.plans'), false);
  assert.equal(css.includes('.plan{'), false);
  assert.equal(css.includes('.price'), false);
  assert.match(app, /O CotilPath é gratuito\?/);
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
