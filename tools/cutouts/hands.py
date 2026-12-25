import sys;sys.path.insert(0,'.')
from press import *
from concurrent.futures import ProcessPoolExecutor
O='public/wave/'  # run from the repo root
def go(n):
    im=Image.open(f'pose-{n}.png').convert('RGBA');a=np.array(im).astype(float)
    m=a[...,3]>128;m=nd.binary_opening(m,iterations=2)
    # facet the outline the way scissors would
    g=(a[...,:3]@[.32,.5,.18]);g[~m]=np.median(g[m]);g=nd.gaussian_filter(g,1.6)
    skin=m.copy();skin[1215:]=False
    s=tone(g,skin,3,93,.95,1.5,22);out,al=cut(s,m,11,13,seed=7)
    Image.fromarray(out).save(O+f'hand-{n}.webp',quality=82,method=5,alpha_quality=80)
    return n
def arm(n):
    im=Image.open(n+'.png');k=.72
    im.resize((int(im.width*k),int(im.height*k)),3).save(O+f'arm-{n}.webp',quality=80,method=5,alpha_quality=80);return n
if __name__=='__main__':
    import os;os.makedirs(O,exist_ok=True)
    with ProcessPoolExecutor(4) as ex:
        a=[ex.submit(go,n) for n in ['open','one','two','three','four','five','fist','pinch','shaka']]+[ex.submit(arm,n) for n in('plan','maker')]
        [f.result() for f in a]
    W=Image.new('RGB',(5*420,630*2),(42,65,144))
    for i,n in enumerate(['open','one','two','three','four','five','fist','pinch','shaka']):
        h=Image.open(O+f'hand-{n}.webp').resize((420,630),3);W.paste(h,(i%5*420,i//5*630),h)
    W.save('hands.png')
