"""Old prints (Cleveland Museum of Art, CC0) in the site's one ink, cut out with scissors. usage: prints.py <folder of art-*.jpg> <out>"""
import sys
from concurrent.futures import ProcessPoolExecutor
from press import *
CROP={'shipper':(.03,.03,.97,.97),'giga':(.02,.13,.98,.98),'mintro':(.1,.07,.92,.88),'bean':(.02,.02,.98,.97),'nullapt':(.06,.09,.94,.95),'peeksy':(.02,.02,.97,.96),'tiximo':(.03,.02,.97,.97),'collabo':(.1,.1,.92,.87),'hq':(.2,.1,.82,.92),'wedding':(0,0,1,1),'launch':(.01,.02,.99,.955)}
def go(n):
    im=Image.open(f'{sys.argv[1]}/art-{n}.jpg').convert('RGB');w,h=im.size;c=CROP[n]
    im=im.crop((int(w*c[0]),int(h*c[1]),int(w*c[2]),int(h*c[3])));k=(1000 if n!='launch' else 1100)/im.height;im=im.resize((int(im.width*k),int(im.height*k)),3)
    g=np.asarray(im).astype(float)@[.32,.5,.18];g/=np.maximum(nd.gaussian_filter(nd.maximum_filter(g[::4,::4],25),30).repeat(4,0).repeat(4,1)[:g.shape[0],:g.shape[1]],60)
    g=tone(g,np.ones(g.shape,bool),2,90,.9,1.1,14)
    ink=np.clip((.30+.42*screen(g,7)-g)*4+.5,0,1);p=26;H,W=g.shape
    ink=np.pad(ink,p);rng=np.random.default_rng(len(n)*7+ord(n[0]))
    # four edges, a few straight snips each
    e=lambda m:[rng.uniform(.0,.75)*p for _ in range(m)]
    X=np.linspace(0,W+2*p,6);Y=np.linspace(0,H+2*p,6);t,r,b,l=e(6),e(6),e(6),e(6)
    poly=[(x,t[i]) for i,x in enumerate(X)]+[(W+2*p-r[i],y) for i,y in enumerate(Y)][1:-1]+[(x,H+2*p-b[i]) for i,x in enumerate(X)][::-1]+[(l[i],y) for i,y in enumerate(Y)][::-1][1:-1]
    a=Image.new('L',((W+2*p)*2,(H+2*p)*2));ImageDraw.Draw(a).polygon([(x*2,y*2) for x,y in poly],fill=255);a=np.asarray(a.resize((W+2*p,H+2*p),3))
    rgb=PAPER+(INK-PAPER)*ink[...,None];Image.fromarray(np.dstack([rgb,a]).astype(np.uint8)).save(f'{sys.argv[2]}/print-{n}.webp',quality=62,method=5,alpha_quality=70);return n,W,H
if __name__=='__main__':
    with ProcessPoolExecutor(5) as ex: print(list(ex.map(go,CROP)))
