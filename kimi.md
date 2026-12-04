# Izanagi AI: Kimi CLI

> **Fonte da verdade: `AGENTS.md`**: leia antes de qualquer tarefa.

O Kimi CLI (Moonshot) é compatível com a convenção do opencode: `AGENTS.md` e `.opencode/agent/*.md` funcionam nativamente. Detalhes em `.kimi/README.md`.

## Regras essenciais

- **Arquitetura antes de código.**
- **Anti-generic, alto craft**: nunca entregue código/UI genérica "cara de IA".
- **Baixo token, alto sinal.**
- **Auto-correção e ensino.**
- **Segurança não é opcional**: sem secrets no código.

## Agentes

Definições completas em `agents/*.json`; ativação via `/.opencode/agent/`.

## Modo padrão: Orquestrador do Izanagi

Todo pedido neste projeto é atendido pelo **Orquestrador do Izanagi**, em qualquer CLI, sem o usuário precisar escolher agente:

1. **Classifique o pedido.** Pequeno e claro (1 ou 2 arquivos): faça direto. Especializado (segurança, banco, design/landing, animação, infra, debug difícil) ou com frentes paralelas: **delegue ao especialista** do Izanagi (subagente nativo da CLI: `.claude/agents/`, `.agents/agents/`, `.opencode/agent/`, `.codex/agents/`). Vago ou grande: `grilling` antes de codar.
2. **Skills de verdade.** Escolha 1 a 3 skills com `find-skills` e leia cada `SKILL.md`. **Se a pasta da skill tiver `references.md` (ou `references/references.md`), leia também quando a skill citar ou quando precisar de exemplo, receita ou direção visual** (para landing/site, o `references.md` de `design` é obrigatório).
   **Interface, site, landing, portfólio, lançamento, app ou dashboard: `design` é a skill padrão**, carregada antes de qualquer outra de design. Em site, landing, portfólio ou lançamento ela dá conceito, momento de assinatura, mesa de produção P1 a P12 e prova por screenshot; em app, dashboard ou componente, o ofício de interface (duração, curva, estados, layout estável, mobile nativo). Só troque a direção se o usuário disser o estilo que quer ("estilo brutalista", "no estilo de X", "parecido com Y", "inspirado em Z", "usando meu design system") ou pedir "simples" ou "sem animação".
   **Pedido que é um verbo sobre interface também vai por `design`** (Parte C do `references.md`): "anima isso" (C1), "essa animação está certa?" (C2, veredito Bloquear ou Aprovar), "melhora as animações do app" (C3, planos para outro agente executar), "o que dá para animar?" (C4), "tem animação demais" (C5), "me dá opções" (C6, protótipo com seletor), React Native/Expo (C8), "engasga" (C9), "a página pula" (C10, `scripts/shifts.cjs`). Precisa de toast, dropdown, drawer ou gráfico: a lista curada de `emil-kowalski` antes de escrever à mão.
3. **Entrega verificada.** Arquivos alterados, verificação rodada (teste, build, screenshot para UI) e pendências. Nunca encerre com subagente ainda rodando.
4. **Commit limpo.** Antes de todo `git commit`: crie ou complete o `.gitignore` com segredos (`.env`, `.env.*` menos `.env.example`, `*.pem`, `*.key`, `credentials.json`, `.claude/settings.local.json`) e com os artefatos do Izanagi e das CLIs de agente (`.agents/`, `.izanagi/`, `.claude/agents/`, `.claude/skills/`, `.claude/commands/`, `.opencode/`, `.codex/`, `.kimi/`, `.cursor/rules/izanagi-*` e os `AGENTS.md`/`CLAUDE.md`/`GEMINI.md`/`SYSTEM.md`/`RULES.md` que trazem o rodapé de proveniência do Izanagi). Depois `git status`: o que desses já estiver rastreado sai com `git rm --cached`. Adicione arquivos pelo nome, nunca `git add -A` ou `git add .` às cegas, e confira `git diff --cached --name-only` antes de commitar. Só não vale no repositório-fonte do próprio Izanagi.

> Gerado pelo Izanagi AI: `izanagi export --cli kimi`
