// 중간 길의 두 거수: 용암 바위 거수와 얼음 매머드 거수
import * as T from './three.js';
import {sq,sp,cy,tor,tube,lit,M} from './models.js';
import {KIT} from './ian.js';
const PI=Math.PI,{pan,loft,hex,ck,LO}=KIT,cl=v=>v<0?0:v>1?1:v;
const R=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)};
// 울퉁불퉁한 바위. 번호마다 모양이 다르다
const rk=(s,w,h,d)=>ck('rk'+[s,w,h,d],()=>{const n=6;return loft([[-.5,.72],[-.16,1],[.24,.94],[.5,.58]].map(([y,k],j)=>Array.from({length:n},(_,i)=>{const a=(i+.5*(j%2)*.0)/n*PI*2,q=k*(.82+.3*R(s*7+i+j*13));return [Math.sin(a)*w/2*q+(R(s+j)-.5)*.06*w,y*h*(1+.12*(R(s*3+i+j)-.5)),Math.cos(a)*d/2*q]})),.018)});
// 얼음 기둥
const ice=(r,h,k=.78)=>ck('ic'+[r,h,k],()=>hex([[0,r*.8,r*.8],[h*.12,r,r],[h*k,r*.72,r*.72],[h,.012,.012]],6,.012));
// 털 한 뭉치: 아래로 늘어진 잎 모양
const fur=(w,h)=>ck('fu'+[w,h],()=>pan([[-.3*w,0,0],[.3*w,0,0],[.5*w,-.42*h,.05*h],[.12*w,-h,.16*h],[-.05*w,-.8*h,.14*h],[-.46*w,-.5*h,.06*h]],[0,-.36*h,.2*h],[0,0,-.06],.012));
const B0='#3b3139',B1='#564750',B2='#2a2329',LA='#ff6a1a',LB='#ffc24a',F0='#eef5fc',F1='#c9dcef',F2='#9dbcdc',IC='#8fe2ff',ID='#4aa6e0',IV='#f6ead0';
const lava=(x,y,z)=>cl(.5+.5*Math.sin(y*2.4+x*1.7+z));
export const titan={
magma(o){
o.body(b=>{b.add(sq(1.42,1.3,1.02,.72,18),LA,M(0,.78,0),undefined,lava);b.add(sq(1.1,.5,.84,.7,14),'#c8400c',M(0,.12,0),undefined,lava);
 // 용암 위를 덮은 바위판. 틈으로 빛이 샌다
 let s=1;for(const [y,n,rx,rz,w,h,o0] of [[.1,7,.6,.46,.5,.4,.2],[.47,8,.7,.5,.54,.42,0],[.88,8,.78,.54,.58,.46,.4],[1.28,7,.72,.5,.62,.44,.1]])for(let i=0,N=LO()?n-2:n;i<N;i++){const a=(i+o0)/N*PI*2,sn=Math.sin(a),c=Math.cos(a);s++;if(c>.86&&y>.4&&y<1)continue;b.add(rk(s%9,LO()?w*1.25:w,h,.26),s%3?B0:s%2?B1:B2,M(sn*rx,y,c*rz,c*.12,a,-sn*.12),undefined,1)}
 // 가슴의 불구멍
 b.add(tor(.25,.085,PI*2,16),B2,M(0,.74,.55,-.05),undefined,1);b.add(sp(.21,14),LB,M(0,.74,.5,0,0,0,1,1,.5),undefined,5);for(let i=0;i<6;i++){const a=i*PI/3+.3;b.add(rk(i,.22,.3,.16),i%2?B1:B0,M(Math.sin(a)*.33,.74+Math.cos(a)*.33,.53,0,0,-a),undefined,1)}
 // 등의 작은 화산들
 for(const [x,y,z,r,h,rx] of [[0,1.42,-.42,.36,.62,-.62],[-.46,1.3,-.3,.25,.44,-.5],[.48,1.28,-.32,.27,.48,-.54],[.05,.92,-.56,.24,.36,-1.0]]){const m=M(x,y,z,rx,0,-x*.5);b.add(ck('vo'+r,()=>hex([[0,r*1.25,r*1.25],[h*.5,r*.85,r*.85],[h,r*.55,r*.55]],8,.016)),B1,m,undefined,1);b.add(cy(r*.45,r*.5,.06,10),LB,m.clone().multiply(M(0,h,0)),undefined,5);for(let i=0;i<3;i++){const a=i*2.1+x*3;b.add(tube([[Math.sin(a)*r*.5,h,Math.cos(a)*r*.5],[Math.sin(a)*r*.82,h*.55,Math.cos(a)*r*.82],[Math.sin(a+.2)*r*1.16,h*.12,Math.cos(a+.2)*r*1.16]],.032,8,.4),LA,m,undefined,lava)}}
 for(let i=0;i<7;i++){const a=(i-3)*.5;b.add(rk(i+2,.4,.36,.2),i%2?B2:B1,M(Math.sin(a)*.6,-.16,Math.cos(a)*.46,-.15,a,0),undefined,1)}});
o.head(b=>{b.add(sq(.72,.66,.66,.7,14),B0,M(0,.16,.08),undefined,1);b.add(rk(3,.86,.34,.7),B1,M(0,.42,.06,-.1),undefined,1);b.add(rk(5,.84,.22,.3),B2,M(0,.36,.4,.25),undefined,1);
 for(const q of [-1,1]){b.add(ck('ey',()=>pan([[-.13,.045,0],[.1,.0,0],[.12,-.05,0],[-.06,-.06,0]],[0,-.01,.04],[0,0,-.06],.006)),'#ffe27a',M(q*.19,.2,.43,0,q>0?0:PI,q>0?0:0).multiply(q>0?M():M(0,0,0,0,PI,0,-1,1,1)),undefined,5);
  b.add(rk(6+q,.3,.34,.4),B0,M(q*.34,.04,.2,0,q*.3),undefined,1);b.add(tube([[q*.34,.44,.02],[q*.64,.6,.04],[q*.82,.9,.16],[q*.76,1.18,.3]],.15,12,.86),B2,null,undefined,1);b.add(tube([[q*.805,.98,.2],[q*.78,1.12,.27],[q*.745,1.22,.31]],.052,6,.7),LA,null,undefined,5);
  b.add(tube([[q*.24,-.2,.44],[q*.3,-.04,.6],[q*.27,.14,.64]],.06,8,.85),'#e8d8c0',null,undefined,0)}
 // 벌어진 턱과 안쪽의 불
 b.add(sq(.52,.16,.4,.6,10),LA,M(0,-.06,.24),undefined,5);b.add(rk(8,.74,.26,.62),B1,M(0,-.22,.2,.16),undefined,1);for(let i=0;i<5;i++)b.add(new T.ConeGeometry(.045,.13,5),'#e8d8c0',M((i-2)*.11,-.03,.46-Math.abs(i-2)*.03,PI+.1),undefined,0)});
o.arm((b,s)=>{b.add(sq(.5,.5,.5,.8,12),LA,M(0,0,0),undefined,lava);for(let i=0;i<5;i++){const a=i/5*PI*2;b.add(rk(i,.46,.44,.24),i%2?B1:B0,M(Math.sin(a)*.3+s*.05,.08,Math.cos(a)*.3,0,a),undefined,1)}b.add(rk(7,.6,.32,.6),B2,M(s*.08,.32,0),undefined,1);b.add(new T.ConeGeometry(.13,.34,6),B1,M(s*.16,.52,0,0,0,-s*.3),undefined,1);
 b.add(cy(.2,.22,.56,10),LA,M(0,-.42,.02),undefined,lava);for(let i=0;i<4;i++){const a=i*PI/2+.4;b.add(rk(i+3,.34,.44,.18),i%2?B0:B2,M(Math.sin(a)*.2,-.42,.02+Math.cos(a)*.2,0,a),undefined,1)}
 // 바위 주먹
 b.add(sq(.66,.62,.66,.7,12),LA,M(0,-.95,.08),undefined,lava);for(let i=0;i<6;i++){const a=i/6*PI*2;b.add(rk(i+1,.44,.5,.24),i%3?B0:B1,M(Math.sin(a)*.33,-.9,.08+Math.cos(a)*.33,.0,a),undefined,1)}for(let i=0;i<4;i++)b.add(rk(i+4,.2,.28,.26),B2,M((i-1.5)*.18,-1.2,.3,.3),undefined,1);b.add(rk(2,.62,.24,.6),B1,M(0,-1.22,.02),undefined,1)});
o.leg(b=>{b.add(sq(.46,.6,.46,.75,12),LA,M(0,-.24,0),undefined,lava);for(let i=0;i<5;i++){const a=i/5*PI*2;b.add(rk(i+2,.42,.42,.2),i%2?B0:B1,M(Math.sin(a)*.25,-.18,Math.cos(a)*.25,0,a),undefined,1)}b.add(rk(6,.78,.3,.9),B2,M(0,-.66,.08),undefined,1);for(let i=-1;i<2;i++)b.add(rk(i+5,.22,.2,.26),B1,M(i*.22,-.7,.48),undefined,1)})},
frost(o){
const coat=(b,rows,s0=0)=>{let s=s0;for(let [y,n,rx,rz,w,h,t] of rows){if(LO()){n=Math.round(n*.68);w*=1.42}for(let i=0;i<n;i++){const a=(i+(s%2)*.5)/n*PI*2,k=.9+.25*R(s*3+i);s++;b.add(fur(w,h),[F0,F1,F0,F2][s%4],M(Math.sin(a)*rx,y,Math.cos(a)*rz,-Math.cos(a)*t,0,Math.sin(a)*t).multiply(M(0,0,0,0,a,0,k)),undefined,0)}}};
o.body(b=>{b.add(sq(1.5,1.35,1.12,.82,18),F1,M(0,.76,0),undefined,0);b.add(sq(1.0,.9,.3,.85,14),'#dcebf8',M(0,.72,.46),undefined,0);
 coat(b,[[1.5,11,.56,.42,.46,.56,.34],[1.16,13,.72,.53,.46,.58,.22],[.78,13,.76,.56,.46,.58,.16],[.38,13,.72,.54,.46,.62,.12]]);
 // 어깨와 등에 솟은 얼음
 for(const [x,y,z,r,h,rx,rz] of [[0,1.34,-.44,.17,.95,-.7,0],[-.3,1.36,-.34,.14,.74,-.55,.35],[.32,1.36,-.34,.15,.82,-.6,-.35],[-.6,1.28,-.16,.12,.56,-.3,.7],[.62,1.28,-.16,.12,.6,-.34,-.7],[.06,.96,-.58,.13,.6,-1.15,.1],[-.22,.7,-.56,.1,.42,-1.3,.2]]){b.add(ice(r,h),x>.1?IC:x<-.1?ID:'#c8f4ff',M(x,y,z,rx,0,rz),undefined,4)}
 // 얼음 허리띠
 b.add(tor(.68,.085,PI*2,22),'#3a6a9a',M(0,.2,0,PI/2,0,0,1.06,.84,1),undefined,1);b.add(ck('fb',()=>hex([[-.06,.22,.22],[.04,.2,.2],[.09,.13,.13]],6,.014)),'#2f5a8a',M(0,.2,.58,PI/2),undefined,1);b.add(ice(.11,.2,.5),IC,M(0,.1,.66),undefined,5);for(const q of [-1,1])for(let i=0;i<3;i++)b.add(ice(.055,.24+.06*(i%2)),IC,M(q*(.24+i*.17),.16,.56-i*.1,PI),undefined,4)});
o.head(b=>{b.add(sq(.86,.86,.8,.85,16),F1,M(0,.26,.06),undefined,0);b.add(sq(.62,.42,.42,.85,12),F0,M(0,.64,.0),undefined,0);
 for(let i=0;i<9;i++){const a=(i-4)*.36;b.add(fur(.3,.44),[F0,F1,F2][i%3],M(Math.sin(a)*.3,.86-Math.abs(i-4)*.03,.16+Math.cos(a)*.1,-.9,a*.6,0),undefined,0)}for(let i=0;i<8;i++){const a=PI+(i-3.5)*.34;b.add(fur(.36,.6),[F1,F0,F2][i%3],M(Math.sin(a)*.4,.56,Math.cos(a)*.36,-Math.cos(a)*.25,a,0),undefined,0)}
 for(const [x,z,h,rz] of [[0,.0,.46,0],[-.2,-.04,.34,.32],[.2,-.04,.34,-.32]])b.add(ice(.085,h),x?ID:IC,M(x,.74,z-.06,-.24,0,rz),undefined,4);
 for(const q of [-1,1]){
  // 귀, 눈, 엄니
  b.add(ck('fe'+q,()=>pan([[0,.16,0],[q*.34,.24,-.06],[q*.44,-.02,-.08],[q*.3,-.34,-.04],[q*.06,-.2,0]],[q*.22,-.02,.05],[0,0,-.07],.014)),F2,M(q*.4,.34,-.02,0,-q*.35),undefined,0);b.add(ck('fi'+q,()=>pan([[q*.06,.08,0],[q*.28,.14,-.04],[q*.33,-.02,-.05],[q*.22,-.22,-.02]],null,[0,0,-.03],0)),'#e8a8b8',M(q*.4,.33,.05,0,-q*.35),undefined,0);
  b.add(sp(1,12),'#17304a',M(q*.22,.36,.42,0,0,0,.1,.085,.05),undefined,4);b.add(sp(1,10),'#7af0ff',M(q*.215,.355,.455,0,0,0,.065,.05,.04),undefined,5);b.add(sq(.26,.09,.14,.7,8),F0,M(q*.21,.45,.44,.25,0,q*.42),undefined,0);
  const P=[[q*.26,.02,.38],[q*.52,-.22,.58],[q*.72,-.22,.96],[q*.68,.08,1.28],[q*.5,.36,1.42]];b.add(tube(P,.105,18,.72),IV,null,undefined,0);for(const [k,z] of [[.3,.1],[.55,.094]]){const a=P[1],c=P[2],p=a.map((v,i)=>v+(c[i]-v)*k);b.add(tor(z+.012,.022,PI*2,14),'#3a6a9a',M(p[0],p[1],p[2],.1,q*.28,0),undefined,1)}b.add(ice(.06,.2),IC,M(q*.51,.34,1.41,.5,0,q*.45),undefined,4)}
 // 코
 const N=[[0,.22,.44],[0,.0,.66],[0,-.32,.74],[0,-.62,.7],[.03,-.82,.82],[.06,-.84,1.0]];b.add(tube(N,.17,22,.5),F2,null,undefined,0);for(let i=0;i<5;i++)b.add(tor(.165-i*.014,.016,PI*2,14),'#7fa2c8',M(0,-.06-i*.13,.68+i*.012,PI/2+.15-i*.06),undefined,0)});
o.arm((b,s)=>{b.add(sq(.6,.58,.58,.85,12),F1,M(0,0,0),undefined,0);b.add(cy(.23,.27,.7,12),F1,M(0,-.42,.02),undefined,0);coat(b,[[.2,8,.24,.24,.36,.42,.5],[-.06,8,.28,.28,.34,.44,.2],[-.34,8,.25,.25,.34,.44,.16]],s>0?3:1);b.add(ice(.13,.5),IC,M(s*.16,.22,-.04,-.1,0,-s*.5),undefined,4);b.add(ice(.09,.34),ID,M(s*.3,.12,.06,.1,0,-s*.9),undefined,4);
 // 얼음 팔찌와 발톱
 b.add(ck('fg',()=>hex([[-.16,.27,.27],[-.06,.33,.33],[.1,.32,.32],[.16,.25,.25]],8,.016)),'#3a6a9a',M(0,-.78,.05),undefined,1);b.add(sq(.52,.46,.52,.8,12),F2,M(0,-1.04,.1),undefined,0);for(let i=0;i<3;i++)b.add(ice(.085,.42),i===1?IC:'#c8f4ff',M((i-1)*.17,-1.14,.3,PI*.72),undefined,4);b.add(ice(.075,.3),ID,M(-s*.26,-1.06,.16,PI*.75,0,s*.5),undefined,4)});
o.leg(b=>{b.add(sq(.56,.66,.56,.8,12),F1,M(0,-.24,0),undefined,0);coat(b,[[.02,8,.24,.24,.34,.44,.16],[-.22,8,.27,.27,.34,.42,.14]]);b.add(sq(.64,.26,.7,.75,12),'#7fa2c8',M(0,-.68,.06),undefined,0);for(let i=-1;i<2;i++)b.add(ice(.085,.2,.5),IC,M(i*.19,-.76,.36,.5),undefined,4)})}};
