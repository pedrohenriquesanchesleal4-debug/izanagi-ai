---
name: emil-kowalski
description: "Acabamento de superfície e escolha de primitivos de UI, no estilo de Emil Kowalski (Vercel, Linear, Sonner, Vaul): bordas hairline semitransparentes, sombra em camadas, modo escuro com luz interna, biblioteca acessível em vez de recriar modal, toast, drawer ou command palette. Use ao polir ou revisar componente de interface. As regras de movimento (duração, curva, origem, scale(0), frequência, quando NÃO animar) moram na skill design, seção Ofício de interface: esta skill aponta para lá e não repete."
triggers:
  - "implementar ou revisar micro-interações, animações de UI e transições"
  - "aplicar heurísticas do Emil Kowalski (Agents with Taste / emil-design-eng)"
  - "polir botões, popovers, modais, toasts, drawers e componentes interativos"
  - "decidir quando animar vs quando manter transição instantânea"
capabilities:
  - "agents-with-taste"
  - "ui-motion-physics"
  - "micro-interactions"
  - "hairline-borders"
  - "contextual-origin"
  - "radix-primitives"
---

# Emil Kowalski: acabamento de superfície e primitivos

Skill que guarda o que a skill `design` não cobre do ideário de **Emil Kowalski** (`emilkowalski/skills`, autor de *Sonner* e *Vaul*): o acabamento da superfície (borda, sombra) e a escolha de bibliotecas acessíveis. Serve para impedir erros clássicos de baixo craft de LLMs, como bordas opacas duras e primitivo recriado do zero.

## Fonte única das regras de movimento

Duração por componente, curvas `cubic-bezier`, `scale(0)` proibido, origem no gatilho, `:active` com `scale(0.97)`, hover com `@media (hover: hover) and (pointer: fine)`, só `transform` e `opacity`, movimento reduzido, `tabular-nums`, matriz de frequência (100+ vezes por dia = sem animação), stagger, mola, `clip-path`, performance, coreografia, gestos, câmera lenta, estabilidade de layout e mobile nativo estão em **`design`**: leia o `SKILL.md` e, para o porquê e o código, as partes "Ofício de interface" e seguintes do `references.md` dessa skill. Não duplique esses números aqui: uma verdade por regra. Formato de revisão: tabela Antes / Depois / Por quê (também em `design`).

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

### 1.2 Primitivos confiáveis

Nunca recrie do zero o que tem acessibilidade e gesto difíceis (modal sem prisão de foco, toast sem empilhamento, drawer sem física de arrasto):

- **Primitivos acessíveis:** `@radix-ui/react-*` ou Base UI (`@base-ui/react`).
- **Toast:** `sonner`.
- **Drawer e sheet:** Base UI Drawer; se o projeto já usa, `vaul`.
- **Command palette:** `cmdk`.
- **Animação em React:** `motion/react`.
- Já existe uma biblioteca no projeto? Use a que existe; troque só com motivo.

---

## Checklist de superfície

- [ ] Bordas usam transparência (`border-white/[0.08]`, `border-black/[0.06]`) ou anel de sombra, não hex cinza chapado.
- [ ] Superfície elevada tem sombra em camadas; no escuro, luz interna no topo.
- [ ] Nenhum modal, toast, drawer ou command palette foi reescrito à mão quando havia primitivo acessível.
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
