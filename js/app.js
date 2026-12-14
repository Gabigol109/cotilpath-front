/* ============================================================================
   CotilPath — interface pública
   ----------------------------------------------------------------------------
   Organização deste arquivo:
   1. estado e textos da interface;
   2. cabeçalho, páginas públicas e autenticação;
   3. área do aluno (plano, banco, provas, configurações);
   4. sistema de provas (localStorage por usuário);
   5. blog de exercícios (conteúdo fictício de apresentação);
   6. anotações e modo foco;
   7. inicialização da sessão.

   Regras:
   - nada de segredos: o navegador fala apenas com a API privada;
   - nenhum handler inline (a CSP bloqueia);
   - todo conteúdo dinâmico passa por esc().
   ========================================================================= */
const EXAMS = { ENEM: '2026-11-08', FUVEST: '2026-11-01', UNICAMP: '2027-10-24', UNESP: '2027-11-14' }; // datas de exemplo: ajuste
const COURSES = ['Administração', 'Arquitetura', 'Ciência da Computação', 'Desenvolvimento de Sistemas', 'Direito', 'Engenharia Civil', 'Engenharia de Computação', 'Medicina', 'Psicologia', 'Outro'];

const S = {
  sim: false, drawer: false, prof: null, D: null, ans: {}, course: '', logged: false,
  view: 'home', menu: false, feat: 0, sec: 'plano', exam: 'ENEM', setMsg: null,
  simHours: 3,
  tasks: [
    { t: 'Revisar funções do 2º grau', d: true },
    { t: 'Resolver 10 questões de Ecologia', d: true },
    { t: 'Treinar proposta de intervenção', d: false }
  ]
};

const FEATS = [
  { n: 'Plano diário', s: 'Uma rotina possível de cumprir.', d: 'Poucas tarefas por dia, escolhidas para manter a constância sem sobrecarregar. O que você domina sai do plano; o que ainda pesa volta.' },
  { n: 'Banco de questões', s: '90 questões autorais por matéria e ano.', d: 'Questões de vestibular organizadas por matéria e pelo ano em que o conteúdo costuma ser estudado, com explicação da resposta.' },
  { n: 'Sistema de provas', s: 'Treino cronometrado e transparente.', d: 'Monte listas ou provas, escolha quando ver o resultado e acompanhe o tempo por questão. Ao final, revise cada erro com calma.' },
  { n: 'Configurações do aluno', s: 'Seus dados no lugar certo.', d: 'Informe o ano do ensino médio, o vestibular e o curso desejado. O sistema avisa quando uma questão for de um ano à frente do seu.' }
];

const SECS = {
  plano: ['Plano do dia', 'Suas tarefas de hoje e seu desempenho.'],
  banco: ['Exercícios e banco de questões', 'Filtre por matéria, tema e vestibular. Em breve.'],
  provas: ['Sistema de provas', 'Responda questões de alternativas, veja se acertou e confira o tempo que levou em cada uma.'],
  metas: ['Metas e cronograma diário', 'Defina metas semanais e veja o cronograma completo. Em breve.'],
  simulados: ['Simulados TRI', 'Provas com correção por Teoria de Resposta ao Item. Em breve.'],
  raiox: ['Diagnóstico e desempenho', 'Raio-X por matéria, com os pontos que mais rendem estudo. Em breve.'],
  redacao: ['Redação', 'Envie seu texto e receba a correção por competências. Em breve.'],
  leituras: ['Leituras obrigatórias', 'Análises e questões inéditas sobre as obras. Em breve.'],
  config: ['Configurações', 'Informações da conta e preferências do aluno.']
};

const NAV = [
  ['plano', 'Plano do dia'],
  ['banco', 'Exercícios / Banco de Questões'],
  ['provas', 'Sistema de Provas'],
  ['metas', 'Metas e Cronograma Diário'],
  ['simulados', 'Simulados TRI'],
  ['raiox', 'Diagnóstico e Desempenho'],
  ['redacao', 'Redação'],
  ['leituras', 'Leituras Obrigatórias']
];

const SUBJ = [['Matemática', 62], ['Linguagens', 78], ['Humanas', 70], ['Natureza', 55], ['Redação', 66]];

const days = (e) => {
  const t = new Date(), hj = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  let [y, m, d] = EXAMS[e].split('-').map(Number), x = new Date(y, m - 1, d);
  while (x < hj) x = new Date(++y, m - 1, d);
  return Math.round((x - hj) / 864e5);
};
const cd = () => {
  const n = days(S.exam);
  return n === 0 ? `Hoje é o dia do ${S.exam}` : `Faltam ${n} dia${n === 1 ? '' : 's'} para o ${S.exam}`;
};

const escH = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s) => document.querySelector(s);

/* ============================ Cabeçalho ============================ */
function header() {
  const right = S.logged
    ? `<div class="menu-wrap"><button data-act="menu" aria-label="Menu do perfil" aria-expanded="${S.menu}" class="btn btn-g btn-icon">${escH((S.user && S.user.nome ? S.user.nome.trim()[0] : 'A')).toUpperCase()}</button>
      ${S.menu ? `<div class="menu-pop card" role="menu">
        <p class="menu-name">${escH(S.user && S.user.nome ? S.user.nome : 'Aluno')}<small>${escH(S.user && S.user.email ? S.user.email : '')}</small></p>
        <button data-act="go" data-v="dash" role="menuitem">Página de estudos</button>
        <button data-act="sec" data-s="config" role="menuitem">Configurações</button>
        ${S.sim ? `<button data-act="go" data-v="vest" role="menuitem">Vestibulares</button><button data-act="go" data-v="blog" role="menuitem">Blog</button>` : ''}
        <button data-act="logout" role="menuitem">Sair</button>
      </div>` : ''}</div>`
    : `<button data-act="go" data-v="login" class="btn btn-g">Entrar</button><button data-act="go" data-v="signup" class="btn btn-p">Inscreva-se</button>`;

  return `<header class="hdr">
    <div class="hdr-strip"><div class="wrap"><span>COTIL · UNICAMP</span><span class="hdr-strip-note">Plataforma de estudos</span></div></div>
    <div class="hdr-main wrap">
      <button data-act="drawer" class="ham" aria-label="Abrir menu" aria-expanded="${S.drawer}"><i></i><i></i><i></i></button>
      <button data-act="go" data-v="home" class="brand" aria-label="CotilPath — página inicial"><span class="brand-mark" aria-hidden="true">C</span><span class="brand-name">Cotil<b>Path</b></span></button>
      <nav class="hdr-nav" aria-label="Principal">
        <button data-act="go" data-v="vest">Vestibulares</button>
        ${S.logged ? `<button data-act="go" data-v="dash">Área do aluno</button>` : ''}
        ${S.sim ? `<button data-act="go" data-v="blog">Blog</button>` : ''}
      </nav>
      <div class="hdr-actions">
        <button data-act="theme" class="btn btn-g btn-icon" aria-label="Alternar tema claro e escuro" title="Alternar tema">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" stroke="none"/></svg>
        </button>
        ${right}
      </div>
    </div>
  </header>`;
}

/* ============================ Página inicial ============================ */
function home() {
  const f = FEATS[S.feat];
  const go = S.logged ? 'dash' : 'signup';
  return `<main class="home">
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">${cd()}</p>
          <h1>Estude o que cai.<br>Com um método claro.</h1>
          <p class="lead">O CotilPath organiza o estudo para o vestibular em um plano diário possível de cumprir, com banco de questões por matéria e ano, provas cronometradas e acompanhamento de desempenho.</p>
          <div class="hero-actions">
            <button data-act="go" data-v="${go}" class="btn btn-p btn-lg">Começar agora</button>
            <button data-act="go" data-v="vest" class="btn btn-g btn-lg">Ver vestibulares</button>
          </div>
          <p class="hero-note">Acesso gratuito para alunos do COTIL. Nenhum dado de cartão é solicitado.</p>
        </div>
        <aside class="hero-card card" aria-label="Resumo da plataforma">
          <h2>O que você encontra</h2>
          <ul class="check-list">
            <li>Plano diário com poucas tarefas</li>
            <li>90 questões autorais por matéria e ano</li>
            <li>Provas em tela cheia, com cronômetro</li>
            <li>Histórico de resultados no aparelho</li>
            <li>Aviso quando a questão é de um ano à frente</li>
          </ul>
          <div class="hero-foot"><span>4 vestibulares</span><span>ENEM · FUVEST · UNICAMP · UNESP</span></div>
        </aside>
      </div>
    </section>

    <section class="strip">
      <div class="wrap stats">
        ${[['90', 'questões no banco'], ['4', 'vestibulares cobertos'], ['3', 'anos do ensino médio'], ['100%', 'gratuito para o aluno']].map((x) => `<div class="stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}
      </div>
    </section>

    <section class="sec wrap" id="x-exams">
      <p class="kicker">Contagem regressiva</p>
      <h2 class="sec-title">Qual é a sua prova?</h2>
      <div class="cd-grid">
        ${Object.keys(EXAMS).map((k) => `<div class="cd-card card"><span class="cd-name">${k}</span><b>${days(k)}</b><span class="cd-unit">dias</span></div>`).join('')}
      </div>
      <p class="fine">Datas de exemplo. Confirme sempre no edital oficial.</p>
    </section>

    <section class="sec wrap" id="x-how">
      <p class="kicker">Como funciona</p>
      <h2 class="sec-title">Três passos entre você e a prova</h2>
      <div class="steps">
        ${[['Faça o diagnóstico', 'Resolva questões e descubra em quais temas você mais erra.'], ['Siga o plano do dia', 'Poucas tarefas, escolhidas pelo que mais cai e pelo que você ainda não domina.'], ['Evolua a cada simulado', 'A nota atualiza a rota: o que você domina sai, o que pesa volta.']].map((s, i) => `<article class="card step"><span class="step-n">${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></article>`).join('')}
      </div>
    </section>

    <section class="sec wrap" id="x-rotina">
      <div class="card sim">
        <div>
          <p class="kicker">Simulador de rotina</p>
          <h2 class="sec-title">Quanto você estuda até a prova?</h2>
          <label class="sim-label" for="sim-h">Horas de estudo por dia: <b id="sim-hv">${S.simHours}</b> h</label>
          <input id="sim-h" type="range" min="1" max="8" value="${S.simHours}" data-sim="h">
          <p class="sim-out" id="sim-out">${calcText()}</p>
        </div>
        <div class="sim-side">
          <p>O CotilPath distribui esse tempo entre os temas que mais rendem em cada vestibular.</p>
          <button data-act="go" data-v="${go}" class="btn btn-p">Montar minha rotina</button>
        </div>
      </div>
    </section>

    <section class="sec wrap" id="x-feat">
      <p class="kicker">Recursos</p>
      <h2 class="sec-title">O que muda no seu estudo</h2>
      <div class="feat-split">
        <div class="feat-tabs" role="tablist" aria-label="Recursos">
          ${FEATS.map((x, i) => `<button role="tab" aria-selected="${i === S.feat}" data-act="feat" data-i="${i}" class="tab ${i === S.feat ? 'on' : ''}"><strong>${x.n}</strong><span class="muted">${x.s}</span></button>`).join('')}
        </div>
        <div class="card feat-panel" role="tabpanel"><h3>${f.n}</h3><p>${f.d}</p></div>
      </div>
    </section>

    <section class="sec wrap">
      <div class="two-col">
        <div class="card panel problem"><h3>O problema</h3><ul><li>Apostilas intermináveis, com todos os temas no mesmo peso.</li><li>Estudo sem saber onde você realmente erra.</li><li>Provas longas sem treino de tempo.</li></ul></div>
        <div class="card panel solution"><h3>A solução</h3><ul><li>Uma rota guiada por dados, com poucas tarefas por dia.</li><li>Foco no que mais cai e revisão do que pesa.</li><li>Treino cronometrado com correção e explicação.</li></ul></div>
      </div>
    </section>

    <section class="sec wrap">
      <p class="kicker">Depoimentos</p>
      <h2 class="sec-title">Quem já estuda assim</h2>
      <div class="quote-grid">
        ${[['Antes eu abria a apostila e não sabia por onde ir. Hoje abro o plano do dia e começo.', 'Marina', 'Medicina, USP'], ['O raio-X mostrou que eu errava porcentagem. Em duas semanas virou meu ponto forte.', 'Rafael', 'Eng. de Computação'], ['Os simulados me ensinaram a não perder questão fácil. Minha nota subiu.', 'Camila', 'Direito, Unicamp']].map((q) => `<figure class="card quote"><blockquote>“${q[0]}”</blockquote><figcaption><b>${q[1]}</b> · ${q[2]}</figcaption></figure>`).join('')}
      </div>
      <p class="fine">Depoimentos de exemplo, usados apenas na apresentação do projeto.</p>
    </section>

    <section class="sec wrap" id="x-planos">
      <p class="kicker">Planos</p>
      <h2 class="sec-title">Comece de graça, evolua quando quiser</h2>
      <div class="plans">
        ${[['Gratuito', 'R$ 0', ['Plano do dia', 'Banco de questões', 'Modo foco e anotações'], 0], ['Pro', 'R$ 29', ['Tudo do Gratuito', 'Simulados ilimitados', 'Correção de redação', 'Raio-X completo'], 1], ['Turma', 'Sob consulta', ['Tudo do Pro', 'Painel para professores', 'Relatórios por aluno'], 0]].map((p) => `<article class="card plan ${p[3] ? 'hot' : ''}">${p[3] ? '<span class="tag">Mais escolhido</span>' : ''}<h3>${p[0]}</h3><p class="price">${p[1]}${p[1] === 'R$ 29' ? '<small>/mês</small>' : ''}</p><ul>${p[2].map((i) => `<li>${i}</li>`).join('')}</ul><button data-act="go" data-v="${go}" class="btn ${p[3] ? 'btn-p' : 'btn-g'}">${p[3] ? 'Começar no Pro' : 'Começar agora'}</button></article>`).join('')}
      </div>
      <p class="fine">Valores de exemplo (simulação).</p>
    </section>

    <section class="sec wrap" id="x-faq">
      <p class="kicker">Perguntas frequentes</p>
      <h2 class="sec-title">Antes de começar</h2>
      <div class="faq">
        ${[['Preciso pagar para começar?', 'Não. O plano gratuito inclui o plano do dia, o banco de questões e o modo foco.'], ['Para quais vestibulares serve?', 'ENEM, FUVEST, UNICAMP e UNESP. Você escolhe a prova e o curso ao criar a conta.'], ['Como o plano do dia é montado?', 'Pelo seu diagnóstico e pelos temas que mais caem. A cada simulado a rota se ajusta.'], ['Funciona no celular?', 'Sim. A plataforma se adapta a qualquer tela e tem tema claro e escuro.']].map((f) => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}
      </div>
    </section>

    <section class="wrap">
      <div class="cta"><h2>Cada dia sem rota é um dia a menos até a prova</h2><p>${cd()}. Crie sua conta e receba o plano de hoje.</p><button data-act="go" data-v="${go}" class="btn btn-w btn-lg">Começar agora</button></div>
    </section>
  </main>`;
}

function calcText() {
  const d = days(S.exam), t = d * S.simHours;
  return `Até o ${S.exam}: <b>${t.toLocaleString('pt-BR')} h</b> de estudo, cerca de <b>${(t * 7).toLocaleString('pt-BR')}</b> questões em <b>${Math.max(1, Math.round(d / 7))}</b> semanas.`;
}

/* ============================ Rodapé ============================ */
function footer() {
  return `<footer class="ftr"><div class="wrap ftr-grid">
    <div><div class="brand brand-ftr"><span class="brand-mark" aria-hidden="true">C</span><span class="brand-name">Cotil<b>Path</b></span></div>
      <p class="muted">Plataforma de estudos para o vestibular, desenvolvida como projeto do COTIL/UNICAMP.</p></div>
    <div><h4>Navegação</h4><button data-act="go" data-v="home">Início</button><button data-act="go" data-v="vest">Vestibulares</button><button data-act="go" data-v="login">Entrar</button></div>
    <div><h4>Colaboradores</h4><p class="muted">Felipe Mendes, Lucas Tupynamba, Rafaela dos Santos, Gabriel Baz e Murilo França.</p></div>
  </div><div class="wrap ftr-base"><span>© ${new Date().getFullYear()} CotilPath</span><span>Conteúdo de apresentação.</span></div></footer>`;
}

/* ============================ Autenticação ============================ */
function auth(signup) {
  const cursoAtual = S.user && S.user.curso ? S.user.curso : '';
  const cursos = COURSES.includes(cursoAtual) || !cursoAtual ? COURSES : [cursoAtual].concat(COURSES);
  return `<main class="auth-wrap"><div class="card auth-card">
    <p class="kick">CotilPath</p>
    <h1>${signup ? 'Crie sua conta' : 'Entrar na CotilPath'}</h1>
    <p class="muted">${signup ? 'Leva menos de um minuto. Depois você completa seus dados.' : 'Acesse o plano do dia, as provas e suas configurações.'}</p>
    <form data-form="${signup ? 'signup' : 'login'}" novalidate>
      ${signup ? `<label>Nome completo<input required name="nome" minlength="2" maxlength="80" class="inp" autocomplete="name"></label>` : ''}
      <label>E-mail<input required type="email" name="email" maxlength="190" class="inp" autocomplete="${signup ? 'email' : 'username'}"></label>
      <label>Senha<input required type="password" name="senha" ${signup ? 'minlength="8"' : ''} maxlength="128" class="inp" autocomplete="${signup ? 'new-password' : 'current-password'}">${signup ? '<span class="hint">Mínimo de 8 caracteres.</span>' : ''}</label>
      ${signup ? `<label>Vestibular alvo<select name="exam" class="inp">${Object.keys(EXAMS).map((e) => `<option>${e}</option>`).join('')}</select></label>
      <label>Curso desejado<select name="course" required class="inp"><option value="" disabled selected>Escolha um curso</option>${cursos.map((c) => `<option>${c}</option>`).join('')}</select></label>
      <label>Ano do ensino médio<select name="ano" class="inp"><option value="0">Prefiro informar depois</option><option value="1">1º ano</option><option value="2">2º ano</option><option value="3">3º ano</option></select></label>` : `<button type="button" data-act="forgot" class="link-btn">Esqueci a senha</button>`}
      <p id="msg" class="form-msg" role="alert"></p>
      <button type="submit" class="btn btn-p btn-block">${signup ? 'Criar conta' : 'Entrar'}</button>
    </form>
    <p class="auth-alt">${signup ? 'Já tem conta?' : 'Ainda não tem conta?'} <button data-act="go" data-v="${signup ? 'login' : 'signup'}" class="link-btn">${signup ? 'Entrar' : 'Inscreva-se'}</button></p>
  </div></main>`;
}

/* ============================ Vestibulares ============================ */
const VEST = [
  { n: 'ENEM', s: 'Prova nacional, porta de entrada para SiSU, ProUni e FIES', d: 'Uma única nota abre portas em universidades de todo o país. As questões são contextualizadas e interdisciplinares.', f: '180 questões objetivas em dois dias (45 por área) e redação com nota de 0 a 1000.', m: ['Resolva provas anteriores por área para entender o estilo de cada uma.', 'Priorize os temas que mais caem e domine o básico: na TRI, errar questão fácil custa caro.', 'Treine a redação nas 5 competências, com proposta de intervenção completa.', 'Faça simulados cronometrados para ganhar resistência.'] },
  { n: 'FUVEST', s: 'Vestibular da USP', d: 'Alta concorrência, cobrança de conhecimento aprofundado e leituras obrigatórias.', f: '1ª fase objetiva de conhecimentos gerais; 2ª fase discursiva, com Língua Portuguesa, redação e provas específicas.', m: ['Domine a base de todas as matérias na 1ª fase.', 'Leia as obras obrigatórias e treine questões sobre elas.', 'Pratique respostas escritas com justificativa clara.', 'Aprofunde as matérias específicas do seu curso.'] },
  { n: 'UNICAMP', s: 'Vestibular da Unicamp', d: 'Questões interdisciplinares que pedem interpretação e raciocínio. Valoriza texto e repertório.', f: '1ª fase objetiva e 2ª fase discursiva, com redação em gêneros variados.', m: ['Treine leitura atenta de enunciados longos, gráficos e tabelas.', 'Resolva questões que juntam duas ou mais disciplinas.', 'Pratique redação em gêneros variados.', 'Leia as obras obrigatórias e revise a cada simulado.'] },
  { n: 'UNESP', s: 'Vestibular da Unesp', d: 'Campi em várias cidades do estado de São Paulo, com boa cobertura de conteúdo.', f: '1ª fase objetiva; 2ª fase com Língua Portuguesa, redação e conhecimentos específicos.', m: ['Cubra o conteúdo de forma ampla na 1ª fase.', 'Dê atenção à interpretação de texto e à Língua Portuguesa.', 'Leia as obras indicadas e pratique resumos.', 'Revise com questões discursivas da área do seu curso.'] }
];

function vest() {
  const go = S.logged ? 'dash' : 'signup';
  return `<main class="page wrap">
    <p class="kicker">Vestibulares</p>
    <h1 class="page-title">Cada vestibular pede um jeito de estudar</h1>
    <p class="lead">O que diferencia cada prova e como montar a sua rota para ela.</p>
    <div class="vest-grid">
      ${VEST.map((x) => `<article class="card vest-card"><div class="vest-head"><h2>${x.n}</h2><span class="days">${days(x.n)} dias</span></div><p class="muted">${x.s}</p>
        <h3>O diferencial</h3><p>${x.d}</p><h3>Formato da prova</h3><p>${x.f}</p><h3>Como estudar</h3><ul>${x.m.map((i) => `<li>${i}</li>`).join('')}</ul></article>`).join('')}
    </div>
    <p class="fine">Os formatos podem mudar a cada edição. Confirme sempre no edital oficial.</p>
    <button data-act="go" data-v="${go}" class="btn btn-p btn-lg">Começar agora</button>
  </main>`;
}

/* ============================ Área do aluno ============================ */
function navItems() {
  return S.logged ? NAV.concat([['config', 'Configurações']]) : NAV;
}

function dash() {
  const D = S.D, TK = D ? D.tasks : S.tasks, done = TK.filter((t) => t.d).length, pct = Math.round(done / TK.length * 100);
  const body = S.sec === 'plano'
    ? `<div class="dash-grid-2">
        <div class="card panel-pad"><div class="panel-head"><h2>Plano do dia</h2><span class="muted">${done} de ${TK.length} tarefas</span></div>
          <div class="bar"><i style="width:${pct}%"></i></div>
          <ul class="task-list">${TK.map((t, i) => `<li><button data-act="task" data-i="${i}" class="task ${t.d ? 'done' : ''}"><span class="chk ${t.d ? 'on' : ''}" aria-hidden="true">${t.d ? '✓' : ''}</span><span>${t.t}</span></button></li>`).join('')}</ul>
        </div>
        <div class="card panel-pad"><h2>Desempenho</h2>${radar(D && D.sub)}</div>
        ${D ? extra(D) : ''}
      </div>`
    : S.sec === 'provas' ? pvView()
      : S.sec === 'config' ? settingsView()
        : D ? other(D)
          : `<div class="card panel-pad empty-sec"><h2>${SECS[S.sec][0]}</h2><p class="muted">${SECS[S.sec][1]}</p><button data-act="sec" data-s="plano" class="btn btn-g">Voltar ao plano do dia</button></div>`;

  return `<main class="dash">
    <div class="wrap">
      <div class="card dash-top"><strong>${cd()}</strong><span class="muted">${D ? `${PROF.find((p) => p.k === D.k).c} · ${D.streak} dias seguidos` : `Olá${S.user ? ', ' + escH(String(S.user.nome).split(' ')[0]) : ''}. Vamos ao plano de hoje${S.course ? ' · ' + escH(S.course) : ''}.`}</span></div>
      <div class="dash-body-grid">
        <div class="dash-mobile-nav">
          <label for="dash-sec">Seção de estudo</label>
          <select id="dash-sec" class="inp" data-act="secpick">
            ${navItems().map((n) => `<option value="${n[0]}" ${S.sec === n[0] ? 'selected' : ''}>${n[1]}</option>`).join('')}
          </select>
        </div>
        <nav class="dash-nav" aria-label="Seções de estudo">${navItems().map((n) => `<button data-act="sec" data-s="${n[0]}" class="side ${S.sec === n[0] ? 'on' : ''}">${n[1]}</button>`).join('')}</nav>
        <section class="dash-content">${body}</section>
      </div>
    </div>
  </main>`;
}

function settingsView() {
  const u = S.user || {};
  const ano = Number(u.ano) || 0;
  const cursos = COURSES.includes(u.curso) || !u.curso ? COURSES : [u.curso].concat(COURSES);
  const msg = S.setMsg;
  return `<div class="dash-head">
      <h2>Configurações</h2>
      <p class="muted">Dados da conta e preferências do aluno. O e-mail não pode ser alterado por aqui.</p>
    </div>
    ${msg ? `<p class="form-msg ${msg.t}" role="status">${escH(msg.s)}</p>` : ''}
    <div class="dash-grid-2">
      <div class="card panel-pad">
        <h3>Dados do aluno</h3>
        <form data-form="profile" class="settings-form" novalidate>
          <label>Nome completo<input name="nome" class="inp" required minlength="2" maxlength="80" value="${escH(u.nome || '')}" autocomplete="name"></label>
          <label>E-mail<input class="inp" value="${escH(u.email || '')}" disabled></label>
          <label>Vestibular alvo<select name="exam" class="inp">${Object.keys(EXAMS).map((e) => `<option ${u.vestibular === e ? 'selected' : ''}>${e}</option>`).join('')}</select></label>
          <label>Curso desejado<select name="course" class="inp">${cursos.map((c) => `<option ${u.curso === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
          <label>Ano do ensino médio<select name="ano" class="inp">${[['0', 'Não informado'], ['1', '1º ano'], ['2', '2º ano'], ['3', '3º ano']].map((o) => `<option value="${o[0]}" ${ano === Number(o[0]) ? 'selected' : ''}>${o[1]}</option>`).join('')}</select></label>
          <p class="hint">O ano é usado para avisar quando uma questão for de um ano à frente do seu.</p>
          <p id="set-msg" class="form-msg" role="alert"></p>
          <button type="submit" class="btn btn-p">Salvar alterações</button>
        </form>
      </div>
      <div class="stack">
        <div class="card panel-pad">
          <h3>Preferências de estudo</h3>
          <dl class="info-list">
            <div><dt>Vestibular atual</dt><dd>${escH(S.exam)}</dd></div>
            <div><dt>Questões no banco</dt><dd>${typeof window.pvCount === 'function' ? window.pvCount() : 90}</dd></div>
            <div><dt>Contagem</dt><dd>${cd()}</dd></div>
          </dl>
          <button data-act="sec" data-s="provas" class="btn btn-g">Abrir sistema de provas</button>
        </div>
        <div class="card panel-pad">
          <h3>Conta</h3>
          <p class="muted">A sessão fica salva neste navegador. Ao sair, o token é apagado do aparelho.</p>
          <button data-act="logout" class="btn btn-g">Sair da conta</button>
        </div>
      </div>
    </div>`;
}

let prevView = 'home';
function render() {
  if (S.view === 'dash' && !S.logged) S.view = 'login';
  if (S.view === 'blog' && !S.sim) S.view = 'home';
  const v = { home, login: () => auth(false), signup: () => auth(true), dash, vest, blog }[S.view]();
  $('#app').innerHTML = header() + drawer() + v + (['dash', 'vest', 'blog'].includes(S.view) ? '' : footer());
  if (S.view === 'dash' && prevView !== 'dash' && S.logged) cIntro();
  prevView = S.view;
  window.scrollTo(0, 0);
}

function cIntro() {
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const old = document.getElementById('c-intro');
  if (old) old.remove();
  const el = document.createElement('div');
  el.id = 'c-intro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = '<svg viewBox="0 0 100 100"><path class="c-path" d="M78 30 A32 32 0 1 0 78 70"/></svg>';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2000);
}

function drawer() {
  if (!S.drawer) return '';
  const it = (a, x, l, on) => `<button data-act="${a}" ${x} class="side ${on ? 'on' : ''}">${l}</button>`;
  return `<div id="dr-ov" data-act="drawer"></div><aside id="dr" aria-label="Menu lateral">
    <div class="dr-head"><strong>Menu</strong><button data-act="drawer" class="btn btn-g btn-icon" aria-label="Fechar menu">✕</button></div>
    ${it('go', 'data-v="home"', 'Início', S.view === 'home')}
    ${it('go', 'data-v="vest"', 'Vestibulares', S.view === 'vest')}
    ${S.sim ? it('go', 'data-v="blog"', 'Blog', S.view === 'blog') : ''}
    ${S.logged ? `<p class="dr-label">Área do aluno</p>${it('go', 'data-v="dash"', 'Página de estudos', S.view === 'dash')}${it('sec', 'data-s="config"', 'Configurações', S.view === 'dash' && S.sec === 'config')}` : ''}
  </aside>`;
}

function go(v) { S.view = v; S.menu = false; S.drawer = false; render(); }

/* ============================ Eventos globais ============================ */
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) { if (S.menu) { S.menu = false; render(); } return; }
  const a = b.dataset.act;
  if (a === 'go') go(b.dataset.v);
  else if (a === 'menu') { S.menu = !S.menu; const y = scrollY; render(); scrollTo(0, y); }
  else if (a === 'logout') doLogout();
  else if (a === 'feat') { S.feat = +b.dataset.i; const y = scrollY; render(); scrollTo(0, y); }
  else if (a === 'sec') { S.sec = b.dataset.s; S.setMsg = null; render(); }
  else if (a === 'task') { const t = (S.D || S).tasks[+b.dataset.i]; t.d = !t.d; render(); }
  else if (a === 'theme') { const r = document.documentElement; const dark = r.dataset.theme ? r.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; r.dataset.theme = dark ? 'light' : 'dark'; }
  else if (a === 'drawer') { S.drawer = !S.drawer; S.menu = false; const y = scrollY; render(); scrollTo(0, y); }
  else if (a === 'prof') { const p = PROF.find((x) => x.k === b.dataset.p); S.prof = p.k; S.D = gen(p.k); S.exam = p.e; S.sec = 'plano'; S.ans = {}; go('dash'); }
  else if (a === 'ans') { const q = b.dataset.q; if (S.ans[q] == null) S.ans[q] = +b.dataset.o; const y = scrollY; render(); scrollTo(0, y); }
  else if (a === 'forgot') { const m = $('#msg'); if (m) { m.style.color = ''; m.textContent = 'A recuperação de senha por e-mail ainda não está disponível. Fale com a equipe do CotilPath para redefinir.'; } }
});
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t && t.dataset && t.dataset.sim === 'h') {
    S.simHours = +t.value;
    const hv = document.getElementById('sim-hv'), out = document.getElementById('sim-out');
    if (hv) hv.textContent = S.simHours;
    if (out) out.innerHTML = calcText();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && S.drawer) { S.drawer = false; render(); }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t && t.dataset && t.dataset.act === 'secpick') {
    S.sec = t.value;
    S.setMsg = null;
    render();
  }
});

/* ============================ Sessão ============================ */
const API = String(window.COTILPATH_API || '').replace(/\/+$/, '');
const CP = window.CotilPathApi;
const tokenGet = () => CP.getToken();
const tokenSet = (t) => CP.setToken(t);
// A interface continua chamando api(), mas timeout, erros, URL base e sessão
// vivem em js/api-client.js. Assim nenhuma tela precisa conhecer detalhes HTTP.
function api(path, o) { return CP.request(path, o || {}); }

function setUser(u) {
  S.user = u; S.logged = true; S.sim = false; S.prof = null; S.D = null; S.course = u.curso || '';
  if (u.vestibular && EXAMS[u.vestibular]) S.exam = u.vestibular; // só aceita vestibulares que o site conhece
  if (window.pvSetUser) pvSetUser(u.id);
  if (window.pvSetAno) window.pvSetAno(u.ano);
}
function clearUser() {
  tokenSet(''); S.user = null; S.logged = false; S.sim = false; S.prof = null; S.D = null; S.course = ''; S.menu = false; S.drawer = false;
  if (window.pvSetUser) pvSetUser(null);
}
function doLogout() {
  // Logout local: o token é apagado do navegador. JWTs são stateless, então o
  // token antigo continua válido até expirar (limitação documentada nos guias).
  clearUser(); go('home');
}
function noticeSessionExpired() {
  requestAnimationFrame(() => {
    const m = document.getElementById('msg');
    if (m) { m.textContent = 'Sua sessão expirou. Entre novamente.'; m.style.color = 'var(--red)'; }
  });
}
window.addEventListener('cotilpath:session-expired', () => {
  if (!S.logged) return;
  clearUser(); go('login'); noticeSessionExpired();
});

document.addEventListener('submit', async (e) => {
  const form = e.target, f = form.dataset.form;
  if (f !== 'signup' && f !== 'login' && f !== 'profile') return;
  e.preventDefault();
  const el = form.elements;
  const btn = form.querySelector('button[type=submit]');
  const setMsg = (node, t, ok) => { if (node) { node.textContent = t; node.style.color = ok ? 'var(--green)' : 'var(--red)'; } };

  if (f === 'profile') {
    const box = document.getElementById('set-msg');
    setMsg(box, ''); if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
    try {
      const d = await CP.updateProfile({ nome: el.nome.value, vestibular: el.exam.value, curso: el.course.value, ano: +el.ano.value });
      setUser(d.usuario);
      S.setMsg = { t: 'ok', s: 'Configurações salvas.' };
      render();
    } catch (err) {
      setMsg(box, err.msg || 'Não foi possível salvar. Tente novamente.');
      if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
    }
    return;
  }

  const msg = form.querySelector('#msg');
  const say = (t) => setMsg(msg, t);
  say(''); if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
  try {
    const d = f === 'signup'
      ? await api('/api/auth/register', { method: 'POST', body: { nome: el.nome.value, email: el.email.value, senha: el.senha.value, vestibular: el.exam.value, curso: el.course.value, ano: +el.ano.value } })
      : await api('/api/auth/login', { method: 'POST', body: { email: el.email.value, senha: el.senha.value } });
    tokenSet(d.token); setUser(d.usuario); S.sec = 'plano'; go('dash');
  } catch (err) {
    say(err.msg || 'Algo deu errado. Tente novamente.');
    if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); }
  }
});

/* ============================ Dados de simulação do painel ============================ */
const PROF = [{ k: 'enem', n: 'Enem - DS', e: 'ENEM', c: 'Desenvolvimento de Sistemas' }, { k: 'usp', n: 'USP - Med', e: 'FUVEST', c: 'Medicina' }];
const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const SUBJS = { enem: ['Matemática', 'Linguagens', 'Humanas', 'Natureza', 'Redação'], usp: ['Biologia', 'Química', 'Física', 'Matemática', 'Redação'] };
const TOP = { Matemática: 'Funções e porcentagem', Linguagens: 'Interpretação de texto', Humanas: 'Brasil República', Natureza: 'Ecologia e energia', Redação: 'Competência 5', Biologia: 'Genética', Química: 'Estequiometria', Física: 'Cinemática' };
const TASKS = { enem: ['Revisar funções do 2º grau', 'Resolver 10 questões de Ecologia', 'Treinar proposta de intervenção', 'Lógica de programação: 5 desafios', 'Interpretar gráficos e tabelas', 'Revisar a Revolução Industrial', 'Flashcards de inglês técnico', 'Simulado relâmpago de Linguagens'], usp: ['Revisar o ciclo de Krebs', 'Resolver 10 questões de Genética', 'Estequiometria: lista nível Fuvest', 'Cinemática vetorial em 15 min', 'Resumo de Vidas Secas', 'Redação dissertativa estilo USP', 'Flashcards de anatomia humana', 'Revisar equilíbrio ácido-base'] };
const QS = { enem: [['Matemática', 'Se f(x) = x² − 2x + 1, qual é o valor de f(3)?', ['2', '4', '6', '9'], 1], ['Lógica', 'Em um vetor com 8 posições indexadas a partir de 0, qual é o índice da última?', ['6', '7', '8', '0'], 1], ['Natureza', 'Na cadeia alimentar, os decompositores atuam principalmente:', ['Produzindo matéria orgânica', 'Reciclando nutrientes', 'Caçando consumidores', 'Fixando carbono'], 1], ['Humanas', 'A Revolução Industrial começou em qual país?', ['França', 'Alemanha', 'Inglaterra', 'Itália'], 2], ['Estatística', 'A média de 4, 6, 8 e 10 é:', ['6', '7', '8', '9'], 1], ['Linguagens', 'Em "Fui ao mercado, mas esqueci a lista", a conjunção "mas" indica:', ['Adição', 'Oposição', 'Conclusão', 'Causa'], 1]], usp: [['Biologia', 'Qual organela é a principal responsável pela respiração celular?', ['Ribossomo', 'Mitocôndria', 'Lisossomo', 'Complexo de Golgi'], 1], ['Química', 'O pH de uma solução neutra a 25 °C é:', ['0', '7', '10', '14'], 1], ['Física', 'Um carro percorre 120 km em 2 h. Sua velocidade média é:', ['40 km/h', '60 km/h', '80 km/h', '240 km/h'], 1], ['Genética', 'No cruzamento Aa × Aa, a proporção genotípica esperada é:', ['1:1', '3:1', '1:2:1', '9:3:3:1'], 2], ['Matemática', 'Quanto é 20% de 350?', ['60', '70', '75', '80'], 1], ['Biologia', 'Qual órgão produz a insulina?', ['Fígado', 'Pâncreas', 'Rim', 'Estômago'], 1]] };
const LIV = ['Memórias Póstumas de Brás Cubas', 'Vidas Secas', 'O Cortiço', 'Capitães da Areia'];
const TEMAS = ['Desafios da mobilidade urbana no Brasil', 'Impactos da inteligência artificial no trabalho', 'Saúde mental dos jovens na era digital', 'Acesso à água potável no Brasil'];

function gen(k) {
  let s = Math.random() * 1e9 | 0; const r = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296, ri = (a, b) => a + Math.floor(r() * (b - a + 1)), sh = (a) => a.slice().sort(() => r() - .5);
  const hrs = DIAS.map(() => +(r() * 4 + .5).toFixed(1)), tot = hrs.reduce((a, b) => a + b, 0), sub = SUBJS[k];
  return {
    k, hrs, sub: sub.map((n) => [n, ri(38, 95)]), tasks: sh(TASKS[k]).slice(0, 5).map((t) => ({ t, d: r() > .5 })),
    qs: sh(QS[k]).slice(0, 5).map((q) => q.concat([['Fácil', 'Média', 'Difícil'][ri(0, 2)], ri(30, 90)])),
    sims: Array.from({ length: 8 }, (_, i) => k === 'enem' ? ri(480, 560) + i * ri(15, 35) : ri(38, 48) + i * ri(1, 4)),
    rd: [0, 0, 0, 0, 0].map(() => ri(5, 10) * 20), q: ri(180, 640), ac: ri(58, 88), streak: ri(3, 45), rank: ri(1, 25),
    goals: [['Horas de estudo', Math.min(20, Math.round(tot)), 20], ['Questões resolvidas', ri(60, 150), 150], ['Redações escritas', ri(0, 2), 2]],
    cron: DIAS.map((_, i) => i > 5 ? 'Revisão geral' : sub[ri(0, 4)]), liv: LIV.map((n) => [n, ri(10, 100)]), tema: sh(TEMAS)[0]
  };
}
function barsSvg(v) {
  const m = Math.max(...v);
  return `<svg viewBox="0 0 280 150" class="chart" role="img" aria-label="Gráfico de horas de estudo na semana">${v.map((x, i) => { const h = x / m * 85; return `<rect x="${i * 40 + 8}" y="${115 - h}" width="26" height="${h}" rx="3" fill="var(--blue)" fill-opacity="${(.5 + .5 * x / m).toFixed(2)}"/><text x="${i * 40 + 21}" y="${110 - h}" text-anchor="middle" font-size="10" fill="var(--ink)">${x}h</text><text x="${i * 40 + 21}" y="133" text-anchor="middle" font-size="11" fill="var(--muted)">${DIAS[i]}</text>`; }).join('')}</svg>`;
}
function lineSvg(v) {
  const a = Math.min(...v) - 15, b = Math.max(...v) + 15, P = v.map((x, i) => [20 + i * 240 / (v.length - 1), 120 - (x - a) / (b - a) * 100]);
  return `<svg viewBox="0 0 280 150" class="chart" role="img" aria-label="Gráfico de evolução nos simulados"><path d="${P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('')}" fill="none" stroke="var(--purple)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${P.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="var(--surface)" stroke="var(--blue)" stroke-width="2"><title>Simulado ${i + 1}: ${v[i]}</title></circle><text x="${p[0].toFixed(1)}" y="142" text-anchor="middle" font-size="10" fill="var(--muted)">S${i + 1}</text>`).join('')}</svg>`;
}
const card = (t, h) => `<div class="card panel-pad"><h2>${t}</h2>${h}</div>`;
const pr = (l, p, r) => `<div class="prog-row"><div class="prog-top"><span>${l}</span><span class="muted">${r || p + '%'}</span></div><div class="bar"><i style="width:${p}%"></i></div></div>`;
function extra(D) {
  return card('Horas de estudo na semana', `<p class="muted">Total: ${D.hrs.reduce((a, b) => a + b, 0).toFixed(1)} h</p>${barsSvg(D.hrs)}`)
    + card('Resumo da semana', `<div class="mini-stats">${[[D.q, 'questões resolvidas'], [D.ac + '%', 'de acerto geral'], [D.streak, 'dias seguidos'], [D.rank + 'º', 'no ranking da turma']].map((x) => `<div class="mini-stat"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>`);
}
function other(D) {
  const s = S.sec, e = D.k === 'enem';
  if (s === 'banco') return `<div class="stack">${D.qs.map((q, i) => { const a = S.ans[i]; return `<div class="card panel-pad"><div class="q-meta"><span>${q[0]}</span><span>${q[4]}</span><span>${q[5]}% da turma acertou</span></div><p class="q-text">${i + 1}. ${q[1]}</p><div class="q-opts">${q[2].map((o, k) => `<button data-act="ans" data-q="${i}" data-o="${k}" class="tab ${a != null && k === q[3] ? 'right' : a === k ? 'wrong' : ''}">${'ABCD'[k]}) ${o}</button>`).join('')}</div>${a != null ? `<p class="q-fb ${a === q[3] ? 'right' : 'wrong'}">${a === q[3] ? 'Acertou.' : 'Errou. Resposta certa: ' + q[2][q[3]]}</p>` : ''}</div>`; }).join('')}</div>`;
  if (s === 'metas') return card('Metas da semana', D.goals.map((g) => pr(g[0], Math.round(g[1] / g[2] * 100), g[1] + ' / ' + g[2])).join('')) + `<div class="card panel-pad mt"><h2>Cronograma da semana</h2><ul class="cron">${D.cron.map((c, i) => `<li><span><strong>${DIAS[i]}</strong> · ${c}</span><span class="muted">${D.hrs[i]} h</span></li>`).join('')}</ul></div>`;
  if (s === 'simulados') return card('Evolução nos simulados', `<p class="muted">${e ? 'Nota TRI (0 a 1000)' : 'Acertos na 1ª fase (de 80)'} · melhor: ${Math.max(...D.sims)} · último: ${D.sims[7]}</p>${lineSvg(D.sims)}`);
  if (s === 'raiox') { const o = D.sub.slice().sort((a, b) => a[1] - b[1]); return `<div class="dash-grid-2">` + card('Acerto por matéria', D.sub.map((x) => pr(x[0], x[1])).join('')) + card('Onde estudar primeiro', `<ol class="rank-list">${o.slice(0, 3).map((x, i) => `<li><span class="chk on">${i + 1}</span><span><strong>${x[0]}</strong><br><span class="muted">${x[1]}% de acerto · ${TOP[x[0]]}</span></span></li>`).join('')}</ol>`) + `</div>`; }
  if (s === 'redacao') return card('Última redação: ' + D.rd.reduce((a, b) => a + b, 0) + ' / 1000', `<p class="muted">Tema: ${D.tema}</p>` + D.rd.map((v, i) => pr('Competência ' + (i + 1), v / 2, v + ' / 200')).join(''));
  return card('Leituras obrigatórias', D.liv.map((l) => pr(l[0], l[1])).join(''));
}

function radar(L) {
  const SB = L || SUBJ, R = 95, c = 140;
  const pt = (i, v) => { const a = (-90 + i * 72) * Math.PI / 180; return [c + Math.cos(a) * R * v / 100, c + Math.sin(a) * R * v / 100]; };
  const ring = (v) => SB.map((_, i) => pt(i, v).join(',')).join(' ');
  const poly = SB.map((s, i) => pt(i, s[1]).join(',')).join(' ');
  return `<svg viewBox="0 0 280 280" class="radar" role="img" aria-label="Gráfico de desempenho por matéria">
    ${[25, 50, 75, 100].map((v) => `<polygon points="${ring(v)}" fill="none" stroke="var(--line)"/>`).join('')}
    <polygon points="${poly}" fill="var(--purple)" fill-opacity=".18" stroke="var(--purple)" stroke-width="2"/>
    ${SB.map((s, i) => { const [x, y] = pt(i, 118); return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="var(--muted)">${s[0]}</text>`; }).join('')}</svg>`;
}

/* ============================ Sistema de Provas ============================
   Fluxo: questão aparece -> aluno escolhe uma alternativa (tempo medido por
   questão) -> sistema valida (certo/errado). O aluno escolhe quando ver o
   resultado (depois de cada questão ou só no fim).
   Dados ficam no localStorage do navegador, em chaves por usuário.
   ========================================================================= */
(function () {
  let KEY = 'cotilpath.provas.anon.';
  const L = 'ABCDE';
  const ld = (k, d) => { try { const v = localStorage.getItem(KEY + k); return v == null ? d : JSON.parse(v); } catch (_) { return d; } };
  const sv = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); return true; } catch (_) { return false; } };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const br = (s) => esc(s).replace(/\n/g, '<br>');
  const cut = (s, n) => s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s;
  const fmt = (ms) => { const t = Math.max(0, Math.round(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), s = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(s).padStart(2, '0'); };
  const now = () => performance.now();

  /* ---------- Questões de exemplo (originais, só de Matemática) ---------- */
  const mk = (id, assunto, ano, enunciado, alternativas, correta, explicacao) => ({ id, materia: 'Matemática', assunto, ano, enunciado, imagem: '', alternativas, correta, explicacao });
  const BUILTIN = [
    mk('b01', 'Conjuntos', 1, 'Em um grupo de 30 alunos, 18 gostam de Matemática, 14 gostam de Física e 6 gostam das duas disciplinas. Quantos alunos não gostam de nenhuma das duas?', ['2', '4', '6', '8', '10'], 1, 'Quem gosta de pelo menos uma disciplina: 18 + 14 − 6 = 26. Como são 30 alunos, 30 − 26 = 4 não gostam de nenhuma.'),
    mk('b02', 'Função afim', 1, 'Uma corrida de táxi custa R$ 6,00 de bandeirada mais R$ 2,50 por quilômetro rodado. Quanto custa uma corrida de 12 km?', ['R$ 30,00', 'R$ 33,00', 'R$ 36,00', 'R$ 39,00', 'R$ 42,00'], 2, 'A função é C(x) = 6 + 2,5x. Para x = 12: 6 + 2,5 · 12 = 6 + 30 = 36.'),
    mk('b03', 'Porcentagem', 1, 'Um produto que custava R$ 80,00 recebeu um desconto de 15%. Depois, o preço com desconto sofreu um aumento de 10%. Qual é o preço final?', ['R$ 72,00', 'R$ 74,80', 'R$ 76,00', 'R$ 77,00', 'R$ 80,00'], 1, 'Desconto de 15%: 80 · 0,85 = 68. Aumento de 10% sobre 68: 68 · 1,10 = 74,80. Os percentuais não se cancelam porque incidem sobre bases diferentes.'),
    mk('b04', 'Regra de três', 1, 'Seis operários constroem um muro em 10 dias. Mantendo o mesmo ritmo, em quantos dias 15 operários constroem o mesmo muro?', ['2', '4', '6', '8', '25'], 1, 'Mais operários, menos dias: as grandezas são inversamente proporcionais. 6 · 10 = 15 · x, então x = 60 ÷ 15 = 4.'),
    mk('b05', 'Progressão aritmética', 1, 'Em uma progressão aritmética, o primeiro termo é 5 e a razão é 3. Qual é o 10º termo?', ['27', '30', '32', '35', '38'], 2, 'aₙ = a₁ + (n − 1) · r = 5 + 9 · 3 = 32.'),
    mk('b06', 'Trigonometria no triângulo retângulo', 1, 'Em um triângulo retângulo, o cateto oposto a um ângulo α mede 6 cm e a hipotenusa mede 10 cm. Quanto vale sen α?', ['0,4', '0,5', '0,6', '0,75', '0,8'], 2, 'sen α = cateto oposto ÷ hipotenusa = 6 ÷ 10 = 0,6.'),
    mk('b07', 'Função quadrática', 1, 'Qual é o valor mínimo da função f(x) = x² − 6x + 5?', ['−5', '−4', '−3', '3', '5'], 1, 'Como a > 0, a parábola tem concavidade para cima e a função tem mínimo. Δ = (−6)² − 4 · 1 · 5 = 16 e y do vértice = −Δ ÷ 4a = −16 ÷ 4 = −4. Conferindo: o vértice está em x = 3 e f(3) = 9 − 18 + 5 = −4.'),
    mk('b08', 'Progressão geométrica', 2, 'Uma progressão geométrica tem primeiro termo 3 e razão 2. Qual é a soma dos seus 6 primeiros termos?', ['63', '126', '186', '189', '192'], 3, 'Sₙ = a₁ · (qⁿ − 1) ÷ (q − 1) = 3 · (2⁶ − 1) ÷ 1 = 3 · 63 = 189.'),
    mk('b09', 'Análise combinatória', 2, 'Quantos números de 3 algarismos distintos podem ser formados usando apenas os algarismos 1, 2, 3, 4 e 5?', ['15', '30', '60', '120', '125'], 2, 'Pelo princípio multiplicativo: 5 opções para o primeiro algarismo, 4 para o segundo e 3 para o terceiro. 5 · 4 · 3 = 60.'),
    mk('b10', 'Análise combinatória', 2, 'De quantas maneiras diferentes é possível formar uma comissão de 3 pessoas escolhidas entre 6 candidatos?', ['6', '12', '18', '20', '120'], 3, 'A ordem não importa, então é uma combinação: C(6, 3) = 6! ÷ (3! · 3!) = 20.'),
    mk('b11', 'Probabilidade', 2, 'Ao lançar um dado comum de seis faces, qual é a probabilidade de sair um número primo?', ['1/6', '1/3', '1/2', '2/3', '5/6'], 2, 'Os números primos de 1 a 6 são 2, 3 e 5: três casos favoráveis em seis possíveis. 3/6 = 1/2.'),
    mk('b12', 'Matrizes e determinantes', 2, 'Qual é o determinante da matriz quadrada de ordem 2 cuja primeira linha é (1, 2) e cuja segunda linha é (3, 4)?', ['−2', '2', '−10', '10', '0'], 0, 'det = 1 · 4 − 2 · 3 = 4 − 6 = −2.'),
    mk('b13', 'Probabilidade condicional', 3, 'Uma urna tem 4 bolas vermelhas e 6 azuis. Duas bolas são retiradas ao acaso, uma após a outra, sem reposição. Qual é a probabilidade de as duas serem vermelhas?', ['2/15', '4/25', '1/5', '2/5', '3/10'], 0, 'Primeira vermelha: 4/10. Restam 3 vermelhas entre 9 bolas, então a segunda vermelha tem probabilidade 3/9. Juntas: 4/10 · 3/9 = 12/90 = 2/15.'),
    mk('b14', 'Geometria espacial', 3, 'Qual é o volume de um cilindro com raio da base de 3 cm e altura de 5 cm? (Use π = 3.)', ['45 cm³', '90 cm³', '135 cm³', '270 cm³', '405 cm³'], 2, 'V = π · r² · h = 3 · 3² · 5 = 3 · 9 · 5 = 135 cm³.')
  ];

  /* ---------- Validação do formato de questão (molde / importação) ---------- */
  function norm(o, keepId) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return { err: 'item inválido' };
    const tx = (v, max) => typeof v === 'string' ? v.trim().slice(0, max) : (typeof v === 'number' ? String(v) : '');
    const enun = tx(o.enunciado != null ? o.enunciado : o.pergunta, 3000);
    if (enun.length < 5) return { err: 'falta o enunciado' };
    if (!Array.isArray(o.alternativas)) return { err: 'faltam as alternativas' };
    const alts = o.alternativas.map((a) => tx(a, 500));
    if (alts.length < 2 || alts.length > 5) return { err: 'use de 2 a 5 alternativas' };
    if (alts.some((a) => !a)) return { err: 'há alternativa vazia' };
    let c = o.correta;
    if (typeof c === 'string' && /^[A-Ea-e]$/.test(c.trim())) c = L.indexOf(c.trim().toUpperCase());
    if (!Number.isInteger(c) || c < 0 || c >= alts.length) return { err: 'alternativa correta inválida (use a letra, como "C")' };
    let img = tx(o.imagem, 2000);
    if (img && !/^(https?:\/\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(img)) img = '';
    const id = keepId && typeof o.id === 'string' && /^[a-z][\w-]{1,40}$/i.test(o.id) ? o.id : 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    return { q: { id, materia: tx(o.materia, 60) || 'Matemática', assunto: tx(o.assunto, 80), ano: [1, 2, 3].includes(+o.ano) ? +o.ano : 0, enunciado: enun, imagem: img, alternativas: alts, correta: c, explicacao: tx(o.explicacao != null ? o.explicacao : o.feedback, 1500) } };
  }
  const key = (q) => q.enunciado.toLowerCase().replace(/\s+/g, ' ');

  /* Banco grande (76 questões autorais) vindo de js/questions.js. */
  const EXTRA = (Array.isArray(window.COTILPATH_QUESTIONS) ? window.COTILPATH_QUESTIONS : []).map((o) => norm(o, true).q).filter(Boolean);

  /* ---------- Estado ---------- */
  const blank = () => ({ materia: 'Matemática', assunto: '', ano: '', enunciado: '', imagem: '', a0: '', a1: '', a2: '', a3: '', a4: '', correta: '', explicacao: '' });
  const P = { view: 'setup', cfg: {}, custom: [], hist: [], run: null, res: null, msg: null, open: false, draft: blank(), ask: null, fsWarn: false };
  function loadState() {
    const c0 = ld('cfg', {}) || {}, stored = ld('custom', []), h = ld('hist', []);
    P.cfg = {
      mode: c0.mode === 'prova' ? 'prova' : 'lista',
      when: c0.when === 'end' ? 'end' : 'each',
      n: [5, 10, 'all'].includes(c0.n) ? c0.n : 5,
      shuffle: c0.shuffle !== false,
      ano: [0, 1, 2, 3].includes(c0.ano) ? c0.ano : 0,
      materia: typeof c0.materia === 'string' ? c0.materia : 'all',
      nivel: [0, 1, 2, 3].includes(c0.nivel) ? c0.nivel : 0
    };
    P.custom = (Array.isArray(stored) ? stored : []).map((o) => norm(o, true).q).filter(Boolean).slice(0, 500);
    P.hist = Array.isArray(h) ? h.slice(0, 30) : [];
  }
  loadState();
  window.pvSetUser = function (uid) {
    KEY = 'cotilpath.provas.' + (uid ? 'u' + uid : 'anon') + '.';
    pause(); P.run = null; P.res = null; P.view = 'setup'; P.ask = null; P.msg = null; P.open = false; P.draft = blank(); P.fsWarn = false;
    loadState();
  };
  window.pvSetAno = function (y) {
    P.cfg.ano = [0, 1, 2, 3].includes(+y) ? +y : 0;
    saveCfg();
  };
  const bank = () => BUILTIN.concat(EXTRA, P.custom);
  const subjects = () => Array.from(new Set(bank().map((q) => q.materia))).sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const pool = () => bank().filter((q) => (P.cfg.materia === 'all' || q.materia === P.cfg.materia) && (!P.cfg.nivel || q.ano === P.cfg.nivel));
  const nEff = () => { const N = pool().length; return P.cfg.n === 'all' || P.cfg.n >= N ? N : P.cfg.n; };
  window.pvCount = () => bank().length;
  const shuf = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const saveCfg = () => sv('cfg', P.cfg);

  /* ---------- Tela cheia ---------- */
  const fsOn = () => !!document.fullscreenElement;
  function enterFullscreen() {
    if (fsOn()) return;
    try {
      const p = document.documentElement.requestFullscreen({ navigationUI: 'hide' });
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (_) { /* navegador sem suporte ou permissão: segue normalmente */ }
  }
  function exitFullscreen() {
    try { if (fsOn() && document.exitFullscreen) { const p = document.exitFullscreen(); if (p && p.catch) p.catch(() => {}); } } catch (_) {}
  }
  document.addEventListener('fullscreenchange', () => {
    if (P.view === 'run' && P.run && !fsOn()) { pause(); P.fsWarn = true; refresh(); }
  });

  /* ---------- Cronômetro por questão ---------- */
  const cur = (r) => r.qs[r.i];
  const locked = (r) => r.when === 'each' && !!r.done[cur(r).id];
  function pause() { const r = P.run; if (!r || r.t0 == null) return; r.ms[r.tid] = (r.ms[r.tid] || 0) + (now() - r.t0); r.t0 = null; }
  function resume() { const r = P.run; if (!r || r.t0 != null || P.view !== 'run' || locked(r) || P.fsWarn) return; r.tid = cur(r).id; r.t0 = now(); }
  const spent = (r, id) => (r.ms[id] || 0) + (r.t0 != null && r.tid === id ? now() - r.t0 : 0);
  const total = (r) => r.qs.reduce((s, x) => s + spent(r, x.id), 0);
  setInterval(() => {
    const r = P.run; if (P.view !== 'run' || !r) return;
    if (!document.getElementById('pv-root') || document.hidden || P.ask || P.fsWarn) { pause(); return; }
    if (r.t0 == null) resume();
    const a = document.getElementById('pv-clock'), b = document.getElementById('pv-total');
    if (a) a.textContent = fmt(spent(r, cur(r).id));
    if (b) b.textContent = fmt(total(r));
  }, 250);

  /* ---------- Ações ---------- */
  function start(list) {
    P.run = { qs: list, i: 0, ans: {}, ms: {}, done: {}, when: P.cfg.when, mode: P.cfg.mode, t0: null, tid: null };
    P.view = 'run'; P.ask = null; P.res = null; P.fsWarn = false;
    enterFullscreen();
    resume();
  }
  function finish() {
    const r = P.run; pause();
    const items = r.qs.map((x) => { const a = r.ans[x.id], bl = a == null; return { q: x, a: bl ? null : a, ok: !bl && a === x.correta, blank: bl, ms: Math.round(r.ms[x.id] || 0) }; });
    const ok = items.filter((i) => i.ok).length, bl = items.filter((i) => i.blank).length;
    P.res = { items, ok, blank: bl, wrong: items.length - ok - bl, ms: items.reduce((s, i) => s + i.ms, 0), when: r.when, mode: r.mode };
    P.hist.unshift({ t: Date.now(), mode: r.mode, when: r.when, n: items.length, ok, ms: P.res.ms, it: items.map((i) => [i.q.id, i.a == null ? -1 : i.a, i.ok ? 1 : 0, i.ms]) });
    P.hist = P.hist.slice(0, 30); sv('hist', P.hist);
    P.run = null; P.view = 'result'; P.ask = null; P.fsWarn = false;
    exitFullscreen();
  }
  function refresh(o) {
    o = o || {}; const y = window.scrollY; render();
    window.scrollTo(0, o.top ? 0 : y);
    const el = o.sel ? document.querySelector(o.sel) : null;
    if (el) el.focus({ preventScroll: true });
    if (o.fb) { const f = document.getElementById('pv-fb'); if (f) f.scrollIntoView({ block: 'nearest' }); }
  }
  function dl(name, text) {
    try { const u = URL.createObjectURL(new Blob([text], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 2000); } catch (_) {}
  }
  const exportQ = (q) => ({ materia: q.materia, assunto: q.assunto, ano: q.ano || '', enunciado: q.enunciado, imagem: q.imagem, alternativas: q.alternativas, correta: L[q.correta], explicacao: q.explicacao });
  const TEMPLATE = [{ materia: 'Matemática', assunto: 'Probabilidade', ano: 2, enunciado: 'Escreva aqui o enunciado da questão.', imagem: '', alternativas: ['Alternativa A', 'Alternativa B', 'Alternativa C', 'Alternativa D'], correta: 'B', explicacao: 'Explique por que a alternativa B é a correta.' }];

  function addDraft() {
    const D = P.draft, alts = [D.a0, D.a1, D.a2, D.a3, D.a4].map((s) => s.trim());
    let last = -1; alts.forEach((a, i) => { if (a) last = i; });
    if (D.correta === '') return { err: 'marque qual alternativa é a correta' };
    const r = norm({ materia: D.materia, assunto: D.assunto, ano: D.ano, enunciado: D.enunciado, imagem: D.imagem, alternativas: alts.slice(0, last + 1), correta: +D.correta, explicacao: D.explicacao });
    if (r.err) return r;
    if (bank().some((x) => key(x) === key(r.q))) return { err: 'essa questão já existe no banco' };
    if (P.custom.length >= 500) return { err: 'limite de 500 questões próprias atingido' };
    return r;
  }
  function importText(txt) {
    let data; try { data = JSON.parse(txt); } catch (_) { return { t: 'err', s: 'O arquivo não é um JSON válido.' }; }
    const list = Array.isArray(data) ? data : (data && Array.isArray(data.questoes) ? data.questoes : null);
    if (!list) return { t: 'err', s: 'Use uma lista de questões (veja o modelo JSON).' };
    let add = 0, dup = 0; const errs = [];
    list.forEach((o, i) => {
      const r = norm(o);
      if (r.err) { errs.push('questão ' + (i + 1) + ': ' + r.err); return; }
      if (bank().some((x) => key(x) === key(r.q))) { dup++; return; }
      if (P.custom.length >= 500) { errs.push('limite de 500 questões atingido'); return; }
      P.custom.push(r.q); add++;
    });
    sv('custom', P.custom);
    let s = add + ' questão(ões) importada(s).';
    if (dup) s += ' ' + dup + ' já existia(m).';
    if (errs.length) s += ' Ignoradas: ' + errs.slice(0, 3).join('; ') + (errs.length > 3 ? ' e mais ' + (errs.length - 3) : '') + '.';
    return { t: add ? 'ok' : 'err', s };
  }

  function act(a, v) {
    const r = P.run, c = P.cfg;
    switch (a) {
      case 'mode': c.mode = v; c.when = v === 'prova' ? 'end' : 'each'; saveCfg(); return refresh();
      case 'when': c.when = v; saveCfg(); return refresh();
      case 'n': c.n = v === 'all' ? 'all' : +v; saveCfg(); return refresh();
      case 'ano': c.ano = +v; saveCfg(); return refresh();
      case 'materia': c.materia = v; saveCfg(); return refresh();
      case 'nivel': c.nivel = +v; saveCfg(); return refresh();
      case 'shuf': c.shuffle = !c.shuffle; saveCfg(); return refresh();
      case 'start': { const all = pool(); if (!all.length) return; start((c.shuffle ? shuf(all) : all.slice()).slice(0, nEff())); return refresh({ top: 1, sel: '#pv-focus' }); }
      case 'pick': { if (!r || locked(r) || P.fsWarn) return; r.ans[cur(r).id] = +v; return refresh({ sel: '[data-pv="pick"][data-i="' + (+v) + '"]' }); }
      case 'confirm': { if (!r || r.when !== 'each' || r.ans[cur(r).id] == null || locked(r)) return; pause(); r.done[cur(r).id] = true; return refresh({ sel: '[data-pv="next"]', fb: 1 }); }
      case 'next': { if (!r) return; if (r.i < r.qs.length - 1) { pause(); r.i++; resume(); return refresh({ top: 1, sel: '#pv-focus' }); } if (r.when === 'each' && r.done[cur(r).id]) { finish(); return refresh({ top: 1, sel: '#pv-focus' }); } return; }
      case 'prev': { if (!r || r.when !== 'end' || r.i === 0) return; pause(); r.i--; resume(); return refresh({ top: 1, sel: '#pv-focus' }); }
      case 'goto': { if (!r || r.when !== 'end') return; pause(); r.i = Math.max(0, Math.min(r.qs.length - 1, +v)); resume(); return refresh({ top: 1, sel: '#pv-focus' }); }
      case 'ask-finish': if (r) { pause(); P.ask = 'finish'; return refresh(); } return;
      case 'ask-quit': if (r) { pause(); P.ask = 'quit'; return refresh(); } return;
      case 'ask-no': P.ask = null; resume(); return refresh();
      case 'finish': if (r) { finish(); return refresh({ top: 1, sel: '#pv-focus' }); } return;
      case 'quit': P.run = null; P.view = 'setup'; P.ask = null; P.fsWarn = false; exitFullscreen(); return refresh({ top: 1, sel: '#pv-focus' });
      case 'fs': enterFullscreen(); P.fsWarn = false; resume(); return refresh();
      case 'retry': { if (!P.res) return; const list = P.res.items.filter((i) => !i.ok).map((i) => i.q); if (!list.length) return; start(shuf(list)); return refresh({ top: 1, sel: '#pv-focus' }); }
      case 'again': case 'home': P.view = 'setup'; P.res = null; return refresh({ top: 1, sel: '#pv-focus' });
      case 'add-toggle': P.open = !P.open; P.msg = null; return refresh();
      case 'add-save': { const x = addDraft(); if (x.err) { P.msg = { t: 'err', s: 'Não foi possível salvar: ' + x.err + '.' }; return refresh({ sel: '#pv-msg' }); } P.custom.push(x.q); sv('custom', P.custom); P.draft = blank(); P.msg = { t: 'ok', s: 'Questão adicionada. O banco agora tem ' + bank().length + ' questões.' }; return refresh({ sel: '#pv-msg' }); }
      case 'del': { P.custom = P.custom.filter((q) => q.id !== v); sv('custom', P.custom); P.msg = { t: 'ok', s: 'Questão removida.' }; return refresh(); }
      case 'export': { if (!P.custom.length) return; dl('cotilpath-minhas-questoes.json', JSON.stringify(P.custom.map(exportQ), null, 2)); return; }
      case 'template': dl('cotilpath-modelo-de-questao.json', JSON.stringify(TEMPLATE, null, 2)); return;
      case 'import': { const f = document.getElementById('pv-file'); if (f) f.click(); return; }
      case 'hist-clear': P.hist = []; sv('hist', P.hist); return refresh();
    }
  }

  /* ---------- Telas ---------- */
  const seg = (a, curv, items, label) => `<div class="pv-seg" role="group" aria-label="${label}">${items.map((i) => `<button type="button" class="pv-chip" data-pv="${a}" data-v="${i[0]}" aria-pressed="${String(curv) === String(i[0])}">${i[1]}</button>`).join('')}</div>`;

  function setupView() {
    const c = P.cfg, N = bank().length, NP = pool().length, curN = (c.n === 'all' || c.n >= NP) ? 'all' : c.n, ne = nEff();
    const sizes = [[5, '5 questões'], [10, '10 questões']].filter((x) => x[0] < NP).concat([['all', 'Todas (' + NP + ')']]);
    const lastH = P.hist.slice(0, 5);
    const D = P.draft;
    const fld = (id, label, inner) => `<div><label class="text-sm font-semibold" for="pvf-${id}">${label}</label>${inner}</div>`;
    const form = P.open ? `<div class="pv-form mt-5">
      <h3 class="text-lg font-bold">Nova questão</h3>
      <p class="pv-hint">Preencha o enunciado, de 2 a 5 alternativas e marque a correta. Só questões de alternativas por enquanto.</p>
      <div class="grid sm:grid-cols-3 gap-3 mt-3">
       ${fld('materia', 'Matéria', `<input id="pvf-materia" class="inp mt-1" data-pvf="materia" maxlength="60" value="${esc(D.materia)}">`)}
       ${fld('assunto', 'Assunto (opcional)', `<input id="pvf-assunto" class="inp mt-1" data-pvf="assunto" maxlength="80" value="${esc(D.assunto)}">`)}
       ${fld('ano', 'Ano indicado (opcional)', `<select id="pvf-ano" class="inp mt-1" data-pvf="ano">${[['', 'Sem indicação'], ['1', '1º ano'], ['2', '2º ano'], ['3', '3º ano']].map((o) => `<option value="${o[0]}" ${D.ano === o[0] ? 'selected' : ''}>${o[1]}</option>`).join('')}</select>`)}
      </div>
      <div class="mt-3">${fld('enunciado', 'Enunciado', `<textarea id="pvf-enunciado" class="inp mt-1" rows="4" data-pvf="enunciado" maxlength="3000">${esc(D.enunciado)}</textarea>`)}</div>
      <div class="mt-3"><p class="text-sm font-semibold" id="pv-alt-h">Alternativas (marque o círculo da correta)</p>
      ${[0, 1, 2, 3, 4].map((k) => `<div class="flex items-center gap-2 mt-2"><input type="radio" name="pvf-correta" value="${k}" data-pvf="correta" aria-label="A alternativa ${L[k]} é a correta" ${D.correta === String(k) ? 'checked' : ''}><label for="pvf-a${k}" class="font-semibold" style="width:1.2rem">${L[k]}</label><input id="pvf-a${k}" class="inp" data-pvf="a${k}" maxlength="500" placeholder="${k < 2 ? 'Obrigatória' : 'Opcional'}" value="${esc(D['a' + k])}"></div>`).join('')}</div>
      <div class="grid sm:grid-cols-2 gap-3 mt-3">
       ${fld('explicacao', 'Explicação (opcional)', `<textarea id="pvf-explicacao" class="inp mt-1" rows="3" data-pvf="explicacao" maxlength="1500">${esc(D.explicacao)}</textarea>`)}
       ${fld('imagem', 'Endereço de uma imagem (opcional)', `<input id="pvf-imagem" class="inp mt-1" data-pvf="imagem" maxlength="2000" placeholder="https://…" value="${esc(D.imagem)}">`)}
      </div>
      <div class="flex flex-wrap gap-2 mt-4"><button type="button" class="btn btn-p" data-pv="add-save">Salvar questão</button><button type="button" class="btn btn-g" data-pv="add-toggle">Fechar</button></div>
     </div>` : '';
    const mine = P.custom.length ? `<ul class="mt-4 space-y-2">${P.custom.slice(0, 20).map((q) => `<li class="custom-q"><span>${esc(cut(q.enunciado, 90))}</span><button type="button" class="btn btn-g btn-sm" data-pv="del" data-v="${esc(q.id)}" aria-label="Remover a questão: ${esc(cut(q.enunciado, 40))}">Remover</button></li>`).join('')}</ul>${P.custom.length > 20 ? `<p class="pv-hint">Mostrando 20 de ${P.custom.length}.</p>` : ''}` : '';
    const mats = subjects();

    return `<div id="pv-root">
     <div class="card panel-pad">
      <h2 id="pv-focus" tabindex="-1" class="pv-title">Sistema de provas</h2>
      <p class="muted">Responda questões de alternativas, veja se acertou e confira o tempo que levou em cada uma.</p>
      <div class="mt-6"><p class="font-semibold">Tipo</p>${seg('mode', c.mode, [['lista', 'Lista de exercícios'], ['prova', 'Prova']], 'Tipo')}</div>
      <div class="mt-5"><p class="font-semibold">Quando ver o resultado</p>${seg('when', c.when, [['each', 'Depois de cada questão'], ['end', 'Só no fim da prova']], 'Quando ver o resultado')}
       <p class="pv-hint">${c.when === 'each' ? 'Você confirma a resposta e vê na hora se acertou. Depois de confirmar, não dá para voltar.' : 'Você pode ir e voltar entre as questões e mudar as respostas. O resultado aparece quando finalizar.'}</p></div>
      <div class="mt-5"><p class="font-semibold">Matéria</p>${seg('materia', c.materia, [['all', 'Todas']].concat(mats.map((m) => [m, m])), 'Matéria')}</div>
      <div class="mt-5"><p class="font-semibold">Ano do conteúdo</p>${seg('nivel', c.nivel, [[0, 'Todos'], [1, '1º ano'], [2, '2º ano'], [3, '3º ano']], 'Ano do conteúdo')}</div>
      <div class="mt-5"><p class="font-semibold">Quantidade</p>${seg('n', curN, sizes, 'Quantidade de questões')}</div>
      <div class="mt-5"><p class="font-semibold">Seu ano no ensino médio</p>${seg('ano', c.ano, [[0, 'Não informar'], [1, '1º ano'], [2, '2º ano'], [3, '3º ano']], 'Seu ano')}
       <p class="pv-hint">Se informar, avisamos quando uma questão for de um ano à frente do seu.</p></div>
      <div class="mt-5"><button type="button" class="pv-chip" data-pv="shuf" aria-pressed="${c.shuffle}">Ordem aleatória: ${c.shuffle ? 'ligada' : 'desligada'}</button></div>
      <p class="pv-hint">${NP} ${NP === 1 ? 'questão disponível' : 'questões disponíveis'} com os filtros atuais, de ${N} no banco.</p>
      <div class="mt-4"><button type="button" class="btn btn-p btn-lg" data-pv="start" ${NP ? '' : 'disabled'}>Começar ${c.mode === 'prova' ? 'prova' : 'lista'} com ${ne} questões</button></div>
     </div>
     <div class="card panel-pad">
      <div class="panel-head"><h3>Últimos resultados</h3>${lastH.length ? `<button type="button" class="btn btn-g btn-sm" data-pv="hist-clear">Limpar</button>` : ''}</div>
      ${lastH.length ? `<ul class="hist-list">${lastH.map((h) => `<li><strong>${h.ok} de ${h.n} acertos</strong><span class="muted">${h.mode === 'prova' ? 'Prova' : 'Lista'} · ${new Date(h.t).toLocaleDateString('pt-BR')} · tempo ${fmt(h.ms)}</span></li>`).join('')}</ul>` : `<p class="muted">Você ainda não fez nenhuma prova. Seus resultados aparecem aqui.</p>`}
     </div>
     <div class="card panel-pad">
      <h3>Banco de questões</h3>
      <p class="muted">${BUILTIN.length} questões de exemplo de Matemática, ${EXTRA.length} questões autorais de vestibular${P.custom.length ? ` e ${P.custom.length} adicionada${P.custom.length > 1 ? 's' : ''} por você` : ''}. Adicione as suas ou importe um arquivo JSON.</p>
      <div class="flex flex-wrap gap-2 mt-4">
       <button type="button" class="btn btn-g" data-pv="add-toggle" aria-expanded="${P.open}">${P.open ? 'Fechar formulário' : 'Adicionar questão'}</button>
       <button type="button" class="btn btn-g" data-pv="import">Importar JSON</button>
       <button type="button" class="btn btn-g" data-pv="export" ${P.custom.length ? '' : 'disabled'}>Exportar minhas questões</button>
       <button type="button" class="btn btn-g" data-pv="template">Baixar modelo JSON</button>
      </div>
      <input type="file" id="pv-file" accept=".json,application/json" hidden>
      ${P.msg ? `<p id="pv-msg" tabindex="-1" class="pv-msg ${P.msg.t}" role="status">${esc(P.msg.s)}</p>` : ''}
      ${form}${mine}
     </div></div>`;
  }

  function runView() {
    const r = P.run, q = cur(r), n = r.qs.length, each = r.when === 'each', sel = r.ans[q.id], done = each && !!r.done[q.id], last = r.i === n - 1;
    const answered = r.qs.filter((x) => each ? r.done[x.id] : r.ans[x.id] != null).length;
    const studentYear = P.cfg.ano;
    const warn = q.ano && studentYear && q.ano > studentYear
      ? `<p class="pv-note" role="note">Atenção: esta questão é de conteúdo do ${q.ano}º ano, à frente do seu ano (${studentYear}º). Se não acertar, tudo bem.</p>` : '';
    const opts = q.alternativas.map((t, k) => {
      let cls = 'pv-opt', tag = '';
      if (done) { if (k === q.correta) { cls += ' ok'; tag = '<span class="pv-tag">Correta</span>'; } else if (k === sel) { cls += ' bad'; tag = '<span class="pv-tag">Sua resposta</span>'; } }
      return `<button type="button" role="radio" aria-checked="${sel === k}" class="${cls}" data-pv="pick" data-i="${k}" ${done ? 'disabled' : ''}><span class="pv-l" aria-hidden="true">${L[k]}</span><span class="pv-t">${esc(t)}</span>${tag}</button>`;
    }).join('');
    let fb = '';
    if (done) { const ok = sel === q.correta; fb = `<div id="pv-fb" class="pv-fb ${ok ? 'ok' : 'bad'}" role="status"><strong>${ok ? 'Acertou.' : 'Errou.'}</strong> ${ok ? '' : `A alternativa correta é a ${L[q.correta]}. `}Você levou ${fmt(r.ms[q.id] || 0)} nesta questão.</div>${q.explicacao ? `<div class="pv-exp"><strong>Explicação</strong><p>${br(q.explicacao)}</p></div>` : ''}`; }
    const ctl = each
      ? (done ? `<button type="button" class="btn btn-p" data-pv="next">${last ? 'Ver resultado' : 'Próxima questão'}</button>` : `<button type="button" class="btn btn-p" data-pv="confirm" ${sel == null ? 'disabled' : ''}>Confirmar resposta</button>`)
      : `<button type="button" class="btn btn-g" data-pv="prev" ${r.i === 0 ? 'disabled' : ''}>Anterior</button>${last ? '' : `<button type="button" class="btn btn-g" data-pv="next">Próxima</button>`}<button type="button" class="btn btn-p" data-pv="ask-finish">Finalizar prova</button>`;
    const pal = each ? '' : `<div class="pv-pal" role="group" aria-label="Ir para a questão">${r.qs.map((x, i) => `<button type="button" class="pv-pn ${r.ans[x.id] != null ? 'on' : ''}" data-pv="goto" data-i="${i}" ${i === r.i ? 'aria-current="step"' : ''} aria-label="Questão ${i + 1}, ${r.ans[x.id] != null ? 'respondida' : 'sem resposta'}">${i + 1}</button>`).join('')}</div>`;
    const ask = P.ask === 'finish'
      ? `<div class="pv-ask" role="group" aria-label="Finalizar prova"><p><strong>Finalizar a prova?</strong> Você respondeu ${answered} de ${n} questões${answered < n ? '. As demais contam como em branco' : ''}.</p><div class="flex flex-wrap gap-2"><button type="button" class="btn btn-p" data-pv="finish">Finalizar e ver resultado</button><button type="button" class="btn btn-g" data-pv="ask-no">Continuar a prova</button></div></div>`
      : P.ask === 'quit'
        ? `<div class="pv-ask" role="group" aria-label="Sair da prova"><p><strong>Sair agora?</strong> O que você respondeu até aqui não será salvo.</p><div class="flex flex-wrap gap-2"><button type="button" class="btn btn-p" data-pv="quit">Sair sem salvar</button><button type="button" class="btn btn-g" data-pv="ask-no">Continuar</button></div></div>` : '';
    const fsOv = P.fsWarn ? `<div class="pv-fsov" role="alertdialog" aria-label="Tela cheia encerrada" aria-modal="true">
      <div class="pv-fsbox"><h3>A prova deve continuar em tela cheia</h3><p>Você saiu da tela cheia. Volte para continuar a prova; o cronômetro está pausado.</p>
      <div class="flex flex-wrap gap-2"><button type="button" class="btn btn-p" data-pv="fs">Voltar à tela cheia</button><button type="button" class="btn btn-g" data-pv="quit">Sair da prova</button></div></div></div>` : '';
    return `<div id="pv-root" class="${P.fsWarn ? 'pv-fs-warn' : ''}">
     <div class="card panel-pad">
      <div class="pv-head"><h2 id="pv-focus" tabindex="-1">Questão ${r.i + 1} de ${n}</h2>
       <p class="pv-clk muted">Esta questão <b id="pv-clock">${fmt(spent(r, q.id))}</b> · Total <b id="pv-total">${fmt(total(r))}</b></p></div>
      <div class="bar mt-4" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${answered}" aria-label="Questões respondidas"><i style="width:${Math.round(answered / n * 100)}%"></i></div>
      <p class="muted text-sm mt-1">${answered} de ${n} respondidas</p>
      ${pal}
      <p class="pv-subject">${esc(q.materia)}${q.assunto ? ' · ' + esc(q.assunto) : ''}</p>
      ${warn}
      <p class="pv-q">${br(q.enunciado)}</p>
      ${q.imagem ? `<img class="pv-img" src="${esc(q.imagem)}" alt="Imagem da questão" loading="lazy">` : ''}
      <div class="pv-opts mt-4" role="radiogroup" aria-label="Alternativas">${opts}</div>
      ${fb}
      <div class="pv-actions">${ctl}<span class="grow"></span><button type="button" class="btn btn-g" data-pv="ask-quit">Sair</button></div>
      ${ask}
     </div>
     <p class="muted text-xs px-2">Atalhos: as teclas A a E escolhem a alternativa${each ? '; Enter confirma e avança' : '; as setas mudam de questão'}.</p>
     ${fsOv}</div>`;
  }

  function resultView() {
    const R = P.res, n = R.items.length, pc = Math.round(R.ok / n * 100), slow = R.items.reduce((m, x, i) => x.ms > R.items[m].ms ? i : m, 0);
    const stat = (a, b) => `<div class="mini-stat"><b>${a}</b><span>${b}</span></div>`;
    const rows = R.items.map((it, i) => {
      const st = it.ok ? ['ok', 'Acertou'] : it.blank ? ['blank', 'Em branco'] : ['bad', 'Errou'];
      return `<details class="pv-row"><summary><span class="pv-st ${st[0]}">${st[1]}</span><span class="pv-sum"><strong>Questão ${i + 1}.</strong> ${esc(cut(it.q.enunciado, 80))}</span><span class="pv-tm muted">${fmt(it.ms)}</span></summary>
       <div class="pv-body"><p>${br(it.q.enunciado)}</p>
        <p><strong>Sua resposta:</strong> ${it.blank ? 'não respondida' : L[it.a] + ') ' + esc(it.q.alternativas[it.a])}</p>
        <p><strong>Resposta correta:</strong> ${L[it.q.correta]}) ${esc(it.q.alternativas[it.q.correta])}</p>
        ${it.q.explicacao ? `<div class="pv-exp"><strong>Explicação</strong><p>${br(it.q.explicacao)}</p></div>` : ''}</div></details>`;
    }).join('');
    return `<div id="pv-root">
     <div class="card panel-pad">
      <h2 id="pv-focus" tabindex="-1">Você acertou ${R.ok} de ${n} (${pc}%)</h2>
      <p class="muted">${R.mode === 'prova' ? 'Prova' : 'Lista de exercícios'} finalizada.</p>
      <div class="mini-stats mt-5">${stat(R.ok, 'acertos')}${stat(R.wrong, 'erros')}${stat(R.blank, 'em branco')}${stat(fmt(R.ms), 'tempo total')}</div>
      <p class="muted text-sm mt-4">Tempo médio por questão: <b>${fmt(R.ms / n)}</b> · a que mais demorou foi a questão ${slow + 1} (${fmt(R.items[slow].ms)}).</p>
      <div class="flex flex-wrap gap-2 mt-5">${R.wrong + R.blank ? `<button type="button" class="btn btn-p" data-pv="retry">Refazer as ${R.wrong + R.blank} que não acertei</button>` : ''}<button type="button" class="btn ${R.wrong + R.blank ? 'btn-g' : 'btn-p'}" data-pv="again">Nova prova</button></div>
     </div>
     <div class="card panel-pad"><h3>Questão por questão</h3><p class="muted text-sm mt-1">Abra cada item para ver sua resposta, a correta e a explicação.</p><div class="mt-4 space-y-2">${rows}</div></div></div>`;
  }

  window.pvView = function () { return P.view === 'run' && P.run ? runView() : P.view === 'result' && P.res ? resultView() : setupView(); };

  /* ---------- Eventos ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-pv]');
    if (b) act(b.dataset.pv, b.dataset.v != null ? b.dataset.v : b.dataset.i, b);
  });
  const draftSet = (e) => { const t = e.target; if (t && t.dataset && t.dataset.pvf) P.draft[t.dataset.pvf] = t.value; };
  document.addEventListener('input', draftSet);
  document.addEventListener('change', (e) => {
    draftSet(e);
    const t = e.target;
    if (t && t.id === 'pv-file' && t.files && t.files[0]) {
      const f = t.files[0];
      if (f.size > 2e6) { P.msg = { t: 'err', s: 'O arquivo é grande demais (máximo de 2 MB).' }; t.value = ''; return refresh({ sel: '#pv-msg' }); }
      const fr = new FileReader();
      fr.onload = () => { P.msg = importText(String(fr.result)); refresh({ sel: '#pv-msg' }); };
      fr.onerror = () => { P.msg = { t: 'err', s: 'Não foi possível ler o arquivo.' }; refresh({ sel: '#pv-msg' }); };
      fr.readAsText(f); t.value = '';
    }
  });
  document.addEventListener('keydown', (e) => {
    const r = P.run;
    if (P.view !== 'run' || !r || !document.getElementById('pv-root')) return;
    if (e.key === 'Escape' && !fsOn()) { e.preventDefault(); pause(); P.fsWarn = true; return refresh(); }
    if (P.ask || P.fsWarn || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target; if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    const k = e.key.toLowerCase(), q = cur(r); let i = -1;
    if (/^[a-e]$/.test(k)) i = 'abcde'.indexOf(k); else if (/^[1-5]$/.test(k)) i = +k - 1;
    if (i >= 0 && i < q.alternativas.length) { e.preventDefault(); act('pick', i); return; }
    const onPick = !!(t && t.dataset && t.dataset.pv === 'pick');
    if (e.key === 'Enter' && r.when === 'each' && (onPick || !(t && /^(BUTTON|SUMMARY|A)$/.test(t.tagName)))) {
      e.preventDefault();
      if (r.done[q.id]) act('next');
      else if (r.ans[q.id] != null) act('confirm');
      return;
    }
    if (r.when === 'end' && e.key === 'ArrowRight') { e.preventDefault(); act('next'); }
    if (r.when === 'end' && e.key === 'ArrowLeft') { e.preventDefault(); act('prev'); }
  });
})();

/* ============================ Blog de exercícios ============================
   Conteúdo fictício, criado apenas para apresentação. O blog só é acessível
   quando S.sim está ligado (modo simulação).
   ========================================================================= */
const BL_G = ['#960000', '#611129', '#1B5E7E', '#3F3F46', '#6B4F3A', '#2F6B4F'];
const BLOG = {
  cats: ['Todos', 'Matemática', 'Linguagens', 'Natureza', 'Humanas', 'Redação'],
  posts: [
    {
      id: 'p1', cat: 'Matemática', tag: 'Exercício da semana', title: 'Função do 2º grau: o vértice resolve quase tudo', author: 'Prof. Helena Prado', ini: 'HP', g: 0, date: 'há 2 horas', read: '4 min',
      body: 'Em problemas de máximo e mínimo você não precisa desenhar o gráfico inteiro: o vértice da parábola já entrega a resposta. Lembre que xv = −b/2a e que o valor extremo é f(xv). Teste na questão abaixo.',
      q: { t: 'Seja f(x) = x² − 6x + 5. Qual é o valor mínimo de f?', o: ['−5', '−4', '0', '3', '5'], ok: 1, w: 'Com a = 1, b = −6 e c = 5, temos xv = −b/2a = 3. Então f(3) = 9 − 18 + 5 = −4. Como a > 0, a parábola abre para cima e esse é o mínimo.' },
      likes: 248, saves: 57,
      cm: [{ n: 'Ana Beatriz', ini: 'AB', g: 1, t: 'há 1 h', x: 'Caí na pegadinha e respondi 3! Agora entendi que 3 é o x do vértice, não o valor mínimo.', l: 34, r: [{ n: 'Prof. Helena Prado', ini: 'HP', g: 0, t: 'há 50 min', x: 'Esse é o erro mais comum, Ana! Sempre leia o que a questão pede: x ou f(x).', l: 21 }] },
      { n: 'Gustavo Lima', ini: 'GL', g: 2, t: 'há 40 min', x: 'Dá pra resolver também pela média das raízes: 1 e 5, ponto médio 3. Depois é só substituir.', l: 18 },
      { n: 'Camila R.', ini: 'CR', g: 3, t: 'há 30 min', x: 'Salvando para revisar no fim de semana.', l: 9 }]
    },
    {
      id: 'p2', cat: 'Linguagens', tag: 'Dica de prova', title: 'Interpretação de texto: o comando da questão muda tudo', author: 'Prof. Diego Matos', ini: 'DM', g: 4, date: 'ontem', read: '3 min',
      body: 'Boa parte dos erros em interpretação vem de ler o comando com pressa. Sublinhe palavras como INCORRETA, EXCETO e NÃO antes de olhar as alternativas.',
      q: { t: 'Em uma questão que pede a alternativa INCORRETA, você deve procurar:', o: ['A única afirmação verdadeira', 'A única afirmação falsa', 'A alternativa mais longa', 'A alternativa que repete o texto', 'A alternativa mais curta'], ok: 1, w: 'Quando o comando pede a incorreta, quatro alternativas estarão certas e só uma estará errada. É essa que você marca.' },
      likes: 173, saves: 41,
      cm: [{ n: 'Rafael Souza', ini: 'RS', g: 5, t: 'há 5 h', x: 'Já perdi ponto por ler “CORRETA” e marcar a primeira que achei. Nunca mais!', l: 22 },
      { n: 'Júlia M.', ini: 'JM', g: 1, t: 'há 3 h', x: 'Dica de ouro: circular a palavra do comando.', l: 15 }]
    },
    {
      id: 'p3', cat: 'Natureza', tag: 'Passo a passo', title: 'Estequiometria sem medo: comece pela equação balanceada', author: 'Profa. Marina Teixeira', ini: 'MT', g: 2, date: 'há 2 dias', read: '6 min',
      body: 'Antes de qualquer conta, balanceie a equação. Os coeficientes dão a proporção em mols, e o resto vira regra de três.',
      q: { t: 'Na combustão completa do metano (CH₄ + 2 O₂ → CO₂ + 2 H₂O), quantos mols de água se formam a partir de 1 mol de CH₄?', o: ['1 mol', '2 mols', '3 mols', '4 mols', '0,5 mol'], ok: 1, w: 'Pela proporção dos coeficientes, 1 mol de CH₄ forma 2 mols de H₂O.' },
      likes: 129, saves: 33,
      cm: [{ n: 'Mateus Oliveira', ini: 'MO', g: 3, t: 'há 1 dia', x: 'A regra de três com os coeficientes salvou minha vida na prova da escola!', l: 12 }]
    },
    {
      id: 'p4', cat: 'Humanas', tag: 'Contexto histórico', title: 'Por que a Revolução Industrial começou na Inglaterra?', author: 'Prof. Caio Andrade', ini: 'CA', g: 5, date: 'há 4 dias', read: '5 min',
      body: 'Questões de História pedem causas e consequências, não datas soltas. Monte sempre três blocos: condições internas, expansão externa e impactos sociais.',
      q: { t: 'Qual conjunto de fatores ajuda a explicar o pioneirismo industrial inglês?', o: ['Carvão e ferro abundantes, capital acumulado e mercado consumidor', 'Isolamento comercial e ausência de colônias', 'Economia baseada apenas em servidão feudal', 'Proibição do uso de máquinas', 'Inexistência de cidades e de portos'], ok: 0, w: 'A combinação de matérias-primas, capital vindo do comércio colonial e demanda por tecidos favoreceu a Inglaterra.' },
      likes: 96, saves: 22,
      cm: [{ n: 'Isabela Nunes', ini: 'IN', g: 1, t: 'há 3 dias', x: 'Montar o esquema causa → consequência ajudou muito a fixar!', l: 8 }]
    },
    {
      id: 'p5', cat: 'Redação', tag: 'Modelo guiado', title: 'Proposta de intervenção em 5 passos', author: 'Profa. Lívia Moreira', ini: 'LM', g: 0, date: 'há 1 semana', read: '4 min',
      body: 'Uma boa proposta responde cinco perguntas. Marque cada item conforme for treinando e acompanhe a barra de progresso.',
      steps: ['Agente: quem vai agir?', 'Ação: o que será feito?', 'Meio ou modo: como será feito?', 'Finalidade: para quê?', 'Detalhamento: algum exemplo ou especificação?'],
      likes: 211, saves: 88,
      cm: [{ n: 'Bruno Carvalho', ini: 'BC', g: 4, t: 'há 6 dias', x: 'Usei esse checklist e minha C5 subiu de 120 para 200!', l: 27 }]
    }
  ],
  rank: [['Camila R.', 'CR', 3, 940], ['Gustavo Lima', 'GL', 2, 880], ['Ana Beatriz', 'AB', 1, 815], ['Rafael Souza', 'RS', 5, 760], ['Júlia M.', 'JM', 1, 705]],
  trend: ['#Funções', '#Interpretação', '#Estequiometria', '#Redação', '#Simulado', '#Revisão', '#Enem']
};
const B = { cat: 'Todos', liked: {}, saved: {}, ans: {}, open: { p1: true }, clk: {}, chk: {}, follow: {}, cm: {} };
const blEsc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const blAv = (i, g) => `<span class="bl-av" style="background:${BL_G[g % BL_G.length]}">${i}</span>`;
const BL_I = {
  heart: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.4-9.3C1.3 8.4 3.4 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.4 0 5.5 3.4 4.2 6.7C19.5 16.4 12 21 12 21z"/></svg>',
  hearts: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.4-9.3C1.3 8.4 3.4 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.4 0 5.5 3.4 4.2 6.7C19.5 16.4 12 21 12 21z"/></svg>',
  chat: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>',
  mark: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
  share: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7"/></svg>',
  ok: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
function blCm(pid) {
  if (!B.cm[pid]) {
    const p = BLOG.posts.find((x) => x.id === pid);
    B.cm[pid] = p.cm.map((c, i) => ({ ...c, p: pid, id: pid + 'c' + i, r: (c.r || []).map((r, j) => ({ ...r, p: pid, id: pid + 'c' + i + 'r' + j })) }));
  }
  return B.cm[pid];
}
const blLikes = (p) => BLOG.posts.find((x) => x.id === p).likes + (B.liked[p] ? 1 : 0);
const blSaves = (p) => BLOG.posts.find((x) => x.id === p).saves + (B.saved[p] ? 1 : 0);
const blCount = (pid) => blCm(pid).reduce((n, c) => n + 1 + (c.r || []).length, 0);
const blScore = () => { const qs = BLOG.posts.filter((p) => p.q); return `Acertos: ${qs.filter((p) => B.ans[p.id] === p.q.ok).length}/${qs.length}`; };
function blComment(c) {
  return `<div class="bl-c">${blAv(c.ini, c.g)}<div class="bl-cb"><div class="bl-cn"><strong>${blEsc(c.n)}</strong><span class="muted text-xs">${c.t}</span></div><p>${blEsc(c.x)}</p>
   <div class="bl-ca"><button class="bl-cl ${B.clk[c.id] ? 'on' : ''}" data-bl="clike" data-c="${c.id}">${BL_I.hearts}<b>${c.l + (B.clk[c.id] ? 1 : 0)}</b></button><button data-bl="reply" data-p="${c.p}" data-n="${blEsc(c.n)}">Responder</button></div>
   ${(c.r || []).map((r) => blComment(r)).join('')}</div></div>`;
}
function blQuiz(p) {
  const a = B.ans[p.id], q = p.q, done = a != null;
  return `<div class="bl-quiz ${done ? 'done' : ''}" data-qz="${p.id}"><p class="bl-q">${q.t}</p><div class="bl-opts">${q.o.map((o, k) => {
    const c = !done ? '' : (k === q.ok ? 'ok' : (k === a ? 'bad' : 'dim'));
    return `<button class="bl-opt ${c}" data-bl="opt" data-p="${p.id}" data-k="${k}"><i>${'ABCDE'[k]}</i><span>${o}</span></button>`;
  }).join('')}</div>
   <div class="bl-why ${done ? 'show' : ''}"><div><p><strong>${a === q.ok ? 'Boa! Resposta certa.' : 'Quase! A resposta é a letra ' + 'ABCDE'[q.ok] + '.'}</strong> ${q.w}</p></div></div></div>`;
}
function blSteps(p) {
  const n = p.steps.filter((_, k) => B.chk[p.id + '-' + k]).length;
  return `<div class="bl-quiz" data-st="${p.id}"><p class="bl-q">Checklist de treino</p><div class="bl-prog"><i style="width:${n / p.steps.length * 100}%"></i></div>${p.steps.map((s, k) => `<button class="bl-ck ${B.chk[p.id + '-' + k] ? 'on' : ''}" data-bl="chk" data-p="${p.id}" data-k="${k}"><span class="bx">${BL_I.ok}</span><span class="t">${s}</span></button>`).join('')}</div>`;
}
function blPost(p, i) {
  return `<article class="bl-card" data-k="${p.id}" style="--i:${i}">
   <div class="bl-top">${blAv(p.ini, p.g)}<div><strong>${p.author}</strong><div class="muted text-xs">${p.date} · ${p.read} de leitura</div></div><button class="bl-follow ${B.follow[p.ini] ? 'on' : ''}" data-bl="follow" data-a="${p.ini}">${B.follow[p.ini] ? 'Seguindo' : 'Seguir'}</button></div>
   <span class="bl-tag">${p.tag} · ${p.cat}</span><h2 class="bl-h">${p.title}</h2><p class="muted mt-2">${p.body}</p>
   ${p.q ? blQuiz(p) : blSteps(p)}
   <div class="bl-act"><button class="bl-btn like ${B.liked[p.id] ? 'on' : ''}" data-bl="like" data-p="${p.id}">${BL_I.heart}<b>${blLikes(p.id)}</b></button>
   <button class="bl-btn" data-bl="cm" data-p="${p.id}">${BL_I.chat}<b data-cc="${p.id}">${blCount(p.id)}</b></button>
   <button class="bl-btn" data-bl="share" data-p="${p.id}">${BL_I.share}Compartilhar</button>
   <button class="bl-btn save ${B.saved[p.id] ? 'on' : ''}" data-bl="save" data-p="${p.id}">${BL_I.mark}<b>${blSaves(p.id)}</b></button></div>
   <div class="bl-cmwrap ${B.open[p.id] ? 'open' : ''}" id="cw-${p.id}"><div class="bl-cmin"><div id="cl-${p.id}">${blCm(p.id).map((c) => blComment(c)).join('')}</div>
   <div class="bl-new"><input class="inp bl-in" id="ci-${p.id}" data-p="${p.id}" maxlength="200" placeholder="Escreva um comentário…" autocomplete="off"><button class="btn btn-p" data-bl="send" data-p="${p.id}">Comentar</button></div></div></div></article>`;
}
const blFeed = () => { const L = BLOG.posts.filter((p) => B.cat === 'Todos' || p.cat === B.cat); return L.length ? L.map(blPost).join('') : '<p class="muted">Nenhum post nessa categoria ainda.</p>'; };
const blChips = () => BLOG.cats.map((c) => `<button class="bl-chip ${B.cat === c ? 'on' : ''}" data-bl="cat" data-c="${c}">${c}</button>`).join('');
function blSide() {
  const mx = BLOG.rank[0][3];
  return `<div class="bl-card"><h3>Ranking da semana</h3>${BLOG.rank.map((r) => `<div class="bl-rk">${blAv(r[1], r[2])}<strong class="text-sm">${r[0]}</strong><small>${r[3]} pts</small><div class="bl-bar"><i style="--w:${Math.round(r[3] / mx * 100)}%"></i></div></div>`).join('')}</div>
   <div class="bl-card"><h3>Sequência de estudos</h3><div class="bl-days">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((d, j) => `<div class="bl-day ${j < 5 ? 'on' : ''}"><i></i>${d}</div>`).join('')}</div><p class="muted text-sm mt-3">5 dias seguidos. Falta pouco para a meta da semana.</p></div>
   <div class="bl-card"><h3>Em alta</h3><div class="bl-trend">${BLOG.trend.map((t) => `<span>${t}</span>`).join('')}</div></div>`;
}
function blog() {
  return `<main class="bl-root wrap">
   <section class="bl-hero">
    <span class="bl-pill">Exercício novo toda semana</span>
    <h1 class="bl-title">Blog de <span class="bl-mark">Exercícios</span></h1>
    <p class="muted lead">Resolva, comente e aprenda com quem também está na rota da aprovação.</p>
    <div class="bl-stats">${[['Exercícios resolvidos', 1284], ['Estudantes ativos', 2430], ['Professores', 36]].map((s) => `<div class="bl-stat"><b>${s[1].toLocaleString('pt-BR')}</b><span>${s[0]}</span></div>`).join('')}</div>
    <div class="bl-chips"><span id="bl-chips" style="display:contents">${blChips()}</span><span class="bl-score" id="bl-score">${blScore()}</span></div>
   </section>
   <div class="bl-layout"><div id="bl-feed" class="bl-feed">${blFeed()}</div><aside class="bl-side">${blSide()}</aside></div>
   <p class="fine">Conteúdo fictício, criado apenas para apresentação.</p></main>`;
}

(function () {
  function toast(m) {
    let t = $('#bl-toast');
    if (!t) { t = document.createElement('div'); t.id = 'bl-toast'; document.body.appendChild(t); }
    t.textContent = m; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  }
  const sel = (a, k, v) => document.querySelector(`[data-bl="${a}"][data-${k}="${v}"]`);
  function send(p) {
    const inp = $('#ci-' + p); if (!inp) return; const v = inp.value.trim(); if (!v) return;
    const L = blCm(p), c = { id: p + 'u' + Date.now(), p, n: 'Você', ini: 'VC', g: 0, t: 'agora', x: v, l: 0, r: [] }; L.push(c);
    $('#cl-' + p).insertAdjacentHTML('beforeend', blComment(c));
    inp.value = ''; B.open[p] = true; $('#cw-' + p).classList.add('open');
    const n = document.querySelector(`[data-cc="${p}"]`); if (n) n.textContent = blCount(p);
    toast('Comentário publicado.');
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches && e.target.matches('.bl-in')) send(e.target.dataset.p); });
  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-bl]'); if (!b || S.view !== 'blog') return;
    const a = b.dataset.bl, p = b.dataset.p;
    if (a === 'like') {
      B.liked[p] = !B.liked[p]; const el = sel('like', 'p', p); if (!el) return;
      el.classList.toggle('on', !!B.liked[p]); el.querySelector('b').textContent = blLikes(p);
    } else if (a === 'save') {
      B.saved[p] = !B.saved[p]; const el = sel('save', 'p', p); if (!el) return;
      el.classList.toggle('on', !!B.saved[p]); el.querySelector('b').textContent = blSaves(p);
      toast(B.saved[p] ? 'Salvo nos favoritos' : 'Removido dos favoritos');
    } else if (a === 'share') { toast('Link copiado (simulação).'); }
    else if (a === 'cm') { B.open[p] = !B.open[p]; const w = $('#cw-' + p); if (w) w.classList.toggle('open', !!B.open[p]); }
    else if (a === 'clike') {
      const id = b.dataset.c; B.clk[id] = !B.clk[id]; const el = document.querySelector(`[data-bl="clike"][data-c="${id}"]`); if (!el) return;
      const post = id.split(/[cu]/)[0], all = blCm(post);
      let base = 0; all.forEach((c) => { if (c.id === id) base = c.l; (c.r || []).forEach((r) => { if (r.id === id) base = r.l; }); });
      el.classList.toggle('on', !!B.clk[id]); el.querySelector('b').textContent = base + (B.clk[id] ? 1 : 0);
    } else if (a === 'send') send(p);
    else if (a === 'reply') {
      const inp = $('#ci-' + p); if (!inp) return; B.open[p] = true; $('#cw-' + p).classList.add('open');
      inp.value = '@' + b.dataset.n + ' '; inp.focus();
    } else if (a === 'follow') {
      const k = b.dataset.a; B.follow[k] = !B.follow[k];
      document.querySelectorAll(`[data-bl="follow"][data-a="${k}"]`).forEach((el) => { el.classList.toggle('on', !!B.follow[k]); el.textContent = B.follow[k] ? 'Seguindo' : 'Seguir'; });
    } else if (a === 'opt') {
      if (B.ans[p] != null) return; const k = +b.dataset.k, post = BLOG.posts.find((x) => x.id === p); B.ans[p] = k;
      const box = document.querySelector(`[data-qz="${p}"]`); if (!box) return; box.classList.add('done');
      box.querySelectorAll('.bl-opt').forEach((el, i) => el.classList.add(i === post.q.ok ? 'ok' : (i === k ? 'bad' : 'dim')));
      const why = box.querySelector('.bl-why');
      why.innerHTML = `<div><p><strong>${k === post.q.ok ? 'Boa! Resposta certa.' : 'Quase! A resposta é a letra ' + 'ABCDE'[post.q.ok] + '.'}</strong> ${post.q.w}</p></div>`;
      why.classList.add('show');
      const sc = $('#bl-score'); if (sc) sc.textContent = blScore();
    } else if (a === 'chk') {
      const key = p + '-' + b.dataset.k; B.chk[key] = !B.chk[key]; b.classList.toggle('on', !!B.chk[key]);
      const post = BLOG.posts.find((x) => x.id === p), n = post.steps.filter((_, i) => B.chk[p + '-' + i]).length;
      const bar = document.querySelector(`[data-st="${p}"] .bl-prog i`); if (bar) bar.style.width = (n / post.steps.length * 100) + '%';
    } else if (a === 'cat') {
      B.cat = b.dataset.c; $('#bl-chips').innerHTML = blChips(); $('#bl-feed').innerHTML = blFeed();
    }
  });
})();

/* ============================ Anotações e modo foco ============================ */
(function () {
  const LEGACY = 'cotilpath:notas', C = 2 * Math.PI * 70;
  const uid = () => S.user && S.user.id != null ? String(S.user.id) : '';
  const noteKey = () => uid() ? 'cotilpath:notas.u' + uid() : LEGACY;
  function readNote() {
    const k = noteKey(); let v = null;
    try { v = localStorage.getItem(k); } catch (_) {}
    if (v == null && k !== LEGACY) { try { const old = localStorage.getItem(LEGACY); if (old != null) { localStorage.setItem(k, old); v = old; } } catch (_) {} }
    return v == null ? '' : v;
  }
  let KEY = noteKey(), NOTE = readNote();
  const F = { modes: [['Foco 25 min', 25], ['Pausa 5 min', 5], ['Longa 15 min', 15]], m: 0, left: 1500, run: false, end: 0, iv: null, done: 0 };
  const fmt = (s) => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const tot = () => F.modes[F.m][1] * 60;
  function halt() { clearInterval(F.iv); F.iv = null; F.run = false; }
  function beep() {
    try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); g.gain.value = .15; o.frequency.value = 880; o.start(); o.stop(a.currentTime + .4); } catch (_) {}
    try { navigator.vibrate && navigator.vibrate(250); } catch (_) {}
  }
  function ui() {
    const t = document.getElementById('fo-t'); if (!t) return;
    t.textContent = fmt(F.left);
    const ring = document.getElementById('fo-r'); if (ring) ring.setAttribute('stroke-dashoffset', C * (1 - F.left / tot()));
    const go = document.getElementById('fo-go'); if (go) go.textContent = F.run ? 'Pausar' : 'Iniciar';
    const n = document.getElementById('fo-n'); if (n) n.textContent = F.done;
    document.querySelectorAll('.fo-chip').forEach((c, i) => c.classList.toggle('on', i === F.m));
  }
  function tick() {
    F.left = Math.max(0, Math.ceil((F.end - Date.now()) / 1000));
    if (F.left <= 0) { halt(); if (F.m === 0) F.done++; beep(); F.left = tot(); }
    ui();
  }
  window.tools = function () {
    return `<div class="card panel-pad" id="w-notes"><h2>Anotações rápidas</h2><textarea id="qn" class="inp mt-4" rows="6" style="resize:vertical;min-height:150px" aria-label="Anotações rápidas" placeholder="Fórmulas, dúvidas, lembretes…&#10;(salvo neste aparelho)">${blEsc(NOTE)}</textarea></div>
    <div class="card panel-pad" id="w-focus"><h2>Modo foco</h2>
     <div class="fo-ring"><svg viewBox="0 0 170 170" width="170" height="170" aria-hidden="true"><circle cx="85" cy="85" r="70" fill="none" stroke="var(--soft)" stroke-width="12"/><circle id="fo-r" cx="85" cy="85" r="70" fill="none" stroke="var(--purple)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - F.left / tot())}" transform="rotate(-90 85 85)"/></svg>
     <div id="fo-t" role="timer" class="fo-t">${fmt(F.left)}</div></div>
     <div class="fo-chips">${F.modes.map((x, i) => `<button class="fo-chip ${i === F.m ? 'on' : ''}" data-fo="mode" data-i="${i}">${x[0]}</button>`).join('')}</div>
     <div class="fo-actions"><button id="fo-go" class="btn btn-p" data-fo="go">${F.run ? 'Pausar' : 'Iniciar'}</button><button class="btn btn-g" data-fo="reset">Reiniciar</button></div>
     <p class="muted text-sm text-center mt-4">Sessões concluídas: <span id="fo-n">${F.done}</span></p></div>`;
  };
  let openN = false, openF = false, panel = null, fab = null, fabN = null, fabF = null;
  function mk() {
    panel = document.createElement('div'); panel.id = 'fo-panel'; panel.hidden = true; panel.innerHTML = window.tools();
    fab = document.createElement('div'); fab.id = 'fo-fabs';
    const mb = (a) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-g'; b.dataset.fo = a; b.setAttribute('aria-controls', 'fo-panel'); fab.appendChild(b); return b; };
    fabN = mb('toggle-n'); fabF = mb('toggle-f');
  }
  function sync() {
    fabN.textContent = openN ? '✕' : 'Notas'; fabN.setAttribute('aria-label', 'Anotações'); fabN.setAttribute('aria-expanded', openN);
    fabF.textContent = openF ? '✕' : 'Foco'; fabF.setAttribute('aria-label', 'Modo foco'); fabF.setAttribute('aria-expanded', openF);
    panel.querySelector('#w-notes').style.display = openN ? '' : 'none';
    panel.querySelector('#w-focus').style.display = openF ? '' : 'none';
    panel.hidden = !(openN || openF);
  }
  const base = render;
  render = function () {
    base();
    if (!panel) mk();
    const k = noteKey();
    if (k !== KEY) { KEY = k; NOTE = readNote(); const q = panel.querySelector('#qn'); if (q) q.value = NOTE; }
    if (S.view === 'dash') { document.body.append(fab, panel); sync(); ui(); } else { fab.remove(); panel.remove(); }
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-fo]'); if (!b) return; const a = b.dataset.fo;
    if (a === 'toggle-n') { openN = !openN; sync(); return; }
    if (a === 'toggle-f') { openF = !openF; sync(); return; }
    if (a === 'mode') { halt(); F.m = +b.dataset.i; F.left = tot(); }
    else if (a === 'go') { if (F.run) halt(); else { F.end = Date.now() + F.left * 1000; F.run = true; F.iv = setInterval(tick, 250); } }
    else if (a === 'reset') { halt(); F.left = tot(); }
    ui();
  });
  document.addEventListener('input', (e) => {
    if (e.target.id !== 'qn') return; NOTE = e.target.value;
    try { localStorage.setItem(KEY, NOTE); } catch (_) {}
  });
})();

/* ============================ Inicialização ============================ */
render();

// Reabre a sessão de quem já entrou antes (token guardado no navegador, validado pela API).
(async () => {
  const t = tokenGet(); if (!t || !API) return;
  try {
    const d = await api('/api/auth/me', { token: t });
    setUser(d.usuario);
    if (['home', 'login', 'signup'].includes(S.view)) { S.sec = 'plano'; go('dash'); } else render();
  } catch (err) {
    // 401: token inválido/expirado. O api-client já limpou o token.
    if (err.status === 401) { tokenSet(''); go('login'); noticeSessionExpired(); }
  } // sem rede: mantém o token para tentar de novo depois
})();

