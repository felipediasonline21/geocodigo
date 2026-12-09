let estado = {
  nome: "",
  tutorialConcluido: false,
  faseDesbloqueada: 1,
  fasesConcluidas: [],
  codigoCertificado: ""
};

let workspace = null;
let faseAtual = null;
let faseSelecionadaPre = null;
let posMalu = { x: 0, y: 0 };
let objetivosCumpridos = [];
let executando = false;
let execucaoId = 0;
let indiceDica = 0;
let errosNaFase = 0;
let passoIntro = 0;

// Mapeamento crítico entre códigos do grid e condições do Blockly
const MAPA_TIPOS_TERRENO = {
  12: 'PLANALTO',
  13: 'PLANICIE',
  14: 'DEPRESSAO',
  15: 'RIO_LIMPO',
  16: 'RIO_ASSOREADO',
  17: 'CHUVA',
  18: 'SECA',
  19: 'VENTO',
  20: 'DESMATAMENTO'
};

function tocarSom(tipo) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (tipo === 'passo') {
      osc.frequency.setValueAtTime(340, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (tipo === 'foto') {
      osc.frequency.setValueAtTime(620, ctx.currentTime);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.14);
    } else if (tipo === 'vitoria') {
      osc.frequency.setValueAtTime(523, ctx.currentTime);
      osc.frequency.setValueAtTime(659, ctx.currentTime + 0.12);
      osc.frequency.setValueAtTime(784, ctx.currentTime + 0.24);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.42);
    } else if (tipo === 'erro') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, ctx.currentTime);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    }
  } catch (e) {}
}

function dispararConfetes() {
  const container = document.getElementById('confetti-container');
  container.innerHTML = '';
  const cores = ['#2E7D32', '#4CAF50', '#1976D2', '#E67E22', '#F59E0B', '#EC4899'];

  for (let i = 0; i < 56; i++) {
    const c = document.createElement('div');
    c.className = 'confete';
    c.style.left = `${Math.random() * 100}%`;
    c.style.backgroundColor = cores[Math.floor(Math.random() * cores.length)];
    c.style.animationDelay = `${Math.random() * 0.5}s`;
    c.style.animationDuration = `${1.8 + Math.random() * 1.2}s`;
    container.appendChild(c);
  }

  setTimeout(() => { container.innerHTML = ''; }, 3400);
}

function carregarEstado() {
  const salvo = localStorage.getItem('geocodigo_estado_v1');
  if (salvo) {
    estado = { ...estado, ...JSON.parse(salvo) };
    if (estado.nome) {
      document.getElementById('input-nome').value = estado.nome;
      document.getElementById('btn-continuar').classList.remove('oculto');
    }
  }
}

function salvarEstado() {
  localStorage.setItem('geocodigo_estado_v1', JSON.stringify(estado));
}

function mostrarTela(id) {
  document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
  document.getElementById(id).classList.add('ativa');
  window.scrollTo(0, 0);
}

function iniciarIntro() {
  passoIntro = 0;
  atualizarIntro();
  mostrarTela('tela-intro');
}

function atualizarIntro() {
  const falas = [
    `Olá, <strong>${estado.nome}</strong>! Eu sou a <strong>Malu Santos</strong>, geocientista de campo. Que bom ter você na equipe!`,
    `Nossa missão no <strong>GeoCódigo</strong> é investigar paisagens, rios, relevos e cidades usando a lógica da <strong>programação em blocos</strong>.`,
    `E não se preocupe se travar em algum desafio: em todas as fases existe um botão amarelo de <strong>💡 Ajuda / Dica</strong> que te guia aos poucos até o passo a passo completo!`,
    `Vamos fazer um <strong>Tutorial rápido</strong> agora para você testar os blocos. Depois disso, liberamos a trilha oficial de Geografia Física e Conceitos Espaciais!`
  ];

  const expressoes = ['explicando', 'explicando', 'explicando', 'comemorando'];
  document.getElementById('avatar-intro').innerHTML = ARTES.malu(expressoes[passoIntro]);
  document.getElementById('texto-intro').innerHTML = falas[passoIntro];

  const indicadores = document.getElementById('indicadores-intro');
  indicadores.innerHTML = falas.map((_, i) =>
    `<span class="ponto-passo ${i === passoIntro ? 'ativo' : ''}"></span>`
  ).join('');

  document.getElementById('btn-avancar-intro').textContent =
    passoIntro === falas.length - 1 ? 'Ir para o Tutorial ▶' : 'Próximo →';
}

function abrirPreMissao(fase) {
  faseSelecionadaPre = fase;
  document.getElementById('pre-avatar').innerHTML = ARTES.malu('explicando');
  document.getElementById('pre-badge').textContent = fase.badge || `FASE ${fase.id}`;
  document.getElementById('pre-titulo').textContent = fase.titulo;
  document.getElementById('pre-descricao').textContent = fase.resumoPre;
  document.getElementById('pre-tag-geo').textContent = fase.tagGeo || fase.titulo;
  document.getElementById('pre-tag-prog').textContent = fase.tagProg || fase.tema;

  const btnIniciar = document.getElementById('btn-iniciar-missao');
  if (fase.jogavel) {
    const jaFez = estado.fasesConcluidas.includes(fase.id);
    btnIniciar.disabled = false;
    btnIniciar.textContent = jaFez ? 'Jogar Novamente ▶' : 'Começar Missão ▶';
  } else {
    btnIniciar.disabled = true;
    btnIniciar.textContent = '🔒 Em desenvolvimento';
  }

  document.getElementById('modal-pre-missao').classList.remove('oculto');
}

function fecharPreMissao() {
  document.getElementById('modal-pre-missao').classList.add('oculto');
}

function desenharCaminhoTrilha() {
  const wrapper = document.querySelector('.mapa-trilha-wrapper');
  const svg = document.getElementById('svg-caminho-trilha');
  const botoes = document.querySelectorAll('#lista-fases .btn-fase');
  if (!wrapper || !svg || botoes.length < 2) return;

  const rectWrapper = wrapper.getBoundingClientRect();
  svg.setAttribute('width', rectWrapper.width);
  svg.setAttribute('height', rectWrapper.height);

  let paths = '';
  for (let i = 0; i < botoes.length - 1; i++) {
    const r1 = botoes[i].getBoundingClientRect();
    const r2 = botoes[i + 1].getBoundingClientRect();

    const x1 = r1.left - rectWrapper.left + r1.width / 2;
    const y1 = r1.top - rectWrapper.top + r1.height / 2;
    const x2 = r2.left - rectWrapper.left + r2.width / 2;
    const y2 = r2.top - rectWrapper.top + r2.height / 2;
    const meioY = (y1 + y2) / 2;

    const concluido = estado.fasesConcluidas.includes(FASES_TRILHA[i].id);
    const cor = concluido ? '#4CAF50' : '#CBD5E1';

    paths += `<path d="M ${x1} ${y1} C ${x1} ${meioY}, ${x2} ${meioY}, ${x2} ${y2}"
      fill="none" stroke="${cor}" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round" />`;
  }

  svg.innerHTML = paths;
}

function atualizarSidebarTrilha() {
  const concluidas = estado.fasesConcluidas.length;
  document.getElementById('stat-estrelas').textContent = concluidas;
  document.getElementById('stat-porcentagem').textContent = `${Math.round((concluidas / 10) * 100)}%`;

  const btnCertSidebar = document.getElementById('btn-certificado-sidebar');
  if (concluidas >= 10) {
    btnCertSidebar.classList.remove('oculto');
    document.getElementById('avatar-trilha').innerHTML = ARTES.malu('comemorando');
    document.getElementById('fala-trilha').textContent =
      `Parabéns, ${estado.nome}! Você completou todas as 10 missões da Unidade 1. Já pode baixar seu certificado abaixo!`;
  } else {
    btnCertSidebar.classList.add('oculto');
  }

  const medalhas = [
    { icone: '🧭', texto: 'Primeiro Passo (Tutorial)', ativa: estado.tutorialConcluido },
    { icone: '📸', texto: 'Olhar Geográfico (Fase 1)', ativa: estado.fasesConcluidas.includes(1) },
    { icone: '🧭', texto: 'Navegador Cardeal (Fase 4)', ativa: estado.fasesConcluidas.includes(4) },
    { icone: '🔁', texto: 'Mestre dos Loops (Fase 6)', ativa: estado.fasesConcluidas.includes(6) },
    { icone: '🔀', texto: 'Lógica Condicional (Fase 8)', ativa: estado.fasesConcluidas.includes(8) },
    { icone: '🏆', texto: 'Mestre da Expedição (10 Fases)', ativa: concluidas >= 10 }
  ];

  document.getElementById('lista-medalhas').innerHTML = medalhas.map(m => `
    <div class="item-medalha ${m.ativa ? 'desbloqueada' : ''}">
      <span class="medalha-icone">${m.ativa ? m.icone : '🔒'}</span>
      <span>${m.texto}</span>
    </div>
  `).join('');
}

function abrirTrilha() {
  execucaoId++;
  finalizarExecucao();

  document.getElementById('saudacao-aluno').textContent = `🧭 ${estado.nome}`;
  document.getElementById('avatar-trilha').innerHTML = ARTES.malu('explicando');

  const concluidas = estado.fasesConcluidas.length;
  document.getElementById('texto-progresso').textContent = `${concluidas}/10 fases concluídas`;
  document.getElementById('barra-preenchimento').style.width = `${(concluidas / 10) * 100}%`;

  atualizarSidebarTrilha();

  const container = document.getElementById('lista-fases');
  container.innerHTML = '';

  const ehMobile = window.innerWidth <= 600;
  const deslocamentos = ehMobile
    ? [0, -28, -36, -15, 22, 36, 20, -18, -32, 0]
    : [0, -65, -85, -35, 45, 85, 50, -35, -75, 0];

  FASES_TRILHA.forEach((fase, idx) => {
    const concluida = estado.fasesConcluidas.includes(fase.id);
    const desbloqueada = fase.id <= estado.faseDesbloqueada;
    const ehAtual = fase.id === estado.faseDesbloqueada && !concluida;

    const no = document.createElement('div');
    no.className = 'no-fase';
    no.style.transform = `translateX(${deslocamentos[idx]}px)`;

    if (ehAtual) {
      const tag = document.createElement('div');
      tag.className = 'tag-comecar';
      tag.textContent = 'COMEÇAR!';
      no.appendChild(tag);
    }

    const btn = document.createElement('button');
    btn.className = `btn-fase ${concluida ? 'concluida' : desbloqueada ? 'desbloqueada' : 'bloqueada'}`;
    btn.innerHTML = concluida ? '★' : desbloqueada ? fase.id : '🔒';

    btn.addEventListener('mouseenter', () => {
      if (desbloqueada) {
        document.getElementById('fala-trilha').textContent =
          `Fase ${fase.id}: ${fase.titulo} — clique para abrir o resumo da missão!`;
      }
    });

    btn.addEventListener('click', () => {
      if (!desbloqueada) {
        btn.classList.add('treme');
        tocarSom('erro');
        document.getElementById('avatar-trilha').innerHTML = ARTES.malu('pensativa');
        document.getElementById('fala-trilha').textContent =
          `A Fase ${fase.id} (${fase.titulo}) ainda está trancada! Conclua a fase anterior primeiro.`;
        setTimeout(() => btn.classList.remove('treme'), 380);
        return;
      }

      tocarSom('passo');
      abrirPreMissao(fase);
    });

    const rotulo = document.createElement('div');
    rotulo.className = 'rotulo-fase';
    rotulo.innerHTML = `
      Fase ${fase.id}: ${fase.titulo}
      <div class="subrotulo-fase">${fase.tema}</div>
    `;

    no.appendChild(btn);
    no.appendChild(rotulo);
    container.appendChild(no);
  });

  mostrarTela('tela-trilha');
  requestAnimationFrame(() => desenharCaminhoTrilha());
}

function montarToolboxDaFase(fase) {
  const listaBlocos = fase.blocos || ['geo_andar', 'geo_fotografar'];
  return {
    kind: "flyoutToolbox",
    contents: listaBlocos.map(tipo => ({ kind: "block", type: tipo }))
  };
}

function inicializarOuAtualizarBlockly(fase) {
  const toolbox = montarToolboxDaFase(fase);

  if (!workspace) {
    workspace = Blockly.inject('blocklyDiv', {
      toolbox: toolbox,
      trashcan: true,
      scrollbars: true,
      grid: { spacing: 20, length: 3, colour: '#E5E7EB', snap: true },
      zoom: { controls: true, startScale: window.innerWidth <= 600 ? 0.85 : 1.0 }
    });
  } else {
    workspace.updateToolbox(toolbox);
  }
}

function carregarFase(fase) {
  faseAtual = fase;
  indiceDica = 0;
  errosNaFase = 0;
  execucaoId++;
  finalizarExecucao();

  document.getElementById('badge-fase-atual').textContent = fase.badge;
  document.getElementById('titulo-fase-atual').textContent = fase.titulo;
  document.getElementById('subtitulo-conceito').textContent = `📘 ${fase.conceito}`;
  document.getElementById('explicacao-missao').textContent = fase.explicacao;
  document.getElementById('rosa-dos-ventos').innerHTML = ARTES.rosaVentos;
  document.getElementById('btn-voltar-trilha').classList.toggle('oculto', fase.ehTutorial && !estado.tutorialConcluido);

  const btnDica = document.getElementById('btn-dica');
  btnDica.classList.remove('pulsar-dica');
  btnDica.textContent = `💡 Ajuda / Dica (0/${fase.dicas.length})`;
  document.getElementById('caixa-dica').classList.add('oculto');
  document.getElementById('caixa-dica').innerHTML = '';

  mostrarTela('tela-jogo');
  inicializarOuAtualizarBlockly(fase);
  workspace.clear();
  setTimeout(() => Blockly.svgResize(workspace), 60);

  resetarMapa();
}

function resetarMapa() {
  posMalu = { ...faseAtual.inicio };
  objetivosCumpridos = [];
  atualizarMaluJogo('explicando', `${faseAtual.falaInicial} (Lembre-se: se precisar de ajuda, clique no botão amarelo 💡 Ajuda / Dica!)`);
  desenharMapa();
  atualizarStatusObjetivos();
}

function atualizarMaluJogo(expressao, texto) {
  document.getElementById('avatar-jogo').innerHTML = ARTES.malu(expressao);
  document.getElementById('fala-malu-jogo').innerHTML = `<strong>Malu Santos:</strong> ${texto}`;
}

function registrarErroMalu(mensagem) {
  errosNaFase++;
  tocarSom('erro');
  const lembreteAjuda = errosNaFase >= 2
    ? ' Se estiver em dúvida, clique no botão amarelo <strong>💡 Ajuda / Dica</strong> logo abaixo!'
    : '';
  atualizarMaluJogo('pensativa', mensagem + lembreteAjuda);

  if (errosNaFase >= 2) {
    document.getElementById('btn-dica').classList.add('pulsar-dica');
  }
}

function atualizarStatusObjetivos() {
  const total = faseAtual.objetivos.length;
  const feitos = objetivosCumpridos.length;
  const rotulo = faseAtual.rotuloObjetivo || '📸 Registros';
  document.getElementById('indicador-objetivos').textContent = `${rotulo}: ${feitos}/${total}`;
}

function desenharMapa(animarFlash = false) {
  const gridEl = document.getElementById('mapa-grid');
  gridEl.innerHTML = '';

  const tiles = {
    1:  { bg: '#81C784', svg: ARTES.floresta },
    2:  { bg: '#E0D6C8', svg: ARTES.cidade },
    3:  { bg: '#64B5F6', svg: ARTES.rio },
    4:  { bg: '#D6D3D1', svg: ARTES.montanha },
    5:  { bg: '#CBD5E1', svg: ARTES.fabrica },
    6:  { bg: '#D9F99D', svg: ARTES.plantacao },
    7:  { bg: '#DBEAFE', svg: ARTES.escola },
    8:  { bg: '#BBF7D0', svg: ARTES.praca },
    9:  { bg: '#E0F2FE', svg: ARTES.estacao },
    10: { bg: '#FEF3C7', svg: ARTES.fronteira },
    11: { bg: '#FECACA', svg: ARTES.restrito },
    12: { bg: '#FDE68A', svg: ARTES.planalto },
    13: { bg: '#DCFCE7', svg: ARTES.planicie },
    14: { bg: '#FEF08A', svg: ARTES.depressao },
    15: { bg: '#7DD3FC', svg: ARTES.rioLimpo },
    16: { bg: '#FDBA74', svg: ARTES.rioAssoreado },
    17: { bg: '#CBD5E1', svg: ARTES.climaChuva },
    18: { bg: '#FDE68A', svg: ARTES.climaSeca },
    19: { bg: '#E0F2FE', svg: ARTES.climaVento },
    20: { bg: '#FECACA', svg: ARTES.desmatamento }
  };

  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++) {
      const valor = faseAtual.grid[y][x];
      const celula = document.createElement('div');
      celula.className = 'celula';

      if (tiles[valor]) {
        celula.style.backgroundColor = tiles[valor].bg;
        celula.innerHTML = tiles[valor].svg;
      }

      const jaCumprido = objetivosCumpridos.some(o => o.x === x && o.y === y);
      if (jaCumprido) {
        celula.innerHTML += '<span class="badge-fotografado">✓</span>';
      }

      if (posMalu.x === x && posMalu.y === y) {
        const maluDiv = document.createElement('div');
        maluDiv.className = 'personagem-no-mapa';
        maluDiv.innerHTML = ARTES.miniMalu;
        celula.appendChild(maluDiv);

        if (animarFlash) celula.classList.add('flash-camera');
      }

      gridEl.appendChild(celula);
    }
  }
}

async function executarMissao() {
  if (executando) return;

  const codigo = javascript.javascriptGenerator.workspaceToCode(workspace);
  if (!codigo.trim()) {
    registrarErroMalu('A área de blocos está vazia! Arraste alguns blocos da esquerda antes de executar.');
    return;
  }

  resetarMapa();
  executando = true;
  const minhaExecucao = ++execucaoId;
  let passosExecutados = 0;
  document.getElementById('btn-executar').disabled = true;

  const checarTerrenoAtual = (tipo) => {
    const valor = faseAtual.grid[posMalu.y][posMalu.x];
    return MAPA_TIPOS_TERRENO[valor] === tipo;
  };

  const executarAndar = async (direcao) => {
    await new Promise(r => setTimeout(r, 360));
    if (minhaExecucao !== execucaoId) throw new Error('PARAR_EXECUCAO');
    if (++passosExecutados > 120) {
      registrarErroMalu('Muitos comandos seguidos! Revise o número de repetições nos seus loops.');
      throw new Error('PARAR_EXECUCAO');
    }

    let nx = posMalu.x;
    let ny = posMalu.y;
    if (direcao === 'NORTE') ny--;
    if (direcao === 'SUL') ny++;
    if (direcao === 'LESTE') nx++;
    if (direcao === 'OESTE') nx--;

    if (nx < 0 || nx > 4 || ny < 0 || ny > 4) {
      registrarErroMalu('Opa! Saímos dos limites do mapa. Verifique quantos passos ou repetições colocou.');
      throw new Error('PARAR_EXECUCAO');
    }

    const destino = faseAtual.grid[ny][nx];
    if (destino === 3) {
      registrarErroMalu('Cuidado! A Malu tentou entrar no rio profundo. Contorne a água azul usando outras direções.');
      throw new Error('PARAR_EXECUCAO');
    }
    if (destino === 4) {
      registrarErroMalu('Essa montanha é íngreme demais para escalar! Contorne as rochas pelo terreno plano.');
      throw new Error('PARAR_EXECUCAO');
    }
    if (destino === 11) {
      registrarErroMalu('Área de Proteção Integral! Não podemos cruzar os limites internos deste território preservado.');
      throw new Error('PARAR_EXECUCAO');
    }

    posMalu = { x: nx, y: ny };
    tocarSom('passo');
    desenharMapa();
  };

  const executarAcao = async (acaoTipo, valor) => {
    await new Promise(r => setTimeout(r, 360));
    if (minhaExecucao !== execucaoId) throw new Error('PARAR_EXECUCAO');
    if (++passosExecutados > 120) throw new Error('PARAR_EXECUCAO');

    const alvo = faseAtual.objetivos.find(o => o.x === posMalu.x && o.y === posMalu.y);
    if (!alvo) {
      registrarErroMalu('Aqui não há um ponto de coleta! Verifique a posição da Malu ou use um bloco condicional.');
      throw new Error('PARAR_EXECUCAO');
    }
    if (alvo.acao !== acaoTipo || alvo.tipo !== valor) {
      registrarErroMalu(`Quase! Você está em "${alvo.nome}", mas acionou a opção errada no bloco.`);
      throw new Error('PARAR_EXECUCAO');
    }

    if (!objetivosCumpridos.some(o => o.x === alvo.x && o.y === alvo.y)) {
      objetivosCumpridos.push(alvo);
    }
    tocarSom('foto');
    desenharMapa(true);
    atualizarStatusObjetivos();
    atualizarMaluJogo('comemorando', `Registro concluído com sucesso: ${alvo.nome}!`);
  };

  try {
    // Execução isolada e assíncrona dos blocos gerados pelo Blockly
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    const executarBlocos = new AsyncFunction('andar', 'acao', 'terrenoAtual', codigo);
    await executarBlocos(executarAndar, executarAcao, checarTerrenoAtual);

    if (minhaExecucao !== execucaoId) return;

    if (passosExecutados === 0) {
      registrarErroMalu('Nenhum bloco interno foi executado! Encaixe blocos dentro do "repetir" ou do "se".');
    } else if (objetivosCumpridos.length === faseAtual.objetivos.length) {
      tocarSom('vitoria');
      dispararConfetes();
      abrirModalVitoria();
    } else {
      registrarErroMalu('O código terminou, mas ainda faltam objetivos nesta missão!');
    }
  } catch (err) {
    if (err && err.message !== 'PARAR_EXECUCAO') {
      registrarErroMalu('Ops! Houve um erro ao ler seus blocos. Tente reorganizá-los.');
    }
  }

  if (minhaExecucao === execucaoId) finalizarExecucao();
}

function finalizarExecucao() {
  executando = false;
  const btn = document.getElementById('btn-executar');
  if (btn) btn.disabled = false;
}

function mostrarProximaDica() {
  const total = faseAtual.dicas.length;
  if (indiceDica < total) indiceDica++;

  const textoDica = faseAtual.dicas[indiceDica - 1].replace(/\n/g, '<br>');
  const tituloDica = indiceDica === total
    ? `🧭 Ajuda ${indiceDica}/${total} — Passo a passo completo:`
    : `💡 Ajuda ${indiceDica}/${total}:`;

  const caixa = document.getElementById('caixa-dica');
  caixa.innerHTML = `<strong>${tituloDica}</strong>${textoDica}`;
  caixa.classList.remove('oculto');

  const btnDica = document.getElementById('btn-dica');
  btnDica.classList.remove('pulsar-dica');
  btnDica.textContent = `💡 Ajuda / Dica (${indiceDica}/${total})`;
  atualizarMaluJogo('explicando', indiceDica === total
    ? 'Sem problemas! Siga esse passo a passo com calma que vai dar certo.'
    : 'Aqui vai uma pista para ajudar na sua investigação!');
}

function desenharRetanguloArredondado(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function obterCodigoUnicoCertificado() {
  if (!estado.codigoCertificado) {
    const ano = new Date().getFullYear();
    const aleatorio = Math.random().toString(36).substring(2, 6).toUpperCase();
    estado.codigoCertificado = `GC-${ano}-${aleatorio}`;
    salvarEstado();
  }
  return estado.codigoCertificado;
}

function gerarCertificado() {
  const W = 1400;
  const H = 980;
  const CX = W / 2;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Fundo estilo papel cartográfico claro
  const gradFundo = ctx.createLinearGradient(0, 0, W, H);
  gradFundo.addColorStop(0, '#FCFBF7');
  gradFundo.addColorStop(1, '#F3EFE4');
  ctx.fillStyle = gradFundo;
  ctx.fillRect(0, 0, W, H);

  // Curvas topográficas sutis nos cantos
  ctx.save();
  ctx.strokeStyle = 'rgba(46, 125, 50, 0.065)';
  ctx.lineWidth = 2;
  for (let i = 1; i <= 7; i++) {
    ctx.beginPath();
    ctx.arc(90, H - 70, i * 44, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(W - 90, 220, i * 38, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Rosa dos ventos em marca d'água no centro
  ctx.translate(CX, 540);
  ctx.strokeStyle = 'rgba(25, 118, 210, 0.05)';
  ctx.fillStyle = 'rgba(25, 118, 210, 0.04)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 175, 0, Math.PI * 2);
  ctx.stroke();
  for (let a = 0; a < 4; a++) {
    ctx.save();
    ctx.rotate((a * Math.PI) / 2);
    ctx.beginPath();
    ctx.moveTo(0, -195);
    ctx.lineTo(24, -24);
    ctx.lineTo(0, 0);
    ctx.lineTo(-24, -24);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Moldura dupla externa e interna
  ctx.strokeStyle = '#1B5E20';
  ctx.lineWidth = 12;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  ctx.strokeStyle = '#E67E22';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, W - 84, H - 84);

  // Faixa de cabeçalho em verde expedição
  const gradTopo = ctx.createLinearGradient(42, 42, W - 42, 195);
  gradTopo.addColorStop(0, '#1B5E20');
  gradTopo.addColorStop(1, '#2E7D32');
  ctx.fillStyle = gradTopo;
  ctx.fillRect(42, 42, W - 84, 152);

  // Filete dourado na base do cabeçalho
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(42, 194, W - 84, 6);

  // Logo "GeoCódigo" centralizado no cabeçalho
  ctx.font = '700 58px Fredoka, "Segoe UI", sans-serif';
  const wGeo = ctx.measureText('Geo').width;
  const wCod = ctx.measureText('Código').width;
  const inicioLogo = CX - (wGeo + wCod) / 2;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText('Geo', inicioLogo, 122);
  ctx.fillStyle = '#FBBF24';
  ctx.fillText('Código', inicioLogo + wGeo, 122);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#E8F5E9';
  ctx.font = '700 20px Nunito, "Segoe UI", sans-serif';
  ctx.fillText('DIPLOMA DE EXPEDIÇÃO  •  GEOGRAFIA & PROGRAMAÇÃO', CX, 166);

  // Texto introdutório
  ctx.fillStyle = '#4B5563';
  ctx.font = '700 24px Nunito, "Segoe UI", sans-serif';
  ctx.fillText('Conferido ao(à) pesquisador(a) de campo', CX, 268);

  // Nome do aluno com ajuste automático de tamanho
  const nomeAluno = estado.nome || 'Pesquisador(a)';
  let tamNome = 64;
  ctx.font = `700 ${tamNome}px Fredoka, "Segoe UI", sans-serif`;
  while (ctx.measureText(nomeAluno).width > 980 && tamNome > 36) {
    tamNome -= 4;
    ctx.font = `700 ${tamNome}px Fredoka, "Segoe UI", sans-serif`;
  }
  ctx.fillStyle = '#111827';
  ctx.fillText(nomeAluno, CX, 348);

  // Linha dourada sob o nome
  const largLinha = Math.min(540, Math.max(260, ctx.measureText(nomeAluno).width + 80));
  ctx.strokeStyle = '#E67E22';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(CX - largLinha / 2, 372);
  ctx.lineTo(CX + largLinha / 2, 372);
  ctx.stroke();

  // Descrição do conteúdo concluído (sem menção a série/ano)
  ctx.fillStyle = '#374151';
  ctx.font = '700 25px Nunito, "Segoe UI", sans-serif';
  ctx.fillText('pela conclusão com êxito de todas as 10 missões da Unidade 1:', CX, 434);
  ctx.fillStyle = '#1B5E20';
  ctx.font = '800 27px Nunito, "Segoe UI", sans-serif';
  ctx.fillText('Geografia Física, Conceitos Espaciais e Programação em Blocos.', CX, 474);

  // Pílulas de habilidades dominadas
  const habilidades = [
    'Paisagem & Espaço',
    'Orientação Cardeal',
    'Território & Região',
    'Relevo, Rios & Clima',
    'Loops & Condicionais'
  ];
  ctx.font = '700 17px Nunito, "Segoe UI", sans-serif';
  const paddingX = 20;
  const gap = 14;
  const larguras = habilidades.map(h => ctx.measureText(h).width + paddingX * 2);
  const larguraTotalPills = larguras.reduce((a, b) => a + b, 0) + gap * (habilidades.length - 1);
  let cursorX = CX - larguraTotalPills / 2;

  habilidades.forEach((hab, i) => {
    const w = larguras[i];
    desenharRetanguloArredondado(ctx, cursorX, 514, w, 38, 19);
    ctx.fillStyle = '#E8F5E9';
    ctx.fill();
    ctx.strokeStyle = '#81C784';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#1B5E20';
    ctx.textAlign = 'center';
    ctx.fillText(hab, cursorX + w / 2, 539);
    cursorX += w + gap;
  });

  // Selo de conquista com fitas no centro
  const sealY = 674;
  ctx.fillStyle = '#B45309';
  ctx.beginPath();
  ctx.moveTo(CX - 34, sealY + 34);
  ctx.lineTo(CX - 54, sealY + 108);
  ctx.lineTo(CX - 22, sealY + 92);
  ctx.lineTo(CX - 6, sealY + 110);
  ctx.lineTo(CX - 2, sealY + 42);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#D97706';
  ctx.beginPath();
  ctx.moveTo(CX + 34, sealY + 34);
  ctx.lineTo(CX + 54, sealY + 108);
  ctx.lineTo(CX + 22, sealY + 92);
  ctx.lineTo(CX + 6, sealY + 110);
  ctx.lineTo(CX + 2, sealY + 42);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.arc(CX, sealY, 64, 0, Math.PI * 2);
  ctx.fillStyle = '#F59E0B';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(CX, sealY, 54, 0, Math.PI * 2);
  ctx.fillStyle = '#FEF3C7';
  ctx.fill();
  ctx.strokeStyle = '#B45309';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#D97706';
  ctx.font = '700 28px Fredoka, sans-serif';
  ctx.fillText('★', CX, sealY - 4);
  ctx.fillStyle = '#92400E';
  ctx.font = '700 24px Fredoka, sans-serif';
  ctx.fillText('10 / 10', CX, sealY + 28);

  // Rodapé Esquerdo: Data e ID Único
  const dataHoje = new Date().toLocaleDateString('pt-BR');
  const codigoUnico = obterCodigoUnicoCertificado();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#374151';
  ctx.font = '700 20px Nunito, "Segoe UI", sans-serif';
  ctx.fillText(`Emitido em: ${dataHoje}`, 96, 828);
  ctx.fillStyle = '#1976D2';
  ctx.font = '800 19px Nunito, "Segoe UI", sans-serif';
  ctx.fillText(`ID da Expedição: ${codigoUnico}`, 96, 858);

  // Rodapé Direito: Assinatura da Malu Santos
  ctx.strokeStyle = '#9CA3AF';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1010, 814);
  ctx.lineTo(1304, 814);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#1B5E20';
  ctx.font = '700 24px Fredoka, "Segoe UI", sans-serif';
  ctx.fillText('Malu Santos', 1157, 845);
  ctx.fillStyle = '#4B5563';
  ctx.font = '700 18px Nunito, "Segoe UI", sans-serif';
  ctx.fillText('Geocientista Guia • Plataforma GeoCódigo', 1157, 872);

  // Aviso simbólico discreto na base
  ctx.fillStyle = '#6B7280';
  ctx.font = '600 15px Nunito, "Segoe UI", sans-serif';
  ctx.fillText('Certificado simbólico de conquista educacional • Sem validade oficial', CX, 916);

  const link = document.createElement('a');
  link.download = `certificado-geocodigo-${nomeAluno.toLowerCase().replace(/\s+/g, '-')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

function abrirModalVitoria() {
  document.getElementById('avatar-vitoria').innerHTML = ARTES.malu('comemorando');

  const balaoFinal = document.getElementById('balao-comemoracao-final');
  const acoesFinais = document.getElementById('acoes-finais-unidade');
  balaoFinal.classList.add('oculto');
  acoesFinais.classList.add('oculto');

  if (faseAtual.ehTutorial) {
    estado.tutorialConcluido = true;
    document.getElementById('titulo-vitoria').textContent = 'Tutorial Concluído!';
    document.getElementById('mensagem-vitoria').textContent = `Mandou bem, ${estado.nome}! Você já domina os controles e desbloqueou a trilha oficial.`;
    document.getElementById('btn-proxima-etapa').textContent = 'Ir para a Trilha de Fases 🗺️';
  } else {
    if (!estado.fasesConcluidas.includes(faseAtual.id)) {
      estado.fasesConcluidas.push(faseAtual.id);
    }
    if (estado.faseDesbloqueada <= faseAtual.id && faseAtual.id < 10) {
      estado.faseDesbloqueada = faseAtual.id + 1;
    }

    if (faseAtual.id === 10) {
      balaoFinal.classList.remove('oculto');
      acoesFinais.classList.remove('oculto');
      document.getElementById('titulo-vitoria').textContent = '🏆 Unidade 1 Concluída!';
      document.getElementById('mensagem-vitoria').textContent = `Parabéns, ${estado.nome}! Gere seu diploma único de expedição abaixo.`;
      document.getElementById('btn-proxima-etapa').textContent = 'Voltar para a Trilha Completa 🗺️';
    } else {
      document.getElementById('titulo-vitoria').textContent = `Fase ${faseAtual.id} Concluída!`;
      document.getElementById('mensagem-vitoria').textContent = `Excelente trabalho de campo, ${estado.nome}! A Fase ${faseAtual.id + 1} foi desbloqueada.`;
      document.getElementById('btn-proxima-etapa').textContent = 'Voltar para a Trilha 🗺️';
    }
  }

  salvarEstado();

  const linhaQuando = faseAtual.caderno.quando
    ? `<p><strong>Quando:</strong> ${faseAtual.caderno.quando}</p>`
    : '';

  document.getElementById('conteudo-caderno').innerHTML = `
    <p><strong>Onde:</strong> ${faseAtual.caderno.onde}</p>
    ${linhaQuando}
    <p><strong>Como:</strong> ${faseAtual.caderno.como}</p>
    <p><strong>Por quê:</strong> ${faseAtual.caderno.porque}</p>
  `;

  document.getElementById('modal-vitoria').classList.remove('oculto');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('avatar-entrada').innerHTML = ARTES.malu('explicando');
  carregarEstado();

  document.getElementById('btn-comecar').addEventListener('click', () => {
    const nome = document.getElementById('input-nome').value.trim();
    estado.nome = nome || 'Pesquisador(a)';
    salvarEstado();
    iniciarIntro();
  });

  document.getElementById('btn-continuar').addEventListener('click', () => {
    if (estado.tutorialConcluido) abrirTrilha();
    else iniciarIntro();
  });

  document.getElementById('btn-avancar-intro').addEventListener('click', () => {
    if (passoIntro < 3) {
      passoIntro++;
      atualizarIntro();
    } else {
      carregarFase(FASE_TUTORIAL);
    }
  });

  document.getElementById('btn-voltar-trilha').addEventListener('click', abrirTrilha);
  document.getElementById('btn-rever-tutorial').addEventListener('click', () => carregarFase(FASE_TUTORIAL));
  document.getElementById('btn-executar').addEventListener('click', executarMissao);
  document.getElementById('btn-reiniciar').addEventListener('click', () => {
    if (!executando) resetarMapa();
  });

  document.getElementById('btn-lixeira').addEventListener('click', () => {
    if (executando) return;
    if (workspace) {
      workspace.clear();
      tocarSom('passo');
      resetarMapa();
      atualizarMaluJogo('explicando', 'Lixeira esvaziada! Pode montar uma nova sequência de blocos do zero.');
    }
  });

  document.getElementById('btn-dica').addEventListener('click', mostrarProximaDica);
  document.getElementById('btn-gerar-certificado').addEventListener('click', gerarCertificado);
  document.getElementById('btn-certificado-sidebar').addEventListener('click', gerarCertificado);

  document.getElementById('btn-fechar-pre').addEventListener('click', fecharPreMissao);
  document.getElementById('modal-pre-missao').addEventListener('click', (e) => {
    if (e.target.id === 'modal-pre-missao') fecharPreMissao();
  });
  document.getElementById('btn-iniciar-missao').addEventListener('click', () => {
    if (faseSelecionadaPre && faseSelecionadaPre.jogavel) {
      fecharPreMissao();
      carregarFase(faseSelecionadaPre);
    }
  });

  document.getElementById('btn-proxima-etapa').addEventListener('click', () => {
    document.getElementById('modal-vitoria').classList.add('oculto');
    abrirTrilha();
  });

  window.addEventListener('resize', () => {
    if (document.getElementById('tela-trilha').classList.contains('ativa')) {
      desenharCaminhoTrilha();
    }
    if (workspace && document.getElementById('tela-jogo').classList.contains('ativa')) {
      Blockly.svgResize(workspace);
    }
  });
});