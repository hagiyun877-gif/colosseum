// 영웅 54명: 이름, 무기, 기본 공격, 기술, 필살기. 한 명씩 따로 만들었다
import {HEROES,H} from './data.js';
// [시각, 동작, 값]. d 피해, r 거리나 반지름, a 부채꼴 각도, w 폭. 효과: slow 느림, stun 기절, kb 밀기, pull 당기기, bleed 지속 피해(dk 종류), ls 흡혈, ex 약한 적 추가, vul 약화
const K=(id,n,t,era,wn,a,s,u)=>{const h=H[id];h.n=n;h.t=t;h.era=era;h.wn=wn;h.a=a;Object.assign(h.s,s);Object.assign(h.u,u)};
const rep=(n,t0,dt,f)=>Array.from({length:n},(_,i)=>{const o=f(i);return [t0+i*dt,...o]}),B=(d,dk='burn')=>({bleed:d,dk}),T2=Math.PI*2;
// ── 칼과 방패
K('gladius0','바르크','성문을 지키는 대장','사자 언덕','방패검',
{an:'arc',re:1.5,tip:'방패로 밀치고 곧바로 찌른다',c:[[[.08,'arc',{r:1.9,a:1.6,d:480,kb:.5}],[.3,'line',{r:3.1,w:.36,d:820}]]]},
{n:'방패 돌진',d:'방패를 앞세워 달려 적을 밀어낸다',k:'thrust',r:3.6,cd:8,q:[[0,'buf',{k:'guard',T:.5}],[.05,'dash',{l:3.6,T:.28,d:700,kb:1.8,stun:.35}]]},
{n:'철벽 진군',d:'방패 벽 다섯이 나란히 앞으로 밀고 나간다',k:'proj',v:'holy',c:'#ffd36b',fin:'eagle',r:8,q:[[0,'buf',{k:'guard',T:1.6}],[.25,'shot',{n:5,par:.95,v:7.5,r:8,d:620,rad:.55,k:'shield',th:1,kb:2.2,brk:1}],[1.2,'fin',{x:5}]]});
K('gladius1','루시온','월계관의 검사','별빛 사원','황금 직검',
{an:'arc',re:1.25,tip:'왼쪽, 오른쪽, 찌르기가 이어진다',c:[[[.06,'arc',{r:2.5,a:1.8,d:980}]],[[.06,'arc',{r:2.5,a:1.8,d:980}]],[[.08,'line',{r:4.2,w:.4,d:1500}]]]},
{n:'황금 낙하',d:'뛰어올라 빛과 함께 내리꽂는다',k:'leap',v:'holy',r:4,cd:8.5,q:[[0,'leap',{l:4,T:.42,h:1.8,r:1.5,d:900}]]},
{n:'다섯 번의 승리',d:'가까운 적들 사이를 오가며 다섯 번 벤다',k:'multi',v:'holy',c:'#ffcf5a',fin:'slash',r:5,q:[[.15,'hunt',{n:5,R:5.5,dt:.17,d:640}],[1.1,'fin',{}]]});
K('gladius2','카자르','외눈의 상아 장수','모래 왕국','상아 곡검',
{an:'arc',re:1.65,tip:'베면 칼바람이 앞으로 날아간다',c:[[[.1,'arc',{r:2.4,a:2,d:760}],[.14,'shot',{v:11,r:5.2,d:480,rad:.4,k:'cres',th:1}]]]},
{n:'멧돼지 부르기',d:'전투 멧돼지가 6초 동안 함께 싸운다',k:'buff',r:5,cd:13,q:[[.1,'pet',{k:'boar',n:1,T:6,hp:.55,dk:.9}]]},
{n:'세 갈래 지진',d:'땅이 세 방향으로 갈라지며 솟는다',k:'quake',v:'sand',c:'#d8a860',fin:'crack',r:6.4,q:[...rep(7,.22,.06,i=>['fan',{n:3,sp:.45,x:1.1+i*.85,r:.85,d:1250,stun:.6,seen:1,fx:'qk'}]),[.7,'fin',{x:3.5}]]});
K('sica0','로그','사슬을 끊은 투사','붉은 만','낫칼',
{an:'arc',re:1.3,tip:'파고들며 베고, 등 뒤까지 되돌려 벤다',c:[[[0,'dash',{l:1.2,T:.14,soft:1}],[.08,'arc',{r:2.3,a:1.7,d:700}],[.24,'arc',{r:2.3,a:T2,d:620}]]]},
{n:'끊어진 사슬',d:'사슬을 던져 맞은 적을 눈앞까지 끌어온다',k:'pull',v:'venom',r:5.6,cd:9,q:[[.1,'shot',{v:16,r:5.6,d:620,rad:.4,k:'hook',grab:1}]]},
{n:'자유의 분노',d:'움직이며 난도질하고 준 피해의 반을 회복한다',k:'spin',v:'venom',c:'#9fe07a',r:2.7,mv:1,q:[...rep(9,.12,.2,i=>['arc',{r:2.7,a:2.6,off:(i%2?-.4:.4),d:330,ls:.5}]),[1.9,'fin',{f:'slash'}]]});
K('sica1','자히르','사막의 초승달','모래 왕국','초승달 칼',
{an:'arc',re:1.55,tip:'초승달 칼날이 날아갔다가 돌아온다',c:[[[.08,'shot',{v:10.5,r:4.8,d:640,rad:.5,k:'cres',ret:1,th:1}]]]},
{n:'신기루',d:'모래만 남기고 순식간에 옮겨 간다',k:'dash',v:'wind',r:4.6,cd:7.5,q:[[0,'zone',{r:1.7,T:2.4,iv:.5,d:150,slow:.7,v:'sand'}],[.04,'blink',{l:4.6}]]},
{n:'초승달 폭풍',d:'여덟 방향으로 칼날을 두 번 퍼뜨린다',k:'spin',v:'wind',c:'#bfe8ff',fin:'blades',r:5.5,q:[[.2,'nova',{n:8,v:9,r:5.5,d:780,rad:.5,k:'cres',th:1}],[.6,'nova',{n:8,o:.39,v:9,r:5.5,d:780,rad:.5,k:'cres',th:1}],[.9,'fin',{}]]});
K('sica2','드라간','늑대 산의 사냥꾼','서리 고개','갈고리칼',
{an:'arc',re:1.4,tip:'찍어서 당기고 다시 벤다',c:[[[.08,'line',{r:3.3,w:.42,d:560,pull:1}],[.28,'arc',{r:2.2,a:2,d:760}]]]},
{n:'늑대 부르기',d:'늑대 두 마리가 7초 동안 적을 쫓는다',k:'buff',v:'shadow',r:5,cd:13,q:[[.1,'pet',{k:'wolf',n:2,T:7,hp:.5,dk:.75}]]},
{n:'그림자 사냥',d:'3초 동안 모습을 감추고, 다음 공격이 세 배 강해진다',k:'dash',v:'shadow',c:'#a596ff',fin:'moon',r:5,q:[[0,'buf',{k:'hide',T:3.2}],[0,'buf',{k:'haste',T:3.2}],[0,'amb',{k:3}],[.05,'ring',{r:2.4,d:700}]]});
// ── 삼지창
K('trident0','해온','파도의 제독','푸른 해협','쌍룡 삼지창',
{an:'line',re:1.6,tip:'물줄기 세 가닥이 나란히 나간다',c:[[[.1,'shot',{n:3,par:.5,v:13,r:5.4,d:455,rad:.24,k:'bolt',el:'water',slow:.5}]]]},
{n:'물기둥',d:'고른 자리에서 물기둥이 솟아 띄운다',k:'pillar',v:'water',r:6,cd:8.5,q:[[0,'at',{r:1.5,T:.5,d:850,stun:.6,fx:'pl'}]]},
{n:'함포 사격',d:'앞쪽으로 포탄 일곱 발이 줄지어 떨어진다',k:'rain',v:'water',c:'#5cc8ff',fin:'pillar',r:8,q:[...rep(7,.15,.13,i=>['pos',{x:1.6+i*1.1,y:(i%2-.5)*1.1,r:1.45,T:.4,d:760,kb:.9,fx:'pl',brk:1}]),[1.45,'fin',{x:5}]]});
K('trident1','네리아','산호의 딸','푸른 해협','산호 작살',
{an:'line',re:1.55,tip:'작살이 꽂혔다 돌아오며 당긴다',c:[[[.1,'shot',{v:14,r:4.9,d:590,rad:.32,k:'wpn',ret:1,pull:.8}]]]},
{n:'물거품',d:'적을 따라가는 거품에 갇히면 1초 동안 못 움직인다',k:'proj',v:'water',r:7,cd:9,q:[[.1,'shot',{v:5.5,r:8,d:520,rad:.55,k:'bubble',hm:2.6,stun:1}]]},
{n:'소용돌이',d:'고른 자리에 소용돌이가 생겨 적을 빨아들인다',k:'rain',v:'water',c:'#6fe0d8',r:6.5,q:[[.2,'zone',{at:1,r:3,T:3,iv:.35,d:290,pull:.75,v:'water',big:1}],[3.1,'fin',{at:1,f:'boom'}]]});
K('trident2','토르반','충각호의 선장','푸른 해협','쇠닻',
{an:'slam',re:1.9,tip:'닻을 던져 내려찍는다',c:[[[.24,'at',{r:1.45,T:0,d:1300,slow:.8,max:3.4,fx:'ring',brk0:1}]]]},
{n:'닻줄 타기',d:'닻을 던진 곳까지 몸을 끌어당긴다',k:'leap',v:'water',r:5.5,cd:8,q:[[0,'leap',{l:5.5,T:.34,h:.5,r:1.4,d:640,stun:.3}]]},
{n:'해일',d:'커다란 파도가 모두를 쓸어 간다',k:'proj',v:'water',c:'#9fd8ff',r:9,q:[[.25,'shot',{v:8,r:9,d:1700,rad:2.1,k:'wave',el:'water',th:1,kb:3,brk:1}],[1.3,'fin',{x:5,f:'pillar'}]]});
// ── 창
K('spear0','세리아','새벽의 기수','별빛 사원','깃발창',
{an:'line',re:1.5,tip:'맞히면 나와 가까운 동료가 조금 회복한다',c:[[[.1,'line',{r:4.6,w:.36,d:1020,aid:90}]]]},
{n:'깃발 꽂기',d:'깃발 둘레에서 아군이 회복하고 적은 느려진다',k:'buff',v:'holy',r:3,cd:12,q:[[0,'zone',{r:2.8,T:4.5,iv:.5,d:90,heal:170,slow:.5,v:'holy',flag:1}]]},
{n:'새벽의 돌격',d:'길게 꿰뚫고, 둘레 아군까지 빠르고 강해진다',k:'dash',v:'holy',c:'#ffe9a8',fin:'blades',r:6.5,q:[[0,'buf',{k:'buff',T:4,R:6}],[.1,'dash',{l:6.5,T:.34,d:1500,kb:1,brk:1}],[.5,'fin',{}]]});
K('spear1','도리아스','붉은 망토 수문장','사자 언덕','긴 창',
{an:'line',re:1.7,tip:'두 번 찌르고, 창끝에 맞으면 더 아프다',c:[[[.1,'line',{r:5.2,w:.3,d:520,tip:.5}],[.3,'line',{r:5.2,w:.3,d:520,tip:.5}]]]},
{n:'받아 찌르기',d:'잠깐 막아낸 뒤 둘레를 크게 찌른다',k:'stance',v:'holy',r:2.6,cd:10,q:[[0,'buf',{k:'guard',T:.9}],[.9,'self',{r:2.6,d:900,kb:1}]]},
{n:'창의 숲',d:'앞쪽 땅에서 창이 빽빽하게 솟는다',k:'quake',v:'fire',c:'#ff7a3a',fin:'crack',r:6,q:[...rep(4,.2,.16,i=>['fan',{n:i+2,sp:.34,x:1.6+i*1.35,r:.85,d:720,stun:.35,fx:'qk'}]),[.9,'fin',{x:3.5}]]});
K('spear2','레온하르','사자 가죽 왕자','사자 언덕','기병창',
{an:'line',re:1.75,tip:'짧게 달려들며 꿰뚫는다',c:[[[0,'dash',{l:1.5,T:.16,soft:1}],[.12,'line',{r:4.5,w:.42,d:1230}]]]},
{n:'기마 돌파',d:'벽을 뛰어넘어 내려앉으며 밀어낸다',k:'leap',v:'wind',r:5,cd:9,q:[[0,'leap',{l:5,T:.5,h:2,r:1.7,d:760,kb:1.3}]]},
{n:'세 마리 사자',d:'빛나는 사자 셋이 부채꼴로 달려 나간다',k:'proj',v:'holy',c:'#ffe0a0',fin:'eagle',r:8,q:[[.25,'shot',{n:3,sp:.34,v:9,r:8,d:1150,rad:.85,k:'lion',th:1,kb:1,brk:1}],[1,'fin',{x:4}]]});
// ── 쌍검
K('dual0','린화','쌍봉의 검무가','비단 나루','부채칼',
{an:'arc',re:1.35,tip:'꽃잎 칼날 다섯 장을 펼친다',c:[[[.06,'shot',{n:5,sp:.2,v:11,r:3.5,d:330,rad:.24,k:'petal',th:1}]]]},
{n:'꽃바람 춤',d:'빙글 돌며 날아오는 것을 쳐내고 회복한다',k:'spin',v:'petal',r:2.5,cd:9,q:[[0,'buf',{k:'guard',T:.7}],[.1,'arc',{r:2.5,a:T2,d:430}],[.35,'arc',{r:2.5,a:T2,d:430}],[.4,'heal',{v:700}]]},
{n:'만개',d:'꽃잎 고리가 세 겹으로 퍼져 나간다',k:'spin',v:'petal',c:'#ffb0d0',fin:'slash',r:5,q:[[.2,'nova',{n:10,v:8,r:3,d:560,rad:.36,k:'petal',th:1}],[.5,'nova',{n:14,o:.2,v:8,r:4.2,d:560,rad:.36,k:'petal',th:1}],[.8,'nova',{n:18,v:8,r:5.4,d:560,rad:.36,k:'petal',th:1}],[1.1,'heal',{v:1200}],[1.15,'fin',{}]]});
K('dual1','무진','다섯 자루의 장군','안개 숲','다섯 칼',
{an:'arc',re:1.3,tip:'공격할 때마다 다른 칼을 쓴다',c:[[[.06,'arc',{r:2.5,a:2,d:1050}]],[[.08,'line',{r:4,w:.36,d:1120}]],[[.08,'shot',{v:13,r:6,d:1000,rad:.3,k:'wpn'}]],[[.06,'arc',{r:2.6,a:T2,d:900}]],[[.18,'hit',{x:1.7,r:1.5,d:1450,stun:.25}]]]},
{n:'세 칼 던지기',d:'칼 세 자루를 던졌다가 불러들인다',k:'proj',v:'shadow',r:5,cd:8,q:[[.08,'shot',{n:3,sp:.3,v:12,r:5,d:430,rad:.34,k:'wpn',ret:1,th:1}]]},
{n:'다섯 칼의 진',d:'칼 다섯 자루가 4초 동안 몸 둘레를 돈다',k:'spin',v:'shadow',c:'#9a8fd0',r:2.4,q:[[0,'zone',{fol:1,r:2.4,T:4,iv:.32,d:255,v:'shadow',orb:5,ok:'wpn'}],[0,'buf',{k:'haste',T:4}],[4,'fin',{f:'blades'}]]});
K('dual2','카이토','두 자루의 길','비단 나루','장단 쌍검',
{an:'arc',re:1.3,tip:'엑스 모양으로 두 번 긋는다',c:[[[.05,'arc',{r:2.6,a:1.1,off:.35,d:590}],[.14,'arc',{r:2.6,a:1.1,off:-.35,d:590}]]]},
{n:'흘려 베기',d:'공격을 흘리고, 바로 다음 공격이 두 배가 된다',k:'stance',r:2,cd:9,q:[[0,'buf',{k:'guard',T:1.1}],[0,'amb',{k:2}]]},
{n:'한순간',d:'숨을 멈췄다가 일직선의 모든 것을 벤다',k:'dash',v:'fire',c:'#ffb86a',r:7.5,q:[[.45,'dash',{l:7.5,T:.16,d:2100,brk:1}],[.75,'fin',{f:'slash'}]]});
// ── 대검
K('great0','고르돈','무쇠를 든 장사','무쇠 골짜기','문짝 대검',
{an:'slam',re:2.15,tip:'내려찍으면 땅이 앞으로 갈라진다',c:[[[.28,'hit',{x:1.9,r:1.35,d:1150}],[.34,'line',{r:4.6,w:.5,d:560,slow:.6}]]]},
{n:'솥 던지기',d:'커다란 무쇠솥을 벽 너머로 던진다',k:'proj',v:'sand',r:6.5,cd:9,q:[[.15,'lob',{r:1.8,d:1050,stun:.4,k:'pot'}]]},
{n:'산 무너뜨리기',d:'땅이 세 겹으로 터지며 퍼진다',k:'quake',v:'fire',c:'#ff8a3a',fin:'boom',r:5.5,q:[[.3,'self',{r:2.2,d:1000,stun:.5,brk:1}],[.6,'donut',{r:3.9,r0:2,d:900,brk:1}],[.9,'donut',{r:5.6,r0:3.7,d:800,kb:1.5,brk:1}],[1,'fin',{}]]});
K('great1','브렌','높은 고개의 검','서리 고개','얼음 대검',
{an:'arc',re:1.85,tip:'크게 벤 뒤 되받아 벤다, 맞으면 느려진다',c:[[[.2,'arc',{r:3,a:2.3,d:1380,slow:.6}]],[[.12,'arc',{r:3.3,a:1.6,d:1250,slow:.6}]]]},
{n:'서리 물결',d:'얼음 칼바람이 모두를 뚫고 나간다',k:'proj',v:'ice',r:7,cd:8,q:[[.12,'shot',{v:10,r:7,d:850,rad:.7,k:'wave',el:'ice',th:1,slow:1.5}]]},
{n:'눈보라',d:'움직이며 휘돌고, 끝에 얼음이 터진다',k:'spin',v:'ice',c:'#bfe6ff',fin:'blades',r:3.2,mv:1,q:[...rep(6,.15,.28,()=>['arc',{r:3.1,a:T2,d:410,slow:1}]),[1.95,'self',{r:3.8,d:850,stun:.7}],[2,'fin',{}]]});
K('great2','로드릭','불꽃 기사','무쇠 골짜기','불꽃검',
{an:'arc',re:1.8,tip:'벤 자리에 불길이 남는다',c:[[[.18,'arc',{r:2.8,a:2.1,d:1060}],[.2,'zone',{x:1.7,r:1.15,T:2,iv:.5,d:125,v:'fire'}]]]},
{n:'불길 돌진',d:'달려간 길이 불타오른다',k:'thrust',v:'fire',r:4.4,cd:8.5,q:[[.03,'dash',{l:4.4,T:.28,d:650,trail:'fire'}]]},
{n:'번개 부르기',d:'칼을 들어 올려 둘레의 적에게 번개를 떨어뜨린다',k:'pillar',v:'bolt',c:'#dff2ff',fin:'slash',r:6,q:[[.2,'storm',{n:9,R:6,dt:.17,r:1.1,T:.28,d:720,stun:.2}],[1.9,'fin',{f:'pillar'}]]});
// ── 도끼
K('axe0','할바르','북해의 폭풍','서리 고개','긴 도끼',
{an:'arc',re:1.8,tip:'맞은 적을 멀리 날린다',c:[[[.2,'arc',{r:2.7,a:1.8,d:1370,kb:1.4}]]]},
{n:'도끼 던지기',d:'빙글빙글 도는 도끼가 뚫고 나갔다가 돌아온다',k:'proj',r:6,cd:8.5,q:[[.12,'shot',{v:10,r:6,d:620,rad:.5,k:'axe',ret:1,th:1}]]},
{n:'천둥 강림',d:'내려앉은 자리에서 번개가 적 사이를 옮겨 다닌다',k:'leap',v:'bolt',c:'#9fd8ff',fin:'pillar',r:6,q:[[0,'leap',{l:6,T:.7,h:4,r:2.2,d:1200,brk:1}],[.8,'chain',{n:6,R:5.5,d:640,stun:.3}],[.85,'fin',{}]]});
K('axe1','메이란','옥도끼 여장군','비단 나루','옥도끼',
{an:'spin',re:1.75,tip:'한 바퀴 돌려 사방을 벤다',c:[[[.14,'arc',{r:2.7,a:T2,d:1330}]]]},
{n:'용의 숨결',d:'앞쪽으로 불을 길게 뿜는다',k:'multi',v:'fire',r:4.2,cd:9,q:rep(6,.05,.09,()=>['arc',{r:4.2,a:.85,d:185,...B(240),fx:'fire'}])},
{n:'별 셋 떨어뜨리기',d:'불덩이 세 개가 적을 쫓아 떨어진다',k:'rain',v:'fire',c:'#ff7a2b',fin:'meteor',r:7,q:[[.2,'storm',{n:3,R:7.5,dt:.38,r:2,T:.55,d:1150,at:1,stun:.3,fx:'meteor',...B(360)}]]});
K('axe2','가레스','붉은 수염 왕','사자 언덕','사자 도끼',
{an:'arc',re:1.75,tip:'체력이 적은 적에게 훨씬 강하다',c:[[[.17,'arc',{r:2.6,a:1.9,d:1220,ex:.5}]]]},
{n:'사자후',d:'앞쪽 적을 겁에 질려 굳게 만든다',k:'quake',r:3.8,cd:10,q:[[.12,'arc',{r:3.8,a:1.3,d:420,stun:.85,fx:'roar'}]]},
{n:'왕의 심판',d:'거대한 도끼가 떨어져 약해진 적을 끝장낸다',k:'leap',v:'blood',c:'#ff4b3a',fin:'slash',r:6.5,q:[[0,'at',{r:2.4,T:.75,d:1900,ex:.8,fx:'axe',brk:1}],[.85,'fin',{at:1}]]});
// ── 망치
K('hammer0','돈가르','대장장이 기사','무쇠 골짜기','모루 망치',
{an:'slam',re:1.9,tip:'내려치면 불똥이 튄다',c:[[[.26,'hit',{x:1.5,r:1.4,d:1060}],[.28,'shot',{x:1.5,n:3,sp:.5,v:9,r:2.8,d:260,rad:.22,k:'bolt',el:'fire'}]]]},
{n:'쇳물 튀기기',d:'뜨거운 쇳물 다섯 방울을 앞에 뿌린다',k:'proj',v:'fire',r:5,cd:8.5,q:[[.14,'lob',{n:5,sp:1.5,r:1,d:420,zn:{r:1,T:1.8,iv:.45,d:90,v:'fire'},k:'ember'}]]},
{n:'운석 벼리기',d:'뛰어올라 내리치고 용암을 남긴다',k:'leap',v:'fire',c:'#ff8a2b',fin:'boom',r:6,q:[[0,'leap',{l:6,T:.8,h:4.2,r:2.6,d:1500,stun:.4,brk:1}],[.85,'zone',{r:2.7,T:3.5,iv:.45,d:190,slow:.5,v:'fire',big:1}],[.85,'fin',{}]]});
K('hammer1','블라단','밤의 영주','검은 늪','가시 철퇴',
{an:'slam',re:1.75,tip:'맞은 적의 피로 체력을 채운다',c:[[[.2,'hit',{x:1.45,r:1.35,d:1180,ls:.22,...B(240,'bleed')}]]]},
{n:'박쥐 떼',d:'박쥐 넷이 적을 찾아가 피를 빨아 온다',k:'proj',v:'shadow',r:6.5,cd:9,q:[[.1,'shot',{n:4,sp:.5,v:7.5,r:8.5,d:270,rad:.28,k:'bat',hm:5,ls:.8}]]},
{n:'핏빛 안개',d:'안개가 되어 2초 동안 맞지 않고 둘레의 피를 빤다',k:'spin',v:'blood',c:'#e0303a',r:2.9,mv:1,q:[[0,'buf',{k:'inv',T:2.1}],[0,'buf',{k:'haste',T:2.1}],[.05,'zone',{fol:1,r:2.8,T:2.1,iv:.26,d:235,ls:.45,v:'blood',big:1}],[2.15,'fin',{f:'crack'}]]});
K('hammer2','엘리암','등불지기','별빛 사원','등불 망치',
{an:'cast',re:1.7,tip:'둘레를 비추고 나를 조금 회복한다',c:[[[.16,'self',{r:2.5,d:960,aid:70,fx:'light'}],[.18,'shot',{v:8,r:5.5,d:320,rad:.3,k:'bolt',el:'holy',hm:2}]]]},
{n:'따뜻한 빛',d:'고른 자리에 빛을 놓아 아군을 회복시킨다',k:'buff',v:'holy',r:5,cd:12,q:[[.1,'zone',{at:1,r:2.4,T:4,iv:.5,d:110,heal:220,v:'holy'}]]},
{n:'빛의 행진',d:'빛기둥 여섯이 적을 쫓아 걸어간다',k:'pillar',v:'holy',c:'#ffd98a',fin:'meteor',r:7,q:[...rep(6,.15,.24,i=>['seek',{x:1.5+i*1.05,R:3,r:1.35,T:.42,d:690,fx:'pl'}]),[2.1,'fin',{x:5,f:'pillar'}]]});
// ── 사슬과 지팡이
K('whip0','네페르','뱀의 여왕','모래 왕국','뱀 지팡이',
{an:'cast',re:1.55,tip:'독침을 쏘아 서서히 중독시킨다',c:[[[.1,'shot',{v:12,r:6.4,d:700,rad:.32,k:'bolt',el:null,c:'#8ae04a',bleed:480,dk:'venom'}]]]},
{n:'독사 굴',d:'독사 셋이 나와 가까운 적에게 독을 뱉는다',k:'buff',v:'venom',r:5,cd:13,q:[[.1,'pet',{k:'snake',n:3,T:7,hp:.5,dk:.55}]]},
{n:'뱀의 춤',d:'구불구불 기어가는 독뱀 다섯을 풀어놓는다',k:'multi',v:'venom',c:'#8fe07a',fin:'pillar',r:7,q:[[.2,'shot',{n:5,sp:.3,v:7,r:7.5,d:620,rad:.42,k:'snake',wig:1,th:1,bleed:600,dk:'venom'}],[1.2,'fin',{x:4}]]});
K('whip1','샤흐르','황금 사슬의 왕','모래 왕국','황금 사슬',
{an:'line',re:1.65,tip:'멀리서 사슬로 감아 당긴다',c:[[[.13,'line',{r:5.4,w:.5,d:1230,pull:1.4,fx:'chain'}]]]},
{n:'사슬 감옥',d:'고른 자리의 적을 사슬로 묶는다',k:'pull',v:'sand',r:6,cd:10,q:[[0,'at',{r:1.6,T:.55,d:520,stun:1.15,fx:'cage'}]]},
{n:'황금 회오리',d:'긴 사슬을 돌리며 적을 가운데로 모은다',k:'spin',v:'sand',c:'#ffd08a',fin:'eagle',r:4.2,mv:1,q:[...rep(7,.15,.27,()=>['arc',{r:4.2,a:T2,d:370,pull:.8}]),[2.1,'fin',{}]]});
K('whip2','볼칸','초원의 천둥','바람 초원','가시 채찍',
{an:'line',re:1.5,tip:'끝에 맞으면 짝 소리와 함께 크게 아프다',c:[[[.1,'line',{r:4.8,w:.45,d:900,tip:1,fx:'whip'}]]]},
{n:'말달리기',d:'4초 동안 몹시 빨라지고 공격이 강해진다',k:'buff',v:'wind',r:3,cd:12,q:[[0,'buf',{k:'haste',T:4}],[0,'buf',{k:'buff',T:4}]]},
{n:'천둥 채찍',d:'부채꼴로 번개 채찍을 다섯 번 내리친다',k:'quake',v:'bolt',c:'#cfe0ff',r:6.2,q:[...rep(5,.18,.14,i=>['line',{r:6.2,w:.6,off:(i-2)*.28,d:800,stun:.3,fx:'bolt',brk:1}]),[.95,'fin',{x:3.5,f:'crack'}]]});
// ── 활
K('bow0','서결','설원의 명궁','서리 고개','각궁',
{an:'shot',re:1.65,tip:'화살 세 발이 겨눈 쪽으로 이어 나간다',c:[rep(3,.06,.12,()=>['shot',{v:14,r:8,d:330,rad:.2,k:'arrow'}])]},
{n:'얼음 화살',d:'모두를 뚫고 나가며 얼린다',k:'proj',v:'ice',r:9,cd:8.5,q:[[.18,'shot',{v:15,r:9,d:800,rad:.4,k:'arrow',big:1,th:1,slow:1.8,stun:.25}]]},
{n:'달빛 화살비',d:'고른 자리에 화살을 퍼붓는다',k:'rain',v:'ice',c:'#cfe4ff',fin:'moon',r:7.5,q:[[.2,'zone',{at:1,r:2.7,T:2.2,iv:.2,d:255,slow:.6,v:'ice',rain:'arrow'}],[2.4,'fin',{at:1}]]});
K('bow1','바타','매를 부리는 자','바람 초원','뿔활',
{an:'shot',re:1.55,tip:'화살 셋을 한꺼번에 펼쳐 쏜다',c:[[[.07,'shot',{n:3,sp:.13,v:14.5,r:7,d:400,rad:.2,k:'arrow'}]]]},
{n:'매 날리기',d:'매가 가장 가까운 적을 끝까지 쫓아간다',k:'proj',v:'wind',r:9,cd:8.5,q:[[.08,'shot',{v:10,r:13,d:820,rad:.4,k:'hawk',hm:6,stun:.4}]]},
{n:'천 발의 화살',d:'2초 동안 겨눈 쪽으로 화살을 쉬지 않고 쏜다',k:'multi',v:'wind',c:'#e6e0c8',r:8,mv:1,q:[...rep(20,.1,.1,i=>['shot',{off:((i*7)%5-2)*.05,v:15,r:8,d:205,rad:.24,k:'arrow',th:1}]),[2.15,'fin',{x:4,f:'slash'}]]});
K('bow2','타미르','황금 사냥꾼','바람 초원','불꽃 활',
{an:'shot',re:1.95,tip:'묵직한 불화살이 맞은 자리에서 터진다',c:[[[.2,'shot',{v:12.5,r:7.6,d:640,rad:.26,k:'arrow',el:null,big:1,ex2:{r:1.25,d:520},c:'#ff9a3a'}]]]},
{n:'뒤로 구르며 쏘기',d:'뒤로 물러나며 불화살 셋을 뿌린다',k:'dash',v:'fire',r:4,cd:8,q:[[0,'dash',{l:3,T:.22,back:1,soft:1}],[.08,'shot',{n:3,sp:.24,v:13,r:6,d:330,rad:.22,k:'arrow',...B(240)}]]},
{n:'불새',d:'커다란 불새가 길을 태우며 날아간다',k:'proj',v:'fire',c:'#ffb43a',r:10,q:[[.25,'shot',{v:8.5,r:10,d:1500,rad:1.25,k:'phx',th:1,tr:{r:1.1,T:2.5,iv:.5,d:130,v:'fire'},brk:1}],[1.4,'fin',{x:6,f:'meteor'}]]});
// ── 긴 날
K('scythe0','운청','푸른 수염의 협객','비단 나루','청룡도',
{an:'arc',re:1.65,tip:'세 번째 공격마다 푸른 용이 날아간다',c:[[[.15,'arc',{r:2.8,a:2.3,d:1180}]],[[.13,'arc',{r:2.8,a:2.3,d:1180}]],[[.16,'arc',{r:2.8,a:2.3,d:900}],[.2,'shot',{v:10,r:6.5,d:800,rad:.55,k:'dragon',th:1}]]]},
{n:'용의 부름',d:'푸른 용이 적을 물고 돌아온다',k:'pull',v:'shadow',r:6,cd:9.5,q:[[.14,'shot',{v:13,r:6,d:620,rad:.55,k:'dragon',grab:1}]]},
{n:'용오름',d:'회오리가 앞으로 나아가며 휩쓴다',k:'proj',v:'wind',c:'#6affc0',fin:'moon',r:8,q:[[.25,'zone',{x:1.4,r:1.9,T:3.2,iv:.27,d:315,pull:.5,mv:2.6,v:'wind',big:1,tor:1}],[3.3,'fin',{x:6,f:'pillar'}]]});
K('scythe1','사유','달맞이 무사','안개 숲','벚꽃 언월도',
{an:'spin',re:1.6,tip:'날 끝에 맞을수록 아프다',c:[[[.13,'donut',{r:3,r0:1.6,d:1420,in:.5,fx:'spin'}]]]},
{n:'벚꽃 걸음',d:'꽃잎 길을 내며 두 번 미끄러진다',k:'dash',v:'petal',r:3,cd:9,q:[[0,'dash',{l:2.8,T:.18,d:430,trail:'petal'}],[.32,'dash',{l:2.8,T:.18,d:430,trail:'petal',live:1}]]},
{n:'보름달 베기',d:'둥근 달 안의 모든 것을 한 번에 벤다',k:'quake',v:'petal',c:'#ffe08a',fin:'moon',r:6,q:[[0,'at',{r:3.3,T:.8,d:2000,fx:'moon',brk:1}],[.85,'fin',{at:1}]]});
K('scythe2','야체크','들판의 일꾼','붉은 만','큰 낫',
{an:'arc',re:1.75,tip:'멀리서부터 그러모아 벤다',c:[[[.17,'arc',{r:3.5,a:1.5,d:1260,pull:1}]]]},
{n:'허수아비',d:'다가오면 터지는 허수아비를 세운다',k:'pull',v:'shadow',r:4,cd:10,q:[[.1,'trap',{at:1,r:1.5,r1:2.3,d:1100,slow:1.2,T:14,m:'crow'}]]},
{n:'가을걷이',d:'앞으로 나아가며 커다란 낫질을 네 번 한다',k:'dash',v:'shadow',c:'#d0c0ff',fin:'moon',r:5,q:[...rep(4,.14,.25,i=>['arc',{r:3.8,a:2.6,off:i%2?.3:-.3,d:660,brk:1}]),...rep(4,.12,.25,()=>['dash',{l:1.3,T:.16,soft:1}]),[1.15,'fin',{x:2}]]});
// ── 철퇴
K('flail0','즈덴','애꾸눈 수레꾼','무쇠 골짜기','도리깨',
{an:'slam',re:1.75,tip:'앞을 치고, 튕긴 쇠가 한 번 더 친다',c:[[[.16,'hit',{x:1.4,r:1.15,d:780}],[.36,'hit',{x:3,r:1.15,d:660,stun:.18}]]]},
{n:'화약통',d:'화약통을 굴려 크게 터뜨린다',k:'proj',v:'fire',r:6.5,cd:9,q:[[.1,'shot',{v:6.5,r:6,d:150,rad:.4,k:'keg',ex2:{r:2,d:900,kb:1.6}}]]},
{n:'수레 요새',d:'수레 뒤에 숨어 사방으로 세 번 쏜다',k:'stance',v:'bolt',c:'#ffe28a',fin:'crack',r:6,q:[[0,'buf',{k:'guard',T:1.8}],...rep(3,.25,.5,i=>['nova',{n:12,o:i*.17,v:12,r:6.5,d:560,rad:.3,k:'arrow'}]),[1.6,'fin',{}]]});
K('flail1','범운','쇠염주 스님','안개 숲','쇠염주',
{an:'line',re:1.6,tip:'염주 고리가 날아갔다 돌아온다',c:[[[.1,'shot',{v:9.5,r:4.4,d:640,rad:.55,k:'beads',ret:1,th:1}]]]},
{n:'금강의 몸',d:'돌처럼 굳어 피해를 막고 회복한다',k:'stance',v:'holy',r:2,cd:11,q:[[0,'buf',{k:'guard',T:1.6}],[.3,'heal',{v:500}],[1,'heal',{v:500}]]},
{n:'커다란 손바닥',d:'빛으로 된 손바닥이 적을 밀어붙인다',k:'proj',v:'holy',c:'#ffe9b0',fin:'pillar',r:7.5,q:[[.3,'shot',{v:8.5,r:7.5,d:1750,rad:1.5,k:'palm',th:1,kb:2.6,stun:.6,brk:1}],[1.1,'fin',{x:5}]]});
K('flail2','윌로','숲의 종지기','안개 숲','무쇠 종',
{an:'cast',re:1.7,tip:'종소리가 둘레로 퍼진다',c:[[[.16,'self',{r:2.9,d:1120,slow:.4,fx:'bell'}]]]},
{n:'종 굴리기',d:'벽에 부딪치면 튕기는 종을 굴린다',k:'proj',v:'petal',r:9,cd:8.5,q:[[.1,'shot',{v:8.5,r:12,d:640,rad:.5,k:'bell',wb:4,th:1,stun:.45}]]},
{n:'메아리',d:'점점 커지는 종소리가 네 번 울린다',k:'spin',v:'petal',c:'#ff9ad0',fin:'boom',r:5,q:[...rep(4,.2,.4,i=>['self',{r:2.4+i*.95,d:520,stun:.35,fx:'bell'}]),[1.5,'fin',{}]]});
// ── 주먹
K('cestus0','테오','강철 주먹','붉은 만','청동 주먹',
{an:'thrust',re:1.15,tip:'세 번 치고, 네 번째는 올려 친다',c:[[[.04,'arc',{r:1.9,a:1.4,d:460}],[.13,'arc',{r:1.9,a:1.4,d:460}]],[[.04,'arc',{r:1.9,a:1.4,d:460}],[.16,'hit',{x:1.2,r:1.1,d:820,stun:.35}]]]},
{n:'백 번 주먹',d:'겨눈 쪽으로 주먹을 퍼붓는다',k:'multi',r:2.3,cd:8.5,mv:1,q:rep(8,.05,.08,()=>['arc',{r:2.3,a:1.2,d:165}])},
{n:'온 힘 한 방',d:'힘을 모았다가 날아가 한 방에 날려 버린다',k:'thrust',v:'holy',c:'#ffd36b',fin:'boom',r:5,q:[[0,'buf',{k:'guard',T:.5}],[.5,'dash',{l:5,T:.18,d:2100,kb:3.4,stun:.7,one:1,brk:1}],[.75,'fin',{}]]});
K('cestus1','미로','물 흐르는 손','푸른 해협','비단 장갑',
{an:'thrust',re:1.1,tip:'손바람 두 번이 짧게 날아간다',c:[[[.05,'shot',{v:13,r:3.9,d:440,rad:.34,k:'palm2',kb:.25}],[.19,'shot',{v:13,r:3.9,d:440,rad:.34,k:'palm2',kb:.25}]]]},
{n:'흐르는 걸음',d:'미끄러지며 피하고 공격을 모두 채운다',k:'dash',v:'wind',r:3.6,cd:6.5,q:[[0,'buf',{k:'inv',T:.3}],[0,'dash',{l:3.6,T:.2,soft:1}],[.1,'ammo',{}]]},
{n:'큰 바람',d:'적을 모아 들어 올리고 내던진다',k:'spin',v:'wind',c:'#cfeaff',fin:'eagle',r:4,q:[[.15,'zone',{r:3.8,T:1.1,iv:.18,d:190,pull:1.1,v:'wind',big:1,tor:1}],[1.3,'self',{r:3.2,d:1050,kb:3,stun:.3}],[1.35,'fin',{}]]});
K('cestus2','그롬','황소를 이긴 자','사자 언덕','뿔 주먹',
{an:'thrust',re:1.35,tip:'붙잡아 등 뒤로 넘긴다',c:[[[.1,'arc',{r:2,a:1.5,d:1080,flip:1}]]]},
{n:'황소 돌진',d:'멀리 달리며 부딪친 적을 모두 밀고 간다',k:'thrust',v:'sand',r:6,cd:9.5,q:[[.15,'dash',{l:6,T:.42,d:820,kb:2,stun:.3}]]},
{n:'땅 뒤집기',d:'땅을 쳐서 바위를 사방으로 날린다',k:'quake',v:'sand',c:'#e0a860',fin:'crack',r:5,q:[[.35,'self',{r:2.6,d:1150,stun:.8,brk:1}],[.4,'nova',{n:10,v:8,r:5.2,d:620,rad:.42,k:'rock',brk:1}],[.5,'fin',{}]]});
// ── 쌍도끼
K('daxe0','스벤','피도끼','서리 고개','손도끼 두 자루',
{an:'boom',re:1.65,tip:'도끼 두 자루가 모였다가 돌아온다',c:[[[.1,'shot',{n:2,par:.7,v:10.5,r:4.8,d:300,rad:.36,k:'axe',ret:1,th:1,cv:1}]]]},
{n:'성난 외침',d:'체력을 조금 쓰고 5초 동안 강해진다',k:'buff',v:'blood',r:3,cd:12,q:[[0,'heal',{v:-500}],[0,'buf',{k:'buff',T:5}],[0,'buf',{k:'haste',T:2}],[.05,'self',{r:2,d:350,kb:1}]]},
{n:'도끼 폭풍',d:'도끼 여덟 자루를 사방으로 던졌다 받는다',k:'multi',v:'blood',c:'#ff5a4a',fin:'slash',r:5,q:[[.2,'nova',{n:8,v:9,r:5,d:640,rad:.5,k:'axe',ret:1,th:1}],[1.5,'fin',{}]]});
K('daxe1','브리아','소용돌이 여전사','높은 들','바퀴날',
{an:'boom',re:1.5,tip:'바퀴날이 적에서 적으로 튕긴다',c:[[[.1,'shot',{v:11.5,r:6,d:860,rad:.42,k:'disc',bo:3}]]]},
{n:'바퀴 타기',d:'돌면서 미끄러져 부딪친 적을 벤다',k:'spin',v:'blood',r:3.8,cd:7.5,q:[[0,'dash',{l:3.8,T:.3,d:420}],[.05,'arc',{r:2.1,a:T2,d:350}],[.25,'arc',{r:2.1,a:T2,d:350}]]},
{n:'전차 질주',d:'2.5초 동안 달리며 부딪친 적을 계속 벤다',k:'spin',v:'blood',c:'#ff6a5a',r:2.2,mv:1,q:[[0,'buf',{k:'haste',T:2.6}],[0,'buf',{k:'guard',T:1}],[.05,'zone',{fol:1,r:1.9,T:2.5,iv:.22,d:300,kb:.3,v:'blood',orb:2,ok:'wpn'}],[2.6,'fin',{f:'slash'}]]});
K('daxe2','철웅','쇠기둥 장수','무쇠 골짜기','쌍극',
{an:'thrust',re:1.75,tip:'두 창을 모아 찌르고 벌려 벤다',c:[[[.1,'line',{r:3.6,w:.55,d:700}],[.28,'arc',{r:2.5,a:2.4,d:660}]]]},
{n:'호위',d:'나와 둘레 아군에게 잠깐 방패를 씌운다',k:'stance',v:'holy',r:4,cd:11,q:[[0,'buf',{k:'guard',T:1.2,R:4.5}],[.05,'self',{r:2,d:420,kb:1.2}]]},
{n:'쇠창살',d:'고른 자리를 쇠기둥으로 가두고 짓누른다',k:'pillar',v:'sand',c:'#a8b8d0',fin:'crack',r:6.5,q:[[0,'at',{r:2.2,T:.5,d:700,stun:1.2,fx:'cage'}],[1,'at',{r:2.2,T:.35,d:1250,fx:'ring',brk:1,hold:1}],[1.4,'fin',{at:1}]]});
// ── 손 무기
K('scissor0','아마라','사자 발톱','모래 왕국','갈고리 발톱',
{an:'arc',re:1.35,tip:'할퀸 상처가 겹칠수록 아프다',c:[[[.06,'arc',{r:2.2,a:1.6,d:470,bleed:270,stk:1}],[.2,'arc',{r:2.2,a:1.6,d:470,bleed:270,stk:1}]]]},
{n:'덮치기',d:'가까운 적에게 뛰어들어 할퀸다',k:'leap',v:'blood',r:4.6,cd:8,q:[[0,'leap',{l:4.6,T:.34,h:1.2,r:1.4,d:720,...B(450,'bleed'),seek:1}]]},
{n:'사자 무리',d:'암사자 셋이 8초 동안 함께 사냥한다',k:'buff',v:'sand',c:'#ffb04a',fin:'eagle',r:5,q:[[.1,'pet',{k:'lion',n:3,T:8,hp:1,dk:1.1}],[.1,'self',{r:2.6,d:650,stun:.3}],[.15,'buf',{k:'buff',T:4}],[.2,'fin',{}]]});
K('scissor1','세트라','태양의 아이','모래 왕국','태양 낫검',
{an:'line',re:1.5,tip:'햇빛 줄기가 벽까지 곧게 뻗는다',c:[[[.1,'line',{r:5,w:.34,d:920,...B(240),fx:'sun'}]]]},
{n:'해 바퀴',d:'작은 해 셋이 4초 동안 몸 둘레를 돈다',k:'buff',v:'fire',r:2,cd:11,q:[[0,'zone',{fol:1,r:1.9,T:4,iv:.4,d:215,v:'fire',orb:3,ok:'sun'}]]},
{n:'한낮의 광선',d:'2초 동안 겨눈 쪽으로 굵은 햇빛을 쏜다',k:'proj',v:'holy',c:'#ffcf5a',fin:'blades',r:9,q:[...rep(11,.25,.17,()=>['line',{r:9,w:.7,d:305,fx:'beam',...B(150)}]),[2.15,'fin',{x:6,f:'pillar'}]]});
K('scissor2','술림','성벽을 부수는 자','붉은 만','손대포',
{an:'shot',re:1.9,tip:'포탄이 벽과 상자까지 부순다',c:[[[.16,'shot',{v:10.5,r:5.8,d:520,rad:.34,k:'ball',ex2:{r:1.35,d:760,brk:1}}]]]},
{n:'화약 뛰기',d:'발밑을 터뜨리고 뒤로 날아간다',k:'dash',v:'fire',r:4,cd:8.5,q:[[0,'self',{r:2,d:750,kb:1.5}],[.02,'leap',{l:4,T:.36,h:1.4,r:.1,d:0,back:1}]]},
{n:'성문 부수기',d:'커다란 포탄이 모든 것을 뚫고 가서 터진다',k:'proj',v:'fire',c:'#ff7a4a',fin:'boom',r:9,q:[[.45,'shot',{v:9,r:9,d:1050,rad:.95,k:'ball',th:1,brk:1,kb:1.4,ex2:{r:2.8,d:1150,brk:1}}],[1.5,'fin',{x:8}]]});
// ── 투창
K('pilum0','마르켄','노련한 투창병','사자 언덕','무쇠 투창',
{an:'lob',re:1.7,tip:'곧게 날아가 여럿을 꿰뚫는다',c:[[[.13,'shot',{v:13,r:7,d:1000,rad:.26,k:'wpn',th:1}]]]},
{n:'못 박기',d:'맞은 적을 그 자리에 세운다',k:'proj',v:'bolt',r:7.5,cd:9,q:[[.12,'shot',{v:16,r:7.5,d:620,rad:.3,k:'wpn',stun:1}]]},
{n:'일제 투척',d:'투창이 왼쪽에서 오른쪽으로 쓸고 지나간다',k:'rain',v:'bolt',c:'#a8dcff',fin:'pillar',r:8,q:[...rep(9,.15,.08,i=>['shot',{off:(i-4)*.13,v:14,r:8,d:720,rad:.34,k:'wpn',th:1,brk:1}]),[1.1,'fin',{x:4.5}]]});
K('pilum1','아르벤','안개 숲의 덫꾼','안개 숲','뿌리창',
{an:'lob',re:1.75,tip:'벽 너머로 던지고, 꽂힌 자리가 느려진다',c:[[[.12,'lob',{r:1.25,d:1020,k:'wpn',max:7,zn:{r:1.25,T:1.4,iv:.35,d:40,slow:.5,v:'venom'}}]]]},
{n:'덫 놓기',d:'밟으면 묶이는 덫을 숨겨 둔다, 셋까지',k:'pull',v:'venom',r:3.5,cd:6.5,q:[[.1,'trap',{at:1,r:.9,r1:1.3,d:650,stun:1.2,T:22,m:'trap',max:3}]]},
{n:'숲의 분노',d:'뿌리가 솟아 넓은 곳의 적을 붙잡는다',k:'rain',v:'venom',c:'#b8e88a',r:7,q:[[0,'at',{r:3,T:.6,d:650,stun:1,fx:'root'}],[.65,'zone',{at:1,r:3,T:2.6,iv:.35,d:215,slow:.7,v:'venom',big:1}],[1,'fin',{at:1,f:'crack'}]]});
K('pilum2','움바','천둥 발의 춤꾼','높은 들','두 얼굴의 창',
{an:'line',re:1.5,tip:'가까우면 찌르고 멀면 던진다',near:2.6,c:[[[.1,'shot',{v:13,r:6.6,d:880,rad:.28,k:'wpn'}]]],c2:[[[.07,'line',{r:3,w:.55,d:1320}]]]},
{n:'천둥 춤',d:'발을 굴러 밀어내고 빨라진다',k:'quake',v:'sand',r:2.6,cd:9,q:[[.12,'self',{r:2.6,d:560,kb:1,slow:1}],[0,'buf',{k:'haste',T:2.5}]]},
{n:'북소리 행진',d:'네 번 발을 구르고, 둘레 아군이 모두 강해진다',k:'quake',v:'sand',c:'#ffc46a',fin:'meteor',r:4,mv:1,q:[[0,'buf',{k:'buff',T:5,R:7}],[0,'buf',{k:'haste',T:2.2}],...rep(4,.2,.42,i=>['self',{r:3.3,d:620,stun:.25,brk:1}]),[1.6,'fin',{f:'crack'}]]});
// ── 병사를 부르는 둘
K('spear3','가온','군단을 부르는 대장','사자 언덕','군기 창',
{an:'line',re:1.6,tip:'군기로 길게 찌르고, 병사가 있으면 함께 때린다',c:[[[.1,'line',{r:4.1,w:.42,d:860}]]]},
{n:'병사 모집',d:'칼 병사 셋과 활 병사 하나가 9초 동안 싸운다',k:'buff',v:'holy',r:5,cd:12,q:[[.1,'pet',{k:'foot',n:3,T:9,hp:.95,dk:.95,add:1,max:9}],[.12,'pet',{k:'arch',n:1,T:9,hp:.9,dk:.9,add:1,max:9}]]},
{n:'군단 소집',d:'칼 병사 다섯, 활 병사 둘, 거인 병사 하나를 부른다',k:'buff',v:'holy',c:'#7ac0ff',fin:'eagle',r:6,q:[[.15,'buf',{k:'buff',T:4,R:6}],[.2,'pet',{k:'foot',n:5,T:12,hp:1.1,dk:1,add:1,max:12}],[.25,'pet',{k:'arch',n:2,T:12,hp:1.1,dk:1,add:1,max:12}],[.3,'pet',{k:'brute',n:1,T:12,hp:.55,dk:.7,add:1,max:12}],[.5,'fin',{x:2}]]});
K('whip3','모르가','무덤의 노래꾼','검은 늪','해골 지팡이',
{an:'cast',re:1.55,tip:'적을 따라가는 영혼을 날린다',c:[[[.1,'shot',{v:8.5,r:6.6,d:820,rad:.34,k:'bolt',el:'shadow',hm:2.4}]]]},
{n:'해골 깨우기',d:'땅에서 해골 셋이 일어나 10초 동안 싸운다',k:'buff',v:'shadow',r:5,cd:12,q:[[.1,'pet',{k:'skel',n:3,T:10,hp:.9,dk:.6,add:1,max:8}]]},
{n:'무덤의 합창',d:'해골 넷과 뼈 궁수 둘, 커다란 시체 거인이 일어난다',k:'buff',v:'shadow',c:'#a88aff',fin:'pillar',r:6,q:[[.15,'self',{r:2.6,d:620,slow:1}],[.2,'pet',{k:'skel',n:4,T:13,hp:1,dk:.62,add:1,max:12}],[.25,'pet',{k:'sarch',n:2,T:13,hp:1,dk:.6,add:1,max:12}],[.3,'pet',{k:'brute',n:1,T:13,hp:.6,dk:.7,add:1,max:12}],[.6,'fin',{}]]});
// ── 멀리서 싸우는 넷
K('whip4','세렌','별을 읽는 점성술사','별빛 사원','별자리 지팡이',
{an:'cast',re:1.7,tip:'별빛이 맞은 적에게서 옆 적으로 튄다',c:[[[.1,'shot',{v:12,r:7.6,d:760,rad:.3,k:'bolt',el:null,c:'#ffe07a',bo:1}]]]},
{n:'별똥별',d:'고른 자리에 별 하나를 떨어뜨린다',k:'rain',v:'holy',r:7,cd:8.5,q:[[.1,'at',{r:1.6,T:.6,d:1150,stun:.35,fx:'meteor'}]]},
{n:'유성우',d:'둘레의 적들 머리 위로 별 아홉이 쏟아진다',k:'rain',v:'holy',c:'#ffe07a',fin:'moon',r:7.5,q:[[.2,'storm',{n:9,dt:.17,R:7.5,r:1.3,T:.45,d:780,fx:'meteor'}],[2,'fin',{}]]});
K('whip5','이리나','눈보라의 마녀','서리 고개','수정 지팡이',
{an:'cast',re:1.65,tip:'고드름 셋을 부채꼴로 쏜다',c:[[[.1,'shot',{n:3,sp:.14,v:12,r:6.4,d:370,rad:.24,k:'bolt',el:null,c:'#9fe8ff',slow:.5}]]]},
{n:'눈보라',d:'고른 자리에 눈보라를 일으켜 묶어 둔다',k:'rain',v:'ice',r:6.5,cd:10.5,q:[[.1,'zone',{at:1,r:2.1,T:3.2,iv:.4,d:165,slow:.9,v:'ice'}]]},
{n:'겨울의 끝',d:'얼음 고리가 퍼지고 둘레가 모두 얼어붙는다',k:'quake',v:'ice',c:'#9fe8ff',fin:'blades',r:5.5,q:[[.2,'nova',{n:12,v:8,r:6,d:520,rad:.4,k:'bolt',el:'ice',th:1,slow:1.5}],[.55,'self',{r:3.6,d:1500,stun:1.1}],[.8,'fin',{}]]});
K('scissor3','리암','두 손의 쇠뇌잡이','안개 숲','쌍쇠뇌',
{an:'shot',re:1.5,tip:'양손으로 나란히 두 발을 쏜다',c:[[[.07,'shot',{v:16,r:7.3,d:430,rad:.2,k:'arrow'}],[.2,'shot',{v:16,r:7.3,d:430,rad:.2,k:'arrow'}]]]},
{n:'물러서며 쏘기',d:'뒤로 빠지면서 세 발을 퍼뜨린다',k:'dash',v:'wind',r:6,cd:8,q:[[0,'shot',{n:3,sp:.2,v:16,r:6.5,d:400,rad:.22,k:'arrow'}],[.03,'dash',{l:3,T:.2,back:1,soft:1}]]},
{n:'화살 폭풍',d:'움직이면서 열여섯 발을 쏟아붓는다',k:'multi',v:'wind',c:'#c8f09a',fin:'slash',r:7.5,mv:1,q:[...rep(16,.12,.1,i=>['shot',{off:(i%4-1.5)*.07,v:17,r:7.8,d:330,rad:.22,k:'arrow'}]),[1.9,'fin',{x:3}]]});
K('pilum3','팡루','폭죽 장인','비단 나루','폭죽 대롱',
{an:'lob',re:1.8,tip:'벽 너머로 폭죽을 던져 터뜨린다',c:[[[.12,'lob',{max:6.6,r:1.45,d:1120,k:'keg'}]]]},
{n:'쥐불꽃',d:'적을 쫓아가는 불꽃 셋을 풀어놓는다',k:'multi',v:'fire',r:7,cd:9,q:[[.1,'shot',{n:3,sp:.5,v:7.5,r:8.5,d:430,rad:.28,k:'ember',hm:4}]]},
{n:'불꽃놀이',d:'고른 자리 둘레에 폭죽 일곱이 차례로 터진다',k:'rain',v:'fire',c:'#ff8ac0',fin:'boom',r:7,q:[[.15,'lob',{n:7,sp:2.5,r:1.5,d:880,k:'keg',kb:.5}],[1.1,'fin',{at:1}]]});
// ── 두 번째 기술 (영웅 레벨 3부터)
const K2=(id,n,d,k,v,r,cd,q,x)=>{H[id].s2={n,d,k,v,r,cd,q,...x}};
K2('gladius0','방패 던지기','방패를 던져 적 사이로 튕긴다','proj',null,6,9,[[.1,'shot',{v:12,r:6,d:520,rad:.45,k:'shield',bo:2,stun:.25}]]);
K2('gladius1','승리의 깃발','나와 동료가 잠깐 강해진다','buff','holy',3,13,[[0,'buf',{k:'buff',T:4,R:5}],[.05,'self',{r:2,d:420}]]);
K2('gladius2','상아 밀치기','앞을 크게 휩쓸어 밀어낸다','quake','sand',3,9,[[.1,'arc',{r:3,a:2.2,d:620,kb:2}]]);
K2('sica0','모래 뿌리기','앞쪽 적의 발을 묶는다','multi','sand',3.4,9,[[.05,'arc',{r:3.4,a:1.2,d:260,slow:1.8,stun:.3}]]);
K2('sica1','칼바람 고리','둘레로 초승달이 퍼진다','spin','wind',3.4,9,[[.1,'nova',{n:6,v:9,r:3.4,d:420,rad:.4,k:'cres',th:1}]]);
K2('sica2','갈고리 덫','숨겨 둔 덫이 적을 문다','pull','shadow',3.5,8,[[.1,'trap',{at:1,r:.9,r1:1.2,d:600,stun:1,T:20,m:'trap'}]]);
K2('trident0','물의 방벽','물로 몸을 감싸고 적을 밀어낸다','stance','water',2.4,11,[[0,'buf',{k:'guard',T:1.2}],[.1,'self',{r:2.4,d:380,kb:1.6}]]);
K2('trident1','파도 타기','물결을 타고 미끄러진다','dash','water',4.2,7.5,[[0,'dash',{l:4.2,T:.26,d:420,slow:1}]]);
K2('trident2','바닷물 뒤집기','앞쪽 적을 적셔 느리게 한다','quake','water',3.6,9,[[.12,'arc',{r:3.6,a:1.5,d:560,slow:1.6}]]);
K2('spear0','빛의 창 던지기','꿰뚫는 창이 길게 날아간다','proj','holy',7.5,8.5,[[.12,'shot',{v:14,r:7.5,d:780,rad:.34,k:'wpn',th:1}]]);
K2('spear1','방패 밀기','앞으로 밀어붙여 벽에 박는다','thrust',null,2.6,9,[[0,'dash',{l:2.6,T:.2,d:520,kb:2.6}]]);
K2('spear2','사자의 포효','둘레 적이 놀라 굳는다','quake','holy',2.8,11,[[.1,'self',{r:2.8,d:380,stun:.7,fx:'light'}]]);
K2('dual0','나비 걸음','사라지듯 옮겨 가며 꽃잎을 남긴다','dash','petal',4,8,[[0,'zone',{r:1.5,T:1.8,iv:.4,d:140,v:'petal'}],[.04,'blink',{l:4}]]);
K2('dual1','칼 꽂기','바닥에 칼을 꽂아 둘레를 벤다','pillar','shadow',5,9,[[0,'at',{r:1.7,T:.4,d:820,slow:1}]]);
K2('dual2','그림자 걸음','적 앞으로 파고든다','dash',null,3.6,7,[[0,'dash',{l:3.6,T:.16,d:480}]]);
K2('great0','버티기','잠깐 피해를 막고 체력을 채운다','stance',null,2,12,[[0,'buf',{k:'guard',T:1.2}],[.4,'heal',{v:900}]]);
K2('great1','고드름','고른 자리에 얼음 기둥이 솟는다','pillar','ice',6,9,[[0,'at',{r:1.5,T:.5,d:780,stun:.5,fx:'pl'}]]);
K2('great2','불기둥','둘레에 불길을 일으킨다','spin','fire',2.4,10,[[.1,'self',{r:2.4,d:560}],[.15,'zone',{r:2.3,T:2,iv:.45,d:120,v:'fire'}]]);
K2('axe0','바다 사나이의 노래','강해지고 맞아도 버틴다','buff','water',2,13,[[0,'buf',{k:'buff',T:4}],[0,'buf',{k:'guard',T:.8}]]);
K2('axe1','옥빛 방패','고른 동료 곁에 치유의 빛','buff','holy',4.5,12,[[.1,'zone',{at:1,r:2,T:3,iv:.5,d:60,heal:210,v:'holy'}]]);
K2('axe2','돌격 명령','동료와 함께 빨라진다','buff','holy',3,12,[[0,'buf',{k:'haste',T:3,R:6}],[0,'dash',{l:2.4,T:.2,d:420}]]);
K2('hammer0','모루 떨구기','무거운 모루가 떨어진다','pillar','fire',6,9.5,[[0,'at',{r:1.5,T:.6,d:980,stun:.5,fx:'meteor'}]]);
K2('hammer1','그림자 도약','박쥐가 되어 옮겨 간다','dash','shadow',4.4,8.5,[[0,'self',{r:1.6,d:360,ls:.5}],[.05,'blink',{l:4.4}]]);
K2('hammer2','눈부신 빛','앞쪽 적의 눈을 멀게 한다','multi','holy',3.8,10,[[.1,'arc',{r:3.8,a:1.4,d:420,stun:.6}]]);
K2('whip0','독 안개','고른 자리에 독이 퍼진다','pull','venom',6,10,[[.1,'zone',{at:1,r:2,T:3.5,iv:.5,d:165,slow:.4,v:'venom'}]]);
K2('whip1','황금 비','동전이 쏟아져 내린다','rain','sand',6,9.5,[[.1,'zone',{at:1,r:1.9,T:1.4,iv:.2,d:130,v:'holy',rain:1}]]);
K2('whip2','올가미','적을 감아 끌어온다','pull','wind',5.5,9,[[.1,'shot',{v:15,r:5.5,d:520,rad:.4,k:'hook',grab:1}]]);
K2('bow0','눈 위 미끄럼','옆으로 미끄러지며 화살을 채운다','dash','ice',3.4,7.5,[[0,'dash',{l:3.4,T:.2,soft:1,live:1}],[.1,'ammo',{}]]);
K2('bow1','회오리 화살','맞은 적을 멀리 날린다','proj','wind',7,8.5,[[.1,'shot',{v:14,r:7,d:620,rad:.36,k:'arrow',big:1,kb:2.6}]]);
K2('bow2','불 덫','밟으면 터지는 불씨를 묻는다','pull','fire',3.5,8,[[.1,'trap',{at:1,r:.95,r1:1.8,d:820,T:20,m:'trap'}]]);
K2('scythe0','칼등 치기','앞의 적을 기절시킨다','thrust','wind',2.8,9.5,[[.12,'arc',{r:2.8,a:1.3,d:520,stun:.8}]]);
K2('scythe1','달빛 고리','바깥쪽이 더 아픈 고리','spin','petal',3.6,9,[[.15,'donut',{r:3.6,r0:2,d:860,in:.3}]]);
K2('scythe2','씨앗 뿌리기','느려지는 밭을 만든다','pull','venom',5,10,[[.1,'zone',{at:1,r:2.2,T:3.5,iv:.5,d:120,slow:.9,v:'venom'}]]);
K2('flail0','연막','모습을 감추고 빨라진다','dash','shadow',2,11,[[0,'buf',{k:'hide',T:2}],[0,'buf',{k:'haste',T:2}]]);
K2('flail1','장풍','바람 손바닥이 밀어낸다','proj','wind',5.5,8.5,[[.1,'shot',{v:11,r:5.5,d:620,rad:.7,k:'palm',th:1,kb:1.6}]]);
K2('flail2','숲의 숨결','둘레 동료가 회복한다','buff','petal',3,12,[[0,'zone',{r:2.5,T:3,iv:.5,d:60,heal:200,v:'petal'}]]);
K2('cestus0','어깨 치기','짧게 달려 부딪친다','thrust',null,3,7.5,[[0,'dash',{l:3,T:.18,d:620,stun:.4}]]);
K2('cestus1','물 구슬','따라가는 물 구슬을 날린다','proj','water',7,8.5,[[.08,'shot',{v:8,r:8,d:620,rad:.45,k:'bubble',hm:4,slow:1}]]);
K2('cestus2','힘 모으기','다음 공격이 두 배가 된다','buff','sand',2,10,[[0,'amb',{k:2}],[0,'buf',{k:'guard',T:.7}]]);
K2('daxe0','얼음 도끼','느리게 만드는 큰 도끼','proj','ice',6,8.5,[[.1,'shot',{v:10,r:6,d:720,rad:.55,k:'axe',th:1,slow:1.5}]]);
K2('daxe1','칼날 바퀴 세우기','제자리에서 바퀴가 돈다','spin','wind',4,9.5,[[.1,'zone',{at:1,r:1.5,T:2.6,iv:.3,d:150,v:'wind',orb:3,ok:'wpn'}]]);
K2('daxe2','땅 찍기','앞으로 땅이 갈라진다','quake','sand',4.5,9,[[.15,'line',{r:4.5,w:.6,d:760,stun:.4,fx:'bolt'}]]);
K2('scissor0','그림자 발톱','뒤로 물러나며 할퀸다','dash','shadow',3,7.5,[[0,'arc',{r:2.4,a:2,d:520,bleed:300}],[.06,'dash',{l:3,T:.2,back:1,soft:1}]]);
K2('scissor1','햇살 창','꿰뚫는 빛의 창 셋','proj','fire',7,8.5,[[.1,'shot',{n:3,sp:.16,v:14,r:7,d:380,rad:.28,k:'bolt',th:1}]]);
K2('scissor2','산탄','짧게 퍼지는 쇠구슬','multi','fire',3.6,8.5,[[.1,'shot',{n:7,sp:.13,v:13,r:3.6,d:190,rad:.2,k:'ember',kb:.5}]]);
K2('pilum0','방패 세우기','막으면서 창을 모은다','stance',null,2,10,[[0,'buf',{k:'guard',T:1.1}],[.2,'ammo',{}]]);
K2('pilum1','덩굴 타기','덩굴로 멀리 뛰어간다','leap','venom',5,9,[[0,'leap',{l:5,T:.5,h:2,r:1.3,d:420,slow:1}]]);
K2('pilum2','전사의 돌진','창을 앞세워 달린다','thrust','sand',4,8,[[0,'dash',{l:4,T:.26,d:720}]]);
K2('spear3','돌격 나팔','병사를 회복시키고, 모두가 빨라지며 강해진다','buff','holy',4,12,[[0,'rally',{h:.5}],[0,'buf',{k:'haste',T:3,R:5}],[0,'buf',{k:'buff',T:3,R:5}]]);
K2('whip3','뼈 감옥','고른 자리에서 뼈가 솟아 가둔다','pillar','shadow',6,10,[[.05,'at',{r:1.5,T:.5,d:640,stun:.9,fx:'cage'}]]);
K2('whip4','별의 걸음','별빛을 남기고 순식간에 옮겨 간다','dash','holy',4.2,8.5,[[0,'zone',{r:1.6,T:2,iv:.4,d:150,v:'holy'}],[.04,'blink',{l:4.2}]]);
K2('whip5','얼음 방패','얼음으로 몸을 감싸고 밀어낸다','stance','ice',2.4,11,[[0,'buf',{k:'guard',T:1}],[.1,'self',{r:2.4,d:420,kb:1.5,slow:1.2}]]);
K2('scissor3','터지는 화살','맞으면 크게 터진다','proj','fire',7.5,8.5,[[.1,'shot',{v:14,r:7.5,d:420,rad:.34,k:'arrow',big:1,ex2:{r:1.8,d:620,kb:.9}}]]);
K2('pilum3','로켓 뛰기','폭죽을 터뜨리고 뒤로 날아간다','dash','fire',4,8.5,[[0,'self',{r:2,d:640,kb:1.3}],[.02,'leap',{l:4,T:.36,h:1.5,r:.1,d:0,back:1}]]);
// 가까이서만 싸우는 튼튼한 영웅: 맞을 때마다 필살기가 아주 조금 찬다
const TK='gladius0 sica0 great0 great1 great2 axe0 axe1 axe2 hammer0 hammer1 cestus0 cestus2 flail0 daxe2'.split(' ');
// 겨냥 모양은 첫 동작에서 저절로 나온다
const aim=q=>{const g=k=>q.filter(a=>a[1]===k).map(a=>a[2]),F=(k,f)=>{const L=g(k);return L.length?f(L[0],L):null};return F('at',o=>({d:o.max,r:o.r,m:1}))||F('lob',o=>({d:o.max,r:o.r+(o.n>1?o.sp:0),m:1}))||F('leap',o=>o.back?null:({d:o.l,r:o.r,m:1}))||F('trap',o=>({r:o.r1,m:1}))||F('zone',o=>o.at?{r:o.r,m:1}:o.fol?{c:T2,r:o.r}:o.x?{l:o.x+(o.mv||0)*o.T+o.r*(o.mv?0:1),w:o.r*2}:null)||F('dash',(o,L)=>L.every(x=>x.soft)||o.back?null:{l:L.reduce((a,x)=>a+x.l,0)+.5,w:1.7,st:o.brk?0:1})||F('fan',(o,L)=>({c:Math.max(...L.map(x=>(x.n-1)*x.sp))+.45,r:Math.max(...L.map(x=>x.x+x.r))}))||F('pos',(o,L)=>({l:Math.max(...L.map(x=>x.x+x.r)),w:3.6}))||F('seek',(o,L)=>({l:Math.max(...L.map(x=>x.x))+1,w:3.4}))||F('shot',(o,L)=>{const n=o.n||1,f=Math.max((n-1)*(o.sp||0),...L.map(x=>Math.abs(x.off||0)*2));return f>.3?{c:f+.2,r:o.r}:{l:o.r,w:(n-1)*(o.par||0)+o.rad*2+.25,st:o.brk?0:1}})||F('nova',(o,L)=>({c:T2,r:Math.max(...L.map(x=>x.r))}))||F('line',(o,L)=>{const f=Math.max(...L.map(x=>Math.abs(x.off||0)*2));return f>.3?{c:f+.25,r:o.r}:{l:o.r,w:o.w*2+.3,st:o.brk?0:1}})||F('hit',(o,L)=>L.length>1||q.length>1?{l:Math.max(...L.map(x=>x.x+x.r),...g('line').map(x=>x.r)),w:o.r*1.7}:{p:o.x,r:o.r})||F('donut',(o,L)=>({c:T2,r:Math.max(...L.map(x=>x.r))}))||F('arc',(o,L)=>({c:Math.min(T2,o.a+2*Math.abs(o.off||0)),r:Math.max(...L.map(x=>x.r))}))||F('hunt',o=>({c:T2,r:o.R}))||F('storm',o=>({c:T2,r:o.R}))||F('self',(o,L)=>({c:T2,r:Math.max(...L.map(x=>x.r))}))||{c:T2,r:1.1}};
for(const h of HEROES){if(!h.a)throw Error('기술 없음 '+h.id);const fix=(o,r)=>{const m=aim(o.q);if(m.l>9)m.l=9;if(m.m&&!m.d)m.d=r;return m};h.a.aim=h.a.c.map(q=>{const m=aim(q);if(m.m&&!m.d)m.d=4;return m});if(h.a.c2)h.a.aim2=h.a.c2.map(aim);h.s.aim=fix(h.s,h.s.r);h.s2.aim=fix(h.s2,h.s2.r);h.u.aim=fix(h.u,h.u.r);
 const R=m=>m.l||(m.c?m.r:m.m?m.d:m.p+m.r);h.a.r=Math.max(...h.a.aim.map(R));h.a.minr=Math.min(...h.a.aim.map(R));h.a.shot=h.a.c[0].some(a=>a[1]==='shot')?h.a.c[0].find(a=>a[1]==='shot')[2].v:0;h.a.lob=h.a.c[0].some(a=>a[1]==='lob');h.far=h.a.r>=5;h.tk=TK.includes(h.id);h.a.dmg=Math.round(h.a.c.reduce((a,q)=>a+q.reduce((x,p)=>x+(p[2].d||0)*(p[2].n&&p[1]==='shot'&&p[2].par?1:p[2].n||1)*(p[2].ret?2:1)+(p[2].ex2?p[2].ex2.d:0),0),0)/h.a.c.length)}
