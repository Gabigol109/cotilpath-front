/* ============================================================================
   CotilPath — banco de questões de Matemática

   76 questões originais, escritas para o projeto, todas de Matemática e
   separadas por ano do ensino médio:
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
      'Em uma progressão aritmética, o primeiro termo é 7 e a razão é 4. Qual é o 12º termo?',
      ['47', '51', '55', '59'], 1,
      'aₙ = a₁ + (n − 1) · r = 7 + 11 · 4 = 7 + 44 = 51.'),

    q('v05', 'Matemática', 'Razão e proporção', 1,
      'Em um mapa cuja escala é 1:250, a distância entre duas cidades é 8 cm. Qual é a distância real, em metros?',
      ['16 m', '18 m', '20 m', '25 m'], 2,
      '8 cm · 250 = 2 000 cm. Como 1 m tem 100 cm, a distância real é 2 000 ÷ 100 = 20 m.'),

    q('v06', 'Matemática', 'Regra de três', 1,
      'Cinco máquinas produzem 1 200 peças em 4 horas. Mantendo o mesmo ritmo, quantas peças oito máquinas produzem em 6 horas?',
      ['2 400', '2 640', '2 880', '3 200'], 2,
      'Cada máquina produz 1 200 ÷ (5 · 4) = 60 peças por hora. Em 6 horas, oito máquinas produzem 8 · 6 · 60 = 2 880 peças.'),

    q('v07', 'Matemática', 'Média aritmética', 1,
      'Um aluno tirou as notas 7, 8, 6, 9 e 10. Qual é a média aritmética dessas notas?',
      ['7,5', '8', '8,2', '8,5'], 1,
      'A soma das notas é 7 + 8 + 6 + 9 + 10 = 40. Dividindo por 5 provas: 40 ÷ 5 = 8.'),

    q('v08', 'Matemática', 'Sistema de equações', 1,
      'No sistema 2x + 3y = 12 e x − y = 1, qual é o valor de x + y?',
      ['3', '4', '5', '6'], 2,
      'Da segunda equação, x = y + 1. Substituindo: 2(y + 1) + 3y = 12, ou seja, 5y = 10 e y = 2. Logo x = 3 e x + y = 5.'),

    q('v09', 'Matemática', 'Produtos notáveis', 1,
      'Simplificando a expressão (x + 4)² − (x − 4)², obtém-se:',
      ['8x', '16x', '16', '8'], 1,
      'Pela diferença de quadrados: a² − b² = (a + b)(a − b). Assim, (x + 4 + x − 4)(x + 4 − x + 4) = 2x · 8 = 16x.'),

    q('v10', 'Matemática', 'Fatoração', 1,
      'Qual é a forma fatorada do trinômio x² − 9x + 20?',
      ['(x − 2)(x − 10)', '(x − 4)(x − 5)', '(x + 4)(x + 5)', '(x − 1)(x − 20)'], 1,
      'Precisamos de dois números que somem −9 e multipliquem 20: são −4 e −5. Logo x² − 9x + 20 = (x − 4)(x − 5).'),

    q('v11', 'Matemática', 'Equação do 2º grau', 1,
      'As raízes da equação x² − 5x + 6 = 0 são 2 e 3. Qual é a soma dessas raízes?',
      ['2', '3', '5', '6'], 2,
      'Pela relação de soma das raízes, S = −b ÷ a = 5 ÷ 1 = 5. Conferindo: 2 + 3 = 5.'),

    q('v12', 'Matemática', 'Função quadrática', 1,
      'Qual é o vértice da parábola da função f(x) = x² − 4x + 3?',
      ['(2, −1)', '(−2, −1)', '(2, 1)', '(4, 3)'], 0,
      'A abscissa do vértice é x = −b ÷ (2a) = 4 ÷ 2 = 2. Então f(2) = 4 − 8 + 3 = −1. O vértice é (2, −1).'),

    q('v13', 'Matemática', 'Área de figuras planas', 1,
      'Um triângulo tem base de 10 cm e altura de 6 cm. Qual é a sua área?',
      ['16 cm²', '30 cm²', '60 cm²', '80 cm²'], 1,
      'A área do triângulo é base · altura ÷ 2 = 10 · 6 ÷ 2 = 30 cm².'),

    q('v14', 'Matemática', 'Comprimento da circunferência', 1,
      'Qual é o comprimento de uma circunferência de raio 5 cm? (Use π = 3,14.)',
      ['15,7 cm', '25 cm', '31,4 cm', '78,5 cm'], 2,
      'O comprimento é C = 2πr = 2 · 3,14 · 5 = 31,4 cm.'),

    q('v15', 'Matemática', 'Trigonometria no triângulo retângulo', 1,
      'Em um triângulo retângulo, o cateto adjacente a um ângulo α mede 8 cm e a hipotenusa mede 17 cm. Quanto vale cos α?',
      ['8/15', '8/17', '15/17', '17/8'], 1,
      'O cosseno é a razão entre o cateto adjacente e a hipotenusa: cos α = 8 ÷ 17 = 8/17.'),

    q('v16', 'Matemática', 'Estatística', 1,
      'As idades de seis amigos são 2, 3, 3, 5, 7 e 9 anos. Qual é a mediana desses valores?',
      ['3', '4', '5', '6'], 1,
      'Com os dados em ordem, os dois valores centrais são 3 e 5. A mediana é a média deles: (3 + 5) ÷ 2 = 4.'),

    /* ================= 2º ANO — 30 questões ================= */
    q('v17', 'Matemática', 'Progressão geométrica', 2,
      'Em uma progressão geométrica, o primeiro termo é 2 e a razão é 3. Qual é o 6º termo?',
      ['162', '243', '486', '729'], 2,
      'aₙ = a₁ · q^(n − 1) = 2 · 3⁵ = 2 · 243 = 486.'),

    q('v18', 'Matemática', 'Logaritmos', 2,
      'Qual é o valor de log₂ 32?',
      ['4', '5', '6', '16'], 1,
      'log₂ 32 é o expoente que transforma 2 em 32: 2⁵ = 32, então log₂ 32 = 5.'),

    q('v19', 'Matemática', 'Trigonometria', 2,
      'Qual é o valor da expressão sen 30° + cos 60°?',
      ['0', '0,5', '1', '1,5'], 2,
      'sen 30° = 0,5 e cos 60° = 0,5. Somando: 0,5 + 0,5 = 1.'),

    q('v20', 'Matemática', 'Lei dos cossenos', 2,
      'Dois lados de um triângulo medem 5 cm e 8 cm e formam entre si um ângulo de 60°. Qual é a medida do terceiro lado?',
      ['6 cm', '7 cm', '8 cm', '9 cm'], 1,
      'Pela lei dos cossenos: c² = 5² + 8² − 2 · 5 · 8 · cos 60° = 25 + 64 − 40 = 49. Logo c = 7 cm.'),

    q('v21', 'Matemática', 'Geometria analítica', 2,
      'Qual é a distância entre os pontos A(1, 2) e B(4, 6)?',
      ['3', '4', '5', '7'], 2,
      'd = √((4 − 1)² + (6 − 2)²) = √(9 + 16) = √25 = 5.'),

    q('v22', 'Matemática', 'Matrizes e determinantes', 2,
      'Qual é o determinante da matriz de ordem 2 cuja primeira linha é (2, 3) e cuja segunda linha é (4, 5)?',
      ['−2', '2', '7', '23'], 0,
      'Para uma matriz de ordem 2, det = 2 · 5 − 3 · 4 = 10 − 12 = −2.'),

    q('v23', 'Matemática', 'Sistemas lineares', 2,
      'No sistema x + y = 10 e 2x − y = 2, qual é o valor de x − y?',
      ['−2', '2', '4', '6'], 0,
      'Somando as equações: 3x = 12, então x = 4 e y = 6. Logo x − y = 4 − 6 = −2.'),

    q('v24', 'Matemática', 'Análise combinatória', 2,
      'Quantos anagramas podem ser formados com todas as letras da palavra LIVRO?',
      ['20', '60', '120', '625'], 2,
      'A palavra tem 5 letras diferentes, então o número de anagramas é 5! = 5 · 4 · 3 · 2 · 1 = 120.'),

    q('v25', 'Matemática', 'Probabilidade', 2,
      'Dois dados comuns de seis faces são lançados. Qual é a probabilidade de a soma dos resultados ser 7?',
      ['1/12', '1/9', '1/6', '1/3'], 2,
      'São 36 pares possíveis e 6 deles somam 7: (1,6), (2,5), (3,4), (4,3), (5,2) e (6,1). A probabilidade é 6/36 = 1/6.'),

    q('v26', 'Matemática', 'Probabilidade', 2,
      'Uma urna contém 5 bolas brancas e 3 bolas pretas. Retirando uma bola ao acaso, qual é a probabilidade de ela ser branca?',
      ['3/8', '5/8', '3/5', '5/3'], 1,
      'São 8 bolas no total, das quais 5 são brancas. A probabilidade é 5/8.'),

    q('v27', 'Matemática', 'Equação exponencial', 2,
      'Qual é o valor de x na equação 2^(x + 1) = 32?',
      ['2', '3', '4', '5'], 2,
      'Como 32 = 2⁵, temos x + 1 = 5 e, portanto, x = 4.'),

    q('v28', 'Matemática', 'Logaritmos', 2,
      'Qual é o valor de log 1 000 na base 10?',
      ['2', '3', '10', '100'], 1,
      'log₁₀ 1 000 é o expoente que transforma 10 em 1 000: 10³ = 1 000, então o valor é 3.'),

    q('v29', 'Matemática', 'Juros compostos', 2,
      'Um capital de R$ 1 000,00 é aplicado a juros compostos de 10% ao mês durante 2 meses. Qual é o montante?',
      ['R$ 1 100,00', 'R$ 1 200,00', 'R$ 1 210,00', 'R$ 1 221,00'], 2,
      'M = C · (1 + i)ᵗ = 1 000 · 1,10² = 1 000 · 1,21 = R$ 1 210,00.'),

    q('v30', 'Matemática', 'Trigonometria', 2,
      'Qual é o valor de tan 45° + sen 90°?',
      ['0', '1', '2', '√2'], 2,
      'tan 45° = 1 e sen 90° = 1. Somando: 1 + 1 = 2.'),

    q('v31', 'Matemática', 'Geometria espacial', 2,
      'Um prisma reto tem base retangular de 4 cm por 3 cm e altura de 10 cm. Qual é o seu volume?',
      ['70 cm³', '90 cm³', '120 cm³', '140 cm³'], 2,
      'A área da base é 4 · 3 = 12 cm². O volume é área da base · altura = 12 · 10 = 120 cm³.'),

    q('v32', 'Matemática', 'Cilindros', 2,
      'Qual é o volume de um cilindro com raio da base 2 cm e altura 9 cm? (Use π = 3.)',
      ['36 cm³', '54 cm³', '108 cm³', '216 cm³'], 2,
      'V = π · r² · h = 3 · 2² · 9 = 3 · 4 · 9 = 108 cm³.'),

    q('v33', 'Matemática', 'Pirâmides', 2,
      'Uma pirâmide tem base quadrada de lado 6 cm e altura 4 cm. Qual é o seu volume?',
      ['24 cm³', '48 cm³', '72 cm³', '144 cm³'], 1,
      'A área da base é 6² = 36 cm². V = área da base · altura ÷ 3 = 36 · 4 ÷ 3 = 48 cm³.'),

    q('v34', 'Matemática', 'Cones', 2,
      'Um cone tem raio da base 3 cm e altura 4 cm. Qual é o seu volume? (Use π = 3.)',
      ['12 cm³', '36 cm³', '54 cm³', '108 cm³'], 1,
      'V = π · r² · h ÷ 3 = 3 · 3² · 4 ÷ 3 = 3 · 9 · 4 ÷ 3 = 36 cm³.'),

    q('v35', 'Matemática', 'Esferas', 2,
      'Qual é o volume de uma esfera de raio 3 cm? (Use π = 3.)',
      ['36 cm³', '54 cm³', '81 cm³', '108 cm³'], 3,
      'V = (4/3) · π · r³ = (4/3) · 3 · 27 = 4 · 27 = 108 cm³.'),

    q('v36', 'Matemática', 'Cilindros', 2,
      'Qual é a área lateral de um cilindro com raio 2 cm e altura 5 cm? (Use π = 3.)',
      ['30 cm²', '40 cm²', '60 cm²', '120 cm²'], 2,
      'A área lateral é 2πrh = 2 · 3 · 2 · 5 = 60 cm².'),

    q('v37', 'Matemática', 'Trigonometria', 2,
      'Uma torre projeta no chão uma sombra de 8 m quando os raios de sol formam 45° com o solo. Qual é a altura da torre?',
      ['4 m', '8 m', '8√2 m', '16 m'], 1,
      'tan 45° = altura ÷ sombra. Como tan 45° = 1, a altura é igual à sombra: 8 m.'),

    q('v38', 'Matemática', 'Progressão aritmética', 2,
      'Em uma progressão aritmética, o primeiro termo é 3 e a razão é 2. Qual é a soma dos 10 primeiros termos?',
      ['100', '110', '120', '130'], 2,
      'O 10º termo é 3 + 9 · 2 = 21. A soma é 10 · (3 + 21) ÷ 2 = 10 · 12 = 120.'),

    q('v39', 'Matemática', 'Progressão geométrica', 2,
      'Qual é a soma dos infinitos termos da progressão geométrica com primeiro termo 8 e razão 1/2?',
      ['12', '14', '16', '32'], 2,
      'Para |q| < 1, S = a₁ ÷ (1 − q) = 8 ÷ (1 − 1/2) = 8 ÷ 0,5 = 16.'),

    q('v40', 'Matemática', 'Geometria analítica', 2,
      'Qual é o coeficiente angular da reta que passa pelos pontos (1, 2) e (3, 8)?',
      ['2', '3', '4', '6'], 1,
      'm = (y₂ − y₁) ÷ (x₂ − x₁) = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.'),

    q('v41', 'Matemática', 'Circunferência', 2,
      'A equação (x − 2)² + (y + 3)² = 25 representa uma circunferência. Qual é o seu raio?',
      ['3', '4', '5', '25'], 2,
      'Na forma reduzida (x − a)² + (y − b)² = r², o termo à direita é r². Como r² = 25, o raio é 5.'),

    q('v42', 'Matemática', 'Números complexos', 2,
      'Qual é o resultado da multiplicação (2 + i)(2 − i)?',
      ['3', '4', '5', '5 + 4i'], 2,
      'Aplicando a diferença de quadrados e lembrando que i² = −1: 2² − i² = 4 − (−1) = 5.'),

    q('v43', 'Matemática', 'Polinômios', 2,
      'Qual é o resto da divisão do polinômio p(x) = x³ − 2x + 1 por x − 1?',
      ['−2', '0', '1', '2'], 1,
      'Pelo teorema do resto, o resto é p(1) = 1³ − 2 · 1 + 1 = 0. Isso mostra que x − 1 é um fator de p(x).'),

    q('v44', 'Matemática', 'Função logarítmica', 2,
      'Para que valores de x a função f(x) = log(x − 3) está definida?',
      ['x ≥ 3', 'x > 3', 'x < 3', 'x ≠ 3'], 1,
      'O logaritmando precisa ser positivo: x − 3 > 0, ou seja, x > 3.'),

    q('v45', 'Matemática', 'Trigonometria', 2,
      'Qual é o valor de sen 150°?',
      ['−1/2', '1/2', '√3/2', '−√3/2'], 1,
      '150° está no 2º quadrante e tem como correspondente no 1º quadrante o ângulo de 30°. Assim, sen 150° = sen 30° = 1/2.'),

    q('v46', 'Matemática', 'Estatística', 2,
      'Qual é a variância populacional do conjunto de dados 4, 6, 8 e 10?',
      ['4', '5', '6', '10'], 1,
      'A média é 7. Os desvios são −3, −1, 1 e 3, e seus quadrados somam 9 + 1 + 1 + 9 = 20. A variância é 20 ÷ 4 = 5.'),

    /* ================= 3º ANO — 30 questões ================= */
    q('v47', 'Matemática', 'Derivadas', 3,
      'Qual é a derivada da função f(x) = 3x² + 2x?',
      ['6x', '6x + 2', '3x + 2', '6x² + 2'], 1,
      'Derivando termo a termo: a derivada de 3x² é 6x e a de 2x é 2. Logo f′(x) = 6x + 2.'),

    q('v48', 'Matemática', 'Integrais', 3,
      'Qual é o valor da integral definida de 3x² no intervalo de 0 a 2?',
      ['4', '6', '8', '12'], 2,
      'A primitiva de 3x² é x³. Avaliando de 0 a 2: 2³ − 0³ = 8.'),

    q('v49', 'Matemática', 'Análise combinatória', 3,
      'De quantas maneiras diferentes pode ser formada uma comissão de 2 pessoas escolhidas entre 7 candidatos?',
      ['14', '21', '42', '49'], 1,
      'A ordem não importa, então usamos combinação: C(7, 2) = 7! ÷ (2! · 5!) = 21.'),

    q('v50', 'Matemática', 'Probabilidade condicional', 3,
      'Uma urna tem 5 bolas vermelhas e 5 azuis. Duas bolas são retiradas ao acaso, uma após a outra, sem reposição. Qual é a probabilidade de as duas serem vermelhas?',
      ['1/5', '2/9', '1/4', '2/5'], 1,
      'Na primeira retirada, a probabilidade é 5/10. Restam 4 vermelhas entre 9 bolas, então a segunda é 4/9. Juntas: 5/10 · 4/9 = 20/90 = 2/9.'),

    q('v51', 'Matemática', 'Geometria espacial', 3,
      'Qual é a medida da diagonal de um cubo de aresta 4 cm?',
      ['4 cm', '4√2 cm', '4√3 cm', '8 cm'], 2,
      'A diagonal do cubo é a√3. Com a = 4, temos 4√3 cm.'),

    q('v52', 'Matemática', 'Função quadrática', 3,
      'A posição de um móvel é dada por s(t) = 2t² + 3t, com s em metros e t em segundos. Qual é a velocidade do móvel em t = 2 s?',
      ['7 m/s', '8 m/s', '11 m/s', '14 m/s'], 2,
      'A velocidade é a derivada da posição: v(t) = s′(t) = 4t + 3. Em t = 2, v(2) = 8 + 3 = 11 m/s.'),

    q('v53', 'Matemática', 'Matemática financeira', 3,
      'Um capital de R$ 2 000,00 é aplicado a juros compostos de 5% ao mês durante 3 meses. Qual é o montante?',
      ['R$ 2 300,00', 'R$ 2 315,25', 'R$ 2 320,00', 'R$ 2 400,00'], 1,
      'M = 2 000 · 1,05³ = 2 000 · 1,157625 = R$ 2 315,25.'),

    q('v54', 'Matemática', 'Progressão aritmética', 3,
      'Qual é a soma de todos os múltiplos de 3 compreendidos entre 1 e 100?',
      ['1 584', '1 650', '1 683', '1 716'], 2,
      'Os múltiplos vão de 3 a 99, formando uma PA com 33 termos. A soma é 33 · (3 + 99) ÷ 2 = 33 · 51 = 1 683.'),

    q('v55', 'Matemática', 'Trigonometria', 3,
      'Se sen x = 3/5 e x está no 1º quadrante, qual é o valor de cos x?',
      ['2/5', '3/5', '4/5', '5/4'], 2,
      'Pela relação fundamental sen²x + cos²x = 1: cos²x = 1 − 9/25 = 16/25. Como x está no 1º quadrante, cos x = 4/5.'),

    q('v56', 'Matemática', 'Lei dos senos', 3,
      'Em um triângulo, o lado a mede 5 cm e o ângulo oposto A mede 30°. Qual é a medida do raio da circunferência circunscrita?',
      ['2,5 cm', '5 cm', '10 cm', '20 cm'], 1,
      'Pela lei dos senos, a ÷ sen A = 2R. Assim, 5 ÷ 0,5 = 10 = 2R, o que dá R = 5 cm.'),

    q('v57', 'Matemática', 'Geometria analítica', 3,
      'Qual é a equação da reta que passa pelos pontos (2, 1) e (4, 5)?',
      ['y = 2x − 3', 'y = 2x + 3', 'y = −2x + 5', 'y = x + 1'], 0,
      'O coeficiente angular é (5 − 1) ÷ (4 − 2) = 2. Usando o ponto (2, 1): y − 1 = 2(x − 2), ou seja, y = 2x − 3.'),

    q('v58', 'Matemática', 'Circunferência', 3,
      'Qual é o centro da circunferência de equação x² + y² − 6x + 4y − 12 = 0?',
      ['(3, −2)', '(−3, 2)', '(6, −4)', '(3, 2)'], 0,
      'Completando os quadrados: (x² − 6x + 9) + (y² + 4y + 4) = 12 + 9 + 4, ou seja, (x − 3)² + (y + 2)² = 25. O centro é (3, −2).'),

    q('v59', 'Matemática', 'Números complexos', 3,
      'Qual é o resultado de (1 + i)²?',
      ['0', '2', '2i', '1 + 2i'], 2,
      '(1 + i)² = 1 + 2i + i². Como i² = −1, o resultado é 1 + 2i − 1 = 2i.'),

    q('v60', 'Matemática', 'Polinômios', 3,
      'O polinômio p(x) = x³ − 6x² + 11x − 6 tem raízes 1, 2 e 3. Qual é o produto dessas raízes?',
      ['−6', '1', '6', '11'], 2,
      'Pela relação de Girard, o produto das raízes de x³ + bx² + cx + d é −d ÷ a. Aqui, −(−6) ÷ 1 = 6. Conferindo: 1 · 2 · 3 = 6.'),

    q('v61', 'Matemática', 'Estatística', 3,
      'Qual é o desvio padrão populacional do conjunto 2, 4, 4, 4, 5, 5, 7 e 9?',
      ['1,5', '2', '3', '4'], 1,
      'A média é 5. A soma dos quadrados dos desvios é 32, então a variância é 32 ÷ 8 = 4 e o desvio padrão é √4 = 2.'),

    q('v62', 'Matemática', 'Probabilidade', 3,
      'Dois eventos independentes A e B têm P(A) = 0,4 e P(B) = 0,5. Qual é a probabilidade de ambos ocorrerem?',
      ['0,1', '0,2', '0,4', '0,9'], 1,
      'Para eventos independentes, P(A ∩ B) = P(A) · P(B) = 0,4 · 0,5 = 0,2.'),

    q('v63', 'Matemática', 'Equação exponencial', 3,
      'Qual é o valor de x na equação 3^x = 1/9?',
      ['−2', '−1', '1/2', '2'], 0,
      'Como 1/9 = 3^(−2), temos x = −2.'),

    q('v64', 'Matemática', 'Logaritmos', 3,
      'Qual é o valor da expressão log₂ 8 + log₃ 9?',
      ['4', '5', '6', '7'], 1,
      'log₂ 8 = 3, pois 2³ = 8. log₃ 9 = 2, pois 3² = 9. A soma é 3 + 2 = 5.'),

    q('v65', 'Matemática', 'Esferas', 3,
      'Qual é o volume de uma esfera de raio 6 cm? (Use π = 3.)',
      ['216 cm³', '432 cm³', '648 cm³', '864 cm³'], 3,
      'V = (4/3) · π · r³ = (4/3) · 3 · 216 = 4 · 216 = 864 cm³.'),

    q('v66', 'Matemática', 'Geometria espacial', 3,
      'Qual é a área total de um cubo de aresta 5 cm?',
      ['25 cm²', '100 cm²', '125 cm²', '150 cm²'], 3,
      'O cubo tem 6 faces quadradas de área 5² = 25 cm². A área total é 6 · 25 = 150 cm².'),

    q('v67', 'Matemática', 'Trigonometria', 3,
      'As soluções da equação 2 sen x − 1 = 0 no intervalo [0, 2π] são π/6 e 5π/6. Qual é a soma dessas soluções?',
      ['π/2', 'π', '3π/2', '2π'], 1,
      'Somando os arcos: π/6 + 5π/6 = 6π/6 = π.'),

    q('v68', 'Matemática', 'Matrizes', 3,
      'Dadas as matrizes A = [[1, 2], [3, 4]] e B = [[0, 1], [1, 0]], qual é o elemento da segunda linha e primeira coluna do produto A · B?',
      ['1', '2', '3', '4'], 3,
      'O elemento (2,1) de A · B é a linha 2 de A vezes a coluna 1 de B: 3 · 0 + 4 · 1 = 4.'),

    q('v69', 'Matemática', 'Determinantes', 3,
      'Qual é o determinante da matriz [[2, 1, 0], [1, 3, 1], [0, 1, 2]]?',
      ['6', '8', '10', '12'], 1,
      'Pela regra de Sarrus ou por Laplace na primeira linha: 2 · (3 · 2 − 1 · 1) − 1 · (1 · 2 − 1 · 0) = 2 · 5 − 2 = 8.'),

    q('v70', 'Matemática', 'Análise combinatória', 3,
      'Quantos anagramas tem a palavra BANANA?',
      ['20', '30', '60', '120'], 2,
      'São 6 letras com repetições: 3 letras A e 2 letras N. O total é 6! ÷ (3! · 2!) = 720 ÷ 12 = 60.'),

    q('v71', 'Matemática', 'Probabilidade', 3,
      'Escolhendo ao acaso um número inteiro de 1 a 20, qual é a probabilidade de ele ser múltiplo de 4?',
      ['1/5', '1/4', '1/3', '1/2'], 1,
      'Os múltiplos de 4 nesse intervalo são 4, 8, 12, 16 e 20: 5 casos em 20. A probabilidade é 5/20 = 1/4.'),

    q('v72', 'Matemática', 'Matemática financeira', 3,
      'Um capital de R$ 1 500,00 é aplicado a juros simples de 2% ao mês durante 8 meses. Qual é o montante?',
      ['R$ 1 620,00', 'R$ 1 740,00', 'R$ 1 800,00', 'R$ 1 860,00'], 1,
      'Os juros são 1 500 · 0,02 · 8 = R$ 240,00. O montante é 1 500 + 240 = R$ 1 740,00.'),

    q('v73', 'Matemática', 'Geometria analítica', 3,
      'Qual é a distância entre o ponto (3, 4) e a origem do plano cartesiano?',
      ['3', '4', '5', '7'], 2,
      'd = √(3² + 4²) = √(9 + 16) = √25 = 5.'),

    q('v74', 'Matemática', 'Equação logarítmica', 3,
      'Qual é a solução da equação log x + log(x − 3) = 1, com x > 3?',
      ['2', '5', '−2', '10'], 1,
      'Pela propriedade do produto: log(x(x − 3)) = 1, então x(x − 3) = 10 e x² − 3x − 10 = 0. As raízes são 5 e −2; como x > 3, a solução é x = 5.'),

    q('v75', 'Matemática', 'Polinômios', 3,
      'Qual é o resto da divisão de p(x) = x³ + 2x² − x + 1 por x − 1?',
      ['1', '2', '3', '5'], 2,
      'Pelo teorema do resto, basta calcular p(1) = 1 + 2 − 1 + 1 = 3.'),

    q('v76', 'Matemática', 'Progressão aritmética', 3,
      'Em uma progressão aritmética, o 5º termo é 17 e o 10º termo é 32. Qual é o primeiro termo?',
      ['2', '5', '8', '11'], 1,
      'A razão é (32 − 17) ÷ (10 − 5) = 15 ÷ 5 = 3. Como a₅ = a₁ + 4r, temos 17 = a₁ + 12, logo a₁ = 5.')
  ];

  global.COTILPATH_QUESTIONS = QUESTOES;
})(typeof window !== 'undefined' ? window : globalThis);
