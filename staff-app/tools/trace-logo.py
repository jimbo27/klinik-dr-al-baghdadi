# Trace the clinic's 180px "DR" logo into a crisp vector shape (two colours on white).
import numpy as np, potrace
from PIL import Image
a=np.asarray(Image.open('/tmp/ico/touch.png').convert('RGB')).astype(float)
W=np.array([255,255,255.]);NAVY=np.array([14,62,150.]);CYAN=np.array([0,164,196.])
# each pixel = white + n·(navy−white) + c·(cyan−white); solve for n and c
M=np.stack([NAVY-W,CYAN-W],1)
sol=np.clip((a-W).reshape(-1,3)@np.linalg.pinv(M).T,0,1).reshape(180,180,2)
def cover(c):
    return sol[...,0] if c is NAVY else sol[...,1]
def _old(c):
    # how much of each pixel is this colour, from its distance along the white→colour line
    d=c-W;t=((a-W)@d)/(d@d)
    other=CYAN if c is NAVY else NAVY
    closer=np.linalg.norm(a-c,axis=2)<=np.linalg.norm(a-other,axis=2)
    return np.clip(t,0,1)*closer
K=8
out=[]
for name,c,hexc in [('navy',NAVY,'#0E3E96'),('cyan',CYAN,'#00A4C4')]:
    from PIL import ImageFilter
    m=Image.fromarray((cover(c)*255).astype(np.uint8)).resize((180*K,180*K),Image.BICUBIC).filter(ImageFilter.GaussianBlur(K*1.1))
    bm=potrace.Bitmap(np.asarray(m)<=127)
    path=bm.trace(turdsize=20,alphamax=1.15,opticurve=True,opttolerance=0.6)
    d=[]
    f=lambda p:f"{p.x/K:.2f} {p.y/K:.2f}"
    for cv in path:
        d.append("M"+f(cv.start_point))
        for s in cv.segments:
            if s.is_corner: d.append("L"+f(s.c)+" L"+f(s.end_point))
            else: d.append("C"+f(s.c1)+" "+f(s.c2)+" "+f(s.end_point))
        d.append("Z")
    out.append(f'<path fill="{hexc}" fill-rule="evenodd" d="{" ".join(d)}"/>')
open('logo-paths.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#fff"/>'+"".join(out)+'</svg>')
print('ok', sum(len(o) for o in out))
