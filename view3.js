// 새 영웅 여섯과 빙결의 화면: 그물, 돌벽, 박자 고리, 이어진 끈, 분신, 불타는 전차, 저울 표식
import * as T from './three.js';
import {Hero,PB,sq,sp,cy,tor,ext,M as MX} from './models.js';
import {FX} from './fx.js';
import {play} from './audio.js';
const PI=Math.PI,TAU=PI*2,hyp=Math.hypot,GE={},g1=(k,f)=>GE[k]||(GE[k]=(()=>{const b=new PB();f(b);return b.build()})());
const netT=(()=>{let t;return ()=>t||(t=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.arc(128,128,122,0,7);x.clip();for(let i=-256;i<512;i+=32){x.beginPath();x.moveTo(i,0);x.lineTo(i+256,256);x.moveTo(i+256,0);x.lineTo(i,256);x.stroke()}x.lineWidth=14;x.beginPath();x.arc(128,128,121,0,7);x.stroke();const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;return q})())})();
const netM=(c,o)=>new T.MeshBasicMaterial({map:netT(),color:c,transparent:true,opacity:o,depthWrite:false,side:T.DoubleSide}),DG=new T.SphereGeometry(1,14,6,0,TAU,0,PI/2),IG=new T.OctahedronGeometry(.5);
// 던지는 것 셋을 더한다
const P0=FX.prototype.proj;FX.prototype.proj=function(p){const k=p.k;if(k!=='net'&&k!=='rock'&&k!=='shard')return P0.call(this,p);const g=new T.Group();if(k==='net'){const m=new T.Mesh(new T.CircleGeometry(.62,18),netM('#e8fbff',.95));m.rotation.x=-PI/2+.35;g.add(m);const b=this.mesh(g1('nb',b=>{for(let i=0;i<6;i++)b.add(sp(.07,7),'#8a98a8',MX(Math.sin(i*PI/3)*.6,0,Math.cos(i*PI/3)*.6),undefined,1)}),0,1);g.add(b);g.userData.ro=0;g.userData.ry=b}else if(k==='rock'){const m=this.mesh(g1('rk',b=>{b.add(new T.DodecahedronGeometry(.24,0),'#a89c8a',null,undefined,0);b.add(new T.DodecahedronGeometry(.13,0),'#8a7e6e',MX(.16,.06,-.1),undefined,0)}),0,1);g.add(m);g.userData.ro=14}else{const q=new T.Group(),m=this.mesh(g1('sd',b=>b.add(ext('M0 -.13L.5 0L0 .13L-.12 0Z',.05,.015),'#e8f0ff',MX(0,0,0,-PI/2,0,-PI/2),undefined,1)),0,1);q.add(m);const l=this.mesh(IG,'#d8b0ff');l.material.opacity=.45;l.scale.set(.4,.4,1);q.add(l);g.add(q)}return g};
const wallG=()=>g1('mw',b=>{b.add(sq(1,.5,.96,.2,12),'#b0a490',MX(0,.25,0));b.add(sq(.52,.44,.9,.2,11),'#c8bca6',MX(-.24,.72,0));b.add(sq(.5,.42,.9,.2,11),'#a89c88',MX(.25,.71,0));b.add(sq(.94,.16,.92,.3,10),'#d8ccb4',MX(0,1,0));for(const [x,y] of [[-.2,.3],[.28,.26],[0,.8]])b.add(sq(.14,.04,.03,.4,6),'#7a7060',MX(x,y,.49,0,0,x))});
export const VIEW3={
netMat(){return netM('#e8fbff',.85)},
v3(){this.wm3=new Map();this.cm=new Map();this.nm=new Map();this.im3=new Map();this.lm3=[];this.bt3=null},
on4(e){const s=this.sim,F=this.fx,me=this.me,u=e.u!=null?s.u[e.u]:null,mine=u===me,x=e.x??(u?u.x:0),y=e.y??(u?u.y:0),nr=this.near(x,y),v=this.vol(x,y);switch(e.t){
 case'ring':if(e.fx==='net'&&nr){const m=new T.Mesh(DG,netM(e.c||'#6ae0e8',.9));m.position.set(x,.05,y);m.renderOrder=6;F.add(m,1.1,(o,q)=>{const k=Math.min(1,q*4);o.scale.set(e.r*(1-.55*q)*k,1.5*(1-q*.8)+.05,e.r*(1-.55*q)*k);o.material.opacity=.95*(1-q*q)});F.ring(x,y,e.r,'#6ae0e8',.45,.08);play('sk',v);if(mine)F.sh=Math.max(F.sh,.35);return 1}return 0;
 case'net':if(nr){F.ring(x,y,.9,'#e8fbff',.3);play('hit',v*.6)}return 1;
 case'frz':if(nr){F.ring(x,y,1.5,'#9fe8ff',.4);F.p('chip',14,x,.9,y,{c:['#dff8ff','#8adcff'],up:5,s:3,r:1.1});F.sh=Math.max(F.sh,.25*v);play('brk',v)}return 1;
 case'wl':{const m=this.solo(wallG(),x,y);m.userData.t=0;this.wm3.set(e.id,m);if(nr){F.p('puff',4,x,.2,y,{c:'#d8c8a8',r:.7,s:2,up:1,g:0});play('brk',v*.5)}return 1}
 case'wx':{const m=this.wm3.get(e.id);if(m){this.S.remove(m);this.wm3.delete(e.id);if(nr){F.p('chip',e.q?10:5,x,.6,y,{c:['#b0a490','#8a7e6c'],up:e.q?6:2.5,s:e.q?4.5:2,r:1.7,g:13});F.p('puff',2,x,.3,y,{c:'#d8c8a8',r:.8,s:1.5,up:1,g:0});if(e.q)play('brk',v)}}return 1}
 case'beat':if(nr){F.ring(x,y,e.r,e.on?'#ffd84a':'#ffb04a',.38,e.on?.2:.1);if(e.on){F.ring(x,y,e.r*.7,'#ffffff',.3,.08);F.p('glow',8,x,.5,y,{c:['#ffd84a','#ff8a3a'],r:.6,s:5,up:2,g:0,l:.4})}this.hs[e.u].swing('slam',0,.3);if(mine){this.bt3={t:0};F.sh=Math.max(F.sh,e.on?.3:.12);if(e.on)play('rdy')}play('boom',v*(e.on?.75:.45))}return 1;
 case'lnk':if(nr){for(const q of [u,s.u[e.v]]){F.ring(q.x,q.y,1.2,'#ffd08a',.5);F.beam(q.x,q.y,.3,'#ffd08a','#fff',.4)}play('rdy',v)}return 1;
 case'sav':if(nr){F.beam(x,y,.7,'#ffe08a','#fff',.7);F.rune(x,y,1.3,'#ffd84a',1,u)}return 1;
 case'cln':if(nr){F.p('puff',9,x,.7,y,{c:['#d8b0ff','#8a6ac0'],r:.8,s:2,up:2,g:0,l:.6});F.ring(x,y,1.1,'#d8b0ff',.35)}return 1;
 case'md':if(e.k==='clone'){const c=this.cm.get(e.id);if(c){this.S.remove(c.g,c.rg);c.dispose();this.cm.delete(e.id)}if(nr){F.p('chip',16,x,.8,y,{c:['#f4f8ff','#d8b0ff'],up:5,s:4,r:1.3});play('brk',v*.6)}return 1}return 0;
 case'ma':{const c=this.cm.get(e.id);if(c){c.swing('arc',Math.random()*2|0,.28);return 1}return 0}
 case'hit':if(e.mb){const c=this.cm.get(e.mb);if(c)c.hit()}return 0;
 case'mrk':if(nr){F.rune(x,y,1.4,'#ffe9a0',.9);F.beam(x,y,.4,'#ffe9a0','#fff',.5);play('guard',v)}return 1;
 case'ltd':if(nr){F.ring(x,y,1.3,e.l?'#ffe9a0':'#9a7aff',.35);play('ui')}return 1;
 case'evn2':{const q=s.u[e.v];if(nr){F.link(x,y,q.x,q.y,'#ffe9a0');for(const a of [u,q]){F.beam(a.x,a.y,.9,a===u?'#ffe9a0':'#9a7aff','#fff',.9);F.rune(a.x,a.y,1.8,'#ffe9a0',1.1,a)}F.sh=Math.max(F.sh,.4);play('ult',v)}return 1}}return 0},
// 벽은 솟아오르고, 얼음과 그물은 몸을 감싼다
tick4(rd,dt){const s=this.sim,F=this.fx,me=this.me;for(const [id,m] of this.wm3){m.userData.t+=dt;const w=s.wl.find(w=>w.id===id),q=Math.min(1,m.userData.t*6);m.scale.y=q*(w&&w.t<.6?.94+.06*Math.sin(this.T*40):1)||.01;m.visible=this.near(m.position.x,m.position.z)}
 const wrap=(t,k,x,y,r)=>{const key=k+(t.mob?t.id:'u'+t.id);let m=this.im3.get(key);if(!m){m=k==='n'?new T.Mesh(DG,netM('#e8fbff',.9)):F.mesh(IG,'#a8ecff');if(k==='i'){m.material.opacity=.62}m.renderOrder=7;this.S.add(m);this.im3.set(key,m)}m.userData.on=this.T;if(k==='n'){m.position.set(x,.03,y);m.scale.set(r*1.7,1.5*r/.36,r*1.7)}else{m.position.set(x,.85*r/.36,y);m.scale.set(1.5*r/.36,2.1*r/.36,1.5*r/.36);m.rotation.y=.4}};
 for(const L of [s.u,s.mb])for(const u of L)if(u.ok&&this.near(u.x,u.y)&&(u.mob||this.hs[u.id].g.visible)){if(u.st.net>0)wrap(u,'n',u.x,u.y,Math.min(1,u.r));if(u.st.ice>0)wrap(u,'i',u.x,u.y,Math.min(1.1,u.r))}for(const [k,m] of this.im3)if(m.userData.on!==this.T){this.S.remove(m);m.material.dispose();this.im3.delete(k)}
 for(const u of s.u){const h=this.hs[u.id];if(!u.ok||!h.g.visible)continue;if(u.st.car>0){if(Math.random()<rd*40)F.p('glow',2,u.x-Math.cos(u.ang)*.5,.35,u.y-Math.sin(u.ang)*.5,{c:['#ff6a1a','#ffc04a'],r:.95,s:1.4,up:3,g:-1,l:.5,w:.9})}else if(u.hid==='car0'&&u.mo>.35&&Math.random()<rd*14*u.mo)F.p('puff',1,u.x-Math.cos(u.ang)*.5,.15,u.y-Math.sin(u.ang)*.5,{c:'#e8d0a0',r:.5,s:.7,up:1,g:0,l:.5,w:.5});if(u.st.save>0&&Math.random()<rd*12)F.p('glow',1,u.x,.2,u.y,{c:'#ffe08a',r:.4,s:.4,up:3.4,g:-1,l:.7,w:.9});
  // 이어진 끈
  if(u.lk&&u.lk.o.id>u.id){const o=u.lk.o;let m=u.lkM;if(!m){m=u.lkM=new T.Mesh(new T.CylinderGeometry(.045,.045,1,6).rotateX(PI/2).translate(0,0,.5),F.mat('#ffd08a',.85));m.renderOrder=6;this.S.add(m)}m.visible=true;m.position.set(u.x,.75,u.y);m.scale.set(1+.3*Math.sin(this.T*9),1,hyp(o.x-u.x,o.y-u.y));m.rotation.y=PI/2-Math.atan2(o.y-u.y,o.x-u.x)}else if(u.lkM)u.lkM.visible=false}for(const u of s.u)if(!u.ok&&u.lkM)u.lkM.visible=false;
 // 분신은 주인과 똑같이 그린다
 for(const m of s.mb)if(m.mob==='clone'){let h=this.cm.get(m.id);const H0=this.hs[m.own.id];if(!h){h=new Hero(m.own.h,{skin:H0.skin});h.rg=new T.Mesh(H0.rg.geometry,H0.rg.material);h.g.rotation.y=PI/2-m.ang;this.S.add(h.g,h.rg);this.cm.set(m.id,h)}const v=this.near(m.x,m.y);h.g.visible=h.rg.visible=v;if(!v)continue;h.g.position.set(m.x,0,m.y);h.rg.position.set(m.x,.05,m.y);let d=(PI/2-m.ang-h.g.rotation.y)%TAU;if(d>PI)d-=TAU;if(d<-PI)d+=TAU;h.g.rotation.y+=d*Math.min(1,rd*14);h.pose(dt,hyp(m.vx,m.vy),{stun:m.st.stun>0});if(m.team===me.team)h.setOp(.72)}
 // 박자 고리: 줄어드는 고리가 금빛 고리와 겹칠 때 치면 된다
 if(me.hid==='drum0'){if(!this.br3){const R=(c,o)=>{const m=new T.Mesh(new T.RingGeometry(.9,1,44).rotateX(-PI/2),F.mat(c,o));m.renderOrder=5;m.position.y=.07;this.S.add(m);return m};this.br3=[R('#ffd84a',.9),R('#ffffff',.95)]}const g=s.t-(me.btT??-9),on=me.ok&&g<1.05;for(const m of this.br3){m.visible=on;m.position.x=me.x;m.position.z=me.y}if(on){const k=Math.max(.05,1+(.75-g)*1.5),hit=g>.55&&g<.95;this.br3[0].scale.setScalar(hit?1.08:1);this.br3[0].material.opacity=hit?1:.45;this.br3[1].scale.setScalar(k)}}},
// 머리 위: 빙결 막대, 기세, 빛과 어둠, 표식
bars(u,X,y,w,sm){const x=this.x,me=u===this.me,B=(q,c,o)=>{x.fillStyle='#1c0a14';x.fillRect(X-w/2-1,y+o*sm,w+2,5.5);x.fillStyle=c;x.fillRect(X-w/2,y+o*sm+1,w*Math.min(1,q),3.5)};if(u.frz>0||u.st.ice>0)B(u.st.ice>0?1:u.frz/100,u.st.ice>0?'#ffffff':'#7fd8ff',-7.6-4.4);if(u.hid==='car0'&&me)B(u.mo||0,'#ffb04a',18.5)},
marks(u,k){const me=this.me;if(u.hid==='judge0')k.push((u.lt??true)?['☀','#ffe07a']:['☾','#b79aff']);if(me.mkT===u&&me.mkt>0||u.ok&&this.sim.u.some(a=>a.mkT===u&&a.mkt>0))k.push(['⚖','#ffe9a0']);if(u.st.save>0)k.push(['∞','#ffe08a']);if(u.hid==='drum0'&&me===u&&u.bst>1)k.push(['♪'+u.bst,'#ffd84a'])}
};
