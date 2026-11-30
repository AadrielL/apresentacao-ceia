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

  // 08 — KARYNE · CONFERENCIAS (LIGHT)
  {
    id: 8,
    layout: 'split-highlight',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: '04 / KARYNE · CONFERÊNCIAS',
    title: 'Conferências de IA são espaços de avaliação e circulação científica',
    leftVariant: 'flow-pills',
    leftFlowPills: ['IDEIA', 'SUBMISSÃO', 'REVISÃO', 'PROGRAMA'],
    rightHeading: 'O que oferecem?',
    rightSubtext:
      'Pesquisadores apresentam contribuições, recebem crítica especializada e acompanham tendências do campo. Também conectam comunidades e dão visibilidade a métodos, resultados e limitações.',
    rightChecks: [],
    footerLeft: '[4] CFP oficial NeurIPS 2026 (exemplo de conferência)',
  },

  // 09 — CALL FOR PAPERS (DARK)
  {
    id: 9,
    layout: 'split-highlight',
    theme: 'dark',
    speakerGroup: 'Karyne',
    eyebrow: '04 / CALL FOR PAPERS',
    title: 'CFP é o convite que define o que a conferência quer receber',
    leftVariant: 'cfp-stamp',
    leftEyebrow: 'CALL FOR PAPERS',
    leftLines: ['O que submeter?', 'Para qual trilha?', 'Até quando?'],
    rightHeading: 'Normalmente especifica',
    rightChecks: [
      'Temas e escopo.',
      'Tipos de contribuição / trilhas.',
      'Formato e limite do manuscrito.',
      'Prazo, sistema e política de autoria.',
      'Como ocorre a revisão e a decisão.',
    ],
    footerLeft: '[4] CFP oficial NeurIPS 2026',
  },

  // 10 — REGRAS E REVISAO (LIGHT)
  {
    id: 10,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: '04 / REGRAS E REVISÃO',
    title: 'A submissão precisa obedecer à chamada específica',
    columns: 5,
    topAccent: 'teal',
    cards: [
      { eyebrow: '01', title: '', body: 'Escolher trilha' },
      { eyebrow: '02', title: '', body: 'Preparar artigo no formato' },
      { eyebrow: '03', title: '', body: 'Submeter antes do prazo' },
      { eyebrow: '04', title: '', body: 'Revisão por pares' },
      { eyebrow: '05', title: '', body: 'Decisão e apresentação' },
    ],
    callout: {
      tone: 'terracotta',
      text: 'Regras variam por evento e trilha: CFP é a fonte final. Exemplo NeurIPS diferencia trilhas, portais e cronogramas.',
    },
    footerLeft: '[4] CFP oficial NeurIPS 2026',
  },

  // 11 — COMO AVALIAR UM EVENTO (DARK)
  {
    id: 11,
    layout: 'cards-row',
    theme: 'dark',
    speakerGroup: 'Karyne',
    eyebrow: '04 / COMO AVALIAR UM EVENTO',
    title: '“Nota da conferência” não é uma medida universal de qualidade',
    columns: 4,
    cards: [
      {
        eyebrow: 'ESCOPO',
        title: 'Combina com o trabalho?',
        body: 'Leia o CFP e os temas aceitos.',
      },
      {
        eyebrow: 'PROCESSO',
        title: 'Há revisão transparente?',
        body: 'Confira comitê, critérios e política.',
      },
      {
        eyebrow: 'REGISTRO',
        title: 'Onde os trabalhos ficam?',
        body: 'Verifique proceedings e indexação relevantes.',
      },
      {
        eyebrow: 'REPUTAÇÃO',
        title: 'Qual é o contexto da área?',
        body: 'Rankings e métricas variam; não use um número isolado.',
      },
    ],
    footerLeft: 'Síntese didática; verificar cada evento e área',
  },

  // 12 — FUNDAMENTOS DO GITLAB (LIGHT)
  {
    id: 12,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Karyne',
    eyebrow: '05 / FUNDAMENTOS DO GITLAB',
    title: 'Git guarda a história; GitLab hospeda o projeto e facilita a colaboração',
    columns: 5,
    cards: [
      { eyebrow: 'REPOSITÓRIO', title: '', body: 'arquivos + histórico' },
      { eyebrow: 'BRANCH', title: '', body: 'linha de trabalho isolada' },
      { eyebrow: 'COMMIT', title: '', body: 'registro nomeado de mudanças' },
      { eyebrow: 'PUSH', title: '', body: 'envia commits ao remoto' },
      { eyebrow: 'MERGE REQUEST', title: '', body: 'revisão e integração' },
    ],
    callout: {
      tone: 'teal',
      text: 'Analogia: rascunho → versão salva → envio → revisão em equipe.',
    },
    footerLeft: '[5] Documentação GitLab',
  },

  // 13 — FLUXO DE TRABALHO GIT (DARK)
  {
    id: 13,
    layout: 'cards-row',
    theme: 'dark',
    speakerGroup: 'Karyne',
    eyebrow: '05 / FLUXO DE TRABALHO',
    title: 'O ciclo Git torna mudanças pequenas e rastreáveis',
    columns: 4,
    cards: [
      { eyebrow: 'git status', title: '', body: 'ver o que mudou', codeTitle: true },
      {
        eyebrow: 'git add caminho/do/arquivo',
        title: '',
        body: 'selecionar só o que entra',
        codeTitle: true,
      },
      {
        eyebrow: 'git commit -m "mensagem"',
        title: '',
        body: 'registrar uma unidade de trabalho',
        codeTitle: true,
      },
      {
        eyebrow: 'git push origin minha-branch',
        title: '',
        body: 'publicar no remoto',
        codeTitle: true,
      },
    ],
    callout: {
      tone: 'coral',
      text: 'Não adicionar segredos (.env) ou dados CSV ao repositório. Conferir o status antes do commit.',
    },
    footerLeft: '[5] GitLab Docs; [9] regras comuns do projeto',
  },

  // 14 — ADRIEL · BANCO DE DADOS (LIGHT)
  {
    id: 14,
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

  // 15 — DOCKER CONTAINERS (DARK)
  {
    id: 15,
    layout: 'editorial-text',
    theme: 'dark',
    speakerGroup: 'Adriel',
    eyebrow: '06 / CONTAINERS',
    title: 'Docker: o que é, por que e onde é usado',
    paragraphs: [
      'Docker empacota uma aplicação e suas dependências em contêineres, ajudando-a a funcionar de maneira consistente em diferentes ambientes.',
      'É útil para simplificar instalações, separar serviços e facilitar desenvolvimento, testes e implantação. Não elimina todas as diferenças entre ambientes, mas reduz problemas causados por configurações incompatíveis.',
      'Em uma loja virtual, Docker pode executar a aplicação e o banco de dados em contêineres separados, definidos em conjunto pelo Docker Compose.',
      'Assim, a equipe pode iniciar um ambiente de desenvolvimento padronizado sem instalar e configurar cada serviço manualmente. Para manter os dados, é preciso usar armazenamento persistente, como volumes.',
    ],
    footerLeft: '[7] Docker Compose',
  },

  // 16 — POSTGRESQL EDITORIAL (DARK)
  {
    id: 16,
    layout: 'editorial-text',
    theme: 'dark',
    speakerGroup: 'Adriel',
    eyebrow: '06 / POSTGRESQL',
    title: 'PostgreSQL: o que é, por que e onde é usado',
    paragraphs: [
      'PostgreSQL é um sistema de banco de dados relacional usado para armazenar, organizar e consultar informações em tabelas relacionadas.',
      'Uma loja virtual pode usá-lo para guardar clientes, produtos, estoque e pedidos. A aplicação consulta e atualiza esses dados conforme as pessoas usam o sistema.',
      'Docker cuida de empacotar e executar os serviços; PostgreSQL cuida de armazenar e organizar os dados. São tecnologias com funções diferentes, mas podem ser usadas juntas.',
      'Por exemplo, uma loja virtual pode executar a aplicação e o PostgreSQL em contêineres separados. O banco precisa de armazenamento persistente e de cuidados com segurança e backup, especialmente em produção.',
    ],
    footerLeft: '[6] PostgreSQL; [7] Docker Compose',
  },

  // 17 — CONTEXTO MEC / SISSA (DARK)
  {
    id: 17,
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

  // 18 — OULAD QR SPLIT (LIGHT)
  {
    id: 18,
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

  // 19 — FUNDAMENTOS DE AGENTES (DARK)
  {
    id: 19,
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

  // 20 — REACT CIRCLES (LIGHT)
  {
    id: 20,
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

  // 21 — ARQUITETURA DA EQUIPE (DARK)
  {
    id: 21,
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

  // 22 — CINCO AGENTES DA EQUIPE (LIGHT)
  {
    id: 22,
    layout: 'cards-row',
    theme: 'light',
    speakerGroup: 'Rayssa',
    eyebrow: '07 / CINCO AGENTES DA EQUIPE',
    title: 'Os cinco agentes desenvolvidos pela equipe por domínio',
    columns: 5,
    cards: [
      {
        eyebrow: 'KARYNE',
        title: 'Engajamento no Ambiente Virtual',
        body: 'Cliques, semanas sem acesso, tipos de recurso.',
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
        eyebrow: 'KENNETH',
        title: 'Calendário acadêmico',
        body: 'Avaliações, próxima avaliação e resumo de módulo.',
      },
      {
        eyebrow: 'ARTHUR',
        title: 'Agente de Avaliação do Aluno',
        body: 'Notas, atrasos e pendências.',
        dashed: true,
      },
    ],
    footerLeft: '[9] READMEs enviados pela equipe',
  },

  // =====================================================================
  // PART B — KENNETH'S AGENT SECTION (Slides 23–30 from Kenneth's PPTX)
  // Styled identically in colleague's dark/light editorial system
  // =====================================================================

  // 23 — KENNETH · ESCOPO E DADOS OULAD (DARK)
  {
    id: 23,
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

  // 24 — KENNETH · FLUXO REACT (LIGHT)
  {
    id: 24,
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

  // 25 — KENNETH · TRES FERRAMENTAS ESPECIALIZADAS (DARK)
  {
    id: 25,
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

  // 26 — KENNETH · UMA ARQUITETURA, SEIS MODELOS (LIGHT)
  {
    id: 26,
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

  // 27 — KENNETH · QUALIDADE E BENCHMARK 180 EXECUCOES (DARK)
  {
    id: 27,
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

  // 28 — KENNETH · OBSERVACOES PRELIMINARES (LIGHT)
  {
    id: 28,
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

  // 29 — KENNETH · DEMONSTRACAO AO VIVO (DARK)
  {
    id: 29,
    layout: 'demo-cases',
    theme: 'dark',
    speakerGroup: 'Kenneth',
    eyebrow: '09 / DEMONSTRAÇÃO AO VIVO · KENNETH',
    title: 'Agora, o agente em funcionamento',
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

  // 30 — CONCLUSAO E REFERENCIAS (LIGHT)
  {
    id: 30,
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
