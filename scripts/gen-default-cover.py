# -*- coding: utf-8 -*-
"""生成通用兜底封面：文章未配图时由 build-stats.js 使用。"""
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1792, 768
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "static", "img", "blog-covers", "default-cover.png")

FONT_REG = "C:/Windows/Fonts/NotoSansSC-Regular.ttf"
FONT_MED = "C:/Windows/Fonts/NotoSansSC-Medium.ttf"
FONT_BOLD = "C:/Windows/Fonts/NotoSansSC-Bold.ttf"
for p in (FONT_BOLD, FONT_MED, FONT_REG):
    if not os.path.exists(p):
        FONT_BOLD = FONT_MED = FONT_REG = "C:/Windows/Fonts/msyh.ttc"
        break

def font(path, size):
    return ImageFont.truetype(path, size)

img = Image.new("RGBA", (W, H), (9, 15, 28, 255))
px = img.load()
for y in range(H):
    for x in range(W):
        t = x / W
        px[x, y] = (int(9 + 10 * t), int(15 + 16 * t), int(30 + 34 * t), 255)

glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
for gx in range(0, W, 64):
    gd.line([(gx, 0), (gx, H)], fill=(70, 110, 170, 26), width=1)
for gy in range(0, H, 64):
    gd.line([(0, gy), (W, gy)], fill=(70, 110, 170, 26), width=1)

import math
cx, cy = 1330, 384
ring_colors = [(96, 165, 255), (127, 140, 255), (94, 234, 212), (255, 183, 94)]
for i, c in enumerate(ring_colors):
    r = 120 + i * 46
    gd.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(*c, 55), width=2)
for ang in range(0, 360, 30):
    a = math.radians(ang)
    r1, r2 = 120, 258
    gd.line(
        [(cx + r1 * math.cos(a), cy + r1 * math.sin(a)),
         (cx + r2 * math.cos(a), cy + r2 * math.sin(a))],
        fill=(96, 150, 230, 40), width=2,
    )
for r, a in [(60, 50), (40, 90), (22, 150)]:
    gd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(96, 165, 255, a))
glow = glow.filter(ImageFilter.GaussianBlur(24))
img = Image.alpha_composite(img, glow)

d = ImageDraw.Draw(img)
d.rounded_rectangle([96, 250, 104, 560], radius=4, fill=(96, 165, 255, 255))
f_tag = font(FONT_MED, 30)
f_title = font(FONT_BOLD, 96)
f_sub = font(FONT_REG, 36)
f_foot = font(FONT_REG, 28)

d.rounded_rectangle([96, 108, 236, 168], radius=14, fill=(38, 92, 168, 235))
d.text((120, 116), "深度文章", font=f_tag, fill=(235, 245, 255, 255))
d.text((92, 250), "Dream", font=f_title, fill=(244, 248, 255, 255))
d.text((92, 366), "技术文章", font=f_title, fill=(244, 248, 255, 255))
d.text((96, 510), "从阅读抵达实践", font=f_sub, fill=(150, 190, 235, 255))
d.line([(96, 590), (760, 590)], fill=(90, 130, 200, 160), width=2)
d.text((96, 618), "Dream · AI 开发者的知识轨道", font=f_foot, fill=(140, 165, 200, 255))

os.makedirs(os.path.dirname(OUT), exist_ok=True)
img.convert("RGB").save(OUT, "PNG", optimize=True)
print("saved:", OUT, os.path.getsize(OUT), "bytes")
