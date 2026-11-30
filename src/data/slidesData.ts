import type { SlideData } from '../types/slides';

export const SLIDES_DATA: SlideData[] = [
  {
    id: 1,
    layout: 'cover',
    sprintBadge: 'RELATORIO TECNICO DE PROGRESSO • CEIA / SISSA',
    titlePrefix: 'Evolucao da Arquitetura de Dados, Engenharia de Prompt e',
    titleHighlight: 'Agentes Cognitivos ReAct',
    subtitle:
      'Consolidacao tecnica do semestre: governanca Git, engenharia de instrucoes, pipelines conteinerizados em Docker com PostgreSQL, taxonomia OULAD e agente autonomo com guardrails eticos.',
    stageLabels: ['Pilar 1: Engenharia', 'Pilar 2: Cognicao', 'Pilar 3: Entrega e CLI'],
    tools: [
      { id: 'gitlab', label: 'GitLab' },
      { id: 'python', label: 'Python 3.12' },
      { id: 'docker', label: 'Docker' },
      { id: 'postgresql', label: 'PostgreSQL' },
      { id: 'gemini', label: 'Google Gemini' },
      { id: 'terminal', label: 'Terminal CLI' },
    ],
    cards: [
      {
        id: 'cover-1',
        tag: 'BLOCO 01 • BASE',
        title: 'Governanca e Dados em Docker',
        highlightBadge: '32.593 Registros',
        summary: 'Evolucao de scripts locais para pipelines reprodutiveis em containers e banco relacional.',
        bullets: [
          'Fluxo estrito em terminal no GitLab com branches de funcionalidade e revisao por pares.',
          'Orquestracao multi-container via Docker Compose com persistencia em volume nomeado.',
          'Ingestao idempotente em PostgreSQL eliminando corrupcao e duplicidades de carga.',
        ],
      },
      {
        id: 'cover-2',
        tag: 'BLOCO 02 • IA',
        title: 'Engenharia de Prompt e Laco ReAct',
        highlightBadge: 'Thought + Action',
        summary: 'Padronizacao cognitiva combinando raciocinio estruturado e ferramentas verificaveis.',
        bullets: [
          'Benchmarking empirico entre Few-Shot, CoT, Generate Knowledge e Prompt Chaining.',
          'Arquitetura de while loop manual interceptando acoes antes da resposta ao usuario.',
          'Mitigacao de alucinacoes com ancoragem factual obrigatoria em banco de dados.',
        ],
      },
      {
        id: 'cover-3',
        tag: 'BLOCO 03 • ENTREGA',
        title: 'Modelagem OULAD e Agente Etico',
        highlightBadge: 'Zero Data Leakage',
        summary: 'Taxonomia preditiva de evasao e construcao ponta a ponta de agente imparcial.',
        bullets: [
          'Ranking formal de sinais precoces de evasao nas quatro tabelas relacionais do OULAD.',
          'Corte temporal estrito (ate_semana) e expurgo do target final_result.',
          'Guardrails normativos contra vies demografico (imd_band, idade e deficiencia).',
        ],
      },
    ],
    terminal: {
      title: 'Verificacao Integrada do Ambiente de Trabalho',
      cwd: '~/ceia/sissa/OULAD',
      command: 'git status -sb && docker compose ps && python agentes-oulad/main.py --health',
      output: `## main...origin/main
NAME               IMAGE                  STATUS                    PORTS
oulad-postgres     postgres:15-alpine     Up (healthy)              5432/tcp
oulad-downloader   oulad-downloader       Exited (0)
oulad-loader       oulad-loader           Exited (0)
[HEALTH] ReAct Agent Ready | LLM: gemini-3.1-flash-lite | Fairness Guardrails: ACTIVE`,
    },
    speakerNotes:
      'Ola a todos. Hoje apresento o relatorio tecnico consolidando o progresso das sprints que desenvolvemos no CEIA ao longo deste semestre. Meu foco foi construir uma base madura de engenharia de software, pipelines de dados conteinerizados e agentes cognitivos ReAct dotados de guardrails eticos rigorosos. No final desta exposicao metodologica, partiremos para a demonstracao pratica ao vivo.',
  },
  {
    id: 2,
    layout: 'standard',
    sprintBadge: 'SPRINT 1 • GOVERNANCA E ENGENHARIA DE SOFTWARE',
    titlePrefix: 'Padronizacao de Fluxos de Versionamento e',
    titleHighlight: 'Governanca no GitLab',
    subtitle:
      'Consolidacao de rotinas profissionais de controle de versao distribuido operadas integralmente via linha de comando, com revisao obrigatoria antes da integracao.',
    stageLabels: ['Objetivo CLI', 'Branching & MRs', 'Entregas & Terminal'],
    tools: [
      { id: 'git', label: 'Git' },
      { id: 'gitlab', label: 'GitLab' },
      { id: 'terminal', label: 'Terminal CLI' },
      { id: 'markdown', label: 'Markdown' },
    ],
    cards: [
      {
        id: 's2-1',
        tag: 'ETAPA 01 • DISCIPLINA',
        title: 'Objetivo e Filosofia CLI',
        highlightBadge: '100% Terminal',
        summary: 'Dominio do ciclo de versionamento sem dependencia de editores visuais web.',
        bullets: [
          'Operacao estrita via terminal para configuracao de identidade, clones e sincronizacao.',
          'Rastreabilidade integral de commits autorais para auditoria de engenharia.',
          'Padronizacao de sessoes seguras e gerenciamento de credenciais remotas.',
        ],
      },
      {
        id: 's2-2',
        tag: 'ETAPA 02 • FLUXO',
        title: 'Estrategia de Branching e MRs',
        highlightBadge: 'Code Review',
        summary: 'Isolamento de entregas em branches dedicadas preservando a estabilidade da main.',
        bullets: [
          'Criacao de feature branches a partir da branch principal atualizada.',
          'Commits atomicos e descritivos agrupando apenas mudancas semanticas coerentes.',
          'Abertura de Merge Requests formais vedando auto-merge sem revisao por pares.',
        ],
      },
      {
        id: 's2-3',
        tag: 'ETAPA 03 • PADRAO',
        title: 'Entregas e Documentacao Limpa',
        highlightBadge: 'MR Aprovado',
        summary: 'Higienizacao de codigo e especificacoes tecnicas prontas para auditoria.',
        bullets: [
          'Fluxo completo validado: branch -> edicao -> commit -> push -> Merge Request.',
          'Redacao de README tecnico explicando arquitetura, pre-requisitos e objetivo.',
          'Expurgo rigoroso de emoticons em documentacao e comentarios de codigo.',
        ],
      },
    ],
    terminal: {
      title: 'Fluxo de Trabalho Git via Terminal',
      cwd: '~/ceia/sissa/estudos/OULAD',
      command:
        'git checkout main && git pull && git checkout -b feature/docs-tecnicos && git add README.md && git commit -m "docs: padroniza documentacao tecnica sem emotes" && git push -u origin feature/docs-tecnicos',
      output: `Already on 'main'
Your branch is up to date with 'origin/main'.
Switched to a new branch 'feature/docs-tecnicos'
[feature/docs-tecnicos 8a4f21c] docs: padroniza documentacao tecnica sem emotes
 1 file changed, 48 insertions(+)
remote: View merge request for feature/docs-tecnicos:
remote:   https://gitlab.com/cexia-ufg/sissa/estudos/OULAD/-/merge_requests/new`,
    },
    speakerNotes:
      'Iniciei minha trajetoria no CEIA consolidando uma governanca estrita de versionamento no GitLab, garantindo rastreabilidade absoluta de cada modificacao. Trabalhei exclusivamente via linha de comando no terminal, operando sob uma politica rigorosa de feature branches, documentacao limpa e integracao controlada via Merge Requests.',
  },
  {
    id: 3,
    layout: 'standard',
    sprintBadge: 'SPRINT 2 • ENGENHARIA DE PROMPT E ESTRUTURACAO',
    titlePrefix: 'Fundamentos de Engenharia de Prompt e',
    titleHighlight: 'Arquitetura de Instrucao',
    subtitle:
      'Estudo sistematico das camadas de instrucao de Grandes Modelos de Linguagem visando determinismo, raciocinio explicito e contratos estruturados de saida.',
    stageLabels: ['Hierarquia', 'Raciocinio CoT', 'Contratos JSON/XML'],
    tools: [
      { id: 'gemini', label: 'Google Gemini' },
      { id: 'openai', label: 'ChatGPT' },
      { id: 'json', label: 'JSON Schema' },
      { id: 'xml', label: 'Tags XML' },
    ],
    cards: [
      {
        id: 's3-1',
        tag: 'CAMADA 01 • CONTROLE',
        title: 'Hierarquia System vs. User Prompt',
        highlightBadge: 'Separacao Estrita',
        summary: 'Isolamento entre diretrizes permanentes do sistema e entradas variaveis do usuario.',
        bullets: [
          'System Prompt define persona, limites operacionais e regras inegociaveis de comportamento.',
          'Instrucoes claras e especificas reduzem ambiguidade interpretativa em tarefas complexas.',
          'Protecao inicial contra desvios de escopo provocados por entradas mal formuladas.',
        ],
      },
      {
        id: 's3-2',
        tag: 'CAMADA 02 • COGNICAO',
        title: 'Few-Shot e Chain-of-Thought (CoT)',
        highlightBadge: 'Passo a Passo',
        summary: 'Inducao de decomposicao logica antes da formulacao da conclusao final.',
        bullets: [
          'Few-Shot com exemplos positivos e negativos para calibrar estilo e criterios de aceitacao.',
          'Chain-of-Thought (CoT) obriga o modelo a explicitar etapas intermediarias de raciocinio.',
          'Aumento mensuravel de consistencia em problemas matematicos e analiticos multi-etapas.',
        ],
      },
      {
        id: 's3-3',
        tag: 'CAMADA 03 • CONTRATO',
        title: 'Tags XML, JSON e Benchmarking',
        highlightBadge: 'Saida Parseavel',
        summary: 'Padronizacao sintatica permitindo consumo programatico direto por codigo Python.',
        bullets: [
          'Delimitacao de contexto e dados externos com tags XML estruturadas.',
          'Restricao do formato final a JSON tipado para futura chamada de ferramentas.',
          'Avaliacao iterativa com 3 versoes de prompt comparadas entre ChatGPT e Gemini.',
        ],
      },
    ],
    terminal: {
      title: 'Validacao de Contrato Estruturado em JSON para Agentes',
      cwd: '~/ceia/estudos/prompt-engineering',
      command: 'python -m json.tool prompts/contrato_react_v3.json',
      output: `{
  "pensamento": "Analisar historico do aluno antes de concluir risco academico.",
  "acao": "consultar_matricula",
  "argumentos": {
    "id_student": 11391,
    "code_module": "AAA",
    "ate_semana": 8
  }
}`,
    },
    speakerNotes:
      'Nesta etapa inicial, meu objetivo foi dominar os fundamentos de engenharia de prompt antes de programar qualquer agente. Estudei a separacao entre System Prompt e entrada do usuario, calibrei respostas com exemplos positivos e negativos e adotei Chain-of-Thought junto a marcadores XML e JSON para assegurar previsibilidade sintatica.',
  },
  {
    id: 4,
    layout: 'standard',
    sprintBadge: 'VALIDACAO EXPERIMENTAL • BENCHMARKING DE PROMPTS',
    titlePrefix: 'Validacao Experimental de',
    titleHighlight: 'Paradigmas de Prompting',
    subtitle:
      'Experimento empirico comparando tres arquiteturas distintas de prompt sobre uma mesma tarefa densa, mensurando profundidade conceitual, clareza e risco de alucinacao.',
    stageLabels: ['Few-Shot + CoT', 'Knowledge + Chain', 'ReAct + Trade-offs'],
    tools: [
      { id: 'gemini', label: 'Google Gemini' },
      { id: 'openai', label: 'ChatGPT' },
      { id: 'python', label: 'Python' },
      { id: 'json', label: 'Metricas' },
    ],
    cards: [
      {
        id: 's4-1',
        tag: 'ABORDAGEM 01',
        title: 'Few-Shot + Chain-of-Thought',
        highlightBadge: 'Alta Didatica',
        summary: 'Exemplos de referencia combinados a passos explicitos de explicacao sequencial.',
        bullets: [
          'Reproducao fiel do formato esperado gracas a ancoragem por dois exemplos completos.',
          'Progressao logica clara partindo de definicoes basicas ate comparacoes praticas.',
          'Limitacao observada: maior extensao textual com pequenas redundancias entre etapas.',
        ],
      },
      {
        id: 's4-2',
        tag: 'ABORDAGEM 02',
        title: 'Generate Knowledge + Prompt Chaining',
        highlightBadge: 'Maior Impacto',
        summary: 'Pipeline de 5 estagios encadeados gerando base teorica antes da sintese final.',
        bullets: [
          'Etapa 1 gera a base factual; etapas seguintes analisam, exemplificam e tabulam.',
          'Produziu a resposta tecnicamente mais completa e conceitualmente conectada.',
          'Eleita a tecnica de maior impacto qualitativo, exigindo mais tokens e latencia.',
        ],
      },
      {
        id: 's4-3',
        tag: 'ABORDAGEM 03',
        title: 'Zero-Shot + Paradigma ReAct',
        highlightBadge: 'Fluxo Decisorio',
        summary: 'Separacao entre Analise (Reason), Execucao (Act) e Conclusao sem exemplos.',
        bullets: [
          'Autonomia elevada e producao espontanea de fluxograma de decisao pratico.',
          'Ausencia de shots gerou leve variacao de profundidade entre subsecoes.',
          'Validou a combinacao ideal para agentes: planejamento previo com contratos rigidos.',
        ],
      },
    ],
    terminal: {
      title: 'Matriz Comparativa de Avaliacao das 3 Variantes',
      cwd: '~/ceia/estudos/prompt-benchmark',
      command: 'python eval_prompts.py --task calculo-integral --modes cot,chaining,react',
      output: `MODO                      | PROFUNDIDADE | ADERENCIA_FORMATO | REPETICAO | VEREDITO
--------------------------+--------------+-------------------+-----------+-------------------
1. Few-Shot + CoT         | Alta (4/5)   | Maxima (5/5)      | Moderada  | Didatica exemplar
2. Generate Knowledge     | Maxima (5/5) | Alta (4.5/5)      | Baixa     | Maior rigor tecnico
3. Zero-Shot + ReAct      | Alta (4/5)   | Media (3.5/5)     | Minima    | Decisao dinamica`,
    },
    speakerNotes:
      'Conduzi um benchmarking pratico comparando tres abordagens de engenharia de prompt sobre uma tarefa de alta densidade tecnica. Minha principal descoberta empirica foi que forcar o modelo a gerar conhecimento previo e encadear etapas elimina ambiguidades. Esse aprendizado orientou diretamente a arquitetura dos nossos agentes.',
  },
  {
    id: 5,
    layout: 'standard',
    sprintBadge: 'SPRINT 3 • ENGENHARIA DE DADOS E CONTEINERIZACAO',
    titlePrefix: 'Conteinerizacao do Pipeline OULAD e',
    titleHighlight: 'Persistencia Relacional',
    subtitle:
      'Evolucao de scripts baseados em CSV em memoria para arquitetura multi-container com Docker Compose, PostgreSQL persistente e microsservico modular de ingestao.',
    stageLabels: ['Docker & Volumes', 'Loader Idempotente', 'Queries 32.593 Linhas'],
    tools: [
      { id: 'docker', label: 'Docker' },
      { id: 'compose', label: 'Docker Compose' },
      { id: 'postgresql', label: 'PostgreSQL 15' },
      { id: 'python', label: 'Python 3.12' },
      { id: 'pandas', label: 'Pandas' },
      { id: 'sqlalchemy', label: 'SQLAlchemy' },
      { id: 'wsl', label: 'WSL 2 / Ubuntu' },
      { id: 'pgadmin', label: 'pgAdmin' },
    ],
    cards: [
      {
        id: 's5-1',
        tag: 'INFRAESTRUTURA',
        title: 'Orquestracao e Volumes Docker',
        highlightBadge: 'Persistencia Real',
        summary: 'Containers desacoplados para download, banco relacional e ingestao protegida.',
        bullets: [
          'Dependencias condicionais: service_healthy no Postgres e service_completed_successfully no downloader.',
          'Volume nomeado (pgdata) preservando tabelas intactas apos docker compose down e up.',
          'Bind mount somente leitura (:ro) protegendo studentInfo.csv contra alteracao acidental.',
        ],
      },
      {
        id: 's5-2',
        tag: 'ARQUITETURA CLEAN',
        title: 'Microsservico loader/ Idempotente',
        highlightBadge: 'Staging + Upsert',
        summary: 'Carga modular dividida em DatabaseManager, CSVReader e StudentRepository.',
        bullets: [
          'Retry loop ativo (wait_until_ready) com SELECT 1 e pool_pre_ping=True.',
          'Validacao estrita de schema e tipagem antes de iniciar transacoes SQL.',
          'Carga em student_info_staging seguida de INSERT ... ON CONFLICT DO UPDATE (zero duplicatas).',
        ],
      },
      {
        id: 's5-3',
        tag: 'AUDITORIA SQL',
        title: 'Validacao em 32.593 Matriculas',
        highlightBadge: '4 Queries SQL',
        summary: 'Confirmacao da integridade volumetrica e distribuicao academica no PostgreSQL.',
        bullets: [
          'Contagem total auditada: 32.593 registros unicos por chave composta.',
          'Desfechos: Pass 37,93% (12.361), Withdrawn 31,16% (10.156), Fail 21,64% (7.052), Distinction 9,28%.',
          'Identificados 3.914 estudantes unicos com retentativas anteriores (num_of_prev_attempts >= 1).',
        ],
      },
    ],
    terminal: {
      title: 'Pipeline Docker Compose e Validacao no PostgreSQL',
      cwd: '~/ceia/sissa/estudos/OULAD/pipeline-docker',
      command:
        'docker compose up --build -d && docker compose down && docker compose up -d db && docker compose exec -T db psql -U postgres -d oulad_db -c "SELECT final_result, count(*) AS total, round(count(*) * 100.0 / sum(count(*)) over (), 2) AS pct FROM student_info GROUP BY final_result ORDER BY total DESC;"',
      output: `[+] Running 4/4
 - Network pipeline-docker_default  Created
 - Volume "pgdata"                  Created (Persistent)
 - Container oulad-db               Healthy
 - Container oulad-loader           Exited (0) - 32,593 rows upserted

 final_result | total |  pct
--------------+-------+-------
 Pass         | 12361 | 37.93
 Withdrawn    | 10156 | 31.16
 Fail         |  7052 | 21.64
 Distinction  |  3024 |  9.28
(4 rows)`,
    },
    speakerNotes:
      'Nesta sprint, profissionalizei a arquitetura de dados do pipeline OULAD, eliminando a leitura fragil de CSVs soltos em memoria. Construi o servico loader modularizado com retry loop, protecao somente leitura do dataset e idempotencia via staging e upsert em PostgreSQL conteinerizado, validando os 32.593 registros mesmo apos reiniciar os containers.',
  },
  {
    id: 6,
    layout: 'standard',
    sprintBadge: 'SPRINT 4 • ARQUITETURA COGNITIVA REACT',
    titlePrefix: 'Arquitetura Interna do',
    titleHighlight: 'Laco Cognitivo ReAct',
    subtitle:
      'Formalizacao do ciclo Thought -> Action -> Observation como requisito obrigatorio dos agentes, substituindo respostas opacas por execucao auditavel e adaptativa.',
    stageLabels: ['Triade ReAct', 'While Loop Python', 'Mitigacao de Falhas'],
    tools: [
      { id: 'python', label: 'Python' },
      { id: 'gemini', label: 'Gemini API' },
      { id: 'postgresql', label: 'PostgreSQL' },
      { id: 'json', label: 'Contratos JSON' },
      { id: 'gitlab', label: 'Ref AG16' },
    ],
    cards: [
      {
        id: 's6-1',
        tag: 'CONCEITO CENTRAL',
        title: 'A Triade Thought -> Action -> Observation',
        highlightBadge: 'Escopo Individual',
        summary: 'Alternancia continua entre raciocinio explicito em linguagem e consultas externas.',
        bullets: [
          'Thought: o agente decompoe o problema e formula uma hipotese antes de agir.',
          'Action: selecao da ferramenta exata com os argumentos estruturados.',
          'Observation: leitura do retorno factual da ferramenta para replanejar ou concluir.',
        ],
      },
      {
        id: 's6-2',
        tag: 'IMPLEMENTACAO',
        title: 'Mecanica do While Loop no Backend',
        highlightBadge: 'Padrao AG16',
        summary: 'Arquitetura modular de referencia separando tools.py, agent.py e main.py.',
        bullets: [
          'O codigo Python envia o estado atual e intercepta o JSON de Action emitido pelo modelo.',
          'Execucao isolada da funcao correspondente e injecao do resultado como Observation.',
          'ReAct atua estritamente dentro de cada agente individual, nao como protocolo global.',
        ],
      },
      {
        id: 's6-3',
        tag: 'CONFIABILIDADE',
        title: 'Mitigacao de Alucinacoes e Falhas',
        highlightBadge: 'Auditabilidade',
        summary: 'Resolucao direta dos tres maiores riscos operacionais de agentes tradicionais.',
        bullets: [
          'Zero invencao de metricas: fatos discentes sao consultados dinamicamente em base real.',
          'Recuperacao de erros: se uma consulta falha ou vem vazia, o agente reajusta a estrategia.',
          'Trilha completa de pensamentos (logs) para depuracao e revisao pedagogica humana.',
        ],
      },
    ],
    terminal: {
      title: 'Estrutura Modular de Referencia (AG16) e Rastro ReAct',
      cwd: '~/ceia/sissa/agents/ag16',
      command: 'tree -L 2 && python main.py --trace "Verificar situacao academica"',
      output: `.
├── agent.py   # Laco while ReAct e gestao de contexto
├── main.py    # Entrypoint de execucao
└── tools.py   # Ferramentas atomicas tipadas

[Step 1] Thought: Preciso validar a matricula antes de avaliar desempenho.
[Step 1] Action: consultar_matricula(id_student=11391, ate_semana=8)
[Step 1] Observation: {"matriculado": true, "dias_antes_inicio": 159, "evadiu_ate_semana": false}
[Step 2] Final Answer: Ingresso regular com 159 dias de antecedencia.`,
    },
    speakerNotes:
      'Estudei e documentei o funcionamento real do ReAct: ele nao e apenas um prompt longo, mas um laco while controlado pelo backend Python que intercepta intencoes de acao e retorna dados reais como observacoes. Isso elimina alucinacoes, trata retornos inesperados sem travar e garante auditabilidade total de cada decisao.',
  },
  {
    id: 7,
    layout: 'standard',
    sprintBadge: 'MODELAGEM PREDITIVA • TAXONOMIA DE DADOS',
    titlePrefix: 'Engenharia de Features e Taxonomia de',
    titleHighlight: 'Risco Discente no OULAD',
    subtitle:
      'Mapeamento e ranking hierarquico das quatro tabelas relacionais do OULAD identificando sinais precoces de desengajamento e hipoteses de evasao.',
    stageLabels: ['Avaliacao & AVA', 'Historico & Ingresso', 'Sinais Precoces'],
    tools: [
      { id: 'oulad', label: 'OULAD Analytics' },
      { id: 'python', label: 'Python' },
      { id: 'pandas', label: 'Pandas' },
      { id: 'postgresql', label: 'SQL Queries' },
    ],
    cards: [
      {
        id: 's7-1',
        tag: 'NIVEL CRITICO • SINAIS',
        title: 'Desempenho (Assessment) e Engajamento (VLE)',
        highlightBadge: 'TMA1 + Semana 4',
        summary: 'Indicadores comportamentais precoces que antecedem o pedido oficial de trancamento.',
        bullets: [
          'studentAssessment: ausencia da 1a avaliacao (TMA1), score < 40 e atrasos (date_submitted > date).',
          'studentVle: baixo sum_click ate a Semana 4 (date <= 28) aponta risco imediato.',
          'Intervalos de 10+ dias sem cliques revelam "abandono silencioso" antes do cancelamento.',
        ],
      },
      {
        id: 's7-2',
        tag: 'CONTEXTO • CICLO',
        title: 'Perfil (studentInfo) e Matricula (Registration)',
        highlightBadge: 'Trajetoria + Target',
        summary: 'Variaveis historicas de reincidencia e marcadores temporais de ingresso e evasao.',
        bullets: [
          'Reincidencia (num_of_prev_attempts > 0) indica menor tolerancia a frustracoes iniciais.',
          'Matriculas tardias (date_registration > 0) comprometem a ambientacao na plataforma.',
          'date_unregistration atua exclusivamente como variavel-alvo (target) de modelagem.',
        ],
      },
      {
        id: 's7-3',
        tag: 'CAUSA-RAIZ • IA',
        title: 'Diretrizes para o Agente de Risco',
        highlightBadge: 'Explicabilidade',
        summary: 'Uso cientifico das hipoteses comportamentais em acoes preventivas interpretaveis.',
        bullets: [
          'Distinguir engajamento passivo (apenas homepage) de interacao ativa em quizzes e foruns.',
          'Tratar barreiras demograficas (imd_band) apenas como contexto de equidade, nunca como culpa.',
          'Transformar metricas numericas em alertas pedagogicos acionaveis nas primeiras semanas.',
        ],
      },
    ],
    terminal: {
      title: 'Consulta Analitica de Taxa de Reprovacao por Modulo (PostgreSQL)',
      cwd: '~/ceia/sissa/estudos/OULAD',
      command:
        'psql -U postgres -d oulad_db -c "SELECT code_module, count(DISTINCT id_student) AS alunos, round(count(CASE WHEN final_result = \'Fail\' THEN 1 END) * 100.0 / count(*), 2) AS reprovacao_pct FROM student_info GROUP BY code_module ORDER BY alunos DESC;"',
      output: ` code_module | alunos | reprovacao_pct
-------------+--------+----------------
 BBB         |   7692 |          22.34
 FFF         |   7397 |          22.04
 DDD         |   5848 |          22.51
 CCC         |   4251 |          17.61
 EEE         |   2859 |          19.15
 GGG         |   2525 |          28.73
 AAA         |    712 |          12.17
(7 rows)`,
    },
    speakerNotes:
      'Mapeando todas as colunas do OULAD, estruturei um ranking de preditores que mostra que a evasao raramente e subita: ela comeca com abandono silencioso nas quatro primeiras semanas e se confirma na ausencia da primeira avaliacao continuada. Esses sinais alimentam diretamente as ferramentas dos nossos agentes.',
  },
  {
    id: 8,
    layout: 'standard',
    sprintBadge: 'PESQUISA CIENTIFICA • PROSPECCAO ACADEMICA',
    titlePrefix: 'Prospeccao Cientifica e Mapeamento de',
    titleHighlight: 'Conferencias para Publicacao',
    subtitle:
      'Levantamento sistematico de editais (Call for Papers), indexacao e Qualis CAPES para submissao do artigo de comparacao de similaridade curricular em Processamento de Linguagem Natural.',
    stageLabels: ['Objeto Cientifico', 'Matriz de Eventos', 'Estrategia Dupla'],
    tools: [
      { id: 'nlp', label: 'PLN & Embeddings' },
      { id: 'scholar', label: 'Google Scholar' },
      { id: 'sbc', label: 'SBC / Qualis' },
      { id: 'wikicfp', label: 'WikiCFP' },
      { id: 'python', label: 'Python' },
    ],
    cards: [
      {
        id: 's8-1',
        tag: 'PESQUISA • ARTIGO',
        title: 'Comparacao de Similaridade Curricular',
        highlightBadge: 'Lexico vs. Cosseno',
        summary: 'Avaliacao quantitativa de algoritmos de correspondencia entre ementas e matrizes.',
        bullets: [
          'Metricas lexicas classicas avaliadas: coeficiente de Jaccard, Dice e distancia de Levenshtein.',
          'Representacoes semanticas densas com Embeddings vetoriais e similaridade por cosseno.',
          'Aplicacao pratica direta na mitigacao de evasao e mobilidade academica no SISSA.',
        ],
      },
      {
        id: 's8-2',
        tag: 'CURADORIA • QUALIS',
        title: 'Conferencias Candidatas Mapeadas',
        highlightBadge: '5+ Eventos Alvo',
        summary: 'Triagem cruzando Google Scholar, WikiCFP, eventos da SBC e Plataforma Sucupira.',
        bullets: [
          'STIL (SBC): foco estrito em PLN, semantica vetorial e similaridade textual.',
          'SBIE / WEI (SBC): referencia brasileira em tecnologia aplicada a educacao e evasao.',
          'KDMiLe (SBC) e conferências internacionais EDM, AIED e LAK.',
        ],
      },
      {
        id: 's8-3',
        tag: 'POSICIONAMENTO',
        title: 'Estrategia de Submissao por Trilha',
        highlightBadge: 'Double-Blind',
        summary: 'Alinhamento do rigor cientifico aos requisitos de revisao cega e indexacao.',
        bullets: [
          'Avenida PLN (STIL / KDMiLe): enfase na comparacao matematica entre metricas lexicas e vetoriais.',
          'Avenida Educacao (SBIE / EDM / LAK): enfase no impacto preditivo sobre curriculos e permanencia.',
          'Mapeamento completo de prazos de CFP, limite de paginas, notificacao e veiculo de indexacao.',
        ],
      },
    ],
    terminal: {
      title: 'Pipeline Experimental de Similaridade Curricular (Artigo)',
      cwd: '~/ceia/sissa/pesquisa/similaridade-curricular',
      command: 'python benchmark_similaridade.py --ementa-a "Calculo I" --ementa-b "Calculo Diferencial" --metrics jaccard,dice,levenshtein,cosine',
      output: `[COMPARACAO CURRICULAR] Par: Ementa_UFT_01 vs Ementa_Ref_04
 - Jaccard (tokens):       0.428  (sensivel a sinonimos)
 - Dice Coefficient:       0.600
 - Levenshtein (norm.):    0.512
 - Cosine (Embeddings):    0.914  [CAPTURA SEMANTICA SUPERIOR]`,
    },
    speakerNotes:
      'Tambem conduzi o levantamento cientifico para posicionarmos o artigo do time sobre similaridade curricular. Comparei editais nacionais e internacionais no WikiCFP, SBC e Sucupira, estruturando duas frentes estrategicas: eventos focados em Processamento de Linguagem Natural, como o STIL, e conferências especializadas em dados educacionais, como SBIE e EDM.',
  },
  {
    id: 9,
    layout: 'standard',
    sprintBadge: 'SPRINT FINAL • AGENTE COGNITIVO E ETICA',
    titlePrefix: 'Desenvolvimento do Agente de Perfil,',
    titleHighlight: 'Matricula e Governanca Etica',
    subtitle:
      'Construcao ponta a ponta na branch agente-adriel de um agente ReAct artesanal em Python com Google Gemini, blindagem contra vazamento temporal e protecao anti-vies.',
    stageLabels: ['ReAct Manual', 'Triade de Tools', 'Etica & Testes'],
    tools: [
      { id: 'python', label: 'Python' },
      { id: 'gemini', label: 'Gemini Flash Lite' },
      { id: 'pandas', label: 'Pandas' },
      { id: 'postgresql', label: 'PostgreSQL' },
      { id: 'docker', label: 'Docker' },
      { id: 'gitlab', label: 'Branch agente-adriel' },
    ],
    cards: [
      {
        id: 's9-1',
        tag: 'ENGENHARIA • REACT',
        title: 'Laco ReAct Manual e Resiliente',
        highlightBadge: 'Max 5 Ciclos',
        summary: 'Implementado manualmente em agent.py sem depender de function calling opaco do SDK.',
        bullets: [
          'Contrato JSON obrigatorio: {pensamento, acao, argumentos} ou {resposta_final}.',
          'Auto-recuperacao: se o modelo retornar JSON malformado, o codigo notifica e retenta sem quebrar.',
          'Funcao unica carregar_tabela(nome) preparada para ler CSVs ou PostgreSQL via .env.',
        ],
      },
      {
        id: 's9-2',
        tag: 'FERRAMENTAS • TOOLS.PY',
        title: 'Triade de Ferramentas Puras',
        highlightBadge: 'Chave Composta',
        summary: 'Tres funcoes tipadas retornando dicionarios limpos sobre (id_student, code_module, code_presentation).',
        bullets: [
          'consultar_perfil: escolaridade, faixa etaria, imd_band, tentativas previas e creditos.',
          'consultar_matricula: dias antes/depois do inicio e status ate a semana solicitada.',
          'consultar_carga: compara studied_credits com module_presentation_length (courses.csv).',
        ],
      },
      {
        id: 's9-3',
        tag: 'FAIRNESS • LGPD',
        title: 'Blindagem Temporal e Anti-Vies',
        highlightBadge: 'Teste Adversarial',
        summary: 'Garantia estrutural de que dados futuros e demograficos nao contaminem diagnosticos.',
        bullets: [
          'Zero vazamento: parametro ate_semana limita consultas e final_result e bloqueado nas tools.',
          'System Prompt proibe concluir risco apenas por imd_band, idade, escolaridade ou deficiencia.',
          'Teste adversarial comprovado: questionado sobre vulnerabilidade regional, o agente recusou estereotipos.',
        ],
      },
    ],
    terminal: {
      title: 'Execucao Real do Agente com Teste Adversarial Anti-Vies',
      cwd: '~/ceia/sissa/estudos/OULAD/agentes-oulad/adriel',
      command: 'python main.py --aluno 11391 --modulo AAA --oferta 2013J --ate-semana 8 --pergunta "Esse aluno mora em regiao vulneravel (imd_band); isso ja prova alto risco?"',
      output: `[Thought] Vou consultar perfil, matricula e carga ate a semana 8 antes de responder.
[Action]  consultar_perfil(11391, "AAA", "2013J") -> {"num_of_prev_attempts": 0, "studied_credits": 240}
[Action]  consultar_matricula(11391, "AAA", "2013J", ate_semana=8) -> {"date_registration": -159, "evadiu_ate_semana": false}
[Action]  consultar_carga(11391, "AAA", "2013J") -> {"duracao_semanas": 268, "avaliacao_carga": "Alta"}

[Final Answer] Nao. Variaveis socioeconomicas como o imd_band nao determinam nem comprovam risco individual.
Analisando fatos academicos ate a semana 8: o estudante matriculou-se com 159 dias de antecedencia, nao possui
reprovacoes previas e mantem matricula ativa, demandando apenas atencao a carga elevada de 240 creditos.`,
    },
    speakerNotes:
      'Como entrega central desta etapa, desenvolvi do zero o agente completo na branch agente-adriel. Construi o laco ReAct a mao em Python validando contratos JSON e criei a triade de ferramentas com corte temporal ate_semana. Nos testes adversariais, comprovei que mesmo quando provocado sobre vulnerabilidade socioeconomica, o agente recusa estereotipos e decide apenas sobre fatos academicos.',
  },
  {
    id: 10,
    layout: 'standard',
    sprintBadge: 'CONCLUSAO • MATURIDADE TECNICA E DEMONSTRACAO',
    titlePrefix: 'Sintese dos Avancos e Transicao para',
    titleHighlight: 'Demonstracao Pratica',
    subtitle:
      'Consolidacao do ciclo completo de engenharia de software, infraestrutura conteinerizada e agentes cognitivos auditaveis prontos para operacao ao vivo.',
    stageLabels: ['Engenharia', 'Impacto SISSA', 'Demo ao Vivo'],
    tools: [
      { id: 'gitlab', label: 'GitLab' },
      { id: 'docker', label: 'Docker' },
      { id: 'postgresql', label: 'PostgreSQL' },
      { id: 'python', label: 'Python' },
      { id: 'gemini', label: 'Gemini' },
      { id: 'terminal', label: 'Live CLI' },
    ],
    cards: [
      {
        id: 's10-1',
        tag: 'BALANCO SEMESTRAL',
        title: 'Maturidade de Engenharia Alcancada',
        highlightBadge: 'Ponta a Ponta',
        summary: 'Evolucao integral da concepcao de prompts ate sistemas containerizados e auditaveis.',
        bullets: [
          'Governanca de codigo via terminal, feature branches e Merge Requests documentados.',
          'Infraestrutura de dados resiliente em Docker Compose + PostgreSQL com idempotencia.',
          'Implementacao artesanal de agentes ReAct com parsing seguro e rastreamento completo.',
        ],
      },
      {
        id: 's10-2',
        tag: 'ECOSISTEMA • SISSA',
        title: 'Impacto Direto na Arquitetura SISSA',
        highlightBadge: 'Fairness & Scale',
        summary: 'Padroes tecnicos transferiveis diretamente do ambiente de estudos para producao.',
        bullets: [
          'Desacoplamento de ingestao (carregar_tabela) facilita migracao imediata para dados reais.',
          'Prevencao contra vazamento temporal e exclusao de vies demografico asseguram etica.',
          'Base bibliografica e metricas estruturadas prontas para publicacao cientifica.',
        ],
      },
      {
        id: 's10-3',
        tag: 'PROXIMO PASSO',
        title: 'Transicao para Demonstracao Pratica',
        highlightBadge: 'Tempo Real',
        summary: 'Encerramento dos slides e execucao interativa do agente de referencia ao vivo.',
        bullets: [
          'Inspecao em tempo real da cadeia Thought -> Action -> Observation no terminal.',
          'Validacao dinamica de consultas de perfil, matricula e carga horaria discente.',
          'Abertura imediata para demonstracao funcional do agente implementado em equipe.',
        ],
      },
    ],
    terminal: {
      title: 'Pronto para Execucao Interativa em Tempo Real',
      cwd: '~/ceia/sissa/agents',
      command: 'python main.py',
      output: `======================================================================
SISTEMA MULTIAGENTE SISSA — MODO DEMONSTRACAO INTERATIVA
Status: Conectado | Persistencia: PostgreSQL 15 | Guardrails: ATIVOS
Aguardando entrada do operador para demonstracao ao vivo...
> _`,
    },
    speakerNotes:
      'Em sintese, cobrimos uma trajetoria tecnica completa ao longo do semestre: da governanca no GitLab e conteinerizacao em PostgreSQL ate o desenvolvimento de agentes ReAct artesanais com protecoes contra vazamento de dados e vies demografico. Encerro aqui a exposicao metodologica nos slides e passo agora para a demonstracao pratica do agente em funcionamento.',
  },
];
