# 🧭 GeoCódigo

**Explore o mundo, programe a solução.**

O **GeoCódigo** é uma plataforma web interativa que combina **ensino de Geografia** com **programação em blocos**. Inspirado na dinâmica de trilhas progressivas, o projeto convida estudantes a resolver problemas práticos de campo ao lado da geocientista guia **Malu Santos**.

Em vez de apenas ler conceitos, o estudante precisa programar rotas, tomar decisões lógicas e acionar instrumentos geográficos para investigar paisagens, relevos, rios, territórios e fenômenos climáticos.

🌐 **Acesse a plataforma online:** https://felipediasonline21.github.io/geocodigo/

---

## 🎯 O que o projeto entrega

- **Aprendizagem progressiva:** Trilha com tutorial guiado + 10 missões desbloqueáveis que evoluem de sequências simples até laços de repetição e estruturas condicionais.
- **Programação visual em português:** Blocos personalizados construídos com **Google Blockly**, traduzindo ações geográficas reais para a lógica de programação.
- **Mapa-múndi cartográfico dinâmico:** Plano de fundo gerado com projeção cartográfica real (*Natural Earth* via **D3.js**), apresentando biomas, grandes rios, cordilheiras e fenômenos naturais animados em momentos aleatórios (Rios Voadores, poeira do Saara até a Amazônia, vulcões, tornados, tufões, nevascas, rotas aéreas e marítimas).
- **Ajuda em camadas (1/5 a 5/5):** Sistema de dicas progressivas que orienta o raciocínio do aluno passo a passo, sem entregá-lo pronto de imediato.
- **Caderno de Campo:** Síntese geográfica exibida ao final de cada missão, conectando a prática às perguntas centrais da Geografia (*Onde, Quando, Como e Por quê*).
- **Diploma de Expedição:** Geração automática de certificado simbólico em imagem (`.png`) com código único ao finalizar todas as missões da Unidade 1.
- **Acesso leve e gratuito:** Funciona direto no navegador (computador ou celular), sem instalação e com progresso salvo localmente no dispositivo.

---

## 📚 Roteiro de Missões — Unidade 1 (Geografia Física e Conceitos Espaciais)

1. **Tutorial** — Primeiros passos com blocos e Paisagem Natural
2. **Fase 1** — Paisagem Natural vs. Paisagem Cultural *(Sequência simples)*
3. **Fase 2** — Espaço Geográfico e transformação humana *(Ação de classificação)*
4. **Fase 3** — Lugar e pertencimento no bairro *(Rotas com múltiplas curvas)*
5. **Fase 4** — Orientação espacial e Pontos Cardeais *(Navegação pela Rosa dos Ventos)*
6. **Fase 5** — Território e limites ambientais *(Laços de repetição)*
7. **Fase 6** — Região e agrupamentos espaciais *(Ações dentro de loops)*
8. **Fase 7** — Formas de Relevo: Planalto, Planície e Depressão *(Condicional `Se... então`)*
9. **Fase 8** — Hidrografia, Bacias e Assoreamento *(Condicional `Se... senão`)*
10. **Fase 9** — Clima, Tempo Atmosférico e instrumentos *(Múltiplas condições)*
11. **Fase 10** — Missão Integradora Socioambiental *(Loops + Condicionais)*

---

## ⚙️ Tecnologias e Estrutura

- **Frontend:** HTML5, CSS3 e JavaScript puro (ES6+)
- **Editor de Blocos:** Google Blockly
- **Cartografia:** D3.js + TopoJSON (*Natural Earth 110m*)
- **Gráficos e Áudio:** SVG inline, HTML5 Canvas API e Web Audio API

```text
geocodigo/
├── index.html          # Estrutura das telas e carregamento das bibliotecas
├── style.css           # Estilização, animações e responsividade
├── README.md           # Documentação do projeto
├── .gitignore          # Arquivos ignorados no controle de versão
└── js/
    ├── artes.js        # Personagem Malu Santos e elementos do tabuleiro em SVG
    ├── blocos.js       # Blocos personalizados do Blockly e geradores JS
    ├── fases.js        # Mapas, objetivos, dicas e textos das 10 fases
    ├── mapa-mundi.js   # Projeção cartográfica real e diretor de fenômenos
    └── motor.js        # Lógica do jogo, execução assíncrona e gerador de certificado
```

---

## 🗺️ Próximas Expansões

- **Unidade 2:** Geografia do Brasil e Território Nacional *(em desenvolvimento)*

---

## 👨‍💻 Autoria

Projeto idealizado e desenvolvido por **Felipe Miguel Dias**.