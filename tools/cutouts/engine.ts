/**
 * The hand and the sea.
 *
 * One fragment shader, no assets. The hand is a signed-distance field: a palm,
 * a forearm and fifteen finger bones. Joint positions are solved here on the
 * CPU from a pose (how curled each finger is) and sprung, so any gesture can
 * melt into any other. The shader only has to draw what it is told.
 *
 * The hand is lit like a real one: pale palm, darker back, creases, nails and
 * soft shadow, with the sky's indigo catching its edge. The sea is engraved:
 * there, light decides how thick each line is, never how grey a pixel is.
 */

export type Gesture =
  | "open" | "one" | "two" | "three" | "four" | "five"
  | "fist" | "pinch" | "shaka";

/** thumb, index, middle, ring, little. 0 is straight, 1 is fully curled */
const CURLS: Record<Gesture, [number, number, number, number, number]> = {
  open: [0, 0.05, 0.03, 0.05, 0.08],
  one: [1, 0, 1, 1, 1],
  two: [1, 0, 0, 1, 1],
  three: [1, 0, 0, 0, 1],
  four: [1, 0.02, 0, 0, 0.04],
  five: [0, 0.02, 0, 0.02, 0.04],
  fist: [1, 1, 1, 1, 1],
  pinch: [0.62, 0.52, 0.12, 0.06, 0.02],
  shaka: [0, 1, 1, 1, 0],
};
const SPREAD: Partial<Record<Gesture, number>> = { two: 1.5, five: 1.35, open: 1.15, shaka: 1.6 };

export interface Scene {
  gesture: Gesture;
  /** horizontal position of the hand, -0.5 to 0.5 of the canvas width */
  x: number;
  /** horizon height, as a fraction of the canvas from the bottom */
  horizon: number;
  /** 1 fits a hand and forearm in the canvas height */
  zoom: number;
  /** whether it says hello every few seconds on its own */
  greets: boolean;
  /**
   * Two hands reaching for each other over the water: a blueprint from the
   * left, a living hand from the right. When they touch, the blueprint wakes.
   */
  duo?: boolean;
  onTouch?: () => void;
}

export interface HandHandle {
  set(next: Partial<Scene>): void;
  /** make it wave now, harder than usual */
  wave(): void;
  destroy(): void;
}

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

const FRAG = `#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 uRes; uniform float uT, uX, uHor, uZoom;
uniform vec4 uJ[20];
uniform mat3 uR;
uniform vec3 uP;
uniform float uFold;
uniform vec4 uKit;   // life (0 blueprint, 1 flesh), wrist bend, arm length, draw the sea?
uniform vec4 uDip;   // where the water is disturbed (x, z), how much, dark sleeve?
uniform vec4 uTouch; // contact point on screen, seconds since touch, spark

const vec3 INK  = vec3(.071,.094,.188);
const vec3 DYE  = vec3(.094,.145,.340);
const vec3 LINE = vec3(.835,.867,.925);
const vec3 PALM = vec3(.585,.385,.290);
const vec3 BACK = vec3(.300,.172,.130);
const vec3 WAVE = vec3(.165,.255,.565);

float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float bone(vec3 p,vec4 a,vec4 b){
  vec3 pa=p-a.xyz,ba=b.xyz-a.xyz;
  float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);
  return length(pa-ba*h)-mix(a.w,b.w,h);
}
// a finger bone with flesh on it: fuller between the joints than at them
float pad(vec3 p,vec4 a,vec4 b,float k){
  vec3 pa=p-a.xyz,ba=b.xyz-a.xyz;
  float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);
  return length(pa-ba*h)-mix(a.w,b.w,h)-k*h*h*(1.-h)*(1.-h)*16.;
}
float finger(vec3 p,vec4 a,vec4 b,vec4 c,vec4 d){
  return smin(smin(pad(p,a,b,.007),pad(p,b,c,.008),.022),pad(p,c,d,.004),.022);
}
float blob(vec3 p,vec3 c,vec3 r){
  vec3 q=(p-c)/r; float k=length(q);
  return (k-1.)*min(r.x,min(r.y,r.z));
}
// below the wrist the arm may set off at an angle
vec3 bent(vec3 p){p.z-=uKit.y*max(-p.y-.02,0.);return p;}
float hand(vec3 p){
  vec3 f=bent(p); f.z*=1.25;
  float arm=bone(f,vec4(0.,-uKit.z,0.,.25),vec4(0.,.06,0.,.190));
  if(p.y<-.28)return arm;                 // nothing but arm down here
  // the palm is thin; its mounds do the work and leave a hollow between them
  vec3 q=p-vec3(-.005,.46,-.01);
  q.x/=mix(.74,1.02,smoothstep(-.42,.30,q.y));
  vec3 b=abs(q)-vec3(.285,.33,.012);
  float d=length(max(b,0.))+min(max(b.x,max(b.y,b.z)),0.)-.108;
  d=smin(d,blob(p,vec3(.205,.27,.055),vec3(.170,.270,.150)),.10);   // thumb mound
  d=smin(d,blob(p,vec3(-.225,.27,.035),vec3(.140,.290,.135)),.10);  // heel
  d=smin(d,bone(p,vec4(.285,.765,.035,.108),vec4(-.275,.700,.030,.100)),.07);
  // wrist and forearm, oval in section
  d=smin(d,arm,.17);
  // neighbours only blend low down, where the webbing is
  float w=mix(.050,.004,smoothstep(.80,1.02,p.y));
  float g=finger(p,uJ[4],uJ[5],uJ[6],uJ[7]);
  g=smin(g,finger(p,uJ[8],uJ[9],uJ[10],uJ[11]),w);
  g=smin(g,finger(p,uJ[12],uJ[13],uJ[14],uJ[15]),w);
  g=smin(g,finger(p,uJ[16],uJ[17],uJ[18],uJ[19]),w);
  d=smin(d,g,.060);
  return smin(d,finger(p,uJ[0],uJ[1],uJ[2],uJ[3]),.075);
}
// a loose sleeve, open at the top so the wrist sits inside it
float sleeve(vec3 p){
  float y=-.33-p.y;                       // distance below the hem
  if(y<-.12)return -y*.82;
  p=bent(p);                // well above it: how far down is enough
  float a=atan(p.x,p.z);
  float r=.285+.050*y+.012*sin(a*3.+y*7.)*smoothstep(0.,.35,y)
         +.010*sin(y*19.+a*2.)*smoothstep(.10,.5,y);
  float k=length(p.xz*vec2(1.,1.10));
  float wall=abs(k-r)-.016;
  vec2 c=vec2(wall,-y);
  return (length(max(c,0.))+min(max(c.x,c.y),0.)-.008)*.82;
}
float body(vec3 p){return min(hand(p),sleeve(p));}

// distance from a surface point to a bone, as seen by the eye
float seen(vec3 p,vec3 v,vec3 a,vec3 b){
  vec3 pa=p-a,ba=b-a; pa-=v*dot(pa,v); ba-=v*dot(ba,v);
  return length(pa-ba*clamp(dot(pa,ba)/max(dot(ba,ba),1e-5),0.,1.));
}
float line(float d,float w){return exp(-d*d/(w*w));}
// the way a finger's soft side faces, for the bone pointing along dir
vec3 softSide(int i,vec3 d0,vec3 dir){
  if(i==0){
    vec3 v=mix(vec3(-.55,.10,.84),vec3(.05,-.30,-1.),clamp(uFold,0.,1.));
    return normalize(v-dir*dot(v,dir));
  }
  return normalize(cross(vec3(d0.y,-d0.x,0.),dir));
}
// how deep a skin crease is here, 0 to 1
float crease(vec3 p){
  float k=0., df=1e3;
  for(int i=0;i<5;i++){
    vec4 a=uJ[i*4],b=uJ[i*4+1],c=uJ[i*4+2],d=uJ[i*4+3];
    float own=min(min(bone(p,a,b),bone(p,b,c)),bone(p,c,d));
    df=min(df,own);
    if(own<.03){
      vec3 u=normalize(b.xyz-a.xyz),v=normalize(c.xyz-b.xyz),w=normalize(d.xyz-c.xyz);
      vec3 pb=p-b.xyz,pc=p-c.xyz,mb=normalize(u+v),mc=normalize(v+w);
      vec3 qb=softSide(i,u,mb),qc=softSide(i,u,mc);
      // creases bow a little and fade before they get round the back
      float fb=dot(pb,qb)/b.w, fc=dot(pc,qc)/c.w;
      float sb=dot(pb,mb)+.012*fb, sc=dot(pc,mc)+.010*fc;
      float kb=max(.85*line(sb-.008,.0085),.38*line(sb+.022,.007))*smoothstep(-.1,.75,fb);
      float kc=.62*line(sc,.0085)*smoothstep(-.1,.75,fc);
      // knuckle wrinkles on the back
      kb+=.35*(line(sb-.020,.008)+line(sb,.008)+line(sb+.020,.008))*smoothstep(.2,.9,-fb);
      float ko=max(kb*(1.-smoothstep(1.1,1.6,length(pb)/b.w)),kc*(1.-smoothstep(1.1,1.6,length(pc)/c.w)));
      k=max(k,ko*(1.-smoothstep(.0,.03,own)));
    }
    if(i>0&&p.z>0.){                      // where the finger meets the palm
      vec3 w=normalize(b.xyz-a.xyz), pa=p-a.xyz; float s=dot(pa,w);
      k=max(k,.65*line(s-.120+.35*dot(pa.xy,vec2(w.y,-w.x))*dot(pa.xy,vec2(w.y,-w.x))*4.,.0095)
        *(1.-smoothstep(.07,.125,length(pa.xy-w.xy*s)))*smoothstep(.03,.08,p.z)*smoothstep(.5,.9,w.y));
    }
  }
  if(p.z>0.){
    // heart, head and life lines, then the bracelet at the wrist
    float f=smoothstep(.02,.08,p.z)*(1.-smoothstep(.20,.26,p.z))*smoothstep(.0,.03,df);
    float h=max(p.x+.10,0.); h=p.y-(.640+1.05*h*h);
    k=max(k,f*.85*line(h,.0105)*smoothstep(-.38,-.24,p.x)*(1.-smoothstep(.10,.23,p.x)));
    h=p.y-(.490+.16*p.x-.42*(p.x-.3)*(p.x-.3)+.008*sin(p.x*21.));
    k=max(k,f*.7*line(h,.0100)*smoothstep(-.27,-.05,p.x)*(1.-smoothstep(.30,.37,p.x)));
    h=length((p.xy-vec2(.375,.150))*vec2(1.,.84))-.345+.006*sin(p.y*15.);
    k=max(k,f*.9*line(h,.0115)*(1.-smoothstep(.31,.37,p.x))*smoothstep(-.06,.16,p.y));
    k=max(k,f*.45*line(p.y+.075+.25*p.x*p.x,.010)*(1.-smoothstep(.09,.18,abs(p.x))));
    k=max(k,f*.25*line(p.y+.125-.20*p.x*p.x,.009)*(1.-smoothstep(.06,.16,abs(p.x))));
  }
  return min(k,1.);
}
float skinAt(vec3 p){return hand(p)+.0058*crease(p);}

float sea(vec2 p){
  float t=uT, fall=1./(1.+.012*dot(p,p));
  float h=.150*sin(p.x*.85+p.y*.55+t*.9)
         +.085*sin(p.x*-1.45+p.y*1.15+t*1.25)
         +.045*sin(p.x*2.7+p.y*2.1-t*1.6);
  // the arm pushes the water up and sends rings out
  float r=length(p-uDip.xy);
  h+=uDip.z*(.20*exp(-r*r*3.2)+.055*sin(r*8.5-t*3.4)*exp(-r*.95));
  return h*fall;
}
float stripe(float ph,float w){
  float f=max(fwidth(ph),1e-4);
  float d=abs(fract(ph)-.5)*2.;
  float s=smoothstep(1.-w-f*1.6,1.-w+f*1.6,d);
  return mix(s,w,smoothstep(.35,.9,f)); // too fine to resolve: use the average
}
// lay a colour over what is there, keeping edges clean over nothing
void over(inout vec3 col,inout float al,vec3 c,float a){
  float o=a+al*(1.-a);
  col=(c*a+col*al*(1.-a))/max(o,1e-4); al=o;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-vec2(.5*uRes.x,uHor*uRes.y))/uRes.y;
  uv.x-=uX*uRes.x/uRes.y;
  vec3 ro=vec3(0.,.66,6.);
  vec3 rd=normalize(vec3(uv,-1.6*uZoom));
  float px=1./(uRes.y*1.6*uZoom);
  vec3 lit=normalize(vec3(-.55,.62,.62));

  // sea: start on the flat plane, then relax onto the waves
  float ts=1e5;
  if(uKit.w>.5&&rd.y<-.0015){
    float t=(ro.y-.2)/-rd.y;
    for(int i=0;i<14;i++){vec3 p=ro+rd*t;t+=(p.y-sea(p.xz))/(.42-rd.y);}
    ts=t;
  }
  // hand: only march rays that can reach it
  float th=1e5, near=1e5, tn=6.;
  vec3 lo=uR*(ro-uP), ld=uR*rd;   // world to hand space
  // the box the hand lives in: most of the screen misses it and stops here
  float bz=uKit.y*uKit.z;
  vec3 ia=(vec3(-.72,-uKit.z,-.36+min(bz,0.))-lo)/ld, ib=(vec3(.98,2.06,.80+max(bz,0.))-lo)/ld;
  vec3 lo3=min(ia,ib), hi3=max(ia,ib);
  float t0=max(max(lo3.x,lo3.y),max(lo3.z,.1)), t1=min(min(hi3.x,hi3.y),min(hi3.z,ts+.05));
  if(t0<t1){
    float t=t0;
    for(int i=0;i<44;i++){
      float d=body(lo+ld*t);
      if(d/t<near){near=d/t;tn=t;}
      if(d<.0008*t){th=t;break;}
      t+=d*.95; if(t>t1)break;
    }
  }

  vec3 col=vec3(0.); float al=0.;
  if(ts<1e4){
    vec3 p=ro+rd*ts; float e=.02+.004*ts;
    float h=sea(p.xz);
    vec3 n=normalize(vec3(h-sea(p.xz+vec2(e,0.)),e,h-sea(p.xz+vec2(0.,e))));
    float l=clamp(dot(n,normalize(vec3(-.6,.45,.45))),0.,1.);
    float ph=log(6.4-p.z)*15.+h*5.;
    float w=mix(.06,.62,smoothstep(.38,.92,l));
    float r=length(p.xz-uDip.xy);
    w=mix(w,.8,.55*uDip.z*exp(-r*r*5.));
    col=mix(DYE,LINE,stripe(ph,w)*mix(.95,.5,smoothstep(8.,60.,ts)));
    al=smoothstep(.0015,.0015+px*2.5,-rd.y);
  }
  // the touch rings out across the sky
  if(uTouch.z<6.&&ts>1e4){
    float q=length(uv-uTouch.xy), k=0.;
    for(int i=0;i<4;i++){
      float R=(uTouch.z-float(i)*.32)*.30;
      if(R>0.)k=max(k,(1.-smoothstep(1.1,2.3,abs(q-R)*uRes.y))*exp(-R*2.6));
    }
    over(col,al,LINE,k*.75);
  }
  // a near miss is shaded too, at partial cover: that is the antialiasing
  float hit=th<1e4?th:tn;
  float cover=th<1e4?1.:1.-smoothstep(.2*px,1.3*px,near);
  if(cover>.003&&hit<ts){
    vec3 p=lo+ld*hit; vec3 L=uR*lit, U=uR*vec3(0.,1.,0.);
    float dh=hand(p), ds=sleeve(p);
    bool cloth=ds<dh;
    vec2 e=vec2(.0032,-.0032); vec3 n;
    float cr=cloth?0.:crease(p);
    if(cloth) n=normalize(e.xyy*sleeve(p+e.xyy)+e.yyx*sleeve(p+e.yyx)+e.yxy*sleeve(p+e.yxy)+e.xxx*sleeve(p+e.xxx));
    else if(cr<.004) n=normalize(e.xyy*hand(p+e.xyy)+e.yyx*hand(p+e.yyx)+e.yxy*hand(p+e.yxy)+e.xxx*hand(p+e.xxx));
    else n=normalize(e.xyy*skinAt(p+e.xyy)+e.yyx*skinAt(p+e.yyx)+e.yxy*skinAt(p+e.yxy)+e.xxx*skinAt(p+e.xxx));

    // light that reaches this point, and how enclosed it is
    float sh=1., t=.05;
    for(int i=0;i<9;i++){float d=body(p+n*.012+L*t);sh=min(sh,.5+.5*d/(.11*t));if(sh<0.)break;t+=clamp(d,.045,.20);}
    sh=clamp(sh,0.,1.); sh=sh*sh*(3.-2.*sh);
    float ao=0., wt=1.;
    for(int i=1;i<4;i++){float h=.056*float(i);ao+=(h-body(p+n*h))*wt;wt*=.72;}
    ao=clamp(1.-2.3*ao,0.,1.);

    float nl=dot(n,L), face=clamp(dot(n,-ld),0.,1.);
    float dif=smoothstep(-.30,1.,nl)*mix(.18,1.,sh);
    float up=.5+.5*dot(n,U);
    vec3 H=normalize(L-ld); float nh=max(dot(n,H),0.);
    vec3 hc;
    if(cloth){
      // resist-dyed cotton: tied rings, a dotted row, a plain hem
      vec3 pb=bent(p);
      float a=atan(pb.x,pb.z)*.9549+.5;     // six rings round the arm
      float y=-.33-p.y, s=px*hit*1.2;
      vec2 g=vec2((fract(a)-.5)*.335,y-.265);
      float wob=.006*sin(atan(g.y,g.x)*7.+floor(a)*2.);
      float r=length(g)+wob;
      float ink=1.-smoothstep(.030-s,.030+s,r);
      ink=max(ink,1.-smoothstep(.013-s,.013+s,abs(r-.070)));
      ink=max(ink,1.-smoothstep(.017-s,.017+s,abs(r-.122)));
      vec2 g2=vec2((fract(a*2.+.5)-.5)*.168,abs(y-.265)-.185);
      ink=max(ink,1.-smoothstep(.018-s,.018+s,length(g2)));
      ink=max(ink,1.-smoothstep(.024-s,.024+s,abs(y-.028)));
      float weave=.97+.03*sin(p.y*420.)*(1.-smoothstep(.0015,.004,s));
      ink=mix(ink,1.-ink,uDip.w);
      vec3 base=mix(vec3(.900,.915,.945),WAVE*.78,ink)*weave;
      hc=base*(vec3(1.02,.99,.94)*dif*.86+vec3(.30,.36,.52)*(.45+.55*up)*ao);
      hc+=vec3(.20,.30,.62)*pow(1.-face,3.)*.35*ao;
      if(y<.3&&length(pb.xz*vec2(1.,1.1))<.285+.05*y) hc*=.42; // inside the cuff
    } else {
      // which side of the hand is this: palm, or back?
      float nail=0., ridge=0.;
      // every bone votes, the near ones loudest, so the tone never jumps
      float vote=exp(-55.*max(blob(p,vec3(0.,.42,.02),vec3(.36,.46,.15)),0.));
      float front=vote*smoothstep(-.15,.62,n.z);
      for(int i=0;i<5;i++){
        vec4 A=uJ[i*4],B=uJ[i*4+1],C=uJ[i*4+2],D=uJ[i*4+3];
        float d1=bone(p,A,B),d2=bone(p,B,C),d3=bone(p,C,D);
        vec3 u1=normalize(B.xyz-A.xyz),u2=normalize(C.xyz-B.xyz),u3=normalize(D.xyz-C.xyz);
        float w1=exp(-55.*max(d1,0.)),w2=exp(-55.*max(d2,0.)),w3=exp(-55.*max(d3,0.));
        vec3 pal=softSide(i,u1,u3);
        front+=w1*smoothstep(-.18,.62,dot(n,softSide(i,u1,u1)))+w2*smoothstep(-.18,.62,dot(n,softSide(i,u1,u2)))
              +w3*smoothstep(-.18,.62,dot(n,pal));
        vote+=w1+w2+w3;
        if(d3<.02&&d3<=min(d1,d2)+.004){
          vec3 o=p-D.xyz; float v=dot(o,u3),u=dot(o,cross(u3,pal)),R=D.w;
          vec2 nq=vec2(u/(R*.80),(v-R*.05)/(R*1.12));
          float sq=pow(abs(nq.x),2.6)+pow(abs(nq.y),2.6);
          nail=max(nail,(1.-smoothstep(.82,1.,sq))*smoothstep(.15,.4,-dot(n,pal)));
          // a fingerprint, faint, and only when there are pixels for it
          float fr=length(vec2(u*1.15,(v+R*.35)*.80+u*u*3.));
          ridge+=sin(fr*358.)*smoothstep(.25,.7,dot(n,pal))
               *(1.-smoothstep(R*1.0,R*1.7,length(o)))*(1.-smoothstep(.0035,.0065,px*hit*1.6));
        }
      }
      front/=max(vote,1e-4);
      vec3 base=mix(BACK,PALM,front);
      // blood near the surface: fingertips, mounds and the heel run warmer
      float warm=max(smoothstep(.05,-.06,length(p-vec3(.21,.24,.2))-.12),smoothstep(.05,-.06,length(p-vec3(-.23,.27,.17))-.12));
      base*=mix(vec3(1.),vec3(1.02,.975,.965),warm*front);
      base*=1.+.035*sin(p.x*13.+p.y*5.)*sin(p.y*11.-p.x*4.);
      base*=mix(vec3(1.),vec3(.60,.48,.45),cr*.68);
      base*=1.+.075*ridge;
      base=mix(base,vec3(.66,.45,.38),nail*.8);
      hc=base*(vec3(1.16,1.03,.92)*dif+vec3(.30,.33,.50)*(.40+.60*up)*ao);
      // light bleeding through at the edge of a shadow
      hc+=vec3(.13,.030,.012)*smoothstep(-.35,.10,nl)*(1.-smoothstep(.10,.60,nl))*(.35+.65*sh)*ao;
      hc+=vec3(1.,.92,.84)*(pow(nh,9.)*.060+pow(nh,60.)*(.015+.40*nail))*sh;
      // the sky and the water light its edges
      hc+=vec3(.26,.38,.85)*pow(1.-face,3.2)*(.26+.26*up)*ao;
      hc+=vec3(.10,.16,.36)*smoothstep(.2,-.9,dot(n,U))*ao*.5;
    }
    // not alive yet: an outline, its creases, and the bones it was planned on
    float line0=mix(2.15,-uKit.z-.3,uKit.x), dead=1.-smoothstep(-.015,.015,p.y-line0);
    if(dead>0.){
      float s=px*hit, k=1.-smoothstep(.20,.36,face);
      k=max(k,cr*.45);
      if(cloth)k=max(k,1.-smoothstep(s,s*2.2,abs(-.36-p.y)));
      float dash=step(.45,fract((gl_FragCoord.x+gl_FragCoord.y*.35)/uRes.y*68.)), bn=1e3, jt=1e3;
      for(int i=0;i<5;i++){
        vec3 A=uJ[i*4].xyz,B=uJ[i*4+1].xyz,C=uJ[i*4+2].xyz,D=uJ[i*4+3].xyz;
        bn=min(bn,min(seen(p,ld,vec3(0.,.02,0.),A),min(seen(p,ld,A,B),min(seen(p,ld,B,C),seen(p,ld,C,D)))));
        jt=min(jt,min(min(seen(p,ld,A,A),seen(p,ld,B,B)),min(seen(p,ld,C,C),seen(p,ld,D,D))));
      }
      vec3 el=vec3(0.,-uKit.z,-uKit.y*uKit.z);
      bn=min(bn,seen(p,ld,vec3(0.,.02,0.),vec3(el.x,el.y,-el.z)));
      jt=min(jt,seen(p,ld,vec3(0.,.02,0.),vec3(0.,.02,0.)));
      k=max(k,.62*dash*(1.-smoothstep(s*.7,s*1.7,bn)));
      vec3 plan=mix(WAVE*(.90+.22*dif),LINE,k);
      float dot0=1.-smoothstep(.026,.026+s*1.4,jt);
      plan=mix(plan,mix(WAVE,LINE,smoothstep(.026-s*2.6,.026-s*1.2,jt)),dot0);
      hc=mix(hc,plan,dead);
    }
    hc+=vec3(.75,.85,1.)*exp(-abs(p.y-line0)*13.)*step(.001,uKit.x)*step(uKit.x,.985);
    // wet and dark just above the waterline
    over(col,al,clamp(hc,0.,1.),cover);
  }
  if(uTouch.w>0.){
    float g=uTouch.w*exp(-length(uv-uTouch.xy)*34.);
    over(col,al,vec3(.95,.97,1.),min(g,1.));
  }
  gl_FragColor=vec4(col*al,al);
}`;

type V3 = [number, number, number];
const norm = (v: V3): V3 => {
  const l = Math.hypot(...v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const mix3 = (a: V3, b: V3, t: number): V3 => [
  a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t,
];

/** index, middle, ring, little: knuckle x, knuckle y, length, resting splay */
const FINGERS = [
  [0.292, 0.80, 1.0, 0.14], [0.098, 0.845, 1.1, 0.035],
  [-0.095, 0.815, 1.03, -0.075], [-0.277, 0.725, 0.82, -0.22],
] as const;

function solve(curl: number[], spread: number, out: Float32Array) {
  const put = (i: number, p: V3, r: number) => out.set([p[0], p[1], p[2], r], i * 4);

  // the thumb folds across the palm instead of curling down into it
  const t = Math.max(0, Math.min(1.1, curl[0]));
  let p: V3 = [0.25, 0.17, 0.06];
  put(0, p, 0.128);
  const open: V3[] = [[0.8, 0.6, 0.12], [0.62, 0.78, 0.08], [0.5, 0.86, 0]];
  const shut: V3[] = [[0.36, 0.55, 0.85], [-0.55, 0.55, 0.72], [-0.95, 0.1, 0.2]];
  [0.36, 0.29, 0.2].forEach((len, i) => {
    const d = norm(mix3(open[i], shut[i], t));
    p = [p[0] + d[0] * len, p[1] + d[1] * len, p[2] + d[2] * len];
    put(i + 1, p, [0.106, 0.094, 0.08][i]);
  });

  FINGERS.forEach(([x, y, scale, splay], f) => {
    const c = curl[f + 1];
    const s = splay * spread * (1 - Math.min(1, Math.max(0, c)) * 0.8);
    let a = 0.03; // straight fingers still rest a little bent
    let q: V3 = [x, y, 0.01];
    const slim = [1, 1.02, 0.97, 0.86][f];
    put(4 + f * 4, q, 0.104 * slim);
    [0.44, 0.28, 0.2].forEach((len, i) => {
      a += c * [1.42, 1.72, 1.0][i] + [0, 0.09, 0.07][i];
      const d: V3 = [Math.sin(s) * Math.cos(a), Math.cos(s) * Math.cos(a), Math.sin(a)];
      const l = len * scale;
      q = [q[0] + d[0] * l, q[1] + d[1] * l, q[2] + d[2] * l];
      put(5 + f * 4 + i, q, [0.092, 0.083, 0.071][i] * slim);
    });
  });
}

export function createHand(canvas: HTMLCanvasElement, initial: Scene): HandHandle | null {
  const gl = canvas.getContext("webgl", {
    alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "high-performance",
  });
  if (!gl || !gl.getExtension("OES_standard_derivatives")) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("[hand]", gl.getShaderInfoLog(fs));
    return null;
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, "a");
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "a"), 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const loc = {
    res: u("uRes"), t: u("uT"), x: u("uX"), hor: u("uHor"),
    zoom: u("uZoom"), j: u("uJ"), r: u("uR"), p: u("uP"), fold: u("uFold"),
    kit: u("uKit"), dip: u("uDip"), touch: u("uTouch"),
  };

  const scene = { ...initial };
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const joints = new Float32Array(80);
  const curl = [...CURLS[scene.gesture]] as number[];
  const vel = [0, 0, 0, 0, 0];
  let spread = SPREAD[scene.gesture] ?? 1;
  let x = scene.x, horizon = scene.horizon, zoom = scene.zoom;
  let lean = 0, tilt = 0, leanTo = 0, tiltTo = 0;
  let time = 2, swing = 0, energy = 0, nextHello = 2.9;
  let quality = 1, slow = 0, fast = 0;
  let raf = 0, last = 0, visible = false, dead = false;

  const resize = () => {
    // a budget in pixels, not a ratio: a big retina screen costs what a laptop does
    const area = Math.max(1, canvas.clientWidth * canvas.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75, Math.sqrt(1.9e6 / area)) * quality;
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  // the reach: how far apart the fingertips are, and how alive the blueprint is
  const MINE = [0.3, -0.09, 0.3, 0.44, 0.54], PLAN = [0.3, 0.2, 0.36, 0.46, 0.5];
  const MEET = 1.3; // height above the water where they touch
  const other = new Float32Array(80);
  let gap = 1.3, life = 0, age = 99, called = -1, near = false, touching = false;
  const fit = () => Math.min(zoom, (canvas.width / canvas.height) * 0.86);

  /** hand-to-world for an arm lying on its side; side is -1 from the left, 1 from the right */
  const lying = (side: number, slope: number, twist: number) => {
    const [ct, st, c, s] = [Math.cos(twist), Math.sin(twist), Math.cos(slope), Math.sin(slope)];
    return [
      side * st * s, -side * c, side * ct * s,
      -st * c, -s, -ct * c,
      ct, 0, -st,
    ];
  };

  const drawDuo = () => {
    const z = fit(), w = canvas.width, h = canvas.height;
    const breath = Math.sin(time * 1.1) * 0.018, cy = MEET + breath;
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform2f(loc.res, w, h);
    gl.uniform1f(loc.t, time);
    gl.uniform1f(loc.x, x);
    gl.uniform1f(loc.hor, horizon);
    gl.uniform1f(loc.zoom, z);
    const pulse = Math.exp(-age * 0.7);
    const one = (side: number, curls: number[], m: number[], bend: number, alive: number, sea: number) => {
      solve(curls, 0.55, other);
      const t = [other[28], other[29], other[30]]; // the index fingertip
      const to = [side * (gap / 2 + 0.066), cy + side * 0.015, 0];
      gl.uniform1f(loc.fold, curls[0]);
      gl.uniform4fv(loc.j, other);
      gl.uniformMatrix3fv(loc.r, false, m);
      gl.uniform3f(loc.p, ...([0, 1, 2].map((i) =>
        to[i] - m[i * 3] * t[0] - m[i * 3 + 1] * t[1] - m[i * 3 + 2] * t[2]) as V3));
      gl.uniform4f(loc.kit, alive, bend, 4.6, sea);
      gl.uniform4f(loc.dip, 0, 0, 0.15 + 0.85 * pulse, side < 0 ? 1 : 0);
      gl.uniform4f(loc.touch, 0, ((cy - 0.66) * 1.6 * z) / 6, sea ? age : 99, sea ? 0 : Math.exp(-age * 2.2));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const stir = Math.sin(time * 0.8) * 0.03;
    one(1, MINE.map((c, i) => c + stir * (i ? 1 : 0)), lying(1, 0.1 + breath, 0.62), -0.1, 1, 1);
    // the blueprint hangs limp until it has something to be alive with
    const limp = 1 - life;
    one(-1, PLAN.map((c, i) => c * (0.72 + 0.28 * limp) - stir * (i ? life : 0)),
      lying(-1, 0.02 + 0.10 * limp - breath, 0.62), 0.16 + 0.16 * limp, life * life * (3 - 2 * life), 0);
    gl.disable(gl.BLEND);
  };

  const stepDuo = (dt: number) => {
    const beat = (time - 2) % 15;
    const want = near || time < called || (beat > 1.3 && beat < 9.5);
    const away = life > 0.5 ? 0.34 : 0.46;
    gap += ((want ? -0.02 : away) - gap) * (1 - Math.exp(-dt * (want ? 2.3 : 1.1)));
    gap = Math.max(0, gap);
    const now = gap < 0.012;
    if (now && !touching) { age = 0; scene.onTouch?.(); }
    touching = now || (touching && gap < 0.1);
    age += dt;
    life = Math.max(0, Math.min(1, life + dt * (touching ? 0.5 : gap > 0.25 ? -0.3 : 0)));
  };

  const draw = () => {
    resize();
    if (scene.duo) { drawDuo(); return; }
    solve(curl, spread, joints);
    // swing from the elbow, under the water, so the whole arm moves
    const roll = Math.sin(swing) * 0.23 * energy + lean * -0.1;
    const yaw = lean * 0.42, pitch = tilt * 0.16;
    const [cr, sr, cy, sy, cp, sp] = [
      Math.cos(roll), Math.sin(roll), Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch),
    ];
    // hand-to-world, then handed over row-major: which is its own inverse
    const m = [
      cr * cy, -sr * cp + cr * sy * sp, sr * sp + cr * sy * cp,
      sr * cy, cr * cp + sr * sy * sp, -cr * sp + sr * sy * cp,
      -sy, cy * sp, cy * cp,
    ];
    const up = 1.75; // wrist height above the elbow
    const bob = Math.sin(time * 0.9) * 0.035;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(loc.res, canvas.width, canvas.height);
    gl.uniform1f(loc.t, time);
    gl.uniform1f(loc.x, x);
    gl.uniform1f(loc.hor, horizon);
    gl.uniform1f(loc.zoom, zoom);
    gl.uniform1f(loc.fold, curl[0]);
    gl.uniform4f(loc.kit, 1, 0, 1.4, 1);
    gl.uniform4f(loc.touch, 0, 0, 99, 0);
    gl.uniform4fv(loc.j, joints);
    gl.uniformMatrix3fv(loc.r, false, m);
    gl.uniform3f(loc.p, m[1] * up, m[4] * up - 0.85 + bob, m[7] * up);
    gl.uniform4f(loc.dip, m[1] * up, m[7] * up, 1, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const step = (dt: number) => {
    const to = CURLS[scene.gesture];
    for (let i = 0; i < 5; i++) {
      // little finger lags the index, so a change of mind ripples across
      vel[i] += ((to[i] - curl[i]) * (150 - i * 14) - vel[i] * 19) * dt;
      curl[i] += vel[i] * dt;
    }
    const k = 1 - Math.exp(-dt * 6);
    spread += ((SPREAD[scene.gesture] ?? 1) - spread) * k;
    x += (scene.x - x) * k;
    horizon += (scene.horizon - horizon) * k;
    zoom += (scene.zoom - zoom) * k;
    lean += (leanTo - lean) * k * 0.6;
    tilt += (tiltTo - tilt) * k * 0.6;
    time += dt;
    if (scene.duo) { stepDuo(dt); return; }
    swing += dt * 7.6;
    energy = Math.max(0, energy - dt * 0.42);
    if (scene.greets && time > nextHello) {
      energy = Math.max(energy, 1);
      nextHello = time + 6.5;
    }
  };

  const loop = (now: number) => {
    raf = 0;
    if (dead || !visible) return;
    const gap = now - last;
    last = now;
    const dt = Math.min(gap / 1000, 0.034);
    // give up pixels before giving up frames
    if (gap < 250) {
      if (gap > 24) slow++; else fast++;
      if (slow + fast >= 40) {
        if (slow > 22 && quality > 0.45) quality *= 0.82;
        slow = fast = 0;
      }
    }
    step(dt);
    draw();
    raf = requestAnimationFrame(loop);
  };

  /** reduced motion: jump straight to the pose and hold it */
  const settle = () => {
    CURLS[scene.gesture].forEach((c, i) => { curl[i] = c; vel[i] = 0; });
    spread = SPREAD[scene.gesture] ?? 1;
    ({ x, horizon, zoom } = scene);
    lean = tilt = energy = 0;
    gap = 0.03; life = 0.35; age = 1.1; // caught mid-touch
    draw();
  };
  const wake = () => {
    if (dead || !visible) return;
    if (still.matches) { settle(); return; }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
  };

  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); });
  io.observe(canvas);
  const ro = new ResizeObserver(() => { if (still.matches && visible) settle(); });
  ro.observe(canvas);
  /** how far a pointer is from where the fingers meet, in canvas widths */
  const reach = (e: PointerEvent) => {
    const b = canvas.getBoundingClientRect();
    const y = b.bottom - b.height * (horizon + ((MEET - 0.66) * 1.6 * fit()) / 6);
    return Math.hypot(e.clientX - (b.left + b.width * (0.5 + x)), e.clientY - y) / Math.max(b.width, 1);
  };
  const onDown = (e: PointerEvent) => { if (scene.duo && reach(e) < 0.5) called = time + 6; };
  window.addEventListener("pointerdown", onDown, { passive: true });
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    if (scene.duo) near = reach(e) < 0.17;
    leanTo = (e.clientX / window.innerWidth) * 2 - 1;
    tiltTo = (e.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  still.addEventListener("change", wake);

  return {
    set(next) { Object.assign(scene, next); wake(); },
    wave() { energy = 1.55; nextHello = time + 7; },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      still.removeEventListener("change", wake);
      gl.deleteProgram(prog);
      gl.deleteBuffer(buf);
    },
  };
}
