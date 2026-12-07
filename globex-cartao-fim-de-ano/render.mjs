// Gera o cartão de fim de ano da Globex Cargo em PNG e JPG. Uso: node render.mjs
//   out/globex-boas-festas[-champanhe]-1080x1350.(png|jpg)  — vertical (WhatsApp / e-mail)
//   out/globex-boas-festas[-champanhe]-1080x1080.(png|jpg)  — quadrado (post)
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const dir = path.dirname(fileURLToPath(import.meta.url));
fs.mkdirSync(path.join(dir, 'out'), { recursive: true });

const formatos = [
  { nome: '1080x1350', h: 1350, query: '' },
  { nome: '1080x1080', h: 1080, query: '?formato=quadrado' },
];

const artes = [
  { html: 'cartao.html', nome: 'globex-boas-festas' },             // pinheiro com luzes
  { html: 'cartao-champanhe.html', nome: 'globex-boas-festas-champanhe' }, // taças de champanhe
];

const browser = await chromium.launch();
for (const arte of artes) for (const f of formatos) {
  const page = await browser.newPage({ viewport: { width: 1080, height: f.h }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(dir, arte.html)).href + f.query);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  });
  // Confere que o texto não encosta no rodapé nem sai da moldura
  const check = await page.evaluate(() => {
    const ultimo = document.querySelector('.agradecimento').getBoundingClientRect();
    const rodape = document.querySelector('.rodape').getBoundingClientRect();
    const h1 = document.querySelector('h1').getBoundingClientRect();
    return { topo: Math.round(document.querySelector('.conteudo > :first-child').getBoundingClientRect().top), folga: Math.round(rodape.top - ultimo.bottom), h1Linhas: Math.round(h1.height / parseFloat(getComputedStyle(document.querySelector('h1')).fontSize)) };
  });
  console.log(arte.nome, f.nome, `topo ${check.topo}px`, check.folga > 20 ? `ok (folga ${check.folga}px)` : `ATENÇÃO: folga ${check.folga}px`, `| título em ${check.h1Linhas} linha(s)`);
  const base = path.join(dir, 'out', `${arte.nome}-${f.nome}`);
  await page.screenshot({ path: `${base}.png` });
  await page.screenshot({ path: `${base}.jpg`, type: 'jpeg', quality: 95 });
  await page.close();
}
await browser.close();
