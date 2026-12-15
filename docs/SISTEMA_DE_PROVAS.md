# Sistema de Provas (roadmap, item 1: sistema de provas básico)

Seção nova do painel do aluno: **Sistema de Provas** (menu lateral, logo abaixo de "Exercícios / Banco de Questões").
Tudo está no `index.html` (CSS no fim do `<style>`, código JavaScript logo depois do handler de `submit`, no bloco "Sistema de Provas").

## O que existe nesta versão
Do fluxograma (PDF):
- Questão aparece, só de alternativas (A a E).
- Aluno escolhe a alternativa e o **tempo é medido por questão** (e o total).
- Sistema valida: **certo ou errado**, mostrando a correta.
- Decisão pendente do PDF resolvida na reunião: **o aluno escolhe** quando ver o resultado, depois de cada questão ou só no fim.
  Padrão: "Lista de exercícios" mostra a cada questão; "Prova" mostra só no fim. Dá para trocar nas duas.

Da reunião de 04/12:
- Aviso de nível: o aluno informa o ano (1º, 2º ou 3º) e, se a questão for de um ano à frente, aparece
  "Esta questão é de nível do Xº ano. Se você não acertar, tudo bem."
- Respostas dadas dentro do sistema (não em PDF), para poder corrigir e medir o tempo.
- Molde de questão: enunciado, alternativas, alternativa correta e explicação (feedback), com formulário, importação e exportação em JSON.
- Imagem opcional na questão (campo `imagem`).
- Resultado com acertos, erros, em branco, tempo total, tempo médio, revisão questão por questão e "refazer as que errei".

Fica para o **item 5** (banco de dados): dificuldade, incidência do conteúdo, videoaula de feedback e o banco grande de questões.
Os campos `assunto` e `ano` já existem em cada questão para esse item.

## Formato de questão (JSON)
```json
[{
  "materia": "Matemática",
  "assunto": "Probabilidade",
  "ano": 2,
  "enunciado": "Texto da questão.",
  "imagem": "",
  "alternativas": ["A", "B", "C", "D"],
  "correta": "B",
  "explicacao": "Por que a B está certa."
}]
```
`correta` é a letra (ou o índice a partir de 0). De 2 a 5 alternativas. `ano` e `imagem` são opcionais.
Também há o botão "Baixar modelo JSON" dentro do sistema.

## Dados no navegador (localStorage)
`cotilpath.provas.cfg` (preferências), `cotilpath.provas.custom` (questões adicionadas) e `cotilpath.provas.hist` (últimos 30 resultados, com acerto e tempo por questão, base para o item 2).

## Observações
- O banco do front tem 90 questões, todas de Matemática: 14 embutidas em `app.js` e
  76 autorais em `js/questions.js` (16 do 1º ano, 30 do 2º e 30 do 3º).
- O cronômetro pausa quando a aba fica oculta, quando o aluno sai da seção e durante as janelas de confirmação.
- Atalhos: teclas A a E escolhem; Enter confirma/avança (modo "cada questão"); setas mudam de questão (modo "no fim").
- A prova é isolada na tela inteira assim que começa: cabeçalho, menu de seções e
  atalhos flutuantes ficam ocultos, mesmo quando o navegador nega a API de tela
  cheia. Sair com `Esc` mostra um aviso e pausa o cronômetro até o aluno voltar;
  o isolamento só termina ao finalizar ou sair da prova.
- Quando a questão é de um ano à frente do ano informado pelo aluno, aparece um
  aviso acima do enunciado. O ano é salvo em Configurações e no MySQL.

## Contas de alunos (cadastro e login)
O botão "Simular" foi removido. Cadastro e login agora usam uma API própria ligada ao MySQL, no diretório
`02_BACKEND_VERCEL_PRIVADO/` (veja o README de lá). O endereço público da API é definido no build do front-end pela
variável `PUBLIC_API_URL` e gravado em `dist/config.js` (veja `README.md`).
Os dados do Sistema de Provas ficam separados por conta no navegador (`cotilpath.provas.u<id>.*`).
