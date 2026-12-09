# Draws the podcast cover art (cover.png, 3000x3000). Runs automatically on GitHub.
from PIL import Image, ImageDraw, ImageFont
import os

S = 3000
BG, LIGHT, MUTED = (47, 93, 98), (232, 240, 239), (190, 212, 210)
img = Image.new("RGB", (S, S), BG)
d = ImageDraw.Draw(img)

def font(names, size):
    for n in names:
        for folder in ("/usr/share/fonts/truetype/dejavu", "/usr/share/fonts/truetype/liberation"):
            p = os.path.join(folder, n)
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    return ImageFont.load_default(size)

serif = lambda s: font(["DejaVuSerif-Bold.ttf", "LiberationSerif-Bold.ttf"], s)
sans = lambda s: font(["DejaVuSans.ttf", "LiberationSans-Regular.ttf"], s)

def center(text, f, y, fill):
    w = d.textbbox((0, 0), text, font=f)[2]
    d.text(((S - w) / 2, y), text, font=f, fill=fill)

cx = S // 2
d.rectangle([cx - 45, 520, cx + 45, 1180], fill=LIGHT)   # cross
d.rectangle([cx - 260, 700, cx + 260, 790], fill=LIGHT)
center("Sermons", serif(400), 1400, (255, 255, 255))
center("Church of Christ", sans(190), 1980, LIGHT)
center("in Green Hills", sans(190), 2200, LIGHT)
center("Nashville, Tennessee", sans(120), 2560, MUTED)
img.save("cover.png", optimize=True)
print("cover.png written")
