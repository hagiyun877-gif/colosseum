// 새 영웅 여섯의 규칙: 그물, 돌벽, 박자와 이어짐, 분신, 전차의 기세, 빛과 어둠. 그리고 모두에게 적용되는 빙결 게이지
import {DM as Math} from './dm.js';
import {CAST} from './cast.js';
import {FEAT} from './feats.js';
import {MOB} from './modes.js';
import {Q} from './tune.js';
const TAU=Math.PI*2,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const SIX={
// ── 빙결 게이지: 얼음에 맞을수록 차고, 가득 차면 얼어붙는다
chill(a,t,d,o){if(t.box||!t.ok||t.D&&t.D.fix||t.mob&&t.own||(t.fzi||0)>this.t)return;t.fzT=this.t;t.frz=(t.frz||0)+(o.tick?8:clamp(12+d/t.m*120,14,40))*(t.D&&t.D.big?.35:1);if(t.frz<100)return;t.frz=0;t.fzi=this.t+6;const T=t.D&&t.D.big?.5:1.15;t.st.stun=Math.max(t.st.stun||0,T);t.st.ice=T;if(t.act&&!t.act.hard)t.act=null;t.imm=Math.max(t.imm||0,T+1.2);this.e({t:'frz',x:t.x,y:t.y,u:t.mob?null:t.id,T})},
// ── 매 순간
six(dt){for(const L of [this.u,this.mb])for(const u of L){if(!u.ok)continue;if(u.frz>0&&this.t-(u.fzT||0)>1.5)u.frz=Math.max(0,u.frz-dt*16);if(u.st.ice>0)u.st.ice-=dt;if(u.mob&&u.st.net>0)u.st.net-=dt}
 for(const u of this.u){if(u.lk&&((u.lk.t-=dt)<=0||!u.ok||!u.lk.o.ok))u.lk=null;if(u.mkt>0){u.mkt-=dt;if(!u.mkT||!u.mkT.ok)u.mkt=0}if(u.hid==='car0'&&u.ok){const v=hyp(u.vx,u.vy)>1.8||u.dsh;u.mo=clamp((u.mo||0)+dt*(u.st.car>0?2:v?.42:-.85),0,1);if(u.st.car>0&&u.bot){const e=this.nr(u,u.x,u.y,9);if(e){const a=Math.atan2(e.y-u.y,e.x-u.x)+Math.sin(this.t*3)*.5;u.mx=Math.cos(a);u.my=Math.sin(a)}}}}
 if(this.wl&&this.wl.length)for(const w of [...this.wl]){w.t-=dt;if(w.t<=0)this.wlx(w)}},
// ── 시간이 지나면 사라지는 돌벽. 무언가 서 있는 칸에는 세우지 않는다
canW(i,j){const c=this.at(i,j);if(i<0||j<0||i>=this.W||j>=this.HH||c!=='.'&&c!=='b'&&c!=='~')return false;const nr=(x,y,r)=>hyp(clamp(x,i,i+1)-x,clamp(y,j,j+1)-y)<r;for(const u of this.u){if(u.ok&&nr(u.x,u.y,u.r+.06)||u.fly&&nr(u.fly.x1,u.fly.y1,.5))return false;if(nr(u.sx,u.sy,1.1))return false}for(const m of this.mb)if(m.ok&&nr(m.x,m.y,m.r+.06))return false;for(const o of [...this.it,...this.bx,...this.al,...this.gv,...(this.fg||[]),...(this.ba?[this.ba]:[])])if(nr(o.x,o.y,.6)||o.hx!==undefined&&nr(o.hx,o.hy,.8))return false;return true},
wlp(u,cells,T,k){this.wl=this.wl||[];const S=new Set(),o=[];for(const [x,y] of cells){const i=Math.floor(x),j=Math.floor(y),q=i+j*this.W;if(S.has(q))continue;S.add(q);if(!this.canW(i,j))continue;const w={i,j,x:i+.5,y:j+.5,c:this.g[j][i],t:T,T,u,k,id:this.wi=(this.wi||0)+1};this.g[j][i]='m';this.wl.push(w);o.push(w);this.e({t:'wl',x:w.x,y:w.y,id:w.id,T,k})}this.nav=0;return o},
wlx(w,q){const n=this.wl.indexOf(w);if(n<0)return;this.wl.splice(n,1);if(this.g[w.j][w.i]==='m')this.g[w.j][w.i]=w.c;this.nav=0;this.e({t:'wx',x:w.x,y:w.y,id:w.id,q})},
o_wall(u,p,A){const d0=clamp(A.dist,1.5,p.r),c=Math.cos(A.an),s=Math.sin(A.an);let B=[],bn=-1;for(const k of [0,.9,-.9,1.7]){const d=Math.max(1.3,d0+k),L=[];for(let i=0;i<p.n;i++){const q=i-(p.n-1)/2;L.push([u.x+c*d-s*q*1.05,u.y+s*d+c*q*1.05])}const n=L.filter(a=>this.canW(Math.floor(a[0]),Math.floor(a[1]))).length;if(n>bn){bn=n;B=L}}this.wlp(u,B,p.T)},
o_shat(u,p,A,o){const L=(this.wl||[]).filter(w=>w.u===u&&!w.k&&hyp(w.x-u.x,w.y-u.y)<9);if(!L.length){this.o_shot(u,{n:3,sp:.24,v:12,r:5.4,d:300,rad:.28,k:'rock'},A,o);return}for(const w of L){this.wlx(w,1);this.area(u,w.x,w.y,1.35,this.dv(u,{d:340},o),this.ef(u,{kb:.7},o));for(let i=0;i<3;i++)this.fireP(u,w.x,w.y,A.an+(i-1)*.3,{v:12,r:5.6,d:250,rad:.28,k:'rock'},o,5.6)}},
o_keep(u,p,A,o){const x=A.px,y=A.py,L=[];for(let i=0;i<20;i++){const a=i/20*TAU;L.push([x+Math.cos(a)*2.55,y+Math.sin(a)*2.55])}const W=this.wlp(u,L,p.T+.3,1);this.late(u,x,y,{r:2.4,T:p.T,d:p.d,stun:.6,c:'#e0c090',fx:'meteor'},o);this.q.push({t:p.T+.02,f:()=>{for(const w of W)this.wlx(w,1)}})},
// ── 북소리: 0.55초에서 0.95초 사이에 이어 치면 강해진다
o_beat(u,p,A,o){const k=u.bon?1:0,r=p.r*(k?1.22:1);this.e({t:'beat',x:u.x,y:u.y,r,u:u.id,on:k,n:u.bst||0});this.area(u,u.x,u.y,r,this.dv(u,{d:p.d*(k?1.38:1)},o),this.ef(u,{kb:k?.5:0},o))},
o_link(u,p,A){let b=null,bs=-1e9;for(const a of this.u)if(a!==u&&a.ok&&a.team===u.team){const d=hyp(a.x-u.x,a.y-u.y),s=-hyp(a.x-A.px,a.y-A.py)-(a.hp/a.m)*2;if(d<p.r&&s>bs){bs=s;b=a}}if(b){u.lk={o:b,t:p.T};b.lk={o:u,t:p.T};this.healU(u,260);this.healU(b,260);this.e({t:'lnk',u:u.id,x:u.x,y:u.y,v:b.id})}else{u.st.dr2=p.T;this.healU(u,260);this.e({t:'bf',u:u.id,k:'guard',T:p.T})}},
o_save(u,p){for(const a of this.u)if(a.ok&&a.team===u.team&&hyp(a.x-u.x,a.y-u.y)<p.R){a.st.save=p.T;this.e({t:'sav',u:a.id,x:a.x,y:a.y,T:p.T})}},
// ── 분신
clones(u){return this.mb.filter(m=>m.ok&&m.mob==='clone'&&m.own===u)},
mkc(u,a,r,T,d,boom){const q=this.free(u.x+Math.cos(a)*r,u.y+Math.sin(a)*r),m=this.mob('clone',u.team,q[0],q[1],{own:u,life:T,D:{...MOB.clone},hp:u.m*.3,m:u.m*.3,fk:u.hp/u.m,boom,fool:{}});m.hp=m.m=Math.round(u.m*.3);m.d=d*(Q[u.hid]||1)*u.dm;m.ang=u.ang;this.e({t:'cln',x:q[0],y:q[1],u:u.id});return m},
o_clone(u,p,A){for(const m of this.clones(u))if(!m.boom)m.life=0;this.mkc(u,0,0,p.T,90);u.st.hide=Math.max(u.st.hide||0,p.h);u.rev=0;u.ct=0},
o_swap(u){const e=this.nr(u,u.x,u.y,9),L=this.clones(u);if(!L.length)return;const f=m=>e?hyp(m.x-e.x,m.y-e.y):0,m=L.sort((a,b)=>f(b)-f(a))[0],x=u.x,y=u.y;this.e({t:'blk',x,y,x1:m.x,y1:m.y,u:u.id});u.x=m.x;u.y=m.y;m.x=x;m.y=y;u.inv=.25;u.am=Math.min(3,u.am+1);this.healU(u,300)},
o_army(u,p,A){for(let i=0;i<p.n;i++)this.mkc(u,A.an+(i-(p.n-1)/2)*.85,1.5,p.T,p.a,{r:1.6,d:p.d})},
mdie(t,a){if(t.mob==='clone'&&t.ok&&t.boom&&t.own.ok){const b=t.boom;t.boom=null;this.e({t:'ring',x:t.x,y:t.y,r:b.r,u:t.own.id,v:'shadow',c:'#d8b0ff',big:1});this.area(t.own,t.x,t.y,b.r,b.d*(Q[t.own.hid]||1),{src:'u'})}this.mdie0(t,a)},
// ── 전차
o_ram(u,p,A,o){this.o_dash(u,p,A,o);if(u.dsh)u.dsh.cr=1;u.mo=1},
o_turn(u,p,A,o){for(let i=0;i<3;i++)this.q.push({t:i*.09+.01,f:()=>u.ok&&this.zone(u,{x:u.x,y:u.y,r:1.15,T:2.6,iv:.4,d:70,slow:.8,v:'sand'},o)});this.o_dash(u,{l:3.2,T:.25,soft:1},A,o);u.mo=1},
o_jav(u,p,A,o){const q=u.mo||0;this.o_shot(u,{v:15,r:6.2,d:p.d,rad:.26,k:'wpn'},A,o);if(q>.5&&hyp(u.vx,u.vy)>1){const m=Math.atan2(u.vy,u.vx),b=2*m-A.an;this.fireP(u,u.x,u.y,b,{v:15,r:5,d:p.d*.4,rad:.24,k:'wpn'},o,5)}},
o_rage(u,p,A,o){u.st.car=p.T;u.mo=1;u.st.slow=0;this.zone(u,{fol:1,r:1.4,T:p.T,iv:.25,d:p.d,v:'fire',kb:.25},o);for(let i=0;i<p.T/.28;i++)this.q.push({t:i*.28,f:()=>u.ok&&u.st.car>0&&this.zone(u,{x:u.x,y:u.y,r:.85,T:1.7,iv:.45,d:110,v:'fire'},o)})},
// ── 심판관
o_lite(u,p,A,o){this.o_line(u,{r:p.r,w:.5,d:p.d,fx:'sun'},A,o);this.healU(u,p.h*(Q[u.hid]||1));for(const a of this.u)if(a!==u&&a.ok&&a.team===u.team&&hyp(a.x-u.x,a.y-u.y)<3.6)this.healU(a,p.h*.4)},
o_flip(u){u.lt=!u.lt;this.ltS(u);u.amb=1.3;u.am=Math.min(3,u.am+1);this.e({t:'ltd',x:u.x,y:u.y,u:u.id,l:u.lt})},
ltS(u){u.cmb=u.lt?0:1;u.cbT=1e9},
jt(u,an){let b=null,bd=7.2;for(const e of this.foes(u))if(!(e.inv>0)&&this.vis(u.team,e)){const d=hyp(e.x-u.x,e.y-u.y);if(d<bd){bd=d;b=e}}return b},
o_even(u,p,A,o){const e=this.jt(u);if(!e)return;const a=u.hp/u.m,b=e.hp/e.m,m=(a+b)/2,k=.8,n=clamp(a+(m-a)*k,.05,1),q=clamp(b+(m-b)*k,.05,1);this.e({t:'evn2',u:u.id,x:u.x,y:u.y,v:e.id});if(n>a)this.healU(u,(n-a)*u.m);else this.hurt(u,(a-n)*u.m,null,{dot:'judge'});if(q<b)this.hurt(e,(b-q)*e.m,u,{raw:1,src:'u'});else if(e.ok)this.healU(e,(q-b)*e.m);if(e.ok)this.strike(u,e,this.dv(u,{d:420},o),{src:'u',slow:1})},
// ── 기본 동작에 끼어들기
attack(u,an,d){const k=u.hid;if(k==='drum0'){const g=this.t-(u.btT??-9);u.bon=g>.55&&g<.95}else if(k==='judge0'){if(u.lt===undefined)u.lt=true;this.ltS(u)}else if(k==='car0'&&!(u.amb>1))u.amb=.72+.66*(u.mo||0);const ok=CAST.attack.call(this,u,an,d);if(ok){if(k==='drum0'){u.btT=this.t;u.bst=u.bon?Math.min(5,(u.bst||0)+1):0}else if(k==='judge0'){u.lt=!u.lt;this.ltS(u)}}return ok},
skill(u,an,d,z){if(z&&u.hid==='fan0'&&!this.clones(u).length)return false;return CAST.skill.call(this,u,an,d,z)},
ult(u,an,d,go){if(u.hid==='judge0'&&!this.jt(u))return false;return CAST.ult.call(this,u,an,d,go)},
roll(u,an){if(u.st.net>0)return false;return FEAT.roll.call(this,u,an)},
// ── 컴퓨터의 판단. 1은 기술을 썼다, 2는 지금 공격하지 말고 기다리라는 뜻
ai6(u,e,d,an,see,D){const k=u.hid,hp=u.hp/u.m,al=this.u.filter(a=>a!==u&&a.ok&&a.team===u.team&&hyp(a.x-u.x,a.y-u.y)<6),hot=u.hitT<1.3,s=u.sk<=0,z=u.hl>=3&&u.sk2<=0,U=u.ul>=1,r=()=>this.r()<.5,near=R=>this.tgt(u).filter(t=>!t.box&&hyp(t.x-e.x,t.y-e.y)<R).length;
 if(k==='net0'){if(U&&d<6&&(near(3)>1||['duel','solo'].includes(this.mode)||e.m>9e3))return +this.ult(u,an,D);if(s&&see&&d<5.4&&!(e.st.net>0)&&r())return +this.skill(u,an,D);if(z&&d<4.4&&!(e.st.net>0)&&r())return +this.skill(u,an,hot&&hp<.4?d*.4:D,1)}
 else if(k==='mason0'){if(U&&d<6&&e.hp>e.m*.25)return +this.ult(u,an,D);const W=(this.wl||[]).filter(w=>w.u===u&&!w.k).length;if(z&&(W&&d<6||!W&&!s&&d<4.4)&&r())return +this.skill(u,an,D,1);if(s&&d<6.5&&(hot&&d>2||d<3.4)&&r())return +this.skill(u,an,d>3?1.7:Math.min(4,d+1.2))}
 else if(k==='drum0'){if(U&&[u,...al].some(a=>a.hp<a.m*.36&&a.hitT<1.5))return +this.ult(u,an,D);if(s&&!u.lk&&(al.some(a=>a.hitT<1.5)||hot)&&r()){const a=al.sort((p,q)=>p.hp/p.m-q.hp/q.m)[0];return +this.skill(u,a?Math.atan2(a.y-u.y,a.x-u.x):an,a?hyp(a.x-u.x,a.y-u.y):1)}if(z&&d<7&&(al.length||d>2.6||hp<.4)&&r())return +this.skill(u,an,D,1);const g=this.t-(u.btT??-9);if(g<.58+(1-this.lvl)*.1*this.r())return 2}
 else if(k==='fan0'){if(U&&d<5.6)return +this.ult(u,an,D);if(z&&hot&&hp<.55){const L=this.clones(u);if(L.some(m=>hyp(m.x-e.x,m.y-e.y)>d+1))return +this.skill(u,an,D,1)}if(s&&d<6.4&&(hot||d<3.5||this.r()<.08))return +this.skill(u,an,D)}
 else if(k==='car0'){if(U&&d<6)return +this.ult(u,an,D);if(s&&see&&d>1.6&&d<4.8&&r())return +this.skill(u,an,D);if(z&&(hot&&hp<.5||d<1.9)&&r())return +this.skill(u,an+Math.PI*(hp<.5?1:.55),3,1)}
 else if(k==='judge0'){if(U&&e.h&&!e.mob&&d<6.8&&hp<e.hp/e.m-.2)return +this.ult(u,an,D);if(s&&see&&d<6&&(hot||d<3)&&r())return +this.skill(u,an,D);if(z&&d<5.5&&u.am>=1){const w=hp<.5;if((u.lt??true)!==w&&r())return +this.skill(u,an,D,1)}}
 return 0}
};
