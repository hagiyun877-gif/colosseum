// 등급, 레벨, 스킨, 모으는 것들
export const TIER=[{n:'일반',c:'#7f97a6',k:1},{n:'희귀',c:'#2f94e8',k:1.1},{n:'영웅',c:'#a14af0',k:1.2},{n:'전설',c:'#f2a012',k:1.35},{n:'신화',c:'#f0356a',k:1.5}];
const T=['gladius0 sica0 trident2 spear1 great2 axe0 hammer0 flail0 cestus0 pilum0 scythe2 daxe1 bow1 dual2','gladius1 sica2 trident1 spear0 great1 axe2 flail2 cestus2 daxe0 pilum1 bow2 whip2 scissor3 pilum3 mason0','gladius2 sica1 dual0 hammer2 scythe1 flail1 cestus1 scissor2 pilum2 daxe2 whip4 net0 drum0','trident0 spear2 great0 axe1 hammer1 whip1 scissor0 bow0 spear3 whip5 fan0 car0 ignis sogen maxim','dual1 scythe0 whip0 scissor1 whip3 judge0 raijin'].map(s=>s.split(' '));
export const tierOf=id=>Math.max(0,T.findIndex(a=>a.includes(id)));
export const MAXL=10,COST=[60,100,160,240,340,460,600,760,950];
export const costOf=(id,l)=>l>=MAXL?0:Math.round(COST[l-1]*TIER[tierOf(id)].k/10)*10;
export const hpK=l=>1+.04*(l-1),dmK=l=>1+.03*(l-1);
export const UNLOCK={3:['두 번째 기술','새 기술 칸이 열립니다'],5:['특성','여덟 가지 중 하나를 골라 답니다'],7:['기술 강화','기술이 15% 강해지고 18% 빨리 돌아옵니다'],9:['필살기 강화','필살기가 20% 강해지고 조금 찬 채 시작합니다'],10:['완전 각성','처음부터 각성한 모습으로 싸웁니다']};
export const PERK={vamp:['피의 갈증','준 피해의 6% 회복'],swift:['가벼운 발','이동 +6%'],tough:['단단한 몸','받는 피해 -8%'],hunt:['사냥꾼','쓰러뜨리면 공격이 모두 참'],focus:['집중','기술 대기시간 -15%'],charge:['신앙심','필살기가 15% 빨리 참'],calm:['깊은 숨','싸움을 멈추면 1초 빨리 회복'],ambush:['매복','부쉬에서 나온 첫 공격 +35%']};
export const dayN=()=>{const d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)};
// 오늘의 할인: 날짜마다 스킨 여덟 벌이 30% 싸다
export function daily(L0,day=dayN()){let s=day*7919+13;const r=()=>(s=(s*16807+11)%2147483647)/2147483647,L=[...L0],o=[];for(let i=0;i<8;i++)o.push(L.splice(Math.floor(r()*L.length),1)[0]);return o}
