// 손가락 누르기: 브라우저의 click을 기다리지 않고, 손을 떼는 순간 바로 누른다.
// 조금 미끄러지거나, 다른 손가락이 이미 화면에 있거나, 작은 단추를 살짝 빗나가도 눌린다
const P=new Map(),D=document,NAT='.tF,#svc,[data-a=copy],[data-k=copy]',FAR=18;let last={t:-1e9,x:0,y:0};
const gap=(r,x,y)=>Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom));
// 닫기, 뒤로, 설정, 멈춤처럼 작은 단추만 가까이 눌러도 붙여 준다
function near(x,y,d=FAR){let b=null,bd=d;for(const q of D.querySelectorAll('.tb,.ar')){if(q.disabled||!q.offsetWidth)continue;const r=q.getBoundingClientRect(),g=gap(r,x,y);if(g>=bd)continue;const t=D.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(!t||!q.contains(t))continue;b=q;bd=g}return b}
const off=p=>{if(p&&p.b)p.b.classList.remove('prs')};
export function taps(){
 D.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.button>0)return;const t=e.target;if(!t.closest)return;let b=t.closest('button');if(!b){if(t.closest('input,textarea,a,label'))return;b=near(e.clientX,e.clientY);if(!b)return;e.stopPropagation()}if(b.disabled||b.matches('.ab')||b.matches(NAT)&&t.closest('button')===b)return;b.classList.add('prs');off(P.get(e.pointerId));P.set(e.pointerId,{b,x:e.clientX,y:e.clientY})},true);
 D.addEventListener('pointerup',e=>{const p=P.get(e.pointerId);if(!p)return;P.delete(e.pointerId);off(p);const b=p.b;if(!b.isConnected||b.disabled||!b.offsetWidth)return;if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>26&&gap(b.getBoundingClientRect(),e.clientX,e.clientY)>14)return;last={t:performance.now(),x:e.clientX,y:e.clientY};b.click()},true);
 D.addEventListener('pointercancel',e=>{off(P.get(e.pointerId));P.delete(e.pointerId)},true);
 // 브라우저가 뒤늦게 보내는 click은 같은 누름이므로 버린다
 D.addEventListener('click',e=>{if(e.isTrusted&&e.detail!==0&&performance.now()-last.t<700&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<40){e.stopImmediatePropagation();e.preventDefault()}},true);
 addEventListener('blur',()=>{for(const p of P.values())off(p);P.clear()})}
// 휴대폰의 뒤로 가기: 앱이 꺼지는 대신 열린 창을 닫거나, 첫 화면으로 가거나, 경기를 멈춘다
export function back7(f){if(window.top!==window.self)return;let on=0;const arm=()=>{if(!on){on=1;try{history.pushState({b:1},'')}catch(_){}}};addEventListener('pointerup',()=>{if(!on)arm()});addEventListener('popstate',()=>{on=0;if(f())arm()})}
