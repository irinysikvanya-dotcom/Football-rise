'use strict';
const $=id=>document.getElementById(id), ui=$('ui');
function fail(t){ui.innerHTML='<div class="hud">'+t+'</div>';throw new Error(t)}
if(typeof THREE==='undefined')fail('Не загрузилась 3D-библиотека. Проверьте интернет и обновите страницу.');

// ===== ДАННЫЕ И СОХРАНЕНИЕ =====
const STATS={speed:'Скорость',accel:'Ускорение',shot:'Удар',pass:'Пас',drib:'Дриблинг',def:'Защита',str:'Сила',stam:'Выносливость'};
const HAIR=['Короткая','Ирокез','Афро','Длинные','Лысый'];
const POS=['Вратарь','Защитник','Полузащитник','Нападающий'];
const NATS=['Россия','Казахстан','Беларусь','Узбекистан','Армения','Украина','Бразилия','Аргентина','Испания','Франция','Англия','Германия','Италия','Португалия','Нигерия','Япония'];
const newPlayer=()=>({first:'Алекс',last:'Орлов',age:17,nat:'Россия',pos:'Нападающий',num:10,hair:0,hairColor:'#2b1a10',skin:'#d9a077',shirt:'#e63946',trim:'#ffffff',shorts:'#14213d',stripes:false,stats:Object.fromEntries(Object.keys(STATS).map(k=>[k,60]))});
const Store={key:'footballRise.v1',data:{player:null,arena:'auto',weather:'auto',vol:.6,level:'normal',form:'4-3-3',foe:'4-4-2',shadows:true,spin:true},
 load(){try{Object.assign(this.data,JSON.parse(localStorage.getItem(this.key))||{})}catch(e){}},
 save(){try{localStorage.setItem(this.key,JSON.stringify(this.data))}catch(e){}}};
Store.load();
if(!Store.data.perf){Store.data.perf=1;Store.data.shadows=false;Store.save()}
const ovr=p=>Math.round(Object.values(p.stats).reduce((a,b)=>a+b,0)/8);
const esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');

// ===== 3D: ОСНОВА =====
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas:$('c'),antialias:true})}catch(e){fail('Браузер не поддерживает WebGL.')}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
renderer.shadowMap.enabled=true;
const scene=new THREE.Scene();scene.background=new THREE.Color('#081528');
const camera=new THREE.PerspectiveCamera(45,1,.1,800);
const hemi=new THREE.HemisphereLight('#cfe0ff','#24452c',.75);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff4d6',.8);sun.position.set(30,60,40);sun.castShadow=Store.data.shadows;
Object.assign(sun.shadow.camera,{left:-60,right:60,top:45,bottom:-45});sun.shadow.mapSize.set(1024,1024);scene.add(sun);

const mat=c=>new THREE.MeshLambertMaterial({color:c});
function mesh(geo,m,x=0,y=0,z=0,parent=scene){const o=new THREE.Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o}
const box=(w,h,d,m,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
const cyl=(a,b,h,m,x,y,z,p)=>mesh(new THREE.CylinderGeometry(a,b,h,8),m,x,y,z,p);
const ball3=(r,m,x,y,z,p)=>mesh(new THREE.SphereGeometry(r,12,8),m,x,y,z,p);
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.anisotropy=8;return t}

// ===== ПОЛЕ 105×68 м =====
function buildPitch(){
 const W=113,H=76,S=12;
 const tex=canvasTex(W*S,H*S,g=>{
  for(let i=0;i<W/7;i++){g.fillStyle=i%2?'#23813f':'#2a9449';g.fillRect(i*7*S,0,7*S,H*S)}
  for(let i=0;i<14000;i++){g.fillStyle=i%2?'#ffffff12':'#00000018';g.fillRect(Math.random()*W*S,Math.random()*H*S,2,5)}
  for(let i=0;i<H/7;i++){g.fillStyle=i%2?'#ffffff0d':'#0000000f';g.fillRect(0,i*7*S,W*S,7*S)}
  for(const [wx,r] of[[-50,6],[50,6],[-41.5,2],[41.5,2],[0,4]]){const cx=(W/2+wx)*S,cy=H*S/2,gr=g.createRadialGradient(cx,cy,0,cx,cy,r*S);gr.addColorStop(0,'#8a6d3b66');gr.addColorStop(1,'#8a6d3b00');g.fillStyle=gr;g.fillRect(cx-r*S,cy-r*S,2*r*S,2*r*S)}
  g.translate(W*S/2,H*S/2);g.scale(S,S);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=.18;
  const line=f=>{g.beginPath();f();g.stroke()},dot=x=>{g.beginPath();g.arc(x,0,.3,0,7);g.fill()};
  g.strokeRect(-52.5,-34,105,68);line(()=>{g.moveTo(0,-34);g.lineTo(0,34)});line(()=>g.arc(0,0,9.15,0,7));dot(0);
  const a=Math.acos(5.5/9.15);
  for(const s of[-1,1]){g.save();g.scale(s,1);
   g.strokeRect(36,-20.16,16.5,40.32);g.strokeRect(47,-9.16,5.5,18.32);dot(41.5);
   line(()=>g.arc(41.5,0,9.15,Math.PI-a,Math.PI+a));
   line(()=>g.arc(52.5,-34,1,Math.PI/2,Math.PI));line(()=>g.arc(52.5,34,1,Math.PI,Math.PI*1.5));g.restore()}
 });
 const f=mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshLambertMaterial({map:tex}));f.rotation.x=-Math.PI/2;f.castShadow=false;f.receiveShadow=true;
 for(const s of[-1,1])buildGoal(s);
}
const nets=[];
function netPlane(w,h,x,y,z,rx,ry){
 const t=canvasTex(32,32,g=>{g.strokeStyle='#ffffff';g.lineWidth=3;g.strokeRect(0,0,32,32)});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(w*5,h*5);
 const m=mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity:.75,side:2,depthWrite:false}),x,y,z);m.rotation.set(rx,ry,0,'YXZ');m.castShadow=false;return m;
}
function buildGoal(s){
 const x=52.5*s,d=2*s,H=2.44,Z=3.66,white=new THREE.MeshPhongMaterial({color:'#ffffff',shininess:90});
 const bar=(len,px,py,pz,rx,rz,r=.11)=>{const m=cyl(r,r,len,white,px,py,pz);m.rotation.set(rx,0,rz)};
 for(const z of[-Z,Z]){bar(H,x,H/2,z,0,0);bar(2,x+d/2,H,z,0,Math.PI/2,.05);bar(H,x+d,H/2,z,0,0,.05);bar(2,x+d/2,.05,z,0,Math.PI/2,.05);ball3(.11,white,x,H,z)}
 bar(Z*2,x,H,0,Math.PI/2,0);bar(Z*2,x+d,H,0,Math.PI/2,0,.05);bar(Z*2,x+d,.05,0,Math.PI/2,0,.05);
 nets.push({s,x:x+d,m:netPlane(Z*2,H,x+d,H/2,0,0,Math.PI/2)});
 netPlane(Z*2,2,x+d/2,H,0,-Math.PI/2,Math.PI/2);for(const z of[-Z,Z])netPlane(2,H,x+d/2,H/2,z,0,0);
}
// угловые флажки
for(const x of[-52.5,52.5])for(const z of[-34,34]){cyl(.04,.04,1.6,'#ffffff',x,.8,z);box(.6,.4,.03,'#ffd23f',x-Math.sign(x)*.3,1.4,z)}
// ===== МЯЧ =====
function makeBall(r=.22){
 const geo=new THREE.SphereGeometry(r,48,32).toNonIndexed(),p=geo.attributes.position,col=[],v=new THREE.Vector3(),c=new THREE.Vector3();
 const f=1.618,spots=[];for(const a of[-1,1])for(const b of[-f,f])spots.push(new THREE.Vector3(0,a,b).normalize(),new THREE.Vector3(a,b,0).normalize(),new THREE.Vector3(b,0,a).normalize());
 for(let i=0;i<p.count;i+=3){c.set(0,0,0);for(let j=0;j<3;j++)c.add(v.fromBufferAttribute(p,i+j));c.normalize();const k=spots.some(s=>s.dot(c)>.93)?.06:.95;for(let j=0;j<3;j++)col.push(k,k,k)}
 geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 return mesh(geo,new THREE.MeshPhongMaterial({vertexColors:true,shininess:60}),0,r,0);
}
// ===== МОДЕЛЬ ФУТБОЛИСТА =====
function dispose(o){scene.remove(o);o.traverse(m=>{if(m.geometry){m.geometry.dispose();if(m.material.map)m.material.map.dispose();m.material.dispose()}})}

// ===== КАМЕРА И УПРАВЛЕНИЕ =====
const cam={t:new THREE.Vector3(),r:90,yaw:0,pitch:.35,min:3,max:160};
function view(x,y,z,r,yaw,pitch){cam.t.set(x,y,z);Object.assign(cam,{r,yaw,pitch})}
let drag=null,pinch=0;const touches=new Map(),cv=$('c');
cv.addEventListener('pointerdown',e=>{touches.set(e.pointerId,e);drag={x:e.clientX,y:e.clientY,moved:0};pinch=0;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(!touches.has(e.pointerId))return;touches.set(e.pointerId,e);
 if(touches.size>1){const[a,b]=[...touches.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(pinch)zoom(pinch/d);pinch=d;drag.moved=99;return}
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;
 if(current!=='drill'&&current!=='quick'){cam.yaw-=dx*.008;cam.pitch=Math.max(.02,Math.min(1.45,cam.pitch+dy*.005))}});
const up=e=>{touches.delete(e.pointerId);pinch=0;if(e.type==='pointerup'&&drag&&drag.moved<10&&Screens[current].tap)Screens[current].tap(e)};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function zoom(k){cam.r=Math.max(cam.min,Math.min(cam.max,cam.r*k))}
cv.addEventListener('wheel',e=>zoom(e.deltaY>0?1.1:.9),{passive:true});
function resize(){
 const w=innerWidth,h=innerHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=w<h?62:45;
 camera.clearViewOffset();
 if(current==='creator'){if(w>h)camera.setViewOffset(w,h,170,0,w,h);else camera.setViewOffset(w,h,0,h*.27,w,h)}
 camera.updateProjectionMatrix();
}
addEventListener('resize',resize);

// ===== МИР =====
buildPitch();
const ball=makeBall();
let actors=[],current='menu';
const clear=()=>{actors.forEach(dispose);actors=[];ball.scale.setScalar(1);ball.position.set(0,.22,0)};
function add(p,x,z,ry){const m=makePlayer(p);m.position.set(x,0,z);m.rotation.y=ry;scene.add(m);actors.push(m);return m}
const hero=()=>Store.data.player||newPlayer();
const back='<button data-go="menu">В меню</button>';

// ===== ЭКРАНЫ (новые этапы добавляются сюда) =====
let draft,tab='profile',note='';
const field=(k,label,html)=>`<label>${label}${html}</label>`;
const text=(k,l,type='text',extra='')=>field(k,l,`<input data-k="${k}" type="${type}" value="${esc(draft[k])}" ${extra}>`);
const select=(k,l,list,val)=>field(k,l,`<select data-k="${k}">${list.map((v,i)=>`<option value="${val?i:v}" ${(val?i:v)==draft[k]?'selected':''}>${v}</option>`).join('')}</select>`);
function creatorUI(){
 const body={profile:()=>text('first','Имя','text','maxlength="14"')+text('last','Фамилия','text','maxlength="14"')+text('age','Возраст','number','min="15" max="45"')+select('nat','Страна',NATS)+select('pos','Позиция',POS)+text('num','Номер','number','min="1" max="99"'),
  look:()=>lookUI(),
  stats:()=>`<h2>Рейтинг <span id="ovr">${ovr(draft)}</span></h2>`+Object.entries(STATS).map(([k,l])=>`<label><span>${l}</span><input type="range" min="1" max="99" data-s="${k}" value="${draft.stats[k]}"><b id="v_${k}">${draft.stats[k]}</b></label>`).join('')};
 ui.innerHTML=`<div class="panel"><div class="tabs">${[['profile','Профиль'],['look','Внешность'],['stats','Навыки']].map(([k,l])=>`<button data-tab="${k}" class="${tab===k?'on':''}">${l}</button>`).join('')}</div>${body[tab]()}<div class="tabs"><button class="main" data-act="save">Сохранить</button>${back}</div><p>${note||'Крутите модель пальцем, двумя пальцами — масштаб.'}</p></div>`;
}
function redraw(){const r=actors[0].rotation.y;dispose(actors.pop());add(draft,0,0,r)}
let careerNew=false,shot=null,score=[0,0];
const Screens={
 menu:{enter(){view(0,2,0,95,.6,.38);const p=Store.data.player;
  ui.innerHTML=`<h1 class="logo">FOOTBALL<br>RISE</h1><div class="menu"><button class="main" data-go="creator" data-new="1">Новая карьера</button><button data-go="${Store.data.career?'career':'profile'}">Продолжить</button><button data-go="setup">Быстрый матч</button><button data-go="training">Тренировка</button><button data-go="creator">Мой футболист</button><button data-go="settings">Настройки</button></div>`},
  tick(dt){if(Store.data.spin)cam.yaw+=dt*.07}},
 creator:{enter(isNew){draft=JSON.parse(JSON.stringify(isNew?newPlayer():hero()));tab='profile';careerNew=!!isNew;note=isNew?'Создайте игрока. Сохраните, чтобы начать карьеру (навыки новичка не выше 62).':'';add(draft,0,0,0);ball.position.set(.6,.22,.35);view(0,1.1,0,4.2,.25,.1);creatorUI()}},
 profile:{enter(){const p=Store.data.player;if(p){add(p,0,0,0);view(0,1,0,4.5,0,.12)}else view(0,0,0,60,0,.6);
  ui.innerHTML=(p?`<div class="hud"><h2>${esc(p.first)} ${esc(p.last)} №${p.num}</h2>${esc(p.pos)}, ${p.age} лет, ${esc(p.nat)}. Рейтинг ${ovr(p)}.<p>Чтобы начать карьеру, нажмите «Новая карьера».</p></div>`:'<div class="hud">Сохранённого игрока пока нет. Создайте его в разделе «Новая карьера».</div>')+`<div class="bar">${back}</div>`}},
 setup:{enter(){fixture=null;view(0,0,0,85,.5,.55);ui.innerHTML=`<div class="panel"><h2>Быстрый матч</h2>${option('form','Ваша схема',FORMS)}${option('foe','Схема соперника',FORMS)}${option('level','Сложность',LEVELS)}<div class="tabs"><button class="main" data-go="quick">Начать</button>${back}</div></div>`}},
 settings:{enter(){view(0,0,0,90,.8,.5);const d=Store.data;
  ui.innerHTML=`<div class="bar" style="flex-direction:column"><button data-act="shadows">Тени: ${d.shadows?'вкл':'выкл'}</button><button data-act="spin">Вращение в меню: ${d.spin?'вкл':'выкл'}</button><button data-act="wipe">${note==='wipe'?'Нажмите ещё раз, чтобы удалить':'Удалить игрока'}</button>${back}</div>`}}
};
function go(name,arg){clear();current=name;note='';resize();Screens[name].enter(arg)}

ui.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const{go:to,act,tab:t}=b.dataset,d=Store.data;
 if(to)return go(to,b.dataset.new);
 if(t){tab=t;return creatorUI()}
 if(act==='save'){draft.first=draft.first.trim()||'Алекс';draft.last=draft.last.trim()||'Орлов';draft.age=Math.max(15,Math.min(45,+draft.age||17));draft.num=Math.max(1,Math.min(99,Math.round(+draft.num)||10));if(careerNew){d.player=JSON.parse(JSON.stringify(draft));newCareer();careerNew=false;careerTab='main';return go('career')}if(d.career){draft.stats=d.player.stats;draft.age=d.player.age}d.player=JSON.parse(JSON.stringify(draft));Store.save();redraw();note='Игрок сохранён.';creatorUI()}
 if(act==='cam'){M.cam=(M.cam+1)%3;camMode(true)}
 if(act==='pause'&&(M.state==='play'||M.state==='restart')){M.prev=M.state;M.state='pause';resetInput();overlay('Пауза','Продолжить матч','resume')}
 if(act==='resume'){M.state=M.prev;$('over').innerHTML=''}
 if(act==='form')changeForm()
 if(act==='skip')M.ri=1e9
 if(act==='half')secondHalf()
 if(act==='again')Screens.quick.enter()
 if(act==='shadows'||act==='spin'){d[act]=!d[act];sun.castShadow=d.shadows;Store.save();Screens.settings.enter()}
 if(act==='wipe'){if(note==='wipe'){d.player=null;d.career=null;Store.save();note=''}else note='wipe';Screens.settings.enter()}
});
ui.addEventListener('input',e=>{
 const el=e.target,{k,s}=el.dataset;
 if(s){draft.stats[s]=+el.value;$('v_'+s).textContent=el.value;$('ovr').textContent=ovr(draft);return}
 if(!k)return;draft[k]=el.type==='checkbox'?el.checked:el.value;
 if(['last','num','hair','hairColor','skin','shirt','trim','shorts','stripes'].includes(k))redraw();
});
