function ai(c,dt){const sp=c.vx*Math.cos(c.a)+c.vy*Math.sin(c.a),lk=(c.idx+1+Math.round((10+Math.max(0,sp)*.55)/DS))%N,q=P[lk];let av=0;
for(const o of cars){if(o===c)continue;const dx=o.x-c.x,dy=o.y-c.y,dd=dx*dx+dy*dy;if(dd<900&&dx*Math.cos(c.a)+dy*Math.sin(c.a)>0){const lat=dx*(-Math.sin(c.a))+dy*Math.cos(c.a);if(Math.abs(lat)<8)av+=lat>0?-9:9}}
c.avoid+=(cl(av,-12,12)-c.avoid)*Math.min(1,3*dt);const off=cl((RLN[lk]||0)+c.lane*.35+Math.sin(T*.3+c.num)*2+c.avoid,-TW*.42,TW*.42);
const da=na(Math.atan2(q[1]+NV[lk][1]*off-c.y,q[0]+NV[lk][0]*off-c.x)-c.a),vt=Math.min((VMC[c.cls]||VM)[(c.idx+2+Math.round(Math.max(0,sp)*.2/DS))%N]*c.skill,vtopOf(c));
step(c,dt,purs(c,q[0]+NV[lk][0]*off,q[1]+NV[lk][1]*off),(sp<vt*.995?1:0)*aiThr(c,sp),aiBrk(c,sp>vt?cl((sp/vt-1)*20,0,1):0))}
function update(dt){if(state==='count'){cd-=dt;if(cd<=0){state='race'}return}
clock+=dt*sc;T+=dt;
for(const c of cars){if(c.rm){mpRemote(c,dt)}else if(c.pl){const e=state==='end';if(c.pm)pilot(c,dt);else step(c,dt,inp.r-inp.l,e?0:inp.g,e?.4:inp.b)}else if(c.pm)pilot(c,dt);else{botDecide(c);ai(c,dt)}near(c);if(c.rm){if(c.rl>=-1){c.lap=c.rl;c.best=c.rb}}else if(!c.pm)wall(c)}
for(let i=0;i<cars.length;i++)for(let j=i+1;j<cars.length;j++)collide(cars[i],cars[j]);for(const c of cars)if(c.preq&&!c.pm&&!c.rm&&state==='race'){const dd=((PIT.E0-c.idx)%N+N)%N;if(dd>0&&dd<45){if(Math.hypot(c.vx,c.vy)>28){c.vx*=1-1.5*dt;c.vy*=1-1.5*dt}}else if(dd>N-5||dd===0){c.pm=1;c.pits=(c.pits||0)+1;if(c.pl)toast('Entrando a boxes')}}
for(let i=part.length-1;i>=0;i--){const p=part[i];p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t)p.vx*=1-(p.t===2?3:1.5)*dt,p.vy*=1-(p.t===2?3:1.5)*dt;p.l-=dt;if(p.l<=0)part.splice(i,1)}
shake*=Math.max(0,1-6*dt);rank=cars.slice().sort((a,b)=>(b.lap*N+b.idx)-(a.lap*N+a.idx));
const m=me,sp=Math.hypot(m.vx,m.vy);m.pit=0;
if(state==='race'&&clock>=dur){state='end';const r=rank,pi=r.indexOf(m)+1;$('sum').textContent='Terminas en la posición '+pi+' de '+r.length+' con '+Math.max(0,m.lap)+' vueltas. Mejor vuelta: '+(m.best?fmt(m.best):'—')+'.';
showPodium(r,m);setTimeout(()=>$('end').classList.remove('hide'),1800)}}
