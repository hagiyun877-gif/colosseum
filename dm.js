// 어느 기기에서든 끝자리까지 같은 값이 나오는 셈. 친구 방에서 모두의 화면이 똑같이 움직이려면 꼭 필요하다
const PI=Math.PI,T=PI*2,LN2=Math.LN2,M=Math;
const sin=x=>{x-=M.round(x/T)*T;if(x>PI/2)x=PI-x;else if(x<-PI/2)x=-PI-x;const q=x*x;return x*(1+q*(-1/6+q*(1/120+q*(-1/5040+q*(1/362880+q*(-1/39916800+q*(1/6227020800-q/1307674368000)))))))};
const cos=x=>sin(x+PI/2);
const at=z=>{let k=1;for(let i=0;i<2;i++){z=z/(1+M.sqrt(1+z*z));k*=2}const q=z*z;return k*z*(1+q*(-1/3+q*(1/5+q*(-1/7+q*(1/9+q*(-1/11+q*(1/13+q*(-1/15+q/17))))))))};
const atan2=(y,x)=>{const a=M.abs(x),b=M.abs(y);if(a===0&&b===0)return 0;const r=a>=b?at(b/a):PI/2-at(a/b),q=x<0?PI-r:r;return y<0?-q:q};
const exp=x=>{const k=M.round(x/LN2),r=x-k*LN2;let s=1,t=1;for(let i=1;i<14;i++){t*=r/i;s+=t}let n=M.abs(k),p=1;while(n-->0)p*=2;return k<0?s/p:s*p};
const log=x=>{let k=0;while(x>1.5){x/=2;k++}while(x<.75){x*=2;k--}const z=(x-1)/(x+1),q=z*z;let s=0,t=z;for(let i=1;i<26;i+=2){s+=t/i;t*=q}return 2*s+k*LN2};
export const DM={PI,LN2,sin,cos,atan2,exp,log,pow:(a,b)=>a<=0?0:exp(b*log(a)),hypot:(a,b=0,c=0)=>M.sqrt(a*a+b*b+c*c),sqrt:M.sqrt,abs:M.abs,min:M.min,max:M.max,floor:M.floor,ceil:M.ceil,round:M.round,sign:M.sign};
