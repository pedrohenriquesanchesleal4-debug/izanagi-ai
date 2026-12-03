# Índice (leia só a parte do modo escolhido)

- **Parte A, modo marketing** (site, landing, portfólio, lançamento): da seção `# Direção de referência: Premium Noir & Gold` até `# Para estudar`. Receitas E1 a E25, camada de acabamento A1 a A10, mesa de produção P1 a P12, limite de movimento, briefing de página.
- **Parte B, ofício de interface** (site e app): `# Ofício de interface`, `# Coreografia e gestos`, `# Estabilidade de layout e dado extremo`, `# Mobile nativo`, `# Aprendizado de gosto`. Partes derivadas de emilkowalski/skills (MIT), ver `THIRD_PARTY_NOTICES.md`.

Ache a seção com `grep -n "^# " references.md` e leia só o trecho (offset e limite).

---

# Direção de referência: Premium Noir & Gold (landing de conversão)

Estudada quadro a quadro em duas landings brasileiras de alto valor (masterclass de harmonização corporal "Black Full Body" e consultoria tributária para transportadoras "Vexter"). É o padrão a usar quando o usuário pedir landing "premium", "de alto ticket", "que pareça cara", para serviços, saúde estética, consultoria, infoproduto ou evento.

## A gramática visual

| Camada | Como é | Por que não parece IA |
|---|---|---|
| Fundo | preto/grafite quente (#0B0A08 a #15120E), nunca preto azulado | profundidade vem de luz e foto, não de cor chapada |
| Ouro | metálico com 4 a 5 paradas (#7A5A1E → #E9C77B → #FFF1C9 → #C9973F → #6B4C17), em texto de destaque, botões, selos e linhas de luz | degradê com brilho especular imita metal; degradê de 2 cores imita template |
| Luz | arcos e traços de luz dourada com glow (SVG stroke + blur), barras verticais de luz atrás do herói, reflexo passando no logo | a página parece iluminada, não pintada |
| Foto | real, grande, recortada (pessoa, mão, produto), com sobreposição gráfica técnica (círculos, medidas, cruzes de mira) | prova humana; IA genérica usa ilustração ou nenhuma imagem |
| Ícones | 3D dourados renderizados (caminhão, moedas, caixa, escudo) | substitui o pacote Lucide de linha fina |
| Tipografia | sans geométrica forte (Poppins/Montserrat/Satoshi/General Sans semibold-bold), título curto, palavra-chave em ouro metálico; logo pode misturar caixa-alta sans + script | contraste por peso e luz, não serif + itálico |
| Botão | pílula com ouro metálico, texto escuro em caixa-alta pequena, círculo escuro com seta dentro; brilho no hover | reconhecível e desenhado, não o botão padrão |

## As peças que contam a história com o scroll

1. **Herói com foto + sobreposição técnica + arco de luz**. Foto recortada à direita, círculos dourados finos com marcações (o "método" desenhado sobre a pessoa), arco de luz que entra pelo canto. Selos de métrica em ouro no rodapé do herói (`R$ 486 mil / por ano`) que trocam de valor em loop.
2. **Faixa diagonal (marquee) inclinada 3 a 5 graus** com a informação do evento repetida: `MASTERCLASS AO VIVO · FULL BODY · 26/11 ÀS 20H`.
3. **Barra de contagem regressiva** fixa no topo (dias, horas, min, seg) quando há data.
4. **Linha do tempo que acende**: trilho vertical com nós; o card da etapa no centro da tela ganha borda dourada e glow; à esquerda, um roteiro pegajoso (sticky) marca as etapas concluídas (`3/5`).
5. **Contador ligado ao scroll**: `+03 → +11 → +16 módulos` sobe conforme a seção avança, ao lado de colunas de capas em parallax (cada coluna numa velocidade).
6. **Caminho dourado que se desenha**: estrada em S (SVG path) ligando etapas do processo (Diagnóstico → Planejamento → Implantação → Operação → Indicadores → Evolução) com ícone 3D em cada nó; à esquerda, numeral gigante em odômetro (`02/06` rolando os dígitos) e título trocando com blur.
7. **Cards empilháveis (stacking)**: cada serviço é um painel escuro com foto real; ao rolar, o próximo sobe e cobre o anterior, que encolhe levemente.
8. **Antes/depois arrastável**: 3 colunas, alça redonda dourada, rótulos `ANTES` / `DEPOIS`.
9. **Transição de marca**: logo 3D dourado surgindo com reflexo de luz, letras entrando uma a uma, como virada de capítulo.
10. **Oferta final**: caixa com contagem regressiva + cartão da oferta com checklist dourado; WhatsApp flutuante com anel dourado.

Use 4 a 6 dessas peças por página, não todas. Uma delas é o **momento de assinatura** (normalmente 1, 4 ou 6).

## Receitas

### Ouro metálico (texto e botão)

```css
:root{
  --gold: linear-gradient(100deg,#6B4C17 0%,#C9973F 22%,#FFF1C9 45%,#E9C77B 58%,#A87A2C 80%,#6B4C17 100%);
  --ink:#0B0A08; --ink-2:#15120E; --text:#F3EEE6; --muted:#A39C90;
}
.gold-text{background:var(--gold);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;
  animation:sheen 6s ease-in-out infinite}
@keyframes sheen{0%,100%{background-position:0% 0}50%{background-position:100% 0}}
.btn-gold{display:inline-flex;align-items:center;gap:.75rem;padding:.5rem .5rem .5rem 1.4rem;border-radius:999px;
  background:var(--gold);background-size:200% 100%;color:var(--ink);font:600 .78rem/1 var(--sans);text-transform:uppercase;letter-spacing:.06em;
  box-shadow:0 0 0 1px #E9C77B55,0 10px 40px -10px #C9973F99;transition:background-position .6s,transform .15s}
.btn-gold:hover{background-position:100% 0}.btn-gold:active{transform:scale(.98)}
.btn-gold .arrow{width:2.2rem;height:2.2rem;border-radius:50%;background:var(--ink);color:#E9C77B;display:grid;place-items:center}
@media (prefers-reduced-motion:reduce){.gold-text{animation:none}}
```

### Arco de luz e barras de luz

```html
<svg class="light-arc" viewBox="0 0 800 400" aria-hidden="true">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#C9973F" stop-opacity="0"/><stop offset=".5" stop-color="#FFF1C9"/><stop offset="1" stop-color="#C9973F" stop-opacity="0"/></linearGradient>
  <filter id="glow"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
  <path d="M-20 300 C 200 40, 520 20, 820 120" fill="none" stroke="url(#g)" stroke-width="3" filter="url(#glow)"/>
</svg>
```
Barras verticais: `repeating-linear-gradient(90deg, transparent 0 46px, #C9973F22 46px 48px)` com máscara radial no centro.

### Caminho que se desenha com o scroll (GSAP)

```js
gsap.registerPlugin(ScrollTrigger);
const path = document.querySelector('#rota');
const len = path.getTotalLength();
gsap.set(path,{strokeDasharray:len,strokeDashoffset:len});
gsap.to(path,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#processo',start:'top top',end:'+=2400',scrub:true,pin:true,
  onUpdate:s=>setEtapa(Math.min(5,Math.floor(s.progress*6)))}});
```
`setEtapa(i)` troca o numeral (odômetro: cada dígito é uma coluna 0-9 com `translateY(-i*1em)`), o título (blur 8px → 0) e acende o nó `i`.

### Contador ligado ao scroll

```js
document.querySelectorAll('[data-count-to]').forEach(el=>{
  const to=+el.dataset.countTo, from=+(el.dataset.countFrom||0);
  ScrollTrigger.create({trigger:el.closest('section'),start:'top 70%',end:'bottom 30%',scrub:true,
    onUpdate:s=>el.textContent='+'+String(Math.round(from+(to-from)*s.progress)).padStart(2,'0')});
});
```

### Cards empilháveis

```css
.stack{position:relative}.stack .card{position:sticky;top:12vh;transform-origin:top center}
```
```js
gsap.utils.toArray('.stack .card').forEach((c,i,all)=>{ if(i===all.length-1) return;
  // fromTo obrigatório: com gsap.to, o filtro parte de "none" e o GSAP interpola como brightness(0): o card fica PRETO (visto em render real).
  gsap.fromTo(c,{scale:1,filter:'brightness(1)'},{scale:.94,filter:'brightness(.75)',ease:'none',scrollTrigger:{trigger:all[i+1],start:'top bottom',end:'top 12vh',scrub:true}}); });
```

### Antes/depois

```html
<figure class="ba" style="--pos:50%"><img src="antes.jpg" alt="Antes do tratamento"><img src="depois.jpg" alt="Depois do tratamento" style="clip-path:inset(0 0 0 var(--pos))">
<input type="range" min="0" max="100" value="50" aria-label="Comparar antes e depois" oninput="this.parentElement.style.setProperty('--pos',this.value+'%')"></figure>
```

### Faixa diagonal

```css
.ribbon{transform:rotate(-4deg);background:var(--gold);color:var(--ink);overflow:hidden;white-space:nowrap}
.ribbon span{display:inline-block;animation:marquee 30s linear infinite}
@keyframes marquee{to{transform:translateX(-50%)}}
```

## Imagens

Esta direção depende de foto real. Ordem de preferência: fotos do cliente; banco com licença livre (Unsplash, Pexels) buscado pelo tema e citado no código; imagem gerada com direção de arte única (mesma luz dourada lateral, fundo escuro). Ícones 3D dourados: gerar ou usar pacote 3D licenciado; nunca trocar por ícone de linha. Sem foto disponível, avise o usuário em vez de entregar a página sem imagem.

Regras de escolha (falhas vistas em teste real):
- Cada foto precisa servir ao conceito da seção. Foto bonita sem relação (piscina de spa numa página de harmonização) é enchimento e denuncia template.
- Nada de marca de terceiros visível (embalagem, logo, rótulo de produto de outra empresa).
- Não invente ID de foto "de memória": busque no banco pelo tema, confira que a URL responde 200 e descreva em 1 linha o que a foto mostra antes de usar.
- Mesma luz e paleta entre as fotos (quente, lateral, fundo escuro); se uma destoar, aplique o mesmo tratamento (duotone dourado, escurecer, recorte) ou troque.

## Outras direções ao lado do Noir & Gold

Noir & Gold não é o default de tudo. Vistas nos salvos, duas direções distintas:
- **Editorial claro P&B** (loja de moda, produto): fundo branco ou off-white, tipografia grotesca grande em caixa alta, recorte do modelo em preto e branco como protagonista, 3 produtos por fileira; receita E15. Sem ouro.
- **Serifa de alta-costura** (marca de prestígio, mentoria high ticket): fundo azul-petróleo quase preto, dourado queimado, serifa fina e alta com máscara por linha no título, indicador de capítulo (01/10) nas bordas; receitas E13 e E14. Custo de performance alto: um pin só.

## Direções de estúdio (vistas nos melhores sites, dez/2026)

Medidas em visita real com screenshot (lista completa em "Para estudar"). Cada direção vem com a peça que a sustenta: sem a peça, a paleta sozinha vira template.

| Direção | Quando | Paleta e tipo | A peça que sustenta | Visto em |
|---|---|---|---|---|
| **Oliva e osso editorial** | marca pessoal, atleta, hospitalidade, boutique | oliva quase preto (#0E1201 a #282C20) que vira osso (#EEEBE2) entre capítulos; creme no texto; 1 acento elétrico (lima #D2FF00) ou nenhum; serifa display com personalidade + grotesca | vídeo ambiente real no herói, colagem de fotos com legenda "LUGAR, ANO", autógrafo que se desenha (P12) | landonorris.com, casamomo.at |
| **Claro com objeto 3D lustroso** | estúdio, tecnologia, produto digital | lavanda quase branca (#F0F1FA), preto, 1 cor de material (azul cobalto); uma família só (Aeonik) | janela arredondada com objetos 3D que reagem ao cursor e ao clique (E20); título gigante escalonado | lusion.co |
| **Mundo monocromático 3D** | marca com universo próprio, cripto, lançamento | uma família de cinza (gelo, névoa); texto pequeno em mono só para dados vivos | um único mundo 3D, câmera que viaja (E19), transição com separação RGB | igloo.inc |
| **Mídia retrô como interface** | portfólio, música, cinema, cultura | preto de tubo, ruído, cores de capa de fita | a página é uma TV CRT; os projetos são fitas VHS num carrossel em arco (E23) | arcmarumo.com |
| **Arquivo e herança** | marca com história (café, indústria, família) | marrom do produto (#2B1D16), creme, vermelho da marca; condensada em caixa alta com palavra pequena intercalada ("COFFEE that AWAKENS") | fotos de arquivo com borda de papel ligadas por linhas curvas e marcos de ano | deltacafes.com |
| **Produto em palco escuro** | produto físico, eletrônico, lançamento | preto puro, texto #F5F5F7, cinza para a parte secundária da frase | vídeo de luz revelando o produto, galeria de destaques com vídeo e botão de pausa, zoom no detalhe pelo scroll | apple.com (página do iPhone 18 Pro) |

## Stack

GSAP + ScrollTrigger (CDN), Lenis para scroll suave, nada de framework obrigatório. `prefers-reduced-motion` desliga pin/scrub e mostra o estado final de cada peça.

## Camada de acabamento (o "falta alguma coisa")

Uma página pode ter todas as peças acima e ainda parecer plana: correta, mas parada como um template. Isso foi visto em teste real (landing de harmonização com paleta, fotos e scroll certos, e o usuário disse "está legal, mas falta algo"). O que faltava não era mais uma seção, eram estas camadas (A1 a A10). Aplique **todas** antes de entregar; cada uma custa poucas linhas.

| # | Camada | Sem ela | Receita |
|---|---|---|---|
| A1 | **Entrada coreografada** | tudo aparece junto ou com o mesmo fade | uma timeline só, ~1,6s: foto abre por máscara, título sobe linha a linha, o resto acompanha, selos por último |
| A2 | **Herói em 3 planos** | texto à esquerda, foto à direita, nada atrás e nada na frente | plano de fundo (número/palavra gigante em contorno dourado), plano médio (foto), plano da frente (chips); cada um com `data-depth` diferente no mouse e no scroll |
| A3 | **Matéria** | preto chapado de tela | grão animado em `overlay` (opacidade .06 a .08) + vinheta radial; luz dourada que segue o cursor no herói |
| A4 | **Palavra-chave em metal** | ouro só no botão | a frase que é a tese do título em `.gold-text`, uma por página no herói e uma na oferta |
| A5 | **Microinteração no que se clica** | botão só muda de cor | brilho que atravessa o botão no hover, botão magnético (ponteiro fino), luz que segue o cursor dentro dos cards |
| A6 | **Costura entre seções** | cortes secos de uma seção para outra | fio de luz dourado que se desenha sob cada título; herói que recua e escurece ao sair |
| A7 | **Toda imagem serve ao conceito** | foto de banco "bonita" sem relação (piscina, consultório odontológico, produto de marca) | troque por painel tipográfico ou SVG do próprio método (lista numerada em ouro, diagrama, papel de anotação inclinado); painel desenhado vence foto genérica |
| A8 | **Nav em pílula flutuante** | barra de topo colada e larga que compete com o herói | pílula central `position: fixed` com `backdrop-filter`, CTA de cor cheia à direita; encolhe e ganha sombra ao rolar |
| A9 | **Frase em 2 tons** | frase-tese toda do mesmo peso, sem hierarquia | metade da frase em cinza, a palavra-chave em cor cheia; cada palavra acende no scroll (`scrub`), sem ouro nem sublinhado |
| A10 | **Wordmark gigante cortado no rodapé** | rodapé de links sem identidade | nome da marca em 20vw com `overflow: hidden`, cortado pela base, em gradiente metálico, `translateY` ligado ao scroll |

```css
/* A3 grão + vinheta */
.grain{position:fixed;inset:-50%;z-index:90;pointer-events:none;opacity:.07;mix-blend-mode:overlay;animation:grain 1.2s steps(4) infinite;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
@keyframes grain{25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-1%,-2%)}}
.vignette{position:fixed;inset:0;z-index:89;pointer-events:none;background:radial-gradient(120% 90% at 50% 40%,transparent 60%,#000a)}
.hero .spot{position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(520px circle at var(--mx,70%) var(--my,40%),#E9C77B1f,transparent 60%)}
/* A2 plano de fundo: some no mobile, onde cobriria o texto */
.ghost{position:absolute;right:-3%;top:52%;translate:0 -50%;z-index:-1;font:800 clamp(6rem,24vw,24rem)/.8 var(--display);color:transparent;-webkit-text-stroke:1.5px #C9973F70;pointer-events:none}
@media(max-width:959px){.ghost{display:none}}
/* A1 título por linhas: o h1 leva aria-label com a frase inteira, as linhas ficam aria-hidden */
.line{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}.line>span{display:inline-block}
/* A5 brilho no botão */
.btn{position:relative;overflow:hidden;isolation:isolate}
.btn::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(105deg,transparent 35%,#FFFBEA 50%,transparent 65%);translate:-120% 0;transition:translate .9s cubic-bezier(.22,1,.36,1)}
.btn:hover::before{translate:120% 0}
/* A6 fio de luz sob o título */
.h-rule{display:block;height:1px;width:min(240px,40%);margin-top:20px;background:linear-gradient(90deg,#FFF1C9,#C9973F 40%,transparent);transform-origin:left;box-shadow:0 0 12px #E9C77B88}
.js .h-rule{transform:scaleX(0)}.js .h-rule.in{transform:scaleX(1);transition:transform 1.2s cubic-bezier(.22,1,.36,1) .2s}
@media(prefers-reduced-motion:reduce){.grain{display:none}.js .h-rule{transform:none}}
```

```js
// A1 entrada coreografada (pule tudo se prefers-reduced-motion)
gsap.timeline({defaults:{ease:'expo.out'}})
  .fromTo('.hero .portrait',{clipPath:'inset(100% 0 0 0 round 24px)'},{clipPath:'inset(0% 0 0 0 round 24px)',duration:1.4,ease:'expo.inOut'},0)
  .from('.hero .portrait img',{scale:1.25,duration:1.8},.2)
  .from('.hero h1 .line>span',{yPercent:110,duration:1.1,stagger:.09},.25)
  .from('.hero .lead,.hero .cta-row',{y:20,opacity:0,duration:.9,stagger:.08},.7)
  .from('.hero .chip',{scale:.6,opacity:0,duration:.9,ease:'back.out(1.8)',stagger:.12},1.1);
// A2 + A3 profundidade e luz no mouse (só ponteiro fino)
const hero=document.querySelector('.hero');
if(matchMedia('(pointer:fine)').matches){
  const L=[...hero.querySelectorAll('[data-depth]')].map(l=>({d:+l.dataset.depth,x:gsap.quickTo(l,'x',{duration:.9}),y:gsap.quickTo(l,'y',{duration:.9})}));
  hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;
    hero.style.setProperty('--mx',(nx+.5)*100+'%');hero.style.setProperty('--my',(ny+.5)*100+'%');L.forEach(s=>{s.x(nx*28*s.d);s.y(ny*20*s.d)})});
}
gsap.to('.ghost',{yPercent:-30,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});
gsap.to('.hero-grid',{yPercent:8,opacity:.35,ease:'none',scrollTrigger:{trigger:hero,start:'center top',end:'bottom top',scrub:true}});
// A5 botão magnético
document.querySelectorAll('[data-mag]').forEach(b=>{const x=gsap.quickTo(b,'x',{duration:.4}),y=gsap.quickTo(b,'y',{duration:.4});
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.25);y((e.clientY-r.top-r.height/2)*.35)});
  b.addEventListener('pointerleave',()=>{x(0);y(0)})});
```

Armadilhas vistas no render: o número gigante do plano de fundo cruzando o parágrafo (posicione atrás da foto, nunca atrás do texto, e esconda no mobile); `filter` animado com `gsap.to` partindo de `none` (vira preto, use `fromTo`); `::before` de check (`.card li::before`) vazando para listas numeradas dentro do card (zere `position`, `border` e `transform` na lista nova).

**Prova da camada:** screenshot do herói em repouso, um quadro no meio da entrada (~0,6s) e um quadro com o mouse sobre a foto. Se os 3 quadros forem iguais, a camada não existe.


## Mesa de produção (P1 a P12): o que separa site de estúdio de site de IA

Medido em visita real (Apple, Lusion, Igloo, Metalab, Lando Norris, Casa Momo, Arc, Delta Cafés; dez/2026). A IA acerta paleta e grid e ainda assim entrega template, porque pula estas 12 decisões. Cada linha diz o que o estúdio faz, o número medido e onde foi visto.

| # | Decisão | Como o estúdio faz (medido) | Visto em |
|---|---|---|---|
| P1 | **A interface é um objeto do mundo do negócio** | a página inteira vira uma coisa: TV CRT com fitas VHS, um iglu num mundo de gelo, um capacete sob o rosto do piloto | arcmarumo.com, igloo.inc, landonorris.com |
| P2 | **Escala tipográfica de produção** | display de 80 a 192px com tracking negativo (-0,015em a -0,02em) e altura de linha 1,0 a 1,08; corpo 17px/25px; escala Apple: 96 · 80 · 48 · 28 · 17. Uma família principal e no máximo 1 de contraste (Mona Sans + serifa Brier; Basis Grotesque + PP Eiko; Lay Grotesk + El Pacre) | apple.com, lusion.co, metalab.com |
| P3 | **Título curto que afirma** | 2 ou 3 palavras com ponto final ("Pro further.", "Most wanted.", "Get the highlights."); o nome do capítulo pequeno, na mesma família, só na abertura do capítulo. Nunca rótulo mono em caixa alta acima de todo título | apple.com |
| P4 | **Linhas escalonadas** | título em 2 linhas com recuos diferentes ("Bold Ideas," recuada, "Brought to Life" encostada; "We make" / "interfaces" deslocada); parágrafo-manifesto com a primeira palavra em destaque e o resto recuado | lusion.co, metalab.com, casamomo.at |
| P5 | **Mídia real ou produzida, nunca enfeite** | vídeo ambiente de verdade no herói (abajur aceso no quarto, sacas de café no armazém, feixe de luz no produto); arquivo da marca (fotos antigas, anúncios de época); 3D renderizado com o material certo | casamomo.at, deltacafes.com, apple.com |
| P6 | **A cor muda por capítulo** | o fundo transita entre seções ligado ao scroll (oliva escuro para osso; preto para cinza claro), em vez de uma cor para a página toda | landonorris.com, apple.com |
| P7 | **Dado vivo no lugar de rótulo decorativo** | hora local do estúdio ("LDN 2:20 PM", "17:28 SAST"), timecode que corre, "Sound: Off", próxima corrida; só dado real e atualizado, nunca texto mono de enfeite | metalab.com, arcmarumo.com, igloo.inc, landonorris.com |
| P8 | **Navegação local em pílula** | pílula fixa com o nome do produto e o botão de compra; o logo encaixado no centro da pílula; menu e CTA como pílulas separadas | apple.com, deltacafes.com, lusion.co |
| P9 | **Índice que vira herói** | a lista de clientes ou produtos é o herói: passar o mouse num nome troca fundo, mídia e título (E25) | metalab.com |
| P10 | **Wordmark que se divide e se recolhe** | o nome em 2 metades nos cantos opostos do herói (CASA no alto à esquerda, MOMO embaixo à direita) sobre o vídeo; ao rolar vira o logo pequeno do nav | casamomo.at |
| P11 | **Controles de respeito** | botão de pausar em todo vídeo que toca sozinho; som desligado por padrão com botão visível; `prefers-reduced-motion` com estado final | apple.com, igloo.inc |
| P12 | **Assinatura humana** | o autógrafo do dono se desenha em neon sobre a foto; fotos em colagem com legenda "BARCELONA, 2024"; frase com assinatura manuscrita embaixo | landonorris.com |

Stack observada (fingerprint no navegador): Lenis para rolagem suave em quase todos; WebGL em canvas próprio (Three.js ou motor da casa) para 3D; Rive para animações vetoriais interativas; vídeo em MP4 para o herói (Apple carrega 14 vídeos numa página e 18 elementos `sticky` para as cenas); Webflow ou Next.js por baixo. GSAP aparece embutido no bundle, raramente global. Conclusão para o agente: a ferramenta não é o diferencial; o diferencial é P1 a P12.

Regra de uso: aplique no mínimo P2, P3, P4, P5, P8 e P11 em toda página; escolha mais 2 que sirvam ao conceito. P7 só com dado real.

---

# Biblioteca de efeitos em formato de receita-prompt

Bibliotecas comerciais (ex.: integrasites, com 600+ componentes e páginas vendidos por créditos, cada um com um prompt "copiar e integrar" para Claude Code, Codex ou Cursor) mostram o formato que funciona: **cada efeito é uma especificação completa**, não um adjetivo. O agente não inventa; executa a receita e adapta ao conceito. Abaixo, receitas próprias do Izanagi no mesmo formato. Use uma como momento de assinatura e no máximo duas de apoio.

Formato de cada receita: **Efeito** · **Quando usar** · **Técnica** · **Parâmetros** · **Fallback** (sem WebGL / `prefers-reduced-motion`) · **Prova** (o que o screenshot/quadro precisa mostrar).

## E1 · Objeto 3D de produto que reage ao scroll
- Quando: produto físico de alto valor (relógio, tênis, garrafa, joia, eletrônico).
- Técnica: Three.js + GLTF (ou geometria procedural se não houver modelo), `MeshPhysicalMaterial` (metal: `metalness 1, roughness .15`; vidro: `transmission 1, thickness .6, ior 1.45`), HDRI de estúdio escuro, rotação Y ligada ao progresso do scroll da seção pinada, zoom de câmera em 2 a 3 detalhes com legenda.
- Parâmetros: `pin` 200 a 300vh; 3 paradas de câmera; DPR máx. 1.75; carregar após o LCP.
- Fallback: sequência de 3 imagens WebP do mesmo ângulo com crossfade.
- Prova: 3 quadros com o objeto em ângulos diferentes e a legenda de cada detalhe.

## E2 · Matéria orgânica com granulado (shader)
- Quando: marcas de bem-estar, arte, tecnologia "tátil"; fundo vivo atrás do herói.
- Técnica: plano fullscreen com fragment shader de ruído (simplex/FBM) deslocando cor entre 2 tons da marca + grão (`fract(sin(dot(uv, vec2(12.9898,78.233)))*43758.5453)` a 6% de opacidade), reagindo levemente ao ponteiro.
- Parâmetros: velocidade 0.05 a 0.12; resolução do canvas a 0.5x e escalada por CSS.
- Fallback: gradiente estático com textura de ruído em PNG.
- Prova: 2 quadros com 2s de diferença mostrando a forma mudando.

## E3 · Tipografia cinética gigante (palavra que se forma)
- Quando: manifesto, marca com nome forte, lançamento.
- Técnica: título em fonte variável condensada ocupando 90vw; letras entram por máscara (`clip-path: inset(100% 0 0 0)` → `inset(0)`) com stagger 40ms; eixo `wght`/`wdth` ligado ao scroll; troca de palavra por blur 12px → 0.
- Parâmetros: no máximo 2 palavras por tela; 1 palavra em outro alfabeto/ideograma só se tiver sentido para a marca.
- Fallback: título estático no estado final.
- Prova: 3 quadros com a palavra em formação, formada e trocando.

## E4 · Ladrilhos diagonais na rolagem
- Quando: portfólio, catálogo, galeria de casos.
- Técnica: grade rotacionada -12° com 3 a 4 colunas; cada coluna com `translateY` em velocidade diferente pelo scroll (0.6x, 1x, 1.4x); hover amplia o card e revela título.
- Parâmetros: imagens reais 4:5, `object-fit: cover`; máscara de fade nas bordas.
- Fallback: grade reta estática.
- Prova: 2 quadros com as colunas visivelmente deslocadas entre si.

## E5 · Orbe de elementos (teclas, ícones, produtos)
- Quando: tecnologia, ferramentas, catálogo com muitos itens.
- Técnica: N elementos distribuídos numa esfera (Fibonacci sphere) em Three.js ou CSS 3D (`transform-style: preserve-3d`), rotação por arraste com inércia; clique foca o item.
- Parâmetros: 24 a 60 itens; profundidade com escala e opacidade.
- Fallback: grade de ícones.
- Prova: 2 quadros com a esfera em rotações diferentes.

## E6 · Retrato com mapa técnico que se desenha
- Quando: saúde estética, estética, fitness, consultoria sobre o corpo/rosto (provado na landing de masterclass).
- Técnica: foto real recortada; SVG por cima com pontos e um path que liga os pontos, `strokeDashoffset` pelo scroll da seção pinada; numeral em odômetro; etapa ativa acende na lista ao lado.
- Parâmetros: 4 a 6 pontos; path em ouro com glow.
- Fallback: mapa completo estático com todos os pontos acesos.
- Prova: quadros no ponto 1, 3 e final.

## E7 · Figura de partículas que segue o mouse e se desfaz em poeira
- Quando: portfólio, estúdio, tecnologia, IA; herói com presença humana sem foto de banco.
- Técnica: malha (busto/objeto) amostrada em pontos (`MeshSurfaceSampler`, 20 a 60 mil pontos) renderizada como `Points` com shader; a cabeça gira suavemente para o ponteiro; perto do cursor (ou ao rolar) os pontos se deslocam por ruído e "viram poeira", voltando com mola.
- Parâmetros: tamanho do ponto 1 a 2px; cor única da marca sobre fundo claro ou escuro; dissipação 0 a 1 ligada ao scroll do herói.
- Fallback: imagem do busto pontilhado (pontilhismo exportado em PNG/SVG).
- Prova: 2 quadros, figura inteira e dissolvendo.

## E8 · Cursor com rastro de caracteres
- Quando: estúdio criativo, tecnologia, marca com voz forte (o rastro pode usar o nome da marca).
- Técnica: `pointermove` + `requestAnimationFrame`; a cada N px emite um caractere (do nome da marca ou glifos) que desvanece em 600 a 900ms; pool de 40 nós DOM reaproveitados.
- Parâmetros: só em ponteiro fino (`@media (pointer: fine)`); nunca sobre campos de formulário.
- Fallback: cursor nativo.
- Prova: 1 quadro com o rastro visível atrás do cursor.

## E9 · Botão principal com shader próprio
- Quando: o CTA é o momento mais importante da página.
- Técnica: `<canvas>` atrás do texto do botão com fragment shader (líquido, metal, ruído) reagindo ao hover (velocidade, distorção) e ao clique (onda); texto continua sendo `<button>` real, acessível.
- Parâmetros: 1 botão só com shader; contraste do texto conferido.
- Fallback: degradê da marca animado por CSS.
- Prova: 2 quadros, repouso e hover.

## E10 · Frase partida ao redor de um objeto que acende
- Quando: manifesto, "quem somos", virada de capítulo; qualquer negócio com um símbolo forte (lâmpada, chave, forno, bússola).
- Técnica: o objeto fica no centro (SVG ou PNG recortado); a frase é dividida em duas metades, uma de cada lado ("The last one out | turns off the light"); ao rolar (`scrub`) o fundo escurece e o objeto acende (`filter: brightness` com `fromTo`, mais um halo radial que cresce) e uma segunda linha pequena aparece embaixo.
- Parâmetros: seção pinada de 120 a 180vh; texto sempre legível sem JS (estado final no HTML).
- Fallback: objeto já aceso e as duas metades visíveis.
- Prova: 3 quadros, apagado, acendendo, aceso.

## E11 · Título atrás do recorte do sujeito
- Quando: portfólio, marca pessoal, retrato; qualquer foto de pessoa ou produto recortável.
- Técnica: 3 camadas empilhadas: título gigante (z 1), recorte do sujeito com fundo transparente (z 2), texto de apoio (z 3). O título se desloca mais devagar que o recorte no scroll e no mouse (profundidade da A2). Sem o recorte pronto, use `mask-image` com a silhueta ou peça a imagem já recortada.
- Parâmetros: título em 18 a 28vw, peso fino ou serifa leve, 8 a 12% de opacidade a menos que o sujeito; o rosto nunca coberto pelo texto.
- Fallback: foto inteira com o título acima, sem sobreposição.
- Prova: 2 quadros, repouso e com o mouse deslocado.

## E12 · Abertura com a marca e anotações no objeto
- Quando: loja, produto físico, lançamento.
- Técnica: tela de abertura de 1,2 a 2s com o logo se desenhando (SVG `stroke-dashoffset`) sobre fundo da marca, que sobe e revela o herói; no objeto 3D (ou foto do produto), 3 a 4 marcadores com linha e rótulo curto ("isolamento térmico", "zíper vedado") que aparecem em sequência conforme o scroll.
- Parâmetros: a abertura só roda na primeira visita da sessão (`sessionStorage`) e pula com qualquer tecla ou clique; nunca bloqueia o conteúdo mais de 2s.
- Fallback: sem abertura, marcadores já visíveis.
- Prova: 2 quadros, a abertura e o produto anotado.

## E13 · Capítulos de tela cheia, um objeto por serviço
- Quando: agência, consultoria, estúdio com 3 a 5 serviços que precisam de peso próprio.
- Técnica: 1 seção pinada de 500 a 700vh; cada serviço é um capítulo com objeto único (3D, SVG ou foto recortada), título e contador de capítulo ("01/05") nas bordas. A troca é por apagão: o capítulo escurece até o preto, um ponto de luz permanece, e o próximo acende (`gsap.timeline` com `scrub`).
- Parâmetros: 1 pin só na página; um objeto por capítulo, nunca vários; setas laterais clicáveis levam ao capítulo sem rolar.
- Fallback: capítulos empilhados em fluxo normal, um objeto por bloco, sem pin.
- Prova: 3 quadros, capítulo 1, apagão, capítulo 2.

## E14 · Palavras em órbita que formam a frase
- Quando: manifesto, abertura de marca com símbolo forte (animal, objeto, pessoa).
- Técnica: a frase é dividida em letras ou palavras posicionadas em `absolute` em órbita ao redor do sujeito central (posições iniciais em círculo, com rotação lenta); ao rolar (`scrub`) elas voltam à posição final e a frase se lê inteira. Variação da E3.
- Parâmetros: até 60 nós; `will-change: transform` só durante a animação; o estado final já está no HTML.
- Fallback: frase estática legível ao lado do sujeito.
- Prova: 2 quadros, em órbita e formada.

## E15 · Recorte do sujeito invadindo a grade de produtos
- Quando: loja de moda ou de produto com modelo recortável; direção Editorial claro P&B.
- Técnica: grade de cards de produto; um recorte maior do modelo (fundo transparente) fica com `z-index` acima da fileira de cima e atravessa o limite dos cards; parallax leve no scroll (recorte a 0,85x da velocidade da grade).
- Parâmetros: o recorte nunca cobre preço, nome ou botão de compra; no mobile vira imagem entre as fileiras.
- Fallback: recorte dentro do hero, sem sobreposição.
- Prova: 2 quadros, grade em repouso e com o recorte sobreposto.

## E16 · Mapa de módulos com fio de luz
- Quando: SaaS, automação, plataforma com 4 a 8 módulos que precisam parecer um sistema.
- Técnica: painéis em grade ligados a um nó central por `<path>` SVG com `stroke-dashoffset` animado em sequência; cada módulo tem cor de acento própria, halo radial atrás e pílula numerada ("01 VENDAS"); contadores sobem de 0 quando o painel entra.
- Parâmetros: no máximo 8 painéis; cores com contraste conferido; linhas desligam com `prefers-reduced-motion`.
- Fallback: grade de cards numerados, sem linhas.
- Prova: 2 quadros, antes e depois das linhas se desenharem.

## E17 · Universo por variante (cardápio giratório, sabor, coleção)
- Quando: restaurante, bebida, cosmético, qualquer catálogo com 3 a 8 variantes que têm cor própria (visto em 2 vídeos salvos: mesa giratória de restaurante e bebidas com 6 sabores, ambos com assets gerados por IA).
- Técnica: a variante é um estado global. Trocar a variante muda tudo junto numa timeline de ~1s: a peça central gira ou troca (mesa giratória vista de cima, copo, frasco), o fundo e o acento mudam por variáveis CSS, a palavra gigante atrás do produto sai com blur e entra a nova ("SUSHI" vira "PIZZA"), ingredientes flutuam em parallax ao redor, o cartão lateral troca nome, descrição e preço. Setas, pontos coloridos de seleção, teclado (setas) e swipe no celular.
- Parâmetros: assets da mesma sessão de direção de arte (mesma câmera, luz e fundo; ver "Pipeline de assets"); a rotação da mesa é `360 / N` graus por passo, com a imagem da variante seguinte trocada no meio do giro; região `aria-live="polite"` anuncia o nome da variante. Centralize a palavra gigante com `position:absolute; inset:0; display:grid; place-items:center`, nunca com `translate: -50% -50%`: o GSAP absorve esse translate ao animar `yPercent` e a palavra termina meia altura abaixo (visto em render).
- Fallback: grade das variantes, cada uma com sua cor, sem troca animada.
- Prova: 3 quadros, variante 1, meio da troca, variante 2 (fundo, palavra e produto diferentes).
- Lições do render (landing de demonstração "Forno 485", dez/2026): (1) foto de banco quase nunca tem o produto no centro: com `object-fit: cover` o prato mostra a pedra ou a toalha ao lado. Meça na foto original o diâmetro do produto (`d`, fração da largura), o centro (`cx`, `cy`) e a proporção (`a`) e posicione a imagem pelo produto: `width = 100/d %`, `left = 50 - cx*width %`, `top = 50 - cy*width/a %`, dentro de um prato com `overflow: hidden`; (2) a palavra gigante muda de tamanho entre variantes ("BIANCA" e "MARGHERITA"): ajuste a fonte pela largura real do texto (`Range.getBoundingClientRect`) para ocupar 92% da seção, com teto de 42% da altura da tela; (3) bloqueie cliques durante a timeline (`busy`) para a troca não embaralhar estado; (4) título em caixa alta com acento ("TRÊS") em altura de linha abaixo de 1 bate na linha de cima: use 1,0 quando houver acento.

```js
// E17 núcleo: um estado, uma timeline
const V=[{word:'SUSHI',bg:'#1B0F0A',accent:'#E8A33D',img:'mesa-sushi.webp',name:'Omakase',price:'R$ 189'} /* ... */];
let i=0;const root=document.documentElement,live=document.querySelector('[data-live]');
function apply(n){i=(n+V.length)%V.length;const v=V[i];
  document.querySelector('.ghost-word').textContent=v.word;
  document.querySelector('.turntable img').src=v.img;
  document.querySelector('[data-name]').textContent=v.name;document.querySelector('[data-price]').textContent=v.price;
  root.style.setProperty('--bg',v.bg);root.style.setProperty('--accent',v.accent);live.textContent=v.name}
function go(n){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return apply(n);
  const v=V[(n+V.length)%V.length];
  gsap.timeline({defaults:{ease:'expo.inOut'}})
    .to('.turntable',{rotate:`+=${360/V.length}`,duration:1.1},0)
    .to(root,{'--bg':v.bg,'--accent':v.accent,duration:.9},0)
    .to('.ghost-word',{yPercent:-25,opacity:0,filter:'blur(12px)',duration:.4,ease:'power2.in'},0)
    .add(()=>apply(n),.45)
    .fromTo('.ghost-word',{yPercent:25,opacity:0,filter:'blur(12px)'},{yPercent:0,opacity:1,filter:'blur(0px)',duration:.6,ease:'expo.out'},.45)
    .fromTo('.ingredient',{scale:.6,opacity:0},{scale:1,opacity:1,stagger:.05,duration:.6,ease:'back.out(1.6)'},.55);
}
addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1)});
```

## E18 · Cursor que revela a camada de baixo (líquido)
- Quando: marca pessoal, produto com "por dentro" (rosto e capacete, casa e planta baixa, tênis e solado), antes/depois que merece mais do que um slider (visto: Lando Norris, o cursor abre o capacete sobre o rosto; "liquid cursor reveal" da lista dos 10 efeitos salvos).
- Técnica: duas imagens empilhadas no mesmo SVG; a de cima aparece só dentro de uma máscara feita por um rastro de círculos que seguem o cursor em cadeia, com filtro "goo" (blur mais matriz de alfa) que funde os círculos numa gota. Coordenadas do ponteiro convertidas com `getScreenCTM().inverse()` para respeitar o `slice`.
- Parâmetros: 12 a 18 círculos, raio de 130 a 20 ao longo do rastro, lerp 0,35; só ponteiro fino; as duas imagens com o mesmo enquadramento.
- Fallback: toque alterna as duas camadas; sem JS, só a foto principal.
- Prova: 2 quadros, repouso e com o rastro aberto sobre o sujeito.

```html
<svg class="reveal" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Retrato do piloto; passe o mouse para ver o capacete">
  <defs>
    <filter id="goo"><feGaussianBlur stdDeviation="18"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -12"/></filter>
    <mask id="reveal-mask"><g id="trail" filter="url(#goo)"></g></mask>
  </defs>
  <image href="retrato.webp" width="1000" height="1000" preserveAspectRatio="xMidYMid slice"/>
  <image href="capacete.webp" width="1000" height="1000" preserveAspectRatio="xMidYMid slice" mask="url(#reveal-mask)"/>
</svg>
```
```js
const svg=document.querySelector('.reveal'),g=svg.querySelector('#trail'),pt=svg.createSVGPoint(),N=16;
const dots=Array.from({length:N},(_,k)=>{const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
  c.setAttribute('r',110*(1-k/N)+20);c.setAttribute('fill','#fff');g.appendChild(c);return{c,x:-500,y:-500}});
let tx=-500,ty=-500;
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  svg.addEventListener('pointermove',e=>{pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());tx=p.x;ty=p.y});
  svg.addEventListener('pointerleave',()=>{tx=ty=-500});
  // na entrada os círculos nascem no ponteiro; sem isso o rastro chega riscando do canto (visto em render)
  svg.addEventListener('pointerenter',e=>{pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse());for(const d of dots){d.x=p.x;d.y=p.y}});
  (function tick(){let x=tx,y=ty;for(const d of dots){d.x+=(x-d.x)*.35;d.y+=(y-d.y)*.35;d.c.setAttribute('cx',d.x);d.c.setAttribute('cy',d.y);x=d.x;y=d.y}requestAnimationFrame(tick)})();
}
```

## E19 · Um mundo 3D só, com câmera que viaja
- Quando: marca com universo próprio, lançamento, cripto, jogo (vistos: Igloo, com o iglu montado bloco a bloco; "3D page flythrough" da lista dos 10 efeitos salvos).
- Técnica: uma cena Three.js para a página inteira; as seções são paradas de câmera num `CatmullRomCurve3`; o progresso do scroll (Lenis) vira `t` em `curve.getPointAt(t)` e a câmera olha para `getPointAt(t + 0.01)`. Textos de HUD entram com efeito de decodificação (letras aleatórias que assentam). Troca de capítulo com separação RGB e blur por 300ms.
- Parâmetros: 4 a 6 paradas; DPR máx. 1,5; texto de leitura fica em HTML por cima, nunca dentro do canvas; som desligado por padrão (P11).
- Fallback: vídeo renderizado do mesmo trajeto, com `poster`; sem WebGL, imagens estáticas de cada parada.
- Prova: 3 quadros em paradas diferentes, mais 1 com o texto decodificando.

```js
// decodificação de texto (HUD). O elemento leva aria-label com o texto final.
function decode(el,final,ms=900){const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#',t0=performance.now();el.setAttribute('aria-label',final);
  (function f(now){const p=Math.min(1,(now-t0)/ms),n=Math.floor(p*final.length);
    el.textContent=final.slice(0,n)+[...final.slice(n)].map(c=>c===' '?' ':A[Math.random()*A.length|0]).join('');
    if(p<1)requestAnimationFrame(f)})(t0)}
```

## E20 · Objetos com física que respondem ao clique
- Quando: estúdio, produto lúdico, tecnologia; herói que convida a brincar (visto: Lusion, peças em cruz em azul, preto e branco dentro de uma janela arredondada; "object click momentum" da lista dos 10 efeitos).
- Técnica: Three.js mais motor de física (Rapier ou cannon-es); 20 a 40 corpos com o mesmo formato e 3 materiais (brilhante, fosco, escuro); o cursor é um corpo cinemático que empurra; clique aplica impulso radial. A cena mora numa janela com cantos de 16 a 24px, não em tela cheia.
- Parâmetros: gravidade leve para o centro; sombras pré-assadas; pausar a simulação fora da tela (`IntersectionObserver`).
- Fallback: vídeo em loop da cena.
- Prova: 2 quadros, antes e logo depois de um clique.

## E21 · Saída em gênio
- Quando: galerias e seções de projeto em portfólio; dá a sensação de "guardar" o conteúdo ("genie scroll" da lista dos 10 efeitos salvos).
- Técnica: ao sair pelo topo, a seção estreita para um ponto como a janela minimizando: `clip-path` de `polygon(0 0,100% 0,100% 100%,0 100%)` para `polygon(0 0,100% 0,56% 100%,44% 100%)` mais `scaleY(.7)` com `transform-origin: top`, tudo em `scrub`.
- Parâmetros: uma seção por vez; nunca em seção com formulário ou preço.
- Fallback: saída normal.
- Prova: 2 quadros, seção inteira e estreitando.

## E22 · Túnel de imagens
- Quando: portfólio com muitos trabalhos, arquivo, festival ("hyperspace tunnel" da lista dos 10 efeitos salvos).
- Técnica: CSS 3D. Um palco `position: sticky` com `perspective: 800px`; as imagens são painéis nas paredes de um cilindro (`translateZ(-z) rotateZ(a) translateY(-R) rotateX(90deg)`), em anéis de 8 a 12; o scroll move o grupo inteiro em `translateZ` para a frente. Clique num painel abre o projeto.
- Parâmetros: 24 a 60 imagens leves (WebP 600px); névoa com gradiente radial escuro no fundo para esconder o fim do túnel.
- Fallback: grade de miniaturas.
- Prova: 2 quadros em profundidades diferentes.

## E23 · Carrossel em arco (fitas, capas, produtos)
- Quando: portfólio, discografia, coleção; quando cada item tem capa forte (vistos: Arc, com capas de VHS numa TV CRT; "cylinder carousel" da lista dos 10 efeitos, Outpace).
- Técnica: itens em `transform: rotateY(var(--a)) translateZ(var(--r))` dentro de um palco com `perspective`; a roda do mouse, o arraste e as setas giram o conjunto com inércia; o item do centro ganha cor e escala 1, os outros ficam escurecidos (`brightness(.5)`) e menores; a legenda embaixo troca com o item.
- Parâmetros: 6 a 12 itens; raio de 40 a 60vw; no celular vira carrossel horizontal com snap.
- Fallback: lista com capas.
- Prova: 2 quadros, item 1 e item 3 no centro.

## E24 · Janela de mídia entre as palavras
- Quando: abertura de estúdio, manifesto com vídeo forte (vistos: Metalab; "clip-path reveal" da lista dos 10 efeitos).
- Técnica: o título é partido em duas metades com uma janela estreita de vídeo no meio ("We" [vídeo] "Make"); ao rolar (`scrub`), a janela cresce por `clip-path: inset()` até a tela cheia e as palavras se afastam para as bordas.
- Parâmetros: um pin só, de 100 a 150vh; o vídeo com `poster` e botão de pausar.
- Fallback: título inteiro e vídeo abaixo.
- Prova: 3 quadros, janela estreita, meio, tela cheia.

## E25 · Índice que vira herói
- Quando: agência, estúdio, marca com portfólio de clientes ou linha de produtos com nomes conhecidos (visto: Metalab).
- Técnica: à esquerda, os nomes em pílulas; passar o mouse (ou focar com teclado) num nome troca o herói inteiro: fundo em vídeo desfocado com as cores do cliente, mídia do case num cartão, nome do cliente em serifa grande e a disciplina ("Product Design"). Troca por crossfade de 400ms, sem recarregar.
- Parâmetros: 6 a 10 nomes; pré-carregar só o poster de cada case, o vídeo depois do hover; no celular vira lista com o case abrindo embaixo.
- Fallback: lista de links para os cases.
- Prova: 2 quadros com o mouse em clientes diferentes.

## Limite de movimento (o contrapeso)

Um comentário numa análise de antes/depois de site resumiu a crítica certa: "de um site funcional para um site desfuncional", "exagero desnecessário", "ai slop". Movimento que prejudica o uso é pior que página parada. Antes de entregar, confirme:
- quem chega entende o que a empresa faz e acha o botão principal em até 5s, sem rolar nem esperar animação;
- nenhuma informação decisiva (preço, prazo, contato, endereço) fica atrás de pin, scrub ou abertura;
- no máximo 1 peça pinada e 1 abertura por página; o resto responde ao clique ou ao mouse, não ao scroll;
- o que se move serve ao conceito do negócio; se a animação pudesse trocar de site sem mudar nada, corte.

# Briefing de página em 1 parágrafo (o formato que gera sites extraordinários)

Antes de codar uma landing, escreva (e mostre ao usuário) um parágrafo neste molde. É o formato dos prompts das bibliotecas comerciais, e um parágrafo assim com 3 ou 4 interações nomeadas produz mais identidade do que 3 páginas de regras:

```
<Nome>: <tipo de página> de <quem> para <público>. Na abertura, <efeito de assinatura concreto, com o que acontece com o mouse/scroll>. <Interação 2>. <Interação 3>. <Interação 4 opcional>. Paleta <cores da marca>, tipografia <display + texto>, fotos <reais/tratamento>. Usa <bibliotecas>.
```

Exemplo do molde (analisado num vídeo de biblioteca de prompts): "Portfólio de uma designer de produto e marca para fintechs, jogos, IA e Web3. Na abertura, um manequim de malha pontilhada segue o mouse e se desfaz em poeira; o botão principal tem shader próprio; o cursor deixa um rastro de caracteres; um objeto 3D acompanha a rolagem. Usa GSAP e ScrollTrigger." Cada frase corresponde a uma receita (E7, E9, E8, E1).

## Como pedir (formato que o agente executa)
```
Seção: <hero|processo|galeria|oferta> · Efeito: E<n> · Conceito: <frase do negócio>
Conteúdo: <textos reais> · Mídia: <fotos/modelo 3D disponíveis>
Paleta e tipografia: <do DESIGN.md> · Restrições: <performance, mobile, acessibilidade>
Prova exigida: <quadros conforme a receita>
```

# Em React e Next.js (mesmas receitas, outra montagem)

As receitas acima estão em HTML e JS puro porque são a especificação. Em React ou Next.js o resultado visual é o mesmo; o ganho é componente reaproveitável e build otimizado. O risco é portar errado. Regras:

- **GSAP com `@gsap/react`:** toda timeline e ScrollTrigger dentro de `useGSAP(() => { ... }, { scope: ref })`. Ele desfaz tudo ao desmontar; sem isso, trocar de página deixa ScrollTrigger vivo e a página seguinte pula. Handlers de clique (troca da E17) passam por `contextSafe`. `gsap.registerPlugin(ScrollTrigger, useGSAP)` uma vez, no módulo.
- **Movimento reduzido:** `gsap.matchMedia()` dentro do `useGSAP` com `(prefers-reduced-motion: no-preference)`; fora dele, o estado final.
- **Lenis:** `ReactLenis root` de `lenis/react` no layout, ligado ao ticker do GSAP (`autoRaf: false` e `lenis.raf` no `gsap.ticker`).
- **Estado no React, não no DOM:** a E17 guarda a variante em `useState`; nome, preço, cor (variável CSS no `style`) e imagem saem do estado. A timeline só anima a saída e a entrada; nunca escreva `textContent` à mão.
- **Server e client:** `'use client'` só nas ilhas que mexem (herói animado, cardápio, cursor da E18); texto, seções e rodapé ficam como Server Components. Three.js (E1, E19, E20) com `@react-three/fiber` em `dynamic(() => import(...), { ssr: false })` e poster estático no lugar.
- **Dado vivo sem erro de hidratação (P7):** o servidor renderiza o horário fixo; o "aberto agora" é calculado em `useEffect` depois de montar.
- **Imagem e fonte:** `next/image` com `priority` só no herói e `sizes` correto (domínio do banco em `images.remotePatterns`); fontes por `next/font` para não deslocar o layout. O enquadramento da E17 (`width`, `left`, `top` pelo produto) continua igual, no `style` da imagem.
- **Prova:** a mesma do Passo 5, rodando `next build && next start` (não só o modo dev, que tem StrictMode montando efeitos duas vezes).

# Pipeline de assets com IA (quando não há foto do cliente)

Visto em 3 vídeos salvos (restaurante com mesa giratória, bebidas com 6 sabores, site imobiliário "em 5 minutos"): os sites que não parecem IA usam IA para os assets com **direção de arte única**, e só depois escrevem o código.

1. Detecte a capacidade: existe MCP ou ferramenta de geração de imagem ou vídeo conectada (Higgsfield ou outra)? Registre `available` ou `unavailable`. Sem ela, peça fotos ao usuário ou use banco com licença (regras de "Imagens" acima). Nunca diga que gerou o que não gerou.
2. Escreva **um** prompt de direção de arte e reutilize em todas as imagens mudando só a variante: câmera (ex.: vista de cima, 50mm), luz (lateral quente), fundo, material da superfície, proporção. Ex.: "mesa giratória de madeira clara vista de cima, luz lateral quente, fundo escuro, 4 pratos de {variante}".
3. Revise as imagens lado a lado antes de codar: mesma luz, mesma escala, sem texto ou marca de terceiro, mãos e objetos sem deformação. Descarte e gere de novo o que destoar.
4. Vídeo de herói: 6 a 10s em loop, MP4 H.264 e WebM, com `poster`, `muted`, `playsinline` e botão de pausar (P11).
5. Anote no código a origem de cada asset (ferramenta e prompt) para o cliente saber o que pode trocar por foto real depois.

# Marca que já existe: extraia antes de inventar

Visto no vídeo salvo do site feito para a Oakberry: o resultado não parece IA porque usa o que a marca já tem (o roxo, a faixa de chevrons da fachada, os copos reais, os cards de ingrediente na cor de cada fruta, a condensada da embalagem). Antes de escolher paleta:
- Colete logo, padrão gráfico, embalagem, fachada ou loja, fotos de produto e o tom das redes sociais da marca.
- Tire a paleta desses materiais (conta-gotas na embalagem, não "o que combina").
- Transforme o padrão gráfico em elemento de interface (faixa, borda, divisor, textura), como a faixa de chevrons no topo do site.
- Só invente o que a marca não tem; diga ao usuário o que foi extraído e o que foi criado.

# Landing que vende (o que o visual não resolve)

Visto no vídeo salvo sobre página de vendas (2.000 pessoas no link e 37 compras): página bonita perde venda no que vem depois do clique. Em landing de venda, confirme com o usuário: imagens leves e CDN; checkout em uma tela; parcelamento visível; Pix com QR e validade; 3D Secure no cartão; webhook com idempotência (pagamento não duplica); domínio de e-mail autenticado (SPF, DKIM) para o recibo não cair no spam; recuperação de carrinho; order bump; cobrança recorrente quando for assinatura. O design entrega o clique; isto entrega a venda. Implementação: skills `payments-billing` e `security-privacy`.

# Para estudar (referências já analisadas com screenshot, dez/2026)

| Site | O que estudar | Técnica observada |
|---|---|---|
| apple.com (página do iPhone 18 Pro) | escala tipográfica, títulos com ponto final, vídeo de herói, galeria de destaques com pausa, frase em 2 tons, zoom no detalhe | 14 vídeos MP4, 18 elementos sticky, canvas no visualizador do produto |
| lusion.co | objetos 3D com física numa janela, título de 192px escalonado, uma família só | WebGL próprio, rolagem virtual |
| igloo.inc | um mundo 3D, objeto que se monta, texto que decodifica, transição RGB | WebGL, HUD em mono com dado vivo |
| landonorris.com | cursor que revela o capacete, autógrafo em neon, marquee em 2 fontes, fundo que muda por capítulo, colagem com legenda | Webflow, Lenis, Rive, WebGL |
| metalab.com | índice de clientes que troca o herói, serifa fina escalonada, hora local no nav | Next.js, Lenis |
| casamomo.at | wordmark dividido sobre vídeo ambiente, manifesto que acende palavra a palavra, foto arredondada que cresce | Lenis, vídeo |
| arcmarumo.com | a página é uma TV CRT, capas de VHS em arco, timecode | WebGL |
| deltacafes.com | arquivo da marca ligado por linhas e marcos de ano, faixa de embalagens coloridas, logo encaixado na pílula do nav | vídeo, colagem |
| awwwards.com/websites/sites_of_the_day/ | filtrar pela categoria do nicho antes de criar | ponto de partida da pesquisa |


---

# Ofício de interface: receitas e porquês (site e app)

> Adaptado de emilkowalski/skills (MIT, (c) 2026 Emil Kowalski). Texto reescrito em português, números preservados. Licença completa em `THIRD_PARTY_NOTICES.md` na raiz do Izanagi.

Os números curtos já estão no `SKILL.md` (matriz de frequência, tabela de duração, curvas, regras físicas). Aqui ficam o porquê, o código e os casos de borda. Fonte única: se um número aparece nos dois lugares, vale o do `SKILL.md`.

## A decisão de animar, em ordem

1. **Deve animar?** Pergunte a frequência (matriz do `SKILL.md`). Ação disparada por teclado nunca anima: ela se repete centenas de vezes por dia e a animação a faz parecer lenta e desconectada. O Raycast não tem animação de abrir e fechar, e é a experiência certa para algo usado centenas de vezes ao dia.
2. **Qual o propósito?** Consistência espacial (o toast entra e sai pelo mesmo lado, então deslizar para dispensar é intuitivo), indicar estado (botão que se transforma), explicar (animação de marketing que mostra como a função funciona), dar feedback (botão que cede ao clique) ou evitar mudança brusca (coisa que surge ou some sem transição parece quebrada). Se a única resposta é "fica legal" e a pessoa vê o tempo todo, não anime.
3. **Qual easing?** Entra ou sai: `ease-out`. Se move na tela: `ease-in-out`. Hover ou cor: `ease`. Constante: `linear`. Padrão: `ease-out`. Use curva própria (as nativas não têm força); `easing.dev` e `easings.co` ajudam a achar variantes mais fortes, não construa do zero.
4. **Qual duração?** Tabela do `SKILL.md`. Um dropdown de 180ms parece mais responsivo que um de 400ms. Spinner que gira mais rápido faz o app parecer carregar mais rápido, com o mesmo tempo real.

**Velocidade percebida importa tanto quanto a real.** `ease-out` de 200ms parece mais rápido que `ease-in` de 200ms porque o movimento começa na hora. Tooltips instantâneos depois do primeiro aberto fazem a barra inteira parecer mais rápida.

**Coerência de personalidade.** O movimento combina com o humor do componente: brincalhão pode quicar, painel profissional é seco e rápido. O toast do Sonner usa 400ms com `ease` (um pouco mais lento que o normal, mais elegante que `ease-out`) porque curva, tempo, visual e nome combinam entre si. Para opacidade mais altura em lista que entra e sai não existe fórmula: ajuste até assentar.

## Mola (spring)

Mola simula física e se acomoda pelos parâmetros, sem duração fixa. Use em arrasto com inércia, elemento "vivo" (estilo Dynamic Island), gesto interrompível, mouse decorativo.

```js
{ type: "spring", duration: 0.5, bounce: 0.2 }              // estilo Apple, mais fácil de raciocinar
{ type: "spring", mass: 1, stiffness: 100, damping: 10 }    // física clássica, mais controle
```

- Bounce de 0.1 a 0.3, e evite na maior parte da UI; reserve para dispensar por arrasto e brincadeira.
- Mola mantém a velocidade quando interrompida; keyframe reinicia do zero. Por isso mola serve para gesto que a pessoa pode reverter no meio.
- Visual atrelado direto à posição do mouse parece artificial, sem inércia. Passe o valor por `useSpring` (`stiffness: 100`, `damping: 10`). Só faça isso se o efeito for decorativo; num gráfico funcional de banco, melhor nada.

## Componentes

**Botão responde ao toque.** `:active { transform: scale(0.97) }` com `transition: transform 160ms var(--ease-out)`; faixa 0.95 a 0.98, em qualquer coisa clicável. `scale()` escala os filhos (fonte, ícone), o que aqui é desejável.

**Nunca nascer de `scale(0)`.** Comece de `scale(0.9)` ou mais, com opacidade: um balão murcho ainda tem forma.

**Origem no gatilho.** O padrão `center` está errado para quase todo popover. Em Base UI: `transform-origin: var(--transform-origin)`. Modal não tem gatilho ancorado, fica centralizado. Quem não nota a diferença de um popover sente o somatório.

**Tooltip.**

```css
.tooltip {
  transition: transform 125ms var(--ease-out), opacity 125ms var(--ease-out);
  transform-origin: var(--transform-origin);
}
.tooltip[data-starting-style],
.tooltip[data-ending-style] { opacity: 0; transform: scale(0.97); }
.tooltip[data-instant] { transition-duration: 0ms; } /* vizinhas depois da primeira */
```

**Transição em vez de keyframe quando dispara rápido.** Transição pode ser interrompida e redirecionada; keyframe reinicia. Para entrada sem JS use `@starting-style` (alternativa antiga: `useEffect` que marca `mounted` e um atributo `data-mounted`):

```css
.toast {
  opacity: 1; transform: translateY(0);
  transition: opacity 400ms ease, transform 400ms ease;
  @starting-style { opacity: 0; transform: translateY(100%); }
}
```

**Blur para esconder crossfade imperfeito.** Sem blur você vê dois objetos sobrepostos; com `filter: blur(2px)` e opacidade ~0.7 durante a troca, o olho funde os dois estados em uma transformação. Combine com `scale(0.97)` no clique.

```css
.button-content { transition: filter 200ms ease, opacity 200ms ease; }
.button-content.transitioning { filter: blur(2px); opacity: 0.7; }
```

**Transform.** Porcentagem em `translate()` é relativa ao próprio elemento: `translateY(100%)` move a altura dele, qualquer que seja (assim Sonner e Vaul posicionam toast e drawer). Prefira a pixel fixo. `rotateX/Y` com `transform-style: preserve-3d` dá profundidade, órbita e giro de moeda sem JS.

## clip-path como ferramenta de animação

`clip-path: inset(topo direita baixo esquerda)`: cada valor "come" o elemento pelo lado.

```css
.hidden  { clip-path: inset(0 100% 0 0); }  /* some pela direita */
.visible { clip-path: inset(0 0 0 0); }

/* Segurar para excluir: passa devagar e linear, solta rápido */
.overlay { clip-path: inset(0 100% 0 0); transition: clip-path 200ms var(--ease-out); }
.button:active .overlay { clip-path: inset(0 0 0 0); transition: clip-path 2s linear; }
```

- **Abas com transição de cor perfeita:** duplique a lista, estilize a cópia como ativa (outro fundo, outro texto), recorte a cópia para mostrar só a aba ativa e anime o recorte. Nenhuma transição de cor individual alcança isso.
- **Revelar imagem no scroll:** comece em `inset(0 0 100% 0)`, anime a `inset(0 0 0 0)` quando entrar na tela (`IntersectionObserver` ou `useInView` com `once: true` e `margin: "-100px"`).
- **Comparador antes/depois:** duas imagens sobrepostas, a de cima com `inset(0 50% 0 0)`; o inset direito segue o arrasto. Sem elemento extra.
- Via WAAPI, sem biblioteca: `el.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1000, fill: 'forwards', easing: 'cubic-bezier(0.77, 0, 0.175, 1)' })`.

## Performance de movimento

Orçamento: 60fps dá 16,7ms por quadro; em tela de 120Hz, 8ms. Projete para o menor. Um recálculo de layout em página complexa passa de 100ms, o que são uma dúzia de quadros perdidos.

| Camada | Propriedades | Custo |
|---|---|---|
| Só composição | `transform`, `opacity` | o menor |
| Pintura + composição | `box-shadow`, `border-radius`, `color` | redesenha todo quadro |
| Layout + pintura + composição | `width`, `height`, `padding`, `margin`, `top`, `left`, `border-width` | o maior; um elemento que cresce mexe em todos os vizinhos |

Troque de camada: crescer ou encolher com `scale()` em vez de `width/height/padding`; mover com `translate()` em vez de `top/left/margin`; `display` e `visibility` por `opacity` e, no fim, `visibility: hidden`; `box-shadow` animado por `filter: drop-shadow()` (o Chrome compõe, em outros motores meça).

**Onde roda importa.** JS com `requestAnimationFrame` (GSAP, layout do Motion) roda sempre na thread principal e perde quadro quando a página está ocupada (navegando, buscando dado, hidratando). CSS e WAAPI podem rodar fora dela. O painel de abas da Vercel, feito com layout compartilhado do Motion, perdia quadros durante a navegação; passar para CSS resolveu. Divisão de trabalho: CSS para movimento simples e para o que toca com a página ocupada; Motion para mola real, layout compartilhado, saída de componente desmontado e gesto com inércia. Motion `x`, `y`, `scale` são acelerados por hardware a partir da versão 14.2; antes, use a string completa `transform: "translateX(100px)"`. `layout`, `layoutId`, `onUpdate`, `transformTemplate`, inércia e valor de motion value a cada quadro ficam na thread principal em toda versão.

**Armadilhas que parecem certas:**

- **Variável CSS herdada.** Escrever o arrasto numa variável do pai (`--swipe-amount`) recalcula o estilo de todos os filhos a cada quadro: o arrasto do Vaul ficou lento com mais de ~20 itens. Escreva `transform` direto no elemento.
- **React por quadro.** `setState` em `rAF`, `pointermove` ou scroll re-renderiza a cada 16,7ms. Use `ref.current.style.transform = ...` ou motion value.
- **Blur grande.** Acima de 20px é caro, principalmente no Safari; 2 a 5px bastam para suavizar um crossfade.
- **`will-change: transform`** só depois de ver o elemento tremer 1px ou medir quadro perdido, no elemento que anima e nunca em `*` ou contêiner grande. Onde compensa: pintura cara (elemento grande com blur), mantendo a camada pequena.

Diagnóstico, na ordem de frequência da causa: propriedade animada, página ocupada, React por quadro, piora com mais conteúdo (variável herdada), blur grande, só então `will-change`. Confirme com gravação (painel Performance, painel Animations), em celular intermediário por depuração remota; throttling de CPU no desktop não modela GPU fraca.

## Acessibilidade de movimento e materiais

```css
@media (prefers-reduced-motion: reduce) {
  .element { animation: fade 0.2s ease; }          /* sem movimento por transform */
}
@keyframes fade { from { opacity: 0; } }
@media (prefers-reduced-transparency: reduce) {
  .toolbar { background: white; backdrop-filter: none; }
}
@media (prefers-contrast: more) { /* fundo quase sólido e borda contrastante */ }
```

- Movimento reduzido é menos e mais suave, não zero: troque slide e mola por fade curto, tire overshoot, mantenha opacidade e cor que ajudam a entender. Evite fundo em movimento em tela cheia, oscilação lenta em loop (~0,2Hz) e salto brusco de brilho.
- Em React: `const reduce = useReducedMotion(); const closedX = reduce ? 0 : '-100%';`.
- Hover só com `@media (hover: hover) and (pointer: fine)`.
- **Materiais translúcidos** (`backdrop-filter`): barra e sheet translúcidas com o conteúdo rolando por baixo; peso do material codifica hierarquia (mais escuro e pesado separa regiões, mais leve chama atenção para o interativo); nunca empilhe superfície translúcida clara sobre outra. Texto sobre translúcido pede contraste maior e peso um pouco maior, cor em camada sólida. Em vez de linha de 1px sob header fixo, um fade de máscara onde o conteúdo encontra o chrome flutuante. Para vidro, anime blur e escala juntos na entrada e na saída.
- **Tipografia por tamanho:** tracking negativo em título grande (`-0.02em`), próximo de 0 no corpo; line-height apertado em título (~1.05) e folgado em corpo (~1.5); hierarquia é conjunto de peso, tamanho e entrelinha; espaçamento em `rem`/`em` para acompanhar o tamanho de texto do usuário; fonte do sistema antes de fonte própria quando não há motivo.
- **Feedback multimodal** (movimento, som, vibração): causalidade clara, mesmo quadro nos três, e só em momento que importa (sucesso, erro, confirmação).

## Cartilha de detalhe

| Problema | Solução |
|---|---|
| "há 340 dias" | data absoluta depois de uma semana |
| Número que treme ao mudar | `font-variant-numeric: tabular-nums` |
| Título grande esquisito | tracking `-0.02em` |
| Corpo de texto estranho | `max-width: 65ch` |
| Botão parece morto | `transform: scale(0.97)` em `:active` |
| Avatar vira oval | `flex-shrink: 0` |
| Borda visível no degradê | degradê suavizado (paradas extras sobre curva de easing) |
| Transição ainda estranha | `filter: blur(2px)` durante a troca |
| Dropdown lento | `ease-out`, abaixo de 300ms, nunca `ease-in` |
| Popover cresce do lugar errado | `transform-origin` no gatilho (modal fica centralizado) |
| "1 members" | `Intl.PluralRules` |
| Animação engasga | `transform`/`opacity`, não `width`/`top` |
| Lista longa lenta | virtualize |
| Propriedades aleatórias animam | sem `transition: all` |
| React re-renderiza por quadro | `ref.current.style`, não estado |

## Princípios de componente querido

1. Experiência do desenvolvedor é chave: sem hook, sem contexto, sem setup. Um `<Toaster />` uma vez e `toast()` de qualquer lugar. Menos atrito, mais adoção.
2. Bons padrões valem mais que opções: a maioria nunca customiza.
3. Trate caso de borda em silêncio: pause o timer do toast com a aba escondida, preencha o vão entre toasts empilhados com pseudo-elemento para manter o hover, capture eventos de ponteiro no arrasto.
4. Documentação que se toca: exemplo interativo com trecho pronto.

## Checklist de revisão (use no formato Antes / Depois / Por quê)

| Problema | Correção |
|---|---|
| `transition: all` | liste as propriedades |
| entrada com `scale(0)` | `scale(0.95)` com `opacity: 0` |
| `ease-in` em UI | `ease-out` ou curva própria |
| `transform-origin: center` em popover | origem no gatilho (modal é exceção) |
| animação em ação de teclado | remova |
| duração acima de 300ms em UI que não é modal, drawer, sheet ou toast | 150 a 250ms |
| hover sem media query | `@media (hover: hover) and (pointer: fine)` |
| keyframe em elemento que dispara rápido | transição |
| Motion `x`/`y` sob carga em versão anterior à 14.2 | atualize ou use `transform: "translateX()"` |
| mesma velocidade na entrada e na saída | saída mais rápida |
| tudo aparece de uma vez | stagger de 30 a 80ms, não uniforme |

---

# Coreografia e gestos

> Adaptado de emilkowalski/skills (MIT, (c) 2026 Emil Kowalski).

## Coreografia: relações entre animações

Coreografia é a relação entre animações: ordem, sobreposição, tempo e quietude. O erro típico de agente é somar: todo filho ganha `delay: i * 0.1`, o painel desliza e só então os itens pingam, a vista antiga espera educadamente a nova. Cada peça é suave; juntas, a pessoa espera a interface terminar o show antes de poder usar. Boa coreografia é cortar partes móveis e rodar o resto em paralelo. Sequencie só quando a ordem carrega significado: ordem de leitura, causa e efeito, uma coisa que fisicamente chega antes da outra.

**Regras duras**

1. Uma entrada por contêiner. Pai entra, conteúdo já está lá.
2. Sem stagger em UI de alta frequência ou acionada por teclado (itens de dropdown, linhas de menu, command palette, conteúdo de aba, linhas de lista).
3. Stagger uniforme é proibido: mesmo atraso, distância, duração e curva é metrônomo, como `linear` num elemento. Varie por importância.
4. Coreografia nunca bloqueia interação: tudo que está visível é clicável, e item atrasado não segura um botão que a pessoa já alcança.
5. Toda sequência sobrevive a interrupção.

**Passo 1, elenco.** Dê um papel a cada elemento que se move no evento, antes de escrever tempo:

| Papel | O que é | Tratamento |
|---|---|---|
| Líder | o que a pessoa precisa notar (título, nova vista, item agido) | move primeiro, viaja mais, fica mais tempo |
| Apoio | conteúdo secundário que segue (subtítulo, CTAs, resto da lista) | segue com movimento menor e mais curto |
| Decoração | pílulas, selos, detalhes de fundo, divisores | só fade, sem movimento, ou nada |
| Estático | todo o resto, inclusive contêiner cujo conteúdo anima | não anima |

Se mais de um elemento quer ser líder, o problema é de hierarquia e movimento não resolve. A maioria dos grupos encolhe nesta etapa: painel lateral com oito itens vira um movimento só.

**Passo 2, relação de cada par:**

```
Os dois pertencem ao mesmo objeto visual ou ao mesmo momento?
├── Sim: JUNTOS. Mesmo início, mesma família de tempo.
└── Não: a ordem carrega significado (leitura, causa e efeito, um chega antes)?
         ├── Não: JUNTOS. Ordem sem significado é só atraso.
         └── Sim: mostrar os dois ao mesmo tempo ficaria quebrado (sobreposição, atravessar, duas vistas ricas brigando)?
                   ├── Sim: SEQUÊNCIA. O segundo começa quando o primeiro termina, ou um pouco antes.
                   └── Não: SOBREPOSIÇÃO (stagger): o segundo começa com o primeiro ainda se movendo.
```

Quinta opção que não é tempo: **carregar.** Quando não dá para controlar o filho (layout compartilhado, `layoutId`), anime o pai e deixe os filhos irem junto.

- **Quem sai deixa de ocupar espaço na hora.** Tire do fluxo no instante da remoção (`position: absolute` na posição atual, ou `AnimatePresence mode="popLayout"`), para os vizinhos fecharem o vão enquanto ele some. Sem isso há uma pausa entre as duas animações suaves e a interação parece lenta.
- **Troca de vista no mesmo contêiner é crossfade:** a antiga sai enquanto a nova entra (`popLayout`, não o `sync` padrão, que mantém as duas empilhadas até a saída acabar).
- **Subanimações do mesmo componente compartilham família de tempo.** Drawer que abre em 500ms e redimensiona em 200ms parece dois objetos. Mesma duração e mesma família de curva (corpo `ease-in-out` dentro de contêiner `ease-out` destoa); configure uma vez com `MotionConfig` ou variável CSS.
- **Stagger de produto:** 30 a 80ms entre itens, total abaixo de ~300ms; em lista longa escalone só os primeiros e o resto chega com o último. Marketing e primeira execução têm mais espaço: 100 a 150ms em entradas de 0,5 a 0,6s leem como onda. Ordem por importância, não por DOM; título e primeiro parágrafo que leem como um bloco entram no mesmo passo. Direção segue a leitura (de cima para baixo) ou a causa (para fora do ponto de interação).
- **Varie o tratamento, não só o atraso:** líder desliza mais, apoio menos, decoração só aparece. Atrasos que diminuem ao longo do grupo parecem orgânicos.
- **Sequência só quando a sobreposição ficaria errada:** duas vistas ricas num contêiner que muda nas duas dimensões (a velha sai antes de a nova começar), algo que atravessaria outro (mostre a frente do contêiner só quando os itens quase pousaram), desenho com causa e efeito (o quadrado do checkbox desenha e só então o visto; o segundo começa pouco antes do primeiro acabar e ambos com `forwards`).

**Passo 3, sincronize o secundário no momento que importa.** Cada animação de apoio se prende a um instante do líder (início, impacto, assentamento), não a um atraso que "parece certo". No par hover e clique, o fundo pulsa no clique, junto do aperto. Linhas de movimento ao redor de um ícone terminam quando a forma principal termina (rajada curta nos últimos ~20% da linha do tempo, `times: [0.7, 0.9]`, a mais importante primeiro e as outras ~40ms atrás). Ação repetida pula a preparação.

**Passo 4, adapte o tempo ao que mudou.** Contêiner que redimensiona: duração pela distância, com limites (`clamp(0.15s, Δaltura / 500, 0.27s)`); salto pequeno com o mesmo fade pisca. Elementos menores precisam de mais bounce para parecerem vivos. Com poucos estados, valores fixos por transição ganham de fórmula esperta.

**Passo 5, direção e saída.** Avançar move o conteúdo para a esquerda (o novo entra pela direita), voltar para a direita; se os dois deslizam igual, o movimento contradiz a ação. Saída lê o estado quando começa (passe a direção por `custom` no `AnimatePresence` e no filho). Saídas são simultâneas, mais curtas e mais simples, sem stagger reverso, e espelham a entrada (o que entrou pela direita sai pela direita).

**Interrupção.** Re-disparar no meio (sair do hover na metade, clicar Próximo duas vezes rápido, trocar de menu com o primeiro ainda abrindo) para as animações em curso antes de iniciar novas, nunca empilha. Para encadear, espere a conclusão (`await Promise.all(...)`). Troca rápida de vista pode deixar dois filhos montados: `key` estável e único.

**Laços de atenção** (mão que toca de vez em quando, ícone que balança): esperam ~2,5s antes da primeira vez, repetem raramente (`repeatDelay` ~6s), param durante a interação e só retomam depois do reset.

**Movimento reduzido:** colapse a coreografia (sem atraso e sem movimento, mantenha opacidade, grupo aparece junto); se a sequência é a explicação, pule entre os quadros em vez de animar.

**Receita CSS (entrada única, atrasos não uniformes):**

```css
.item { opacity: 0; transform: translateY(8px); animation: enter 300ms var(--ease-out) both; animation-delay: var(--delay); }
.item:nth-child(1) { --delay: 0ms; }
.item:nth-child(2) { --delay: 50ms; }
.item:nth-child(3) { --delay: 90ms; }   /* o intervalo encolhe: onda, não fila */
.item:nth-child(4) { --delay: 120ms; }
@keyframes enter { to { opacity: 1; transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) { .item { animation: fade 200ms ease both; transform: none; } }
```

`both` evita o clarão do estado final antes de o atraso acabar. Ferramenta mais leve que atende: CSS para entrada única; Motion declarativo (`delayChildren: stagger(...)`, que aceita `from` e `ease` e dá atraso não uniforme de graça) para grupos que entram e saem com estado React; `useAnimate` só quando vários elementos se coordenam em vários eventos e é preciso esperar conclusão (mais poderoso e muito mais difícil de manter).

**Fluxo e entrega.** Inventarie (arquivo:linha), dê papéis, escolha a relação de cada par, escreva a linha do tempo antes de codar, implemente, grave e passe quadro a quadro, teste as interrupções, e imagine o uso de número 50 no dia: se pularia, corte. Entregue uma tabela por elemento em ordem de início (Elemento, Papel, Início, Duração, Movimento, Relação), a lista do que deliberadamente não se move (até 5, com motivo) e o que só dá para julgar vendo (se o stagger lê como onda, se o crossfade lê como um objeto).

## Gestos: arrastar, deslizar, sheet

Gesto é manipulação direta: com o dedo apoiado, a UI é o dedo; ao soltar, a física assume. Misturar as duas fases é a causa número 1 de gesto que parece errado.

**Construir ou usar pronto?** Drawer certo exige arrasto com inércia, opacidade do overlay ligada ao progresso, dispensa por velocidade, prisão de foco e Esc para fechar: semanas de caso de borda. Para bottom sheet e drawer use Base UI Drawer (`@base-ui/react/drawer`: dispensa por deslize, pontos de encaixe, prisão de foco); se o projeto já tem outro (Vaul), mantenha. Construa só quando nenhuma biblioteca cobre (cartão deslizável sob medida, arrasto único).

**Fase de rastreio (ponteiro apoiado):** posição mapeia 1:1 para o ponteiro. Sem easing, sem duração, sem mola: com mola o elemento arrasta atrás do dedo, "como na calda".

- Dirija a posição com `useMotionValue` ou escrita direta de `transform`; escreva `transform` no próprio elemento (a variável CSS no pai recalcula todos os descendentes: o bug que travava o Vaul).
- Sem estado React por evento de movimento.
- Borda com borracha: passar do limite move uma fração da distância (`dragElastic` ~0,2), não para seco.

**Fase de soltar:**

- Arrasto livre termina com mola semeada com a velocidade do dedo; duração fixa faz todo flick pousar igual, e parece falso. Se a API quer velocidade relativa, normalize: `velocidadeRelativa = velocidadeDoGesto / (alvo − atual)`. O Motion aceita px/s absoluto em `velocity`.
- **Projete o ponto de repouso** em vez de encaixar no mais próximo do ponto de soltura: `projeção = (v / 1000) * d / (1 − d)` com `d ≈ 0.998` (0.99 para mais seco), e encaixe no ponto mais próximo da projeção.
- Dispensa por distância (~40 a 50% do curso) OU velocidade (acima de ~0,11 px/ms; no Motion, `info.velocity.y > 500`). Só distância faz o flick parecer ignorado.
- Bounce só no fim de um arrasto, que aplicou força; fechar por botão tem **zero** bounce. Faixa 0.1 a 0.3, e menor o elemento, mais bounce para ler igual.
- Voltar (não passou do limite) é rápido; voltar lento parece a UI discordando da pessoa em câmera lenta.
- Mola estranha costuma se resolver aumentando `damping`; gesto que engasga é problema de performance.

```jsx
const y = useMotionValue(0);
<motion.div
  drag="y" style={{ y }} dragConstraints={{ top: 0 }} dragElastic={0.2} dragMomentum={false}
  onDragEnd={(e, info) => {
    if (info.offset.y > threshold || info.velocity.y > 500) dismiss();
    else animate(y, 0, { type: 'spring', duration: 0.5, bounce: 0.2, velocity: info.velocity.y });
  }}
/>
```

`dragMomentum` vem ligado: certo para cartão arremessado, errado para reposicionar. **Valores ligados** (overlay que some, página de trás que escala) derivam do progresso (`useTransform(y, [0, alturaDoDrawer], [1, 0])`), nunca de animação separada: duas animações se separam na primeira interrupção.

**Interruptibilidade é inegociável:** a pessoa pega a sheet no meio do fechamento e a puxa de volta. Mola retomada mantém a velocidade; `@keyframes` não pode ser pego (o toast do Sonner pulava quando o segundo chegava). Nada de keyframe no que o gesto toca.

**Sheet sem mola (CSS):** a curva do Vaul para imitar a sheet do iOS, `cubic-bezier(0.32, 0.72, 0, 1)` em **500ms**: bem íngreme no começo, por isso 500ms ainda parece ágil e assenta com suavidade.

```css
/* drawer pequeno flutuante (não encosta na borda): ~200ms */
.DrawerPopup    { transition: transform 0.2s cubic-bezier(0.165, 0.84, 0.44, 1); }
.DrawerBackdrop { transition: opacity  0.2s cubic-bezier(0.165, 0.84, 0.44, 1); }
.DrawerPopup[data-swiping] { transition: none; }  /* sem transição com o dedo apoiado */
```

O componente precisa ser uma entidade só: se abre em 200ms, mudança de altura e crossfade de conteúdo ficam na mesma família. Marque filhos interativos com `data-base-ui-swipe-ignore` (no Vaul, `data-vaul-no-drag`); em widget que rola num eixo (fileira de chips), use `x` para o arrasto vertical ainda mover o drawer.

**Consistência espacial:** dispensa na direção em que entrou (toast sobe de baixo, desliza para baixo para sair). **Segurar é assimétrico:** `linear` durante a espera (a animação visualiza o tempo, e tempo passa linear; outra curva mente sobre quanto falta), `ease-out` rápido ao cancelar.

**Checklist de toque:** teste em celular real pelo IP local (trackpad mente sobre toque, e monitor de 60Hz esconde aspereza de opacidade que um celular de 120Hz mostra); alvo de 44x44px (cresça com `::before` invisível, não o layout); `touch-action` no eixo do arrasto; hover atrás de `@media (hover: hover) and (pointer: fine)`. Movimento reduzido: o rastreio fica (a pessoa produz o movimento); saem inércia, bounce e decoração em volta; ao soltar, assente com mudança curta de opacidade ou posição.

---

# Estabilidade de layout e dado extremo

> Adaptado de emilkowalski/skills (MIT, (c) 2026 Emil Kowalski).

## Estabilidade de layout (CLS)

Layout que pula é o bug que ninguém vê: a máquina do dev tem cache quente, rede rápida, fonte instalada e dado em 40ms. A pessoa no trem vê a página se montar em quatro pulos e toca no botão errado no terceiro. Seja essa pessoa.

**Regras duras**

1. Lento, frio e dois tamanhos, sempre: rede "Slow 4G" ou pior, cache desligado, 390px e 1440px.
2. **Conserte a causa, não o sintoma.** Todo conserto torna o layout final conhecido antes de o conteúdo chegar: espaço reservado, dimensões explícitas, fonte reserva com métricas ajustadas, dígito de largura fixa, esqueleto do mesmo tamanho. Nunca esconda, faça fade ou atrase conteúdo para mascarar o pulo: fade em conteúdo que se move é um pulo mais lento.
3. Movimento esperado não é pulo: o que mexe porque a pessoa pediu, no instante em que pediu (abrir acordeão, expandir linha), é a interface respondendo. É pulo quando nada que ela fez explica (dado chegando, troca de fonte, banner aparecendo, resposta que cai um segundo depois do clique).
4. Meça e depois olhe: a Layout Instability API não vê `transform`, iframe de outra origem, elemento que cresce sem mover nada, nem o que está fora da tela. Texto que muda de largura sem empurrar ninguém é o furo mais comum.
5. Antes e depois com a mesma throttling, em vídeo ou quadros.

Medição mínima em Playwright (sem script externo):

```js
await page.addInitScript(() => {
  window.__shifts = [];
  new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) window.__shifts.push({ v: e.value, t: e.startTime, n: e.sources.map((s) => s.node && s.node.nodeName) }); })).observe({ type: 'layout-shift', buffered: true });
});
```

**Causas e conserto** (procure a causa, que costuma estar acima ou ao lado do que se mexeu):

| Você vê | Causa | Conserto |
|---|---|---|
| Texto refluí no começo do carregamento, em todas as páginas | fonte web entra sobre reserva com métricas diferentes | `@font-face` de reserva com `size-adjust`, `ascent-override`, `descent-override`, `line-gap-override` gerados da fonte real (`next/font` faz; `fontaine` e Capsize fora dele); nunca chute os números |
| Título pula e corpo não | fonte de display chega depois ou sem preload | `<link rel="preload" as="font" type="font/woff2" crossorigin>` das 1 ou 2 fontes da primeira dobra |
| Negrito pula separado | só o peso regular em preload | fonte variável ou preload dos pesos usados |
| Ícone vira letra ou quadrado e depois aparece | fonte de ícone | SVG inline com `width` e `height` |
| Conteúdo desce quando a imagem carrega | `<img>` sem `width` e `height` | atributos com o tamanho intrínseco mais `height: auto; max-width: 100%` |
| Imagem de CMS ou upload | dimensão desconhecida | guarde largura e altura no upload e renderize |
| Avatar de 0x0 para 32x32 | tamanho só na imagem carregada | dimensione o contêiner; o fallback (iniciais) ocupa a mesma caixa |
| Vídeo, iframe, embed crescem em passos | tamanho padrão de elemento substituído | `aspect-ratio: 16 / 9; width: 100%` ou `min-height` típico no wrapper |
| SVG enorme e depois encolhe | SVG inline sem `width`/`height` | atributos em todo SVG inline |
| Bloco aparece no meio e empurra tudo | seção condicional só renderiza depois do dado | reserve o espaço, ponha onde não empurra (fim da página, overlay) ou renderize no servidor |
| Lista é um spinner pequeno e depois alta | estado de carregamento menor que o conteúdo | esqueleto do tamanho do conteúdo |
| Filtrar ou paginar colapsa a lista | dado apagado no refetch | mantenha o dado anterior (`keepPreviousData`) com indicador discreto |
| Colunas de tabela se reacomodam | layout automático recalcula | `table-layout: fixed`, larguras explícitas, `tabular-nums` |
| Linhas crescem quando o dado substitui o esqueleto | barra do esqueleto no tamanho da fonte e não do `line-height` | barra dentro de caixa com o `line-height` inteiro |
| Esqueleto com 3 linhas, dado com 10 | contagem fixa | contagem pelo tamanho da página ou da última visita; renderize o componente real em estado de carregamento (`<Row loading />`) |
| Número ao lado treme (timer, preço, contador) | dígitos proporcionais | `tabular-nums` |
| Contagem de 9 para 10 empurra vizinho | string cresce | `min-width` em `ch` pelo máximo realista ou posição onde crescer não empurra |
| Botão muda de largura com o rótulo (Salvar, Salvando…, Copiar, Copiado!) | largura vem do rótulo atual | empilhe todos os rótulos na mesma célula de grid e esconda os inativos com `visibility: hidden` |
| Texto pula ao ficar negrito no hover | negrito é mais largo | cópia invisível em negrito reservando a largura (`::after { content: attr(data-text); font-weight: 600; visibility: hidden; height: 0; overflow: hidden; display: block }`) |
| Card ou aba mexe 1 a 2px no hover | borda só nesse estado | borda transparente em todos os estados, ou `box-shadow`/`outline` |
| Botão de enviar desce quando aparece erro | mensagem entra no fluxo | reserve uma linha por campo ou mostre onde não empurra |
| Rótulo "Salvo" ao lado do botão o empurra | status inserido no fluxo | reserve o espaço ou use tooltip/toast |
| Toast empurra a página | toast no fluxo | toast sempre overlay fixo |
| Página desloca ~15px quando o dado chega | apareceu a barra de rolagem | `scrollbar-gutter: stable` em `html` |
| Página desloca ao abrir diálogo | trava de scroll remove a barra | `scrollbar-gutter: stable` ou `padding-right` igual à barra (header fixo também) |
| Banner de cookie ou de nova versão empurra | inserido no fluxo depois do load | renderize no servidor desde a primeira pintura ou overlay fixo |
| Seção em tela cheia redimensiona ao rolar no celular | `dvh` acompanha a barra do navegador | `svh` para layout; `dvh` só para overlay de tela cheia |
| Base do herói some atrás da barra | `100vh` é o viewport grande | `svh` |
| Conteúdo desloca pela largura da barra | `100vw` inclui a barra | `width: 100%` |
| Cabeçalho mostra "Entrar" e vira avatar | sessão lida só no cliente | leia no servidor ou reserve o tamanho do estado logado |
| Sidebar abre e depois fecha | estado em `localStorage` | cookie lido no servidor |
| Troca de ícone ou logo por tema depois do load | tema resolvido no cliente | script inline bloqueante no `<head>` que põe `data-theme` antes da pintura |
| Layout mobile e depois desktop | `useMediaQuery` com padrão no servidor | media query de CSS para layout; JS só para comportamento |
| Componente some e depois aparece | `if (!mounted) return null` | renderize a versão segura do servidor no mesmo tamanho |
| Data ou número muda de comprimento após hidratar | locale ou fuso diferente | passe locale e fuso ao servidor ou reserve largura |
| Conteúdo que você lê se move quando algo carrega acima | itens inseridos acima da viewport | `overflow-anchor: auto` (confira Safari); melhor: pílula "3 novos posts" e inserir no clique; no chat, some a diferença de `scrollHeight` ao `scrollTop` |
| Âncora `#secao` cai no lugar errado | conteúdo acima carregou depois | reserve espaço acima e `scroll-margin-top` para header fixo |
| Anúncio, widget de chat, consentimento empurram | injetados no fluxo | `min-height` do tamanho mais comum, nunca colapsar slot vazio; widgets em overlay fixo |
| Vizinhos mexem durante uma animação | animou `height`, `width`, `top`, `margin`, `padding` | `transform` e `opacity` (acordeão é movimento esperado) |
| Header muda de altura ao ficar sticky | encolhe ou cresce no scroll | altura em fluxo constante; escale o conteúdo com `transform` |

Teste com barras de rolagem sempre visíveis (macOS: Aparência, Mostrar barras de rolagem, Sempre): a barra de sobreposição esconde essa classe de bug de você, não dos usuários de Windows. Depois do load, teste também: enviar formulário com erro, botões que trocam rótulo, contadores, timers e horários relativos atualizando, hover em links e abas, abrir diálogos e menus, fim de lista infinita, toast, banner e aviso de versão.

## Dado extremo (break-ui)

Dado de demonstração é escolhido, quase sempre sem perceber, para o design ficar bonito: nomes que cabem numa linha, contagens sem separador, todo campo opcional preenchido. Desfaça essa escolha campo a campo. Você é o usuário mais chato que o componente vai conhecer: Aleksandra Wiśniewska-Kowalczyk, e-mail `bartholomew.fitzgerald@northwind-industries-holdings.example.com`, estagiário "Jo", workspace com 1.284 membros. Nada disso é forçado.

**Regras:** (1) valor de pior caso é realista ou o limite do schema, do banco ou da API; "aaaa…" ou 5.000 caracteres só fazem o designer dizer "isso nunca acontece". Sem limite achado, isso é um achado: diga "sem limite" e teste algo longo mas crível. (2) Mude o dado, não o componente: entra pelo mesmo limite do dado de demo (fixture, mock, props). (3) Um conjunto de dados atinge muitas linhas do catálogo ao mesmo tempo, espalhado pelas primeiras linhas da lista. (4) Alternância "Demo / Pior caso" é só de desenvolvimento (parâmetro `?data=worst` ou rota de protótipo), nunca vai para produção. (5) Reporte antes de consertar: algumas quebras são decisão de design. (6) Cubra o que não é um conjunto: vazio, um item (e toda contagem em 1) e muitos (1.000+ linhas sem paginação, que também é problema de performance).

**Mapeie a superfície:** liste cada valor renderizado (campo, fonte, tipo, limite, opcional?), inclusive contagem em cabeçalho, timestamp relativo, selo, rótulo de botão vindo de dado, tooltip, avatar e o próprio comprimento da lista. Limites estão no schema (Zod, Yup, Valibot), migração, tipos da API e `maxLength`; onde front e back discordam, algo maior vai aparecer por importação ou API.

**Ambiente:** largura real do contêiner (lista de sidebar não é página inteira), 320px, o maior layout suportado, zoom 200%, escuro, RTL (`dir="rtl"` num wrapper), toque (ação que só aparece no hover fica inalcançável).

**Valores que quebram** (use `example.com`, `.org` ou `.test` em e-mails e URLs):

| Tipo | Valores | Quebra |
|---|---|---|
| Nomes | `Aleksandra Wiśniewska-Kowalczyk`, `Christopher Alexander Montgomery III`, `Jo`, `J`, `Đặng Thị Ngọc Hân`, `王秀英`, `نور الهدى عبد الرحمن`, `María José de la Cruz y Fernández`, `🦊 Fox`, `👩🏽‍💻 Priya`, `  Sam   Lee `, nome ausente | quebra de linha, iniciais erradas (`CI`, `�`), diacrítico cortado por `line-height` com `overflow: hidden`, RTL, emoji partido por `.charAt(0)`, fallback inexistente |
| E-mail, URL, id | e-mail de 60+ caracteres sem espaço, `a@b.test`, `first.last+billing@example.com`, URL longa com query, UUID, `Q3 Board Deck FINAL (revised) v12 [approved].pdf`, `IMG_20250914_183022_HDR_edited_edited.HEIC` | string sem ponto de quebra empurra os irmãos; truncar no fim esconde versão e extensão |
| Rótulos | título de cargo longo, selo "Convite expirou há 12 dias", `Benachrichtigungseinstellungen`, rótulo francês ~30% maior, 12 tags num item, tag de 40+ caracteres, `Untitled`, vazio, `<script>`, `&amp;`, `**bold**`, quebra de linha em campo de uma linha, descrição de 2.000 caracteres | selo quebra, tag mais larga que o contêiner, escape, altura da linha dobra |
| Números | `0`, `1`, `1284`, `1000000`, `12345678.9` como moeda, `-42.5`, `0.1 + 0.2`, `142%`, `null`/`undefined`/`NaN`, valor ao vivo `99` para `100` | "1 members", separador ausente, `0.30000000000000004` cru, barra de progresso fora do limite, largura pula sem `tabular-nums` |
| Coleções | 0 itens, 1 item, exatamente o tamanho da página e +1, 1.000+ sem paginar, item 10x maior que os outros, nomes idênticos | estado vazio, grid com 1 card, "Mostrando 40 de 40", performance, masonry esticando |
| Tempo | agora ("0 segundos atrás"), 12 dias, 11 meses, 3 anos, data futura, `1970-01-01`, `2025-12-31T23:30:00-08:00`, duração de 1.284 horas | limiares do relativo, dia diferente em UTC, duração que nunca vira dias; use `Intl.RelativeTimeFormat` e `Intl.DateTimeFormat` |
| Mídia | avatar que dá 404, sem avatar, panorama 4000x200, imagem alta 200x4000, logo PNG transparente no escuro, imagem lenta | ícone de imagem quebrada, distorção sem `object-fit: cover`, invisível no fundo, pulo sem dimensão |
| Estados | carregando, erro de API, dado parcial, todos os status de uma vez, sem permissão, o usuário atual na lista | esqueleto fora de medida, `TypeError` cru na tela, linhas desalinhadas |

**Sintomas e conserto:**

| Você vê | Causa | Conserto |
|---|---|---|
| Avatar ou ícone vira oval | filho de flex encolhendo | `flex-shrink: 0` |
| Texto estoura a caixa em vez de quebrar ou truncar | filho de flex ou grid com `min-width: auto` | `min-width: 0` na coluna de texto (`minmax(0, 1fr)` no grid) |
| E-mail ou URL passa da borda | sem ponto de quebra | `overflow-wrap: anywhere` |
| Ação à direita (menu "•••") some | o meio tomou o espaço | `min-width: 0` no meio, `flex-shrink: 0` na ação |
| Selo quebra em duas linhas | selo pode encolher | `white-space: nowrap; flex-shrink: 0` e decida quem cede |
| Avatar à deriva ao lado de nome de 3 linhas | `align-items: center` com alturas variáveis | alinhe ao topo quando o texto pode quebrar |
| Última linha cortada no meio de um glifo | contêiner de altura fixa sem fade ou rolagem | barra visível ou máscara de fade |
| Palavra quebrada no meio de um título | `word-break: break-all` | `overflow-wrap: anywhere` |
| Iniciais erradas | `.split(' ')[0][0]` | grafemas com `Intl.Segmenter`, primeira e última palavra ignorando sufixos (Jr, Sr, II, III), ícone de fallback |
| Traço ou linha vazia onde faltava o cargo | placeholder de campo ausente | omita a linha ou reserve a altura de propósito |
| "1 members", "0 member" | plural fixo | `Intl.PluralRules` |
| `1284`, `NaN`, `undefined` | número cru | `Intl.NumberFormat` com o locale; proteja nulo |
| Botão com rótulo traduzido estoura | largura fixa | largura do conteúdo com `min-width` |
| Ícone de imagem quebrada | sem `onError` | iniciais; `object-fit: cover` |
| Texto truncado sem como ler | só `text-overflow: ellipsis` | `title` ou tooltip e o valor completo em outro lugar |
| Rolar 1.000 linhas engasga | tudo renderizado | virtualize ou pagine |
| `<b>`, `&amp;`, `**texto**` literais | camada de escape errada | escape uma vez, na renderização; nunca `dangerouslySetInnerHTML` com dado de usuário |

**Truncar, quebrar ou limitar linhas?** Decida por campo. **Quebrar:** o que a pessoa precisa ler inteiro para identificar (nome, título em detalhe); duas linhas ok, quatro é coluna estreita demais. **Truncar no fim:** metadado secundário em que o começo carrega o sentido (cargo, descrição, prévia), sempre com jeito de ver o valor inteiro. **Truncar no meio:** quando os itens diferem no fim (arquivos, e-mails de mesmo domínio longo, caminhos, hashes). **Limitar linhas** (`-webkit-line-clamp: 2` com `display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden`, Tailwind `line-clamp-2`): prévia multilinha em cartão, para alturas previsíveis. **Nunca truncar** número, valor, data ou o que a pessoa compara.

**Relatório:** tabela por quebra, pior primeiro (Gravidade: *Quebrou* conteúdo ilegível ou ação inalcançável, *Feio* legível mas visivelmente errado, *Frágil* ok hoje e a um passo realista de quebrar), com campo, valor do pior caso, o que acontece e conserto com `arquivo:linha`. Depois "Decisões para você" (truncar ou quebrar, o que mostrar em campo vazio, paginar ou virtualizar) e "O que aguentou". Mantenha a fixture de pior caso depois do conserto: é o teste de regressão do próximo que mexer no componente.

---

# Mobile nativo

> Adaptado de emilkowalski/skills (MIT, (c) 2026 Emil Kowalski).

O que separa "um site no navegador" de algo instalado são poucas linhas de CSS e meta tag na camada da plataforma (viewport, toque, rolagem, área segura, chrome do navegador). A maior parte do "o app está travado no celular" não é animação: é atraso de toque de 300ms, flash cinza no toque ou hover que não solta. Nada disso reproduz na emulação do Chrome.

**Regras:** cada conserto vem com o porquê (aplique onde o porquê vale: `user-select: none` em botão é certo, no texto do corpo é defeito); media query em vez de farejar dispositivo (`(hover: hover)`, `env()`, `dvh`, nunca user agent nem largura para adivinhar toque); toque e mouse não são exclusivos (iPad com trackpad, notebook com tela de toque); **nunca desabilite zoom** (`user-scalable=no`, `maximum-scale=1` são falha de acessibilidade, conserte o tamanho da fonte do input); teste em hardware antes de dar por pronto.

| Sintoma | Conserto |
|---|---|
| Hover preso depois do toque | envolva em `@media (hover: hover) and (pointer: fine)` (no Tailwind v4 o `hover:` já compila para `(hover: hover)`; no v3, `future.hoverOnlyWhenSupported`) |
| Flash cinza ou azul no toque | `-webkit-tap-highlight-color: transparent` no `html`, e dê `:active` a todo tocável (você tirou o único feedback do navegador) |
| Altura errada | `100dvh` em casca de app e drawer; `100svh` em herói e primeira tela (`dvh` em conteúdo de marketing causa pulo ao rolar); `lvh` quase nunca |
| Página dá zoom no input | fonte do input com no mínimo 16px (`@media (pointer: coarse)` se o desktop pede menor); ainda: `inputmode="numeric"` ou `"decimal"`, `type="email"` e `"tel"`, `autocapitalize="none"`, `autocorrect="off"` em usuário e código, `enterkeyhint="send"`, `"search"` ou `"done"` |
| Toque com atraso | `touch-action: manipulation` em `button, a, [role="button"]`, e feedback no `pointerdown` (nunca só no `click`), `:active` com `scale(0.97)` em 100 a 160ms `ease-out` |
| Pull-to-refresh sequestra a rolagem | `overscroll-behavior: none` em `html, body`; `contain` nos roláveis internos (sheet, chat, sidebar). Nunca `touchmove` com `preventDefault()` |
| Conteúdo para no notch | `viewport-fit=cover` na meta viewport e `env(safe-area-inset-top)`, `-bottom` no header, barra inferior e sheet (`calc(1rem + env(safe-area-inset-bottom))`); sem a meta, o `env()` vale `0px`; dê fallback `env(safe-area-inset-bottom, 0px)` |
| Toque longo seleciona o texto do botão | `user-select: none; -webkit-user-select: none; -webkit-touch-callout: none` em botão, aba, chip e alça de arrasto; nunca no `body` (endereço, mensagem de erro e número de pedido se copiam) |
| Carrossel rola na vertical | `touch-action: pan-y` em carrossel horizontal; `none` só em elemento que de fato trata todos os eixos (slider, sheet arrastável); `pan-x` na alça de sheet vertical. Rolagem nativa: `scroll-snap-type: x mandatory` e `scroll-snap-align: start` |
| Cor da barra de status não bate | `theme-color` por esquema (`media="(prefers-color-scheme: light)"` e `dark`), com a cor do topo da página e não da marca, mais `color-scheme`; PWA: `theme_color` e `background_color` do manifest |
| Certo no Chrome, errado no celular | hardware real: celular por USB, servidor em `0.0.0.0` pelo IP da rede, Safari Web Inspector ou `chrome://inspect`; aparelho de alguns anos, com teclado aberto, em paisagem, e instalado como PWA se for alvo |

**Base de partida** para app mobile:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content" />
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#ffffff" />
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0a0a0a" />
```

```css
html { -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; overscroll-behavior: none; }
input, textarea, select { font-size: 16px; }
button, a, [role="button"] { touch-action: manipulation; }
button, [role="button"] { user-select: none; -webkit-user-select: none; }
@media (hover: hover) and (pointer: fine) { /* todo :hover mora aqui */ }
```

`interactive-widget=resizes-content` faz o teclado de software encolher o viewport de layout no Chrome Android, e o `100dvh` e o input fixo embaixo reagem. Tire `overscroll-behavior: none` do `html` se o app é um documento rolável em que puxar para atualizar é bem-vindo.

**Nunca entregue:** `user-scalable=no` ou `maximum-scale=1`; `:hover` sem media query; `100vh` em casca de app ou UI presa embaixo; `100dvh` em herói de marketing; feedback só no `click`; `touchmove` com `preventDefault()` para segurar overscroll; `user-select: none` no `body`; `touch-action: none` em algo que a pessoa precisa rolar além; `env(safe-area-inset-*)` sem `viewport-fit=cover`; um só `theme-color` para os dois esquemas; farejar user agent para detectar toque; declarar "resolvido" pela emulação. Entrega curta: o que estava errado (sintoma e porquê), o que mudou (arquivo e declaração) e o que só um celular confirma.

---

# Aprendizado de gosto

> Adaptado de emilkowalski/skills (MIT, (c) 2026 Emil Kowalski).

Toda correção do usuário é gosto que o agente não tinha. Se ninguém escreve, a próxima sessão repete o erro. Este fluxo faz UMA coisa: escrever regras. Não muda código de componente e não cria regra que o usuário não expressou.

**Regras duras:** (1) só o gosto do usuário: toda regra vem de algo que ele disse, editou ou confirmou; "boa prática" é o gosto do agente, justo o que ele corrigia. (2) Nunca invente o porquê: sem motivo dado, proponha um marcado *inferido* e confirme antes de gravar; porquê errado é pior que nenhum. (3) Proponha e pare: grave só o que for aprovado. (4) Um check vence uma frase: se a violação se acha por busca em código (valor banido, hex cru em vez de token, propriedade proibida), proponha lint, restrição de token ou teste, mais uma linha de regra com o porquê. (5) Escreva para um agente que não estava lá: sem "como falamos"; nomeie a classe do componente, o valor, o token, o arquivo.

**Fase 1, colete.** Leia a conversa desde o primeiro turno (e transcrições de sessões anteriores se o usuário as indicar). Cinco sinais, e os explícitos são a minoria:

| Sinal | Exemplo | O que diz |
|---|---|---|
| Correção explícita | "não, sombra translúcida, não borda" | a regra, às vezes com o porquê |
| Edição silenciosa | trocou `duration: 400` por `200` num arquivo que você escreveu | seu padrão estava errado e o valor dele é a regra |
| Empurrão repetido | "menor." "ainda grande." "ok" | registre onde ele pousou, não os passos |
| Reversão ou rejeição | "desfaz", escolher a variante B, apagar o que você pôs | o que não fazer; o porquê quase sempre falta |
| Escolha não óbvia confirmada | "sim, deixa o ícone fora do botão" | só se um agente novo plausivelmente faria diferente |

Ignore o que não é gosto: bug funcional, conteúdo de uma tela ("o título é Preços"), correção de entendimento da tarefa. Para cada item, guarde a fala exata ou o diff, o que você fez, o que ele queria e o motivo, se houve.

**Fase 2, filtre.** Um agente novo, construindo OUTRO componente neste repositório, cometeria o mesmo erro? Não (pontual: cor desta campanha) = pule. Sim: já existe regra (DESIGN.md, CLAUDE.md ou AGENTS.md, skill do projeto)? Se diz o mesmo, a regra falhou: reescreva mais estrita (número, token, "nunca") em vez de duplicar. Se contradiz, é conflito: mostre as duas e o usuário escolhe. Se não existe: dá para checar por código? Candidato a check. O usuário disse que vale em todo lugar? Pergunte onde ficam as regras globais; senão é regra de projeto.

**Fase 3, generalize e ache o porquê.** Escolha o nível mais estreito que teria evitado o erro no próximo componente diferente: instância ("o card de preços leva sombra") é estreita demais; **classe** ("superfícies elevadas, como cards, popovers e menus, se separam do fundo com `shadow-raised`, nunca com borda sólida") é o alvo; universal ("nunca use bordas") é largo demais e quebra input, divisor e tabela. A mesma correção em dois ou mais componentes diferentes é evidência da classe. Escreva estrito: valores e tokens do código, "sempre" ou "nunca", sem "prefira" (use mais suave só se o usuário falou como preferência). Autoteste: leia só a regra e o porquê e imagine a tarefa original; se ainda dá para produzir a versão errada, falta o valor, o token ou a exceção.

**Fase 4, destino.** Check candidato: lint, restrição de token ou teste, mais linha no DESIGN.md. Senão: `DESIGN.md` na raiz, na seção do assunto (Superfícies, Cor, Tipografia, Espaçamento e layout, Movimento, Interação, Texto); se a seção passa de ~40 linhas e só interessa a parte das tarefas (movimento não importa num formulário de configurações), mova-a para uma skill do projeto e deixe um ponteiro de uma linha. Crie o arquivo ou a seção se faltar. **Garanta que será lido:** se nem `CLAUDE.md` nem `AGENTS.md` apontam para o `DESIGN.md`, proponha a linha "Antes de criar ou mudar UI, leia o DESIGN.md". Formato (a skill `design-md` define o resto do arquivo):

```md
## Superfícies

- **Superfícies elevadas (cards, popovers, menus) usam `shadow-raised`, nunca borda sólida.**
  Porquê: borda sólida deixa a superfície chata e pesada; sombra semitransparente separa do fundo e se adapta aos dois temas.
  <!-- 2026-11-12: "não, sombra translúcida, não borda" -->
```

O comentário guarda a data e a fala do usuário: quando uma correção futura conflitar, mostra qual regra é mais nova e o que ele disse de fato.

**Fase 5, relatório e parada.** Tabela "Regras a gravar" (#, Você disse, Regra, Porquê, Onde), "Precisa da sua resposta" (cada porquê *inferido*, cada nível ambíguo, cada pergunta global ou de projeto, com a sua recomendação), "Conflitos", "Transformar em check" (implementação exata e o que flagraria hoje) e "Pulados" (uma linha cada, para o usuário poder desfazer). Feche com: "Diga `gravar tudo` ou `gravar 1, 3`, e responda às perguntas acima." Se a sessão não teve correção de gosto, diga em uma linha: é um bom resultado. **Fase 6:** grave só o aprovado e mostre o diff; um check novo roda no código inteiro, e se flagra código existente reporte a contagem e pergunte se vira aviso ou conserto (nunca conserte sem perguntar). Variante `podar`: leia o `DESIGN.md` e proponha fusão de duplicadas, conserto de contradições e regras vagas mais estritas, com a mesma regra de propor e parar.

> Gerado pelo Izanagi AI: cópia fiel de `skills/design/references.md` (fonte da verdade).
