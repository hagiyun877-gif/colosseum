// 로키, 이안, 아르고스의 생김새와 변신한 모습, 메카
import * as T from './three.js';
import {detKey,PB,sq,sp,cy,tor,dome,lat,ext,tube,lit,M,lk,zig,torsoGeo} from './models.js';
import {IAN} from './ian.js';
const PI=Math.PI,P=(b,g,c,m,t=1)=>b.add(g,c,m,undefined,t);
// 각진 철판: 모서리를 거의 깎지 않는다
const pl=(w,h,d)=>sq(w,h,d,.09,6);
// 모서리가 앞을 보는 네모 기둥: 쐐기 모양
const f4=(a,c,h)=>{const g=new T.CylinderGeometry(a,c,h,4).toNonIndexed();g.computeVertexNormals();return g};
const wedge=(w,f,h)=>ext(`M${-w} ${-f*.7}L${w} ${-f*.7}L${w*1.06} ${f*.2}L0 ${f}L${-w*1.06} ${f*.2}Z`,h,.012);
const teal=(b,g,m,c='#3ae0d0')=>b.add(g,c,m,undefined,5);
export const XT7={
// ── 로키: 꿰맨 입술, 불꽃 머리, 이어 붙인 가죽
loki:{
head(b,l){P(b,tube([[-.105,-.15,.325],[-.04,-.175,.352],[.04,-.175,.352],[.115,-.135,.322]],.02,12,.75),'#b0564a',null,0);for(let i=0;i<4;i++)P(b,tube([[(i-1.5)*.056-.006,-.135,.366-Math.abs(i-1.5)*.012],[(i-1.5)*.056+.006,-.205,.37-Math.abs(i-1.5)*.012]],.011,3,0),'#f0e0b8',null,0);for(const s of [-1,1]){P(b,ext('M0 0L.1 .035L.2 .1L.11 .005L.02 -.025Z',.02,.006),'#a8300f',M(s*.06,.1,.345,0,s*.35,0,s,1,1),3);P(b,tor(.045,.011,PI*2,12),'#d8b04a',M(s*.36,-.15,.0,0,PI/2),1)}lk(b,[0,-.26,.3],[.0,-.36,.34],[.02,-.44,.3],.045,'#c8401c',.9)},
body(b,l,bw){const F=['#8a6a44','#4a3c32','#c8b090','#6a4a3a','#9a5a34','#5a6a3a'];for(let i=0;i<12;i++){const a=i*.83,y=.36-Math.floor(i/4)*.17,R=.315;P(b,sq(.2,.17,.05,.5,7),F[i%6],M(Math.sin(a)*R*bw*1.05,y,Math.cos(a)*.27,0,a,(i%3-1)*.14),0);for(let k=0;k<3;k++)P(b,sq(.01,.045,.012,.2,4),'#f0e4c8',M(Math.sin(a+.28)*(R+.035)*bw*1.05,y-.05+k*.05,Math.cos(a+.28)*.305,0,a+.28,.5),0)}
 for(let i=0;i<9;i++){const a=-.5-i*.28;P(b,ext('M0 0C-.07 -.08 -.06 -.24 0 -.33C.06 -.24 .07 -.08 0 0Z',.015,.008),i%2?'#1c1a22':'#2e2c3c',M(-.36*bw+Math.cos(a)*.1,.53-(i%3)*.03,Math.sin(a+.9)*.2,.35,a,-.75),0)}
 for(let i=0;i<9;i++){const a=i/9*PI*2;P(b,new T.ConeGeometry(.075,.24,5),i%2?'#d86a24':'#f0a050',M(.37*bw+Math.sin(a)*.1,.45,Math.cos(a)*.16,Math.cos(a)*.9+PI,0,-.5-Math.sin(a)*.6),0)}P(b,new T.ConeGeometry(.05,.16,5),'#fff4e0',M(.44*bw,.52,.2,1.9,0,.3),0);
 for(const [x,y] of [[-.1,-.02],[.12,-.02]])P(b,sq(.1,.13,.07,.4,7),'#7a4a2a',M(x,y,.3),0);P(b,sp(.045,10),'#9af05a',M(.01,0,.33),5)},
arm(b,l,bw,q){for(let i=0;i<5;i++)P(b,tor(.1-i*.005,.016,PI*2,12),i%2?'#c8b090':'#5a4636',M(0,-.17-i*.045,.03+i*.02,PI/2-.45,0,(i%2?.25:-.25)),0)},
parts:{fl:['hd',b=>{const C=['#c8361a','#f0601c','#ff9a2a','#9a2214'];for(let r=0;r<2;r++)for(let i=0;i<9;i++){const a=i/9*PI*2+r*.35,R=r?.13:.25,h=(r?.56:.4)+(i%3)*.07,x=Math.sin(a)*R,z=Math.cos(a)*R-.05;P(b,tube([[x,.2,z],[x*1.35,.2+h*.45,z*1.3-.03],[x*.75+.05*Math.sin(i*2),.2+h,z*.6-.1]],.095-(i%2)*.016,9,.93),C[(i+r)%4],null,3)}}]}},
ian:IAN,
// ── 아르고스: 비늘 갑옷, 빛나는 무늬, 눈 뜬 방패
argos:{
// 젖은 머리를 뒤로 넘기고, 산호 관을 썼다
head(b,l,sk){const d=sk==='a',H=d?['#0c0f18','#1a2236','#2a3a5c']:['#0e1620','#1a2a36','#3e6676'],G=d?'#2a3350':'#c8a45a',L=d?'#3af0e0':'#3ae0d0';b.as(3);P(b,new T.SphereGeometry(1,LO()?14:30,LO()?8:18,0,PI*2,0,1.5),H[0],M(0,.05,-.04,-.34,0,0,.362,.35,.35),3);
 const nt=LO()?7:11;for(let i=0;i<nt;i++){const q=i/(nt-1)*2-1,c=H[i%3===1?2:i%2];lk(b,[q*.2,.25-q*q*.04,.285-q*q*.1],[q*.36,.53-q*q*.19,-.02],[q*.38,.04,-.38+q*q*.12],.056,c,.75)}
 const nh=LO()?9:15;for(let i=0;i<nh;i++){const a=PI*.44+i/(nh-1)*PI*1.12,x=Math.sin(a),z=Math.cos(a),n=i%3;lk(b,[x*.31,.12,z*.3-.02],[x*.43,-.2,z*.4-.03],[x*.35+(i%2?.03:-.02),-.5-n*.06-(.06*-z),z*.37-.07],(LO()?.095:.072)-n*.006,H[i%5===2?2:i%2],.7)}
 for(const q of [-1,1]){lk(b,[q*.27,.17,.17],[q*.385,-.06,.19],[q*.32,-.38,.16],.05,H[1],.7);lk(b,[q*.3,.12,.1],[q*.41,-.14,.12],[q*.37,-.47,.1],.055,H[0],.7)}lk(b,[.09,.29,.23],[.2,.25,.34],[.15,.08,.355],.028,H[2],.75);b.as(null);
 // 짧은 수염: 턱을 따라 결이 보이게
 b.as(3);const nb=LO()?6:9;for(let i=0;i<nb;i++){const q=i/(nb-1)*2-1;lk(b,[q*.235,-.19-.035*(1-q*q),.225-q*q*.13],[q*.19,-.26,.255-q*q*.12],[q*.13,-.325-.02*(1-Math.abs(q)),.215-q*q*.09],LO()?.045:.03,H[i%2],.75)}for(const q of [-1,1])lk(b,[q*.006,-.1,.34],[q*.05,-.098,.342],[q*.098,-.135,.318],.013,H[0],.6);b.as(null);
 // 눈 하나는 바다 빛
 P(b,sp(1,16),'#e8fffb',M(.135,.035,.335,0,.3,0,.064,.068,.03),2);P(b,sp(1,14),L,M(.137,.033,.354,0,.3,0,.043,.05,.022),6);P(b,sp(1,10),'#04211f',M(.139,.033,.373,0,.3,0,.013,.032,.012),2);P(b,sp(1,8),'#ffffff',M(.12,.055,.378,0,.3,0,.011,.011,.008),2);for(const y of [.14,-.055])P(b,tube([[.165,y,.318],[.19,y*.5+.02,.33]],.008,6,.5),d?L:'#e8b49a',null,d?6:0);
 // 관: 조개와 산호
 const cr=M(0,.235,-.03,.16);P(b,tor(.322,.02,PI*2,44),G,cr.clone().multiply(M(0,0,0,PI/2)),d?7:1);P(b,tor(.328,.008,PI*2,44),L,cr.clone().multiply(M(0,.02,0,PI/2)),6);for(let i=0;i<7;i+=LO()?2:1){const a=(i-3)*.27,h=.125-Math.abs(i-3)*.022;P(b,cy(.005,.02,h,8),G,cr.clone().multiply(M(Math.sin(a)*.325,h*.5,Math.cos(a)*.325,.12,0,-a*.3)),d?7:1);P(b,sp(.016,9),i%2?G:L,cr.clone().multiply(M(Math.sin(a)*.328,h+.012,Math.cos(a)*.333)),i%2?(d?7:1):6)}P(b,sp(1,16),L,cr.clone().multiply(M(0,0,.335,0,0,0,.042,.052,.028)),6);P(b,tor(.047,.011,PI*2,22),G,cr.clone().multiply(M(0,0,.337,0,0,0,1,1.2,1)),d?7:1);
 // 굵고 비스듬한 눈썹
 for(const q of [-1,1])P(b,tube([[q*.045,.112,.345],[q*.12,.142,.335],[q*.215,.112,.285]],.022,12,.55),H[0],null,3);
 if(d)for(const q of [-1,1]){P(b,tube([[q*.3,-.02,.2],[q*.26,-.08,.25],[q*.17,-.1,.315]],.009,10,0),q>0?'#ff4ab8':L,null,6);P(b,tube([[q*.3,-.06,.19],[q*.25,-.13,.24]],.007,8,0),q>0?L:'#ff4ab8',null,6)}},
// 가슴판은 근육을 따라 깎고, 그 위에 고운 비늘을 얹는다
body(b,l,bw,sk){const d=sk==='a',K=7,C=d?['#141a2a','#1e2740','#0b0f1a']:['#1a7a74','#2a9a8e','#0f4a4a'],G=d?'#2f3c66':'#c8a45a',L=d?'#3af0e0':'#3ae0d0',R=d?'#ff4ab8':'#8afff0',m=(c,g,x)=>P(b,g,c,x,d?K:1),w=.56*bw;m(C[0],torsoGeo(0),M(0,.22,0,0,0,0,w*1.15,.555,.475));
 // 비늘: 어깨에서 허리로 작아진다
 const S=ext('M-.5 .42C-.5 -.1 -.26 -.46 0 -.56C.26 -.46 .5 -.1 .5 .42Z',.16,.07);const LQ=LO(),S0=LQ?new T.ConeGeometry(.62,1,3,1).rotateX(PI).scale(1,1,.3):S;for(let r=0;r<(LQ?3:4);r++){const y=.16-r*(LQ?.08:.062),n=LQ?13:20-r,Rx=w*.545+r*.003,Rz=.252;for(let i=0;i<n;i++){const a=(i+(r%2)*.5)/n*PI*2;const z=LQ?.135:.1;if(LQ&&Math.cos(a)<-.3)continue;m(C[(i+r)%3?1:0],S0,M(Math.sin(a)*Rx,y,Math.cos(a)*Rz,0,a,0,z,z,z).multiply(M(0,0,0,-.2)))}}
 // 가슴 가장자리의 금빛 테와 바다 보석
 P(b,tube([[-.27*bw,.43,.16],[-.15*bw,.37,.24],[0,.315,.262],[.15*bw,.37,.24],[.27*bw,.43,.16]],.017,24,0),G,null,d?K:1);P(b,tube([[-.235*bw,.245,.215],[-.1*bw,.2,.255],[0,.215,.262],[.1*bw,.2,.255],[.235*bw,.245,.215]],.012,24,0),G,null,d?K:1);P(b,sp(1,16),L,M(0,.315,.268,0,0,0,.052,.066,.034),6);P(b,tor(.058,.016,PI*2,24),G,M(0,.315,.265,0,0,0,1,1.22,1),d?K:1);
 for(const q of [-1,1]){P(b,tube([[q*.045,.3,.268],[q*.12*bw,.285,.262],[q*.2*bw,.32,.225]],.009,14,0),L,null,6);if(d){P(b,tube([[q*.05,.38,.25],[q*.15*bw,.43,.2],[q*.24*bw,.45,.1]],.009,14,0),R,null,6);P(b,tube([[q*.06,.14,.245],[q*.06,.02,.24]],.008,8,0),q>0?R:L,null,6)}
  // 어깨: 겹겹이 벌어진 조가비
  for(let k=0;k<3;k++){const g=shl(.235-k*.018,.2-k*.012,9,.03);m(C[k%2?1:0],g,M(q*(.37+k*.05)*bw,.53-k*.085,.0,0,0,-q*(.42+k*.34)));P(b,rim(.235-k*.018,9,.03),G,M(q*(.37+k*.05)*bw,.53-k*.085,.0,0,0,-q*(.42+k*.34)),d?K:1)}P(b,sp(.04,12),L,M(q*.4*bw,.72,.02),6);for(let k=0;k<3;k++)m(k?C[2]:G,cy(.004,.028,.16-k*.03,8),M(q*(.45+k*.07)*bw,.71-k*.055,-.05-k*.03,-.4,0,-q*(.5+k*.25)))}
 // 허리띠와 비늘 치마
 P(b,sq(w*1.12,.1,.5,.55,16),d?'#1a2038':'#5a3a26',M(0,-.03,0),d?K:0);P(b,tor(.082,.02,PI*2,26),G,M(0,-.03,.262),d?K:1);m(C[1],shl(.07,.05,7,.03),M(0,-.06,.262,PI/2));for(const q of [-1,1])for(const z of [0,1])P(b,sp(.02,9),G,M(q*(.15+z*.1)*bw,-.03,.25-z*.03),d?K:1);
 const F=ext('M-.5 .5L.5 .5L.46 -.2C.36 -.46 .14 -.56 0 -.64C-.14 -.56 -.36 -.46 -.46 -.2Z',.14,.07);for(let r=0;r<2;r++){const n=9;for(let i=0;i<n;i++){const a=(i+(r?.5:0))/n*PI*2;m(C[r?0:1],F,M(Math.sin(a)*(w*.53+.02-r*.01),-.16-r*.1,Math.cos(a)*(.265-r*.01),-Math.cos(a)*.24,0,Math.sin(a)*.24).multiply(M(0,0,0,0,a,0,.185,.2,.12)));if(!r)P(b,sp(.016,8),G,M(Math.sin(a)*(w*.53+.055),-.115,Math.cos(a)*.3),d?K:1)}}
 // 낡은 잠수 밧줄과 닻 고리
 if(!d){P(b,tube([[-.3*bw,.46,.1],[-.1,.28,.285],[.12,.08,.285],[.3*bw,-.04,.14]],.022,30,0),'#b89a68',null,0);for(let i=0;i<9&&!LO();i++){const q=i/8;P(b,tor(.024,.007,PI*2,8),'#8a6a40',M((-.24+q*.46)*bw,.42-q*.42,.16+Math.sin(q*PI)*.14,0,0,.8),0)}}},
arm(b,l,bw,q,sk){const d=sk==='a',G=d?'#2f3c66':'#c8a45a',C=d?'#141a2a':'#1a7a74',L=d?['#3af0e0','#ff4ab8']:['#3ae0d0','#8afff0'],K=d?7:1;P(b,sp(1,14),d?'#171c2c':'#e0a884',M(q*.018,-.05,.0,0,0,0,.13,.125,.125),2);if(d)P(b,cy(.118,.1,.2,14),'#171c2c',M(0,-.15,.0,-.1),2);
 // 몸에 새겨진 빛 물결
 for(let i=0;i<3;i++){const y=-.035-i*.062,R=.132-i*.007;P(b,tube([0,1,2,3,4,5,6].map(k=>{const a=q*(-.2+k*.42);return [Math.sin(a)*R+q*.012,y+Math.sin(k*1.9+i)*.017,Math.cos(a)*R]}),LO()?.011:.0085,LO()?7:26,0),L[i%2],null,6)}
 P(b,lat([[.098,0],[.118,.02],[.108,.09],[.122,.19],[.137,.215]],20),C,M(0,-.38,.115,-.42),K);for(const [y,r] of [[-.2,.13],[-.37,.11]])P(b,tor(r,.016,PI*2,24),G,M(0,y,.03+(-.2-y)*.45,PI/2-.42),K);P(b,ext('M0 -.13C.07 -.09 .09 .03 0 .16C-.09 .03 -.07 -.09 0 -.13Z',.03,.014),G,M(0,-.265,.155,-.5),K);P(b,sp(1,10),L[0],M(0,-.27,.185,-.5,0,0,.024,.04,.016),6)},
parts:{sd:['aL',(b,l,bw,sk)=>eyeS(b,sk)],e0:['aL',(b,l,bw,sk)=>eyeL(b,sk,0)],e1:['aL',(b,l,bw,sk)=>eyeL(b,sk,1)]}}};
// 방패: 조개껍데기를 겹친 물방울 모양. 결을 따라 부드럽게 휜 곡면을 한 장씩 만든다
const SH=new T.Matrix4().makeBasis(new T.Vector3(0,0,-1),new T.Vector3(0,1,0),new T.Vector3(1,0,0)),shA=()=>M(.02,-.32,.1,.98,-1.25,0).multiply(SH).multiply(M(.06,.0,.15,0,0,0,.9,.9,1));
const dropR=a=>{const c=Math.cos(a);return .5*(1+.02*Math.cos(3*a))+(c>0?.3*Math.pow(c,7):0)};
const LO=()=>!!detKey();
const surf=(nu,nv,f,rv)=>{if(LO()){nu=Math.max(16,Math.round(nu*.36));nv=Math.max(2,Math.round(nv*.45))}const V=[],I=[],U=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){V.push(...f(i/nu,j/nv));U.push(i/nu,j/nv)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+nu+1;rv?I.push(a,b,a+1,a+1,b,b+1):I.push(a,a+1,b,a+1,b+1,b)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
// 물방울 껍데기 한 장: 바깥 k배, 가운데로 갈수록 볼록하고 부채 결이 진다
const plate=(k0,k1,z0,z1,ribs,am)=>surf(ribs?120:60,6,(u,v)=>{const a=u*PI*2,k=k0+(k1-k0)*v,w=ribs?Math.abs(Math.cos(a*ribs/2))*am*Math.pow(1-v,2)-am:0,r=dropR(a)*Math.max(0,k+w),e=Math.sin(v*PI/2);return [Math.sin(a)*r,Math.cos(a)*r,z0+(z1-z0)*e]},1);
// 어깨에 쓰는 부채꼴 조가비
const shl=(r,h,n,am)=>surf(40,7,(u,v)=>{const a=u*PI*2,q=(1-v),R=r*Math.sin(q*PI/2)*(1+Math.cos(a*n)*am*q);return [Math.sin(a)*R,h*Math.cos(q*PI/2)-h*.35,Math.cos(a)*R]}),rim=(r,n,am)=>new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:40},(_,i)=>{const a=i/40*PI*2,R=r*(1+Math.cos(a*n)*am);return new T.Vector3(Math.sin(a)*R,-.2*.35,Math.cos(a)*R)}),true),LO()?18:60,.0115,LO()?4:6,true);
const dropT=(k,z,w)=>new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:44},(_,i)=>{const a=i/44*PI*2,r=dropR(a)*k;return new T.Vector3(Math.sin(a)*r,Math.cos(a)*r,z)}),true),LO()?28:80,w,LO()?4:7,true);
function eyeS(b,sk,m0){const d=sk==='a',m=m0||shA(),at=(x,y,z,s=1,sy=s)=>m.clone().multiply(M(x,y,z,0,0,0,s,sy,1)),dk=new T.Matrix4();void dk;if(d){P(b,plate(1.02,.0,-.02,-.05,0,0),'#05070c',m.clone().multiply(M(0,0,0,0,PI)),2);P(b,plate(1.04,.93,0,.07,0,0),'#1a2138',m,7);P(b,plate(.93,0,.062,.085,0,0),'#05070e',m,2);P(b,dropT(1.035,.012,.022),'#2f3c66',m,7);P(b,dropT(.975,.066,.0125),'#ff4ab8',m,6);P(b,dropT(.9,.078,.0125),'#3af0e0',m,6);for(let i=0;i<5;i++)P(b,pl(.56-Math.abs(i-2)*.1,.006,.006),'#123a48',at(0,-.3+i*.12,.094),6);return}
 const C=['#1c2a3c','#2c4760','#1d6a70','#274058'],g='#d8b060';P(b,plate(1.03,0,.0,-.06,0,0),'#10161f',m.clone().multiply(M(0,0,0,0,PI)),1);
 // 네 겹: 아래가 넓고 위로 갈수록 좁다. 겹마다 부채 결이 어긋난다
 for(let i=0;i<4;i++){const k=1.02-i*.165;P(b,plate(k,Math.max(.3,k-.34),.0+i*.034,.075+i*.034,i?[0,20,16,12][i]:0,.05),C[i],m.clone().multiply(M(0,-.012*i,0)),7);if(!i)P(b,dropT(1.015,.012,.021),g,m,1)}for(let i=0;i<9;i+=LO()?2:1){const a=(i-4)*.4,q=Math.sin(a),c=Math.cos(a);P(b,tube([[q*.27,-.06+c*.27,.19],[q*.34*(1+Math.max(0,c)*.0),-.06+c*(c>0?.42:.34),.165],[q*.43,c>0?c*.62-.03:c*.42-.04,.085]],.011,12,.5),'#7ad8d8',m,7)}
 P(b,ext('M0 .17C.045 .08 .06 0 0 -.1C-.06 0 -.045 .08 0 .17Z',.03,.014),'#3ae0d0',at(0,.52,.085),6);for(const q of [-1,1]){P(b,sp(.03,12),'#fff4e0',at(q*.43,-.2,.1),2);P(b,sp(.024,12),'#fff4e0',at(q*.33,.3,.09),2)}P(b,tor(.262,.036,PI*2,40),g,at(0,-.06,.165),1);P(b,tor(.226,.014,PI*2,40),'#3ae0d0',at(0,-.06,.185),6)}
function eyeL(b,sk,o){const m=shA(),at=(x,y,z,s=1,sy=s,sz=s)=>m.clone().multiply(M(x,y-.06,z,0,0,0,s,sy,sz));if(sk==='a'){const C=o?'#3af0e0':'#2aa8b8',px=(x,y,c=C)=>P(b,sq(.07,.07,.02,.14,4),c,at(x*.08,y*.08,.1),6);if(o){for(const [x,y] of [[-1,3],[0,3],[1,3],[-2,2],[2,2],[-3,1],[3,1],[-4,0],[4,0],[-3,-1],[3,-1],[-2,-2],[2,-2],[-1,-3],[0,-3],[1,-3]])px(x,y);for(const [x,y] of [[0,0],[1,0],[0,1],[1,1],[-1,0],[0,-1],[-1,1],[1,-1],[-1,-1]])px(x,y,'#ff4ab8')}else for(let x=-4;x<5;x++)px(x,-Math.round(1.2-Math.abs(x)*.3));return}
 if(o){P(b,sp(1,24),'#eafff8',at(0,0,.13,.226,.2,.09),2);P(b,sp(1,20),'#17a89c',at(0,0,.172,.14,.15,.07),6);P(b,sp(1,18),'#8afff0',at(0,-.012,.2,.095,.105,.05),6);P(b,sp(1,16),'#031a18',at(0,0,.222,.034,.12,.034),2);P(b,sp(1,10),'#ffffff',at(-.055,.065,.24,.028,.032,.014),2);P(b,sp(1,8),'#ffffff',at(.05,-.06,.24,.013,.014,.01),2);for(const s of [-1,1])P(b,tube([[-.215,0,.19],[-.11,s*.15,.225],[0,s*.185,.235],[.11,s*.15,.225],[.215,0,.19]],.026,24,0),'#1e3a48',m.clone().multiply(M(0,-.06,0)),7)}else{P(b,sp(1,24),'#24485a',at(0,0,.13,.235,.208,.1),7);for(let k=0;k<3;k++)P(b,tube([[-.2+k*.02,.05+k*.045,.178],[0,.06+k*.05,.232-k*.01],[.2-k*.02,.05+k*.045,.178]],.008,16,0),'#14303e',m.clone().multiply(M(0,-.06,0)),7);P(b,tube([[-.215,.0,.185],[0,-.075,.238],[.215,.0,.185]],.015,20,0),'#3ae0d0',m.clone().multiply(M(0,-.06,0)),6)}
 if(!LO())for(const s of [-1,1])for(let i=0;i<7;i++){const q=(i-3)/3;P(b,tube([[q*.2,s*(.2-q*q*.1),.2],[q*.245,s*(.265-q*q*.1),.235]],.016,6,.85),'#c8a45a',m.clone().multiply(M(0,-.06,0)),1)}}
export const shieldG=(b,sk)=>{const m=M(0,0,0,-PI/2);eyeS(b,sk,m)};
// ── 로키가 변하는 짐승
const memo={},G=(k,f)=>memo[k]||(memo[k]=(()=>{const b=new PB();b.as(0);f(b);const g=b.build();g.userData.keep=1;return g})());
export const flyG=()=>G('fly',b=>{P(b,sp(1,12),'#2a3a2c',M(0,0,-.1,0,0,0,.13,.12,.2),0);P(b,sp(1,12),'#3a5a3a',M(0,.02,.1,0,0,0,.11,.11,.11),0);for(const q of [-1,1]){P(b,sp(1,10),'#d8301c',M(q*.07,.06,.17,0,0,0,.06,.07,.06),0);for(let i=0;i<3;i++)P(b,cy(.008,.012,.2,4),'#1a2018',M(q*.13,-.1,.08-i*.1,0,0,q*.7),0)}P(b,tor(.1,.014,PI*2,12),'#9af05a',M(0,0,-.06),5)});
export const wingG=()=>G('wing',b=>P(b,ext('M0 0C.1 .12 .34 .16 .4 .04C.4 -.06 .2 -.1 0 0Z',.008,.003),'#e8fff0',M(0,0,0,PI/2),0));
export const fishG=()=>G('fish',b=>{P(b,sp(1,14),'#e88a7a',M(0,0,0,0,0,0,.15,.2,.48),0);P(b,sp(1,14),'#f8d8c8',M(0,-.05,.02,0,0,0,.13,.16,.44),0);P(b,ext('M0 0L-.26 .2L-.18 0L-.26 -.2Z',.03,.01),'#d8604a',M(0,0,-.42,0,-PI/2),0);P(b,ext('M-.14 0L0 .2L.16 0Z',.02,.008),'#d8604a',M(0,.17,0,0,-PI/2),0);for(const q of [-1,1]){P(b,sp(.035,8),'#1a1014',M(q*.11,.05,.33),0);P(b,ext('M0 0L.2 -.06L.1 .08Z',.016,.005),'#d8604a',M(q*.1,-.05,.1,0,q>0?.5:PI-.5),0);for(let i=0;i<4;i++)P(b,sp(.02,6),'#8a3a34',M(q*.12,.09-(i%2)*.05,.18-i*.12),0)}});
export const mareG=()=>G('mare',b=>{const C='#5a3a2c',H='#f0601c';P(b,sp(1,16),C,M(0,.92,0,0,0,0,.3,.33,.56),0);P(b,sp(1,14),C,M(0,1.02,.36,0,0,0,.27,.3,.3),0);P(b,cy(.15,.23,.62,12),C,M(0,1.38,.52,.62),0);P(b,sq(.24,.25,.52,.7,10),C,M(0,1.68,.8,.35),0);P(b,sq(.2,.17,.16,.7,8),'#3a241c',M(0,1.58,1.04,.35),0);for(const q of [-1,1]){P(b,new T.ConeGeometry(.055,.2,6),C,M(q*.09,1.9,.64),0);P(b,sp(.04,8),'#9af05a',M(q*.115,1.74,.86),5)}for(let i=0;i<8;i++)P(b,tube([[0,1.86-i*.1,.58-i*.085],[.05*(i%2?1:-1),2.0-i*.09,.38-i*.09],[.12*(i%2?1:-1),1.86-i*.1,.14-i*.07]],.075,8,.9),i%2?H:'#ffa03a',null,3);for(let i=0;i<5;i++)P(b,tube([[0,1.02,-.5],[(i-2)*.09,1.05,-.8],[(i-2)*.14,.6,-1.02]],.06,8,.9),i%2?H:'#c8361a',null,3)});
export const hoofG=()=>G('hoof',b=>{P(b,cy(.1,.065,.5,9),'#5a3a2c',M(0,-.24,0),0);P(b,cy(.065,.06,.34,9),'#4a2e22',M(0,-.6,.03,-.1),0);P(b,cy(.07,.09,.12,9),'#1c1410',M(0,-.8,.05),0)});
