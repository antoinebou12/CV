// A path tracer in WebGL 2. Scenes are lists of shapes and materials, built here and read by one shader from a texture.
(() => {
  const root = document.querySelector('[data-lab="raytracer"]');
  if (!root) return;
  const fr = document.documentElement.lang.startsWith('fr'), L = (en, f) => (fr ? f : en), $ = s => root.querySelector(s), $$ = s => root.querySelectorAll(s);
  const canvas = $('canvas'), out = $('[data-out]'), note = $('[data-note]'), go = $('[data-go]');
  root.hidden = false;

  const VS = '#version 300 es\nvoid main(){ vec2 p=vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position=vec4(p*2.-1.,0.,1.); }';
  const TRACE = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D prev, data;
uniform vec2 res, pickAt; uniform int frame, bounces, find, nodes, lights; uniform bool picking;
uniform vec3 eye, right, up, fwd, bg; uniform float lens, focus, cap;
out vec4 o;
const float PI=3.14159265, EPS=2e-4, FAR=1e9;
const int SPHERE=0, BOX=1, TUBE=2, CYL=3, QUAD=4;
const int MATTE=0, METAL=1, GLASS=2, PANE=3, LAMP=4, GLOSS=5;
const int CELLS=1, BRICK=2, RIBS=3, CHECK=4, LEDS=5, GARDEN=6, SCREEN=7, SPOT=8;

uint s;
float rnd(){ s=s*747796405u+2891336453u; uint w=((s>>((s>>28u)+4u))^s)*277803737u; return float(((w>>22u)^w)>>8u)/16777216.; }
uint mixBits(uint v){ v^=v>>16u; v*=0x7feb352du; v^=v>>15u; v*=0x846ca68bu; return v^(v>>16u); }
vec2 hash(ivec2 c){ uint n=mixBits(uint(c.x+4096)*73856093u^uint(c.y+4096)*19349663u); return vec2(n&65535u,n>>16u)/65535.; }
vec4 D(int row, int i){ return texelFetch(data,ivec2(i,row),0); }
vec3 turn(vec4 q, vec3 v){ return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v); }
vec3 back(vec4 q, vec3 v){ return turn(vec4(-q.xyz,q.w),v); }
float sq(float x){ return x*x; }

// Entry and exit distance along the ray. The origin is first moved next to the shape to keep float precision.
vec2 hits(vec3 ro, vec3 rd, vec4 A, vec4 B, vec4 C){
  float s0=dot(A.xyz-ro,rd); ro+=rd*s0; int type=int(A.w)&7; const vec2 none=vec2(-1.,FAR);
  if(type==SPHERE){ vec3 q=ro-A.xyz; float b=dot(q,rd), h=b*b-dot(q,q)+B.x*B.x; if(h<0.) return none; h=sqrt(h); return vec2(-b-h,-b+h)+s0; }
  if(type==TUBE){ vec3 u=B.xyz-A.xyz, w=ro-A.xyz; float uu=dot(u,u), ud=dot(u,rd), uw=dot(u,w), a=max(uu-ud*ud,1e-9), b=uu*dot(rd,w)-uw*ud, h=b*b-a*(uu*dot(w,w)-uw*uw-C.x*C.x*uu); if(h<0.) return none;
    float t=(-b-sqrt(h))/a, y=uw+t*ud; if(y>0.&&y<uu) return vec2(t+s0,FAR);
    if(y>0.) w=ro-B.xyz; b=dot(rd,w); h=b*b-dot(w,w)+C.x*C.x; return h<0.?none:vec2(-b-sqrt(h)+s0,FAR); }
  vec3 p=back(C,ro-A.xyz), d=back(C,rd); d+=vec3(lessThan(abs(d),vec3(1e-8)))*1e-8;
  if(type==BOX){ vec3 m=1./d, k=abs(m)*B.xyz, n=-m*p-k, f=-m*p+k; float a=max(n.x,max(n.y,n.z)), b=min(f.x,min(f.y,f.z)); return a>b?none:vec2(a,b)+s0; }
  if(type==QUAD){ float t=-p.y/d.y; vec2 q=abs(p.xz+d.xz*t); return q.x<B.x&&q.y<B.y&&!(B.z>.5&&d.y>0.)?vec2(t+s0,FAR):none; }
  float a=dot(d.xz,d.xz), b=dot(p.xz,d.xz), h=b*b-a*(dot(p.xz,p.xz)-B.x*B.x); if(h<0.) return none; h=sqrt(h);
  vec2 t=vec2(-b-h,-b+h)/a, y=abs(p.y+d.y*t);
  if(B.z>.5) return vec2(y.x<B.y?t.x+s0:-1.,y.y<B.y?t.y+s0:FAR);
  float e=-p.y/d.y, g=B.y/abs(d.y); t=vec2(max(t.x,e-g),min(t.y,e+g)); return t.x>t.y?none:t+s0;
}
vec3 normalAt(vec4 A, vec4 B, vec4 C, vec3 p){
  int type=int(A.w)&7; if(type==SPHERE) return normalize(p-A.xyz);
  if(type==TUBE){ vec3 u=B.xyz-A.xyz; return normalize(p-A.xyz-u*clamp(dot(p-A.xyz,u)/dot(u,u),0.,1.)); }
  vec3 q=back(C,p-A.xyz), n=vec3(0.,1.,0.);
  if(type==BOX){ vec3 e=abs(q)-B.xyz; n=e.x>e.y&&e.x>e.z?vec3(sign(q.x),0.,0.):e.y>e.z?vec3(0.,sign(q.y),0.):vec3(0.,0.,sign(q.z)); }
  if(type==CYL) n=B.z<.5&&abs(q.y)-B.y>length(q.xz)-B.x?vec3(0.,sign(q.y),0.):vec3(q.x,0.,q.z)/length(q.xz);
  return turn(C,n);
}
float fresnel(float c, float eta){ float g=1.-(1.-c*c)/(eta*eta); if(g<=0.) return 1.; g=sqrt(g); return .5*(sq((c-eta*g)/(c+eta*g))+sq((g-eta*c)/(g+eta*c))); }
float paneMirror(float c){ float f=fresnel(c,1.5); return 2.*f/(1.+f); }

// Tree nodes are stored depth first; a missed box jumps to the next branch, so no stack is needed.
bool boxHit(vec3 ro, vec3 m, vec4 a, vec4 b, float best){ vec3 x=(a.xyz-ro)*m, y=(b.xyz-ro)*m, lo=min(x,y), hi=max(x,y); return max(max(lo.x,lo.y),max(lo.z,0.))<=min(min(hi.x,hi.y),min(hi.z,best)); }
vec3 inverse3(vec3 d){ return 1./(d+vec3(lessThan(abs(d),vec3(1e-8)))*1e-8); }
float closest(vec3 ro, vec3 rd, out int id){ float best=FAR; id=-1; vec3 m=inverse3(rd);
  for(int i=0;i<nodes;){ vec4 a=D(0,2*i), b=D(0,2*i+1); if(!boxHit(ro,m,a,b,best)){ i=int(a.w); continue; } i++;
    if(b.w>=0.){ int k=int(b.w); vec2 t=hits(ro,rd,D(1,3*k),D(1,3*k+1),D(1,3*k+2)); float u=t.x>EPS?t.x:t.y; if(u>EPS&&u<best){ best=u; id=k; } } }
  return best; }
// How much light gets through: window panes dim it, everything else blocks it.
float clearView(vec3 ro, vec3 rd, float far, int lamp){ float pass=1.; vec3 m=inverse3(rd);
  for(int i=0;i<nodes;){ vec4 a=D(0,2*i), b=D(0,2*i+1); if(!boxHit(ro,m,a,b,far)){ i=int(a.w); continue; } i++;
    if(b.w>=0.){ int k=int(b.w); if(k==lamp) continue; vec4 A=D(1,3*k), B=D(1,3*k+1), C=D(1,3*k+2); vec2 t=hits(ro,rd,A,B,C); bvec2 hit=bvec2(t.x>EPS&&t.x<far,t.y>EPS&&t.y<far);
      if(any(hit)){ if((int(A.w)&8)==0) return 0.; for(int j=0;j<2;j++) if(hit[j]) pass*=1.-paneMirror(abs(dot(rd,normalAt(A,B,C,ro+rd*t[j])))); } } }
  return pass; }

float noise(vec2 p){ ivec2 i=ivec2(floor(p)); vec2 f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i).x,hash(i+ivec2(1,0)).x,f.x),mix(hash(i+ivec2(0,1)).x,hash(i+ivec2(1,1)).x,f.x),f.y); }
// Difference between the second nearest and the nearest seed: small along the borders. xy holds its slope.
vec3 cells(vec2 p){ ivec2 c=ivec2(floor(p)); float d1=9., d2=9.; vec2 a=vec2(0.), b=vec2(0.);
  for(int y=-1;y<2;y++) for(int x=-1;x<2;x++){ ivec2 q=c+ivec2(x,y); vec2 v=p-vec2(q)-.1-.8*hash(q); float d=length(v); if(d<d1){ d2=d1; b=a; d1=d; a=v; } else if(d<d2){ d2=d; b=v; } }
  return vec3(b/d2-a/d1,d2-d1); }

// Light sent by a lamp from point uv, c being the cosine to its axis.
vec3 glow(int m, vec2 uv, float c){ vec4 M2=D(2,m+2), M3=D(2,m+3), M0=D(2,m); int pat=int(M0.z); float size=M0.w; vec3 e=M2.rgb;
    if(pat==SPOT){ float x=clamp((c-M3.x)/(M3.y-M3.x),0.,1.); e*=x*x*x*x; }
    if(pat==GARDEN){ vec2 g=uv/size; float leaf=noise(g*vec2(2.1,2.6)+3.)*.6+noise(g*6.3)*.28+noise(g*17.)*.12, trunk=smoothstep(.09,.03,abs(g.x-.55+.12*sin(g.y*1.7)))+smoothstep(.07,.02,abs(g.x+1.15));
      vec3 sky=mix(vec3(.75,.82,.9),vec3(.95,.93,.88),noise(g*3.)), crown=mix(vec3(.78,.30,.07),vec3(.95,.62,.16),noise(g*9.+5.)), g3=mix(sky,crown,smoothstep(.36,.52,leaf+.07*g.y)); g3=mix(g3,vec3(.16,.11,.09),clamp(trunk,0.,1.)*.8);
      g3=mix(g3,mix(vec3(.36,.39,.42),vec3(.6),noise(g*vec2(3.,20.))),smoothstep(-.75,-.85,g.y)); g3=mix(g3,vec3(.20,.27,.13)*(.6+.8*noise(g*vec2(8.,30.))),smoothstep(-1.12,-1.2,g.y)); e*=g3; }
    if(pat==SCREEN){ vec2 g=uv/size; int row=int(floor(g.y*13.)); float w=hash(ivec2(row,3)).x*.9; e*=g.y>.75?vec3(.30,.34,.42):abs(fract(g.y*13.)-.5)<.2&&g.x>-1.3&&g.x<-1.3+w*2.4?mix(vec3(.25,.45,.8),vec3(.2,.55,.35),hash(ivec2(row,8)).y):vec3(.95); }
  return e; }
struct Surf{ int kind; vec3 ng,n,t,b,c,le,eta,k; vec2 al; };
Surf surface(vec4 A, vec4 B, vec4 C, vec3 p, vec3 rd){
  int type=int(A.w)&7, m=int(B.w)*4;  vec4 M0=D(2,m), M1=D(2,m+1), M2=D(2,m+2), M3=D(2,m+3); Surf f; f.kind=int(M0.x); int pat=int(M0.z);
  f.ng=normalAt(A,B,C,p); f.al=vec2(M0.y,M3.w); f.c=M1.rgb; f.eta=M2.rgb; f.k=M3.rgb; f.le=vec3(0.); vec2 uv=vec2(0.);
  if(type==TUBE){ vec3 u=normalize(B.xyz-A.xyz); uv.y=C.y+dot(p-A.xyz,u); f.t=normalize(cross(u,f.ng)+1e-5); f.b=cross(f.ng,f.t); }
  else { vec3 q=type==SPHERE?vec3(0.):back(C,p-A.xyz), n=back(C,f.ng), t=abs(n.y)>.7?vec3(1.,0.,0.):type==CYL?normalize(vec3(n.z,0.,-n.x)):abs(n.x)>.7?vec3(0.,0.,-n.x):vec3(n.z,0.,0.); if(type==SPHERE) t=normalize(cross(vec3(.31,.9,.2),n)); vec3 b=cross(n,t);
    uv=type==CYL&&abs(n.y)<.7?vec2(atan(q.x,q.z)*B.x,q.y):vec2(dot(q,t),dot(q,b)); f.t=turn(C,t); f.b=cross(f.ng,f.t); }
  vec2 slope=vec2(0.); float size=M0.w;
  if(pat==CELLS){ vec3 v=cells(uv/size+M3.xy); if(v.z<M3.z){ f.c=M2.rgb; slope=v.xy*M1.w; } }
  if(pat==BRICK){ vec2 g=uv/size/vec2(.5,.2); g.x+=.5*mod(floor(g.y),2.); vec2 e=fract(g), r=vec2(.5,.2)*min(e,1.-e); ivec2 id=ivec2(floor(g)); f.c*=.7+.5*hash(id).x; f.c.r*=.9+.3*hash(id).y;
    vec2 rim=1.-smoothstep(.0,.035,r-.012); if(min(r.x,r.y)<.012) f.c=M2.rgb; else slope=M1.w*rim*sign(.5-e)*.9; slope+=M1.w*.25*(vec2(noise(uv*30.+9.),noise(uv*30.+77.))-.5); }
  if(pat==RIBS){ float a=uv.y*2.*PI/size; slope.y=-M1.w*sin(a); f.c*=.55+.45*smoothstep(-1.,-.2,cos(a)); }
  if(pat==CHECK){ vec2 g=floor(uv/size); if(mod(g.x+g.y,2.)>.5) f.c=M2.rgb; }
  bool front=dot(f.ng,rd)<0.; if(f.kind==LAMP&&front) f.le=glow(m,uv,-dot(f.ng,rd));
  if(pat==LEDS&&f.ng.z>.7){ vec2 g=uv/vec2(.078,.05); ivec2 id=ivec2(floor(g)); vec2 e=abs(fract(g)-.5); bool on=e.x<.3&&e.y<.36&&abs(uv.y)<1.5&&abs(uv.x)<.33&&abs(uv.x)>.06&&mod(uv.y+1.62,1.02)>.2; if(on) f.le=M2.rgb*(.25+1.1*hash(id).x); }
  if(!front) f.ng=-f.ng;
  f.n=normalize(f.ng-slope.x*f.t-slope.y*f.b); float c=-dot(f.n,rd); if(c<.03) f.n=normalize(f.n-rd*(.04-c));
  f.t=normalize(f.t-f.n*dot(f.n,f.t)); f.b=cross(f.n,f.t); return f;
}

// Microfacet metal (GGX with Smith shadowing) and its Fresnel term from the metal's measured index.
vec3 metal(float c, vec3 e, vec3 k){ float c2=c*c, s2=1.-c2; vec3 e2=e*e, k2=k*k, t0=e2-k2-s2, ab=sqrt(t0*t0+4.*e2*k2), t1=ab+c2, t2=2.*c*sqrt(max(vec3(0.),.5*(ab+t0))), rs=(t1-t2)/(t1+t2), t3=c2*ab+s2*s2, t4=t2*s2; return .5*(rs+rs*(t3-t4)/(t3+t4)); }
float lam(vec3 v, vec2 a){ return .5*(sqrt(1.+(sq(a.x*v.x)+sq(a.y*v.y))/(v.z*v.z))-1.); }
float gloss0(float c){ return .04+.96*pow(1.-c,5.); }
float shine(Surf f, float c){ float g=gloss0(c); return g/(g+(1.-g)*max(f.c.r,max(f.c.g,f.c.b))); }
// Returns reflectance times cosine, and in w the density with which bounce() picks this direction.
vec4 reflectance(Surf f, vec3 v, vec3 l){ if(l.z<=0.||v.z<=0.) return vec4(0.); if(f.kind==MATTE) return vec4(f.c,1.)*l.z/PI;
  vec3 h=normalize(v+l); float vh=dot(v,h), d=1./(PI*f.al.x*f.al.y*sq(sq(h.x/f.al.x)+sq(h.y/f.al.y)+h.z*h.z)), a=lam(v,f.al), b=lam(l,f.al), pdf=d/(4.*v.z*(1.+a)), spec=d/(4.*v.z*(1.+a+b));
  if(f.kind==METAL) return vec4(metal(vh,f.eta,f.k)*spec,pdf);
  float q=shine(f,v.z); return vec4(vec3(gloss0(vh)*spec)+f.c*(1.-gloss0(v.z))*(1.-gloss0(l.z))*l.z/PI,mix(l.z/PI,pdf,q)); }
vec3 bounce(Surf f, vec3 v){ float a=2.*PI*rnd(), u=rnd(); if(f.kind==MATTE||(f.kind==GLOSS&&rnd()>=shine(f,v.z))) return vec3(sqrt(u)*vec2(cos(a),sin(a)),sqrt(1.-u));
  vec3 w=normalize(vec3(v.xy*f.al,v.z)); float z=(1.-u)*(1.+w.z)-w.z; vec3 h=vec3(sqrt(clamp(1.-z*z,0.,1.))*vec2(cos(a),sin(a)),z)+w; return reflect(-v,normalize(vec3(h.xy*f.al,h.z))); }

// Lamps are picked by strength over squared distance, and rarely when they face away.
float pull(int i, vec3 p){ vec4 a=D(3,3*i), n=D(3,3*i+2); vec3 q=p-a.xyz; float d2=dot(q,q), c=dot(n.xyz,q)/sqrt(d2); return a.w/(d2+D(3,3*i+1).y)*(n.w<-1.?1.:c>n.w-.06?max(c,.05):.01); }
float pullAll(vec3 p){ float t=0.; for(int i=0;i<lights;i++) t+=pull(i,p); return t; }
float coneGap(vec3 p, vec4 A, float r){ vec3 q=A.xyz-p; float s2=min(r*r/dot(q,q),1.); return s2/(1.+sqrt(1.-s2)); }
// Density of aiming at point x of lamp i from p, over directions.
float aimPdf(int i, vec3 p, vec3 x, vec3 rd){ int k=int(D(3,3*i+1).x)*3; vec4 A=D(1,k), B=D(1,k+1); float c;
  if((int(A.w)&7)==SPHERE) c=1./(2.*PI*coneGap(p,A,B.x)); else { vec3 q=x-p; c=dot(q,q)/(max(abs(dot(rd,turn(D(1,k+2),vec3(0.,1.,0.)))),1e-6)*4.*B.x*B.y); }
  return c*pull(i,p)/pullAll(p); }

vec3 path(vec3 ro, vec3 rd, int mode){
  vec3 T=vec3(1.), sum=vec3(0.), from=ro; float pdf=0.; bool all_=true, soft=false; int depth=0;
  for(int i=0;i<48;i++){ int id; float t=closest(ro,rd,id); if(picking) return vec3(id<0?0.:t*dot(rd,fwd)); if(id<0){ sum+=T*bg; break; }
    vec4 A=D(1,3*id), B=D(1,3*id+1), C=D(1,3*id+2); vec3 p=ro+rd*t; Surf f=surface(A,B,C,p,rd); int lamp=(int(A.w)>>4)-1;
    if(f.le!=vec3(0.)){ float w=1.; if(!all_&&lamp>=0) w=mode==1?0.:mode==2?1.:pdf/(pdf+aimPdf(lamp,from,p,rd)); vec3 e=T*f.le*w; if(all_&&pdf>0.) e*=min(1.,cap/max(e.r,max(e.g,e.b))); sum+=e; }
    if(f.kind==LAMP) break;
    float c=-dot(f.ng,rd);
    if(f.kind==PANE&&rnd()>=paneMirror(c)){ ro=p-f.ng*EPS; continue; } // straight through: still the same path, so keep "from" and "pdf"
    if(depth++>=bounces) break;
    if(f.kind==PANE){ rd=reflect(rd,f.ng); ro=p+f.ng*EPS; all_=true; }
    else if(f.kind==GLASS){ bool into=dot(normalAt(A,B,C,p),rd)<0.; float eta=into?1.5:1./1.5; all_=true;
      if(rnd()<fresnel(c,eta)){ rd=reflect(rd,f.ng); ro=p+f.ng*EPS; } else { rd=normalize(refract(rd,f.ng,1./eta)); ro=p-f.ng*EPS; T*=f.c; } }
    else { if(soft) f.al=max(f.al,vec2(.25)); if(f.kind!=METAL||f.al.x>.1) soft=true; // shiny surfaces count as rougher once a path has scattered: far fewer sparks, whatever the way lamps are found
      mat3 F=mat3(f.t,f.b,f.n); vec3 v=-rd*F; ro=p+f.ng*EPS;
      if(mode!=2&&lights>0){ float r=rnd()*pullAll(p); int j=0; for(;j<lights-1;j++){ r-=pull(j,p); if(r<0.) break; }
        int k=int(D(3,3*j+1).x)*3; vec4 a=D(1,k), b=D(1,k+1), q=D(1,k+2); vec3 l; float d; vec2 u=vec2(rnd(),rnd()), at=vec2(b.x,-b.y)*(2.*u-1.);
        if((int(a.w)&7)==SPHERE){ vec3 z=a.xyz-p; float dz=length(z), gap=coneGap(p,a,b.x)*u.x, sn=sqrt(gap*(2.-gap)), an=2.*PI*u.y; z/=dz; vec3 x=normalize(cross(abs(z.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.),z)); l=normalize((1.-gap)*z+sn*(cos(an)*x+sin(an)*cross(z,x))); d=dz*(1.-gap)-sqrt(max(0.,b.x*b.x-dz*dz*sn*sn)); }
        else { l=a.xyz+turn(q,vec3(at.x,0.,-at.y))-p; d=length(l); l/=d; }
        vec4 R=reflectance(f,v,l*F);
        if(R.w>0.&&dot(l,f.ng)>0.){ bool ball=(int(a.w)&7)==SPHERE; float c=ball?1.:-dot(l,turn(q,vec3(0.,1.,0.))); if(c>0.){ vec3 e=glow(int(b.w)*4,at,c); float pl=aimPdf(j,p,p+l*d,l); sum+=T*R.rgb*e*clearView(ro,l,d-EPS,k/3)/pl*(mode==1?1.:pl/(pl+R.w)); } } }
      vec3 l=bounce(f,v); vec4 R=reflectance(f,v,l); rd=normalize(F*l); if(R.w<=0.||dot(rd,f.ng)<=0.) break; T*=R.rgb/R.w; pdf=R.w; from=p; all_=false; }
    if(depth>3){ float q=clamp(max(T.x,max(T.y,T.z)),.05,.97); if(rnd()>q) break; T/=q; } }
  return sum;
}
void main(){ ivec2 px=ivec2(gl_FragCoord.xy); s=mixBits(uint(px.x)+uint(px.y)*8192u)^mixBits(uint(frame)*0x9e3779b9u); rnd();
  vec2 uv=(gl_FragCoord.xy+vec2(rnd(),rnd())-.5-.5*res)/res.y*2.; if(picking) uv=pickAt; vec3 at=eye+(fwd+uv.x*right+uv.y*up)*focus;
  float a=rnd()*2.*PI; vec2 l=sqrt(rnd())*lens*vec2(cos(a),sin(a)); vec3 ro=eye+normalize(right)*l.x+normalize(up)*l.y;
  vec3 c=path(ro,normalize(at-ro),find==3?(uv.x<0.?2:0):find); if(any(isnan(c))||any(isinf(c))) c=vec3(0.);
  vec4 old=texelFetch(prev,px,0); o=frame==0?vec4(c,1.):vec4(mix(old.rgb,c,1./(old.a+1.)),old.a+1.); }`;
  const SHOW = `#version 300 es
precision highp float; precision highp sampler2D; uniform sampler2D full, draft; uniform vec2 res; uniform float gain; uniform bool vignette, grey, split; out vec4 o;
vec3 rough(vec2 p){ ivec2 n=textureSize(draft,0); p=p*vec2(n)-.5; ivec2 i=ivec2(floor(p)); vec2 f=fract(p); vec3 c[4]; for(int k=0;k<4;k++) c[k]=texelFetch(draft,clamp(i+ivec2(k&1,k>>1),ivec2(0),n-1),0).rgb; return mix(mix(c[0],c[1],f.x),mix(c[2],c[3],f.x),f.y); }
void main(){ vec4 a=texelFetch(full,ivec2(gl_FragCoord.xy),0); vec2 p=gl_FragCoord.xy/res; vec3 c=(a.a>0.?a.rgb:rough(p))*gain;
  if(vignette) c*=1.-smoothstep(.35,1.08,length((p-.5)*vec2(1.5,1.25)));
  if(grey) c=vec3(dot(c,vec3(.2126,.7152,.0722)));
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2)); if(split&&abs(gl_FragCoord.x-.5*res.x)<1.) c=vec3(1.); o=vec4(c,1.); }`;

  // ---- Scenes
  const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), times = (a, k) => a.map(v => v * k), away = (a, b) => Math.hypot(...add(a, b, -1)), unit = a => times(a, 1 / Math.hypot(...a));
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const spin = (axis, deg) => { const h = deg * Math.PI / 360; return [...times(unit(axis), Math.sin(h)), Math.cos(h)]; };
  const turn = (q, v) => add(v, cross(q, add(cross(q, v), v, q[3])), 2);
  function facing(n) { // turns +y to n and keeps the shape's x axis level
    const y = unit(n), x = Math.abs(y[1]) > .9999 ? [1, 0, 0] : unit(cross([0, 1, 0], y)), z = cross(x, y), w = 1 + x[0] + y[1] + z[2];
    return unit(w > .01 ? [y[2] - z[1], z[0] - x[2], x[1] - y[0], w] : x[0] > 0 ? [1 + x[0] - y[1] - z[2], y[0] + x[1], z[0] + x[2], y[2] - z[1]] : y[1] > z[2] ? [y[0] + x[1], 1 - x[0] + y[1] - z[2], z[1] + y[2], z[0] - x[2]] : [z[0] + x[2], z[1] + y[2], 1 - x[0] - y[1] + z[2], x[1] - y[0]]);
  }
  const AL = [[1.49, .79, .6], [7.82, 6.15, 5.38]], GOLD = [[.14, .37, 1.44], [3.98, 2.39, 1.6]], COPPER = [[.2, .92, 1.1], [3.91, 2.45, 2.14]];
  function builder() {
    const prims = [], mats = [], lamps = [];
    const mat = (kind, o = {}) => mats.push([kind, o.a ?? .3, o.pat ?? 0, o.size ?? 1, ...(o.c ?? [.8, .8, .8]), o.relief ?? 0, ...(o.c2 ?? [0, 0, 0]), 0, ...(o.x ?? [0, 0, 0]), o.a2 ?? o.a ?? .3]) - 1;
    const put = (type, m, at, [a, b = 0, c = 0], q = [0, 0, 0, 1], light = 0) => {
      if (light) lamps.push([...at, light, prims.length, a * a + b * b, 0, 0, ...(type ? turn(q, [0, 1, 0]) : [0, 0, 0]), type ? mats[m][12] : -2]);
      prims.push([...at, type + (mats[m][0] === 3 ? 8 : 0) + 16 * (light ? lamps.length : 0), a, b, c, m, ...q]);
    };
    const power = c => (c[0] + c[1] + c[2]) / 3 * 4, cosine = d => Math.cos(d * Math.PI / 180);
    const b = {
      prims, mats, lamps,
      matte: (c, o) => mat(0, { c, ...o }), metal: (m, a, a2) => mat(1, { a, a2, c2: m[0], x: m[1] }), glass: () => mat(2, { c: [1, 1, 1] }), pane: () => mat(3), lamp: (c2, o) => mat(4, { c2, ...o }), gloss: (c, a, o) => mat(5, { c, a, ...o }),
      ball: (m, at, r, light) => put(0, m, at, [r], undefined, light), box: (m, at, half, q) => put(1, m, at, half, q), tube: (m, a, z, r, from = 0) => put(2, m, a, z, [r, from, 0, 0]),
      pole: (m, at, r, half, open) => put(3, m, at, [r, half, open]), quad: (m, at, x, z, n, oneWay = 1, light = 0) => put(4, m, at, [x, z, oneWay], facing(n), light),
      ballLamp: (c, at, r) => b.ball(b.lamp(c), at, r, power(c) * r * r),
      quadLamp: (c, at, x, z, n, o, k = 1) => b.quad(b.lamp(c, o), at, x, z, n, 1, power(c) * x * z * k),
      spot: (c, at, x, z, n, deg) => b.quadLamp(c, at, x, z, n, { pat: 8, x: [cosine(deg), cosine(deg * .35), 0] }, .6),
      path: (m, pts, r) => pts.slice(1).reduce((len, p, i) => { b.tube(m, pts[i], p, r, len); return len + away(p, pts[i]); }, 0),
    };
    return b;
  }
  const pattern = (st, which, x = [.37, .15, .085]) => (which === 'cells' ? { pat: 1, size: st.cells, relief: st.relief, c2: [.5, .1, .8], x } : which === 'brick' ? { pat: 2, size: st.cells * .55, relief: st.relief, c2: [.62, .6, .57] } : {});

  const SCENES = {
    genesis: {
      view: { at: [.35, 2.35, -.6], yaw: .16, pitch: .06, dist: 14, fov: 27, yaws: [-.42, .42], pitches: [-.08, .28], dists: [6.5, 16], focus: 13.4 }, set: { rough: .25, relief: 1.6, cells: 4.4, gain: .5 }, cap: .6,
      build(b, st) {
        const X = 7.6, Y = 5.4, Z = 5.6, wall = (...x) => b.matte([.8, .8, .8], pattern(st, 'cells', x)), white = b.matte([.8, .8, .8]), dark = b.gloss([.012, .012, .014], .16), steel = b.metal(AL, st.rough ** 2 * .35 + .02, st.rough + .02), iron = b.gloss([.05, .045, .04], .3);
        b.quad(b.gloss([.78, .78, .78], .22, pattern(st, 'cells', [.9, .42, .075])), [0, 0, 0], X, Z, [0, 1, 0]);
        b.quad(wall(.18, .66, .075), [0, Y, 0], X, Z, [0, -1, 0]);
        b.quad(wall(.545, .62, .085), [0, Y / 2, -Z], X, Y / 2, [0, 0, 1]);
        b.quad(wall(.3, .2, .08), [-X, Y / 2, 0], Z, Y / 2, [1, 0, 0]);
        b.quad(white, [0, Y / 2, Z], X, Y / 2, [0, 0, -1]); b.quad(white, [X, Y / 2, 0], Z, Y / 2, [-1, 0, 0]);
        // The core: glowing sphere, icosahedron cage, thin glass tube, two aluminium stands
        const dim = b.matte([.3, .3, .3]), c = [-1.5, 2.75, 0], g = (1 + Math.sqrt(5)) / 2, v = [];
        if (st.core > 0) b.ballLamp(times([20, 20, 20], st.core), c, .4); else b.ball(white, c, .4);
        for (const s of [-1, 1]) for (const t of [-g, g]) v.push([0, s, t], [s, t, 0], [t, 0, s]);
        const cage = v.map(p => { const [x, y, z] = times(unit(p), .7); return add(c, [x * .88 - y * .48, x * .48 + y * .88, z]); });
        cage.forEach((p, i) => cage.slice(i + 1).forEach(q => { if (away(p, q) < .75) b.tube(dim, p, q, .022); }));
        b.pole(b.pane(), [c[0], 2.75, 0], 1.2, 2.35, 1);
        for (const [y, h] of [[.75, .5], [4.72, .68]]) b.pole(steel, [c[0], y, 0], .46, h);
        for (const [y, r, h] of [[1.29, .56, .05], [4, .6, .06], [.3, .62, .05], [5.16, 1.25, .05], [.12, 1.28, .12]]) b.pole(r < .61 ? dim : white, [c[0], y, 0], r, h);
        for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + .5, at = (y, r) => [c[0] + r * Math.cos(a), y, r * Math.sin(a)]; b.tube(dark, at(1.32, .5), at(1.62, .56), .03); b.tube(dark, at(3.95, .52), at(3.62, .6), .03); }
        b.pole(dark, [c[0], .03, 0], 1.75, .03);
        // Ribbed cables on the floor and the ceiling
        const rib = b.matte([.78, .78, .78], { pat: 3, size: .15, relief: .75 }), drop = [.64, .5, .34, .22];
        [.15, .95, 1.75, 2.5, 3.4, 4.35, 5.4].forEach((a, i) => b.path(rib, Array.from({ length: 11 }, (_, k) => { const r = .5 + k * .36, w = a + .22 * Math.sin(k * .83 + i * 2); return [c[0] + r * Math.cos(w), k === 10 ? -.14 : drop[k] ?? .14, r * Math.sin(w) * .95]; }), .14));
        [[-1, .55], [1, .2], [1, -.7]].forEach(([s, z], i) => b.path(rib, Array.from({ length: 6 }, (_, k) => [c[0] + s * (1.1 + k * .8), k === 5 ? Y + .12 : Y - .16 - .18 * Math.sin(k * .7), z * (1 + k * .75) + .15 * Math.sin(k + i)]), .12));
        // Window: a bright garden behind bars, and a pane that reflects the core
        b.quadLamp([.7, .7, .7], [-4.75, 2.7, -Z + .03], 2.1, 1.75, [0, 0, 1], { pat: 6, size: 1.1 }, .5);
        b.quad(b.pane(), [-4.75, 2.7, -Z + .22], 2.1, 1.75, [0, 0, 1], 0);
        for (let i = 0; i <= 4; i++) b.box(white, [-6.85 + i * 1.05, 2.7, -Z + .15], [i % 4 ? .025 : .07, 1.8, .09]);
        for (let i = 0; i <= 3; i++) b.box(white, [-4.75, .95 + i * 1.1667, -Z + .15], [2.1, i % 3 ? .025 : .07, .09]);
        // Desk, screens, server racks, cardboard boxes, handrails
        b.pole(white, [1.5, 1.14, -Z], 1.75, .05); const screen = b.lamp([1.6, 1.6, 1.6], { pat: 7, size: .42 });
        for (const [x, n] of [[.75, .18], [2.05, -.12]]) { b.box(dark, [x, 1.86, -Z + .5], [.58, .37, .03], spin([0, 1, 0], n * 57)); b.quad(screen, [x + .034 * Math.sin(n), 1.86, -Z + .5 + .034 * Math.cos(n)], .54, .33, [Math.sin(n), 0, Math.cos(n)]); b.pole(dark, [x, 1.35, -Z + .5], .03, .16); }
        const rack = b.gloss([.012, .012, .014], .2, { pat: 5, c2: [.05, .1, 2.2] }); for (const x of [4.5, 5.75]) b.box(rack, [x, 1.65, -3.9], [.58, 1.65, .85]);
        const card = b.matte([.46, .29, .15]); b.box(card, [3.25, .36, -4.75], [.45, .36, .4], spin([0, 1, 0], 8)); b.box(card, [3.3, .99, -4.8], [.36, .27, .33], spin([0, 1, 0], -9)); b.box(card, [-6.6, .4, -1.2], [.5, .4, .45], spin([0, 1, 0], 20));
        for (const z of [1.6, 3]) { b.path(iron, [[4.1, 0, z], [4.1, 1.05, z], [5.1, 1.05, z], [6.3, .1, z]], .04); b.tube(iron, [5.1, 0, z], [5.1, 1.05, z], .04); b.path(iron, [[4.1, .55, z], [5.1, .55, z], [5.75, .1, z]], .028); }
        // Ceiling panels, and spotlights that wash the back wall
        if (st.room > 0) {
          for (const [x, z] of [[-5.3, 1.4], [-5.3, -2.2], [1.9, .9], [3.6, -2.4]]) { b.box(white, [x, Y - .07, z], [1.15, .07, .2]); b.quadLamp(times([5.6, 5.6, 5.6], st.room), [x, Y - .145, z], 1.05, .15, [0, -1, 0]); }
          for (const [x, n] of [[-1.6, 0], [1.5, .12], [5.1, 0]]) b.spot(times([110, 107, 101], st.room), [x, Y - .02, -Z + 1.35], .09, .09, [n, -.86, -.5], 40);
        }
      },
    },
    box: {
      view: { at: [0, 1.98, 0], yaw: 0, pitch: 0, dist: 7.6, fov: 36, yaws: [-.5, .5], pitches: [-.12, .32], dists: [3.4, 9], focus: 7 }, set: { rough: .2, relief: .9, cells: 1.25, gain: 0 },
      build(b, st) {
        const grey = [.73, .73, .73], plain = b.matte(grey), W = 3.35;
        b.quad(b.matte(grey, pattern(st, st.pattern === 'cells' ? 'cells' : '', [.1, .6, .07])), [0, 0, 0], W, 2, [0, 1, 0]); b.quad(plain, [0, 4, 0], W, 2, [0, -1, 0]); b.quad(b.matte(st.pattern === 'brick' ? [.56, .27, .17] : grey, pattern(st, st.pattern)), [0, 2, -2], W, 2, [0, 0, 1]);
        b.quad(b.matte([.65, .05, .05]), [-W, 2, 0], 2, 2, [1, 0, 0]); b.quad(b.matte([.12, .45, .15]), [W, 2, 0], 2, 2, [-1, 0, 0]);
        b.box(b.metal(AL, st.rough ** 2 * .4 + .01, st.rough + .01), [-1.05, 1.2, -.5], [.62, 1.2, .62], spin([0, 1, 0], 19)); b.box(plain, [1.1, .62, .45], [.62, .62, .62], spin([0, 1, 0], -17));
        if (st.lamp === 'spot') b.spot(times([1, .96, .88], 4e5 / st.angle ** 2), [0, 3.97, .8], .28, .28, [0, -1, -.5], st.angle);
        else { const s = .62 * st.lsize; b.quadLamp(times([1, .93, .82], 17 / st.lsize ** 2), [0, 3.98, 0], s, s, [0, -1, 0]); }
      },
    },
    spheres: {
      view: { at: [0, .95, 0], yaw: 0, pitch: .2, dist: 8.2, fov: 32, yaws: [-1.2, 1.2], pitches: [.03, .7], dists: [3.2, 11], focus: 7.4 }, set: { rough: .15, gain: 0 }, bg: [.012, .014, .017],
      build(b, st) {
        b.quad(b.gloss([.34, .36, .38], .12, { pat: 4, size: 1.1, c2: [.6, .61, .61] }), [0, 0, 0], 14, 14, [0, 1, 0]);
        b.quad(b.matte([.32, .35, .38]), [0, 7, -7], 14, 7, [0, 0, 1]);
        const a = st.rough ** 2 + .003, glass = b.glass(), chrome = b.metal(AL, .003), metals = { gold: GOLD, copper: COPPER, aluminium: AL };
        b.ball(st.mat === 'glass' ? glass : st.mat === 'matte' ? b.matte([.82, .35, .22]) : b.metal(metals[st.mat], a), [.15, 1, .75], 1); b.ball(b.gloss([.1, .36, .3], .06), [2.35, 1, -1.6], 1); b.ball(chrome, [-2.45, 1.3, -1.7], 1.3);
        [[glass, -1.35, 1.75, .36], [b.metal(GOLD, .16), 1.75, 1.55, .42], [b.metal(COPPER, .05), -2.6, .75, .5], [b.gloss([.62, .13, .08], .08), .95, 2.45, .25], [glass, 3.15, .65, .45], [b.matte([.75, .72, .66]), -.2, -1.9, .6], [chrome, -.75, 2.6, .2]].forEach(([m, x, z, r]) => b.ball(m, [x, r, z], r));
        const s = .75 * st.lsize; for (const x of [-3.4, 0, 3.4]) b.quadLamp(times([1, .96, .9], 15 / st.lsize ** 2), [x, 5.2, .2], s, s, [0, -1, 0]);
      },
    },
    plates: {
      view: { at: [0, -.45, 0], yaw: 0, pitch: .14, dist: 15, fov: 30, yaws: [-.1, .1], pitches: [.05, .2], dists: [10, 18], focus: 15 }, set: { gain: 0 },
      build(b) {
        b.quad(b.matte([.2, .2, .2]), [0, -3.4, 0], 20, 12, [0, 1, 0]); b.quad(b.matte([.2, .2, .2]), [0, 5, -4], 20, 9, [0, 0, 1]);
        for (const [x, r, c] of [[-4.4, .9, [1.1, 1.24, 1.5]], [-1.45, .3, [10, 11.8, 9.4]], [1.45, .1, [112, 98, 70]], [4.4, .033, [1080, 820, 660]]]) b.ballLamp(c, [x, 2.1, -1.5], r);
        // Each plate leans so that it mirrors the lamps toward the camera
        for (const [y, z, a] of [[.55, -2.2, .005], [-.75, -.75, .02], [-1.85, .9, .06], [-2.65, 2.75, .14]]) { const p = [0, y, z], to = q => unit(add(q, p, -1)); b.box(b.metal(AL, a), p, [5.4, .05, .72], facing(add(to([0, 2.1, -1.5]), to([0, 1.85, 14.9])))); }
      },
    },
  };

  function pack(b) {
    const axes = [0, 1, 2], bounds = b.prims.map(p => { const c = p.slice(0, 3), type = p[3] & 7;
      if (type === 2) return [axes.map(i => Math.min(c[i], p[4 + i]) - p[8]), axes.map(i => Math.max(c[i], p[4 + i]) + p[8])];
      const h = type === 0 ? [p[4], p[4], p[4]] : type === 1 ? p.slice(4, 7) : type === 3 ? [p[4], p[5], p[4]] : [p[4], 0, p[5]], q = p.slice(8), turned = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map(a => turn(q, a));
      const e = type ? axes.map(i => axes.reduce((sum, j) => sum + Math.abs(turned[j][i]) * h[j], 0)) : h; return [add(c, e, -1), add(c, e)]; });
    const around = ids => [axes.map(i => Math.min(...ids.map(k => bounds[k][0][i]))), axes.map(i => Math.max(...ids.map(k => bounds[k][1][i])))], area = ids => { const [lo, hi] = around(ids), [x, y, z] = add(hi, lo, -1); return x * y + y * z + z * x; };
    const nodes = []; (function grow(ids) {
      const [lo, hi] = around(ids), node = [...lo.map(v => v - 1e-3), 0, ...hi.map(v => v + 1e-3), ids.length === 1 ? ids[0] : -1]; nodes.push(node);
      if (ids.length > 1) { let best = [Infinity]; // cheapest cut by surface area over the three axes
        for (const x of axes) { const s = [...ids].sort((p, q) => bounds[p][0][x] + bounds[p][1][x] - bounds[q][0][x] - bounds[q][1][x]), stride = Math.max(1, s.length >> 4);
          for (let i = stride; i < s.length; i += stride) { const l = s.slice(0, i), r = s.slice(i), cost = area(l) * i + area(r) * r.length; if (cost < best[0]) best = [cost, l, r]; } }
        grow(best[1]); grow(best[2]); }
      node[3] = nodes.length;
    })(b.prims.map((_, i) => i));
    const texels = new Float32Array(1024 * 4 * 4); [nodes, b.prims, b.mats, b.lamps].forEach((rows, r) => texels.set(rows.flat(), r * 4096));
    return { texels, nodes: nodes.length, lights: b.lamps.length };
  }

  // ---- Drawing
  let gl, trace, show, dataTex, kind, scene, name, cam, running = false, visible = true, last = 0, spent = 0, moved = 0, said = 0;
  let full, draft, passes = 0, row = 0, drafts = 0, busy = false, rate = 300; // rate: pixels traced per millisecond
  const LIMIT = 2000, st = { find: 0, bounces: 6, lens: 0, focus: 13, gain: 0, finish: 'none', core: 1, room: 1, pattern: 'cells', lamp: 'panel', angle: 38, lsize: 1, mat: 'glass', rough: .25, relief: 1.1, cells: 3.6 };
  const num = v => Number(v).toLocaleString(fr ? 'fr-CA' : 'en-CA'), clamp = (v, [a, b]) => Math.max(a, Math.min(b, v));
  async function program(fs) {
    const p = gl.createProgram(), shaders = [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].map(([t, s]) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); return o; }); gl.linkProgram(p);
    const ext = gl.getExtension('KHR_parallel_shader_compile'); while (ext && !gl.isContextLost() && !gl.getProgramParameter(p, ext.COMPLETION_STATUS_KHR)) await new Promise(r => setTimeout(r, 30));
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(shaders.map(o => gl.getShaderInfoLog(o)).join('\n') + gl.getProgramInfoLog(p));
    const at = {}; return { p, u: k => (at[k] ??= gl.getUniformLocation(p, k)) };
  }
  function texture(format, w, h) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h); for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, f, gl.NEAREST); return t; }
  function target(w, h) {
    gl.activeTexture(gl.TEXTURE0); const tex = [0, 1].map(() => texture(kind, w, h)), fbo = tex.map(t => { const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return f; });
    return { w, h, tex, fbo, ok: gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE, drop() { tex.forEach(t => gl.deleteTexture(t)); fbo.forEach(f => gl.deleteFramebuffer(f)); } };
  }
  async function setup() {
    gl = canvas.getContext('webgl2', { antialias: false, alpha: false });
    if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'))) { gl = null; return false; }
    kind = gl.RGBA32F; const probe = target(4, 4); if (!probe.ok) kind = gl.RGBA16F; probe.drop(); dataTex = texture(gl.RGBA32F, 1024, 4);
    gl.bindVertexArray(gl.createVertexArray()); [trace, show] = await Promise.all([program(TRACE), program(SHOW)]); load();
    while (gl.getError()); const one = target(1, 1); draw(one, 0, 0, 1, [0, 0]); one.drop(); if (gl.getError()) throw new Error('The first draw failed'); return true;
  }
  function load() {
    const b = builder(); SCENES[name].build(b, st); scene = pack(b);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, dataTex); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 1024, 4, gl.RGBA, gl.FLOAT, scene.texels);
  }
  const restart = () => { passes = row = drafts = 0; spent = 0; };
  function eye() { const v = SCENES[name].view, { yaw, pitch, dist } = cam, b = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)], fwd = times(b, -1), k = Math.tan(v.fov * Math.PI / 360), right = unit(cross(fwd, [0, 1, 0])); return { eye: add(v.at, b, dist), fwd, right: times(right, k), up: times(cross(right, fwd), k), bg: SCENES[name].bg || [0, 0, 0] }; }
  const bind = (slot, t) => { gl.activeTexture(gl.TEXTURE0 + slot); gl.bindTexture(gl.TEXTURE_2D, t); };
  function draw(to, n, y, h, pick) {
    gl.useProgram(trace.p); const u = trace.u, e = eye(), i = n % 2; bind(0, to.tex[i]); bind(1, dataTex); gl.uniform1i(u('data'), 1);
    gl.bindFramebuffer(gl.FRAMEBUFFER, to.fbo[1 - i]); gl.viewport(0, 0, to.w, to.h); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, y, to.w, h);
    for (const k in e) gl.uniform3fv(u(k), e[k]); for (const k of ['lens', 'focus']) gl.uniform1f(u(k), st[k]); for (const [k, v] of Object.entries({ frame: n, bounces: st.bounces, find: st.find, nodes: scene.nodes, lights: scene.lights, picking: pick ? 1 : 0 })) gl.uniform1i(u(k), v);
    gl.uniform1f(u('cap'), SCENES[name].cap || 1e9); gl.uniform2f(u('res'), to.w, to.h); gl.uniform2fv(u('pickAt'), pick || [0, 0]); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.disable(gl.SCISSOR_TEST);
  }
  function paint() {
    if (!full || !draft) return; if (canvas.width !== full.w || canvas.height !== full.h) { canvas.width = full.w; canvas.height = full.h; }
    gl.useProgram(show.p); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, full.w, full.h); bind(0, full.tex[passes ? passes % 2 : 1]); bind(1, draft.tex[drafts % 2]);
    gl.uniform1i(show.u('draft'), 1); gl.uniform2f(show.u('res'), full.w, full.h); gl.uniform1f(show.u('gain'), 2 ** st.gain); for (const [k, on] of [['vignette', st.finish === 'vignette'], ['grey', st.finish === 'grey'], ['split', st.find === 3]]) gl.uniform1i(show.u(k), on ? 1 : 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function fit(grow) { // a slow graphics card gets a smaller picture instead of a long wait
    const most = Math.min(1280, canvas.clientWidth * Math.min(devicePixelRatio || 1, 2)), w = Math.round(Math.min(most, Math.max(320, Math.sqrt(rate * 700 * 16 / 9))) / 16) * 16;
    if (grow ? w > full.w * 1.2 : !full || Math.abs(full.w - w) > full.w * .12) { full?.drop(); full = target(w, w * 9 / 16); restart(); }
  }
  // Each step hands the card about ten milliseconds of work and waits until it is done, so the page stays responsive.
  function step(now) {
    if (!running) return; requestAnimationFrame(step);
    if (!visible || document.hidden || gl.isContextLost()) { last = 0; return; }
    if (last && passes < LIMIT) spent += Math.min(200, now - last); last = now; if (busy || !canvas.clientWidth || passes >= LIMIT) return;
    const budget = rate * 10; let pixels = 0;
    if (!row && drafts && spent < 2500) fit(passes > 0); // the first measurements are often too low
    if (!drafts || now - moved < 160) {
      if (!drafts) { fit(); full.fbo.forEach(f => { gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); });
        const w = Math.round(Math.min(full.w / 2, Math.max(96, Math.sqrt(budget * 16 / 9))) / 16) * 16; if (!draft || Math.abs(draft.w - w) > draft.w * .2) { draft?.drop(); draft = target(w, w * 9 / 16); } }
      draw(draft, drafts++, 0, draft.h); pixels = draft.w * draft.h;
    } else for (let i = 0; i < 4 && pixels < budget && passes < LIMIT; i++) {
      const h = Math.min(full.h - row, Math.max(2, Math.ceil((budget - pixels) / full.w))); draw(full, passes, full.h - row - h, h); pixels += h * full.w; row += h; if (row >= full.h) { row = 0; passes++; }
    }
    paint(); say(); busy = true; const t = performance.now(), mark = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
    (function wait() {
      if (!gl || gl.isContextLost()) { busy = false; return; } if (gl.getSyncParameter(mark, gl.SYNC_STATUS) !== gl.SIGNALED) { setTimeout(wait, 1); return; }
      gl.deleteSync(mark); busy = false; rate = clamp(rate + (pixels / Math.max(.5, performance.now() - t) - rate) * .35, [2, 4e5]);
    })();
  }
  function say() {
    const t = performance.now(); if (t - said < 250 && passes < LIMIT) return; said = t; const n = Math.max(passes, 1), size = `${Math.round(spent / 1000)} s, ${full.w} × ${full.h}.`;
    out.textContent = L(`${num(n)} light path${n > 1 ? 's' : ''} per pixel, ${size}`, `${num(n)} chemin${n > 1 ? 's' : ''} de lumière par pixel, ${size}`) + (passes >= LIMIT ? L(' Finished.', ' Terminé.') : '');
  }

  // ---- Controls
  const about = () => { note.textContent = $(`[data-scene="${name}"]`).dataset.about; };
  function play(on) { running = on; go.textContent = on ? L('Pause', 'Pause') : L('Continue', 'Continuer'); if (on) { root.classList.add('is-running'); last = 0; requestAnimationFrame(step); } }
  go.addEventListener('click', async () => {
    if (scene) { play(!running); return; }
    go.disabled = true; note.textContent = L('Preparing the scene…', 'Préparation de la scène…');
    try { if (!await setup()) { note.textContent = L('This device cannot run the demo: it needs WebGL 2 with floating-point images. The pictures below show the result.', 'Cet appareil ne peut pas lancer la démo : elle demande WebGL 2 avec des images en virgule flottante. Les images plus bas montrent le résultat.'); return; } }
    catch (e) { scene = null; note.textContent = L('The graphics driver refused the program, so the demo stays off.', 'Le pilote graphique a refusé le programme, la démo reste éteinte.'); console.warn(e); return; }
    go.disabled = false; about(); play(true);
  });
  canvas.addEventListener('webglcontextlost', () => { running = busy = false; scene = full = draft = null; root.classList.remove('is-running'); go.disabled = true; note.textContent = L('The graphics card stopped the demo. Reload the page to try again.', 'La carte graphique a arrêté la démo. Rechargez la page pour réessayer.'); });
  function change(rebuild) { if (!scene) return; if (rebuild) load(); restart(); if (!running) play(true); }
  const fields = {}; $$('[data-set]').forEach(i => { fields[i.dataset.set] = i; });
  function sync() {
    for (const k in fields) { fields[k].value = st[k]; const o = fields[k].parentElement.querySelector('output'); if (o) o.textContent = num(st[k]); }
    $$('[data-for]').forEach(e => { const [k, v] = (e.dataset.when || '').split('='); e.hidden = !e.dataset.for.split(' ').includes(name) || (name === 'box' && k && !v.split('|').includes(st[k])); });
    $$('[data-scene]').forEach(b => b.setAttribute('aria-pressed', b.dataset.scene === name));
  }
  function choose(next) {
    name = next; const v = SCENES[name].view; cam = { yaw: v.yaw, pitch: v.pitch, dist: v.dist }; fields.focus.min = Math.max(1, v.dists[0] - 3); fields.focus.max = v.dists[1] + 5;
    Object.assign(st, { lens: 0, focus: v.focus, bounces: 6 }, SCENES[name].set); sync(); if (scene) about(); change(true);
  }
  $$('[data-scene]').forEach(b => b.addEventListener('click', () => choose(b.dataset.scene)));
  for (const [k, i] of Object.entries(fields)) i.addEventListener('input', () => {
    st[k] = i.type === 'range' || k === 'find' ? Number(i.value) : i.value; sync();
    if (k === 'gain' || k === 'finish') { if (scene) paint(); return; } if (i.type === 'range') moved = performance.now(); change(!['find', 'bounces', 'lens', 'focus'].includes(k));
  });
  $('[data-save]').addEventListener('click', () => { if (!scene || !full) return; paint(); const a = document.createElement('a'); a.download = `path-tracer-${name}.png`; a.href = canvas.toDataURL('image/png'); a.click(); });

  function look(dx, dy, zoom = 1) { const v = SCENES[name].view; cam = { yaw: clamp(cam.yaw + dx, v.yaws), pitch: clamp(cam.pitch + dy, v.pitches), dist: clamp(cam.dist * zoom, v.dists) }; moved = performance.now(); change(false); }
  function focusOn(x, y) { // a click measures the distance under the pointer
    const r = canvas.getBoundingClientRect(), at = [((x - r.left) * 2 - r.width) / r.height, 1 - (y - r.top) * 2 / r.height], one = target(1, 1), d = new Float32Array(4);
    draw(one, 0, 0, 1, at); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.FLOAT, d); one.drop(); if (!(d[0] > 0)) return;
    st.focus = clamp(Math.round(d[0] * 10) / 10, [Number(fields.focus.min), Number(fields.focus.max)]); if (!st.lens) st.lens = .1; sync(); change(false); note.textContent = L(`Focused at a distance of ${num(st.focus)}.`, `Mise au point à une distance de ${num(st.focus)}.`);
  }
  const held = new Map(); let travel = 0, gap = 0; const spread = () => { const [a, b] = [...held.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; };
  canvas.addEventListener('pointerdown', e => { if (!scene || e.button) return; held.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); if (held.size === 1) travel = 0; else { travel = 99; gap = spread(); } });
  canvas.addEventListener('pointermove', e => {
    const p = held.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; held.set(e.pointerId, [e.clientX, e.clientY]); travel += Math.abs(dx) + Math.abs(dy);
    if (held.size === 2) { const g = spread(); look(0, 0, gap / g); gap = g; } else if (travel > 4) look(-dx * .004, dy * .004);
  });
  canvas.addEventListener('pointerup', e => { if (held.delete(e.pointerId) && travel <= 4) focusOn(e.clientX, e.clientY); });
  canvas.addEventListener('pointercancel', e => held.delete(e.pointerId));
  canvas.addEventListener('wheel', e => { if (!scene || !e.ctrlKey) return; e.preventDefault(); look(0, 0, Math.exp(clamp(e.deltaY, [-60, 60]) * .004)); }, { passive: false }); // a trackpad pinch arrives as Ctrl + wheel
  canvas.addEventListener('keydown', e => { const k = { ArrowLeft: [-.05, 0], ArrowRight: [.05, 0], ArrowUp: [0, .04], ArrowDown: [0, -.04], '+': [0, 0, .92], '=': [0, 0, .92], '-': [0, 0, 1.09] }[e.key]; if (k && scene && !e.ctrlKey && !e.metaKey) { e.preventDefault(); look(...k); } });
  $$('[data-zoom]').forEach(b => b.addEventListener('click', () => { if (scene) look(0, 0, Number(b.dataset.zoom)); }));
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  choose('genesis');
})();
