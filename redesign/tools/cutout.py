import sys
from collections import deque
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGBA"); W, H = im.size; px = im.load()
T = 60  # pixels with min channel >= 255-T, connected to the border, are background
seen = bytearray(W*H); q = deque()
for x in range(W):
    q += [(x,0),(x,H-1)]
for y in range(H):
    q += [(0,y),(W-1,y)]
while q:
    x, y = q.popleft(); i = y*W+x
    if seen[i]: continue
    r,g,b,_ = px[x,y]; m = min(r,g,b)
    if m < 255-T: continue
    seen[i] = 1
    a = (255-m)/T  # soft edge: near-white -> transparent
    if a <= 0: px[x,y] = (0,0,0,0)
    else:  # un-mix white so edges don't halo on dark bg
        un = lambda c: max(0, min(255, round((c-255*(1-a))/a)))
        px[x,y] = (un(r),un(g),un(b),round(a*255))
    for nx, ny in ((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
        if 0<=nx<W and 0<=ny<H and not seen[ny*W+nx]: q.append((nx,ny))
im = im.crop(im.getbbox()); im.save(dst, optimize=True); print(dst, im.size)
