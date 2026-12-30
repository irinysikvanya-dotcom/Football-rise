// ===== БЫСТРЫЙ МАТЧ: команды → форма и стадион → настройки → старт =====
let qmStep=0,qmModels=[],qmKey=['',''];
const STEPS=['Команды','Форма и стадион','Настройки','Матч'];
const qm=()=>{const q=Q();q.k1??=0;q.k2??=1;q.len??=150;return q};
const clubOf=side=>{const q=qm();return side?ALL[q.o]:q.l?ALL[q.c]:null};
const kitColor=side=>{const c=clubOf(side);if(!c)return hero().shirt;return (side?qm().k2:qm().k1)?c.away:c.home};
function power(i){const l=roster(i),top=(pos,n)=>{const a=l.filter(p=>p.pos===pos).map(p=>p.r).sort((x,y)=>y-x).slice(0,n);return a.length?Math.round(a.reduce((s,v)=>s+v,0)/a.length):ALL[i].r};return[['АТК',top('F',3)],['ПЗЩ',top('M',3)],['ЗАЩ',top('D',4)]]}
const starOf=i=>roster(i).filter((p,k)=>xi(i).includes(k)&&p.pos!=='G').sort((a,b)=>b.r-a.r)[0]||roster(i)[0];
function crest(c,s){return badge(c,s)}
function teamCard(side){
 const q=qm(),c=clubOf(side),lk=side?'ol':'l',league=q[lk];
 const opts=PICK.map(([n],i)=>side&&!i?'':`<option value="${i}" ${i===league?'selected':''}>${n}</option>`).join('');
 const stats=c?power(side?q.o:q.c):[['РЕЙТ',ovr(hero())]];
 const stars=Math.max(1,Math.min(5,Math.round(((c?c.r:ovr(hero()))-58)/6)));
 const star=c?starOf(side?q.o:q.c):hero();
 return`<section class="qm-card ${side?'away':'home'}" style="--kit:${kitColor(side)}">
 <header><b>${side?'СОПЕРНИК':'ВАША КОМАНДА'}</b><select data-m="${lk}">${opts}</select></header>
 <div class="qm-club">${c?`<button data-mm="prev${side}" aria-label="Назад">‹</button><strong>${esc(c.name)}</strong><button data-mm="next${side}" aria-label="Вперёд">›</button>`:'<strong>Свой футболист</strong>'}</div>
 <div class="qm-body"><div class="qm-info">${c?crest(c,54):''}${stats.map(([n,v])=>`<div class="qm-bar"><span>${n}</span><i><u style="width:${v}%"></u></i><b>${v}</b></div>`).join('')}<div class="qm-stars">${'★'.repeat(stars)}<em>${'★'.repeat(5-stars)}</em></div><small>${esc(star.last||'')}</small></div><div class="qm-slot" data-slot="${side}"></div></div></section>`;
}
const chips=(key,list,val)=>`<div class="qm-chips">${list.map(([v,n])=>`<button data-mm="set:${key}:${v}" class="${String(v)===String(val)?'on':''}">${n}</button>`).join('')}</div>`;
const shirt=col=>`<svg viewBox="0 0 40 36" width="34" height="30"><path d="M12 2 2 8l4 9 5-2v19h18V15l5 2 4-9-10-6q-8 7-16 0z" fill="${col}" stroke="#fff" stroke-width="1.5"/></svg>`;
function kitCard(side){
 const c=clubOf(side),k=side?qm().k2:qm().k1,key=side?'k2':'k1';
 return`<section class="qm-card ${side?'away':'home'}" style="--kit:${kitColor(side)}"><header><b>${c?esc(c.name):'Свой футболист'}</b></header><div class="qm-body"><div class="qm-info">${c?[['Домашняя',c.home],['Гостевая',c.away]].map(([n,col],i)=>`<button class="qm-kit ${k===i?'on':''}" data-mm="set:${key}:${i}">${shirt(col)}<span>${n}</span></button>`).join(''):'<small>Форма из редактора игрока</small>'}</div><div class="qm-slot" data-slot="${side}"></div></div></section>`;
}
const dict=o=>[['auto','Случайно'],...Object.entries(o).map(([k,v])=>[k,v.name])];
function qmBody(){
 const q=qm(),d=Store.data;
 if(qmStep===0)return`<div class="qm-duel">${teamCard(0)}<div class="qm-vs">VS</div>${teamCard(1)}</div>`;
 if(qmStep===1)return`<div class="qm-duel">${kitCard(0)}<div class="qm-mid"><h3>Стадион</h3>${chips('arena',dict(ARENAS),d.arena)}<h3>Погода</h3>${chips('weather',dict(WEATHER),d.weather)}</div>${kitCard(1)}</div>`;
 if(qmStep===2)return`<div class="qm-sheet"><h3>Сложность</h3>${chips('level',Object.entries(LEVELS).map(([k,v])=>[k,v.name]),d.level)}<h3>Длина матча</h3>${chips('len',[[60,'2 мин'],[150,'5 мин'],[240,'8 мин']],q.len)}<h3>Ваша схема</h3>${chips('form',Object.keys(FORMS).map(k=>[k,k]),d.form)}<h3>Схема соперника</h3>${chips('foe',Object.keys(FORMS).map(k=>[k,k]),d.foe)}<label>Громкость<input type="range" min="0" max="100" data-vol="1" value="${volume()*100}"></label></div>`;
 const A=clubOf(0),B=clubOf(1),name=(o,k)=>k==='auto'?'Случайно':o[k]?.name||'';
 return`<div class="qm-duel final">${[A,B].map((c,s)=>`<section class="qm-card ${s?'away':'home'}" style="--kit:${kitColor(s)}"><header><b>${c?esc(c.name):s?'Соперник':'Ваша команда'}</b></header><div class="qm-body"><div class="qm-info">${c?crest(c,64):''}</div><div class="qm-slot" data-slot="${s}"></div></div></section>`).join(`<div class="qm-mid sum"><div class="qm-vs">VS</div><p>${name(ARENAS,d.arena)}<br>${name(WEATHER,d.weather)}<br>${LEVELS[d.level].name} · ${q.len===60?2:q.len===150?5:8} мин</p></div>`)}</div>`;
}
function qmRender(){
 const q=qm(),last=qmStep===3;
 ui.innerHTML=`<div class="qm"><div class="qm-title"><button data-go="menu" class="qm-x" aria-label="В меню">✕</button><h2>БЫСТРЫЙ МАТЧ</h2></div>
 <nav>${STEPS.map((n,i)=>`<button data-mm="step:${i}" class="${i===qmStep?'on':i<qmStep?'done':''}">${n}</button>`).join('')}</nav>
 <main>${qmBody()}</main>
 <footer>${qmStep?'<button data-mm="back">‹ Назад</button>':q.l===1?'<button data-qm="squad">Состав АПЛ</button>':'<span></span>'}<button class="qm-go" data-mm="${last?'start':'ok'}">${['Сохранить команды','Сохранить','Всё готово','НАЧАТЬ МАТЧ'][qmStep]}</button></footer></div>`;
 qmSync();
}
// 3D-футболисты в карточках
function qmDrop(){qmModels.forEach(m=>{if(!m)return;const i=actors.indexOf(m);if(i>=0){actors.splice(i,1);dispose(m)}});qmModels=[];qmKey=['','']}
function qmSync(){
 for(const s of[0,1]){const c=clubOf(s),q=qm(),p=c?starOf(s?q.o:q.c):hero(),col=kitColor(s),key=[c?c.code:'me',p.last,p.num,col].join();
  if(key===qmKey[s])continue;const old=qmModels[s];if(old&&actors.includes(old)){actors.splice(actors.indexOf(old),1);dispose(old)}
  let data=p;if(c){const look=randomLook(c.code+p.first+p.last,'');if(p.h)look.h=p.h;if(c.code==='MCI'&&p.num===9)Object.assign(look,HAALAND);data={last:p.last,num:p.num,shirt:col,trim:col==='#f4f4f4'?'#111111':'#ffffff',shorts:col,look}}
  qmModels[s]=add(data,0,0,0);qmModels[s].visible=false;qmKey[s]=key}
}
const ray=new THREE.Raycaster();
function qmPlace(time){
 for(const s of[0,1]){const m=qmModels[s],e=ui.querySelector?.(`[data-slot="${s}"]`);if(!m)continue;
  const r=e&&e.getBoundingClientRect();if(!r||r.height<50){m.visible=false;continue}
  const at=y=>{ray.setFromCamera({x:(r.left+r.width/2)/innerWidth*2-1,y:1-y/innerHeight*2},camera);const o=ray.ray.origin,d=ray.ray.direction,t=-o.z/d.z;return{x:o.x+d.x*t,y:o.y+d.y*t}};
  const top=at(r.top+4),bot=at(r.bottom-4),h=Math.min(top.y-bot.y,Math.abs(at(r.top).y-at(r.bottom).y));
  m.visible=true;m.position.set(bot.x,Math.max(0,bot.y),0);m.scale.setScalar(h/2.05);m.rotation.y=(s?-.35:.35)+Math.sin(time*.8+s)*.12}
}
Screens.setup={enter(){
  fixture=null;qmKey=['',''];qmModels=[];const d=Store.data;
  setEnv(ARENAS[d.arena]?d.arena:'bowl',WEATHER[d.weather]?d.weather:'night',[kitColor(0),kitColor(1)]);
  const dist=9,fov=innerWidth<innerHeight?62:45;view(0,dist*Math.tan(fov*Math.PI/360),0,dist,0,0);qmRender()},
 tick(dt,time){qmPlace(time)}};
function qmPick(side,step){const q=qm(),list=PICK[side?q.ol:q.l][1],key=side?'o':'c';let i=list.indexOf(q[key]);do{i=(i+step+list.length)%list.length;q[key]=list[i]}while(q.l&&q.o===q.c)}
function qmFix(){const q=qm();if(q.l&&!PICK[q.l][1].includes(q.c))q.c=PICK[q.l][1][0];if(!PICK[q.ol][1].includes(q.o))q.o=PICK[q.ol][1][0];if(q.l&&q.c===q.o)qmPick(1,1)}
quickPlay=()=>{const q=qm(),d=Store.data;HALF=q.len;if(!q.l){fixture=null;return go('quick')}
 const A=ALL[q.c],B=ALL[q.o];if(q.c===q.o)return;const a=q.k1?A.away:A.home;let b=q.k2?B.away:B.home;if(b===a)b=q.k2?B.home:B.away;if(b===a)b=a==='#111111'?'#f4f4f4':'#111111';
 fixture={epl:true,quick:true,friendly:true,ids:[q.c,q.o],kit:[a,b],c:[A,B].map((k,t)=>({name:k.name,r:k.r,c1:[a,b][t],c2:[a,b][t]}))};go('quick')};
// другие режимы играют обычной длиной матча
const goQM=go;go=(name,arg)=>{if(name==='menu'){qmStep=0;HALF=150}if(name==='career'||name==='online'||name==='epl')HALF=150;goQM(name,arg)};
ui.addEventListener('change',e=>{const k=e.target.dataset?.m;if(!k)return;const q=qm();q[k]=+e.target.value;qmFix();Store.save();qmRender()});
ui.addEventListener('click',e=>{const a=e.target.closest('button')?.dataset.mm;if(!a)return;const[cmd,k,v]=a.split(':'),q=qm(),d=Store.data;
 if(cmd==='start')return quickPlay();
 if(cmd==='ok')qmStep++;else if(cmd==='back')qmStep--;else if(cmd==='step')qmStep=+k;
 else if(cmd==='set'){if(k==='k1'||k==='k2'||k==='len')q[k]=+v;else d[k]=v;
  if(k==='arena'||k==='weather'){setEnv(ARENAS[d.arena]?d.arena:'bowl',WEATHER[d.weather]?d.weather:'night',[kitColor(0),kitColor(1)])}}
 else qmPick(+cmd.slice(-1),cmd.startsWith('next')?1:-1);
 const sheet=ui.querySelector?.('main'),top=sheet?.scrollTop;Store.save();qmRender();const n=ui.querySelector?.('main');if(n&&top)n.scrollTop=top});
