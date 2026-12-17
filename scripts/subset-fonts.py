"""Gera versões enxutas da Fraunces (fonte variável) para o site.

O site só usa a serifada nos pesos 300–400, então o eixo 'wght' é limitado a essa faixa;
o eixo 'opsz' (tamanho óptico) é mantido para não alterar o desenho dos títulos.
Os caracteres ficam no subconjunto latino (português completo).

Uso (requer: pip install fonttools brotli):
    python3 scripts/subset-fonts.py
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'node_modules/@fontsource-variable/fraunces/files'
OUT = ROOT / 'src/fonts'
OUT.mkdir(exist_ok=True)

for style in ('normal', 'italic'):
    src = SRC / f'fraunces-latin-opsz-{style}.woff2'
    font = TTFont(src)
    font = instantiateVariableFont(font, {'wght': (300, 400)})
    font.flavor = 'woff2'
    dst = OUT / f'fraunces-latin-{style}.woff2'
    font.save(dst)
    print(f'{dst.name}: {src.stat().st_size/1024:.0f} kB -> {dst.stat().st_size/1024:.0f} kB')
