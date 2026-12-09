#!/usr/bin/env python3
"""PDFの各ページを assets/page-XX.webp に書き出す（既存の連番の続きから）。

使い方:
  pip install pymupdf pillow
  python tools/add_pdf.py 新しい作品.pdf
  python tools/add_pdf.py 新しい作品.pdf --pages 3-8    # 一部のページだけ
  python tools/add_pdf.py 新しい作品.pdf --start 39      # 開始番号を指定

実行後、portfolio.js の works に貼り付ける pages: [開始, 終了] を表示します。
"""
import argparse, io, re, sys
from pathlib import Path

import pymupdf as fitz  # PyMuPDF
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
WIDTH = 1500      # 書き出し幅(px)。既存画像と同じ
QUALITY = 80      # WebP品質


def next_number():
    nums = [int(m.group(1)) for p in ASSETS.glob("page-*.webp")
            if (m := re.fullmatch(r"page-(\d+)\.webp", p.name))]
    return max(nums, default=0) + 1


def parse_range(text, total):
    a, _, b = text.partition("-")
    a, b = int(a), int(b or a)
    if not (1 <= a <= b <= total):
        sys.exit(f"--pages は 1〜{total} の範囲で指定してください")
    return list(range(a - 1, b))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf")
    ap.add_argument("--pages", help="例: 3-8（省略時は全ページ）")
    ap.add_argument("--start", type=int, help="開始番号（省略時は既存の続き）")
    args = ap.parse_args()

    ASSETS.mkdir(exist_ok=True)
    doc = fitz.open(args.pdf)
    indices = parse_range(args.pages, len(doc)) if args.pages else list(range(len(doc)))
    start = args.start or next_number()

    for i, idx in enumerate(indices):
        page = doc[idx]
        zoom = WIDTH / page.rect.width
        pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
        img = Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
        out = ASSETS / f"page-{start + i:02d}.webp"
        img.save(out, "WEBP", quality=QUALITY, method=6)
        print(f"{out.name}  ({out.stat().st_size // 1024} KB)")

    end = start + len(indices) - 1
    print(f"\n完了: page-{start:02d} 〜 page-{end:02d}")
    print(f"portfolio.js の works に追加する作品に  pages: [{start}, {end}]  を指定してください。")
    print("サムネイル(assets/○○.webp)は別途用意し、image: '○○' で指定します。")


if __name__ == "__main__":
    main()
