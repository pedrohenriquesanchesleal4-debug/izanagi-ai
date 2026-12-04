# Changelog

> All notable changes to the IZANAGI AI framework.

---

## [Unreleased]

### Fixed (achados rodando o Izanagi num pedido real)
- `izanagi run` com pedido que cita arquivo do projeto ("revisa src/Dropdown.css") liga leitura do repositório sozinho. Antes o executor rodava em `none`, respondia "não tenho acesso, cole o conteúdo" e o run saía PASS. `--agent-tools` e `IZANAGI_AGENT_CLI_TOOLS` continuam mandando; nunca sobe para `write` sozinho.
- Contrato de artefato reprova recusa por falta de acesso (declara que não lê os arquivos E devolve o pedido), em vez de aceitar como resposta.
- `rankSkills` deduplica aliases da mesma skill e desempata por cobertura do pedido: "revisa as animações" empatava `remotion-video`, `emil-kowalski` e `design` em 0.75 e o vídeo programático ganhava pela ordem do arquivo.

### Changed (custo de contexto)
- Subagentes do Claude pedem o servidor do Chrome por curinga (`mcp__claude-in-chrome__*`, formato documentado do campo `tools`) em vez de 13 nomes: a listagem de agentes de toda sessão caiu de ~9,2 mil para ~3,9 mil tokens somando global e projeto, e os agentes ganharam as ferramentas que a lista fixa não tinha (`get_page_text`, `resize_window`, `file_upload`).
- `izanagi budget --context` lista os 8 itens mais pesados do contexto fixo.
- Pacote do npm não leva mais `.claude/skills/*/data` (ninguém lê essa cópia: o export do consumidor gera a partir de `skills/`, o catálogo global a partir de `.skills/`): 3,76 para 3,57 MB.
- CI roda o teste do `skill-migrator` e os dois `--check` de deriva (skills e agentes).

### Added (design: fluxos do Emil Kowalski)
- `design` ganha a **Parte C, fluxos de trabalho** (`references.md`, C1 a C11), adaptada do restante de `emilkowalski/skills`: construir uma animação em sete decisões (C1), revisão estrita com dez padrões e decisão **Bloquear ou Aprovar** (C2), auditoria do app em 8 categorias com planos autocontidos em `plans/` para outro agente executar (C3), achar oportunidades com lista de recusados obrigatória (C4), remover animações com árvore de decisão e riscos de remoção (C5), protótipo com seletor de variantes de especificação literal (C6), movimento fluido da Apple com passagem de velocidade, projeção e borracha (C7), React Native e Expo com Reanimated, haptics e thread de UI (C8), diagnóstico de quadro perdido (C9), layout shift com vídeo antes e depois (C10) e vocabulário de movimento (C11). O `SKILL.md` tem o roteador "o pedido é um verbo? escolha o fluxo".
- `skills/design/scripts/shifts.cjs`: o script de layout shift do Emil (Slow 4G, cache desligado, 390 e 1440px, contorno vermelho no vídeo, `compare` lado a lado). Skills agora podem ter `scripts/`: o `skill-migrator` copia byte a byte para `.skills/` (e apaga o que saiu da fonte), o export do Claude leva para `.claude/skills/<nome>/scripts/` com marcador de proveniência no comentário da linguagem, e o catálogo global e a biblioteca do Antigravity já recebem pela cópia da árvore.
- `emil-kowalski`: lista curada de bibliotecas (Base UI, cmdk, Sonner, input-otp, Leva, motion, NumberFlow, torph, Cobe, Satori, Shiki, Liveline, Recharts, dnd kit, Virtuoso, Zustand, clsx, cva, next-themes) com o "como usar" e os desencontros para pegar, e o guia do Sonner (setup, chamadas, receitas, escada de estilo, tabela de problemas).
- Runtime acha `design` por relevância em pedido de movimento fora de site (sinônimos de domínio: animação, drawer, engasga, CLS, variações, Reanimated) e `emil-kowalski` em pedido de biblioteca de toast. Resolver com os nomes das skills do Emil como alias (`animate`, `review-animations`, `prototype`, `apple-design`, `animate-expo`, `fix-layout-shift`, `pick-ui-library`, `ask-sonner` e outros).
- Agentes: `qa` (cadeia `ui_motion_quality` e regra de layout medido e revisão C2 antes de aprovar UI), `techlead` (`ui_review`), `bug-hunter` (`ui_jank_layout_shift`), `animation` (`motion_review`, `motion_upkeep`, `variant_prototype`, `native_motion` e regra de fluxo por verbo) e `senior-engineer` (`native_motion`, `ui_component`). O modo padrão de toda CLI manda pedido-verbo de interface para a Parte C.

### Changed
- **`signature-experience` virou `design`**, a skill padrão de toda interface: site, landing, portfólio, lançamento (modo marketing, tudo da antiga skill) e app, dashboard ou componente (modo produto). `signature-experience` segue como alias em `core/skill-resolver.json` e no runtime (`LEGACY_SKILL_ALIASES`), então agente, cadeia ou projeto que cita o nome antigo continua funcionando; a pasta antiga saiu. O texto exportado para todas as CLIs diz que `design` é a skill padrão.
- `design`: Ofício de interface com os números do Emil Kowalski (duração por componente, curvas `cubic-bezier`, `scale(0)` proibido, origem no gatilho, `:active` com `scale(0.97)`, hover só com `(hover: hover) and (pointer: fine)`, só `transform` e `opacity`, movimento reduzido é menos e não zero, `tabular-nums`, `65ch`, `clip-path`, blur de 2px no crossfade), matriz de frequência de uso unificada ao limite de movimento do marketing, coreografia e gestos, verificação em câmera lenta, com dado extremo, de estabilidade de layout (CLS) e de mobile nativo, aprendizado de gosto gravado no `DESIGN.md` e o formato de revisão Antes, Depois, Por quê. Detalhe em `references.md` (partes A e B, com índice no topo).
- `emil-kowalski` passa a guardar só o acabamento de superfície e a escolha de primitivos; as regras de movimento moram em `design` (uma verdade por regra). Corrigidas as curvas de saída que recomendavam `ease-in`.
- `design` entra nas cadeias dos agentes de UI (orchestrator, animation, senior-engineer, discovery, form-engineer e adversarial-critic).

### Added
- `THIRD_PARTY_NOTICES.md` com a licença MIT de `emilkowalski/skills` (conteúdo adaptado e reescrito em português nas skills `design` e `emil-kowalski`).
- `signature-experience` é a skill padrão de todo site: o runtime a coloca primeiro (`domain-policy`) em pedido de landing, site, portfólio, lançamento ou página de vendas quando o nó usa skills visuais, e ela sai quando o usuário diz o estilo que quer ("estilo brutalista", "no estilo de X", "parecido com", "inspirado em", "usando meu design system") ou pede "simples" ou "sem animação". Chains web de orchestrator, senior-engineer, animation e discovery começam por ela, e a regra está no modo padrão de toda CLI.
- `signature-experience`: mesa de produção P1 a P12 (o que um estúdio faz e a IA pula, medido em Apple, Lusion, Igloo, Metalab, Lando Norris, Casa Momo, Arc e Delta Cafés), 6 direções de estúdio, receitas E17 a E25 (universo por variante, cursor que revela, mundo 3D com câmera que viaja, física ao clique, saída em gênio, túnel, carrossel em arco, janela de mídia, índice que vira herói), pipeline de imagens geradas por IA, extração de marca existente, checklist de landing que vende e regras para React/Next.js (`useGSAP`, estado no React, ilhas `use client`).
- CLI avisa em 1 linha quando o setup global falta ou está numa versão anterior ao pacote (o npm 11 já pede aprovação de scripts de instalação), e `izanagi setup --help` mostra ajuda em vez de executar.
- Subagentes do Claude Code que "não rodavam comandos": 8 agentes (`agent-architect`, `discovery`, `docs`, `pm`, `product-reasoner`, `professor`, `researcher`, `skill-architect`) estavam sem `Bash` no `tools:` e agora têm, igual ao OpenCode, que já liberava bash para todos. E o export grava em `.claude/settings.json` (projeto e global) um `permissions.allow` conservador com leitura do git e os scripts de verificação (teste, tipos, lint, build) e o CLI `izanagi`, porque subagente em segundo plano não consegue responder a pedido de permissão e a chamada era negada. Só acrescenta regras que faltam: nunca remove nem reordena as do usuário e não toca em `deny`. Ficam de fora `rm`, `git push`, `git reset`, `npm install` e `npx`.
- Agentes do Claude Code ganham as ferramentas do Claude in Chrome (`ToolSearch` e `mcp__claude-in-chrome__*`) no `tools:` do subagent. Antes, o `tools:` explícito escondia MCP e `ToolSearch`, e o orquestrador não conseguia abrir o navegador (só o agente `claude`, com `*`, conseguia). Nome inexistente é ignorado, então é seguro sem a extensão.
- `signature-experience`: receitas E13 (capítulos de tela cheia, um objeto por serviço), E14 (palavras em órbita que formam a frase), E15 (recorte do sujeito invadindo a grade de produtos) e E16 (mapa de módulos com fio de luz); camadas A8 (nav em pílula), A9 (frase em 2 tons) e A10 (wordmark gigante no rodapé); seção "Outras direções" com Editorial claro P&B e Serifa de alta-costura. Vistas nos 8 salvos mais recentes de Pedro (4 eram design de página).
- `signature-experience`: receitas E10 (frase partida ao redor de um objeto que acende), E11 (título atrás do recorte do sujeito) e E12 (abertura com a marca e anotações no objeto), vistas nos 8 últimos salvos de Pedro, e a regra "Limite de movimento" (contrapeso: movimento que atrapalha o uso é pior que página parada, vinda das críticas "ai slop" a um antes/depois de site).
- Economia de contexto: com a instalação global (`izanagi setup`) presente, `izanagi init` não copia mais agentes, skills nem comandos para `.claude/` do projeto (o Claude Code lê os dois escopos e a lista dobrava, uns 6 mil tokens por sessão) e o `CLAUDE.md` do projeto dispensa a tabela de 23 agentes (12,9 KB para 9,4 KB). Sem instalação global, o comportamento é o de antes.
- Commit limpo: `izanagi init` (e o `postinstall`) grava no `.gitignore` do projeto um bloco marcado com segredos (`.env`, `.env.*` menos `.env.example`, chaves, credenciais) e com os artefatos do Izanagi e dos adaptadores de CLI que existem no projeto. Idempotente, preserva o que o usuário escreveu e nunca ignora `AGENTS.md`/`CLAUDE.md` autorais. O modo padrão do orquestrador (projeto e instalação global) e o `RULES.md` 6.1 ganharam a regra: `.gitignore` antes do commit, `git rm --cached` no que já estiver rastreado, `git add` pelo nome.
- `signature-experience`: camada de acabamento A1 a A7 (entrada coreografada, herói em 3 planos, grão e luz no cursor, palavra-chave em metal, microinteração, costura entre seções, toda imagem servindo ao conceito), com receitas e a prova em 3 quadros.

### Fixed
- `signature-experience`: a receita de cards empilhados usava `gsap.to` com `filter`, que parte de `none` e é interpolado como `brightness(0)`: o card ficava preto no meio do scroll. Agora usa `fromTo`.

## [3.24.25]: 2026-11-24

### Added
- `signature-experience`: receitas E7 (figura de partículas que segue o mouse e vira poeira), E8 (cursor com rastro de caracteres), E9 (botão com shader próprio) e o "briefing de página em 1 parágrafo", formato observado nos prompts de bibliotecas comerciais: conceito + 3 a 4 interações nomeadas, escrito e mostrado ao usuário antes de codar.

> 3.24.24 ficou presa no fluxo de staging do npm (publicação exige 2FA); mesmo conteúdo republicado como 3.24.25.

## [3.24.24]: 2026-11-24

### Added: instalação global, pronto em qualquer projeto e qualquer CLI
- **`npm i -g izanagi-ai` configura a máquina sozinho** (postinstall global) e `izanagi setup` refaz quando quiser. Sem `izanagi init` por projeto:
  - Claude Code: `~/.claude/{agents,skills,commands}` + `~/.claude/settings.json` com `agent: orchestrator` (mesclado, hooks e modelo do usuário preservados) + bloco marcado no `~/.claude/CLAUDE.md`.
  - Antigravity: plugin `izanagi` instalado (via `agy plugin install` ou cópia + `config.json`) com a biblioteca de skills + bloco no `~/.gemini/GEMINI.md`.
  - OpenCode: `~/.config/opencode/agent/*.md` + `default_agent: orchestrator` + bloco no `~/.config/opencode/AGENTS.md`.
  - Codex: `~/.codex/AGENTS.md` + `~/.codex/agents/`.
  - Catálogo único em `~/.izanagi/skills` (com `references.md` na raiz de cada skill).
  - Cursor, Copilot e Kimi não têm arquivo de configuração global documentado: continuam por projeto (`izanagi init`).
- Conferido nesta máquina num diretório sem nenhum arquivo do Izanagi: Claude Code abre como `orchestrator` e acha o catálogo global; OpenCode lista `default_agent: orchestrator` e os especialistas como subagentes.
- `signature-experience`: biblioteca de receitas de efeito E1 a E6 (objeto 3D de produto, matéria com granulado, tipografia cinética, ladrilhos diagonais, orbe de elementos, retrato com mapa técnico), no formato "copiar e integrar" das bibliotecas comerciais de prompts.

### Fixed
- Catálogo v2 guarda referências em `references/references.md`, mas as skills dizem "references.md nesta pasta": biblioteca do plugin e catálogo global ganham a cópia na raiz (`flattenReferences`), e os agentes aceitam os dois caminhos.

## [3.24.23]: 2026-11-24

### Changed: orquestrador por padrão em qualquer CLI
- **`izanagi init` gera adaptador para toda CLI instalada**, não só a primeira detectada (`detectInstalledClis` lê o PATH sem executar nada; `IZANAGI_SKIP_CLI_DETECTION=1` desliga). Antes, instalar de dentro do Claude Code deixava o projeto sem nada para Antigravity e OpenCode.
- **Claude Code:** `.claude/settings.json` recebe `"agent": "orchestrator"` (mesclado, sem apagar chaves do usuário nem trocar um agente já escolhido). Conferido com `claude -p` sem `--agent` num projeto novo: entrou como orchestrator, delegou ao `qa` e leu `signature-experience` + `references.md`.
- **OpenCode:** `opencode.json` recebe `"default_agent": "orchestrator"`.
- **Antigravity, Codex, Cursor, Copilot, Kimi** (sem configuração de agente padrão): seção "Modo padrão: Orquestrador do Izanagi" no documento sempre carregado de cada um (`GEMINI.md`, regra `always_on`, `.codex/instructions.md`, `.cursor/rules`, `copilot-instructions.md`, `kimi.md`) e no `AGENTS.md` do projeto.
- **Referências:** todos os agentes e o modo padrão mandam ler o `references.md` da skill quando ela citar ou quando precisar de exemplo/receita/direção visual; para landing, o de `signature-experience` é obrigatório. O limite "até 8 skills" nos agentes virou "1 a 3 por tarefa".

## [3.24.22]: 2026-11-24

### Fixed (design genérico)
- **As próprias skills empurravam o visual de IA.** `anti-ai-slop`, `design-directions`, `impeccable` e `web-design-guidelines` recomendavam Fraunces/Instrument Serif, fundo creme/papel quente e rótulos mono em caixa-alta: o "Claude look" de 2026. Removido e substituído por escolha pelo conceito do negócio.
- **Runtime:** a direção `editorial-warm` (#FAF6F0 + serif + terracota + 01/02/03) virou `Tactile Material Motion`, derivada do material do produto. `auditVisualQuality` ganhou a regra `ai-tasteful-default-cluster` (3+ sinais da geração 2 sem foto real e sem movimento próprio reprova).
- **Claude Code:** agentes citavam skills em `skills/<nome>/SKILL.md`, caminho que não existe em projeto consumidor; agora `.claude/skills/<nome>/SKILL.md`. Os 103 `references.md` citados pelas skills passam a ser exportados. O agente `orchestrator` recebe a política de despacho (não encerrar com subagente rodando) e o formato de briefing.
- 9 nomes de skill quebrados em agentes (`requirements`, `architect`, `db`, `a11y`...) trocados pelos nomes reais; teste novo impede regressão.

### Added
- Skill `signature-experience`: conceito visual próprio + momento de assinatura + técnicas de movimento (scroll scrub, caminho SVG, odômetro, WebGL, cards empilháveis) + prova por screenshot. `references.md` com a direção **Premium Noir & Gold**, estudada quadro a quadro em duas landings brasileiras de alto ticket, com receitas de código.
- `anti-ai-slop`: tabela da Geração 2 (G1 a G12), cluster Codex, hábitos de movimento e scanner executável no navegador.
- Conferido com run real no Claude Code: landing de masterclass gerada pelo orquestrador saiu no estilo Noir & Gold, com trilha dourada desenhada pelo scroll, odômetro, contagem regressiva e faixa diagonal; scanner com 1 sinal, sem erro de console.

## [3.24.21]: 2026-11-24

### Added (2ª rodada, a partir dos vídeos salvos)
- Skills `web-design-vocabulary` (efeitos de scroll, 8 arquétipos de hero, fontes de componentes como 21st.dev e React Bits), `design-md` (design system em DESIGN.md), `obsidian-vault-ops` (cofre com FILA/GERADOS, briefings e revisão semanal), `setup-recommender` (setup mínimo e auditoria de budget de contexto) e `lead-finder` (prospecção por intenção pública, humano envia).
- `grilling` no formato grill-me: rodadas, resposta sugerida em toda pergunta, veredito vale/não vale. `plan-cold-review` no padrão elefante e peixinhos (2 a 3 revisores frios em paralelo, comentário por passo).
- `anti-ai-slop`: placar dos 20 sinais de app genérico. `continuous-improvement`: lições só com evidência (propor, sondar, compor). `prompt-engineering`: pirâmide objetivo, pesquisa, entrevista, exemplo. `security-swarm-audit`: SSTI (`{{7*7}}`) e credencial de banco em container.
- Briefing padrão ao delegar (objetivo, onde olhar, decidido, exemplo, skills, o que devolver) no orquestrador do Claude Code e do Antigravity.
- Plugin do Antigravity carrega o catálogo inteiro em `library/` (fora da listagem, custo zero de contexto); fora de projeto com Izanagi os agentes leem as skills de lá. Conferido: orquestrador global leu `impeccable` e `anti-ai-slop` da biblioteca num diretório vazio.

### Fixed (2ª rodada)
- `plugin.json` e `skills.json` nunca eram atualizados pelo export (JSON não carrega o marcador de gerado). `writeJsonIfOurs` reconhece o conteúdo gerado e reescreve; arquivo do usuário segue preservado.

### Fixed
- **Antigravity (`agy`) não usava os especialistas nem as skills**: o export gravava os 22 especialistas em `.gemini/subagents/` e `.agents/plugins/izanagi/subagents/`, pastas que o agy não lê, então `invoke_subagent` não os encontrava e o orquestrador virava chatbot. Agora orquestrador e especialistas são agentes nativos em `.agents/agents/*.md` (especialistas com `mainAgent: false`, `subagent: true`), conferido no agy 1.5.12 com um run real: o orquestrador delegou ao `qa`, ambos leram skills, escreveram arquivos e rodaram o teste.
- **Tools inválidas no agy**: `grep_search` e `find_by_name` não existem no agy e eram descartadas em silêncio; a allowlist usa só nomes reais. Removido o parâmetro inventado `EnableWriteTools`.
- **Regra do workspace descartada**: `.agents/rules/izanagi-core.md` não tinha `trigger:` e o agy a ignorava. Agora `trigger: always_on`.
- **Skills fora do budget de contexto**: `skills.json` apontava para `skills/` e `.skills/` (o mesmo catálogo duas vezes) e as skills do Izanagi caíam na lista "excluded due to context budget". Agora aponta para um catálogo só; o orquestrador traz a tabela de roteamento embutida e manda ler skill pelo caminho.
- **Claude Code: descrições de skill estouravam o budget de listagem** (117 descrições, ~24k chars): as últimas apareciam só com o nome. `compactSkillDescription` mantém "o quê" + "Use quando" (~157 chars em média). Corpo da skill segue fiel.
- **`izanagi doctor --target antigravity` em projeto consumidor** procurava os adapters dentro de `.agents/.agents/`. Agora checa `.agents/agents/`, nomes de tool desconhecidos e `trigger:` da regra.
- **Gasto de token por política**: "delegar é o padrão" e "seguir a chain completa de 3 a 9 skills" viraram "delegar quando o especialista agrega" e "1 skill primária + até 2 de verificação" (RULES.md regra 3 e CLAUDE.md gerado).

### Added
- Skills `find-skills` (roteador de 1 a 3 skills por tarefa), `grilling` (interrogatório de plano), `plan-cold-review` (revisão por agente sem contexto), `security-swarm-audit` (caça + refutação, 5 portas de app feito com IA), `site-launch-checklist` (entrega, SEO em 3 blocos, buscadores de IA), `codebase-map` (mapa persistente do repo) e `task-playbook` (processo, caixa e prova).
- `economia-tokens`: seção de ferramentas externas (filtro de terminal, context-mode, compressão, grafo do código).

## [3.24.15]: 2026-10-21

### Added
- **Execution Controller Central (`src/runtime/orchestration/execution-controller.ts`)**: estado explícito da execução (`ExecutionStateSnapshot`), separação explícita de fases (`planning`, `execution`, `validation`, `recovery`, `finalization`), estratégias proporcionais (`fast | standard | deep` + suporte a `--mode fast|standard|deep`), detector de estagnação baseado em evidências observáveis e Circuit Breaker progressivo em 5 níveis.
- **Deduplicação e Cache de Tool Calls por Revisão do Workspace**: normalização recursiva de argumentos (`normalizeToolArgs`, `hashToolArgs`), reuso automático de leituras idempotentes (`fs.read`, `project.survey`) enquanto o workspace não sofre mutação, invalidação imediata após `fs.write`/`project.materialize` e bloqueio de repetições idênticas de tools que falharam.
- **Classificação Detalhada de Erros (14 Categorias) e Backoff com Jitter / `Retry-After`**: `classifyDetailedError()`, `parseRetryAfterMs()` e `computeBackoffWithJitter()` integrados ao `Healer` e ao `Orchestrator`.
- **Observabilidade de Controle de Execução**: novos eventos estruturados (`plan.created`, `tool.started`, `tool.completed`, `tool.repeated`, `agent.handoff`, `progress.detected`, `stagnation.detected`, `retry.scheduled`, `budget.warning`, `budget.exhausted`, `validation.failed`, `run.cancelled`) e telemetria no `izanagi trace` e `izanagi doctor --deep`.

### Fixed
- **Convergência de Retentativas de Validação/Verificação (`formatValidationCorrection`)**: reprovações de schema e da `VerificationEngine` agora injetam os critérios exatos reprovados em `node.metadata.correction` antes do retry, eliminando retentativas cegas com o mesmo prompt.
- **Classificação Léxica Sem Falsos-Positivos de Substring (`classifyTask` e `resolveChainForCategory`)**: fronteiras de palavra (`\b`) impedem que termos como `"capital"` acionem a categoria `backend` (`"api"`), perguntas diretas desativam `project.survey` desnecessário, e tarefas comuns de `senior-engineer` mapeiam para `chains.feature` (3 skills) em vez de cair no fallback `chains.saas` (6 skills).
- **Proteção da Memória e do `DecisionJournal` Contra Falhas de Infraestrutura/OAuth**: erros exclusivos de autenticação/ambiente externo (`401 OAuth session expired`, `executor indisponível`) abortam imediatamente na 1ª tentativa sem contaminar estatísticas de agentes/modelos na memória e sem injetar `testResults=1` sintético quando todos os nós obrigatórios falharam.

## [3.24.14]: 2026-10-19

### Added
- **Consolidação em 7 Perfis Centrais de Execução (`CORE_EXECUTION_PROFILES`)**: mapeamento formal dos 23 agentes especializados em 7 perfis canônicos (`commander`, `builder`, `frontend-designer`, `researcher`, `reviewer`, `security-reviewer`, `educator-docs`) em `src/runtime/registry/capabilities.ts`, preservando 100% da retrocompatibilidade por aliases na CLI, SDK e adapters.
- **Skill Runtime Centralizado com Progressive Disclosure em 3 Níveis e Proveniência (`src/runtime/skills/runtime.ts`)**: carregamento sob demanda em 3 níveis (`metadata`, `instructions`, `references`), cache em memória com hash `SHA-256`, vocabulário de sinônimos de domínio (`DOMAIN_SKILL_SYNONYMS`), proteção contra path traversal e relatório completo de proveniência (`candidate` → `selected` → `resolved` → `loaded` → `injected` → `validated` / `dropped`) registrado no nó e no trace.
- **Design Intelligence Pipeline & Auditor Visual Anti-AI-Slop (`src/runtime/design/intelligence.ts`)**: inferência de direção estética bespoke por nicho (`editorial-warm`, `clinical-swiss`, `fintech-institutional`, `devtools-oled`, `kinetic-creative`, `ecommerce-atelier`, `modern-product`), `TasteMatrix` com 8 estados obrigatórios de componentes, substituição do template único forçado `bg-zinc-950` no Blueprint/CLI e validador determinístico `auditVisualQuality()` integrado aos schemas de artefato `direction` e `design-system`.
- **Governança Estrita na Agent Factory (`src/runtime/factories/agent-factory.ts`)**: método `assessNeed()` que verifica cobertura pelos perfis/agentes e skills existentes antes de criar novos agentes, sanitização de permissões (`least-privilege`) e modo efêmero (`persist: false`) no `Orchestrator` para impedir poluição de `agents/generated/` durante execuções e testes.

### Fixed
- **Preservação de Skills Explícitas do Nó em `buildNodePrompt`**: skills atribuídas explicitamente pelo `Planner`/`Commander` (`explicitSkills`) têm prioridade `node-contract` e nunca mais são descartadas silenciosamente quando o prompt do usuário não contém o slug literal da skill.
- **Reconciliação de Versões Documentais (`3.24.14`)**: sincronização de `README.md`, `CHANGELOG.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `SYSTEM.md`, `RULES.md` e `AGENTS.md` com `package.json`, além de inclusão do `CHANGELOG.md` em `DOC_VERSION_BANNERS`.

## [3.24.3 – 3.24.13]: 2026-10-01 a 2026-10-18

### Added & Fixed
- Suporte ao adaptador Antigravity (`GEMINI.md`, `.agents/rules/`, `.agents/skills/`), memória vetorial híbrida local, cláusulas de execução obrigatória de skills nos adapters multi-CLI e carregamento cirúrgico de até 8 skills simultâneas por tarefa.

## [3.24.2]: 2026-09-23

### Fixed
- O gate de release executa o build e a suíte completa diretamente, evitando a falha específica do sandbox de instalação no runner Node 24.
- O CI raiz também evita lifecycle scripts durante `npm ci`, mantendo o build determinístico em checkout limpo.

## [3.24.1]: 2026-09-23

### Fixed
- O workflow de publicação agora instala dependências com `npm ci --ignore-scripts` antes do build, evitando falha do `postinstall` quando `dist/` ainda não existe em checkout limpo.

## [3.24.0]: 2026-09-11

### Added
- Grounding explícito para claims de pesquisa, com trecho literal (`span`) preservado no `EvidenceRegistry` e claims sem grounding sinalizadas para revisão.
- QA visual anti-slop: auditorias agora exigem Matriz de Taste, composições estruturais distintas, estados completos e uma interação memorável.
- Compatibilidade do skill migrator com frontmatter CRLF no Windows, coberta por teste de regressão.

## [3.23.0]: 2026-09-10

### Fixed (o run terminava sem entregar o trabalho que já tinha pago)
- **A degradação pedia aprovação humana no batch que grava o arquivo, e ele custa zero token.** Medido: um run orchestrated produziu cinco artefatos válidos (relatório de 7,4KB, análise de 13,7KB, remediação de 23,7KB), zero retries, e terminou sem gravar nada porque a escada de degradação chegou em `require-human-approval` exatamente na etapa `materialize`/`deliver`. Todo o custo tinha sido pago; a pausa impediu a única parte de graça, que era a entrega. O degrau passa a valer só para batch que CONSOME modelo: pausar um batch de custo zero não protege orçamento nenhum.
- **A unidade de planejamento por nó estava 40% abaixo do real.** `AGENT_CLI_TOKENS_PER_NODE` era 18.000, medido num nó isolado. Num grafo de verdade, com survey no contexto e chain de skills, um nó de specialist custa ~26.500 (106.140 em 4 chamadas) e ~29.400 com retentativa (147.140 em 5). O valor passa a ser o TOPO da faixa observada (30.000), e não a média, porque o erro não é simétrico: teto folgado não gasta um token a mais (quem limita dinheiro é `--max-cost`, cobrado sobre custo medido), enquanto teto curto aborta o run depois de todo o custo já ter sido pago. Piso recomendado: 65.000 por nó sem tools.
- **O `agent-routing` registrado não era o agente que rodava.** O trace e o Decision Journal gravavam o topo de um ranking paralelo (`SkillResolver.rankAgents`, que existe para outra pergunta: gerar agente novo?), enquanto o grafo executava o agente escolhido pelo capability matching do Commander. Não ficava só no relatório: o planejamento CONSULTA esse journal para tirar agentes da disputa, então o registro errado envenenava o run seguinte. Agora o que vai para o journal é o agente do plano, com as alternativas do ranking preservadas como contexto.

### Fixed (modo orchestrated: o grafo completo não fechava)
Encontrados rodando `izanagi run --mode orchestrated` de verdade, um defeito por vez, cada um escondendo o seguinte. Testes em `artifact-integrity.test.ts` e `executor-budget.test.ts`.

- **Um artefato podia ser uma transcrição de ferramenta ENCENADA, e ser entregue como resposta.** Com `--agent-tools none` (nenhuma tool no subprocesso), o nó de auditoria gravou onze linhas no formato `**Tool Call: rg -il "jwt"**` / `Status: Completed` / `Terminal:`, citando `src/runtime/security/tokens.ts` e `webhookSecurity.ts` — dois arquivos que não existem neste repositório. Sem tools o modelo não leu nada: ele encenou a leitura. Só o schema de `security-report` pegou, por exigir estrutura; no kind `raw`, que não exige campo nenhum, a encenação teria sido gravada no `--output` como a resposta do run. Agora `validateArtifact` reprova artefato cuja narração de ferramenta é o texto inteiro (regra de PROPORÇÃO: uma resposta legítima pode citar um comando, não pode ser só a citação), e o contrato do executor sem tools passa a dizer explicitamente para não emitir transcrição nem inventar conteúdo de arquivo.
- **O prompt não dizia o contrato que a verificação ia cobrar.** A linha era "Artefato esperado deste nó: `security-report` (conteúdo estruturado)" e a verificação exigia `severity`, `vulnerabilities`, `remediation` e 300 caracteres. O nó falhou nas duas tentativas por "4 critério(s) obrigatório(s) reprovado(s)", escrevendo sobre o assunto certo na única forma que podia adivinhar. `artifactRequirementLine` deriva a exigência do próprio `ARTIFACT_SCHEMAS`: cobrar um contrato que não foi comunicado não mede o agente, mede a sorte.
- **`not-contains "TODO"` reprovava português, terceira instância da mesma falha.** O check é case-insensitive por default, então "todos os endpoints" num relatório correto disparava "saída sem TODO (zero stub/checklist)". Novo campo `wholeWord` em `contains`/`not-contains`, aplicado a marcadores (`/^[A-Z]{3,}$/`) junto de `caseSensitive`; termo que não é palavra (`"// implement later"`, `"[ ] checklist"`) segue como substring, que é a única busca que faz sentido para ele. A mesma regra foi para o `forbidden` de `validateArtifact`.
- **O healing era decorativo: a fase `recovery` não pagava uma retentativa.** Medido: `recovery` fechou em 16.420/16.420 tentando reexecutar um nó de ~20.000 tokens. O runtime decidia curar, tentava, e morria no orçamento antes de chamar o modelo. Duas causas: a fase `planning` reservava de 5% a 15% do teto e **nunca gasta um token** (o Commander é determinístico), enquanto `recovery` ficava com 10%; e o piso do executor dimensionava só a `execution`. Os pesos foram rebalanceados para onde o gasto acontece de fato, e o piso ganhou uma segunda conta (`minTokensPerRetry`) que só se aplica onde o modo permite retentar.
- **O teto contava só nós de kind `agent`.** Um grafo orchestrated tem também `evaluator`, que chama modelo: o run recebeu teto para 3 nós tendo 4, e morreu no último (124.553 de 117.000) depois de quase todo o trabalho feito. Agora conta todo nó que não seja `tool`, `gate` ou `approval` — os três que o orchestrator resolve sem chamar modelo.
- **Recusa do CLI hospedeiro virava 400 caracteres de JSON cru e queimava retentativa.** Um processo que termina com `duration_api_ms: 0` e uso zero não chegou à API: é quota, autenticação ou indisponibilidade, e retentar não devolve nenhuma das três. `describeFailure` lê o envelope e diz isso em uma linha; `classifyFailure` marca como `non-recoverable`, antes da regra de `tool` que casaria com "exit code" e mandaria retentar.

### Fixed
- **`izanagi run "..."` sem flag nenhuma não entregava nada pelo caminho sem API key.** O executor `claude-cli` existia e funcionava desde a v3.22.0, mas o comando mais básico do framework terminava em `HUMAN_REQUIRED` com "teto de tentativas esgotado" e zero arquivo gravado. Medido rodando de verdade, não inferido. Três defeitos empilhados, cada um escondendo o seguinte:

  1. **O teto do run era de outra era.** `budgetForMode('direct')` dá 2.000 tokens; um nó deste executor foi medido em ~20.000, porque o CLI hospedeiro cobra o próprio system prompt (4.095 tokens) em toda chamada. Os dois números nunca tinham sido reconciliados: o aviso de orçamento só disparava para quem passasse `--budget` baixo à mão, e quem não passava nada caía num teto ainda menor. Novo `CommanderInput.minTokensPerNode`, derivado do executor detectado em `buildExecutionPlan` e aplicado ao teto do run e ao contrato de cada nó que CONSOME modelo (nó de tool é determinístico e continua em zero). `--budget` explícito continua vencendo: um teto que o usuário declarou é decisão dele.
  2. **O piso recomendado era a média medida.** 30.000 vinha de dividir 18.000 pela fatia da fase `execution` (0,65). Média não é piso: execuções do mesmo objetivo gastaram 19.799, 20.706 e 20.114 tokens, e a fatia varia com a complexidade (0,7 / 0,65 / 0,6). `recommendedBudget` passou a ser calculado: consumo medido, mais folga de variância declarada (`AGENT_CLI_VARIANCE_HEADROOM`), dividido pela MENOR fatia possível (`MIN_EXECUTION_PHASE_SHARE`). Piso: **39.000** sem tools, **148.000** com `read`. Trocar uma falha por orçamento por outra não seria conserto.
  3. **A varredura anti-stub reprovava português.** `/TODO/i` casava como substring, então "todo", "toda" e "todos" marcavam o artefato como código inacabado: uma implementação correta de `validarCPF`, com testes, foi recusada porque um comentário dizia "rejeita CPFs com todos os dígitos iguais". Num framework escrito em pt-BR isso não é caso de borda, é o caso comum. Os três marcadores viraram `\bTODO\b`, `\bFIXME\b` e `\bXXX\b`, com fronteira de palavra e sensíveis a caixa: marcador de stub é escrito em caixa alta por convenção, então nada de detecção real se perde.

  Verificado de ponta a ponta na mesma máquina, sem chave, sem modelo local e sem flag: `PASS`, score 1, entrega gravada em disco, 20.114 tokens de 39.000, custo medido $0.0326.

### Fixed (escolha de agente)
- **O runtime escolhia o agente errado em 7 de 14 objetivos comuns.** O roteamento de MODELO por papel estava correto e verificado; a pergunta ao lado, QUAL agente atende o objetivo, não tinha teste nenhum e errava metade. Medido contra o catálogo real dos 22 agentes: `automation-engineer` para "Escreva a função validarCPF", `skill-architect` para uma migration Postgres e também para uma auditoria OWASP, `adversarial-critic` para "Definir a arquitetura de um SaaS multi-tenant", `ai-engineer` para uma landing page. Eram quatro causas independentes, e cada uma tem agora um teste que quebra se voltar (`agent-selection.test.ts`, 10 casos, incluindo a tabela de despacho com 12 objetivos):

  1. **Domínio do agente era inferido também das skills e das chains.** Uma skill de apoio na lista bastava para o agente "cobrir" o domínio dela: o agente `database` cobria `[database, security, debugging, architecture]` por carregar `security-privacy`, `error-recovery` e `architecture-patterns`; o `security` cobria cinco domínios; o `automation-engineer`, sete de onze. Com quase todo agente cobrindo quase todo domínio, casar domínio deixou de separar candidato. A fonte agora é o que o agente É (`role`/`name`) mais o que ele DECLARA saber fazer (`capabilities`). Uma skill diz o que ele USA no caminho, não o problema que resolve.

  2. **A relevância léxica saturava, e o empate caía no alfabeto.** `semanticRelevance` pontua pela especificidade média do termo casado: um único termo longo em comum já devolve ~0.8. "Escreva a função validarCPF em TypeScript" dava exatamente 0.81 para `automation-engineer` e para `senior-engineer`, e o desempate era `localeCompare` do id. Todo despacho errado observado terminou num agente alfabeticamente inicial, que é a assinatura desse empate. Nova `capabilityCoverage`: a nota é COBERTURA (fração dos termos significativos do objetivo que o alvo casa), com verbo genérico de pedido fora do cálculo (era o "criar" que dava 0.67 ao `skill-architect` num objetivo de banco), casamento por prefixo a partir de 5 caracteres (`postgres` casa `postgresql`) e canonização pt/en dos termos que decidem o roteamento (sem ela, `arquitetura` não casava a descrição em inglês do `architect`, e `revisar` não casava `Code Review` do `techlead`). `semanticRelevance` fica intacta para o ranking de skills, que é outra pergunta.

  3. **As penalidades de custo e amplitude eram subtrativas, calibradas para a escala antiga.** Um desconto fixo de 0.08 valia ~10% sobre notas que saturavam perto de 0.8; sobre cobertura real vale 27%, e passou a DECIDIR o ranking em vez de desempatá-lo, chegando a zerar candidatos com evidência positiva. Agora são fatores multiplicativos: valem a mesma fração em qualquer escala e nunca aniquilam a evidência. Empate cai em critério com significado antes do alfabeto (agente mais estreito, depois mais barato).

  4. **O papel era um portão, não uma preferência.** `pickAgent` filtrava por papel e aceitava o que sobrasse, por pior que fosse: "Definir a arquitetura de um SaaS multi-tenant" ficava com `skill-architect` (0.115) tendo `architect` (0.380) na mesa, porque o arquiteto é `commander`. Agora o papel cede quando o candidato dele está muito abaixo do melhor de todos (`ROLE_PREFERENCE_RATIO`), e o teto de custo continua protegido por quem realmente paga a conta, o Budget Controller.

### Added
- **`domains` declarável no JSON do agente**, com precedência sobre a inferência, inclusive quando é lista vazia: declarar o campo é optar por não ser inferido. É o que dá endereço aos agentes transversais. `adversarial-critic`, `evaluator`, `techlead`, `professor`, `pm`, `agent-architect` e `skill-architect` declaram `[]`: um crítico que menciona "problemas de arquitetura" não é um arquiteto, e era assim que ele ganhava do `architect`. `docs` declara `docs`, `discovery` declara `research`, `ai-engineer` declara `ai`.
- **Domínio `ai`** na tabela bilíngue (`llm`, `rag`, `embedding`, `vector db`, `tool-calling`, `mcp`, `prompt engineering`). O `ai-engineer` era o único agente sem domínio próprio, e por isso disputava (e às vezes ganhava) frontend e devops. A regex deixa "agente", "orquestrar" e "prompt" sozinhos de fora de propósito: com eles, "projetar um agente novo" cairia aqui em vez de no `agent-architect`.
- **Piso de evidência (`MIN_EVIDENCE`) no capability matching.** Abaixo dele o que casou foi um termo de apoio solto, e devolver esse agente é pior que não devolver nenhum: quem chama tem um default declarado. Medido: "Revisar este PR antes do merge" não tem specialist com evidência, e sem o piso a busca por papel devolvia `database`.

### Verificação
- **909 testes, 905 passando, 0 falhando, 4 skipped** com motivo declarado (os `polyglot` que dependem de shebang, medidos no Windows em 2026-09-10). Os 10 casos novos incluem a tabela de despacho: 12 objetivos reais contra o agente esperado, que era o gate ausente enquanto a escolha errava metade.

---

## [3.22.1]: 2026-09-09

### Fixed
- **No Windows, o binário que o `cargo build` produz nunca era encontrado.** `checkRustBin` montava o caminho como `target/{release,debug}/<nome>`, e no Windows o cargo emite `<nome>.exe`: um binário que ESTAVA no disco era reportado como "não encontrado em target/{release,debug}". Agora a busca tenta os sufixos da plataforma (`''` e, no Windows, `.exe`), com o nome sem extensão sempre primeiro para não mudar nada em Linux/macOS, onde é o único nome que existe.
- **No Windows, a venv do Python também nunca era encontrada.** `venvPythonPath` era `python-engine/.venv/bin/python` fixo, e `python -m venv` no Windows põe o interpretador em `.venv/Scripts/python.exe`. Dois componentes ficavam falsamente ausentes por causa do nome de uma pasta: a venv, e o `ast-analyzer` logo atrás dela ("venv ausente — impossível verificar import"). A lista de layouts é ordenada por plataforma e mantém `bin/python` no Windows, que existe em ambiente híbrido (MSYS/Git Bash).
- **A suíte escondia três falhas atrás de uma.** Quatro testes de `polyglot` dependem de EXECUTAR um script com shebang (bin Rust que responde `--version`, interpretador de venv, e o caminho `--strict` que depende dos dois), e o Windows não executa shebang. Só um deles aparecia como falho: nos outros três a asserção estourava depois do fim do teste e chegava como `unhandledRejection`, então o relatório dizia "1 fail" no arquivo e nomeava apenas o quarto. Agora os quatro são `skip` com o motivo escrito, e a descoberta que importa em cada plataforma ganhou teste próprio: `.exe` do cargo e `.venv/Scripts/python.exe`, ambos verificando que o componente sai `ok` e que o detalhe do `ast-analyzer` deixa de culpar a venv.

### Verificação
- **899 testes, 895 passando, 0 falhando, 4 skipped** com motivo declarado (medido em 2026-09-09, no Windows). É a primeira rodada verde nesta plataforma: o `polyglot` era o único vermelho havia várias versões, e o motivo não era o Rust ausente, eram dois caminhos de arquivo que só valiam em POSIX.

---

## [3.22.0]: 2026-09-09

### Added
- **`izanagi run` executa sem API key e sem modelo local.** Novo executor `claude-cli` (`src/runtime/llm/agent-cli.ts`): `AgentCLIAdapter` implementa `ModelAdapter`, entra no `LLMClient` como qualquer provider e atravessa run/SDK/`models`/juiz semântico/arena sem que nenhum chamador mude. A diferença é que ele não fala HTTP: spawna um agente de codificação **já instalado e autenticado na máquina** (hoje o `claude`, Claude Code CLI) em modo print. Detecção por PATH sem shell e sem `which`/`where` (`findExecutable`, com PATHEXT no Windows, onde o binário é `claude.exe`). Zero configuração: se o binário está lá, o provider aparece.

  O motivo de existir é de ALCANCE, não de arquitetura. O runtime já planejava, roteava por papel, verificava por evidência, curava e replanejava; sem chave configurada ele executava os nós com `createHeadlessProducer`, que SIMULA o artefato. Quem não quisesse colar uma chave nem subir um modelo local tinha um planejador, não um runtime.

- **As flags do CLI hospedeiro viraram os controles do runtime.** Modelo do papel para `--model`; teto de custo restante do run para `--max-budget-usd`; política de tools para `--restricted` + `--tools`; escrita de arquivo em opt-in para `--permission-mode acceptEdits`; sem estado residual entre nós para `--no-session-persistence` e `--strict-mcp-config`; telemetria para `--output-format json` (`usage` + `total_cost_usd`). Os três ids de modelo do catálogo (`claude-haiku-4-5`, `claude-sonnet-5`, `claude-opus-5`) foram validados contra o CLI instalado, que rejeita id desconhecido localmente e de graça (`[claude-code:unrecognized_model]`).

- **`--agent-tools none|read|write`** (e `IZANAGI_AGENT_CLI_TOOLS`): política de tools do EXECUTOR, distinta de `--allow-tool` (que governa os nós de tool do grafo). Default `none`: nenhuma tool, nenhum shell, nenhum settings do projeto carregado. `read` libera `Read/Grep/Glob` e dá grounding real no repositório; `write` acrescenta `Write/Edit`. `Bash` não entra em nenhuma das três, e `write` exige o valor literal, sendo o único ponto do adapter que autoriza alteração de arquivo. Exposto também no SDK (`agentTools`).

- **`izanagi export --cli claude --global`: os agentes e skills passam a valer em TODO projeto.** Agente e skill são descobertos por PROJETO, então abrir a CLI em outro diretório (ou num subdiretório) não encontra nenhum dos 22 agentes nem a biblioteca de skills, e a conclusão natural de quem vê isso é que o framework não funciona. O escopo pessoal instala em `~/.claude/{agents,commands,skills}` e **nunca** escreve `~/CLAUDE.md`: esse arquivo é a memória global de quem usa, e sobrescrevê-lo injetaria a descrição de um framework em todo repositório aberto. Só existe para `--cli claude`, a única CLI aqui cujo diretório de usuário é lido em todo projeto: fingir suporte para as outras criaria arquivos que nada leria. Junto veio a separação entre FONTE e DESTINO no exportador (`ClaudeExportOptions.sourceDir`), que sempre foram o mesmo `baseDir` — sem isso, exportar para `~/` leria agentes de `~/agents`, não encontraria nada e gravaria um `.claude/` vazio que parece instalado.

- **O agente do nó passa a ter voz no modelo que vai rodar.** Os 22 agentes core declaram `model` no próprio JSON (`sonnet` em 20 deles, `opus` em `agent-architect` e `skill-architect`), o `AgentCapabilityRegistry` já expunha isso como `modelHint` e o roteamento **nunca lia o campo**: "o orquestrador escolhe o modelo de cada agente que ele comanda" era verdade pela metade, porque o papel escolhia e o agente não opinava. `ModelRouter.tierForHint` traduz o hint para tier e `routeForRole` o aceita, com precedência: pin do usuário (`--model`, config `roles`, `IZANAGI_MODEL_*`) > hint do agente > default do papel. O hint é TIER e não id de modelo, e é isso que o mantém provider-agnostic. Num grafo real: `agent-architect` sai em `claude-opus-5`, o `qa` em `claude-sonnet-5`, a avaliação em `claude-haiku-4-5` — e o Commander que decidiu isso é determinístico, então a assimetria não custa token nenhum para ser calculada.

- **Seção "Executor" no `izanagi doctor`** e linha de executor no `izanagi run`/`izanagi models`: qual dos três caminhos (chave, modelo local, CLI de agente) está disponível AGORA, com o motivo quando não está. Antes, "modo headless" era algo que se descobria vendo o run simular.

### Changed
- **Custo MEDIDO passa a vencer custo estimado.** `NodeProduction.costUsd` (novo campo opcional no retorno do producer) sobe o `total_cost_usd` reportado pelo executor até o Budget Controller, e `--max-cost` passa a ser cobrado sobre o gasto real em vez da tabela de preço do catálogo. Quando o executor não mede, o estimador de sempre continua valendo: um número medido e um número estimado não podem ocupar o mesmo campo sem se confundirem.
- **`ExecutionBudget.remainingUsd`**: o teto que ainda cabe no run desce até o executor, que sabe recusar por conta própria (`--max-budget-usd`). O degrau mais confiável do Budget Controller é o que o processo executor também conhece.
- **Chave do cache de resposta ganhou a política de tools** (esquema `v1` para `v2`). A mesma pergunta respondida com leitura do repositório não é a mesma resposta que sem leitura, e servir uma pela outra seria um hit que mente sobre a evidência que produziu o artefato.
- **Catálogo default do router: 5 para 6 providers.** Sem entrada de catálogo o roteador nunca teria modelo a escolher, e "adapter disponível" sem "modelo disponível" seria uma cura que não cura nada.

### Fixed
- **O survey do projeto reprovava qualquer repositório que contivesse a palavra "TODO".** `project-survey` é saída CAPTURADA do disco (nomes de arquivo e primeiras linhas do README), e a varredura anti-stub media o vocabulário do projeto varrido em vez do texto do modelo: o run abortava no PRIMEIRO nó com `artefato inválido (project-survey)`, e o survey vem ligado por default em qualquer diretório com cara de projeto. `capturedOutput: true` nos schemas `project-survey` e `materialization` (um recibo de escrita com `out/TODO.md` na lista tinha o mesmo destino). A marca não é anistia geral: texto autoral com stub continua reprovado, e há teste para os dois lados.
- **A verificação de build escrevia ~700 arquivos na raiz do repositório.** `verify-build` criava o sandbox em `<repo>/tmp-sandbox-test` e limpava na ÚLTIMA linha do try: qualquer erro antes disso, ou um `rmSync` que falhasse no Windows com arquivo em uso, deixava a instalação simulada inteira sem rastro no git. Era metade do "800 arquivos alterados" que aparecia no `git status`. Agora o sandbox nasce em `os.tmpdir()` e a limpeza roda nos dois caminhos: verificação de build não escreve na árvore que ela verifica.
- **O espelho de assets em `.agents/` era criado dentro do próprio repo do framework.** `writeRootDocs` tinha a guarda `isFrameworkRepo` desde a v3.21.0; `installToProject` não, e é ele que copia agentes, skills e engines — ~700 arquivos duplicando o que o repositório já É, condenados a divergir do original (e a resposta para "por que existem duas pastas de agentes?" e "por que o `AGENTS.md` dentro de `.agents/` está desatualizado?"). O que é legitimamente rastreado ali (os `*.yaml` derivados do ADR-005) nunca veio desta função e segue intacto.
- **3.517 diretórios temporários acumulados no TEMP do usuário.** Quase toda suíte cria o próprio `mkdtempSync` e nenhuma remove: `izanagi-mem` (384), `izanagi-tools` (264), `izanagi-dash` (240), `izanagi-artifacts` (240), `izanagi-approvals` (216)... Novo `scripts/clean-temp.ts` (`npm run clean:temp`) varre por PREFIXO conhecido, só no primeiro nível de `os.tmpdir()`, e roda dentro do `npm test` logo depois do build. A varredura vem ANTES do runner de propósito: `&&` não executa o comando seguinte quando a suíte falha, e `;` não existe no `cmd.exe` — um `posttest` pularia exatamente na rodada que mais deixou lixo. Com a limpeza na frente, o acúmulo fica limitado a uma rodada em vez de crescer sem fim. Um limpador que apaga o que não criou seria pior que o vazamento: cada prefixo termina em `-`, e há teste verificando que `izanagi-memorias-do-usuario` NÃO casa `izanagi-mem-`.
- **O teste de capacidades cobrava dos agentes gerados o que só os core declaram.** `capability-fields.test.ts` varria também `agents/generated/`, onde a AgentFactory grava agentes criados em tempo de run; esses nascem sem `model`/`evaluation` por construção, então bastava alguém rodar `izanagi run` no repositório para o teste ficar vermelho por um motivo que não é regressão.

### Security
- **Nada de shell.** `spawn` com argv em array e `shell: false`: o objetivo do usuário entra como dado, nunca como texto interpretado por um shell. Há teste com metacaracteres de shell no objetivo verificando que o texto chega íntegro e nada é executado.
- **Prompt por stdin, nunca por argv.** O system prompt de um nó com chain de skills passa de 30KB e o limite de linha de comando do Windows é 32.767 caracteres para o comando inteiro: por argv, o run quebraria justamente nos nós mais ricos. Vai em blocos delimitados (`izanagi:instructions`, `izanagi:task`), com `--append-system-prompt` carregando só o contrato curto que diz como tratá-los.
- **Guarda de recursão.** Um `izanagi run` disparado de dentro de uma sessão do agente pode spawnar o agente (profundidade 0 para 1); o filho recebe `IZANAGI_AGENT_CLI_DEPTH+1` e no teto o adapter fica `configured: false`, degradando para headless com aviso em vez de estourar no meio do grafo. `killTree` mata a árvore do processo (no Windows `child.kill()` deixaria os netos vivos consumindo cota de um run já cancelado).
- **Executor suprimido dentro de test runner.** `NODE_TEST_CONTEXT` presente desliga o adapter: sem isso, qualquer teste que chame a CLI em processo passaria a gastar cota real de quem rodou `npm test`. Medido: um teste de compatibilidade de flag saiu de milissegundos para 28 segundos de chamada de modelo. `IZANAGI_AGENT_CLI_IN_TESTS=1` libera, para quem quer justamente um teste de integração.
- `IZANAGI_AGENT_CLI_DISABLED=1` desliga o executor por completo; nenhuma política usa `--dangerously-skip-permissions`, e há teste que verifica sua ausência no argv.

### Medições
- System prompt do próprio CLI hospedeiro: **20.848 para 4.095 tokens** de entrada com `--restricted --tools ""` (US$ 0,042 para US$ 0,005 na mesma pergunta). É o default do adapter.
- Nó de specialist com chain de skills: **~18.000 tokens** com `tools=none`; **~68.000** com `tools=read` (47.390 in / 20.310 out, porque o agente faz várias voltas de tool antes de responder, ~3,8x). Daí o piso recomendado de `--budget`: 30.000 e 105.000, avisado pela CLI quando o teto declarado fica abaixo.
- Run real de ponta a ponta sem nenhuma chave configurada: `izanagi run senior-engineer --task "validarCPF..." --output out` terminou **PASS, score 1**, 15.747 tokens, com `Tools: model:claude-cli` no trace e o arquivo entregue em disco contendo TypeScript executável.

### Limitação conhecida (medida, não estimada)
- **Grounding real não é grounding completo.** Com `--agent-tools read`, o executor leu o repositório de verdade (acertou `3.21.1`, a versão exata do `package.json`) e ainda assim afirmou 5 providers onde havia 6, citando "linhas 16-84" de um array que vai até a linha 112, com a entrada nova na linha 99. É comportamento de modelo, não do runtime, e é exatamente por isso que a Verification Engine e os critérios de aceite continuam sendo o que decide se um artefato passa.
- **A AgentFactory grava em `<cwd>/agents/generated/`** um agente derivado do texto do objetivo. Rodando dentro do próprio checkout do framework, isso deixa lixo na árvore de agentes do repositório, que foi o que quebrou o teste de capacidades acima.

### Verificação
- **897 testes, 896 passando** (medido em 2026-09-09, no Windows; 47 novos: detecção de binário, política de tools, argv, stdin, parse de fixtures REAIS capturadas do CLI v2.1.266, spawn de verdade contra um CLI falso, injeção de shell, exit code, timeout, cancelamento, profundidade, supressão em teste, chave de cache, piso de orçamento e as duas regressões corrigidas). O único vermelho era `polyglot`, corrigido na 3.22.1 (não era o Rust ausente: eram dois caminhos de arquivo que só valiam em POSIX).

---

## [3.21.1]: 2026-09-08

### Fixed
- **O `CLAUDE.md` gerado apontava para o que o `AGENTS.md` da raiz deixou de ter.** O bullet "Fonte da verdade" dizia que o `AGENTS.md` servia "só para: comandos avançados de dev, estrutura completa de pastas, release flow", e são exatamente as seções 3, 4, 5 e 9, que a v3.21.0 passou a omitir da versão de consumidor. Ponteiro pendurado criado pela própria correção: a instância de IA seguinte abriria o arquivo procurando o que não está lá. Agora o bullet separa os dois endereços — o `AGENTS.md` da raiz (catálogo de agentes e regras universais) e `.agents/AGENTS.md` (a referência completa do framework) — e diz que a segunda descreve o repositório do framework, não necessariamente o projeto. Só o exportador do Claude carregava essa frase; os outros cinco apontam para o `AGENTS.md` como referência canônica, o que continua verdade.
- **Quatro adapters de skill em `.claude/skills/` estavam atrás da fonte** (`conversion-copywriting`, `economia-tokens`, `editorial-layout`, `payments-billing`): a `description` e seções inteiras existiam em `skills/<name>/SKILL.md` e não no adapter. Re-sincronizados pelo próprio `izanagi export --cli claude`.

### Verificação
- **850 testes, 849 passando** (medido em 2026-09-08, no Windows; 1 novo travando o ponteiro do `CLAUDE.md`). O vermelho segue sendo só `polyglot`.

---

## [3.21.0]: 2026-09-08

### Fixed
- **`izanagi init` entregava a autodescrição do framework como se descrevesse o projeto de destino.** `installer.ts` copiava `AGENTS.md`, `SYSTEM.md` e `RULES.md` LITERALMENTE do pacote para a raiz do projeto do consumidor, e esses três são os documentos de desenvolvimento do repositório-fonte: o `AGENTS.md` manda rodar `cargo test --workspace`, `npm run build` e `(cd packages/sdk && npm test)`, e descreve a árvore `src/`/`crates/`/`packages/`. Num projeto que só instala o pacote nada disso tem referente, e a instância de IA seguinte lê comandos que não rodam e procura pastas que não estão lá. O caminho era automático: `postinstall` chama `installToProject` com todos os packs em todo `npm install izanagi-ai`, então o documento errado não dependia de ninguém digitar `izanagi init`. Encontrado rodando `/init` do Claude Code num workspace consumidor.
- **A raiz do projeto passa a receber um `AGENTS.md` com a forma DELE.** `buildConsumerAgentsDoc()` deriva da fonte por SELEÇÃO de seções (1, 2, 6, 7, 8 valem em qualquer projeto) e omite as que descrevem o repo-fonte (3 Arquitetura Poliglota, 4 Comandos de Desenvolvimento, 5 Estrutura do Framework, 9 Release Flow), acrescentando só o que a fonte não pode saber: que este projeto consome o framework, e quais comandos existem aqui (`npx izanagi doctor|list|skill search|agent inspect|export|run`). Derivar em vez de reescrever é deliberado: prosa duplicada é prosa para divergir, que é o defeito que a correção fecha. O espelho fiel continua em `.agents/`, que é onde `resolveFrameworkRoot` o procura.
- **Seção universal podia carregar afirmação que só vale no repo-fonte.** A seção 1 dizia "Este repositório É o framework (não um app que o usa)" e apontava para a seção 3, ausente na versão de consumidor: uma frase falsa dentro de uma seção correta, contradizendo o próprio documento três parágrafos acima. O mecanismo é declarativo (`<!-- izanagi:source-only -->` na fonte, removido pelo builder) porque heurística de frase removeria prosa correta e deixaria passar a errada.
- **`init` destruía documento de raiz escrito à mão.** O `copyFileSync` sobrescrevia `AGENTS.md`/`SYSTEM.md`/`RULES.md` existentes sem uma linha de aviso. Agora arquivo sem o `GENERATED_MARKER` é de quem o escreveu e não é tocado (a CLI diz que manteve); arquivo com o marcador é regenerado, que é a mesma regra que o `izanagi export` já seguia.
- **Rodar `init` dentro do próprio checkout do framework não toca mais os documentos de raiz.** `isFrameworkRepo()` reconhece o repo-fonte pelo nome no `package.json`. Sem isso a correção seria pior que o bug: a versão de consumidor apagaria as seções 3/4/5/9, que ali descrevem o projeto de verdade.
- **`references/` ia no tarball e não era instalado em lugar nenhum.** `cli/commands/run.ts` monta `<baseDir>/references/` e injeta as referências curadas no prompt, e `cli/blueprint.ts` faz o mesmo. Com `.agents/` como `baseDir` de projeto inicializado e nenhum pack copiando o diretório, a injeção existia e nunca encontrava arquivo nenhum, em projeto nenhum. Entrou no pack `core`.
- **`.izanagi/izanagi.config.json` declarava `version: '2.1.0'` fixo no código**, com o framework em 3.20.x: dezoito minors de diferença, num arquivo de configuração de todo projeto. Passa a ler a versão real do pacote. Número que se reporta é número que aconteceu, inclusive quando o número é a versão.
- **`AGENTS.md` afirmava "764 testes" em dois lugares.** O medido é 849. O arquivo é justamente um dos que iam verbatim para a raiz de todo consumidor: o drift que o `HANDOFF.md` combate estava sendo empacotado e distribuído.

### Added
- `isFrameworkRepo(root)` e `buildConsumerAgentsDoc(packageDir)` exportados de `installer.ts`.

### Verificação
- **849 testes, 848 passando** (medido em 2026-09-08, no **Windows**; 11 novos em `installer-consumer-docs.test.ts`). O vermelho segue sendo só `polyglot`, que depende de shebang.
- `node dist/scripts/verify-build.js`: instalação em sandbox com os 12 packs, `AGENTS.md` da raiz gerado na forma do consumidor.
- Consumidor de verdade (`package.json` sem relação com o framework, todos os packs, como o `postinstall` faz): `izanagi doctor` sai **PASSED, 0 erros, 0 warnings**, e o `AGENTS.md` gerado tem zero ocorrência de `cargo test`, `packages/sdk` ou "Este repositório É o framework", e zero vazamento do marcador `source-only`.

### Compatibility
- Nenhuma breaking change de API. Muda o CONTEÚDO do `AGENTS.md` que o `init` escreve na raiz de um projeto consumidor, e passa a preservar os três documentos de raiz quando escritos à mão. Quem versionou o `AGENTS.md` gerado verá um diff na próxima execução de `init`/`postinstall`.

---

## [3.20.1]: 2026-09-08

### Fixed
- **`project.test` não executava nada no Windows, e a v3.20.0 foi publicada assim.** `spawn('npm.cmd', …, { shell: false })` sai `EINVAL`: desde o CVE-2024-27980 o Node recusa lançar `.cmd`/`.bat` sem shell. O `try/catch` do arquivo transformava o throw em `error` com `passed` ausente, o que é o comportamento correto para "não medi". O efeito, porém, era o item 1 da v3.20.0 (a métrica de teste vinda de um exit code) degradar para "não medi" em toda máquina Windows. Os dois testes de exit code de `project-test.test.ts` falhavam lá e passavam no Linux, e a Verificação da v3.20.0 afirmava "837, 837 passando" a partir de uma medição feita só no Linux, listando um único vermelho conhecido de Windows quando eram três.
- **O conserto não custa a garantia do arquivo.** As duas saídas óbvias (`shell: true` e `cmd.exe /d /s /c`) recolocariam um interpretador de comandos no caminho, que é exatamente o que `shell: false` remove. A escolhida é outra: `resolveNpmCli()` acha o entrypoint JS do npm (ao lado do `node` no Windows, em `../lib/node_modules` em Unix) e o `spawn` passa a ser `process.execPath` com o npm como argumento de arquivo: sem shell, e com o binário mais confiável disponível, que é o mesmo node que executa o runtime. Se nenhum layout resolver, o chamador fica com o binário `npm` do PATH e o `EINVAL` volta a ser reportado como erro: "não medi" continua sendo ausência de `passed`, nunca reprovação.
- **`TestRunner` ganhou `execFile`/`execArgs`, e o rótulo continua sendo o comando.** O que vai ao `spawn` e o que vai ao artefato deixaram de ser o mesmo par: `command`/`args` seguem `npm test --silent` nas duas plataformas, porque `node …/npm-cli.js test` diria COMO, não O QUÊ.

### Verificação
- **838 testes, 837 passando** (medido em 2026-09-08, no **Windows**). O único vermelho é `polyglot: bin Rust presente com --version barato`, anterior à rearquitetura: a fixture escreve um binário falso com shebang bash, e o Windows não honra shebang nem executa arquivo sem extensão conhecida. Continua aberto porque consertá-lo exigiria um condicional de plataforma, e o número deixaria de ser o mesmo nos dois sistemas.
- O teste novo ("o que vai ao spawn nunca é um `.cmd`, e o rótulo continua sendo o comando") trava o motivo, não só o sintoma: afirma que o binário do `spawn` é `process.execPath` e que nenhum `.cmd` chega lá.

### Compatibility
- Nenhuma breaking change. `TestRunner.execFile` e `.execArgs` são opcionais, e `command`/`args` mantêm o valor de antes.

---

## [3.20.0]: 2026-09-05

### Rodada de fechamento dos catorze itens abertos (2026-09-05)

A auditoria de 2026-09-04 fechou doze tetos sem caller e deixou **catorze itens
abertos**, cada um com critério de pronto escrito no `RUNTIME-PENDING.md`. Esta
rodada fecha os catorze. O padrão que eles compartilhavam continua sendo o mesmo
que o `HANDOFF.md` diz combater, agora numa segunda forma: não é o limite
declarado que nada aplica, é a **evidência declarada que ninguém produz** —
métrica de teste vinda de um texto que um agente escreveu, critério de aceite
que fala da forma e nunca do pedido, memória que se escreve e não se lê, journal
que se lê e não se consulta.

### Added
- **`project.test` e o check `exit-zero`: a métrica de teste passa a vir de um exit code.** A camada determinística tinha oito checks e nenhum executava nada; `testResults` vinha de um artefato `test-results` que um AGENTE escreveu, ou seja, do mesmo processo que deveria estar sendo testado. Com `--verify-tests`, o nó `verify-tests` roda o comando de teste do PROJETO no fim do grafo e `passed` é `exitCode === 0`, decidido pelo sistema operacional. **Isto não afrouxa o isolamento do `code.execute`:** a diferença é a fonte do comando. No `code.execute` o código vem do modelo, e por isso roda sem subprocesso, sem env herdado e sem rede confiável; aqui o comando vem do manifesto do projeto, o binário sai de uma allowlist fixa do runtime, o `spawn` é `shell: false` (sem expansão, sem `&&`, sem pipe) e nenhum campo de entrada carrega comando. Opt-in porque executa um processo do projeto com o ambiente herdado: a mesma confiança de digitar `npm test`.
- **`--acceptance`: o critério do usuário passa a ser cobrado.** Todo critério era derivado do SCHEMA do artefato, então "adicionar paginação em GET /users" não produzia nenhum critério sobre paginação, e não existia flag, campo de SDK ou input para fornecer um. Prefixo conhecido (`contains:`, `not-contains:`, `matches:`, `min-size:`, `file-exists:`, `json-field:`, `references-exist`) vira check determinístico; prosa vira critério semântico, que precisa de juiz e sem juiz fica `UNVERIFIED`. O default é semântico de propósito: transformar uma frase em `contains` da frase inteira reprovaria toda entrega correta escrita com outras palavras, e um check inventado é pior que nenhum porque parece evidência.
- **`--min-quality`: estratégias comparadas contra um piso.** Não existiam candidatos nem piso configurável (`minQuality`/`qualityFloor` tinham zero ocorrências no código), então "respeitando a qualidade mínima configurada" não tinha o que respeitar. Agora os modos até o sugerido viram candidatos, cada um estimado pelo mesmo caminho de roteamento da execução, e vence o mais barato que atinge o piso. Piso inalcançável **não sobe o modo em silêncio**: o plano segue no modo sugerido e declara que não cumpriu, porque subir seria o orçamento decidindo escopo.
- **`--reuse-artifacts`: reuso de artefato entre runs.** `readContent` só era chamado por `izanagi explain`; um segundo run do mesmo objetivo refazia tudo. A parte que importa é a invalidação, e ela vem declarada antes do cache: a chave cobre tipo, objetivo, restrições, critérios, agente, papel, checksums dos insumos EM ORDEM e a impressão do projeto; run sem survey é chave DIFERENTE de run com survey; o prazo (7 dias) expira o que a chave não consegue ver. O artefato reaproveitado entra no lugar da CHAMADA e passa pela verificação inteira: o que se economiza é a chamada, não a prova.
- **`--allow-tool` e `--verify-tests` na CLI.** A allowlist de tools existia no Orchestrator, no SDK e no caso de benchmark, e `izanagi run` não tinha flag para ela.
- **`HUMAN_REQUIRED`: teto esgotado deixa de se confundir com falha por bug.** Cada abort por teto marca qual (`attempts`/`time`/`tokens`/`cost`) e o status do run muda. O veredito da AVALIAÇÃO continua `FAIL`, porque ela mede a entrega e a entrega não fechou: os dois campos convivem por medirem coisas diferentes. O exit code segue 1, não 2 — o 2 significa "retomável por `izanagi approve`", e um orçamento estourado não é.
- **`ArtifactRegistry.lineage()` e `.compare()`.** As arestas de dependência estavam gravadas desde sempre e a leitura parava no primeiro vizinho; num grafo de sete nós, um salto nunca responde "de onde veio isto?". A travessia é em largura, com marca de visitado (ciclo termina em vez de girar), e `compare()` diz o que MUDOU entre versões, não só quanto o score caiu.
- **`ArtifactRecord.checksum` (sha256 completo) e `.metadata` livre.** `hash` continua sha1 truncado em 12 hex porque é o que os registros gravados carregam: 48 bits bastam para "é o mesmo artefato de novo?", não para "este arquivo é exatamente o que eu gravei". `metadata` tem teto de 4KB e é recusado INTEIRO quando estoura.
- **`EXTERNAL-TOOL-001`: tool registrada em runtime exige aprovação humana.** O default-allow da `PolicyEngine` permanece, com o motivo escrito (a `ToolRegistry` já nega o que o contrato não concedeu, a allowlist já nega o que não foi declarado, e se a política também fosse portão de concessão haveria três lugares decidindo a mesma coisa). O caso em que "não previsto" era perigoso ganhou regra própria. E `PolicyDecision.requiresApproval`, que existia e ninguém lia, virou pausa por `izanagi approve` em vez de falha que o healing retentaria contra uma porta fechada.
- **`ExecutionEvidence.modelCalls` / `.agentCalls` / `.successRate` e `benchmark run --execute --compare`.** A comparação antigo vs novo cobria três dimensões e só sobre o PLANO. Chamadas contam por TENTATIVA, porque é o que a fatura conta, e nó reaproveitado não conta — é justamente a diferença que a comparação precisa enxergar.
- **`triggers` e `capabilities` declarados nas 22 skills mais acionadas.** Das 106 skills, ZERO declaravam qualquer um dos dois: o haystack de `rankSkills` incluía dois arrays sempre vazios e o ranking escolhia entre 106 descrições soltas. Escritos à mão: derivar dos títulos de seção produziria "Identidade" e "Processo" como capacidade, e derivar da description colocaria as mesmas palavras duas vezes.
- **`MemoryStore.appendKnowledge`.** A camada semântica era lida e nunca escrita pelo runtime: `.agents/memoria/semantica.md` só mudava quando uma pessoa o editava, e o que o runtime gravava (`addLearning`) vive numa lista plana que a busca não alcança.

### Changed
- **O Decision Journal deixa de ser write-only.** Cada decisão leva o objetivo do run; o fim do run carimba o veredito (`recordOutcome`, que não reescreve o que já foi carimbado); o planejamento consulta por semelhança de objetivo (`findRelevant`, só decisões com resultado conhecido). Um agente escolhido duas vezes para um objetivo semelhante, com os dois runs sem fechar e nenhum sucesso no meio, sai da disputa — e a troca vale também nos nós vindos do template do workflow. Duas falhas e não uma: um incidente pode ter sido provider fora do ar.
- **`MemoryStore.search()` passa a ser consultado DURANTE o run.** Era chamado só pela CLI e pelo benchmark; dentro de um run, a única recuperação era padrão de falha. Agora o Context Resolver busca pelo objetivo de cada tarefa, com teto de 2 entradas e 600 chars, e um store por run. Numa rodada de correção o bloco fica de fora: o que falta ali é a correção, não mais contexto.
- **`maxCost` vira limite do Healer.** `HealingInput` tinha tempo, tokens e tentativas; o custo só agia por `ExecutionBudget.spend`, ou seja DEPOIS de a chamada acontecer. Curar é decidir gastar mais uma chamada, e essa decisão passa a consultar o dinheiro antes.
- **A nota de um caso de benchmark passa a incluir os validators.** Era só a razão de artefatos: um caso cujos arquivos apareceram e cujos validators reprovaram TODOS saía com `score: 1.00, passed: false`, e `compareBaselines` rankeia por `avgScore` — o baseline que acertou os nomes de arquivo e errou o conteúdo vencia o que acertou o conteúdo.

### Fixed
- **O total de tokens do trace saía 60% acima da telemetria do MESMO run.** `addTokens(result.tokens, result.tokens * 0.6)` soma os dois argumentos, e `result.tokens` é o total do provider (`input + output`), não a entrada. É o número que a CLI imprime, que `izanagi trace` mostra, que o dashboard exibe, que o webhook envia e que a Arena soma. Teste novo trava o invariante: trace e telemetria contam o mesmo run.
- **Validators de um caso de benchmark liam o CAMINHO, não o arquivo.** Num output de diretório, `has-owasp` media se a palavra "owasp" estava no nome da pasta temporária: o validator passava ou reprovava por uma propriedade do diretório de trabalho.
- **O registry de benchmark aceitava caso pela metade num `catch` vazio.** Um JSON sem `expectedArtifacts` chegava ao runner, estourava dentro do `try` da suíte, e o relatório culpava a execução por um defeito da definição. Caso recusado agora diz o motivo e o arquivo.
- **Toda métrica declarada por um caso recebia a mesma razão de artefatos.** O relatório salvo mostrava `correctness`, `security` e `architecture` com o mesmo número: três medidas independentes que eram uma medida repetida três vezes. O que não é medido sai em `metricsNotMeasured`.
- **A varredura anti-stub reprovava a evidência de uma suíte VERDE.** O runner de testes do Node imprime `ℹ todo 0` no resumo, e o artefato `test-run` de uma suíte 100% verde era reprovado por "stub detectado: TODO". A varredura pressupõe texto autoral; schema de saída capturada agora a desliga.
- **`unmet` misturava reprovado com não-comprovado.** Um critério semântico sem juiz aparecia lado a lado com um check que de fato falhou, e quem lesse a linha (ou a restrição que o replanejamento deriva dali) trataria "não medi" como "está errado". Agora o não-comprovado vem marcado `[sem evidência]`.
- **Dois objetos git vazios impediam o push.** `src/cli/commands/benchmark.ts` e `src/runtime/types.ts` tinham blobs truncados a zero byte no object store local, referenciados por oito dos nove commits da rodada. Reconstruídos byte a byte a partir dos blobs vizinhos legíveis, com o hash conferido antes de gravar: `git fsck` limpo, e nenhum commit reescrito.

### Compatibility
- Nenhuma breaking change. As quatro capacidades novas são **opt-in** (`--verify-tests`, `--acceptance`, `--min-quality`, `--reuse-artifacts`): sem elas, o plano, o grafo e o veredito são byte a byte os de antes, e há teste que mede isso.
- `OrchestrationResult.status` e `IzanagiRunResult.status` ganharam o valor `HUMAN_REQUIRED`. Quem faz `switch` exaustivo sobre o status precisa tratá-lo; quem compara com `'PASS'` não muda. O exit code da CLI é o mesmo de antes.
- `PlanEstimate.quality` é campo novo e obrigatório no tipo. Quem constrói um `PlanEstimate` à mão (fixtures de teste) precisa declará-lo; quem consome o que o `Commander.estimate` devolve não muda.
- `ArtifactSchema.capturedOutput`, `ArtifactRecord.checksum`, `.metadata` e `.reuseKey` são opcionais: registro escrito por versão anterior continua legível.

### Verificação
- **837 testes, 837 passando** (medido em 2026-09-05, Linux). O vermelho conhecido de Windows (`polyglot: bin Rust presente com --version barato`) é anterior e independente. **Esta linha estava errada, e a 3.20.1 diz por quê:** no Windows eram três vermelhos, não um, e os dois extras eram justamente os de `project.test`.
- `izanagi run "documentar a funcao de soma" --output docs --verify-tests --mode orchestrated` num projeto de fixture: suíte verde → `PASS`, 7/7 VERIFIED, `testResults=1`, score 1.00; suíte vermelha → `BLOCKED`, 6/7 VERIFIED, `testResults=0`, regressão nomeando `npm test --silent` com exit 1.
- `izanagi run "..." --reuse-artifacts` duas vezes: run 1 gasta 900 tokens com cache 0/3; run 2 gasta **0 tokens** com cache 3/3, e continua `PASS` com 4/4 VERIFIED.
- `izanagi run "..." --min-quality`: piso 0.4 escolhe `autonomous` ($0.0011, o único que atinge); piso 0.3 escolhe `assisted` ($0.0000, mesmo piso atingido por menos).
- `izanagi benchmark run security --execute --compare`: tokens -300 (1500 → 1200), model calls -1 (5 → 4), agent calls -1 (3 → 2), latência +50ms, verificação n/a → 100%, sucesso 100% nos dois.

---

## [3.19.0]: 2026-09-04

> **A 3.18.0 nunca chegou ao npm.** Ela foi para o GitHub e o `npm publish` não
> aconteceu, então o registro parou na 3.17.1: esta release leva as duas rodadas
> juntas. Mesma classe de incidente que a v3.4.0 (registrada na Fase 6 do
> `ROADMAP.md`), e o motivo de existir o gate de banner de versão descrito
> abaixo: "publicado" e "commitado" não são a mesma afirmação.

### Rodada de auditoria do runtime contra a especificação (2026-09-04)

Auditoria dos 49 itens de "Definition of Done" da especificação de evolução do runtime contra o código real, item por item. O `RUNTIME-PENDING.md` afirmava **nenhum item aberto**; a auditoria encontrou **doze tetos, campos e caminhos que existiam no código e não tinham caller**, mais um bug de formato entre produtor e consumidor do mesmo repositório. Nenhum deles é feature nova: são peças que o próprio runtime já declarava ter.

O padrão é sempre o mesmo, e é o que o `HANDOFF.md` diz combater: **um limite declarado que nada aplica**.

### Added
- **Cancelamento cooperativo do run** (`OrchestratorOptions.signal`, `IzanagiRunOptions.signal`). O único `AbortSignal` do repositório era o timeout de `fetch` do cliente de modelo: não havia como parar um run, e o prazo por nó tirava o nó do caminho deixando a requisição em voo consumindo cota de um run que ninguém mais esperava. O sinal é conferido no topo de cada batch (o único ponto do laço onde parar não deixa trabalho pela metade), desce até a requisição por `CompletionOptions.signal` (combinado com o timeout HTTP via `AbortSignal.any`) e recusa a chamada antes de gastá-la quando já está abortado. **Ctrl-C na CLI cancela em vez de matar o processo**, e é a combinação com o checkpoint por batch que dá o valor: o progresso já pago fica em disco e `izanagi resume <run-id>` retoma dali. Um segundo Ctrl-C força a saída (exit 130). Run cancelado é `non-recoverable` no `Healer`: curar seria desobedecer quem cancelou.
- **Prazo por nó aplicado de verdade** (`runtime/orchestration/deadline.ts`). `node.timeoutMs` é escrito por TODO o caminho de planejamento (templates do Planner, os quatro modos do Commander, os três nós de tool) e vira `TaskContract.budget.maxTimeMs`: nada no runtime lia nenhum dos dois. Um provider pendurado, ou uma tool externa registrada por `ToolRegistry.register`, travava o nó até o timeout HTTP do cliente de modelo; uma tool sem cliente HTTP travava indefinidamente. Vale o MENOR entre contrato e nó; ausência, zero e negativo significam "sem prazo", nunca "prazo zero". **A diferença entre prazo e cancelamento está declarada no arquivo:** prazo tira o nó do caminho do grafo e é retentável; cancelamento é do run inteiro, aborta a chamada em voo e não é retentável.
- **`allowedTools`: allowlist de tools do run inteiro** (`OrchestratorOptions.allowedTools`, `IzanagiRunOptions.allowedTools`). Camada distinta da permissão do contrato: a permissão diz o que a TAREFA pode fazer, a allowlist diz o que este RUN pode usar, sem depender de nenhum contrato estar correto. Conferida ANTES da permissão e da política. Lista vazia é allowlist vazia (proíbe toda tool), ausência é "sem allowlist": a diferença é a forma de declarar "este run não usa tool".
- **`BenchmarkCase.budget` / `.mode` / `.allowedTools`.** A base oficial de benchmark não tinha como declarar o teto sob o qual um caso deve ser resolvido: `benchmark run --execute` rodava todo caso sem orçamento, sem modo e sem restrição de tool. "Budget" e "allowed tools" eram observados no relatório e nunca impostos na execução, então um caso resolvido com dez vezes o orçamento passava igual.
- **`task.verification.passed` / `task.verification.failed`: verificação por TAREFA.** `quality_gate.*` e `verification.completed` são do RUN (veredito final agregado, emitidos uma vez). Uma tarefa que reprovava a verificação não emitia evento nenhum, e o dado só aparecia em `result.verification` depois do await: quem observava o run em tempo real não tinha como saber que um nó reprovou. Aliases de SDK: `task:verification:failed` / `task:verification:passed`. Os antigos `verification:*` continuam apontando para o veredito do run, sem breaking change.
- **`--max-concurrency N` em `izanagi run`.** O SDK sempre pôde declarar `budgetLimits.maxConcurrency`; a CLI não tinha por onde. Valor inválido é ignorado em vez de virar 0, porque 0 significa "sem teto" no pool: o oposto do que quem passa um número pediu.
- **`ExecutionBudget.remainingTokens`.** Saldo do teto do run, nunca negativo. Existe para alimentar o roteamento por nó.
- **`AgentCapability.modelHint` / `.declaredPermissions` / `.evaluation`.** Os 22 agentes core declaram `model`, `permissions` e `evaluation.metrics` em 22/22 arquivos, e o `parse()` do registry descartava os três. `declaredPermissions` tem esse nome porque a distinção é de segurança: é prosa do autor do agente (`"ler agents/"`), **não** o formato `fs:read`/`shell` que a `PolicyEngine` autoriza. Um agente não se autoriza declarando o que quer. `modelHint` é preferência, não id de catálogo: o modelo continua saindo do papel.
- **`scripts/doc-version.ts` e o gate de banner de versão.** `bump.ts` e `release.ts` mexiam só no `package.json`, e nada conferia o resto: `ROADMAP`, `ARCHITECTURE`, `SYSTEM` e `RULES` diziam **3.10.0** e `AGENTS.md` **3.9.0** com o código em 3.18.0. Oito minors de drift, e a v3.6.0 já tinha corrigido isso à mão uma vez. O gate compara MAJOR.MINOR (patch é conserto, não mudança de arquitetura), `bump` imprime a lista do que revisar, e `release` **interrompe antes do publish** (`IZANAGI_ALLOW_DOC_DRIFT=1` libera). O banner NÃO é estampado automaticamente: escrever `3.19.0` num documento que ninguém leu é justamente afirmar um número que não aconteceu.

### Fixed
- **`recordRetry()` não tinha caller de produção.** Existia desde a v3.14.0, e por isso `telemetry.retries`, `RunTrace.retries` e o teto `budgetLimits.maxRetries` (plumbado do SDK e da CLI até o `ExecutionBudget`) eram estruturalmente mortos: `izanagi budget`, `izanagi trace` e o dashboard mostravam **0 retries** num run que tinha retentado três vezes, enquanto a Arena, contando por `node.attempts`, relatava o número certo. Duas contas do mesmo fato e só uma verdadeira. Agora conta no ponto da reexecução, ANTES de gastar a chamada, e `maxRetries` barra. Aprovação pendente não conta como retentativa (o ramo `pending` devolve a tentativa).
- **`maxAgents` contava e não barrava.** O retorno booleano de `recordAgent` era descartado.
- **Teto de run estourado era classificado como falha transitória e RETENTADO.** A mensagem do teto de tool calls contém a palavra "tool" e casava com a regra `/tool|mcp|exec|command failed|exit code/` do `Healer`, virando `kind: 'tool'`, que é recuperável: o runtime retentava um limite que não se move entre tentativas, gastando orçamento numa porta que continuaria fechada. Nova regra `non-recoverable` para teto excedido, posicionada antes da de `tool`.
- **O Plano B do Commander era praticamente inalcançável.** `replan` só era acionado por falha de PLANEJAMENTO (mensagem casando `/plan|graph|cycle|topological/`). Reprovação da Verification Engine classifica como `validation` e ia direto para "troca a skill e tenta de novo", com o MESMO agente, MESMO papel e MESMA decomposição, até esgotar `maxAttempts`: o caminho de falha mais comum do runtime era exatamente o "repetir" que o replanejamento existe para evitar. Agora a 1ª falha de validação troca a skill (a correção mais barata primeiro) e a 2ª vai para o replan. Na prática alcança modo `autonomous`, que é onde há tentativa sobrando, e é onde o replanejamento deve viver.
- **O `RoutingContext` era congelado no run inteiro.** Montado uma vez em `buildExecutionPlan` com `reasoningRequirement: 'medium'`, `risk: 0.2`, o `tokenBudget` do run e nenhum `historicalPerformance`, e reusado em todo nó. O `scoreModel` do `ModelRouter` lê todos esses campos: **metade dos critérios de roteamento estava implementada no scorer e nunca era alimentada**, e dentro de um run o modelo escolhido era função só do papel. `contextForNode` passa a derivar por tarefa: janela do teto da tarefa (limitada pelo saldo do run), risco da prioridade do contrato, raciocínio do papel, `requiresTools` do nó de tool e o histórico medido pela memória.
- **`LOCAL_MAX_CONCURRENCY` era código morto.** A constante existia desde a v3.13.0 com o motivo escrito no arquivo ("GPU única não ganha nada com paralelismo") e zero referências no repositório: com `--local` o pool continuava em 3, disparando três requisições simultâneas contra a mesma GPU. Teto explícito do usuário vence, porque é ordem e não heurística.
- **`parseFrontmatter` não lia lista de bloco YAML, e a `SkillFactory` só escreve lista de bloco.** Produtor e consumidor do mesmo repositório em formatos incompatíveis, com perda silenciosa: `triggers:` casava com o regex de chave e gravava string vazia, as linhas `  - valor` não casavam com nada, e `readSkill` derivava `[]`. Toda skill gerada pela Factory, e toda skill sintetizada por trajetória (que usa o mesmo escritor), perdia justamente o metadado pelo qual `rankSkills` a encontraria. Chave sem valor e sem itens segue string vazia, nunca `[]`: ausência de valor não é lista vazia. Chave aninhada (`tools:` para `mcp:`) continua fora de escopo, e declarado.
- **`optional` decidia por id literal (`new Set(['critic'])`).** Um template de workflow do projeto do usuário com o nó de crítica sob outro nome, ou um agente gerado que produz `critique`, nunca era marcado como opcional: nem o early stopping nem o corte de opcionais por pressão de orçamento o alcançavam. A decisão passa a sair do QUE o nó produz. `evaluation` deliberadamente NÃO é reforço: pular o avaliador porque tudo passou seria pular quem afirma que passou.
- **Um run cancelado tinha o checkpoint APAGADO.** `checkpoints.delete` roda em todo veredito terminal, com a premissa "não há mais o que retomar". Para cancelamento a premissa é falsa justamente aí: quem cancelou parou trabalho que ainda fazia sentido, e apagar o checkpoint tornava `izanagi resume` impossível no único caso em que ele é claramente o que se quer. Encontrado escrevendo o teste de cancelamento.
- **Falha `non-recoverable` era RETENTADA quando casava com um padrão de falha da memória.** O passo de "padrão conhecido" do `Healer` vinha antes de a classificação decidir, e devolve `retryNow: true`: uma permissão negada gravada na memória era retentada, contra a regra que o próprio `KIND_RULES` declara na primeira linha. Valia desde antes desta rodada para permissão negada; passou a valer também para teto de run e cancelamento.
- **Checkpoint era salvo só no fim da tentativa, não a cada batch.** O docstring de `captureCheckpoint` já dizia "chamado a cada rodada de batches" e não era verdade: um run interrompido no meio do grafo (Ctrl-C, crash, queda de rede) descartava todos os nós já concluídos daquela tentativa, e o `izanagi resume` recomeçava a tentativa inteira, pagando de novo chamadas de modelo já pagas. Persistido ao fim de cada batch, ANTES de decidir sobre a falha: o que terminou não se perde porque um irmão falhou.
- **`VerificationEngine.isDone` não tinha caller, e o docstring dele contradizia o código.** Dizia "UNVERIFIED nunca é tratado como sucesso" enquanto o orquestrador marcava o nó `succeeded` e seguia. O nó CONTINUA seguindo, e isso é a decisão: sem juiz semântico (o default sem provider, e o de `--no-judge`) todo critério semântico fica sem evidência conclusiva, e derrubar o nó transformaria "não medi" em "está errado". O que faltava era o nó **carregar o fato**: `node.metadata.unverified` com status, motivo e critérios não comprovados, mais uma mensagem A2A de tipo `evidence`. Aprovado sem prova precisa ser distinguível de comprovado por quem lê o grafo.
- **A lista literal de 19 agentes no `orchestrator.ts`.** Ela decide se a Agent Factory deve gerar um agente novo, e esquecia 3 dos 22 core (`ai-engineer`, `evaluator`, `form-engineer`) além de ignorar qualquer agente do projeto do usuário: o runtime podia sintetizar um agente para uma lacuna já coberta em disco. Passa pelo `AgentCapabilityRegistry`, com fallback para a lista antiga quando não há `agents/` legível. Este é o caminho legado, sem Commander, e projeto sem agentes em disco não deve deixar de rodar por isso.

### Tests
- **764 testes, 763 passando** (69 novos). O único vermelho segue sendo `polyglot: bin Rust presente com --version barato`, que escreve um binário falso com shebang bash: não roda no Windows, passa no Linux, e é anterior a esta rodada.
- Novos arquivos: `cancellation.test.ts`, `deadline.test.ts`, `budget-ceilings.test.ts`, `frontmatter-block-list.test.ts`, `routing-per-node.test.ts`, `replan-reachability.test.ts`, `optional-reinforcement.test.ts`, `run-guarantees.test.ts`, `capability-fields.test.ts`, `doc-version-freshness.test.ts`.
- Cada teto agora tem teste que MEDE o teto, não só a contagem: `maxRetries` barrando a reexecução, `maxAgents` barrando o agente, allowlist recusando a tool, prazo derrubando um producer que nunca resolve. Limite testado é um limite; limite só documentado é esperança.
- `deadline.test.ts` fixa um limite que só aparece em produção: trabalho que **falha depois do prazo** não pode virar `unhandledRejection` e derrubar o processo. Um nó lento não é um crash do run.

### Compatibility
- **Nenhum breaking change de API.** `allowedTools`, `maxConcurrency`, `BenchmarkCase.budget`/`.mode`/`.allowedTools`, `remainingTokens`, `modelHint`, `declaredPermissions`, `evaluation` e os dois eventos novos são adições opcionais. `routeRole` ganhou um terceiro parâmetro opcional; os aliases `verification:*` do SDK continuam apontando para o veredito do run.
- **Muda comportamento observável em quatro pontos, todos porque um teto passou a valer:** um run com `maxRetries`/`maxAgents` declarado agora falha o nó ao estourar (antes seguia); `--local` serializa o pool; um nó com `timeoutMs` declarado agora pode falhar por prazo; e uma 2ª falha de validação em modo `autonomous` replaneja em vez de retentar.
- `release` passa a interromper antes do publish quando um banner de versão está desatualizado. `IZANAGI_ALLOW_DOC_DRIFT=1` publica com a drift registrada.

---

### Rodada anterior de auditoria de documentação

Rodada de auditoria: três defeitos encontrados lendo o código contra a documentação, nenhum deles procurado. Todos da mesma família (o framework afirmando um número ou um caminho que ninguém conferiu), que é a família que o `HANDOFF.md` diz combater.

### Added
- **`ModelProvider.pricingAsOf`: a tabela de preços declara a própria data.** Preço em código-fonte apodrece sem avisar, e `estimateCostForRole` alimenta o teto de `ExecutionBudget`: preço velho é teto errado, e o teto é o que decide degradar, rebaixar papel ou pedir aprovação humana. `izanagi models` passa a mostrar a idade da tabela por provider e avisa acima de `STALE_CATALOG_AFTER_DAYS` (120 dias, escolha declarada e não medida). Provider self-hosted não declara data, porque custo 0 é fato e não cotação. Campo opcional no tipo: catálogo de projeto existente não quebra.
- **`catalogAgeDays()` / `isCatalogStale()`** em `runtime/model/router.ts`. Sem data declarada a idade é `null`, nunca `0`: idade 0 afirmaria "o preço é de hoje", que é exatamente a afirmação impossível sem a data. Mesma regra de "ausência não é aprovação" já aplicada às métricas.
- **`benchmarkReportsDir(stateDir)`** em `runtime/benchmarks/runner.ts`: fonte única do diretório de relatórios, usada pela escrita, pela leitura e pela mensagem que anuncia a escrita.
- **`MemoryStore.stateFilePath` / `.memoryDirPath`**: onde o store de fato lê e grava, para que quem imprime o caminho imprima o mesmo que a escrita usou.

### Fixed
- **O catálogo default de modelos estava uma geração atrás, e isso não era cosmético.** `claude-opus-4-1` (premium), `claude-sonnet-4-5` (balanced) e `gpt-4.1` (premium, o default do papel `commander`) saíram do catálogo. Entraram, com fonte e data consultadas em 2026-09-03: `claude-opus-5` e `claude-sonnet-5`; `gpt-5.6-sol`; `gemini-3.8-flash` e `gemini-3.1-pro-preview`. Um id retirado da API faz a chamada falhar; um preço de geração anterior faz o teto de orçamento mentir. Dois cuidados registrados no código: `gpt-5.6-sol` entra com janela **272000** e não 1050000 (1M é opt-in experimental, e acima de 272K a entrada custa 2x e a saída 1.5x, então planejar contra 1M mentiria para cima), e `gemini-3.5-flash-lite` ficou **fora** apesar de ser mais barato, porque a janela de contexto dele não estava documentada na consulta: janela chutada num roteador que decide por contexto é pior que um modelo a menos.
- **O caminho impresso do relatório de benchmark não era o caminho onde o relatório estava.** A escrita sempre foi para a raiz de estado (`<projeto>/.agents` num projeto inicializado); as três mensagens da CLI eram um literal `.izanagi/state/benchmarks/`, relativo ao `cwd`. Neste repositório esse diretório existe e guarda relatórios de agosto: caminho errado que parece certo é pior que caminho ausente, porque o número velho é lido como se fosse o novo. Agora a mensagem sai do mesmo cálculo da escrita. Mesma correção em `izanagi memory inspect`, que imprimia `.izanagi/state/runtime-state.json` sem raiz.
- **`memoryCommand` e `dashboardCommand` recebiam `stateDir` num parâmetro chamado `baseDir`.** Funcionalmente corretos (a chamada em `cli/index.ts` sempre passou a raiz certa), mas é exatamente a confusão de raiz que já produziu dois bugs neste runtime. Renomeados.
- **Documentação: `docs/HANDOFF.md` e `README.md` afirmavam 674 testes.** O medido era 682, e o `CHANGELOG.md` da mesma versão já dizia 682. Drift contra a regra do próprio `HANDOFF.md` ("só entra o que é verificável no código"). O `HANDOFF.md` também citava `.izanagi/state/benchmarks/` nos critérios de pronto, herdando o caminho errado da CLI.

### Tests
- 695 testes, 694 passando (13 novos: 5 em `benchmark-report-path.test.ts`, 8 em `model-catalog-freshness.test.ts`). O único vermelho segue sendo `polyglot: bin Rust presente com --version barato`, que não roda no Windows e é anterior a esta rodada.
- **Dois testes existentes fixavam id de modelo no fonte e quebraram na atualização de catálogo** (`model.test.ts`, `model-role-routing.test.ts`). Reescritos para derivar o id do catálogo em tempo de teste: o que eles afirmam é o pin vencer a heurística e env vencer config, e nada disso tem a ver com id nenhum. Um id hardcoded ali volta a quebrar na próxima atualização, que é a lição do achado.
- `model-catalog-freshness.test.ts` fixa duas invariantes que o conserto de valor sozinho não protege: nenhum id de geração retirada volta ao catálogo, e cada tier pago mantém a ordem de custo que `demoteRole` presume (se um preço novo invertesse a ordem, a degradação por orçamento passaria a AUMENTAR o gasto, em silêncio).

### Compatibility
- Nenhum breaking change de API. `pricingAsOf` é opcional. `benchmarkReportsDir`, `catalogAgeDays`, `isCatalogStale`, `STALE_CATALOG_AFTER_DAYS`, `MemoryStore.stateFilePath` e `.memoryDirPath` são adições. Os renames de parâmetro são posicionais e internos à CLI.
- **Muda comportamento para quem não configura modelo:** o papel `commander` deixa de rotear para `gpt-4.1`. Quem dependia de um id específico deve fixá-lo em `.izanagi/izanagi.config.json` → `roles`, ou declarar o próprio catálogo em `models`.

---

## [3.18.0]: 2026-09-02

O caminho seguro de tool existia desde a 3.15.0, era testado, e nenhum `izanagi run` passava por ele. Nesta versão o planejamento gera dois nós de tool em produção: um que **lê o projeto** antes de decidir, outro que **entrega arquivo** no fim.

### Added
- **`--output <dir>` / `output` no SDK — nó `deliver`.** Primeiro nó `kind: 'tool'` gerado pelo planejamento em produção. Grava o que o run produziu num documento único dentro do projeto, com contrato concedendo `fs:write` e mais nada. A verificação do nó confere o arquivo escrito: um critério `file-exists` sobre arquivo que ninguém escreveu passa quando o arquivo já existia por outro motivo; aqui ele passa a significar "o runtime gravou isto". O nome sai do objetivo, então repetir o mesmo objetivo reescreve a mesma entrega — entrega é produto, e o histórico continua em `.izanagi/state/`. `IzanagiRunResult.deliveredTo` só aparece quando a gravação realmente aconteceu.
- **`project.survey` — nó `survey` na cabeça do grafo.** Levantamento determinístico do repositório: stack por manifesto e por volume de arquivo, manifestos resumidos, árvore por extensão, entrypoints e o começo do README. Não custa token; tem teto de profundidade (3) e de entradas, e **declara o próprio corte** (`truncated` é campo obrigatório do schema). Só as raízes do grafo dependem dele — repetir o levantamento em cada prompt seria a duplicação de contexto que a arquitetura proíbe. Ligado por default quando o diretório tem manifesto reconhecido; `--no-survey` desliga; modo `direct` nunca paga.
- **Marcadores de input de tool** (`runtime/tools/input-refs.ts`): `{ $artifact: '<nó>' }` e `{ $deliverable: true }` resolvidos deterministicamente na hora da chamada, porque um nó de tool é declarado no plano antes de existir o que ele vai gravar. Referência a nó inexistente é erro, nunca string vazia. `code.execute` recusa marcador em qualquer campo do input: levar saída de modelo para dentro de código executado é injeção com outro nome.
- **Kinds de artefato `delivery` e `project-survey`**, com schema próprio. `delivery` exige `written` (o comprovante da escrita, não o conteúdo); `project-survey` exige `root`, `stack`, `tree` e `truncated`.
- **`OrchestratorOptions.workspaceDir`**: raiz do projeto do usuário, separada da raiz do framework.

- **`project.materialize` — nó `materialize`, o código do agente vira arquivo.** O Blueprint Engine já definia o contrato de materialização (declare a árvore, escreva cada arquivo completo, zero stub) mas só em `--prompt-only`: um texto para a pessoa colar em outra ferramenta. Dentro do runtime o contrato não existia, e o código entregue ia para o content store como texto. Agora o contrato da tarefa PEDE o formato (`### FILE: <caminho>` + bloco de código) e um parser determinístico o materializa. **A fronteira que torna isto defensável**: os arquivos vão para um subdiretório da SAÍDA (`<output>/<slug do objetivo>/`), nunca por cima do código do projeto — o que o runtime produz fica num lugar que o usuário nomeou e pode revisar, apagar ou copiar. **Tudo ou nada**: a validação roda sobre o manifesto inteiro antes de qualquer escrita, porque "6 arquivos escritos, 3 recusados" é o relatório que engana. Recusa caminho absoluto, escape de diretório, caminho duplicado, arquivo vazio e arquivo com marca de trabalho não feito. Só entra no plano quando existe artefato que pode carregar código (`implementation`, `fixes`, `database-schema`, `api-contract`).
- **Fundamentação medida e reportada em `izanagi run`**: dos caminhos que os artefatos citaram, quantos existem no projeto. É a única métrica que fala sobre o CONTEÚDO e não sobre a mecânica do runtime — verificação alta com fundamentação baixa é um run que cumpriu todos os critérios de schema descrevendo um projeto que não existe, e essa combinação é invisível em qualquer outra métrica. Conta REFERÊNCIAS e não artefatos (um plano que cita vinte caminhos e uma ADR que cita um não podem pesar igual). A Arena tem o campo e o agrega, mas **não o mede nos casos embutidos de propósito**: eles são tarefas sintéticas ("desenhe a arquitetura de um monólito modular para um SaaS de faturamento") que não falam do projeto onde o comando roda — um artefato correto para o caso citaria `src/modules/billing/` e sairia como não fundamentado em qualquer projeto real. O número existiria, pareceria significativo, e mediria a coisa errada; o relatório diz `n/a`. É o instrumento que a pergunta em aberto "o grounding melhora o resultado?" precisa para deixar de ser argumento e virar número.
- **`produced` no payload de `--json` e do webhook**: o que o run gravou no projeto — o documento entregue e os arquivos materializados —, em caminhos RELATIVOS. É o que faltava para um agendador saber se há trabalho novo no disco sem abrir o trace. Caminho é metadado e cabe na regra do payload; caminho absoluto não cabe, porque carrega o diretório do usuário para um endpoint que costuma ser um canal de equipe. Ausente quando nada foi gravado, e ausência ali significa "não gravou", não "não sei".
- **Teto total do documento entregue** (512KB). O teto por seção (128KB) sozinho não limitava nada: um run de nove nós produzia um documento de mais de um megabyte. Passado o teto, as seções seguintes entram como referência para `.izanagi/state/artifacts/` em vez de conteúdo — o leitor continua sabendo que o artefato existe e onde encontrá-lo inteiro.
- **Outcome `not-applicable` na Verification Engine.** Distinto de `unknown`, e a diferença não é cosmética: `unknown` é "havia uma pergunta e a resposta não foi obtida" (juiz ausente) e NUNCA vira aprovação; `not-applicable` é "a pergunta não existe para este artefato". Groundedness sobre uma ADR que não cita arquivo nenhum não está sem resposta — está respondida por vacuidade. Sem essa distinção, o check novo derrubava todo artefato de prosa para `UNVERIFIED` e um `izanagi run` headless completo caía de `PASS` para `FAIL`. Critério inaplicável sai da conta: não conta como aprovado (não houve prova) nem como pendente (não há o que provar).
- **Check determinístico `references-exist` (groundedness).** A Verification Engine perguntava se o artefato tem os campos do schema e o tamanho mínimo; não perguntava se o conteúdo corresponde a alguma realidade — e é por aí que a alucinação passava: um plano bem formatado, com todos os campos, citando `app/controllers/users_controller.rb` num projeto sem `app/`. O check extrai as referências de caminho e olha o disco. A pergunta NÃO é "todos os arquivos citados existem?" (um plano legítimo propõe arquivos novos, e reprovar isso viraria ruído contra o trabalho): é **"o LUGAR citado existe?"**. Cobrado só quando o run leu o projeto (`survey` ligado) — exigir um layout que nunca foi mostrado ao agente seria reprovar por informação que o runtime decidiu não dar. Artefato que não cita caminho nenhum fica `UNKNOWN`, nunca aprovado.

### Fixed
- **A telemetria de custo subestimava o gasto, e justamente na chamada que estourava o teto.** `ExecutionBudget.spend()` é chamado DEPOIS da resposta do modelo — os tokens já foram consumidos e o provider já cobrou —, mas recusava sem registrar quando o gasto passava de um teto. O run parava (certo), e reportava o consumo ATÉ a última chamada permitida (errado): num caso medido, `$0.001` de `$0.051` realmente gastos. Agora registra sempre e decide depois; parar continua sendo responsabilidade de quem chama, pelo `ok: false`. É a mesma classe do bug corrigido em `d1193ef` (resumo por fase divergindo da telemetria), num caminho que aquela correção não cobria.
- **O resultado do gasto do juiz semântico era ignorado.** Com a fase `evaluation` esgotada, cada nó seguinte continuava chamando o juiz: o teto de avaliação era decorativo. Agora o juiz é desligado no primeiro gasto recusado, com span `budget:judge-off` no trace, e o critério semântico volta a `UNVERIFIED` — nunca aprovação por omissão. Reprovar o nó seria pior: o trabalho dele não tem culpa do orçamento de verificação ter acabado.
- **O cache guardava resposta que reprovava na validação.** Na própria retentativa ela não voltava (a correção muda o system prompt, e portanto a chave), mas o run SEGUINTE com o mesmo objetivo recomeçava a partir da resposta que já se sabia ruim — deterministicamente, sempre. Um cache que existe para economizar não pode guardar o que já foi reprovado: o barato ali é repetir o erro. Agora só entra a resposta que produz artefato válido, conferida com a MESMA validação do Orchestrator (memoizada por `(kind, hash)`, então não paga segunda conta).
- **O cache de resposta ficou no `baseDir` na separação de raízes.** Ele vive em `.izanagi/state/cache/responses` — é estado pelo mesmo critério de trace e memória —, e num projeto sem `izanagi init` as respostas de todo projeto continuavam se acumulando dentro da instalação do pacote.
- **`izanagi diagnose` lia o `runtime-state.json` da instalação do framework**, então reportava "presente" olhando o estado de outro lugar.
- **A telemetria afirmava paralelismo no momento em que ele era cortado.** `recordParallelBatch` recebia o tamanho do batch ANTES do teto de concorrência entrar, então um batch de 5 com pool de 1 aparecia como "paralelo 5" — e isso acontecia justamente no caso da degradação `reduce-parallelism`. Agora conta o paralelismo EFETIVO (`min(batch, pool)`).
- **Decompor podia AUMENTAR o orçamento do pai.** O piso de 512 tokens por sub-tarefa existe para que uma sub-tarefa minúscula não gaste a chamada sem produzir nada — mas o piso sozinho quebrava a regra que ele servia: com 2000 tokens e 5 sub-tarefas, cada uma recebia 512 e o subgrafo saía com 2560. Decompor virava a forma de multiplicar o orçamento, que é exatamente o incentivo que "decompor não libera orçamento" existe para eliminar. Agora a LARGURA é limitada pelo que o pai paga no piso: quem não tem orçamento para duas sub-tarefas não decompõe, e um corte de largura é registrado em `issues` em vez de acontecer em silêncio.
- **Sub-tarefa herdava as permissões do pai.** Hoje seriam inertes (só nó de tool as usa, e sub-tarefa não tem tool), mas conceder privilégio que ninguém vai usar é como um privilégio usado indevidamente começa. Menor privilégio é por construção, não por acidente de quem consome.
- **A memória contava retentativa como recorrência.** O `Healer` registrava o padrão de falha conhecido a cada chamada de cura, e o orquestrador criava um `Healer` novo por rodada: um único incidente com três retries virava "3 ocorrências" e somava +0.09 de confiança. A memória passava a medir teimosia do runtime em vez de recorrência do problema — e é a recorrência que decide se um padrão vira conhecimento reutilizável e se o planejamento sobe o modo. Agora o `Healer` é do run e conta uma vez por `nó:padrão`: dentro do run é o mesmo incidente, entre runs é recorrência de verdade.
- **`budgetLimits.maxTokens` era descartado em silêncio.** Custo, tempo, agentes, retries e tool calls do `budgetLimits` eram honrados; o teto de tokens era substituído pelo do plano sem erro nem aviso. Agora vale o MENOR dos dois: nenhum dos dois pode afrouxar o outro.
- **Estado de projeto vazava para dentro da instalação do framework.** `resolveFrameworkRoot` responde "de onde leio agentes e skills?" e cai na instalação do pacote quando o projeto não tem `.agents/` — correto para assets. O estado (`.izanagi/state`: trace, artefatos **com conteúdo**, memória, checkpoints, decisões, aprovações) usava a mesma raiz, então todo projeto sem `izanagi init` gravava dentro de `node_modules/izanagi-ai/`, compartilhado com todos os outros. Consequências reais: `izanagi trace` listava execução de outro projeto, artefato de um projeto era legível de outro, e `npm update izanagi-ai` apagava o histórico. Novo `resolveStateRoot` e `OrchestratorOptions.stateDir` (default `baseDir`, então nenhum caller existente muda). **Projeto inicializado não muda de lugar** — mover o estado apagaria o histórico de quem já usa; o que muda é só o caso quebrado. Encontrado procurando o trace de um run de teste e achando 300 traces de outros projetos no diretório do framework.
- **Sandbox de tool e `file-exists` resolviam contra a raiz do FRAMEWORK.** `baseDir` é `<projeto>/.agents` num projeto inicializado, ou a própria instalação do pacote quando não há uma. Um nó `fs.read` lia dentro de `.agents/` em vez do projeto, e um check `file-exists` procurava o arquivo no lugar errado. Rodando de dentro do checkout do framework as duas coincidem, que é exatamente por que passava despercebido.
- **Nó que terminava `failed` sem produzir artefato era invisível para a avaliação final.** `correctness` é a média das verificações registradas e `artifactValidity` a razão dos artefatos existentes: as duas ignoram quem não chegou a produzir nada. Na prática, um nó abortado por permissão negada deixava o run terminar `PASS` com score alto. Agora cada nó falho entra como regressão — nó `optional` fica de fora, porque reforço que falha não invalida evidência que passou.
- **Replanejamento apagava o contrato de um nó de tool.** `contractFor` por cima de um contrato de tool removeria `tool` e `permissions`, e o nó viraria uma chamada de modelo com o mesmo id: a "correção" seria uma regressão silenciosa. Nó de tool não tem plano B estrutural (não há agente para trocar nem papel para subir) e volta para a fila com o mesmo contrato, com o motivo registrado nas decisões.
- **Duas fixtures de teste mediam a coisa errada.** `orchestrator.test.ts` e `checkpoint.test.ts` não cobriam o schema de `critique`/`test-plan`: o nó produzia artefato inválido, terminava `failed`, e o run seguia `PASS`. Só apareceu quando nó falho passou a contar.

### Compatibility
- **Nenhuma quebra.** Sem `--output` e sem `--survey`, o plano é byte-a-byte o de antes e nenhum nó do grafo recebe permissão. `workspaceDir` tem default `baseDir`, então todo caller existente do `Orchestrator` mantém o comportamento exato — a CLI e o SDK declaram o valor novo.
- **Mudança de veredito possível**: um run cujo nó falhava sem produzir artefato passava a `PASS` e agora sai `FAIL`. Isso é a correção, não a regressão: o run reportava sucesso com uma tarefa não executada.

### Tests
- **Suíte de cenários ponta a ponta** (`e2e-scenarios.test.ts`): os dez cenários que a arquitetura precisa cobrir — trivial, médio, complexo, paralelo, falha, retentativa, escalada de papel, estouro de orçamento, parada antecipada e aprovação humana — cada um passando pelo Commander e pelo Orchestrator de verdade. Só o producer é injetado: substituir qualquer outra peça faria o teste medir a substituição em vez do runtime. Os outros arquivos testam peças; este testa comportamento observável de um run inteiro.
- 682 testes, 682 passando (110 novos: 23 em `delivery.test.ts`, 18 em `grounding.test.ts`, 17 em `groundedness.test.ts`, 20 em `materialize.test.ts`, 10 em `e2e-scenarios.test.ts`, 5 em `state-root.test.ts`, 5 em `arena.test.ts`).

---

## [3.17.1]: 2026-09-02

### Fixed
- **`docs/` ficava fora do pacote npm.** O README publicado apontava para `docs/HANDOFF.md`, `docs/RUNTIME-PENDING.md` e `docs/POLYGLOT.md`, e quem instalava do registry encontrava links quebrados: a lista `files` do `package.json` nunca incluiu o diretório. Encontrado inspecionando o tarball publicado da 3.17.0.

---

## [3.17.0]: 2026-09-02

Decisão de produto que estava pendente desde a Fase 4, tomada: **o Izanagi é local-first**. Não fica de pé, não escuta porta, não guarda credencial em repouso. Quem agenda é o cron ou o Task Scheduler do sistema, e esta versão entrega o que faltava para eles conseguirem consumi-lo.

### Added
- **`izanagi run --json`**: um único objeto JSON no stdout com runId, status, score, modo, duração, tokens, custo, verificação por tarefa, healing e artefatos. A saída humana é silenciada ANTES de qualquer impressão; `console.error` continua vivo, porque erro real precisa chegar ao stderr do agendador sem contaminar o stdout que ele parseia.
- **Código de saída com significado**: `0` concluiu (PASS / PASS_WITH_WARNINGS), `1` falhou, `2` aguarda decisão humana. É a interface mais barata com um agendador — sem isso o cron não sabe quando alertar. Aguardar aprovação sai como `2` e não como falha de propósito: alguém precisa aprovar, não consertar.
- **`izanagi run --notify-webhook=<url>`** (`runtime/notify/webhook.ts`): POST de fim de run com uma retentativa. `4xx` não é repetido (configuração errada não melhora repetindo), `5xx` é. Só `http`/`https` — um `file:` ou `data:` vindo de configuração é caminho de leitura de arquivo, não de notificação. Falha de notificação nunca derruba o run: o trabalho já foi feito e verificado quando a função é chamada.

### A regra do payload
O webhook leva **metadado, nunca conteúdo de artefato**: status, score, tokens, custo, verificação por tarefa e nome/tipo/validade dos artefatos. Um endpoint de notificação costuma ser um canal de equipe, um túnel de terceiro ou um serviço que ninguém auditou; mandar para lá o que os agentes produziram é exfiltração acidental com aparência de conveniência. Quem quer o conteúdo usa `izanagi explain <run-id> --artifacts`, na máquina onde o run aconteceu. Artefato sem validade avaliada vira `valid: false`, não `true` por conveniência de tipo.

### O que esta decisão explicitamente NÃO entrega
Receber comando de fora (daemon, bot de Slack respondendo, API pública). Isso exigiria autenticação, isolamento entre execuções e credenciais em repouso — e as decisões de segurança tomadas até aqui (sandbox, trust tier, Policy Engine) precisariam ser revisitadas, não estendidas.

### Changed
- `runRuntime()` passa a devolver o `OrchestrationResult` em vez de `void`, para o fecho do agendador poder montar o payload. Retrocompatível para quem ignorava o retorno.

### Compatibility
- Sem `--json` e sem `--notify-webhook`, o comportamento do `izanagi run` é byte-a-byte o de antes, inclusive o código de saída.

### Tests
572 testes passando (10 novos). O único vermelho continua sendo o `polyglot`, que exige executar um binário com shebang bash — não roda no Windows.

---

## [3.16.0]: 2026-09-02

Os três itens que restavam eram os de maior risco da lista: cada um destrava autonomia, e cada um erra caro se destravar demais. O que resta depois desta versão é uma decisão de produto, não um gap técnico.

### Added
- **Sub-orquestração** (`orchestration/subgraph.ts`): uma tarefa com `contract.decomposable` pode responder com `{ reason, decompose: [...] }` em vez do artefato, e o runtime abre um subgrafo. Os LIMITES são o ponto, porque agente decompondo à vontade é a colmeia que a arquitetura proíbe: orçamento do pai **dividido** entre os filhos com piso de 512 (decompor não libera gasto novo); profundidade com teto do RUNTIME (`maxOrchestrationDepth`, default 2) e não do agente; no máximo 5 sub-tarefas, com o excesso cortado; sub-tarefa nasce com `decomposable: false`; ids prefixados pelo pai; pedido malformado recusado INTEIRO; e falha de sub-tarefa sendo falha de quem pediu a decomposição. O filho herda restrições, política de verificação e critérios de aceite do pai — decompor não afrouxa o que o pai prometeu. Só papel `commander` em modo `autonomous` recebe a permissão, e o protocolo só entra no prompt quando ainda há profundidade disponível.
- **`code.execute` em sandbox** (`tools/code-sandbox.ts`): processo Node separado com o Permission Model ligado. O isolamento é do runtime, não de varredura de `import` sobre o código — varredura é evasível. Verificado por teste: filesystem restrito ao diretório de trabalho da execução, `child_process`/workers/addons/WASI bloqueados, ambiente montado do ZERO (nenhuma variável do pai atravessa, então nenhuma chave de API atravessa), timeout com SIGKILL, teto de saída com truncamento declarado, leitura do projeto opt-in e nunca acompanhada de escrita. Sem isolamento disponível (Node < 20) a execução é RECUSADA.
- **Síntese de skill por trajetória recorrente** (`evolution/trajectories.ts`): o simétrico de converter falha em padrão. A assinatura de uma trajetória é a sequência (agente → kind) das tarefas VERIFICADAS, não o texto do objetivo — dois runs sobre objetivos diferentes que percorreram o mesmo caminho são a mesma trajetória. A barra é RECORRÊNCIA (3 execuções, todas verificadas, nunca sintetizada antes), não sucesso: sintetizar a cada run bem-sucedido produziria uma biblioteca de skills genéricas competindo com as boas no ranking. A skill gerada descreve o caminho observado e declara o próprio limite.
- **`izanagi benchmark memory`** (`benchmarks/memory-benchmark.ts`): a medição que duas ideias do Hermes exigiam antes de virar código. Mede e aplica o limiar declarado no módulo — não opina. Neste repo, sobre corpus sintético de 240 entradas: busca textual p95 **2.0ms sobre 296KB** (abaixo do teto de 25ms: FTS5 não se paga neste volume) e compressão determinística levando 48000 chars a 3993, **8.3%** (abaixo do alvo de 35%: compressão neural não se justifica pelo tamanho). O comando declara o que NÃO mede: se o que sobrou na compressão é o que importava.

### Fixed
- **A busca de memória tinha recall truncado em silêncio.** `search()` operava sobre o conteúdo já cortado em 4000 chars por `listEntries`, então tudo que o projeto aprendeu depois das primeiras páginas de cada arquivo era invisível para a busca. É a pior forma de estar errado: busca lenta se percebe, busca cega não. Agora a busca varre o arquivo inteiro e devolve a JANELA em volta da ocorrência (não o começo do arquivo); o preview continua cortado, porque entrada inteira no contexto é o que a arquitetura proíbe. Depois do conserto a mesma medição alcança 296KB em vez de 16KB, com a mesma latência.
- **A sandbox concedia leitura de `os.tmpdir()` inteiro** — e o diretório de trabalho da execução vive lá dentro, então qualquer arquivo temporário de terceiro ficava legível pelo script. Removido; o Node não precisava dele.
- **O timeout da sandbox resolvia antes do processo morrer**, deixando o diretório de trabalho com handle aberto (EPERM na limpeza no Windows, resíduo em `.izanagi/state/sandbox/`). Agora o timeout marca e mata, e quem resolve é o `close`, com rede de segurança de 2s.

### Changed
- `MemoryStore.listEntries()` aceita `{ full: true }`. Sem a opção, o comportamento é o de antes (corte em 4000 chars).
- `SkillFactory.generate()` aceita `body` e `description` prontos. A síntese por trajetória usa isso porque o template genérico acrescentaria seções que a evidência não sustenta.
- `Orchestrator` aceita `generatedSkillsDir`: um run de teste não pode escrever no repositório de quem roda o teste.

### Compatibility
- `TaskContract.decomposable` é opcional e falso por padrão: contrato sem ele executa exatamente como antes.
- `RuntimeState.trajectories` e `AgentStats.byDomain` são opcionais; estado gravado antes continua legível.
- `ToolRegistry.execute()` virou `async` (breaking interno). `ToolDefinition.execute` pode devolver Promise. Fazer a execução de código de forma síncrona travaria o event loop e mataria o paralelismo dos outros nós do batch.
- Nenhum comando ou flag da CLI foi removido.

### Tests
562 testes passando. O único vermelho é `polyglot: bin Rust presente com --version barato`, que exige executar um binário com shebang bash — não roda no Windows, e é anterior a estas mudanças.

---

## [3.15.0]: 2026-09-02

O que sobrava depois da 3.14.0 era, quase tudo, "existe mas não está no caminho". Esta versão coloca as peças no caminho e passa a medir execução real. As sete limitações registradas na 3.14.0 foram fechadas; restam três, e nas três falta uma decisão ou um caso de uso, não código.

### Added
- **Policy Engine no caminho de `izanagi run`** (`orchestrator.ts`, `contracts/task-contract.ts`, `registry/capabilities.ts`): nó `kind: 'tool'` (contrato com `tool: { id, input }`) roteia por `ToolRegistry`, que aplica permissão, política e sandbox ANTES de executar — e não pelo `opts.produce()`, que é chamada de modelo. Tudo a jusante é o mesmo caminho de um nó de agente: validação, registro com lineage, Verification Engine, detecção de regressão, log A2A. `TaskContract.permissions` é menor privilégio por construção (contrato sem permissões executa tool nenhuma), e o trust tier vem da ORIGEM do arquivo do agente (`agents/generated/` → generated, `.agents/` → community, resto → builtin), nunca do que ele declara sobre si; agente desconhecido é `community`, o tier mais restritivo. O teto de tool calls é consumido antes da execução: descobrir o estouro depois seria contabilizar efeito colateral já aplicado no disco.
- **Simulação headless derivada do schema real** (`contracts/artifacts.ts`, `runtime/execute.ts`): `simulatedArtifact(kind, ctx)` deriva o conteúdo de `required` + `minSize` + `simulationHint`, e mora ao lado do schema. Um teste valida a simulação de TODO kind registrado contra o validador de verdade, então schema e simulação não divergem em silêncio. `SIMULATION_BANNER` vai no próprio conteúdo e o model continua `cli-headless`: simulação não se apresenta como execução.
- **Estatística de agente por domínio** (`memory/store.ts`, `orchestration/commander.ts`): `AgentStats.byDomain`. O run conta em todos os domínios que tocou; `agentStats(agent, domain)` devolve `undefined` sem histórico ali (ausência de sinal, não sinal ruim). O Commander usa o recorte quando a amostra do domínio é suficiente e cai no agregado quando não é.
- **Cache da validação determinística** (`contracts/artifacts.ts`): `validateArtifact` memoizado por `(kind, hash)`, teto de 512, eviction FIFO, `clearValidationCache()`. Ressalva no código e no relatório: economiza CPU, não token — nenhuma chamada de modelo é evitada, e por isso não entra na telemetria de economia.
- **Dashboard com os campos do runtime novo** (`dashboard/page.ts`): modo, verificação por tarefa (com o que ficou sem evidência conclusiva), economia e conversa A2A no Run Explorer. Teste novo trava o contrato entre `/api/runs/:id` e a página.
- **Izanagi Arena** (`benchmarks/arena.ts`, `izanagi benchmark run --execute`): a suíte roda cada caso pelo runtime real e o relatório traz, por caso e agregado, taxa de verificação, taxa de recuperação, retries, ações de healing, tokens e custo. Recuperação conta o CONSERTO (nó que falhou e terminou `succeeded`), não a ação de healing. O agregado soma totais, não faz média de médias. Métrica ausente aparece como ausente: relatório sem execução não exibe "verificação 0%", e o resumo diz explicitamente o que aquele relatório não mede.

### Fixed
- **`toText` podia devolver `undefined`**: `JSON.stringify(undefined)` não é string, então validar o retorno de uma tool que não devolve nada estourava com "Cannot read properties of undefined" em vez de reprovar o artefato.
- **Caminho relativo de tool escapava da sandbox**: `ensureInside` usava `path.resolve(target)`, que resolve contra o **cwd do processo**. `fs.write` com `"saida.txt"` gravava no diretório de onde o izanagi foi invocado, fora da zona declarada, e a checagem de contenção não tinha como perceber. Agora relativo resolve contra `baseDir`.
- **Tabela de economia do dashboard referenciava campos inexistentes**: `costUsd`, `degradations` e `retries` — os campos reais de `TokenTelemetry` são `estimatedCostUsd` e `degradationsApplied`. Metade da tabela sairia vazia.
- **Negativa de permissão entrava no caminho de cura errado**: `classifyFailure` não reconhecia "permissão negada"/"policy negou" e a falha caía no ramo genérico, gerando retentativa. Retry não abre porta fechada — só produz ruído de segurança no log e gasta orçamento. Agora é `non-recoverable`.

### Changed
- `izanagi run` sem API key deixou de terminar `FAIL` por um motivo alheio ao runtime. Medido no repo: o mesmo `--mode autonomous` que terminava `FAIL` com 3 tentativas e abort agora fecha `PASS` com 4/4 VERIFIED.
- `BenchmarkResult` e `BenchmarkReport` ganharam `execution?` (opcional): relatórios antigos continuam legíveis, e relatório sem execução continua sem métrica de execução.

### Compatibility
- `TaskContract.permissions` e `TaskContract.tool` são opcionais: contrato sem eles executa exatamente como antes.
- `OrchestratorOptions.environment` e `trustTierOf` são opcionais. Sem `trustTierOf`, um nó de tool com agente declarado é tratado como `community`.
- `AgentStats.byDomain` é opcional: estado gravado antes desta versão continua legível, e o agregado global continua valendo.
- `MemoryStore.agentStats(agent)` mantém a assinatura; o segundo parâmetro é opcional.
- Nenhum comando ou flag da CLI foi removido.

### Tests
516 testes passando. O único vermelho é `polyglot: bin Rust presente com --version barato`, que exige executar um binário com shebang bash — não roda no Windows, e é anterior a estas mudanças.

---

## [3.14.0]: 2026-09-02

Fechamento do runtime: as peças que existiam e eram testadas passam a estar **ligadas** e a mudar a execução. As onze limitações registradas na v3.13.0 foram resolvidas; o que sobrou está em [`docs/RUNTIME-PENDING.md`](docs/RUNTIME-PENDING.md).

### Added
- **Critique loop** (`runtime/orchestrator.ts`): a saída de um nó crítico passa por `parseCritique` e vira decisão de runtime. Crítica bloqueante (`high`/`critical`) reprova o nó CRITICADO — não o crítico — com `formatCorrection` como correção mínima. O alvo sai de `issue.artifact` quando o nome bate com um nó do grafo, senão da dependência do crítico. O crítico volta para a fila com `attempts` zerado: quem apontou o problema é quem verifica o conserto. Teto de UMA rodada de correção por nó, para crítico e executor não entrarem em ping-pong.
- **Retentativa dirigida** (`runtime/orchestration/context-resolver.ts`): `resolve()` aceita `correction`. Com ela, o contexto deixa de ser os insumos do grafo e passa a ser a entrega anterior do próprio nó + a lista de correções.
- **`critique` como ArtifactKind** (`runtime/contracts/artifacts.ts`): schema com `status` e `issues` obrigatórios, e contrato de saída JSON injetado no prompt do nó crítico. Crítica em prosa reprova na verificação e a retentativa cobra o formato.
- **Conversation Log** (`runtime/protocol/conversation.ts`): registro do protocolo agente-a-agente do run (`task`/`result`/`critique`/`correction`). Toda mensagem carrega REFERÊNCIA de artefato (`runId:nodeId`) e resumo de até 240 chars, nunca o conteúdo produzido. Persistido em `RunTrace.conversation`.
- **Juiz semântico default** (`runtime/verification/judge.ts`): `createModelJudge` roda no papel `worker`, recebe o artefato resumido e um critério por vez, com saída `{"pass": bool, "reason": string}`. Ligado por default na CLI e no SDK via `createSemanticJudge`; `--no-judge` / `noJudge: true` desligam. Saída ilegível, `pass` não booleano, erro de rede ou timeout viram `inconclusive` (a engine trata como `unknown`), nunca reprovação.
- **`Commander.replan`** (`runtime/orchestration/commander.ts`): replanejamento produz Plano B, não Plano A com um nó reaberto. Escada determinística: troca o agente (os já queimados no nó saem da disputa via `metadata.triedAgents`) → sobe o papel → quebra a tarefa em `<id>-draft` + `<id>`, preservando o id original para as dependências a jusante continuarem válidas. Da segunda tentativa em diante, troca agente E sobe papel. Recebe só o delta da falha (nó, causa, critérios não comprovados, referência do artefato, tentativa) e declara `changes: []` quando não há alternativa estrutural.
- **Memória no planejamento**: `CommanderInput.memory` (interface estreita `PlanningMemory`). Padrão de falha conhecido para o objetivo sobe o modo UM degrau; agente com taxa de sucesso abaixo de 40% em pelo menos 3 runs sai da disputa, com salvaguarda contra excluir todos; a consulta entra nas decisões do plano e no Decision Journal.
- **Skills por tarefa**: `CommanderInput.resolveSkills` popula `node.skills` com o ranking do objetivo de CADA tarefa (teto de 3), no lugar da chain do run replicada em todos os nós. Nó determinístico (gate/evaluator/validator) não carrega skill.
- **CLI**: `izanagi run --no-judge`; `izanagi explain <run-id> --conversation` mostra o log A2A inteiro (crítica e correção aparecem por default).

### Changed
- **`VerificationEngine.verify()` agora é `async`** (o juiz é uma chamada de rede). `SemanticJudge` continua aceitando implementação síncrona: o tipo admite valor ou Promise. `VerificationResult` ganhou `judgeTokens`/`judgeModel`, cobrados da fase `evaluation` — verificar não é produzir, e misturar as duas esconderia o preço da verificação semântica na telemetria.
- **`SkillResolver.loadSkill` memoiza manifesto por alias** (`clearCache()` invalida). Sem isso, ranquear skills por tarefa em vez de por run multiplicaria ~170 leituras de disco pelo número de nós do grafo.
- **Producer headless devolve crítica estruturada** para nós de kind `critique`, declarando ser simulação. Os demais kinds tipados continuam não satisfazendo o schema (limitação registrada no handoff).

### Fixed
- **`minSize: 60` no schema de `critique` reprovava a crítica que APROVA**: `{"status":"approved","issues":[]}` tem 33 chars. Baixado para 20 — quem garante qualidade aqui são os campos obrigatórios, não o tamanho.
- **Reprovação da Verification Engine não casava com a taxonomia de falha**: `classifyFailure` não reconhecia "verificação"/"verification", então um critério de aceite não comprovado caía no ramo genérico e abortava o nó na primeira tentativa em vez de entrar no caminho de cura de validação (skill corretiva + retentativa).
- **Recomendação de crítica na avaliação final nunca aparecia**: o código testava `ctx.artifacts.has('critique')`, mas `critique` é o KIND do artefato e a chave do mapa é o id do nó (`critic`). Agora sai das críticas realmente interpretadas, com severidade e se houve correção.

### Compatibility
- `OrchestratorOptions.replan` e `judge` são opcionais: sem eles, o Orchestrator segue o caminho anterior (`Planner.replan` legado, critério semântico `UNVERIFIED`).
- `CommanderInput.memory` e `resolveSkills` são opcionais: sem eles, o Commander decide como antes e a chain do run continua valendo byte-a-byte.
- `RunTrace.conversation` é opcional; traces antigos continuam legíveis.
- Nenhum comando ou flag da CLI foi removido.
- Único breaking interno: `VerificationEngine.verify()` virou `async`. O único caller de produção é o Orchestrator.

### Tests
488 testes passando. O único vermelho na suíte é `polyglot: bin Rust presente com --version barato`, que exige executar um binário com shebang bash — não roda no Windows, e é anterior a estas mudanças.

---

## [3.13.0]: 2026-09-01

Rearquitetura do runtime: de "framework de agentes" para runtime de execução de trabalho. O modo de execução passa a ser proporcional ao problema, cada tarefa paga o preço do papel que exerce, e nenhuma tarefa termina sem evidência.

### Added
- **Commander** (`runtime/orchestration/commander.ts`): LEVEL 0 da hierarquia. Classifica complexidade (1 a 5) e domínios, escolhe o modo de execução (`direct` / `assisted` / `orchestrated` / `autonomous`), gera um Task Contract por tarefa com critérios de aceite derivados do schema REAL do artefato, estima o custo do plano e **degrada o modo** quando a estimativa estoura `--max-cost`. Determinístico: planejar não consome token. Uma decomposição externa (LLM ou plugin) pode ser injetada, mas passa por validação estrutural e cai no template quando não conforma.
- **Task Contract** (`runtime/contracts/task-contract.ts`): contrato formal por tarefa com objetivo, papel, insumos por referência, restrições, saída esperada, dependências, orçamento (tokens/tempo/tool calls/custo), política de verificação e critérios de aceite.
- **Roteamento por papel** (`runtime/model/router.ts`): `routeForRole` escolhe o tier pelo papel (commander→premium, specialist→balanced, worker→fast), com queda explícita de tier quando o catálogo disponível não tem aquele nível. Pin por papel via `.izanagi/izanagi.config.json` → `roles` ou `IZANAGI_MODEL_{COMMANDER,SPECIALIST,WORKER}` (env vence config). `escalateRole` sobe worker→specialist→commander; a retentativa de um nó ESCALA o papel em vez de repetir o modelo que já falhou. `costUsd`/`estimateCostForRole` dão custo real de catálogo.
- **Context Resolver** (`runtime/orchestration/context-resolver.ts`): contexto mínimo por tarefa. Cada nó recebe objetivo, restrições e SOMENTE os artefatos dos quais depende, resumidos com preservação de começo e fim, referenciados por id.
- **Agent Capability Registry** (`runtime/registry/capabilities.ts`): descoberta de agentes em disco com capacidades, skills, chains, classe de custo, papel e domínios; matching bilíngue por domínio.
- **Agent-to-Agent Protocol** (`runtime/protocol/messages.ts`): mensagens tipadas com referência de artefato em vez de cópia de texto; crítica estruturada com parsing tolerante e correção mínima só dos problemas bloqueantes.
- **Verification Engine 2.0** (`runtime/verification/engine.ts`): verificação em três camadas (determinística, evidência, semântica) contra os critérios de aceite do contrato. Critério semântico **sem juiz configurado fica `UNVERIFIED` e nunca conta como aprovação**.
- **Budget Controller** (`runtime/token/execution-budget.ts`): custo em USD, tetos de tool call/agente/retry, tempo de parede e escada de degradação (contexto → saída → modelo → paralelismo → tarefas opcionais → aprovação humana). Gasto que estouraria um teto é recusado sem ser contabilizado.
- **Response Cache** (`runtime/cache/response-cache.ts`): cache local determinístico por hash de (provider, modelo, system, mensagens, teto, temperatura), com TTL, eviction e versão de esquema na chave. Opt-in (`--cache` / `IZANAGI_CACHE=1`).
- **Early stopping**: tarefa opcional (crítica adversarial, revisão redundante) é pulada quando todas as suas dependências terminaram `VERIFIED`.
- **Telemetria de economia** persistida no trace: tokens de entrada/saída, custo estimado, cache local e do provider, chars de contexto poupados, tarefas paralelas, escaladas de modelo, retries e degradações aplicadas.
- **SDK programático** (`src/sdk.ts`): `izanagi.run({ objective })` executa a mesma engine da CLI sem saída no terminal e devolve artefatos por id, telemetria, verificação e trace; `izanagi.plan({ objective })` estima modo, contratos e custo SEM executar nem gastar token. O handle é uma Promise que também assina eventos do run (`task:start`, `run:complete`, `healing:start`).
- **CLI**: `izanagi run` ganha `--mode`, `--budget`, `--max-cost`, `--model`, `--local`, `--cache` e `--no-commander`. Comandos novos: `izanagi models` (catálogo + roteamento por papel + custo por 10k tokens) e `izanagi budget [run-id]` (para onde foi o orçamento, por fase, com verificação por tarefa).
- **Token Benchmark** (`izanagi benchmark tokens`): compara o plano do caminho legado com o do Commander em três dimensões separadas (chamadas de modelo, teto de tokens, custo em USD), de forma determinística. O relatório declara explicitamente o que NÃO mede.

### Fixed
- **Nós dependentes não recebiam a saída dos predecessores**: o grafo tinha dependência topológica sem transferência de informação (o nó `implementation` dependia de `architecture` mas o prompt só continha a tarefa original do run). Corrigido pelo Context Resolver.
- **Lista de agentes fixa dentro do orchestrator**: `agentIds()` era um array literal que ignorava agentes do projeto do usuário e de `agents/generated/`. Substituído pelo Agent Capability Registry lido do disco.
- **Categoria escolhida por ordem de detecção, não por intenção**: "auditar a segurança da API" caía no template de backend porque `api` aparecia antes de `segurança` na tabela de sinais. Agora existe uma ordem de intenção explícita.
- **Custo saturado no score do Model Router**: a contribuição de custo era `min(0.2, ...)`, então qualquer modelo abaixo de $0.016/1k empatava no teto e um modelo self-hosted de custo zero perdia para um pago por 100ms de latência. Agora é proporcional. Encontrado pelo próprio Token Benchmark.
- **Portão duplicado de validação**: com contrato presente, a reprovação acontecia duas vezes (schema e verificação) e escondia o relatório de verificação justamente no caso em que ele é mais útil. Agora a Verification Engine é o portão único quando há contrato.

### Compatibility
- Sem plano do Commander, o `Orchestrator` segue **exatamente** o caminho legado (Planner por categoria, um modelo para o run inteiro). Todos os testes anteriores passam sem alteração.
- `ModelRouter.route()`, `PhaseTokenBudget`, `validateArtifact`, `ArtifactRegistry`, `Healer`, `CheckpointStore`, `ApprovalStore` e `DecisionJournal` mantêm assinatura.
- Nenhum comando da CLI foi removido. `--runtime` continua aceito como no-op.
- Campos novos em `RunTrace` (`mode`, `telemetry`, `verification`) são opcionais: traces antigos continuam legíveis, e `izanagi budget` diz explicitamente quando um run é anterior ao Token Economy Engine.

---

## [3.10.1]: 2026-08-23

### Changed
- **Documentação auditada para a era poliglota**: README reescrito em torno da topologia poliglota (instalação, variáveis de ambiente e comandos de teste por núcleo), `docs/POLYGLOT.md` sincronizada com as medições atuais, SYSTEM/RULES/CONTRIBUTING/ROADMAP e `core/*.md` revisados contra a realidade do repositório.
- **Actions do CI unificadas e pinadas por SHA**: `actions/checkout@v7.0.1` e `actions/setup-node@v6.1.0` em todos os workflows, eliminando o warning de deprecação do Node 20 nos runners.

---

## [3.10.0]: 2026-08-23

### Added
- **Progressive disclosure nas skills v2**: front-matter `references:` declara os arquivos de apoio de cada skill em `.skills/<name>/`; `izanagi-next skill show <name> [--ref <arquivo>]` exibe skill e references sob demanda; `skill-migrator --check` valida a sincronia sem escrever.
- **Gate anti-racionalização na fase 4 do `izanagi-next run`**: o artefato final passa pelo Anti-Rationalization Engine antes da entrega. Blocker reprova o gate e dispara auto-heal (N=2); Major/Minor são advisory; `rust-core` ausente degrada o gate para advisory com exit 0.
- **Provenance OIDC no publish npm**: `publish.yml` ganha `id-token: write` escopado ao job e publica com `--provenance` (fail-closed); attestation SLSA v1 verificável no registry.

### Fixed
- **Rodapé de proveniência determinístico nos exporters**: os adapters gerados por `izanagi export` incluem um rodapé gerado deterministicamente, idempotente byte-a-byte entre máquinas (elimina diffs falsos entre execuções/regenerações).

---

## [3.9.0]: 2026-08-23

### Added
- **Anti-Rationalization Engine em Rust** (`crates/izanagi_core`): scanner determinístico regex-free de racionalizações (33 padrões / 8 categorias), exposto como operação NDJSON `scan-rationalizations` com subcomandos `--file=<path>`/`--stdin` e flags `--version`/`--help`; exposto nos bindings WASM; 30 testes novos.

### Changed
- **Consolidação CI/CD (ADR-006)**: `publish.yml` vira CD exclusivo de tag `v*`/release (guard idempotente, least privilege) e o pipeline poliglota (`polyglot.yml`) absorve o teste sandbox do `npm run verify`.

### Fixed
- Higiene de repositório: `.gitignore` cobre os artefatos de build poliglotas; comentário de `engines` corrigido no workflow legado; removida a negação órfã de `agents/generated/c-systems-engineer.json` (arquivo não existe desde a 2.13.0).

---

## [3.8.0]: 2026-08-23

### Added
- **`izanagi polyglot status [--json|--strict]`**: auditoria de saúde dos 7 componentes poliglotas (binários Rust, orquestrador Go, engine Python, pacotes TS); `--strict` sai com exit 1 se algo estiver ausente.
- **`docs/POLYGLOT.md`**: referência canônica da topologia poliglota — contratos IPC, error codes (-32001..-32005), tabela de variáveis de ambiente, gaps conhecidos e resumo dos ADRs.

### Changed
- **Gates de qualidade Rust ativados no CI**: `cargo fmt` aplicado integralmente + 4 fixes semânticos do clippy (zero `#[allow]`); `fmt-check` e `clippy -D warnings` agora bloqueiam o pipeline; guard de idempotência e least privilege também reforçados no workflow legado.

### Fixed
- **postinstall tolerante a checkout sem `dist/`** (bug de CI): a auto-ativação do `izanagi-ai` não falha mais quando executada a partir de um checkout recém-clonado sem build prévio.

---

## [3.7.0]: 2026-08-23

### Added
- **Topologia poliglota ao lado do runtime npm legado** (Strangler Fig, ADR-001):
  - `crates/izanagi_core` (Rust): quality engine com 7 heurísticas anti-slop sobre TS/Python/Go, protocolo NDJSON stdin/stdout (`validate`/`rules`/`version`) e bindings WASM feature-gated.
  - `crates/izanagi_mcp` (Rust): cliente MCP JSON-RPC 2.0 sobre stdio (discovery + invocação pontual), agora com subcomando `call --tool=<name>` coberto por testes E2E.
  - `go-services/swarm_orchestrator` (Go): orquestrador de swarm (Uber Fx) com pipeline architect→engineer→qa→security via JSON-RPC 2.0 sobre UDS e event push.
  - `python-engine/ast_analyzer` (Python ≥3.10): análise semântica multilíngue (símbolos, complexidade ciclomática, imports) com tree-sitter + fallback estrutural.
  - `packages/sdk` (`@izanagi/sdk`, clientes tipados strict para os 4 núcleos + catálogo de skills) e `packages/cli` (binário `izanagi-next`, run em 4 fases com auto-heal N=2), mais o `skill-migrator` determinístico (skills v1→v2).
- **Catálogo de skills v2 (`.skills/<name>/SKILL.md`)**: 106 módulos migrados deterministicamente do legado `skills/` com seções Triggering Criteria / Step-by-Step Workflow / Verification Steps / Common Rationalizations / Red Flags (ADR-004).
- **CI poliglota GitHub Actions** (`.github/workflows/polyglot.yml`): jobs paralelos para npm legado, Rust+WASM, Go, Python e pacotes TS, com `requirements-dev.txt` pinado.
- **Topologia `.agents/agents/*.yaml` via `agent-migrator`**: os 22 agentes derivados JSON→YAML por migrador determinístico idempotente (ADR-005); `--check` detecta drift YAML↔JSON.

### Fixed
- **`doctor`**: a heurística de raiz não confunde mais os YAMLs derivados (`.agents/agents/*.yaml`) com uma instalação completa (que exige agentes em JSON); regressão coberta por testes.

---

## [3.6.0]: 2026-08-18

### Fixed
- **`resolveFrameworkRoot(cwd)` false-positived on any `.agents/` folder, even one containing only `.agents/memoria/`** (written by the runtime itself on `izanagi run`, with `izanagi init` never having been called). Every CLI command (`doctor`, `run`, `agent list`...) then looked for `RULES.md`/`skill-resolver.json` inside that incomplete `.agents/` and failed silently: reproducible inside this repo's own checkout after any local test run. Fixed to require `.agents/core` (the marker `izanagi init`'s `core` pack always writes) before treating `.agents/` as the framework root.
- **`AGENTS.md`/`SYSTEM.md`/`RULES.md` version banners were still `2.11.0`/`1.0.0`/`1.0.0`**, unchanged since before 3.0.0 despite real content edits landing in that window. Unified to `3.6.0`.
- **Stale counts**: test count said `165`/`152` in different files (real: `262`); "vs. 21 core" in `README.md`/`SYSTEM.md` (real: 22, since `/ai-engineer` shipped in 3.1.0); `AGENTS.md` referenced a dead example agent (`agents/generated/c-systems-engineer.json`) removed back in 2.13.0; `izanagi export`/`init` CLI-target lists omitted `opencode` despite it being the default adapter.
- **`agents/senior-engineer-agent.json`'s `optionalSkills` had `"architect-agent"`/`"database-agent"`** (agent filenames, not skill aliases: unresolvable in `skill-resolver.json`): the same bug class 2.13.0 fixed in `pm`/`devops`/`database` but missed here. Renamed to the real aliases (`architect`/`db`). A repo-wide scan now confirms 0 unresolved `requiredSkills`/`optionalSkills` references across all 22 agents.
- **`dist`/`src/exporters.ts` templates for all 6 CLI adapters, and the real `CLAUDE_AGENT_TRIGGERS` delegation strings, violated the framework's own Rule 13 (zero em-dash "—" as text ornament)**: ~90 instances, found by asking "does the generator follow the rule it enforces on output?" It didn't. Purged; also widened `truncate(a.role, 70)` to `140` in `claudeMainTemplate` (the old limit cut agent descriptions mid-sentence in `CLAUDE.md`'s table). Rule 13 and the `anti-ai-slop` skill now also explicitly ban `"--"` (double ASCII hyphen, which many editors/renderers auto-convert to an em-dash): single `"-"` for compounds/ranges/bullets is unaffected.
- **`agents/generated/` had accumulated 8 junk agents from old ad-hoc `izanagi agent create` testing** (`500-specialist`, `banco-specialist`, `login-specialist`, `produco-specialist`, `simples-specialist`, `testes-specialist`, `x-specialist`, `y-specialist`: e.g. `x-specialist`'s entire purpose was `"Implementar módulo X"`), the same class of mess 2.13.0 cleaned up once already. Since `loadIzanagiAgents()` scans `agents/generated/`, every one of these was being exported as a real native subagent into `.claude/`, `.opencode/`, and `.codex/` in this very repo. Deleted the source files and every already-exported artifact, regenerated clean.

### Added
- **`izanagi-ai` now activates itself on `npm install`.** New `postinstall` script (`src/scripts/postinstall.ts`): when the package is installed as a real dependency (detected by `getPackageDir()` sitting inside a `node_modules` folder, not a dev checkout) and the target project hasn't already run `izanagi init` (no `.agents/core`), it silently runs the equivalent of `izanagi init --cli all` in the consumer's project (`process.env.INIT_CWD`, which npm sets to where `npm install` was invoked from: not `process.cwd()`, which inside a postinstall hook is the package's own directory). Generates every CLI adapter (not just one) since postinstall has no way to know which AI tool the user will open next, and the cost of unused adapter files is near zero. Wrapped in try/catch: never fails the consumer's `npm install`. This closes the exact gap that caused a real user's project to have `izanagi-ai` installed with zero `.claude/`/`AGENTS.md` at the project root: the framework existed only inside `node_modules`, invisible to any AI CLI, until `izanagi init` was run by hand.
- **Native `/agents` orchestrator command for Claude Code** (`.claude/commands/agents.md`, generated by a new `claudeOrchestratorCommandTemplate()` in `exporters.ts`). Mirrors `.opencode/agent/agents.md`'s Supervisor + Swarm protocol (5-step decompose → route → coordinate-by-artifact → validate → deliver), adapted to Claude Code's real dispatch mechanism (parallel Agent tool calls in one response, not opencode's own invocation syntax): Claude Code had no equivalent entry point for the multi-agent swarm mode before this.
- **`CLAUDE.md`'s "Agentes nativos" section rewritten** to state delegation as the default (answering directly as a generalist is the exception), added a task-type → agent(s) → chain quick-reference map, and explicitly named Rule 3 (Skill Composition Obrigatória) as the reason an agent's declared `Chains` sequence must run to completion, not just its first skill.
- **New skill `payments-billing`**: Stripe/Paddle/Mercado Pago integration (webhook signature verification, idempotency via event-id table + client `Idempotency-Key`, ack-then-process, subscription lifecycle with dunning, "never trust the browser redirect, only the webhook"). The framework promises a complete SaaS vertical slice but had no skill for the single most common thing a paid SaaS needs beyond auth+CRUD. Wired into `senior-engineer`'s `fullstack` chain and the `fullstack_crud`/new `billing_integration` compositions.
- **New skill `editorial-layout`**: magazine/editorial grid composition (asymmetric type scale, structural white space, purposeful broken grid, non-card layout patterns) as a concrete alternative to the "hero + 3 cards" tell.
- **New skill `conversion-copywriting`**: the positive complement to `anti-ai-slop`'s catalog of what to avoid: headline/CTA/microcopy structure built on the "would this sentence fit any product in the world?" specificity test.
- Both new design skills wired into `senior-engineer`'s `fullstack` chain, `animation`'s `optionalSkills`, and the `web_cinematic`/`fullstack_crud` compositions: not just added to the library unused.

106 skills (was 103), 258 resolver aliases (was 248), 16 compositions (was 15). `izanagi doctor` PASSED (0 errors, 0 warnings), 0 unresolved agent→skill references, all 262 tests pass: verified after every step, including a fresh `npm run build` from `src/`.

---

## [3.5.0] — 2026-08-17

### Added
- **Default-on Unicode hygiene on every file write.** New `runtime/text/unicode-hygiene.ts`: `sanitizeText()` strips invisible Unicode control/formatting characters (zero-width space/joiner, bidi overrides, BOM, ...) and normalizes homoglyph spaces (non-breaking space, em/en spaces, ideographic space, ...) that LLM output sometimes contains — a zero-width space inside an identifier, or a non-breaking space where indentation expects a plain space, both cause silent, hard-to-debug breakage. Wired into `tools/registry.ts`'s `fs.write` (the one choke point every generated file passes through) and `contracts/artifacts.ts`'s `makeArtifact()`. Always on, no opt-in, pure regex — zero new dependencies, zero network/LLM calls. Rewritten once already: a first char-by-char implementation cost ~260ms on a 1.5MB file; the regex-based version costs <4ms on the same file.
- Evaluated `github.com/guillaumemeyer/watermarks-remover` for a broader "AI watermark removal" feature and deliberately did not adopt its architecture: it's a Python microservice with per-approach Docker images running real watermark-detection ML models (SynthID, MarkLLM, CtrlRegen, MarkDiffusion), and its statistical-watermark-removal path rewrites text via an LLM call — real token cost, against this framework's zero-dependency, zero-extra-token design.

---

## [3.4.0] — 2026-08-17

### Fixed (CRITICAL)
- **The 3 commits after the 3.3.0 release (crash-safe MemoryStore/Tracer persistence, dashboard live SSE updates, dashboard visual polish) were pushed to GitHub but never published to npm** — `izanagi-ai@3.3.0` on the registry was missing all of it. Caught because the version number hadn't changed, so nothing signaled a re-publish was needed. This release ships everything below.

### Added
- **Crash-safe persistence**: `MemoryStore` now calls `save()` from every mutator (`recordAgentRun`/`recordSkillRun`/`recordModelRun`/`recordFailure`/`invalidateFailure`/`archiveFailure`/`addLearning`) instead of relying on one explicit `.save()` at the end of a run. `Tracer.flush()` persists a partial `RunTrace` snapshot after every span closes. Closing the CLI mid-run (Ctrl+C, crash, closed terminal) no longer loses that run's progress.
- **`izanagi dashboard` live updates**: new `/api/events` Server-Sent Events endpoint backed by `fs.watch` on the state directories (the dashboard and `izanagi run` are separate processes, so this is the channel that actually works across them — the in-memory Event System isn't reachable from a different process). The page now has a "● live" indicator and refreshes the visible run/benchmark list automatically.
- **Dashboard Execution Graph** now renders `trace.graph.parallelBatches` as real side-by-side lanes instead of a flat span list (falls back to spans for older traces without a graph). Runs without an `evaluation` field render a "running" badge instead of breaking. Memory panel gained a Models table (`recordModelRun` stats existed but were never surfaced anywhere).
- **Dashboard visual polish**: refined palette, pill badges, animated live-dot, and a real stats bar (total runs, pass rate, avg score, in-progress count, runs needing healing) computed client-side from the same data already fetched — no invented numbers.

---

## [3.3.0] — 2026-08-16

### Added
Izanagi Evolution — audited the runtime against a 7-phase roadmap (Foundation →
Reliability → Observability → Model Runtime → Memory → Arena → Platform)
before writing any code. Found ~70% already implemented (ArtifactRegistry,
EvaluationEngine, Healer, ModelRouter, MemoryStore, BenchmarkRunner all
pre-existed); closed the real, specific gaps only — no reimplementation, no
invented metrics/benchmarks/results, one commit per phase:

- **Foundation**: `FailureCategory` (12-value failure-origin taxonomy,
  `runtime/recovery/healing.ts`), `ArtifactRef` provenance (`id`/`producer`/
  `createdAt`/`status`, populated from the existing `ArtifactRegistry`).
- **Reliability**: `ArtifactRegistry.detectRegression()` — a healed retry that
  scores worse than the version it replaced now fails the node instead of
  silently "succeeding" (roadmap's `HEALING_REJECTED` concept). Verified the
  heal→retry→evaluate verification loop already existed end-to-end.
- **Observability**: real-time Event System (`runtime/observability/events.ts`)
  — `EventBus` emitting `run.*`/`node.*`/`evaluation.*`/`diagnosis.*`/
  `healing.*`/`verification.*`/`quality_gate.*`; new `OrchestratorOptions.onEvent`
  hook (the dashboard below consumes the underlying data, not this hook yet).
- **Model Runtime**: `OllamaAdapter`, `LMStudioAdapter`, `OpenRouterAdapter`,
  `CustomOpenAICompatibleAdapter` (`runtime/llm/client.ts`) — local providers
  require explicit opt-in (`IZANAGI_OLLAMA_ENABLED=1` etc.) so the existing
  zero-config headless mode can't silently break.
- **Memory**: failure-pattern lifecycle — `MemoryStore.invalidateFailure()` /
  `archiveFailure()`, new `izanagi memory invalidate|archive <pattern>`.
- **Arena**: `BenchmarkRunner.runBaselines()`/`compareBaselines()` (N producers
  head-to-head, genuine ties return no forced winner), `izanagi benchmark
  report <id>`, `izanagi arena` as a literal alias for the existing benchmark
  CLI (roadmap's naming, zero reimplementation).
- **Platform (foundation only, not the full phase)**: `izanagi dashboard
  [--port N]` — a local `node:http` server (zero new dependencies) reading
  straight from `TraceStore`/`ArtifactRegistry`/`MemoryStore`/benchmark
  reports, serving a single embedded-HTML page (Run Explorer, Arena panel,
  Memory panel). Deliberately not built: hosted multi-user platform, auth,
  Skill/Agent Registry UI, plugin extensibility — scoped down to match how
  the rest of the framework already works (local-first, single-user) after
  asking the user directly instead of guessing.

250/250 tests passing (57 new across the 7 phases), `izanagi doctor` PASSED
after every phase, no breaking changes to any existing CLI command or public
API.

---

## [3.2.0] — 2026-08-16

### Added
- **`checkNestedDuplicate()` (`src/cli/checks.ts`)**, wired into both `izanagi doctor` and `izanagi init`, detects the `<name>/<name>` nested-duplicate folder pattern (e.g. `izanagi-ai/izanagi-ai/`) — created when `git clone <repo>` is run from inside a directory already named after the repo, or `izanagi init <dir>` is pointed at a subfolder instead of the current directory. Found by dogfooding: a real project ended up with the framework's `.git`/`.claude`/`package.json` one level below where the CLI was actually opened, so Claude Code (and every other adapter) discovered an empty outer folder and never surfaced the 22 native agents, slash-commands, or the 103-skill library "out of the box" — exactly the symptom users have reported as "skills/agents aren't showing up automatically." `doctor` now surfaces this as a warning with the exact fix (flatten `<nested>` into the parent, reopen the CLI there); `init` warns before installing into a destination that already has this shape.

---

## [3.1.0] — 2026-08-15

### Fixed (CRITICAL)
- **`izanagi init` never actually generated a Claude Code adapter unless `--cli claude` was passed explicitly or a `.claude/` folder already existed.** `installToProject()`'s CLI auto-detection only checked for existing adapter folders in the target project (`.cursor`, `.claude`, `.github`, `.codex`, `.kimi`) before falling back to `opencode` as the default — so a brand-new project, or `izanagi init` invoked non-interactively (as Claude Code itself does when running shell commands, since stdin isn't a TTY), silently got the `opencode` adapter instead. This is very likely why users reported "skills and agents aren't showing up automatically in Claude." Fixed by detecting the CLI's own env vars first (`CLAUDECODE`/`CLAUDE_CODE_ENTRYPOINT` for Claude Code, with best-effort checks for Cursor/Codex/Copilot too) before falling back to folder-based detection. Verified end-to-end: `CLAUDECODE=1 izanagi init <dir>` (non-interactive, no `--cli` flag) now generates `.claude/` correctly.
- **`exportToClaude()` only ever exported a hardcoded subset of 10 "curated" skills to `.claude/skills/`** (`CLAUDE_SKILLS`), even though the library has 103. This is very likely the second half of the "skills aren't showing up" report — asking Claude to list its skills only ever surfaced ~10. Claude Code's own progressive-disclosure design (name+description always loaded, full body only read when a skill activates) makes exporting the whole library cheap, so `exportToClaude()` now calls the new `listAllSkillNames()` and exports all 103. `CLAUDE.md`'s own "Skills" section rewritten to stop duplicating the skill list inline (redundant with what Claude Code already loads natively from `.claude/skills/*/SKILL.md`).
- **All 22 agent JSON definitions had a `model` field pinned to a specific dated Claude snapshot ID** (`claude-sonnet-4-20250514`, `claude-sonnet-4-6`, `claude-opus-4-1-20250805`) that no longer resolves in current Claude Code installs — invoking any of these as a native subagent failed outright with "model not found," which would read exactly like "the agent/skill isn't being used." Replaced with the generic tier aliases (`sonnet` / `opus`) that Claude Code resolves to the current model in that tier server-side, so this can't go stale the same way again.
- **`.manifest` generation double-counted skills.** `generate-manifest.ts` deduplicated resolved skill-resolver aliases by the *raw target string* (e.g. `skills/foo` and `skills/foo/SKILL` are two different alias targets that both resolve to the same `skills/foo/SKILL.md` file) instead of the *resolved path* — so 44 skills were counted twice, inflating the long-claimed "212 skills" figure. Real count is 103 in `skills/` (168 across all 11 catalogued categories including `architecture/`, `coding/`, `database/`, etc.). Fixed the dedup key; corrected the "212 skills" claim to 103 everywhere in README.md/AGENTS.md/ROADMAP.md (and the `Skill Library` pack description, which also claimed a stale "111+").

### Added
- **New agent: `/ai-engineer`** (`agents/ai-engineer-agent.json`) — Software Engineer specialized in features that call, orchestrate, or evaluate an LLM: RAG pipelines, embeddings/vector DBs, autonomous agents with tool-calling/MCP, versioned prompt engineering, and LLM output evaluation/guardrails. Deliberately scoped apart from `senior-engineer` (generic full-stack/CRUD/UI) to avoid overlap — its own identity explicitly calls out the boundary and hands off to `senior-engineer` for non-AI plumbing. Wired into `CLAUDE_AGENT_TOOLS`/`CLAUDE_AGENT_TRIGGERS` (`src/exporters.ts`) and the agent count/table updated in AGENTS.md/README.md/SYSTEM.md/ROADMAP.md (21 → 22).

All 217 tests pass; `izanagi doctor` PASSED (0 errors, 0 warnings); `izanagi init`/`izanagi export --cli all` re-verified end-to-end in this repo's own `.claude/`, `.codex/`, `.cursor/`, `.github/`, `.kimi/`, `.opencode/` (dogfooded — all previously stale from before this release, regenerated clean).

---

## [3.0.0] — 2026-08-15

### Fixed (CRITICAL)
- **Every runtime CLI command (`run`, `doctor`, `memory`, `trace`, `eval`, `benchmark`, `agent`, `skill`, `workflow`, `resume`, `approve`, `reject`, `explain`, `chat`, `create`, `compile`) operated on the installed package's own directory, not the user's project.** `src/cli/index.ts` computed `baseDir` from `path.resolve(__dirname, '../../')` (the izanagi-ai install location) and passed it to every command, never consulting `process.cwd()`. Found by smoke-testing `izanagi init` + `izanagi doctor` end-to-end in a fresh scratch project: doctor reported the framework repo's own trace/memory counts instead of the empty scratch project's. In a real npm install (global or `npx`), this meant every runtime command after `init` would read/write inside `node_modules/izanagi-ai` instead of the user's actual project — the CLI only ever appeared to work when run directly from inside the framework's own repo checkout, where the two paths coincide by accident.
- Fix: wired in `resolveFrameworkRoot(cwd)` (already existed in `src/installer.ts`, unused) — prioritizes the project's own `.agents/` (created by `izanagi init`) and falls back to the package directory otherwise. `packageDir` (via `getPackageDir()`) is now used only for the CLI's own `package.json` version lookup.
- Bumped as a major version: this changes the resolved root directory for every runtime command, a fundamental (if previously-broken) behavior change.

---

## [2.13.0] — 2026-08-15

### Added
- `exportToOpencode()` (`src/exporters.ts`) + `izanagi export --cli opencode`: `.opencode/agent/*.md` (the 21 specialist agents + the "Izanagi Multi-Agent Orchestrator" invoked via `/agents`) are now generated from `agents/*.json`, the same way as every other CLI adapter. Previously `src/installer.ts` only did a one-time static copy from a frozen snapshot shipped in the npm package — any fix to an agent's identity/handoffs/tools never reached opencode/Kimi CLI users. Verified against opencode's actual docs first: the `mode` frontmatter field (primary/subagent/all) defaults to `all` when omitted, which all files already had, so automatic description-based dispatch was never actually broken — the real bug was pure staleness, not a missing config field.

### Fixed
- **`AgentFactory.generate()`** (`izanagi agent create`) wrote the genome file to `agents/generated/` unconditionally, even when `validateGenome()` failed — contradicting agent-architect's own "Sem aprovação, sem registro" rule and inconsistent with `SkillFactory`, which correctly withholds the file on failure. Now gated the same way.
- **`loadIzanagiAgents()`** only scanned `agents/*.json`, so an agent successfully registered via `izanagi agent create` in `agents/generated/` was runnable via `izanagi run` but invisible to `exportToClaude()`/`exportToCodex()`/etc. — never reachable as a native subagent without a manual file move. Now scans `agents/generated/` too (matching `SkillResolver.loadAgent()`'s existing behavior).
- Removed 9 junk files that had accumulated in `agents/generated/` from past ad-hoc CLI testing (single-word test prompts like "500", "banco" — not real agents); would have been exported as garbage subagents the moment the fix above went live.
- Tool-grant mismatches in `CLAUDE_AGENT_TOOLS` (`src/exporters.ts`): `adversarial-critic` was missing `Bash` despite its identity mandating an active "try to actually break it" execution phase; `bug-hunter` was missing `Write` despite its own always-rule requiring it to create new regression-test files; `product-reasoner` was missing `Write` despite claiming to persist a requirements artifact.
- `agents/pm-agent.json`, `devops-agent.json`, `database-agent.json`: `optionalSkills` listed `"architect-agent"` (an agent filename, not a skill/alias) — renamed to the real alias `"architect"`.
- Softened `agent-architect`'s identity/never-list claim of an automated `minScore` evaluation gate before registration — the actual code only checks structural genome completeness; `minScore` is genuinely unmeasurable before an agent has ever run, and is really consumed later by the separate, manual `izanagi eval` command. Text now describes what's real vs. what `minScore` is actually for.
- `SYSTEM.md`: Policy Engine and Evidence System sections claimed guarantees ("Wired em `ToolRegistry.execute()`") that don't hold — `Orchestrator.executeNode()` calls the LLM producer directly and never touches `ToolRegistry`/`PolicyEngine`/the Evidence module in the real `izanagi run` path. Both are real, tested, working subsystems in isolation, just not wired into the reachable execution path yet; marked with explicit caveats instead of overclaiming an enforced security boundary.
- `izanagi --help`: pointed the documented `create agent`/`create skill` example at the real, validated `agent create`/`skill create` Factory pipelines instead of the bare unvalidated scaffold command.
- `skills/feature-flags`: Split.io → Harness FME (acquired/rebranded), a stale vendor name the 2.11.0 fact-check pass missed.
- `skills/sequence-diagram-builder`: fixed a real Mermaid.js semantics error (dashed arrows mean "reply", not "async" — the file's own worked example contradicted its own checklist item).
- 31 of 103 skills still carried legacy frontmatter (`version`/`compatibility`/`triggers`/`token_budget`) and an English "> Version... Priority..." banner left over from an older skill-authoring generation. Stripped to `name`+`description` only, matching the other 72 already-normalized skills (all fields have safe defaults in `resolver.ts`).

All 217 tests + AgentFactory/SkillFactory-specific tests pass; `izanagi doctor --deep` still PASSED (0 errors, 0 warnings) after every change in this release.

---

## [2.12.0] — 2026-08-14

### Fixed
- **`.claude/agents/<slug>.md` (the file the Agent tool actually auto-delegates to) now renders each agent's `identity` field**, not just the one-line `role`. Every densely-researched agent identity (OWASP Top 10:2025, WCAG 2.2 SC numbers, TypeScript strict flags, Testing Trophy, etc.) was previously discarded at the primary invocation path — only the manually-typed `/<slug>` slash command had it.
- Fixed a systemic `-agent` slug-suffix bug: 26 `handoffs[].to` entries and 5 chain steps across 15 agent JSON files pointed at non-existent subagent names (e.g. `senior-engineer-agent` instead of the real `senior-engineer`) — any orchestration reading declared handoffs would fail to resolve roughly two-thirds of them.
- `techlead-agent.json` had `handoffs: []` despite being a declared inbound target from 3 other agents, with no path back after a failed review; added handoffs to `senior-engineer`/`qa`.
- Disambiguated overlapping agent triggers: the four new-project entry points (`discovery`/`product-reasoner`/`architect`/`pm`) and the five post-delivery review agents (`qa`/`security`/`techlead`/`adversarial-critic`/`evaluator`) previously matched the same generic requests with no signal for which to pick.
- `senior-engineer`'s TDD rule was gated on "before declaring done" (allowed write-then-test); reworded to a red-before-code gate matching `bug-hunter`'s stronger phrasing. Added `architecture-patterns` to its core skills (was optional-only, so `implement`/`bug`/`refactor` chains never touched it).

### Changed (token economy)
- Removed the "Sempre/Nunca (consolidado de todos os agentes)" block from `CLAUDE.md` — duplicated all 21 agents' rules (including single-agent-only ones) into an always-loaded section.
- Removed `ui-ux-pro-max`/`motion-design`/`animation-web`/`webgl-3d` from `CLAUDE_SKILLS` — niche visual/3D skills paying a fixed cost every session regardless of task, already reachable on-demand via the owning agents.
- `CLAUDE.md`: 7921 -> 5899 bytes this release (11891 at the start of the 2.11.x token-economy pass).
- Regenerated stale `.codex/instructions.md`/`.github/copilot-instructions.md` (were listing 12 of 21 agents, stale path from a different machine).

### Changed (output quality / anti-AI-slop)
- `RULES.md` rule 12 contradicted rules 14-16: it mandated `bg-zinc-950`+glassmorphism+bento as THE anti-generic answer, while 14-16 ban any default aesthetic and require a bespoke per-niche direction. Reworded rule 12 (and its 4 echoes across the CLI export templates) to state the principle without prescribing one look as default.
- `skills/frontend/SKILL.md`'s "every public page must follow" snippet was itself the exact AI-slop cliché its sibling skill `anti-ai-slop` flags as a tell; marked as a reference example for one specific direction, not a copy-paste template. Its form/button/feedback/typography examples switched from default Tailwind gray/blue to the file's own declared brand tokens, plus a warning against Inter-only typography.
- Added "See also" cross-references between `animation-web`/`motion-design`/`webgl-3d` SKILL.md files pointing at `core/skill-composer.md`'s chains.

---

## [2.11.1] — 2026-08-14

### Added
- `caveman` (ultra-compressed communication, ~65% output token cut) added to `CLAUDE_SKILLS` — always-loaded alongside `economia-tokens`, the two token-economy skills (input side + output side).

### Changed
- **`CLAUDE.md` no longer mandates reading `AGENTS.md` in full before every task** (was an unconditional ~12.6KB read on top of `CLAUDE.md` itself, every session). `AGENTS.md`/`SYSTEM.md`/`RULES.md` are now referenced on-demand for the specific topics `CLAUDE.md` doesn't already cover (release flow, full folder structure, internal engines).
- Agent table's role column and always-loaded skill list descriptions in `CLAUDE.md` truncated harder (full untruncated role -> 70 chars, 120 -> 60 chars) since the full detail is already reachable on-demand via `.claude/agents/<slug>.md` and each skill's own file — no functionality lost, just deferred to when it's actually needed.
- `CLAUDE.md`: 11891 -> 7921 bytes (-33%).
- Fixed stale agent/skill counts in `izanagi export --help` (said 12 agents/13 skills; actual is 21/14).

### Removed
- Stray `caveman/README.md` from the skill export — no other skill in the library ships one; not part of the `SKILL.md` convention.

---

## [2.11.0] — 2026-08-14

### Added
- **Subagents nativos do Claude Code** (`.claude/agents/*.md`): os 21 agentes agora exportam no formato nativo (`name`/`description`/`tools`/`model`) além dos comandos slash — aparecem no Agent tool e o Claude Code delega sozinho pela `description` (padrão "Use PROACTIVELY quando..."), sem precisar chamar por nome. `tools` é escopado por papel (nunca herda acesso total).
- Cada `.claude/agents/<slug>.md` lista suas skills por caminho (`skills/<nome>/SKILL.md`), lidas sob demanda só quando o agente é ativado — segunda camada de progressive disclosure além da já existente (skill body só carrega quando a skill é ativada).

### Changed
- **Export de skills pro Claude Code deixa de resumir o corpo.** O resumidor (`parseSkillMarkdown`) quebrava listas/parágrafos em texto corrido ilegível; o corpo agora é cópia fiel do SKILL.md original — carregamento sob demanda já é gratuito, resumir só destruía a qualidade.
- **Descrições de todas as 103 skills reescritas**: uma frase, gatilho de uso explícito ("Use quando..."), sem fluff de marketing ("Inspirado em X, Nk stars") — cada skill tem custo fixo (~100 tokens) em toda sessão só por existir; a descrição precisa carregar sinal, não enfeite.
- **21 agentes tiveram a `identity` aprofundada** com pesquisa grounded em fontes reais e atuais (2026): OWASP Top 10:2025, OAuth 2.1/PKCE, Expand-Contract migrations, INVEST/BDD, ISO/IEC 25010, Cognitive Load Theory, Opportunity Solution Tree, entre outras — nomeando ferramentas/padrões/versões específicas em vez de "melhores práticas" genérico.
- **20 skills de maior tráfego aprofundadas** com referências reais e correções factuais (ex.: GSAP é gratuito para uso comercial desde a aquisição pela Webflow em abr/2025; Google descontinuou FAQ rich results em mai/2026; OWASP Top 10:2025 consolidou SSRF em Broken Access Control).
- Regra "Study-First" (`RULES.md`/`AGENTS.md`) deixa de mandar carregar as 4 arquivos de `.agents/memoria/` inteiros em toda tarefa — só `contexto.md` sempre, o resto por domínio da tarefa.
- `agents/*.json`: removidos os campos `constraints`/`requiredSkills`, redundantes com `never`/`skills`.

### Fixed
- `izanagi doctor`/`izanagi chat /doctor` detectavam "modo projeto instalado" (`.agents/` como raiz) pela simples existência da pasta `.agents/`, mesmo quando ela só continha `.agents/memoria/` local — passava a procurar `SYSTEM.md`/`RULES.md`/`skill-resolver.json` no lugar errado e falhava com "missing". Agora exige `.agents/agents/` (instalação completa) antes de trocar a raiz.
- `core/skill-resolver.json` tinha uma edição local não commitada (nunca enviada) que derrubava os aliases de 248 para 116, quebrando `routing.test.ts` — restaurado para a versão consolidada do commit `ae86d8a`.

## [2.10.4] — 2026-08-12

### Added
- **Policy Engine** (`src/runtime/security/policy.ts`): permissão contextual (ambiente dev/ci/produção, trust tier builtin/generated/community), distinta do Security Scanner (que só detecta conteúdo perigoso). Wired em `ToolRegistry.execute()`.
- **Trust tiers no Skill Scanner**: `scanDirectory` infere builtin/generated/community pela origem e `decideByTrustTier()` aplica bloqueio escalonado (mesmo nível de risco pode ser permitido para builtin e bloqueado para community) — inspirado no modelo de tiers do Hermes Skills Hub.
- **Checkpoint/Resume real** (`src/runtime/recovery/checkpoint.ts`): o Orchestrator salva o progresso a cada rodada de batches; `resumeRunId` retoma sem replanejar nem reexecutar nós já concluídos, restaurando budget/artefatos/modelo. `izanagi resume <run-id>`.
- **Decision Journal** (`src/runtime/memory/decisions.ts`): decisão + alternativas realmente consideradas (com score) + razão + confiança, para model-routing e agent-routing. `izanagi explain <run-id>`.
- **Artifact Registry** (`src/runtime/artifacts/registry.ts`): artefatos rastreáveis (produtor, hash, dependências, versão em retry/replan) — `consumers()`/`history()` respondem rastreabilidade sem reconstruir a partir do trace.
- **Human-in-the-loop real**: novo `GraphNode.kind: 'approval'` pausa a execução (não é falha, não aciona self-healing) até decisão via `izanagi approve <run-id>` / `izanagi reject <run-id> --reason="..."`, retomando pelo mesmo mecanismo de checkpoint.
- CLI: `izanagi resume`, `izanagi approve`, `izanagi reject`, `izanagi explain`.

### Changed
- **BREAKING (comportamento, não API):** `izanagi run` agora executa via Adaptive Runtime (graph + adaptive routing + evaluation + trace + self-healing + memory) **por padrão** — antes disso era necessário `--runtime`/`-r`, e sem essa flag o comando só imprimia um plano estático e gravava `izanagi-prompt.md`, sem de fato executar nada. Elimina o caminho paralelo entre "run estático" e "run --runtime". `--runtime`/`-r` continuam aceitas como no-op de compatibilidade.
- Novo modo `izanagi run "..." --prompt-only` (`-p`) preserva o comportamento antigo de só compilar `izanagi-prompt.md` para colar em outra ferramenta de IA, sem executar nada.
- `ModelRouter.route()` respeita `IZANAGI_MODEL` (override manual) e `ModelRouter.loadProjectProviders()` lê `.izanagi/izanagi.config.json → models` — extensibilidade de catálogo que já era documentada mas nunca implementada.
- `MemoryStore` passa a rastrear performance por modelo (`recordModelRun`/`modelStats`/`historicalPerformance()`), preenchendo `RoutingContext.historicalPerformance`, que antes existia no tipo mas nunca era populado.

### Fixed
- `GraphNode.condition` e `BenchmarkValidator.check` eram avaliados via `new Function(...)` — execução de código arbitrário sobre dados que podem vir de `.agents/benchmarks/*.json` de terceiros. Substituído por um avaliador de expressão seguro (parser/AST próprio, sem `eval`).
- `TraceStore.list()` tinha um comparador de sort inconsistente (nunca retornava 0), causando ordenação não-determinística de runs com o mesmo timestamp — corrigido com desempate por sequência monotônica.
- Removida a duplicação de roteamento de modelo entre `Orchestrator` e `cli/commands/run.ts` — o producer da CLI agora consome `ctx.model`/`ctx.provider` do próprio Orchestrator em vez de rotear de novo e aplicar fallback manual.
- `izanagi run`/`resolve` não era `await`ado no dispatcher da CLI (fire-and-forget em uma função async) — corrigido.
- Removida autodependência de `izanagi-ai` no próprio `package.json`.

### Removed
- 5 agentes placeholder de teste comitados por engano em `agents/generated/`.

---

## [2.10.0] — 2026-08-11

### Added
- **Agent Genome (PHASE 7)**: os 18 agentes core agora declaram os 13 campos formais do genome (purpose, capabilities, requiredSkills, optionalSkills, inputs, outputs, constraints, permissions, handoffs, memory, evaluation, tokenBudget, compatibility) — base para scoring e roteamento adaptativo.
- **Agent Factory via CLI**: `izanagi agent create "<requisito>" [--name=slug] [--skills=a,b]` gera agentes com genome completo em `agents/generated/`, detecta lacuna vs. os 18 core (recusa lacuna já coberta) e é descoberto automaticamente por `loadAgent`/`agent list`.
- **Skill Factory via CLI**: `izanagi skill create <nome> --gap="..." [--force]` cria skills em `skills/generated/<nome>/SKILL.md` com frontmatter de manifesto, security scan pré-escrita (persiste só com severidade LOW) e recusa de lacuna já coberta; bug de sobrescrita entre skills corrigido (subdir por skill + mkdir do parent).
- **Tool Registry (MCP-ready)**: `src/runtime/tools/registry.ts` — tools builtin `fs.read`/`fs.write`/`fs.ls` com fluxo discover → permission → validate → execute, sandbox de zona (anti path-traversal) e permissões least-privilege.
- **Evaluation Engine — veredito UNKNOWN**: sem métricas mensuradas o runtime agora emite **UNKNOWN** com recomendação explícita de evidência (antes: nunca retornava o veredito).
- **Skill Scanner — DEFENSIVE_CONTEXT**: exemplos educativos/defensivos (não/evite/auditar...) deixaram de ser falsos positivos; `izanagi doctor --deep` passou a varrer as 212 skills sem falso positivo.
- **Testes**: 14 novos (factories: 6, tools: 7, scanner defensivo) — total 136 testes de runtime passando.

### Fixed
- **DNG-001**: regex `\/\b` nunca casava comandos destrutivos → padrão corrigido.
- **PER-001**: `Array.includes('*')` não detectava wildcards em permissões → `some(p => p.includes('*'))`.
- **SkillFactory**: todas as skills eram gravadas no mesmo arquivo e `writeFileSync` falhava sem subdir → subdir por skill + `mkdirSync` do parent.
- **Resolver/CLI**: `loadAgent` e `agent list` não enxergavam `agents/generated/` → agora varrem o diretório gerado.

### Documentation
- SYSTEM.md: novas seções (Execution Pipeline, Agent Factory & Skill Factory, Benchmarks & Regression, Model Router, Tool Registry, Doctor --deep) + tabela de módulos atualizada.
- README.md: tabela de comandos da CLI reescrita (agent create, skill create --gap, workflow, eval, benchmark, trace, memory, doctor --deep).

---
## [2.9.6] — 2026-08-11

### Fixed
- **Healing Engine**: skill_replacement agora aplica de fato a substituicao de skill no no (reescreve node.skills com a skill de fallback) em vez de apenas registrar a intencao; validacao usa validateArtifact em PT-BR com healing por artefato invalido.
- **Orchestrator**: avaliacao final consome o artefato test-results para reportar regressoes (testes falhando -> FAIL/BLOCKED com recomendacao); healing de validacao respeita retryNow com tentativas limitadas.
- **Skill Scanner**: regras reais funcionando — DNG-001 (comando destrutivo), PER-001 (permissoes wildcard), SCR-001 (scripts no frontmatter), NET-001/002, SEC-001, INJ-001/003, DNG-002/003/004.
- **LLM Executor**: adapters reais OpenAI/Anthropic/OpenRouter com validacao de env key, timeout e propagacao de erro HTTP (antes: stub inerte).
- **Memory/Trace**: agent stats persistidos e traces JSONL com load/list/retry de escrita.
- **Documentacao**: SYSTEM.md reescrito com a arquitetura real do runtime, AGENTS.md atualizado para 18 agentes / 212 skills / 15 composicoes, README.md reescrito.

### Added
- **122 testes de runtime** (node --test dist/runtime/tests/*.test.js): orchestrator (ciclo completo, retry, abort, skill_replacement, regressoes), evaluation, artifact contracts, resolver, scanner, memory, tracer, llm.
- **Frontmatter de metadados** (name, description, version, compatibility, triggers, token_budget) em 27 skills que nao declaravam.

### Enhanced
- Composicoes do resolver mapeadas por categoria de runtime (implementation, testing, debugging, database_design).
- .agents/memoria/ sincronizada com os aprendizados reais da sessao.

---
## [2.8.0] — 2026-08-10

### Added
- **14th Specialized Agent (`/qa`)**: QA & Test Automation Engineer (`agents/qa-agent.json` + `.opencode/agent/qa.md`) for automated unit testing, integration tests, E2E (Playwright), accessibility (WCAG), and quality gates.
- **Multi-Agent Swarm Default & Orchestrator Hardening**: Enforced parallel concurrent multi-agent delegation as default in Agents Orchestrator (`/agents`), forbidding monolithic single-agent execution on complex SaaS/application requests.
- **Advanced GitHub & AI Agent Curadoria**: Expanded `references/repos-ai-agents.md` with top open-source AI agent standards, prompt banks (grill-me, humanizer, websiteprompts), and modern UI component systems (21st.dev, Cult UI, Skiper UI, React Bits).
- **Persistent Memory Protection**: Automated persistent session checkpoints in `.agents/memoria/` to guarantee zero loss on hardware or application crashes.
- **New skill `design-directions`** (Style Selector): presents 3-5 BESPOKE design directions per industry (palette, typography, layout signature, motion signature) for the user to choose BEFORE any code — never a single template.
- **New skill `anti-ai-slop`**: full catalog of AI-generated design tells (Inter default, purple gradients, hero + 3 cards, rounded-2xl uniformity, "Build the future" copy) with detect/fix workflow and the identity test.
- **New skill references** for `design-directions` and `anti-ai-slop` (2026 curated sources: avoid-ai-design, Superdesign, 925studios, BSWEN/Anthropic grading).

### Enhanced
- **`economia-tokens` rewritten with real context engineering**: prompt caching (static first, dynamic last), lost-in-the-middle awareness (~32K), sliding window, model routing, output constraints, and a conscious exception (economy never sacrifices deliverable depth).
- **Agents Orchestrator rewritten as Supervisor + Swarm**: task decomposition, parallel dispatch with isolated context per agent, coordination via on-disk artifacts, aggregation, and mandatory Design Experience Flow (Style Selector → Anti AI-Slop → experience over speed).
- **Skill chains updated** (`web_cinematic`, `webgl_experience`, `fullstack_crud` + animation/senior-engineer/discovery agents) to include `design-directions` first and `anti-ai-slop` before QA.
- **RULES.md rules 13-16**: detailed anti-AI-slop catalog, dynamic industry-tailored design system, mandatory Style Selector, and AI-tells audit.
- **SYSTEM.md principles 13-15**: Style Selector, Anti AI-Slop, Token Economy.
- **Blueprint Engine & Materialization Contracts** synchronized across all 14 agents to enforce zero stubs, zero checklists, and full vertical-slice SaaS delivery (Landing Page + Auth + Dashboard + Backend + README + QA).
- **agents/INDEX.md** updated to 14 agents.

---

## [2.3.3] — 2026-08-03

### Fixed
- **Skill Resolver**: alias `learning` apontava para `skills/continuous-learning-engine` (inexistente — skill consolidada em `continuous-improvement`). Agora aponta para `skills/continuous-improvement/SKILL`.
- **`verify-build`**: `npm run verify` quebrava com `TypeError: selectedPackIds is not iterable` porque `installToProject` era chamado sem o segundo argumento. Agora passa todos os pack IDs no teste de instalação em sandbox.

### Removed
- **`skills/privacy-engineer`**: duplicata morta de `skills/security-privacy` (mesmo escopo LGPD/GDPR, marcada `disabled` no `.manifest`, sem uso em nenhuma chain). Removida skill + alias `privacy-engineer` do resolver.
- **`.manifest`**: catálogo estático obsoleto (versão 2.2.1, 55 paths quebrados, sem leitura em nenhum código). Removido do pacote e do repositório.

## [2.3.2] — 2026-08-02

### Added
- Portado `skills/tdd/references/writing-good-tests.md` (técnicas de escrita de testes de alta qualidade).
- Portado `skills/webapp-testing/examples/*.py` (4 exemplos Playwright: sandbox server, discovery de elementos, console logging, automação HTML estático) com paths adaptados para `outputs/`.

## [2.3.1] — 2026-08-02

### Added
- Portado `skills/ui-ux-pro-max/references/quick-reference.md` + `pro-rules.md` (regras UX da Apple/HIG de alto impacto em texto).

### Fixed
- URL `http://highscalability.com` → `https://highscalability.com` (mixed content).

## [2.3.0] — 2026-08-02

### Added
- **Discovery Agent** (`/discovery`): pré-produção completa antes de codar — entrevista, pesquisa web, preview e prompt de implementação.

## [2.2.1] — 2026-07-31

### Fixed
- /animation opencode agent: color: green era inválido no schema (só aceita hex ou tokens do tema) — agora color: "#22c55e" 

## [2.2.0] — 2026-07-31

### Changed
- **Package renamed back: `Izanagiai` → `izanagi-ai`** — o framework volta ao nome original Izanagi AI (repo GitHub `izanagi-ai`, site `SiteIzanagi`)
- **Bins renomeados**: `Izanagi`/`Izanagiai` → `izanagi`/`izanagi-ai` (comandos agora são `izanagi init`, `izanagi run`, etc.)
- CLI internamente renomeada: `Izanagi AI CLI`, config do projeto em `.izanagi/izanagi.config.json` (era `.Izanagi/Izanagi.config.json`)
- Documentação (AGENTS.md, README, CONTRIBUTING) atualizada para o novo nome/comandos

### Fixed
- `--help` imprimia "Unknown option" junto com a ajuda (caso `--help` compartilhava bloco com `default:`)

## [2.1.1] — 2026-07-31

### Added
- **Animation Engineer agent** (`agents/animation-agent.json`): sites cinematográficos — scrollytelling, scroll-driven animations, 3D WebGL e motion design
- **3 novas skills** (com `references.md` pesquisado em 2026):
  - `animation-web` — scroll image sequences estilo Apple, GSAP ScrollTrigger, Lenis, pinned sections, preloaders (referências: uiprompts.app, Skiper UI, KokonutUI, Apple product pages)
  - `webgl-3d` — Three.js / React Three Fiber, shaders, partículas, GLTF/Draco, perf budgets (referências: Bruno Simon, The Monolith, DeepSee, KINESIS)
  - `motion-design` — decisão de biblioteca GSAP vs Anime.js v4 vs Motion vs Lottie vs CSS, timing/easing/stagger
- **Agente opencode `/animation`** (`.opencode/agent/animation.md`): ativado digitando `/animation` no opencode; copiado automaticamente para projetos pelo `izanagi init`
- Classificação de tasks de animação/3D no `izanagi run` (ex: `izanagi run "site animado com 3d"` → Animation Engineer)

### Changed
- AGENTS.md atualizado: 11 agentes, skills ativas incluem animation-web/webgl-3d/motion-design

## [2.1.0] — 2026-07-31

### Added
- **Pack system** on `izanagi init`: interactive multi-select of skill packs (arrow keys, space, `a`/`n`) or `--packs a,b,c` flag. `core` is always included.
- `izanagi init <dir>` now creates the project directory if it doesn't exist, plus `.izanagi/izanagi.config.json` and `opencode.json` (auto-loads the framework in opencode)
- `izanagi run [agent] --task "<task>"`: run a specific agent (incl. custom ones created via `izanagi create`) with full skill chain resolution against `core/skill-resolver.json`
- Context resolution: CLI commands now prefer the project's `.agents/` (created by init) with fallback to the installed package
- Interactive pack selector with graceful fallback for non-TTY environments

### Changed
- **Package renamed `izanagi-ai` → `Izanagiai`** (bins `Izanagi`/`Izanagiai` unchanged) — reverted in 2.2.0
- `AGENTS.md` and `README.md` rewritten with the new CLI commands and pack system
- Commands `compile`, `list`, `doctor` now resolve agents/skills from project `.agents/`, cwd or installed package

### Removed
- **Postinstall auto-copy removed** — this was the cause of duplicated files (`.agents/` + package contents). `.agents/` is now created only by `izanagi init`

### Fixed
- `izanagi run "task"` (without `--task`) now works again alongside `run [agent] --task "..."`

## [2.0.8] — 2026-07-23

### Added
- `izanagi create <agent|skill> <name>` command to scaffold new agents and skills
- `coding/` directory (13 language/framework skills) to npm package and `izanagi init`

### Fixed
- `bin/izanagi.js` import path: changed `../src/cli/index.js` → `../dist/cli/index.js` to fix `ERR_MODULE_NOT_FOUND` on published package

## [2.0.7] — 2026-07-23

### Changed
- Bump version to 2.0.7

### Fixed
- `bin/izanagi.js` import path fix (previously attempted, incomplete)

## [2.0.6] — 2026-07-23

- Bump version to 2.0.6

### Fixed
- `bin/izanagi.js` import path: changed `../src/cli/index.js` → `../dist/cli/index.js` to fix `ERR_MODULE_NOT_FOUND` on published package

## [2.0.0] — 2026-07-22

### Changed
- Version bump to v2.0.0 (all Phases 1-6 implemented)
- Cleansed project-specific references for public release
- Fixed all broken paths in decision-engine skill chain matrix
- Registered 31 orphan skills in INDEX.md and skill-resolver.json
- Corrected count mismatches across INDEX.md, CHANGELOG.md, ROADMAP.md
- Updated ROADMAP.md to reflect actual implementation state

## [1.0.0] — 2026-07-17

### Added

#### Core
- `SYSTEM.md` — Foundation: identity, principles, architecture, token budget, quality gates, memory, evolution.
- `RULES.md` — 9 golden rules, skill declaration, communication, memory, quality, security, error recovery.
- `README.md` — Entry point, quick start, principles table.
- `decision-engine.md` — 15 category classification, skill chain matrix, keyword routing, 70% confidence threshold.
- `context-engine.md` — 4-section context window, load prioritization, compression algorithm, relevance scoring.
- `token-manager.md` — 4-tier budget, priority-based allocation, real-time monitor, compression triggers.
- `compression-engine.md` — 4 compression levels (lossless → emergency), 5 strategies, decision preservation.
- `reflection-engine.md` — Post-task self-review, 5-dimension scoring, pattern detection (50-task rolling window).
- `evolution-engine.md` — 6 pattern → action mappings, 4 change types, auto-apply rules, full traceability.
- `quality-gates.md` — 5 gates (security, style, clarity, conciseness, completeness), security is fatal.
- `planning-engine.md` — Atomic step decomposition, topological sort, effort estimation, circular dependency detection.

#### Memory (6)
- `memory-manager.md` — 3-tier (session/project/long-term), JSON storage, knowledge graph, recall engine.
- `session-compression.md` — 200-token session summary, decision/error/action preservation.
- `conversation-summarizer.md` — 68:1 compression, extraction priority, YAML summary format.
- `context-recovery.md` — Session recovery flow, recovery prompt template.
- `smart-recall.md` — Relevance scoring (keyword 0.4 + recency 0.3 + relation 0.3).
- `long-term-project-memory.md` — Persistent project context across sessions.

#### Optimization (3)
- `token-reducer.md` — 6 reduction techniques, format selection matrix (8 types).
- `prompt-optimizer.md` — 4 optimization passes (noise, implicit, ambiguity, structure).
- `cost-optimizer.md` — Token cost tracking, infrastructure optimization strategies.

#### Architecture (10)
- `clean-architecture.md` — Layers, directory structure, dependency rule.
- `hexagonal-architecture.md` — Ports & Adapters, testability, infrastructure swap.
- `cqrs-specialist.md` — Read/write separation, when to use/avoid.
- `event-driven-architect.md` — Events, brokers (RabbitMQ/Kafka/Redis), idempotency.
- `ddd-specialist.md` — Building blocks, ubiquitous language, aggregate example.
- `microservices-expert.md` — When to use/avoid, key patterns, service template.
- `monolith-expert.md` — Modular monolith, migration path to microservices.
- `repository-pattern.md` — Interface contract, implementation, rules.
- `unit-of-work.md` — Transactional consistency, commit/rollback, clear.

#### Coding (13)
- `backend-engineer.md` — Multi-language (PHP, Node, Python, C#), conventions, checklist.
- `frontend-engineer.md` — React + TS + Tailwind, state management (5 states), a11y, performance.
- `api-designer.md` — REST conventions, response envelope, auth decision tree, rate limiting, OpenAPI.
- `laravel-specialist.md` — Eloquent, Form Requests, Policies, conventions, patterns.
- `php-specialist.md` — PHP 8.x features, PSR-12, PHPStan level max config.
- `javascript-specialist.md` — ES2022+, functional patterns, checklist.
- `typescript-specialist.md` — Strict mode, discriminated unions, branded types, tsconfig.
- `python-specialist.md` — Python 3.11+, typing, dataclasses, async.
- `react-specialist.md` — Hooks, RSC, compound components, performance checklist.
- `vue-specialist.md` — Composition API, Pinia, TypeScript, conventions.
- `nodejs-specialist.md` — Express/Fastify, error handling, services, checklist.
- `java-specialist.md` — Java 17+, Spring Boot 3, records, virtual threads.
- `csharp-specialist.md` — .NET 8, Minimal APIs, primary constructors, records.

#### Security (3)
- `security-engineer.md` — OWASP Top 10, secrets detection (7 regex), security report.
- `owasp-auditor.md` — Full OWASP Top 10 audit, CVSS severity, CVE references.
- `pentest-reviewer.md` — 5 attack categories (IDOR, priv esc, mass assignment, SSRF), report format.

#### Quality (12)
- `senior-code-reviewer.md` — 6-dimension scoring, 4 severity levels, YAML report.
- `clean-code-validator.md` — 6 validation categories, function size heuristic, before/after examples.
- `solid-validator.md` — 5 principles with checklists, score, refactoring recommendations.
- `dry-kiss-yagni-validator.md` — 3 principles with checks and examples.
- `complexity-analyzer.md` — Cyclomatic complexity (McCabe), cognitive complexity, thresholds.
- `bug-prevention.md` — 4 prevention layers, 8 bug patterns with detection and prevention.
- `design-pattern-advisor.md` — Decision tree, pattern suggestions, anti-patterns.
- `refactoring-specialist.md` — 12 code smells, 3 techniques, safety checklist, plan template.
- `technical-debt-analyzer.md` — 6 debt categories, estimation formula, prioritized backlog.
- `breaking-change-detector.md` — API and database breaking changes, detection flow.
- `performance-optimizer.md` — Audit workflow, bottleneck types, caching strategy (4 levels).
- `scalability-expert.md` — 4 scaling dimensions, horizontal scaling checklist, sharding.

#### Testing (4)
- `unit-test-engineer.md` — Pest/Jest/pytest/xUnit, Arrange-Act-Assert, edge case checklist, naming convention.
- `integration-test-engineer.md` — Scope, Laravel/Pest example, database testing.
- `e2e-test-engineer.md` — Cypress/Playwright, critical journeys, example.
- `mocking-specialist.md` — 5 double types, frameworks (Mockery, Jest, Mockito, Moq), rules.

#### DevOps (8)
- `devops-engineer.md` — 8-step workflow, Docker, CI/CD, monitoring, backup, security hardening, runbook.
- `docker-expert.md` — Multi-stage, image optimization, compose for dev, security.
- `kubernetes-specialist.md` — Deployment template, resources (ConfigMap, Secret, Ingress, HPA).
- `git-expert.md` — Trunk-based vs Git Flow, commit conventions, useful commands.
- `git-flow-specialist.md` — Branch structure, workflow, commands.
- `ci-cd-specialist.md` — Pipeline stages, GitHub Actions example, quality gates.
- `linux-specialist.md` — Server hardening, performance tuning, commands.
- `windows-specialist.md` — IIS, PowerShell, Windows-specific config.

#### Database (6)
- `database-engineer.md` — Naming conventions, data types, index strategy, migration safety levels.
- `sql-optimizer.md` — EXPLAIN ANALYZE, index rules, sargable predicates, query rewrites.
- `postgresql-specialist.md` — JSONB, full-text search, partitioning, CTEs.
- `mysql-specialist.md` — InnoDB, EXPLAIN FORMAT=JSON, performance tuning.
- `sqlserver-specialist.md` — T-SQL, execution plans, indexed views.
- `redis-specialist.md` — Data structures (5 types), use cases, eviction policies.

#### Engineering Roles (4)
- `principal-engineer.md` — Technical vision, org-level standards, decision framework.
- `staff-engineer.md` — Deep technical excellence, large feature delivery, mentorship.
- `tech-lead.md` — Team leadership, daily rhythm, engineering-product bridge.
- `cto-advisor.md` — Strategic advice, stakeholder communication, budget and risk.

#### Debugging (3)
- `bug-hunter.md` — 8-step protocol, binary isolation, debugging decision tree, bug report format.
- `debug-specialist.md` — 6-step protocol, error pattern library (4 patterns), quick diagnostics CLI.
- `root-cause-analyzer.md` — 5 Whys, Fishbone, Premortem, 7 root cause categories, pattern detection.

#### Teaching (6)
- `professor-mode.md` — 4-level detection (beginner→expert), 4 teaching strategies, interactive exercises.
- `mentor-mode.md` — 4 guidance principles, Socratic questioning, learning roadmap generator.
- `code-explainer.md` — 4 explanation levels (overview→expert), YAML format, pattern highlighting.
- `interactive-teaching.md` — 6 exercise types, interaction flow with correction feedback.
- `adaptive-teaching.md` — Difficulty/pace/style adaptation rules based on performance.
- `learning-tracker.md` — Persistent learning record, confidence scoring, progress report.

#### Analysis (5)
- `requirement-analyzer.md` — Extraction process, functional/non-functional categorization, structured format.
- `risk-analyzer.md` — Probability × Impact matrix, risk register, mitigation planning.
- `dependency-analyzer.md` — Security, freshness, compatibility, license audit, report format.
- `tradeoff-analyzer.md` — 6 criteria with weights, weighted scoring, recommendation.
- `alternative-solution-generator.md` — 3+ options format with pros/cons/effort per option.

#### Documentation (6)
- `documentation-writer.md` — 5 documentation types, README template.
- `technical-writer.md` — Diátaxis framework (tutorials/how-to/reference/explanation), writing principles.
- `readme-generator.md` — Automated sections, badge generation, stack extraction.
- `uml-generator.md` — PlantUML + Mermaid class/component/use case diagrams.
- `sequence-diagram-builder.md` — PlantUML + Mermaid sequence diagrams with actor flow.
- `er-diagram-builder.md` — PlantUML + Mermaid ER diagrams from schema.

#### Project Management (3)
- `project-manager.md` — Milestones, sprint tracking, velocity, stakeholder communication.
- `task-planner.md` — Atomic task breakdown, estimation guidelines (1-8 points), acceptance criteria.
- `release-planner.md` — Version bump rules, release checklist, changelog entry format.

#### UX/Observability (5)
- `ux-reviewer.md` — 10 Nielsen heuristics, severity-graded report.
- `accessibility-reviewer.md` — WCAG 2.2 AA (perceivable/operable/understandable/robust), audit tools.
- `logging-expert.md` — Structured JSON logging, what to log/not log by level.
- `observability-expert.md` — 3 pillars (logs/metrics/traces), RED metrics, dashboard structure.
- `monitoring-specialist.md` — Alert rules (critical/warning), incident response (6 steps).

#### Self-Improvement (6)
- `self-correction.md` — Error detection, correction protocol (acknowledge/explain/correct/prevent/log).
- `self-critique.md` — 8 critique questions, proactive revision process.
- `continuous-improvement.md` — Improvement cycle, effectiveness tracking.
- `hallucination-detection.md` — 4 confidence levels (90%+ to <50%), detection patterns.
- `confidence-estimator.md` — Source reliability scoring, communication patterns per confidence level.
- `continuous-learning-engine.md` — 3 learning sources, knowledge gap detection.

#### Skills (1)
- `INDEX.md` — Complete registry of all 111 skills with status and file paths.

---

### Stats

| Category | Skills |
|----------|--------|
| Core | 8 |
| Architecture | 10 |
| Coding | 13 |
| Security | 3 |
| Quality | 12 |
| Testing | 4 |
| Database | 6 |
| DevOps | 8 |
| Engineering Roles | 4 |
| Debugging | 3 |
| Teaching | 6 |
| Memory | 6 |
| Optimization | 3 |
| Analysis | 5 |
| Documentation | 6 |
| Project Management | 3 |
| UX/Observability | 5 |
| Self-Improvement | 6 |
| **Total** | **111** |
