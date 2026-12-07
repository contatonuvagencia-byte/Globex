// Gera o cartão de fim de ano da Globex Cargo em PNG e JPG. Uso: node render.mjs
//   out/globex-boas-festas-1080x1350.(png|jpg)  — vertical (WhatsApp / e-mail)
//   out/globex-boas-festas-1080x1080.(png|jpg)  — quadrado (post)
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

const browser = await chromium.launch();
for (const f of formatos) {
  const page = await browser.newPage({ viewport: { width: 1080, height: f.h }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(path.join(dir, 'cartao.html')).href + f.query);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  });
  // Confere que o texto não encosta no rodapé nem sai da moldura
  const check = await page.evaluate(() => {
    const ultimo = document.querySelector('.agradecimento').getBoundingClientRect();
    const rodape = document.querySelector('.rodape').getBoundingClientRect();
    const h1 = document.querySelector('h1').getBoundingClientRect();
    return { folga: Math.round(rodape.top - ultimo.bottom), h1Linhas: Math.round(h1.height / parseFloat(getComputedStyle(document.querySelector('h1')).fontSize)) };
  });
  console.log(f.nome, check.folga > 30 ? `ok (folga ${check.folga}px)` : `ATENÇÃO: folga ${check.folga}px`, `| título em ${check.h1Linhas} linha(s)`);
  const base = path.join(dir, 'out', `globex-boas-festas-${f.nome}`);
  await page.screenshot({ path: `${base}.png` });
  await page.screenshot({ path: `${base}.jpg`, type: 'jpeg', quality: 95 });
  await page.close();
}
await browser.close();
