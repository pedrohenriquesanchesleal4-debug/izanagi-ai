---
name: "emil-kowalski"
description: "Acabamento de superfície e escolha de biblioteca de UI, no estilo de Emil Kowalski (Vercel, Linear, Sonner, Vaul): bordas hairline semitransparentes, sombra em camadas, modo escuro com luz interna, a lista curada de bibliotecas (Base UI, cmdk, Sonner, input-otp, motion, NumberFlow, Recharts, dnd kit, Virtuoso, Zustand, cva) em vez de recriar modal, toast, drawer ou dropdown, e o guia do Sonner (setup, chamadas, estilo, problemas). Use ao polir componente ou ao precisar de uma dependência de UI. Regras e fluxos de movimento (duração, curva, revisão, auditoria, protótipo) moram na skill design. Gatilhos de ativação: emil kowalski: acabamento de superfície e primitivos; fonte única das regras de movimento; quando usar; 1. acabamento de superfície: bordas semitransparentes e sombras."
version: 2.0.0
category: design
tools:
  mcp:
    - mcp:fs_read
    - mcp:fs_write
references:
  - "references.md"
---

# Emil Kowalski: acabamento de superfície e primitivos

> Migrado deterministicamente de `skills/emil-kowalski/SKILL.md` (v1) pelo skill-migrator (ADR-004). Corpo original preservado íntegro em **Legacy Reference (v1)**.

## Triggering Criteria

- **Domínio:** Design & UI (`design`)
- **Resumo:** Acabamento de superfície e escolha de biblioteca de UI, no estilo de Emil Kowalski (Vercel, Linear, Sonner, Vaul): bordas hairline semitransparentes, sombra em camadas, modo escuro com luz interna, a lista curada de bibliotecas (Base UI, cmdk, Sonner, input-otp, motion, NumberFlow, Recharts, dnd kit, Virtuoso, Zustand, cva) em vez de recriar modal, toast, drawer ou dropdown, e o guia do Sonner (setup, chamadas, estilo, problemas). Regras e fluxos de movimento (duração, curva, revisão, auditoria, protótipo) moram na skill design.
- **Ativar quando:** Use ao polir componente ou ao precisar de uma dependência de UI.
- **Escopo canônico:** Emil Kowalski: acabamento de superfície e primitivos
- **Seções do corpo original:** Fonte única das regras de movimento · Quando usar · 1. Acabamento de superfície: bordas semitransparentes e sombras · Checklist de superfície · Anti-padrões
- **Ferramentas MCP esperadas:** mcp:fs_read, mcp:fs_write

## Step-by-Step Workflow

<!-- estratégia de extração: paragraphs-as-steps -->

### Passo 1 — Skill que guarda o que a skill design não cobre do ideário de Emil Kowalski (emilkowals...

Skill que guarda o que a skill `design` não cobre do ideário de **Emil Kowalski** (`emilkowalski/skills`, autor de *Sonner* e *Vaul*): o acabamento da superfície (borda, sombra) e a escolha de bibliotecas acessíveis. Serve para impedir erros clássicos de baixo craft de LLMs, como bordas opacas duras e primitivo recriado do zero.

### Passo 2 — Duração por componente, curvas cubic-bezier, scale(0) proibido, origem no gatilho, :act...

Duração por componente, curvas `cubic-bezier`, `scale(0)` proibido, origem no gatilho, `:active` com `scale(0.97)`, hover com `@media (hover: hover) and (pointer: fine)`, só `transform` e `opacity`, movimento reduzido, `tabular-nums`, matriz de frequência (100+ vezes por dia = sem animação), stagger, mola, `clip-path`, performance, coreografia, gestos, câmera lenta, estabilidade de layout e mobile nativo estão em **`design`**: leia o `SKILL.md` e, para o porquê e o código, as partes "Ofício de interface" e seguintes do `references.md` dessa skill. Os fluxos por verbo (construir, revisar com veredito, auditar e planejar, achar e remover animações, protótipo com seletor, Apple fluido, React Native e Expo, layout shift com script, vocabulário) são a Parte C do mesmo `references.md`. Não duplique esses números aqui: uma verdade por regra. Formato de revisão: tabela Antes / Depois / Por quê (também em `design`).

### Passo 3 — Ao construir, polir ou revisar componente de interface (botão, card, dropdown, popover,...

Ao **construir, polir ou revisar componente de interface** (botão, card, dropdown, popover, modal, drawer, toast, command palette, abas, formulário) em React, Next.js, Tailwind ou React Native/Expo. **Pule** para lógica de servidor sem impacto visual.

### Passo 4 — Borda sólida em hexadecimal (border:

Borda sólida em hexadecimal (`border: 1px solid #e5e7eb`) falha sobre fundo variável ou imagem. Use borda semitransparente ou anel de `box-shadow`:

### Passo 5 — Em Tailwind:

Em Tailwind: `border-white/[0.08]` e `border-black/[0.06]`. Superfície elevada se separa do fundo por sombra, não por borda sólida (regra de gosto que o projeto pode gravar no `DESIGN.md`, ver "Aprendizado de gosto" em `design`).

### Passo 6 — Nunca recrie do zero o que tem acessibilidade e gesto difíceis (modal sem prisão de foc...

Nunca recrie do zero o que tem acessibilidade e gesto difíceis (modal sem prisão de foco, toast sem empilhamento, drawer sem física de arrasto). Escolhas de gosto, deliberadas, da lista do Emil (`pick-ui-library`): não troque por alternativa de fora salvo pedido do usuário ou tarefa que a lista não cobre.

### Passo 7 — Como usar:

**Como usar:** (1) identifique a **tarefa**, não a biblioteca que o usuário citou ("preciso de um dropdown" é tarefa de primitivo, Base UI) · (2) leia o `package.json` primeiro: se o projeto já usa uma da lista, use; se usa uma concorrente (react-window no lugar de Virtuoso), anote a recomendação mas não troque a dependência sem pedido · (3) recomende **uma**, diga para que serve numa frase e instale e ligue se isso faz parte do pedido; nada de cardápio quando a lista tem resposta · (4) tarefa fora da lista: diga que saiu da lista curada e recomende pelo seu conhecimento.

### Passo 8 — Desencontros para pegar:

**Desencontros para pegar:** toast feito à mão ou com biblioteca de modal (Sonner existe para isso) · dropdown ou diálogo de `<div>` com foco manual (Base UI) · número animado re-renderizando texto (NumberFlow faz a troca de dígito certa) · lista de 1.000+ linhas renderizada direto (Virtuoso antes de gambiarra de paginação) · teia de `useState` e props para estado compartilhado (Zustand) · ternário de template literal com três condições no `className` (`clsx` ou `cva`). React Native e Expo: a escada de ferramentas da skill `design`, fluxo C8.

## Verification Steps

<!-- fonte da verificação: checklist-original -->

- [ ] Bordas usam transparência (`border-white/[0.08]`, `border-black/[0.06]`) ou anel de sombra, não hex cinza chapado.
- [ ] Superfície elevada tem sombra em camadas; no escuro, luz interna no topo.
- [ ] Nenhum modal, toast, drawer ou command palette foi reescrito à mão quando havia primitivo acessível; dependência nova saiu da tabela da seção 1.2 (ou foi declarada fora da lista).
- [ ] O que é movimento passou pela checklist de `design` (frequência, duração, curva, origem, movimento reduzido).

## Common Rationalizations

- **"Design system a gente monta depois do launch."**
  - Verdade: Sem tokens decididos antes, cada componente nasce com escala própria e o 'depois' vira reescrita total. Direção de design primeiro é HARD-GATE do framework, não preferência.
- **"Inter serve, é neutra."**
  - Verdade: Inter default é o tell nº 1 de 'cara de IA'. Tipografia é decisão de identidade; neutra aqui significa sem intenção — e sem intenção é proibido.
- **"Responsivo eu ajusto no final, primeiro o desktop."**
  - Verdade: Layout pensado só em desktop quebra estruturalmente no mobile: grid, hierarquia e touch targets não se 'ajustam', se redesenham. Mobile-first é mais barato desde a primeira linha.
- **"Acessibilidade a gente adiciona quando tiver demanda."**
  - Verdade: Contraste, foco visível e ARIA são requisitos WCAG, não feature request. Retrofitar acessibilidade custa ordens de magnitude mais que nascer com ela.
- **"O cliente pediu hero com 3 cards, é isso que ele conhece."**
  - Verdade: O cliente pediu resultado, não template estatístico. Cabe ao craft traduzir o pedido em composição com identidade — hero+3cards+gradiente roxo é anti-padrão explícito do framework.
- **"Animação entra no fim, se sobrar tempo."**
  - Verdade: Motion signature decide-se no design, não decorase no deploy. Animação adicionada tarde é ornamento; planejada cedo é comunicação de hierarquia e estado.

## Red Flags

- Hero centralizado + fileira de 3 cards idênticos (composição estatística de IA).
- Gradiente roxo-azul como identidade visual principal.
- border-radius uniforme em todos os elementos, sem hierarquia formal.
- Contraste abaixo de WCAG AA em texto primário.
- Sem estados hover/focus/loading/error definidos nos componentes interativos.
- Tipografia default sem escolha declarada (peso, escala, par de fontes).
- Motion decorativo aleatório em vez de 1–2 momentos-chave com assinatura.

## Legacy Reference (v1)

# Emil Kowalski: acabamento de superfície e primitivos

Skill que guarda o que a skill `design` não cobre do ideário de **Emil Kowalski** (`emilkowalski/skills`, autor de *Sonner* e *Vaul*): o acabamento da superfície (borda, sombra) e a escolha de bibliotecas acessíveis. Serve para impedir erros clássicos de baixo craft de LLMs, como bordas opacas duras e primitivo recriado do zero.

## Fonte única das regras de movimento

Duração por componente, curvas `cubic-bezier`, `scale(0)` proibido, origem no gatilho, `:active` com `scale(0.97)`, hover com `@media (hover: hover) and (pointer: fine)`, só `transform` e `opacity`, movimento reduzido, `tabular-nums`, matriz de frequência (100+ vezes por dia = sem animação), stagger, mola, `clip-path`, performance, coreografia, gestos, câmera lenta, estabilidade de layout e mobile nativo estão em **`design`**: leia o `SKILL.md` e, para o porquê e o código, as partes "Ofício de interface" e seguintes do `references.md` dessa skill. Os fluxos por verbo (construir, revisar com veredito, auditar e planejar, achar e remover animações, protótipo com seletor, Apple fluido, React Native e Expo, layout shift com script, vocabulário) são a Parte C do mesmo `references.md`. Não duplique esses números aqui: uma verdade por regra. Formato de revisão: tabela Antes / Depois / Por quê (também em `design`).

## Quando usar

Ao **construir, polir ou revisar componente de interface** (botão, card, dropdown, popover, modal, drawer, toast, command palette, abas, formulário) em React, Next.js, Tailwind ou React Native/Expo. **Pule** para lógica de servidor sem impacto visual.

---

## 1. Acabamento de superfície: bordas semitransparentes e sombras

### 1.1 Bordas hairline com `background-clip: padding-box`

Borda sólida em hexadecimal (`border: 1px solid #e5e7eb`) falha sobre fundo variável ou imagem. Use borda semitransparente ou anel de `box-shadow`:

```css
/* Claro: sombra em camadas + anel hairline translúcido */
.card-light {
  background: #ffffff;
  background-clip: padding-box;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.06),
    0 2px 4px rgba(0, 0, 0, 0.04),
    0 8px 16px -4px rgba(0, 0, 0, 0.06);
}

/* Escuro: luz interna no topo + anel + sombra profunda */
.card-dark {
  background: #141417;
  box-shadow:
    inset 0 1px 0 0 rgba(255, 255, 255, 0.08),
    0 0 0 1px rgba(255, 255, 255, 0.07),
    0 12px 24px -6px rgba(0, 0, 0, 0.5);
}
```

Em Tailwind: `border-white/[0.08]` e `border-black/[0.06]`. Superfície elevada se separa do fundo por sombra, não por borda sólida (regra de gosto que o projeto pode gravar no `DESIGN.md`, ver "Aprendizado de gosto" em `design`).

### 1.2 Biblioteca: a escolha curada (não escreva à mão)

Nunca recrie do zero o que tem acessibilidade e gesto difíceis (modal sem prisão de foco, toast sem empilhamento, drawer sem física de arrasto). Escolhas de gosto, deliberadas, da lista do Emil (`pick-ui-library`): não troque por alternativa de fora salvo pedido do usuário ou tarefa que a lista não cobre.

**Como usar:** (1) identifique a **tarefa**, não a biblioteca que o usuário citou ("preciso de um dropdown" é tarefa de primitivo, Base UI) · (2) leia o `package.json` primeiro: se o projeto já usa uma da lista, use; se usa uma concorrente (react-window no lugar de Virtuoso), anote a recomendação mas não troque a dependência sem pedido · (3) recomende **uma**, diga para que serve numa frase e instale e ligue se isso faz parte do pedido; nada de cardápio quando a lista tem resposta · (4) tarefa fora da lista: diga que saiu da lista curada e recomende pelo seu conhecimento.

| Tarefa | Biblioteca |
|---|---|
| Componentes acessíveis sem estilo (diálogo, popover, menu, select) | Base UI (`@base-ui/react`); Radix se o projeto já usa |
| Command menu (⌘K) | `cmdk` |
| Toast, notificação | `sonner` (guia abaixo) |
| Drawer, bottom sheet | Base UI Drawer; `vaul` se o projeto já usa |
| Código de verificação (OTP) | `input-otp` |
| Painel de controle e ajuste (GUI de parâmetros) | Leva (`leva`) |
| Animação geral (mola, layout, entrada e saída) | `motion` (Framer Motion); hover ou fade simples é CSS, sem biblioteca |
| Número animado (contador, preço, estatística) | NumberFlow (`@number-flow/react`) |
| Texto animado | torph |
| Globo 3D | Cobe (`cobe`) |
| Imagem OG dinâmica (HTML/CSS para SVG) | Satori (`satori`) |
| Realce de sintaxe | Shiki (`shiki`) |
| Gráfico em tempo real (dado chegando, rola com o tempo) | Liveline |
| Gráfico geral (estático ou painel interativo) | Recharts (`recharts`) |
| Arrastar e soltar | dnd kit (`@dnd-kit/core`) |
| Lista ou tabela longa (virtualização) | Virtuoso (`react-virtuoso`) |
| Estado compartilhado | Zustand (`zustand`) |
| `className` condicional | `clsx`; `cva` quando o componente tem variantes reais (tamanho, intenção, estado) com API tipada |
| Tema e modo escuro sem piscar no load | `next-themes` |

**Desencontros para pegar:** toast feito à mão ou com biblioteca de modal (Sonner existe para isso) · dropdown ou diálogo de `<div>` com foco manual (Base UI) · número animado re-renderizando texto (NumberFlow faz a troca de dígito certa) · lista de 1.000+ linhas renderizada direto (Virtuoso antes de gambiarra de paginação) · teia de `useState` e props para estado compartilhado (Zustand) · ternário de template literal com três condições no `className` (`clsx` ou `cva`). React Native e Expo: a escada de ferramentas da skill `design`, fluxo C8.

### 1.3 Sonner na prática

- **Setup, só duas peças:** um `<Toaster />` montado **uma vez**, o mais perto da raiz (Next.js: `layout.tsx`, funciona em server component); nunca por página nem condicional (um segundo Toaster sem `id` duplica todo toast). `toast()` chamado do cliente (handler, efeito, callback); no servidor não faz nada: na server action, devolva o resultado e chame `toast()` no cliente que o recebe.
- **Qual chamada:** mensagem `toast('Título', { description })` · ícone de tipo `toast.success/error/info/warning` · spinner com estado seu `toast.loading('…')` e depois atualize pelo `id` · ligado a uma promise `toast.promise(p, { loading, success, error })` (success e error aceitam função com o valor) · botão `{ action: { label, onClick } }` (fecha, salvo `event.preventDefault()`; `cancel` é a variante secundária) · JSX no casco padrão `toast(<jsx />)` · JSX sem estilo nenhum `toast.custom((t) => <jsx />)`.
- **Receitas:** atualizar = chamar de novo com o mesmo `id` (`const id = toast.loading('Enviando…'); toast.success('Enviado', { id })`) · persistir `{ duration: Infinity }` · dispensar `toast.dismiss(id)` ou todos · ler os ativos `useSonner()` ou `toast.getToasts()` · vários toasters: `id` em cada `<Toaster>` e `toasterId` no `toast()` · `onDismiss` (botão, deslize, `dismiss`) e `onAutoClose` (tempo) são callbacks separados.
- **Escada de estilo** (suba só o necessário): padrão, mais `richColors` e `invert` · `toastOptions={{ style }}` ou `style` por chamada · `toastOptions={{ classNames: { toast, title, description, actionButton, cancelButton, closeButton } }}`, cada classe com `!important` (Tailwind `!text-red-900`) porque o estilo injetado vence · **headless** com `toast.custom()` mantendo posição, pilha e deslize: o fim recomendado para toast de design system, embrulhado na sua própria função `toast()`. Mais que algumas classes com `!important`? Vá direto ao headless. Ícones: prop `icons` no Toaster, `icon` por toast, `null` remove. Tema: `theme` é `'light'` por padrão e não segue o sistema; use `theme="system"` ou `<Toaster theme={resolvedTheme} />` do `next-themes`.

| Sintoma | Causa e conserto |
|---|---|
| Toast nunca aparece | nenhum `<Toaster />` montado (ou desmontou por render condicional); ou `toast()` chamado no servidor |
| Aparece duas vezes | dois Toasters (layout **e** página); ou `toast()` num efeito sob StrictMode: dispare do handler ou passe `id` estável |
| Classe Tailwind não pega | estilo padrão vence: `!important`, `unstyled` ou headless |
| Sem estilo nenhum (Astro, view transitions) | o CSS injetado se perdeu: `import 'sonner/dist/styles.css'` num layout |
| Sem estilo dentro de Shadow DOM | copie a tag de estilo com `[data-sonner-toaster]` para a shadow root |
| Atrás do modal ou cortado | ancestral com `transform`/`filter` (contexto de empilhamento) ou `overflow`: Toaster na raiz do documento, fora de diálogo ou portal |
| Modo escuro ignorado | `theme="system"` ou o tema resolvido |
| Sucesso e erro cinzas | é o padrão: `richColors` |
| Nunca fecha ou fica em "carregando" | `duration: Infinity`, ou a promise do `toast.promise` nunca resolve (precisa ser uma promise de verdade) |
| Deslizar vai para o lado errado | direção deriva de `position`; `swipeDirections` no Toaster |
| Toast aparece em todo toaster | dê `id` a cada Toaster e `toasterId` na chamada |
| Colado na borda no celular | `offset` (desktop, 24px) e `mobileOffset` (abaixo de 600px, 16px) |

---

## Checklist de superfície

- [ ] Bordas usam transparência (`border-white/[0.08]`, `border-black/[0.06]`) ou anel de sombra, não hex cinza chapado.
- [ ] Superfície elevada tem sombra em camadas; no escuro, luz interna no topo.
- [ ] Nenhum modal, toast, drawer ou command palette foi reescrito à mão quando havia primitivo acessível; dependência nova saiu da tabela da seção 1.2 (ou foi declarada fora da lista).
- [ ] O que é movimento passou pela checklist de `design` (frequência, duração, curva, origem, movimento reduzido).

## Anti-padrões

- ❌ **Borda hex sólida sobre fundo variável:** some ou destoa; use hairline translúcido.
- ❌ **Reinventar modal ou toast sem acessibilidade:** `<div onClick>` sem foco, tecla `Esc` ou portal.
- ❌ **Animar `height: auto` por CSS puro sem FLIP ou Motion:** recalcula layout a cada quadro.

## Composição com skills

- **Antes:** `design` (padrão) · `impeccable` · `ui-ux-pro-max`
- **Junto:** `motion-design` · `design-taste` · `frontend`
- **Depois:** `anti-ai-slop` · `accessibility-reviewer` · `qa`

## References

- `https://emilkowal.ski/ui/agents-with-taste`: artigo *Agents with Taste*.
- `https://github.com/emilkowalski/skills`: repositório oficial (MIT). Conteúdo derivado: `THIRD_PARTY_NOTICES.md`.
- `references.md` nesta pasta: ponteiro para os valores canônicos em `design`.
