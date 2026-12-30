// ===== КЛУБЫ =====
const CLUBS=['Речной Бриз','Северный Ветер','Шахта-7','Степные Волки','Маяк','Кедр','Локомотив Юг','Гранит','Янтарь','Беркут','Метеор','Крепость','Атлас','Комета','Титан Сити','Аврора','Империал','Олимп','Гроза','Корона'].map((name,i)=>{
 const r=48+i*2,hue=i*67%360,hex=(h,l)=>'#'+[0,8,4].map(n=>{const k=(n+h/30)%12;return Math.round(255*(l-.7*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')}).join('');
 return{name,r,c1:hex(hue,.5),c2:hex((hue+180)%360,.8),budget:+(Math.pow(r/50,8)*2).toFixed(1),stadium:'«'+name+' Арена»',seats:(3+i*i/6|0)*1000}});
const FN=['Иван','Марк','Лев','Тимур','Артур','Ян','Денис','Роман'],LN=['Соколов','Бергер','Амиров','Коваль','Роша','Мендес','Волков','Танака','Дюран','Ким','Орсини'];
let squad=i=>Array.from({length:16},(_,k)=>({name:FN[(i+k*3)%8]+' '+LN[(i*5+k)%11],pos:POS[k<2?0:k<7?1:k<12?2:3],r:CLUBS[i].r+(k*7+i)%11-5}));

// ===== КАРЬЕРА =====
let fixture=null,careerTab='main',offerNote='';
const C=()=>Store.data.career,P=()=>Store.data.player;
const season=()=>({g:0,a:0,n:0,sum:0});
function newCareer(){
 for(const k in P().stats)P().stats[k]=Math.min(P().stats[k],62);
 Store.data.career={year:1,round:0,club:0,rep:5,trust:40,sp:2,pot:Math.min(95,ovr(P())+22+Math.random()*12|0),wage:1,years:2,trains:0,st:season(),total:0,nodes:[],offers:[],log:'Вы подписали первый контракт.',hist:[],trophies:[],awards:[],caps:0,ng:0};newSeason();Store.save();
}
const value=()=>{const c=C(),a=P().age,o=ovr(P());return +(Math.pow(o/50,7)*(a<22?1.3:a<29?1:Math.max(.2,1-(a-28)*.12))*(1+Math.max(0,c.pot-o)/60)*(1+c.st.g*.03+c.st.a*.02)).toFixed(2)};
const role=()=>C().trust>=60?'Основа':C().trust>=25?'Запасной':'Вне заявки';

const goalsFor=(a,b)=>{let n=0;for(let i=0;i<5;i++)if(Math.random()<.27+(a-b)/150)n++;return n};
function makeOffers(){
 const c=C(),o=ovr(P()),v=value();
 c.offers=CLUBS.map((k,i)=>i).filter(i=>i!==c.club&&CLUBS[i].r<=o+3+c.rep/8&&CLUBS[i].budget>=v).slice(-3)
  .map(i=>({club:i,wage:+(1+v*.8+CLUBS[i].r/40).toFixed(1),years:2+(Math.random()*3|0),asked:false}));
 if(c.years<=1&&(c.trust>=30||!c.offers.length))c.offers.push({club:c.club,wage:+(c.wage*1.15).toFixed(1),years:2,asked:false});
}
// ===== ДЕРЕВО РАЗВИТИЯ =====
const TREE=[['Атака',[['Точный удар','shot'],['Плеймейкер','pass'],['Магия дриблинга','drib']]],['Физика',[['Рывок','accel'],['Спринтер','speed'],['Мотор','stam']]],['Оборона',[['Отбор','def'],['Мощь','str'],['Стена','def']]]];
function upgrade(id){const c=C(),[b,i]=id.split('-').map(Number),cost=i+2,k=TREE[b][1][i][1];
 if(c.nodes.includes(id)||c.sp<cost||(i&&!c.nodes.includes(b+'-'+(i-1))))return;
 c.sp-=cost;c.nodes.push(id);P().stats[k]=Math.min(99,P().stats[k]+3+i*2);Store.save()}

// ===== ЭКРАН КАРЬЕРЫ =====
const cb=(a,l,cls='')=>`<button class="${cls}" data-c="${a}">${l}</button>`;
function careerUI(){
 ensureWorld();const c=C(),p=P(),k=CLUBS[c.club],next=mine();let h='';
 if(careerTab==='main')h=`<p>${c.log}</p><p>Сезон ${c.year}, туров сыграно ${c.round}/19 · ${p.age} лет · рейтинг ${ovr(p)} (потенциал ${c.pot})<br>Роль: <b>${role()}</b> (доверие ${c.trust|0}) · репутация ${c.rep|0}<br>Контракт ${c.wage} млн/год, лет: ${c.years} · цена ${value()} млн<br>Сезон: матчей ${c.st.n}, голов ${c.st.g}, передач ${c.st.a}, средняя ${c.st.n?(c.st.sum/c.st.n).toFixed(1):'—'}<br>Сборная: ${called()?'вы в составе':'вызов при репутации 20 и рейтинге 62'}</p><p><b>Дальше: ${COMP[CAL[c.cal]]}</b><br>${T(next[0]).name} — ${T(next[1]).name}</p>`+(c.years>0?cb('play','Играть матч','main')+cb('sim','Симулировать'):'<p>Контракт истёк. Выберите предложение.</p>')+` <button data-go="training">Тренировка</button>`;
 if(careerTab==='tree')h=`<h2>Очки навыков: ${c.sp}</h2>`+TREE.map(([n,l],b)=>`<p>${n}</p>`+l.map(([t,s],i)=>cb('up:'+b+'-'+i,`${i?'└ ':''}${t}: ${STATS[s]} +${3+i*2} (${c.nodes.includes(b+'-'+i)?'✓':i+2})`,c.nodes.includes(b+'-'+i)?'on':'')).join('<br>')).join('')+'<p>'+Object.entries(STATS).map(([s,l])=>l+' '+p.stats[s]).join(' · ')+'</p>';
 if(careerTab==='offers')h=`<p>${offerNote||'Предложения приходят в середине и в конце сезона.'}</p>`+c.offers.map((o,i)=>`<p><b>${CLUBS[o.club].name}</b> (рейтинг ${CLUBS[o.club].r}): ${o.wage} млн, лет: ${o.years}</p>${cb('yes:'+i,'Подписать','main')}${o.asked?'':cb('ask:'+i,'Просить +20%')}`).join('');
 if(careerTab==='clubs')h=LEAGUES.map(([n,ids])=>`<p><b>${n}</b></p>`+tableHTML(ids)).join('');
 if(careerTab==='cup')h=['C','I','T'].map(bracket).join('');
 if(careerTab==='stats')h=statsHTML();
 if(careerTab.startsWith('club:')){const i=+careerTab.slice(5),q=CLUBS[i];h=`<h2 style="border-left:12px solid ${q.c1};border-right:12px solid ${q.c2};padding:0 8px">${q.name}</h2><p>Рейтинг ${q.r} · бюджет ${q.budget} млн<br>${q.stadium}${q.seats?`, ${q.seats} мест`:''}</p><p>${squad(i).map(m=>`${m.name} — ${m.pos}, ${m.r}`).join('<br>')}</p>`}
 ui.innerHTML=`<div class="panel full"><h2>${esc(p.first)} ${esc(p.last)} · ${k.name}</h2><div class="tabs">${cb('tab:main','Обзор')}${cb('tab:tree','Навыки')}${cb('tab:offers','Трансферы'+(c.offers.length?' •':''))}${cb('tab:clubs','Лиги')}${cb('tab:cup','Кубки')}${cb('tab:stats','Статы')}</div>${h}<p>${back}</p></div>`;
}
ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.act==='cend')return endFixture();if(!b.dataset.c)return;
 const[a,v]=b.dataset.c.split(':'),c=C();
 if(a==='play'||a==='sim')return playRound(a==='sim');
 if(a==='drill')return go('drill',v);
 if(a==='tab'){careerTab=v;offerNote=''}
 if(a==='club')careerTab='club:'+v;
 if(a==='up')upgrade(v);
 const o=c&&c.offers[+v];
 if(a==='ask'){o.asked=true;if(Math.random()<.35+c.rep/150){o.wage=+(o.wage*1.2).toFixed(1);offerNote='Клуб согласился.'}else if(Math.random()<.3){c.offers.splice(+v,1);offerNote='Клуб отозвал предложение.'}else offerNote='Клуб отказался повышать.'}
 if(a==='yes'){if(o.club!==c.club){c.trust=45;c.log='Переход в «'+CLUBS[o.club].name+'».'}else c.log='Контракт продлён.';Object.assign(c,{club:o.club,wage:o.wage,years:o.years,offers:[]});careerTab='main'}
 Store.save();careerUI()});

// ===== ТРЕНИРОВКИ =====
const DRILLS={dribble:'Дриблинг между конусами',shots:'Удары',pass:'Передачи',speed:'Скорость',penalty:'Пенальти',free:'Штрафные',control:'Контроль мяча'};
let D=null;
const goalShot=k=>['shots','penalty','free'].includes(k);
function drillReset(){
 const k=D.k,m=D.me;D.t=0;D.fly=null;D.to=null;D.i=0;
 const start={dribble:[0,0],shots:[33,(Math.random()-.5)*20],penalty:[41.5,0],free:[30,(Math.random()-.5)*16],pass:[0,0],speed:[0,0],control:[0,0]}[k];
 D.start=new THREE.Vector3(start[0],.3,start[1]);ball.position.copy(D.start);m.position.set(start[0]-.9,0,start[1]);
 if(D.gk)D.gk.position.set(52,0,0),D.gk.rotation.z=0;
}
function drillDone(ok){
 D.tries++;D.ok+=ok?1:0;let t=`${ok?'Успех!':'Мимо.'} ${D.ok}/${D.tries}`;
 if(D.tries===5){const c=C();if(D.ok>=3&&c&&c.trains<3){c.trains++;c.sp++;c.trust=cl(c.trust+2,0,100);Store.save();t+=' · +1 очко навыков'}else t+=c?' · без награды':'';D.tries=D.ok=0}
 $('msg').textContent=t;drillReset();
}
Screens.training={enter(){view(47,1,0,30,-1.2,.3);const c=C();ui.innerHTML=`<div class="panel"><h2>Тренировки</h2><p>5 попыток, 3 удачные дают очко навыков (до 3 раз между матчами карьеры).</p>${Object.entries(DRILLS).map(([k,l])=>cb('drill:'+k,l)).join(' ')}<p>${c?'<button data-go="career">К карьере</button> ':''}${back}</p></div>`}};
Screens.drill={enter(k='shots'){D={k,tries:0,ok:0,me:add(hero(),0,0,Math.PI/2),s:hero().stats};
 const cone=(x,z)=>{const m=mesh(new THREE.ConeGeometry(.35,.8,10),'#ff7a1a',x,.4,z);actors.push(m);return m};
 if(goalShot(k))D.gk=add(Object.assign(newPlayer(),{num:1,shirt:'#2ec4b6'}),52,0,-Math.PI/2);
 if(k==='free')D.wall=[-1,0,1].map(i=>add(Object.assign(newPlayer(),{shirt:'#3a86ff'}),38,i*.8,-Math.PI/2));
 if(k==='dribble')D.cones=[1,2,3,4,5].map(i=>cone(i*4,i%2?2:-2));
 if(k==='pass')D.mate=add(Object.assign(newPlayer(),{shirt:'#ffd23f'}),14,0,-Math.PI/2);
 if(k==='speed')cone(20,1.5),cone(20,-1.5);
 drillReset();
 if(goalShot(k))view(46,1,D.start.z/2,k==='penalty'?13:25,-Math.PI/2,.22);else view(k==='control'?0:10,1,0,k==='control'?8:24,k==='control'?0:-Math.PI/2,k==='control'?.15:.85);
 const hint={dribble:'Касайтесь поля: бегите к конусам по порядку за 14 секунд.',pass:'Коснитесь места, куда отдать пас партнёру (с упреждением).',speed:'Быстро жмите «Бег»: 20 метров за 5 секунд.',control:'Нажмите «Принять», когда мяч опустится к ноге.'}[k]||'Коснитесь точки в воротах.';
 ui.innerHTML=`<div class="hud"><h2>${DRILLS[k]}</h2><div id="msg">${hint}</div></div><div class="bar">${k==='speed'?'<button class="main" data-pad="run">Бег</button>':k==='control'?'<button class="main" data-pad="take">Принять</button>':''}<button data-go="training">Назад</button></div>`;
 ui.querySelectorAll('[data-pad]').forEach(b=>b.onpointerdown=()=>{
  if(k==='speed')D.i+=.8+D.s.speed/200+D.s.accel/300;
  else drillDone(Math.abs(ball.position.y-.6)<.3+D.s.drib/250)})},
 tap(e){if(D.fly)return;const k=D.k,ray=new THREE.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},camera);
  const o=ray.ray.origin,d=ray.ray.direction,n=goalShot(k)?(52.5-o.x)/d.x:-o.y/d.y;if(!(n>0))return;
  const to=o.clone().addScaledVector(d,n);
  if(k==='dribble'){D.to=to;return}
  if(!goalShot(k)&&k!=='pass')return;
  const q=D.s[k==='pass'?'pass':'shot'],err=(100-q)*(k==='penalty'?.02:.028);to.z+=(Math.random()-.5)*err*2;
  to.y=k==='pass'?.3:Math.max(.3,to.y+(Math.random()-.5)*err);
  D.fly={to,t:0,dur:k==='pass'?1:1.1-q*.004,dive:(Math.random()*3|0)-1}},
 tick(dt,time){const k=D.k,m=D.me;D.t+=dt;
  if(k==='pass'){D.mate.position.z=Math.sin(time*1.3)*7}
  if(k==='speed'){if(D.i){D.i=Math.max(.01,D.i);m.position.x=D.i-.9;ball.position.x=D.i;m.legs.forEach((l,j)=>l.rotation.x=Math.sin(D.i*3+j*Math.PI));D.clock=(D.clock||0)+dt;if(D.i>=20||D.clock>5){D.clock=0;drillDone(D.i>=20)}}return}
  if(k==='control'){ball.position.set(.4,.3+Math.abs(Math.sin(D.t*(2.8-D.s.drib/100)))*2.6,0);return}
  if(k==='dribble'){if(!D.to)return;const v=D.to.clone().sub(m.position);v.y=0;const L=v.length();
   if(L>.2){v.multiplyScalar(Math.min(1,dt*(4+D.s.speed*.04+D.s.drib*.02)/L));m.position.add(v);m.rotation.y=Math.atan2(v.x,v.z);m.legs.forEach((l,j)=>l.rotation.x=Math.sin(time*11+j*Math.PI)*.8)}
   ball.position.set(m.position.x+Math.sin(m.rotation.y),.3,m.position.z+Math.cos(m.rotation.y));
   const c=D.cones[D.i];if(ball.position.distanceTo(c.position)<1.7)D.i++;
   D.clock=(D.clock||0)+dt;if(D.i>=5||D.clock>14){D.clock=0;drillDone(D.i>=5)}return}
  const f=D.fly;if(!f)return;f.t+=dt;const u=Math.min(f.t/f.dur,1);
  ball.position.lerpVectors(D.start,f.to,u);ball.position.y+=Math.sin(u*Math.PI)*(k==='free'?2.2:.4);
  if(D.gk){D.gk.position.z=f.dive*2.4*u;D.gk.rotation.z=f.dive*1.2*u;D.gk.position.y=Math.abs(f.dive)*Math.sin(u*2.5)*.8;D.gk.arms.forEach(q=>q.rotation.x=-3*u)}
  if(u<1)return;const t=f.to;
  if(k==='pass')return drillDone(Math.abs(t.x-14)<2.5&&Math.abs(t.z-D.mate.position.z)<1.8);
  const s=D.start,w=(38-s.x)/(t.x-s.x),blocked=k==='free'&&Math.abs(s.z+(t.z-s.z)*w)<1.5&&s.y+(t.y-s.y)*w+Math.sin(w*Math.PI)*2.2<2.6;
  drillDone(!blocked&&Math.abs(t.z)<3.55&&t.y<2.35&&!(Math.abs(t.z-f.dive*2.6)<1.3&&t.y<2))}};
Screens.career={enter(){view(0,0,0,90,.7,.5);if(!C())return go('menu');careerUI()}};

// ===== МИР СОРЕВНОВАНИЙ =====
// L лига, C кубок, I международный кубок, N отбор сборных, T турнир сборных
const CAL='LLLCLLILNLCLLILLNLCLLILLCLLLTTT';
const COMP={L:'Высшая лига',C:'Кубок страны',I:'Кубок континентов',N:'Матч сборных',T:'Кубок наций'};
const FOREIGN='Альбион,Мерсия,Темза,Йорк,Норфолк,Кент,Уэссекс,Дувр,Иберия,Севилла Норд,Коста,Сьерра,Мадера,Дуэро,Эбро,Тахо'.split(',').map((name,i)=>({name,r:58+(i%8)*4,c1:i<8?'#7b2cbf':'#f77f00',c2:'#ffffff'}));
const LEAGUES=[['Высшая лига',CLUBS.map((k,i)=>i)],['Островная лига',[0,1,2,3,4,5,6,7].map(i=>'f'+i)],['Южная лига',[8,9,10,11,12,13,14,15].map(i=>'f'+i)]];
const NKIT='d52b1e 00afca ce1720 1eb53a d90012 ffd700 ffdf00 75aadb c60b1e 21304d f4f4f4 222222 0066cc 8b0000 008751 1a2a6c'.split(' ');
const NR=[72,58,56,57,55,70,90,89,87,88,85,83,82,84,69,71];
const T=id=>typeof id==='number'?CLUBS[id]:id[0]==='f'?FOREIGN[+id.slice(1)]:{name:'Сборная: '+NATS[+id.slice(1)],r:NR[+id.slice(1)],c1:'#'+NKIT[+id.slice(1)],c2:'#ffffff'};
const myNation=()=>'n'+NATS.indexOf(P().nat);
const called=()=>C().rep>=20&&ovr(P())>=62;
const rec=id=>C().tab[id]||(C().tab[id]=[0,0,0,0,0]);
const pts=id=>rec(id)[0]*3+rec(id)[1];
const standing=ids=>[...ids].sort((a,b)=>pts(b)-pts(a)||(rec(b)[3]-rec(b)[4])-(rec(a)[3]-rec(a)[4])||rec(b)[3]-rec(a)[3]);
function pairs(ids,r){const n=ids.length,a=[ids[0]];for(let i=0;i<n-1;i++)a.push(ids[1+(i+r)%(n-1)]);return Array.from({length:n/2},(_,i)=>[a[i],a[n-1-i]])}
function newSeason(){
 const c=C(),top=(c.lastTop||[19,18,17,16]).slice(0,4);
 const mix=l=>l.sort(()=>Math.random()-.5);
 const cup=CLUBS.map((k,i)=>i).filter(i=>i!==c.club).slice(-15).concat(c.club);
 const nats=[myNation(),...NATS.map((n,i)=>'n'+i).filter(id=>id!==myNation()).sort((a,b)=>T(b).r-T(a).r).slice(0,7)];
 Object.assign(c,{cal:0,round:0,tab:{},sc:{},month:{g:0,a:0,n:0,sum:0,rg:{}},lg:{g:0,a:0},w:0,br:{C:[mix(cup)],I:[mix([...top,'f7','f6','f15','f14'])],T:[mix(nats)]}});
}
function ensureWorld(){const c=C();if(c.br)return;const round=c.round,st=c.st;newSeason();Object.assign(c,{st,round,hist:[],trophies:[],awards:[],caps:0,ng:0});
 let n=0;while(n<round)if(CAL[c.cal++]==='L')n++;Store.save()}
function mine(){const c=C(),t=CAL[c.cal];
 if(t==='L'){const q=pairs(LEAGUES[0][1],c.round).find(q=>q.includes(c.club));return[c.club,q[0]===c.club?q[1]:q[0]]}
 if(t==='N')return called()?[myNation(),'n'+(+myNation().slice(1)+3+c.cal)%16]:null;
 const b=c.br[t],l=b[b.length-1],me=t==='T'?myNation():c.club,i=l.indexOf(me);
 return i<0||(t==='T'&&!called())?null:[me,l[i^1]];
}
const pick=(w)=>{let s=w.reduce((a,b)=>a+b,0)*Math.random(),i=0;while((s-=w[i])>0)i++;return i};
function credit(id,goals){ // голы и передачи партнёров и соперников
 if(typeof id!=='number'&&id[0]!=='f')return;
 const c=C(),sq=typeof id==='number'?squad(id):Array.from({length:12},(_,k)=>({r:T(id).r+k%5,pos:POS[k<2?0:k<6?1:k<9?2:3]}));
 const w=sq.map(p=>[0,1,4,10][POS.indexOf(p.pos)]*p.r);
 for(let n=0;n<goals;n++){const g=pick(w),s=c.sc[id+':'+g]||(c.sc[id+':'+g]=[0,0]);s[0]++;c.month.rg[id+':'+g]=(c.month.rg[id+':'+g]||0)+1;
  if(Math.random()<.7){const a=(g+1+Math.random()*(sq.length-1)|0)%sq.length,x=c.sc[id+':'+a]||(c.sc[id+':'+a]=[0,0]);x[1]++}}
}
function table(a,b,x,y){for(const[id,f,g]of[[a,x,y],[b,y,x]]){const r=rec(id);r[f>g?0:f===g?1:2]++;r[3]+=f;r[4]+=g}}
// разыгрывает один игровой день; own = [мои голы, чужие, мои действия]
function playDay(own){
 const c=C(),t=CAL[c.cal],me=own&&mine(),score=(a,b)=>{if(me&&(a===me[0]||b===me[0])){const s=[own[0],own[1]];return a===me[0]?s:s.reverse()}return[goalsFor(T(a).r,T(b).r),goalsFor(T(b).r,T(a).r)]};
 const goals=(id,n)=>credit(id,me&&id===me[0]&&own[2]?Math.max(0,n-own[2].g):n);
 if(t==='L'){for(const[,ids]of LEAGUES)for(const[a,b]of pairs(ids,c.round)){const[x,y]=score(a,b);table(a,b,x,y);goals(a,x);goals(b,y)}
  c.round++;if(c.round%4===0)monthAward()}
 else if(t!=='N'){const b=c.br[t],l=b[b.length-1],next=[];
  for(let i=0;i<l.length;i+=2){let[x,y]=score(l[i],l[i+1]);const pen=x===y;if(pen){if(Math.random()<.5)x++;else y++}next.push(x>y?l[i]:l[i+1])}
  b.push(next);
  if(next.length===1&&next[0]===(t==='T'?myNation():c.club)&&(t!=='T'||called()))c.trophies.push(`${COMP[t]}, сезон ${c.year}`)}
 c.cal++;if(c.round===9&&t==='L')makeOffers();
}
// пропускаем дни без вашего участия
function advance(){const c=C();while(true){if(c.cal>=CAL.length){endSeason();return}if(mine())return;playDay()}}
function rivals(src){return Object.entries(src).map(([k,v])=>{const[id,i]=k.split(':'),club=id[0]==='f'?id:+id;return{id:club,i:+i,name:typeof club==='number'?squad(club)[i].name:`Форвард №${+i+1} (${T(club).name})`,g:v[0]??v,a:v[1]||0}})}
const best=(l,f)=>l.reduce((m,x)=>Math.max(m,f(x)),0);
function give(name){const c=C();c.awards.push(`${name}, сезон ${c.year}`);c.rep=cl(c.rep+5,0,100);c.sp++}
function monthAward(){const c=C(),m=c.month;
 const rival=best(rivals(m.rg),x=>x.id<20?6+x.g*.55:0);
 if(m.n>=2&&m.sum/m.n>rival)give(`Игрок месяца (тур ${c.round})`);
 c.month={g:0,a:0,n:0,sum:0,rg:{}};
}
function endSeason(){
 const c=C(),order=standing(LEAGUES[0][1]),place=1+order.indexOf(c.club),all=rivals(c.sc),home=all.filter(x=>typeof x.id==='number');
 const avg=c.st.n?c.st.sum/c.st.n:0,score=x=>6+(x.g*1.1+x.a*.7)/19+(pts(x.id)/19-1.4)*.4,had=c.awards.length;
 if(place===1)c.trophies.push(`Чемпион, сезон ${c.year}`);
 if(c.lg.g&&c.lg.g>=best(home,x=>x.g))give('Лучший бомбардир');
 if(c.lg.a&&c.lg.a>=best(home,x=>x.a))give('Лучший ассистент');
 if(c.lg.g&&c.lg.g>=best(all,x=>x.g))give('Золотая бутса');
 if(c.st.n>=10){
  if(P().age<=21&&avg>=best(home.filter(x=>x.i%5===0),score))give('Лучший молодой игрок');
  if(avg>=best(home,score))give('Лучший игрок сезона');
  const mine=avg*10+c.st.g*.5+c.trophies.filter(t=>t.endsWith('сезон '+c.year)).length*4;
  if(mine>=best(all,x=>score(x)*10+x.g*.5+(pts(x.id)>=40?4:0)))give('Мяч Славы (главная награда)')}
 c.hist.push({year:c.year,club:CLUBS[c.club].name,n:c.st.n,g:c.st.g,a:c.st.a,w:c.w,avg:avg.toFixed(1),place,aw:c.awards.length-had});
 c.log+=` Сезон ${c.year} окончен: ${place}-е место.`;
 makeOffers();c.lastTop=order;c.year++;c.years--;c.st=season();P().age++;
 const s=P().stats;if(P().age>31)for(const k of['speed','accel','stam'])s[k]=Math.max(1,s[k]-2);else if(P().age<24)for(const k in s)s[k]=Math.min(c.pot,s[k]+1);
 newSeason();
}
function finishRound(us,them,res){
 const c=C(),t=CAL[c.cal],[a,b]=mine(),nat=t==='N'||t==='T';
 let pens='';if(t!=='L'&&t!=='N'&&us===them){const[x,y]=shootout();pens=` По пенальти ${x}:${y}.`;if(x>y)us++;else them++} // серия пенальти
 let text=`${COMP[t]}: ${us}:${them} против «${T(b).name}».`+pens;
 if(res){const rate=cl(6+res.g*1.1+res.a*.7+res.pa*.05+res.tk*.15+res.sv*.25+(us>them?.4:us<them?-.3:0),3,10);
  c.st.n++;c.st.sum+=rate;c.st.g+=res.g;c.st.a+=res.a;c.total++;if(us>them)c.w++;
  if(nat){c.caps++;c.ng+=res.g}
  if(t==='L'){c.lg.g+=res.g;c.lg.a+=res.a;c.month.n++;c.month.sum+=rate}
  if(!nat)c.trust=cl(c.trust+(rate-6.3)*9+(ovr(P())-CLUBS[c.club].r+(c.league==='epl'?15:6))*.4,0,100);
  c.rep=cl(c.rep+(rate-6.4)*2+res.g,0,100);if(rate>=7)c.sp++;if(rate>=8)c.sp++;
  text+=` Оценка ${rate.toFixed(1)}, голы ${res.g}, передачи ${res.a}.`}
 else{c.trust=cl(c.trust+5,0,100);text+=' Вы не попали в заявку.'}
 c.trains=0;c.log=text;playDay([us,them,res]);advance();Store.save();
}
function playRound(sim){
 const c=C(),[a,b]=mine(),A=T(a),B=T(b),club=typeof a==='number',r=club?role():'Основа';
 if(c.years<=0){careerTab='offers';return careerUI()}
 if(r==='Вне заявки'){finishRound(goalsFor(A.r,B.r),goalsFor(B.r,A.r));return careerUI()}
 const sub=r==='Запасной'?[goalsFor(50,55)>>1,goalsFor(50,55)>>1]:null;
 if(sim){const q=(ovr(P())-B.r+20)/100,part=sub?.4:1,front=[0,.2,.6,1][POS.indexOf(P().pos)],us=goalsFor(A.r,B.r),them=goalsFor(B.r,A.r);
  let g=0;for(let i=0;i<us;i++)if(Math.random()<q*front*part)g++;
  finishRound(us,them,{g,a:us>g&&Math.random()<q*part?1:0,pa:Math.random()*16*part|0,tk:Math.random()*4*part|0,sv:front?0:Math.random()*5|0});return careerUI()}
 fixture={c:[A,B],sub};go('quick');
}
function endFixture(){const h=M.hero,s=M.score;fixture=null;finishRound(s[0],s[1],{g:h.g,a:h.a,pa:h.pa,tk:h.tk,sv:h.sv});go('career')}
// ===== ЭКРАНЫ ТУРНИРОВ И СТАТИСТИКИ =====
const tableHTML=ids=>`<table><tr><th>#<th>Клуб<th>В<th>Н<th>П<th>ГЗ<th>ГП<th>О</tr>${standing(ids).map((id,i)=>`<tr class="${id===C().club?'me':''}" ${typeof id==='number'?`data-club="${id}"`:''}><td>${i+1}<td>${T(id).name}<td>${rec(id).join('<td>')}<td><b>${pts(id)}</b>`).join('')}</table>`;
const bracket=k=>`<p><b>${COMP[k]}</b></p><div class="br">${C().br[k].map(l=>`<div>${l.map((id,i)=>`<span class="${id===(k==='T'?myNation():C().club)?'me':''}" style="border-left:5px solid ${T(id).c1};margin-bottom:${i%2?8:1}px">${l.length===1?'🏆 ':''}${T(id).name.replace('Сборная: ','')}</span>`).join('')}</div>`).join('')}</div>`;
function statsHTML(){const c=C(),h=c.hist,sum=k=>h.reduce((s,x)=>s+x[k],c.st[k]||0),n=sum('n'),total=h.reduce((s,x)=>s+x.avg*x.n,c.st.sum);
 const cards=[['Матчи',n],['Голы',sum('g')],['Ассисты',sum('a')],['Оценка',n?(total/n).toFixed(1):'—'],['Победы',h.reduce((s,x)=>s+x.w,c.w)],['Трофеи',c.trophies.length],['За сборную',c.caps],['Голы за сборную',c.ng]];
 const top=rivals(c.sc).filter(x=>x.id<20).concat({name:P().last+' (вы)',g:c.lg.g}).sort((a,b)=>b.g-a.g).slice(0,5);
 return`<div class="cards">${cards.map(([l,v])=>`<div><b>${v}</b>${l}</div>`).join('')}</div><p><b>Сезоны</b></p><table><tr><th>№<th>Клуб<th>М<th>Г<th>А<th>Оц<th>Место<th>Наг</tr>${h.concat({year:c.year,club:CLUBS[c.club].name,n:c.st.n,g:c.st.g,a:c.st.a,avg:c.st.n?(c.st.sum/c.st.n).toFixed(1):'—',place:'идёт',aw:c.awards.filter(x=>x.endsWith('сезон '+c.year)).length}).map(x=>`<tr><td>${[x.year,x.club,x.n,x.g,x.a,x.avg,x.place,x.aw].join('<td>')}`).join('')}</table><p><b>Бомбардиры лиги</b><br>${top.map((x,i)=>`${i+1}. ${x.name}: ${x.g}`).join('<br>')}</p><p><b>Трофеи и награды</b><br>${[...c.trophies,...c.awards].map(x=>'🏅 '+x).join('<br>')||'Пока нет.'}</p>`}
ui.addEventListener('click',e=>{const r=e.target.closest('[data-club]');if(r){careerTab='club:'+r.dataset.club;careerUI()}});
