"""JPEG 1080x1920 (JFIF, 4:2:0, sRGB) por destaque + prévias (stories e capas no círculo)."""
from PIL import Image, ImageCms, ImageDraw
import glob, os, re
from collections import defaultdict
from PIL import ImageFont
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20) if '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf' else ImageFont.load_default()
SRGB = ImageCms.ImageCmsProfile(ImageCms.createProfile('sRGB')).tobytes()
g = defaultdict(list)
for p in sorted(glob.glob('out/png/*.png')):
    g[re.sub(r'_\d\d(_capa)?\.png$', '', os.path.basename(p))].append(p)
capas = []
for tema, fs in g.items():
    os.makedirs(f'out/{tema}', exist_ok=True)
    prev = Image.new('RGB', (len(fs) * 274 - 4, 480), 'white')
    for i, p in enumerate(fs):
        im = Image.open(p).convert('RGB').resize((1080, 1920), Image.LANCZOS)
        im.save(f"out/{tema}/{os.path.basename(p)[:-4]}.jpg", 'JPEG', quality=93, subsampling='4:2:0', optimize=True, icc_profile=SRGB)
        prev.paste(im.resize((270, 480), Image.LANCZOS), (i * 274, 0))
        if p.endswith('_capa.png'): capas.append(im)
    prev.save(f'out/previa_{tema}.jpg', 'JPEG', quality=90, icc_profile=SRGB)
    print(tema, len(fs))
# prévia das capas como aparecem no perfil (círculo central)
nomes = ['sobre', 'serviços', 'como funciona', 'dúvidas', 'contato']
bar = Image.new('RGB', (len(capas) * 220 + 20, 260), 'white'); d = ImageDraw.Draw(bar)
mask = Image.new('L', (180, 180), 0); ImageDraw.Draw(mask).ellipse((0, 0, 179, 179), fill=255)
for i, im in enumerate(capas):
    c = im.crop((0, 420, 1080, 1500)).resize((180, 180), Image.LANCZOS)
    x = 20 + i * 220; d.ellipse((x - 6, 14, x + 186, 206), outline='#c8c8c8', width=2)
    bar.paste(c, (x, 20), mask)
    d.text((x + 90, 232), nomes[i] if i < len(nomes) else '', fill='#111', anchor='mm', font=FONT)
bar.save('out/previa_capas_perfil.jpg', 'JPEG', quality=92, icc_profile=SRGB)
