from PIL import Image
import glob
import math

def remove_bg(filepath, is_collage=False):
    try:
        img = Image.open(filepath).convert("RGBA")
    except:
        return
    pixels = img.load()
    width, height = img.size
    
    # We assume the background is roughly the color of the top-left pixel
    bg = pixels[0, 0]
    
    # if it's very dark, maybe it's not the background, check another corner
    if bg[0] < 200 and bg[1] < 200 and bg[2] < 200:
        bg = pixels[width-1, 0]
        
    for y in range(height):
        for x in range(width):
            p = pixels[x, y]
            # Euclidean distance
            dist = math.sqrt(sum((a - b)**2 for a, b in zip(p[:3], bg[:3])))
            # if color is very close to bg
            if dist < 45:
                pixels[x, y] = (p[0], p[1], p[2], 0)
    
    img.save(filepath.replace('.png', '_cutout.png'))

for f in glob.glob('src/assets/ex*.png') + ['src/assets/user_rose.png', 'src/assets/user_angel.png']:
    remove_bg(f)
    print("Processed", f)
