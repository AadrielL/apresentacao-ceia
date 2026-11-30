# Estudos e Praticas no Projeto SISSA (Apresentacao Unificada — CEIA/UFG)

Aplicacao interativa de apresentacao em **React + TypeScript + Tailwind CSS v4 + Framer Motion** consolidando os estudos e prototipos desenvolvidos pela equipe no **Projeto SISSA (Sistema Integrado de Suporte ao Sucesso Academico — Sesu/MEC + UFG)**, composta por **56 slides** organizados por integrante e frente de estudo, culminando na arquitetura, benchmark e demonstracao ao vivo do **Agente de Calendario Academico (Frente Chatbot)**.

---

## Integrantes

* Adriel Morais
* Arthur O. Felipe
* Karyne Lima
* Kenneth Veras
* Rayssa de Oliveira

---

## Recursos Interativos e Visualizacao

* **Identidade Visual Dual Editorial:** Alternancia fluida entre slides escuros (`#111A2C` com acentos em Mint Teal `#4CE0C2`, Coral `#F47C5E` e Lavanda `#A5B8FA`) e slides claros (`#F5F2EB` com acentos em Verde-Petroleo `#1B7A6E` e Terracota `#C85A3F`).
* **Animacao Sequencial em 3 Etapas Reversiveis:** Materializacao progressiva (`1/3`, `2/3`, `3/3`) dentro de cada slide, executando a desmaterializacao reversa exata ao retroceder pelas etapas ou entre slides.
* **Diagramas e QR Codes Reais:** Orbitas animadas de dominio OULAD, cilindro relacional PostgreSQL, diagrama ReAct (`Reason -> Act -> Observe`), arvore de arquivos e QR codes escaneaveis para `promptingguide.ai/pt` e dataset oficial OULAD.
* **Comandos Copiaveis e Demonstracao ao Vivo:** Clique para copiar nos cards de Docker Desktop vs. WSL 2 (Slide 27), ferramentas do agente (Slide 51) e cenarios interativos de demonstracao (Slide 55).

---

## Controles de Navegacao

* **Celular / Touch / Mouse:** De um **toque duplo (ou duplo clique)** no **lado direito** da tela para avancar e no **lado esquerdo** para voltar, ou deslize horizontalmente (*swipe*).
* **`→`, `Espaco` ou `PageDown`:** Avanca na sequencia de 3 etapas do slide atual ou para o proximo slide.
* **`←` ou `PageUp`:** Reverte exatamente a etapa atual ou retorna ao slide anterior.
* **`Shift + →` / `Shift + ←`:** Salta diretamente para o proximo slide ou para o slide anterior.
* **`M`:** Alterna entre o modo sequencial em **3 Etapas** e o modo **Slide Direto**.
* **`G`:** Abre o indice visual de todos os 56 slides agrupados por integrante.
* **`F`:** Alterna o modo de tela cheia no navegador.

---

## Estrutura dos 56 Slides

* **Slides 01–02 (`Capa e Roteiro`):** Capa institucional com diagrama orbital IA e roteiro dos cinco integrantes.
* **Slides 03–07 (`01 · Arthur`):** Engenharia de Prompt, Anatomia de Contrato, Exemplo Didatico, Tecnicas Basicas e Guia Oficial.
* **Slides 08–23 (`02 · Karyne`):** Busca por Conferencias Brasileiras e Internacionais de IA, Call for Papers (CFP), Revisao as Cegas, Qualis-CAPES, Participacao de Estudantes de Graduacao, ENIAC/BRACIS/CTDIAC/STIL/KDMiLe, Fundamentos do GitLab, GitLab vs. GitHub e Vocabulario Git.
* **Slides 24–29 (`03 · Adriel`):** PostgreSQL Relacional, Imagem Docker & Dockerfile vs. Conteiner, Comparativo Com Docker vs. Sem Docker, Formas de Execucao (Docker Desktop vs. WSL 2 Ubuntu), Execucao Local vs. Servidor Remoto, e Esteira OULAD Conteinerizada com Persistencia (`pgdata`), Protecao `:ro` e Idempotencia (`Staging` + `Upsert` em 32.593 registros).
* **Slides 30–35 (`04 · Rayssa`):** Contexto Sesu/MEC + UFG (SISSA), Dataset OULAD, Fundamentos de Agentes, Ciclo ReAct (`R → A → O`), Arquitetura Orbital dos 5 Dominios e Panorama dos 5 Agentes da Equipe.
* **Slides 36–48 (`04B · Karyne · Agente AVA`):** Agente de Engajamento no Ambiente Virtual, Exemplos de Consultas, Tabelas OULAD, Estrutura Simplificada de Pastas, Responsabilidades dos Arquivos, Leitura em Chunks/Cache (`carregar_tabela()` / `confere_registro()`), Tres Ferramentas (`cliques_por_semana()`, `semanas_sem_acesso()`, `tipos_de_recurso()`), System Prompt, Contratos JSON, Alternancia Gemini/Ollama (`chamar_modelo()`), Fluxo Completo em 4 Etapas e Sintese.
* **Slides 49–56 (`05 · Kenneth`):** Recorte do Agente de Calendario Academico, Fluxo ReAct + Pydantic, Tres Ferramentas (`listar_avaliacoes`, `proxima_avaliacao`, `resumo_modulo`), Integracao Multi-provider (6 modelos), Qualidade & Benchmark de 180 Execucoes, Evidencias Preliminares, Demonstracao ao Vivo (3 cenarios) e Conclusao com Referencias.

---

## Conteudo do Repositorio

* **`src/`:** Codigo-fonte React 19, TypeScript, estilização Tailwind CSS v4, componentes de diagramas (`VisualDiagrams.tsx`), renderizador editorial (`SlideRenderer.tsx`), indice por integrante (`OverviewModal.tsx`) e dataset dos 56 slides (`deckSlides.ts`).
* **`docs/`:** Build estatico de producao publicado automaticamente via GitHub Pages.
* **`Apresentacao_Progresso_CEIA.pptx` / `ROTEIRO_APRESENTACAO.md`:** Materiais complementares de apresentacao.
