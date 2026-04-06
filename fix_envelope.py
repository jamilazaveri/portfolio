import io, math, sys
from PIL import Image

f = "src/assets/envelope_cutout.png"
with open(f, 'rb') as file:
    data = file.read()
img = Image.open(io.BytesIO(data)).convert("RGBA")
pixels = img.load()
w, h = img.size
# Top left pixel is likely pure white background
bg = pixels[0, 0]
if bg[0]<200: bg = (255,255,255,255) # fallback if not white

for y in range(h):
    for x in range(w):
        p = pixels[x, y]
        if math.sqrt((p[0]-bg[0])**2 + (p[1]-bg[1])**2 + (p[2]-bg[2])**2) < 25:
            pixels[x, y] = (p[0], p[1], p[2], 0)
img.save(f)
print("Extracted envelope!")
