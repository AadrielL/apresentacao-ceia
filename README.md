# Apresentacao Tecnica de Progresso Semestral: CEIA / SISSA

Aplicacao web interativa em React, TypeScript, Tailwind CSS e Framer Motion desenvolvendo a apresentacao executiva do progresso tecnico semestral no Centro de Excelencia em Inteligencia Artificial (CEIA).

---

## Recursos da Apresentacao Interativa

* **Identidade Visual Clara e Contrastada:** Paleta combinando Branco Puro, Azul Quase Branco e Vinho Claro, com destaques tipograficos de alto contraste em Azul Marinho e Vinho Escuro.
* **Sequencia Animada em 3 Etapas por Slide:** Materializacao progressiva de cards e blocos de comando (etapas `1/3`, `2/3` e `3/3`), executando exatamente a animacao reversa ao retroceder pelos slides ou etapas.
* **Cards Interativos e Modal de Foco:** Efeito de elevacao e destaque ao passar o cursor, alem de expansao detalhada ao clicar em qualquer card.
* **Terminal CLI Integrado:** Comandos reais utilizados nas sprints com botao de copia rapida e painel retratil de validacao das saidas.
* **Iconografia Tecnica em SVG:** Badges vetoriais dedicados para Git, GitLab, Python, Docker, Docker Compose, PostgreSQL, Pandas, SQLAlchemy, Google Gemini, ChatGPT, WSL 2, pgAdmin, OULAD Analytics, Google Scholar, SBC, PLN e WikiCFP.
* **Notas do Orador em 1a Pessoa:** Painel retratil com o roteiro falado sincronizado por slide.

---

## Controles de Navegacao

* **Seta Direita (`→`), `Espaco` ou `PageDown`:** Avanca para a proxima animacao da pagina ou para o proximo slide.
* **Seta Esquerda (`←`) ou `PageUp`:** Reverte exatamente a animacao atual ou retorna para o slide anterior.
* **Clique em qualquer Card:** Abre o detalhamento em modo de foco (`ESC` fecha).
* **Tecla `N`:** Exibe ou oculta o painel de Pontos de Fala do orador.
* **Tecla `G`:** Abre o indice geral com miniatura de todos os 10 slides.
* **Tecla `F`:** Alterna o modo de tela cheia no navegador.

---

## Conteudo do Repositorio

* **`src/`:** Codigo-fonte React 19, TypeScript, estilos Tailwind CSS v4, dados dos 10 slides, icones SVG e componentes animados em Framer Motion.
* **`docs/`:** Build estatico de producao servido pelo GitHub Pages.
* **`Apresentacao_Progresso_CEIA.pptx`:** Versao em Microsoft PowerPoint (Widescreen 16:9) com notas do orador embutidas em cada slide.
* **`ROTEIRO_APRESENTACAO.md`:** Documento de texto consolidado com toda a narrativa tecnica da apresentacao.

---

## Estrutura dos Slides

1. **Slide 1:** Capa Executiva e Pilares Semestrais
2. **Slide 2:** Padronizacao de Fluxos de Versionamento e Governanca no GitLab
3. **Slide 3:** Fundamentos de Engenharia de Prompt e Arquitetura de Instrucao
4. **Slide 4:** Validacao Experimental de Paradigmas de Prompting (Estudo de Caso)
5. **Slide 5:** Conteinerizacao do Pipeline OULAD e Persistencia Relacional com PostgreSQL
6. **Slide 6:** Arquitetura do Laco Cognitivo ReAct e Mitigacao de Falhas
7. **Slide 7:** Engenharia de Features e Taxonomia de Risco Discente no OULAD
8. **Slide 8:** Prospeccao Cientifica e Mapeamento de Conferencias para Publicacao
9. **Slide 9:** Desenvolvimento Autonomo do Agente de Perfil, Matricula e Governanca Etica
10. **Slide 10:** Sintese dos Avancos e Transicao para a Demonstracao Pratica
