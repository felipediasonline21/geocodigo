// Definição visual de todos os blocos personalizados do GeoCódigo (Fases 0 a 10)
Blockly.defineBlocksWithJsonArray([
  // Fases 0 a 3: Movimento com apoio direcional
  {
    "type": "geo_andar",
    "message0": "andar para %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "DIRECAO",
        "options": [
          ["Norte (Cima)", "NORTE"],
          ["Sul (Baixo)", "SUL"],
          ["Leste (Direita)", "LESTE"],
          ["Oeste (Esquerda)", "OESTE"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 210,
    "tooltip": "Move a Malu Santos uma casa no mapa na direção escolhida."
  },

  // Fase 4+: Movimento usando apenas a Rosa dos Ventos
  {
    "type": "geo_bussola",
    "message0": "🧭 navegar para o %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "DIRECAO",
        "options": [
          ["Norte (N)", "NORTE"],
          ["Sul (S)", "SUL"],
          ["Leste (L)", "LESTE"],
          ["Oeste (O)", "OESTE"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 195,
    "tooltip": "Use a Rosa dos Ventos no mapa para guiar a Malu pelos pontos cardeais."
  },

  // Fase 5+: Laço de Repetição (Loop)
  {
    "type": "geo_repetir",
    "message0": "🔁 repetir %1 vezes",
    "args0": [
      {
        "type": "field_number",
        "name": "VEZES",
        "value": 4,
        "min": 1,
        "max": 10,
        "precision": 1
      }
    ],
    "message1": "faça %1",
    "args1": [
      {
        "type": "input_statement",
        "name": "DO"
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 120,
    "tooltip": "Repete os blocos encaixados aqui dentro várias vezes seguidas."
  },

  // Fase 7+: Condicional Simples (Se... então)
  {
    "type": "geo_se",
    "message0": "❓ se o local aqui for %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "CONDICAO",
        "options": [
          ["Planalto", "PLANALTO"],
          ["Planície", "PLANICIE"],
          ["Depressão", "DEPRESSAO"],
          ["Rio Assoreado", "RIO_ASSOREADO"],
          ["Chuva Intensa", "CHUVA"],
          ["Seca Extrema", "SECA"],
          ["Ventania Forte", "VENTO"],
          ["Desmatamento", "DESMATAMENTO"]
        ]
      }
    ],
    "message1": "então faça %1",
    "args1": [
      {
        "type": "input_statement",
        "name": "DO"
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 45,
    "tooltip": "Só executa os blocos internos se a Malu estiver sobre o tipo de terreno/clima escolhido."
  },

  // Fase 8 e 10: Condicional Composta (Se... senão)
  {
    "type": "geo_se_senao",
    "message0": "🔀 se o local aqui for %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "CONDICAO",
        "options": [
          ["Rio Assoreado", "RIO_ASSOREADO"],
          ["Rio Limpo", "RIO_LIMPO"],
          ["Desmatamento", "DESMATAMENTO"],
          ["Planalto", "PLANALTO"]
        ]
      }
    ],
    "message1": "então faça %1",
    "args1": [
      {
        "type": "input_statement",
        "name": "DO"
      }
    ],
    "message2": "senão faça %1",
    "args2": [
      {
        "type": "input_statement",
        "name": "ELSE"
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 35,
    "tooltip": "Executa o primeiro bloco se a condição for verdadeira, ou o 'senão' caso seja falsa."
  },

  // Tutorial e Fase 1: Paisagem Natural vs. Cultural
  {
    "type": "geo_fotografar",
    "message0": "📸 fotografar paisagem %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "TIPO",
        "options": [
          ["Natural", "NATURAL"],
          ["Cultural", "CULTURAL"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 28,
    "tooltip": "Registra uma foto classificando a paisagem onde a Malu está."
  },

  // Fase 2: Espaço Geográfico
  {
    "type": "geo_registrar_espaco",
    "message0": "🏭 registrar espaço %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "TIPO",
        "options": [
          ["Agrícola (Plantação)", "AGRICOLA"],
          ["Industrial (Fábrica)", "INDUSTRIAL"],
          ["Urbano (Casa)", "URBANO"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 140,
    "tooltip": "Classifica como o trabalho humano transformou o espaço neste ponto."
  },

  // Fase 3: Lugar e Pertencimento
  {
    "type": "geo_marcar_lugar",
    "message0": "📍 marcar lugar: %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "TIPO",
        "options": [
          ["Escola", "ESCOLA"],
          ["Praça do Bairro", "PRACA"],
          ["Casa", "CASA"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 290,
    "tooltip": "Registra um ponto afetivo e cotidiano no mapa do bairro."
  },

  // Fase 4: Instalar Estação Meteorológica
  {
    "type": "geo_instalar_estacao",
    "message0": "📡 instalar estação meteorológica",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 15,
    "tooltip": "Instala um sensor de pesquisa no ponto marcado no mapa."
  },

  // Fase 5: Território e Fronteiras
  {
    "type": "geo_demarcar_fronteira",
    "message0": "🚩 demarcar limite territorial",
    "previousStatement": null,
    "nextStatement": null,
    "colour": 0,
    "tooltip": "Registra um marco de fronteira ao redor da área de preservação."
  },

  // Fase 6: Região e Agrupamentos
  {
    "type": "geo_classificar_regiao",
    "message0": "🗺️ classificar região: %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "TIPO",
        "options": [
          ["Florestal", "FLORESTAL"],
          ["Agrícola", "AGRICOLA"],
          ["Urbana", "URBANA"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 265,
    "tooltip": "Agrupa este ponto na região correspondente às suas características."
  },

  // Fase 7: Formas de Relevo
  {
    "type": "geo_registrar_relevo",
    "message0": "⛰️ registrar relevo: %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "TIPO",
        "options": [
          ["Planalto", "PLANALTO"],
          ["Planície", "PLANICIE"],
          ["Depressão", "DEPRESSAO"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 25,
    "tooltip": "Mede e classifica a forma de relevo onde a Malu está."
  },

  // Fase 8: Hidrografia e Bacias
  {
    "type": "geo_acao_hidrica",
    "message0": "💧 ação no rio: %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "TIPO",
        "options": [
          ["Coletar Amostra Limpa", "LIMPO"],
          ["Registrar Assoreamento", "ASSOREADO"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 190,
    "tooltip": "Monitora a qualidade do curso d'água neste trecho da bacia."
  },

  // Fase 9: Clima e Tempo Atmosférico
  {
    "type": "geo_sensor_clima",
    "message0": "🌦️ ativar sensor: %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "TIPO",
        "options": [
          ["Pluviômetro (Chuva)", "CHUVA"],
          ["Higrômetro (Seca)", "SECA"],
          ["Anemômetro (Vento)", "VENTO"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 230,
    "tooltip": "Aciona o instrumento meteorológico ideal para o tempo atmosférico local."
  },

  // Fase 10: Missão Integradora
  {
    "type": "geo_acao_ambiental",
    "message0": "🛡️ ação ambiental: %1",
    "args0": [
      {
        "type": "field_dropdown",
        "name": "TIPO",
        "options": [
          ["Alertar Desmatamento", "DESMATAMENTO"],
          ["Recuperar Assoreamento", "ASSOREADO"],
          ["Monitorar Rio Limpo", "LIMPO"]
        ]
      }
    ],
    "previousStatement": null,
    "nextStatement": null,
    "colour": 330,
    "tooltip": "Executa a medida de campo adequada para cada ponto da expedição final."
  }
]);

// ============================================================
// GERADORES ASSÍNCRONOS DE CÓDIGO JAVASCRIPT
// ============================================================
javascript.javascriptGenerator.forBlock['geo_andar'] = function(block) {
  const direcao = block.getFieldValue('DIRECAO');
  return `await andar('${direcao}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_bussola'] = function(block) {
  const direcao = block.getFieldValue('DIRECAO');
  return `await andar('${direcao}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_repetir'] = function(block) {
  const vezes = Math.max(1, Math.min(10, Number(block.getFieldValue('VEZES')) || 1));
  const corpo = javascript.javascriptGenerator.statementToCode(block, 'DO');
  return `for (let _i = 0; _i < ${vezes}; _i++) {\n${corpo}}\n`;
};

javascript.javascriptGenerator.forBlock['geo_se'] = function(block) {
  const condicao = block.getFieldValue('CONDICAO');
  const corpo = javascript.javascriptGenerator.statementToCode(block, 'DO');
  return `if (terrenoAtual('${condicao}')) {\n${corpo}}\n`;
};

javascript.javascriptGenerator.forBlock['geo_se_senao'] = function(block) {
  const condicao = block.getFieldValue('CONDICAO');
  const corpoSim = javascript.javascriptGenerator.statementToCode(block, 'DO');
  const corpoNao = javascript.javascriptGenerator.statementToCode(block, 'ELSE');
  return `if (terrenoAtual('${condicao}')) {\n${corpoSim}} else {\n${corpoNao}}\n`;
};

javascript.javascriptGenerator.forBlock['geo_fotografar'] = function(block) {
  const tipo = block.getFieldValue('TIPO');
  return `await acao('FOTOGRAFAR', '${tipo}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_registrar_espaco'] = function(block) {
  const tipo = block.getFieldValue('TIPO');
  return `await acao('ESPACO', '${tipo}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_marcar_lugar'] = function(block) {
  const tipo = block.getFieldValue('TIPO');
  return `await acao('LUGAR', '${tipo}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_instalar_estacao'] = function() {
  return `await acao('ESTACAO', 'ESTACAO');\n`;
};

javascript.javascriptGenerator.forBlock['geo_demarcar_fronteira'] = function() {
  return `await acao('FRONTEIRA', 'FRONTEIRA');\n`;
};

javascript.javascriptGenerator.forBlock['geo_classificar_regiao'] = function(block) {
  const tipo = block.getFieldValue('TIPO');
  return `await acao('REGIAO', '${tipo}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_registrar_relevo'] = function(block) {
  const tipo = block.getFieldValue('TIPO');
  return `await acao('RELEVO', '${tipo}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_acao_hidrica'] = function(block) {
  const tipo = block.getFieldValue('TIPO');
  return `await acao('HIDRO', '${tipo}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_sensor_clima'] = function(block) {
  const tipo = block.getFieldValue('TIPO');
  return `await acao('CLIMA', '${tipo}');\n`;
};

javascript.javascriptGenerator.forBlock['geo_acao_ambiental'] = function(block) {
  const tipo = block.getFieldValue('TIPO');
  return `await acao('AMBIENTAL', '${tipo}');\n`;
};