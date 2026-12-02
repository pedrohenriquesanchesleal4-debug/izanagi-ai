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

> Gerado pelo Izanagi AI: cópia fiel de `skills/signature-experience/references.md` (fonte da verdade).
