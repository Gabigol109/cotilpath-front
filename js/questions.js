/* ============================================================================
   CotilPath — banco de questões de vestibular

   76 questões originais, escritas para o projeto, separadas por ano do ensino
   médio e por matéria:
   - 16 questões do 1º ano;
   - 30 questões do 2º ano;
   - 30 questões do 3º ano.

   Formato de cada item:
   { id, materia, assunto, ano, enunciado, imagem, alternativas, correta, explicacao }
   - ano: 1, 2 ou 3 (ano em que o conteúdo costuma ser estudado);
   - correta: índice da alternativa correta (0 = A, 1 = B, ...);
   - este arquivo não contém segredos e pode ser servido publicamente.
   ========================================================================= */
(function (global) {
  'use strict';

  function q(id, materia, assunto, ano, enunciado, alternativas, correta, explicacao) {
    return { id, materia, assunto, ano, enunciado, imagem: '', alternativas, correta, explicacao };
  }

  var QUESTOES = [
    /* ================= 1º ANO — 16 questões ================= */
    q('v01', 'Matemática', 'Conjuntos', 1,
      'Numa turma de 40 alunos, 25 praticam natação, 18 praticam vôlei e 8 praticam as duas modalidades. Quantos alunos não praticam nenhuma delas?',
      ['3', '5', '7', '8'], 1,
      'Quem pratica pelo menos uma modalidade soma 25 + 18 − 8 = 35 alunos. Como a turma tem 40, sobram 40 − 35 = 5 alunos.'),

    q('v02', 'Matemática', 'Função afim', 1,
      'Se f(x) = 2x − 5, qual é o valor de f(4)?',
      ['−3', '1', '3', '13'], 2,
      'Substituindo x por 4: f(4) = 2 · 4 − 5 = 8 − 5 = 3.'),

    q('v03', 'Matemática', 'Porcentagem', 1,
      'Uma blusa custa R$ 240,00 e está com 15% de desconto. Qual é o preço final?',
      ['R$ 180,00', 'R$ 204,00', 'R$ 216,00', 'R$ 225,00'], 1,
      'O desconto é 15% de 240 = 36. O preço final é 240 − 36 = R$ 204,00, o mesmo que 240 · 0,85.'),

    q('v04', 'Matemática', 'Progressão aritmética', 1,
      'Em uma progressão aritmética, o primeiro termo é 7 e a razão é 4. Qual é o 8º termo?',
      ['28', '31', '35', '39'], 2,
      'a₈ = a₁ + 7r = 7 + 7 · 4 = 35.'),

    q('v05', 'Português', 'Figuras de linguagem', 1,
      'Na frase “O vento sussurrava segredos ao ouvido das árvores”, predomina qual figura de linguagem?',
      ['Metonímia', 'Personificação', 'Hipérbole', 'Eufemismo'], 1,
      'A personificação (ou prosopopeia) atribui ações e sentimentos humanos a seres inanimados, como o vento que sussurra.'),

    q('v06', 'Português', 'Crase', 1,
      'Qual frase está correta quanto ao uso da crase?',
      ['Vou à escola todos os dias.', 'Vou a escola todos os dias.', 'Entreguei o presente à ela.', 'Cheguei à Brasília ontem.'], 0,
      '“Vou à escola” está correto porque o verbo ir exige a preposição “a” e o substantivo escola admite o artigo “a”. Diante de pronome pessoal (“ela”) e de cidade que não admite artigo (“Brasília”), não há crase.'),

    q('v07', 'Literatura', 'Romantismo', 1,
      'Qual romance é uma obra do Romantismo indianista brasileiro, escrita por José de Alencar?',
      ['Dom Casmurro', 'Iracema', 'O Cortiço', 'Vidas Secas'], 1,
      'Iracema, de José de Alencar, integra a fase indianista do Romantismo e idealiza a figura indígena e a formação da nacionalidade.'),

    q('v08', 'História', 'Revolução Francesa', 1,
      'Qual acontecimento de 1789 é tradicionalmente considerado o marco inicial da Revolução Francesa?',
      ['A execução de Luís XVI', 'A queda da Bastilha', 'A coroação de Napoleão', 'O Congresso de Viena'], 1,
      'Em 14 de julho de 1789, o povo de Paris tomou a Bastilha, prisão que simbolizava o absolutismo. O episódio é adotado como marco do início da Revolução.'),

    q('v09', 'História', 'Grandes Navegações', 1,
      'O Tratado de Tordesilhas, assinado em 1494, dividiu as terras do Novo Mundo entre quais países?',
      ['Portugal e Espanha', 'Inglaterra e França', 'Espanha e Holanda', 'Portugal e Inglaterra'], 0,
      'O tratado estabeleceu uma linha imaginária e repartiu entre Portugal e Espanha as terras então descobertas e as que ainda seriam descobertas.'),

    q('v10', 'Geografia', 'Coordenadas geográficas', 1,
      'Em relação aos hemisférios, a maior parte do território brasileiro está situada:',
      ['Ao norte e a leste', 'Ao sul e a oeste', 'Ao norte e a oeste', 'Ao sul e a leste'], 1,
      'A maior parte do Brasil fica ao sul da linha do Equador (hemisfério sul) e a oeste do meridiano de Greenwich (hemisfério oeste).'),

    q('v11', 'Geografia', 'Climas', 1,
      'O clima predominante na região amazônica é:',
      ['Equatorial', 'Semiárido', 'Subtropical', 'Temperado oceânico'], 0,
      'O clima equatorial caracteriza-se por temperaturas elevadas e chuvas abundantes durante todo o ano, típicas da Amazônia.'),

    q('v12', 'Biologia', 'Citologia', 1,
      'Qual organela é a principal responsável pela produção de ATP na respiração celular?',
      ['Ribossomo', 'Mitocôndria', 'Lisossomo', 'Complexo de Golgi'], 1,
      'A mitocôndria abriga as etapas da respiração aeróbica que geram a maior parte do ATP utilizado pela célula.'),

    q('v13', 'Biologia', 'Fotossíntese', 1,
      'Na fotossíntese, qual gás é liberado para a atmosfera?',
      ['Gás carbônico', 'Oxigênio', 'Nitrogênio', 'Metano'], 1,
      'Na fotossíntese, a água é quebrada e o oxigênio é liberado como subproduto, enquanto o gás carbônico é consumido.'),

    q('v14', 'Física', 'Cinemática', 1,
      'Um carro se desloca a 90 km/h. Essa velocidade, em metros por segundo, corresponde a:',
      ['15 m/s', '20 m/s', '25 m/s', '30 m/s'], 2,
      'Para converter km/h em m/s, divide-se por 3,6: 90 ÷ 3,6 = 25 m/s.'),

    q('v15', 'Física', 'Leis de Newton', 1,
      'Uma força resultante de 20 N atua sobre um corpo de 10 kg. Qual é a aceleração adquirida?',
      ['0,5 m/s²', '2 m/s²', '10 m/s²', '200 m/s²'], 1,
      'Pela segunda lei de Newton, F = m · a. Logo, a = F ÷ m = 20 ÷ 10 = 2 m/s².'),

    q('v16', 'Química', 'Modelos atômicos', 1,
      'O número atômico de um elemento químico corresponde ao número de:',
      ['Nêutrons', 'Prótons', 'Elétrons na camada de valência', 'Massa atômica'], 1,
      'O número atômico (Z) é a quantidade de prótons no núcleo e é o que identifica o elemento químico.'),

    /* ================= 2º ANO — 30 questões ================= */
    q('v17', 'Matemática', 'Progressão geométrica', 2,
      'Em uma progressão geométrica, o primeiro termo é 2 e a razão é 3. Qual é o 5º termo?',
      ['54', '81', '162', '243'], 2,
      'a₅ = a₁ · q⁴ = 2 · 3⁴ = 2 · 81 = 162.'),

    q('v18', 'Matemática', 'Logaritmos', 2,
      'Qual é o valor de log₂ 32?',
      ['4', '5', '6', '16'], 1,
      'log₂ 32 é o expoente que, aplicado a 2, resulta em 32. Como 2⁵ = 32, o valor é 5.'),

    q('v19', 'Matemática', 'Trigonometria', 2,
      'Qual é o valor de sen 30°?',
      ['0', '1/2', '√2/2', '√3/2'], 1,
      'No triângulo retângulo, sen 30° = 1/2. Esse é um dos ângulos notáveis.'),

    q('v20', 'Matemática', 'Geometria analítica', 2,
      'Qual é a distância entre os pontos (0, 0) e (3, 4) no plano cartesiano?',
      ['3', '4', '5', '7'], 2,
      'd = √[(3 − 0)² + (4 − 0)²] = √(9 + 16) = √25 = 5.'),

    q('v21', 'Matemática', 'Probabilidade', 2,
      'Duas moedas honestas são lançadas. Qual é a probabilidade de saírem duas caras?',
      ['1/2', '1/3', '1/4', '1/8'], 2,
      'Os casos possíveis são CC, CK, KC e KK. Apenas um deles tem duas caras, então a probabilidade é 1/4.'),

    q('v22', 'Física', 'Leis de Newton', 2,
      'Qual lei de Newton explica por que um passageiro é projetado para frente quando o ônibus freia bruscamente?',
      ['Primeira lei (inércia)', 'Segunda lei', 'Terceira lei', 'Lei de Ohm'], 0,
      'Pela inércia, o passageiro tende a manter seu estado de movimento. Quando o ônibus freia, o corpo continua para frente até que uma força o desacelere.'),

    q('v23', 'Física', 'Trabalho', 2,
      'Uma força constante de 20 N arrasta um bloco por 5 m na mesma direção e no mesmo sentido do deslocamento. Qual é o trabalho realizado?',
      ['4 J', '25 J', '100 J', '200 J'], 2,
      'Como força e deslocamento têm a mesma direção e sentido, W = F · d = 20 · 5 = 100 J.'),

    q('v24', 'Física', 'Calorimetria', 2,
      'Qual é a quantidade de calor necessária para elevar em 10 °C a temperatura de 2 kg de água? (Considere c = 4200 J/kg·°C.)',
      ['840 J', '8 400 J', '84 000 J', '840 000 J'], 2,
      'Q = m · c · ΔT = 2 · 4200 · 10 = 84 000 J.'),

    q('v25', 'Física', 'Óptica', 2,
      'Em um espelho plano, a imagem formada é sempre:',
      ['Real e invertida', 'Virtual e do mesmo tamanho do objeto', 'Real e maior que o objeto', 'Virtual e menor que o objeto'], 1,
      'O espelho plano forma imagem virtual, direita, do mesmo tamanho do objeto e simétrica em relação ao espelho.'),

    q('v26', 'Química', 'Balanceamento', 2,
      'Na equação H₂ + O₂ → H₂O, os coeficientes que a equilibram são, respectivamente:',
      ['1, 1, 1', '2, 1, 2', '2, 2, 2', '1, 2, 1'], 1,
      'Com 2 H₂ + 1 O₂ → 2 H₂O, há 4 átomos de hidrogênio e 2 de oxigênio nos dois lados da equação.'),

    q('v27', 'Química', 'Mol', 2,
      'Quantas partículas há em 1 mol de qualquer substância? (Use 6,0 × 10²³.)',
      ['6,0 × 10²²', '6,0 × 10²³', '6,0 × 10²⁴', '1,0 × 10²³'], 1,
      'A constante de Avogadro indica que 1 mol contém aproximadamente 6,0 × 10²³ partículas.'),

    q('v28', 'Química', 'pH', 2,
      'Uma solução apresenta [H⁺] = 1,0 × 10⁻³ mol/L. Qual é o seu pH?',
      ['1', '3', '7', '11'], 1,
      'pH = −log[H⁺] = −log(10⁻³) = 3. A solução é ácida.'),

    q('v29', 'Química', 'Separação de misturas', 2,
      'Para separar água e álcool, que formam uma mistura homogênea, o método mais adequado é:',
      ['Filtração', 'Decantação', 'Destilação fracionada', 'Catação'], 2,
      'A destilação fracionada separa líquidos miscíveis com pontos de ebulição diferentes, como água e álcool.'),

    q('v30', 'Biologia', 'Genética', 2,
      'No cruzamento entre dois indivíduos heterozigotos (Aa × Aa), qual é a proporção fenotípica esperada?',
      ['1:1', '1:2:1', '3:1', '9:3:3:1'], 2,
      'O cruzamento gera 1 AA, 2 Aa e 1 aa. Como A é dominante, a proporção fenotípica é 3 dominantes : 1 recessivo.'),

    q('v31', 'Biologia', 'Ecologia', 2,
      'Em uma cadeia alimentar, os organismos produtores são aqueles que:',
      ['Consomem apenas carne', 'Produzem matéria orgânica a partir de substâncias inorgânicas', 'Decompõem a matéria orgânica', 'Ocupam o último nível trófico'], 1,
      'Produtores, como plantas e algas, realizam fotossíntese (ou quimiossíntese) e transformam substâncias inorgânicas em matéria orgânica.'),

    q('v32', 'Biologia', 'Circulação', 2,
      'O trajeto do sangue do coração aos pulmões e de volta ao coração é chamado de:',
      ['Grande circulação', 'Pequena circulação', 'Circulação linfática', 'Circulação portal'], 1,
      'A pequena circulação, ou circulação pulmonar, leva sangue do ventrículo direito aos pulmões e o traz de volta ao átrio esquerdo.'),

    q('v33', 'Biologia', 'Osmose', 2,
      'Quando uma célula é colocada em meio hipotônico, a água tende a:',
      ['Sair da célula', 'Entrar na célula', 'Não se mover', 'Sair e entrar na mesma proporção'], 1,
      'No meio hipotônico, a concentração de soluto é menor fora da célula. A água se desloca para o meio mais concentrado, entrando na célula.'),

    q('v34', 'História', 'Revolução Industrial', 2,
      'Por que a Inglaterra é considerada o berço da Revolução Industrial?',
      ['Porque foi o primeiro país a abolir a escravidão', 'Porque reunia capital, recursos naturais e mercado consumidor', 'Porque não possuía colônias', 'Porque proibiu o uso de máquinas'], 1,
      'A Inglaterra combinou acumulação de capital, carvão e ferro, mão de obra disponível, estabilidade política e amplo mercado consumidor, inclusive colonial.'),

    q('v35', 'História', 'Iluminismo', 2,
      'Qual pensador iluminista propôs a separação dos poderes em Executivo, Legislativo e Judiciário?',
      ['Voltaire', 'Rousseau', 'Montesquieu', 'Adam Smith'], 2,
      'Montesquieu defendeu, em O espírito das leis, a divisão dos poderes como forma de limitar o absolutismo e preservar a liberdade.'),

    q('v36', 'História', 'Independência do Brasil', 2,
      'Em que ano o Brasil proclamou sua independência de Portugal?',
      ['1789', '1808', '1822', '1889'], 2,
      'A independência foi proclamada em 7 de setembro de 1822, por D. Pedro I, às margens do riacho Ipiranga.'),

    q('v37', 'Geografia', 'Urbanização', 2,
      'O deslocamento de pessoas do campo para a cidade é chamado de:',
      ['Êxodo rural', 'Migração pendular', 'Nomadismo', 'Transumância'], 0,
      'O êxodo rural é a migração da população do campo para as cidades, geralmente motivada por busca de emprego e melhores condições de vida.'),

    q('v38', 'Geografia', 'Climatologia', 2,
      'O fenômeno El Niño está associado ao aquecimento anormal das águas do:',
      ['Atlântico Norte', 'Índico Sul', 'Pacífico equatorial', 'Mediterrâneo'], 2,
      'O El Niño é o aquecimento anormal das águas superficiais do Pacífico equatorial, com impactos no clima de várias regiões do planeta.'),

    q('v39', 'Geografia', 'Blocos econômicos', 2,
      'Quais países são membros fundadores do Mercosul?',
      ['Brasil, Argentina, Chile e Peru', 'Brasil, Argentina, Paraguai e Uruguai', 'Brasil, México, Canadá e Estados Unidos', 'Brasil, Venezuela, Colômbia e Equador'], 1,
      'O Mercosul foi criado pelo Tratado de Assunção (1991) por Brasil, Argentina, Paraguai e Uruguai.'),

    q('v40', 'Português', 'Concordância verbal', 2,
      'Qual frase está correta quanto à concordância verbal?',
      ['Fazem dois anos que ele saiu.', 'Faz dois anos que ele saiu.', 'Houveram muitos problemas.', 'Existe muitas pessoas aqui.'], 1,
      'O verbo fazer, indicando tempo decorrido, é impessoal e fica na 3ª pessoa do singular: “Faz dois anos”. Haver também é impessoal, e existir concorda com o sujeito (“Existem muitas pessoas”).'),

    q('v41', 'Português', 'Regência verbal', 2,
      'Qual frase está correta quanto à regência do verbo assistir no sentido de “ver”?',
      ['Assistimos o filme.', 'Assistimos ao filme.', 'Assistimos no filme.', 'Assistimos pelo filme.'], 1,
      'No sentido de ver ou presenciar, assistir é transitivo indireto e exige a preposição a: “Assistimos ao filme”.'),

    q('v42', 'Literatura', 'Realismo', 2,
      'Qual autor é considerado o principal representante do Realismo brasileiro, com obras como Dom Casmurro?',
      ['José de Alencar', 'Machado de Assis', 'Aluísio Azevedo', 'Graciliano Ramos'], 1,
      'Machado de Assis inaugura o Realismo no Brasil com Memórias Póstumas de Brás Cubas e aprofunda a análise psicológica e crítica social em Dom Casmurro.'),

    q('v43', 'Inglês', 'Simple past', 2,
      'Complete a frase: “She ___ to school yesterday.”',
      ['go', 'goes', 'went', 'gone'], 2,
      'Yesterday indica passado. O passado simples do verbo irregular go é went.'),

    q('v44', 'Inglês', 'Connectors', 2,
      'Na frase “The test was hard; however, she passed”, a palavra “however” indica:',
      ['Adição', 'Contraste', 'Causa', 'Conclusão'], 1,
      'However é um conectivo de contraste, equivalente a “porém” ou “no entanto”.'),

    q('v45', 'Filosofia', 'Sócrates', 2,
      'O método de Sócrates que consiste em perguntar e refutar para chegar ao conhecimento é chamado de:',
      ['Dialética materialista', 'Maiêutica', 'Empirismo', 'Utilitarismo'], 1,
      'A maiêutica socrática é a arte de conduzir o interlocutor, por meio de perguntas, a descobrir o conhecimento que já traz em si.'),

    q('v46', 'Sociologia', 'Durkheim', 2,
      'Para Émile Durkheim, os fatos sociais são:',
      ['Escolhas individuais', 'Manifestações subjetivas', 'Maneiras de agir exteriores ao indivíduo e coercitivas', 'Apenas conflitos de classe'], 2,
      'Durkheim define fato social como toda maneira de agir, pensar e sentir exterior ao indivíduo, dotada de poder de coerção e geral em uma sociedade.'),

    /* ================= 3º ANO — 30 questões ================= */
    q('v47', 'Matemática', 'Derivadas', 3,
      'Qual é a derivada de f(x) = x² no ponto x = 3?',
      ['3', '6', '9', '2x'], 1,
      'A derivada é f′(x) = 2x. No ponto x = 3, f′(3) = 2 · 3 = 6.'),

    q('v48', 'Matemática', 'Integrais', 3,
      'Qual é o valor de ∫₀² x dx?',
      ['1', '2', '4', '8'], 1,
      'A primitiva de x é x²/2. Calculando de 0 a 2: 2²/2 − 0²/2 = 2.'),

    q('v49', 'Matemática', 'Análise combinatória', 3,
      'De quantas maneiras diferentes podemos escolher 2 pessoas entre 5?',
      ['5', '10', '20', '25'], 1,
      'A ordem não importa, então usamos combinação: C(5, 2) = 5! ÷ (2! · 3!) = 10.'),

    q('v50', 'Matemática', 'Probabilidade', 3,
      'Dois dados honestos são lançados. Qual é a probabilidade de a soma dos resultados ser 7?',
      ['1/12', '1/9', '1/6', '1/3'], 2,
      'São 36 resultados possíveis. As somas 7 ocorrem em (1,6), (2,5), (3,4), (4,3), (5,2) e (6,1): 6 casos. Logo, 6/36 = 1/6.'),

    q('v51', 'Matemática', 'Geometria espacial', 3,
      'Qual é o volume de um cone com raio da base de 3 cm e altura de 4 cm? (Deixe o resultado em função de π.)',
      ['12π cm³', '24π cm³', '36π cm³', '48π cm³'], 0,
      'V = (1/3) · π · r² · h = (1/3) · π · 9 · 4 = 12π cm³.'),

    q('v52', 'Física', 'Movimento uniformemente variado', 3,
      'Um corpo parte com velocidade de 5 m/s e acelera a 2 m/s². Qual é a sua velocidade após 3 s?',
      ['6 m/s', '10 m/s', '11 m/s', '16 m/s'], 2,
      'v = v₀ + a · t = 5 + 2 · 3 = 11 m/s.'),

    q('v53', 'Física', 'Energia', 3,
      'Qual é a energia potencial gravitacional de um corpo de 2 kg a 5 m de altura? (Use g = 10 m/s².)',
      ['10 J', '20 J', '50 J', '100 J'], 3,
      'Eₚ = m · g · h = 2 · 10 · 5 = 100 J.'),

    q('v54', 'Física', 'Eletricidade', 3,
      'Um resistor de 4 Ω é submetido a uma tensão de 12 V. Qual é a corrente que o atravessa?',
      ['0,33 A', '3 A', '8 A', '48 A'], 1,
      'Pela primeira lei de Ohm, U = R · i. Logo, i = U ÷ R = 12 ÷ 4 = 3 A.'),

    q('v55', 'Física', 'Ondas', 3,
      'Uma onda tem comprimento de onda de 2 m e frequência de 5 Hz. Qual é a sua velocidade?',
      ['0,4 m/s', '2,5 m/s', '10 m/s', '20 m/s'], 2,
      'v = λ · f = 2 · 5 = 10 m/s.'),

    q('v56', 'Química', 'Estequiometria', 3,
      'Na reação 2 H₂ + O₂ → 2 H₂O, quantos mols de água são produzidos a partir de 4 mols de H₂?',
      ['1', '2', '4', '8'], 2,
      'A proporção é 2 mols de H₂ para 2 mols de H₂O, ou seja, 1:1. Assim, 4 mols de H₂ produzem 4 mols de água.'),

    q('v57', 'Química', 'Soluções', 3,
      'Qual é a concentração molar de uma solução que contém 0,5 mol de soluto em 0,5 L de solução?',
      ['0,25 mol/L', '0,5 mol/L', '1 mol/L', '2 mol/L'], 2,
      'M = n ÷ V = 0,5 mol ÷ 0,5 L = 1 mol/L.'),

    q('v58', 'Química', 'Química orgânica', 3,
      'O etanol pertence a qual função orgânica?',
      ['Aldeído', 'Cetona', 'Álcool', 'Ácido carboxílico'], 2,
      'O etanol (C₂H₅OH) possui o grupo hidroxila (−OH) ligado a um carbono saturado, o que caracteriza a função álcool.'),

    q('v59', 'Química', 'Equilíbrio químico', 3,
      'Em uma reação gasosa em equilíbrio, o aumento da pressão desloca o equilíbrio para o lado:',
      ['Com maior número de mols gasosos', 'Com menor número de mols gasosos', 'Dos reagentes, sempre', 'Dos produtos, sempre'], 1,
      'Pelo princípio de Le Chatelier, o aumento da pressão favorece o lado com menor volume, isto é, com menor número de mols de gás.'),

    q('v60', 'Biologia', 'Genética molecular', 3,
      'No DNA, as bases nitrogenadas se pareiam da seguinte forma:',
      ['A com G e C com T', 'A com T e C com G', 'A com C e T com G', 'A com U e C com G'], 1,
      'No DNA, a adenina (A) pareia com a timina (T) e a citosina (C) pareia com a guanina (G), por meio de pontes de hidrogênio.'),

    q('v61', 'Biologia', 'Evolução', 3,
      'A ideia de seleção natural foi proposta por:',
      ['Lamarck', 'Darwin', 'Mendel', 'Pasteur'], 1,
      'Charles Darwin propôs a seleção natural em A origem das espécies (1859). Alfred Wallace chegou a uma ideia semelhante de forma independente.'),

    q('v62', 'Biologia', 'Meiose', 3,
      'A meiose, a partir de uma célula diploide, produz quantas células haploides?',
      ['1', '2', '4', '8'], 2,
      'A meiose tem duas divisões consecutivas e origina quatro células haploides geneticamente diferentes.'),

    q('v63', 'Biologia', 'Imunologia', 3,
      'Qual tipo de célula é responsável pela produção de anticorpos?',
      ['Hemácias', 'Plaquetas', 'Plasmócitos', 'Neurônios'], 2,
      'Os plasmócitos são linfócitos B diferenciados e especializados na produção e secreção de anticorpos.'),

    q('v64', 'História', 'Era Vargas', 3,
      'O Estado Novo, período autoritário da Era Vargas, durou de:',
      ['1930 a 1934', '1934 a 1937', '1937 a 1945', '1945 a 1964'], 2,
      'O Estado Novo foi instaurado em 1937, com o fechamento do Congresso, e durou até 1945, quando Vargas foi deposto.'),

    q('v65', 'História', 'Guerra Fria', 3,
      'Qual plano dos Estados Unidos ofereceu ajuda econômica à Europa Ocidental após a Segunda Guerra Mundial?',
      ['Plano Colombo', 'Plano Marshall', 'Plano Quinquenal', 'Plano Real'], 1,
      'O Plano Marshall (1948) financiou a reconstrução da Europa Ocidental e também serviu para conter a influência soviética na região.'),

    q('v66', 'História', 'Ditadura militar', 3,
      'Qual ato institucional de 1968 endureceu a ditadura militar no Brasil, fechando o Congresso e suspendendo garantias constitucionais?',
      ['AI-1', 'AI-2', 'AI-5', 'Lei Áurea'], 2,
      'O AI-5, de dezembro de 1968, fechou o Congresso, autorizou cassações e suspendeu o habeas corpus para crimes políticos, marcando o período mais repressivo da ditadura.'),

    q('v67', 'Geografia', 'Globalização', 3,
      'A divisão internacional do trabalho caracteriza-se por:',
      ['Igualdade de salários entre todos os países', 'Distribuição desigual das etapas produtivas entre os países', 'Fim do comércio internacional', 'Autossuficiência de todos os países'], 1,
      'Na divisão internacional do trabalho, diferentes países se especializam em etapas distintas da produção, geralmente com maior valor agregado concentrado nos países centrais.'),

    q('v68', 'Geografia', 'Meio ambiente', 3,
      'Qual gás é o principal responsável pelo aumento do efeito estufa nas últimas décadas?',
      ['Oxigênio', 'Nitrogênio', 'Gás carbônico', 'Ozônio estratosférico'], 2,
      'O gás carbônico (CO₂), liberado principalmente pela queima de combustíveis fósseis e pelo desmatamento, é o principal contribuinte para o aumento do efeito estufa.'),

    q('v69', 'Geografia', 'Geografia agrária', 3,
      'A concentração de terras no Brasil está relacionada historicamente:',
      ['À distribuição igualitária desde a colonização', 'À herança colonial e à estrutura fundiária concentrada', 'Ao fim da agricultura familiar', 'À ausência de latifúndios'], 1,
      'A estrutura fundiária brasileira concentrada remonta às sesmarias e à Lei de Terras de 1850, que dificultou o acesso à terra por pequenos produtores e ex-escravizados.'),

    q('v70', 'Literatura', 'Modernismo', 3,
      'A Semana de Arte Moderna, marco do Modernismo brasileiro, ocorreu em:',
      ['1902', '1922', '1930', '1945'], 1,
      'A Semana de Arte Moderna foi realizada no Teatro Municipal de São Paulo em fevereiro de 1922.'),

    q('v71', 'Português', 'Figuras de linguagem', 3,
      'Em “Li Machado de Assis”, há qual figura de linguagem?',
      ['Metáfora', 'Metonímia', 'Antítese', 'Pleonasmo'], 1,
      'A metonímia substitui um termo por outro com relação de proximidade. Aqui, o autor substitui a obra: “Li Machado de Assis” significa “li uma obra de Machado de Assis”.'),

    q('v72', 'Português', 'Coesão textual', 3,
      'No período “Estudou muito, portanto foi aprovado”, o conectivo “portanto” expressa:',
      ['Oposição', 'Conclusão', 'Causa', 'Condição'], 1,
      'Portanto é um conectivo conclusivo: a aprovação é apresentada como consequência lógica do fato de ter estudado muito.'),

    q('v73', 'Inglês', 'Conditional', 3,
      'Complete a frase: “If I had studied, I ___ the exam.”',
      ['will pass', 'would pass', 'would have passed', 'passed'], 2,
      'Trata-se de um condicional irreal no passado (third conditional): if + past perfect, would have + past participle.'),

    q('v74', 'Inglês', 'Passive voice', 3,
      'Escolha a forma passiva correta: “Machado de Assis wrote the book.”',
      ['The book wrote by Machado de Assis.', 'The book was written by Machado de Assis.', 'The book is wrote by Machado de Assis.', 'The book has wrote by Machado de Assis.'], 1,
      'No passado simples, a voz passiva é formada por was/were + particípio: “The book was written by Machado de Assis”.'),

    q('v75', 'Filosofia', 'Kant', 3,
      'O imperativo categórico de Kant determina que devemos agir:',
      ['Por interesse pessoal', 'Segundo uma máxima que possa ser universalizada', 'Conforme a vontade de Deus', 'Apenas por hábito'], 1,
      'Kant formula o imperativo categórico: age apenas segundo uma máxima tal que possas ao mesmo tempo querer que ela se torne lei universal.'),

    q('v76', 'Sociologia', 'Marx', 3,
      'Para Karl Marx, a mais-valia corresponde:',
      ['Ao lucro obtido com a venda de ações', 'À diferença entre o valor produzido pelo trabalho e o salário pago', 'Ao imposto cobrado pelo Estado', 'À renda da terra'], 1,
      'A mais-valia é a diferença entre o valor criado pelo trabalhador e o salário que ele recebe, apropriada pelo capitalista.'),

    /* Exemplo de imagem desativada: todas as questões são textuais. */
  ];

  global.COTILPATH_QUESTIONS = QUESTOES;
})(typeof window !== 'undefined' ? window : globalThis);
