// ===== ИГРА ПО СЕТИ: хозяин считает матч, гость шлёт управление =====
let NET=null,WORLD=null;
setInterval(()=>{const n=NET,e=$('nst');if(!n||n.on||!e||current!=='online')return;
 const st=n.link?.status?.();e.textContent=!n.link?'Соединяемся…':!st.c?'Связи пока нет, повторяем…':(!n.peer&&n.host)?'Соперник подключился к связи, но его данные ещё не дошли. Попробуйте создать игру заново.':`Связь есть. Участников видно: ${st.n}.`},800);
const world0=world;world=()=>WORLD||world0();
const guest=()=>NET&&NET.on&&!NET.host,hostOn=()=>NET&&NET.on&&NET.host;
// транспорт: комната артефакта, а вне его (свой хостинг) — PeerJS
const RELAY='wss://YOUR-RELAY.onrender.com';
async function link(code,onData,onGone){
 const ws=new WebSocket(RELAY),host=NET.host;let paired=false,tries=0,resolveHs,rejectHs;
 const hs=new Promise((ok,no)=>{resolveHs=ok;rejectHs=no});
 const join=()=>ws.send(JSON.stringify({t:'join',code}));
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(_){return}
  if(m.t==='created'){resolveHs(true)}
  else if(m.t==='joined'){paired=true;resolveHs(true)}
  else if(m.t==='peer'){paired=true}
  else if(m.t==='nohost'){if(!host&&tries<60){tries++;netUI('Ждём, пока хозяин создаст игру с кодом '+code+'… (попытка '+tries+')');setTimeout(join,1500)}else rejectHs(new Error('nohost'))}
  else if(m.t==='taken'||m.t==='full'||m.t==='bad'){rejectHs(new Error(m.t))}
  else if(m.t==='msg'){onData(m.d)}
  else if(m.t==='gone'){paired=false;onGone()}};
 ws.onclose=()=>{if(paired){paired=false;onGone()}else rejectHs(new Error('closed'))};
 await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=()=>no(new Error('relay'));setTimeout(()=>no(new Error('timeout')),15000)});
 ws.send(JSON.stringify(host?{t:'create',code}:{t:'join',code}));
 await hs;
 return{send:d=>{if(paired&&ws.readyState===1)ws.send(JSON.stringify({t:'msg',d}))},
  close:()=>{try{ws.close()}catch(e){}},
  status:()=>({c:ws.readyState===1&&paired,n:paired?1:0,seen:true})};
}
function leaveNet(){if(!NET)return;NET.link?.close();if(NET.level)Store.data.level=NET.level;NET=null;WORLD=null}
async function connect(host,code){
 leaveNet();const me=NET={host,code,on:false,peer:null,ev:[],seq:0,done:0,hold:{},club:Q().l?Q().c:0};netUI('Соединение…');
 try{const l=await link(code,d=>{if(NET===me)receive(d)},()=>{if(NET===me){leaveNet();go('online');netUI('Соперник отключился.')}});
  if(NET!==me)return l.close();me.link=l;if(!host)l.send({g:1,club:me.club});netUI()}
 catch(e){if(NET===me){NET=null;netUI('Игра с кодом '+code+' не найдена. Проверьте код или попросите хозяина создать игру заново.')}}
}
function netUI(text){
 if(current!=='online')return;const n=NET,clubs=span(0,ALL.length).map(i=>`<option value="${i}" ${(n?n.club:Q().c)===i?'selected':''}>${esc(ALL[i].name)} · ${ALL[i].r}</option>`).join('');
 let h=`<label>Ваш клуб<select data-net="club">${clubs}</select></label><p id="nst" style="font-size:13px;color:var(--mut)"></p>`;
 if(!n)h+=`<button class="main" data-n="create">Создать игру</button><label>Код друга<input id="code" inputmode="numeric" maxlength="4"></label><button data-n="join">Войти по коду</button>`;
 else h+=n.host?`<p>Код игры: <b style="font-size:28px;color:var(--lamp)">${n.code}</b></p><p>${n.peer?'Соперник: '+esc(ALL[n.peer.club]?.name||'?'):'Ждём соперника…'}</p>${n.peer?'<button class="main" data-n="start">Начать матч</button>':''}`:'<p>Ждём, пока хозяин начнёт матч.</p>';
 ui.innerHTML=`<div class="panel"><h2>Игра по сети</h2>${text?`<p>${text}</p>`:''}${h}<p>${back}</p></div>`;
}
function begin(cfg){
 const A=ALL[cfg.a],B=ALL[cfg.b];if(!A||!B)return;const kit=[A.home,B.home===A.home?B.away:B.home];
 NET.on=true;NET.cfg=cfg;NET.level=Store.data.level;Store.data.level='normal';const keep=[Store.data.arena,Store.data.weather,Store.data.form,Store.data.foe];
 Object.assign(Store.data,{arena:cfg.ar,weather:cfg.w,form:'4-3-3',foe:'4-3-3'});
 fixture={epl:true,quick:true,friendly:true,ids:[cfg.a,cfg.b],kit,c:[A,B].map((k,t)=>({name:k.name,r:k.r,c1:kit[t],c2:kit[t]}))};go('quick');
 [Store.data.arena,Store.data.weather,Store.data.form,Store.data.foe]=keep;
 M.c2=M.ps[20];M.gin=[0,0,0];ui.querySelector?.('.top')?.insertAdjacentHTML('beforeend','<button data-go="menu" aria-label="Выйти">✕</button>');
 ui.querySelector?.('[data-act=pause]')?.remove();
}
function receive(d){
 if(!d||!NET)return;
 if(NET.host){const first=!NET.peer;NET.peer=d;if(first||(!NET.on&&d.club!==NET.shown)){NET.shown=d.club;netUI()}
  if(NET.on&&Array.isArray(d.in)){M.gin=d.in.map(v=>cl(+v||0,-1,1));for(const e of d.ev||[])if(e[0]>NET.done){NET.done=e[0];guestAct(e[1],+e[2],e[3],e[4])}}return}
 if(!d.h)return;if(d.cfg&&!NET.on)begin(d.cfg);if(NET.on&&d.f)NET.snap=d;
}
// действие гостя на стороне хозяина
function guestAct(a,power,kind,aim){
 const p=M.c2;if(!p||M.state==='over'||M.state==='break'||M.state==='replay')return;
 const has=M.owner===p,ready=M.state==='play'||(M.state==='restart'&&M.r.taker===p&&M.wait>.4),mine=M.ctrl,[x,z]=M.gin;
 if(a==='switch'){M.c2=near(team(1).filter(q=>q.i&&q!==p),M.b.x,M.b.z);return}
 if(a==='tackle'||(!has&&a!=='sprint'))return tackle(p,a==='slide');
 if(a==='skill')return skill(p);if(!ready)return;
 if(len(x,z)>.2)p.face=Math.atan2(x,z);M.ctrl=p;WORLD={x,z};power=cl(power,.01,1);
 if(a==='shoot'){M.aim=aim&&typeof aim==='object'?{h:cl(+aim.h||0,-1,1),side:cl(+aim.side||0,-1,1)}:null;shoot(p,power)}
 else{userPass(p,['through','lob','cross'].includes(kind)?kind:a==='through'?'through':'ground',power);M.c2=M.recv||p}
 WORLD=null;M.ctrl=mine;
}
// гость: кнопки превращаются в сообщения
const actNet=act;act=(a,down,kind)=>{
 if(!guest())return actNet(a,down,kind);if(a==='sprint'){input.sprint=down;return}
 if(down){NET.hold[a]=Date.now();if(a==='pass'||a==='through'||a==='shoot')return}
 else if(!(a==='pass'||a==='through'||a==='shoot'))return;
 const power=Math.min((Date.now()-(NET.hold[a]||Date.now()))*.0014+.01,1);NET.ev.push([++NET.seq,a,+power.toFixed(2),kind||null,a==='shoot'?M.aim||null:null]);NET.ev=NET.ev.slice(-6);M.aim=null;
};
const thinkNet=think;think=(p,dt)=>{if(hostOn()&&p===M.c2&&p.i){const[x,z,s]=M.gin;return len(x,z)<.15?[0,0,0]:[x,z,s?1.35:1]}return thinkNet(p,dt)};
const restartNet=restart;restart=(...a)=>{restartNet(...a);if(hostOn()&&M.r.t===1){if(M.r.taker.i)M.c2=M.r.taker;msg(M.r.type+' — у соперника')}};
function applyFrame(f,k){
 const mix=(a,b)=>a+(b-a)*k,b=M.b,px0=b.x,pz0=b.z;b.x=mix(b.x,f[0]);b.y=mix(b.y,f[1]);b.z=mix(b.z,f[2]);b.vx=(b.x-px0)*30;b.vz=(b.z-pz0)*30;
 M.ps.forEach((p,i)=>{let n=3+i*16;const m=p.m;m.position.set(mix(m.position.x,f[n]),mix(m.position.y,f[n+1]),mix(m.position.z,f[n+2]));m.rotation.x=f[n+3];m.rotation.y=f[n+4];m.rotation.z=f[n+5];m.arms[0].rotation.z=f[n+6];m.arms[1].rotation.z=f[n+7];n+=8;joints(m).forEach(o=>o.rotation.x=mix(o.rotation.x,f[n++]))});
}
let sentAt=0,restPause=0;
const stepNet=step;step=dt=>{
 if(guest()){const s=NET.snap;if(!s)return;applyFrame(s.f.map(v=>v/100),Math.min(1,dt*14));
  M.score=[+s.sc[0]||0,+s.sc[1]||0];M.clock=+s.ck||0;M.half=s.hf===2?2:1;M.c2=M.ps[s.c]||M.c2;M.ctrl=M.c2;M.owner=M.ps[s.o]||null;
  if(M.state!==s.st){M.state=String(s.st);if(s.st==='over')overlay('Матч окончен','В меню','cend');else if($('over'))$('over').innerHTML=''}msg(String(s.ms||''));return}
 stepNet(dt);if(!hostOn())return;
 if(M.owner&&M.owner.t===1&&M.owner.i)M.c2=M.owner;
 if(M.state==='break'){restPause+=dt;if(restPause>3){restPause=0;secondHalf()}}
};
const tickNet=Screens.quick.tick;Screens.quick.tick=(dt,time)=>{
 tickNet(dt,time);if(!NET||!NET.on)return;const now=Date.now();
 if(guest()){
  if(innerWidth<innerHeight&&M.state!=='replay')cam.yaw=-dir(1)*Math.PI/2;
  ui.querySelector?.('.pad')?.classList.toggle('atk',(M.owner?M.owner.t:M.b.x*dir(1)>0?1:0)===1);
  if(now-sentAt>45){sentAt=now;const w=world();NET.link?.send({g:1,club:NET.club,in:[+w.x.toFixed(2),+w.z.toFixed(2),input.sprint||keys.ShiftLeft?1:0],ev:NET.ev})}
 }else if(now-sentAt>45){sentAt=now;NET.link?.send({h:1,cfg:NET.cfg,f:snap().map(v=>Math.round(v*100)),sc:M.score,ck:+M.clock.toFixed(1),hf:M.half,st:M.state,c:M.ps.indexOf(M.c2),o:M.ps.indexOf(M.owner),ms:$('msg')?.textContent||''})}
};
const goNet=go;go=(name,arg)=>{if(NET&&NET.on&&name!=='quick'){leaveNet()}else if(NET&&!NET.on&&name!=='online'&&name!=='quick')leaveNet();goNet(name,arg)};
Screens.online={enter(){fixture=null;view(0,0,0,90,.7,.5);netUI()}};
const menuNet=Screens.menu.enter;Screens.menu.enter=()=>{menuNet();ui.querySelector?.('.hm header')?.insertAdjacentHTML('beforeend','<button data-go="online" style="display:block;margin-top:6px;border-color:#c6ff3d">🌐 Игра по сети</button>')};
ui.addEventListener('change',e=>{if(e.target.dataset?.net!=='club')return;const v=+e.target.value;Q().c=v;if(NET){NET.club=v;if(!NET.host)NET.link?.send({g:1,club:v})}});
ui.addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.n;if(!k)return;
 if(k==='create')connect(true,String(1000+Math.random()*9000|0));
 if(k==='join'){const code=$('code').value.trim();if(/^\d{4}$/.test(code))connect(false,code);else netUI('Введите 4 цифры.')}
 if(k==='start'&&NET?.peer){const pick=o=>Object.keys(o)[Math.random()*Object.keys(o).length|0];begin({a:NET.club,b:cl(NET.peer.club|0,0,ALL.length-1),ar:pick(ARENAS),w:pick(WEATHER)})}});

// ===== ПРАВИЛА: офсайд, карточки, стенка, 8 секунд вратаря, добавленное время =====
function offLine(t){const d=dir(t),u=team(1-t).map(q=>px(q)*d).sort((a,b)=>b-a);return Math.max(0,M.b.x*d,u[1]??u[0]??0)}
const isOff=q=>px(q)*dir(q.t)>offLine(q.t)+.3;
const releaseR=release;release=(p,...a)=>{
 const set=M.state==='restart'&&M.r&&/Аут|Угловой|ворот/.test(M.r.type);
 if(M.offside?.includes(p))M.flag=p;
 M.offside=set?[]:team(p.t).filter(q=>q!==p&&isOff(q));releaseR(p,...a)};
function sendOff(p){p.out=true;p.cool=1e9;if(M.ctrl===p)M.ctrl=near(team(p.t).filter(q=>q.i),M.b.x,M.b.z);if(M.c2===p)M.c2=near(team(p.t).filter(q=>q.i),M.b.x,M.b.z)}
const tackleR=tackleHit;tackleHit=p=>{
 const o=M.owner,behind=o&&Math.cos(p.face-o.face)>.6,before=M.state;tackleR(p);
 if(before!=='play'||M.state!=='restart'||!/Штраф|Пенальти/.test(M.r.type))return;
 M.added=Math.min(20,(M.added||0)+1.5);
 const r=Math.random(),red=p.i&&r<(behind?.08:.02),yellow=!red&&r<(behind?.5:.18);
 if(!red&&!yellow)return;if(yellow)p.yc=(p.yc||0)+1;
 const out=(red||p.yc>1)&&p.i&&team(p.t).length>8,name=(p.who?.last||(p===M.hero?hero().last:'')||'№'+(p.i+1));
 if(out)sendOff(p);M.added=Math.min(20,M.added+2);
 msg((out?'🟥 Удаление: ':'🟨 Жёлтая карточка: ')+name+(M.r.type==='Пенальти'?' · пенальти':' · штрафной'));
};
const restartR=restart;restart=(type,t,x,z)=>{
 restartR(type,t,x,z);M.offside=[];M.flag=null;M.gkTime=0;
 if(type!=='Штрафной')return;const gx=dir(t)*52.5,L=len(gx-x,z);if(L>30||L<12)return;
 const ux=(gx-x)/L,uz=-z/L;team(1-t).filter(q=>q.i&&q!==M.r.taker).slice(0,4).forEach((q,i)=>{const s=(i-1.5)*1.05;place(q,x+ux*9.15-uz*s,z+uz*9.15+ux*s);q.face=Math.atan2(-ux,-uz)});
};
const stepR=step;step=dt=>{
 stepR(dt);if(NET&&NET.on&&!NET.host)return;
 if(M.state==='goal'){if(!M.goalTime){M.goalTime=true;M.added=Math.min(20,(M.added||0)+3)}}else M.goalTime=false;
 if(M.state!=='play')return;const o=M.owner,f=M.flag||(o&&M.offside?.includes(o)?o:null);
 if(f){M.flag=null;restart('Офсайд',1-f.t,cl(px(f),-51,51),cl(pz(f),-33,33));return}
 if(o&&o.t!==M.kicker?.t)M.offside=[];
 if(o&&!o.i){M.gkTime=(M.gkTime||0)+dt;if(M.gkTime>8)restart('Угловой',1-o.t,-dir(o.t)*52,(pz(o)<0?-1:1)*33.5)}else M.gkTime=0;
};
const half2=secondHalf;secondHalf=()=>{M.added=0;half2()};
// серия пенальти в кубковых матчах
function shootout(){let a=0,b=0;for(let i=0;i<5||a===b;i++){if(Math.random()<.76)a++;if(Math.random()<.76)b++}return[a,b]}

// ===== ЧЕСТНЫЙ ОТБОР: мяч раньше ног = чисто, ноги раньше мяча = фол =====
const userOf=p=>p===M.ctrl&&!M.auto&&!p.t||(hostOn()&&p===M.c2);
tackle=(p,slide)=>{
 if(p.stun>0||p.slide>0||M.state!=='play'||M.owner===p)return;const o=M.owner,b=M.b,toBall=Math.atan2(b.x-px(p),b.z-pz(p));
 if(!userOf(p)){const behind=o&&Math.cos(toBall-o.face)>.5;if(behind&&Math.random()<.9)return;slide=!behind&&Math.random()<.18}
 const w=userOf(p)&&!p.t?world():{x:0,z:0};
 p.face=len(w.x,w.z)>.2?Math.atan2(w.x,w.z):len(b.x-px(p),b.z-pz(p))<4?toBall:p.face;
 p.sl=!!slide;p.done=false;p.slide=slide?.55:.28;const v=slide?11:6.5;p.vx=Math.sin(p.face)*v;p.vz=Math.cos(p.face)*v;
};
function card(p,red,yellow){
 const r=Math.random(),isRed=r<red,isYellow=!isRed&&r<red+yellow;if(!isRed&&!isYellow)return'';
 if(isYellow)p.yc=(p.yc||0)+1;const out=(isRed||p.yc>1)&&p.i&&team(p.t).length>8,name=p.who?.last||(p===M.hero?hero().last:'')||'№'+(p.i+1);
 if(out)sendOff(p);M.added=Math.min(20,(M.added||0)+2);return(out?'🟥 Удаление: ':'🟨 Жёлтая: ')+name;
}
function foul(p,o){
 const behind=Math.cos(p.face-o.face)>.6,d=dir(o.t),x=cl(px(o),-51,51),z=cl(pz(o),-33,33),pen=x*d>36&&Math.abs(z)<20.1;
 o.stun=p.sl?1:.4;M.added=Math.min(20,(M.added||0)+1);
 const mate=team(o.t).find(q=>q!==o&&q.i&&dist(q,M.b.x,M.b.z)<4&&(px(q)-px(o))*d>0);
 const adv=!pen&&mate&&Math.random()<.7;
 if(adv){M.owner=mate;M.last=o.t;if(!o.t)M.ctrl=mate}else restart(pen?'Пенальти':'Штрафной',o.t,pen?d*41.5:x,pen?0:z);
 const c=card(p,p.sl&&behind?.12:p.sl?.01:0,p.sl?(behind?.6:.2):behind?.15:.04);
 if(adv||c)msg([adv?'Преимущество':pen?'Пенальти':'Штрафной',c].filter(Boolean).join(' · '));
}
tackleHit=p=>{
 const o=M.owner,b=M.b;if(p.done||M.state!=='play'||(o&&o.t===p.t))return;
 const r=p.sl?1.2:.75,fx=px(p)+Math.sin(p.face)*r,fz=pz(p)+Math.cos(p.face)*r;
 if(b.y<1.1&&len(b.x-fx,b.z-fz)<(p.sl?.8:.65)){if(!o&&len(b.vx,b.vz)>20)return;p.done=true;p.tk++;
  if(o){o.cool=.8;o.stun=p.sl?.7:.3}M.owner=null;M.last=p.t;const v=p.sl?9:4;Object.assign(b,{vx:Math.sin(p.face)*v,vz:Math.cos(p.face)*v,vy:p.sl?1.5:.3});return}
 if(o&&len(px(o)-fx,pz(o)-fz)<(p.sl?.75:.55)){p.done=true;if(p.sl||Math.random()<.35)foul(p,o);else p.stun=.6}
};
const actN=act;act=(a,down,k)=>{if(a==='slide'&&!guest()){if(down&&M&&M.state==='play')tackle(M.ctrl,true);return}return actN(a,down,k)};
KEYMAP.KeyI='slide';
// ===== ЕСТЕСТВЕННОЕ ДВИЖЕНИЕ =====
const thinkN=think;think=(p,dt)=>{
 let[x,z,s]=thinkN(p,dt);if(!p.i||M.owner===p||(hostOn()&&p===M.c2))return[x,z,s];
 const o=M.owner;
 if(o&&o.t!==p.t&&M.press[p.t]?.[0]===p&&dist(p,px(o),pz(o))<4.5){ // сдерживает соперника, а не влетает в него
  const a=px(o)-dir(p.t)*1.4-px(p),c=pz(o)*.97-pz(p),L=len(a,c)||1;x=a/L;z=c/L;s=Math.min(1,L/1.5)*.9}
 else if(dist(p,M.b.x,M.b.z)>24&&M.counter<=0)s*=.62; // вдали от мяча трусцой
 const k=Math.min(1,dt*7);p.sx=(p.sx||0)+(x*s-(p.sx||0))*k;p.sz=(p.sz||0)+(z*s-(p.sz||0))*k;return[p.sx,p.sz,1];
};
// ===== ИГРА РУКОЙ И ПАС НАЗАД ВРАТАРЮ =====
const stepN=step;step=dt=>{
 const had=M.owner,spd=len(M.b.vx,M.b.vz),y=M.b.y,k=M.kicker;stepN(dt);
 const p=M.owner;if(had||!p||M.state!=='play'||(NET&&NET.on&&!NET.host))return;
 if(p.i&&spd>18&&y>1.15&&y<2&&Math.random()<.12){const d=dir(p.t),pen=px(p)*d<-36&&Math.abs(pz(p))<20.1,t=1-p.t;
  restart(pen?'Пенальти':'Штрафной',t,pen?dir(t)*41.5:px(p),pen?0:pz(p));msg('Игра рукой!')}
 else if(!p.i&&k&&k!==p&&k.t===p.t&&k.i&&spd>6&&y<1){const t=1-p.t;restart('Свободный удар',t,dir(t)*45,cl(pz(p),-9,9));msg('Пас назад вратарю в руки нельзя')}
};

let slow=0,broken=false;
function loop(ms){
 requestAnimationFrame(loop);
 try{frame(ms)}catch(e){console.error(e);if(!broken){broken=true;ui.insertAdjacentHTML('beforeend','<div class="hud">Ошибка: '+esc(e.message)+'</div>')}}
}
function frame(ms){
 const time=ms/1000,dt=Math.min(time-last,.05)||0;last=time;
 slow=dt>.045?slow+1:Math.max(0,slow-1);if(slow>90&&renderer.getPixelRatio()>1){renderer.setPixelRatio(1);resize()}
 if(Screens[current].tick)Screens[current].tick(dt,time);
 const c=Math.cos(cam.pitch)*cam.r;
 camera.position.set(cam.t.x+Math.sin(cam.yaw)*c,cam.t.y+Math.sin(cam.pitch)*cam.r,cam.t.z+Math.cos(cam.yaw)*c);
 camera.lookAt(cam.t);if($('load'))$('load').style.display='none';fxTick(dt,time);renderer.render(scene,camera);
}
// ===== АРЕНЫ, ПОГОДА, ЗВУК =====
const ARENAS={classic:{name:'Городская арена',rows:9,seat:['#26406b','#1d3254'],roof:'#c9d4e6',tower:34},
 bowl:{name:'Овальная чаша',rows:12,oval:1,seat:['#8d1f2d','#6f1823'],roof:'#eceff4',tower:30},
 village:{name:'Сельское поле',rows:3,village:1,seat:['#7a5c3e','#5f4730'],tower:20},
 imperial:{name:'Империал',rows:7,tiers:2,seat:['#2a2a33','#1c1c24'],roof:'#d4af37',tower:42}};
const WEATHER={sun:{name:'Солнечно',sky:'#79bdf2',hemi:.85,sun:1,col:'#fff1cc',lamp:0},
 cloud:{name:'Облачно',sky:'#8e9aa8',hemi:.9,sun:.3,col:'#dde4ee',lamp:0},
 rain:{name:'Дождь',sky:'#465262',hemi:.7,sun:.2,col:'#b9c8e0',lamp:.2},
 night:{name:'Ночь',sky:'#081528',hemi:.6,sun:.55,col:'#dfe8ff',lamp:.3}};
let arena=null,envKey='',crowds=[],lamps=[],rain=null,board3d=null,weather='night',cheer=0;
function buildArena(a,colors){
 const root=new THREE.Group();scene.add(root);crowds=[];lamps=[];
 const seats=[[],[]],o=new THREE.Object3D(),col=new THREE.Color();
 const still=m=>{m.castShadow=false;return m};
 still(mesh(new THREE.PlaneGeometry(400,400),a.village?'#2f5a2a':'#122019',0,-.05,0,root)).rotation.x=-Math.PI/2;
 const stand=(x,z,ry,len,rows,roof)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;root.add(g);g.updateMatrix();
  for(let t=0;t<(a.tiers||1);t++)for(let r=0;r<rows;r++){const h=1+r*1.1+t*(rows*1.1+3),d=-(r*2+t*(rows*2-3));
   still(box(len,t?1.2:h,2,a.seat[r%2],0,t?h-.6:h/2,d,g));
   for(let s=-len/2+1;s<len/2;s+=1.5)if(Math.random()<(a.village?.3:.55))seats[(s/6&1)].push(new THREE.Vector3(s,h+.5,d).applyMatrix4(g.matrix))}
  if(roof)still(box(len,.5,8,a.roof,0,rows*1.1*(a.tiers||1)+(a.tiers?10:5),-rows*(a.tiers?3:1.8),g))};
 if(a.oval)for(let i=0;i<36;i++){const t=i/36*Math.PI*2,x=Math.cos(t)*68,z=Math.sin(t)*51;stand(x,z,Math.atan2(-x/68/68,-z/51/51),12,a.rows,true)}
 else{stand(0,-41,0,112,a.rows,!a.village);stand(0,41,Math.PI,a.village?60:112,a.rows,!a.village);
  if(!a.village){stand(-62,0,Math.PI/2,74,a.rows,true);stand(62,0,-Math.PI/2,74,a.rows,true)}
  else for(let i=0;i<40;i++){const x=(i%2?1:-1)*(64+Math.random()*14),z=(i/40-.5)*100;still(cyl(.4,.6,3,'#5f4730',x,1.5,z,root));still(mesh(new THREE.ConeGeometry(2.5,6,8),'#1f6b35',x,6,z,root))}}
 const n=new THREE.CylinderGeometry(.25,.38,.85,6);
 seats.forEach(list=>{const m=new THREE.InstancedMesh(n,mat('#fff'),list.length);
  m.userData.crowd=1;list.forEach((v,i)=>{o.position.copy(v);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,col.set(Math.random()<.65?colors[Math.random()*2|0]:['#f4f8ff','#222a38','#ffd23f'][Math.random()*3|0]))});root.add(m);crowds.push(m);
  const h=new THREE.InstancedMesh(new THREE.SphereGeometry(.24,6,4),mat('#ffffff'),list.length);list.forEach((v,i)=>{o.position.set(v.x,v.y+.65,v.z);o.updateMatrix();h.setMatrixAt(i,o.matrix);h.setColorAt(i,col.set(['#f1c29b','#d9a077','#a86b45','#6e442c'][Math.random()*4|0]))});m.add(h)});
 decorate(root,colors,seats[0].concat(seats[1]));
 // рекламные щиты
 const ad=text=>new THREE.MeshBasicMaterial({map:canvasTex(1024,32,g=>{g.fillStyle='#10233f';g.fillRect(0,0,1024,32);g.fillStyle='#ffd23f';g.font='bold 24px sans-serif';for(let i=0;i<4;i++)g.fillText(text,i*256+20,25)})});
 const ads=ad('FOOTBALL RISE ★'),ads2=ad('КВАС «ГРОМ» ●');
 for(const s of[-1,1]){still(box(104,1,.3,s<0?ads:ads2,0,.5,s*37,root));still(box(.3,1,60,s<0?ads2:ads,s*57,.5,0,root))}
 // туннель
 for(const x of[-3,3])still(box(.6,3,5,'#8592a8',x,1.5,-39,root));
 still(box(6.6,.5,5,'#ffd23f',0,3.2,-39,root));still(box(5.4,2.9,.2,'#05070c',0,1.45,-40,root));
 // табло
 const cv=document.createElement('canvas');cv.width=512;cv.height=160;
 board3d={cv,tex:new THREE.CanvasTexture(cv),text:''};
 still(box(.5,14,.5,'#39475f',62,7,-44,root));still(box(.5,14,.5,'#39475f',50,7,-52,root));
 const scr=still(mesh(new THREE.PlaneGeometry(22,7),new THREE.MeshBasicMaterial({map:board3d.tex}),56,17,-48,root));scr.lookAt(0,8,0);
 // прожекторы
 for(const x of[-70,70])for(const z of[-56,56]){
  still(cyl(.5,.9,a.tower,'#8592a8',x,a.tower/2,z,root));
  const bulb=new THREE.MeshBasicMaterial({color:'#555555'}),head=still(box(9,5,.6,bulb,x,a.tower+2,z,root));head.lookAt(0,0,0);
  const l=new THREE.PointLight('#fff1c4',0,160);l.position.set(x*.85,a.tower,z*.85);lamps.push({l,bulb})}
 return root;
}
function setEnv(a,w,colors){
 weather=w;const W=WEATHER[w],key=a+w+colors;if(key===envKey)return;envKey=key;
 if(arena){scene.remove(arena);arena.traverse(m=>{if(m.isInstancedMesh&&m.dispose)m.dispose();if(m.geometry){m.geometry.dispose();if(m.material.map)m.material.map.dispose();m.material.dispose()}})}
 arena=buildArena(ARENAS[a],colors);
 scene.background=new THREE.Color(W.sky);scene.fog=new THREE.Fog(W.sky,w==='rain'?90:160,w==='rain'?300:520);
 hemi.intensity=W.hemi;sun.intensity=W.sun;sun.color.set(W.col);
 lamps.forEach(q=>{q.l.intensity=W.lamp;q.bulb.color.set(W.lamp?'#fffbe8':'#59616f')});
 if(!rain){const g=new THREE.BufferGeometry(),p=[];for(let i=0;i<300;i++){const x=(Math.random()-.5)*90,y=Math.random()*35,z=(Math.random()-.5)*90;p.push(x,y,z,x+.15,y+1.1,z)}
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));rain=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#b8d4ff',transparent:true,opacity:.45}));rain.frustumCulled=false;scene.add(rain)}
 rain.visible=w==='rain';
}
// ----- звук (создаётся процедурно) -----
let AC=null,master,noise,hum;
const volume=()=>Store.data.vol??.6;
function audio(){
 if(AC){if(AC.state==='suspended')AC.resume();return}
 const A=window.AudioContext||window.webkitAudioContext;if(!A)return;
 AC=new A();master=AC.createGain();master.gain.value=volume();master.connect(AC.destination);
 noise=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 hum=hiss(500,.7,0,0,true);
}
function env(g,v,dur,at){const t=AC.currentTime+at;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
function hiss(freq,q,v,dur,loop,at=0){if(!AC)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise;s.loop=true;f.type='bandpass';f.frequency.value=freq;f.Q.value=q;s.connect(f);f.connect(g);g.connect(master);
 s.start(AC.currentTime+at);if(loop)g.gain.value=0;else{env(g,v,dur,at);s.stop(AC.currentTime+at+dur)}return g}
function tone(freq,end,v,dur,type='sine',at=0){if(!AC)return;const s=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;s.type=type;s.frequency.setValueAtTime(freq,t);s.frequency.exponentialRampToValueAtTime(end,t+dur);env(g,v,dur,at);s.connect(g);g.connect(master);s.start(t);s.stop(t+dur)}
const sfx={post(){tone(620,590,.4,.5,'triangle');tone(1240,1200,.15,.3)},kick(v){tone(170,50,.3+v*.5,.14);hiss(1800,1,.15+v*.2,.05)},pass(){tone(260,110,.25,.09);hiss(2500,2,.08,.04)},
 whistle(n=1){for(let i=0;i<n;i++){tone(2350,2300,.12,.3,'square',i*.4);tone(2480,2440,.08,.3,'square',i*.4)}},
 goal(){cheer=4;hiss(900,.6,.8,3.5);[392,494,587,784].forEach((f,i)=>tone(f,f,.15,.35,'triangle',i*.18))},
 click(){tone(700,900,.12,.07,'triangle')}};
addEventListener('pointerdown',audio);addEventListener('keydown',audio);
ui.addEventListener('click',e=>{if(e.target.closest('button')&&!e.target.closest('[data-pad]'))sfx.click()});
const release0=release;release=(p,x,y,z)=>{const v=len(x,z);release0(p,x,y,z);v>24?sfx.kick(cl((v-20)/15,0,1)):sfx.pass()};
const restart0=restart;restart=(type,...r)=>{restart0(type,...r);if(/Штраф|Пенальти|Начальный/.test(type))sfx.whistle()};
// ----- привязка к экранам -----
const colorsOf=()=>fixture?[fixture.c[0].c1,fixture.c[1].c1]:['#e63946','#3a86ff'];
const pickKey=(v,list,n)=>list[v]?v:Object.keys(list)[n%4];
let seen='';
const go0=go;go=(name,arg)=>{
 if(name==='quick'){const c=fixture&&C(),i=c?c.cal:Math.random()*4|0;
  setEnv(c?(typeof fixture.c[0].seats==='number'?Object.keys(ARENAS)[c.club%4]:'imperial'):pickKey(Store.data.arena,ARENAS,i),c?Object.keys(WEATHER)[(i*7+c.year)%4]:pickKey(Store.data.weather,WEATHER,Math.random()*4|0),colorsOf())}
 else setEnv('classic',name==='drill'||name==='training'?'sun':'night',['#e63946','#3a86ff']);
 seen='';go0(name,arg)};
const panelAdd=(sel,html)=>{const e=ui.querySelector&&ui.querySelector(sel);if(e)e.insertAdjacentHTML('beforebegin',html)};
const volumeUI=()=>`<label>Громкость<input type="range" min="0" max="100" data-vol="1" value="${volume()*100}"></label>`;
const setup0=Screens.setup.enter;Screens.setup.enter=()=>{setup0();const any={name:'Случайно'};panelAdd('.panel .tabs',option('arena','Стадион',{auto:any,...ARENAS})+option('weather','Погода',{auto:any,...WEATHER}))};
const settings0=Screens.settings.enter;Screens.settings.enter=()=>{settings0();panelAdd('.bar button',volumeUI())};
const overlay0=overlay;overlay=(...a)=>{overlay0(...a);if(a[2]==='resume')panelAdd('.modal button',volumeUI())};
ui.addEventListener('input',e=>{if(!e.target.dataset||!e.target.dataset.vol)return;Store.data.vol=e.target.value/100;Store.save();if(master)master.gain.value=volume()});
function fxTick(dt,time){
 liven(time);
 const match=current==='quick'&&M;cheer=Math.max(0,cheer-dt);
 if(match&&M.state!==seen){if(M.state==='goal')sfx.goal();if(M.state==='break')sfx.whistle(2);if(M.state==='over')sfx.whistle(3);seen=M.state}
 const near=match?cl((Math.abs(M.b.x)-25)/27,0,1):0;
 if(hum)hum.gain.value=match&&M.state!=='pause'?.07+near*.1+Math.min(cheer,1)*.15+Math.sin(time*.7)*.015:current==='menu'?.03:0;
 crowds.forEach((m,i)=>m.position.y=cheer?Math.abs(Math.sin(time*8+i*1.6))*.8:Math.max(0,Math.sin(time*2+i*3))*near*.25);
 const L=WEATHER[weather].lamp;lamps.forEach((q,i)=>q.l.intensity=cheer?L+.25+Math.sin(time*14+i*2)*.25:L);
 if(rain&&rain.visible){rain.position.set(cam.t.x,-(time*28%12),cam.t.z)}
 if(board3d){const t=match?`${M.score[0]} : ${M.score[1]}|${M.state==='goal'?'ГОЛ!':Math.floor((M.half-1)*45+Math.min(M.clock/HALF,1)*45)+'′'}`:'FOOTBALL|RISE';
  if(t!==board3d.text){board3d.text=t;const g=board3d.cv.getContext('2d'),[a,b]=t.split('|');g.fillStyle='#05070c';g.fillRect(0,0,512,160);g.fillStyle='#ffd23f';g.textAlign='center';g.font='bold 72px sans-serif';g.fillText(a,256,74);g.fillText(b,256,146);board3d.tex.needsUpdate=true}}
}

go('menu');requestAnimationFrame(loop);
