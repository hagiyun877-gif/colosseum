// 신화와 전설의 네 영웅 규칙. 라이진: 쌓이는 전기, 던진 망치, 천둥 에너지, 하늘에서 떨어지기
import {DM as Math} from './dm.js';
import {SIX} from './six.js';
import {CAST} from './cast.js';
const TAU=Math.PI*2,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const FOUR={
// ── 전기: 세 번 쌓이면 벼락이 떨어진다
volt(a,t){if(t.box||!t.ok||t.D&&t.D.fix)return;t.vs=(t.vsT||0)>this.t?(t.vs||0)+1:1;t.vsT=this.t+4.5;this.e({t:'vt',x:t.x,y:t.y,n:t.vs,u:t.mob?null:t.id});if(t.vs<3)return;t.vs=0;this.q.push({t:.14,f:()=>{if(!t.ok||this.over)return;this.e({t:'vb',x:t.x,y:t.y});this.strike(a,t,500,{src:'x',vb:1,stun:.35,el2:'bolt'})}})},
// ── 맞힌 뒤에 벌어지는 일
strike(a,t,d,o={}){const r=a.hid==='raijin';if(r&&a.tc&&!o.vb&&!o.tb&&(o.ham||o.src==='a'&&!a.hm))this.tboom(a,t);O.strike.call(this,a,t,d,o);const ig=a.hid==='ignis';if(ig&&!o.tick&&!o.vent&&o.src!=='u')this.hot(a);if(r&&!o.vb&&!o.tb0)this.volt(a,t)},
// ── 천둥 충격파: 모인 만큼 크게 터진다
tboom(a,t){const e=a.tc.e,r=2.5+1.5*e,d=700+700*e,x=t.x,y=t.y;a.tc=null;this.q.push({t:.03,f:()=>{if(this.over)return;this.e({t:'tbm',x,y,r,e,u:a.id});for(const b of [...this.bx])if(hyp(b.x-x,b.y-y)<r+.4)this.hurt(b,1e5,a);this.area(a,x,y,r,d,{src:'s',tb:1,kb:1.6+1.4*e,el2:'bolt'});this.brk(x,y,r)}})},
o_tchg(u){u.tc={t:0,e:0};this.e({t:'tcs',u:u.id,x:u.x,y:u.y})},
// ── 망치 던지기
o_hthrow(u,p,A){u.hm={x:u.x+Math.cos(A.an)*.5,y:u.y+Math.sin(A.an)*.5,a:A.an,s:0,g:0,t:0,l:p.l,seen:new Set(),d:p.d,id:this.hmi=(this.hmi||0)+1};this.e({t:'sh',u:u.id,k:'wpn'})},
hmT(u,dt){const h=u.hm;h.t+=dt;if(h.s===1){if(h.t>1.25){h.s=2;h.seen=new Set()}return}const v=h.s?17:15.5,n=Math.ceil(v*dt/.18),q=v*dt/n;for(let i=0;i<n;i++){if(h.s===2){h.a=Math.atan2(u.y-h.y,u.x-h.x);if(hyp(u.x-h.x,u.y-h.y)<.55){u.hm=null;this.e({t:'hmc',u:u.id,x:u.x,y:u.y});return}}const X=h.x+Math.cos(h.a)*q,Y=h.y+Math.sin(h.a)*q;if(h.s===0){let st=X<.3||Y<.3||X>this.W-.3||Y>this.HH-.3;if(!st&&this.solid(X,Y,1)){st=1;const b=this.bx.find(b=>Math.abs(b.x-X)<.7&&Math.abs(b.y-Y)<.7);if(b)this.strike(u,b,h.d,{src:'s',ham:1})}if(st||h.g>=h.l){h.s=1;h.t=0;this.e({t:'hml',u:u.id,x:h.x,y:h.y});return}}h.x=X;h.y=Y;h.g+=q;for(const t of this.tgt(u)){if(h.seen.has(t)||hyp(t.x-h.x,t.y-h.y)>=.45+(t.box?.5:t.r))continue;h.seen.add(t);this.strike(u,t,h.s?h.d*.75:h.d,{src:'s',ham:1,cx:u.x,cy:u.y,el2:'bolt'})}}},
// 번개가 되어 망치로 날아간다
hmGo(u){const h=u.hm;if(!h||!u.ok||u.fly||u.st.stun>0||u.st.net>0||this.cd>0||this.over||h.s===0&&h.t<.1||u.act&&u.act.k!=='a')return false;const p=this.solid(h.x,h.y)?this.free(h.x,h.y):[h.x,h.y],d=hyp(p[0]-u.x,p[1]-u.y);u.act=null;u.dsh=null;h.s=3;const x0=u.x,y0=u.y;u.ang=Math.atan2(p[1]-u.y,p[0]-u.x);u.inv=Math.max(u.inv||0,.2);this.e({t:'hmg',u:u.id,x:x0,y:y0,x1:p[0],y1:p[1]});u.fly={x0,y0,x1:p[0],y1:p[1],t:0,T:Math.max(.1,d/38),h:0,f:()=>{u.hm=null;this.e({t:'hma',u:u.id,x:u.x,y:u.y});this.area(u,u.x,u.y,1.5,300,{src:'s',el2:'bolt'})}};return true},
// ── 하늘로 사라졌다가 떨어진다
o_sky(u,p,A,o){u.hm=null;u.dsh=null;const q=this.land(u,A.an,A.dist);u.inv=p.T+.1;u.sky={t:0,T:p.T,x:q.x1,y:q.y1};u.st.hide=p.T;u.rev=0;this.zn.push({k:'pil',x:q.x1,y:q.y1,r:p.r,t:0,T:p.T,o:u,team:u.team,c:o.col,fx:'sky'});this.e({t:'sky',u:u.id,x:u.x,y:u.y,x1:q.x1,y1:q.y1,T:p.T});u.fly={x0:u.x,y0:u.y,...q,t:0,T:p.T,h:0,f:()=>{u.sky=null;u.st.hide=0;u.rev=1;u.inv=.15;this.e({t:'skl',u:u.id,x:u.x,y:u.y,r:p.r});this.area(u,u.x,u.y,p.r,this.dv(u,p,o),{src:'u',brk:1,kb:1.2,stun:.3,el2:'bolt'});this.zone(u,{x:u.x,y:u.y,r:p.r*.92,T:3,iv:.5,d:p.z,v:'volt'},o)}}},
// ── 이그니스: 달아오르는 대검
hot(a,n){const t=this.t,o=a.heat||0;if(n===undefined){a.heT=t;if(t-(a.heG??-9)<.28)return;a.heG=t;n=Math.min(3,o+1)}a.heat=n;a.rk=1+.11*n;a.rg=a.h.a.r*a.rk;a.r0=a.h.a.minr*a.rk;if(n!==o)this.e({t:'heat',u:a.id,x:a.x,y:a.y,n,up:n>o})},
o_isw(u,p,A,o,i){this.o_arc(u,p,A,o,i);this.iwv(u,A,o)},
iwv(u,A,o){if(u.heat===3)this.fireP(u,u.x+Math.cos(A.an)*.9,u.y+Math.sin(A.an)*.9,A.an,{v:12.5,d:380,rad:.55,k:'cres',c:'#ffe0a0',th:1},o,5)},
o_ichop(u,p,A,o){const q=u.rk||1,x=u.x+Math.cos(A.an)*p.x*q,y=u.y+Math.sin(A.an)*p.x*q;this.e({t:'ichop',x,y,r:p.r,u:u.id,n:u.heat||0});this.area(u,x,y,p.r,this.dv(u,p,o),this.ef(u,p,o));this.iwv(u,A,o)},
o_vent(u,p,A,o){const n=u.heat||0,r=2+.65*n;this.e({t:'vent',x:u.x,y:u.y,r,u:u.id,n});this.area(u,u.x,u.y,r,this.dv(u,{d:500+430*n},o),{src:'s',vent:1,el:'fire',kb:.5+.35*n,brk:n>1});this.hot(u,0)},
o_ilash(u,p,A,o){const S=new Set(),c=Math.cos(A.an),s=Math.sin(A.an),X=u.x,Y=u.y;u.rvT=this.t+5;this.e({t:'ilash',u:u.id,x:X,y:Y,an:A.an});for(let i=0;i<8;i++)this.q.push({t:.16+i*.055,f:()=>{if(this.over)return;const x=X+c*(1+i*.95),y=Y+s*(1+i*.95);this.e({t:'ipl',x,y,i,u:u.id});this.area(u,x,y,1.1,this.dv(u,p,o),{src:'u',el:'fire',brk:1,seen:S,stun:.3})}})},
die(u,a){if(u.rvT>this.t&&!u.mob){u.rvT=0;u.hp=Math.round(u.m*.3);u.inv=1.3;u.st={};u.act=null;this.e({t:'rviv',x:u.x,y:u.y,u:u.id});return}if(u.run)u.run=null;return O.die.call(this,u,a)},
// ── 소우겐: 칼집과 발도
iaiS(u,v){if(!!u.iai===!!v)return;u.iai=v?1:0;const r=v?4.2:2.5;u.rg=r;u.r0=r;this.e({t:'iai',u:u.id,x:u.x,y:u.y,on:u.iai})},
o_slide(u,p,A,o){u.inv=Math.max(u.inv||0,.16);this.o_dash(u,{l:p.l,T:p.T,soft:1},A,o);u.ang=A.an;if(!u.shp)this.iaiS(u,1)},
o_sheath(u,p,A){this.iaiS(u,0);u.shp={x:u.x+Math.cos(A.an)*.4,y:u.y+Math.sin(A.an)*.4,a:A.an,s:0,g:0,t:0,l:p.l,d:p.d};this.e({t:'shth',u:u.id,x:u.x,y:u.y})},
shT(u,dt){const h=u.shp;h.t+=dt;if(h.s){if(hyp(u.x-h.x,u.y-h.y)<.85&&!u.fly){u.shp=null;u.iai=0;this.iaiS(u,1);this.e({t:'shpk',u:u.id,x:u.x,y:u.y})}else if(h.t>4){u.shp=null;u.swT=this.t;this.e({t:'shrt',u:u.id,x:h.x,y:h.y})}return}const n=Math.ceil(15*dt/.18),q=15*dt/n,land=()=>{h.s=1;h.t=0;this.e({t:'shld',u:u.id,x:h.x,y:h.y})};for(let i=0;i<n;i++){const X=h.x+Math.cos(h.a)*q,Y=h.y+Math.sin(h.a)*q;if(X<.3||Y<.3||X>this.W-.3||Y>this.HH-.3||this.solid(X,Y,1)||h.g>=h.l){land();return}h.x=X;h.y=Y;h.g+=q;for(const t of this.tgt(u))if(hyp(t.x-h.x,t.y-h.y)<.35+(t.box?.5:t.r)){this.strike(u,t,this.dv(u,{d:h.d},{}),{src:'s',stun:.5});const b=hyp(u.x-h.x,u.y-h.y);h.x-=Math.cos(h.a)*Math.min(.5,b);h.y-=Math.sin(h.a)*Math.min(.5,b);land();return}}},
o_run(u,p,A,o){u.run={t:0,T:p.T,S:[],d:this.dv(u,p,o)};u.st.dr2=p.T;u.st.slow=0;u.rev=p.T;u.spk=1.85;this.iaiS(u,0);this.e({t:'run',u:u.id,x:u.x,y:u.y})},
runT(u,dt){const r=u.run;r.t+=dt;for(const t of this.tgt(u))if(!t.box&&!r.S.includes(t)&&hyp(t.x-u.x,t.y-u.y)<.75+t.r){r.S.push(t);this.e({t:'cut',u:u.id,x:t.x,y:t.y,a:Math.atan2(u.vy,u.vx),k:t.mob?'m'+t.id:'u'+t.id})}if(r.t<r.T)return;u.run=null;u.spk=1;u.swT=this.t-9;this.e({t:'shk',u:u.id,x:u.x,y:u.y});u.act={k:'s',t:0,d:.4,an:u.ang,hard:1};this.q.push({t:.3,f:()=>{for(const t of r.S){this.e({t:'cutx',x:t.x,y:t.y,u:u.id,k:t.mob?'m'+t.id:'u'+t.id});if(t.ok&&!this.over)this.strike(u,t,r.d,{src:'u'})}}})},
// ── 막시무스: 웃는 가면과 우는 가면
mkS(u){const b=u.both>0;u.spk=b||!u.mask?1.12:1;u.mdr=b||u.mask?.2:0;const r=u.mask&&!b?3:2.9;u.rg=u.r0=r;u.cmb=0},
o_msw(u,p,A,o){if(!(u.both>0))u.mask=u.mask?0:1;this.mkS(u);this.e({t:'msk',u:u.id,x:u.x,y:u.y,r:p.r,m:u.mask});this.area(u,u.x,u.y,p.r,this.dv(u,p,o),{src:'s',kb:1.7})},
o_mz(u,p,A,o){const b=u.both>0;if(b||u.mask){u.blk=this.t+1+(b?.3:0);this.healU(u,600);this.e({t:'mblk',u:u.id,x:u.x,y:u.y,T:1})}if(b||!u.mask){const t=this.nr(u,A.px,A.py,2.6)||this.nr(u,u.x,u.y,5.5);if(!t){this.o_leap(u,{l:4,T:.24,h:.8,r:1.3,d:750},A,{...o,mul:o.mul});return}const a=Math.atan2(t.y-u.y,t.x-u.x),q=this.free(t.x+Math.cos(a)*(.75+t.r),t.y+Math.sin(a)*(.75+t.r));this.e({t:'mlp',u:u.id,x:u.x,y:u.y,x1:q[0],y1:q[1]});u.inv=.24;u.dsh=null;u.fly={x0:u.x,y0:u.y,x1:q[0],y1:q[1],t:0,T:.22,h:1,f:()=>{u.ang=Math.atan2(t.y-u.y,t.x-u.x);this.e({t:'sw',u:u.id,an:u.ang,i:0,k:'line',r:2.2,w:.5,c:1});if(t.ok&&hyp(t.x-u.x,t.y-u.y)<2.6+t.r)this.strike(u,t,this.dv(u,{d:750},o),{src:'s'})}}}},
o_both(u,p,A,o){u.both=p.T;u.bwD=this.dv(u,p,o);this.mkS(u);this.e({t:'both',u:u.id,x:u.x,y:u.y,T:p.T})},
hurt(t,d,a,o={}){if(t.blk>this.t&&a&&a!==t&&!o.dot&&t.hp>0&&t.ok){this.e({t:'guard',x:t.x,y:t.y});return 0}return O.hurt.call(this,t,d,a,o)},
four3(dt){for(const u of this.u){const k=u.hid;if(k==='ignis'){if(!u.ok){if(u.heat)this.hot(u,0);u.rvT=0;continue}if(u.heat&&this.t-u.heT>4){u.heT=this.t-3.2;this.hot(u,u.heat-1)}}else if(k==='sogen'){if(!u.ok){u.shp=u.run=null;u.spk=1;u.iai=0;u.swT=this.t;continue}if(u.run)this.runT(u,dt);if(u.shp)this.shT(u,dt);else if(!u.iai&&!u.run&&!u.act&&this.t-(u.swT??-9)>1.2)this.iaiS(u,1)}else if(k==='maxim'){if(u.mask===undefined){u.mask=0;this.mkS(u)}if(!u.ok){if(u.both){u.both=0;this.mkS(u)}continue}if(u.both>0){u.both-=dt;if(u.both<=0){u.both=0;this.mkS(u);this.e({t:'bow',u:u.id,x:u.x,y:u.y,r:3});u.act={k:'s',t:0,d:.45,an:u.ang,hard:1};this.area(u,u.x,u.y,3,u.bwD,{src:'u',kb:1.2})}}}}},
pre(u,e,d){if(u.run){let b=null,bd=10;for(const t of this.tgt(u))if(!t.box&&!u.run.S.includes(t)&&!(t.D&&t.D.fix)&&!(t.inv>0)&&(t.mob||this.vis(u.team,t))){const q=hyp(t.x-u.x,t.y-u.y)+(t.mob?2:0);if(q<bd){bd=q;b=t}}if(b)this.go(u,b.x,b.y);else if(e&&d<3){u.mx=(u.x-e.x)/d;u.my=(u.y-e.y)/d}else return O.pre.call(this,u,e,d);return 1}if(u.shp&&u.shp.s&&hyp(u.shp.x-u.x,u.shp.y-u.y)<3.4&&u.hp>u.m*.3){this.go(u,u.shp.x,u.shp.y);return 1}return O.pre.call(this,u,e,d)},
attack(u,an,d){if(u.run)return false;const ok=SIX.attack.call(this,u,an,d);if(ok&&u.hid==='sogen'){if(u.iai)this.iaiS(u,0);u.swT=this.t+(u.act?u.act.d*.5:0)}return ok},
ult(u,an,d,go){if(u.run||u.both>0)return false;return SIX.ult.call(this,u,an,d,go)},
roll(u,an){if(u.run)return false;return SIX.roll.call(this,u,an)},
ai4(u,e,d,an,see,D){const k=u.hid,hp=u.hp/u.m,hot=u.hitT<1.3,s=u.sk<=0,z=u.hl>=3&&u.sk2<=0,U=u.ul>=1,r=(p=.5)=>this.r()<p,near=R=>this.tgt(u).filter(t=>!t.box&&hyp(t.x-e.x,t.y-e.y)<R).length,big=['duel','solo'].includes(this.mode)||e.m>9e3;
 if(k==='ignis'){if(U&&d<6.2&&(near(2.5)>1||e.hp<e.m*.8||hp<.4||big))return +this.ult(u,an,D);if(z&&(u.heat>=2&&d<1.9+.6*u.heat||u.heat&&hp<.3&&d<2.4)&&r(u.heat>2||hp<.35?.5:.2))return +this.skill(u,an,D,1);if(s&&see&&d>1.9&&d<4.9&&r())return +this.skill(u,an,D)}
 else if(k==='sogen'){if(u.run)return 2;if(U&&d<5.5&&(near(5)>1||big||e.hp<e.m*.6))return +this.ult(u,an,D);if(s&&!u.shp&&!u.iai&&d<5&&r())return +this.skill(u,d>2.6?an:an+(r()?1.5:-1.5)+(hp<.4?1:0),D);if(z&&see&&!u.iai&&d<5&&r(.6))return +this.skill(u,an,D,1);if(!u.iai&&!u.shp&&this.t-(u.swT??-9)>.55&&d>1.6)return 2}
 else if(k==='maxim'){if(U&&d<3.6)return +this.ult(u,an,D);const w=hp<.5&&hot||e.hp>e.m*.7&&hp<.7&&d<3?1:0;if(s&&!(u.both>0)&&d<6&&(u.mask!==w&&r(.5)||d<2.2&&r(.2)&&u.mask!==w))return +this.skill(u,an,D);if(s&&u.both>0&&d<2.2)return +this.skill(u,an,D);if(z&&(u.mask?hot&&d<4||hp<.5&&hot:see&&d>1.4&&d<5.4)&&r())return +this.skill(u,an,D,1)}
 return 0},
four(dt){this.four3(dt);for(const L of [this.u,this.mb])for(const t of L)if(t.vs>0&&(t.vsT<this.t||!t.ok))t.vs=0;for(const u of this.u){if(u.hid!=='raijin')continue;if(!u.ok){u.hm=u.tc=u.sky=null;continue}if(u.hm&&u.hm.s<3)this.hmT(u,dt);if(u.tc){u.tc.t+=dt;u.tc.e=Math.min(1,u.tc.t/2);if(u.tc.t>7){u.tc=null;this.e({t:'tcx',u:u.id,x:u.x,y:u.y})}}}},
// ── 기본 동작에 끼어들기
six(dt){SIX.six.call(this,dt);this.four(dt)},
// 손에 무엇을 들었는지에 따라 다른 기본 공격
altc(u){return u.hm||u.iai||u.mask&&!(u.both>0)?u.h.a.alt:u.both>0?u.h.a.alt2:null},
skill(u,an,d,z){if(u.run)return false;if(u.hid==='raijin'&&!z&&u.hm)return this.hmGo(u);return SIX.skill.call(this,u,an,d,z)},
ai6(u,e,d,an,see,D){if(['ignis','sogen','maxim'].includes(u.hid))return this.ai4(u,e,d,an,see,D);if(u.hid!=='raijin')return SIX.ai6.call(this,u,e,d,an,see,D);const hp=u.hp/u.m,s=u.sk<=0,z=u.hl>=3&&u.sk2<=0,near=this.tgt(u).filter(t=>!t.box&&hyp(t.x-e.x,t.y-e.y)<2.6).length,r=p=>this.r()<p;
 if(u.hm){const h=u.hm;if(h.s===1||h.s===0&&h.t>.2){const q=hyp(h.x-e.x,h.y-e.y),hm=u.hitT<1.2&&hp<.35;if(hm?q>d+1.5:q<2.2&&d>2.2&&hp>.3)return +this.skill(u,an,D)}return 0}
 if(u.ul>=1&&d<7.6&&(near>1||e.hp<e.m*.75||['duel','solo'].includes(this.mode)||e.m>9e3))return +this.ult(u,an,D);
 if(z&&!u.tc&&d<6.5&&r(.6))return +this.skill(u,an,D,1);
 if(s&&see&&d>1.9&&d<5.9&&(!u.tc||u.tc.e>.7)&&r(.55))return +this.skill(u,an,D);
 if(u.tc&&u.tc.e<.55&&d<3.2&&hp>.4&&u.am<3)return 2;return 0}
};
// sim.js의 원래 strike를 붙들어 둔다
const O={};export const hookFour=p=>{for(const k of ['strike','die','hurt','pre'])O[k]=p[k]};
