// Gera os PNGs do carrossel (1080×1350). Uso: node render.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 3400, height: 3000 } });
  await p.goto('file://' + path.join(__dirname, 'carrossel.html'));
  await p.evaluate(() => document.fonts.ready);
  for (let i = 1; i <= 6; i++)
    await p.locator('#s' + i).screenshot({ path: path.join(__dirname, `globex-ano-novo-chines-${i}.png`) });
  await b.close();
})();
