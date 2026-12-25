"""Crumple a sheet of paper for real: stiff, irregular facets that can fold along their edges but never stretch.
usage: crumple.py <out.bin>
uint16 points, triangles, frames, 0 | uint16 triangle corners | int16 x,y,z per point per frame, times 20000. Sheet is 1.6 x 1."""
import sys
import numpy as np
from scipy.spatial import Delaunay
FR=38;rng=np.random.default_rng(int(sys.argv[2]) if len(sys.argv)>2 else 3)
# points: a jittered border, and an uneven scatter inside
pts=[(-.8,-.5),(.8,-.5),(-.8,.5),(.8,.5)]
for s in(-1,1):
    pts+=[(x+rng.uniform(-.02,.02),s*.5) for x in np.linspace(-.8,.8,18)[1:-1]]
    pts+=[(s*.8,y+rng.uniform(-.02,.02)) for y in np.linspace(-.5,.5,12)[1:-1]]
want=620
while len(pts)<want:
    c=np.c_[rng.uniform(-.77,.77,40),rng.uniform(-.47,.47,40)];q=np.array(pts)
    d=np.linalg.norm(c[:,None]-q[None],axis=2).min(1);b=c[d.argmax()] if rng.random()<.72 else c[(d>.017).argmax()];pts.append(tuple(b))
pts=np.array(pts);T=Delaunay(pts).simplices
a,b,c=pts[T[:,0]],pts[T[:,1]],pts[T[:,2]];ar=(b-a)[:,0]*(c-a)[:,1]-(b-a)[:,1]*(c-a)[:,0]
T=T[np.abs(ar)>1e-6];ar=ar[np.abs(ar)>1e-6];T[ar<0]=T[ar<0][:,::-1]
E=np.unique(np.sort(np.r_[T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]],axis=1),axis=0)
rest=np.c_[pts,np.zeros(len(pts))]
def batches(pairs,k):
    col=[]
    for (i,j),w in zip(pairs,k):
        for s,l in col:
            if i not in s and j not in s: s|={i,j};l.append((i,j,w));break
        else: col.append(({i,j},[(i,j,w)]))
    o=[]
    for s,l in col: i=np.array([q[0] for q in l]);j=np.array([q[1] for q in l]);o.append((i,j,np.linalg.norm(rest[i]-rest[j],axis=1),np.array([q[2] for q in l])))
    return o
B=batches(E,np.ones(len(E)))
# neighbouring facets resist folding, except along the odd crease that has already given way
opp={}
for t in T:
    for q in range(3): opp.setdefault(tuple(sorted((t[q],t[(q+1)%3]))),[]).append(t[(q+2)%3])
prs=[v for v in opp.values() if len(v)==2]
STIFF=float(sys.argv[3]) if len(sys.argv)>3 else .2
S2=batches(prs,np.where(rng.random(len(prs))<.16,.0,STIFF)*rng.uniform(.6,1.2,len(prs)))
P=rest.copy();P[:,2]=rng.normal(0,.004,len(P))
for A,f,p,h in zip(rng.uniform(0,np.pi,8),rng.uniform(.7,3.2,8),rng.uniform(0,6,8),rng.uniform(.004,.012,8)):
    P[:,2]+=h*np.sin((P[:,0]*np.cos(A)+P[:,1]*np.sin(A))*f*2*np.pi+p)
V=np.zeros_like(P);out=[rest.copy()];SUB=22
drag=rng.uniform(.75,1.25,len(P))
for f in range(1,FR):
    for s in range(SUB):
        t=(f-1+(s+1)/SUB)/(FR-1);V*=.5;Q=P+V
        k=(.00035+.0024*t*t+.0006*t)*drag                  # squeeze everything toward the middle, a bit unevenly
        Q[:,0]*=1-k*1.12;Q[:,1]*=1-k*.8;Q[:,2]*=1-.0016*t
        r=np.sqrt((Q*Q).sum(1))+1e-9;R=1.0-.76*t
        o=r>R;Q[o]*=(1-(1-R/r[o])*.12)[:,None]
        for it in range(16):
            for i,j,L,w in (S2+B if it%2==0 else B):
                d=Q[j]-Q[i];l=np.sqrt((d*d).sum(1))+1e-9;m=d*((l-L)/l*.5*w)[:,None];Q[i]+=m;Q[j]-=m
        V=Q-P;P=Q
    out.append(P-P.mean(0)*min(1,f/6))
A=np.array(out);st=[abs(np.linalg.norm(P[i]-P[j],axis=1)/L-1).mean() for i,j,L,w in B]
print('points',len(pts),'facets',len(T),'stretch',round(float(np.mean(st)),3),'size',[np.round(np.ptp(a[:,:2],axis=0),2).tolist() for a in A[::5]])
with open(sys.argv[1],'wb') as fh:
    np.array([len(pts),len(T),FR,0],'<u2').tofile(fh);T.astype('<u2').tofile(fh);np.clip(A*20000,-32767,32767).astype('<i2').tofile(fh)
