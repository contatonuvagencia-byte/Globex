# Globex Cargo — Cartão de fim de ano (versão geral para clientes)

Arte para envio por WhatsApp e e-mail, mais versão quadrada para post.

- `out/globex-boas-festas-1080x1350.png` / `.jpg` — vertical
- `out/globex-boas-festas-1080x1080.png` / `.jpg` — quadrado

Identidade usada (Notion › GLOBEX › Identidade Visual): paleta #131313, #2e402b, #52573e, #d9c9ba, #e7e7e6;
fontes Poppins (título) e Montserrat (texto). Dourado como acento festivo.

O logo (`assets/logo-globex.png`) foi extraído da assinatura de e-mail da Globex (169 px) e ampliado.
Se houver o logo em vetor/alta, basta substituir esse arquivo e rodar de novo.

## Versão atual (com foto)
`cartao.html` — foto de fundo de galhos de pinheiro com pequenas luzes douradas
(`assets/foto-pinheiro-luzes.jpg`, Unsplash, licença gratuita Unsplash), tratada para o verde da marca,
painel em arco com vidro escuro e filete dourado duplo, título em dourado metálico.

## Versão com taças de champanhe
`cartao-champanhe.html` → `out/globex-boas-festas-champanhe-1080x1350` e `-1080x1080` (PNG e JPG).
Foto de taças sendo servidas sobre fundo escuro (`assets/foto-tacas-champanhe.jpg`, Alexander Naglestad / Unsplash,
licença gratuita Unsplash) no topo, dissolvendo no verde-escuro; texto embaixo, moldura dourada dupla.

A primeira versão (sem foto) está em `cartao-v1.html` e `out/v1-sem-foto/`.

Gerar: `node render.mjs` (precisa do Playwright).
