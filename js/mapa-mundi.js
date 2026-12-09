// ============================================================
// MAPA-MÚNDI CARTOGRÁFICO REAL + DIRETOR DE FENÔMENOS NATURAIS
// Usa D3.js (Projeção Natural Earth) + Natural Earth 110m TopoJSON
// ============================================================

(function () {
  const LARGURA = 1440;
  const ALTURA = 820;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  let projection = null;
  let camadaFenomenos = null;
  let fenomenosAtivos = new Map(); // id -> regiao
  let diretorIniciado = false;

  function criarSVG(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    return el;
  }

  function coordsParaPath(coords, fechar = false) {
    if (!projection || !coords.length) return '';
    const pontos = coords.map(c => projection(c)).filter(Boolean);
    if (!pontos.length) return '';
    let d = `M ${pontos[0][0].toFixed(1)} ${pontos[0][1].toFixed(1)}`;
    for (let i = 1; i < pontos.length; i++) {
      d += ` L ${pontos[i][0].toFixed(1)} ${pontos[i][1].toFixed(1)}`;
    }
    return fechar ? d + ' Z' : d;
  }

  function adicionarBiomaElipse(grupo, lon, lat, rx, ry, cor, rotacao = 0, opacidade = 0.85) {
    const p = projection([lon, lat]);
    if (!p) return;
    const el = criarSVG('ellipse', {
      cx: p[0].toFixed(1),
      cy: p[1].toFixed(1),
      rx,
      ry,
      fill: cor,
      opacity: opacidade,
      transform: rotacao ? `rotate(${rotacao} ${p[0].toFixed(1)} ${p[1].toFixed(1)})` : ''
    });
    grupo.appendChild(el);
  }

  function adicionarCordilheira(grupo, coords) {
    coords.forEach(([lon, lat]) => {
      const p = projection([lon, lat]);
      if (!p) return;
      const [x, y] = p;
      const g = criarSVG('g', { opacity: '0.78' });
      g.appendChild(criarSVG('polygon', {
        points: `${x},${y - 8} ${x - 7},${y + 4} ${x + 7},${y + 4}`,
        fill: '#8D6E63'
      }));
      g.appendChild(criarSVG('polygon', {
        points: `${x},${y - 8} ${x - 3},${y - 2} ${x + 3},${y - 2}`,
        fill: '#FFFFFF'
      }));
      grupo.appendChild(g);
    });
  }

  async function construirMapaMundi() {
    const container = document.getElementById('mapa-mundi-bg');
    if (!container || typeof d3 === 'undefined' || typeof topojson === 'undefined') return;

    const svg = criarSVG('svg', {
      viewBox: `0 0 ${LARGURA} ${ALTURA}`,
      preserveAspectRatio: 'xMidYMid slice'
    });

    const defs = criarSVG('defs');
    defs.innerHTML = `
      <linearGradient id="gradOceano" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#CBE9F8"/>
        <stop offset="50%" stop-color="#DDF2FC"/>
        <stop offset="100%" stop-color="#C4E5F5"/>
      </linearGradient>
      <linearGradient id="gradAurora" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#34D399" stop-opacity="0"/>
        <stop offset="30%" stop-color="#10B981" stop-opacity="0.85"/>
        <stop offset="70%" stop-color="#8B5CF6" stop-opacity="0.8"/>
        <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
      </linearGradient>
      <filter id="blurBioma" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="11"/>
      </filter>
      <filter id="brilhoSuave" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    `;
    svg.appendChild(defs);

    // 1. Fundo Oceânico
    svg.appendChild(criarSVG('rect', { width: LARGURA, height: ALTURA, fill: 'url(#gradOceano)' }));

    // Projeção Natural Earth
    projection = d3.geoNaturalEarth1()
      .scale(262)
      .translate([LARGURA / 2, ALTURA / 2 + 18]);

    const pathGen = d3.geoPath().projection(projection);

    // 2. Grade geográfica (Meridianos, Paralelos, Equador, Trópicos e Polares)
    const grupoGrade = criarSVG('g', { fill: 'none' });
    const graticule = d3.geoGraticule().step([30, 30]);
    grupoGrade.appendChild(criarSVG('path', {
      d: pathGen(graticule()),
      stroke: '#8CC5E3',
      'stroke-width': '0.8',
      opacity: '0.32'
    }));

    [
      { lat: 0, cor: '#E67E22', dash: '6 6', op: '0.32' },
      { lat: 23.5, cor: '#F59E0B', dash: '4 6', op: '0.24' },
      { lat: -23.5, cor: '#F59E0B', dash: '4 6', op: '0.24' },
      { lat: 66.5, cor: '#3B82F6', dash: '4 6', op: '0.28' },
      { lat: -66.5, cor: '#3B82F6', dash: '4 6', op: '0.28' }
    ].forEach(linha => {
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 10) pts.push([lon, linha.lat]);
      grupoGrade.appendChild(criarSVG('path', {
        d: coordsParaPath(pts),
        stroke: linha.cor,
        'stroke-width': '1.2',
        'stroke-dasharray': linha.dash,
        opacity: linha.op
      }));
    });
    svg.appendChild(grupoGrade);

    container.innerHTML = '';
    container.appendChild(svg);

    try {
      const resposta = await fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/land-110m.json');
      const world = await resposta.json();
      const landGeo = topojson.feature(world, world.objects.land);
      const landPathD = pathGen(landGeo);

      const clipTerra = criarSVG('clipPath', { id: 'clip-terra' });
      clipTerra.appendChild(criarSVG('path', { d: landPathD }));
      defs.appendChild(clipTerra);

      // Sombra sutil sob os continentes
      svg.appendChild(criarSVG('path', {
        d: landPathD,
        fill: '#90C4DE',
        transform: 'translate(2, 4)',
        opacity: '0.45'
      }));

      // 3. CAMADA DE BIOMAS RECORTADA NOS CONTINENTES REAIS
      const grupoContinentes = criarSVG('g', { 'clip-path': 'url(#clip-terra)' });

      // Base: Verde Temperado
      grupoContinentes.appendChild(criarSVG('rect', {
        width: LARGURA,
        height: ALTURA,
        fill: '#A9D685'
      }));

      const grupoBiomas = criarSVG('g', { filter: 'url(#blurBioma)' });

      // --- ZONAS ÁRTICAS E ANTÁRTICAS ---
      adicionarBiomaElipse(grupoBiomas, -148, 66, 90, 42, '#F1F5F9', 0, 0.95);  // Alasca
      adicionarBiomaElipse(grupoBiomas, -95, 70, 150, 52, '#EEF4F8', 0, 0.95);  // Norte do Canadá
      adicionarBiomaElipse(grupoBiomas, -42, 73, 95, 58, '#FFFFFF', -8, 0.98);  // Groenlândia
      adicionarBiomaElipse(grupoBiomas, 16, 68, 85, 36, '#EEF4F8', 10, 0.92);   // Escandinávia / Ártico Europeu
      adicionarBiomaElipse(grupoBiomas, 105, 69, 250, 52, '#EDF3F7', 0, 0.95);  // Sibéria Ártica
      adicionarBiomaElipse(grupoBiomas, 0, -80, 620, 95, '#FFFFFF', 0, 0.98);   // Antártida

      // --- DESERTOS E ZONAS ÁRIDAS ---
      adicionarBiomaElipse(grupoBiomas, -110, 31, 46, 26, '#E8C882', 18, 0.92); // Sonora / Mojave
      adicionarBiomaElipse(grupoBiomas, -70, -23, 14, 34, '#E2BE78', 8, 0.85);  // Atacama
      adicionarBiomaElipse(grupoBiomas, 10, 23, 138, 48, '#ECD08C', -4, 0.96);  // Saara
      adicionarBiomaElipse(grupoBiomas, 46, 23, 52, 34, '#E8C67E', 15, 0.94);   // Arábia
      adicionarBiomaElipse(grupoBiomas, 65, 42, 55, 24, '#DFC386', 0, 0.85);    // Ásia Central
      adicionarBiomaElipse(grupoBiomas, 102, 42, 60, 24, '#E4C580', -6, 0.9);   // Gobi
      adicionarBiomaElipse(grupoBiomas, 132, -25, 66, 36, '#E6B778', 4, 0.92);  // Outback Australiano
      adicionarBiomaElipse(grupoBiomas, 21, -24, 34, 24, '#E2C382', 0, 0.82);   // Kalahari

      // --- MEDITERRÂNEO / SAVANA / CERRADO ---
      adicionarBiomaElipse(grupoBiomas, 10, 41, 88, 22, '#C8D97B', -4, 0.85);   // Europa Mediterrânea
      adicionarBiomaElipse(grupoBiomas, -48, -15, 42, 32, '#BCD67A', 10, 0.8);  // Cerrado
      adicionarBiomaElipse(grupoBiomas, 20, 9, 110, 22, '#C9D67A', 0, 0.82);    // Sahel / Savana

      // --- FLORESTAS TROPICAIS E EQUATORIAIS ---
      adicionarBiomaElipse(grupoBiomas, -62, -4, 78, 44, '#43A047', -10, 0.95); // Amazônia
      adicionarBiomaElipse(grupoBiomas, -84, 12, 34, 20, '#4CAF50', 28, 0.92);  // América Central
      adicionarBiomaElipse(grupoBiomas, -81, 26, 20, 14, '#52B756', 0, 0.9);    // Flórida Tropical
      adicionarBiomaElipse(grupoBiomas, 20, -1, 56, 32, '#43A047', 0, 0.92);    // Bacia do Congo
      adicionarBiomaElipse(grupoBiomas, 112, 2, 105, 46, '#43A047', 12, 0.92);  // Sudeste Asiático
      adicionarBiomaElipse(grupoBiomas, 78, 13, 28, 26, '#57B85B', 0, 0.85);    // Sul da Índia

      grupoContinentes.appendChild(grupoBiomas);

      // 4. RIOS PRINCIPAIS (Amazonas, Congo, Nilo e Mississippi)
      const grupoRios = criarSVG('g', {
        fill: 'none',
        stroke: '#38BDF8',
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      });

      // Rio Amazonas + afluentes
      const rioAmazonas = [[-74, -4.5], [-70, -4.2], [-65, -3.5], [-60, -3.1], [-55, -2.3], [-50, -0.5]];
      const rioNegro = [[-67, 1.5], [-64, -0.5], [-60, -3.1]];
      const rioMadeira = [[-65, -10], [-62, -7], [-59, -3.3]];

      // Rio Congo (arco equatorial da África Central até o Atlântico)
      const rioCongo = [[27.2, -10.5], [26.2, -5.5], [25.2, 0.5], [22.5, 2.1], [19.0, 1.4], [16.8, -1.8], [15.3, -4.3], [12.3, -6.0]];
      const rioKasai = [[21.5, -7.5], [19.0, -4.5], [16.2, -3.2]];

      // Rio Nilo
      const rioNilo = [[32.5, 0], [31.5, 8], [32.5, 15.6], [33, 21], [32.6, 26], [31.2, 31.3]];

      // Rio Mississippi
      const rioMississippi = [[-94, 46], [-91, 41], [-90, 35], [-90.1, 29.8]];

      grupoRios.appendChild(criarSVG('path', { d: coordsParaPath(rioAmazonas), 'stroke-width': '3.4' }));
      grupoRios.appendChild(criarSVG('path', { d: coordsParaPath(rioNegro), 'stroke-width': '1.8' }));
      grupoRios.appendChild(criarSVG('path', { d: coordsParaPath(rioMadeira), 'stroke-width': '1.8' }));
      grupoRios.appendChild(criarSVG('path', { d: coordsParaPath(rioCongo), 'stroke-width': '3.0' }));
      grupoRios.appendChild(criarSVG('path', { d: coordsParaPath(rioKasai), 'stroke-width': '1.6' }));
      grupoRios.appendChild(criarSVG('path', { d: coordsParaPath(rioNilo), 'stroke-width': '2.4' }));
      grupoRios.appendChild(criarSVG('path', { d: coordsParaPath(rioMississippi), 'stroke-width': '2.0' }));
      grupoContinentes.appendChild(grupoRios);

      // 5. CORDILHEIRAS (Andes, Rochosas e Himalaia)
      const grupoMontanhas = criarSVG('g');
      adicionarCordilheira(grupoMontanhas, [[-76, -5], [-72, -14], [-69, -24], [-70, -35], [-72, -45]]);
      adicionarCordilheira(grupoMontanhas, [[-116, 52], [-112, 46], [-107, 40], [-105, 35]]);
      adicionarCordilheira(grupoMontanhas, [[76, 33], [82, 29], [87, 28], [93, 28]]);
      grupoContinentes.appendChild(grupoMontanhas);

      svg.appendChild(grupoContinentes);

      // Contorno nítido dos continentes
      svg.appendChild(criarSVG('path', {
        d: landPathD,
        fill: 'none',
        stroke: '#6FA374',
        'stroke-width': '1.35',
        'stroke-linejoin': 'round'
      }));

      // 6. CIDADES DESTACADAS (Américas, Europa, África, Ásia e Oceania)
      const grupoCidades = criarSVG('g');
      const cidades = [
        // Américas
        { nome: 'Manaus', lon: -60.0, lat: -3.1, cor: '#2E7D32' },
        { nome: 'São Paulo', lon: -46.6, lat: -23.5, cor: '#E67E22' },
        { nome: 'Nova York', lon: -74.0, lat: 40.7, cor: '#1976D2' },
        // Europa
        { nome: 'Lisboa', lon: -9.1, lat: 38.7, cor: '#16A34A' },
        // África
        { nome: 'Cairo', lon: 31.2, lat: 30.0, cor: '#D97706' },
        { nome: 'Lagos', lon: 3.4, lat: 6.5, cor: '#EA580C' },
        { nome: 'Nairóbi', lon: 36.8, lat: -1.3, cor: '#059669' },
        { nome: 'Cidade do Cabo', lon: 18.4, lat: -33.9, cor: '#0284C7' },
        // Ásia
        { nome: 'Mumbai', lon: 72.8, lat: 19.1, cor: '#E11D48' },
        { nome: 'Pequim', lon: 116.4, lat: 39.9, cor: '#DC2626' },
        { nome: 'Singapura', lon: 103.8, lat: 1.3, cor: '#0D9488' },
        { nome: 'Tóquio', lon: 139.7, lat: 35.7, cor: '#DB2777' },
        // Oceania
        { nome: 'Sydney', lon: 151.2, lat: -33.9, cor: '#7C3AED' }
      ];

      cidades.forEach((c, idx) => {
        const p = projection([c.lon, c.lat]);
        if (!p) return;
        const g = criarSVG('g', {
          class: 'cidade-pin',
          transform: `translate(${p[0].toFixed(1)}, ${p[1].toFixed(1)})`
        });

        g.appendChild(criarSVG('circle', {
          class: 'pulso-cidade',
          r: '6.5',
          fill: 'none',
          stroke: c.cor,
          'stroke-width': '2.2',
          style: `animation-delay: ${(idx * 0.38).toFixed(2)}s`
        }));
        g.appendChild(criarSVG('circle', {
          class: 'pulso-cidade',
          r: '6.5',
          fill: 'none',
          stroke: c.cor,
          'stroke-width': '1.4',
          style: `animation-delay: ${(idx * 0.38 + 1.4).toFixed(2)}s`
        }));
        g.appendChild(criarSVG('circle', {
          r: '4.4',
          fill: c.cor,
          stroke: '#FFFFFF',
          'stroke-width': '1.8'
        }));

        const larguraTag = c.nome.length * 6.0 + 13;
        g.appendChild(criarSVG('rect', {
          x: (-larguraTag / 2).toFixed(1),
          y: '7',
          width: larguraTag.toFixed(1),
          height: '16',
          rx: '8',
          fill: 'rgba(255, 255, 255, 0.88)'
        }));
        const texto = criarSVG('text', {
          x: '0',
          y: '18',
          'text-anchor': 'middle',
          'font-size': '9.2',
          'font-weight': '800',
          fill: '#1F2937',
          'font-family': 'Nunito, sans-serif'
        });
        texto.textContent = c.nome;
        g.appendChild(texto);

        grupoCidades.appendChild(g);
      });
      svg.appendChild(grupoCidades);

      // 7. CAMADA DINÂMICA DE FENÔMENOS GEOGRÁFICOS
      camadaFenomenos = criarSVG('g', { id: 'camada-fenomenos' });
      svg.appendChild(camadaFenomenos);

      iniciarDiretorDeFenomenos();
    } catch (erro) {
      console.warn('Não foi possível carregar o contorno TopoJSON do mapa-múndi:', erro);
    }
  }

  function criarEtiquetaFenomeno(x, y, texto) {
    const g = criarSVG('g', { transform: `translate(${x.toFixed(1)}, ${y.toFixed(1)})` });
    const w = texto.length * 5.7 + 18;
    g.appendChild(criarSVG('rect', {
      x: (-w / 2).toFixed(1),
      y: '0',
      width: w.toFixed(1),
      height: '20',
      rx: '10',
      fill: 'rgba(15, 23, 42, 0.80)'
    }));
    const t = criarSVG('text', {
      x: '0',
      y: '13.5',
      'text-anchor': 'middle',
      'font-size': '9.8',
      'font-weight': '800',
      fill: '#FFFFFF',
      'font-family': 'Nunito, sans-serif'
    });
    t.textContent = texto;
    g.appendChild(t);
    return g;
  }

  function agendarRemocao(id, elemento, duracaoMs) {
    setTimeout(() => {
      elemento.classList.add('fenomeno-saindo');
      setTimeout(() => {
        if (elemento.parentNode) elemento.parentNode.removeChild(elemento);
        fenomenosAtivos.delete(id);
      }, 900);
    }, duracaoMs);
  }

  // ============================================================
  // CATÁLOGO DE FENÔMENOS GEOGRÁFICOS
  // ============================================================

  // 1. RIOS VOADORES (Alísios levando umidade da Amazônia para o Sudeste)
  function criarRiosVoadores(id) {
    const g = criarSVG('g', { class: 'fenomeno-item' });
    const correntes = [
      [[-46, 2], [-60, -3], [-64, -14], [-47, -23]],
      [[-49, 0], [-63, -5], [-61, -16], [-45, -22]]
    ];

    correntes.forEach((coords, i) => {
      const p0 = projection(coords[0]);
      const p1 = projection(coords[1]);
      const p2 = projection(coords[2]);
      const p3 = projection(coords[3]);
      if (!p0 || !p3) return;

      const d = `M ${p0[0]} ${p0[1]} C ${p1[0]} ${p1[1]}, ${p2[0]} ${p2[1]}, ${p3[0]} ${p3[1]}`;
      g.appendChild(criarSVG('path', {
        d,
        fill: 'none',
        stroke: '#0284C7',
        'stroke-width': i === 0 ? '3.8' : '2.4',
        'stroke-dasharray': '10 8',
        'stroke-linecap': 'round',
        opacity: '0.82',
        class: 'rio-voador',
        style: `animation-delay: ${i * 0.4}s`
      }));

      for (let k = 0; k < 4; k++) {
        const gota = criarSVG('circle', {
          r: '3.2',
          fill: '#38BDF8',
          filter: 'url(#brilhoSuave)'
        });
        gota.appendChild(criarSVG('animateMotion', {
          dur: `${4.2 + i * 0.5}s`,
          begin: `${k * 1.0}s`,
          repeatCount: 'indefinite',
          path: d
        }));
        g.appendChild(gota);
      }
    });

    const pTag = projection([-56, -13]);
    if (pTag) g.appendChild(criarEtiquetaFenomeno(pTag[0], pTag[1] - 12, '☁️ Rios Voadores (Amazônia → Sudeste)'));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 11500);
  }

  // 2. POEIRA DO SAARA FERTILIZANDO A AMAZÔNIA
  function criarSaaraAmazonia(id) {
    const g = criarSVG('g', { class: 'fenomeno-item' });
    const rotas = [
      [[14, 18], [-8, 15], [-32, 9], [-58, -2]],
      [[18, 21], [-5, 18], [-28, 11], [-54, -4]]
    ];

    rotas.forEach((coords, i) => {
      const p0 = projection(coords[0]);
      const p1 = projection(coords[1]);
      const p2 = projection(coords[2]);
      const p3 = projection(coords[3]);
      if (!p0 || !p3) return;

      const d = `M ${p0[0]} ${p0[1]} C ${p1[0]} ${p1[1]}, ${p2[0]} ${p2[1]}, ${p3[0]} ${p3[1]}`;
      g.appendChild(criarSVG('path', {
        d,
        fill: 'none',
        stroke: '#F59E0B',
        'stroke-width': i === 0 ? '3.5' : '2.2',
        'stroke-dasharray': '12 10',
        'stroke-linecap': 'round',
        opacity: '0.78',
        class: 'vento-saara',
        style: `animation-delay: ${i * 0.35}s`
      }));

      for (let k = 0; k < 4; k++) {
        const part = criarSVG('circle', {
          r: '3',
          fill: '#FBBF24',
          filter: 'url(#brilhoSuave)'
        });
        part.appendChild(criarSVG('animateMotion', {
          dur: `${4.6 + i * 0.6}s`,
          begin: `${k * 1.1}s`,
          repeatCount: 'indefinite',
          path: d
        }));
        g.appendChild(part);
      }
    });

    const meio = projection([-20, 12]);
    if (meio) g.appendChild(criarEtiquetaFenomeno(meio[0], meio[1] - 28, '🌬️ Nutrientes: Saara → Amazônia'));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 11500);
  }

  // 3. TORNADO
  function criarTornado(id) {
    const p = projection([-98, 37]);
    if (!p) return;
    const g = criarSVG('g', { class: 'fenomeno-item', transform: `translate(${p[0]}, ${p[1]})` });

    const funil = criarSVG('g', { class: 'anim-tornado' });
    funil.innerHTML = `
      <ellipse cx="0" cy="-24" rx="22" ry="7" fill="#64748B" opacity="0.85"/>
      <ellipse cx="-2" cy="-16" rx="16" ry="5" fill="#94A3B8" opacity="0.85"/>
      <ellipse cx="2" cy="-9" rx="11" ry="4" fill="#64748B" opacity="0.9"/>
      <ellipse cx="-1" cy="-2" rx="7" ry="3" fill="#475569" opacity="0.9"/>
      <ellipse cx="0" cy="4" rx="4" ry="2" fill="#334155"/>
    `;
    g.appendChild(funil);
    g.appendChild(criarEtiquetaFenomeno(0, 12, '🌪️ Tornado (EUA)'));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 9000);
  }

  // 4. TUFÃO OU FURACÃO
  function criarCiclone(id, lon, lat, nome) {
    const p = projection([lon, lat]);
    if (!p) return;
    const g = criarSVG('g', { class: 'fenomeno-item', transform: `translate(${p[0]}, ${p[1]})` });

    const espiral = criarSVG('g', { class: 'anim-ciclone' });
    espiral.innerHTML = `
      <circle r="24" fill="rgba(255,255,255,0.45)"/>
      <path d="M0,-22 C16,-22 24,-8 18,6 C13,18 -4,24 -16,16" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
      <path d="M0,22 C-16,22 -24,8 -18,-6 C-13,-18 4,-24 16,-16" fill="none" stroke="#E0F2FE" stroke-width="4.5" stroke-linecap="round"/>
      <circle r="5" fill="#0284C7" stroke="#FFFFFF" stroke-width="2"/>
    `;
    g.appendChild(espiral);
    g.appendChild(criarEtiquetaFenomeno(0, 28, nome));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 9500);
  }

  // 5. VULCÃO EM ERUPÇÃO
  function criarVulcao(id, lon, lat, nome) {
    const p = projection([lon, lat]);
    if (!p) return;
    const g = criarSVG('g', { class: 'fenomeno-item', transform: `translate(${p[0]}, ${p[1]})` });

    g.innerHTML = `
      <circle class="fumaca-vulcao f1" cx="0" cy="-16" r="7" fill="#64748B"/>
      <circle class="fumaca-vulcao f2" cx="-5" cy="-22" r="9" fill="#94A3B8"/>
      <circle class="fumaca-vulcao f3" cx="6" cy="-20" r="8" fill="#475569"/>
      <polygon points="0,-16 -16,8 16,8" fill="#5D4037"/>
      <path d="M-4,-11 L0,-16 L4,-11 L2,-3 L-2,-5 Z" fill="#EF4444" class="lava-pulso"/>
      <circle class="faisca-vulcao s1" cx="-3" cy="-16" r="2.5" fill="#F97316"/>
      <circle class="faisca-vulcao s2" cx="4" cy="-17" r="2.2" fill="#FACC15"/>
    `;
    g.appendChild(criarEtiquetaFenomeno(0, 14, nome));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 9000);
  }

  // 6. NEVASCA
  function criarNevasca(id, lon, lat, nome) {
    const p = projection([lon, lat]);
    if (!p) return;
    const g = criarSVG('g', { class: 'fenomeno-item', transform: `translate(${p[0]}, ${p[1]})` });

    g.innerHTML = `
      <g fill="#E0F2FE" stroke="#93C5FD" stroke-width="1.5">
        <circle cx="-12" cy="-14" r="11"/>
        <circle cx="2" cy="-18" r="13"/>
        <circle cx="15" cy="-13" r="10"/>
      </g>
      <text class="floco-neve n1" x="-14" y="4" font-size="11">❄️</text>
      <text class="floco-neve n2" x="0" y="8" font-size="10">❄️</text>
      <text class="floco-neve n3" x="12" y="3" font-size="11">❄️</text>
    `;
    g.appendChild(criarEtiquetaFenomeno(0, 18, nome));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 8500);
  }

  // 7. CHUVAS TROPICAIS / MONÇÕES
  function criarChuva(id, lon, lat, nome) {
    const p = projection([lon, lat]);
    if (!p) return;
    const g = criarSVG('g', { class: 'fenomeno-item', transform: `translate(${p[0]}, ${p[1]})` });

    g.innerHTML = `
      <g fill="#64748B">
        <circle cx="-12" cy="-14" r="11"/>
        <circle cx="2" cy="-19" r="14"/>
        <circle cx="16" cy="-13" r="10"/>
      </g>
      <line class="gota-chuva g1" x1="-10" y1="-2" x2="-13" y2="10" stroke="#0284C7" stroke-width="2.4" stroke-linecap="round"/>
      <line class="gota-chuva g2" x1="0" y1="-2" x2="-3" y2="10" stroke="#0284C7" stroke-width="2.4" stroke-linecap="round"/>
      <line class="gota-chuva g3" x1="10" y1="-2" x2="7" y2="10" stroke="#0284C7" stroke-width="2.4" stroke-linecap="round"/>
    `;
    g.appendChild(criarEtiquetaFenomeno(0, 18, nome));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 8500);
  }

  // 8. AURORA BOREAL (Ártico / Escandinávia)
  function criarAurora(id, lon, lat, nome) {
    const p = projection([lon, lat]);
    if (!p) return;
    const g = criarSVG('g', { class: 'fenomeno-item', transform: `translate(${p[0]}, ${p[1]})` });

    g.innerHTML = `
      <path class="aurora-onda" d="M-44,-4 Q-20,-24 0,-8 T44,-14" fill="none" stroke="url(#gradAurora)" stroke-width="11" stroke-linecap="round"/>
      <path class="aurora-onda" d="M-36,4 Q-12,-14 10,2 T42,-4" fill="none" stroke="url(#gradAurora)" stroke-width="7" stroke-linecap="round" style="animation-delay:0.8s"/>
    `;
    g.appendChild(criarEtiquetaFenomeno(0, 14, nome));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 9500);
  }

  // 9. ATIVIDADE SÍSMICA (Círculo de Fogo - Andes)
  function criarSismo(id, lon, lat, nome) {
    const p = projection([lon, lat]);
    if (!p) return;
    const g = criarSVG('g', { class: 'fenomeno-item', transform: `translate(${p[0]}, ${p[1]})` });

    g.innerHTML = `
      <circle class="onda-sismica" r="8" fill="none" stroke="#DC2626" stroke-width="3"/>
      <circle class="onda-sismica" r="8" fill="none" stroke="#F97316" stroke-width="2.2" style="animation-delay:0.7s"/>
      <circle r="4.5" fill="#DC2626"/>
    `;
    g.appendChild(criarEtiquetaFenomeno(0, 18, nome));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 8000);
  }

  // 10. TEMPESTADE DE AREIA / ONDA DE CALOR
  function criarTempestadeAreia(id, lon, lat, nome) {
    const p = projection([lon, lat]);
    if (!p) return;
    const g = criarSVG('g', { class: 'fenomeno-item', transform: `translate(${p[0]}, ${p[1]})` });

    g.innerHTML = `
      <g class="poeira-giro">
        <path d="M-24,-6 Q-4,-16 18,-6" fill="none" stroke="#D97706" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
        <path d="M-18,4 Q4,-6 24,4" fill="none" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round" opacity="0.85"/>
        <circle cx="-8" cy="-12" r="3" fill="#FBBF24"/>
        <circle cx="14" cy="-2" r="2.5" fill="#D97706"/>
      </g>
    `;
    g.appendChild(criarEtiquetaFenomeno(0, 14, nome));

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, 8500);
  }

  // 11. AVIÃO VOANDO EM ROTA CURVA INDIVIDUAL
  function criarAviao(id, origem, destino) {
    const p1 = projection(origem);
    const p2 = projection(destino);
    if (!p1 || !p2) return;

    const g = criarSVG('g', { class: 'fenomeno-item' });
    const mx = (p1[0] + p2[0]) / 2;
    const my = (p1[1] + p2[1]) / 2 - 55;
    const d = `M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;

    g.appendChild(criarSVG('path', {
      d,
      fill: 'none',
      stroke: '#FFFFFF',
      'stroke-width': '1.8',
      'stroke-dasharray': '5 6',
      opacity: '0.68'
    }));

    const aviao = criarSVG('g');
    aviao.innerHTML = `
      <path d="M10,0 L-6,-7 L-3,0 L-6,7 Z" fill="#1E293B" stroke="#FFFFFF" stroke-width="1.2"/>
      <line x1="-1" y1="-9" x2="1" y2="9" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round"/>
    `;

    const duracao = 9.5;
    aviao.appendChild(criarSVG('animateMotion', {
      dur: `${duracao}s`,
      rotate: 'auto',
      fill: 'freeze',
      path: d
    }));
    g.appendChild(aviao);

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, duracao * 1000);
  }

  // 12. NAVIO CIRCULANDO PELOS OCEANOS
  function criarNavio(id, origem, destino, corCasco) {
    const p1 = projection(origem);
    const p2 = projection(destino);
    if (!p1 || !p2) return;

    const g = criarSVG('g', { class: 'fenomeno-item' });
    const mx = (p1[0] + p2[0]) / 2;
    const my = (p1[1] + p2[1]) / 2 + 22;
    const d = `M ${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;

    const navio = criarSVG('g');
    navio.innerHTML = `
      <g class="barco-balanco">
        <path d="M-13,4 L13,4 L9,11 L-9,11 Z" fill="${corCasco}"/>
        <line x1="0" y1="4" x2="0" y2="-12" stroke="#5D4037" stroke-width="2"/>
        <polygon points="0,-11 11,1 0,1" fill="#FFFFFF"/>
        <polygon points="-2,-8 -9,1 -2,1" fill="#FEF3C7"/>
      </g>
    `;

    const duracao = 13.5;
    navio.appendChild(criarSVG('animateMotion', {
      dur: `${duracao}s`,
      fill: 'freeze',
      path: d
    }));
    g.appendChild(navio);

    camadaFenomenos.appendChild(g);
    agendarRemocao(id, g, duracao * 1000);
  }

  // ============================================================
  // DIRETOR ALEATÓRIO ESPAÇADO (Nunca repete a mesma região junta)
  // ============================================================
  const CATALOGO_EVENTOS = [
    // Fenômenos Climáticos e Geológicos
    { id: 'rios_voadores', regiao: 'america_sul', fn: () => criarRiosVoadores('rios_voadores') },
    { id: 'saara_amazonia', regiao: 'atlantico_central', fn: () => criarSaaraAmazonia('saara_amazonia') },
    { id: 'chuva_amazonia', regiao: 'america_sul', fn: () => criarChuva('chuva_amazonia', -64, -4, '🌧️ Chuva Amazônica') },
    { id: 'sismo_andes', regiao: 'andes', fn: () => criarSismo('sismo_andes', -71, -30, '🌋 Atividade Sísmica (Andes)') },
    { id: 'tornado_eua', regiao: 'america_norte', fn: () => criarTornado('tornado_eua') },
    { id: 'furacao_caribe', regiao: 'caribe', fn: () => criarCiclone('furacao_caribe', -74, 21, '🌀 Furacão (Caribe)') },
    { id: 'nevasca_canada', regiao: 'artico_oeste', fn: () => criarNevasca('nevasca_canada', -110, 64, '❄️ Nevasca (Ártico)') },
    { id: 'aurora_europa', regiao: 'europa_norte', fn: () => criarAurora('aurora_europa', 16, 68, '🌌 Aurora Boreal') },
    { id: 'nevasca_europa', regiao: 'europa_norte', fn: () => criarNevasca('nevasca_europa', 20, 64, '❄️ Nevasca (Escandinávia)') },
    { id: 'tempestade_saara', regiao: 'africa_norte', fn: () => criarTempestadeAreia('tempestade_saara', 12, 23, '🏜️ Tempestade de Areia (Saara)') },
    { id: 'chuva_congo', regiao: 'africa_central', fn: () => criarChuva('chuva_congo', 21, -1, '🌧️ Chuvas no Congo') },
    { id: 'moncao_india', regiao: 'asia_sul', fn: () => criarChuva('moncao_india', 78, 19, '🌧️ Monções (Índia)') },
    { id: 'nevasca_siberia', regiao: 'asia_norte', fn: () => criarNevasca('nevasca_siberia', 102, 65, '❄️ Nevasca (Sibéria)') },
    { id: 'vulcao_indonesia', regiao: 'sudeste_asia', fn: () => criarVulcao('vulcao_indonesia', 112, -7.5, '🌋 Vulcão (Indonésia)') },
    { id: 'vulcao_japao', regiao: 'leste_asia', fn: () => criarVulcao('vulcao_japao', 138.7, 35.3, '🌋 Vulcão (Japão)') },
    { id: 'tufao_asia', regiao: 'pacifico_oeste', fn: () => criarCiclone('tufao_asia', 131, 22, '🌀 Tufão (Pacífico)') },
    { id: 'calor_australia', regiao: 'oceania', fn: () => criarTempestadeAreia('calor_australia', 133, -24, '☀️ Onda de Calor (Outback)') },

    // Aviões intercontinentais (espalhados)
    { id: 'aviao_sp_lisboa', regiao: 'voo_atlantico', fn: () => criarAviao('aviao_sp_lisboa', [-46.6, -23.5], [-9.1, 38.7]) },
    { id: 'aviao_ny_lisboa', regiao: 'voo_atlantico', fn: () => criarAviao('aviao_ny_lisboa', [-74.0, 40.7], [-9.1, 38.7]) },
    { id: 'aviao_sp_cabo', regiao: 'voo_sul', fn: () => criarAviao('aviao_sp_cabo', [-46.6, -23.5], [18.4, -33.9]) },
    { id: 'aviao_lagos_mumbai', regiao: 'voo_indico', fn: () => criarAviao('aviao_lagos_mumbai', [3.4, 6.5], [72.8, 19.1]) },
    { id: 'aviao_cairo_pequim', regiao: 'voo_asia', fn: () => criarAviao('aviao_cairo_pequim', [31.2, 30.0], [116.4, 39.9]) },
    { id: 'aviao_singapura_sydney', regiao: 'voo_oceania', fn: () => criarAviao('aviao_singapura_sydney', [103.8, 1.3], [151.2, -33.9]) },
    { id: 'aviao_toquio_sydney', regiao: 'voo_oceania', fn: () => criarAviao('aviao_toquio_sydney', [139.7, 35.7], [151.2, -33.9]) },

    // Navios circulando pelos oceanos
    { id: 'navio_atlantico_n', regiao: 'mar_atlantico_n', fn: () => criarNavio('navio_atlantico_n', [-64, 35], [-16, 37], '#C0392B') },
    { id: 'navio_atlantico_s', regiao: 'mar_atlantico_s', fn: () => criarNavio('navio_atlantico_s', [-36, -24], [12, -32], '#E67E22') },
    { id: 'navio_indico_n', regiao: 'mar_indico', fn: () => criarNavio('navio_indico_n', [54, 12], [96, 4], '#1976D2') },
    { id: 'navio_indico_s', regiao: 'mar_indico', fn: () => criarNavio('navio_indico_s', [38, -28], [108, -26], '#0D9488') },
    { id: 'navio_pacifico', regiao: 'mar_pacifico', fn: () => criarNavio('navio_pacifico', [145, 24], [164, -18], '#7C3AED') }
  ];

  function sortearProximoEvento() {
    const telaTrilha = document.getElementById('tela-trilha');
    if (telaTrilha && telaTrilha.classList.contains('ativa') && camadaFenomenos) {
      // Meta aleatória entre 2 e 4 eventos simultâneos bem espaçados no globo
      const metaAtual = 2 + Math.floor(Math.random() * 3);

      if (fenomenosAtivos.size < metaAtual) {
        const regioesOcupadas = new Set(fenomenosAtivos.values());
        const disponiveis = CATALOGO_EVENTOS.filter(
          e => !fenomenosAtivos.has(e.id) && !regioesOcupadas.has(e.regiao)
        );

        if (disponiveis.length > 0) {
          const escolhido = disponiveis[Math.floor(Math.random() * disponiveis.length)];
          fenomenosAtivos.set(escolhido.id, escolhido.regiao);
          escolhido.fn();
        }
      }
    }

    // Intervalo espaçado entre 3.0s e 5.5s
    const proximoTick = 3000 + Math.floor(Math.random() * 2500);
    setTimeout(sortearProximoEvento, proximoTick);
  }

  function iniciarDiretorDeFenomenos() {
    if (diretorIniciado) return;
    diretorIniciado = true;

    setTimeout(() => sortearProximoEvento(), 800);
    setTimeout(() => sortearProximoEvento(), 3200);
  }

  document.addEventListener('DOMContentLoaded', construirMapaMundi);
})();