let VMC={},LM=[[],[]];
function mkLim(ds){const O=TW/2+22;LM=[new Array(N).fill(O),new Array(N).fill(O)];
for(let i=0;i<N;i++){let k=0,d=0;for(const h of[1,2,4,8]){const e=na(TA[(i+h)%N]-TA[(i-h+N)%N]),q=Math.abs(e)/(2*h*ds);if(q>k){k=q;d=e}}if(k>1e-5)LM[d>0?0:1][i]=cl(.7/k,TW/2+4.5,O)}
for(const a of LM){const m=a.map((_,i)=>{let v=O;for(let j=-8;j<=8;j++)v=Math.min(v,a[(i+j+N)%N]);return v});for(let i=0;i<N;i++){let t=0;for(let j=-6;j<=6;j++)t+=m[(i+j+N)%N];a[i]=t/13}}}
function sq(k,o){const a=Math.abs(o);if(a<=TW/2+4)return o;const sg=o<0?-1:1,Lm=LM[o<0?1:0][k];return sg*(a<=TW/2+22?TW/2+4+(a-TW/2-4)*(Lm-TW/2-4)/(18):Lm+(a-TW/2-22))}
/* Velocidad máxima segura por curva y por clase con el MISMO modelo físico: v²·κ = agarre lateral disponible
   (neumático con sensibilidad a la carga + carga aerodinámica), y frenada hacia atrás con la deceleración real (agarre + resistencia). */
const AIG=.90,AIB=.8,AGC={Hypercar:.90,LMP2:.90,GT3:.85};
/* Calibración por circuito: el perfil de velocidad de la IA se escala con un factor de curvatura «kc» (KCF) para que la vuelta de
   referencia del Hypercar coincida con el tiempo real del circuito (t.lap). kc>1 equivale a la microcurvatura, baches y cimas que la
   spline simplificada no recoge (p. ej. Nordschleife); kc<1 se limita a .93 para que la IA nunca pida más agarre del que hay.
   La IA real tarda ≈1,21× la vuelta teórica del perfil (aceleración finita, líneas, tráfico), de ahí ACF. */
const ACF=1.21;let KCF=1;
/* Línea de carrera de la IA: relajación de la trayectoria dentro del ancho de pista (camino más corto = curvas más abiertas, apex en el interior).
   RLN[i] = desplazamiento lateral (m) respecto al eje; RSG[i] = longitud real del tramo i→i+1 sobre esa línea. */
let RLN=[],RSG=[];
function mkLine(ds){const lim=TW/2-3.4,o=new Float64Array(N);
for(let it=0;it<320;it++)for(let i=0;i<N;i++){const a=(i+N-1)%N,b=(i+1)%N,xm=(P[a][0]+NV[a][0]*o[a]+P[b][0]+NV[b][0]*o[b])/2,ym=(P[a][1]+NV[a][1]*o[a]+P[b][1]+NV[b][1]*o[b])/2,t=(xm-P[i][0])*NV[i][0]+(ym-P[i][1])*NV[i][1];o[i]=cl(o[i]+1.2*(t-o[i]),-lim,lim)}
RLN=Array.from(o).map(x=>.88*x);const Q=RLN.map((x,i)=>[P[i][0]+NV[i][0]*x,P[i][1]+NV[i][1]*x]);RSG=Q.map((q,i)=>{const r=Q[(i+1)%N];return Math.hypot(r[0]-q[0],r[1]-q[1])});
return Q.map((q,i)=>{const a=Q[(i+N-1)%N],b=Q[(i+1)%N];return Math.atan2(b[1]-a[1],b[0]-a[0])})}
function mkVM(ds,tl,kc){const TL=mkLine(ds),K0=TL.map((_,i)=>{let L=0;for(let j=-5;j<5;j++)L+=RSG[(i+j+N)%N];return Math.abs(na(TL[(i+5)%N]-TL[(i+N-5)%N]))/L}),KB=K0.map((_,i)=>{let m=0;for(let j=-4;j<=4;j++)m=Math.max(m,K0[(i+j+N)%N]);return .5*m+.5*K0[i]});
const run=(f,only)=>{const KV=KB.map(x=>x*f),out={};
for(const k in VC){if(only&&k!==only)continue;const V=VC[k],E=EC[k],m=V.mnom,mg=m*G0,df=v=>.5*RHO*V.cla*v*v/mg,
aL=v=>AGC[k]*V.mu*(1-V.ls*df(v))*G0*(1+df(v))*.965,aA=v=>V.mu*(1-V.ls*df(v))*G0*(1+df(v)),aB=(v,kv)=>{const al=v*v*kv,A=AIB*aA(v);return Math.sqrt(Math.max(.01*A*A,A*A-al*al))+.5*RHO*V.cda*v*v/m};
const W=KV.map(kv=>{let v=V.vt;for(let j=0;j<8;j++)v=Math.min(V.vt,Math.sqrt(aL(v)/Math.max(kv,1e-4)));return v});
for(let r=0;r<3;r++)for(let i=N*2;i>=0;i--){const a=i%N,b=(i+1)%N;W[a]=Math.min(W[a],Math.sqrt(W[b]*W[b]+2*aB(W[b],KV[a])*ds))}
out[k]=W}return out};
let f=1;if(kc)f=kc;else if(tl){const T0=tl/ACF;let lo=.93,hi=2.6;for(let it=0;it<16;it++){f=(lo+hi)/2;const W=run(f,'Hypercar').Hypercar;let s=0;for(let i=0;i<N;i++)s+=ds/W[i];s>T0?hi=f:lo=f}f=(lo+hi)/2}
KCF=f;VMC=run(f)}
function tg(t){const u=1-t/100;return 1-.05*u-.15*Math.pow(Math.max(0,u-.7)/.3,2)}
