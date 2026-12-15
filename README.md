# CotilPath — Front-end público

Site estático do CotilPath: HTML, CSS e JavaScript puro, sem framework e sem
servidor próprio. Toda a persistência de contas acontece na API privada; este
repositório **não contém e não pode conter segredos**.

> Este diretório foi extraído do projeto original preservando a identidade
> visual, os componentes, a navegação e as regras de negócio. O CSS e o
> JavaScript que estavam embutidos em `index.html` foram separados em arquivos
> próprios, e o Tailwind passou a ser compilado localmente (sem CDN).

---

## 1. O que existe aqui

| Item | Descrição |
|---|---|
| `index.html` | Estrutura da aplicação (apenas marcação e referências) |
| `css/app.css` | Tema institucional formal (fonte da verdade visual) |
| `js/app.js` | Lógica da interface (telas, provas, blog, tema etc.) |
| `js/questions.js` | Banco de 76 questões autorais de Matemática separadas por ano |
| `js/api-client.js` | Camada HTTP central: URL base, timeout, erros, token, 401 |
| `config.js` | **Não existe na fonte**: é gerado no build em `dist/config.js` |
| `scripts/build.mjs` | Build para `dist/` + CSP + Tailwind |
| `scripts/serve.mjs` | Servidor estático local para testar `dist/` |
| `src/tailwind.css` | Entrada do Tailwind (`@tailwind base/components/utilities`) |
| `tailwind.config.js` | Varredura de classes em `index.html` e `js/**/*.js` |
| `tests/frontend.test.mjs` | Testes de estrutura e do cliente HTTP |
| `docs/SISTEMA_DE_PROVAS.md` | Documentação original do Sistema de Provas |
| `.github/workflows/deploy-pages.yml` | CI + publicação no GitHub Pages |

### Telas e recursos

Home/marketing, login, cadastro (com ano do ensino médio), dashboard, plano do
dia, Sistema de Provas (90 questões no total: 14 embutidas + 76 autorais,
importação/exportação JSON, cronômetros, histórico, revisão, prova isolada em tela cheia e aviso
quando a questão é de um ano superior), aba Configurações do aluno, vestibulares,
blog (conteúdo fictício), anotações rápidas, modo foco/Pomodoro, tema
claro/escuro e drawer. A única animação de entrada é o traço do “C”.

---

## 2. Requisitos

- Node.js **18 ou superior** (CI usa 22).
- npm 9+.

O site publicado é 100% estático; Node é necessário apenas para desenvolver,
compilar o Tailwind, testar e publicar.

---

## 3. Rodando localmente

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
# o exemplo já aponta para a API publicada; para API local use http://localhost:3000
npm run dev
```

`npm run dev` compila para `dist/` e sobe um servidor em
`http://localhost:4173`. Abra essa URL — não abra `index.html` direto, porque
`dist/config.js` e `dist/css/tailwind.css` são gerados no build.

O build lê o `.env` automaticamente. Sem `PUBLIC_API_URL`, o site abre
normalmente, mas login e cadastro exibem:
“O servidor de contas ainda não foi configurado…”. Isso é intencional. Se essa
mensagem aparecer, confira se o `.env` existe e rode `npm run build` de novo.

### Scripts

| Comando | Função |
|---|---|
| `npm run build` | Gera `dist/` (HTML + CSS + JS + `config.js` + CSP + Tailwind) |
| `npm run dev` | `build` e depois sobe o servidor local |
| `npm run serve` | Serve um `dist/` já existente |
| `npm test` | Executa os testes (`node:test`) |
| `npm run build:css` | Somente o Tailwind (para depuração) |

---

## 4. Variáveis de ambiente

| Variável | Onde é usada | Obrigatória | Secreta |
|---|---|---|---|
| `PUBLIC_API_URL` | `scripts/build.mjs` → `dist/config.js` | Não (sem ela, login fica desativado) | **Não** |

Regras:

- produção exige `https://`;
- `http://localhost:porta` é aceito para desenvolvimento;
- sem barra no final;
- nunca coloque senha de banco, `JWT_SECRET` ou chave privada aqui.

---

## 5. Como o front-end fala com a API

Fluxo:

```text
Navegador
  └── js/api-client.js
        ├── window.COTILPATH_API (dist/config.js)
        ├── timeout de 15s (AbortController)
        ├── Authorization: Bearer <token>
        ├── erros normalizados { status, msg, code }
        └── 401 → limpa token + evento cotilpath:session-expired
```

Endpoints usados (todos no back-end privado):

| Método | Rota | Uso |
|---|---|---|
| `GET` | `/api/saude` | Verificação de disponibilidade |
| `POST` | `/api/auth/register` | Cadastro |
| `POST` | `/api/auth/login` | Login |
| `GET` | `/api/auth/me` | Restaurar sessão |
| `PATCH` | `/api/auth/me` | Salvar nome, vestibular, curso e ano em Configurações |

O logout é local: o token é removido do navegador. Como JWT é *stateless*, o
token antigo continua válido até expirar (7 dias) — limitação documentada.

O token fica em `localStorage` na chave `cotilpath.token`. Essa escolha mantém
a compatibilidade com o projeto original; a limitação (exposição a XSS) está
documentada nos guias. Nenhuma credencial de banco passa pelo navegador.

### Dados que continuam no navegador

Questões próprias, histórico de provas, respostas, anotações, preferências e
o ano usado para os avisos ficam no `localStorage` (por usuário, com chaves
`cotilpath.provas.u<id>.*` e `cotilpath:notas.u<id>`). O ano também é gravado no
MySQL pelo `PATCH /api/auth/me`. A anotação antiga `cotilpath:notas` é migrada
automaticamente para o usuário logado na primeira leitura.

---

## 6. Build e Content-Security-Policy

`npm run build`:

1. valida `PUBLIC_API_URL`;
2. copia `index.html`, `css/` e `js/` para `dist/`;
3. grava `dist/config.js` com a URL pública;
4. injeta a CSP no HTML final;
5. compila o Tailwind para `dist/css/tailwind.css`.

CSP gerada (resumo): `default-src 'self'`, `script-src 'self'`,
`object-src 'none'`, `img-src 'self' data:`,
`style-src 'self' 'unsafe-inline' https://fonts.googleapis.com`,
`font-src 'self' https://fonts.gstatic.com` e `connect-src 'self' <API>`.

Observações:

- `style-src 'unsafe-inline'` é necessário porque a interface usa atributos
  `style` (posicionamento de SVGs, barras de progresso e animações).
- Não há `eval`, `new Function` nem script inline.
- O GitHub Pages não permite cabeçalhos HTTP personalizados; por isso a CSP vai
  como `<meta>`. Se um dia o site for para um host com headers configuráveis,
  prefira enviar a CSP como header.

---

## 7. Publicando no GitHub Pages

1. Crie o repositório **público** e envie o conteúdo deste diretório.
2. Em **Settings → Pages**, escolha **GitHub Actions** como source.
3. Em **Settings → Secrets and variables → Actions → Variables**, crie
   `PUBLIC_API_URL` com a URL https da API na Vercel.
4. Faça push na branch `main`.

O workflow `.github/workflows/deploy-pages.yml` instala dependências, roda o
build, executa os testes e publica `dist/`.

> Passo a passo completo, incluindo CORS e verificação: veja
> `03_GUIA_DEPLOY_E_CONEXAO/02_PUBLICAR_FRONTEND_NO_GITHUB.md`.

---

## 8. Segurança deste repositório

- Não há `.env` versionado (apenas `.env.example`).
- Não há senha, string de conexão MySQL, `JWT_SECRET` ou chave privada.
- O navegador nunca acessa o MySQL: só a API privada acessa.
- Toda saída dinâmica usa escape (`esc`, `escH`, `br`, `blEsc`).
- `npm test` inclui uma verificação que falha se padrões de segredo aparecerem.
- A URL da API é pública por natureza — não é segredo.

---

## 9. Limitações conhecidas (preservadas de propósito)

- Datas de prova em `EXAMS` são **exemplos**; ajuste antes de divulgar.
- Estatísticas e depoimentos da home são ilustrativos.
- O blog e o dashboard de simulação existem no código, mas dependem de
  `S.sim`, que a interface atual não ativa (comportamento original mantido).
- Metas, simulados, raio-X, redação e leituras seguem marcados como “Em breve”.
- Não há verificação de e-mail nem recuperação de senha.
- O projeto não possui licença definida (`private: true`). Defina uma antes de
  tornar o repositório público, se desejar permitir reutilização.

---

## 10. Testes

```bash
npm test
```

Cobrem: ausência de script/CSS inline, referências do build, ausência de
padrões de segredo, normalização de URL, envio de token, tratamento de 401,
timeout, falha de rede, JSON inválido, a CSP gerada, a estrutura das 76
questões (16/30/30 por ano), o tema formal sem gradientes e o `PATCH` de perfil.
