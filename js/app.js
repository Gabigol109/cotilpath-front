const EXAMS={ENEM:'2026-11-08',FUVEST:'2026-11-01',UNICAMP:'2027-10-24',UNESP:'2027-11-14'}; // datas de exemplo: ajuste
const S={sim:false,drawer:false,prof:null,D:null,ans:{},course:'',logged:false,view:'home',menu:false,feat:0,sec:'plano',exam:'ENEM',
tasks:[{t:'Revisar funções do 2º grau',d:true},{t:'Resolver 10 questões de Ecologia',d:true},{t:'Treinar proposta de intervenção',d:false}]};
const FEATS=[
{n:'Plano diário e diagnóstico',s:'Um cronograma que se ajusta a você.',d:'Você faz um diagnóstico inicial e recebe poucas tarefas por dia. O tema em que você erra mais volta ao plano; o que você domina sai dele.'},
{n:'Estratégia TRI e incidência',s:'Foque nos 20% que geram 80% dos pontos.',d:'A plataforma mostra quais temas mais caem em cada vestibular e quais questões pesam mais na nota pela Teoria de Resposta ao Item.'},
{n:'Redação estruturada',s:'Correção por competências e banco de repertórios.',d:'Cada texto é avaliado competência por competência, e você monta seu repertório de citações e dados para usar em qualquer tema.'},
{n:'Obras obrigatórias',s:'Análise e questões inéditas.',d:'Resumos analíticos das leituras exigidas pelos vestibulares, com questões novas para checar se você realmente entendeu a obra.'}];
const SECS={
plano:['Plano do dia','Suas tarefas de hoje e seu desempenho.'],
banco:['Exercícios e banco de questões','Filtre por matéria, tema e vestibular. Em breve.'],
provas:['Sistema de provas','Responda questões de alternativas, veja se acertou e confira o tempo que levou em cada uma.'],
metas:['Metas e cronograma diário','Defina metas semanais e veja o cronograma completo. Em breve.'],
simulados:['Simulados TRI','Provas com correção por Teoria de Resposta ao Item. Em breve.'],
raiox:['Diagnóstico e desempenho','Raio-X por matéria, com os pontos que mais rendem estudo. Em breve.'],
redacao:['Redação','Envie seu texto e receba a correção por competências. Em breve.'],
leituras:['Leituras obrigatórias','Análises e questões inéditas sobre as obras. Em breve.']};
const NAV=[['plano','Plano do dia'],['banco','Exercícios / Banco de Questões'],['provas','Sistema de Provas'],['metas','Metas e Cronograma Diário'],['simulados','Simulados TRI'],['raiox','Diagnóstico e Desempenho'],['redacao','Redação'],['leituras','Leituras Obrigatórias']];
const SUBJ=[['Matemática',62],['Linguagens',78],['Humanas',70],['Natureza',55],['Redação',66]];
const days=e=>{const t=new Date(),hj=new Date(t.getFullYear(),t.getMonth(),t.getDate());let [y,m,d]=EXAMS[e].split('-').map(Number),x=new Date(y,m-1,d);while(x<hj)x=new Date(++y,m-1,d);return Math.round((x-hj)/864e5)}; // conta a partir de hoje; se a data já passou, usa a mesma data do ano seguinte
const cd=()=>{const n=days(S.exam);return n===0?`Hoje é o dia do ${S.exam}!`:`Falta${n===1?'':'m'} ${n} dia${n===1?'':'s'} para o ${S.exam}`};

function header(){
 const right=S.logged?`<div class="relative"><button data-act="menu" aria-label="Perfil" aria-expanded="${S.menu}" class="btn btn-g" style="padding:.5rem .6rem;border-radius:99px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></button>
 ${S.menu?`<div class="card absolute right-0 mt-2 w-60 p-2 shadow-xl">${S.sim?`<button data-act="go" data-v="vest" class="side">Vestibulares</button><button data-act="go" data-v="blog" class="side">Blog</button>`:`<button data-act="go" data-v="dash" class="side">Acessar Página de Estudos</button>`}<button data-act="logout" class="side">Sair</button></div>`:''}</div>`
 :`<button data-act="go" data-v="login" class="btn btn-g">Entrar</button><button data-act="go" data-v="signup" class="btn btn-p">Inscreva-se</button>`;
 return `<header class="hdr"><div class="${S.view==='dash'?'px-4 md:px-6':'max-w-6xl mx-auto px-5'} h-16 flex items-center justify-between">
 <div class="flex items-center gap-2"><button data-act="drawer" class="btn btn-g ham" aria-label="Abrir menu" aria-expanded="${S.drawer}"><i></i><i></i><i></i></button><button data-act="go" data-v="home" class="brand text-2xl font-extrabold" style="background:none;border:0;color:var(--ink);cursor:pointer">Cotil<span style="color:var(--purple)">Path</span></button></div>
 <div class="flex items-center gap-2"><button data-act="theme" class="btn btn-g" aria-label="Alternar tema" style="padding:.5rem .7rem">◐</button>${right}</div></div></header>`;
}

function home(){
 const f=FEATS[S.feat];
 return `<main>
 <section class="max-w-6xl mx-auto px-5 pt-14 pb-16 grid md:grid-cols-2 gap-10 items-center">
  <div><h1 class="text-5xl md:text-6xl font-extrabold">Estude o que cai. Passe mais rápido.</h1>
  <p class="muted text-lg mt-5 max-w-md">A Engenharia da Aprovação transforma o excesso de conteúdo em uma rota guiada pelos seus dados.</p>
  <button data-act="go" data-v="${S.logged?'dash':'signup'}" class="btn btn-p mt-8 text-lg" style="padding:.85rem 1.6rem">Começar Agora</button></div>
  <div class="card p-4"><svg viewBox="-24 0 444 320" class="w-full" style="overflow:visible" role="img" aria-label="Rota do diagnóstico até a aprovação">
   <path class="path" d="M40 270 C 120 270 130 200 200 190 S 300 120 380 50" fill="none" stroke="var(--purple)" stroke-width="5" stroke-linecap="round" stroke-dasharray="640"/>
   <g fill="var(--surface)" stroke="var(--blue)" stroke-width="4"><circle cx="40" cy="270" r="11"/><circle cx="200" cy="190" r="11"/></g>
   <circle cx="380" cy="50" r="13" fill="var(--green)"/>
   <g fill="var(--ink)" font-family="DM Sans,sans-serif" font-size="15" font-weight="600"><text x="40" y="304" text-anchor="middle">Diagnóstico</text><text x="200" y="225" text-anchor="middle">Plano diário</text><text x="380" y="26" text-anchor="end">Aprovação</text></g></svg></div>
 </section>

 <section class="max-w-6xl mx-auto px-5 py-12">
  <h2 class="text-3xl md:text-4xl font-extrabold max-w-xl">Do excesso de conteúdo para uma rota clara</h2>
  <div class="grid md:grid-cols-2 gap-5 mt-8">
   <div class="card p-7" style="background:var(--rsoft);border-color:var(--red)"><h3 class="text-xl font-bold">O problema</h3><ul class="mt-4 space-y-3 muted">
    <li class="flex gap-3"><span class="dot" style="background:var(--muted)"></span>Apostilas intermináveis e todos os temas com o mesmo peso.</li>
    <li class="flex gap-3"><span class="dot" style="background:var(--muted)"></span>Estudo sem saber onde você realmente erra.</li></ul></div>
   <div class="card p-7" style="background:var(--gsoft);border-color:var(--green)"><h3 class="text-xl font-bold" style="color:var(--green)">A solução</h3><ul class="mt-4 space-y-3">
    <li class="flex gap-3"><span class="dot" style="background:var(--green)"></span>Uma rota guiada por dados, com poucas tarefas por dia.</li>
    <li class="flex gap-3"><span class="dot" style="background:var(--green)"></span>Foco no que mais cai e atualização a cada simulado.</li></ul></div>
  </div></section>

 <div class="feat-wrap max-w-6xl mx-auto px-5 py-6"><div class="feat-smoke" aria-hidden="true"></div><div class="feat-box">
 <section class="max-w-6xl mx-auto px-5 py-12">
  <h2 class="text-3xl md:text-4xl font-extrabold">O que muda no seu estudo</h2>
  <div class="grid md:grid-cols-[1fr_1.2fr] gap-5 mt-8">
   <div class="space-y-3">${FEATS.map((x,i)=>`<button data-act="feat" data-i="${i}" class="tab ${i===S.feat?'on':''}"><strong>${x.n}</strong><div class="muted text-sm mt-1">${x.s}</div></button>`).join('')}</div>
   <div class="card p-8 flex flex-col justify-center"><h3 class="text-2xl font-bold">${f.n}</h3><p class="muted mt-4 text-lg max-w-md">${f.d}</p></div>
  </div></section></div></div>
 </main>`;
}

function footer(){return `<footer class="mt-16 border-t" style="border-color:var(--line)"><div class="max-w-6xl mx-auto px-5 py-10 text-sm muted">
 <div class="brand text-xl font-extrabold" style="color:var(--ink)">CotilPath</div>
 <p class="mt-3"><strong style="color:var(--ink)">Colaboradores:</strong> Felipe Mendes, Lucas Tupynamba, Rafaela dos Santos, Gabriel Baz e <span class="x-conf">Murilo França</span>.</p></div></footer>`}

function auth(signup){
 return `<main class="max-w-md mx-auto px-5 pt-14"><div class="card p-8">
 <h1 class="text-3xl font-extrabold">${signup?'Crie sua conta':'Entrar na CotilPath'}</h1>
 <form data-form="${signup?'signup':'login'}" class="mt-6 space-y-4">
 ${signup?`<label class="block text-sm font-medium">Nome<input required name="nome" minlength="2" maxlength="80" class="inp mt-1" autocomplete="name"></label>`:''}
 <label class="block text-sm font-medium">E-mail<input required type="email" name="email" maxlength="190" class="inp mt-1" autocomplete="${signup?'email':'username'}"></label>
 <label class="block text-sm font-medium">Senha<input required type="password" name="senha" ${signup?'minlength="8"':''} maxlength="128" class="inp mt-1" autocomplete="${signup?'new-password':'current-password'}">${signup?'<span class="block text-xs muted mt-1">Mínimo de 8 caracteres.</span>':''}</label>
 ${signup?`<label class="block text-sm font-medium">Vestibular alvo<select name="exam" class="inp mt-1">${Object.keys(EXAMS).map(e=>`<option>${e}</option>`).join('')}</select></label>
 <label class="block text-sm font-medium">Curso desejado<select name="course" required class="inp mt-1"><option value="" disabled selected>Escolha um curso</option>${COURSES.map(c=>`<option>${c}</option>`).join('')}</select></label>`:`<button type="button" data-act="forgot" class="text-sm" style="color:var(--blue);background:none;border:0;cursor:pointer">Esqueci a senha</button>`}
 <p id="msg" class="text-sm" role="alert"></p>
  <button type="submit" class="btn btn-p w-full">${signup?'Criar conta':'Entrar'}</button></form>
 <p class="text-sm muted mt-5">${signup?'Já tem conta?':'Ainda não tem conta?'} <button data-act="go" data-v="${signup?'login':'signup'}" style="color:var(--blue);background:none;border:0;cursor:pointer;font-weight:600">${signup?'Entrar':'Inscreva-se'}</button></p></div></main>`;
}

function radar(L){const SB=L||SUBJ;
 const R=95,c=140,pt=(i,v)=>{const a=(-90+i*72)*Math.PI/180;return [c+Math.cos(a)*R*v/100,c+Math.sin(a)*R*v/100]};
 const ring=v=>SB.map((_,i)=>pt(i,v).join(',')).join(' ');
 const poly=SB.map((s,i)=>pt(i,s[1]).join(',')).join(' ');
 return `<svg viewBox="0 0 280 280" class="w-full max-w-xs mx-auto" role="img" aria-label="Gráfico de desempenho por matéria">
 ${[25,50,75,100].map(v=>`<polygon points="${ring(v)}" fill="none" stroke="var(--line)"/>`).join('')}
 <polygon points="${poly}" fill="var(--purple)" fill-opacity=".25" stroke="var(--purple)" stroke-width="2.5"/>
 ${SB.map((s,i)=>{const [x,y]=pt(i,118);return `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="11" fill="var(--muted)" font-family="DM Sans,sans-serif">${s[0]}</text>`}).join('')}</svg>`;
}

const VEST=[
{n:'ENEM',s:'Prova nacional, porta de entrada para SiSU, ProUni e FIES',
d:'Uma única nota abre portas em universidades de todo o país. As questões são contextualizadas e interdisciplinares, e a correção pela TRI valoriza respostas coerentes.',
f:'180 questões objetivas em dois dias (45 por área: Linguagens, Humanas, Natureza e Matemática) e redação com nota de 0 a 1000.',
m:['Resolva provas anteriores por área para entender o estilo de cada uma.','Priorize os temas que mais caem e domine o básico: na TRI, errar questão fácil custa caro.','Treine a redação nas 5 competências, sempre com proposta de intervenção completa.','Faça simulados cronometrados para ganhar resistência nos dois dias.']},
{n:'FUVEST',s:'Vestibular da USP',
d:'Porta de entrada da USP, com alta concorrência. Cobra conhecimento aprofundado e as leituras obrigatórias.',
f:'1ª fase com questões objetivas de conhecimentos gerais; 2ª fase discursiva, com Língua Portuguesa, redação e provas específicas da carreira.',
m:['Domine a base de todas as matérias na 1ª fase, resolvendo muitas provas anteriores.','Leia as obras obrigatórias e treine questões sobre elas.','Na 2ª fase, pratique responder por escrito, com justificativa clara.','Aprofunde as matérias específicas do seu curso.']},
{n:'UNICAMP',s:'Vestibular da Unicamp',
d:'Conhecida por questões interdisciplinares que pedem interpretação e raciocínio, e não memorização. Valoriza texto e repertório.',
f:'1ª fase objetiva e 2ª fase discursiva, com redação que pode pedir diferentes gêneros textuais.',
m:['Treine leitura atenta de enunciados longos, gráficos, tabelas e textos em todas as matérias.','Resolva questões que juntam duas ou mais disciplinas.','Pratique redação em gêneros variados, e não só a dissertação.','Leia as obras obrigatórias e revise a cada simulado.']},
{n:'UNESP',s:'Vestibular da Unesp',
d:'Universidade com campi em várias cidades do estado de São Paulo. Prova com boa cobertura de conteúdo e leituras obrigatórias.',
f:'1ª fase objetiva; 2ª fase com Língua Portuguesa, redação e conhecimentos específicos da área do curso.',
m:['Cubra o conteúdo de forma ampla na 1ª fase, resolvendo provas anteriores.','Dê atenção à interpretação de texto e à Língua Portuguesa, que pesam na 2ª fase.','Leia as obras indicadas e pratique resumos.','Revise com questões discursivas da área do seu curso.']}];

function vest(){
 return `<main class="max-w-6xl mx-auto px-5 pt-12">
 <h1 class="text-4xl md:text-5xl font-extrabold max-w-2xl">Cada vestibular pede um jeito de estudar</h1>
 <p class="muted text-lg mt-4 max-w-xl">O que diferencia cada prova e como montar a sua rota para ela.</p>
 <div class="grid md:grid-cols-2 gap-5 mt-10">${VEST.map(x=>`<article class="card p-7 vlogo" data-ex="${x.n}">
  <h2 class="text-2xl font-extrabold">${x.n}</h2><p class="muted text-sm">${x.s}</p>
  <h3 class="text-base font-bold mt-5">O diferencial</h3><p class="muted mt-1">${x.d}</p>
  <h3 class="text-base font-bold mt-4">Formato da prova</h3><p class="muted mt-1">${x.f}</p>
  <h3 class="text-base font-bold mt-4">Como estudar</h3><ul class="mt-2 space-y-2">${x.m.map(i=>`<li class="flex gap-3"><span class="dot" style="background:var(--green)"></span><span>${i}</span></li>`).join('')}</ul></article>`).join('')}</div>
 <p class="muted text-sm mt-6">Os formatos podem mudar a cada edição. Confirme sempre no edital oficial.</p>
 <button data-act="go" data-v="${S.logged?'dash':'signup'}" class="btn btn-p mt-6 text-lg" style="padding:.85rem 1.6rem">Começar Agora</button></main>`;
}

function dash(){
 const D=S.D,TK=D?D.tasks:S.tasks,done=TK.filter(t=>t.d).length,pct=Math.round(done/TK.length*100);
 const body=S.sec==='plano'?`<div class="grid lg:grid-cols-2 gap-5">
  <div class="card p-7"><div class="flex items-baseline justify-between"><h2 class="text-2xl font-extrabold">Plano do dia</h2><span class="muted text-sm">${done} de ${TK.length} tarefas</span></div>
   <div class="h-2 rounded-full mt-4" style="background:var(--soft)"><div class="h-2 rounded-full" style="width:${pct}%;background:var(--green);transition:width .3s"></div></div>
   <ul class="mt-6 space-y-3">${TK.map((t,i)=>`<li><button data-act="task" data-i="${i}" class="flex items-center gap-3 w-full text-left" style="background:none;border:0;cursor:pointer;color:var(--ink);font:inherit"><span class="chk ${t.d?'on':''}">${t.d?'✓':''}</span><span style="${t.d?'text-decoration:line-through;color:var(--muted)':''}">${t.t}</span></button></li>`).join('')}</ul></div>
  <div class="card p-7"><h2 class="text-2xl font-extrabold">Desempenho</h2>${radar(D&&D.sub)}</div>${D?extra(D):''}</div>`
 :S.sec==='provas'?pvView():D?other(D):`<div class="card p-10"><h2 class="text-2xl font-extrabold">${SECS[S.sec][0]}</h2><p class="muted mt-3 max-w-md">${SECS[S.sec][1]}</p><button data-act="sec" data-s="plano" class="btn btn-g mt-6">Voltar ao plano do dia</button></div>`;
 return `<main class="px-4 md:px-6 pt-6 pb-10">
 <div class="card px-6 py-4 flex items-center justify-between flex-wrap gap-2"><strong id="cd" class="brand text-xl">${cd()}</strong><span class="muted text-sm">${D?`${PROF.find(p=>p.k===D.k).c} · ${D.streak} dias seguidos 🔥`:`Olá${S.user?', '+escH(String(S.user.nome).split(' ')[0]):''}! Vamos ao plano de hoje${S.course?' · '+escH(S.course):''}.`}</span></div>
 <div class="grid md:grid-cols-[210px_1fr] gap-5 mt-5">
  <nav class="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-1" aria-label="Seções de estudo">${NAV.map(n=>`<button data-act="sec" data-s="${n[0]}" class="side ${S.sec===n[0]?'on':''}">${n[1]}</button>`).join('')}</nav>
  <section>${body}</section></div></main>`;
}

const COURSES=['Administração','Arquitetura','Ciência da Computação','Desenvolvimento de Sistemas','Direito','Engenharia Civil','Engenharia de Computação','Medicina','Psicologia','Outro'];
const PROF=[{k:'enem',n:'Enem - DS',e:'ENEM',c:'Desenvolvimento de Sistemas'},{k:'usp',n:'USP - Med',e:'FUVEST',c:'Medicina'}];
const DIAS=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'];
const SUBJS={enem:['Matemática','Linguagens','Humanas','Natureza','Redação'],usp:['Biologia','Química','Física','Matemática','Redação']};
const TOP={Matemática:'Funções e porcentagem',Linguagens:'Interpretação de texto',Humanas:'Brasil República',Natureza:'Ecologia e energia',Redação:'Competência 5',Biologia:'Genética',Química:'Estequiometria',Física:'Cinemática'};
const TASKS={enem:['Revisar funções do 2º grau','Resolver 10 questões de Ecologia','Treinar proposta de intervenção','Lógica de programação: 5 desafios','Interpretar gráficos e tabelas','Revisar a Revolução Industrial','Flashcards de inglês técnico','Simulado relâmpago de Linguagens'],usp:['Revisar o ciclo de Krebs','Resolver 10 questões de Genética','Estequiometria: lista nível Fuvest','Cinemática vetorial em 15 min','Resumo de Vidas Secas','Redação dissertativa estilo USP','Flashcards de anatomia humana','Revisar equilíbrio ácido-base']};
const QS={enem:[['Matemática','Se f(x) = x² − 2x + 1, qual é o valor de f(3)?',['2','4','6','9'],1],['Lógica','Em um vetor com 8 posições indexadas a partir de 0, qual é o índice da última?',['6','7','8','0'],1],['Natureza','Na cadeia alimentar, os decompositores atuam principalmente:',['Produzindo matéria orgânica','Reciclando nutrientes','Caçando consumidores','Fixando carbono'],1],['Humanas','A Revolução Industrial começou em qual país?',['França','Alemanha','Inglaterra','Itália'],2],['Estatística','A média de 4, 6, 8 e 10 é:',['6','7','8','9'],1],['Linguagens','Em "Fui ao mercado, mas esqueci a lista", a conjunção "mas" indica:',['Adição','Oposição','Conclusão','Causa'],1]],
usp:[['Biologia','Qual organela é a principal responsável pela respiração celular?',['Ribossomo','Mitocôndria','Lisossomo','Complexo de Golgi'],1],['Química','O pH de uma solução neutra a 25 °C é:',['0','7','10','14'],1],['Física','Um carro percorre 120 km em 2 h. Sua velocidade média é:',['40 km/h','60 km/h','80 km/h','240 km/h'],1],['Genética','No cruzamento Aa × Aa, a proporção genotípica esperada é:',['1:1','3:1','1:2:1','9:3:3:1'],2],['Matemática','Quanto é 20% de 350?',['60','70','75','80'],1],['Biologia','Qual órgão produz a insulina?',['Fígado','Pâncreas','Rim','Estômago'],1]]};
const LIV=['Memórias Póstumas de Brás Cubas','Vidas Secas','O Cortiço','Capitães da Areia'];
const TEMAS=['Desafios da mobilidade urbana no Brasil','Impactos da inteligência artificial no trabalho','Saúde mental dos jovens na era digital','Acesso à água potável no Brasil'];

function gen(k){
 let s=Math.random()*1e9|0;const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296,ri=(a,b)=>a+Math.floor(r()*(b-a+1)),sh=a=>a.slice().sort(()=>r()-.5);
 const hrs=DIAS.map(()=>+(r()*4+.5).toFixed(1)),tot=hrs.reduce((a,b)=>a+b,0),sub=SUBJS[k];
 return{k,hrs,sub:sub.map(n=>[n,ri(38,95)]),tasks:sh(TASKS[k]).slice(0,5).map(t=>({t,d:r()>.5})),
 qs:sh(QS[k]).slice(0,5).map(q=>q.concat([['Fácil','Média','Difícil'][ri(0,2)],ri(30,90)])),
 sims:Array.from({length:8},(_,i)=>k==='enem'?ri(480,560)+i*ri(15,35):ri(38,48)+i*ri(1,4)),
 rd:[0,0,0,0,0].map(()=>ri(5,10)*20),q:ri(180,640),ac:ri(58,88),streak:ri(3,45),rank:ri(1,25),
 goals:[['Horas de estudo',Math.min(20,Math.round(tot)),20],['Questões resolvidas',ri(60,150),150],['Redações escritas',ri(0,2),2]],
 cron:DIAS.map((_,i)=>i>5?'Revisão geral':sub[ri(0,4)]),liv:LIV.map(n=>[n,ri(10,100)]),tema:sh(TEMAS)[0]};
}
function barsSvg(v){const m=Math.max(...v);return `<svg viewBox="0 0 280 150" class="w-full" role="img" aria-label="Gráfico de horas de estudo na semana">${v.map((x,i)=>{const h=x/m*85;return `<rect x="${i*40+8}" y="${115-h}" width="26" height="${h}" rx="6" fill="var(--blue)" fill-opacity="${(.45+.55*x/m).toFixed(2)}"/><text x="${i*40+21}" y="${110-h}" text-anchor="middle" font-size="10" fill="var(--ink)">${x}h</text><text x="${i*40+21}" y="133" text-anchor="middle" font-size="11" fill="var(--muted)">${DIAS[i]}</text>`}).join('')}</svg>`}
function lineSvg(v){const a=Math.min(...v)-15,b=Math.max(...v)+15,P=v.map((x,i)=>[20+i*240/(v.length-1),120-(x-a)/(b-a)*100]);
 return `<svg viewBox="0 0 280 150" class="w-full" role="img" aria-label="Gráfico de evolução nos simulados"><path d="${P.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('')}" fill="none" stroke="var(--purple)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${P.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5" fill="var(--surface)" stroke="var(--blue)" stroke-width="2.5"><title>Simulado ${i+1}: ${v[i]}</title></circle><text x="${p[0].toFixed(1)}" y="142" text-anchor="middle" font-size="10" fill="var(--muted)">S${i+1}</text>`).join('')}</svg>`}
const card=(t,h)=>`<div class="card p-7"><h2 class="text-2xl font-extrabold">${t}</h2>${h}</div>`;
const pr=(l,p,r)=>`<div class="mt-4"><div class="flex justify-between text-sm"><span>${l}</span><span class="muted">${r||p+'%'}</span></div><div class="bar mt-1"><i style="width:${p}%"></i></div></div>`;
function extra(D){
 return card('Horas de estudo na semana',`<p class="muted text-sm">Total: ${D.hrs.reduce((a,b)=>a+b,0).toFixed(1)} h</p>${barsSvg(D.hrs)}`)
 +card('Resumo da semana',`<div class="grid grid-cols-2 gap-3 mt-4">${[[D.q,'questões resolvidas'],[D.ac+'%','de acerto geral'],[D.streak,'dias seguidos'],[D.rank+'º','no ranking da turma']].map(x=>`<div class="rounded-2xl p-4" style="background:var(--soft)"><div class="text-3xl font-extrabold">${x[0]}</div><div class="muted text-sm">${x[1]}</div></div>`).join('')}</div>`);
}
function other(D){
 const s=S.sec,e=D.k==='enem';
 if(s==='banco')return `<div class="space-y-4">${D.qs.map((q,i)=>{const a=S.ans[i];return `<div class="card p-6"><div class="flex flex-wrap gap-2 text-xs muted"><span>${q[0]}</span><span>·</span><span>${q[4]}</span><span>·</span><span>${q[5]}% da turma acertou</span></div><p class="font-semibold mt-2">${i+1}. ${q[1]}</p><div class="grid sm:grid-cols-2 gap-2 mt-3">${q[2].map((o,k)=>`<button data-act="ans" data-q="${i}" data-o="${k}" class="tab" style="padding:.7rem 1rem;${a!=null&&k===q[3]?'border-color:var(--green);background:var(--gsoft)':a===k?'border-color:#e03131':''}">${'ABCD'[k]}) ${o}</button>`).join('')}</div>${a!=null?`<p class="text-sm mt-3" style="color:${a===q[3]?'var(--green)':'#e03131'}">${a===q[3]?'Acertou!':'Errou. Resposta certa: '+q[2][q[3]]}</p>`:''}</div>`}).join('')}</div>`;
 if(s==='metas')return card('Metas da semana',D.goals.map(g=>pr(g[0],Math.round(g[1]/g[2]*100),g[1]+' / '+g[2])).join(''))+`<div class="card p-7 mt-5"><h2 class="text-2xl font-extrabold">Cronograma da semana</h2><ul class="mt-4 space-y-2">${D.cron.map((c,i)=>`<li class="flex justify-between rounded-xl px-4 py-2" style="background:var(--soft)"><span><strong>${DIAS[i]}</strong> · ${c}</span><span class="muted">${D.hrs[i]} h</span></li>`).join('')}</ul></div>`;
 if(s==='simulados')return card('Evolução nos simulados',`<p class="muted text-sm">${e?'Nota TRI (0 a 1000)':'Acertos na 1ª fase (de 80)'} · melhor: ${Math.max(...D.sims)} · último: ${D.sims[7]}</p>${lineSvg(D.sims)}`);
 if(s==='raiox'){const o=D.sub.slice().sort((a,b)=>a[1]-b[1]);return `<div class="grid lg:grid-cols-2 gap-5">`+card('Acerto por matéria',D.sub.map(x=>pr(x[0],x[1])).join(''))+card('Onde estudar primeiro',`<ol class="mt-4 space-y-3">${o.slice(0,3).map((x,i)=>`<li class="flex gap-3"><span class="chk on">${i+1}</span><span><strong>${x[0]}</strong><br><span class="muted text-sm">${x[1]}% de acerto · ${TOP[x[0]]}</span></span></li>`).join('')}</ol>`)+`</div>`}
 if(s==='redacao')return card('Última redação: '+D.rd.reduce((a,b)=>a+b,0)+' / 1000',`<p class="muted text-sm">Tema: ${D.tema}</p>`+D.rd.map((v,i)=>pr('Competência '+(i+1),v/2,v+' / 200')).join(''));
 return card('Leituras obrigatórias',D.liv.map(l=>pr(l[0],l[1])).join(''));
}
function drawer(){
 if(!S.drawer)return '';
 const it=(a,x,l,on)=>`<button data-act="${a}" ${x} class="side ${on?'on':''}">${l}</button>`;
 return `<div id="dr-ov" data-act="drawer"></div><aside id="dr" aria-label="Menu lateral"><div class="flex items-center justify-between mb-4"><strong class="text-xl" style="font-family:'Bricolage Grotesque',sans-serif">Menu</strong><button data-act="drawer" class="btn btn-g" aria-label="Fechar menu" style="padding:.35rem .7rem">✕</button></div>
 ${it('go','data-v="vest"','Vestibulares',S.view==='vest')}
 ${S.sim?it('go','data-v="blog"','Blog',S.view==='blog'):''}
 ${S.sim?`<p class="muted text-xs font-semibold uppercase mt-5 mb-1 px-2">Minhas modalidades</p>${PROF.map(p=>it('prof','data-p="'+p.k+'"',p.n,S.view==='dash'&&S.prof===p.k)).join('')}`:''}</aside>`;
}

function render(){
 if(S.view==='dash'&&!S.logged)S.view='login';
 const v={home:home,login:()=>auth(false),signup:()=>auth(true),dash:dash,vest:vest,blog:blog}[S.view]();
 $('#app').innerHTML=header()+drawer()+v+(S.view==='dash'||S.view==='vest'||S.view==='blog'?'':footer());
 window.scrollTo(0,0);
}
const $=s=>document.querySelector(s);
const go=v=>{S.view=v;S.menu=false;S.drawer=false;render()};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');
 if(!b){if(S.menu){S.menu=false;render()}return}
 const a=b.dataset.act;
 if(a==='go')go(b.dataset.v);
 else if(a==='menu'){S.menu=!S.menu;const y=scrollY;render();scrollTo(0,y)}
 else if(a==='logout')doLogout()
 else if(a==='feat'){S.feat=+b.dataset.i;const y=scrollY;render();scrollTo(0,y)}
 else if(a==='sec'){S.sec=b.dataset.s;render()}
 else if(a==='task'){const t=(S.D||S).tasks[+b.dataset.i];t.d=!t.d;render()}
 else if(a==='theme'){const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.dataset.theme=dark?'light':'dark'}
 else if(a==='drawer'){S.drawer=!S.drawer;S.menu=false;const y=scrollY;render();scrollTo(0,y)}
 else if(a==='prof'){const p=PROF.find(x=>x.k===b.dataset.p);S.prof=p.k;S.D=gen(p.k);S.exam=p.e;S.sec='plano';S.ans={};go('dash')}
 else if(a==='ans'){const q=b.dataset.q;if(S.ans[q]==null)S.ans[q]=+b.dataset.o;const y=scrollY;render();scrollTo(0,y)}
 else if(a==='forgot'){const m=$('#msg');m.style.color='';m.textContent='A recuperação de senha por e-mail ainda não está disponível. Fale com a equipe do CotilPath para redefinir.'}
});
/* ===== Contas (cadastro/login) =====
   O navegador fala apenas com a API privada (URL em dist/config.js, gerada no build).
   Todo o HTTP passa por js/api-client.js. A senha vai por HTTPS, é guardada
   com hash no servidor e o site NUNCA conhece usuário ou senha do banco de dados. */
const escH=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const API=String(window.COTILPATH_API||'').replace(/\/+$/,'');
const CP=window.CotilPathApi;
const tokenGet=()=>CP.getToken();
const tokenSet=t=>CP.setToken(t);
// A interface continua chamando api(), mas timeout, erros, URL base e sessão
// vivem em js/api-client.js. Assim nenhuma tela precisa conhecer detalhes HTTP.
function api(path,o){return CP.request(path,o||{})}
function setUser(u){
 S.user=u;S.logged=true;S.sim=false;S.prof=null;S.D=null;S.course=u.curso||'';
 if(u.vestibular&&EXAMS[u.vestibular])S.exam=u.vestibular;   // só aceita vestibulares que o site conhece
 if(window.pvSetUser)pvSetUser(u.id);
}
function clearUser(){
 tokenSet('');S.user=null;S.logged=false;S.sim=false;S.prof=null;S.D=null;S.course='';S.menu=false;S.drawer=false;
 if(window.pvSetUser)pvSetUser(null);
}
function doLogout(){
 // Logout local: o token é apagado do navegador. JWTs são stateless, então o
 // token antigo continua válido até expirar (limitação documentada nos guias).
 clearUser();go('home');
}
// Sessão expirada ou revogada: o api-client limpa o token e avisa aqui.
function noticeSessionExpired(){
 requestAnimationFrame(()=>{
  const m=document.getElementById('msg');
  if(m){m.textContent='Sua sessão expirou. Entre novamente.';m.style.color='var(--red)'}
 });
}
window.addEventListener('cotilpath:session-expired',()=>{
 if(!S.logged)return;
 clearUser();go('login');noticeSessionExpired();
});
document.addEventListener('submit',async e=>{
 e.preventDefault();
 const form=e.target,f=form.dataset.form;
 if(f!=='signup'&&f!=='login')return;
 const msg=form.querySelector('#msg'),btn=form.querySelector('button[type=submit]'),el=form.elements;
 const say=t=>{if(msg){msg.textContent=t;msg.style.color='var(--red)'}};
 say('');btn.disabled=true;btn.setAttribute('aria-busy','true');
 try{
  const d=f==='signup'
   ?await api('/api/auth/register',{method:'POST',body:{nome:el.nome.value,email:el.email.value,senha:el.senha.value,vestibular:el.exam.value,curso:el.course.value}})
   :await api('/api/auth/login',{method:'POST',body:{email:el.email.value,senha:el.senha.value}});
  tokenSet(d.token);setUser(d.usuario);S.sec='plano';go('dash');
 }catch(err){
  say(err.msg||'Algo deu errado. Tente novamente.');
  btn.disabled=false;btn.removeAttribute('aria-busy');
 }
});

/* ===== Sistema de Provas (roadmap item 1: sistema de provas básico) =====
   Fluxo: questão aparece -> aluno escolhe uma alternativa (tempo medido por questão) -> sistema valida (certo/errado).
   Decidido na reunião de 04/12: o aluno escolhe quando ver o resultado (depois de cada questão ou só no fim).
   Fica para o item 5 (banco de dados): dificuldade, incidência do conteúdo e videoaula de feedback.
   Os campos "assunto" e "ano" já existem em cada questão para esse item. Dados ficam no localStorage do navegador. */
(function(){
 let KEY='cotilpath.provas.anon.';const L='ABCDE';
 const ld=(k,d)=>{try{const v=localStorage.getItem(KEY+k);return v==null?d:JSON.parse(v)}catch(_){return d}};
 const sv=(k,v)=>{try{localStorage.setItem(KEY+k,JSON.stringify(v));return true}catch(_){return false}};
 const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const br=s=>esc(s).replace(/\n/g,'<br>');
 const cut=(s,n)=>s.length>n?s.slice(0,n-1).trimEnd()+'…':s;
 const fmt=ms=>{const t=Math.max(0,Math.round(ms/1000)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return(h?h+':'+String(m).padStart(2,'0'):String(m))+':'+String(s).padStart(2,'0')};
 const now=()=>performance.now();

 /* ---------- Questões de exemplo (originais, só de Matemática) ---------- */
 const mk=(id,assunto,ano,enunciado,alternativas,correta,explicacao)=>({id,materia:'Matemática',assunto,ano,enunciado,imagem:'',alternativas,correta,explicacao});
 const BUILTIN=[
  mk('b01','Conjuntos',1,'Em um grupo de 30 alunos, 18 gostam de Matemática, 14 gostam de Física e 6 gostam das duas disciplinas. Quantos alunos não gostam de nenhuma das duas?',['2','4','6','8','10'],1,'Quem gosta de pelo menos uma disciplina: 18 + 14 − 6 = 26. Como são 30 alunos, 30 − 26 = 4 não gostam de nenhuma.'),
  mk('b02','Função afim',1,'Uma corrida de táxi custa R$ 6,00 de bandeirada mais R$ 2,50 por quilômetro rodado. Quanto custa uma corrida de 12 km?',['R$ 30,00','R$ 33,00','R$ 36,00','R$ 39,00','R$ 42,00'],2,'A função é C(x) = 6 + 2,5x. Para x = 12: 6 + 2,5 · 12 = 6 + 30 = 36.'),
  mk('b03','Porcentagem',1,'Um produto que custava R$ 80,00 recebeu um desconto de 15%. Depois, o preço com desconto sofreu um aumento de 10%. Qual é o preço final?',['R$ 72,00','R$ 74,80','R$ 76,00','R$ 77,00','R$ 80,00'],1,'Desconto de 15%: 80 · 0,85 = 68. Aumento de 10% sobre 68: 68 · 1,10 = 74,80. Os percentuais não se cancelam porque incidem sobre bases diferentes.'),
  mk('b04','Regra de três',1,'Seis operários constroem um muro em 10 dias. Mantendo o mesmo ritmo, em quantos dias 15 operários constroem o mesmo muro?',['2','4','6','8','25'],1,'Mais operários, menos dias: as grandezas são inversamente proporcionais. 6 · 10 = 15 · x, então x = 60 ÷ 15 = 4.'),
  mk('b05','Progressão aritmética',1,'Em uma progressão aritmética, o primeiro termo é 5 e a razão é 3. Qual é o 10º termo?',['27','30','32','35','38'],2,'aₙ = a₁ + (n − 1) · r = 5 + 9 · 3 = 32.'),
  mk('b06','Trigonometria no triângulo retângulo',1,'Em um triângulo retângulo, o cateto oposto a um ângulo α mede 6 cm e a hipotenusa mede 10 cm. Quanto vale sen α?',['0,4','0,5','0,6','0,75','0,8'],2,'sen α = cateto oposto ÷ hipotenusa = 6 ÷ 10 = 0,6.'),
  mk('b07','Função quadrática',1,'Qual é o valor mínimo da função f(x) = x² − 6x + 5?',['−5','−4','−3','3','5'],1,'Como a > 0, a parábola tem concavidade para cima e a função tem mínimo. Δ = (−6)² − 4 · 1 · 5 = 16 e y do vértice = −Δ ÷ 4a = −16 ÷ 4 = −4. Conferindo: o vértice está em x = 3 e f(3) = 9 − 18 + 5 = −4.'),
  mk('b08','Progressão geométrica',2,'Uma progressão geométrica tem primeiro termo 3 e razão 2. Qual é a soma dos seus 6 primeiros termos?',['63','126','186','189','192'],3,'Sₙ = a₁ · (qⁿ − 1) ÷ (q − 1) = 3 · (2⁶ − 1) ÷ 1 = 3 · 63 = 189.'),
  mk('b09','Análise combinatória',2,'Quantos números de 3 algarismos distintos podem ser formados usando apenas os algarismos 1, 2, 3, 4 e 5?',['15','30','60','120','125'],2,'Pelo princípio multiplicativo: 5 opções para o primeiro algarismo, 4 para o segundo e 3 para o terceiro. 5 · 4 · 3 = 60.'),
  mk('b10','Análise combinatória',2,'De quantas maneiras diferentes é possível formar uma comissão de 3 pessoas escolhidas entre 6 candidatos?',['6','12','18','20','120'],3,'A ordem não importa, então é uma combinação: C(6, 3) = 6! ÷ (3! · 3!) = 20.'),
  mk('b11','Probabilidade',2,'Ao lançar um dado comum de seis faces, qual é a probabilidade de sair um número primo?',['1/6','1/3','1/2','2/3','5/6'],2,'Os números primos de 1 a 6 são 2, 3 e 5: três casos favoráveis em seis possíveis. 3/6 = 1/2.'),
  mk('b12','Matrizes e determinantes',2,'Qual é o determinante da matriz quadrada de ordem 2 cuja primeira linha é (1, 2) e cuja segunda linha é (3, 4)?',['−2','2','−10','10','0'],0,'det = 1 · 4 − 2 · 3 = 4 − 6 = −2.'),
  mk('b13','Probabilidade condicional',3,'Uma urna tem 4 bolas vermelhas e 6 azuis. Duas bolas são retiradas ao acaso, uma após a outra, sem reposição. Qual é a probabilidade de as duas serem vermelhas?',['2/15','4/25','1/5','2/5','3/10'],0,'Primeira vermelha: 4/10. Restam 3 vermelhas entre 9 bolas, então a segunda vermelha tem probabilidade 3/9. Juntas: 4/10 · 3/9 = 12/90 = 2/15.'),
  mk('b14','Geometria espacial',3,'Qual é o volume de um cilindro com raio da base de 3 cm e altura de 5 cm? (Use π = 3.)',['45 cm³','90 cm³','135 cm³','270 cm³','405 cm³'],2,'V = π · r² · h = 3 · 3² · 5 = 3 · 9 · 5 = 135 cm³.')
 ];

 /* ---------- Validação do formato de questão (molde / importação) ---------- */
 function norm(o,keepId){
  if(!o||typeof o!=='object'||Array.isArray(o))return{err:'item inválido'};
  const tx=(v,max)=>typeof v==='string'?v.trim().slice(0,max):(typeof v==='number'?String(v):'');
  const enun=tx(o.enunciado!=null?o.enunciado:o.pergunta,3000);
  if(enun.length<5)return{err:'falta o enunciado'};
  if(!Array.isArray(o.alternativas))return{err:'faltam as alternativas'};
  const alts=o.alternativas.map(a=>tx(a,500));
  if(alts.length<2||alts.length>5)return{err:'use de 2 a 5 alternativas'};
  if(alts.some(a=>!a))return{err:'há alternativa vazia'};
  let c=o.correta;
  if(typeof c==='string'&&/^[A-Ea-e]$/.test(c.trim()))c=L.indexOf(c.trim().toUpperCase());
  if(!Number.isInteger(c)||c<0||c>=alts.length)return{err:'alternativa correta inválida (use a letra, como "C")'};
  let img=tx(o.imagem,2000);
  if(img&&!/^(https?:\/\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(img))img='';
  const id=keepId&&typeof o.id==='string'&&/^c[\w-]{1,40}$/.test(o.id)?o.id:'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  return{q:{id,materia:tx(o.materia,60)||'Matemática',assunto:tx(o.assunto,80),ano:[1,2,3].includes(+o.ano)?+o.ano:0,enunciado:enun,imagem:img,alternativas:alts,correta:c,explicacao:tx(o.explicacao!=null?o.explicacao:o.feedback,1500)}};
 }
 const key=q=>q.enunciado.toLowerCase().replace(/\s+/g,' ');

 /* ---------- Estado ---------- */
 const blank=()=>({materia:'Matemática',assunto:'',ano:'',enunciado:'',imagem:'',a0:'',a1:'',a2:'',a3:'',a4:'',correta:'',explicacao:''});
 const P={view:'setup',cfg:{},custom:[],hist:[],run:null,res:null,msg:null,open:false,draft:blank(),ask:null};
 // Carrega as preferências, as questões próprias e o histórico do usuário atual (chaves separadas por usuário).
 function loadState(){
  const c0=ld('cfg',{})||{},stored=ld('custom',[]),h=ld('hist',[]);
  P.cfg={mode:c0.mode==='prova'?'prova':'lista',when:c0.when==='end'?'end':'each',n:[5,10,'all'].includes(c0.n)?c0.n:5,shuffle:c0.shuffle!==false,ano:[0,1,2,3].includes(c0.ano)?c0.ano:0};
  P.custom=(Array.isArray(stored)?stored:[]).map(o=>norm(o,true).q).filter(Boolean).slice(0,500);
  P.hist=Array.isArray(h)?h.slice(0,30):[];
 }
 loadState();
 // Chamado no login/logout: troca os dados para os do usuário (ou limpa a tela se saiu).
 window.pvSetUser=function(uid){
  KEY='cotilpath.provas.'+(uid?'u'+uid:'anon')+'.';
  pause();P.run=null;P.res=null;P.view='setup';P.ask=null;P.msg=null;P.open=false;P.draft=blank();
  loadState();
 };
 const bank=()=>BUILTIN.concat(P.custom);
 const nEff=()=>{const N=bank().length;return P.cfg.n==='all'||P.cfg.n>=N?N:P.cfg.n};
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const saveCfg=()=>sv('cfg',P.cfg);

 /* ---------- Cronômetro por questão ---------- */
 const cur=r=>r.qs[r.i];
 const locked=r=>r.when==='each'&&!!r.done[cur(r).id];
 function pause(){const r=P.run;if(!r||r.t0==null)return;r.ms[r.tid]=(r.ms[r.tid]||0)+(now()-r.t0);r.t0=null}
 function resume(){const r=P.run;if(!r||r.t0!=null||P.view!=='run'||locked(r))return;r.tid=cur(r).id;r.t0=now()}
 const spent=(r,id)=>(r.ms[id]||0)+(r.t0!=null&&r.tid===id?now()-r.t0:0);
 const total=r=>r.qs.reduce((s,x)=>s+spent(r,x.id),0);
 // Atualiza só os relógios na tela. Pausa se a aba ficar oculta, se o aluno sair desta seção ou se houver uma pergunta aberta.
 setInterval(()=>{
  const r=P.run;if(P.view!=='run'||!r)return;
  if(!document.getElementById('pv-root')||document.hidden||P.ask){pause();return}
  if(r.t0==null)resume();
  const a=document.getElementById('pv-clock'),b=document.getElementById('pv-total');
  if(a)a.textContent=fmt(spent(r,cur(r).id));
  if(b)b.textContent=fmt(total(r));
 },250);

 /* ---------- Ações ---------- */
 function start(list){
  P.run={qs:list,i:0,ans:{},ms:{},done:{},when:P.cfg.when,mode:P.cfg.mode,t0:null,tid:null};
  P.view='run';P.ask=null;P.res=null;resume();
 }
 function finish(){
  const r=P.run;pause();
  const items=r.qs.map(x=>{const a=r.ans[x.id],bl=a==null;return{q:x,a:bl?null:a,ok:!bl&&a===x.correta,blank:bl,ms:Math.round(r.ms[x.id]||0)}});
  const ok=items.filter(i=>i.ok).length,bl=items.filter(i=>i.blank).length;
  P.res={items,ok,blank:bl,wrong:items.length-ok-bl,ms:items.reduce((s,i)=>s+i.ms,0),when:r.when,mode:r.mode};
  P.hist.unshift({t:Date.now(),mode:r.mode,when:r.when,n:items.length,ok,ms:P.res.ms,it:items.map(i=>[i.q.id,i.a==null?-1:i.a,i.ok?1:0,i.ms])});
  P.hist=P.hist.slice(0,30);sv('hist',P.hist);
  P.run=null;P.view='result';P.ask=null;
 }
 function refresh(o){
  o=o||{};const y=window.scrollY;render();
  window.scrollTo(0,o.top?0:y);
  const el=o.sel?document.querySelector(o.sel):null;
  if(el)el.focus({preventScroll:true});
  if(o.fb){const f=document.getElementById('pv-fb');if(f)f.scrollIntoView({block:'nearest'})}
 }
 function dl(name,text){
  try{const u=URL.createObjectURL(new Blob([text],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000)}catch(_){}
 }
 const exportQ=q=>({materia:q.materia,assunto:q.assunto,ano:q.ano||'',enunciado:q.enunciado,imagem:q.imagem,alternativas:q.alternativas,correta:L[q.correta],explicacao:q.explicacao});
 const TEMPLATE=[{materia:'Matemática',assunto:'Probabilidade',ano:2,enunciado:'Escreva aqui o enunciado da questão.',imagem:'',alternativas:['Alternativa A','Alternativa B','Alternativa C','Alternativa D'],correta:'B',explicacao:'Explique por que a alternativa B é a correta.'}];

 function addDraft(){
  const D=P.draft,alts=[D.a0,D.a1,D.a2,D.a3,D.a4].map(s=>s.trim());
  let last=-1;alts.forEach((a,i)=>{if(a)last=i});
  if(D.correta==='')return{err:'marque qual alternativa é a correta'};
  const r=norm({materia:D.materia,assunto:D.assunto,ano:D.ano,enunciado:D.enunciado,imagem:D.imagem,alternativas:alts.slice(0,last+1),correta:+D.correta,explicacao:D.explicacao});
  if(r.err)return r;
  if(bank().some(x=>key(x)===key(r.q)))return{err:'essa questão já existe no banco'};
  if(P.custom.length>=500)return{err:'limite de 500 questões próprias atingido'};
  return r;
 }
 function importText(txt){
  let data;try{data=JSON.parse(txt)}catch(_){return{t:'err',s:'O arquivo não é um JSON válido.'}}
  const list=Array.isArray(data)?data:(data&&Array.isArray(data.questoes)?data.questoes:null);
  if(!list)return{t:'err',s:'Use uma lista de questões (veja o modelo JSON).'};
  let add=0,dup=0;const errs=[];
  list.forEach((o,i)=>{
   const r=norm(o);
   if(r.err){errs.push('questão '+(i+1)+': '+r.err);return}
   if(bank().some(x=>key(x)===key(r.q))){dup++;return}
   if(P.custom.length>=500){errs.push('limite de 500 questões atingido');return}
   P.custom.push(r.q);add++;
  });
  sv('custom',P.custom);
  let s=add+' questão(ões) importada(s).';
  if(dup)s+=' '+dup+' já existia(m).';
  if(errs.length)s+=' Ignoradas: '+errs.slice(0,3).join('; ')+(errs.length>3?' e mais '+(errs.length-3):'')+'.';
  return{t:add?'ok':'err',s};
 }

 function act(a,v,b){
  const r=P.run,c=P.cfg;
  switch(a){
   case'mode':c.mode=v;c.when=v==='prova'?'end':'each';saveCfg();return refresh();
   case'when':c.when=v;saveCfg();return refresh();
   case'n':c.n=v==='all'?'all':+v;saveCfg();return refresh();
   case'ano':c.ano=+v;saveCfg();return refresh();
   case'shuf':c.shuffle=!c.shuffle;saveCfg();return refresh();
   case'start':{const all=bank();if(!all.length)return;start((c.shuffle?shuf(all):all.slice()).slice(0,nEff()));return refresh({top:1,sel:'#pv-focus'})}
   case'pick':{if(!r||locked(r))return;r.ans[cur(r).id]=+v;return refresh({sel:'[data-pv="pick"][data-i="'+(+v)+'"]'})}
   case'confirm':{if(!r||r.when!=='each'||r.ans[cur(r).id]==null||locked(r))return;pause();r.done[cur(r).id]=true;return refresh({sel:'[data-pv="next"]',fb:1})}
   case'next':{if(!r)return;if(r.i<r.qs.length-1){pause();r.i++;resume();return refresh({top:1,sel:'#pv-focus'})}if(r.when==='each'&&r.done[cur(r).id]){finish();return refresh({top:1,sel:'#pv-focus'})}return}
   case'prev':{if(!r||r.when!=='end'||r.i===0)return;pause();r.i--;resume();return refresh({top:1,sel:'#pv-focus'})}
   case'goto':{if(!r||r.when!=='end')return;pause();r.i=Math.max(0,Math.min(r.qs.length-1,+v));resume();return refresh({top:1,sel:'#pv-focus'})}
   case'ask-finish':if(r){pause();P.ask='finish';return refresh()}return;
   case'ask-quit':if(r){pause();P.ask='quit';return refresh()}return;
   case'ask-no':P.ask=null;resume();return refresh();
   case'finish':if(r){finish();return refresh({top:1,sel:'#pv-focus'})}return;
   case'quit':P.run=null;P.view='setup';P.ask=null;return refresh({top:1,sel:'#pv-focus'});
   case'retry':{if(!P.res)return;const list=P.res.items.filter(i=>!i.ok).map(i=>i.q);if(!list.length)return;start(shuf(list));return refresh({top:1,sel:'#pv-focus'})}
   case'again':case'home':P.view='setup';P.res=null;return refresh({top:1,sel:'#pv-focus'});
   case'add-toggle':P.open=!P.open;P.msg=null;return refresh();
   case'add-save':{const x=addDraft();if(x.err){P.msg={t:'err',s:'Não foi possível salvar: '+x.err+'.'};return refresh({sel:'#pv-msg'})}
    P.custom.push(x.q);sv('custom',P.custom);P.draft=blank();P.msg={t:'ok',s:'Questão adicionada. O banco agora tem '+bank().length+' questões.'};return refresh({sel:'#pv-msg'})}
   case'del':{P.custom=P.custom.filter(q=>q.id!==v);sv('custom',P.custom);P.msg={t:'ok',s:'Questão removida.'};return refresh()}
   case'export':{if(!P.custom.length)return;dl('cotilpath-minhas-questoes.json',JSON.stringify(P.custom.map(exportQ),null,2));return}
   case'template':dl('cotilpath-modelo-de-questao.json',JSON.stringify(TEMPLATE,null,2));return;
   case'import':{const f=document.getElementById('pv-file');if(f)f.click();return}
   case'hist-clear':P.hist=[];sv('hist',P.hist);return refresh();
  }
 }

 /* ---------- Telas ---------- */
 const seg=(a,curv,items,label)=>`<div class="pv-seg" role="group" aria-label="${label}">${items.map(i=>`<button type="button" class="pv-chip" data-pv="${a}" data-v="${i[0]}" aria-pressed="${String(curv)===String(i[0])}">${i[1]}</button>`).join('')}</div>`;

 function setupView(){
  const c=P.cfg,N=bank().length,curN=(c.n==='all'||c.n>=N)?'all':c.n,ne=nEff();
  const sizes=[[5,'5 questões'],[10,'10 questões']].filter(x=>x[0]<N).concat([['all','Todas ('+N+')']]);
  const lastH=P.hist.slice(0,5);
  const D=P.draft;
  const fld=(id,label,inner)=>`<div><label class="text-sm font-semibold" for="pvf-${id}">${label}</label>${inner}</div>`;
  const form=P.open?`<div class="pv-form mt-5">
    <h3 class="text-lg font-bold">Nova questão</h3>
    <p class="pv-hint">Preencha o enunciado, de 2 a 5 alternativas e marque a correta. Só questões de alternativas por enquanto.</p>
    <div class="grid sm:grid-cols-3 gap-3 mt-3">
     ${fld('materia','Matéria',`<input id="pvf-materia" class="inp mt-1" data-pvf="materia" maxlength="60" value="${esc(D.materia)}">`)}
     ${fld('assunto','Assunto (opcional)',`<input id="pvf-assunto" class="inp mt-1" data-pvf="assunto" maxlength="80" value="${esc(D.assunto)}">`)}
     ${fld('ano','Ano indicado (opcional)',`<select id="pvf-ano" class="inp mt-1" data-pvf="ano">${[['','Sem indicação'],['1','1º ano'],['2','2º ano'],['3','3º ano']].map(o=>`<option value="${o[0]}" ${D.ano===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select>`)}
    </div>
    <div class="mt-3">${fld('enunciado','Enunciado',`<textarea id="pvf-enunciado" class="inp mt-1" rows="4" data-pvf="enunciado" maxlength="3000">${esc(D.enunciado)}</textarea>`)}</div>
    <div class="mt-3"><p class="text-sm font-semibold" id="pv-alt-h">Alternativas (marque o círculo da correta)</p>
    ${[0,1,2,3,4].map(k=>`<div class="flex items-center gap-2 mt-2"><input type="radio" name="pvf-correta" value="${k}" data-pvf="correta" aria-label="A alternativa ${L[k]} é a correta" ${D.correta===String(k)?'checked':''}><label for="pvf-a${k}" class="font-semibold" style="width:1.2rem">${L[k]}</label><input id="pvf-a${k}" class="inp" data-pvf="a${k}" maxlength="500" placeholder="${k<2?'Obrigatória':'Opcional'}" value="${esc(D['a'+k])}"></div>`).join('')}</div>
    <div class="grid sm:grid-cols-2 gap-3 mt-3">
     ${fld('explicacao','Explicação (opcional)',`<textarea id="pvf-explicacao" class="inp mt-1" rows="3" data-pvf="explicacao" maxlength="1500">${esc(D.explicacao)}</textarea>`)}
     ${fld('imagem','Endereço de uma imagem (opcional)',`<input id="pvf-imagem" class="inp mt-1" data-pvf="imagem" maxlength="2000" placeholder="https://…" value="${esc(D.imagem)}">`)}
    </div>
    <div class="flex flex-wrap gap-2 mt-4"><button type="button" class="btn btn-p" data-pv="add-save">Salvar questão</button><button type="button" class="btn btn-g" data-pv="add-toggle">Fechar</button></div>
   </div>`:'';
  const mine=P.custom.length?`<ul class="mt-4 space-y-2">${P.custom.slice(0,20).map(q=>`<li class="flex items-center gap-3 rounded-xl px-4 py-2" style="background:var(--soft)"><span class="flex-1 text-sm">${esc(cut(q.enunciado,90))}</span><button type="button" class="btn btn-g" style="padding:.3rem .7rem" data-pv="del" data-v="${esc(q.id)}" aria-label="Remover a questão: ${esc(cut(q.enunciado,40))}">Remover</button></li>`).join('')}</ul>${P.custom.length>20?`<p class="pv-hint">Mostrando 20 de ${P.custom.length}.</p>`:''}`:'';
  return `<div id="pv-root" class="space-y-5">
   <div class="card p-6 md:p-7">
    <h2 id="pv-focus" tabindex="-1" class="text-2xl font-extrabold">Sistema de provas</h2>
    <p class="muted mt-2 max-w-xl">Responda questões de alternativas, veja se acertou e confira o tempo que levou em cada uma.</p>
    <div class="mt-6"><p class="font-semibold">Tipo</p>${seg('mode',c.mode,[['lista','Lista de exercícios'],['prova','Prova']],'Tipo')}</div>
    <div class="mt-5"><p class="font-semibold">Quando ver o resultado</p>${seg('when',c.when,[['each','Depois de cada questão'],['end','Só no fim da prova']],'Quando ver o resultado')}
     <p class="pv-hint">${c.when==='each'?'Você confirma a resposta e vê na hora se acertou. Depois de confirmar, não dá para voltar.':'Você pode ir e voltar entre as questões e mudar as respostas. O resultado aparece quando finalizar.'}</p></div>
    <div class="mt-5"><p class="font-semibold">Quantidade</p>${seg('n',curN,sizes,'Quantidade de questões')}</div>
    <div class="mt-5"><p class="font-semibold">Seu ano no ensino médio</p>${seg('ano',c.ano,[[0,'Não informar'],[1,'1º ano'],[2,'2º ano'],[3,'3º ano']],'Seu ano')}
     <p class="pv-hint">Se informar, avisamos quando uma questão for de um ano à frente do seu.</p></div>
    <div class="mt-5"><button type="button" class="pv-chip" data-pv="shuf" aria-pressed="${c.shuffle}">Ordem aleatória: ${c.shuffle?'ligada':'desligada'}</button></div>
    <div class="mt-6"><button type="button" class="btn btn-p text-lg" style="padding:.8rem 1.6rem" data-pv="start" ${N?'':'disabled'}>Começar ${c.mode==='prova'?'prova':'lista'} com ${ne} questões</button></div>
   </div>
   <div class="card p-6 md:p-7">
    <div class="flex items-baseline justify-between flex-wrap gap-2"><h3 class="text-xl font-extrabold">Últimos resultados</h3>${lastH.length?`<button type="button" class="btn btn-g" style="padding:.3rem .7rem" data-pv="hist-clear">Limpar</button>`:''}</div>
    ${lastH.length?`<ul class="mt-4 space-y-2">${lastH.map(h=>`<li class="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl px-4 py-2" style="background:var(--soft)"><strong>${h.ok} de ${h.n} acertos</strong><span class="muted text-sm">${h.mode==='prova'?'Prova':'Lista'} · ${new Date(h.t).toLocaleDateString('pt-BR')} · tempo ${fmt(h.ms)}</span></li>`).join('')}</ul>`:`<p class="muted mt-2">Você ainda não fez nenhuma prova. Seus resultados aparecem aqui.</p>`}
   </div>
   <div class="card p-6 md:p-7">
    <h3 class="text-xl font-extrabold">Banco de questões</h3>
    <p class="muted mt-2 max-w-xl">${BUILTIN.length} questões de exemplo de Matemática${P.custom.length?` e ${P.custom.length} adicionada${P.custom.length>1?'s':''} por você`:''}. Adicione as suas ou importe um arquivo JSON. O banco grande, classificado por dificuldade e conteúdo, vem no item 5 do roadmap.</p>
    <div class="flex flex-wrap gap-2 mt-4">
     <button type="button" class="btn btn-g" data-pv="add-toggle" aria-expanded="${P.open}">${P.open?'Fechar formulário':'Adicionar questão'}</button>
     <button type="button" class="btn btn-g" data-pv="import">Importar JSON</button>
     <button type="button" class="btn btn-g" data-pv="export" ${P.custom.length?'':'disabled'}>Exportar minhas questões</button>
     <button type="button" class="btn btn-g" data-pv="template">Baixar modelo JSON</button>
    </div>
    <input type="file" id="pv-file" accept=".json,application/json" hidden>
    ${P.msg?`<p id="pv-msg" tabindex="-1" class="pv-msg ${P.msg.t}" role="status">${esc(P.msg.s)}</p>`:''}
    ${form}${mine}
   </div></div>`;
 }

 function runView(){
  const r=P.run,q=cur(r),n=r.qs.length,each=r.when==='each',sel=r.ans[q.id],done=each&&!!r.done[q.id],last=r.i===n-1;
  const answered=r.qs.filter(x=>each?r.done[x.id]:r.ans[x.id]!=null).length;
  const warn=q.ano&&P.cfg.ano&&q.ano>P.cfg.ano?`<p class="pv-note" role="note">Esta questão é de nível do ${q.ano}º ano. Se você não acertar, tudo bem.</p>`:'';
  const opts=q.alternativas.map((t,k)=>{
   let cls='pv-opt',tag='';
   if(done){if(k===q.correta){cls+=' ok';tag='<span class="pv-tag">✓ Correta</span>'}else if(k===sel){cls+=' bad';tag='<span class="pv-tag">✗ Sua resposta</span>'}}
   return `<button type="button" role="radio" aria-checked="${sel===k}" class="${cls}" data-pv="pick" data-i="${k}" ${done?'disabled':''}><span class="pv-l" aria-hidden="true">${L[k]}</span><span class="pv-t">${esc(t)}</span>${tag}</button>`;
  }).join('');
  let fb='';
  if(done){const ok=sel===q.correta;fb=`<div id="pv-fb" class="pv-fb ${ok?'ok':'bad'}" role="status"><strong>${ok?'Acertou!':'Errou.'}</strong> ${ok?'':`A alternativa correta é a ${L[q.correta]}. `}Você levou ${fmt(r.ms[q.id]||0)} nesta questão.</div>${q.explicacao?`<div class="pv-exp"><strong>Explicação</strong><p>${br(q.explicacao)}</p></div>`:''}`}
  const ctl=each
   ?(done?`<button type="button" class="btn btn-p" data-pv="next">${last?'Ver resultado':'Próxima questão'}</button>`:`<button type="button" class="btn btn-p" data-pv="confirm" ${sel==null?'disabled':''}>Confirmar resposta</button>`)
   :`<button type="button" class="btn btn-g" data-pv="prev" ${r.i===0?'disabled':''}>Anterior</button>${last?'':`<button type="button" class="btn btn-g" data-pv="next">Próxima</button>`}<button type="button" class="btn btn-p" data-pv="ask-finish">Finalizar prova</button>`;
  const pal=each?'':`<div class="pv-pal" role="group" aria-label="Ir para a questão">${r.qs.map((x,i)=>`<button type="button" class="pv-pn ${r.ans[x.id]!=null?'on':''}" data-pv="goto" data-i="${i}" ${i===r.i?'aria-current="step"':''} aria-label="Questão ${i+1}, ${r.ans[x.id]!=null?'respondida':'sem resposta'}">${i+1}</button>`).join('')}</div>`;
  const ask=P.ask==='finish'
   ?`<div class="pv-ask" role="group" aria-label="Finalizar prova"><p><strong>Finalizar a prova?</strong> Você respondeu ${answered} de ${n} questões${answered<n?'. As demais contam como em branco':''}.</p><div class="flex flex-wrap gap-2"><button type="button" class="btn btn-p" data-pv="finish">Finalizar e ver resultado</button><button type="button" class="btn btn-g" data-pv="ask-no">Continuar a prova</button></div></div>`
   :P.ask==='quit'
   ?`<div class="pv-ask" role="group" aria-label="Sair da prova"><p><strong>Sair agora?</strong> O que você respondeu até aqui não será salvo.</p><div class="flex flex-wrap gap-2"><button type="button" class="btn btn-p" data-pv="quit">Sair sem salvar</button><button type="button" class="btn btn-g" data-pv="ask-no">Continuar</button></div></div>`:'';
  return `<div id="pv-root" class="space-y-3">
   <div class="card p-6 md:p-7">
    <div class="flex flex-wrap items-center justify-between gap-3"><h2 id="pv-focus" tabindex="-1" class="text-2xl font-extrabold">Questão ${r.i+1} de ${n}</h2>
     <p class="pv-clk muted text-sm">Esta questão <b id="pv-clock">${fmt(spent(r,q.id))}</b> · Total <b id="pv-total">${fmt(total(r))}</b></p></div>
    <div class="bar mt-4" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${answered}" aria-label="Questões respondidas"><i style="width:${Math.round(answered/n*100)}%"></i></div>
    <p class="muted text-sm mt-1">${answered} de ${n} respondidas</p>
    ${pal}
    <p class="muted text-sm mt-5">${esc(q.materia)}</p>
    ${warn}
    <p class="pv-q mt-2">${br(q.enunciado)}</p>
    ${q.imagem?`<img class="pv-img" src="${esc(q.imagem)}" alt="Imagem da questão" loading="lazy">`:''}
    <div class="pv-opts mt-4" role="radiogroup" aria-label="Alternativas">${opts}</div>
    ${fb}
    <div class="flex flex-wrap items-center gap-2 mt-6">${ctl}<span class="grow"></span><button type="button" class="btn btn-g" data-pv="ask-quit">Sair</button></div>
    ${ask}
   </div>
   <p class="muted text-xs px-2">Atalhos: as teclas A a E escolhem a alternativa${each?'; Enter confirma e avança':'; as setas mudam de questão'}.</p></div>`;
 }

 function resultView(){
  const R=P.res,n=R.items.length,pc=Math.round(R.ok/n*100),slow=R.items.reduce((m,x,i)=>x.ms>R.items[m].ms?i:m,0);
  const stat=(a,b)=>`<div class="rounded-2xl p-4" style="background:var(--soft)"><div class="text-3xl font-extrabold">${a}</div><div class="muted text-sm">${b}</div></div>`;
  const rows=R.items.map((it,i)=>{
   const st=it.ok?['ok','✓ Acertou']:it.blank?['blank','Em branco']:['bad','✗ Errou'];
   return `<details class="pv-row"><summary><span class="pv-st ${st[0]}">${st[1]}</span><span class="pv-sum"><strong>Questão ${i+1}.</strong> ${esc(cut(it.q.enunciado,80))}</span><span class="pv-tm muted text-sm">${fmt(it.ms)}</span></summary>
    <div class="pv-body"><p>${br(it.q.enunciado)}</p>
     <p><strong>Sua resposta:</strong> ${it.blank?'não respondida':L[it.a]+') '+esc(it.q.alternativas[it.a])}</p>
     <p><strong>Resposta correta:</strong> ${L[it.q.correta]}) ${esc(it.q.alternativas[it.q.correta])}</p>
     ${it.q.explicacao?`<div class="pv-exp"><strong>Explicação</strong><p>${br(it.q.explicacao)}</p></div>`:''}</div></details>`;
  }).join('');
  return `<div id="pv-root" class="space-y-5">
   <div class="card p-6 md:p-7">
    <h2 id="pv-focus" tabindex="-1" class="text-2xl font-extrabold">Você acertou ${R.ok} de ${n} (${pc}%)</h2>
    <p class="muted mt-1">${R.mode==='prova'?'Prova':'Lista de exercícios'} finalizada.</p>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">${stat(R.ok,'acertos')}${stat(R.wrong,'erros')}${stat(R.blank,'em branco')}${stat(fmt(R.ms),'tempo total')}</div>
    <p class="muted text-sm mt-4">Tempo médio por questão: <b>${fmt(R.ms/n)}</b> · a que mais demorou foi a questão ${slow+1} (${fmt(R.items[slow].ms)}).</p>
    <div class="flex flex-wrap gap-2 mt-5">${R.wrong+R.blank?`<button type="button" class="btn btn-p" data-pv="retry">Refazer as ${R.wrong+R.blank} que não acertei</button>`:''}<button type="button" class="btn ${R.wrong+R.blank?'btn-g':'btn-p'}" data-pv="again">Nova prova</button></div>
   </div>
   <div class="card p-6 md:p-7"><h3 class="text-xl font-extrabold">Questão por questão</h3><p class="muted text-sm mt-1">Abra cada item para ver sua resposta, a correta e a explicação.</p><div class="mt-4 space-y-2">${rows}</div></div></div>`;
 }

 window.pvView=function(){return P.view==='run'&&P.run?runView():P.view==='result'&&P.res?resultView():setupView()};

 /* ---------- Eventos ---------- */
 document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-pv]');
  if(b)act(b.dataset.pv,b.dataset.v!=null?b.dataset.v:b.dataset.i,b);
 });
 const draftSet=e=>{const t=e.target;if(t&&t.dataset&&t.dataset.pvf){P.draft[t.dataset.pvf]=t.value}};
 document.addEventListener('input',draftSet);
 document.addEventListener('change',e=>{
  draftSet(e);
  const t=e.target;
  if(t&&t.id==='pv-file'&&t.files&&t.files[0]){
   const f=t.files[0];
   if(f.size>2e6){P.msg={t:'err',s:'O arquivo é grande demais (máximo de 2 MB).'};t.value='';return refresh({sel:'#pv-msg'})}
   const fr=new FileReader();
   fr.onload=()=>{P.msg=importText(String(fr.result));refresh({sel:'#pv-msg'})};
   fr.onerror=()=>{P.msg={t:'err',s:'Não foi possível ler o arquivo.'};refresh({sel:'#pv-msg'})};
   fr.readAsText(f);t.value='';
  }
 });
 document.addEventListener('keydown',e=>{
  const r=P.run;
  if(P.view!=='run'||!r||P.ask||e.ctrlKey||e.metaKey||e.altKey||!document.getElementById('pv-root'))return;
  const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
  const k=e.key.toLowerCase(),q=cur(r);let i=-1;
  if(/^[a-e]$/.test(k))i='abcde'.indexOf(k);else if(/^[1-5]$/.test(k))i=+k-1;
  if(i>=0&&i<q.alternativas.length){e.preventDefault();act('pick',i);return}
  if(e.key==='Enter'&&!(t&&/^(BUTTON|SUMMARY|A)$/.test(t.tagName))&&r.when==='each'){e.preventDefault();act(r.done[q.id]?'next':'confirm');return}
  if(r.when==='end'&&e.key==='ArrowRight'){e.preventDefault();act('next')}
  if(r.when==='end'&&e.key==='ArrowLeft'){e.preventDefault();act('prev')}
 });
})();

/* ===== Animações extras (adicionadas) ===== */
(function(){
 // 1) Barra de gradiente à esquerda da página inicial: a cor muda conforme a rolagem
 const bar=document.createElement('div');bar.id='grad-bar';bar.setAttribute('aria-hidden','true');
 const upd=()=>{const m=document.documentElement.scrollHeight-innerHeight,p=m>0?Math.min(1,Math.max(0,scrollY/m)):0;bar.style.setProperty('--h',Math.round(225+p*360))};
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);

 // 2) Brinquedos ao fundo da página de estudos
 const SV=(b,c)=>`<svg ${c?`class="${c}" `:''}viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;
 const bear=SV(`<g stroke="#7a4a2b" stroke-width="3" stroke-linejoin="round"><circle cx="28" cy="26" r="10" fill="#c98a56"/><circle cx="72" cy="26" r="10" fill="#c98a56"/><ellipse cx="50" cy="76" rx="24" ry="20" fill="#c98a56"/><circle cx="50" cy="42" r="23" fill="#d99a66"/><ellipse cx="50" cy="50" rx="10" ry="8" fill="#f3d3b0"/></g><circle cx="42" cy="38" r="2.5" fill="#4a2a14"/><circle cx="58" cy="38" r="2.5" fill="#4a2a14"/><ellipse cx="50" cy="47" rx="3.5" ry="2.5" fill="#4a2a14"/>`);
 const duck=SV(`<g stroke="#b8860b" stroke-width="3" stroke-linejoin="round"><ellipse cx="46" cy="70" rx="32" ry="20" fill="#ffd43b"/><circle cx="62" cy="38" r="18" fill="#ffd43b"/><path d="M78 40 L96 44 L78 51Z" fill="#ff922b" stroke="#d9480f"/><path d="M26 66 Q40 80 52 64" fill="none"/></g><circle cx="67" cy="33" r="2.5" fill="#333"/>`);
 const car=SV(`<path d="M8 62 L22 62 L32 44 L66 44 L78 62 L94 62 L94 76 L8 76Z" fill="#ff6b6b" stroke="#c92a2a" stroke-width="3" stroke-linejoin="round"/><path d="M36 48 L62 48 L68 60 L30 60Z" fill="#a5d8ff" stroke="#1c7ed6" stroke-width="2.5" stroke-linejoin="round"/><g fill="#343a40" stroke="#212529" stroke-width="3"><circle cx="28" cy="78" r="10"/><circle cx="74" cy="78" r="10"/></g><g fill="#ced4da"><circle cx="28" cy="78" r="4"/><circle cx="74" cy="78" r="4"/></g>`);
 const blocks=SV(`<g stroke-width="3" stroke-linejoin="round"><rect x="10" y="62" width="36" height="30" rx="3" fill="#74c0fc" stroke="#1971c2"/><rect x="50" y="62" width="36" height="30" rx="3" fill="#ffd43b" stroke="#e67700"/><rect x="28" y="30" width="36" height="30" rx="3" fill="#ff8787" stroke="#c92a2a" transform="rotate(-8 46 45)"/></g><circle cx="28" cy="77" r="5" fill="#fff"/><circle cx="68" cy="77" r="5" fill="#fff"/><path d="M46 38 l3 6 6 1 -4 4 1 6 -6 -3 -6 3 1 -6 -4 -4 6 -1z" fill="#fff" transform="rotate(-8 46 45)"/>`);
 const rocket=SV(`<g stroke-width="3" stroke-linejoin="round"><path d="M50 6 C70 22 72 52 66 70 L34 70 C28 52 30 22 50 6Z" fill="#f1f3f5" stroke="#495057"/><circle cx="50" cy="38" r="8" fill="#74c0fc" stroke="#1971c2"/><path d="M34 56 L18 78 L36 72Z" fill="#ff6b6b" stroke="#c92a2a"/><path d="M66 56 L82 78 L64 72Z" fill="#ff6b6b" stroke="#c92a2a"/><path d="M42 74 L50 94 L58 74Z" fill="#ffa94d" stroke="#e8590c"/></g>`);
 const balloon=SV(`<path d="M50 8 C76 8 80 40 62 58 L50 62 L38 58 C20 40 24 8 50 8Z" fill="#da77f2" stroke="#9c36b5" stroke-width="3" stroke-linejoin="round"/><path d="M45 66 L55 66 L50 59Z" fill="#9c36b5"/><path d="M50 66 C42 76 58 84 50 96" fill="none" stroke="#868e96" stroke-width="2.5"/><path d="M34 24 Q38 14 48 14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`);
 const top=SV(`<rect x="44" y="6" width="12" height="12" rx="3" fill="#868e96" stroke="#495057" stroke-width="3"/><path d="M14 38 Q50 14 86 38 L50 92Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="3" stroke-linejoin="round"/><path d="M22 42 Q50 54 78 42" fill="none" stroke="#fcc419" stroke-width="5" stroke-linecap="round"/>`);
 const robot=SV(`<g stroke-width="3" stroke-linejoin="round"><line x1="50" y1="8" x2="50" y2="18" stroke="#495057"/><circle cx="50" cy="6" r="4" fill="#ff6b6b" stroke="#c92a2a"/><rect x="26" y="18" width="48" height="34" rx="8" fill="#adb5bd" stroke="#495057"/><circle cx="40" cy="34" r="6" fill="#ffe066" stroke="#e67700"/><circle cx="60" cy="34" r="6" fill="#ffe066" stroke="#e67700"/><rect x="38" y="44" width="24" height="4" rx="2" fill="#495057" stroke="none"/><rect x="30" y="56" width="40" height="32" rx="6" fill="#74c0fc" stroke="#1971c2"/><rect x="12" y="58" width="12" height="24" rx="5" fill="#adb5bd" stroke="#495057"/><rect x="76" y="58" width="12" height="24" rx="5" fill="#adb5bd" stroke="#495057"/></g>`);
 const ball=SV(`<path d="M50 12 A38 38 0 0 1 83 31 L50 50Z" fill="#ff6b6b"/><path d="M83 31 A38 38 0 0 1 83 69 L50 50Z" fill="#ffd43b"/><path d="M83 69 A38 38 0 0 1 50 88 L50 50Z" fill="#51cf66"/><path d="M50 88 A38 38 0 0 1 17 69 L50 50Z" fill="#339af0"/><path d="M17 69 A38 38 0 0 1 17 31 L50 50Z" fill="#ff6b6b"/><path d="M17 31 A38 38 0 0 1 50 12 L50 50Z" fill="#ffd43b"/><circle cx="50" cy="50" r="38" fill="none" stroke="#495057" stroke-width="3"/>`,'t-spin');
 const kite=SV(`<path d="M50 6 L80 38 L50 78 L20 38Z" fill="#ff922b" stroke="#d9480f" stroke-width="3" stroke-linejoin="round"/><path d="M50 6 L50 78 M20 38 L80 38" stroke="#d9480f" stroke-width="2.5"/><path d="M50 78 C40 86 60 90 48 98" fill="none" stroke="#868e96" stroke-width="2.5"/>`);
 const TOYS=[
  [bear,'t-float','left:2%;top:58%;width:88px;animation-duration:7s;animation-delay:-2s'],
  [balloon,'t-sway','left:1%;top:30%;width:66px;animation-duration:8s;animation-delay:-4s'],
  [kite,'t-sway','left:22%;top:66%;width:74px;animation-duration:9s;animation-delay:-1s'],
  [duck,'t-wobble','left:12%;top:80%;width:78px;animation-duration:5s;animation-delay:-3s'],
  [car,'t-drive','left:30%;top:84%;width:96px;animation-duration:6s;animation-delay:-2s'],
  [blocks,'t-bounce','left:50%;top:78%;width:80px;animation-duration:5.5s;animation-delay:-1s'],
  [top,'t-top','left:66%;top:82%;width:62px;animation-duration:1.6s;animation-delay:-.5s'],
  [robot,'t-wobble','left:80%;top:76%;width:86px;animation-duration:6s;animation-delay:-4s'],
  [ball,'t-bounce','left:92%;top:84%;width:68px;animation-duration:4.5s;animation-delay:-2s'],
  [rocket,'t-float','left:90%;top:40%;width:80px;animation-duration:8s;animation-delay:-5s']];
 const toys=document.createElement('div');toys.id='toys';toys.setAttribute('aria-hidden','true');
 toys.innerHTML=TOYS.map(t=>`<div class="toy ${t[1]}" style="${t[2]}">${t[0]}</div>`).join('');

 // 3) Encaixa nos desenhos de tela existentes sem alterar a função original
 const base=render;
 render=function(){
  base();
  const home=S.view==='home',dash=S.view==='dash';
  if(home){if(!bar.isConnected)document.body.appendChild(bar);upd()}else bar.remove();
  if(dash){if(!toys.isConnected)document.body.appendChild(toys)}else toys.remove();
  document.body.classList.toggle('toys-on',dash);
 };
})();

/* ===== Animação contínua do logo: o brilho corre devagar e inverte no hover (adicionado) ===== */
(function(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const canHover=matchMedia('(hover:hover)').matches;
 const SPEED=100; // % por segundo (um ciclo completo = 200%, cerca de 2 s)
 let ph=0,v=-1,t0=performance.now();
 function tick(t){
  const dt=Math.min(.1,(t-t0)/1000);t0=t;
  const el=document.querySelector('.hdr .brand');
  if(el){
   const target=(canHover&&el.matches(':hover'))?1:-1;
   v+=(target-v)*(1-Math.exp(-dt*5)); // inversão suave
   ph=((ph+v*SPEED*dt)%200+200)%200;
   el.style.backgroundPosition=ph+'% 50%';
  }
  requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
})();
setInterval(()=>{const el=document.getElementById('cd');if(el&&el.textContent!==cd())el.textContent=cd()},30000); // mantém o contador certo se a aba ficar aberta na virada do dia

/* ===== Caixa "O que muda no seu estudo": entra de lado ao chegar nela, com fumaça (adicionado) ===== */
(function(){
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let shown=false,io=null;
 function smoke(wrap,box){
  const layer=wrap.querySelector('.feat-smoke'),t0=performance.now();let last=0;
  (function loop(t){
   if(!wrap.isConnected)return;
   if(t-last>40){
    last=t;
    const wr=wrap.getBoundingClientRect(),br=box.getBoundingClientRect();
    if(br.right>0){
     const edge=Math.max(br.left,0)-wr.left; // borda de trás da caixa (ou a borda da tela, enquanto ela ainda entra)
     for(let k=0;k<2;k++){
      const s=70+Math.random()*90,x=edge-Math.random()*90,y=(br.top-wr.top)+(Math.random()*1.2-.1)*br.height;
      const p=document.createElement('div');p.className='puff';
      p.style.cssText=`width:${s}px;height:${s}px;left:${x-s/2}px;top:${y-s/2}px;--dx:${-(20+Math.random()*50)}px;--dy:${-(10+Math.random()*50)}px`;
      p.addEventListener('animationend',()=>p.remove());layer.appendChild(p);
     }
    }
   }
   if(t-t0<1600)requestAnimationFrame(loop);
  })(t0);
 }
 const base=render;
 render=function(){
  base();
  if(io){io.disconnect();io=null}
  if(S.view!=='home'){shown=false;return}
  const wrap=document.querySelector('.feat-wrap'),box=wrap&&wrap.querySelector('.feat-box');
  if(!box||shown||reduce)return;           // já apareceu (ex.: troca de aba): fica visível, sem repetir a animação
  box.classList.add('pre');
  io=new IntersectionObserver(es=>{
   if(!es.some(e=>e.isIntersecting))return;
   io.disconnect();io=null;shown=true;
   box.classList.remove('pre');box.classList.add('go');smoke(wrap,box);
  },{threshold:.25});
  io.observe(wrap);
 };
})();

/* ===== Blog de exercícios: dados fictícios só para apresentação (adicionado) ===== */
const BL_G=['linear-gradient(135deg,#8b5cf6,#22d3ee)','linear-gradient(135deg,#f472b6,#fb923c)','linear-gradient(135deg,#34d399,#22d3ee)','linear-gradient(135deg,#6366f1,#a78bfa)','linear-gradient(135deg,#f43f5e,#fb923c)','linear-gradient(135deg,#0ea5e9,#6366f1)'];
const BLOG={
 cats:['Todos','Matemática','Linguagens','Natureza','Humanas','Redação'],
 posts:[
 {id:'p1',cat:'Matemática',tag:'Exercício da semana',title:'Função do 2º grau: o vértice resolve quase tudo',author:'Prof. Helena Prado',ini:'HP',g:0,date:'há 2 horas',read:'4 min',
  body:'Em problemas de máximo e mínimo você não precisa desenhar o gráfico inteiro: o vértice da parábola já entrega a resposta. Lembre que xv = −b/2a e que o valor extremo é f(xv). Teste na questão abaixo.',
  q:{t:'Seja f(x) = x² − 6x + 5. Qual é o valor mínimo de f?',o:['−5','−4','0','3','5'],ok:1,w:'Com a = 1, b = −6 e c = 5, temos xv = −b/2a = 3. Então f(3) = 9 − 18 + 5 = −4. Como a > 0, a parábola abre para cima e esse é o mínimo.'},
  likes:248,saves:57,
  cm:[{n:'Ana Beatriz',ini:'AB',g:1,t:'há 1 h',x:'Caí na pegadinha e respondi 3! Agora entendi que 3 é o x do vértice, não o valor mínimo 😅',l:34,r:[{n:'Prof. Helena Prado',ini:'HP',g:0,t:'há 50 min',x:'Esse é o erro mais comum, Ana! Sempre leia o que a questão pede: x ou f(x).',l:21}]},
      {n:'Gustavo Lima',ini:'GL',g:2,t:'há 40 min',x:'Dá pra resolver também pela média das raízes: 1 e 5, ponto médio 3. Depois é só substituir.',l:18},
      {n:'Camila R.',ini:'CR',g:3,t:'há 30 min',x:'Salvando para revisar no fim de semana 📌',l:9}]},
 {id:'p2',cat:'Linguagens',tag:'Dica de prova',title:'Interpretação de texto: o comando da questão muda tudo',author:'Prof. Diego Matos',ini:'DM',g:4,date:'ontem',read:'3 min',
  body:'Boa parte dos erros em interpretação vem de ler o comando com pressa. Sublinhe palavras como INCORRETA, EXCETO e NÃO antes de olhar as alternativas.',
  q:{t:'Em uma questão que pede a alternativa INCORRETA, você deve procurar:',o:['A única afirmação verdadeira','A única afirmação falsa','A alternativa mais longa','A alternativa que repete o texto','A alternativa mais curta'],ok:1,w:'Quando o comando pede a incorreta, quatro alternativas estarão certas e só uma estará errada. É essa que você marca.'},
  likes:173,saves:41,
  cm:[{n:'Rafael Souza',ini:'RS',g:5,t:'há 5 h',x:'Já perdi ponto por ler “CORRETA” e marcar a primeira que achei. Nunca mais!',l:22},
      {n:'Júlia M.',ini:'JM',g:1,t:'há 3 h',x:'Dica de ouro: circular a palavra do comando 🔍',l:15}]},
 {id:'p3',cat:'Natureza',tag:'Passo a passo',title:'Estequiometria sem medo: comece pela equação balanceada',author:'Profa. Marina Teixeira',ini:'MT',g:2,date:'há 2 dias',read:'6 min',
  body:'Antes de qualquer conta, balanceie a equação. Os coeficientes dão a proporção em mols, e o resto vira regra de três.',
  q:{t:'Na combustão completa do metano (CH₄ + 2 O₂ → CO₂ + 2 H₂O), quantos mols de água se formam a partir de 1 mol de CH₄?',o:['1 mol','2 mols','3 mols','4 mols','0,5 mol'],ok:1,w:'Pela proporção dos coeficientes, 1 mol de CH₄ forma 2 mols de H₂O.'},
  likes:129,saves:33,
  cm:[{n:'Mateus Oliveira',ini:'MO',g:3,t:'há 1 dia',x:'A regra de três com os coeficientes salvou minha vida na prova da escola!',l:12}]},
 {id:'p4',cat:'Humanas',tag:'Contexto histórico',title:'Por que a Revolução Industrial começou na Inglaterra?',author:'Prof. Caio Andrade',ini:'CA',g:5,date:'há 4 dias',read:'5 min',
  body:'Questões de História pedem causas e consequências, não datas soltas. Monte sempre três blocos: condições internas, expansão externa e impactos sociais.',
  q:{t:'Qual conjunto de fatores ajuda a explicar o pioneirismo industrial inglês?',o:['Carvão e ferro abundantes, capital acumulado e mercado consumidor','Isolamento comercial e ausência de colônias','Economia baseada apenas em servidão feudal','Proibição do uso de máquinas','Inexistência de cidades e de portos'],ok:0,w:'A combinação de matérias-primas, capital vindo do comércio colonial e demanda por tecidos favoreceu a Inglaterra.'},
  likes:96,saves:22,
  cm:[{n:'Isabela Nunes',ini:'IN',g:1,t:'há 3 dias',x:'Montar o esquema causa → consequência ajudou muito a fixar!',l:8}]},
 {id:'p5',cat:'Redação',tag:'Modelo guiado',title:'Proposta de intervenção em 5 passos',author:'Profa. Lívia Moreira',ini:'LM',g:0,date:'há 1 semana',read:'4 min',
  body:'Uma boa proposta responde cinco perguntas. Marque cada item conforme for treinando e acompanhe a barra de progresso.',
  steps:['Agente: quem vai agir?','Ação: o que será feito?','Meio ou modo: como será feito?','Finalidade: para quê?','Detalhamento: algum exemplo ou especificação?'],
  likes:211,saves:88,
  cm:[{n:'Bruno Carvalho',ini:'BC',g:4,t:'há 6 dias',x:'Usei esse checklist e minha C5 subiu de 120 para 200!',l:27}]}
 ],
 rank:[['Camila R.','CR',3,940],['Gustavo Lima','GL',2,880],['Ana Beatriz','AB',1,815],['Rafael Souza','RS',5,760],['Júlia M.','JM',1,705]],
 trend:['#Funções','#Interpretação','#Estequiometria','#Redação','#Simulado','#Revisão','#Enem']
};
const B={cat:'Todos',liked:{},saved:{},ans:{},open:{p1:true},clk:{},chk:{},follow:{},cm:{},seen:{}};
const blEsc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const blAv=(i,g)=>`<span class="bl-av" style="background:${BL_G[g%BL_G.length]}">${i}</span>`;
const BL_I={
 heart:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21s-7.5-4.6-9.4-9.3C1.3 8.4 3.4 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.4 0 5.5 3.4 4.2 6.7C19.5 16.4 12 21 12 21z"/></svg>',
 hearts:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 21s-7.5-4.6-9.4-9.3C1.3 8.4 3.4 5 6.8 5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.4 0 5.5 3.4 4.2 6.7C19.5 16.4 12 21 12 21z"/></svg>',
 chat:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg>',
 mark:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
 share:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7"/></svg>',
 ok:'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};
function blCm(pid){
 if(!B.cm[pid]){const p=BLOG.posts.find(x=>x.id===pid);
  B.cm[pid]=p.cm.map((c,i)=>({...c,p:pid,id:pid+'c'+i,r:(c.r||[]).map((r,j)=>({...r,p:pid,id:pid+'c'+i+'r'+j}))}))}
 return B.cm[pid];
}
const blLikes=p=>BLOG.posts.find(x=>x.id===p).likes+(B.liked[p]?1:0);
const blSaves=p=>BLOG.posts.find(x=>x.id===p).saves+(B.saved[p]?1:0);
const blCount=pid=>blCm(pid).reduce((n,c)=>n+1+(c.r||[]).length,0);
const blScore=()=>{const qs=BLOG.posts.filter(p=>p.q);return `🎯 Acertos: ${qs.filter(p=>B.ans[p.id]===p.q.ok).length}/${qs.length}`};
function blComment(c,nw){
 return `<div class="bl-c ${nw?'new':''}">${blAv(c.ini,c.g)}<div class="bl-cb"><div class="bl-cn"><strong>${blEsc(c.n)}</strong><span class="muted text-xs">${c.t}</span></div><p>${blEsc(c.x)}</p>
 <div class="bl-ca"><button class="bl-cl ${B.clk[c.id]?'on':''}" data-bl="clike" data-c="${c.id}">${BL_I.hearts}<b>${c.l+(B.clk[c.id]?1:0)}</b></button><button data-bl="reply" data-p="${c.p}" data-n="${blEsc(c.n)}">Responder</button></div>
 ${(c.r||[]).map(r=>blComment(r)).join('')}</div></div>`;
}
function blQuiz(p){
 const a=B.ans[p.id],q=p.q,done=a!=null;
 return `<div class="bl-quiz ${done?'done':''}" data-qz="${p.id}"><p class="bl-q">${q.t}</p><div class="bl-opts">${q.o.map((o,k)=>{
  const c=!done?'':(k===q.ok?'ok':(k===a?'bad':'dim'));
  return `<button class="bl-opt ${c}" data-bl="opt" data-p="${p.id}" data-k="${k}"><i>${'ABCDE'[k]}</i><span>${o}</span></button>`}).join('')}</div>
  <div class="bl-why ${done?'show':''}"><div><p><strong>${a===q.ok?'Boa! Resposta certa.':'Quase! A resposta é a letra '+'ABCDE'[q.ok]+'.'}</strong> ${q.w}</p></div></div></div>`;
}
function blSteps(p){
 const n=p.steps.filter((_,k)=>B.chk[p.id+'-'+k]).length;
 return `<div class="bl-quiz" data-st="${p.id}"><p class="bl-q">Checklist de treino</p><div class="bl-prog"><i style="width:${n/p.steps.length*100}%"></i></div>${p.steps.map((s,k)=>`<button class="bl-ck ${B.chk[p.id+'-'+k]?'on':''}" data-bl="chk" data-p="${p.id}" data-k="${k}"><span class="bx">${BL_I.ok}</span><span class="t">${s}</span></button>`).join('')}</div>`;
}
function blPost(p,i){
 return `<article class="bl-card bl-rv" data-k="${p.id}" style="--i:${i}">
 <div class="bl-top">${blAv(p.ini,p.g)}<div><strong>${p.author}</strong><div class="muted text-xs">${p.date} · ${p.read} de leitura</div></div><button class="bl-follow ${B.follow[p.ini]?'on':''}" data-bl="follow" data-a="${p.ini}">${B.follow[p.ini]?'Seguindo':'Seguir'}</button></div>
 <span class="bl-tag">${p.tag} · ${p.cat}</span><h2 class="bl-h">${p.title}</h2><p class="muted mt-2">${p.body}</p>
 ${p.q?blQuiz(p):blSteps(p)}
 <div class="bl-act"><button class="bl-btn like ${B.liked[p.id]?'on':''}" data-bl="like" data-p="${p.id}">${BL_I.heart}<b>${blLikes(p.id)}</b></button>
 <button class="bl-btn" data-bl="cm" data-p="${p.id}">${BL_I.chat}<b data-cc="${p.id}">${blCount(p.id)}</b></button>
 <button class="bl-btn" data-bl="share" data-p="${p.id}">${BL_I.share}Compartilhar</button>
 <button class="bl-btn save ${B.saved[p.id]?'on':''}" data-bl="save" data-p="${p.id}">${BL_I.mark}<b>${blSaves(p.id)}</b></button></div>
 <div class="bl-cmwrap ${B.open[p.id]?'open':''}" id="cw-${p.id}"><div class="bl-cmin"><div id="cl-${p.id}">${blCm(p.id).map(c=>blComment(c)).join('')}</div>
 <div class="bl-new"><input class="inp bl-in" id="ci-${p.id}" data-p="${p.id}" maxlength="200" placeholder="Escreva um comentário…" autocomplete="off"><button class="btn btn-p" data-bl="send" data-p="${p.id}">Comentar</button></div></div></div></article>`;
}
const blFeed=()=>{const L=BLOG.posts.filter(p=>B.cat==='Todos'||p.cat===B.cat);return L.length?L.map(blPost).join(''):'<p class="muted">Nenhum post nessa categoria ainda.</p>'};
const blChips=()=>BLOG.cats.map(c=>`<button class="bl-chip ${B.cat===c?'on':''}" data-bl="cat" data-c="${c}">${c}</button>`).join('');
function blSide(){
 const mx=BLOG.rank[0][3];
 return `<div class="bl-card bl-rv" data-k="s1" style="--i:1"><h3>🏆 Ranking da semana</h3>${BLOG.rank.map((r,j)=>`<div class="bl-rk" style="--j:${j}">${blAv(r[1],r[2])}<strong class="text-sm">${r[0]}</strong><small>${r[3]} pts</small><div class="bl-bar"><i style="--w:${Math.round(r[3]/mx*100)}%"></i></div></div>`).join('')}</div>
 <div class="bl-card bl-rv" data-k="s2" style="--i:2"><h3>🔥 Sequência de estudos</h3><div class="bl-days">${['S','T','Q','Q','S','S','D'].map((d,j)=>`<div class="bl-day ${j<5?'on':''}" style="--j:${j}"><i></i>${d}</div>`).join('')}</div><p class="muted text-sm mt-3">5 dias seguidos. Falta pouco para a meta da semana!</p></div>
 <div class="bl-card bl-rv" data-k="s3" style="--i:3"><h3>✨ Em alta</h3><div class="bl-trend">${BLOG.trend.map(t=>`<span>${t}</span>`).join('')}</div></div>`;
}
function blog(){
 return `<main class="bl-root max-w-6xl mx-auto px-5 pt-10 pb-28">
 <section class="bl-hero bl-rv" data-k="hero">
  <span class="bl-pill"><span class="bl-sum" aria-hidden="true">∑</span> Exercício novo toda semana</span>
  <h1 class="bl-title mt-5">Blog de <span class="bl-grad">Exercícios</span></h1>
  <p class="muted text-lg mt-4 max-w-xl">Resolva, comente e aprenda com quem também está na rota da aprovação.</p>
  <div class="bl-stats">${[['Exercícios resolvidos',1284],['Estudantes ativos',2430],['Professores',36]].map(s=>`<div class="bl-stat"><b data-to="${s[1]}">${s[1].toLocaleString('pt-BR')}</b><span>${s[0]}</span></div>`).join('')}</div>
  <div class="bl-chips"><span id="bl-chips" style="display:contents">${blChips()}</span><span class="bl-score" id="bl-score">${blScore()}</span></div>
 </section>
 <div class="grid lg:grid-cols-[1fr_320px] gap-6 mt-8"><div id="bl-feed" class="grid gap-6 content-start">${blFeed()}</div><aside class="bl-side">${blSide()}</aside></div>
 <p class="muted text-xs mt-10">Conteúdo fictício, criado apenas para apresentação.</p></main>`;
}

/* ===== Blog: fundo animado, revelação ao rolar e interações (adicionado) ===== */
(function(){
 let bg=null,prog=null,io=null,tt=null;
 const q=s=>document.querySelector(s);
 const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function ensureBg(){
  if(!bg){
   bg=document.createElement('div');bg.id='blog-bg';bg.setAttribute('aria-hidden','true');
   const S_=['∑','π','√','∫','Δ','≈','∞','θ','%','x²','±','÷','H₂O','Ω'];
   bg.innerHTML='<div class="bl-grid"></div><div class="bl-blob bl-b1"></div><div class="bl-blob bl-b2"></div><div class="bl-blob bl-b3"></div>'+
    S_.map((s,i)=>`<span class="bl-sym" style="left:${(i*7.3+4)%96}%;font-size:${22+(i*13)%34}px;animation-duration:${16+(i*5)%14}s;animation-delay:-${(i*3.7)%20}s">${s}</span>`).join('');
   prog=document.createElement('div');prog.id='bl-prog';
  }
  if(!bg.isConnected)document.body.appendChild(bg);
  if(!prog.isConnected)document.body.appendChild(prog);
  updProg();
 }
 function removeBg(){if(bg)bg.remove();if(prog)prog.remove()}
 function updProg(){if(!prog||!prog.isConnected)return;const m=document.documentElement.scrollHeight-innerHeight;prog.style.width=(m>0?Math.min(100,scrollY/m*100):0)+'%'}
 addEventListener('scroll',updProg,{passive:true});
 function countUp(root,instant){
  root.querySelectorAll('[data-to]').forEach(n=>{
   const to=+n.dataset.to;
   if(instant||rm){n.textContent=to.toLocaleString('pt-BR');return}
   const t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1500),e=1-Math.pow(1-p,3);n.textContent=Math.round(to*e).toLocaleString('pt-BR');if(p<1)requestAnimationFrame(f)})(t0);
  });
 }
 function mount(){
  const root=q('.bl-root');if(!root)return;
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>es.forEach(e=>{
   if(!e.isIntersecting)return;
   const el=e.target;io.unobserve(el);el.classList.add('in');B.seen[el.dataset.k]=1;countUp(el);
  }),{threshold:.1});
  root.querySelectorAll('.bl-rv:not(.in)').forEach(el=>{
   if(rm||B.seen[el.dataset.k]){el.classList.add('in','bl-nt');countUp(el,true)}else io.observe(el);
  });
 }
 function toast(m){
  let t=q('#bl-toast');if(!t){t=document.createElement('div');t.id='bl-toast';document.body.appendChild(t)}
  t.textContent=m;t.classList.remove('show');void t.offsetWidth;t.classList.add('show');
 }
 function burst(el,cols,n){
  if(!el||rm)return;
  for(let i=0;i<n;i++){const s=document.createElement('span');s.className='bl-p';const a=Math.PI*2*i/n+Math.random()*.6,d=26+Math.random()*30;
   s.style.cssText=`--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d}px;background:${cols[i%cols.length]}`;el.appendChild(s);setTimeout(()=>s.remove(),900)}
 }
 const sel=(a,k,v)=>q(`[data-bl="${a}"][data-${k}="${v}"]`);
 function send(p){
  const inp=q('#ci-'+p);if(!inp)return;const v=inp.value.trim();if(!v)return;
  const L=blCm(p),c={id:p+'u'+Date.now(),p,n:'Você',ini:'VC',g:0,t:'agora',x:v,l:0,r:[]};L.push(c);
  q('#cl-'+p).insertAdjacentHTML('beforeend',blComment(c,true));
  inp.value='';B.open[p]=true;q('#cw-'+p).classList.add('open');
  const n=q(`[data-cc="${p}"]`);if(n)n.textContent=blCount(p);
  toast('Comentário publicado!');
 }
 document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches&&e.target.matches('.bl-in'))send(e.target.dataset.p)});
 document.addEventListener('click',e=>{
  const b=e.target.closest&&e.target.closest('[data-bl]');if(!b||S.view!=='blog')return;
  const a=b.dataset.bl,p=b.dataset.p;
  if(a==='like'){
   B.liked[p]=!B.liked[p];const el=sel('like','p',p);if(!el)return;
   el.classList.toggle('on',!!B.liked[p]);el.querySelector('b').textContent=blLikes(p);
   if(B.liked[p])burst(el,['#f43f5e','#fb7185','#f472b6','#fda4af'],10);
  }else if(a==='save'){
   B.saved[p]=!B.saved[p];const el=sel('save','p',p);if(!el)return;
   el.classList.toggle('on',!!B.saved[p]);el.querySelector('b').textContent=blSaves(p);
   if(B.saved[p])burst(el,['#8b5cf6','#a78bfa','#22d3ee'],8);
   toast(B.saved[p]?'Salvo nos favoritos':'Removido dos favoritos');
  }else if(a==='share'){toast('Link copiado (simulação)')}
  else if(a==='cm'){B.open[p]=!B.open[p];const w=q('#cw-'+p);if(w)w.classList.toggle('open',!!B.open[p])}
  else if(a==='clike'){
   const id=b.dataset.c;B.clk[id]=!B.clk[id];const el=q(`[data-bl="clike"][data-c="${id}"]`);if(!el)return;
   const post=id.split(/[cu]/)[0],all=blCm(post),f=id.includes('r')?null:all.find(c=>c.id===id);
   let base=0;all.forEach(c=>{if(c.id===id)base=c.l;(c.r||[]).forEach(r=>{if(r.id===id)base=r.l})});
   el.classList.toggle('on',!!B.clk[id]);el.querySelector('b').textContent=base+(B.clk[id]?1:0);
   if(B.clk[id])burst(el,['#f43f5e','#fb7185'],6);
  }else if(a==='send')send(p);
  else if(a==='reply'){
   const inp=q('#ci-'+p);if(!inp)return;B.open[p]=true;q('#cw-'+p).classList.add('open');
   inp.value='@'+b.dataset.n+' ';inp.focus();
  }else if(a==='follow'){
   const k=b.dataset.a;B.follow[k]=!B.follow[k];
   document.querySelectorAll(`[data-bl="follow"][data-a="${k}"]`).forEach(el=>{el.classList.toggle('on',!!B.follow[k]);el.textContent=B.follow[k]?'Seguindo':'Seguir'});
  }else if(a==='opt'){
   if(B.ans[p]!=null)return;const k=+b.dataset.k,post=BLOG.posts.find(x=>x.id===p);B.ans[p]=k;
   const box=q(`[data-qz="${p}"]`);if(!box)return;box.classList.add('done');
   box.querySelectorAll('.bl-opt').forEach((el,i)=>el.classList.add(i===post.q.ok?'ok':(i===k?'bad':'dim')));
   box.querySelector('.bl-why').innerHTML=`<div><p><strong>${k===post.q.ok?'Boa! Resposta certa.':'Quase! A resposta é a letra '+'ABCDE'[post.q.ok]+'.'}</strong> ${post.q.w}</p></div>`;
   box.querySelector('.bl-why').classList.add('show');
   if(k===post.q.ok)burst(box.querySelectorAll('.bl-opt')[k],['#22c55e','#facc15','#22d3ee','#f472b6','#8b5cf6'],16);
   const sc=q('#bl-score');if(sc){sc.textContent=blScore();sc.classList.remove('pop');void sc.offsetWidth;sc.classList.add('pop')}
  }else if(a==='chk'){
   const key=p+'-'+b.dataset.k;B.chk[key]=!B.chk[key];b.classList.toggle('on',!!B.chk[key]);
   const post=BLOG.posts.find(x=>x.id===p),n=post.steps.filter((_,i)=>B.chk[p+'-'+i]).length;
   const bar=q(`[data-st="${p}"] .bl-prog i`);if(bar)bar.style.width=(n/post.steps.length*100)+'%';
   if(n===post.steps.length&&B.chk[key]){burst(b.querySelector('.bx'),['#22c55e','#facc15','#22d3ee','#f472b6'],14);toast('Checklist completo! 🎉')}
  }else if(a==='cat'){
   B.cat=b.dataset.c;BLOG.posts.forEach(x=>delete B.seen[x.id]);
   q('#bl-chips').innerHTML=blChips();q('#bl-feed').innerHTML=blFeed();mount();
  }
 });

 // Encaixa no render existente sem alterar a função original
 const base=render;
 render=function(){
  if(S.view==='blog'&&!S.sim)S.view='home';   // o blog só existe no modo simulação
  base();
  const on=S.view==='blog';
  document.body.classList.toggle('blog-on',on);
  if(on){ensureBg();mount()}else{removeBg();B.seen={}}
 };
})();
/* ===== Fundo da página inicial (só na simulação) ===== */
(function(){
 const bg=document.createElement('div');bg.id='home-bg';bg.setAttribute('aria-hidden','true');bg.innerHTML='<i></i>';
 const base=render;
 render=function(){base();const on=S.view==='home';if(on){if(!bg.isConnected)document.body.appendChild(bg)}else bg.remove();document.body.classList.toggle('home-bg-on',on)};
})();

/* ===== Anotações rápidas e Modo foco (adicionado) ===== */
(function(){
 const LEGACY='cotilpath:notas',C=2*Math.PI*70;
 const uid=()=>S.user&&S.user.id!=null?String(S.user.id):'';
 const noteKey=()=>uid()?'cotilpath:notas.u'+uid():LEGACY;
 function readNote(){
  const k=noteKey();let v=null;
  try{v=localStorage.getItem(k)}catch(_){}
  // Migração: a anotação antiga (global) passa a pertencer ao usuário logado.
  if(v==null&&k!==LEGACY){try{const old=localStorage.getItem(LEGACY);if(old!=null){localStorage.setItem(k,old);v=old}}catch(_){}}
  return v==null?'':v;
 }
 let KEY=noteKey(),NOTE=readNote();
 const F={modes:[['Foco 25’',25],['Pausa 5’',5],['Longa 15’',15]],m:0,left:1500,run:false,end:0,iv:null,done:0};
 const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
 const tot=()=>F.modes[F.m][1]*60;
 function halt(){clearInterval(F.iv);F.iv=null;F.run=false}
 function beep(){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);g.gain.value=.15;o.frequency.value=880;o.start();o.stop(a.currentTime+.4)}catch(_){}try{navigator.vibrate&&navigator.vibrate(250)}catch(_){}}
 function ui(){
  const t=document.getElementById('fo-t');if(!t)return;
  t.textContent=fmt(F.left);
  document.getElementById('fo-r').setAttribute('stroke-dashoffset',C*(1-F.left/tot()));
  document.getElementById('fo-go').textContent=F.run?'Pausar':'Iniciar';
  document.getElementById('fo-n').textContent=F.done;
  document.querySelectorAll('.fo-chip').forEach((c,i)=>c.classList.toggle('on',i===F.m));
 }
 function tick(){
  F.left=Math.max(0,Math.ceil((F.end-Date.now())/1000));
  if(F.left<=0){halt();if(F.m===0)F.done++;beep();F.left=tot()}
  ui();
 }
 window.tools=function(){
  return `<div class="card p-7" id="w-notes"><h2 class="text-xl font-extrabold">📝 Anotações rápidas</h2><textarea id="qn" class="inp mt-4" rows="6" style="resize:vertical;min-height:150px" aria-label="Anotações rápidas" placeholder="Fórmulas, dúvidas, lembretes...&#10;(salvo neste aparelho)">${blEsc(NOTE)}</textarea></div>
  <div class="card p-7" id="w-focus"><h2 class="text-xl font-extrabold">🍅 Modo foco</h2>
   <div class="relative mx-auto mt-4" style="width:170px;height:170px"><svg viewBox="0 0 170 170" width="170" height="170" aria-hidden="true"><circle cx="85" cy="85" r="70" fill="none" stroke="var(--soft)" stroke-width="12"/><circle id="fo-r" cx="85" cy="85" r="70" fill="none" stroke="var(--purple)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-F.left/tot())}" transform="rotate(-90 85 85)"/></svg>
   <div id="fo-t" role="timer" class="absolute inset-0 grid place-items-center" style="font-family:'Bricolage Grotesque',sans-serif;font-size:2.4rem;font-weight:800">${fmt(F.left)}</div></div>
   <div class="flex flex-wrap justify-center gap-2 mt-5">${F.modes.map((x,i)=>`<button class="fo-chip ${i===F.m?'on':''}" data-fo="mode" data-i="${i}">${x[0]}</button>`).join('')}</div>
   <div class="flex justify-center gap-2 mt-3"><button id="fo-go" class="btn btn-p" data-fo="go" style="padding:.45rem 1.1rem">${F.run?'Pausar':'Iniciar'}</button><button class="btn btn-g" data-fo="reset" style="padding:.45rem 1.1rem;background:var(--soft)">Reiniciar</button></div>
   <p class="muted text-sm text-center mt-4">Sessões concluídas: <span id="fo-n">${F.done}</span></p></div>`;
 };
 let openN=false,openF=false,panel=null,fab=null,fabN=null,fabF=null;
 function mk(){
  panel=document.createElement('div');panel.id='fo-panel';panel.hidden=true;panel.innerHTML=window.tools();
  fab=document.createElement('div');fab.id='fo-fabs';
  const mb=(a,id)=>{const b=document.createElement('button');b.type='button';b.className='btn btn-g';b.dataset.fo=a;b.setAttribute('aria-controls','fo-panel');fab.appendChild(b);return b};
  fabN=mb('toggle-n');fabF=mb('toggle-f');
 }
 function sync(){
  fabN.textContent=openN?'✕':'📝';fabN.setAttribute('aria-label','Anotações');fabN.setAttribute('aria-expanded',openN);
  fabF.textContent=openF?'✕':'🍅';fabF.setAttribute('aria-label','Modo foco');fabF.setAttribute('aria-expanded',openF);
  panel.querySelector('#w-notes').style.display=openN?'':'none';
  panel.querySelector('#w-focus').style.display=openF?'':'none';
  panel.hidden=!(openN||openF);
 }
 const base=render;
 render=function(){
  base();
  if(!panel)mk();
  const k=noteKey();
  if(k!==KEY){KEY=k;NOTE=readNote();const q=panel.querySelector('#qn');if(q)q.value=NOTE}
  if(S.view==='dash'){document.body.append(fab,panel);sync();ui()}else{fab.remove();panel.remove()}
 };
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-fo]');if(!b)return;const a=b.dataset.fo;
  if(a==='toggle-n'){openN=!openN;sync();return}
  if(a==='toggle-f'){openF=!openF;sync();return}
  if(a==='mode'){halt();F.m=+b.dataset.i;F.left=tot()}
  else if(a==='go'){if(F.run)halt();else{F.end=Date.now()+F.left*1000;F.run=true;F.iv=setInterval(tick,250)}}
  else if(a==='reset'){halt();F.left=tot()}
  ui();
 });
 document.addEventListener('input',e=>{
  if(e.target.id!=='qn')return;NOTE=e.target.value;
  try{localStorage.setItem(KEY,NOTE)}catch(_){}
 });
})();
/* ===== Fundo arco-íris da aba Vestibulares ===== */
(function(){
 const bg=document.createElement('div');bg.id='vest-bg';bg.setAttribute('aria-hidden','true');
 const base=render;
 render=function(){base();const on=S.view==='vest';if(on){if(!bg.isConnected)document.body.appendChild(bg)}else bg.remove();document.body.classList.toggle('vest-on',on)};
})();
/* ===== CotilPath+ : novas seções de marketing e funções (todas somam ao app original) ===== */
(function(){
const V='pop',ORD={aurora:['how','calc','quo','plans','faq'],pop:['how','calc','quo','faq'],paper:['how','quo','calc','plans','faq']}[V];
const X={exam:S.exam||'ENEM',h:3},e=s=>document.querySelector(s);
/* Números, depoimentos e preços abaixo são EXEMPLOS: troque pelos dados reais antes de divulgar. */
const PROOF=[[12400,'+','estudantes na rota'],[85,'%','seguem o plano até a prova'],[4,'','vestibulares cobertos'],[80,'%','dos pontos vêm de 20% dos temas']];
const calc=()=>{const d=days(X.exam),t=d*X.h;return `Até o ${X.exam}: <b>${t.toLocaleString('pt-BR')} h</b> de estudo, cerca de <b>${(t*7).toLocaleString('pt-BR')}</b> questões em <b>${Math.max(1,Math.round(d/7))}</b> semanas.`};
const go=S.logged?'dash':'signup';
const sec=(id,k,t,b)=>`<section id="${id}" class="x-sec"><p class="x-k">${k}</p><h2 class="x-h">${t}</h2>${b}</section>`;
const T={
how:()=>sec('x-how','Como funciona','Três passos entre você e a aprovação',`<div class="x-steps">${[['Faça o diagnóstico','Resolva questões e descubra em quais temas você mais erra.'],['Siga o plano do dia','Poucas tarefas, escolhidas pelo que mais cai e pelo que você ainda não domina.'],['Evolua a cada simulado','A nota TRI atualiza a rota: o que você domina sai, o que pesa volta.']].map((s,i)=>`<div class="card x-st"><em>${i+1}</em><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('')}</div>`),
calc:()=>sec('x-calc','Simulador de rotina','Quanto você estuda até a prova?',`<div class="card x-calc"><div><label for="x-r">Horas de estudo por dia: <b id="x-hv">${X.h}</b> h</label><input id="x-r" type="range" min="1" max="8" value="${X.h}" data-x="h"><div id="x-out">${calc()}</div></div><div><p class="muted">Escolha sua prova acima e ajuste as horas. A rota da CotilPath distribui esse tempo entre os temas que mais rendem.</p><button data-act="go" data-v="${go}" class="btn btn-p mt-4">Montar minha rota</button></div></div>`),
quo:()=>sec('x-quo','Quem já estuda assim','Estudantes que pararam de estudar tudo',`<div class="x-quo">${[['Antes eu abria a apostila e não sabia por onde ir. Hoje abro o plano do dia e começo.','Marina','Medicina, USP'],['O raio-X mostrou que eu errava porcentagem. Em duas semanas virou meu ponto forte.','Rafael','Eng. de Computação'],['Os simulados TRI me ensinaram a não perder questão fácil. Minha nota subiu.','Camila','Direito, Unicamp']].map(q=>`<figure class="card x-q"><p>“${q[0]}”</p><footer><b>${q[1]}</b>, ${q[2]}</footer></figure>`).join('')}</div><p class="x-note">Depoimentos de exemplo.</p>`),
plans:()=>sec('x-plans','Planos','Comece de graça, evolua quando quiser',`<div class="x-plans">${[['Gratuito','R$ 0',['Plano do dia','Banco de questões','Modo foco e anotações'],0],['Pro','R$ 29',['Tudo do Gratuito','Simulados TRI ilimitados','Correção de redação por competência','Raio-X completo de desempenho'],1],['Turma','Sob consulta',['Tudo do Pro','Painel para professores','Relatórios por aluno'],0]].map(p=>`<div class="card x-pl ${p[3]?'hot':''}">${p[3]?'<span class="tag">Mais escolhido</span>':''}<h3>${p[0]}</h3><div class="pr">${p[1]}${p[1].startsWith('R$ 29')?'<small>/mês</small>':''}</div><ul>${p[2].map(i=>`<li>${i}</li>`).join('')}</ul><button data-act="go" data-v="${go}" class="btn ${p[3]?'btn-p':'btn-g'}">${p[3]?'Começar no Pro':'Começar agora'}</button></div>`).join('')}</div><p class="x-note">Valores de exemplo (simulação).</p>`),
faq:()=>sec('x-faq','Perguntas frequentes','Antes de começar',`<div class="x-faq mt-8">${[['Preciso pagar para começar?','Não. O plano gratuito já inclui o plano do dia, o banco de questões e o modo foco.'],['Para quais vestibulares serve?','ENEM, FUVEST, UNICAMP e UNESP. Você escolhe a prova e o curso ao criar a conta.'],['Como o plano do dia é montado?','Pelo seu diagnóstico e pelos temas que mais caem. A cada simulado a rota se ajusta.'],['Funciona no celular?','Sim. A plataforma se adapta a qualquer tela e tem tema claro e escuro.']].map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}</div>`)
};
function cu(n){const to=+n.dataset.n,s=n.dataset.s,t0=performance.now();(function f(t){const p=Math.min(1,(t-t0)/1400);n.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('pt-BR')+s;if(p<1)requestAnimationFrame(f)})(t0)}
function enh(){
 const hn=e('.hdr .flex.items-center.gap-2');
 if(hn)hn.insertAdjacentHTML('beforeend',`<nav class="hnav" aria-label="Principal">${S.view==='home'?'<button data-sc="x-how">Como funciona</button><button data-sc="x-faq">FAQ</button>':''}<button data-act="go" data-v="vest">Vestibulares</button></nav>`);
 if(S.view==='home'){
  const m=e('main'),h=e('main h1');if(!m||!h)return;
  h.innerHTML=h.textContent.replace('Passe mais rápido.','<span class="x-hl">Passe mais rápido.</span>');
  h.insertAdjacentHTML('beforebegin',`<span class="x-badge"><i></i>${cd()}</span>`);
  const b=h.parentElement.querySelector('.btn-p');
  b.insertAdjacentHTML('afterend',` <button data-act="go" data-v="vest" class="btn btn-g mt-8 text-lg" style="padding:.85rem 1.6rem">Ver vestibulares</button><p class="x-trust"><b>★★★★★</b> Nota média 4,9 · +12 mil estudantes (dados de exemplo)</p>`);
  const stats=`<section class="x-sec x-strip"><div class="x-stats">${PROOF.map(p=>`<div class="x-stat"><b data-n="${p[0]}" data-s="${p[1]}">${p[0].toLocaleString('pt-BR')}${p[1]}</b><span>${p[2]}</span></div>`).join('')}</div></section>`;
  const ex=sec('x-exams','Contagem regressiva','Qual é a sua prova?',`<div class="x-cd">${Object.keys(EXAMS).map(k=>`<button class="x-cdc ${X.exam===k?'on':''}" data-x="exam" data-k="${k}"><small>${k}</small><b>${days(k)}</b><span>dias</span></button>`).join('')}</div>`);
  m.firstElementChild.insertAdjacentHTML('afterend',stats+ex);
  m.insertAdjacentHTML('beforeend',ORD.map(k=>T[k]()).join('')+`<section class="x-sec"><div class="x-cta"><h2>Cada dia sem rota é um dia a menos até a prova</h2><p>${cd()}. Crie sua conta e receba o plano de hoje.</p><button data-act="go" data-v="${go}" class="btn btn-w">Começar agora</button></div></section>`);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&window.IntersectionObserver){
   const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.querySelectorAll('[data-n]').forEach(cu);io.unobserve(x.target)}}),{threshold:.4});
   document.querySelectorAll('.x-stats').forEach(n=>io.observe(n));
  }
 }
 if(S.view==='dash'&&S.sec==='plano'){
  const g=e('main section>div');if(!g)return;
  const T2=(S.D||S).tasks,dn=T2.filter(t=>t.d).length,st=S.D?S.D.streak:3,xp=(dn*50+st*10+(S.D?S.D.q:0)/10)|0,lv=Math.floor(xp/200)+1,pc=(xp%200)/2;
  const bd=[['🔥','Sequência de 7+ dias',st>=7],['🎯','70%+ de acerto',!!S.D&&S.D.ac>=70],['✅','Plano do dia completo',dn===T2.length],['📚','300+ questões',!!S.D&&S.D.q>=300]];
  g.insertAdjacentHTML('afterbegin',`<div class="card p-7 x-xp"><div class="x-lv"><strong>Nível ${lv}</strong><span class="muted">${xp} XP · faltam ${200-xp%200} XP para o nível ${lv+1}</span></div><div class="bar mt-3"><i style="width:${pc}%"></i></div><div class="x-bd">${bd.map(x=>`<span class="${x[2]?'':'off'}" title="${x[1]}">${x[0]} ${x[1]}</span>`).join('')}</div></div>`);
 }
}
const base=render;render=function(){base();try{enh()}catch(err){console.error(err)}};
const upd=()=>{const o=document.getElementById('x-out'),v=document.getElementById('x-hv');if(o)o.innerHTML=calc();if(v)v.textContent=X.h};
document.addEventListener('click',ev=>{
 const s=ev.target.closest('[data-sc]');
 if(s){const t=document.getElementById(s.dataset.sc);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});return}
 const x=ev.target.closest('[data-x="exam"]');
 if(x){X.exam=S.exam=x.dataset.k;document.querySelectorAll('.x-cdc').forEach(c=>c.classList.toggle('on',c===x));upd()}
});
document.addEventListener('input',ev=>{if(ev.target.dataset&&ev.target.dataset.x==='h'){X.h=+ev.target.value;upd()}});
/* Confete ao passar o mouse em "Murilo França": dura 1 s, reinicia se o mouse entrar de novo durante a animação */
let confP=[];
function confetti(el){
 confP.forEach(p=>{p.remove()});confP=[];
 const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,C=['#ffd43b','#e8306f','#2f5bff','#0a7a3d','#ff8a00','#7c3aed','#00b8d9'];
 for(let i=0;i<32;i++){
  const p=document.createElement('span'),a=Math.random()*Math.PI*2,d=60+Math.random()*110,w=5+Math.random()*6;
  p.setAttribute('aria-hidden','true');
  p.style.cssText=`position:fixed;left:${cx}px;top:${cy}px;width:${w}px;height:${Math.random()<.5?w:w*.45}px;background:${C[i%C.length]};border-radius:${Math.random()<.3?'50%':'1px'};pointer-events:none;z-index:9999`;
  document.body.appendChild(p);confP.push(p);
  const a2=p.animate([{transform:'translate(-50%,-50%) rotate(0deg) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d+28}px)) rotate(${(Math.random()-.5)*900}deg) scale(.7)`,opacity:0}],{duration:1000,easing:'cubic-bezier(.15,.7,.3,1)',fill:'forwards'});
  a2.onfinish=()=>{p.remove();confP=confP.filter(x=>x!==p)};
 }
}
document.addEventListener('mouseover',ev=>{
 const t=ev.target.closest&&ev.target.closest('.x-conf');
 if(!t||(ev.relatedTarget&&t.contains(ev.relatedTarget)))return;
 confetti(t);
});
/* Mascote "C": ao entrar na área do aluno, dá tchau por 2 s e sai rolando para a esquerda */
let XK=null;
function mascot(){
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const old=document.getElementById('x-mascot');if(old)old.remove();
 const el=document.createElement('div');el.id='x-mascot';el.setAttribute('aria-hidden','true');
 el.innerHTML='<svg viewBox="0 0 125 120"><circle cx="60" cy="60" r="34" fill="#fff"/><g class="x-arm" stroke-linecap="round"><line x1="88.5" y1="27" x2="108" y2="14" stroke="#121212" stroke-width="12"/><line x1="88.5" y1="27" x2="108" y2="14" stroke="#ffd43b" stroke-width="6"/><circle cx="110" cy="11" r="8" fill="#ffd43b" stroke="#121212" stroke-width="3"/></g><g class="x-seg" fill="#121212"><path d="M95.86 19.62A54.00 54.00 0 0 0 63.19 6.09L63.19 26.90A33.26 33.26 0 0 1 81.15 34.33Z"/><path d="M56.81 6.09A54.00 54.00 0 0 0 24.14 19.62L38.85 34.33A33.26 33.26 0 0 1 56.81 26.90Z"/><path d="M19.62 24.14A54.00 54.00 0 0 0 6.09 56.81L26.90 56.81A33.26 33.26 0 0 1 34.33 38.85Z"/><path d="M6.09 63.19A54.00 54.00 0 0 0 19.62 95.86L34.33 81.15A33.26 33.26 0 0 1 26.90 63.19Z"/><path d="M24.14 100.38A54.00 54.00 0 0 0 56.81 113.91L56.81 93.10A33.26 33.26 0 0 1 38.85 85.67Z"/><path d="M63.19 113.91A54.00 54.00 0 0 0 95.86 100.38L81.15 85.67A33.26 33.26 0 0 1 63.19 93.10Z"/></g><circle cx="60" cy="60" r="20.5" fill="#eb1c25"/><g stroke="#121212" stroke-width="2"><circle cx="50" cy="19" r="5.5" fill="#fff"/><circle cx="69" cy="19" r="5.5" fill="#fff"/></g><circle cx="51.5" cy="19.5" r="2.4" fill="#121212"/><circle cx="70.5" cy="19.5" r="2.4" fill="#121212"/><path d="M53 31Q59.5 37 66 31" fill="none" stroke="#121212" stroke-width="2.6" stroke-linecap="round"/></svg>';
 document.body.appendChild(el);
 const dist=el.getBoundingClientRect().right+30;
 const ring=document.createElement('i');ring.className='x-ring';el.appendChild(ring);
 ring.animate([{transform:'scale(.2)',opacity:.9},{transform:'scale(1.9)',opacity:0}],{duration:900,easing:'ease-out',fill:'forwards'});
 const C=['#ffd43b','#e8306f','#2f5bff','#0a7a3d','#ff8a00'];
 for(let i=0;i<10;i++){
  const s=document.createElement('i'),a=Math.PI*2*i/10,d=70+Math.random()*30;s.className='x-sp';s.style.background=C[i%5];el.appendChild(s);
  s.animate([{transform:'translate(-50%,-50%) scale(0)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(1.4) rotate(180deg)`,opacity:1,offset:.5},{transform:`translate(calc(-50% + ${Math.cos(a)*d*1.3}px),calc(-50% + ${Math.sin(a)*d*1.3}px)) scale(0)`,opacity:0}],{duration:1000,delay:180,easing:'ease-out',fill:'both'});
 }
 el.animate([
  {transform:'translateY(70px) scale(0) rotate(-300deg)',opacity:0,offset:0,easing:'ease-out'},
  {transform:'translateY(-30px) scale(1.25,.85) rotate(18deg)',opacity:1,offset:.0993,easing:'ease-in-out'},
  {transform:'translateY(0) scale(.88,1.12) rotate(-8deg)',opacity:1,offset:.1702,easing:'ease-in-out'},
  {transform:'translateY(-10px) scale(1.06,.96) rotate(3deg)',opacity:1,offset:.2268,easing:'ease-in-out'},
  {transform:'none',opacity:1,offset:.2683,easing:'linear'},
  {transform:'none',opacity:1,offset:.7561,easing:'ease-in'},
  {transform:`translateX(${-dist}px) rotate(-420deg)`,opacity:1,offset:1}
 ],{duration:4100,fill:'forwards'}).onfinish=()=>el.remove();
}
const b2=render;
render=function(){b2();const k=S.view==='dash'?'dash:'+S.prof:S.view;if(S.view==='dash'&&k!==XK)mascot();if(S.view!=='dash'){const m=document.getElementById('x-mascot');if(m)m.remove()}XK=k};

})();

render();

// Reabre a sessão de quem já entrou antes (token guardado no navegador, validado pela API).
(async()=>{
 const t=tokenGet();if(!t||!API)return;
 try{
  const d=await api('/api/auth/me',{token:t});
  setUser(d.usuario);
  if(['home','login','signup'].includes(S.view)){S.sec='plano';go('dash')}else render();
 }catch(err){
  // 401: token inválido/expirado. O api-client já limpou o token.
  if(err.status===401){tokenSet('');go('login');noticeSessionExpired()}
 }   // sem rede: mantém o token para tentar de novo depois
})();

