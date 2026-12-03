// Uso: node render.mjs arquivo.html [pasta-saida]
// Renderiza cada .post em PNG 2x e exporta JPEG pro Instagram (sRGB, 4:2:0, q93) + prévia, via Python/PIL.
import { createRequire } from 'module';
import path from 'path';
import { mkdirSync } from 'fs';
import { execFileSync } from 'child_process';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_PATH || '/opt/node-tools/node_modules/playwright');
const file = path.resolve(process.argv[2] || 'post.html');
const out = path.resolve(process.argv[3] || path.join(path.dirname(file), 'out'));
mkdirSync(out + '/png', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 2 });
await page.goto('file://' + file + (process.env.HASH || ''));
await page.evaluate(async () => {
  await Promise.all(['900 40px Title', 'italic 300 40px TitleI', '400 40px Comfortaa', '700 40px Comfortaa'].map(f => document.fonts.load(f, 'Aá')));
  await document.fonts.ready;
  await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => i.onload = i.onerror = r)));
  const bgs = [...document.querySelectorAll('*')].map(e => getComputedStyle(e).backgroundImage).filter(b => b.startsWith('url("file'));
  await Promise.all(bgs.map(b => new Promise(r => { const i = new Image(); i.onload = i.onerror = r; i.src = b.slice(5, -2); })));
});
const ids = await page.evaluate(() => [...document.querySelectorAll('.post')].map(e => e.id));
for (const id of ids) await page.locator(`[id="${id}"]`).screenshot({ path: `${out}/png/${id}.png` });
await browser.close();
execFileSync('python3', ['-c', `
import glob, os, sys
from PIL import Image, ImageCms
out = sys.argv[1]; SRGB = ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()
fs = sorted(glob.glob(out + '/png/*.png')); ims = []
for p in fs:
    im = Image.open(p).convert('RGB'); im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS)
    im.save(out + '/' + os.path.basename(p)[:-4] + '.jpg', 'JPEG', quality=93, subsampling='4:2:0', optimize=True, icc_profile=SRGB); ims.append(im)
h = 450; ts = [i.resize((round(i.width * h / i.height), h)) for i in ims]
pv = Image.new('RGB', (sum(t.width + 8 for t in ts), h), 'white'); x = 0
for t in ts: pv.paste(t, (x, 0)); x += t.width + 8
pv.save(out + '/previa.jpg', quality=90)
print(len(fs), 'peças em', out)
`, out], { stdio: 'inherit' });
