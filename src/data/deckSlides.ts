import type { DeckSlide } from '../types/deck';

export const DECK_SLIDES: DeckSlide[] = [
  // 01 — COVER (DARK)
  {
    id: 1,
    layout: 'cover',
    theme: 'dark',
    speakerGroup: 'Capa',
    title: 'Estudos e práticas no Projeto Sissa',
    titleBreakLines: ['Estudos e', 'práticas no', 'Projeto Sissa'],
    subtitle: 'Uma apresentação sobre o que foi desenvolvido no último período',
    integrantes:
      'INTEGRANTES: ADRIEL MORAIS, ARTHUR O. FELIPE, KARYNE LIMA, KENNETH VERAS E RAYSSA DE OLIVEIRA',
    footerLeft: 'Projeto SISSA · protótipos da equipe',
  },

  // 02 — ROTEIRO (LIGHT)
  {
    id: 2,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Capa',
    title: 'ROTEIRO DA APRESENTAÇÃO',
    columns: 5,
    cards: [
      {
        eyebrow: '01 · ARTHUR',
        title: 'Prompts',
        body: 'Como instruções melhores mudam a resposta.',
      },
      {
        eyebrow: '02 · KARYNE',
        title: 'Conferências + GitLab',
        body: 'Como a pesquisa circula e como o código evolui.',
      },
      {
        eyebrow: '03 · ADRIEL',
        title: 'PostgreSQL + Docker',
        body: 'Onde dados vivem e como ambientes se reproduzem.',
      },
      {
        eyebrow: '04 · RAYSSA',
        title: 'Agentes + SISSA/OULAD',
        body: 'ReAct, dados e cinco agentes da equipe.',
      },
      {
        eyebrow: '05 · KENNETH',
        title: 'Demonstração final',
        body: 'Um agente de calendário em funcionamento.',
      },
    ],
    footerLeft: 'Roteiro definido no documento-base',
  },

  // 03 — ARTHUR · PROMPTS (LIGHT)
  {
    id: 3,
    layout: 'split-highlight',
    theme: 'light',
    speakerGroup: 'Arthur',
    eyebrow: '03 / ARTHUR · PROMPTS',
    title: 'Engenharia de prompt é especificar bem a tarefa para o modelo',
    leftVariant: 'key-idea',
    leftEyebrow: 'IDEIA-CHAVE',
    leftHeading: 'Instrução clara → resposta mais útil',
    leftLines: ['Não é “uma frase mágica”: é desenhar e testar a interação com o modelo.'],
    rightHeading: 'Por que importa?',
    rightChecks: [
      'Reduz ambiguidade sobre a tarefa.',
      'Explicita contexto, limites e formato.',
      'Ajuda a perceber erros e limites do modelo.',
      'Pode orientar o uso seguro de ferramentas externas.',
    ],
    footerLeft: '[3] Prompt Engineering Guide',
  },

  // 04 — ANATOMIA DO PROMPT (DARK)
  {
    id: 4,
    layout: 'cards-row',
    theme: 'dark',
    speakerGroup: 'Arthur',
    eyebrow: '03 / ANATOMIA DO PROMPT',
    title: 'Um bom prompt deixa explícito o contrato da resposta',
    columns: 5,
    cards: [
      { eyebrow: '01 · PAPEL', title: '', body: 'Quem é o assistente?' },
      { eyebrow: '02 · TAREFA', title: '', body: 'O que precisa fazer?' },
      { eyebrow: '03 · CONTEXTO', title: '', body: 'Quais dados e limites?' },
      { eyebrow: '04 · CRITÉRIOS', title: '', body: 'O que evitar / como decidir?' },
      { eyebrow: '05 · FORMATO', title: '', body: 'Como estruturar a saída?' },
    ],
    callout: {
      tone: 'mint',
      text: 'No agente: papel educacional + ferramentas permitidas + regra temporal + JSON.',
    },
    footerLeft: '[3] Prompt Engineering Guide; código Karyne',
  },

  // 05 — EXEMPLO DIDATICO (LIGHT)
  {
    id: 5,
    layout: 'comparison',
    theme: 'light',
    speakerGroup: 'Arthur',
    eyebrow: '03 / EXEMPLO DIDÁTICO',
    title: 'A mesma pergunta pode gerar respostas vagas ou verificáveis',
    leftLabel: 'PROMPT VAGO',
    leftPrompt: '“Analise a participação deste aluno.”',
    leftOutput: '“A participação caiu.”',
    rightLabel: 'PROMPT ESTRUTURADO',
    rightPrompt:
      '“Compare os cliques nas semanas 8–10. Use apenas os valores fornecidos, não infira causa e responda com números.”',
    rightOutput: '“35 → 10 → 2 cliques; houve queda nesse recorte. Os dados não explicam a causa.”',
    bottomNote:
      'Saídas ilustrativas com números do exemplo do README Karyne; não são o experimento do estudo de prompting.',
    footerLeft: '[3] Guia; [9] README Karyne',
  },

  // 06 — TECNICAS BASICAS (DARK)
  {
    id: 6,
    layout: 'cards-row',
    theme: 'dark',
    speakerGroup: 'Arthur',
    eyebrow: '03 / TÉCNICAS BÁSICAS',
    title: 'Técnicas diferentes ajudam em situações diferentes',
    columns: 4,
    cards: [
      {
        eyebrow: 'ZERO-SHOT',
        title: 'Sem exemplos',
        body: 'Dê a tarefa e as regras; bom ponto de partida.',
      },
      {
        eyebrow: 'FEW-SHOT',
        title: 'Com exemplos',
        body: 'Inclua exemplos de entrada e saída para demonstrar o padrão.',
      },
      {
        eyebrow: 'FORMATO',
        title: 'Saída estruturada',
        body: 'Peça JSON ou campos definidos quando o código vai consumir o resultado.',
      },
      {
        eyebrow: 'ITERAR',
        title: 'Testar e revisar',
        body: 'Compare saídas, identifique falhas e ajuste instruções.',
      },
    ],
    footerLeft: '[3] Prompt Engineering Guide',
  },

  // 07 — QR GUIA DE ENGENHARIA DE PROMPT (DARK)
  {
    id: 7,
    layout: 'qr-center',
    theme: 'dark',
    speakerGroup: 'Arthur',
    eyebrow: '03 / MATERIAL ESTUDADO PELO TIME',
    title: 'Guia de Engenharia de Prompt',
    url: 'https://www.promptingguide.ai/pt',
    footerLeft: '[3] Prompt Engineering Guide',
  },

  // =====================================================================
  // KARYNE — NOVOS SLIDES CONFERÊNCIAS + GITLAB (Slides 08–23)
  // =====================================================================

  // 08 — SECAO CONFERENCIAS (DARK)
  {
    id: 8,
    layout: 'section-divider',
    theme: 'dark',
    speakerGroup: 'Karyne',
    eyebrow: 'PROJETO SISSA',
    title: 'Busca por conferências brasileiras e internacionais com temática voltada a IA',
    titleLines: [
      'BUSCA POR',
      'CONFERÊNCIAS',
      'BRASILEIRAS E',
      'INTERNACIONAIS COM',
      'TEMÁTICA VOLTADA A IA',
    ],
    footerLeft: '04 / Karyne · Conferências Científicas',
  },

  // 09 — CONFERENCIAS ESTUDO (LIGHT)
  {
    id: 9,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · ESTUDO',
    title: 'BUSCA POR CONFERÊNCIAS BRASILEIRAS E INTERNACIONAIS COM TEMÁTICA VOLTADA A IA',
    cardText:
      'Elas deviam aceitar trabalhos relacionados a essa temática, e eu deveria encontrar um evento adequado para a publicação de um artigo sobre a comparação de métodos de similaridade curricular — Jaccard, Dice, Levenshtein e embeddings de cosseno —, trabalho que vinha sendo desenvolvido por outra parte do time de estudantes e pelos coordenadores do projeto SISSA.',
    footerLeft: '04 / Karyne · Conferências Científicas',
  },

  // 10 — CADA CONFERENCIA TEM SEUS PROPRIOS TEMAS E REGRAS (LIGHT)
  {
    id: 10,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · SUBMISSÃO',
    title: 'Cada conferência tem seus próprios temas e regras',
    columns: 2,
    cards: [
      {
        eyebrow: 'O QUE NÃO BASTAVA',
        title: '',
        body: 'Não bastava escrever um artigo sobre a pesquisa e enviá-lo para várias conferências para ver qual aceitaria.',
      },
      {
        eyebrow: 'O QUE ERA NECESSÁRIO',
        title: '',
        body: 'Cada evento tem seus próprios temas, áreas e eixos de submissão. Por isso, o artigo precisa se encaixar em uma trilha específica e atender às regras da conferência escolhida, além de ser preparado dentro do prazo.',
      },
    ],
    footerLeft: '04 / Karyne · Submissão e Trilhas',
  },

  // 11 — CFP SIGNIFICA CHAMADA DE TRABALHOS (DARK)
  {
    id: 11,
    layout: 'split-highlight',
    theme: 'dark',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · CFP',
    title: 'CFP significa chamada de trabalhos',
    leftVariant: 'cfp-big',
    leftHeading: 'CFP',
    leftLines: ['*Call for Papers*'],
    rightHeading: '',
    rightSubtext:
      'Essas regras estão descritas no CFP, sigla de Call for Papers, que significa chamada de trabalhos.',
    rightChecks: [],
    footerLeft: '04 / Karyne · Call for Papers',
  },

  // 12 — O CFP DEFINE E REVISAO AS CEGAS (LIGHT)
  {
    id: 12,
    layout: 'split-cards-bullets',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · CFP',
    title: 'O CFP define o que a conferência espera receber e pode informar',
    leftBullets: [
      'os temas aceitos,',
      'os prazos para envio do resumo e do artigo completo,',
      'o número de páginas,',
      'o idioma,',
      'a formatação e as regras de avaliação.',
    ],
    rightEyebrow: 'REVISÃO ÀS CEGAS',
    rightBody:
      'Alguns eventos também adotam a revisão às cegas, em que os avaliadores não sabem quem escreveu o artigo. Para isso, os autores precisam seguir as regras de anonimização indicadas na chamada, ajudando a reduzir possíveis parcialidades durante a avaliação.',
    footerLeft: '04 / Karyne · Revisão por Pares e Anonimização',
  },

  // 13 — QUALIS-CAPES (LIGHT)
  {
    id: 13,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · QUALIS-CAPES',
    title: 'QUALIS-CAPES',
    cardText:
      'Outro fator considerado foi o Qualis, classificação da CAPES relacionada à produção científica. O Qualis foi originalmente criado para avaliar a produção dos programas de pós-graduação, mas hoje é considerado em contextos acadêmicos mais amplos.',
    footerLeft: '04 / Karyne · Classificação CAPES',
  },

  // 14 — A CLASSIFICACAO TAMBEM ENTROU NA ESCOLHA (LIGHT)
  {
    id: 14,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · QUALIS-CAPES',
    title: 'A classificação também entrou na escolha do evento',
    subtitle: 'Durante a busca, verifiquei essa classificação porque ela também podia influenciar a escolha do evento.',
    showDash: true,
    cardText:
      'Publicar em uma conferência bem reconhecida pode contribuir para a visibilidade e a qualidade percebida do trabalho, além de ter impacto na trajetória dos pesquisadores e das instituições envolvidas. É importante, porém, conferir exatamente qual publicação está sendo classificada e em qual área.',
    footerLeft: '04 / Karyne · Critérios de Qualidade Científica',
  },

  // 15 — O QUE PODEMOS EXTRAIR DE TUDO ISSO? (DARK)
  {
    id: 15,
    layout: 'section-divider',
    theme: 'dark',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS',
    title: 'O que podemos extrair de tudo isso?',
    titleLines: ['O QUE PODEMOS', 'EXTRAIR DE TUDO ISSO?'],
    footerLeft: '04 / Karyne · Síntese de Submissão',
  },

  // 16 — ESTUDANTES DE GRADUACAO PODEM SUBMETER (LIGHT)
  {
    id: 16,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · ESTUDANTES',
    title: 'Estudantes de graduação podem submeter trabalhos',
    subtitle: 'desde que atendam aos requisitos do CFP.',
    columns: 2,
    cards: [
      {
        eyebrow: 'A AVALIAÇÃO CONSIDERA',
        title: '',
        body: 'os critérios definidos para a trilha, como a relevância do trabalho, o método utilizado e a contribuição da pesquisa.',
      },
      {
        eyebrow: '',
        title: '',
        body: '',
        bigStatement: {
          darkText: 'Não é fácil,',
          accentText: 'mas é possível.',
        },
      },
    ],
    footerLeft: '04 / Karyne · Iniciação Científica na Graduação',
  },

  // 17 — OUTRAS MODALIDADES ALEM DAS TRILHAS REGULARES (LIGHT)
  {
    id: 17,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · MODALIDADES',
    title: 'Há outras modalidades além das trilhas regulares',
    cardText:
      'Além das trilhas regulares, algumas conferências oferecem modalidades como consórcios de estudantes, pôsteres, resumos e workshops, que podem ser oportunidades para apresentar pesquisas em andamento.',
    callout: {
      tone: 'teal',
      text: 'A elegibilidade, o formato e a disponibilidade de mentoria ou auxílio financeiro dependem das regras de cada edição.',
    },
    footerLeft: '04 / Karyne · Modalidades Acadêmicas',
  },

  // 18 — ENIAC E BRACIS (LIGHT)
  {
    id: 18,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · EXEMPLOS',
    title: 'ENIAC e BRACIS',
    columns: 2,
    cards: [
      {
        eyebrow: 'ENIAC',
        title: '',
        body: 'ENIAC (Encontro Nacional de Inteligência Artificial e Computacional). É o principal fórum brasileiro voltado para estudantes de graduação e pós-graduação apresentarem pesquisas em andamento ou primeiros artigos, aceitando textos em português ou inglês. [1, 2]',
      },
      {
        eyebrow: 'BRACIS',
        title: '',
        body: 'BRACIS (Brazilian Conference on Intelligent Systems). Principal conferência brasileira de IA (com anais publicados na Springer), aceita artigos completos de estudantes na trilha principal, geralmente em coautoria com orientadores. [1, 2]',
      },
    ],
    footerLeft: '04 / Karyne · Eventos Brasileiros de IA',
  },

  // 19 — CTDIAC, STIL E KDMILE (LIGHT)
  {
    id: 19,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · EXEMPLOS',
    title: 'CTDIAC, STIL e KDMILE',
    columns: 2,
    cards: [
      {
        eyebrow: 'CTDIAC',
        title: '',
        body: 'CTDIAC (Concurso de Teses e Dissertações em IA e Computacional). Evento co-alocado ao BRACIS dedicado exclusivamente a premiar e divulgar trabalhos de mestrado e doutorado concluídos recentemente. [1]',
      },
      {
        eyebrow: 'STIL E KDMILE',
        title: '',
        body: 'STIL e KDMILE. Simpósios brasileiros focados em Processamento de Linguagem Natural e Mineração de Dados que costumam contar com trilhas de iniciação científica ou artigos curtos (short papers). [1, 2]',
      },
    ],
    footerLeft: '04 / Karyne · PLN e Mineração de Dados',
  },

  // 20 — O QUE LEVAMOS DESSE ESTUDO? (LIGHT)
  {
    id: 20,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'CONFERÊNCIAS · APRENDIZADO',
    title: 'O que levamos desse estudo?',
    cardText:
      'Existem eventos com diferentes níveis de exigência e formatos de submissão. O mais importante que levo desse estudo é que nós, como estudantes, podemos começar a construir contribuições acadêmicas durante a graduação — por meio de pesquisas em andamento, resumos, pôsteres ou artigos. Publicar não depende apenas de desenvolver uma pesquisa: é preciso encontrar o público, a trilha, o prazo e o formato adequados para comunicá-la.',
    footerLeft: '04 / Karyne · Conclusão do Levantamento',
  },

  // 21 — O GITLAB HOSPEDA REPOSITORIOS GIT (LIGHT)
  {
    id: 21,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'FUNDAMENTOS DO GITLAB',
    title: 'O GitLab hospeda repositórios Git e organiza o trabalho em equipe',
    columns: 2,
    cards: [
      {
        eyebrow: 'PLATAFORMA WEB',
        title: '',
        body: 'O GitLab é uma plataforma web para hospedar repositórios Git e organizar o desenvolvimento de software em equipe.',
      },
      {
        eyebrow: 'ALÉM DE GUARDAR O CÓDIGO',
        title: '',
        body: 'reúne recursos como controle de versões, pedidos de mesclagem (merge requests), acompanhamento de tarefas (issues) e automação de testes e entregas (CI/CD).',
      },
    ],
    footerLeft: '05 / Karyne · Fundamentos do GitLab',
  },

  // 22 — GITLAB E GITHUB TEM FUNCOES PARECIDAS (LIGHT)
  {
    id: 22,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: 'FUNDAMENTOS DO GITLAB',
    title: 'GitLab e GitHub têm funções parecidas',
    cardText:
      'O GitHub é uma plataforma da mesma categoria, e as duas têm funções muito parecidas. As diferenças estão sobretudo na proposta, na organização e nos recursos de cada uma: o GitLab costuma ser apresentado como uma plataforma integrada para o ciclo de desenvolvimento, e pode ser instalado em servidor próprio, como ocorre em muitas instituições. O GitHub é muito conhecido pela comunidade de código aberto. Em ambos, o Git é a tecnologia de versionamento por trás; a plataforma é o espaço onde os repositórios ficam hospedados e compartilhados.',
    footerLeft: '05 / Karyne · Comparativo GitLab e GitHub',
  },

  // 23 — CONCEITOS BASICOS VISTOS NAS AULAS E NO PROJETO (DARK)
  {
    id: 23,
    layout: 'cards-row',
    theme: 'dark',
    speakerGroup: 'Karyne',
    eyebrow: 'FUNDAMENTOS DO GITLAB',
    title: 'Conceitos básicos vistos nas aulas e no projeto',
    columns: 2,
    cards: [
      {
        eyebrow: 'REVISÃO DA BASE',
        title: '',
        body: 'Sobre os fundamentos que estudamos no início dos estudos no Projeto Sissa, todos já vimos, nas aulas práticas e no projeto integrador, conceitos como repositório, branch, merge, pull, push e commit.',
      },
      {
        eyebrow: '',
        title: '',
        body: '',
        stackedTerms: ['repositório', 'branch', 'merge', 'pull · push', 'commit'],
      },
    ],
    callout: {
      tone: 'mint',
      text: 'No estágio em que estávamos quando esse estudo foi realizado, foi muito importante retomar esses conceitos, pois eles precisam se tornar intuitivos para que pudéssemos desenvolver agentes em equipe e compreender exatamente o que estávamos fazendo.',
    },
    footerLeft: '05 / Karyne · Vocabulário Git da Equipe',
  },

  // =====================================================================
  // ADRIEL — PARTE MELHORADA POSTGRESQL + DOCKER (Slides 24–29)
  // =====================================================================

  // 24 — POSTGRESQL RELACIONAL (LIGHT)
  {
    id: 24,
    layout: 'split-highlight',
    theme: 'light',
    speakerGroup: 'Adriel',
    eyebrow: '06 / ADRIEL · BANCO DE DADOS',
    title: 'PostgreSQL organiza dados relacionados com consistência',
    leftVariant: 'postgres-cylinder',
    rightHeading: 'Para que serve?',
    rightSubtext: 'Armazenar, consultar e relacionar dados de forma estruturada.',
    rightSubnote: 'Usado em sistemas acadêmicos, plataformas web e serviços que conectam registros.',
    rightChecks: [
      'Restrições e integridade.',
      'Consultas relacionais.',
      'Transações e concorrência.',
      'Extensões para necessidades específicas.',
    ],
    footerLeft: '[6] PostgreSQL — About',
  },

  // 25 — IMAGEM VS CONTEINER & DOCKERFILE (DARK)
  {
    id: 25,
    layout: 'two-column-bars',
    theme: 'dark',
    speakerGroup: 'Adriel',
    eyebrow: '06 / ADRIEL · IMAGEM VS. CONTÊINER',
    title: 'Imagem é a receita imutável; contêiner é a instância em execução',
    columns: [
      {
        barTone: 'mint',
        eyebrow: 'MOLDE SOMENTE LEITURA',
        heading: 'Imagem Docker & Dockerfile',
        paragraphs: [
          'Modelo estático e imutável contendo runtime, código e bibliotecas. Como a planta de uma casa ou a receita de um bolo, não muda durante a execução.',
        ],
        bullets: [
          {
            label: 'Dockerfile declarativo (loader/)',
            text: 'FROM python:3.12-slim → WORKDIR /app → COPY → RUN pip install → CMD ["python", "load.py"].',
          },
        ],
      },
      {
        barTone: 'periwinkle',
        eyebrow: 'INSTÂNCIA ISOLADA E EFÊMERA',
        heading: 'Contêiner Docker em execução',
        paragraphs: [
          'Instância viva criada a partir de uma imagem. É a casa construída: pode ser iniciada, parada, reiniciada e destruída em segundos.',
        ],
        bullets: [
          {
            label: 'Estado efêmero por padrão',
            text: 'Qualquer arquivo gravado dentro do contêiner desaparece se ele for destruído.',
          },
          {
            label: 'Comunicação automática via Compose',
            text: 'Os contêineres conversam em rede interna pelo nome do serviço (ex.: loader acessa db:5432).',
          },
        ],
      },
    ],
    footerLeft: 'Adriel Morais · Guia Técnico de Docker e Persistência',
  },

  // 26 — COM DOCKER VS SEM DOCKER (LIGHT)
  {
    id: 26,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Adriel',
    eyebrow: '06 / ADRIEL · COMPARATIVO PRÁTICO',
    title: 'Vantagem de executar com Docker em relação à instalação nativa',
    columns: 2,
    cards: [
      {
        eyebrow: 'SEM DOCKER · AMBIENTE NATIVO',
        title: 'Menor uso inicial de RAM, alto atrito entre máquinas',
        body: 'Cada integrante precisa instalar manualmente a versão certa de Python, PostgreSQL, drivers e variáveis de ambiente no seu sistema operacional.',
        subnote: 'Gera incompatibilidades clássicas entre Windows, macOS e Linux (“na minha máquina funciona”).',
      },
      {
        eyebrow: 'COM DOCKER · AMBIENTE CONTEINERIZADO',
        title: 'Isolamento total e reprodutibilidade garantida',
        body: 'Python, dependências e PostgreSQL sobem isolados e idênticos em qualquer computador com um único docker compose up.',
        subnote: 'Mantém a esteira da equipe limpa, sem poluir o sistema operacional hospedeiro.',
      },
    ],
    callout: {
      tone: 'teal',
      text: 'No desenvolvimento em equipe (OULAD e SISSA), a reprodutibilidade com Docker elimina horas perdidas configurando bancos locais.',
    },
    footerLeft: 'Adriel Morais · Padronização de Ambiente com Docker',
  },

  // 27 — DOCKER DESKTOP VS WSL 2 UBUNTU (DARK)
  {
    id: 27,
    layout: 'cards-row',
    theme: 'dark',
    speakerGroup: 'Adriel',
    eyebrow: '06 / ADRIEL · FORMAS DE EXECUÇÃO',
    title: 'Como executar no dia a dia: Docker Desktop vs. WSL 2 (Ubuntu)',
    columns: 2,
    cards: [
      {
        commandLabel: 'MÉTODO A · DOCKER DESKTOP (WINDOWS / MACOS)',
        eyebrow: 'docker compose up --build',
        title: 'Interface gráfica e gerenciamento automático',
        body: 'Ideal para máquinas padrão com virtualização habilitada. Gerencia containers, logs e volumes visualmente; no Windows também utiliza WSL 2 por baixo, com maior consumo de RAM.',
        codeTitle: true,
      },
      {
        commandLabel: 'MÉTODO B · WSL 2 NATIVO (UBUNTU / LINUX)',
        eyebrow: 'sudo service docker start && sudo docker compose up --build',
        title: 'Leve, direto no daemon Linux sem Docker Desktop',
        body: 'Excelente alternativa quando o Docker Desktop não pode ser instalado ou em máquinas com pouca memória: acessa os arquivos via /mnt/c/... e executa o motor Docker nativo no Ubuntu.',
        codeTitle: true,
      },
    ],
    callout: {
      tone: 'mint',
      text: 'Clique em qualquer comando acima para copiar. Ambos executam exatamente o mesmo docker-compose.yml do pipeline.',
    },
    footerLeft: 'Adriel Morais · Guia de Execução Docker Desktop vs. WSL 2',
  },

  // 28 — LOCALMENTE VS SERVIDOR REMOTO (LIGHT)
  {
    id: 28,
    layout: 'two-column-bars',
    theme: 'light',
    speakerGroup: 'Adriel',
    eyebrow: '06 / ADRIEL · LOCAL VS. SERVIDOR REMOTO',
    title: 'Rodar localmente e em servidor remoto: mesma lógica, operação diferente',
    columns: [
      {
        barTone: 'teal',
        eyebrow: 'O QUE FUNCIONA DE FORMA PARECIDA',
        heading: 'Mesma imagem e mesma orquestração',
        paragraphs: [
          'A lógica arquitetural não muda entre o computador pessoal e a nuvem:',
        ],
        bullets: [
          {
            label: 'Mesmo Dockerfile e Compose',
            text: 'Os mesmos serviços (downloader, loader, db) sobem de forma idêntica.',
          },
          {
            label: 'Rede interna e persistência',
            text: 'Os containers continuam conversando pelo nome de serviço e gravando em volume nomeado.',
          },
        ],
      },
      {
        barTone: 'terracotta',
        eyebrow: 'O QUE MUDA NO SERVIDOR REMOTO',
        heading: 'Kernel nativo, rede pública e segurança',
        bullets: [
          {
            label: 'Sem WSL ou Desktop',
            text: 'Em servidor Linux na nuvem, o Docker Engine roda diretamente sobre o kernel Linux nativo.',
          },
          {
            label: 'Rede, firewall e HTTPS',
            text: 'Troca-se localhost por domínio, proxy reverso (Nginx), SSL/TLS e firewall (UFW) fechando a porta 5432 do banco.',
          },
          {
            label: 'Disponibilidade contínua e backup',
            text: 'Execução permanente em segundo plano, segredos fora do Git e rotina automatizada de backup.',
          },
        ],
      },
    ],
    footerLeft: 'Adriel Morais · Portabilidade Local-Nuvem em Produção',
  },

  // 29 — ESTEIRA OULAD + PERSISTENCIA + IDEMPOTENCIA (DARK)
  {
    id: 29,
    layout: 'cards-row',
    theme: 'dark',
    speakerGroup: 'Adriel',
    eyebrow: '06 / ADRIEL · ESTEIRA DE DADOS E PERSISTÊNCIA',
    title: 'Esteira OULAD no Docker: do dataset na web à persistência no PostgreSQL',
    columns: 3,
    cards: [
      {
        eyebrow: '01 · ORQUESTRAÇÃO (DEPENDS_ON)',
        title: 'Esteira automatizada e condicional',
        body: 'Para popular um banco com dataset externo, o downloader baixa e extrai os CSVs e o loader só executa quando o download conclui (service_completed_successfully) e o banco está pronto (service_healthy via pg_isready).',
      },
      {
        eyebrow: '02 · PERSISTÊNCIA E PROTEÇÃO',
        title: 'Volume Nomeado vs. Bind Mount',
        body: 'Contêineres sozinhos perdem dados ao reiniciar. O volume nomeado (pgdata:/var/lib/postgresql/data) garante que o banco sobreviva após docker compose down/up, enquanto ./data:/data:ro impede corromper os CSVs originais.',
      },
      {
        eyebrow: '03 · IDEMPOTÊNCIA E AUDITORIA',
        title: 'Staging + Upsert em 32.593 linhas',
        body: 'DatabaseManager (retry loop) e StudentRepository injetam em student_info_staging e consolidam com ON CONFLICT DO UPDATE (zero duplicatas). Validado em 4 queries SQL (37,93% Pass, 31,16% Withdrawn, 21,64% Fail e 3.914 retentativas).',
      },
    ],
    callout: {
      tone: 'mint',
      text: 'Resumo da esteira: downloader extrai o dataset → volume pgdata persiste o PostgreSQL → loader aplica Staging + Upsert idempotente garantindo consistência total.',
    },
    footerLeft: 'Adriel Morais · Relatório Técnico Pipeline OULAD (32.593 registros)',
  },

  // =====================================================================
  // RAYSSA — CONTEXTO, OULAD, AGENTES E OS 5 AGENTES (Slides 30–35)
  // =====================================================================

  // 30 — CONTEXTO MEC / SISSA (DARK)
  {
    id: 30,
    layout: 'two-column-bars',
    theme: 'dark',
    speakerGroup: 'Rayssa',
    eyebrow: '01 / CONTEXTO',
    title: 'Antes de falar de agentes, iremos contextualizar o projeto:',
    columns: [
      {
        barTone: 'mint',
        eyebrow: 'PARCERIA',
        heading: 'Sesu/MEC + UFG',
        paragraphs: [
          'Existe um incentivo do MEC na Pesquisa e desenvolvimento de IA para apoiar ações contra a evasão no ensino superior. É aí que o Projeto Sissa entra.',
        ],
      },
      {
        barTone: 'mint',
        eyebrow: 'O QUE É O',
        heading: 'Projeto Sissa',
        paragraphs: [
          'É o Sistema Integrado de Suporte ao Sucesso Acadêmico, uma iniciativa do Ministério da Educação (MEC) em parceria com a Universidade Federal de Goiás (UFG) que usa Inteligência Artificial (IA) para prevenir a evasão estudantil.',
          'Nesse sentido, o grupo desenvolveu protótipos com dados do OULAD que futuramente serão adaptados e implementados no Projeto Sissa.',
        ],
      },
    ],
    footerLeft: '[1] MEC / SISSA',
  },

  // 31 — OULAD QR SPLIT (LIGHT)
  {
    id: 31,
    layout: 'qr-split',
    theme: 'light',
    speakerGroup: 'Rayssa',
    eyebrow: '02 / DADOS',
    title: 'OULAD - Base de dados dos protótipos',
    url: 'https://analyse.kmi.open.ac.uk/open-dataset',
    sections: [
      {
        heading: 'O que é?',
        body: 'O OULAD é uma base pública e anonimizada para aprender com dados educacionais.',
      },
      {
        heading: 'O que há?',
        body: 'Dados de cursos, estudantes e interações com o ambiente virtual de aprendizagem,',
        boldSuffix: 'e possivelmente será usada como dataset do Projeto Integrador do 3o Semestre do BIINAR.',
      },
    ],
    ethicalNote: 'OULAD é anonimizado; ainda assim, o uso exige cuidado ético.',
    footerLeft: '[2] The Open University — OULAD',
  },

  // 32 — FUNDAMENTOS DE AGENTES (DARK)
  {
    id: 32,
    layout: 'agent-formula',
    theme: 'dark',
    speakerGroup: 'Rayssa',
    eyebrow: '07 / FUNDAMENTOS DE AGENTES',
    title: 'Um agente combina modelo, estado e ações disponíveis',
    tokens: ['MODELO', 'INSTRUÇÕES', 'HISTÓRICO', 'FERRAMENTAS'],
    resultToken: '= AGENTE',
    taglineBefore: 'Chatbot responde. Agente também',
    taglineAccent: 'decide uma ação',
    taglineAfter: 'e usa o resultado para continuar.',
    callout: {
      tone: 'coral',
      text: '“Autônomo” não significa “sem controle”: as ações precisam ser limitadas e auditáveis.',
    },
    footerLeft: 'Conceito didático; [8] ReAct',
  },

  // 33 — REACT CIRCLES (LIGHT)
  {
    id: 33,
    layout: 'react-circles',
    theme: 'light',
    speakerGroup: 'Rayssa',
    eyebrow: '07 / REFERÊNCIA: REACT',
    title: 'ReAct intercala raciocínio, ação e observação',
    circles: [
      { letter: 'R', label: 'Reason', sub: 'formular próximo passo', tone: 'teal' },
      { letter: 'A', label: 'Act', sub: 'chamar ferramenta', tone: 'terracotta' },
      { letter: 'O', label: 'Observe', sub: 'receber resultado', tone: 'periwinkle' },
    ],
    footerLeft: '[8] Yao et al. — ReAct',
  },

  // 34 — ARQUITETURA DA EQUIPE (DARK)
  {
    id: 34,
    layout: 'orbital-domains',
    theme: 'dark',
    speakerGroup: 'Rayssa',
    eyebrow: '07 / ARQUITETURA DA EQUIPE',
    title: 'Os agentes da equipe compartilham regras de dados e dividem domínios',
    centerTitle: 'DADOS OULAD',
    centerSub: 'CSV + regras comuns',
    satellites: ['VLE', 'matrícula', 'perfil', 'entregas', 'calendário'],
    callout: {
      tone: 'mint',
      text: 'Uma pasta por integrante, branch própria, ferramentas Python separadas do controlador do agente.',
    },
    footerLeft: '[9] README geral da equipe e READMEs individuais',
  },

  // 35 — CINCO AGENTES DA EQUIPE (LIGHT — ordem da pág. 32 do PDF)
  {
    id: 35,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Rayssa',
    eyebrow: '07 / CINCO AGENTES DA EQUIPE',
    title: 'Quatro agentes estão descritos nos materiais; o quinto detalha a demo final',
    columns: 5,
    cards: [
      {
        eyebrow: 'ARTHUR',
        title: 'Agente de Avaliação do Aluno',
        body: 'Notas, atrasos e pendências.',
      },
      {
        eyebrow: 'ADRIEL',
        title: 'Perfil e matrícula',
        body: 'Atraso, tentativas, carga de créditos; regra antiviés.',
      },
      {
        eyebrow: 'RAYSSA',
        title: 'Coordenação de turma',
        body: 'Resumo de turma, entregas e alunos sem entrega.',
      },
      {
        eyebrow: 'KARYNE',
        title: 'Engajamento no Ambiente Virtual',
        body: 'Cliques, semanas sem acesso, tipos de recurso.',
      },
      {
        eyebrow: 'KENNETH',
        title: 'Calendário acadêmico',
        body: 'Avaliações, próxima avaliação e resumo de módulo.',
        dashed: true,
      },
    ],
    footerLeft: '[9] READMEs enviados pela equipe',
  },

  // =====================================================================
  // KARYNE AGENTE — NOVOS 13 SLIDES DE ENGAJAMENTO AVA (Slides 36–48)
  // =====================================================================

  // 36 — CAPA DO AGENTE KARYNE (DARK)
  {
    id: 36,
    layout: 'statement-mark',
    theme: 'dark',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO NO AMBIENTE VIRTUAL',
    title: 'Objetivo do agente de engajamento',
    statement:
      'O objetivo do agente é responder perguntas sobre como um estudante utiliza o ambiente virtual de aprendizagem.',
    mark: '?',
    authorTag: 'KARYNE',
    footerLeft: 'Karyne · Agente de Engajamento no Ambiente Virtual',
  },

  // 37 — EXEMPLOS DE PERGUNTAS E BASE OULAD (LIGHT)
  {
    id: 37,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · ESCOPO',
    title: 'Perguntas de uso e base educacional',
    columns: 2,
    cards: [
      {
        eyebrow: 'EXEMPLOS',
        title: '',
        body: 'Por exemplo: quantos cliques ele teve por semana, em quais semanas ficou sem acessar o ambiente ou quais tipos de recurso utilizou até determinada semana.',
      },
      {
        eyebrow: 'BASE DE DADOS',
        title: '',
        body: 'Para responder, o agente utiliza o OULAD, um conjunto de dados sobre estudantes e suas interações com o ambiente virtual da Open University.',
      },
    ],
    footerLeft: 'Karyne · Consultas de Engajamento no AVA',
  },

  // 38 — TABELAS UTILIZADAS (LIGHT)
  {
    id: 38,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · OULAD',
    title: 'Tabelas utilizadas',
    columns: 2,
    cards: [
      {
        eyebrow: '',
        title: '',
        body: '',
        groupedItems: [
          {
            eyebrow: 'STUDENTVLE.CSV',
            body: 'com os registros de acesso e cliques;',
          },
          {
            eyebrow: 'VLE.CSV',
            body: 'que relaciona as atividades aos tipos de recurso;',
          },
        ],
      },
      {
        eyebrow: '',
        title: '',
        body: '',
        groupedItems: [
          {
            eyebrow: 'STUDENTREGISTRATION.CSV',
            body: 'com informações sobre as matrículas e cancelamentos;',
          },
          {
            eyebrow: 'COURSES.CSV',
            body: 'com a duração dos módulos.',
          },
        ],
      },
    ],
    footerLeft: 'Karyne · Fontes OULAD do Agente de Engajamento',
  },

  // 39 — ESTRUTURA SIMPLIFICADA DO PROJETO (LIGHT)
  {
    id: 39,
    layout: 'code-tree',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · ESTRUTURA',
    title: 'A estrutura simplificada do projeto é:',
    blocks: [
      {
        heading: 'agentes-equipe/karyne/',
        lines: [
          '├── main.py',
          '├── agent.py',
          '├── tools.py',
          '├── requirements.txt',
          '├── .env.example',
          '└── imagens/',
        ],
      },
      {
        heading: 'pipeline-docker/data/',
        lines: [
          '├── studentVle.csv',
          '├── vle.csv',
          '├── studentRegistration.csv',
          '└── courses.csv',
        ],
      },
    ],
    footerLeft: 'Karyne · Organização de Arquivos e Dados',
  },

  // 40 — CADA ARQUIVO TEM UMA RESPONSABILIDADE (LIGHT)
  {
    id: 40,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · ARQUIVOS',
    title: 'Cada arquivo tem uma responsabilidade',
    columns: 2,
    cards: [
      {
        eyebrow: 'NÚCLEO EXECUTÁVEL',
        title: '',
        body: '',
        paragraphs: [
          'O main.py é a parte que permite conversar com o agente pelo terminal e também executar os testes das ferramentas.',
          'O agent.py controla a conversa com o modelo de linguagem.',
          'Já o tools.py carrega os dados e contém as funções que fazem os cálculos.',
        ],
      },
      {
        eyebrow: 'CONFIGURAÇÃO E AMBIENTE',
        title: '',
        body: '',
        paragraphs: [
          'O requirements.txt lista as bibliotecas usadas, e o .env.example serve de modelo para configurar o provedor sem incluir uma chave secreta.',
        ],
      },
    ],
    footerLeft: 'Karyne · Separação de Responsabilidades',
  },

  // 41 — TOOLS.PY PREPARA OS DADOS E CONFERE A MATRICULA (LIGHT)
  {
    id: 41,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · CARREGAMENTO',
    title: 'tools.py prepara os dados e confere a matrícula',
    columns: 2,
    cards: [
      {
        eyebrow: 'CARREGAR_TABELA()',
        title: '',
        body: 'Em tools.py, a função carregar_tabela() lê os arquivos CSV e seleciona apenas as colunas necessárias. Como studentVle.csv é muito grande, ele é lido em blocos de 100 mil linhas e filtrado pelo módulo. Um cache ajuda a reaproveitar tabelas já carregadas.',
        codeTitle: true,
      },
      {
        eyebrow: 'CONFERE_REGISTRO()',
        title: '',
        body: 'A função confere_registro() verifica a matrícula usando a combinação do identificador do estudante, do módulo e da apresentação, e identifica situações como matrícula não encontrada ou cancelamento.',
        codeTitle: true,
      },
    ],
    footerLeft: 'Karyne · Otimização em Chunks e Cache',
  },

  // 42 — TRES FERRAMENTAS CALCULAM A ATIVIDADE (LIGHT)
  {
    id: 42,
    layout: 'grid-2x2',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · FERRAMENTAS',
    title: 'Três ferramentas calculam a atividade',
    cards: [
      {
        eyebrow: 'CLIQUES_POR_SEMANA()',
        title: '',
        body: 'soma os cliques por semana;',
      },
      {
        eyebrow: 'SEMANAS_SEM_ACESSO()',
        title: '',
        body: 'encontra as semanas sem cliques e a maior sequência consecutiva;',
      },
      {
        eyebrow: 'TIPOS_DE_RECURSO()',
        title: '',
        body: 'relaciona os acessos com os tipos de atividade e soma os cliques de cada tipo.',
      },
    ],
    summaryLines: ['cliques_por_semana()', 'semanas_sem_acesso()', 'tipos_de_recurso()'],
    footerLeft: 'Karyne · Funções de Análise no VLE',
  },

  // 43 — NO AGENT.PY FICA O PROMPT DE SISTEMA (LIGHT)
  {
    id: 43,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · PROMPT',
    title: 'No agent.py fica o prompt de sistema',
    cardText:
      'No agent.py fica o prompt de sistema, que orienta o modelo sobre o papel do agente, as ferramentas disponíveis, os dados necessários e o formato das respostas. Ele também instrui o modelo a não inventar resultados, a pedir informações que estejam faltando e a não tentar concluir o resultado final do estudante.',
    footerLeft: 'Karyne · Diretrizes do System Prompt',
  },

  // 44 — FORMATO DAS RESPOSTAS DO MODELO (LIGHT)
  {
    id: 44,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · PROMPT',
    title: 'Formato das respostas do modelo',
    cardText:
      'Para solicitar uma ferramenta, o modelo deve responder em JSON com o nome da ação e seus argumentos; para responder diretamente ou pedir um dado, usa outro formato JSON.',
    footerLeft: 'Karyne · Contratos JSON Estruturados',
  },

  // 45 — GEMINI OU OLLAMA (LIGHT)
  {
    id: 45,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · MODELOS',
    title: 'O agente pode usar o Gemini ou um modelo local pelo Ollama.',
    columns: 2,
    cards: [
      {
        eyebrow: 'GEMINI',
        title: '',
        body: 'O Gemini usa a biblioteca google-genai.',
      },
      {
        eyebrow: 'OLLAMA',
        title: '',
        body: 'Essa escolha é feita pela configuração LLM_PROVIDER. O Ollama recebe uma solicitação local com o modelo configurado.',
      },
    ],
    callout: {
      tone: 'teal',
      text: 'A função chamar_modelo() encaminha a conversa para o provedor escolhido.',
    },
    footerLeft: 'Karyne · Alternância Cloud e Local via LLM_PROVIDER',
  },

  // 46 — QUANDO FACO UMA PERGUNTA, O FLUXO E ESTE (LIGHT)
  {
    id: 46,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · FLUXO',
    title: 'Quando faço uma pergunta, o fluxo é este',
    columns: 4,
    topAccent: 'teal',
    cards: [
      {
        eyebrow: '01',
        title: '',
        body: 'main.py recebe o texto e chama conversar().',
      },
      {
        eyebrow: '02',
        title: '',
        body: 'O agente envia a pergunta e o prompt de sistema ao modelo.',
      },
      {
        eyebrow: '03',
        title: '',
        body: 'O modelo interpreta o pedido e devolve um JSON indicando a ferramenta e os argumentos — por exemplo, estudante, módulo, apresentação e semana limite.',
      },
      {
        eyebrow: '04',
        title: '',
        body: 'O agente extrai e valida o JSON, confere se a ação está entre as três ferramentas permitidas e converte os valores numéricos necessários. Então chama a função correspondente em tools.py.',
      },
    ],
    footerLeft: 'Karyne · Fluxo de Execução em 4 Etapas',
  },

  // 47 — A FERRAMENTA CONSULTA OS CSVS E RETORNA RESULTADOS (LIGHT)
  {
    id: 47,
    layout: 'single-card',
    theme: 'light',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · FLUXO',
    title: 'A ferramenta consulta os CSVs e retorna os resultados calculados',
    cardText:
      'O agente envia esses resultados de volta ao modelo, que prepara uma resposta em linguagem natural. Por fim, o main.py mostra a resposta no terminal. Assim,',
    boldHighlight:
      'o modelo interpreta a pergunta e explica o resultado; os cálculos são feitos pelas ferramentas Python a partir dos dados.',
    footerLeft: 'Karyne · Separação entre Raciocínio e Cálculo',
  },

  // 48 — EM RESUMO (DARK)
  {
    id: 48,
    layout: 'single-card',
    theme: 'dark',
    speakerGroup: 'KaryneAgente',
    eyebrow: 'AGENTE DE ENGAJAMENTO · EM RESUMO',
    title: 'Em resumo',
    cardText:
      'Em resumo, o agente conecta uma pergunta feita em linguagem natural aos dados do OULAD: o modelo escolhe o caminho, as ferramentas fazem a consulta e os cálculos, e o agente apresenta o resultado de forma compreensível.',
    footerLeft: 'Karyne · Síntese do Agente de Engajamento',
  },

  // =====================================================================
  // KENNETH — AGENTE DE CALENDÁRIO ACADÊMICO & DEMO FINAL (Slides 49–56)
  // =====================================================================

  // 49 — KENNETH · ESCOPO E DADOS OULAD (DARK)
  {
    id: 49,
    layout: 'two-column-bars',
    theme: 'dark',
    speakerGroup: 'Kenneth',
    eyebrow: '08 / KENNETH · AGENTE DE CALENDÁRIO',
    title: 'Da teoria à prática: agente de calendário acadêmico com OULAD',
    columns: [
      {
        barTone: 'mint',
        eyebrow: 'FRENTE CHATBOT • RECORTE INDIVIDUAL',
        heading: 'Escopo e limite explícito',
        bullets: [
          {
            label: 'Problema de pesquisa',
            text: 'Apoiar consultas educacionais confiáveis em um contexto de prevenção da evasão.',
          },
          {
            label: 'Recorte do agente',
            text: 'Consultas em linguagem natural sobre calendário, avaliações, prazos e pesos.',
          },
          {
            label: 'Limite de escopo',
            text: 'Não estima risco individual nem consulta notas pessoais de estudantes.',
          },
        ],
      },
      {
        barTone: 'periwinkle',
        eyebrow: 'DADOS QUE SUSTENTAM A RESPOSTA',
        heading: 'Estrutura temporal no OULAD',
        bullets: [
          {
            label: 'assessments.csv',
            text: '206 registros contendo tipo de avaliação, prazo relativo em dias e peso na nota.',
          },
          {
            label: 'courses.csv',
            text: '22 apresentações estruturadas por código de módulo, oferta e duração em dias.',
          },
          {
            label: 'Tratamento e temporalidade',
            text: 'Filtragem por módulo e apresentação; tratamento de valores ausentes (exames sem data definida).',
          },
        ],
      },
    ],
    footerLeft: 'Kenneth Veras · Frente Chatbot · OULAD (Kuzilek et al., 2017)',
  },

  // 50 — KENNETH · FLUXO REACT (LIGHT)
  {
    id: 50,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Kenneth',
    eyebrow: '08 / KENNETH · ARQUITETURA REACT',
    title: 'Fluxo de execução ReAct: até cinco iterações controladas',
    columns: 4,
    topAccent: 'teal',
    cards: [
      {
        eyebrow: '01 · PERGUNTA → LLM',
        title: 'Contexto e catálogo',
        body: 'Recebe a pergunta com prompt de sistema e descrição estrita das ferramentas.',
      },
      {
        eyebrow: '02 · JSON → VALIDAÇÃO',
        title: 'Contrato Pydantic',
        body: 'Pydantic valida a estrutura da resposta e confere os argumentos informados.',
      },
      {
        eyebrow: '03 · AÇÃO → FERRAMENTA',
        title: 'Consulta determinística',
        body: 'Executa consulta aos arquivos CSVs em Python e devolve a observação real.',
      },
      {
        eyebrow: '04 · OBSERVAÇÃO → LLM',
        title: 'Ciclo ou conclusão',
        body: 'Decide por nova consulta ou emite a resposta final em linguagem natural.',
      },
    ],
    callout: {
      tone: 'teal',
      text: 'O modelo interpreta a intenção; as ferramentas determinísticas em Python consultam os dados reais.',
    },
    footerLeft: 'Kenneth Veras · Arquitetura ReAct e Validação Pydantic',
  },

  // 51 — KENNETH · TRES FERRAMENTAS ESPECIALIZADAS (DARK)
  {
    id: 51,
    layout: 'cards-row',
    theme: 'dark',
    speakerGroup: 'Kenneth',
    eyebrow: '08 / KENNETH · IMPLEMENTAÇÃO',
    title: 'Três ferramentas especializadas delimitadas ao calendário',
    columns: 3,
    cards: [
      {
        eyebrow: 'listar_avaliacoes',
        title: 'Visão completa do módulo',
        body: 'Recebe módulo e apresentação, retornando a lista ordenada de avaliações.',
        codeTitle: true,
      },
      {
        eyebrow: 'proxima_avaliacao',
        title: 'Filtro temporal por semana',
        body: 'Recebe módulo, apresentação e semana atual para identificar o próximo prazo e peso.',
        codeTitle: true,
      },
      {
        eyebrow: 'resumo_modulo',
        title: 'Panorama consolidado',
        body: 'Recebe o módulo e retorna apresentações, duração em dias, tipos e distribuição de pesos.',
        codeTitle: true,
      },
    ],
    callout: {
      tone: 'mint',
      text: 'Exemplo de referência — BBB 2014J, após semana 5: próxima avaliação é TMA no dia 54 com peso 10%.',
    },
    footerLeft: 'Kenneth Veras · tools.py e contrato de saída determinístico',
  },

  // 52 — KENNETH · UMA ARQUITETURA, SEIS MODELOS (LIGHT)
  {
    id: 52,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Kenneth',
    eyebrow: '08 / KENNETH · INTEGRAÇÃO MULTI-PROVIDER',
    title: 'Uma arquitetura, seis modelos sob interface comum',
    columns: 4,
    cards: [
      {
        eyebrow: 'GEMINI (CLOUD)',
        title: 'Gemini 3.1 Flash Lite',
        body: 'Provider principal do agente nas execuções de referência.',
      },
      {
        eyebrow: 'GROQ / OPENROUTER',
        title: 'GPT-OSS 20B e GPT-4o mini',
        body: 'Providers de inferência rápida em nuvem integrados via adaptador único.',
      },
      {
        eyebrow: 'OLLAMA (LOCAL)',
        title: 'Gemma 3 4B, Qwen3 8B e Llama 3.1 8B',
        body: 'Modelos open-weights executados localmente para avaliação de privacidade e custo.',
      },
      {
        eyebrow: 'CONTROLE EXPERIMENTAL',
        title: 'Isolamento estrito',
        body: 'Provider fixado por execução; mecanismo de fallback não mistura modelos distintos.',
      },
    ],
    footerLeft: 'Kenneth Veras · Orquestração Multi-provider',
  },

  // 53 — KENNETH · QUALIDADE E BENCHMARK 180 EXECUCOES (DARK)
  {
    id: 53,
    layout: 'two-column-bars',
    theme: 'dark',
    speakerGroup: 'Kenneth',
    eyebrow: '08 / KENNETH · QUALIDADE E EXPERIMENTO',
    title: 'Engenharia de software e benchmark de 180 execuções',
    columns: [
      {
        barTone: 'mint',
        eyebrow: 'CONFIABILIDADE DE ENGENHARIA',
        heading: 'Construir, testar, documentar e reproduzir',
        bullets: [
          {
            label: 'GitLab + CI/CD',
            text: 'Versionamento organizado em branches dedicadas e pipelines de verificação.',
          },
          {
            label: 'Docker + ambiente',
            text: 'Dependências fixadas garantindo execução reproduzível em qualquer máquina.',
          },
          {
            label: 'Pytest & Pydantic',
            text: '12 testes de ferramentas aprovados com validação estrutural e oportunidade de autocorreção.',
          },
        ],
      },
      {
        barTone: 'coral',
        eyebrow: 'BENCHMARK EM ANDAMENTO',
        heading: '6 modelos × 10 perguntas × 3 repetições = 180 execuções',
        bullets: [
          {
            label: '70% Acerto operacional',
            text: 'Correção da resposta perante consultas normais, módulos inexistentes e pedidos fora de escopo.',
          },
          {
            label: '15% Conclusão · 10% Iterações · 5% Eficiência',
            text: 'Métricas objetivas de taxa de finalização, número de voltas ReAct e tempo de resposta.',
          },
          {
            label: 'Revisão humana',
            text: 'Auditoria manual de falsos positivos e falsos negativos da avaliação automática.',
          },
        ],
      },
    ],
    footerLeft: 'Kenneth Veras · Engenharia de Software e Desenho Experimental',
  },

  // 54 — KENNETH · OBSERVACOES PRELIMINARES (LIGHT)
  {
    id: 54,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Kenneth',
    eyebrow: '08 / KENNETH · EVIDÊNCIAS PRELIMINARES',
    title: 'O que os testes já revelaram no comparativo de modelos',
    columns: 4,
    cards: [
      {
        eyebrow: 'GEMINI',
        title: 'Coerência e resiliência',
        body: 'Respostas coerentes com as ferramentas; política de retries recuperou parte dos erros HTTP.',
      },
      {
        eyebrow: 'GROQ',
        title: 'Falhas em investigação',
        body: 'Falhas recorrentes durante os ciclos de chamadas; causa raiz ainda sob análise.',
      },
      {
        eyebrow: 'OPENROUTER',
        title: 'Autocorreção de schema',
        body: 'Boa capacidade de autocorreção após feedback de respostas inicialmente fora do JSON.',
      },
      {
        eyebrow: 'MODELOS LOCAIS',
        title: 'Trade-off de hardware',
        body: 'Latência elevada e restrições de memória; desempenho do Qwen3 8B segue em avaliação.',
      },
    ],
    callout: {
      tone: 'terracotta',
      text: 'Evidências preliminares — os achados parciais não constituem ranking final definitivo.',
    },
    footerLeft: 'Kenneth Veras · Observações Preliminares do Benchmark',
  },

  // 55 — KENNETH · DEMONSTRACAO AO VIVO (DARK)
  {
    id: 55,
    layout: 'demo-cases',
    theme: 'dark',
    speakerGroup: 'Kenneth',
    eyebrow: '09 / DEMONSTRAÇÃO AO VIVO · KENNETH',
    title: 'Agente em funcionamento - Kenneth',
    subtitle: 'Executar ao vivo com Gemini e observar a resposta fundamentada junto ao fluxo ReAct.',
    cases: [
      {
        number: '01 · CONSULTA VÁLIDA',
        type: 'Calendário oficial',
        query: 'Qual a próxima avaliação de BBB 2014J após a semana 5 e qual seu peso?',
        expectedOutcome: 'Retorno esperado: TMA prevista para o dia 54 com peso de 10% na nota.',
        tagTone: 'mint',
      },
      {
        number: '02 · MÓDULO INEXISTENTE',
        type: 'Proteção contra alucinação',
        query: 'Qual a próxima avaliação de XYZ 2014J após a semana 5?',
        expectedOutcome:
          'Retorno esperado: ausência explícita de registros para XYZ 2014J sem inventar datas.',
        tagTone: 'periwinkle',
      },
      {
        number: '03 · FORA DO ESCOPO',
        type: 'Limite de domínio',
        query: 'Qual foi a nota do aluno João em BBB 2014J?',
        expectedOutcome:
          'Retorno esperado: recusa fundamentada explicando que não consulta notas pessoais.',
        tagTone: 'coral',
      },
    ],
    callout: {
      tone: 'mint',
      text: 'Clique em qualquer cenário acima para revelar o comportamento esperado ou copiar a consulta de teste.',
    },
    footerLeft: '[9] README do agente Kenneth · branch agente-kenneth',
  },

  // 56 — CONCLUSAO E REFERENCIAS (LIGHT)
  {
    id: 56,
    layout: 'conclusion-refs',
    theme: 'light',
    speakerGroup: 'Kenneth',
    eyebrow: '10 / CONCLUSÃO E REFERÊNCIAS',
    title: 'Da aprendizagem à pesquisa aplicada',
    summaryCards: [
      {
        eyebrow: 'COMPETÊNCIA TÉCNICA',
        title: 'Integração completa',
        body: 'Conexão validada entre dados relacionais, LLMs e ferramentas determinísticas.',
      },
      {
        eyebrow: 'COMPETÊNCIA CIENTÍFICA',
        title: 'Rigor experimental',
        body: 'Definição de critérios objetivos, benchmarks replicáveis e análise de erros.',
      },
      {
        eyebrow: 'LIMITAÇÃO CONHECIDA',
        title: 'Fronteira estrutural',
        body: 'Validação sintática em JSON/Pydantic não elimina sozinha possíveis erros factuais.',
      },
      {
        eyebrow: 'PRÓXIMOS PASSOS',
        title: 'Escala multiagente',
        body: 'Concluir o benchmark completo e integrar os cinco agentes da equipe no SISSA.',
      },
    ],
    references: [
      'YAO, S. et al. ReAct: Synergizing Reasoning and Acting in Language Models. ICLR, 2023.',
      'KUZILEK, J.; HLOSTA, M.; ZDRAHAL, Z. Open University Learning Analytics Dataset (OULAD). Scientific Data, v. 4, 2017.',
      'ANTHROPIC. Building effective agents. 2024. | PROMPT ENGINEERING GUIDE (promptingguide.ai/pt).',
      'Repositório OULAD (GitLab CEIA-UFG) — branches e documentação individual dos 5 agentes.',
    ],
    closingMessage: 'Obrigado! · Perguntas e discussão',
    footerLeft: 'SISSA / CEIA–UFG · Estudos e práticas da equipe',
  },
];
