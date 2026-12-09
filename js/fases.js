// Códigos do grid 5x5: 0=grama, 1=floresta, 2=casa, 3=rio, 4=montanha, 5=fábrica, 6=plantação,
// 7=escola, 8=praça, 9=estação, 10=fronteira, 11=área restrita, 12=planalto, 13=planície,
// 14=depressão, 15=rio limpo, 16=rio assoreado, 17=chuva, 18=seca, 19=vento, 20=desmatamento

const FASE_TUTORIAL = {
  id: 0,
  ehTutorial: true,
  badge: "TUTORIAL",
  titulo: "Treinamento de Campo: Primeiros Blocos",
  conceito: "Sequência de Comandos e Paisagem Natural",
  explicacao: "Antes de entrarmos na trilha oficial, vamos testar seu equipamento! Leve a Malu até a floresta (árvore) e tire uma foto registrando-a como Paisagem Natural — um ambiente onde predominam elementos da natureza.",
  rotuloObjetivo: "📸 Registros",
  blocos: ["geo_andar", "geo_fotografar"],
  inicio: { x: 1, y: 2 },
  grid: [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 1, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0]
  ],
  objetivos: [
    { x: 3, y: 2, acao: "FOTOGRAFAR", tipo: "NATURAL", nome: "Floresta (Natural)" }
  ],
  falaInicial: "Arraste os blocos da esquerda para montar minha rota até a árvore.",
  dicas: [
    "Olhe para a Rosa dos Ventos no canto do mapa: a árvore está à direita da Malu, ou seja, na direção Leste.",
    "Conte quantas casas separam a Malu da árvore. Ela precisa dar exatamente 2 passos para o Leste.",
    "Quando a Malu chegar em cima da árvore, ela precisa registrar o local com o bloco laranja 'fotografar paisagem'.",
    "Como a floresta não tem construções humanas, escolha 'Natural' no bloco de fotografar. Ao todo, você usará 3 blocos encaixados.",
    "Passo a passo completo:\n1. Arraste o bloco azul 'andar para Leste (Direita)'.\n2. Encaixe embaixo dele outro bloco 'andar para Leste (Direita)'.\n3. Encaixe por último o bloco laranja 'fotografar paisagem Natural'.\n4. Clique em '▶ Executar Missão'!"
  ],
  caderno: {
    onde: "Em uma área de mata preservada sem construções humanas.",
    como: "Usando uma sequência ordenada de comandos (algoritmo) para caminhar e registrar o local.",
    porque: "Na Geografia, chamamos de Paisagem Natural aquela em que predominam elementos da natureza, como vegetação, solo e água."
  }
};

const FASES_TRILHA = [
  {
    id: 1,
    titulo: "Paisagem Natural vs. Cultural",
    tema: "Sequência simples",
    jogavel: true,
    badge: "FASE 1",
    resumoPre: "Nesta expedição você vai guiar a Malu por uma área de transição entre cidade e mata, desviando de um rio para fotografar e diferenciar a paisagem natural da paisagem cultural.",
    tagGeo: "Paisagem Natural e Cultural",
    tagProg: "Sequência de comandos",
    conceito: "Diferença entre Paisagem Natural e Cultural",
    explicacao: "Neste mapa existem dois tipos de paisagem: uma casa (Paisagem Cultural, transformada pelo trabalho humano) e uma floresta (Paisagem Natural). Programe a Malu para visitar e fotografar OS DOIS locais, desviando do rio azul!",
    rotuloObjetivo: "📸 Registros",
    blocos: ["geo_andar", "geo_fotografar"],
    inicio: { x: 0, y: 2 },
    grid: [
      [0, 0, 0, 1, 0],
      [0, 3, 3, 0, 0],
      [0, 0, 2, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0]
    ],
    objetivos: [
      { x: 2, y: 2, acao: "FOTOGRAFAR", tipo: "CULTURAL", nome: "Casa (Cultural)" },
      { x: 3, y: 0, acao: "FOTOGRAFAR", tipo: "NATURAL", nome: "Floresta (Natural)" }
    ],
    falaInicial: "Cuidado com o rio azul — eu não consigo atravessar a água! Primeiro passe na casa ou na floresta e fotografe cada uma com a classificação certa.",
    dicas: [
      "Observe o mapa: existem dois alvos para fotografar nesta fase — a casa (Paisagem Cultural) e a árvore (Paisagem Natural).",
      "O caminho mais curto começa indo para o Leste (direita) até a casa: são 2 passos para o Leste.",
      "Na casa, use o bloco 'fotografar paisagem Cultural'. Depois, você não pode subir direto por causa do rio — dê mais 1 passo para o Leste para contornar a água!",
      "Depois de contornar o rio (indo para a coluna da árvore), suba 2 passos para o Norte até a floresta e use 'fotografar paisagem Natural'.",
      "Passo a passo completo (7 blocos):\n1. andar para Leste (Direita)\n2. andar para Leste (Direita)\n3. fotografar paisagem Cultural\n4. andar para Leste (Direita)\n5. andar para Norte (Cima)\n6. andar para Norte (Cima)\n7. fotografar paisagem Natural"
    ],
    caderno: {
      onde: "Em uma zona de transição entre área construída (urbana/rural) e área de vegetação.",
      como: "Planejando uma rota que contorna obstáculos naturais (o rio) para coletar dois registros distintos.",
      porque: "A Paisagem Cultural mostra a ação humana (casas, ruas, plantações), enquanto a Paisagem Natural preserva elementos originais da natureza."
    }
  },

  {
    id: 2,
    titulo: "Espaço Geográfico",
    tema: "Ação humana e transformação",
    jogavel: true,
    badge: "FASE 2",
    resumoPre: "Você vai investigar como a sociedade transforma a natureza através do trabalho, registrando uma área agrícola (plantação) e uma área industrial (fábrica) no mapa.",
    tagGeo: "Espaço Geográfico",
    tagProg: "Sequência + Novo Bloco de Ação",
    conceito: "O Espaço Geográfico é construído pelo trabalho humano",
    explicacao: "O Espaço Geográfico surge quando a sociedade modifica a natureza para produzir alimentos, moradias e mercadorias. Guie a Malu até a plantação (Espaço Agrícola) e depois até a fábrica (Espaço Industrial), contornando os trechos de rio!",
    rotuloObjetivo: "🏭 Análises",
    blocos: ["geo_andar", "geo_registrar_espaco"],
    inicio: { x: 0, y: 4 },
    grid: [
      [0, 0, 0, 5, 0],
      [0, 3, 3, 0, 0],
      [0, 6, 0, 0, 0],
      [0, 0, 3, 0, 0],
      [0, 0, 0, 0, 0]
    ],
    objetivos: [
      { x: 1, y: 2, acao: "ESPACO", tipo: "AGRICOLA", nome: "Plantação (Agrícola)" },
      { x: 3, y: 0, acao: "ESPACO", tipo: "INDUSTRIAL", nome: "Fábrica (Industrial)" }
    ],
    falaInicial: "Novo bloco liberado! Use 'registrar espaço' na plantação e na fábrica para documentarmos como o ser humano transformou esta região.",
    dicas: [
      "Comece analisando o caminho mais próximo: a plantação amarela está 1 casa para o Leste e 2 casas para o Norte da Malu.",
      "Para chegar à plantação sem cair no rio, dê 1 passo para o Leste e depois 2 passos para o Norte.",
      "Em cima da plantação, encaixe o bloco verde 'registrar espaço Agrícola (Plantação)'.",
      "Da plantação até a fábrica, você não pode subir direto (há rio acima). Dê 2 passos para o Leste e depois 2 passos para o Norte até a fábrica, finalizando com 'registrar espaço Industrial (Fábrica)'.",
      "Passo a passo completo (9 blocos):\n1. andar para Leste (Direita)\n2. andar para Norte (Cima)\n3. andar para Norte (Cima)\n4. registrar espaço Agrícola (Plantação)\n5. andar para Leste (Direita)\n6. andar para Leste (Direita)\n7. andar para Norte (Cima)\n8. andar para Norte (Cima)\n9. registrar espaço Industrial (Fábrica)"
    ],
    caderno: {
      onde: "Em um município que integra atividades rurais (agricultura) e urbanas (indústria).",
      como: "Combinando deslocamentos com o bloco de classificação do uso do solo.",
      porque: "O Espaço Geográfico é o resultado da relação histórica entre a sociedade e a natureza — cada plantação ou fábrica representa trabalho humano acumulado."
    }
  },

  {
    id: 3,
    titulo: "Lugar e Pertencimento",
    tema: "Sequência com curvas",
    jogavel: true,
    badge: "FASE 3",
    resumoPre: "Vamos percorrer o cotidiano de um bairro, passando pela escola, pela praça e por uma casa para entender o que transforma um simples ponto no mapa em um Lugar.",
    tagGeo: "Conceito de Lugar",
    tagProg: "Rota com múltiplas curvas",
    conceito: "Lugar: o espaço vivido e de pertencimento",
    explicacao: "Na Geografia, 'Lugar' é o espaço onde vivemos nosso dia a dia e criamos laços afetivos e memórias. Trace uma rota em curvas para a Malu visitar e marcar os 3 pontos do cotidiano do bairro: a Escola, a Praça e a Casa!",
    rotuloObjetivo: "📍 Lugares",
    blocos: ["geo_andar", "geo_marcar_lugar"],
    inicio: { x: 0, y: 0 },
    grid: [
      [0, 0, 3, 0, 0],
      [0, 7, 3, 0, 0],
      [0, 0, 0, 8, 0],
      [3, 3, 3, 0, 0],
      [0, 0, 2, 0, 0]
    ],
    objetivos: [
      { x: 1, y: 1, acao: "LUGAR", tipo: "ESCOLA", nome: "Escola do Bairro" },
      { x: 3, y: 2, acao: "LUGAR", tipo: "PRACA", nome: "Praça do Bairro" },
      { x: 2, y: 4, acao: "LUGAR", tipo: "CASA", nome: "Casa" }
    ],
    falaInicial: "Este mapa tem várias curvas por causa dos rios! Vamos conectar a Escola, a Praça e a Casa usando o bloco roxo 'marcar lugar'.",
    dicas: [
      "Siga a ordem natural do caminho: comece indo até a Escola (prédio azul e amarelo), depois atravesse para a Praça (com fonte azul) e termine na Casa.",
      "Para chegar à Escola: dê 1 passo para o Leste e 1 passo para o Sul, depois use 'marcar lugar: Escola'.",
      "Da Escola até a Praça: dê 1 passo para o Sul e 2 passos para o Leste, então use 'marcar lugar: Praça do Bairro'.",
      "Da Praça até a Casa: contorne o rio descendo 2 passos para o Sul e depois virando 1 passo para o Oeste (esquerda), finalizando com 'marcar lugar: Casa'.",
      "Passo a passo completo (11 blocos):\n1. andar para Leste (Direita)\n2. andar para Sul (Baixo)\n3. marcar lugar: Escola\n4. andar para Sul (Baixo)\n5. andar para Leste (Direita)\n6. andar para Leste (Direita)\n7. marcar lugar: Praça do Bairro\n8. andar para Sul (Baixo)\n9. andar para Sul (Baixo)\n10. andar para Oeste (Esquerda)\n11. marcar lugar: Casa"
    ],
    caderno: {
      onde: "Nos espaços cotidianos de um bairro (escola, praça e moradia).",
      como: "Construindo um algoritmo mais longo com mudanças de direção (Leste, Sul e Oeste).",
      porque: "Lugar é a porção do espaço com a qual temos identidade, vivência diária e vínculo afetivo — é onde a vida acontece de perto."
    }
  },

  {
    id: 4,
    titulo: "Orientação e Pontos Cardeais",
    tema: "Navegação com bússola",
    jogavel: true,
    badge: "FASE 4",
    resumoPre: "Desafio de navegação real! Agora os blocos não dizem mais 'cima' ou 'direita' — você vai ler a Rosa dos Ventos no mapa para guiar a Malu e instalar duas estações meteorológicas.",
    tagGeo: "Pontos Cardeais e Bússola",
    tagProg: "Navegação direcional pura",
    conceito: "Orientação espacial pela Rosa dos Ventos (N, S, L, O)",
    explicacao: "Geógrafos em campo se orientam pelos pontos cardeais! Partindo do centro do mapa, observe a Rosa dos Ventos no canto superior direito e guie a Malu — desviando das montanhas e do rio — para instalar 2 estações meteorológicas nos pontos marcados com antena.",
    rotuloObjetivo: "📡 Estações",
    blocos: ["geo_bussola", "geo_instalar_estacao"],
    inicio: { x: 2, y: 2 },
    grid: [
      [0, 9, 0, 0, 0],
      [0, 0, 4, 4, 0],
      [4, 0, 0, 0, 9],
      [0, 3, 3, 0, 0],
      [0, 0, 0, 0, 0]
    ],
    objetivos: [
      { x: 1, y: 0, acao: "ESTACAO", tipo: "ESTACAO", nome: "Estação Noroeste" },
      { x: 4, y: 2, acao: "ESTACAO", tipo: "ESTACAO", nome: "Estação Leste" }
    ],
    falaInicial: "Sem dicas de 'cima' ou 'baixo' nos blocos agora! Olhe a Rosa dos Ventos: N = Norte, S = Sul, L = Leste, O = Oeste. Cuidado com as montanhas íngremes!",
    dicas: [
      "Olhe a Rosa dos Ventos no canto do mapa: Norte aponta para cima, Sul para baixo, Leste para a direita e Oeste para a esquerda.",
      "Você pode começar pela estação lá no alto (Noroeste): dê 1 passo para o Oeste e depois 2 passos para o Norte para desviar das montanhas.",
      "Ao chegar no primeiro ponto de antena, use o bloco 'instalar estação meteorológica'.",
      "Da primeira estação até a segunda (no extremo Leste): avance 3 passos para o Leste passando por cima das montanhas e depois desça 2 passos para o Sul até a segunda antena!",
      "Passo a passo completo (10 blocos):\n1. navegar para o Oeste (O)\n2. navegar para o Norte (N)\n3. navegar para o Norte (N)\n4. instalar estação meteorológica\n5. navegar para o Leste (L)\n6. navegar para o Leste (L)\n7. navegar para o Leste (L)\n8. navegar para o Sul (S)\n9. navegar para o Sul (S)\n10. instalar estação meteorológica"
    ],
    caderno: {
      onde: "Em uma região serrana com montanhas e rios que exigem navegação precisa.",
      como: "Utilizando os 4 pontos cardeais (Norte, Sul, Leste e Oeste) em uma única expedição.",
      porque: "A orientação pelos pontos cardeais permite localizar qualquer lugar na superfície terrestre com precisão, independentemente da direção para onde estamos olhando."
    }
  },

  {
    id: 5,
    titulo: "Território e Fronteiras",
    tema: "Laços de repetição",
    jogavel: true,
    badge: "FASE 5",
    resumoPre: "Hora de mapear os limites de uma Área de Preservação Ambiental! Você vai desbloquear o bloco 'repetir X vezes' para contornar o território e marcar suas fronteiras com muito menos código.",
    tagGeo: "Território e Limites",
    tagProg: "Laço 'Repetir X vezes'",
    conceito: "Território: espaço delimitado por regras e fronteiras",
    explicacao: "No centro do mapa existe uma Unidade de Conservação com acesso restrito (escudos vermelhos). Sem cruzar o limite interno, use o novo bloco verde '🔁 repetir X vezes' para contornar o perímetro e demarcar as 3 bandeiras de fronteira nos cantos do mapa!",
    rotuloObjetivo: "🚩 Marcos",
    blocos: ["geo_bussola", "geo_repetir", "geo_demarcar_fronteira"],
    inicio: { x: 0, y: 0 },
    grid: [
      [0, 0, 0, 0, 10],
      [0, 11, 11, 11, 0],
      [0, 11, 1, 11, 0],
      [0, 11, 11, 11, 0],
      [10, 0, 0, 0, 10]
    ],
    objetivos: [
      { x: 4, y: 0, acao: "FRONTEIRA", tipo: "FRONTEIRA", nome: "Marco Nordeste" },
      { x: 4, y: 4, acao: "FRONTEIRA", tipo: "FRONTEIRA", nome: "Marco Sudeste" },
      { x: 0, y: 4, acao: "FRONTEIRA", tipo: "FRONTEIRA", nome: "Marco Sudoeste" }
    ],
    falaInicial: "Novo superpoder liberado: o bloco '🔁 repetir X vezes'! Em vez de empilhar 4 blocos de andar iguais, coloque 1 bloco de andar dentro do repetir e mude o número para 4.",
    dicas: [
      "Observe o caminho ao redor da reserva: cada lado do mapa tem exatamente 4 passos de distância entre um canto e outro!",
      "Para chegar à primeira bandeira (canto superior direito), arraste '🔁 repetir 4 vezes' e encaixe '🧭 navegar para o Leste (L)' dentro dele. Depois, fora do repetir, encaixe '🚩 demarcar limite territorial'.",
      "Para a segunda bandeira (canto inferior direito), faça o mesmo: '🔁 repetir 4 vezes' com '🧭 navegar para o Sul (S)' dentro, seguido de '🚩 demarcar limite territorial'.",
      "Por fim, chegue à terceira bandeira (canto inferior esquerdo) usando '🔁 repetir 4 vezes' com '🧭 navegar para o Oeste (O)' dentro, e finalize com '🚩 demarcar limite territorial'.",
      "Passo a passo completo:\n1. 🔁 repetir 4 vezes -> dentro: navegar para o Leste (L)\n2. 🚩 demarcar limite territorial\n3. 🔁 repetir 4 vezes -> dentro: navegar para o Sul (S)\n4. 🚩 demarcar limite territorial\n5. 🔁 repetir 4 vezes -> dentro: navegar para o Oeste (O)\n6. 🚩 demarcar limite territorial"
    ],
    caderno: {
      onde: "Nos limites externos de uma Unidade de Conservação de Proteção Integral.",
      como: "Usando laços de repetição (loops) para automatizar trajetos longos em linha reta com poucos blocos.",
      porque: "Na Geografia, Território é um espaço delimitado por fronteiras e regras de poder ou gestão — como leis ambientais que protegem uma reserva natural."
    }
  },

  {
    id: 6,
    titulo: "Região e Agrupamentos",
    tema: "Repetição + Classificação",
    jogavel: true,
    badge: "FASE 6",
    resumoPre: "Um rio divide este mapa em duas zonas diferentes: uma Região Florestal ao norte e uma Região Agrícola ao sul. Combine laços de repetição com classificação para mapear as duas regiões!",
    tagGeo: "Conceito de Região",
    tagProg: "Ações dentro do Loop",
    conceito: "Região: agrupar espaços com características semelhantes",
    explicacao: "Regionalizar significa agrupar áreas que compartilham características parecidas (como vegetação ou atividade econômica). Programe a Malu para classificar os 3 pontos da Região Florestal (norte do rio), atravessar pelo Leste e classificar os 3 pontos da Região Agrícola (sul do rio)!",
    rotuloObjetivo: "🗺️ Áreas",
    blocos: ["geo_bussola", "geo_repetir", "geo_classificar_regiao"],
    inicio: { x: 0, y: 1 },
    grid: [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 3, 3, 3, 0],
      [0, 6, 6, 6, 0],
      [0, 0, 0, 0, 0]
    ],
    objetivos: [
      { x: 1, y: 1, acao: "REGIAO", tipo: "FLORESTAL", nome: "Região Florestal (1)" },
      { x: 2, y: 1, acao: "REGIAO", tipo: "FLORESTAL", nome: "Região Florestal (2)" },
      { x: 3, y: 1, acao: "REGIAO", tipo: "FLORESTAL", nome: "Região Florestal (3)" },
      { x: 3, y: 3, acao: "REGIAO", tipo: "AGRICOLA", nome: "Região Agrícola (1)" },
      { x: 2, y: 3, acao: "REGIAO", tipo: "AGRICOLA", nome: "Região Agrícola (2)" },
      { x: 1, y: 3, acao: "REGIAO", tipo: "AGRICOLA", nome: "Região Agrícola (3)" }
    ],
    falaInicial: "Dica de ouro: você pode colocar MAIS DE UM bloco dentro do '🔁 repetir'! Tente colocar 'navegar' + 'classificar região' juntos dentro do laço.",
    dicas: [
      "Olhe a linha onde a Malu começa: há 3 árvores seguidas logo ao Leste dela! Todas fazem parte da Região Florestal.",
      "Use um bloco '🔁 repetir 3 vezes' e coloque DOIS blocos dentro dele: '🧭 navegar para o Leste (L)' e logo abaixo '🗺️ classificar região: Florestal'.",
      "Depois de classificar as 3 florestas, a Malu precisa contornar o rio pela direita: fora do laço, dê 1 passo para o Leste e 2 passos para o Sul.",
      "Agora a Malu está alinhada com as 3 plantações (à esquerda/Oeste dela)! Use outro '🔁 repetir 3 vezes' com '🧭 navegar para o Oeste (O)' e '🗺️ classificar região: Agrícola' dentro.",
      "Passo a passo completo:\n1. 🔁 repetir 3 vezes:\n   • navegar para o Leste (L)\n   • classificar região: Florestal\n2. navegar para o Leste (L)\n3. navegar para o Sul (S)\n4. navegar para o Sul (S)\n5. 🔁 repetir 3 vezes:\n   • navegar para o Oeste (O)\n   • classificar região: Agrícola"
    ],
    caderno: {
      onde: "Em um vale dividido por um rio em duas zonas distintas de uso do solo.",
      como: "Agrupando movimento e classificação dentro do mesmo laço de repetição (loop composto).",
      porque: "Região é uma forma de dividir o espaço geográfico segundo critérios comuns — neste caso, agrupamos a cobertura vegetal natural separada da área de produção agrícola."
    }
  },

  {
    id: 7,
    titulo: "Formas de Relevo",
    tema: "Condicional (Se... então)",
    jogavel: true,
    badge: "FASE 7",
    resumoPre: "Planaltos, planícies e depressões no caminho! Você vai desbloquear o bloco 'Se... então' para ensinar a Malu a tomar decisões automáticas ao cruzar um perfil de relevo.",
    tagGeo: "Relevo Terrestre",
    tagProg: "Condicional 'Se... então'",
    conceito: "Relevo: Planalto (erosão), Planície (sedimentação) e Depressão",
    explicacao: "A Malu vai percorrer um perfil de relevo para o Leste (4 passos) passando por Planaltos, uma Planície e uma Depressão. Use um laço '🔁 repetir 4 vezes' com o novo bloco '❓ se o local aqui for...' para registrar APENAS os 2 Planaltos e a 1 Depressão (pulando a Planície)!",
    rotuloObjetivo: "⛰️ Relevos",
    blocos: ["geo_bussola", "geo_repetir", "geo_se", "geo_registrar_relevo"],
    inicio: { x: 0, y: 2 },
    grid: [
      [4, 4, 0, 1, 0],
      [0, 0, 0, 0, 0],
      [0, 12, 13, 12, 14],
      [0, 0, 3, 3, 0],
      [1, 0, 0, 0, 1]
    ],
    objetivos: [
      { x: 1, y: 2, acao: "RELEVO", tipo: "PLANALTO", nome: "Planalto Oeste" },
      { x: 3, y: 2, acao: "RELEVO", tipo: "PLANALTO", nome: "Planalto Leste" },
      { x: 4, y: 2, acao: "RELEVO", tipo: "DEPRESSAO", nome: "Depressão" }
    ],
    falaInicial: "Novo poder: o bloco '❓ se o local aqui for...'! Coloque ele DENTRO do '🔁 repetir 4 vezes' para a Malu decidir sozinha quando registrar um Planalto ou uma Depressão.",
    dicas: [
      "A Malu só precisa andar 4 vezes para o Leste. Todo o trabalho de decisão vai acontecer dentro de um único bloco '🔁 repetir 4 vezes'!",
      "Dentro do '🔁 repetir 4 vezes', coloque primeiro '🧭 navegar para o Leste (L)'.",
      "Abaixo do navegar (ainda dentro do repetir), encaixe '❓ se o local aqui for [Planalto]' e dentro dele coloque '⛰️ registrar relevo: Planalto'.",
      "Logo abaixo desse primeiro 'se' (ainda dentro do repetir), encaixe outro '❓ se o local aqui for [Depressão]' com '⛰️ registrar relevo: Depressão' dentro.",
      "Passo a passo completo:\n1. 🔁 repetir 4 vezes:\n   • navegar para o Leste (L)\n   • ❓ se o local aqui for [Planalto]:\n       ↳ registrar relevo: Planalto\n   • ❓ se o local aqui for [Depressão]:\n       ↳ registrar relevo: Depressão"
    ],
    caderno: {
      onde: "Ao longo de um perfil topográfico com diferentes altitudes.",
      como: "Combinando um laço de repetição com condicionais simples ('Se... então') para filtrar quais formas de relevo registrar.",
      porque: "Planaltos são terrenos elevados onde predomina a erosão, Planícies são áreas baixas e planas de acúmulo de sedimentos, e Depressões são áreas rebaixadas em relação ao entorno."
    }
  },

  {
    id: 8,
    titulo: "Hidrografia e Bacias",
    tema: "Condicional composta",
    jogavel: true,
    badge: "FASE 8",
    resumoPre: "Acompanhe o curso de um rio da nascente até a foz! Com o bloco 'Se... senão', a Malu vai decidir automaticamente entre coletar água limpa ou alertar trechos assoreados.",
    tagGeo: "Bacias Hidrográficas",
    tagProg: "Condicional 'Se... senão'",
    conceito: "Curso do rio, bacias hidrográficas e assoreamento",
    explicacao: "A Malu está navegando da nascente (Oeste) em direção à foz (Leste). Alguns trechos do rio estão limpos e outros sofreram assoreamento (acúmulo de areia/terra pela falta de mata ciliar). Use '🔁 repetir 4 vezes' e '🔀 se... senão' para inspecionar todos os 4 trechos!",
    rotuloObjetivo: "💧 Trechos",
    blocos: ["geo_bussola", "geo_repetir", "geo_se_senao", "geo_acao_hidrica"],
    inicio: { x: 0, y: 2 },
    grid: [
      [4, 4, 1, 0, 0],
      [1, 0, 0, 1, 0],
      [15, 15, 16, 15, 16],
      [0, 1, 0, 0, 2],
      [0, 0, 6, 6, 0]
    ],
    objetivos: [
      { x: 1, y: 2, acao: "HIDRO", tipo: "LIMPO", nome: "Trecho Limpo (1)" },
      { x: 2, y: 2, acao: "HIDRO", tipo: "ASSOREADO", nome: "Trecho Assoreado (1)" },
      { x: 3, y: 2, acao: "HIDRO", tipo: "LIMPO", nome: "Trecho Limpo (2)" },
      { x: 4, y: 2, acao: "HIDRO", tipo: "ASSOREADO", nome: "Trecho Assoreado (2)" }
    ],
    falaInicial: "Agora temos o bloco '🔀 se... então... senão'! Se o trecho for Rio Assoreado, fazemos uma ação; SENÃO (ou seja, se estiver limpo), fazemos a outra!",
    dicas: [
      "O curso do rio segue em linha reta para o Leste por 4 casas. Comece pegando um bloco '🔁 repetir 4 vezes'.",
      "Dentro do repetir, coloque primeiro '🧭 navegar para o Leste (L)'.",
      "Logo abaixo do navegar, encaixe o bloco '🔀 se o local aqui for [Rio Assoreado] então... senão...'.",
      "Na parte 'então faça', coloque '💧 ação no rio: Registrar Assoreamento'. Na parte 'senão faça', coloque '💧 ação no rio: Coletar Amostra Limpa'.",
      "Passo a passo completo (apenas 4 blocos!):\n1. 🔁 repetir 4 vezes:\n   • navegar para o Leste (L)\n   • 🔀 se o local aqui for [Rio Assoreado]:\n       então faça: ação no rio: Registrar Assoreamento\n       senão faça: ação no rio: Coletar Amostra Limpa"
    ],
    caderno: {
      onde: "Ao longo do leito principal de uma bacia hidrográfica, da nascente à foz.",
      como: "Usando uma condicional composta ('Se... senão') para tratar dois cenários opostos com um único bloco de decisão.",
      porque: "O assoreamento acontece quando a remoção da mata ciliar faz terra e areia escorrerem para o fundo do rio, deixando-o mais raso e prejudicando a bacia hidrográfica."
    }
  },

  {
    id: 9,
    titulo: "Clima e Tempo Atmosférico",
    tema: "Condições múltiplas",
    jogavel: true,
    badge: "FASE 9",
    resumoPre: "O tempo atmosférico muda rápido durante o trabalho de campo! Programe a Malu para acionar o instrumento certo — Pluviômetro, Higrômetro ou Anemômetro — em cada condição climática.",
    tagGeo: "Clima e Tempo Atmosférico",
    tagProg: "Múltiplas condições no Loop",
    conceito: "Tempo atmosférico (momentâneo) e instrumentos meteorológicos",
    explicacao: "Indo do Norte para o Sul (4 passos), a Malu vai enfrentar Chuva Intensa, Seca Extrema e Ventania Forte. Programe os sensores usando '🔁 repetir 4 vezes' e 3 blocos '❓ se o local aqui for...' para ativar o aparelho certo em cada ponto!",
    rotuloObjetivo: "🌦️ Medições",
    blocos: ["geo_bussola", "geo_repetir", "geo_se", "geo_sensor_clima"],
    inicio: { x: 2, y: 0 },
    grid: [
      [1, 0, 0, 0, 4],
      [0, 0, 17, 0, 0],
      [6, 0, 18, 0, 2],
      [0, 0, 19, 0, 0],
      [3, 3, 17, 0, 1]
    ],
    objetivos: [
      { x: 2, y: 1, acao: "CLIMA", tipo: "CHUVA", nome: "Chuva Intensa (Pluviômetro)" },
      { x: 2, y: 2, acao: "CLIMA", tipo: "SECA", nome: "Seca Extrema (Higrômetro)" },
      { x: 2, y: 3, acao: "CLIMA", tipo: "VENTO", nome: "Ventania Forte (Anemômetro)" },
      { x: 2, y: 4, acao: "CLIMA", tipo: "CHUVA", nome: "Chuva Intensa (Pluviômetro)" }
    ],
    falaInicial: "Lembre-se dos instrumentos: Pluviômetro mede chuva, Higrômetro mede umidade/seca e Anemômetro mede a velocidade do vento. Vamos descer para o Sul!",
    dicas: [
      "A trilha meteorológica segue 4 casas para o Sul. Comece com '🔁 repetir 4 vezes' e coloque '🧭 navegar para o Sul (S)' no topo interno.",
      "Precisamos de 3 verificações diferentes dentro do mesmo loop — uma para Chuva Intensa, outra para Seca Extrema e outra para Ventania Forte.",
      "Primeiro 'se': se o local aqui for [Chuva Intensa] -> ativar sensor: Pluviômetro (Chuva).",
      "Segundo 'se': se o local aqui for [Seca Extrema] -> ativar sensor: Higrômetro (Seca). Terceiro 'se': se o local aqui for [Ventania Forte] -> ativar sensor: Anemômetro (Vento).",
      "Passo a passo completo:\n1. 🔁 repetir 4 vezes:\n   • navegar para o Sul (S)\n   • ❓ se o local aqui for [Chuva Intensa] -> ativar sensor: Pluviômetro (Chuva)\n   • ❓ se o local aqui for [Seca Extrema] -> ativar sensor: Higrômetro (Seca)\n   • ❓ se o local aqui for [Ventania Forte] -> ativar sensor: Anemômetro (Vento)"
    ],
    caderno: {
      onde: "Em uma rota de monitoramento atmosférico cortando zonas de chuva, seca e ventos fortes.",
      como: "Encadeando três estruturas condicionais independentes dentro de um mesmo laço de repetição.",
      porque: "Tempo atmosférico é o estado momentâneo da atmosfera em um local (chuva, vento, sol agora), enquanto Clima é o comportamento médio desse tempo observado ao longo de muitos anos."
    }
  },

  {
    id: 10,
    titulo: "Missão Integradora",
    tema: "Onde, Quando, Como, Por quê",
    jogavel: true,
    badge: "FASE 10 • FINAL",
    resumoPre: "O grande desafio final da Unidade 1! Junte loops, condicionais e navegação cardeal para investigar desmatamento na borda da floresta e assoreamento no rio — respondendo às 4 perguntas da Geografia!",
    tagGeo: "Síntese Geográfica",
    tagProg: "Loops + Se + Se/Senão",
    conceito: "Análise Geográfica Completa (Onde, Quando, Como, Por quê)",
    explicacao: "Expedição final! Primeiro avance 4 passos para o Leste pela borda da mata usando 'Se' para alertar os 2 focos de Desmatamento (pulando as árvores preservadas). Depois desça 4 passos para o Sul pelo rio usando 'Se... senão' para recuperar os 2 trechos Assoreados e monitorar os 2 trechos Limpos!",
    rotuloObjetivo: "🛡️ Ações",
    blocos: ["geo_bussola", "geo_repetir", "geo_se", "geo_se_senao", "geo_acao_ambiental"],
    inicio: { x: 0, y: 0 },
    grid: [
      [0, 1, 20, 1, 20],
      [0, 11, 11, 0, 15],
      [2, 0, 4, 0, 16],
      [6, 6, 0, 0, 15],
      [0, 0, 7, 0, 16]
    ],
    objetivos: [
      { x: 2, y: 0, acao: "AMBIENTAL", tipo: "DESMATAMENTO", nome: "Alerta de Desmatamento (1)" },
      { x: 4, y: 0, acao: "AMBIENTAL", tipo: "DESMATAMENTO", nome: "Alerta de Desmatamento (2)" },
      { x: 4, y: 1, acao: "AMBIENTAL", tipo: "LIMPO", nome: "Monitoramento Hídrico (1)" },
      { x: 4, y: 2, acao: "AMBIENTAL", tipo: "ASSOREADO", nome: "Recuperação de Margem (1)" },
      { x: 4, y: 3, acao: "AMBIENTAL", tipo: "LIMPO", nome: "Monitoramento Hídrico (2)" },
      { x: 4, y: 4, acao: "AMBIENTAL", tipo: "ASSOREADO", nome: "Recuperação de Margem (2)" }
    ],
    falaInicial: "Última missão da Unidade 1! Divida o problema em 2 partes: um '🔁 repetir 4 vezes' indo para o Leste (floresta) e outro '🔁 repetir 4 vezes' descendo para o Sul (rio).",
    dicas: [
      "Divida seu código em dois blocos '🔁 repetir 4 vezes', um embaixo do outro: o primeiro cuida da linha do topo (Leste) e o segundo cuida da coluna da direita (Sul).",
      "No 1º '🔁 repetir 4 vezes': coloque '🧭 navegar para o Leste (L)' e um '❓ se o local aqui for [Desmatamento]' com '🛡️ ação ambiental: Alertar Desmatamento' dentro.",
      "No 2º '🔁 repetir 4 vezes' (encaixado fora e abaixo do primeiro): coloque '🧭 navegar para o Sul (S)'.",
      "Ainda dentro do 2º repetir, encaixe '🔀 se o local aqui for [Rio Assoreado]' -> então: 'Recuperar Assoreamento' | senão: 'Monitorar Rio Limpo'.",
      "Passo a passo completo:\n1. 🔁 repetir 4 vezes:\n   • navegar para o Leste (L)\n   • ❓ se o local aqui for [Desmatamento]:\n       ↳ ação ambiental: Alertar Desmatamento\n2. 🔁 repetir 4 vezes:\n   • navegar para o Sul (S)\n   • 🔀 se o local aqui for [Rio Assoreado]:\n       então faça: ação ambiental: Recuperar Assoreamento\n       senão faça: ação ambiental: Monitorar Rio Limpo"
    ],
    caderno: {
      onde: "Na borda de uma área florestal conectada a uma bacia hidrográfica próxima a áreas rurais e urbanas.",
      quando: "No tempo presente, durante o monitoramento contínuo de impactos socioambientais.",
      como: "Integrando algoritmos completos (laços de repetição, condicionais simples e compostas) para diagnosticar o território.",
      porque: "A remoção da vegetação (desmatamento) expõe o solo às chuvas e acelera o assoreamento dos rios — entender essa conexão permite planejar soluções sustentáveis!"
    }
  }
];