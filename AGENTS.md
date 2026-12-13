# AGENTS.md — front-end público

Instruções para agentes de IA e pessoas que forem manter este diretório.

## Contexto

- Este é o front-end **público** do CotilPath (site estático).
- O back-end fica em `02_BACKEND_VERCEL_PRIVADO/` e é o único que fala com o MySQL.
- Guias operacionais ficam em `03_GUIA_DEPLOY_E_CONEXAO/`.

## Regras invioláveis

1. **Nunca** adicione segredos: `.env` real, senha de banco, `JWT_SECRET`,
   chaves privadas, tokens da Vercel ou strings `mysql://`.
2. **Nunca** coloque SQL, credenciais ou regra de autorização de servidor aqui.
3. **Não** altere cores, fontes, layout, componentes ou fluxo de navegação sem
   autorização explícita. A identidade visual é parte do produto.
4. **Não** remova funcionalidades existentes, inclusive o blog e o dashboard de
   simulação (hoje inacessíveis por `S.sim=false`).
5. **Não** reintroduza o CDN do Tailwind: o CSS é compilado por
   `npm run build`.
6. **Não** adicione script inline nem handler `on*=` no HTML (a CSP bloqueia).
7. Endpoints novos devem ser adicionados em `js/api-client.js`, não espalhados.

## Estrutura

- `index.html` — somente marcação e referências externas.
- `css/app.css` — CSS original da aplicação (fonte da verdade visual).
- `js/app.js` — lógica da interface. Estilos inline em atributos `style` são
  intencionais (animações e SVGs).
- `js/api-client.js` — toda a comunicação HTTP.
- `scripts/build.mjs` — build + CSP + `config.js` + Tailwind.
- `dist/` — gerado, ignorado pelo Git. Nunca edite à mão.

## Fluxo de trabalho

```bash
npm install
npm run build
npm test
npm run dev
```

Antes de concluir uma alteração:

- `npm test` deve passar;
- compare a página com a versão anterior em larguras ~420, 760 e 1000 px;
- verifique o console do navegador (deve ficar sem erros);
- confirme que nenhum segredo entrou em arquivo versionado.

## Variáveis

- `PUBLIC_API_URL` é pública e só é usada no build.
- `.env` local é ignorado. `.env.example` documenta apenas variáveis reais.

## Convenções de código

- JavaScript no navegador, sem build de módulos: IIFEs e funções globais.
- Português nos textos da interface e nas mensagens de erro.
- Escape sempre conteúdo dinâmico (`esc`, `escH`, `br`, `blEsc`).
- Preserve as chaves de `localStorage` existentes; migrações devem copiar,
  nunca apagar dados do usuário.
