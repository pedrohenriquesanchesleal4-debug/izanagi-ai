---
name: "signature-experience"
description: "Direção para sites extraordinários, não só corretos: um conceito visual que só serve para aquele negócio, um momento de assinatura (a interação que a pessoa comenta depois), técnicas de movimento escolhidas pelo conceito (WebGL, scroll scrubbing, tipografia cinética, sequência de imagens, SVG que se desenha, cursor reativo) e prova por screenshot e quadros. Skill padrão de toda landing, site institucional, portfólio ou lançamento: leia antes de escrever o HTML e só troque de direção se o usuário pedir. Inclui a mesa de produção (P1 a P12) medida em Apple, Awwwards e estúdios. Gatilhos de ativação: signature experience: do correto ao memorável; quando usar; passo 1: conceito em uma frase (antes de qualquer cor); passo 2: o momento de assinatura."
version: 2.0.0
category: design
tools:
  mcp:
    - mcp:fs_read
    - mcp:fs_write
references:
  - "references.md"
---

# Signature Experience: do correto ao memorável

> Migrado deterministicamente de `skills/signature-experience/SKILL.md` (v1) pelo skill-migrator (ADR-004). Corpo original preservado íntegro em **Legacy Reference (v1)**.

## Triggering Criteria

- **Domínio:** Design & UI (`design`)
- **Resumo:** Direção para sites extraordinários, não só corretos: um conceito visual que só serve para aquele negócio, um momento de assinatura (a interação que a pessoa comenta depois), técnicas de movimento escolhidas pelo conceito (WebGL, scroll scrubbing, tipografia cinética, sequência de imagens, SVG que se desenha, cursor reativo) e prova por screenshot e quadros. Skill padrão de toda landing, site institucional, portfólio ou lançamento: leia antes de escrever o HTML e só troque de direção se o usuário pedir. Inclui a mesa de produção (P1 a P12) medida em Apple, Awwwards e estúdios.

- **Escopo canônico:** Signature Experience: do correto ao memorável
- **Seções do corpo original:** Quando usar · Passo 1: conceito em uma frase (antes de qualquer cor) · Passo 2: o momento de assinatura · Direção pronta para landing de conversão: Premium Noir & Gold · Passo 2b: a mesa de produção (P1 a P12)
- **Ferramentas MCP esperadas:** mcp:fs_read, mcp:fs_write

## Step-by-Step Workflow

<!-- estratégia de extração: top-level-ordered -->

### Passo 1 — Screenshot da primeira dobra e de 3 pontos do scroll; olhe as imagens antes de reportar.

Screenshot da primeira dobra e de 3 pontos do scroll; **olhe as imagens** antes de reportar.

### Passo 2 — Quadros da camada de acabamento:

Quadros da camada de acabamento: herói em repouso, no meio da entrada (~0,6s) e com o mouse sobre a foto; se forem iguais, a camada não existe.

### Passo 3 — Quadros do momento de assinatura em 4 instantes (comprova que ele existe e se move).

Quadros do momento de assinatura em 4 instantes (comprova que ele existe e se move).

### Passo 4 — Rodar o scanner do anti-ai-slop (Geração 1 e 2) com a página rolada até o meio:

Rodar o scanner do `anti-ai-slop` (Geração 1 e 2) com a página rolada até o meio: **0 a 2 sinais**.

### Passo 5 — Teste da equipe de produção:

Teste da equipe de produção: ponha o screenshot do herói ao lado de 1 referência estudada e liste 3 diferenças de acabamento (escala do título, mídia, detalhe vivo). Corrija as 3 antes de entregar.

### Passo 6 — Teste da lembrança:

Teste da lembrança: descreva o site em uma frase sem citar cor ou fonte. Se a frase for "uma landing limpa e elegante", volte ao passo 1.

## Verification Steps

<!-- fonte da verificação: fallback-honesto:design -->

- Comparar o artefato com a direção de design acordada (paleta, tipografia, layout, motion) item a item.
- Executar auditoria anti-AI-slop: zero tells da lista de Red Flags presentes.
- Verificar estados interativos (hover/focus/error/loading) e contraste WCAG AA nos componentes tocados.
- Registrar screenshots/evidência do estado final para revisão.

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

# Signature Experience: do correto ao memorável

Site correto não é lembrado. Fugir dos sinais de IA (`anti-ai-slop`) só tira o que denuncia; esta skill coloca o que marca. O que separa um site premiado de um site "bonito de IA" não é paleta: é **um conceito**, **um momento** e **o acabamento de uma equipe de produção**.

**Skill padrão de todo site.** Em landing, site institucional, portfólio ou lançamento, ela é lida antes de qualquer outra skill de design (o runtime a coloca primeiro). Só troque a direção quando o usuário disser o estilo que quer ("estilo brutalista", "no estilo de X", "parecido com Y", "inspirado em Z", "usando meu design system") ou pedir "simples" ou "sem animação"; nesse caso siga o pedido e mantenha só o Passo 5 (prova por screenshot).

## Quando usar

Toda landing, site de marca, portfólio, lançamento de produto. **Pule** em dashboard e ferramenta interna (lá o critério é velocidade de uso: `impeccable` modo Operate).

## Passo 1: conceito em uma frase (antes de qualquer cor)

Encontre a metáfora que vem do próprio negócio, não do mundo dos sites:

| Negócio | Conceito ruim (genérico) | Conceito com assinatura |
|---|---|---|
| Tatuagem fine-line | "estúdio elegante e minimalista" | "a página é pele: a agulha desenha cada seção enquanto você rola" |
| Padaria de fermentação | "artesanal e acolhedor" | "a massa cresce: o layout respira e fermenta em tempo real, o forno mostra a próxima fornada" |
| Escritório de advocacia | "sério e confiável" | "o documento: a página se monta como um processo sendo protocolado, carimbos e assinaturas" |
| App de finanças | "moderno e seguro" | "o dinheiro tem peso: valores caem e se acomodam com física" |

Regra: se o conceito serviria para outro negócio do mesmo setor, ele ainda é genérico.

## Passo 2: o momento de assinatura

Uma interação, de preferência na primeira dobra, que realiza o conceito. Para pedir ou executar um efeito sem improvisar, use a **biblioteca de receitas E1 a E25** no fim de `references.md` (objeto 3D de produto, matéria com granulado, tipografia cinética, ladrilhos diagonais, orbe de elementos, retrato com mapa técnico, figura de partículas que vira poeira, cursor com rastro de caracteres, botão com shader, frase partida ao redor de um objeto que acende, título atrás do recorte do sujeito, abertura com a marca e anotações no objeto, capítulos de tela cheia por serviço, palavras em órbita, recorte invadindo a grade, mapa de módulos com fio de luz, universo por variante, cursor que revela a camada de baixo, mundo 3D com câmera que viaja, objetos com física ao clique, saída em gênio, túnel de imagens, carrossel em arco, janela de mídia entre as palavras, índice que vira herói). **Antes de entregar, passe pelo "Limite de movimento"** (no mesmo arquivo): movimento que atrapalha o uso é pior que página parada. **Antes de codar, escreva o briefing de página em 1 parágrafo** (molde no mesmo arquivo) e mostre ao usuário. Exatamente **uma** principal e no máximo **duas** de apoio na página. Exemplos por técnica:

| Técnica | Quando serve | Implementação |
|---|---|---|
| Desenho por scroll (SVG que se traça) | traço, caligrafia, mapas, rotas | `stroke-dasharray/dashoffset` ligado ao scroll (`animation-timeline: scroll()` ou GSAP `scrub`) |
| Sequência de imagens no canvas (estilo Apple) | produto físico girando, processo | 60 a 150 quadros WebP, `drawImage` pelo progresso do scroll |
| Shader / WebGL | matéria (líquido, massa, fumaça, tecido, luz) | OGL ou Three.js, um plano com fragment shader; fallback estático |
| Tipografia cinética | marcas fortes de voz, manifestos | fonte variável animando eixo (`font-variation-settings`), split por letra com stagger |
| Seção pinada com narrativa | processo em etapas, antes/depois | GSAP `ScrollTrigger` `pin` + timeline; horizontal scroll se a história for linear |
| Máscara / clip-path reveal | fotografia forte | `clip-path` animado do recorte ao enquadramento total |
| Cursor como ferramenta | portfólio, criativos | cursor vira pincel/lupa/agulha com `pointermove` + `requestAnimationFrame` |
| Física leve | produto lúdico, finanças | Matter.js ou mola simples; objetos caem e se acomodam |
| View Transitions | navegação entre páginas/estados | `document.startViewTransition` com nomes compartilhados |

Bibliotecas: GSAP (ScrollTrigger, SplitText; gratuito), Lenis (scroll suave), OGL/Three.js (WebGL), Motion One. Componentes de partida: 21st.dev, React Bits (sempre adaptados ao conceito). **Em React ou Next.js:** mesmas receitas, montadas com `useGSAP`, estado no React e ilhas `use client` (seção "Em React e Next.js" de `references.md`).

## Direção pronta para landing de conversão: Premium Noir & Gold

Para landing de serviço premium, saúde estética, consultoria, infoproduto ou evento ao vivo, comece pela direção **Premium Noir & Gold** em `references.md` (nesta pasta): fundo preto quente, ouro metálico com brilho, luz dourada, foto real recortada com sobreposição técnica, ícones 3D dourados e peças de scroll que contam a história (caminho que se desenha, linha do tempo que acende, contador ligado ao scroll, cards empilháveis, antes/depois, contagem regressiva, faixa diagonal). Tem receitas de código prontas. Adapte o conceito ao negócio; a gramática visual vem pronta. **Depois das peças, aplique a camada de acabamento A1 a A10** (entrada coreografada, herói em 3 planos, grão e luz no cursor, palavra-chave em metal, microinteração, costura entre seções, toda imagem servindo ao conceito, nav em pílula, frase em 2 tons, wordmark gigante no rodapé): é ela que tira a página do "está legal, mas falta algo".

Fora de conversão premium, escolha entre as **direções vistas nos melhores sites** (seção "Direções de estúdio" em `references.md`): Oliva e osso editorial (marca pessoal, hospitalidade), Claro com objeto 3D lustroso (estúdio, tecnologia), Mundo monocromático 3D (marca com universo próprio), Mídia retrô como interface (portfólio, música, cultura), Arquivo e herança (marca com história). Cada uma tem paleta, tipografia e a peça que a sustenta.

## Passo 2b: a mesa de produção (P1 a P12)

O que uma equipe de estúdio faz e a IA pula, medido em Apple, Lusion, Igloo, Metalab, Lando Norris e Sites of the Day do Awwwards (dez/2026). Detalhe e números em `references.md`, seção "Mesa de produção". Aplique antes de entregar:

P1 a interface é um objeto do mundo do negócio · P2 escala tipográfica de produção (display 80 a 190px, tracking negativo, 1 família + 1 de contraste) · P3 título curto que afirma, com ponto final · P4 linhas escalonadas · P5 mídia real ou produzida com direção de arte única · P6 a cor muda por capítulo · P7 dado vivo no lugar de rótulo decorativo · P8 navegação local em pílula · P9 índice que vira herói · P10 wordmark que se divide e se recolhe no nav · P11 controles de respeito (pausar vídeo, som desligado, movimento reduzido) · P12 assinatura humana (traço, legenda de lugar e ano).

Marca que já existe: **extraia antes de inventar** (logo, padrão gráfico, embalagem, fachada, fotos de produto). Assets gerados por IA: um prompt de direção de arte só, mudando apenas a variante (receita "Pipeline de assets" em `references.md`).

## Passo 3: direção visual que serve ao conceito

- **Tipografia**: escolha pelo conceito, não pelo "elegante". Evite os pares que já viraram assinatura de IA (Inter sozinho; serif de alto contraste + mono em caixa-alta; Space Grotesk + Instrument Serif). Considere fontes variáveis, grotescas condensadas, display experimentais, escrita à mão real.
- **Cor**: derive do material do negócio (a cor da tinta, do forno, do papel timbrado). Evite creme + terracota (é a cor da própria marca do Claude) e preto + verde-ácido.
- **Layout**: quebre a coluna central com uma decisão (texto que invade imagem, grid que se desloca no scroll, escala exagerada de um elemento só). Sem rótulo mono acima de todo título, sem 01/02/03 decorativo, sem linha fina separando tudo.
- **Imagem**: real ou gerada com direção de arte coerente (mesma luz, mesma lente). Ilustração em traço fino genérica não conta como imagem.

## Passo 4: orçamento e acessibilidade

- LCP < 2,5s em 4G: o momento de assinatura carrega depois do conteúdo principal; shader e sequência com poster estático.
- `prefers-reduced-motion: reduce` desliga scrub, pin e partículas e mostra o estado final.
- Texto nunca escondido atrás de animação de entrada: conteúdo visível sem JS.
- 60fps: animar só `transform`, `opacity`, `clip-path`, uniforms de shader.

## Passo 5: provar antes de entregar

**Entrega sem screenshot não está pronta.** Sem navegador disponível, use Playwright pela linha de comando:

```bash
npx -y playwright install chromium >/dev/null 2>&1
npx -y playwright screenshot --full-page --wait-for-timeout=2500 index.html shot-full.png
```
Para estudar referência antes de codar: com navegador disponível (Claude in Chrome, Playwright), abra 2 ou 3 sites do mesmo nicho na lista "Para estudar" de `references.md` ou no filtro de categoria do Awwwards, tire print do herói e de 2 pontos do scroll e anote o que cada um faz de P1 a P12. Sem navegador, diga isso e use a tabela de referências já analisadas; nunca descreva uma inspeção que não aconteceu.

Para quadros do scroll: um script `page.evaluate(() => scrollTo(0, Y))` + `page.screenshot()` em 4 alturas, e o scanner do `anti-ai-slop` via `page.evaluate`.

1. Screenshot da primeira dobra e de 3 pontos do scroll; **olhe as imagens** antes de reportar.
2. Quadros da camada de acabamento: herói em repouso, no meio da entrada (~0,6s) e com o mouse sobre a foto; se forem iguais, a camada não existe.
3. Quadros do momento de assinatura em 4 instantes (comprova que ele existe e se move).
4. Rodar o scanner do `anti-ai-slop` (Geração 1 e 2) com a página rolada até o meio: **0 a 2 sinais**.
5. Teste da equipe de produção: ponha o screenshot do herói ao lado de 1 referência estudada e liste 3 diferenças de acabamento (escala do título, mídia, detalhe vivo). Corrija as 3 antes de entregar.
6. Teste da lembrança: descreva o site em uma frase sem citar cor ou fonte. Se a frase for "uma landing limpa e elegante", volte ao passo 1.

## Saída

No topo da entrega: `Conceito: ...` · `Momento de assinatura: ...` · `Técnicas: ...` · `Scanner: N sinais` · caminhos dos screenshots.
