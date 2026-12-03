---
name: identidade-visual-sinait
description: Guia completo de identidade visual e de conteúdo do SINAIT DS/MG (Delegacia Sindical do SINAIT em Minas Gerais, @sinaitmg), cliente da agência. Use SEMPRE que for criar, revisar ou ajustar qualquer peça do SINAIT ou do SINAIT DS/MG, como post, carrossel, story, reel, motion, convite, card de WhatsApp, cartão de fim de ano, site, apresentação, legenda ou roteiro de locução. Também use quando o pedido citar "SINAIT", "DS/MG", "DS-MG", "AFT", "AFTs", "Auditores-Fiscais do Trabalho", "@sinaitmg" ou "identidade do SINAIT". Traz paleta com HEX, tipografia, logo, a faixa laranja inclinada, grid e margens, os padrões de fundo, os formatos de feed, story e reel, regras de foto e de texto, tom de voz, legendas, fontes jurídicas, exemplos aprovados e um template HTML pronto para exportar PNG.
---

# Identidade visual · SINAIT DS/MG

Este guia reúne tudo o que foi aprovado nas peças produzidas de outubro a dezembro de 2026: motion da escala 6x1, carrossel do voto livre, calendários de novembro e dezembro, stories, convite da confraternização, cards de fim de ano e site. Siga estas regras antes de inventar qualquer coisa nova. Na dúvida, copie o padrão de um exemplo aprovado (pasta `exemplos/`).

---

## 1. Quem é o cliente

| Item | Valor |
|---|---|
| Nome | **SINAIT DS/MG**, a Delegacia Sindical do SINAIT em Minas Gerais |
| O que representa | Os **Auditores-Fiscais do Trabalho (AFTs)** em Minas Gerais |
| Instagram | **@sinaitmg** |
| Facebook | facebook.com/people/DSMG-Sinait/61561180918312 |
| WhatsApp DS-MG | **(31) 99339-0116**, com Alzira |
| Endereço | Av. Augusto de Lima, 479, sala 1007, Centro, Belo Horizonte, MG, 30190-005 |
| Domínio citado nas artes | `sinaitmg.site` |
| SINAIT nacional | sinait.org.br · filiação: sinait.org.br/filiar |
| Pronúncia (locução) | "SINAIT" = **si-na-ít** · "6x1" = **seis por um** |
| Assinatura | **SINAIT DS/MG** · "Delegacia Sindical de Minas Gerais". Na locução: "SINAIT Minas Gerais" |

**Públicos:** os próprios AFTs (categoria), trabalhadores em geral (educação trabalhista e denúncia), empregadores e RH (obrigações), além de parceiros e fornecedores (convênios e relacionamento).

---

## 2. Paleta de cores

### Cores principais (manual da marca)

| Nome | HEX | RGB | Uso |
|---|---|---|---|
| **Laranja SINAIT** | `#cc4e00` | 204, 78, 0 | Cor da marca. Faixas, destaques, palavras-chave, fundo de slide, CTA |
| **Preto quente** | `#200100` | 32, 1, 0 | Fundo principal do estilo escuro (não é preto puro, puxa para o marrom) |
| **Creme** | `#F6F4F2` | 246, 244, 242 | Texto sobre fundo escuro, fundo de slide claro, pílulas |

### Cores de apoio

| Nome | HEX | Uso |
|---|---|---|
| Laranja claro (do logo) | `#f37c28` | Palavra-chave sobre fundo preto ou chumbo, brilhos, setas de lista |
| Branco gelo | `#F5F5F5` | Capa obrigatória dos carrosséis no padrão de dezembro, posts brancos |
| Chumbo | `#2B2B2B` | Slides internos alternados com laranja, texto sobre fundo claro |
| Preto neutro | `#111111` | Slide de CTA no padrão de dezembro |
| Marfim | `#FBF7F1` | Peças claras e elegantes (cards de fim de ano) |
| Dourado (só datas festivas) | `#c08b35` a `#f6e2a8` em degradê | Molduras finas, "2027", ornamentos. Nunca em post institucional comum |

### Transparências usadas

- Texto secundário sobre escuro: creme a 70–78% (`rgba(246,244,242,.74)`)
- Texto secundário sobre claro: chumbo a 70% (`rgba(43,43,43,.7)`)
- Notas de fonte no rodapé: 70% de opacidade
- Linhas divisórias de lista: creme a 16–20% (`rgba(246,244,242,.16)`)

### Regras de cor

- O laranja é sempre `#cc4e00`. Não invente outro tom. Se uma direção pedir "o laranja das artes aprovadas", é este.
- **Natal sem vermelho e verde.** Datas festivas usam laranja, chumbo, creme e, no máximo, dourado.
- Não use azul-marinho, amarelo de sinalização ou outras cores fora da paleta. A primeira versão do motion usou essas cores e foi recusada ("Esse não é a identidade visual deles").
- Gradientes de fundo são sutis: um brilho laranja radial num canto, nunca um degradê de arco-íris.

---

## 3. Tipografia

| Papel | Fonte | Detalhes |
|---|---|---|
| **Títulos** | **Anton** (Google Fonts) | Sempre em CAIXA ALTA, `line-height` entre 0.86 e 1.02, peso único 400 |
| **Textos** | **Montserrat** (Google Fonts) | 500 (texto), 600 (lead e listas), 700 (rótulos), 800 (negrito de destaque e pílulas) |
| Itálico de apoio | Montserrat 600 itálico | Frases de alerta e "Compartilhe..." |
| Alternativa de título | Montserrat ExtraBold (800) | Só quando a direção de arte pedir |
| Exceção festiva | Playfair Display itálico | Só em convite festivo ("Vamos celebrar"), uma frase por peça |

**Import:**
```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,600&display=swap">
```

### Escala tipográfica (arte 1080×1350)

| Elemento | Tamanho |
|---|---|
| Título de capa (`h1`) | 150 px (até 250 px em capas curtas) |
| Título de slide interno (`h2`) | 100–104 px |
| Número de destaque (`.stat`) | 300 px em Anton |
| Lead | 44 px, Montserrat 600, `line-height` 1.32 |
| Texto | 38 px, Montserrat 500, `line-height` 1.4 |
| Item de lista | 40 px, Montserrat 600 |
| Rótulo / eyebrow | 26–27 px, Montserrat 700, CAIXA ALTA, `letter-spacing: .3em`, em laranja |
| Rodapé (fonte, "Arraste →", numeração) | 20–22 px, `letter-spacing: .2em` (fonte jurídica sem espaçamento) |
| Pílula (@sinaitmg, link) | 44–46 px, Montserrat 800 |

Use `text-wrap: balance` nos títulos e textos para não sobrar palavra sozinha na última linha.

---

## 4. Logo

- Arquivos em `assets/`:
  - `logo-sinait-dsmg-claro.png`: "SINAIT" branco com "DS" laranja, para **fundo escuro, laranja ou foto**.
  - `logo-sinait-dsmg-escuro.png`: "SINAIT" preto com "DS" laranja, para **fundo claro** (creme, branco gelo, marfim).
- Os logos foram recortados de uma arte (PNG com fundo transparente). Se o cliente mandar o original em PNG ou SVG, troque.
- **Posição:**
  - Estilo "voto livre" (padrão principal): **centralizado no topo**, cerca de 130–160 px de largura.
  - Padrão de dezembro e capas com foto: **canto superior direito**, a 80 px das bordas, com 160 px de largura. Sobre foto, use uma sombra leve (`drop-shadow`).
  - Cards e convites: centralizado, entre 104 e 132 px.
- Não distorça, não recolora, não coloque contorno e não aplique o logo claro sobre fundo claro.

---

## 5. Elementos gráficos da marca

### 5.1 Faixa laranja inclinada (assinatura visual)

A palavra-chave do título fica numa tarja laranja levemente girada. É o recurso mais reconhecível da marca, vindo do post "Unaí não será esquecida".

```css
.faixa { display: inline-block; background: #cc4e00; color: #F6F4F2;
  padding: .02em .16em .06em; transform: rotate(-3deg);
  margin-block: .1em .2em; white-space: nowrap;
  box-shadow: 0 12px 40px rgba(0,0,0,.3); }
.s-laranja .faixa { background: #200100; }   /* sobre fundo laranja, a faixa vira preta/chumbo */
```

- Use **uma faixa por slide**, na palavra ou expressão mais importante: "voto livre", "livre e secreto", "discriminação", "inspeção do trabalho", "tem cor", "é crime.".
- A inclinação é sempre **-3°**, nunca mais que isso.

### 5.2 Palavra em laranja (sem faixa)

A segunda ênfase do título vai só na cor: "A ELEIÇÃO **ACABOU.**". Use laranja `#cc4e00` sobre claro e `#f37c28` sobre escuro.

### 5.3 Pílula creme

Links, @ e chamadas finais ficam numa pílula arredondada creme com texto laranja em Montserrat 800: `assedioeleitoral.trabalho.gov.br`, `@sinaitmg`, `sinaitmg.site`.

```css
.pill { display: inline-block; background: #F6F4F2; color: #cc4e00; font-weight: 800;
  font-size: 46px; padding: 20px 46px; border-radius: 999px; }
```

### 5.4 Palavra vazada de fundo (ghost)

Uma palavra gigante em Anton, só com contorno de 2 px e opacidade de 6–7%, atrás do conteúdo da capa ("VOTO LIVRE", "INCLUSÃO", "IGUALDADE", "CRIME"). Ela dá textura sem competir com o texto.

### 5.5 Brilho laranja de fundo

Fundo escuro nunca é chapado. Sempre leva um brilho radial laranja num canto de baixo:
```css
background:
  radial-gradient(70% 45% at 85% 105%, rgba(204,78,0,.6) 0%, rgba(204,78,0,.16) 50%, transparent 78%),
  radial-gradient(45% 30% at 0% 0%, rgba(204,78,0,.18) 0%, transparent 70%),
  #200100;
```
Alterne o canto (85% ou 10%) de um slide para o outro para dar movimento ao carrossel.

### 5.6 Listas com setas

Cada item fica numa linha, com uma seta "→" em Anton laranja à esquerda e divisórias finas creme a 16% entre as linhas.

### 5.7 Linha laranja de alerta

Uma frase de alerta em Montserrat itálico 600 fica abaixo de um filete laranja de 4 px. Exemplo: "Demitir, ameaçar ou perseguir trabalhador por posição política é ilegal."

---

## 6. Formatos e grid

| Formato | Tamanho | Observações |
|---|---|---|
| Feed (post e carrossel) | **1080 × 1350** (4:5) | Formato padrão de tudo |
| Story | **1080 × 1920** (9:16) | Texto fora do topo (≈250 px) e da base (≈300 px), que o Instagram cobre |
| Reel / motion | **1080 × 1920** (9:16) ou 1080 × 1350 de feed | 24–30 fps, 20–36 s, MP4 H.264 |
| Card / convite de WhatsApp | 1080 × 1350 | Versão de story em 1080 × 1920 quando pedirem |

- **Margem de segurança: 80 px** em todas as bordas. Nada de texto colado na borda.
- Conteúdo **centralizado**, com o bloco de texto no meio do slide e o rodapé fixo embaixo.
- **Rodapé de carrossel:**
  - **Capa:** "EDUCAÇÃO TRABALHISTA" (ou o pilar) à esquerda e "ARRASTE →" à direita.
  - **Internos:** a numeração "2/6" num canto e "ARRASTE →" no outro.
  - **Fonte jurídica:** quando o slide traz um dado, a fonte entra no rodapé, em corpo pequeno.
- **Nome dos arquivos:** `2026-12-03_carrossel_pcd_01.png`, `_02.png`, e assim por diante, no formato `AAAA-MM-DD_formato_tema_NN`.

---

## 7. Sistemas de layout aprovados

### A) Padrão "voto livre" (o principal, escuro)
Use por padrão em carrosséis e posts únicos. Exemplos: `exemplos/estilo-preto_voto-livre_01..06.png`.
- **Fundos alternados:** preto quente com brilho laranja, creme `#F6F4F2` e laranja `#cc4e00`, para o carrossel ter ritmo.
- **Título:** Anton centralizado, com uma faixa laranja inclinada e uma palavra em laranja.
- **Logo:** centralizado no topo, na versão clara sobre escuro e escura sobre creme.
- **Fecho:** o último slide traz o CTA com pílula creme e "Compartilhe."

### B) Padrão de dezembro (direção de arte do calendário)
Exemplos: `exemplos/estilo-dezembro_pcd_01..07.png`.
- **Capa:** fundo branco gelo `#F5F5F5`, título em chumbo e a palavra-chave em laranja.
- **Slides internos:** alternam **laranja** e **chumbo** `#2B2B2B`, com texto em branco gelo e o número principal em destaque grande.
- **Último slide (CTA):** preto `#111111` com @sinaitmg em pílula.
- **Logo:** no canto superior direito.

### C) Capa ou post com foto
Exemplos: `exemplos/capa-com-foto_04-11.png` e `exemplos/post-unico-com-foto_06-11.png`.
- **Foto:** ocupa o alto da arte e escurece em degradê para baixo, até virar a cor de fundo.
- **Título:** Anton com faixa, sobre a parte escura.
- **Logo:** no canto superior direito, com sombra leve.
- **Enquadramento:** suba a foto para o assunto (colete, documento, placa) não ficar atrás do título.

### D) Post de dado ou gráfico
Exemplo: `exemplos/post-unico-grafico_17-11.png`. Barras horizontais em laranja e creme, com os percentuais em Anton laranja à direita e a fonte no rodapé.

### E) Peças festivas e institucionais
- **Convite festivo elegante** (`exemplos/convite-festivo.png`):
  - **Fundo:** creme quente, com varal de luzes e confetes só nas margens.
  - **Foto:** do local, como polaroid.
  - **Informações:** em colunas com filetes finos, e o telefone em pílula laranja.
- **Card claro** (`exemplos/card-claro-natal.png`):
  - **Fundo:** marfim, com bokeh champanhe e moldura dupla dourada fina.
  - **Enfeites:** bolas de Natal em laranja, dourado e pérola.
  - **Título:** Anton chumbo com faixa laranja.
- **Card escuro** (`exemplos/card-escuro-ano-novo.png`): preto quente com fogos laranja e dourado, "2027" em degradê creme e dourado e faixa "Seguimos juntos".

### F) Motion
Exemplo: `exemplos/motion-capa.png`.
- **Movimento:** contínuo e fluido, sem parecer slides de story em sequência. Os elementos se transformam uns nos outros.
- **Ambiente:** fundo preto com brilho laranja que se move devagar.
- **Destaques:** palavras-chave em faixa laranja, que entram girando de leve.
- **Fechamento:** logo e #hashtag em pílula creme.
- **Primeiro e último segundo:** o título aparece no primeiro segundo, e o logo com o @sinaitmg no último.
- **Legenda:** queimada no vídeo.
- **Animações de texto:** curtas (fade com deslize de 0,3 s).

---

## 8. Stories (padrão de 3 por post)

| Story | Função | Visual | Sticker (colocado no app) |
|---|---|---|---|
| 1 | Pergunta, enquete ou quiz | Foto ou tipográfico, com a pergunta no meio e a metade de baixo livre | Enquete, quiz ou caixinha |
| 2 | Resposta ou dado ("Não pode.", "É crime.", "Tem.") | Tipográfico, com número grande | Nenhum |
| 3 | Chamada para o feed ou para a denúncia | "Post novo no feed ↓" ou "Carrossel novo no feed ↓" | Post compartilhado ou link |

- **Espaço do sticker:** deixe livre a área onde ele entra. No quiz com 4 opções, deixe **a metade de baixo inteira livre** e **não escreva as opções na arte**, porque o sticker já mostra.
- **Horários:**
  - **Story 1:** de manhã.
  - **Story 2:** algumas horas depois, com o resultado.
  - **Story 3:** junto com o post do feed.
- **Roteiro:** entregue junto um roteiro dizendo qual sticker vai em cada story e qual é a resposta certa.

---

## 9. Fotos

- **Só acervo real** do SINAIT ou do MTE. **Nada de banco de imagem genérico e nada de pessoas geradas por IA.** Se uma foto enviada parecer de IA ou de banco, use-a como alternativa e avise.
- **Trabalhadores fiscalizados nunca podem ser identificáveis**, ainda mais em temas de assédio, discriminação, trabalho escravo e trabalho infantil. Prefira foto de costas, das mãos, silhueta ou rosto desfocado. AFTs identificáveis só com autorização.
- **Prédios e locais:** confira se a foto é mesmo do lugar citado. Por exemplo, a sede do MTE fica no Bloco F da Esplanada.
- **Tamanho mínimo:** 1080 × 1350. Foto pequena entra como faixa no alto da arte, fundida com a cor de fundo, nunca ampliada até borrar.
- **Datas festivas:** fundos de luzes, bokeh ou fogos podem ser desenhados ou renderizados. Foto de banco só com licença confirmada.

---

## 10. Texto e tom de voz

- **Sem travessão** (— ou –) em nenhum texto, nem na arte nem na legenda. Use vírgula, ponto ou dois-pontos.
- **Tom:** firme, didático, próximo e institucional, sem panfletagem.
  - **Política:** em temas políticos, mantenha neutralidade (sem citar candidato nem lado).
  - **Base de tudo:** "trabalho digno para quem trabalha".
- **Vocabulário jurídico seguro:** prefira "ilegal" e "irregular" a "crime", a menos que a lei diga que é crime (por exemplo, a Lei 9.029/1995 no atestado de gravidez e o Código Penal na fraude).
- **Siglas:**
  - **AFT e AFTs:** a forma correta do plural é "AFTs". O cliente usou "AFT's" no convite e isso foi mantido a pedido.
  - **Nomes por extenso:** "Auditores-Fiscais do Trabalho" (com hífen), "Inspeção do Trabalho", "Auditoria-Fiscal do Trabalho", "Sistema Ipê (MTE)".
- **Gênero:** "Às Auditoras e aos Auditores-Fiscais do Trabalho" em mensagens diretas à categoria.
- **CTAs recorrentes:**
  - "Denuncie pelo Sistema Ipê (MTE)."
  - "Procure o sindicato."
  - "Compartilhe. Essa informação protege quem trabalha."
  - "Salva e manda pra quem precisa."
  - "@sinaitmg"
- **Pilares de conteúdo:** Educação Trabalhista · Autoridade institucional · Mobilização social · Serviço ao cidadão · Identidade regional (Minas) · Comemorações.

### Legendas
- **Abertura:** uma frase de gancho com um emoji discreto (🧡 ⚖️ 📌 👉 🔁).
- **Corpo:** dois ou três parágrafos curtos, com o dado e a orientação.
- **Fontes:** asteriscos `*` e `**` ligando cada dado à sua fonte no fim da legenda.
- **Hashtags:** sempre `#SINAIT #DSMG` ou `#SINAITMG`, mais as do tema.
- **Pontos para conferir:** se o texto do cliente tiver um erro jurídico, corrija na arte, explique a correção e avise. Exemplo: o art. 93 da Lei 8.213/1991 exige contratar "outra pessoa com deficiência ou reabilitada", e não "outra em condição semelhante".

### Fontes jurídicas usadas com frequência
- CLT art. 58 · Constituição art. 7º, XIII (44 h semanais)
- Lei 8.213/1991, art. 93 (cotas de PcD: 2% a 5%) · Lei 13.146/2015, art. 34 (Estatuto da PcD)
- Lei 6.019/1974 e alterações (trabalho temporário: 180 + 90 dias, art. 12)
- Lei 9.029/1995 (proibição de atestado de gravidez)
- NR-1 com riscos psicossociais no PGR (em vigor desde 26/05/2026)
- Guia da SIT/MTE sobre assédio eleitoral (Anexo I)
- PEC 221/2019, fim da escala 6x1: aprovada na Câmara em 27/05/2026 e no Senado em 14/10/2026 (75 a 1)
- Denúncia de assédio eleitoral: assedioeleitoral.trabalho.gov.br

---

## 11. Checklist antes de entregar

- [ ] As cores estão só na paleta: laranja `#cc4e00`, preto `#200100`, creme `#F6F4F2`, chumbo, branco gelo.
- [ ] Títulos em Anton, em caixa alta, e textos em Montserrat.
- [ ] Há uma faixa laranja inclinada (-3°) na palavra-chave.
- [ ] O logo está na versão certa para o fundo e na posição do padrão.
- [ ] A margem de 80 px foi respeitada e o texto está na área segura do story.
- [ ] Não há travessão em nenhum texto.
- [ ] Os dados têm fonte no rodapé e na legenda.
- [ ] As fotos são do acervo real, sem pessoas fiscalizadas identificáveis.
- [ ] A arte foi exportada em PNG 1080×1350 (feed) ou 1080×1920 (story), com o nome no padrão de data.
- [ ] Os PNGs foram conferidos: nada cortado, nada colado na borda, nenhuma palavra sozinha na última linha.
- [ ] Os pontos a conferir foram listados ao cliente: dados, fontes, fotos e textos acrescentados.

---

## 12. Como produzir (fluxo técnico)

1. Copie `templates/carrossel-base.html` para a pasta do trabalho, junto com os logos de `assets/`.
2. Edite os slides. Cada `<section class="slide ..." data-out="nome.png">` vira um PNG.
   - **Fundos:** `s-preto`, `s-creme`, `s-laranja`, `s-branco`, `s-chumbo`.
   - **Elementos:** `.faixa`, `.lar` (palavra laranja), `.pill`, `.lista`, `.stat`, `.ghost`.
3. Exporte com `node templates/exportar.cjs pagina.html pasta-saida`. Ele usa o Playwright, em 1080 px de largura.
4. Abra os PNGs e confira antes de mandar. Mande os PNGs separados, na ordem, mais um zip com as artes e a legenda.

## 13. Exemplos aprovados (pasta `exemplos/`)

| Arquivo | O que mostra |
|---|---|
| `estilo-preto_voto-livre_01..06.png` | Padrão principal: preto, creme e laranja alternados, faixa, lista, pílula |
| `estilo-dezembro_pcd_01..07.png` | Padrão de dezembro: capa branca, internos laranja e chumbo, CTA preto |
| `previa-carrossel-pcd.png` | O carrossel PcD inteiro numa imagem |
| `capa-com-foto_04-11.png` · `post-unico-com-foto_06-11.png` | Foto no alto com degradê e logo no canto |
| `post-unico-branco_12-11.png` | Post branco com título chumbo e faixa "É CRIME." |
| `post-unico-grafico_17-11.png` | Gráfico de barras na identidade |
| `story_04-11_01..03.png` | Sequência de 3 stories (enquete, resposta, chamada) |
| `convite-festivo.png` | Convite claro, festivo e elegante |
| `card-claro-natal.png` · `card-escuro-ano-novo.png` | Cards de fim de ano nas versões clara e escura |
| `motion-capa.png` | Quadro do motion da escala 6x1 |
