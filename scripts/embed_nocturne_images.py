"""Embed the generated Nocturne art into the Nocturne PDFs.

Each source image replaces an existing picture (same page position and size),
so the text and layout on top of it stay untouched.

Usage:  python scripts/embed_nocturne_images.py [--only name,name]
Needs:  pymupdf, pillow.
Reads:  output/nocturne-images/<file>   (see PROMPTS.md there)
Reads the base PDFs from tmp/nocturne-base/ and writes the illustrated ones to output/pdf/
"""
import io
import os
import sys

import pymupdf as p
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, 'output', 'nocturne-images')
PDF = os.path.join(ROOT, 'output', 'pdf')
BASE = os.path.join(ROOT, 'tmp', 'nocturne-base')  # text-complete PDFs without the new art (xrefs below refer to these)

# (pdf, file, xref in that pdf, target aspect ratio w/h)
PORTRAIT = 1654 / 2139
TARGETS = [
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'core-cover', 56, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch1-basics', 57, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch2-character', 58, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch3-bloodline', 59, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch4-moves', 60, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch5-magic', 61, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch6-world', 62, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch7-foes', 63, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch8-oracles', 64, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'ch9-gameplay', 51, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'appA-assets', 54, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'appB-sheets', 55, PORTRAIT),
    ('Oathbound_Nocturne_Core_Rulebook.pdf', 'vesper-map', 417, 1491 / 1055),
    ('Nocturne_Oathbound_Reference.pdf', 'ref-cover', 318, 1700 / 2200),
    ('Nocturne_Oathbound_Reference.pdf', 'ref-back', 59, 1700 / 2200),
    ('Nocturne_Oathbound_Reference.pdf', 'vesper-map', 74, 1491 / 1055),
]


def find(name):
    for ext in ('.jpg', '.jpeg', '.png', '.webp'):
        f = os.path.join(IMG, name + ext)
        if os.path.exists(f):
            return f
    return None


def prepared(path, ratio):
    im = Image.open(path).convert('L')  # the books are black and white
    w, h = im.size
    if w / h > ratio:  # too wide: crop the sides
        nw = int(h * ratio)
        im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:  # too tall: crop the bottom-heavy centre
        nh = int(w / ratio)
        im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    if im.width > 1700:
        im = im.resize((1700, int(1700 / im.width * im.height)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=84)
    return buf.getvalue()


def main():
    only = None
    if '--only' in sys.argv:
        only = set(sys.argv[sys.argv.index('--only') + 1].split(','))
    by_pdf = {}
    for pdf, name, xref, ratio in TARGETS:
        if only and name not in only:
            continue
        by_pdf.setdefault(pdf, []).append((name, xref, ratio))
    for pdf, items in by_pdf.items():
        path = os.path.join(PDF, pdf)
        doc = p.open(os.path.join(BASE, pdf))
        done = 0
        for name, xref, ratio in items:
            src = find(name)
            if not src:
                print('missing', name)
                continue
            first = next(pg for pg in doc if any(i[0] == xref for i in pg.get_images(full=True)))
            first.replace_image(xref, stream=prepared(src, ratio))
            done += 1
            print('replaced', name, 'in', pdf)
        if done:
            doc.save(path + '.tmp', garbage=4, deflate=True)
            doc.close()
            os.replace(path + '.tmp', path)
        else:
            doc.close()


if __name__ == '__main__':
    main()
