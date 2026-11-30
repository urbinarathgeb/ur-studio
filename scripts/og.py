# Genera public/og.svg -> public/og.png (imagen para compartir, 1200x630) con el texto en trazos.
# Uso: python3 -m venv .venv && .venv/bin/pip install fonttools brotli
#      .venv/bin/python scripts/og.py . og.svg  y luego convertir og.svg a public/og.png con sharp.
# Genera la imagen para compartir (1200x630) como SVG con el texto convertido a trazos.
import re, sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

site = sys.argv[1]; out = sys.argv[2]
park = TTFont(f'{site}/node_modules/@fontsource-variable/parkinsans/files/parkinsans-latin-wght-normal.woff2')
p600 = instancer.instantiateVariableFont(park, {'wght': 600})
park = TTFont(f'{site}/node_modules/@fontsource-variable/parkinsans/files/parkinsans-latin-wght-normal.woff2')
p400 = instancer.instantiateVariableFont(park, {'wght': 400})
shan = TTFont(f'{site}/public/fonts/shantell-sans-note.woff2')

def text(font, s, size, x, y, tracking=0.0):
    """Devuelve [(path_d, char)] y el ancho final."""
    gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font['head'].unitsPerEm
    hmtx = font['hmtx']; scale = size / upm; parts = []; cx = x
    for ch in s:
        gname = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        tp = TransformPen(pen, (scale, 0, 0, -scale, cx, y))
        gs[gname].draw(tp)
        parts.append((pen.getCommands(), ch))
        cx += hmtx[gname][0] * scale + tracking * size
    return parts, cx - x

INK, PAPER, GRAPH = '#1C1A18', '#FAFAF8', '#3A3A3A'
svg = [f'<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">',
       f'<rect width="1200" height="630" fill="{PAPER}"/>']

# Logo horizontal (de Logo.astro), arriba a la derecha.
logo = open(f'{site}/src/components/Logo.astro').read()
inner = re.search(r'<svg[^>]*>(.*)</svg>', logo, re.S).group(1)
svg.append(f'<svg x="880" y="48" width="256" height="100" viewBox="0 0 640 250" fill="none">{inner}</svg>')

# Firma: "you are" con u y r en contorno.
X, size = 88, 132
parts, w = text(p600, 'you are', size, X, 300, tracking=-0.03)
for d, ch in parts:
    if ch in 'ur':
        svg.append(f'<path d="{d}" fill="{PAPER}" stroke="{INK}" stroke-width="{0.09*size:.1f}" stroke-linejoin="round" paint-order="stroke fill"/>')
    else:
        svg.append(f'<path d="{d}" fill="{INK}"/>')

# Palabra en Shantell sobre el destacador azul, y el cursor.
wsize = 128
hl = open(f'{site}/src/data/highlighter.ts').read()
blue = re.search(r"blue: \{\s*viewBox: '([^']+)',\s*a: '([^']+)',\s*b: '([^']+)'", hl)
wparts, ww = text(shan, 'online', wsize, X + 0.2*wsize, 465)
hx, hy, hw, hh = X - 4, 465 - wsize*0.62, ww + 0.4*wsize + 8, wsize*0.78
svg.append(f'<svg x="{hx:.0f}" y="{hy:.0f}" width="{hw:.0f}" height="{hh:.0f}" viewBox="{blue.group(1)}" preserveAspectRatio="none">'
           f'<path d="{blue.group(2)}" fill="#6FD0F5"/><path d="{blue.group(3)}" fill="#6FD0F5" opacity="0.85" style="mix-blend-mode:multiply"/></svg>')
for d, _ in wparts:
    svg.append(f'<path d="{d}" fill="{INK}"/>')
cparts, _ = text(p400, '_', size, hx + hw + 0.12*size, 465)
for d, _ in cparts:
    svg.append(f'<path d="{d}" fill="{INK}"/>')

# Frase en español pegada a la firma.
fparts, _ = text(p600, 'Tu negocio, en internet.', 46, X, 560, tracking=-0.01)
for d, _ in fparts:
    svg.append(f'<path d="{d}" fill="{INK}"/>')

svg.append('</svg>')
open(out, 'w').write('\n'.join(svg))
print('ok')
