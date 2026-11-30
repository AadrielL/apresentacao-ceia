# Apresentacao Tecnica de Progresso: Engenharia de Dados, Modelos e Agentes Cognitivos

**Projeto Integrado CEIA / SISSA**  
**Escopo:** Relatorio Tecnico e Roteiro de Apresentacao de Resultados Semestrais  
**Apresentador:** Engenheiro de Inteligencia Artificial e Software  

---

## Estrutura da Apresentacao

* **Slide 1:** Padronizacao de Fluxos de Versionamento e Governanca no GitLab
* **Slide 2:** Fundamentos de Engenharia de Prompt e Arquitetura de Instrucao
* **Slide 3:** Validacao Experimental de Paradigmas de Prompting
* **Slide 4:** Conteinerizacao do Pipeline de Dados OULAD e Persistencia Relacional
* **Slide 5:** Arquitetura do Laco Cognitivo ReAct e Mitigacao de Falhas
* **Slide 6:** Engenharia de Features e Taxonomia de Risco Discente no OULAD
* **Slide 7:** Prospeccao Cientifica e Mapeamento de Conferencias para Publicacao
* **Slide 8:** Desenvolvimento Autonomo do Agente de Perfil, Matricula e Governanca Etica
* **Slide 9:** Sintese dos Avancos e Transicao para a Demonstracao Pratica

---

### Slide 1: Padronizacao de Fluxos de Versionamento e Governanca no GitLab

#### Objetivo Tecnico
Estabelecer uma cultura rigorosa de desenvolvimento de software baseada em controle de versao distribuido, operacao estrita via terminal (CLI) e fluxos controlados de integracao continua via Merge Requests.

#### Topicos Centrais e Praticas Adotadas
* **Operacao Estrita via Linha de Comando (CLI):**
  * Eliminacao de interfaces graficas para reducao de erros operacionais.
  * Padronizacao de credenciais seguras, gerenciamento de chaves e controle de sessoes locais.
* **Estrategia de Ramificacao (Branching Strategy):**
  * Trabalho isolado em branches de funcionalidade (*feature branches*), blindando a estabilidade da branch principal (`main`).
  * Historico de commits atomicos, rastreaveis e autoexplicativos.
* **Rito de Integracao e Revisao por Pares:**
  * Submissao formal de Merge Requests (MR) documentados com justificativa tecnica de alteracoes e resolucao antecipada de conflitos.
* **Padronizacao de Codigo Limpo e Documentacao:**
  * Elaboracao de especificacoes tecnicas formais em `README.md`, expurgando informalidades ou emoticons em conformidade com as diretrizes do CEIA.

#### Entregaveis e Marcos Consolidados
* Pipeline de versionamento operacional no GitLab.
* Fluxo completo homologado: Criacao de branch -> Commit atomico -> Push remoto -> Abertura e revisao de MR -> Integracao com a branch principal.

#### Pontos de Fala (1ª Pessoa)
* *"Iniciei minha trajetoria consolidando uma governanca estrita de versionamento no GitLab, garantindo rastreabilidade absoluta de cada linha de codigo."*
* *"Trabalhei exclusivamente via linha de comando, estruturando branches de funcionalidade e submetendo todo o codigo a revisoes formais via Merge Requests."*

---

### Slide 2: Fundamentos de Engenharia de Prompt e Arquitetura de Instrucao

#### Objetivo Tecnico
Capacitacao e nivelamento em tecnicas avancadas de engenharia de prompt como alicerce preparatorio para a modelagem dos fluxos cognitivos e orquestracao dos agentes inteligentes do SISSA.

#### Topicos Centrais e Tecnicas Dominadas
* **Hierarquia e Contextualizacao de Mensagens:**
  * Diferenciacao estrita entre *System Prompt* (definicao de persona, escopo e regras inegociaveis) e *User Input* (solicitacao em tempo de execucao).
  * Blindagem contra injecoes de prompt e desvios de conduta do modelo.
* **Estrategias de Raciocinio e Exemplificacao:**
  * **Few-Shot Learning:** Insercao de pares contrastantes de exemplos (positivos e negativos) para calibrar a distribuicao de probabilidades do modelo.
  * **Chain-of-Thought (CoT):** Inducao de raciocinio passo a passo preliminar, elevando a consistencia logica em tarefas complexas.
* **Formatacao Sintatica Estrita:**
  * Delimitacao contextual usando tags XML e contratos formais de saida em JSON estruturado para consumo direto por ferramentas (*tool-calling*).

#### Entregaveis e Marcos Consolidados
* Framework experimental de prompts avaliado sobre tarefas cognitivas complexas.
* Protocolo formal de avaliacao de sensibilidade sintatica e determinismo em LLMs de fronteira.

#### Pontos de Fala (1ª Pessoa)
* *"Meu objetivo inicial foi dominar os fundamentos de engenharia de prompt necessarios para que os agentes operassem com determinismo matematico."*
* *"Foquei em tecnicas de Chain-of-Thought e Few-Shot para calibrar a logica e estruturacao estrita de saidas em JSON e XML para integracao nativa com APIs."*

---

### Slide 3: Validacao Experimental de Paradigmas de Prompting

#### Objetivo Tecnico
Avaliar empiricamente o impacto de diferentes paradigmas de prompt sobre o determinismo, a profundidade conceitual e a estrutura de respostas em tarefas complexas de raciocinio.

#### Comparativo Tecnico dos Paradigmas Testados
* **Abordagem 1 — Few-Shot + Chain-of-Thought (CoT):**
  * *Resultado:* Alta clareza didatica e respeito rigoroso ao formato de saida; tendencia a redundancias textuais deliberadas ao longo dos passos.
* **Abordagem 2 — Generate Knowledge + Prompt Chaining:**
  * *Resultado:* Maior profundidade tecnica e consistencia teorica global; a construcao previa de uma base de conhecimento eliminou ambiguidades conceituais.
* **Abordagem 3 — Zero-Shot + Paradigma ReAct (Reason + Act):**
  * *Resultado:* Resposta altamente adaptativa e orientada a acao, gerando arvores logicas de decisao sem necessidade de exemplos em memoria.

#### Conclusoes Arquiteturais e Trade-offs
* **Impacto do Generate Knowledge:** Identifiquei como o mecanismo de maior poder para evitar alucinacoes, forçando a LLM a ancorar fatos antes de responder.
* **Encadeamento (Chaining):** Essencial para pipelines multiagentes onde a saida de uma etapa atua como restricao estrita para a etapa subsequente.

#### Pontos de Fala (1ª Pessoa)
* *"Conduzi um benchmarking pratico comparando tres linhas arquiteturais de prompting sobre uma tarefa de alta densidade conceitual."*
* *"Minha conclusao empirica comprovou que o encadeamento de etapas estruturadas com geracao previa de conhecimento supera comandos unicos, servindo de base direta para o desenho dos nossos agentes."*

---

### Slide 4: Conteinerizacao do Pipeline de Dados OULAD e Persistencia Relacional

#### Objetivo Tecnico
Evoluir um pipeline de dados baseado exclusivamente em arquivos planos (CSV em memoria via Pandas) para uma arquitetura conteinerizada, desacoplada e resiliente, introduzindo persistencia relacional em PostgreSQL e ingestao idempotente.

#### Decisoes Arquiteturais e Engenharia de Dados
* **Orquestracao Multi-Container (Docker Compose):**
  * Gerenciamento declarativo dos servicos `db` (PostgreSQL), `downloader`, `loader` e `analyzer`.
  * Dependencias condicionais estritas: `service_healthy` (aguarda teste de conexao `pg_isready` do banco) e `service_completed_successfully` (aguarda download do dataset).
* **Persistencia e Protecao de Dados:**
  * Volume nomeado (`pgdata`) garantindo a integridade dos dados entre reinicializacoes.
  * Bind mount em modo somente leitura (`:ro`) para isolamento dos dados originais.
* **Microsservico de Carga Modular (`loader/`):**
  * `DatabaseManager`: Conexao resiliente com laco ativo de retentativa (*retry loop*) e validacao via `pool_pre_ping`.
  * `CSVReader`: Sanitizacao de nulos (`?`), conversao estrita de tipos e checagem de chave primaria composta.
  * `StudentRepository`: Ingestao atomica em duas etapas (Tabela de *Staging* seguida de `INSERT ... ON CONFLICT DO UPDATE`), alcancando **idempotencia perfeita**.

#### Validacao em Larga Escala (32.593 Registros)
* Ingestao e auditoria de 32.593 matriculas estudantis do dataset OULAD.
* Execucao de 4 queries analiticas em SQL validando taxas de aprovacao (37,93%), trancamento (31,16%), reprovacao por disciplina e identificacao de 3.914 discentes reincidentes.

#### Pontos de Fala (1ª Pessoa)
* *"Nesta sprint, eliminei a fragilidade de trabalhar com arquivos CSV soltos em memoria, desenhando uma arquitetura de dados profissional e conteinerizada."*
* *"Implementei um microsservico de ingestao resiliente em PostgreSQL com garantia de idempotencia: o pipeline pode rodar multiplas vezes sem duplicar um unico registro ou corromper o banco."*

---

### Slide 5: Arquitetura do Laco Cognitivo ReAct e Mitigacao de Falhas

#### Objetivo Tecnico
Formalizar a mecanica computacional do padrao **ReAct (Reasoning + Acting)** como motor cognitivo interno de cada agente inteligente, estabelecendo a mecanica de interceptacao de acoes e eliminando falhas de modelos puramente generativos.

#### O Ciclo de Execucao no Codigo da Aplicacao
* **Laco de Controle Ativo (`while loop`):**
  1. *Estado:* Injecao de historico conversacional e restricoes de *System Prompt*.
  2. *Thought (Pensamento):* Raciocinio explicito sobre a meta e selecao da ferramenta necessaria.
  3. *Action (Acao):* Interceptacao programatica da assinatura de chamada de ferramenta antes do envio ao usuario.
  4. *Observation (Observacao):* Execucao da ferramenta no PostgreSQL e devolucao dos dados reais ao contexto.
  5. *Final Answer:* Convergencia para a resposta final quando ha dados suficientes.

#### Diagnostico de Falhas Mitigadas
* **Prevencao de Alucinacoes:** Todo dado citado e extraido de fontes reais auditadas.
* **Tratamento de Falhas e Autorreflexao:** Capacidade do agente de reformular a estrategia caso uma consulta retorne vazia ou ocorra erro de API, evitando loops infinitos.
* **Distincao Estrutural:** O ReAct atua estritamente como o laco interno de execucao de cada agente, preservando o desacoplamento da comunicacao entre agentes.

#### Pontos de Fala (1ª Pessoa)
* *"Documentei a mecanica interna do ReAct, comprovando que ele e um laco de repeticao em Python que intercepta as acoes do modelo e executa consultas reais no banco de dados."*
* *"O ReAct e a salvaguarda que impede a IA de alucinar metricas discentes e permite auditar cada etapa do raciocinio antes de tomar uma decisao."*

---

### Slide 6: Engenharia de Features e Taxonomia de Risco Discente no OULAD

#### Objetivo Tecnico
Mapear e classificar sistematicamente os atributos relacionais do dataset OULAD em um ranking hierarquico de criticidade, definindo sinais precoces de abandono e hipoteses comportamentais para o Agente de Avaliacao de Risco Discente.

#### Taxonomia e Ranking Preditivo (As 4 Tabelas do OULAD)
* **1. Metricas Avaliativas (`studentAssessment`):**
  * *1º Lugar (Maior Preditor Isolado):* Ausencia de entrega da 1ª avaliacao continuada (`Missing TMA1`), configurando o sinal mais forte de desengajamento prematuro.
  * *2º e 3º Lugares:* Pontuacao abaixo de 40 pontos e entregas sistematicamente apos a data limite (`date_submitted > date`).
* **2. Metricas de Engajamento no AVA (`studentVle`):**
  * *1º Lugar (Sinal Mais Precoce):* Volume reduzido de cliques nas primeiras quatro semanas (`date <= 28`), denunciando discentes no quartil de risco.
  * *2º Lugar:* Intervalos de inatividade superiores a 10 dias consecutivos ("abandono silencioso").
  * *3º Lugar:* Acesso passivo concentrado apenas na pagina inicial do ambiente virtual.
* **3. Historico e Contexto (`studentInfo`):**
  * Reincidencia em reprovacoes anteriores (`num_of_prev_attempts > 0`) e indices de privacao regional (`imd_band`).
* **4. Ciclo de Ingresso (`studentRegistration`):**
  * Matricula tardia (`date_registration > 0`) e monitoramento do target formal de cancelamento (`date_unregistration`).

#### Pontos de Fala (1ª Pessoa)
* *"Estruturei a engenharia de features que alimenta os agentes, demonstrando que a evasao nao acontece repentinamente: ela e precedida por um periodo detectavel de abandono silencioso."*
* *"Identifiquei que o volume de cliques nas primeiras quatro semanas e a perda do primeiro prazo de avaliacao sao os dois maiores preditores de evasao discente de todo o OULAD."*

---

### Slide 7: Prospeccao Cientifica e Mapeamento de Conferencias para Publicacao

#### Objetivo Tecnico
Conduzir um levantamento sistematico de conferencias cientificas nacionais e internacionais (Qualis CAPES e indexadores internacionais) para submissao do artigo desenvolvido pelo time sobre **similaridade curricular e Processamento de Linguagem Natural (PLN)** no SISSA.

#### Metodologia e Criterios de Triagem
* **Bases de Prospeccao:** Monitoramento de *Call for Papers* (CFP) via WikiCFP, Sociedade Brasileira de Computacao (SBC), Google Scholar e Plataforma Sucupira.
* **Objeto de Publicacao:** Avaliacao comparativa entre metricas lexicas tradicionais (*Jaccard*, *Dice*, *Levenshtein*) e representacoes densas de *Embeddings* com similaridade por cosseno aplicadas a matrizes curriculares e trajetorias academicas.
* **Filtros Adotados:** Avaliacao por pares cega (*double-blind*), periodicidade, prazos compativeis e indexacao de impacto (IEEE, ACM, Springer, SBC OpenLib).

#### Matriz de Eventos Mapeados
* **STIL (Simposio Brasileiro de Tecnologia da Informacao e da Linguagem Humana):** Foco estrito em PLN e semantica vetorial (aderencia maxima para a discussao teorico-algoritmica das metricas).
* **SBIE / CBIE (Simposio Brasileiro de Informatica na Educacao):** Qualis A; referencia nacional para aplicacao de IA em politicas de permanencia discente.
* **EDM (International Conference on Educational Data Mining):** Conferencia de ponta internacional especializada em mineracao de dados educacionais em larga escala.
* **KDMiLe:** Foco rigoroso em algoritmos de aprendizado de maquina e mineracao de dados.
* **AIED / LAK:** Referencias globais em Learning Analytics e analise curricular automatizada.

#### Pontos de Fala (1ª Pessoa)
* *"Conduzi o levantamento sistematico das conferencias cientificas onde submeteremos o nosso artigo sobre similaridade curricular com PLN."*
* *"Mapeei duas avenidas estrategicas: eventos de PLN puro, como o STIL, para defender a solidez matematica das metricas de similaridade, e conferencias de ponta em dados educacionais, como SBIE e EDM, onde o impacto social do SISSA se destaca."*

---

### Slide 8: Desenvolvimento Autonomo do Agente de Perfil, Matricula e Governanca Etica

#### Objetivo Tecnico
Construir, de forma autonoma e completa, um agente inteligente com laço ReAct artesanal para consulta de perfil e matricula discente no OULAD, implementando salvaguardas rigorosas contra vazamento temporal de dados e vieses discriminatorios.

#### Arquitetura de Software e Desenvolvimento (`agente-adriel`)
* **Estrutura Modular Homologada:**
  * `tools.py`: Implementacao de tres ferramentas atomicas puras (`consultar_perfil`, `consultar_matricula` e `consultar_carga`).
  * `agent.py`: Laco ReAct manual com parse e validacao de JSON, teto de 5 iteracoes e recuperacao graciosa de erros sem travamento.
  * `main.py`: Interface interativa via terminal e testes deterministicos.
* **Integracao LLM:** Conexao com Google Gemini (`gemini-3.1-flash-lite`) via SDK `google-genai` com isolamento de chave no `.env`.

#### Salvaguardas Eticas e Mitigacao de Vieses
* **Protecao Contra Vazamento Temporal (*Target & Temporal Leakage*):**
  * O desfecho futuro (`final_result`) foi estritamente expurgado do acesso das ferramentas.
  * Parametro de corte temporal `ate_semana` obrigatorio em todas as consultas para impedir observacao de eventos futuros.
* **Guardrail Anti-Vies Demografico (*Fairness by Design*):**
  * Instrucao normativa inegociavel no *System Prompt* proibindo conclusoes de risco baseadas em dados socioeconomicos (`imd_band`), deficiencia ou idade.
  * Obrigacao de fundamentar qualquer parecer exclusivamente em metricas de engajamento e cumprimento do calendario academico.

#### Validacao e Testes Adversariais
* Submissao de cenarios indutivos buscando forcá-lo a emitir julgamento demografico; o agente refutou os estereotipos e respondeu estritamente com base nos dados objetivos de matricula e carga horaria.

#### Pontos de Fala (1ª Pessoa)
* *"Desenvolvi do zero o meu proprio agente cognitivo de perfil e matricula, implementando o laco ReAct artesanalmente em Python sem depender de frameworks prontos."*
* *"O ponto alto desta entrega foi a governanca etica: blindei o agente contra vazamento temporal com o parametro `ate_semana` e programei uma trava estrita contra vieses, impedindo que o modelo discrimine alunos por faixa socioeconomica regional ou condicoes pessoais."*
* *"Comprovei a robustez do agente por meio de testes adversariais no terminal, onde ele demonstrou total imparcialidade e rigor analitico."*

---

### Slide 9: Sintese dos Avancos e Transicao para a Demonstracao Pratica

#### Consolidacao da Maturidade de Engenharia
* **Infraestrutura e Dados:** Transicao completa de scripts isolados para pipelines de dados conteinerizados, com persistencia em PostgreSQL e idempotencia auditada.
* **Arquitetura Cognitiva:** Dominio teorico e pratico do padrao ReAct em agentes autonomos, com contratos estritos de entrada e saida.
* **Responsabilidade Etica e Cientifica:** Incorporacao de principios de *Fairness*, prevencao de vazamento temporal e plano de publicacao em conferencias de impacto.

#### Transicao para a Demonstracao Pratica
* Encerramento da secao metodologica e conceitual.
* Transicao para a apresentacao funcional do agente ao vivo em terminal.

#### Pontos de Fala (1ª Pessoa)
* *"Em sintese, consolidamos uma trajetoria completa: desde a governanca de versionamento no GitLab e conteinerizacao em Docker, ate o desenvolvimento de agentes ReAct com salvaguardas eticas reais."*
* *"Finalizo aqui a exposicao da arquitetura teorica e passo agora para a demonstracao pratica do agente rodando em tempo real."*
