// Exporta cada .slide de uma página como PNG 1080x1350.
// Uso: node exportar.cjs [pagina.html] [pasta-de-saida]   (padrão: index.html → artes/)
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const [src = 'index.html', saida = 'artes'] = process.argv.slice(2);
(async () => {
  const browser = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined });
  const page = await browser.newPage({ viewport: { width: 1200, height: 1500 } });
  await page.goto(pathToFileURL(path.join(__dirname, src)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const slides = page.locator('.slide');
  for (let i = 0; i < await slides.count(); i++) {
    const out = path.join(__dirname, saida, await slides.nth(i).getAttribute('data-out'));
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await slides.nth(i).screenshot({ path: out });
    console.log(out);
  }
  await browser.close();
})();
