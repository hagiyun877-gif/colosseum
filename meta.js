// 등급, 레벨, 스킨, 모으는 것들
export const TIER=[{n:'일반',c:'#7f97a6',k:1},{n:'희귀',c:'#2f94e8',k:1.1},{n:'영웅',c:'#a14af0',k:1.2},{n:'전설',c:'#f2a012',k:1.35},{n:'신화',c:'#f0356a',k:1.5}];
const T=['gladius0 sica0 trident2 spear1 great2 axe0 hammer0 flail0 cestus0 pilum0 scythe2 daxe1 bow1 dual2','gladius1 sica2 trident1 spear0 great1 axe2 flail2 cestus2 daxe0 pilum1 bow2 whip2 scissor3 pilum3 mason0','gladius2 sica1 dual0 hammer2 scythe1 flail1 cestus1 scissor2 pilum2 daxe2 whip4 net0 drum0','trident0 spear2 great0 axe1 hammer1 whip1 scissor0 bow0 spear3 whip5 fan0 car0 ignis sogen maxim argos','dual1 scythe0 whip0 scissor1 whip3 judge0 raijin loki ian'].map(s=>s.split(' '));
export const tierOf=id=>Math.max(0,T.findIndex(a=>a.includes(id)));
export const MAXL=10,COST=[20,30,40,55,70,90,110,135,160],COST0=[50,80,120,175,245,330,430,550,690];
export const costOf=(id,l)=>l>=MAXL?0:Math.round(COST[l-1]*TIER[tierOf(id)].k/5)*5;
export const hpK=l=>1+.04*(l-1),dmK=l=>1+.03*(l-1);
export const UNLOCK={3:['두 번째 기술','새 기술 칸이 열립니다'],5:['특성','여덟 가지 중 하나를 골라 답니다'],7:['기술 강화','기술이 15% 강해지고 18% 빨리 돌아옵니다'],9:['필살기 강화','필살기가 20% 강해지고 조금 찬 채 시작합니다'],10:['완전 각성','처음부터 각성한 모습으로 싸웁니다']};
export const PERK={vamp:['피의 갈증','준 피해의 6% 회복'],swift:['가벼운 발','이동 +6%'],tough:['단단한 몸','받는 피해 -8%'],hunt:['사냥꾼','쓰러뜨리면 공격이 모두 참'],focus:['집중','기술 대기시간 -15%'],charge:['신앙심','필살기가 15% 빨리 참'],calm:['깊은 숨','싸움을 멈추면 1초 빨리 회복'],ambush:['매복','부쉬에서 나온 첫 공격 +35%']};
export const dayN=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
// 오늘의 할인: 날짜마다 스킨 여덟 벌이 30% 싸다
export function daily(L0,day=dayN()){let s=day*7919+13;const r=()=>(s=(s*16807+11)%2147483647)/2147483647,L=[...L0],o=[];for(let i=0;i<8;i++)o.push(L.splice(Math.floor(r()*L.length),1)[0]);return o}

// ── 스킨 값: 적힌 값보다 조금 싸게 판다
export const skinG=g=>Math.round(g*.75/10)*10;
// ── 랭킹: 점수 100점마다 한 칸, 세 칸마다 한 등급
export const RANKS=[['브론즈','#c87f4a','#7a4220'],['실버','#c8d4e2','#6a7a92'],['골드','#ffd03a','#b0720a'],['플래티넘','#5ae0c8','#147a72'],['다이아','#6ab4ff','#2448c8'],['마스터','#d87aff','#6a1ab8'],['챔피언','#ff5a6a','#9a1030']];
export const rankOf=p=>{const d=Math.min(18,Math.floor(p/100)),t=Math.floor(d/3);return {t,d,sub:t>=6?0:3-d%3,n:RANKS[t][0]+(t>=6?'':' '+(3-d%3)),v:t>=6?1:(p%100)/100,next:t>=6?0:100-p%100}};
// 높은 등급일수록 질 때 더 많이 잃는다
export const rankD=(d,t)=>d>=0?d:Math.round(d*[0,.5,.8,1,1.15,1.3,1.4][t]);
export const RKG=[[0,0],[300,20],[400,30],[500,45],[700,60],[900,80],[1200,120]];
// ── 패스: 달마다 새로 열리고 30칸. 메가 패스는 보석 500개
export const PASSX=120,PASSN=30,MEGA=500;
export const PASS=Array.from({length:PASSN},(_,i)=>{const n=i+1;return [n%5===0?{g:n%10===0?20:12}:n%5===3?{g:6}:{c:60+Math.floor(n/5)*25},n%10===0?{s:1}:n%2?{c:180+n*6}:{g:n%5===2?24:14}]});
export const seasonN=(d=new Date())=>d.getFullYear()*12+d.getMonth();
export const SEASON=['눈보라의 달','늑대의 달','새싹의 달','바람의 달','꽃불의 달','바다의 달','천둥의 달','태양의 달','추수의 달','유령의 달','안개의 달','별빛의 달'];
// ── 임무: 날마다 셋, 주마다 셋
const DQ=[['play',3,'경기 3번 하기'],['win',1,'한 번 이기기'],['win',2,'두 번 이기기'],['kill',8,'상대 8명 쓰러뜨리기'],['dmg',30000,'피해 30,000 주기'],['ult',4,'필살기 4번 쓰기'],['heal',3000,'체력 3,000 회복하기'],['top',1,'생존전에서 4위 안에 들기'],['kinds',2,'서로 다른 모드 2가지 하기'],['heroes',2,'서로 다른 영웅 2명으로 하기']];
const WQ=[['play',15,'경기 15번 하기'],['win',8,'여덟 번 이기기'],['kill',50,'상대 50명 쓰러뜨리기'],['dmg',200000,'피해 200,000 주기'],['ult',25,'필살기 25번 쓰기'],['top',5,'생존전에서 4위 안에 5번 들기'],['heroes',5,'서로 다른 영웅 5명으로 하기']];
const pick3=(L,seed)=>{let s=(seed*7919+101)%2147483647;const r=()=>(s=(s*16807+11)%2147483647)/2147483647,A=L.map((q,i)=>i),o=[];for(let i=0;i<9;i++)r();while(o.length<3){const i=A.splice(Math.floor(r()*A.length),1)[0];if(!o.some(j=>L[j][0]===L[i][0]))o.push(i)}return o};
export const weekN=()=>Math.floor((dayN()+3)/7);
export const quests=()=>[...pick3(DQ,dayN()).map(i=>({k:DQ[i][0],n:DQ[i][1],t:DQ[i][2],x:100,d:1})),...pick3(WQ,weekN()+5000).map(i=>({k:WQ[i][0],n:WQ[i][1],t:WQ[i][2],x:320}))];
