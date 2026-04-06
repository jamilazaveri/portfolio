import io, glob, math
from PIL import Image

def fix(f):
    try:
        with open(f, 'rb') as file:
            data = file.read()
        img = Image.open(io.BytesIO(data)).convert("RGBA")
        pixels = img.load()
        bg = pixels[0, 0]
        if bg[0]<150 and bg[1]<150 and bg[2]<150: bg = (245,245,245,255)
        w, h = img.size
        for y in range(h):
            for x in range(w):
                p = pixels[x, y]
                if math.sqrt((p[0]-bg[0])**2 + (p[1]-bg[1])**2 + (p[2]-bg[2])**2) < 35:
                    pixels[x, y] = (p[0], p[1], p[2], 0)
        img.save(f)
        print("Fixed", f)
    except Exception as e: pass

for name in glob.glob('src/assets/ex*.png') + ['src/assets/user_rose.png', 'src/assets/user_angel.png']:
    fix(name)
