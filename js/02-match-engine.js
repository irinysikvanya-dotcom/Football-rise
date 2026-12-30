// ===== МАТЧ =====
let HALF=150;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),len=Math.hypot,rnd=()=>Math.random()-.5;
const input={x:0,y:0,sprint:false,charge:0};const keys={};
let M=null;
const dir=t=>(t?-1:1)*(M.half===1?1:-1);
const px=p=>p.m.position.x,pz=p=>p.m.position.z;
const dist=(p,x,z)=>len(px(p)-x,pz(p)-z);
let team=t=>M.ps.filter(p=>p.t===t&&!p.out);
const near=(list,x,z)=>list.reduce((a,b)=>dist(b,x,z)<dist(a,x,z)?b:a);

function startMatch(){
 clear();const hi=fixture&&!fixture.epl?[0,2,6,9][POS.indexOf(P().pos)]:9;M={rec:[],clip:[],tick:0,zoom:1,ps:[],half:1,clock:0,score:[0,0],state:'play',wait:0,poss:0,counter:0,press:[[],[]],owner:null,last:0,cam:0,b:{x:0,y:.22,z:0,vx:0,vy:0,vz:0},ctrl:null,auto:false};
 for(const t of[0,1])FORMS[t?Store.data.foe:Store.data.form].forEach(([x,z],i)=>{
  const d=!t&&i===hi?hero():Object.assign(newPlayer(),{num:i+1,last:'',hair:(i+t)%5,...(fixture?{shorts:fixture.c[t].c2,trim:fixture.c[t].c2}:{}),shirt:i?(fixture?fixture.c[t].c1:t?'#3a86ff':'#e63946'):(t?'#ff8c42':'#2ec4b6'),stats:Object.fromEntries(Object.keys(STATS).map(k=>[k,(fixture?fixture.c[t].r-10:52)+Math.random()*20|0]))});
  if(!i)M.used=new Set();const own=!t&&i===hi,look=own&&d.look?d.look:teamLook((fixture?fixture.c[t].name:'t'+t)+i,!i?'gk':i===2||i===3?'cb':Math.abs(z)>20&&x>-25?'wing':'',M.used);if(own){d.look=look;M.used.add([look.head,look.hair,look.beard].join())}
  const m=add({...d,look,gk:!i,cap:i===6},x,z,0);m.scale.setScalar(1.25*look.h/180);m.rotation.order='YXZ';
  M.ps.push({m,t,i,s:d.stats,hx:x,hz:z,vx:0,vz:0,face:0,cool:0,stun:0,kick:0,slide:0,dive:0,skill:0,think:0,phase:0,stam:1,seen:0,g:0,a:0,pa:0,tk:0,sv:0})});
 M.hero=M.ps[hi];M.ctrl=M.ps[hi];
 M.ring=mesh(new THREE.RingGeometry(.9,1.2,24),new THREE.MeshBasicMaterial({color:'#ffd23f',side:2}));M.ring.rotation.x=-Math.PI/2;actors.push(M.ring);
 ball.scale.setScalar(1.25);if(fixture&&fixture.sub){M.half=2;M.clock=HALF/3;M.score=[...fixture.sub]}kickoff(0);camMode(true);
}
function place(p,x,z){p.m.position.set(x,0,z);p.vx=p.vz=0;p.slide=p.dive=p.stun=p.kick=0;p.m.rotation.x=p.m.rotation.z=0}
function setBall(x,z){Object.assign(M.b,{x,y:.44,z,vx:0,vy:0,vz:0})}
function kickoff(t){
 for(const p of M.ps){const d=dir(p.t);place(p,p.hx*d,p.hz*d);p.face=d>0?Math.PI/2:-Math.PI/2}
 restart('Начальный удар',t,0,0);
}
function restart(type,t,x,z){
 let taker=type==='Удар от ворот'?M.ps[t*11]:type==='Пенальти'||type==='Начальный удар'?M.ps[t*11+9]:near(team(t).filter(p=>p.i),x,z);
 if(taker.out)taker=near(team(t).filter(p=>p.i),x,z);
 M.state='restart';M.r={type,t,taker};M.wait=0;M.owner=taker;M.last=t;input.charge=0;setBall(x,z);
 const d=dir(t),corner=type==='Угловой';
 place(taker,x-(type==='Аут'?0:d*(corner?-.7:1.1)),z+(corner?Math.sign(z)*.6:0));
 taker.face=Math.atan2(corner||type==='Аут'?-x*.1:d,corner||type==='Аут'?-z:0);
 if(corner)team(t).slice(7).filter(p=>p!==taker).forEach((p,i)=>place(p,d*(41+i*2),(i-1)*5));
 for(const p of M.ps){if(p===taker)continue;
  if(type==='Пенальти'){if(p.t!==t&&!p.i)place(p,d*52,0);else if(Math.abs(px(p))>34&&Math.sign(px(p))===Math.sign(x))place(p,d*(33-Math.random()*5),pz(p))}
  else{const q=dist(p,x,z),min=type==='Аут'?3:9;if(q<min){const a=q>.1?Math.atan2(pz(p)-z,px(p)-x):d>0?Math.PI:0;place(p,cl(x+Math.cos(a)*min,-52,52),cl(z+Math.sin(a)*min,-33,33))}}}
 if(t===0)M.ctrl=taker;
 msg(type+(t?' — соперник':' — ваш: PASS, SHOOT или THROUGH'));
}
function msg(s){const e=$('msg');if(e)e.textContent=s}

function release(p,vx,vy,vz){
 const b=M.b;if(M.state==='restart'){M.state='play';msg('')}
 b.x=px(p)+Math.sin(p.face)*.9;b.z=pz(p)+Math.cos(p.face)*.9;if(M.r&&M.r.taker===p){b.x=cl(b.x,-52.3,52.3);b.z=cl(b.z,-33.8,33.8);M.r=null}
 Object.assign(b,{vx,vy,vz,s:M.spin||0});M.spin=0;M.recv=null;p.power=len(vx,vz);if(M.kicker!==p){M.helper=M.kicker;M.kicker=p}M.owner=null;M.last=p.t;p.cool=.45;p.kick=.3;p.face=Math.atan2(vx,vz);
}
function aimDir(p){const w=world();return p===M.ctrl&&!M.auto&&len(w.x,w.z)>.2?Math.atan2(w.x,w.z):p.face}
function pass(p,through,to){
 const a=aimDir(p),d=dir(p.t),score=q=>Math.cos(Math.atan2(px(q)-px(p),pz(q)-pz(p))-a)*2-dist(q,px(p),pz(p))/50+(through?px(q)*d/80:0);
 to=to||team(p.t).filter(q=>q!==p&&q.i).reduce((x,y)=>score(y)>score(x)?y:x);
 let x=px(to)+to.vx*.6+(through?d*9:0),z=pz(to)+to.vz*.6;x=cl(x,-50,50);
 const q=dist(p,x,z),v=cl(q*.75+9,11,29),g=Math.atan2(x-px(p),z-pz(p))+rnd()*(100-p.s.pass)*.0025*lv(p).err,lob=q>30||(M.r&&M.r.type==='Угловой');
 release(p,Math.sin(g)*v*(lob?.7:1),lob?cl(q*.25,5,10):.6,Math.cos(g)*v*(lob?.7:1));
 if(p.t===0)M.ctrl=to;M.recv=to;M.rt=3;
}
function shoot(p,power){
 const d=dir(p.t),w=world(),user=p===M.ctrl&&!M.auto;
 const aim=aimShot(p,user),tz=aim.side?aim.side*d*2.8:user&&Math.abs(w.z)>.25?Math.sign(w.z)*3:(M.ps[(1-p.t)*11].m.position.z>0?-2.7:2.7)*(.5+Math.random()*.5);
 const v=16+power*(11+p.s.shot*.07);M.spin=rnd()*(aim.side?.1:power<.55?1.4:.4);const g=Math.atan2(d*52.5-px(p),tz-pz(p))+M.spin*len(d*52.5-px(p),pz(p))/v*.5+rnd()*(100-p.s.shot)*.003*(.5+power)*lv(p).err;
 const T=len(d*52.5-px(p),tz-pz(p))/v*1.08,ty=aim.h>0?2.05:aim.h<0?.44:1.15;
 const vy=aim.h<0?.3:Math.max(.5,(ty-.44+7*T*T)/T)*(1+rnd()*(100-p.s.shot)*.004*(.4+power)*lv(p).err);
 release(p,Math.sin(g)*v,vy,Math.cos(g)*v);
}
function tackle(p){
 if(p.stun>0||p.slide>0||M.state!=='play'||M.owner===p)return;
 p.slide=.45;p.done=false;const o=M.owner,b=M.b,a=len(b.x-px(p),b.z-pz(p))<5?Math.atan2(b.x-px(p),b.z-pz(p)):p.face;
 p.face=a;p.vx=Math.sin(a)*11;p.vz=Math.cos(a)*11;
}
function tackleHit(p){
 const o=M.owner;if(!o||o.t===p.t||p.done||dist(p,px(o),pz(o))>1.7)return;p.done=true;
 if(o.skill>0&&Math.random()<o.s.drib/110){p.stun=.8;return}
 const behind=Math.cos(p.face-o.face)>.6;
 if(Math.random()<(behind?.4:.05)){
  const x=cl(px(o),-51,51),z=cl(pz(o),-33,33),d=dir(o.t),pen=x*d>36&&Math.abs(z)<20.1;
  restart(pen?'Пенальти':'Штрафной',o.t,pen?d*41.5:x,pen?0:z);return}
 if(Math.random()<.55+(p.s.def-o.s.drib)/150+(p.s.str-o.s.str)/300){p.tk++;M.owner=null;M.last=p.t;o.cool=.8;o.stun=.4;Object.assign(M.b,{vx:Math.sin(p.face)*7+rnd()*3,vz:Math.cos(p.face)*7+rnd()*3,vy:1})}
 else p.stun=.7;
}
function skill(p){if(M.owner!==p||p.skill>0||M.state!=='play')return;p.skill=.7;p.trick=Math.random()*3|0;const s=Math.random()<.5?-1:1,f=p.face;p.vx=Math.sin(f)*7+Math.cos(f)*s*6;p.vz=Math.cos(f)*7-Math.sin(f)*s*6}
function switchPlayer(){const l=team(0).filter(p=>p.i&&p!==M.ctrl);M.ctrl=near(l,M.b.x+M.b.vx*.3,M.b.z+M.b.vz*.3)}

// действия кнопок и клавиш
function act(a,down){
 if(!M||M.state==='over'||M.state==='break')return;const p=M.ctrl,has=M.owner===p,ready=M.state==='play'||(M.state==='restart'&&M.r.taker===p&&M.wait>.4);
 if(a==='sprint'){input.sprint=down;return}
 if(a==='shoot'){if(down){if(has&&ready)input.charge=.01;else tackle(p)}else if(input.charge){if(has&&ready)shoot(p,Math.min(input.charge,1));input.charge=0}return}
 if(!down)return;
 if(a==='switch')switchPlayer();
 else if(a==='tackle')tackle(p);
 else if(a==='skill')has?skill(p):tackle(p);
 else if(has&&ready)pass(p,a==='through');
 else if(a==='pass')tackle(p);
}
function world(){
 let x=input.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),y=input.y+(keys.KeyS?1:0)-(keys.KeyW?1:0);
 const s=Math.sin(cam.yaw),c=Math.cos(cam.yaw),n=Math.max(1,len(x,y));x/=n;y/=n;
 return{x:c*x+s*y,z:-s*x+c*y};
}

function movePlayer(p,dt){
 if(p.out){p.m.position.set((p.t?8:-8)+p.i,0,-42);p.vx=p.vz=0;return}
 p.cool-=dt;p.stun-=dt;p.kick-=dt;p.skill-=dt;p.dive-=dt;
 let mx=0,mz=0,k=1,sprint=false;const user=p===M.ctrl&&!M.auto&&!p.t;
 const frozen=M.state==='restart'||p.stun>0;
 if(p.dv){p.vx=0;p.vz=p.dv.t<p.dv.dur?p.dv.dz*p.dv.v:0;mz=p.vz}
 else if(M.state==='goal'){[mx,mz]=party(p)}
 else if(M.state==='restart'){if(user&&M.r.taker===p){const w=world();if(len(w.x,w.z)>.2)p.face=Math.atan2(w.x,w.z)}}
 else if(p.slide>0){p.slide-=dt;tackleHit(p);if(p.slide<=0)p.stun=Math.max(p.stun,p.sl?.7:.08)}
 else if(!frozen){
  if(M.recv===p&&!M.owner){[mx,mz]=meet(p)}else if(user){let w=world();if(!p.i){const a=keeper(p,dt);if(len(w.x,w.z)<.2)w={x:a[0]*a[2],z:a[1]*a[2]}}mx=w.x;mz=w.z;sprint=(input.sprint||keys.ShiftLeft||keys.ShiftRight)&&p.stam>.05}
  else{[mx,mz,k]=think(p,dt);mx*=k;mz*=k}
 }
 p.stam=cl(p.stam+dt*(sprint?-.12+p.s.stam*.0007:.07),0,1);
 const max=lv(p).spd*(5+p.s.speed*.035)*(sprint?1.35:1)*(M.owner===p?.96:1),acc=(10+p.s.accel*.14)*dt*(p.slide>0?.3:1);
 const dx=mx*max-p.vx,dz=mz*max-p.vz,q=len(dx,dz),f=q>acc?acc/q:1;
 if(p.dv){p.vz=mz}else if(p.slide<=0){const br=p.vx*mx+p.vz*mz<0?1.5:1;p.vx+=dx*f*br;p.vz+=dz*f*br}
 const m=p.m;m.position.x=cl(px(p)+p.vx*dt,-55,55);m.position.z=cl(pz(p)+p.vz*dt,-36,36);
 const v=len(p.vx,p.vz);
 if(v>.6&&p.slide<=0){let a=Math.atan2(p.vx,p.vz)-p.face;a=Math.atan2(Math.sin(a),Math.cos(a));p.face+=cl(a,-9*dt,9*dt)}
 if(M.owner!==p&&v<1.6&&p.kick<=0&&p.slide<=0)p.face=Math.atan2(M.b.x-px(p),M.b.z-pz(p));
 animate(p,dt);
}
function moveBall(dt){
 const b=M.b,o=M.owner;
 if(o){const r=.8+Math.abs(Math.sin(o.phase*.5))*(len(o.vx,o.vz)>8?1:.35);b.vx=o.vx;b.vz=o.vz;b.vy=0;b.s=0;b.y=o.i?.44:o.dv?o.m.position.y+.6:1.5;
  if(!o.i){b.x=px(o)+Math.sin(o.face)*.5;b.z=pz(o)+(o.dv?o.dv.side*dir(o.t)*1.4:0)}else if(M.state==='play'){b.x=px(o)+Math.sin(o.face)*r;b.z=pz(o)+Math.cos(o.face)*r}}
 else{
  const sp=b.s||0,vx=b.vx;b.vx-=sp*b.vz*dt;b.vz+=sp*vx*dt;b.s=sp*Math.exp(-.5*dt);b.vy-=14*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
  if(b.y<.44){b.y=.44;b.vy=b.vy<-2?-b.vy*.55:0}
  const k=Math.exp(-(b.y<.5?(weather==='rain'?.5:.7):.12)*dt);b.vx*=k;b.vz*=k;
  for(const gx of[-52.5,52.5])for(const gz of[-3.66,3.66]){const x=b.x-gx,z=b.z-gz,q=len(x,z);
   if(q<.52&&b.y<2.7&&q>0){const nx=x/q,nz=z/q,n=b.vx*nx+b.vz*nz;if(n<0){b.vx-=1.7*n*nx;b.vz-=1.7*n*nz}b.x=gx+nx*.52;b.z=gz+nz*.52;if(n<-4)sfx.post()}}
  if(Math.abs(b.z)<3.66)for(const gx of[-52.5,52.5]){const x=b.x-gx,y=b.y-2.44,q=len(x,y);
   if(q<.45&&q>0){const nx=x/q,ny=y/q,n=b.vx*nx+b.vy*ny;if(n<0){b.vx-=1.7*n*nx;b.vy-=1.7*n*ny;sfx.post()}b.x=gx+nx*.45;b.y=2.44+ny*.45}}
 }
 // приём мяча и сейвы
 if(!o&&M.state==='play')for(const p of M.ps){
  if(p.cool>0||p.stun>0)continue;const q=dist(p,b.x,b.z),gk=!p.i;
  if(gk?reach(p,b):q<(p.t===M.last?1.3:.8)&&b.y<3.1){
   if(!gk&&b.y>1.05&&aerial(p))break;if(!gk&&b.y>2)continue;
   if(gk){if(M.last!==p.t&&len(b.vx,b.vz)>12)p.sv++;if(!saveBall(p))continue}
   else if(len(b.vx,b.vz)>22&&p!==M.recv){b.vx*=-.3;b.vz*=-.3;p.cool=.3;M.last=p.t;continue}
   const k=M.kicker;if(k&&k!==p){if(k.t===p.t)k.pa++;else p.tk++;if(k.t!==p.t)M.kicker=M.helper=null}M.owner=p;M.last=p.t;p.think=gk?1.1:lv(p).react;if(!p.t&&p.i)M.ctrl=p;break}
 }
 // голы и выход за пределы
 if(M.state!=='play')return;
 const sx=Math.sign(b.x),sz=Math.sign(b.z),attacker=dir(0)===sx?0:1;
 if(Math.abs(b.x)>52.72){
  if(Math.abs(b.z)<3.66&&b.y<2.6){M.score[attacker]++;const k=M.kicker;M.star=k&&k.t===attacker?k:null;M.ps.forEach(p=>p.arrived=false);if(k&&k.t===attacker){k.g++;if(M.helper&&M.helper!==k&&M.helper.t===attacker)M.helper.a++}M.kicker=M.helper=null;M.scorer=attacker;M.state='goal';M.clip=M.rec.slice(-90);M.wait=0;M.owner=null;msg('ГОЛ!');board()}
  else if(M.last===attacker)restart('Удар от ворот',1-attacker,sx*47,sz*6);
  else restart('Угловой',attacker,sx*52,sz*33.5);
 }else if(Math.abs(b.z)>34.22)restart('Аут',1-M.last,cl(b.x,-51,51),sz*34);
}
function step(dt){
 if(M.state==='over'||M.state==='break'||M.state==='pause')return;
 if(M.state==='replay')return replay(dt);
 if(input.charge){input.charge+=dt*1.4}
 if(M.state==='goal'){M.wait+=dt;const b=M.b;if(Math.abs(b.x)>54.3)b.vx=b.vz=0;if(M.wait>3){startReplay();return}}
 else M.clock+=dt;
 if(M.state==='restart'){M.wait+=dt;const t=M.r.taker;
  if(M.wait>((t.t&&!M.c2)||M.auto||(M.lock&&t!==M.lock)?1.4:9)){if(M.r.type==='Пенальти')shoot(t,.6);else pass(t,false)}}
 tactics(dt);
 for(const p of M.ps)movePlayer(p,dt);
 for(let i=0;i<22;i++)for(let j=i+1;j<22;j++){const a=M.ps[i].m.position,c=M.ps[j].m.position,x=c.x-a.x,z=c.z-a.z,q=len(x,z);
  if(q<1&&q>0){const k=(1-q)/q/2;a.x-=x*k;a.z-=z*k;c.x+=x*k;c.z+=z*k;const A=M.ps[i],B=M.ps[j],nx=x/q,nz=z/q,rel=(B.vx-A.vx)*nx+(B.vz-A.vz)*nz;if(rel<0){const w=A.s.str/(A.s.str+B.s.str);A.vx+=rel*nx*(1-w);A.vz+=rel*nz*(1-w);B.vx-=rel*nx*w;B.vz-=rel*nz*w}}}
 moveBall(dt);record();M.rt-=dt;if(M.owner||M.state!=='play'||M.rt<=0)M.recv=null;
 if(M.clock>=HALF+(M.added||0)&&M.state==='play'){
  if(M.half===1){M.state='break';overlay('Перерыв','Второй тайм','half')}
  else{M.state='over';fixture?overlay('Матч окончен','Итоги матча','cend'):overlay('Матч окончен','Сыграть ещё','again')}
 }
}
function secondHalf(){M.half=2;M.clock=0;$('over').innerHTML='';kickoff(1);camMode(true)}
function overlay(title,label,a){$('over').innerHTML=`<div class="modal"><h2>${title}</h2><p>Вы ${M.score[0]} : ${M.score[1]} Соперник</p><button class="main" data-act="${a}">${label}</button>${a==='resume'?`<button data-act="form">Схема: ${Store.data.form}</button>`+back:''}</div>`}
function camMode(keep){
 if(!keep&&M.state!=='restart')return;
 const tall=innerWidth<innerHeight,[r,pitch]=[[tall?34:40,.7],[tall?52:60,.85],[tall?95:100,1.45]][M.cam];
 M.zoom=1;view(M.b.x,0,M.b.z,r*.9,tall?-dir(0)*Math.PI/2:0,pitch);
}
function matchUI(){
 const btn=(a,l)=>`<button data-pad="${a}">${l}</button>`;
 ui.innerHTML=`<div class="mhud"><div id="score"></div></div><div id="msg" class="toast"></div><div class="top"><button data-act="cam" aria-label="Камера"><svg viewBox="0 0 24 24"><path d="M3 7h11a1 1 0 0 1 1 1v2l6-3v10l-6-3v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z"/></svg></button><button data-act="pause" aria-label="Пауза"><svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg></button></div>
<div id="stick"><i></i></div><div id="pw"><i></i></div><div class="pad atk">${btn('skill','ДРИБЛИНГ')}${btn('sprint','СПРИНТ')}${btn('pass','ПАС')}${btn('shoot','УДАР')}${btn('tackle','ОТБОР')}${btn('switch','СМЕНА')}${btn('slide','ПОДКАТ')}</div><div id="over"></div>`;
 const st=$('stick'),knob=st.firstChild;let id=null;
 const move=e=>{if(e.pointerId!==id)return;const r=st.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/R,y=(e.clientY-r.top-R)/R;const n=Math.max(1,len(x,y));input.x=x/=n;input.y=y/=n;knob.style.transform=`translate(${x*R*.7}px,${y*R*.7}px)`};
 const end=e=>{if(e.pointerId!==id)return;id=null;input.x=input.y=0;knob.style.transform=''};
 st.onpointerdown=e=>{e.preventDefault();id=e.pointerId;st.setPointerCapture(id);move(e)};st.onpointermove=move;st.onpointerup=st.onpointercancel=end;
 ui.querySelectorAll('[data-pad]').forEach(b=>{const a=b.dataset.pad;
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);act(a,true)};
  b.onpointerup=b.onpointercancel=()=>act(a,false)});
}
const KEYMAP={KeyJ:'pass',KeyK:'shoot',KeyL:'through',Space:'skill',Tab:'switch',ShiftLeft:'sprint',ShiftRight:'sprint'};
addEventListener('keydown',e=>{if(current!=='quick')return;if(KEYMAP[e.code]||/^Key[WASD]$/.test(e.code))e.preventDefault();if(e.repeat)return;keys[e.code]=true;if(KEYMAP[e.code])act(KEYMAP[e.code],true)});
addEventListener('keyup',e=>{keys[e.code]=false;if(current==='quick'&&KEYMAP[e.code])act(KEYMAP[e.code],false)});
const resetInput=()=>{input.x=input.y=input.charge=0;input.sprint=false;for(const k in keys)keys[k]=false};
addEventListener('blur',resetInput);

Screens.quick={enter(){resetInput();matchUI();startMatch()},
 tick(dt){
  step(dt/2);step(dt/2);
  const b=M.b,c=M.ctrl;ball.position.set(b.x,b.y-.16,b.z);const v=len(b.vx,b.vz);if(v>.3&&M.state!=='replay'){ball.rotateOnWorldAxis(new THREE.Vector3(b.vz/v,0,-b.vx/v),v*dt/.28);ball.rotateOnWorldAxis(new THREE.Vector3(0,1,0),(b.s||0)*dt*9)}
  shadows3d();const z=Math.abs(b.x)>32?.82:1,nz=M.zoom+(z-M.zoom)*Math.min(1,dt*2);cam.r*=nz/M.zoom;M.zoom=nz;
  M.ring.position.set(px(c),.04,pz(c));M.ring.scale.setScalar(1+Math.min(input.charge,1)*.8);
  if(M.state==='replay')view(b.x,1,b.z,17,(innerWidth<innerHeight?-dir(M.scorer)*1.57:0)+Math.sin(M.ri*.02)*.6,.17);
  const k=1-Math.exp(-4*dt);cam.t.x+=(b.x-cam.t.x)*k;cam.t.z+=(b.z-cam.t.z)*k;
  board();
 }};

// ===== ИИ КОМАНД, ТАКТИКА, ВРАТАРИ =====
const FORMS=Object.fromEntries(Object.entries({
'4-3-3':'-33,-22 -37,-8 -37,8 -33,22 -18,-14 -22,0 -18,14 -7,-23 -3,3 -7,23',
'4-4-2':'-33,-22 -37,-8 -37,8 -33,22 -18,-23 -21,-8 -21,8 -18,23 -4,-7 -3,7',
'4-2-3-1':'-33,-22 -37,-8 -37,8 -33,22 -25,-8 -25,8 -12,-20 -12,0 -3,3 -12,20',
'3-5-2':'-37,-12 -39,0 -37,12 -20,-27 -22,-9 -26,0 -22,9 -20,27 -4,-7 -4,7',
'4-1-4-1':'-33,-22 -37,-8 -37,8 -33,22 -27,0 -15,-22 -16,-8 -16,8 -3,0 -15,22'
}).map(([k,v])=>[k,[[-49,0],...v.split(' ').map(q=>q.split(',').map(Number))]]));
const LEVELS={easy:{name:'EASY',react:.7,spd:.86,err:2.2,tackle:.25,press:1,save:.55},
 normal:{name:'NORMAL',react:.4,spd:.96,err:1,tackle:.55,press:1,save:.78},
 hard:{name:'HARD',react:.2,spd:1.04,err:.55,tackle:.9,press:2,save:.93}};
const lv=p=>p.t?LEVELS[Store.data.level]||LEVELS.normal:LEVELS.normal;
const ai=p=>p!==M.ctrl||p.t||M.auto;

// траектория мяча через t секунд
function predict(t){const b=M.b,k=b.y<.5?.7:.12,f=(1-Math.exp(-k*t))/k;return{x:b.x+b.vx*f,z:b.z+b.vz*f,y:Math.max(.44,b.y+b.vy*t-7*t*t)}}
// свободное пространство и чистота линии паса
const space=(t,x,z)=>team(1-t).reduce((m,q)=>Math.min(m,dist(q,x,z)),30);
function lane(t,x1,z1,x2,z2){const dx=x2-x1,dz=z2-z1,L=dx*dx+dz*dz||1;
 return team(1-t).reduce((m,q)=>{const u=cl(((px(q)-x1)*dx+(pz(q)-z1)*dz)/L,.1,1);return Math.min(m,dist(q,x1+dx*u,z1+dz*u))},30)}

function tactics(dt){
 const t=M.owner?M.owner.t:M.last;
 if(t!==M.poss){M.poss=t;M.counter=M.b.x*dir(t)<0?4:0}
 M.counter-=dt;
 M.press=[0,1].map(s=>{
  const l=team(s).filter(p=>p.i&&ai(p)&&p.stun<=0),want=M.owner?M.owner.p:null;
  if(M.owner&&M.owner.t===s)return[];
  if(M.owner){const o=M.owner;return l.sort((a,c)=>dist(a,px(o),pz(o))-dist(c,px(o),pz(o))).slice(0,lv({t:s}).press)}
  const when=p=>{for(let u=0;u<3;u+=.2){const q=predict(u);if(q.y<2&&dist(p,q.x,q.z)<=u*7+1){p.meet=q;return u}}p.meet=predict(3);return 3+dist(p,p.meet.x,p.meet.z)/7};
  l.forEach(p=>p.eta=when(p));return l.sort((a,c)=>a.eta-c.eta).slice(0,1)});
}
function bestPass(p){
 const d=dir(p.t);let best=null,score=-9;
 for(const q of team(p.t)){if(q===p||!q.i||isOff(q))continue;const L=dist(q,px(p),pz(p));if(L<5||L>40)continue;
  const s=(px(q)-px(p))*d*(M.counter>0?.13:.07)+Math.min(space(p.t,px(q),pz(q)),10)*.3+Math.min(lane(p.t,px(p),pz(p),px(q),pz(q)),5)*.7-Math.abs(L-16)*.04;
  if(s>score){score=s;best=q}}
 return{mate:best,score};
}
function carry(p,dt){
 const d=dir(p.t),L=lv(p),x=px(p),z=pz(p),goal=len(d*52.5-x,z),close=space(p.t,x,z);
 p.think-=dt;
 if(p.think<=0){p.think=L.react;
  if(!p.i){const b=bestPass(p);pass(p,false,b.mate);return null}
  const clear=lane(p.t,x,z,d*52.5,0);
  if(goal<19||(goal<31&&clear>.9&&Math.random()<.8)){shoot(p,cl(goal/30+Math.random()*.3,.35,1));return null}
  const b=bestPass(p);
  if(b.mate&&((close<4&&b.score>1.5)||(b.score>3.2&&Math.random()<.65))){pass(p,(px(b.mate)-x)*d>8,b.mate);return null}
 }
 // выбираем свободное направление ведения
 const base=Math.atan2(d*52.5-x,-z*.6);let a=base,best=-99;
 for(const o of[0,-.6,.6,-1.3,1.3]){const g=base+o,tx=x+Math.sin(g)*6,tz=z+Math.cos(g)*6,s=Math.min(space(p.t,tx,tz),9)-Math.abs(o)*2.5-(Math.abs(tz)>31||Math.abs(tx)>49?20:0);if(s>best){best=s;a=g}}
 return[Math.sin(a),Math.cos(a),close>6&&M.counter>0?1.25:1];
}
function keeper(p,dt){
 const d=dir(p.t),gx=-d*51.8,b=M.b,o=M.owner,L=lv(p),x=px(p),z=pz(p);
 const go=(tx,tz,k)=>{const a=tx-x,c=tz-z,q=len(a,c);return q<.25?[0,0,0]:[a/q,c/q,k*Math.min(1,q)]};
 const time=(x-b.x)/(b.vx||.001);
 if(!o&&b.vx*d<-7&&time>0&&time<1.8){ // удар: читаем траекторию
  p.seen+=dt;const at=predict(time);
  if(Math.abs(at.z)<5&&at.y<3.4){
   if(p.seen<L.react*.5)return[0,0,0];
   const gap=at.z-z;
   if(time<.55&&(Math.abs(gap)>.7||at.y>2))startDive(p,gap,at.y,time);
   return go(x,at.z,1.35)}
 }else p.seen=0;
 const inBox=(u,v)=>u*d<-36&&Math.abs(v)<20;
 if(!o){const q=predict(.5);if(inBox(q.x,q.z)&&dist(p,q.x,q.z)<space(p.t,q.x,q.z))return go(q.x,q.z,1.3)}
 else if(o.t!==p.t&&inBox(px(o),pz(o))){
  const cover=team(p.t).some(q=>q.i&&dist(q,px(o),pz(o))<4);
  if(dist(p,px(o),pz(o))<1.9&&Math.random()<dt*L.save*4){M.owner=p;M.last=p.t;p.think=.8;startDive(p,b.z-z||1,.3,.3);return[0,0,0]}
  if(!cover)return go(px(o),pz(o),1.25)}
 const vx=b.x-gx,q=len(vx,b.z)||1,out=cl(q*.09,1,5.5);
 return go(gx+vx/q*out,cl(b.z/q*out,-3.2,3.2),.9);
}
function think(p,dt){
 if(!p.i)return M.owner===p?(carry(p,dt)||[0,0,0]):keeper(p,dt);
 const b=M.b,o=M.owner,d=dir(p.t),L=lv(p),x=px(p),z=pz(p),attack=M.poss===p.t,press=M.press[p.t];
 let tx,tz,k=.8;
 if(o===p){const r=carry(p,dt);return r||[0,0,0]}
 const n=press.indexOf(p);
 if(n>=0){k=1.25;
  if(o){const off=n?3.5:0;tx=px(o)+o.vx*.3-(n?dir(p.t)*off:0);tz=pz(o)+o.vz*.3;
   if(!n&&dist(p,px(o),pz(o))<1.9&&Math.random()<dt*L.tackle)tackle(p)}
  else{const q=p.meet||b;tx=q.x;tz=q.z}
 }else{
  const bx=b.x*d,role=p.hx<=-30?0:p.hx>=-12?2:1; // всё в координатах атаки своей команды
  if(attack){
   let u=p.hx+bx*.6+[12,20,24][role];if(M.counter>0&&role){u+=12;k=1.25}
   u=Math.min(cl(u,-42,[10,38,45][role]),offLine(p.t)-1);
   p.wait=(p.wait||0)-dt;
   if(p.wait<=0){p.wait=.6+Math.random()*.6;let best=-99;
    for(const[du,dz]of[[0,0],[7,0],[-6,0],[3,8],[3,-8]]){const cx=d*cl(u+du,-45,Math.min(46,offLine(p.t)-.5)),cz=cl(p.hz*d*1.15+dz,-31,31);
     const s=Math.min(space(p.t,cx,cz),10)+(o?Math.min(lane(p.t,px(o),pz(o),cx,cz),5):0)+du*.2-Math.abs(dz)*.15;if(s>best){best=s;p.spot={x:cx,z:cz}}}}
   ({x:tx,z:tz}=p.spot||{x:d*u,z:p.hz*d});
   if(role===0){tx=d*u;tz=p.hz*d*1.05}
  }else{
   const u=cl(p.hx*.75+bx*.55-4,-45,[8,22,30][role]);
   tx=d*u;tz=p.hz*d*.7+b.z*.35;if(bx<u)k=1.25;
   if(role<2&&bx<5){const foe=team(1-p.t).filter(q=>q.i&&q!==o&&dist(q,tx,tz)<9);
    if(foe.length){const q=near(foe,tx,tz);tx=px(q)-d*1.8;tz=pz(q)*.93;k=1.1}}
  }
 }
 let mx=tx-x,mz=tz-z;const q=len(mx,mz);if(q<.6&&n<0){mx=mz=0}else{const s=Math.min(1,q/3)*k/(q||1);mx*=s;mz*=s}
 // держим дистанцию, чтобы не толпиться
 if(n!==0)for(const m of team(p.t)){if(m===p)continue;const a=x-px(m),c=z-pz(m),g=len(a,c);if(g<5&&g>.1){const f=(5-g)/5/g*1.1;mx+=a*f;mz+=c*f}}
 return len(mx,mz)<.12?[0,0,0]:[mx,mz,1];
}
function saveBall(p){ // true: мяч пойман, false: отбит или пропущен
 const b=M.b,v=len(b.vx,b.vz),L=lv(p);
 if(v>13)startDive(p,b.z-pz(p),b.y,.25);
 if(v>17&&Math.random()>L.save){p.cool=.7;return false}
 if(v>14&&Math.random()<(v-12)/18){b.vx*=-.35;b.vz=(Math.sign(b.z)||1)*(6+Math.random()*5);b.vy=3+Math.random()*3;M.last=p.t;p.cool=.6;return false}
 return true;
}
// ===== ПРЕДМАТЧЕВАЯ НАСТРОЙКА =====
const option=(key,label,list)=>`<label>${label}<select data-o="${key}">${Object.keys(list).map(v=>`<option value="${v}" ${Store.data[key]===v?'selected':''}>${list[v].name||v}</option>`).join('')}</select></label>`;
addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.o;if(k){Store.data[k]=e.target.value;Store.save()}});
function changeForm(){const n=Object.keys(FORMS);Store.data.form=n[(n.indexOf(Store.data.form)+1)%n.length];Store.save();
 team(0).forEach((p,i)=>[p.hx,p.hz]=FORMS[Store.data.form][i]);overlay('Пауза','Продолжить матч','resume')}
