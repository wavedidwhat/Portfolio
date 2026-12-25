"""Print a picture in one ink, then cut it out with scissors."""
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
INK=np.array([18,24,48.]);PAPER=np.array([244,246,250.])
def screen(g,pitch,ang=22):
    h,w=g.shape;y,x=np.mgrid[0:h,0:w];a=np.radians(ang)
    u=(x*np.cos(a)+y*np.sin(a))*2*np.pi/pitch;v=(-x*np.sin(a)+y*np.cos(a))*2*np.pi/pitch
    return .5+.25*(np.cos(u)+np.cos(v))
def tone(g,m,lo=3,hi=97,gamma=1.,sharp=.9,r=9):
    a,b=np.percentile(g[m],[lo,hi]);g=np.clip((g-a)/(b-a),0,1)
    g=np.clip(g+sharp*(g-nd.gaussian_filter(g,r)),0,1)**gamma
    return .07+.90*g
def cut(g,m,pitch,edge,seed=1,pad=None):
    """g 0..1 tone, m bool mask, both at final x2 size"""
    rng=np.random.default_rng(seed)
    t=screen(g,pitch);ink=np.clip((t-g)*pitch*.55+.5,0,1)          # dark tone, big dot
    ink*=nd.gaussian_filter(m.astype(float),1.2)
    # scissors: a wandering margin, in short straight snips
    d=nd.distance_transform_edt(~m)
    n=rng.random((g.shape[0]//110+3,g.shape[1]//110+3))
    n=nd.zoom(n,(g.shape[0]/n.shape[0],g.shape[1]/n.shape[1]),order=1)[:g.shape[0],:g.shape[1]]
    n=np.pad(n,((0,g.shape[0]-n.shape[0]),(0,g.shape[1]-n.shape[1])),'edge')
    al=np.clip((edge*(.65+.8*n)-d)*.8+.5,0,1)
    rgb=PAPER+(INK-PAPER)*ink[...,None]
    return np.dstack([rgb,al*255]).astype(np.uint8),al
