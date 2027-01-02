// 새 요소의 화면: 구르기, 이변, 제단, 일으키기, 스킨 효과, 붉은 화면, 전선 상점
import * as T from './three.js';
import {PB,sq,sp,cy,tor,M as MX,toon} from './models.js';
import {EC} from './fx.js';
import {play} from './audio.js';
import {ic} from './icons.js';
import {BLESS} from './feats.js';
import {ITEMS} from './modes.js';
import {tierOf} from './meta.js';
import {creature} from './deco.js';
const PI=Math.PI,TAU=PI*2,$=q=>document.querySelector(q),hyp=Math.hypot;
const GE={},g1=(k,f)=>GE[k]||(GE[k]=(()=>{const b=new PB();f(b);return b.build()})());
const altG=()=>g1('alt',b=>{b.add(cy(.62,.78,.2,10),'#cdbb9a',MX(0,.1,0));b.add(cy(.34,.42,.5,10),'#e6d8ba',MX(0,.42,0));b.add(cy(.6,.34,.2,12),'#cdbb9a',MX(0,.74,0));b.add(tor(.58,.05,TAU,20),'#f2c84e',MX(0,.83,0,PI/2),undefined,1)});
const giftG=()=>g1('gift',b=>{b.add(sq(.6,.42,.44,.3,10),'#8a3a1c',MX(0,.25,0));b.add(sq(.62,.2,.46,.45,10),'#a84a22',MX(0,.5,0));for(const x of [-.2,.2])b.add(sq(.08,.62,.48,.3,8),'#f2c84e',MX(x,.32,0),undefined,1);b.add(sp(.08,10),'#ffe27a',MX(0,.42,.24),undefined,5)});
export const VIEW={
v2(cfg){const s=this.sim;this.am=s.al.map(a=>{const m=this.solo(altG(),a.x,a.y),c=new T.Mesh(new T.OctahedronGeometry(.3),this.fx.mat('#fff',.95));c.scale.y=1.5;c.position.y=1.5;m.add(c);const r=new T.Mesh(new T.RingGeometry(1.2,1.35,44).rotateX(-PI/2),this.fx.mat('#fff',.6));r.position.y=.06;m.add(r);return {m,c,r,k:''}});this.gm=new Map();this.ddk=0;this.shop=0;
 const q=$('#bZ'),l=this.me.hl>=3;q.classList.toggle('lk',!l);$('#bZ .i').innerHTML=ic(l?this.me.h.s2.k:'lock');$('#bD .i').innerHTML=ic('roll');$('#bB').hidden=s.mode!=='lane';$('#gl0').hidden=s.mode!=='lane';$('#shp').hidden=true;$('#ev').className='';document.body.classList.remove('dead')},
giftG(){return giftG()},
look(k){const u=this.R.mc&&this.R.mc.uniforms.dd;if(u)u.value=k},
// 스킨마다 다른 효과: 빛 색, 속성, 짐승이 모두 그 스킨 것이다
skc(u,c){const s=this.hs[u.id].sd;return s?s.l:c},
skFx(u,e){const s=this.hs[u.id].sd,F=this.fx;if(!s)return;const c=[s.l,s.c[1],s.m[1]],x=u.x+Math.cos(u.ang)*1.1,y=u.y+Math.sin(u.ang)*1.1,rich=s.g>=420;if(e==='a'){F.p('chip',rich?6:4,x,.7,y,{c,up:4,s:3,r:.9,l:.5});if(s.g>=280)F.p('glow',rich?6:3,x,.6,y,{c,r:.6,s:2.4,up:2.2,g:-1,l:.4,w:.9});if(s.g>=650&&Math.random()<.34)F.el(s.el,x,y,.45)}
 else{const sw=s.u==='swarm'||s.u==='bats',bird=s.u==='phoenix'||s.u==='eagle',run=['wolf','fox','tiger','lion','stag','bull'].includes(s.u),m=F.mesh(creature(s),0,1),a=u.ang,X=u.x,Y=u.y,K=s.g>=420?1:.85;m.scale.setScalar(K);F.rune(X,Y,2.2,s.l,1,u);F.ring(X,Y,2.3,s.l,.5,.1);F.add(m,1.15,(o,q)=>{const d=-1.6+q*(run?9:8),w=run?0:Math.sin(q*9)*.6,h=run?1.05+Math.abs(Math.sin(q*13))*.6:bird?1.8+Math.sin(q*PI)*1.2:s.u==='skull'?1.7+q:1.5+Math.sin(q*PI)*1.4;o.position.set(X+Math.cos(a)*d-Math.sin(a)*w,h,Y+Math.sin(a)*d+Math.cos(a)*w);o.rotation.order='YXZ';o.rotation.set(run?Math.cos(q*13)*.22:0,PI/2-a-(run?0:Math.cos(q*9)*.35),sw?q*3:bird?Math.sin(q*16)*.3:Math.sin(q*9)*.2);o.scale.setScalar(K*Math.min(1,q*7,(1-q)*7+.01));if(Math.random()<.6)F.p('glow',2,o.position.x,o.position.y-.3,o.position.z,{c,r:.8,s:1,up:1,g:-.5,l:.45,w:.6})});if(s.g>=420)F.el(s.el,X,Y,1.1)}},
killFx(k,u){const s=this.hs[k.id].sd,F=this.fx;if(!s)return;const c=[s.l,s.c[1],s.m[1]];F.el(s.el,u.x,u.y,s.g>=420?1.6:1.1);F.p('chip',s.g>=420?28:14,u.x,.8,u.y,{c,up:8,s:4,r:1.4,l:1,g:12});if(s.g>=650)for(let i=0;i<5;i++){const a=i/5*TAU-PI/2,b=(i+2)/5*TAU-PI/2;F.link(u.x+Math.cos(a)*1.8,u.y+Math.sin(a)*1.8,u.x+Math.cos(b)*1.8,u.y+Math.sin(b)*1.8,s.l)}if(s.g>=280)F.beam(u.x,u.y,.6,s.l,'#fff',.6)},
on3(e){const s=this.sim,F=this.fx,me=this.me,u=e.u!=null?s.u[e.u]:null,mine=u===me,x=e.x??(u?u.x:0),y=e.y??(u?u.y:0),nr=this.near(x,y),v=this.vol(x,y);switch(e.t){
 case'sw':if(nr&&u&&(e.i%2===0||e.k!=='arc'))this.skFx(u,'a');return 0;case'sh':if(nr&&u)this.skFx(u,'a');return 0;case'ult':if(nr&&u)this.skFx(u,'u');return 0;case'die':if(nr&&e.k>=0)this.killFx(s.u[e.k],u);return 0;
 case'roll':if(nr){const h=this.hs[e.u];h.rl=.24;h.ra=e.an;F.p('puff',7,x,.2,y,{c:'#f0e0c0',r:.5,s:2.4,up:1,g:0});play('lob',v*.7)}return 1;
 case'dfl':if(nr){F.ring(x,y,.9,'#ffffff',.22,.14);F.p('chip',9,x,.8,y,{c:['#fff','#ffe08a'],up:4,s:6,l:.4});play('guard',v);if(mine){this.hs0=Math.max(this.hs0,.06);F.sh=Math.max(F.sh,.25)}}return 1;
 case'gift':if(nr){F.beam(x,y,.7,'#ffd84a','#fff',.7);F.ring(x,y,1.3,'#ffd84a',.5)}this.w.cheer(1);if(mine)play('rdy');return 1;
 case'rev':if(nr){F.beam(x,y,.9,'#ff4a5a','#ffd84a',.7);F.rune(x,y,1.8,'#ff4a5a',.9,u);F.p('glow',12,x,.4,y,{c:['#ff4a5a','#ffd84a'],r:.5,s:2,up:6,g:-1,l:.8})}if(mine){play('win');this.fl={c:'#ffd84a',t:1}}return 1;
 case'alt':{const c=BLESS[e.k][1];if(nr){F.beam(x,y,1.1,c,'#fff',.9);F.ring(x,y,4.6,c,.7,.07);F.rune(x,y,2,c,1)}if(u.team===me.team)play('rdy',v)}return 1;
 case'evn':{const q=$('#ev');q.innerHTML=ic('e_'+e.k);q.className='on '+e.k;clearTimeout(this.evt);this.evt=setTimeout(()=>{q.className=''},3200);play('warn')}return 1;
 case'rx':if(nr){F.ring(x,y,2.1,e.c,.4,.12);F.p('glow',12,x,.7,y,{c:[e.c,'#fff'],r:.8,s:4,up:3,g:0,l:.5});for(const k of e.k.split('+'))F.el(k,x,y,.85);F.sh=Math.max(F.sh,.3*v);play('boom',v*.7)}return 1;
 case'rvv':if(nr){F.beam(x,y,.8,'#8affc0','#fff',.7);F.ring(x,y,1.6,'#8affc0',.5)}play('rdy',v);return 1;
 case'wall':if(nr){F.ring(x,y,1.2,'#fff',.25,.12);F.p('chip',10,x,.7,y,{c:['#c8a888','#fff'],up:5,s:5,r:1.3});F.sh=Math.max(F.sh,.35*v);play('brk',v)}return 1;
 case'phx':if(nr){F.el('fire',x,y,1.8);F.beam(x,y,1,'#ff8a2a','#fff0a0',.9);F.rune(x,y,2,'#ff8a2a',1.2,u);play('ult',v)}return 1;
 case'buy':if(mine){play('box');this.shopR()}return 1;case'au':if(e.v>=45){this.num(me.x,me.y+.3,'+'+e.v,'#ffd84a',.8);play('get',.7)}return 1}return 0},
tick3(rd){const s=this.sim,F=this.fx,me=this.me,T0=this.T;
 s.al.forEach((a,i)=>{const o=this.am[i],on=a.cd<=0,c=BLESS[a.k][1];if(o.k!==a.k+on){o.k=a.k+on;o.c.material.color.set(c);o.r.material.color.set(on?c:'#8a7a6a');o.c.visible=on}o.c.rotation.y+=rd*2;o.c.position.y=1.5+Math.sin(T0*2.4+i)*.1;o.r.scale.setScalar(a.p>0?1-.45*a.p:1);o.r.material.opacity=a.p>0?1:on?.55:.25;if(on&&this.near(a.x,a.y)&&Math.random()<rd*6)F.p('glow',1,a.x,1,a.y,{c,r:.35,s:.5,up:2.4,g:-1,l:.8,w:.6})});
 for(const g of s.gv){if(g.u.team!==me.team||g.u===me&&0)continue;let m=this.gm.get(g);if(!m){m=new T.Group();const a=new T.Mesh(new T.RingGeometry(.95,1.1,36).rotateX(-PI/2),F.mat('#8affc0',.8)),b=new T.Mesh(new T.CircleGeometry(1,36).rotateX(-PI/2),F.mat('#8affc0',.3)),c=new T.Mesh(new T.OctahedronGeometry(.2),F.mat('#d8ffe8',.95));c.scale.y=1.6;c.position.y=1;m.add(a,b,c);m.position.set(g.x,.07,g.y);this.S.add(m);this.gm.set(g,m)}m.children[1].scale.setScalar(Math.max(.01,g.p));m.children[2].rotation.y+=rd*3;m.children[2].position.y=1+Math.sin(T0*4)*.12}
 for(const [g,m] of this.gm)if(!s.gv.includes(g)){this.S.remove(m);this.gm.delete(g)}
 for(const u of s.u){const h=this.hs[u.id];if(!u.ok||!h.g.visible)continue;if(h.rl>0){h.rl-=rd;const a=(1-Math.max(0,h.rl)/.24)*TAU,c=Math.cos(h.ra),q=Math.sin(h.ra);h.g.rotation.order='YXZ';h.g.rotation.y=PI/2-h.ra;h.g.rotation.x=h.rl>0?a:0;if(h.rl>0){const k=.75,o=Math.sin(a)*k;h.g.position.y=k-Math.cos(a)*k;h.g.position.x-=c*o;h.g.position.z-=q*o}}
  const mv=hyp(u.vx,u.vy)>1,k=h.sd;if(u.bl&&Math.random()<rd*12)F.p(u.bl.k==='fire'?'glow':'chip',1,u.x,.3,u.y,{c:BLESS[u.bl.k][1],r:.5,s:.6,up:3.4,g:-1,l:.6,w:.9});if(k&&k.g>=280&&Math.random()<rd*(mv?k.g>=420?16:9:4)){if(k.g>=420&&Math.random()<.5){const q=h.tip(this._t||(this._t=new T.Vector3()));F.p('glow',1,q.x,q.y,q.z,{c:[k.l,k.c[1]],r:.4,s:.3,up:1.2,g:-1,l:.45,w:.15})}else F.p(mv?'chip':'glow',1,u.x,.2,u.y,{c:[k.l,k.m[1]],r:mv?.6:.26,s:.6,up:1.8,g:mv?3:-1,l:.6,w:.8})}
  const t=tierOf(u.hid);if(t>2&&!k&&Math.random()<rd*5){const q=h.tip(this._t||(this._t=new T.Vector3()));F.p('glow',1,q.x,q.y,q.z,{c:u.h.sg.c,r:.3,s:.2,up:.8,g:-.5,l:.5,w:.1})}}
 if(s.wnd)for(let i=0;i<3;i++)if(Math.random()<rd*40)F.p('puff',1,this.ct.x+(Math.random()-.5)*20,.5+Math.random(),this.ct.y+(Math.random()-.5)*12,{c:['#f0d8a8','#d8b880'],r:.35,s:.3,vx:s.wnd.x*8,vz:s.wnd.y*8,up:.4,g:0,l:.7});
 // 쓰러져 있는 동안 화면이 붉다
 const d=!me.ok&&!s.over?1:0;this.ddk+=(d-this.ddk)*Math.min(1,rd*(d?5:7));if(this.ddk<.01&&!d)this.ddk=0;this.look(this.ddk);if(this.dcl!==d){this.dcl=d;document.body.classList.toggle('dead',!!d)}},
hud3(){const s=this.sim,u=this.me,A=(q,cd,K)=>{const b=$(q);cd=Math.max(0,cd);if(cd>(this[K]||0))this[K]=cd;if(cd<=0)this[K]=0;b.style.setProperty('--p',this[K]?1-cd/this[K]:1);b.classList.toggle('rdy',cd<=0);this.txt(q+' u',cd>0?Math.ceil(cd):'')};if(u.hl>=3)A('#bZ',u.sk2,'zcd');else this.txt('#bZ u','3');A('#bD',u.rl,'rcd');if(s.mode==='lane'){this.txt('#gl0 b',Math.floor(u.g));const a=s.atBase(u);if(this.tc.ab!==a){this.tc.ab=a;$('#bB').classList.toggle('on',a);if(this.shop)this.shopR()}if(this.shop&&this.tc.gg!==Math.floor(u.g/25)){this.tc.gg=Math.floor(u.g/25);this.shopR()}}},
rollMe(){const u=this.me;if(this.net){if(u.rl>0||!u.ok)play('no');else this.net.act('r',this.ix||this.iy?Math.atan2(this.iy,this.ix):u.ang,1);return}if(u.ok&&!this.sim.roll(u,this.face())&&u.rl>0)play('no')},
shopT(v){if(this.sim.mode!=='lane')return;this.shop=v??!this.shop;$('#shp').hidden=!this.shop;play('ui');if(this.shop)this.shopR()},
shopR(){if(!this.shop)return;const u=this.me,s=this.sim,a=s.atBase(u),q=$('#shg');q.innerHTML=ITEMS.map(i=>{const h=u.it.includes(i.k);return `<button data-k="${i.k}" ${h||!a||u.g<i.p||u.it.length>5?'disabled':''} class="${h?'own':''}"><span class="si">${ic('i_'+i.k)}</span><p><b>${i.n}</b><span>${i.d}</span></p><em>${h?'있음':ic('coin')+i.p}</em></button>`}).join('');$('#shn').textContent=a?'':'본진에 있거나 쓰러져 있을 때 살 수 있습니다';$('#sho').innerHTML=Array.from({length:6},(_,i)=>{const k=u.it[i],t=k&&ITEMS.find(x=>x.k===k);return t?`<button data-s="${k}" title="${t.n}: 누르면 ${Math.round(t.p*.6)}에 되팝니다" aria-label="${t.n} 되팔기">${ic('i_'+k)}</button>`:'<i></i>'}).join('')}
};
