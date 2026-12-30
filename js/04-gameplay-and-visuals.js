// ===== АНИМАЦИИ =====
const joints=m=>[m.legs[0],m.legs[1],m.knees[0],m.knees[1],m.arms[0],m.arms[1],m.elbows[0],m.elbows[1]];
function animate(p,dt){
 const m=p.m,v=len(p.vx,p.vz),run=Math.min(v/7,1),sprint=cl((v-7)/3,0,1);const U=m.userData||{};p.phase+=v*dt*(1.55-sprint*.25)*(U.stride||1)/(U.k||1);
 const s=Math.sin(p.phase),c=Math.cos(p.phase),A=.55+run*.3+sprint*.25,idle=Math.sin(p.phase+M.clock*2+p.i)*.04;
 let h0=s*A*run,h1=-h0,k0=(.15+Math.max(0,c)*1.5)*run+.08,k1=(.15+Math.max(0,-c)*1.5)*run+.08,a0=-s*A*run*(U.swing||1)+idle,a1=s*A*run*(U.swing||1)+idle,z=.14,el=-.3-run*.7-sprint*.4;
 let turn=Math.atan2(Math.sin(p.face-(p.was??p.face)),Math.cos(p.face-(p.was??p.face)))/(dt||1);p.was=p.face;
 let lean=v*.022+idle*.3,roll=cl(turn*v*.006,-.22,.22),y=Math.abs(c)*.09*run,ry=p.face,fast=14;
 if(p.act&&(p.act.t-=dt)<=0)p.act=null;
 if(!p.i&&M.owner!==p&&v<3&&Math.abs(M.b.x-px(p))<32){k0=k1=.55;h0=h1=-.35;z=.75;el=-.6;lean=.22;y=-.04} // стойка вратаря
 if(p.kick>0){const u=1-p.kick/.3,hard=cl((p.power||15)/26,.4,1);fast=30;h1=(u<.35?.9:-1.5)*hard;k1=u<.35?1.7*hard:.1;h0=.1;a0=-.9;a1=.6;z=.7;lean=u<.35?.15:-.18*hard}
 if(p.act){const u=1-p.act.t/.5;fast=25;
  if(p.act.k==='head'){y=Math.sin(u*Math.PI)*1;lean=u<.45?-.35:.55;k0=k1=.8;a0=a1=-.5;z=1}
  else{y=Math.sin(u*Math.PI)*.45;roll=.55;h1=-1.75;k1=.15;a0=-1.2;z=1.1;lean=-.35}}
 if(p.skill>0){const u=1-p.skill/.7;z=.8;
  if(p.trick===1)ry+=u*Math.PI*2;else if(p.trick){roll=Math.sin(u*9)*.4;h0=-Math.max(0,Math.sin(u*14))}else{h0=-Math.sin(u*19)*.9;h1=Math.sin(u*19)*.9;lean=.25}}
 if(p.slide>0&&!p.sl){lean=.3;h1=-1.1;k1=.15;fast=25}
 else if(p.slide>0){lean=-1.15;y=.3;h0=-1.45;k0=.1;h1=-.5;k1=1.5;a0=a1=.7;z=1;fast=25}
 else if(p.stun>0&&!p.dv){lean=.75;k0=k1=1.1;h0=h1=-.7;y=-.15;a0=a1=-.6}
 if(M.state==='goal'){
  if(p===M.star&&p.arrived){if((U.celeb??p.i%2)%3===0){k0=k1=2.2;h0=h1=.25;y=-.45;lean=-.35;z=1.6;a0=a1=-.4}else{y=Math.abs(Math.sin(M.wait*7))*.8;a0=a1=-2.9;z=.35;el=0}}
  else if(p.t===M.scorer){a0=a1=-2.6+Math.sin(M.wait*9+p.i)*.4;z=.5}else{lean=.35;a0=a1=0;el=-.1}}
 let dive=0;const D=p.dv;
 if(D){D.t+=dt;const u=Math.min(D.t/D.dur,1),up=cl((D.t-D.dur-.45)/.4,0,1),side=D.side*(1-up);
  dive=side*D.roll*Math.sin(u*Math.PI/2);y=(D.h*Math.sin(u*Math.PI*.85)+.22*u)*(1-up);
  h0=h1=-.2-up*.8;k0=.3+up*1.2;k1=.7+up*.9;a0=a1=-3*(1-up);z=.18;el=-.05;lean=up*(1-up)*1.6;fast=22;if(up>=1)p.dv=null}
 const k=1-Math.exp(-fast*dt),j=joints(m),t=[h0,h1,k0,k1,a0,a1,el,el];
 j.forEach((o,i)=>o.rotation.x+=(t[i]-o.rotation.x)*k);m.arms[0].rotation.z+=(-z-m.arms[0].rotation.z)*k;m.arms[1].rotation.z+=(z-m.arms[1].rotation.z)*k;
 m.rotation.x+=(lean-m.rotation.x)*k;m.rotation.z+=((D?dive:roll)-m.rotation.z)*k;m.position.y+=(y-m.position.y)*k;m.rotation.y=ry;
}
// ===== ВРАТАРЬ: ПРЫЖОК И ЗОНА РУК =====
function startDive(p,gap,height,time){
 if(p.dv)return;const save=lv(p).save,roll=height>1.7?1.05:height>.9?1.35:1.55,dz=Math.sign(gap)||1;
 p.dv={t:0,dur:.55,side:dz*dir(p.t),roll,dz,h:cl(height-.7,0,1.6)*save,v:cl((Math.abs(gap)-Math.sin(roll)*1.8)/Math.max(time,.2),1,8*save)};
}
function reach(p,b){ // мяч касается тела или вытянутых рук
 if(Math.abs(b.x-px(p))>1.15)return false;const r=p.m.rotation.z,sz=Math.sign(r)*dir(p.t)*Math.sin(Math.abs(r)),sy=Math.cos(r),y=p.m.position.y;
 const u=cl((b.z-pz(p))*sz+(b.y-y)*sy,0,2.8*((p.m.userData||{}).k||1));return len(b.z-pz(p)-sz*u,b.y-y-sy*u)<.85;
}
// удары головой и с лёта
function aerial(p){
 const b=M.b,d=dir(p.t),goal=len(d*52.5-px(p),pz(p)),head=b.y>1.6;
 if((!head&&goal>24)||(p===M.recv&&!p.t&&goal>=22))return false;p.act={k:head?'head':'volley',t:.5};p.face=Math.atan2(d*52.5-px(p),-pz(p));
 if(goal<22){const g=Math.atan2(d*52.5-px(p),rnd()*6-pz(p))+rnd()*.12*lv(p).err,v=head?18:27;release(p,Math.sin(g)*v,head?.3:2,Math.cos(g)*v)}else pass(p,false);
 return true;
}
// ===== ПРАЗДНОВАНИЕ =====
function party(p){
 const s=M.star||M.ps[M.scorer*11+9];
 if(p===s){const tx=dir(p.t)*46,tz=(pz(p)<0?-1:1)*((p.m.userData||{}).celeb===3?34:27),q=len(tx-px(p),tz-pz(p));p.arrived=q<2||M.wait>1.7;return p.arrived?[0,0]:[(tx-px(p))/q,(tz-pz(p))/q]}
 const x=px(s)-px(p),z=pz(s)-pz(p),q=len(x,z)||1;
 if(p.t===M.scorer)return p.i&&q>2.5?[x/q,z/q]:[0,0];return[-dir(p.t)*.2,0];
}
// ===== ПОВТОР =====
function snap(){const b=M.b,f=[b.x,b.y,b.z];for(const p of M.ps){const m=p.m;f.push(px(p),m.position.y,pz(p),m.rotation.x,m.rotation.y,m.rotation.z,m.arms[0].rotation.z,m.arms[1].rotation.z,...joints(m).map(o=>o.rotation.x))}return f}
function record(){if(++M.tick%4)return;M.rec.push(snap());if(M.rec.length>120)M.rec.shift()}
function startReplay(){
 if(M.clip.length<20)return kickoff(1-M.scorer);M.state='replay';M.ri=0;msg('Повтор');
 $('over').innerHTML='<div style="position:fixed;right:calc(8px + env(safe-area-inset-right,0px));top:calc(52px + env(safe-area-inset-top,0px));z-index:4"><button data-act="skip" style="padding:6px 12px;border-radius:18px;font-size:12px">Пропустить ⏭</button></div>';
}
function replay(dt){
 M.ri+=dt*30*.6;const f=M.clip[Math.floor(M.ri)];
 if(!f){$('over').innerHTML='';kickoff(1-M.scorer);camMode(true);return}
 [M.b.x,M.b.y,M.b.z]=f;M.ps.forEach((p,i)=>{let n=3+i*16;const m=p.m;m.position.set(f[n],f[n+1],f[n+2]);m.rotation.x=f[n+3];m.rotation.y=f[n+4];m.rotation.z=f[n+5];m.arms[0].rotation.z=f[n+6];m.arms[1].rotation.z=f[n+7];n+=8;joints(m).forEach(o=>o.rotation.x=f[n++])});
}
// ===== ОФОРМЛЕНИЕ =====
let shown='';
function board(){
 const s=Math.floor((M.half-1)*2700+Math.min(M.clock/HALF,1)*2700),names=fixture?fixture.c.map(c=>c.name.replace('Сборная: ','')):['Вы','Соперник'],kit=colorsOf();
 const html=`<span style="border-color:${kit[0]}">${names[0].slice(0,3).toUpperCase()}</span><b>${M.score[0]} : ${M.score[1]}</b><span style="border-color:${kit[1]}">${names[1].slice(0,3).toUpperCase()}</span><i>${String(s/60|0).padStart(2,'0')}:${String(s%60).padStart(2,'0')}${M.clock>HALF?' +'+Math.ceil((M.clock-HALF)/(HALF/45)):''}</i>`;
 const e=$('score');if(e&&(html!==shown||!e.innerHTML)){shown=html;e.innerHTML=html}
}
const blob=new THREE.Object3D();
function shadows3d(){
 if(!M.blobs){M.blobs=new THREE.InstancedMesh(new THREE.CircleGeometry(.6,12),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:.32,depthWrite:false}),23);M.blobs.frustumCulled=false;scene.add(M.blobs);actors.push(M.blobs)}
 blob.rotation.x=-Math.PI/2;
 for(let i=0;i<23;i++){const p=M.ps[i],o=p?p.m.position:M.b,q=p?1:cl(.7-M.b.y*.05,.3,.7);blob.position.set(o.x,.02,o.z);blob.scale.setScalar(q);blob.updateMatrix();M.blobs.setMatrixAt(i,blob.matrix)}
 M.blobs.instanceMatrix.needsUpdate=true;
}
const profile0=Screens.profile.enter;Screens.profile.enter=()=>{profile0();const p=Store.data.player,e=p&&ui.querySelector&&ui.querySelector('.hud');
 if(e)e.innerHTML=`<div class="card"><b>${ovr(p)}</b><small>${esc(p.pos)}</small><h2>${esc(p.last)}</h2><div>${Object.entries(STATS).map(([k,l])=>`<span><strong>${p.stats[k]}</strong> ${l}</span>`).join('')}</div></div>`};

let last=0;
// ===== АТАКА И ОБОРОНА: кнопки, жесты паса, сила по удержанию =====
function userPass(p,kind,power){
 const d=dir(p.t),a=aimDir(p),want=13+power*22;
 const score=q=>kind==='cross'?-len(d*43-px(q),pz(q))/10:Math.cos(Math.atan2(px(q)-px(p),pz(q)-pz(p))-a)*2-Math.abs(dist(q,px(p),pz(p))-want)/25+(kind==='through'?px(q)*d/80:0);
 const to=team(p.t).filter(q=>q!==p&&q.i).reduce((x,y)=>score(y)>score(x)?y:x);
 const x=cl(px(to)+to.vx*.6+(kind==='through'?d*(5+power*9):0),-50,50),z=pz(to)+to.vz*.6,D=dist(p,x,z);
 const g=Math.atan2(x-px(p),z-pz(p))+rnd()*(100-p.s.pass)*.0025*lv(p).err;
 let v=cl(D*.85+12,16,29)*(1+power*.18),vy=.6;
 if(kind==='lob'||kind==='cross'){const far=D*(.96+power*.18),T=cl(.7+far/40,.8,1.8)*(kind==='cross'?.85:1);v=far/T*1.08;vy=7*T}
 release(p,Math.sin(g)*v,vy,Math.cos(g)*v);M.ctrl=to;M.recv=to;M.rt=3;
}
const act1=act;act=(a,down,kind)=>{
 if(!M||(a!=='pass'&&a!=='through'&&a!=='lob'))return act1(a,down);
 if(M.state==='over'||M.state==='break'||M.state==='pause'||M.state==='replay')return;
 const p=M.ctrl,has=M.owner===p,ready=M.state==='play'||(M.state==='restart'&&M.r.taker===p&&M.wait>.4);
 if(down){if(has&&ready){input.pc=.01;input.pk=a==='pass'?'ground':a}else if(a==='pass'&&(M.owner?M.owner.t:M.last)!==0)tackle(p)}
 else if(input.pc){if(has&&ready)userPass(p,kind||input.pk,Math.min(input.pc,1));input.pc=0}
};
KEYMAP.KeyU='lob';
const swipe=(dx,dy)=>len(dx,dy)<22?null:Math.abs(dy)>Math.abs(dx)?(dy<0?'lob':null):dx<0?'through':'cross';
const PASSES={lob:'ВЕРХОМ',through:'В РАЗРЕЗ',cross:'НАВЕС'};
const matchUI0=matchUI;matchUI=()=>{matchUI0();const b=ui.querySelector&&ui.querySelector('[data-pad=pass]');if(!b)return;let s=null;
 const kind=e=>s?swipe(e.clientX-s.x,e.clientY-s.y):null,done=()=>{s=null;b.textContent='ПАС'};
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);s={x:e.clientX,y:e.clientY};act('pass',true)};
 b.onpointermove=e=>{if(s)b.textContent=PASSES[kind(e)]||'ПАС'};
 b.onpointerup=e=>{act('pass',false,kind(e));done()};
 b.onpointercancel=()=>{input.pc=0;done()}};
const tick0=Screens.quick.tick;Screens.quick.tick=(dt,time)=>{
 if(input.pc&&M.state!=='pause')input.pc+=dt*1.4;
 tick0(dt,time);
 const atk=(M.owner?M.owner.t:M.last)===0,pad=ui.querySelector&&ui.querySelector('.pad'),bar=$('pw');
 if(!atk)input.pc=input.charge=0;
 if(pad)pad.classList.toggle('atk',atk);
 const k=Math.min(Math.max(input.pc||0,input.charge),1);
 if(bar&&bar.firstChild){bar.style.opacity=k?1:0;bar.firstChild.style.width=k*100+'%'}
};
// принимающий пас сам идёт навстречу мячу
function meet(p){let q=M.b;for(let u=0;u<=2.5;u+=.1){q=predict(u);if(q.y<2.3&&dist(p,q.x,q.z)<=u*7+.9)break}const x=q.x-px(p),z=q.z-pz(p),L=len(x,z);return L<.35?[0,0]:[x/L,z/L]}
// ===== ГЛАВНОЕ МЕНЮ =====
const ICON={career:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',play:'M7 4l13 8-13 8z',next:'M4 5l8 7-8 7zM13 5l8 7-8 7z',train:'M12 3l5 15h3v3H4v-3h3zM9.6 12h4.8l-1-3h-2.8z',player:'M12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4 21c0-5 4-8 8-8s8 3 8 8z',gear:'M10 2h4l.5 3 2 1 2.8-1.2 2 3.4L19 10v3l2.3 1.8-2 3.4L16.5 17l-2 1-.5 3h-4l-.5-3-2-1-2.8 1.2-2-3.4L5 13v-3L2.700 8.200l2-3.400L7.500 6l2-1zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'};
const svg=k=>`<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${ICON[k]}"/></svg>`;
Screens.menu.enter=()=>{view(0,2,0,95,.6,.38);const p=Store.data.player,c=Store.data.career;
 const tile=(go,icon,title,sub,extra='')=>`<button data-go="${go}" ${extra}>${svg(icon)}<b>${title}</b><small>${sub}</small></button>`;
 ui.innerHTML=`<div class="hm"><header><h1>FOOTBALL<em>RISE</em></h1>${p?`<div class="chip"><b>${ovr(p)}</b>${esc(p.first)} ${esc(p.last)}</div>`:''}</header>
 <button class="gear" data-go="settings" aria-label="Настройки">${svg('gear')}</button>
 <nav>${tile('creator','career','Новая карьера','От новичка до легенды','data-new="1"')}${tile('setup','play','Быстрый матч','11 на 11')}${tile(c?'career':'profile','next','Продолжить',c?'Сезон '+c.year:'Ваш игрок')}${tile('training','train','Тренировка','7 упражнений')}${tile('creator','player','Мой футболист','Облик и форма')}</nav></div>`};
// ===== ДЕТАЛИ СТАДИОНА =====
function decorate(root,colors,list){
 const add=m=>{m.castShadow=false;return m},flags=[];
 // скамейки запасных
 for(const x of[-14,14]){add(box(10,.2,2.2,'#dfe6f2',x,2.1,35.6,root));add(box(10,2,.15,'#31456b',x,1,36.6,root));
  for(let i=-4;i<=4;i+=1.6){add(box(.6,.8,.5,colors[x<0?0:1],x+i,.9,35.8,root));add(ball3(.25,'#d9a077',x+i,1.55,35.8,root))}}
 // фотографы за воротами
 for(const s of[-1,1])for(let i=0;i<10;i++){const z=(i<5?-1:1)*(6+(i%5)*2.6);add(box(.6,.8,.6,i%2?'#ff8c1a':'#c6ff3d',s*55.6,.45,z,root));add(ball3(.22,'#b98260',s*55.6,1.05,z,root));add(box(.6,.3,.3,'#111111',s*55.2,.85,z,root))}
 // большие флаги болельщиков
 for(let i=0;i<16&&list.length;i++){const v=list[Math.random()*list.length|0];add(cyl(.07,.07,3.2,'#cccccc',v.x,v.y+1.6,v.z,root));
  const g=new THREE.PlaneGeometry(2.6,1.5);g.translate(1.3,0,0);const f=add(mesh(g,new THREE.MeshBasicMaterial({color:colors[i%2],side:2}),v.x,v.y+2.5,v.z,root));flags.push(f)}
 // вспышки камер
 const pts=[];for(let i=0;i<60&&list.length;i++){const v=list[Math.random()*list.length|0];pts.push(v.x,v.y+.9,v.z)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
 const flash=new THREE.Points(geo,new THREE.PointsMaterial({color:'#ffffff',size:1.1}));root.add(flash);
 root.userData={flags,flash};
}
function liven(time){
 const u=arena&&arena.userData,goal=current==='quick'&&M&&M.state==='goal';
 if(u&&u.flags){u.flags.forEach((f,i)=>f.rotation.y=Math.sin(time*(goal?9:3)+i)*.6+i);u.flash.visible=Math.random()<(goal?.9:.04)}
 actors.forEach(a=>{const u=a.userData;if(u&&u.near)u.near.visible=camera.position.distanceTo(a.position)<22});
 nets.forEach(n=>{const hit=goal&&Math.sign(M.b.x)===n.s?Math.max(0,1-M.wait)*Math.abs(Math.cos(M.wait*14)):0;n.m.position.x=n.x+n.s*hit*.7});
}
// ===== УДАР: высота и угол жестом =====
function aimShot(p,user){
 const keysAim=keys.KeyE?1:keys.KeyQ?-1:0,a=user?M.aim||{h:keysAim,side:0}:{h:(Math.random()*3|0)-1,side:0};M.aim=null;return a;
}
const shotLabel=(dx,dy)=>{const h=dy<-18?1:dy>18?-1:0,side=dx>18?1:dx<-18?-1:0;return{h,side}};
const matchUI1=matchUI;matchUI=()=>{matchUI1();const b=ui.querySelector&&ui.querySelector('[data-pad=shoot]');if(!b)return;let s=null;
 const aim=e=>shotLabel(e.clientX-s.x,e.clientY-s.y),done=()=>{s=null;b.textContent='УДАР'};
 b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);s={x:e.clientX,y:e.clientY};act('shoot',true)};
 b.onpointermove=e=>{if(!s)return;const a=aim(e),x=a.side<0?'← ':'',y=a.side>0?' →':'';b.textContent=a.h||a.side?x+(a.h>0?'ВЕРХ':a.h<0?'НИЗ':'УГОЛ')+y:'УДАР'};
 b.onpointerup=e=>{if(s){M.aim=aim(e);act('shoot',false);done()}};
 b.onpointercancel=()=>{input.charge=0;done()}};

// ===== МОДЕЛИ ИГРОКОВ =====
const SKIN='#f6d3b3 #eec19c #dfa77e #c98e63 #b07648 #915c36 #6e442a #4d2f1f'.split(' ');
const HCOL='#15110e #3a2416 #7a5a36 #d9bd78 #a8461f #3d7bd9'.split(' ');
const EYE='#4a2a12 #3b82c4 #3d8b55 #77828c'.split(' ');
const LOOKS={build:['Худощавый','Обычный','Атлетичный','Коренастый','Мощный'],head:['Овальная','Круглая','Квадратная','Вытянутая','Широкие скулы','Узкий подбородок'],
 hair:['Лысый','Очень короткая','Ёжик','Фейд','Андеркат','Зачёс назад','Пробор','Чёлка','Кудри','Афро','Дреды','Косички','Хвост','Пучок','С повязкой','Ирокез'],
 hairC:['Чёрный','Тёмно-каштановый','Русый','Светлый','Рыжий','Крашеный'],beard:['Нет','Щетина','Короткая борода','Густая борода','Эспаньолка','Усы'],
 skin:SKIN.map((c,i)=>'Оттенок '+(i+1)),eye:['Карие','Голубые','Зелёные','Серые'],mark:['Нет','Веснушки','Шрам','Морщины'],
 eyeSize:['Малые','Средние','Крупные'],brow:['Ровные','Густые','Дугой'],nose:['Маленький','Прямой','Широкий'],mouth:['Узкий','Средний','Широкий'],ear:['Маленькие','Средние','Крупные'],
 sh:['Узкие','Средние','Широкие'],chest:['Плоская','Средняя','Объёмная'],legs:['Короткие','Средние','Длинные'],arm:['Тонкие','Средние','Толстые'],thigh:['Тонкие','Средние','Мощные'],
 boots:['Белые','Чёрные','Салатовые','Оранжевые','Голубые','Розовые'],socks:['Спущенные','Обычные','Высокие'],
 thermal:['Нет','Да'],wrist:['Нет','Напульсники'],tape:['Нет','Тейпы'],band:['Нет','Повязка'],tattoo:['Нет','Да'],celeb:['На коленях','Прыжок','Руки вверх','К трибунам']};
function randomLook(seed,role){
 let s=2166136261;for(const c of String(seed??Math.random()))s=Math.imul(s^c.charCodeAt(0),16777619);
 const R=()=>((s=Math.imul(s^(s>>>15),2246822507)+1831565813|0)>>>0)/4294967296,L={};
 for(const k in LOOKS)L[k]=R()*LOOKS[k].length|0;
 for(const k of['mark','thermal','wrist','tape','band','tattoo'])if(R()<.7)L[k]=0;
 L.h=Math.round(cl(({gk:190,cb:187,wing:173}[role]||180)+(R()-.5)*(R()<.1?30:12),165,200));
 if(role==='wing'&&R()<.6)L.build=0;L.stride=.9+R()*.2;L.swing=.75+R()*.5;return L;
}
function teamLook(seed,role,used){const L=randomLook(seed,role);let key;while(used.has(key=[L.head,L.hair,L.beard].join()))L.hair=(L.hair+1)%16;used.add(key);return L}
const GEO={},geo=(k,f)=>GEO[k]||(GEO[k]=f());
const BALL=()=>geo('s',()=>new THREE.SphereGeometry(1,10,7).toNonIndexed()),CUBE=()=>geo('b',()=>new THREE.BoxGeometry(1,1,1).toNonIndexed());
const TUBE=t=>geo('t'+t,()=>new THREE.CylinderGeometry(1,t,1,9,1,true).toNonIndexed());
const skinned=new THREE.MeshLambertMaterial({vertexColors:true});
function makePlayer(p){
 const L=p.look||randomLook(p.shirt+p.num+p.last,p.gk?'gk':''),g=new THREE.Group(),lists=new Map(),helper=new THREE.Object3D();
 const put=(to,shape,color,pos,size,rot=[0,0,0])=>{helper.position.set(...pos);helper.scale.set(...size);helper.rotation.set(...rot);helper.updateMatrix();
  if(!lists.has(to))lists.set(to,[]);lists.get(to).push([shape.clone().applyMatrix4(helper.matrix),new THREE.Color(color)])};
 const orb=(to,c,pos,size,rot)=>put(to,BALL(),c,pos,typeof size==='number'?[size,size,size]:size,rot);
 const limb=(to,c,y,len,r,end)=>{put(to,TUBE(end),c,[0,y-len/2,0],[r,len,r]);orb(to,c,[0,y,0],r);orb(to,c,[0,y-len,0],r*end)};
 const joint=(parent,list,x,y,z=0)=>{const j=new THREE.Group();j.position.set(x,y,z);parent.add(j);if(list)list.push(j);return j};
 const skin=SKIN[L.skin],hc=HCOL[L.hairC],fat=[.86,1,1.04,1.14,1.22][L.build],wide=[.9,1,1.1][L.sh]*(L.build===2?1.07:1)*fat,deep=[.88,1,1.14][L.chest]*fat,leg=[.94,1,1.06][L.legs],at=[.85,1,1.18][L.arm]*fat,th=[.88,1,1.14][L.thigh]*fat;
 const boot=['#f4f4f4','#161616','#b6ff2e','#ff7a1a','#35c4ff','#ff4fa3'][L.boots],glove=p.gk?'#d9ff3d':skin,sleeve=p.gk||L.thermal?(p.gk?p.shirt:p.trim):skin;
 g.legs=[];g.knees=[];g.feet=[];g.arms=[];g.elbows=[];g.hands=[];
 const near=joint(g,null,0,0);
 // таз, живот, грудь, плечи, шея
 orb(g,p.shorts,[0,.99,0],[.18*fat,.13,.125*fat]);
 put(g,TUBE(.82),p.shirt,[0,1.14,0],[.165*(L.build>2?1.12:fat*.95),.24,.11*deep]);
 orb(g,p.shirt,[0,1.34,0],[.215*wide,.2,.135*deep]);
 for(const s of[-1,1]){orb(g,p.shirt,[s*.18*wide,1.45,0],[.1,.085,.095]);put(g,CUBE(),p.trim,[s*.17*fat,1.22,0],[.012,.26,.14*deep])}
 put(g,TUBE(1),p.trim,[0,1.525,0],[.085,.035,.08]);limb(g,skin,1.64,.13,.062*fat,1.15);
 // голова и лицо
 const hs=[[1,1.15,1],[1.09,1.03,1.05],[1.08,1.07,1],[.9,1.28,.98],[1.17,1.08,1],[1,1.18,1]][L.head],Y=1.77,R=.125;
 orb(g,skin,[0,Y,0],[R*hs[0],R*hs[1],R*hs[2]]);
 if(L.head===2)put(g,CUBE(),skin,[0,Y-.09,.02],[.19,.08,.17]);if(L.head===4)for(const s of[-1,1])orb(g,skin,[s*.085,Y-.02,.06],.05);if(L.head===5)orb(g,skin,[0,Y-.11,.06],[.05,.05,.05]);
 const fz=R*hs[2],ex=.043,es=[.75,1,1.3][L.eyeSize];
 orb(g,skin,[0,Y-.015,fz],[.014+L.nose*.007,.032,.022]);
 for(const s of[-1,1]){orb(g,skin,[s*R*hs[0],Y,0],[.018,.026+L.ear*.01,.02]);
  orb(near,'#f4f4f4',[s*ex,Y+.02,fz-.008],[.019*es,.012*es,.01]);orb(near,EYE[L.eye],[s*ex,Y+.02,fz+.002],.008*es);
  put(near,CUBE(),hc,[s*ex,Y+.05,fz],[.045,L.brow===1?.016:.008,.012],[0,0,L.brow===2?-s*.3:0]);
  if(L.mark===1)for(let i=0;i<4;i++)orb(near,'#9a5b33',[s*(.035+i*.012),Y-.015-(i%2)*.012,fz-.006-i*.004],.004)}
 if(L.mark===2)put(near,CUBE(),'#e9a0a0',[.06,Y-.02,fz-.01],[.006,.055,.01],[0,0,.6]);
 if(L.mark===3)for(const y of[.075,.095])put(near,CUBE(),'#8a5a44',[0,Y+y,fz-.022],[.08,.004,.01]);
 put(g,CUBE(),'#8a4038',[0,Y-.062,fz-.006],[.035+L.mouth*.015,.011,.014]);
 // борода
 const b=L.beard;
 if(b===1)orb(g,'#'+new THREE.Color(skin).lerp(new THREE.Color(hc),.4).getHexString(),[0,Y-.07,.025],[R*.93,R*.62,R*.9]);
 if(b===2||b===3)orb(g,hc,[0,Y-(b===3?.11:.085),.035],[R*.88,b===3?.095:.055,R*.82]);
 if(b===4)orb(g,hc,[0,Y-.11,fz-.035],[.032,.045,.03]);
 if(b>1)put(g,CUBE(),hc,[0,Y-.045,fz+.002],[.07,.014,.016]);
 // причёски
 const h=L.hair,top=Y+R*hs[1],tail=joint(g,null,0,Y,-.1);
 const cap=(grow,y=.022,z=-.014,c=hc)=>orb(g,c,[0,Y+y+.012,z-.008],[R*hs[0]*grow,R*hs[1]*grow*.92,R*hs[2]*grow]);
 if(h===1)cap(1.015);if(h===2){cap(1.03);for(let i=0;i<14;i++)orb(g,hc,[Math.cos(i*2.4)*.07,top-.005,Math.sin(i*2.4)*.07-.01],[.015,.04,.015])}
 if(h===3){cap(1.01);orb(g,hc,[0,top-.02,-.01],[.085,.055,.1])}if(h===4){cap(1.01);orb(g,hc,[0,top,0],[.08,.05,.12])}
 if(h===5){cap(1.06,.025,-.025);orb(g,hc,[0,top-.03,-.07],[.1,.06,.09])}if(h===6){cap(1.07);orb(g,hc,[.045,top-.02,.04],[.08,.04,.08]);put(g,CUBE(),skin,[-.035,top+.012,0],[.006,.012,.14])}
 if(h===7){cap(1.06);orb(g,hc,[0,top-.035,.085],[.1,.035,.05])}
 if(h===8||h===9){cap(1.04);const big=h===9?.075:.042;for(let i=0;i<16;i++){const a=i*2.4,r=Math.sqrt(i/16)*.12;orb(g,hc,[Math.cos(a)*r,top-.01-r*r*5,Math.sin(a)*r-.02],big)}}
 if(h===10||h===11){cap(1.04);for(let i=0;i<11;i++){const a=Math.PI*(.15+i*.17);put(tail,TUBE(.7),hc,[Math.sin(a+Math.PI/2)*.12,h===10?-.08:-.03,-Math.abs(Math.sin(a))*.05+.04],[h===10?.02:.012,h===10?.22:.14,h===10?.02:.012])}}
 if(h===12){cap(1.05);orb(tail,hc,[0,-.07,-.06],[.045,.12,.045],[.5,0,0])}if(h===13){cap(1.04);orb(g,hc,[0,top+.015,-.06],.055)}
 if(h===14){cap(1.09);orb(tail,hc,[0,-.09,-.02],[.11,.14,.06]);put(g,TUBE(1),p.trim,[0,Y+.065,-.008],[R*hs[0]*1.12,.028,R*1.12])}
 if(h===15){cap(1.005);for(let i=-3;i<=3;i++)orb(g,hc,[0,top+.02-i*i*.008,i*.035],[.018,.055,.03])}
 if(L.band&&h!==14)put(g,TUBE(1),'#ffffff',[0,Y+.06,-.008],[R*hs[0]*1.08,.022,R*1.08]);
 if(L.bun){ // зачёс назад, выбритые виски, пучок и хвост
  cap(1.025,.022,-.012);orb(g,hc,[0,top-.022,-.022],[R*.84,.048,R*1.04]);
  for(let i=-3;i<=3;i++)orb(g,i%2?'#ecd9a0':'#c4a260',[i*.023,top+.012-Math.abs(i)*.008,-.018],[.007,.016,.112]);
  for(const s of[-1,1])orb(g,'#cfaa80',[s*R*hs[0]*.94,Y+.028,-.012],[.012,.05,.075]);
  orb(tail,hc,[0,.025,-.045],.052);orb(tail,'#ecd9a0',[0,.035,-.075],[.032,.028,.02]);
  orb(tail,hc,[0,-.07,-.052],[.042,.082,.03],[.28,0,0]);orb(tail,'#c4a260',[.014,-.14,-.046],[.024,.055,.018],[.1,0,.2]);orb(tail,'#ecd9a0',[-.016,-.135,-.05],[.022,.05,.018],[.2,0,-.2]);
  orb(g,skin,[0,Y-.105,.05],[.062,.042,.06]);
 }
 // руки
 for(const s of[-1,1]){
  const arm=joint(g,g.arms,s*.265*wide,1.46);limb(arm,p.shirt,0,.15,.07*at,.85);limb(arm,sleeve,-.13,.17,.052*at,.82);
  const elbow=joint(arm,g.elbows,0,-.3);limb(elbow,sleeve,0,.25,.045*at,.68);
  if(L.tattoo&&!L.thermal&&!p.gk)put(elbow,TUBE(.8),'#2f4a52',[0,-.11,0],[.046*at,.12,.046*at]);
  if(L.wrist)put(elbow,TUBE(1),p.trim,[0,-.215,0],[.038*at,.035,.038*at]);
  if(p.cap&&s<0)put(arm,TUBE(1),'#ffd23f',[0,-.11,0],[.072*at,.05,.072*at]);
  const hand=joint(elbow,g.hands,0,-.265),k=p.gk?1.65:1;
  orb(hand,glove,[0,-.038*k,0],[.028*k,.05*k,.04*k]);orb(hand,glove,[-s*.022*k,-.025,.03*k],[.012*k,.028*k,.014*k]);
 }
 // ноги
 for(const s of[-1,1]){
  const hip=joint(g,g.legs,s*.1*fat,.98);hip.scale.y=1;limb(hip,p.shorts,0,.24,.095*th,.86);limb(hip,skin,-.22,.23*leg,.07*th,.82);
  const knee=joint(hip,g.knees,0,-.45*leg),sock=[.2,.32,.42][L.socks],len=.42*leg;
  limb(knee,skin,0,len,.058*th,.62);put(knee,TUBE(.68),p.socks||p.trim,[0,-len+sock*leg/2,0],[.062*th,sock*leg,.062*th]);if(p.socks)put(knee,TUBE(1),p.trim,[0,-len+sock*leg,0],[.064*th,.05,.064*th]);
  if(L.tape)put(knee,TUBE(1),'#ffffff',[0,-len+.09,0],[.052*th,.03,.052*th]);
  const foot=joint(knee,g.feet,0,-len);orb(foot,boot,[0,-.035,.05],[.062,.05,.135]);put(foot,CUBE(),L.boots===1?'#e8e8e8':'#222222',[0,-.075,.05],[.1,.016,.23]);
  put(foot,CUBE(),p.trim,[s*.06,-.035,.06],[.008,.02,.12]);for(const z of[-.03,.05,.13])orb(near,'#999999',[0,-.088,z],.012);
 }
 orb(near,p.trim,[.085*wide,1.4,.128*deep],[.028,.033,.012]);orb(near,p.shorts,[.085*wide,1.4,.137*deep],.014);
 for(const [to,list] of lists){const data=[[],[],[]];for(const [gm,c] of list){const P=gm.attributes.position.array,N=gm.attributes.normal.array;for(let i=0;i<P.length;i+=3){data[0].push(P[i],P[i+1],P[i+2]);data[1].push(N[i],N[i+1],N[i+2]);data[2].push(c.r,c.g,c.b)}gm.dispose()}
  const out=new THREE.BufferGeometry();['position','normal','color'].forEach((k,i)=>out.setAttribute(k,new THREE.Float32BufferAttribute(data[i],3)));mesh(out,skinned,0,0,0,to)}
 const print=(name,num,w,hh,z,ry,x=0)=>{const t=canvasTex(256,256,c=>{c.fillStyle=p.trim;c.textAlign='center';c.font='bold 40px sans-serif';c.fillText(name,128,50,246);c.font='bold 170px sans-serif';c.fillText(num,128,220)});mesh(new THREE.PlaneGeometry(w,hh),new THREE.MeshLambertMaterial({map:t,transparent:true}),x,1.33,z,g).rotation.y=ry};
 print((p.last||'').toUpperCase(),p.num,.27,.3,-.14*deep-.004,Math.PI);print('',p.num,.11,.11,.14*deep+.004,0,-.06);
 const k=L.h/180;g.scale.setScalar(k);g.userData={k,near,tail,swing:L.swing,stride:L.stride,celeb:L.celeb};
 return g;
}
// лодыжки, кисти и волосы
const animate0=animate;animate=(p,dt)=>{animate0(p,dt);const m=p.m;if(!m.feet)return;
 m.feet.forEach((f,i)=>f.rotation.x=cl(-(m.legs[i].rotation.x+m.knees[i].rotation.x)*.45,-.7,.7));
 m.hands.forEach((h,i)=>h.rotation.x=m.elbows[i].rotation.x*.2);const u=m.userData;u.tail.rotation.x=len(p.vx,p.vz)*.05+Math.sin(p.phase*2)*.08};
// ----- редактор внешности -----
const NAMES={build:'Фигура',sh:'Плечи',chest:'Грудь',legs:'Ноги',arm:'Руки',thigh:'Бёдра',head:'Голова',skin:'Кожа',eye:'Цвет глаз',eyeSize:'Глаза',brow:'Брови',nose:'Нос',mouth:'Рот',ear:'Уши',mark:'Особенности',hair:'Причёска',hairC:'Цвет волос',beard:'Борода и усы',boots:'Бутсы',socks:'Гетры',thermal:'Термобельё',wrist:'Напульсники',tape:'Тейпы',band:'Повязка',tattoo:'Тату',celeb:'Празднование'};
function lookUI(){
 const L=draft.look||(draft.look=randomLook(draft.last+draft.num));
 return`<div class="tabs"><button data-act="rand" class="main">Случайный</button><button data-act="face">Лицо</button><button data-act="body">Фигура</button></div>`+
 `<label>Рост <b id="hv">${L.h} см</b><input type="range" min="165" max="200" data-l="h" value="${L.h}"></label>`+
 Object.entries(NAMES).map(([k,n])=>`<label>${n}<select data-l="${k}">${LOOKS[k].map((v,i)=>`<option value="${i}" ${L[k]===i?'selected':''}>${v}</option>`).join('')}</select></label>`).join('')+
 text('shirt','Футболка','color')+text('trim','Отделка','color')+text('shorts','Шорты','color');
}
ui.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.l;if(!k)return;draft.look[k]=+e.target.value;if(k==='h')$('hv').textContent=draft.look.h+' см';redraw()});
ui.addEventListener('click',e=>{const b=e.target.closest('button'),a=b&&b.dataset.act;
 if(a==='rand'){draft.look=randomLook();redraw();creatorUI()}
 if(a==='face')view(0,1.74*draft.look.h/180,0,1.3,0,.05);if(a==='body')view(0,1.05,0,4.2,.25,.1)});
