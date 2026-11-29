function build(t){const A=t.p,n=A.length,Q=[];let pl=0;A.forEach((q,i)=>pl+=Math.hypot(q[0]-A[(i+1)%n][0],q[1]-A[(i+1)%n][1]));const KF=t.L/pl,SG=cl(t.L/1400,9,14);AVGV=t.km*1000/t.lap;
for(let i=0;i<n;i++){const a=A[(i+n-1)%n],b=A[i],c=A[(i+1)%n],d=A[(i+2)%n];const K=Math.max(1,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*KF/SG));for(let k=0;k<K;k++){const s=k/K,s2=s*s,s3=s2*s;Q.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*s+(2*a[j]-5*b[j]+4*c[j]-d[j])*s2+(3*b[j]-a[j]-3*c[j]+d[j])*s3)))}}
N=Q.length;let len=0;for(let i=0;i<N;i++){const q=Q[(i+1)%N];len+=Math.hypot(q[0]-Q[i][0],q[1]-Q[i][1])}
const f=t.L/len;Q.forEach(q=>{q[0]*=f;q[1]*=f});P=Q;const ds=t.L/N;TA=[];NV=[];
for(let i=0;i<N;i++){const a=P[(i+N-1)%N],b=P[(i+1)%N],x=Math.atan2(b[1]-a[1],b[0]-a[0]);TA.push(x);NV.push([-Math.sin(x),Math.cos(x)])}
mkVM(ds,t.lap*.995,t.kc);VM=VMC.Hypercar;mkLim(ds);MB=[Math.min(...P.map(q=>q[0])),Math.min(...P.map(q=>q[1])),Math.max(...P.map(q=>q[0])),Math.max(...P.map(q=>q[1]))]}
function mk(d,k,pl){const idx=(N*2-8-k*6)%N,lat=(k%2?1:-1)*9,q=P[idx];
return{x:q[0]+NV[idx][0]*lat,y:q[1]+NV[idx][1]*lat,vx:0,vy:0,a:TA[idx],av:0,st:0,idx,lap:-1,ls:0,best:0,dmg:0,fuel:100,tire:100,eng:100,et:78,ef:pl?1:.85+Math.random()*.5,fl0:100,pit:0,d:0,pl,cls:d[0],name:d[1],col:d[2],top:d[3],acc:d[4],num:pl?1:10+k*7%80,skill:.86+Math.random()*.12,lane:(Math.random()-.5)*20,avoid:0,br:0}}
