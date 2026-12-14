/* ============================================================================
   CotilPath — cliente HTTP público (front-end)

   Este arquivo NÃO contém segredos. A URL da API vem de config.js
   (window.COTILPATH_API), gerado no build a partir de PUBLIC_API_URL.

   Responsabilidades:
   - centralizar a URL base e os endpoints da API;
   - guardar/ler/limpar o token de sessão no localStorage;
   - aplicar timeout em todas as requisições (AbortController);
   - normalizar erros de rede, timeout, HTTP e resposta inválida;
   - limpar a sessão e avisar a interface quando a API responde 401.

   Contrato de erro: todo erro lançado possui { message, msg, status, code }.
   - status 0  -> falha de rede, timeout ou configuração ausente
   - status 4xx/5xx -> resposta HTTP de erro da API
   ========================================================================= */
(function (global) {
  'use strict';

  var TOKEN_KEY = 'cotilpath.token';
  var DEFAULT_TIMEOUT = 15000;

  var ENDPOINTS = {
    health: '/api/saude',
    register: '/api/auth/register',
    login: '/api/auth/login',
    me: '/api/auth/me'
  };

  function baseUrl() {
    return String((global && global.COTILPATH_API) || '').replace(/\/+$/, '');
  }

  function readToken() {
    try { return global.localStorage.getItem(TOKEN_KEY) || ''; } catch (_) { return ''; }
  }

  function writeToken(token) {
    try {
      if (token) global.localStorage.setItem(TOKEN_KEY, token);
      else global.localStorage.removeItem(TOKEN_KEY);
    } catch (_) { /* localStorage indisponível: sessão apenas em memória */ }
  }

  function makeError(status, message, code) {
    var err = new Error(message);
    err.msg = message;
    err.status = status;
    err.code = code || 'error';
    return err;
  }

  function networkMessage() {
    return 'Não foi possível conectar ao servidor. Confira sua internet e tente de novo.';
  }

  function statusMessage(status) {
    if (status === 429) return 'Muitas tentativas. Aguarde alguns minutos.';
    if (status === 403) return 'Você não tem permissão para esta ação.';
    if (status === 404) return 'Recurso não encontrado no servidor.';
    if (status >= 500) return 'O servidor encontrou um problema. Tente novamente em instantes.';
    return 'Algo deu errado. Tente novamente.';
  }

  function emitSessionExpired() {
    try {
      var evt;
      if (typeof global.CustomEvent === 'function') {
        evt = new global.CustomEvent('cotilpath:session-expired');
      } else if (global.document && global.document.createEvent) {
        evt = global.document.createEvent('Event');
        evt.initEvent('cotilpath:session-expired', true, true);
      }
      if (evt && typeof global.dispatchEvent === 'function') global.dispatchEvent(evt);
    } catch (_) { /* evento é opcional */ }
  }

  function parseBody(text) {
    if (!text) return { data: null, parsed: true };
    try { return { data: JSON.parse(text), parsed: true }; }
    catch (_) { return { data: null, parsed: false }; }
  }

  async function request(path, options) {
    options = options || {};

    var base = baseUrl();
    if (!base) {
      throw makeError(0,
        'O servidor de contas ainda não foi configurado. Defina PUBLIC_API_URL no build (veja o README).',
        'unconfigured');
    }

    var headers = { Accept: 'application/json' };
    if (options.headers) {
      Object.keys(options.headers).forEach(function (k) { headers[k] = options.headers[k]; });
    }

    var body;
    if (options.body !== undefined && options.body !== null) {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(options.body);
    }

    var useAuth = options.auth !== false;
    var token = options.token !== undefined ? options.token : readToken();
    if (useAuth && token) headers.Authorization = 'Bearer ' + token;

    var controller = new AbortController();
    var timedOut = false;
    var timer = setTimeout(function () {
      timedOut = true;
      try { controller.abort(); } catch (_) {}
    }, options.timeout || DEFAULT_TIMEOUT);

    if (options.signal && typeof options.signal.addEventListener === 'function') {
      if (options.signal.aborted) {
        try { controller.abort(); } catch (_) {}
      } else {
        options.signal.addEventListener('abort', function () {
          try { controller.abort(); } catch (_) {}
        });
      }
    }

    var response;
    try {
      response = await global.fetch(base + path, {
        method: options.method || 'GET',
        headers: headers,
        body: body,
        cache: 'no-store',
        credentials: 'omit',
        signal: controller.signal
      });
    } catch (cause) {
      if (timedOut) {
        throw makeError(0, 'O servidor demorou para responder. Tente novamente.', 'timeout');
      }
      if (options.signal && options.signal.aborted) {
        throw makeError(0, 'Requisição cancelada.', 'aborted');
      }
      throw makeError(0, networkMessage(), 'network');
    } finally {
      clearTimeout(timer);
    }

    var text = '';
    try { text = await response.text(); } catch (_) { text = ''; }
    var parsed = parseBody(text);

    if (!response.ok) {
      var message = (parsed.data && (parsed.data.erro || parsed.data.message)) || statusMessage(response.status);
      if (response.status === 401 && useAuth && options.notifySessionExpired !== false) {
        writeToken('');
        emitSessionExpired();
      }
      throw makeError(response.status, message, 'http');
    }

    if (text && !parsed.parsed) {
      throw makeError(response.status, 'Resposta inválida do servidor.', 'invalid-json');
    }

    return parsed.data;
  }

  var api = {
    endpoints: Object.freeze(ENDPOINTS),
    request: request,

    getToken: readToken,
    setToken: writeToken,
    clearToken: function () { writeToken(''); },
    isConfigured: function () { return !!baseUrl(); },

    health: function () { return request(ENDPOINTS.health, { auth: false }); },
    register: function (payload) {
      return request(ENDPOINTS.register, { method: 'POST', body: payload, auth: false, notifySessionExpired: false });
    },
    login: function (payload) {
      return request(ENDPOINTS.login, { method: 'POST', body: payload, auth: false, notifySessionExpired: false });
    },
    me: function () { return request(ENDPOINTS.me); },
    updateProfile: function (payload) {
      return request(ENDPOINTS.me, { method: 'PATCH', body: payload });
    }
  };

  global.CotilPathApi = api;
})(typeof window !== 'undefined' ? window : globalThis);
