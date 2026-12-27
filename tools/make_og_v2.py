#!/usr/bin/env python3
"""2호기 전용 OG 이미지(1200×600 PNG)를 만듭니다.

  python3 tools/make_og_v2.py [--fonts 폰트폴더] [--serif 명조폰트] [--out 출력파일]

- 준비: pip install pillow
- 폰트 기본값: 저장소의 fonts/ 또는 저장소 옆의 ../fonts/ (NanumGothic)
- 제목은 Noto Serif CJK KR 이 있으면 쓰고, 없으면 NanumGothic ExtraBold 로 그립니다.
"""
import argparse
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
W, H, S = 1200, 600, 2          # 2배로 그린 뒤 줄여 글자 가장자리를 매끄럽게
HANJI, JADE, INK, SEAL = "#F6F1E6", "#2F6F62", "#241F1B", "#A6372C"
TITLE = ("2027년, 당신의 여덟 글자가", "건네는 첫마디")   # 이어 읽으면 정해진 제목 그대로
SUB = "한솔 명리상담소 · 무료 미리보기"
SERIF_PATHS = (
    "/usr/share/fonts/opentype/noto/NotoSerifCJK-Bold.ttc",
    "/System/Library/Fonts/Supplemental/AppleMyungjo.ttf",
)


def load_serif(path, size):
    """TTC 묶음이면 한국어(KR) 글꼴을 고릅니다."""
    first = None
    for i in range(12):
        try:
            f = ImageFont.truetype(str(path), size, index=i)
        except OSError:
            break
        first = first or f
        if "KR" in f.getname()[0]:
            return f
    if first is None:
        raise SystemExit(f"폰트를 읽지 못했습니다: {path}")
    return first


def hanji():
    """옅은 결과 섬유가 있는 한지 바탕. 난수 씨앗을 고정해 늘 같은 그림이 나옵니다."""
    rnd = random.Random(2027)
    w, h = W * S, H * S
    img = Image.new("RGB", (w, h), HANJI)
    noise = Image.frombytes("L", (W // 2, H // 2), bytes(rnd.randrange(118, 139) for _ in range(W * H // 4)))
    noise = noise.resize((w, h), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1))
    img = ImageChops.overlay(img, Image.merge("RGB", (noise,) * 3))
    fiber = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(fiber)
    for _ in range(230):
        x, y = rnd.randrange(w), rnd.randrange(h)
        pts = [(x, y)]
        for _ in range(5):
            x += rnd.randint(-34, 34)
            y += rnd.randint(-14, 14)
            pts.append((x, y))
        d.line(pts, fill=rnd.choice([(150, 128, 92, 26), (255, 255, 255, 90)]), width=2, joint="curve")
    img.paste(fiber, (0, 0), fiber)
    return img


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--fonts", type=Path, help="NanumGothic 폴더")
    ap.add_argument("--serif", type=Path, help="제목용 명조 폰트 파일")
    ap.add_argument("--out", type=Path, default=ROOT / "assets" / "og-v2.png")
    a = ap.parse_args()

    fonts = a.fonts or next((p for p in (ROOT / "fonts", ROOT.parent / "fonts")
                             if (p / "NanumGothic-Bold.ttf").exists()), None)
    if fonts is None:
        raise SystemExit("NanumGothic 폴더를 찾지 못했습니다. --fonts 로 알려 주세요.")
    serif = a.serif or next((Path(p) for p in SERIF_PATHS if Path(p).exists()), fonts / "NanumGothic-ExtraBold.ttf")
    sans = lambda n: ImageFont.truetype(str(fonts / "NanumGothic-Bold.ttf"), n * S)
    myeongjo = lambda n: load_serif(serif, n * S)

    img = hanji()
    d = ImageDraw.Draw(img)
    x0 = 90 * S

    # 가장자리 옥색 두 줄 테
    d.rectangle([28 * S, 28 * S, (W - 28) * S, (H - 28) * S], outline=JADE, width=2 * S)
    d.rectangle([36 * S, 36 * S, (W - 36) * S, (H - 36) * S], outline="#A9BFB4", width=S)

    # 브랜드
    d.text((x0, 104 * S), "한솔 명리상담소", font=myeongjo(30), fill=INK, anchor="ls")
    d.text((x0, 134 * S), "HANSOL MYEONGRI", font=sans(16), fill=JADE, anchor="ls")

    # 제목: 오른쪽 여백까지 들어가는 가장 큰 크기
    size = 90
    while max(d.textlength(t, font=myeongjo(size)) for t in TITLE) > (W - 180) * S:
        size -= 1
    title = myeongjo(size)
    d.text((x0, 280 * S), TITLE[0], font=title, fill=INK, anchor="ls")
    d.text((x0, 396 * S), TITLE[1], font=title, fill=INK, anchor="ls")

    # 옥색 선과 아래 줄
    d.rectangle([x0, 448 * S, x0 + 72 * S, 452 * S], fill=JADE)
    d.text((x0, 514 * S), SUB, font=sans(38), fill=JADE, anchor="ls")

    # 낙관: 한글 '한솔'(어느 폰트로 그려도 글자가 비지 않게)
    side = 104 * S
    stamp = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sd = ImageDraw.Draw(stamp)
    sd.rounded_rectangle([0, 0, side - 1, side - 1], radius=12 * S, fill=SEAL)
    sd.rounded_rectangle([7 * S, 7 * S, side - 7 * S, side - 7 * S], radius=7 * S, outline=HANJI, width=2 * S)
    sd.text((side / 2, side / 2), "한솔", font=myeongjo(40), fill=HANJI, anchor="mm")
    stamp = stamp.rotate(3, expand=True, resample=Image.BICUBIC)
    img.paste(stamp, ((W - 90) * S - stamp.width, 516 * S - stamp.height), stamp)

    a.out.parent.mkdir(parents=True, exist_ok=True)
    img.resize((W, H), Image.LANCZOS).save(a.out, optimize=True)
    print(f"{a.out} · {W}×{H} · 제목 {size}px · {serif.name}")


if __name__ == "__main__":
    main()
