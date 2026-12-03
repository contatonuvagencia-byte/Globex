---
name: nuv-identidade-visual
description: Guia completo de identidade visual da Agência NUV (@nuv.social, Isabela) — paleta, tipografia, grid, elementos gráficos, fotografia, tipos de slide, formatos (feed, carrossel, stories, capas de Reels, destaques), mockups, regras de faça/não faça, exemplos aprovados e o passo a passo técnico de produção (HTML + Playwright → JPEG pro Instagram). Use SEMPRE que for criar ou revisar qualquer peça visual da NUV — post, carrossel, story, capa de Reels, capa de destaque, apresentação, proposta, site ou material de marca — ou quando a Isabela pedir "no padrão da NUV", "com a identidade da NUV", "igual aos outros posts". Para tom de voz, textos e posicionamento, combine com a skill de marca da NUV (skill-marca-nuv).
---

# Identidade visual da NUV

A NUV é a agência de redes sociais, sites e identidade visual da Isabela. Fala com **donos de negócio**, de forma **direta e atual**. Visualmente: **editorial, minimalista, com muito respiro**. Tipografia forte e minúscula faz o trabalho pesado. A cor é sóbria (azul-marinho, índigo, off-white e bege). As fotos são escuras e quentes.

- **Assinatura:** *Hold the vision. Trust the process.*
- **Site:** agencianuv.com.br
- **Instagram:** @nuv.social
- **Fatos que podem aparecer na arte:** +4 anos de mercado, +40 marcas atendidas, +1 mi de visualizações em um só post. Não invente outros números.

> Exemplos aprovados estão em `exemplos/` (miniaturas 540 px). Abra-os antes de desenhar uma peça nova. O guia visual em PDF fica em `nuv-identidade-visual/` na raiz do repositório.

---

## 1. Princípios (leia antes de tudo)

1. **Um destaque por slide.** Uma ideia, um título, no máximo uma frase de apoio. Se tiver mais texto, divida em mais slides ou leve para a legenda.
2. **Tipografia é a protagonista.** O título é grande, em Inter Tight Black minúsculo, com uma palavra em itálico fino.
3. **Respiro.** Margens de 66 px, muito espaço vazio e nada encostado na borda.
4. **Paleta fechada.** Só as 4 cores da marca. As únicas cores de fora são as que já estão nas fotos e nos prints de clientes.
5. **Feito à mão, com moderação.** No máximo um elemento desenhado por slide: elipse, sublinhado ou seta.
6. **Sem emoji na arte, nem emoji 3D.** Emoji pode aparecer só na legenda, e com parcimônia.
7. **Bonito e bem trabalhado.** A Isabela rejeita layouts "simples demais" ou genéricos (só texto em caixas, listas de problema x solução sem direção de arte). Use fotos, texturas, mockups e composição com camadas.

---

## 2. Paleta de cores

| Nome | HEX | RGB | CMYK (aprox.) | Papel |
|---|---|---|---|---|
| **Azul-marinho** (navy) | `#0A2540` | 10, 37, 64 | 84, 42, 0, 75 | Cor principal. Títulos sobre fundo claro, fundos de bloco, fechamento. |
| **Índigo** | `#313D65` | 49, 61, 101 | 51, 40, 0, 60 | Fundo secundário, números de etapa, detalhes. |
| **Off-white** | `#EFEAE4` | 239, 234, 228 | 0, 2, 5, 6 | Fundo claro padrão e texto sobre fundo escuro. |
| **Bege** | `#CBC5B9` | 203, 197, 185 | 0, 3, 9, 20 | Destaques sobre fundo escuro (elipse, chip, botão), fundo alternativo. |

**Proporção sugerida num carrossel:** cerca de 45% off-white ou foto, 30% azul-marinho, 15% índigo e 10% bege. Alterne o fundo a cada 1 ou 2 slides para dar ritmo.

### Combinações de texto e fundo (contraste WCAG)

| Combinação | Contraste | Uso |
|---|---|---|
| Azul-marinho sobre off-white | **13,0:1** | Padrão para qualquer tamanho. |
| Off-white sobre azul-marinho | **13,0:1** | Padrão para qualquer tamanho. |
| Azul-marinho sobre bege | **9,0:1** | Chip ou botão bege com texto azul-marinho. |
| Off-white sobre índigo | **8,8:1** | Padrão para qualquer tamanho. |
| Bege sobre índigo | **6,2:1** | Texto de apoio, rótulos, elipse. |
| Bege sobre azul-marinho | **9,0:1** | Texto de apoio, números, elipse. |
| Índigo sobre azul-marinho | 1,5:1 | ❌ Nunca use para texto. Só serve para formas decorativas. |
| Bege sobre off-white | 1,4:1 | ❌ Nunca use para texto. Funciona em título gigante decorativo "fantasma" (ex.: "antes" em bege). |

### Tokens prontos

```css
:root { --off: #EFEAE4; --beige: #CBC5B9; --navy: #0A2540; --indigo: #313D65; }
```
```js
const C = { off: '#EFEAE4', beige: '#CBC5B9', navy: '#0A2540', indigo: '#313D65' };
```

---

## 3. Tipografia

| Papel | Fonte | Peso/estilo | Detalhes |
|---|---|---|---|
| **Título** | Inter Tight | Black 900 | Sempre **minúsculo**. `letter-spacing: -.055em`, `word-spacing: .12em`, `line-height: .9`. |
| **Destaque no título** | Inter Tight | Light 300 *itálico* | Uma palavra ou expressão por título. `letter-spacing: -.04em`. |
| **Apoio, lead e corpo** | Comfortaa | 400 (texto) e 700 (negrito) | `line-height: 1.4`. Use o negrito para a parte que importa. |
| **Rótulos, rodapé e "NUV"** | Comfortaa | 400 (rótulos) e 700 ("NUV") | Caixa alta, `font-size: 19–21px`, `letter-spacing: .03em` (o "NUV" leva `.06em`). |
| **Números de etapa** | Inter Tight | Light 300 *itálico* | "01", "02"… Em índigo no fundo claro ou em bege no fundo escuro. |
| **Interface de mockup** | Inter | 400, 600 e 700 | Só dentro de mockups de celular ou navegador. |

Os arquivos `.woff2` estão em `assets/fonts/`. Inter Tight, Comfortaa e Inter são do Google Fonts (licença OFL).

### Escala (feed 1080×1350)

| Elemento | Tamanho |
|---|---|
| Título de capa | 136–230 px. Capa só tipográfica: 230 px. Capa com foto: 136–150 px. |
| Título de miolo | 92–140 px. Use 104–118 px como padrão. Com mais de ~16 caracteres por linha, desça para 92–112 px. |
| Título de fechamento | 128–170 px |
| Lead (frase de apoio) | 30–32 px |
| Texto de apoio | 22–26 px |
| Rótulo, rodapé e "NUV" | 19–21 px |
| Número de etapa | 44–64 px |

**Quebras de linha:** em título grande, quebre as linhas à mão (`<br>` ou uma div por linha com `white-space: nowrap`). Assim a quebra automática não cria viúva nem sobreposição. Depois de renderizar, confira se nenhuma linha passou da margem direita (x = 1014).

### O título-assinatura

Ele é minúsculo e pesado, e uma parte vai em itálico fino. O itálico fica na palavra que carrega a emoção ou a virada. Exemplos reais:
- "saiu do forno *na nuv.*"
- "o algoritmo entrega. o resto é *estratégia.*"
- "como é trabalhar com a *nuv?*"
- "e o site *também.*"
- "nichos diferentes, *o mesmo cuidado.*"

O ponto final faz parte do estilo: títulos afirmativos terminam com ".".

---

## 4. Grid e estrutura fixa

**Feed (1080×1350):**
- **Margem lateral:** 66 px. O título começa em x = 58, porque o Black tem respiro interno.
- **"NUV"** no canto superior esquerdo, em (66, 62): Comfortaa 700, 20 px.
- **Rótulo** no canto superior direito, alinhado à direita em (right 66, top 62): caixa alta e palavras empilhadas com `<br>` (ex.: "portfólio<br>do mês", "vamos<br>conversar").
- **Rodapé** no canto inferior esquerdo, em (66, bottom 70): caixa alta, 1 ou 2 linhas.
- **Seta fina** no canto inferior direito, em (right 66, bottom 74): 72×30 px, traço 2,4. Vai na capa e nos slides que pedem "arrasta". Não vai no último slide.
- **Número da etapa** (quando houver) em y ≈ 150 e título em y ≈ 220. Sem número, o título fica em y ≈ 160–260.

**Stories (1080×1920):** a mesma estrutura, mas com "NUV" e rótulo em y = 150 e rodapé em bottom 230. Conteúdo importante só entre **y = 250 e y = 1640**: em cima fica a barra de progresso, embaixo o campo de resposta.

**Capas de Reels (1080×1920):** todo o conteúdo entre **y = 300 e y = 1600**. A grade do perfil mostra só o recorte central 3:4 (y 240–1680).

**Capas de destaque (1080×1920):** o ícone fica no círculo central. O Instagram mostra só um círculo no meio.

---

## 5. Elementos gráficos

| Elemento | Como é | Quando usar |
|---|---|---|
| **Elipse à mão** | Traço aberto e irregular em volta de uma palavra (bege no fundo escuro, azul-marinho ou índigo no claro), traço de 4 a 5 px. | Destacar **uma** palavra no fechamento ou na capa ("*aqui*", "*estratégia*", "*trabalho*"). |
| **Sublinhado grosso** | Barra sólida de 8 a 10 px sob a palavra. | Alternativa à elipse no tipográfico claro. |
| **Seta à mão** | Curva com ponta, traço de 3,2 px. | Apontar partes de um mockup (antes x depois). |
| **Seta fina reta** | 72×30 px no canto inferior direito. | Sinal de "arrasta". |
| **Chip ou etiqueta** | Retângulo sólido (bege ou azul-marinho) com texto em caixa alta, às vezes levemente girado (-3°). | Uma frase-gancho ("salva pra usar", "o que você responde?"). |
| **Botão "me chama no direct"** | Pílula bege, texto azul-marinho em Comfortaa 700, ícone de avião de papel. | Fechamento (exceção aprovada, ver §9). |
| **Textura ripada** | Painel ripado bege-claro (`assets/textura-ripada.jpg`). | Capas tipográficas de assuntos que não são a Isabela ("saiu do forno", portfólio, sites). |
| **Grão** | Ruído fractal sutil por cima (multiply com opacidade de .5 no fundo claro, screen com opacidade de .35 no escuro). | Fundos sólidos de carrosséis com mockup, para tirar o aspecto digital. |
| **Círculos decorativos** | Círculos grandes em tom sobre tom, cortados pela borda. | Fundos de bloco de cor, com discrição. |
| **Ícones de linha** | Traço fino e arredondado, uma cor (nuvem, grade, etapas, ?, avião de papel). | Capas de destaque e listas. |

Código da elipse e da seta:
```js
const ELLIPSE = (w, h, c, sw = 5) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><path d="M${w*.18} ${h*.2}C${w*.55} ${-h*.08} ${w*1.02} ${h*.12} ${w*.98} ${h*.5}C${w*.95} ${h*.92} ${w*.3} ${h*1.04} ${w*.06} ${h*.72}C${-w*.08} ${h*.5} ${w*.12} ${h*.16} ${w*.5} ${h*.08}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round"/></svg>`;
const ARROW = c => `<svg width="72" height="30" viewBox="0 0 72 30"><path d="M2 15h66M54 2l14 13-14 13" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
```
Para posicionar a elipse, envolva a palavra num `span` relativo e coloque o SVG absoluto em `left:-30px; top:-14px`, com largura cerca de 1,3× a da palavra e altura cerca de 1,2× a do corpo do título.

---

## 6. Fotografia

- **Fotos da Isabela nas capas** sempre que o assunto for ela ou a NUV. Retrato real, ambiente urbano, café ou notebook, roupa escura.
- **Banco de imagens** (Unsplash) para os miolos: mesa com notebook, céu, cidade, café, mãos com celular, cadeira com blazer. São imagens editoriais e de tons neutros. Evite "stock sorridente".
- **Tratamento escuro e quente**, aplicado na própria foto, quando o texto vai em branco por cima:
  - `MOODY = brightness(.6) contrast(1.15) saturate(.85) sepia(.1)`: capas com foto em tela cheia.
  - `DARKF = brightness(.66) contrast(1.12) saturate(.9)`: miolos com foto escura.
  - Foto que divide o slide com uma área sólida: `brightness(.92) contrast(1.05)`.
- **O texto fica na área lisa da foto** (parede, céu, roupa escura). **Nunca** vai sobre rosto ou detalhe importante.
- **Foto cortada em reta**: o texto fica numa área sólida em cima e a foto embaixo, sangrando até a borda.
- **Não repita** uma foto usada recentemente (a Isabela nota).
- **Qualidade**: foto pequena passa por ampliação com IA (Real-ESRGAN) antes de entrar. Prefira os originais em alta.
- **Exemplos de clientes** só com trabalho real e com permissão. Para ilustrar um conceito, use **perfil fictício** (ex.: "ativa.exemplo") e deixe isso claro.

---

## 7. Tipos de slide (feed)

1. **Capa com foto:** foto da Isabela em tela cheia com MOODY, título off-white no topo, rodapé e seta. → `exemplos/feed_capa_foto.jpg`
2. **Capa tipográfica com textura:** textura ripada, título azul-marinho de 230 px, rótulo "portfólio do mês". → `exemplos/feed_capa_textura.jpg`
3. **Miolo com foto:** foto em tela cheia escurecida, número em itálico, título enorme na área limpa e uma frase. → `exemplos/feed_miolo_foto.jpg`
4. **Bloco de cor:** fundo azul-marinho ou índigo sólido, só tipografia. → `exemplos/feed_bloco_cor.jpg`
5. **Tipográfico claro:** off-white em cima, bloco índigo embaixo com a explicação, numeração "01 / 04". → `exemplos/feed_tipografico_claro.jpg`
6. **Serviço:** foto editorial clara com título azul-marinho e uma frase. → `exemplos/feed_servico.jpg`
7. **Mockup:** celular com post (antes x depois de legenda) ou janelas de navegador com sites. → `exemplos/feed_mockup_celular.jpg`, `feed_mockup_sites.jpg`, `feed_mockup_posts.jpg`
8. **Fechamento:** bloco de cor com pergunta ou convite, elipse numa palavra e "me chama no direct". → `exemplos/feed_fechamento_elipse.jpg`, `feed_fechamento_chip.jpg`

**Estrutura típica de carrossel (6 a 8 slides):** capa → contexto ou dor → 3 a 5 slides de conteúdo (um ponto cada, numerados) → slide pra salvar (resumo em cartões) → fechamento com CTA.

---

## 8. Outros formatos

| Formato | Tamanho | Observações |
|---|---|---|
| Post / carrossel | 1080×1350 (4:5) | Formato padrão do feed. |
| Stories | 1080×1920 | Área segura y 250–1640. Deixe espaço livre para a figurinha (link, enquete, caixinha) no último story. → `exemplos/stories_*.jpg` |
| Capa de Reels | 1080×1920 | Conteúdo entre y 300–1600. Título grande com elipse e uma etiqueta-gancho em caixa alta. Clara (off-white + foto embaixo) ou foto em tela cheia. → `exemplos/reels_capa_*.jpg` |
| Capa de destaque | 1080×1920 | Foto da Isabela com camada de cor da marca a .72 de opacidade e ícone de linha off-white no centro. Destaques atuais: sobre, serviços, como funciona, dúvidas e contato. → `exemplos/destaque_capa.jpg` |
| Stories de destaque | 1080×1920 | Foto em arco (topo arredondado) ou no topo, título no padrão e pílulas de lista. → `exemplos/destaque_story_*.jpg` |

---

## 9. Regras de foto, sobreposição e cartões (base × exceções aprovadas)

**Regra base (kit de feed):** nada de sombra, degradê ou véu de cor por cima da foto, e nada de moldura arredondada, botão ou cartão em slide com foto.

**Exceções já aprovadas pela Isabela. Use só nesses contextos:**
- **Mockups** (celular, navegador, prints de posts de clientes) podem ter cantos arredondados e sombra suave, porque representam objetos.
- **Pílula "me chama no direct"** e **chip-gancho** em bege nos fechamentos e nas capas de Reels.
- **Capas de destaque** com camada de cor de .72 sobre a foto (o ícone precisa de fundo uniforme).
- **Foto em arco** nos stories de destaque.
- **Cartões de resumo** ("pra salvar") em blocos sólidos da paleta, sem foto.

---

## 10. Faça / não faça

**Faça**
- Título minúsculo com uma palavra em itálico fino.
- Uma ideia por slide e muito espaço vazio.
- Alternar o fundo (off-white → azul-marinho → foto → índigo).
- "NUV", rótulo, rodapé e seta em todos os slides do feed (a seta não vai no último).
- Revisar o render: linhas dentro da margem, nada sobre rosto e nenhum texto cortado.
- Usar fotos e imagens para deixar a peça rica.

**Não faça**
- Emoji (comum ou 3D) na arte.
- Cores fora da paleta, degradês coloridos ou neon.
- Título em caixa alta ou em Comfortaa.
- Mais de um itálico ou mais de uma elipse por slide.
- Texto sobre rosto, ou texto pequeno sobre foto clara.
- Blocos de texto longos (vão para a legenda).
- Prometer números ou resultados que não estão nos fatos da marca.
- Reutilizar uma foto que acabou de ser usada.
- Layout "lista de problema x solução" sem direção de arte. A Isabela rejeitou esse estilo.

---

## 11. Produção técnica (como os posts são feitos neste repositório)

1. **HTML por peça**: cada slide é um `div.post` de 1080×1350 (ou `.st` de 1080×1920) com `position:absolute` nos elementos. Use `templates/post.html` como ponto de partida. Projetos de referência: `nuv-posts-trello/index.html`, `nuv-posts-trello/portfolio.html` (mockups) e `nuv-posts-trello/legenda.html` (mockup de celular). Também `nuv-destaques/index.html` e `nuv-capas-reels/index.html`.
2. **Render**: Playwright e Chromium com `deviceScaleFactor: 2`. Antes do screenshot, espere as fontes (`document.fonts.load` de cada face) e as imagens. Script: `nuv-posts-trello/render.mjs` (`PAGE=arquivo.html HASH=#bloco node render.mjs`).
3. **Exportação para o Instagram**: redimensione para o tamanho final com LANCZOS e salve em **JPEG JFIF, 4:2:0, perfil sRGB embutido, qualidade 93**. Fora desse padrão, o Instagram pode recusar o arquivo. Script: `nuv-posts-trello/exportar.py` (`TEMA=prefixo`).
4. **Prévia**: faça uma tira com todos os slides (`out/previa_<tema>.jpg`) e **olhe** antes de entregar.
5. **Nomes**: `NUV_<formato>_<tema>_NN.jpg`, por exemplo `NUV_carrossel_portfolio_01.jpg`, `NUV_stories_portfolio_01.jpg`, `NUV_capa_reels_06_...jpg` e `NUV_destaque_1_sobre_00_capa.png`.
6. **Entrega**: zip com os JPGs, a prévia e uma sugestão de legenda. Na mensagem, diga o que foi assumido ou inventado (perfis fictícios, recortes de foto, dados).

---

## 12. Checklist final

- [ ] Só as 4 cores da paleta (fora as fotos e os prints).
- [ ] Título em Inter Tight Black minúsculo, com um itálico fino.
- [ ] Apoio em Comfortaa, com negrito na parte importante.
- [ ] "NUV", rótulo, rodapé e seta nas posições do grid.
- [ ] Um destaque por slide e margens de 66 px respeitadas.
- [ ] Área segura respeitada em stories e Reels.
- [ ] Nenhum emoji na arte.
- [ ] Nenhum texto sobre rosto e nenhuma linha estourando a margem.
- [ ] Foto inédita (não usada recentemente) e tratada (MOODY ou DARKF quando o texto vai por cima).
- [ ] JPEG sRGB 4:2:0, tamanho certo e nomes no padrão.
- [ ] Fatos e números só os oficiais.
