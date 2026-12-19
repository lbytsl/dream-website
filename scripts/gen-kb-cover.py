# -*- coding: utf-8 -*-
"""生成「一文搞懂 Agent 知识库」文章封面。"""
import math
import os
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1792, 768
OUT_DIR = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "blog", "KnowledgeBase", "12-agent-knowledge-base-guide",
)
OUT = os.path.join(OUT_DIR, "cover.png")

FONT_REG = "C:/Windows/Fonts/NotoSansSC-Regular.ttf"
FONT_MED = "C:/Windows/Fonts/NotoSansSC-Medium.ttf"
FONT_BOLD = "C:/Windows/Fonts/NotoSansSC-Bold.ttf"
for p in (FONT_BOLD, FONT_MED, FONT_REG):
    if not os.path.exists(p):
        FONT_BOLD = FONT_MED = FONT_REG = "C:/Windows/Fonts/msyh.ttc"
        break

def font(path, size):
    return ImageFont.truetype(path, size)

# 深色背景 + 左暗右亮的横向渐变
img = Image.new("RGBA", (W, H), (9, 15, 28, 255))
px = img.load()
for y in range(H):
    for x in range(W):
        t = x / W
        r = int(9 + 10 * t)
        g = int(15 + 16 * t)
        b = int(30 + 34 * t)
        px[x, y] = (r, g, b, 255)

# 发光层：网格、连线、节点都画在这里再模糊叠加
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)

# 网格线
for gx in range(0, W, 64):
    gd.line([(gx, 0), (gx, H)], fill=(70, 110, 170, 26), width=1)
for gy in range(0, H, 64):
    gd.line([(0, gy), (W, gy)], fill=(70, 110, 170, 26), width=1)

# 右侧五大能力节点
nodes = [
    (1230, 150, "RAG", (86, 200, 255)),
    (1520, 120, "GraphRAG", (127, 140, 255)),
    (1660, 330, "LLM-Wiki", (94, 234, 212)),
    (1440, 470, "PageIndex", (255, 183, 94)),
    (1190, 400, "Ontology", (255, 120, 168)),
]
cx, cy = 1400, 320

# 中心连线
for nx, ny, _, c in nodes:
    gd.line([(cx, cy), (nx, ny)], fill=(*c, 150), width=3)

# 环形连线
order = [0, 1, 2, 3, 4, 0]
for i in range(len(order) - 1):
    x1, y1 = nodes[order[i]][0], nodes[order[i]][1]
    x2, y2 = nodes[order[i + 1]][0], nodes[order[i + 1]][1]
    gd.line([(x1, y1), (x2, y2)], fill=(90, 130, 200, 70), width=2)

# 中心核
for r, a in [(70, 40), (52, 70), (36, 120)]:
    gd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(96, 165, 255, a))
gd.ellipse([cx - 22, cy - 22, cx + 22, cy + 22], fill=(210, 232, 255, 230))

# 节点圆
for nx, ny, _, c in nodes:
    gd.ellipse([nx - 34, ny - 34, nx + 34, ny + 34], fill=(*c, 210))
    gd.ellipse([nx - 14, ny - 14, nx + 14, ny + 14], fill=(255, 255, 255, 230))

glow = glow.filter(ImageFilter.GaussianBlur(26))
img = Image.alpha_composite(img, glow)

# 清晰层：重画节点与连线
d = ImageDraw.Draw(img)
for nx, ny, _, c in nodes:
    d.line([(cx, cy), (nx, ny)], fill=(*c, 170), width=2)
for i in range(len(order) - 1):
    x1, y1 = nodes[order[i]][0], nodes[order[i]][1]
    x2, y2 = nodes[order[i + 1]][0], nodes[order[i + 1]][1]
    d.line([(x1, y1), (x2, y2)], fill=(110, 150, 220, 90), width=2)
for r, a in [(30, 210), (16, 255)]:
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(120, 180, 255, a))
d.ellipse([cx - 8, cy - 8, cx + 8, cy + 8], fill=(255, 255, 255, 255))
for nx, ny, _, c in nodes:
    d.ellipse([nx - 22, ny - 22, nx + 22, ny + 22], fill=(*c, 255))
    d.ellipse([nx - 7, ny - 7, nx + 7, ny + 7], fill=(255, 255, 255, 255))

# 节点文字标签
f_label = font(FONT_MED, 27)
for nx, ny, label, _ in nodes:
    tw = d.textlength(label, font=f_label)
    d.rounded_rectangle(
        [nx - tw / 2 - 16, ny + 30, nx + tw / 2 + 16, ny + 70],
        radius=10, fill=(10, 18, 34, 220), outline=(90, 130, 200, 180), width=1,
    )
    d.text((nx - tw / 2, ny + 37), label, font=f_label, fill=(220, 235, 255, 255))

# 左侧装饰竖条
d.rounded_rectangle([96, 250, 104, 560], radius=4, fill=(96, 165, 255, 255))

# 标题区
f_tag = font(FONT_MED, 30)
f_title1 = font(FONT_BOLD, 92)
f_title2 = font(FONT_BOLD, 92)
f_sub = font(FONT_REG, 34)
f_foot = font(FONT_REG, 28)

d.rounded_rectangle([96, 108, 300, 168], radius=14, fill=(38, 92, 168, 235))
d.text((120, 116), "深度指南", font=f_tag, fill=(235, 245, 255, 255))

d.text((92, 232), "一文搞懂", font=f_title1, fill=(244, 248, 255, 255))
d.text((92, 344), "Agent 知识库", font=f_title2, fill=(244, 248, 255, 255))

d.text((96, 480), "RAG · GraphRAG · LLM-Wiki · PageIndex · Ontology", font=f_sub, fill=(150, 190, 235, 255))
d.text((96, 540), "沿一条证据链，讲清五种能力如何分工", font=f_sub, fill=(176, 196, 220, 255))

d.line([(96, 624), (760, 624)], fill=(90, 130, 200, 160), width=2)
d.text((96, 652), "Dream · AI 开发者的知识轨道", font=f_foot, fill=(140, 165, 200, 255))

img.convert("RGB").save(OUT, "PNG", optimize=True)
print("saved:", OUT, os.path.getsize(OUT), "bytes")
