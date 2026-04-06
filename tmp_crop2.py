import io
from PIL import Image

def extract():
    with open('src/assets/original_collage.png', 'rb') as f:
        data = f.read()
    img = Image.open(io.BytesIO(data)).convert('RGBA')
    width, height = img.size
    bg_color = img.getpixel((5, 5))

    pixels = img.load()
    mask = [[False]*width for _ in range(height)]
    
    def dist(c1, c2):
        return sum(abs(a-b) for a,b in zip(c1[:3], c2[:3]))
        
    for y in range(height):
        for x in range(width):
            if dist(pixels[x, y], bg_color) > 30:
                mask[y][x] = True

    components = []
    visited = [[False]*width for _ in range(height)]
    
    for y in range(height):
        for x in range(width):
            if mask[y][x] and not visited[y][x]:
                q = [(x,y)]
                visited[y][x] = True
                min_x, max_x = x, x
                min_y, max_y = y, y
                while q:
                    cx, cy = q.pop()
                    if cx < min_x: min_x = cx
                    if cx > max_x: max_x = cx
                    if cy < min_y: min_y = cy
                    if cy > max_y: max_y = cy
                    
                    for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]:
                        nx,ny = cx+dx,cy+dy
                        if 0<=nx<width and 0<=ny<height:
                            if mask[ny][nx] and not visited[ny][nx]:
                                visited[ny][nx] = True
                                q.append((nx,ny))
                
                if (max_x - min_x) > 50 and (max_y - min_y) > 50:
                    components.append((min_x, min_y, max_x+1, max_y+1))
                    
    idx = 1
    for box in components:
        comp_img = img.crop(box)
        new_data = []
        for p in comp_img.getdata():
            if dist(p, bg_color) < 40:
                new_data.append((255, 255, 255, 0))
            else:
                new_data.append(p)
        comp_img.putdata(new_data)
        out_name = f'src/assets/extract_{idx}.png'
        comp_img.save(out_name)
        print("Saved", out_name)
        idx += 1

extract()
