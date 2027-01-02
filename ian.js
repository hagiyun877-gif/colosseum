// 이안과 메카 백야의 생김새: 모서리를 깎은 각진 진주빛 철판, 세 동력원과 역삼각형 빛줄기
import * as T from './three.js';
import {detKey,PB,sp,cy,tor,M} from './models.js';
const PI=Math.PI,V3=(a)=>new T.Vector3(...a),LO=()=>!!detKey();
// 겉감: a 진주 철판, b 둘째 철판, c 이음매, l 빛. bt: 둘째 철판의 재질(8 진주, 7 쇠)
export const SUIT={'':{a:'#f3f5fa',b:'#b9c5de',c:'#2a2f3b',d:'#454d60',l:'#c8ff4a',h:'#f4ffd0',bt:8},a:{a:'#f7f4ee',b:'#ff8a2a',c:'#3a3e4a',d:'#5a606e',l:'#5ad8ff',h:'#e0f8ff',bt:8},b:{a:'#b5141e',b:'#f2c040',c:'#3a0a12',d:'#6a1a22',l:'#ffd84a',h:'#fff6c8',k:'#2f9dff',kh:'#dcf4ff',bt:7}};
const Su=sk=>SUIT[sk||'']||SUIT[''];
// ── 각진 입체의 모서리를 얇게 깎아 빛이 걸리게 한다
const G0={},ck=(k,f)=>{k+=detKey();return G0[k]||(G0[k]=f())};
function bev(V,F,e=.01){const P=V.map(V3),n0=F.map(f=>{const n=new T.Vector3();for(let i=0;i<f.length;i++){const a=P[f[i]],b=P[f[(i+1)%f.length]];n.x+=(a.y-b.y)*(a.z+b.z);n.y+=(a.z-b.z)*(a.x+b.x);n.z+=(a.x-b.x)*(a.y+b.y)}return n.normalize()});
 // 안팎이 뒤집힌 입체는 스스로 바로잡는다
 let vol=0;F.forEach((f,i)=>{const a=P[f[0]];for(let k=1;k<f.length-1;k++){const b=P[f[k]],c=P[f[k+1]];vol+=a.dot(b.clone().cross(c))}});if(vol<0){F=F.map(f=>[...f].reverse());n0.forEach(n=>n.negate())}
 const pos=[],nor=[],tri=(a,b,c,na,nb,nc)=>{const u=b.clone().sub(a),v=c.clone().sub(a).cross(u).negate(),s=na.clone().add(nb).add(nc);if(v.lengthSq()<1e-12)return;const k=v.dot(s)<0;for(const [p,q] of k?[[a,na],[c,nc],[b,nb]]:[[a,na],[b,nb],[c,nc]]){pos.push(p.x,p.y,p.z);nor.push(q.x,q.y,q.z)}};
 if(!e||LO()){F.forEach((f,i)=>{for(let k=1;k<f.length-1;k++)tri(P[f[0]],P[f[k]],P[f[k+1]],n0[i],n0[i],n0[i])})}
 else{const I=F.map((f,i)=>f.map((v,k)=>{const p=P[v],a=P[f[(k+1)%f.length]].clone().sub(p),b=P[f[(k+f.length-1)%f.length]].clone().sub(p),la=a.length(),lb=b.length();a.divideScalar(la||1);b.divideScalar(lb||1);const s=Math.max(.25,a.clone().cross(b).length()),q=Math.min(e,la*.3*s,lb*.3*s);return p.clone().addScaledVector(a.add(b),q/s)})),E=new Map(),VF=V.map(()=>[]);
  F.forEach((f,i)=>{const L=I[i];for(let k=1;k<f.length-1;k++)tri(L[0],L[k],L[k+1],n0[i],n0[i],n0[i]);f.forEach((v,k)=>{const w=f[(k+1)%f.length],key=Math.min(v,w)+'_'+Math.max(v,w),o=E.get(key),me={i,a:v,b:w,pa:L[k],pb:L[(k+1)%f.length]};VF[v].push([L[k],n0[i]]);if(!o)E.set(key,me);else{const A=o.a===v?[o.pa,o.pb]:[o.pb,o.pa];tri(me.pa,me.pb,A[1],n0[i],n0[i],n0[o.i]);tri(me.pa,A[1],A[0],n0[i],n0[o.i],n0[o.i])}})});
  for(const L of VF){if(L.length<3)continue;const n=new T.Vector3(),c=new T.Vector3();for(const [p,q] of L){n.add(q);c.add(p)}c.divideScalar(L.length);n.normalize();const u=L[0][0].clone().sub(c).projectOnPlane(n).normalize(),w=n.clone().cross(u);L.sort((x,y)=>{const A=q=>{const d=q[0].clone().sub(c);return Math.atan2(d.dot(w),d.dot(u))};return A(x)-A(y)});for(let k=1;k<L.length-1;k++)tri(L[0][0],L[k][0],L[k+1][0],L[0][1],L[k][1],L[k+1][1])}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));return g}
// 테두리와 솟은 꼭짓점으로 만든 판. d: 두께 방향
const pan=(o,ap,d,e)=>{const n=o.length,V=[...o,...o.map(p=>[p[0]+d[0],p[1]+d[1],p[2]+d[2]])],F=[];if(ap){V.push(ap);for(let i=0;i<n;i++)F.push([i,(i+1)%n,2*n])}else F.push(o.map((_,i)=>i));for(let i=0;i<n;i++)F.push([i,n+i,n+(i+1)%n,(i+1)%n]);F.push(o.map((_,i)=>n+n-1-i));return bev(V,F,e)};
// 단면을 이어 만든 통
const loft=(R,e,open)=>{const n=R[0].length,V=R.flat(),F=[];for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const k=(i+1)%n;F.push([j*n+i,j*n+k,(j+1)*n+k,(j+1)*n+i])}if(!open)F.push(R[0].map((_,i)=>n-1-i));F.push(R[0].map((_,i)=>(R.length-1)*n+i));return bev(V,F,e)};
// 육각 통: 높이 y마다 [반지름x, 반지름z, 중심x, 중심z]
const hex=(L,n=6,e=.008,o=PI/6)=>loft(L.map(([y,rx,rz,cx=0,cz=0])=>Array.from({length:n},(_,i)=>{const a=o+i/n*PI*2;return [cx+Math.sin(a)*rx,y,cz+Math.cos(a)*rz]})),e);
const box=(w,h,d,e=.008,tx=1,tz=tx)=>loft([[-h/2,1,1],[h/2,tx,tz]].map(([y,a,b])=>[[w/2*a,y,d/2*b],[w/2*a,y,-d/2*b],[-w/2*a,y,-d/2*b],[-w/2*a,y,d/2*b]]),e);
// 빛줄기: 점을 잇는 납작한 선. ph: 흐르는 순서
const wire=(pts,r=.011)=>{const P=pts.map(V3),pos=[],nor=[],idx=[],n=LO()?3:6;let acc=0;P.forEach((p,i)=>{const t=P[Math.min(P.length-1,i+1)].clone().sub(P[Math.max(0,i-1)]).normalize(),u=Math.abs(t.y)>.9?new T.Vector3(1,0,0):new T.Vector3(0,1,0),a=t.clone().cross(u).normalize(),b=a.clone().cross(t);for(let k=0;k<n;k++){const q=k/n*PI*2,d=a.clone().multiplyScalar(Math.cos(q)).addScaledVector(b,Math.sin(q));pos.push(p.x+d.x*r,p.y+d.y*r,p.z+d.z*r);nor.push(d.x,d.y,d.z)}if(i)for(let k=0;k<n;k++){const q=(k+1)%n,x=(i-1)*n,y=i*n;idx.push(x+k,y+k,x+q,x+q,y+k,y+q)}});void acc;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);return g};
const mid=(a,b,n)=>Array.from({length:n+1},(_,i)=>a.map((v,k)=>v+(b[k]-v)*i/n));
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v,lin=(v,a,b,p,q)=>p+(q-p)*cl((v-a)/(b-a));
const mr=q=>q<0?M(0,0,0,0,0,0,-1,1,1):M();
// 몸통 역삼각형의 세 꼭짓점: 두 어깨 끝과 허리
export const KP3=[[-.335,.405,.17],[.335,.405,.17],[0,-.035,.292]];
// 작은 동력원 하나: 육각 테 안에 빛나는 알
export const coreB=(b,S,m,s=1)=>{const A=(g,c,x,t)=>b.add(g,c,m.clone().multiply(x),undefined,t),k=M(0,0,0,PI/2,0,0,s);A(ck('co',()=>hex([[-.02,.066,.066],[.012,.06,.06],[.02,.046,.046]],6,.006)),S.d,k,7);A(ck('co2',()=>hex([[.0,.036,.036],[.026,.036,.036],[.036,.022,.022]],6,.004)),S.k||S.l,k,6);A(sp(.016*s,8),S.kh||S.h,M(0,0,.032*s),6)};
// 다른 괴수도 같은 도구로 만든다
export const KIT={bev,pan,loft,hex,box,wire,ck,LO};
// 가슴의 세 점을 잇는 선. 몸에서 살짝 떠 있다
const tri3=()=>{const [L,R,W]=KP3,a=mid(L,R,10).map((p,i)=>{const q=i/10,k=Math.sin(q*PI);return [p[0],p[1]-.012*k,p[2]+.095*Math.pow(k,.7)]}),s=X=>mid(X,W,9).map((p,i)=>{const q=i/9,k=Math.sin(q*PI);return [p[0]*(1+.02*k),p[1],p[2]+.058*Math.pow(k,.8)]});return [a,s(L),s(R)]};
export const IAN={
// 머리: 앞이 뾰족한 쐐기 투구, 눈 대신 세로로 내려오는 빛 한 줄기
head(b,l,sk){const S=Su(sk),A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t);
 if(sk==='a'){// 탐사대: 둥근 유리 투구
  A(sp(.42,22),S.a,M(0,.03,-.03));A(new T.SphereGeometry(.392,30,18,PI*.16,PI*.68,PI*.25,PI*.5),'#16304e',M(0,.03,.06),7);A(tor(.345,.034,PI*2,40),S.b,M(0,.02,.262,-.02,0,0,1.12,.94,1));A(ck('ahc',()=>hex([[-.06,.3,.28],[.0,.4,.38],[.05,.36,.34]],12,.01)),S.b,M(0,-.31,-.02));
  for(const q of [-1,1]){A(ck('ear',()=>hex([[-.05,.12,.12],[.03,.11,.11],[.055,.07,.07]],8,.01)),S.b,M(q*.42,.03,-.02,0,0,-q*PI/2));A(cy(.012,.016,.3,8),S.c,M(q*.46,.26,-.06,0,0,-q*.15),7);A(sp(.032,10),S.l,M(q*.485,.42,-.06),6)}
  A(wire(Array.from({length:13},(_,i)=>{const a=(i/12-.5)*1.9;return [0,.03+Math.sin(-a)*.395,.06+Math.cos(a)*.4]}),.017),S.l,null,(x,y)=>lin(y,.4,-.35,0,.3));return}
 const Y=[-.345,-.2,-.03,.11,.265,.395],tz=[.265,.395,.438,.425,.335,.095],C=[[.115,.185],[.205,.262],[.27,.28],[.285,.225],[.23,.12],[.1,-.03]],D=[[.195,-.01],[.325,-.01],[.395,-.03],[.392,-.05],[.315,-.08],[.13,-.13]],E=[[.15,-.19],[.255,-.27],[.325,-.315],[.32,-.33],[.245,-.3],[.1,-.22]],B=[-.235,-.345,-.41,-.425,-.375,-.25],lv=(i,x0,k=1,dy=0)=>[[x0,Y[i]+dy,tz[i]*k],[C[i][0]*k,Y[i]+dy,C[i][1]*k],[D[i][0]*k,Y[i]+dy,D[i][1]*k],[E[i][0]*k,Y[i]+dy,E[i][1]*k],[x0*.7,Y[i]+dy,B[i]*k],[0.004,Y[i]+dy,-.05]];
 A(ck('hin',()=>hex([[-.33,.13,.17],[-.1,.29,.315],[.15,.28,.3],[.36,.1,.14]],8,.01)),S.c,M(0,0,.01),7);
 for(const q of [-1,1]){const m=mr(q);
  A(ck('hj',()=>loft([lv(0,.021,.97),lv(1,.021,.99),[...lv(2,.021,.985,-.035)]],.012)),S.a,m);// 턱
  A(ck('hs',()=>loft([lv(2,.021,1.035,.0),lv(3,.021,1.045),lv(4,.021,1.045),lv(5,.021,1.04)],.014)),S.a,m);// 머리
  // 볼과 관자놀이에 겹친 판
  A(ck('hc',()=>pan([[.085,-.055,.405],[.25,-.03,.312],[.335,-.06,.13],[.3,-.2,.11],[.19,-.27,.236],[.085,-.2,.366]],[.235,-.13,.325],[-.05,0,-.06],.009)),S.b,m,S.bt);
  A(ck('ht',()=>pan([[.3,.06,.235],[.418,.075,-.02],[.45,.2,-.27],[.40,.235,-.3],[.335,.18,-.02]],[.395,.135,-.02],[-.05,-.02,0],.008)),S.b,m,S.bt);
  A(ck('hf',()=>pan([[.045,.34,.232],[.095,.385,.06],[.085,.455,-.3],[.05,.445,-.3],[.028,.4,.06]],[.066,.435,.0],[-.006,-.09,-.01],.006)),S.a,m);// 머리 위 날
  A(ck('hb',()=>pan([[.06,-.02,-.415],[.24,-.02,-.36],[.27,-.2,-.25],[.16,-.3,-.23],[.05,-.28,-.265]],[.15,-.14,-.365],[0,0,.06],.008)),S.b,m,S.bt);// 뒷덜미
  coreB(b,S,M(q*.412,.02,-.04,0,q*PI/2),.82);
  A(wire([[.325,-.04,.17],[.415,-.02,-.04],[.35,-.02,-.33],[.1,-.02,-.425]],.0085),S.l,m,(x,y,z)=>lin(z,.2,-.45,.2,.6))}
 // 세로 빛줄기
 const Z=y=>{for(let i=0;i<5;i++)if(y<=Y[i+1]){const k=(y-Y[i])/(Y[i+1]-Y[i]);return (tz[i]+(tz[i+1]-tz[i])*k)*(y>-.03?1.035:.985)}return tz[5]};const n=LO()?7:20,L=Array.from({length:n+1},(_,i)=>{const y=.375-i/n*.705;return [0,y,Z(y)-.008]});A(wire(L,.0195),S.l,null,(x,y)=>lin(y,.38,-.33,0,.32));A(wire(L.slice(1,-1).map(p=>[0,p[1],p[2]+.014]),.0075),S.h,null,6);
 const at=(x,y)=>{let i=2;while(i<4&&y>Y[i+1])i++;const k=(y-Y[i])/(Y[i+1]-Y[i]),f=(a,b)=>(a+(b-a)*k)*1.043,t=f(tz[i],tz[i+1]),cx=f(C[i][0],C[i+1][0]),cz=f(C[i][1],C[i+1][1]),dx=f(D[i][0],D[i+1][0]),dz=f(D[i][1],D[i+1][1]),a=Math.abs(x);return a<cx?t+(cz-t)*(a-.02)/(cx-.02):cz+(dz-cz)*(a-cx)/(dx-cx)},EY=[-.315,-.293,-.2,-.1,-.02,.02,.1,.2,.293,.315].map(x=>{const y=.052+.16*Math.abs(x);return [x,y,at(x,y)+(LO()?.014:.003)]});A(wire(EY,LO()?.011:.0078),S.l,null,x=>lin(Math.abs(x),0,.32,.12,.3))},
// 몸통
body(b,l,bw,sk){const S=Su(sk),A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t);
 A(ck('bc',()=>hex([[-.14,.2,.17],[.02,.215,.18],[.2,.265,.19],[.4,.27,.17],[.48,.15,.13]],10,.012)),S.c,null,7);
 for(const q of [-1,1]){const m=mr(q);
  A(ck('b1',()=>pan([[.014,.435,.215],[.15,.47,.155],[.285,.43,.115],[.318,.31,.1],[.285,.19,.135],[.014,.135,.262]],[.135,.315,.262],[-.03,0,-.07],.011)),S.a,m);// 가슴
  A(ck('b2',()=>pan([[.014,.118,.262],[.24,.17,.17],[.25,.105,.16],[.2,.055,.175],[.014,.03,.255]],[.11,.098,.25],[-.02,0,-.06],.009)),S.b,m,S.bt);
  A(ck('b3',()=>pan([[.014,.015,.25],[.19,.04,.178],[.2,-.03,.165],[.014,-.075,.235]],[.09,-.01,.232],[-.02,0,-.05],.008)),S.a,m);
  A(ck('bs',()=>pan([[.3,.29,.09],[.315,.3,-.06],[.28,.1,-.07],[.235,.02,0],[.265,.12,.1]],[.318,.18,.01],[-.07,0,0],.009)),S.b,m,S.bt);// 옆구리
  A(ck('cv',()=>pan([[.1,.49,.13],[.26,.475,.16],[.37,.45,.12],[.385,.455,-.03],[.3,.5,-.12],[.11,.52,-.1]],[.26,.525,.03],[0,-.06,0],.011)),S.a,m);// 어깨 받침
  // 등
  A(ck('k1',()=>pan([[.05,.45,-.17],[.28,.44,-.125],[.31,.31,-.12],[.2,.15,-.2],[.05,.11,-.225]],[.16,.31,-.25],[-.02,0,.07],.011)),S.a,m);
  A(ck('k2',()=>pan([[.045,.09,-.22],[.19,.13,-.19],[.22,.03,-.16],[.16,-.08,-.18],[.045,-.1,-.2]],[.12,.02,-.235],[-.01,0,.06],.009)),S.b,m,S.bt);
  A(wire([[.365,.44,.13],[.395,.47,.02],[.3,.49,-.13],[.235,.4,-.175],[.215,.24,-.215],[.12,.1,-.245],[.035,-.02,-.225]],.0095),S.l,m,(x,y,z)=>lin(y-z*.4,.4,-.1,.2,.85));
  // 허리 둘레의 판
  for(const [a,h,i] of [[.48,.19,0],[1.35,.22,1],[2.3,.2,2]])A(ck('hp',()=>pan([[-.085,0,0],[.085,0,0],[.1,-.11,.03],[.04,-.215,.055],[-.04,-.215,.055],[-.1,-.11,.03]],[0,-.1,.065],[0,0,-.045],.009)),i%2?S.b:S.a,M(Math.sin(a)*.235*q,-.06,Math.cos(a)*.2,-.16*Math.cos(a),a*q,.1*Math.sin(a)*q,1,h/.215,1),i%2?S.bt:8)}
 // 척추와 허리띠
 for(let i=0;i<4;i++)A(ck('sp',()=>pan([[-.03,.05,0],[.03,.05,0],[.042,0,0],[.026,-.05,0],[-.026,-.05,0],[-.042,0,0]],[0,0,-.03],[0,0,.05],.007)),i%2?S.b:S.a,M(0,.38-i*.125,-.215-(i===1||i===2?.03:0)),i%2?S.bt:8);
 A(ck('bl',()=>hex([[-.1,.235,.2],[-.08,.25,.215],[-.045,.25,.215],[-.03,.232,.198]],12,.006)),S.d,null,7);
 A(ck('bk',()=>pan([[-.085,.03,.215],[.085,.03,.215],[.105,-.05,.215],[.045,-.16,.2],[-.045,-.16,.2],[-.105,-.05,.215]],[0,-.04,.275],[0,0,-.07],.01)),S.a,null);
 // 등의 날개 받침
 for(const q of [-1,1])for(const y of [.35,.19])A(ck('wm',()=>hex([[-.03,.045,.045],[.02,.05,.05],[.035,.03,.03]],6,.006)),S.d,M(q*.1,y,-.255,-PI/2),7);
 const [t0,t1,t2]=tri3();for(const L of [t0,t1,t2])A(wire(L,.0125),S.l,null,(x,y)=>lin(y,-.03,.41,0,.3))},
// 팔: q -1 오른손, 1 왼손
arm(b,l,bw,q,sk){const S=Su(sk),m=mr(q),A=(g,c,x,t=8)=>b.add(g,c,x?m.clone().multiply(x):m,undefined,t),ph=(x,y)=>lin(y,.1,-.42,.3,.95);
 A(cy(.078,.07,.24,10),S.c,M(0,-.12,0),7);A(sp(.085,10),S.c,M(0,-.215,.012),7);
 // 어깨 덮개 두 겹
 A(ck('p1',()=>pan([[-.1,.085,.12],[.07,.1,.115],[.165,.02,.085],[.17,.02,-.085],[.07,.1,-.115],[-.1,.085,-.12]],[.045,.15,0],[.02,-.1,0],.013)),S.a,null);
 A(ck('p2',()=>pan([[.05,.01,.15],[.17,.0,.095],[.185,0,-.095],[.05,.01,-.15],[.07,-.13,-.1],[.14,-.155,0],[.07,-.13,.1]],[.185,-.055,0],[-.06,0,0],.01)),S.b,null,S.bt);
 A(ck('u1',()=>pan([[-.05,-.02,.1],[.05,-.03,.1],[.065,-.12,.1],[0,-.18,.105],[-.06,-.12,.1]],[0,-.09,.135],[0,0,-.05],.008)),S.a,null);
 // 팔뚝: 손목으로 갈수록 넓어지는 각진 토시
 const f=M(0,-.3,.07,-.42);A(ck('f1',()=>hex([[.1,.078,.075],[.045,.105,.1],[-.055,.118,.11],[-.1,.095,.09]],6,.011,0)),S.a,f);
 A(ck('f2',()=>pan([[.05,.1,.06],[.05,.1,-.06],[.075,-.0,-.075],[.06,-.13,0],[.075,0,.075]],[.128,.02,0],[-.05,0,0],.008)),S.b,M(.045,-.285,.075,-.42),S.bt);
 A(ck('f3',()=>pan([[-.05,.13,0],[.05,.13,0],[.07,.0,0],[0,-.1,0],[-.07,.0,0]],[0,.03,.045],[0,0,-.04],.008)),S.a,M(0,-.255,.155,-.42));
 // 주먹: 손가락 마디마다 철판
 const h=M(0,-.425,.135,-.42);A(ck('h0',()=>box(.135,.12,.13,.014)),S.c,h,7);for(let i=0;i<4;i++)A(ck('h1',()=>box(.031,.075,.07,.007,.9)),S.a,h.clone().multiply(M(-.051+i*.034,-.038,.035+(i===1||i===2?.006:0))));for(let i=0;i<4;i++)A(ck('h2',()=>box(.03,.05,.045,.006)),S.b,h.clone().multiply(M(-.051+i*.034,-.07,-.012)),S.bt);A(ck('h3',()=>box(.045,.085,.05,.009)),S.a,h.clone().multiply(M(-.08,-.015,.03,0,0,.25)));A(ck('h4',()=>pan([[-.066,.06,0],[.066,.06,0],[.072,0,0],[.05,-.028,0],[-.05,-.028,0],[-.072,0,0]],[0,.02,.02],[0,0,-.04],.007)),S.a,h.clone().multiply(M(0,.018,.078)));
 // 어깨에서 손등까지 흐르는 빛
 A(wire([[.125,.095,.1],[.155,-.01,.115],[.12,-.15,.115],[.1,-.215,.125],[.1,-.3,.165],[.058,-.375,.2]],.0095),S.l,null,ph);A(wire([[.14,.07,-.09],[.16,-.04,-.1],[.1,-.16,-.07],[.11,-.27,.0],[.09,-.36,.06]],.0085),S.l,null,ph)},
leg(b,l,bw,sk){const S=Su(sk),A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t),ph=(x,y)=>lin(y,0,-.42,.25,.8);
 A(cy(.1,.075,.2,10),S.c,M(0,-.08,0),7);A(cy(.07,.06,.16,10),S.c,M(0,-.22,0),7);
 A(ck('l1',()=>hex([[.02,.1,.1],[-.03,.128,.125],[-.13,.118,.12],[-.165,.09,.09]],6,.011,0)),S.a,null);
 A(ck('l2',()=>pan([[-.05,.05,0],[.05,.05,0],[.062,-.01,0],[0,-.07,0],[-.062,-.01,0]],[0,0,.05],[0,0,-.05],.008)),S.b,M(0,-.175,.085,-.1),S.bt);// 무릎
 A(ck('l3',()=>hex([[-.19,.08,.08,0,0],[-.25,.118,.115,0,-.005],[-.33,.105,.11,0,0],[-.375,.085,.095,0,.01]],6,.011,0)),S.a,null);
 A(ck('l4',()=>pan([[-.058,-.19,.085],[.058,-.19,.085],[.072,-.27,.105],[.045,-.38,.115],[-.045,-.38,.115],[-.072,-.27,.105]],[0,-.27,.152],[0,0,-.05],.008)),S.b,null,S.bt);
 A(ck('l5',()=>loft([[[-.08,-.36,-.1],[.08,-.36,-.1],[.075,-.36,.08],[0,-.37,.12],[-.075,-.36,.08]],[[-.095,-.415,-.13],[.095,-.415,-.13],[.095,-.42,.13],[0,-.425,.235],[-.095,-.42,.13]]],.01)),S.a,null);// 발
 // 부양판: 발밑에 떠 있는 판과 빛
 A(ck('hv',()=>loft([[[-.12,-.462,-.17],[.12,-.462,-.17],[.14,-.462,.1],[0,-.462,.28],[-.14,-.462,.1]],[[-.09,-.49,-.13],[.09,-.49,-.13],[.1,-.49,.08],[0,-.49,.21],[-.1,-.49,.08]]],.007)),S.d,null,7);A(ck('hv2',()=>loft([[[-.07,-.488,-.1],[.07,-.488,-.1],[.08,-.488,.07],[0,-.488,.17],[-.08,-.488,.07]],[[-.055,-.5,-.08],[.055,-.5,-.08],[.06,-.5,.05],[0,-.5,.13],[-.06,-.5,.05]]],0)),S.l,null,6);A(wire([[-.122,-.458,-.172],[.122,-.458,-.172],[.142,-.458,.1],[0,-.458,.284],[-.142,-.458,.1],[-.122,-.458,-.172]],.008),S.l,null,()=>.85);
 for(const q of [-1,1])A(wire([[q*.1,.01,.05],[q*.126,-.08,.045],[q*.09,-.18,.075],[q*.108,-.26,.075],[q*.08,-.37,.09]],.0085),S.l,null,ph)},
parts:{
ap:['bd',(b,l,bw,sk)=>{for(let i=0;i<4;i++){const [u,f]=armF(i);armU(sub(b,u),Su(sk));armL(sub(b,f),Su(sk))}}],
u0:['bd',(b,l,bw,sk)=>armU(b,Su(sk))],v0:['bd',(b,l,bw,sk)=>armL(b,Su(sk))],u1:['bd',(b,l,bw,sk)=>armU(b,Su(sk))],v1:['bd',(b,l,bw,sk)=>armL(b,Su(sk))],u2:['bd',(b,l,bw,sk)=>armU(b,Su(sk))],v2:['bd',(b,l,bw,sk)=>armL(b,Su(sk))],u3:['bd',(b,l,bw,sk)=>armU(b,Su(sk))],v3:['bd',(b,l,bw,sk)=>armL(b,Su(sk))],
k0:['bd',(b,l,bw,sk)=>coreB(b,Su(sk),M(...KP3[0],-.25,-.5),1)],k1:['bd',(b,l,bw,sk)=>coreB(b,Su(sk),M(...KP3[1],-.25,.5),1)],k2:['bd',(b,l,bw,sk)=>coreB(b,Su(sk),M(...KP3[2],.06,0),1.12)],
tR:['aR',(b,l,bw,sk)=>hand3(b,Su(sk),-1)],tL:['aL',(b,l,bw,sk)=>hand3(b,Su(sk),1)],
w0:['bd',(b,l,bw,sk)=>wing(b,Su(sk),-1,1)],w1:['bd',(b,l,bw,sk)=>wing(b,Su(sk),1,1)],w2:['bd',(b,l,bw,sk)=>wing(b,Su(sk),-1,.78)],w3:['bd',(b,l,bw,sk)=>wing(b,Su(sk),1,.78)]}};
// ── 등의 로봇 팔: 위팔(원점에서 +y로 .6)과 아래팔(.5), 끝에는 세 갈래 발사구
function armU(b,S){const A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t),z=M(0,0,0,0,0,PI/2);
 A(ck('a0',()=>hex([[-.05,.062,.062],[.05,.062,.062]],8,.008)),S.d,z,7);A(ck('a1',()=>loft([[[-.032,.03,.028],[.032,.03,.028],[.032,.03,-.032],[-.032,.03,-.032]],[[-.026,.58,.024],[.026,.58,.024],[.026,.58,-.026],[-.026,.58,-.026]]],.006)),S.c,null,7);
 A(ck('a2',()=>pan([[-.05,.07,.03],[.05,.07,.03],[.072,.2,.026],[.046,.46,.026],[-.046,.46,.026],[-.072,.2,.026]],[0,.22,.088],[0,0,-.045],.008)),S.a,null);
 A(ck('a3',()=>pan([[-.045,.44,.03],[.045,.44,.03],[.056,.53,.03],[0,.6,.03],[-.056,.53,.03]],[0,.5,.078],[0,0,-.04],.007)),S.b,null,S.bt);
 A(cy(.013,.013,.36,6),S.d,M(0,.27,-.052),7);A(cy(.02,.02,.16,6),S.c,M(0,.18,-.052),7);
 A(ck('a4',()=>hex([[-.05,.056,.056],[.05,.056,.056]],8,.008)),S.d,M(0,.6,0,0,0,PI/2),7);for(const q of [-1,1]){coreB(b,S,M(q*.045,.6,0,0,q*PI/2),.62);A(wire([[q*.05,.085,.034],[q*.073,.2,.03],[q*.047,.45,.03]],.0075),S.l,null,(x,y)=>lin(y,0,.6,.3,.6))}}
function armL(b,S){const A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t);
 A(ck('a5',()=>loft([[[-.028,.02,.026],[.028,.02,.026],[.028,.02,-.026],[-.028,.02,-.026]],[[-.024,.36,.022],[.024,.36,.022],[.024,.36,-.022],[-.024,.36,-.022]]],.005)),S.c,null,7);
 A(ck('a6',()=>pan([[-.042,.05,.028],[.042,.05,.028],[.062,.14,.028],[.036,.33,.028],[-.036,.33,.028],[-.062,.14,.028]],[0,.15,.08],[0,0,-.045],.007)),S.a,null);
 A(ck('a7',()=>hex([[.33,.036,.036],[.36,.06,.06],[.4,.06,.06],[.415,.045,.045]],6,.007)),S.d,null,7);A(ck('a8',()=>hex([[.41,.034,.034],[.45,.03,.03],[.475,.012,.012]],6,0)),S.l,null,6);
 for(let i=0;i<3;i++)A(ck('a9',()=>loft([[[-.024,.37,.05],[.024,.37,.05],[.02,.37,.078],[-.02,.37,.078]],[[-.022,.45,.07],[.022,.45,.07],[.016,.45,.1],[-.016,.45,.1]],[[-.006,.56,.03],[.006,.56,.03],[.005,.56,.045],[-.005,.56,.045]]],.006)),i?S.a:S.b,M(0,0,0,0,i*PI*2/3),i?8:S.bt);
 for(const q of [-1,1])A(wire([[q*.043,.06,.032],[q*.063,.14,.032],[q*.037,.32,.032]],.007),S.l,null,(x,y)=>lin(y,0,.4,.6,1))}
// 팔마다 뿌리, 접은 방향, 편 자리. e: 펴진 정도 0~1
const AP=[[-1,.24,.4,-.235],[1,.24,.4,-.235],[-1,.285,.16,-.19],[1,.285,.16,-.19]],X1=new T.Vector3(),X2=new T.Vector3(),X3=new T.Vector3(),X4=new T.Vector3(),XP=new T.Vector3(),XE=new T.Vector3(),XF=new T.Vector3(),XM=new T.Matrix4(),XQ=new T.Quaternion();
const bz=(o,a,m,b,t)=>{const u=1-t;return o.set(a[0]*u*u+2*u*t*m[0]+b.x*t*t,a[1]*u*u+2*u*t*m[1]+b.y*t*t,a[2]*u*u+2*u*t*m[2]+b.z*t*t).normalize()};
// y축은 팔의 방향, z축은 겉철판이 보는 쪽
const aimY=(q,d,rx,ry,rz)=>{X3.set(rx,ry,rz).addScaledVector(d,-(rx*d.x+ry*d.y+rz*d.z)).normalize();X4.copy(d).cross(X3);XM.makeBasis(X4,d,X3);return q.setFromRotationMatrix(XM)};
function armS(i,e,out,iq,wob=0,rec=0){const [q,x,y,z]=AP[i],up=i<2;XP.set(q*x,y,z);
 // 편 자세: 끝의 자리와 겨누는 곳(몸이 돌아가도 앞을 본다)
 const Tp=XF.set(q*(up?.78:.66),(up?.8:.02)+wob,(up?.27:.3)-rec*.16);const d2=X1.set(q*.04,.31,1.75).sub(Tp).normalize();if(iq){d2.applyQuaternion(iq);Tp.applyQuaternion(iq)}XE.copy(Tp).addScaledVector(d2,-.5*1.05);const d1=X2.copy(XE).sub(XP),L=d1.length();d1.divideScalar(L);
 const e1=Math.min(1,e*1.35),e2=Math.max(0,Math.min(1,e*1.35-.35)),E1=e1*e1*(3-2*e1),E2=e2*e2*(3-2*e2),s1=.6+(Math.min(1.35,L/.6)-.6)*E1,s2=.72+.33*E2;
 const a=bz(out.d1,[q*.05,-1,0],up?[q*1.1,.1,-.5]:[q*1,-.5,-.3],d1,E1);out.p1.copy(XP);out.s1=s1;aimY(out.q1,a,q*.35*E1,up?E1*.9:-E1*.5,-1+.6*E1);
 out.p2.copy(XP).addScaledVector(a,.6*s1);out.p2.z-=.075*(1-E1);const f=bz(out.d2,[0,1,-.02],up?[q*.5,1,-.5]:[q*1,.3,-.4],d2,E2);out.s2=s2;aimY(out.q2,f,q*(.25+.5*E2),up?E2*.9:-E2*.6,-1+E2)}
const AO=()=>({p1:new T.Vector3(),p2:new T.Vector3(),q1:new T.Quaternion(),q2:new T.Quaternion(),d1:new T.Vector3(),d2:new T.Vector3(),s1:1,s2:1}),ao=AO();
const armF=i=>{armS(i,0,ao);return [new T.Matrix4().compose(ao.p1,ao.q1,X1.set(1,ao.s1,1)),new T.Matrix4().compose(ao.p2,ao.q2,X1.set(1,ao.s2,1))]};
// 손등의 삼각형
function hand3(b,S,q){const m=mr(q).multiply(M(0,-.425,.135,-.42)).multiply(M(0,.03,.103)),t=[[-.046,.03,0],[.046,.03,0],[0,-.045,0]];b.add(wire([...t,t[0]],.0085),S.l,m,undefined,6);b.add(pan(t.map(p=>[p[0]*.62,p[1]*.62,-.004]),null,[0,0,-.006],0),S.h,m,undefined,6)}
// 빛 날개판: 진주 뼈대에 빛 판. 뿌리는 원점, 끝은 위쪽
function wing(b,S,q,s){const m=mr(q).multiply(M(0,0,0,0,0,0,s,s,1));b.add(ck('wg',()=>pan([[.018,.05,0],[.1,.16,0],[.15,.42,0],[.1,.74,0],[.03,.5,0],[.0,.2,0]],[.07,.4,-.022],[0,0,.016],.005)),S.l,m,undefined,(x,y)=>lin(y,0,.74*s,.35,.95));b.add(ck('wb',()=>pan([[-.025,0,0],[.03,.02,0],[.02,.2,0],[.045,.5,0],[.1,.77,0],[.02,.55,0],[-.025,.22,0]],[.0,.3,-.04],[0,0,.032],.006)),S.a,m,undefined,8);b.add(ck('wr',()=>pan([[.05,.1,0],[.105,.15,0],[.16,.42,0],[.115,.68,0],[.14,.42,0],[.09,.18,0]],null,[0,0,.022],0)),S.b,m.clone().multiply(M(0,0,-.006)),undefined,S.bt);b.add(hex([[-.03,.035,.035],[.03,.035,.035]],6,.005),S.d,m.clone().multiply(M(0,0,0,PI/2)),undefined,7)}

// ── 자세. ch: 모으는 정도 0~1, gd: 방패, hot: 뜨거운 팔, full: 필살기 준비, low: 체력 낮음
const Q1=new T.Quaternion(),Q2=new T.Quaternion(),VA=new T.Vector3(),VB=new T.Vector3(),HD=new T.Vector3(0,-.425,.135).normalize(),HL=.446;
function reach(h,a,bx,tx,ty,tz,k){const q=Q1.copy(h.bd.quaternion).invert();VA.set(tx,ty,tz).applyQuaternion(q);VB.set(bx,.37,0);VA.sub(VB);const L=VA.length();VA.divideScalar(L||1);Q2.setFromUnitVectors(HD,VA);a.quaternion.slerp(Q2,k);a.position.copy(VB).addScaledVector(VA,Math.max(-.24,Math.min(.2,L-HL))*k)}
export function poseI(h,dt,V,st,sw){const t=h.T,A=h.atk,e9=(a,b,r)=>a+(b-a)*Math.min(1,dt*r||1),pt=h.pt,u9=h.mat.userData.u,bob=Math.sin(t*1.9)*.028;h.r.position.y=.13+bob;h.hip.position.y=.475;h.hip.rotation.set(V*.24,0,Math.sin(t*1.3)*.02);
 // 다리는 뒤로 살짝 끌리고, 서 있을 때는 가만히 떠 있다
 h.lR.rotation.set(.06+.34*V+Math.sin(t*1.9+.5)*.03,0,-.05);h.lL.rotation.set(-.05+.2*V+Math.sin(t*1.9+1.3)*.03,0,.05);h.bd.rotation.set(0,Math.sin(t*.9)*.03,0);
 let rx=-.3+Math.sin(t*1.9)*.03,lx=rx,rz=-.24,lz=.24;if(V>.05){rx+=.45*V;lx+=.45*V}const sh=h.aR.userData.x??(h.aR.userData.x=h.aR.position.x),sl=h.aL.userData.x??(h.aL.userData.x=h.aL.position.x);h.aR.position.set(sh,.37,0);h.aL.position.set(sl,.37,0);
 let tr=0,tl=0,gr=-1,gl=-1;const ch=st.ch,gd=st.gd;
 if(st.show&&!A){rx=-.55+Math.sin(t*1.9)*.04;lx=-.3;rz=-.34;lz=.3;h.bd.rotation.y=-.12}
 if(st.hot&&!A){rx=lx=-.12+Math.sin(t*3)*.02;rz=-.36;lz=.36;h.hd.rotation.x+=.14}
 h.aR.rotation.set(rx,0,rz);h.aL.rotation.set(lx,0,lz);
 if(A&&A.k==='jab'){const q=Math.min(1,A.t/A.d),L=A.i<0,e=q<.22?q/.22*-.35:q<.42?-.35+1.35*(1-Math.pow(1-(q-.22)/.2,3)):1-Math.pow((q-.42)/.58,1.6),k=Math.min(1,Math.abs(e)*1.6+(q<.7?.35:0));h.bd.rotation.y+=(L?-1:1)*.5*e;const z=.28+.5*Math.max(-.5,e),y=.33;if(!L){reach(h,h.aR,sh,-.13,y,z,k);tr=1;gr=q<.4?.1+q*2.3:-1}else{reach(h,h.aL,sl,.13,y,z,k);tl=1;gl=q<.4?.1+q*2.3:-1}}
 if(ch!=null||gd){const k=Math.min(1,h.ck9=(h.ck9||0)+dt*9);if(ch!=null){const p=Math.min(1,ch*1.25),pu=.5-.72*(1-Math.pow(1-p,2));h.bd.rotation.y=-.75*p*k;h.hd.rotation.y+=.5*p*k;h.hip.rotation.x=.05;reach(h,h.aL,sl,.05,.3,.62,k);reach(h,h.aR,sh,-.05,.3,pu+Math.sin(t*23)*.006*p,k);tr=tl=1;gr=(t*.8)%1.1;gl=gr;h.fz9=.62;h.rz9=pu}else{h.bd.rotation.y=-.42*k;h.hd.rotation.y+=.3*k;reach(h,h.aL,sl,.06,.34,.58,k)}tl=1}else h.ck9=0;
 if(st.stun){h.aR.rotation.set(-.1,0,-.3);h.aL.rotation.set(-.1,0,.3)}if(st.win){h.aR.rotation.set(-.2,0,-1.05-Math.sin(t*2)*.05);h.aL.rotation.set(-.2,0,1.05+Math.sin(t*2)*.05);tr=tl=1;h.r.position.y+=.1}
 for(const [q,v] of [[pt.tR,tr],[pt.tL,tl]]){q.v9=e9(q.v9||0,v,16);q.visible=q.v9>.06;}
 // 날개: 접혀 있다가 필살기가 차면 펴진다
 h.wq=e9(h.wq??0,(st.full||st.win)&&ch==null&&!(h.ho9>0)?1:0,ch!=null?9:4.5);const w=h.wq,fl=Math.sin(t*2.1)*.05*w;for(let i=0;i<4;i++){const q=i%2?1:-1,up=i<2,g=pt['w'+i],a0=Math.PI-(up?.2:.08),a1=up?.72:1.62;g.position.set(q*.1,up?.35:.19,-.285-.02*w);const e=w*w*(3-2*w);g.rotation.set(up?-.1-.1*w:-.06,q*(.12+.38*e),-q*(a0+(a1-a0)*e+fl));g.scale.setScalar(.72+.5*e)}
 // 로봇 팔: 과열 광선을 모으면 차례로 펴지고, 쏘고 나면 다시 접힌다
 h.ho9=Math.max(0,(h.ho9||0)-dt);h.rc9=Math.max(0,(h.rc9||0)-dt*2.6);const on=ch!=null||h.ho9>0||st.show&&t%12>8;h.ax=Math.max(0,Math.min(1.36,(h.ax||0)+dt*(on?ch!=null||h.ho9>0?5.2:2.6:-2.6)));{const op=h.ax>0;pt.ap.visible=!op;if(op)XQ.copy(h.bd.quaternion).invert();for(let i=0;i<4;i++){const u=pt['u'+i],v=pt['v'+i];u.visible=v.visible=op;if(!op)continue;const e=Math.max(0,Math.min(1,h.ax-i*.12)),k=ch||0;armS(i,e,ao,XQ,Math.sin(t*2.3+i*1.7)*.014+Math.sin(t*41+i*2.1)*.007*k,h.rc9*h.rc9);u.position.copy(ao.p1);u.quaternion.copy(ao.q1);u.scale.set(1,ao.s1,1);v.position.copy(ao.p2);v.quaternion.copy(ao.q2);v.scale.set(1,ao.s2,1)}}
 // 빛의 세기: 체력이 낮으면 약해진다. 천천히 바뀌어 깜빡이지 않는다
 u9.pw.value=e9(u9.pw.value,(st.low?.42:1)*(st.hot?.75:1),2.5);if(h.am9){h.am9[0].userData.u.gp.value=gr;h.am9[1].userData.u.gp.value=gl;const H=st.hot||0;for(const m of h.am9)m.userData.u.ht.value=H}}

// ── 메카 백야: 부품마다 따로 만들어 하나씩 끼운다
const memo={},MG=(k,f)=>{k+=detKey();return memo[k]||(memo[k]=(()=>{const b=new PB();b.as(0);f(b);const g=b.build();g.userData.keep=1;return g})())};
export const coreG=sk=>MG('co'+(sk||''),b=>coreB(b,Su(sk),M(),1));
// 동력원이 박히는 세 자리: 양어깨와 몸통 아래
export const MK3=[[-.8,.77,-.06],[.8,.77,-.06],[0,-.3,.72]];
const sub=(b,m0)=>({add:(g,c,m,o,t)=>b.add(g,c,m?m0.clone().multiply(m):m0,o,t),as:()=>{}});
export const mechG=sk=>MG('mb'+(sk||''),b=>{const S=Su(sk),A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t),sec=(z,w,h,y,k=.62)=>[[w*k,y+h,z],[w,y+h*.25,z],[w*.8,y-h*.75,z],[-w*.8,y-h*.75,z],[-w,y+h*.25,z],[-w*k,y+h,z]];
 A(ck('mc0',()=>loft([sec(-.62,.3,.16,0),sec(-.3,.46,.22,-.02),sec(.25,.48,.2,-.04),sec(.56,.3,.13,-.06)],.014)),S.c,null,7);
 for(const q of [-1,1]){const m=mr(q);
  A(ck('mn',()=>pan([[.02,.2,.5],[.34,.17,.34],[.42,-.02,.3],[.26,-.16,.44],[.02,-.2,.66]],[.14,.02,.66],[-.02,.02,-.14],.016)),S.a,m);// 앞코
  A(ck('ms',()=>pan([[.5,.2,.4],[.62,.02,.28],[.64,.0,-.3],[.5,.16,-.52],[.46,.3,-.2],[.46,.3,.2]],[.63,.15,-.02],[-.12,-.05,0],.016)),S.a,m);// 옆
  A(ck('ml',()=>pan([[.58,-.02,.24],[.5,-.2,.2],[.5,-.2,-.24],[.6,-.03,-.28]],[.62,-.1,-.02],[-.1,0,0],.012)),S.b,m,S.bt);
  A(ck('mh',()=>pan([[.5,.42,.26],[.78,.5,.24],[.96,.44,.1],[.98,.42,-.2],[.8,.5,-.34],[.5,.44,-.32]],[.76,.66,-.04],[0,-.16,0],.02)),S.a,m);// 어깨
  A(ck('mh2',()=>pan([[.62,.33,.28],[.9,.35,.2],[1.0,.28,-.04],[.9,.35,-.28],[.62,.33,-.34]],null,[-.03,-.16,0],.014)),S.b,m,S.bt);
  A(ck('mhs',()=>hex([[.5,.14,.14],[.66,.11,.11],[.72,.135,.135]],6,.01)),S.d,M(q*.8,0,-.06),7);// 동력원 자리
  A(ck('mb1',()=>pan([[.05,.34,-.44],[.34,.32,-.36],[.44,.08,-.44],[.3,-.08,-.6],[.05,-.04,-.68]],[.2,.16,-.62],[0,0,.14],.016)),S.a,m);// 등
  A(ck('mfl',()=>pan([[.1,.36,-.5],[.2,.42,-.46],[.34,.78,-.86],[.24,.74,-.9],[.12,.5,-.66]],[.26,.56,-.68],[-.06,.0,.02],.01)),S.b,m,S.bt);// 등날개
  A(ck('mex',()=>hex([[-.1,.07,.07],[.02,.1,.1],[.08,.085,.085]],8,.008)),S.d,M(q*.19,.02,-.66,-PI/2+.25),7);A(ck('mex2',()=>hex([[.075,.055,.055],[.09,.045,.045]],8,0)),S.l,M(q*.19,.02,-.66,-PI/2+.25),6);
  A(wire([[.47,.31,.3],[.655,.03,.02],[.5,.17,-.54],[.3,.33,-.4]],.014),S.l,m,(x,y,z)=>lin(z,.4,-.5,.3,.9));A(wire([[.43,-.03,.32],[.27,-.17,.47],[.03,-.21,.67]],.013),S.l,m,(x,y,z)=>lin(z,.3,.7,.5,.0))}
 A(ck('mbt',()=>pan([[-.17,-.12,.6],[.17,-.12,.6],[.2,-.24,.5],[.08,-.38,.56],[-.08,-.38,.56],[-.2,-.24,.5]],[0,-.24,.72],[0,0,-.2],.016)),S.a,null);
 // 조종석 테두리와 그 안의 이안
 A(ck('mrm',()=>hex([[.18,.56,.56],[.26,.55,.55],[.3,.47,.47]],10,.012)),S.b,M(0,0,.05),S.bt);A(wire(Array.from({length:21},(_,i)=>{const a=i/20*PI*2;return [Math.sin(a)*.5,.3,.05+Math.cos(a)*.5]}),.012),S.l,null,(x,y,z)=>lin(z,-.5,.5,.1,.8));
 if(sk==='a'){A(ck('mpn',()=>box(.9,.02,.5,.006)),'#2a4a9a',M(0,1.0,-.74,.3),7);A(cy(.02,.02,.5,6),S.d,M(0,.78,-.64),7)}
 });
// 조종석에 앉은 이안
export const pilotG=sk=>MG('mp'+(sk||''),b=>{IAN.head(sub(b,M(0,.5,.06,0,0,0,.56)),null,sk);IAN.body(sub(b,M(0,.06,.03,0,0,0,.56)),null,1,sk)});
// 다리: 바깥쪽이 +z
export const legG=sk=>MG('ml'+(sk||''),b=>{const S=Su(sk),A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t),W=sk==='a';
 A(ck('mj',()=>hex([[-.13,.1,.1],[.13,.1,.1]],8,.012)),S.d,M(0,.02,.02,0,0,PI/2),7);
 A(ck('mt',()=>loft([[[-.085,-.02,.0],[.085,-.02,.0],[.085,.11,-.02],[-.085,.11,-.02]],[[-.11,.14,.24],[.11,.14,.24],[.1,.33,.2],[-.1,.33,.2]],[[-.075,.24,.47],[.075,.24,.47],[.07,.37,.46],[-.07,.37,.46]]],.014)),S.a,null);
 A(ck('mk',()=>hex([[-.105,.085,.085],[.105,.085,.085]],8,.01)),S.d,M(0,.28,.5,0,0,PI/2),7);
 A(ck('mk2',()=>pan([[-.1,.34,.5],[.1,.34,.5],[.12,.2,.6],[0,.08,.64],[-.12,.2,.6]],[0,.24,.69],[0,-.02,-.12],.012)),S.b,null,S.bt);
 const lo=W?-.34:-.9;A(ck('ms'+lo,()=>loft([[[-.06,.24,.45],[.06,.24,.45],[.05,.22,.57],[-.05,.22,.57]],[[-.1,-.06,.46],[.1,-.06,.46],[.08,-.1,.67],[-.08,-.1,.67]],[[-.045,lo*.72,.55],[.045,lo*.72,.55],[.035,lo*.72,.66],[-.035,lo*.72,.66]],[[-.014,lo,.6],[.014,lo,.6],[.012,lo,.63],[-.012,lo,.63]]],.012)),S.a,null);
 A(ck('mz'+lo,()=>pan([[-.05,.06,.65],[.05,.06,.65],[.075,-.12,.68],[.0,lo*.62,.69],[-.075,-.12,.68]],[0,-.1,.735],[0,0,-.06],.01)),S.b,null,S.bt);
 for(const q of [-1,1]){A(wire([[q*.09,.1,.02],[q*.118,.24,.22],[q*.085,.3,.46]],.011),S.l,null,(x,y,z)=>lin(z,0,.5,.2,.5));A(wire([[q*.07,.14,.58],[q*.1,-.08,.6],[q*.046,lo*.7,.62]],.011),S.l,null,(x,y)=>lin(y,.14,lo*.7,.5,1))}
 if(W){A(tor(.25,.09,PI*2,26),'#2a2c34',M(0,-.56,.62,0,PI/2),7);A(ck('mw',()=>hex([[-.1,.17,.17],[.1,.17,.17]],8,.014)),S.b,M(0,-.56,.62,0,0,PI/2),S.bt);A(cy(.06,.06,.24,10),S.l,M(0,-.56,.62,0,0,PI/2),6)}
 else A(ck('mf',()=>loft([[[-.11,-.8,.5],[.11,-.8,.5],[.1,-.8,.7],[0,-.8,.8],[-.1,-.8,.7]],[[-.06,-.68,.55],[.06,-.68,.55],[.05,-.68,.66],[0,-.68,.7],[-.05,-.68,.66]]],.01)),S.d,null,7)});
// 왼팔 회전포: 몸통과 도는 포신
export const gatG=sk=>MG('mg'+(sk||''),b=>{const S=Su(sk),A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t),z=M(0,0,0,PI/2);A(ck('ga',()=>hex([[-.24,.13,.13],[-.16,.19,.19],[.12,.2,.2],[.2,.15,.15]],8,.014)),S.a,z);A(ck('gb',()=>pan([[-.1,.17,-.2],[.1,.17,-.2],[.12,.19,.1],[0,.2,.24],[-.12,.19,.1]],[0,.26,-.02],[0,-.06,0],.01)),S.b,null,S.bt);for(const q of [-1,1])A(ck('gc',()=>pan([[.17,.06,-.2],[.19,.06,.12],[.19,-.08,.12],[.17,-.08,-.2]],[.24,-.01,-.04],[-.05,0,0],.01)),S.b,mr(q),S.bt);A(tor(.19,.016,PI*2,26),S.l,M(0,0,.1),()=>.5);A(ck('gd',()=>box(.14,.16,.16,.012)),S.d,M(0,-.24,-.04),7)});
export const gatB=sk=>MG('mg2'+(sk||''),b=>{const S=Su(sk),A=(g,c,m,t=7)=>b.add(g,c,m,undefined,t);A(cy(.05,.05,.6,10),S.c,M(0,0,.4,PI/2));for(let i=0;i<6;i++){const a=i*PI/3;A(cy(.034,.034,.62,9),S.d,M(Math.sin(a)*.1,Math.cos(a)*.1,.44,PI/2));A(tor(.03,.01,PI*2,10),S.l,M(Math.sin(a)*.1,Math.cos(a)*.1,.755),6)}for(const z of [.3,.64])A(ck('gr',()=>hex([[-.03,.155,.155],[.03,.155,.155]],12,.008)),S.b,M(0,0,z,PI/2),S.bt)});
// 오른팔 집게: 몸통과 손가락 하나
export const clawG=sk=>MG('mc'+(sk||''),b=>{const S=Su(sk),A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t),z=M(0,0,0,PI/2);A(ck('ca',()=>hex([[-.24,.12,.12],[-.14,.18,.18],[.06,.19,.19],[.17,.13,.13]],8,.014)),S.a,z);A(ck('cb',()=>hex([[.16,.1,.1],[.26,.14,.14],[.3,.1,.1]],8,.01)),S.d,z,7);A(tor(.145,.016,PI*2,24),S.l,M(0,0,.22),()=>.6);A(ck('gb',()=>pan([[-.1,.17,-.2],[.1,.17,-.2],[.12,.19,.1],[0,.2,.24],[-.12,.19,.1]],[0,.26,-.02],[0,-.06,0],.01)),S.b,null,S.bt);A(sp(.06,10),S.l,M(0,0,.3),6)});
export const clawF=sk=>MG('mc2'+(sk||''),b=>{const S=Su(sk),A=(g,c,m,t=8)=>b.add(g,c,m,undefined,t);A(ck('cf',()=>loft([[[-.05,.04,0],[.05,.04,0],[.05,.13,0],[-.05,.13,0]],[[-.06,.16,.16],[.06,.16,.16],[.06,.27,.12],[-.06,.27,.12]],[[-.045,.16,.34],[.045,.16,.34],[.045,.26,.37],[-.045,.26,.37]],[[-.012,.01,.52],[.012,.01,.52],[.012,.05,.56],[-.012,.05,.56]]],.012)),S.a,null);A(ck('cf2',()=>pan([[-.045,.27,.14],[.045,.27,.14],[.05,.275,.28],[0,.24,.42],[-.05,.275,.28]],[0,.31,.24],[0,-.05,0],.008)),S.b,null,S.bt);for(const q of [-1,1])A(wire([[q*.056,.1,.03],[q*.066,.21,.16],[q*.05,.2,.34],[q*.016,.05,.5]],.009),S.l,null,(x,y,z)=>lin(z,0,.5,.6,1))});
