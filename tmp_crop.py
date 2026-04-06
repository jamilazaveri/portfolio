from PIL import Image, ImageDraw

def find_components():
    img = Image.open('src/assets/original_collage.png').convert('RGB')
    bg_color = img.getpixel((5, 5))
    width, height = img.size

    # Create a binary mask
    mask = Image.new('1', (width, height), 0)
    def dist(c1, c2):
        return sum(abs(a-b) for a,b in zip(c1,c2))

    for y in range(height):
        for x in range(width):
            if dist(img.getpixel((x,y)), bg_color) > 30:
                mask.putpixel((x, y), 1)

    # Very naive flood fill component finding
    components = []
    visited = set()
    directions = [(1,0),(-1,0),(0,1),(0,-1)]

    for y in range(height):
        for x in range(width):
            if mask.getpixel((x, y)) == 1 and (x, y) not in visited:
                # new component
                q = [(x,y)]
                visited.add((x,y))
                min_x, max_x = x, x
                min_y, max_y = y, y
                while q:
                    cx, cy = q.pop()
                    if cx < min_x: min_x = cx
                    if cx > max_x: max_x = cx
                    if cy < min_y: min_y = cy
                    if cy > max_y: max_y = cy
                    
                    for dx, dy in directions:
                        nx, ny = cx+dx, cy+dy
                        if 0<=nx<width and 0<=ny<height:
                            if mask.getpixel((nx, ny)) == 1 and (nx, ny) not in visited:
                                visited.add((nx,ny))
                                q.append((nx,ny))
                
                # Filter small noise
                if (max_x - min_x) > 40 and (max_y - min_y) > 40:
                    components.append((min_x, min_y, max_x, max_y))

    # Crop and save
    idx = 1
    for box in components:
        comp_img = img.crop(box).convert("RGBA")
        datas = comp_img.getdata()
        newData = []
        for item in datas:
            if dist(item[:3], bg_color) < 30:
                newData.append((255, 255, 255, 0))
            else:
                newData.append(item)
        comp_img.putdata(newData)
        comp_img.save(f'src/assets/collage_part_{idx}.png')
        print(f"Saved src/assets/collage_part_{idx}.png")
        idx += 1

find_components()
