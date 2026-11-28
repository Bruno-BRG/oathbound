"""Match illustrated pages and equipment supplements to each book's interior type.

Requires PyMuPDF. Supply distinct input and output paths.
"""

import argparse
from collections import Counter
from pathlib import Path
import re
import unicodedata

import pymupdf as pdf


def blocks(page):
    flags = pdf.TEXTFLAGS_DICT & ~pdf.TEXT_PRESERVE_IMAGES
    return [block["lines"] for block in page.get_text("dict", flags=flags)["blocks"] if "lines" in block]


def illustrated(span):
    return span["font"].startswith("EB-Garamond") and span["size"] > 10


def choose_type(span, supplement, waystone):
    name = span["font"]
    size = span["size"]
    if name.startswith("Times"):
        return "regular", 9.2 if waystone else 9.5
    if supplement:
        if name == "Helvetica-Bold":
            if 8 <= size < 8.5:
                return "label", size
            return "heading", 22 if size > 18 else 13 if size > 10 else size
        return "label", size
    if name.startswith("EB-Garamond") and size > 10:
        style = name.removeprefix("EB-Garamond").strip("-").lower() or "regular"
        return style, 9.5
    if name == "Lato-Bold":
        return "heading", 17 if size >= 11 else 10
    return "regular", 9.5


def words(text):
    text = unicodedata.normalize("NFKC", text).casefold()
    return Counter(re.findall(r"\w+", text))


def edit_page(page, fonts, supplement, waystone, patched_body):
    paragraphs = blocks(page)
    def target(span):
        if patched_body:
            return span["font"].startswith("Times")
        return illustrated(span) or span["font"] == "Lato-Bold"

    if not supplement and not any(target(span) for block in paragraphs for line in block for span in line["spans"]):
        return False
    retyped = []
    compact = not supplement and not patched_body and not page.get_image_info() and all(
        drawing["rect"].y0 > 735 for drawing in page.get_drawings()
    )
    shifts = {False: 0, True: 0}
    for paragraph in paragraphs:
        is_body = lambda line: any(illustrated(span) for span in line["spans"])
        first_y = paragraph[0]["spans"][0]["origin"][1]
        last_y = paragraph[-1]["spans"][0]["origin"][1]
        right_column = paragraph[0]["spans"][0]["origin"][0] >= 310
        uniform_lines = (
            not supplement and len(paragraph) > 1 and all(is_body(line) for line in paragraph)
            and 12 <= (last_y - first_y) / (len(paragraph) - 1) <= 15
        )
        for index, line in enumerate(paragraph):
            if not supplement and not any(target(span) for span in line["spans"]):
                continue
            add_line(page, line, fonts, retyped, supplement, waystone, first_y + 11.5 * index if uniform_lines else None,
                     shifts[right_column] if compact else 0)
        if compact and uniform_lines:
            shifts[right_column] += last_y - first_y - 11.5 * (len(paragraph) - 1)

    page.apply_redactions(images=0, graphics=0)
    for x, y, runs, factor in retyped:
        writer = pdf.TextWriter(page.rect)
        origin = pdf.Point(x, y)
        for font, size, text in runs:
            writer.append((x, y), text, font=font, fontsize=size)
            x += font.text_length(text, fontsize=size)
        writer.write_text(page, color=(0.06, 0.06, 0.06), morph=(origin, pdf.Matrix(factor, 1)))
    return True


def add_line(page, line, fonts, retyped, supplement, waystone, baseline, shift):
    spans = line["spans"]
    x, y = spans[0]["origin"]
    if not supplement and not 40 < y < 735:
        return
    limit = 303 if x < 310 else 568
    right = line["bbox"][2]
    runs = []
    for span in spans:
        style, size = choose_type(span, supplement, waystone)
        content = span["text"].upper() if supplement and style == "heading" else span["text"]
        for char in content:
            font = next((fonts[key] for key in (style, "regular", "fallback")
                         if fonts[key].has_glyph(ord(char))), None)
            if font is None:
                raise ValueError(f"Unsupported character {char!r} on page {page.number + 1}")
            if runs and runs[-1][0] is font and runs[-1][1] == size:
                runs[-1][2] += char
            else:
                runs.append([font, size, char])
    total = sum(font.text_length(text, fontsize=size) for font, size, text in runs)
    factor = min(1, (max(limit, right) - x) / total) if total else 1
    retyped.append((x, (y if baseline is None else baseline) - shift, runs, factor))
    page.add_redact_annot(pdf.Rect(x - 0.25, y - 0.8, right + 0.25, y + 0.35), fill=False, cross_out=False)


def normalize(source, target):
    if source.resolve() == target.resolve():
        raise ValueError("Use a separate output path.")
    pdf.TOOLS.set_small_glyph_heights(True)
    with pdf.open(source) as doc:
        waystone = len(doc) < 100
        known = {entry[3].split("+", 1)[-1]: entry[0] for entry in doc[3 if waystone else 9].get_fonts()}
        names = {"regular": "EB-Garamond", "heading": "Archivo Black Regular", "label": "Lato"} if waystone else {
            "regular": "Body", "italic": "Body-Italic", "bold": "Body-Bold",
            "bold-italic": "Body-Bold-Italic", "heading": "Head-Ultra-Bold-Condensed", "label": "Body",
        }
        fonts = {key: pdf.Font(fontbuffer=doc.extract_font(known[name])[3])
                 for key, name in names.items()}
        fonts["fallback"] = pdf.Font("tiro")
        edited = []
        for page in doc:
            supplement = page.number >= len(doc) - 2 and "EQUIPMENT SUPPLEMENT" in page.get_text()
            patched_body = page.number + 1 in ({3, 8} if waystone else {25, 27})
            if waystone and not supplement and not patched_body:
                continue
            before = words(page.get_text())
            if not edit_page(page, fonts, supplement, waystone, patched_body):
                continue
            after = words(page.get_text())
            if before != after:
                raise ValueError(f"Text changed on page {page.number + 1}: {before - after}, {after - before}")
            edited.append(page.number + 1)
        doc.subset_fonts()
        doc.save(target, garbage=3, deflate=True)
        print("Normalized pages:", ", ".join(map(str, edited)))


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("source", type=Path)
    cli.add_argument("target", type=Path)
    args = cli.parse_args()
    normalize(args.source, args.target)
