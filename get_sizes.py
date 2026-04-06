import io, glob
from PIL import Image

for f in sorted(glob.glob('src/assets/extract_*.png')):
    with open(f, 'rb') as file:
        data = file.read()
    img = Image.open(io.BytesIO(data))
    print(f, img.size)
