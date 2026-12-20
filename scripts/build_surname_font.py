"""Build a self-hosted WOFF subset from open font outlines. Requires fontTools.
Input is a local frankslin/kaiyuan-small-seal-font checkout at the revision below.
Only the OFL font and attribution files are distributed, never scanned pages.
"""
from pathlib import Path
import re
import sys
import xml.etree.ElementTree as ET

from fontTools.fontBuilder import FontBuilder
from fontTools.ttLib import TTFont
from fontTools.pens.cu2quPen import Cu2QuPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.svgLib.path import parse_path

SOURCE = "https://github.com/frankslin/kaiyuan-small-seal-font/tree/97433695858330ec9fdb7de9c4604da2f635eba6"
assets = Path(__file__).resolve().parents[1] / 'assets'
font = assets / 'fonts' / 'ren-wen-seal'
src = Path(sys.argv[1])
opencc = Path(sys.argv[2])  # SealVariants.txt and OpenCC-LICENSE from BYVoid/OpenCC ef9748b6
ucd = src / 'third_party/unicode/ucd'
text = (assets / 'profile-emblem.js').read_text(encoding='utf8')
selection = ''.join(re.findall(r"const (?:initials|compounds|traditional) = '([^']+)'",text))
letters = set(selection.replace(' ','') + '人')
mapping = {}
for row in (ucd/'SealSources.txt').read_text(encoding='utf8').splitlines():
    if row.startswith('U+') and '\tkSEAL_MCJK\t' in row:
        point, _, equivalents = row.split('\t')
        for char in equivalents.split():
            mapping.setdefault(chr(int(char,16)), int(point[2:],16))
for row in (src/'data/compat_prefer.txt').read_text(encoding='utf8').splitlines():
    if row and not row.startswith('#'):
        char, point = row.split()[:2]
        mapping[chr(int(char,16))] = int(point,16)
# Resolve only reviewed same-character variants, never phonetic substitutions.
for row in (opencc/'SealVariants.txt').read_text(encoding='utf8').splitlines():
    if row and not row.startswith('#'):
        char, variant = row.split()[:2]
        if variant in mapping:
            mapping.setdefault(char,mapping[variant])
# Keep original surname characters in the text layer, even for glyph variants.
for char, standard in {'髙':'高','黄':'黃','蒋':'蔣','栁':'柳','隂':'陰','尒':'爾'}.items():
    if standard in mapping:
        mapping.setdefault(char,mapping[standard])
glyphs = {'.notdef':TTGlyphPen(None).glyph()}
cmap = {}
for char in sorted(letters):
    if char not in mapping:
        continue
    name = 'u%05X' % mapping[char]
    file = src/'glyphs'/(name+'.svg')
    if not file.exists():
        continue
    cmap[ord(char)] = name
    if name in glyphs:
        continue
    outline = ET.parse(file).getroot().find('{http://www.w3.org/2000/svg}path')
    pen = TTGlyphPen(None)
    parse_path(outline.attrib['d'],TransformPen(Cu2QuPen(pen,max_err=1.0),(1,0,0,-1,0,0)))
    glyphs[name] = pen.glyph()

# Supplement missing surnames only, from LXGWSeal-Regular.ttf v0.001-alpha.10.8.
supplement = TTFont(sys.argv[3])
assert supplement['head'].unitsPerEm == 1000
for char in sorted(letters):
    original = supplement.getBestCmap().get(ord(char))
    if ord(char) in cmap or not original:
        continue
    pen = TTGlyphPen(None)
    supplement.getGlyphSet()[original].draw(pen)
    name = 'extra%04X' % ord(char)
    glyphs[name] = pen.glyph()
    cmap[ord(char)] = name
builder = FontBuilder(1000,isTTF=True)
builder.setupGlyphOrder(list(glyphs))
builder.setupCharacterMap(cmap)
builder.setupGlyf(glyphs)
builder.setupHorizontalMetrics({k:(1000,getattr(v,'xMin',0)) for k,v in glyphs.items()})
builder.setupHorizontalHeader(ascent=880,descent=-120)
builder.setupNameTable(dict(familyName='Ren Wen Seal',styleName='Regular',fullName='Ren Wen Seal',
    psName='RenWenSeal-Regular',version='Version 1.0',licenseDescription='SIL Open Font License 1.1',
    copyright='Copyright (c) 2026 Kaiyuan Small Seal Font Contributors\n'+supplement['name'].getDebugName(0),vendorURL=SOURCE))
builder.setupOS2(sTypoAscender=880,sTypoDescender=-120,usWinAscent=880,usWinDescent=120,fsType=0)
builder.setupPost()
builder.font['head'].created = builder.font['head'].modified = 3850070400
builder.font.recalcTimestamp = False
builder.font.flavor = 'woff'
font.parent.mkdir(exist_ok=True)
builder.save(font.with_suffix('.woff'))
font.with_name(font.name+'-OFL.txt').write_text(supplement['name'].getDebugName(0)+'\n'+
    '\n'.join(line.rstrip() for line in (src/'OFL.txt').read_text(encoding='utf8').splitlines())+'\n',encoding='utf8')
credits = ('Ren Wen Seal · Surname subset of Kaiyuan Small Seal\n' + SOURCE +
    '\nGlyph names retain the source code points. See data/provenance/glyphs.csv upstream.\n\n' +
    (src/'THIRD_PARTY_NOTICES.md').read_text(encoding='utf8') + '\n' +
    (ucd/'LICENSE.txt').read_text(encoding='utf8') + '\n' +
    'Selected cmap variants adapted from BYVoid/OpenCC ef9748b6, SealVariants.txt (Apache-2.0)\n' +
    (opencc/'OpenCC-LICENSE').read_text(encoding='utf8'))
font.with_name(font.name+'-notices.txt').write_text(credits.rstrip()+'\n',encoding='utf8')
print(len(cmap),'mapped. Missing:', ''.join(sorted(letters-set(map(chr,cmap)))))
