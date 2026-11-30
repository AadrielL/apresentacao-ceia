# Estudos e Praticas no Projeto SISSA (Apresentacao Unificada — CEIA/UFG)

Aplicacao interativa de apresentacao em **React + TypeScript + Tailwind CSS v4 + Framer Motion** consolidando o relatorio de estudos e prototipos desenvolvidos pela equipe no **Projeto SISSA (Sistema Integrado de Suporte ao Sucesso Academico — Sesu/MEC + UFG)**, unindo a base visual institucional aos slides finais de arquitetura, benchmark e demonstracao do **Agente de Calendario Academico (Frente Chatbot)**.

---

## Integrantes

* Adriel Morais
* Arthur O. Felipe
* Karyne Lima
* Kenneth Veras
* Rayssa de Oliveira

---

## Recursos Interativos e Visualizacao

* **Identidade Visual Dual Editorial:** Alternancia fluida entre slides escuros (`#111A2C` com acentos em Mint Teal `#4CE0C2`, Coral `#F47C5E` e Lavanda `#A5B8FA`) e slides claros (`#F5F2EB` com acentos em Verde-Petróleo `#1B7A6E` e Terracota `#C85A3F`).
* **Animacao Sequencial em 3 Etapas Reversiveis:** Materializacao progressiva (`1/3`, `2/3`, `3/3`) dentro de cada slide, executando a desmaterializacao reversa exata ao retroceder pelas etapas ou entre slides.
* **Diagramas e QR Codes Reais:** Orbitas animadas de dominio OULAD, cilindro relacional PostgreSQL, diagrama ReAct (`Reason -> Act -> Observe`) e QR codes escaneaveis para `promptingguide.ai/pt` e dataset oficial OULAD.
* **Interacao ao Vivo na Demonstracao (Slide 29):** Cards de consulta com copia rapida para area de transferencia e revelacao controlada do resultado esperado.

---

## Controles de Navegacao

* **`→`, `Espaco` ou `PageDown`:** Avanca na sequencia de 3 etapas do slide atual ou para o proximo slide.
* **`←` ou `PageUp`:** Reverte exatamente a etapa atual ou retorna ao slide anterior.
* **`Shift + →` / `Shift + ←`:** Salta diretamente para o proximo slide ou para o slide anterior.
* **`M`:** Alterna entre o modo sequencial em **3 Etapas** e o modo **Slide Direto**.
* **`G`:** Abre o indice visual de todos os 30 slides agrupados por integrante.
* **`F`:** Alterna o modo de tela cheia no navegador.

---

## Estrutura dos 30 Slides

* **Slides 01–02:** Capa Institucional e Roteiro Geral da Apresentacao
* **Slides 03–07 (`01 · Arthur`):** Engenharia de Prompt, Anatomia de Contrato, Exemplo Didatico, Tecnicas e Guia Oficial
* **Slides 08–13 (`02 · Karyne`):** Conferencias Cientificas, Call for Papers (CFP), Regras de Submissao, Fundamentos do GitLab e Fluxo Git
* **Slides 14–16 (`03 · Adriel`):** PostgreSQL Relacional, Conteinerizacao com Docker e Separacao de Servicos
* **Slides 17–22 (`04 · Rayssa`):** Contexto Sesu/MEC + UFG (SISSA), Dataset OULAD, Fundamentos de Agentes, Ciclo ReAct e Arquitetura dos 5 Agentes da Equipe
* **Slides 23–30 (`05 · Kenneth`):** Recorte do Agente de Calendario Academico, Fluxo ReAct com Pydantic, Tres Ferramentas (`listar_avaliacoes`, `proxima_avaliacao`, `resumo_modulo`), Integracao Multi-provider (6 modelos), Engenharia de Software & Benchmark de 180 Execucoes, Observacoes Preliminares, Demonstracao ao Vivo (3 cenarios) e Conclusao com Referencias

---

## Conteudo do Repositorio

* **`src/`:** Codigo-fonte React 19, TypeScript, estilização Tailwind CSS v4, componentes de diagramas (`VisualDiagrams.tsx`), renderizador editorial (`SlideRenderer.tsx`), indice por integrante (`OverviewModal.tsx`) e dataset dos 30 slides (`deckSlides.ts`).
* **`docs/`:** Build estatico de producao publicado automaticamente via GitHub Pages.
* **`Apresentacao_Progresso_CEIA.pptx` / `ROTEIRO_APRESENTACAO.md`:** Materiais complementares individuais de apresentacao.
