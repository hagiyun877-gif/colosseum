// 불러낸 병사와 분신의 머리. 주인이 노리는 적을 함께 치고, 둘러싸고, 위험한 바닥을 피하고, 벽을 돌아간다
import {hyp,clamp,angD} from './sim.js';
import {DM as Math} from './dm.js';
const TAU=Math.PI*2;
export const PETS={
petG(m){const O=m.own,L=this.mb.filter(q=>q.ok&&q.own===O&&!q.D.fix);return [L.indexOf(m),L.length,L]},
// 벽 없이 곧장 갈 수 있는가
petC(x0,y0,x1,y1){const d=hyp(x1-x0,y1-y0),n=Math.ceil(d*3);for(let i=1;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(this.solid(x+.22,y+.22)||this.solid(x-.22,y-.22))return false}return true},
petW(m,gx,gy,dt,k=1){gx=clamp(gx,.6,this.W-.6);gy=clamp(gy,.6,this.HH-.6);let far=hyp(gx-m.x,gy-m.y);if(far<.12)return;
 if(!this.petC(m.x,m.y,gx,gy)){m.pt8=(m.pt8||0)-dt;if(!m.pp||m.pt8<=0||hyp(m.pp[0]-m.x,m.pp[1]-m.y)<.3){m.pp=this.path(m,gx,gy);m.pt8=.35+this.r()*.15}if(m.pp){gx=m.pp[0];gy=m.pp[1]}}else m.pp=null;
 const d=hyp(gx-m.x,gy-m.y)||1;let nx=(gx-m.x)/d,ny=(gy-m.y)/d;for(const o of this.mb)if(o!==m&&o.ok){const ex=m.x-o.x,ey=m.y-o.y,e=hyp(ex,ey),R=m.r+o.r+(o.D.fix?.15:.06);if(e<R&&e>.001){const w=o.D.fix?1.6:.75;nx+=ex/e*w;ny+=ey/e*w;if(o.D.fix){nx-=ey/e*.9;ny+=ex/e*.9}}}
 const l=hyp(nx,ny)||1,v=Math.min(1,far*3+.25)*m.D.v*k*(m.st.slow>0?.58:1);m.vx=nx/l*v;m.vy=ny/l*v;const r=m.r;m.r=Math.min(r,.42);if(this.move(m,m.vx*dt,m.vy*dt))m.pt8=0;m.r=r},
pet8(m,dt){const O=m.own,D=m.D,T=this.t;let [i,n,L]=this.petG(m);const od=hyp(O.x-m.x,O.y-m.y);
 // 1. 누구를 칠까: 주인이 때린 적, 주인을 때린 적, 거의 쓰러진 적이 먼저다
 m.rt=(m.rt||0)-dt;if(m.rt<=0||m.tg&&!m.tg.ok){m.rt=.22+this.r()*.08;const lurk=this.inB(O)&&O.ct>1.6,R=lurk?4:Math.max(D.ag,8);let b=null,bs=-1e9;const see=t=>{const d=hyp(t.x-m.x,t.y-m.y)-t.r,q=hyp(t.x-O.x,t.y-O.y);if(d>R&&q>R||q>10.5)return;let s=-d-q*.35+(1-t.hp/t.m)*2.6+(t===m.tg?.9:0);if(O.vt===t&&T-O.vtT<3)s+=3.4;if(O.last===t&&O.hitT<2.5)s+=2.4;if(t.hp<m.d*2.2)s+=2;if(t.mob)s-=t.D.fix?4.5:1.8;s-=L.filter(z=>z!==m&&z.tg===t).length*(t.mob?.9:.22);if(s>bs){bs=s;b=t}};
  for(const u of this.u)if(u.ok&&u.team!==m.team&&!(u.inv>0)&&!u.fly&&this.vis(m.team,u))see(u);for(const t of this.mb)if(t.ok&&t.team!==m.team&&t.team!==2&&!this.shut(t))see(t);m.tg=b}
 const t=m.tg;
 // 2. 터질 바닥과 폭풍은 피한다
 let ax=0,ay=0;for(const z of [...this.tl2,...this.zn])if(z.team!==m.team&&z.r&&(z.T-z.t)<1.1){const dx=m.x-z.x,dy=m.y-z.y,d=hyp(dx,dy);if(d<z.r+.35){const q=d||1;ax+=d>.05?dx/q:.7;ay+=d>.05?dy/q:.7}}
 if(this.mode==='solo'){const c=this.W/2,q=this.safe-.8;if(Math.abs(m.x-c)>q)ax+=m.x>c?-1:1;if(Math.abs(m.y-c)>q)ay+=m.y>c?-1:1}
 if(t){const dx=t.x-m.x,dy=t.y-m.y,d=hyp(dx,dy)-t.r;m.ang+=angD(m.ang,Math.atan2(dy,dx))*Math.min(1,dt*11);
  if(d<=D.rg&&m.cdn<=0&&(!D.sh||this.los(m.x,m.y,t.x,t.y))){m.cdn=D.cd*(.94+this.r()*.12);this.e({t:'ma',id:m.id,x:m.x,y:m.y});const d0=m.d*(t.D&&t.D.fix?D.siege||1:1);if(D.sh)this.bolt(m,t,d0,8.5,D.sh===3?'venom':D.sh===4?'shard':'arrow');else this.q.push({t:.16,f:()=>{if(m.ok&&t.ok&&hyp(t.x-m.x,t.y-m.y)-t.r<D.rg+.6)this.strike(m,t,d0,{src:'m'})}})}
  if(ax||ay)return this.petW(m,m.x+ax*2,m.y+ay*2,dt,1.25);
  if(D.sh){ // 쏘는 병사: 너무 가까우면 물러나고, 알맞은 거리에서는 옆으로 돈다
   const s=(i%2?1:-1)*(Math.floor(T*.55+i*.37)%2?1:-1),a=Math.atan2(-dy,-dx),w=D.rg*.78,hero=!t.mob;if(d<D.rg*.42&&hero)return this.petW(m,m.x+Math.cos(a)*2,m.y+Math.sin(a)*2,dt,1.1);if(d>D.rg*.94||!this.los(m.x,m.y,t.x,t.y))return this.petW(m,t.x,t.y,dt,1.15);const p=a+s*.5;return hero?this.petW(m,t.x+Math.cos(p)*w,t.y+Math.sin(p)*w,dt,.7):0}
  // 붙는 병사: 움직일 곳을 앞질러 가서 빙 둘러싼다
  const G=L.filter(z=>z.tg===t&&!z.D.sh),k=G.indexOf(m),base=Math.atan2(O.y-t.y,O.x-t.x),sl=base+(G.length>1?(k-(G.length-1)/2)*Math.min(1.25,TAU/G.length):0),ld=Math.min(.45,d*.12),rr=t.r+m.r+Math.min(D.rg*.45,.5);
  if(d<=D.rg*.72&&m.cdn>.12&&G.length<2)return;return this.petW(m,t.x+(t.vx||0)*ld+Math.cos(sl)*rr,t.y+(t.vy||0)*ld+Math.sin(sl)*rr,dt,d>2?1.18:1)}
 if(ax||ay)return this.petW(m,m.x+ax*2,m.y+ay*2,dt,1.25);
 // 3. 싸울 적이 없으면 주인 곁. 숨어 있으면 바싹 붙고, 아니면 앞을 막아선다
 const lurk=this.inB(O),R=lurk?.75:D.sh?1.35:1.65,f=D.sh?O.ang+Math.PI:O.ang,a=f+(i-(n-1)/2)*Math.min(.8,2.6/Math.max(1,n)),gx=O.x+Math.cos(a)*R,gy=O.y+Math.sin(a)*R;if(hyp(gx-m.x,gy-m.y)<.35){m.ang+=angD(m.ang,O.ang)*Math.min(1,dt*6);return}
 this.petW(m,gx,gy,dt,od>5?1.75:od>2.6?1.35:1.05);if(hyp(m.vx,m.vy)>.2)m.ang+=angD(m.ang,Math.atan2(m.vy,m.vx))*Math.min(1,dt*9)}};
