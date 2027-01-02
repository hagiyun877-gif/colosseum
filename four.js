// 신화와 전설의 네 영웅 규칙. 라이진: 쌓이는 전기, 던진 망치, 천둥 에너지, 하늘에서 떨어지기
import {SIX} from './six.js';
import {CAST} from './cast.js';
const TAU=Math.PI*2,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v;
export const FOUR={
// ── 전기: 세 번 쌓이면 벼락이 떨어진다
volt(a,t){if(t.box||!t.ok||t.D&&t.D.fix)return;t.vs=(t.vsT||0)>this.t?(t.vs||0)+1:1;t.vsT=this.t+4.5;this.e({t:'vt',x:t.x,y:t.y,n:t.vs,u:t.mob?null:t.id});if(t.vs<3)return;t.vs=0;this.q.push({t:.14,f:()=>{if(!t.ok||this.over)return;this.e({t:'vb',x:t.x,y:t.y});this.strike(a,t,500,{src:'x',vb:1,stun:.35,el2:'bolt'})}})},
// ── 맞힌 뒤에 벌어지는 일
strike(a,t,d,o={}){const r=a.hid==='raijin';if(r&&a.tc&&!o.vb&&!o.tb&&(o.ham||o.src==='a'&&!a.hm))this.tboom(a,t);SIX_strike.call(this,a,t,d,o);if(r&&!o.vb&&!o.tb0)this.volt(a,t)},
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
four(dt){for(const L of [this.u,this.mb])for(const t of L)if(t.vs>0&&(t.vsT<this.t||!t.ok))t.vs=0;for(const u of this.u){if(u.hid!=='raijin')continue;if(!u.ok){u.hm=u.tc=u.sky=null;continue}if(u.hm&&u.hm.s<3)this.hmT(u,dt);if(u.tc){u.tc.t+=dt;u.tc.e=Math.min(1,u.tc.t/2);if(u.tc.t>7){u.tc=null;this.e({t:'tcx',u:u.id,x:u.x,y:u.y})}}}},
// ── 기본 동작에 끼어들기
six(dt){SIX.six.call(this,dt);this.four(dt)},
// 손에 무엇을 들었는지에 따라 다른 기본 공격
altc(u){return u.hm?u.h.a.alt:null},
skill(u,an,d,z){if(u.hid==='raijin'&&!z&&u.hm)return this.hmGo(u);return SIX.skill.call(this,u,an,d,z)},
ai6(u,e,d,an,see,D){if(u.hid!=='raijin')return SIX.ai6.call(this,u,e,d,an,see,D);const hp=u.hp/u.m,s=u.sk<=0,z=u.hl>=3&&u.sk2<=0,near=this.tgt(u).filter(t=>!t.box&&hyp(t.x-e.x,t.y-e.y)<2.6).length,r=p=>this.r()<p;
 if(u.hm){const h=u.hm;if(h.s===1||h.s===0&&h.t>.2){const q=hyp(h.x-e.x,h.y-e.y),hm=u.hitT<1.2&&hp<.35;if(hm?q>d+1.5:q<2.2&&d>2.2&&hp>.3)return +this.skill(u,an,D)}return 0}
 if(u.ul>=1&&d<7.6&&(near>1||e.hp<e.m*.75||['duel','solo'].includes(this.mode)||e.m>9e3))return +this.ult(u,an,D);
 if(z&&!u.tc&&d<6.5&&r(.6))return +this.skill(u,an,D,1);
 if(s&&see&&d>1.9&&d<5.9&&(!u.tc||u.tc.e>.7)&&r(.55))return +this.skill(u,an,D);
 if(u.tc&&u.tc.e<.55&&d<3.2&&hp>.4&&u.am<3)return 2;return 0}
};
// sim.js의 원래 strike를 붙들어 둔다
let SIX_strike=null;export const hookStrike=f=>{SIX_strike=f};
