/* Motor compartido de los minijuegos: reloj de audio, juicio de toques, menús, práctica, sincronía, modo a oscuras y resultados.
   Cada juego define G (textos, niveles, sonidos y dibujo) y llama a Core.start(G). */
const Core=(()=>{
const $=i=>document.getElementById(i), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* dentro del menú general la página se abre con #dentro y ofrece regresar */
const HUB=location.hash==='#dentro'&&parent!==window, volver=()=>parent.postMessage('hub:volver','*');
/* El menú en pantallas chicas: las reglas siempre se leen sobre color liso, los niveles se pueden recorrer,
   y la última línea de cada nivel (dificultad, récord, descarga o error) nunca se esconde. */
const CSS=`#menu{max-height:calc(100vh - var(--cab,0px));max-height:calc(100dvh - var(--cab,0px));overflow-y:auto;overscroll-behavior:contain}
header.franja{background:inherit;padding-bottom:8px}#teclas{display:none}
@media(hover:hover) and (min-width:681px) and (min-height:561px){#teclas{display:block;margin-top:2px}}
@media(max-height:560px),(max-width:680px) and (max-height:860px){#levels span:not(:last-child){display:none}}
@media(max-width:680px) and (max-height:860px){header p{font-size:16px}#menu{padding-block:10px 12px}#foot{margin-top:10px;gap:6px}#foot button{font-size:14px;padding:6px 12px}}`;
let vuelve=null; /* a dónde regresa el foco al cerrar un panel */
let G,ac,master,room,bus=null,noise,songF=null,songA=null,timer=0,mode='menu',run=null,cal=null,drift=null,look=0;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(G.id+'.'+k))??d}catch{return d}}, save=(k,v)=>{try{localStorage.setItem(G.id+'.'+k,JSON.stringify(v));return true}catch{return false}};
const set={vol:80,lag:0,guide:true,dark:false,best:{}};

/* ---------- sonido ---------- */
function audio(){
  if(!ac){
    ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
    master=ac.createGain(); const lim=ac.createDynamicsCompressor(); lim.threshold.value=-10; lim.ratio.value=6; master.connect(lim).connect(ac.destination);
    const sr=ac.sampleRate, imp=ac.createBuffer(2,sr*1.2,sr);
    for(let c=0;c<2;c++){const d=imp.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}
    room=ac.createConvolver(); room.buffer=imp; const g=ac.createGain(); g.gain.value=.24; room.connect(g).connect(master);
    noise=ac.createBuffer(1,sr*2,sr); const n=noise.getChannelData(0); for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
  }
  master.gain.value=(set.vol/100)**1.6; return ac.resume();
}
const hz=m=>440*2**((m-69)/12);
/* una nota: f a to en sl segundos, volumen g, duración d */
function osc(t,f,o){
  const n=ac.createOscillator(),a=ac.createGain(); n.type=o.w||'sine'; n.frequency.setValueAtTime(f,t);
  if(o.to)n.frequency.exponentialRampToValueAtTime(o.to,t+(o.sl||o.d)); if(o.to2)n.frequency.exponentialRampToValueAtTime(o.to2,t+o.d);
  a.gain.setValueAtTime(0,t); a.gain.linearRampToValueAtTime(o.g,t+(o.a||.003)); if(o.flat){a.gain.setValueAtTime(o.g,t+o.d*.8);a.gain.linearRampToValueAtTime(0,t+o.d)}else a.gain.exponentialRampToValueAtTime(.0004,t+o.d);
  n.connect(a); a.connect(bus); if(o.wet)a.connect(room); n.start(t); n.stop(t+o.d+.02);
}
function hiss(t,d,v,type,f,q,to){
  const s=ac.createBufferSource(),l=ac.createBiquadFilter(),a=ac.createGain(); s.buffer=noise; s.loop=true; l.type=type; l.frequency.setValueAtTime(f,t); if(to)l.frequency.exponentialRampToValueAtTime(to,t+d); l.Q.value=q||.7;
  a.gain.setValueAtTime(v,t); a.gain.exponentialRampToValueAtTime(.0004,t+d); s.connect(l).connect(a).connect(bus); s.start(t,Math.random()); s.stop(t+d+.02);
}
const kit={kick:t=>osc(t,150,{to:44,sl:.09,d:.26,g:.55}),hat:(t,v=.06)=>hiss(t,.04,v,'highpass',8200),snare(t){hiss(t,.13,.18,'bandpass',1900,.6);osc(t,210,{to:150,d:.09,g:.12})},tick(t,hi){osc(t,hi?1500:1120,{d:.06,g:.24,w:'triangle'})},bass:(t,m,d)=>osc(t,hz(m),{w:'triangle',d,g:.3,a:.008})};
function newBus(){ if(bus)bus.disconnect(); bus=ac.createGain(); bus.connect(master) }
/* lo que se oye en este instante, en segundos del reloj de audio */
function heard(){
  const p=performance.now()/1000; let m=ac.currentTime-(ac.outputLatency||ac.baseLatency||0); const o=ac.getOutputTimestamp?.();
  if(o&&o.contextTime>0){const x=o.contextTime+p-o.performanceTime/1000; if(Math.abs(x-m)<.15)m=x}
  const d=m-p; drift=drift===null||Math.abs(d-drift)>.06?d:drift+(d-drift)*.08; return p+drift;
}
/* baja la música un momento para que se oiga una señal */
const duck=(t,v)=>songA?.gain.setTargetAtTime(v,Math.max(t,0),.03);
function muffle(){ if(songF&&bus){const f=songF.frequency,t=ac.currentTime;f.cancelScheduledValues(t);f.setValueAtTime(500,t);f.exponentialRampToValueAtTime(19000,t+.4)} }
async function fetchSong(L,then,at=L){
  const note=x=>{const e=document.querySelector(`#levels [data-i="${G.levels.indexOf(at)}"] span:last-child`);if(e)e.textContent=x};
  if(L.busy)return; L.busy=1; note(L.aviso||'Cargando la canción');
  try{
    const q=await fetch(L.song); if(!q.ok)throw 0; const rd=q.body.getReader(),part=[]; let got=0;
    for(;;){const {done,value}=await rd.read(); if(done)break; part.push(value); got+=value.length; note(`Cargando ${Math.min(99,Math.round(100*got/L.data.size))}%`)}
    const buf=await ac.decodeAudioData(await new Blob(part).arrayBuffer()), d=buf.getChannelData(0); let i=0; while(i<d.length&&Math.abs(d[i])<.03)i++;
    L.lead=i/buf.sampleRate; L.buf=buf; L.busy=0; levels(); then();
  }catch{L.busy=0; note('No cargó. Toca para reintentar')}
}

/* ---------- partida ---------- */
function play(L){
  if(L.song&&!L.buf){audio();fetchSong(L,()=>mode==='menu'&&play(L));return}
  if(G.bank&&!G.bank.buf){audio();fetchSong(G.bank,()=>(mode==='menu'||mode==='learn')&&play(L),L);return}
  if(L.voz&&!L.voz.buf){audio();fetchSong(L.voz,()=>mode==='menu'&&play(L),L);return}
  audio().then(()=>{
    newBus(); run=G.build(L); run.L=L; Object.assign(run,{ei:0,combo:0,top:0,stray:0,errs:[],grace:-1,life:.7,pitch:set.dark&&!L.lesson,start:ac.currentTime+.5});
    run.notes.sort((a,b)=>a.t-b.t); run.ev.sort((a,b)=>a.t-b.t); drift=null; songF=songA=null;
    if(L.song){const q=ac.createBufferSource(); songA=ac.createGain(); songF=ac.createBiquadFilter(); songF.type='lowpass'; songF.frequency.value=19000; songF.Q.value=.3; q.buffer=L.buf; songA.gain.value=G.songVol||.5; q.connect(songF).connect(songA).connect(bus); q.start(run.start,L.lead)}
    /* las voces van en su propia pista: un error apaga la música un momento, pero nunca la orden que sigue */
    if(L.voz){const v=ac.createBufferSource(),a=ac.createGain(); v.buffer=L.voz.buf; a.gain.value=G.vozVol; v.connect(a).connect(bus); v.start(run.start,L.lead)}
    mode='play'; G.reset?.(run); show(); clearInterval(timer); timer=setInterval(pump,25); pump(); $('c').focus();
  });
}
function pump(){
  const r=mode==='cal'?cal:mode==='play'?run:null; if(!r)return; const till=ac.currentTime+.16;
  while(r.ei<r.ev.length&&r.start+r.ev[r.ei].t<till){const e=r.ev[r.ei++]; e.f(Math.max(ac.currentTime,r.start+e.t))}
}
/* una muestra del banco de instrumentos, afinada a la nota m */
function muestra(t,name,m,v){const B=G.bank,q=B.data.m[name],n=ac.createBufferSource(),a=ac.createGain();n.buffer=B.buf;n.playbackRate.value=q[2]&&m?2**((m-q[2])/12):1;a.gain.value=v;n.connect(a).connect(bus);if(q[2]){const w=ac.createGain();w.gain.value=.35;a.connect(w).connect(room)}n.start(t,B.lead+q[0],q[1])}
function pause(){ if(mode!=='play')return; mode='pause'; ac.suspend(); show(); $('resume').focus() }
function resume(){ ac.resume().then(()=>{drift=null; mode='play'; run.grace=heard()-run.start+1; if(run.hold){run.hold.n.s=9;run.hold=null;G.onLibre?.()} show(); $('c').focus()}) }
function leave(to){ const L=run?.L; G.onLeave?.(); if(bus)bus.disconnect(); bus=null; ac?.resume(); clearInterval(timer); run=null; mode=to||'menu'; G.reset?.(null); levels(); show();
  (L?.lesson?$('calls').querySelector(`[data-i="${G.lessons.findIndex(q=>q.name===L.name)}"]`):L?$('levels').querySelector(`[data-i="${G.levels.indexOf(L)}"]`):mode==='menu'?vuelve:null)?.focus() }
const WIN=.11, TIGHT=.045, NUDGE=.03;
/* en los juegos con palanca (G.gestos), n.par es la nota de soltar y n.up la marca; se suelta con un poquito más de margen */
const SOLTAR=.13, lim=n=>n.up?SOLTAR:WIN;
const judged=()=>heard()-run.start-set.lag/1000+NUDGE;
function lose(n,why){ n.s=2; if(n.par)n.par.s=2; if(run.hold?.n===n)run.hold=null; run.combo=0; run.life=Math.max(0,run.life-(run.L.endless?.1:.06)); if(!run.L.lesson||!n.auto)muffle(); G.onMiss(n,why) }
/* lane: 0 o 1 en los juegos de dos manos (mitad izquierda o derecha de la pantalla o del teclado) */
function tap(lag,lane=0,id,span=0){
  if(mode==='cal'){calTap(lag);return} if(mode!=='play')return;
  const t=judged()-lag, lejos=n=>{const d=n.t-t;return span&&d<0?Math.min(0,d+span):d}; let best=null,bd=9,bad=null,otra=null; G.onTap?.(lane); if(G.free?.(t,run))return;
  for(const n of run.notes){ if(n.t>t+.3)break; if(n.s||n.up)continue; const d=Math.abs(lejos(n)); if(G.lanes&&n.lane!==lane){if(d<WIN&&(!otra||d<Math.abs(otra.t-t)))otra=n;continue} if(n.no){if(d<WIN+.02&&(!bad||d<Math.abs(bad.t-t)))bad=n} else if(d<bd){bd=d;best=n} }
  if(bad&&bd>WIN){bad.s=2;bad.burn=1;run.combo=0;run.life=Math.max(0,run.life-.1);muffle();G.onBurn(bad);return}
  if(otra&&bd>WIN){lose(otra,'¡la otra!');return}
  if(!best||bd>.2){ if(run.notes[0]&&t>run.notes[0].t-.3){run.stray++;run.combo=0;run.life=Math.max(0,run.life-.02)} G.onStray();return }
  const e=-lejos(best); if(bd>WIN){lose(best,e<0?'muy pronto':'muy tarde');return}
  if(best.par)run.hold={n:best.par,id};
  land(run.notes.filter(n=>!n.s&&!n.no&&!n.up&&(!G.lanes||n.lane===lane)&&Math.abs(n.t-best.t)<.012),e);
}
/* soltar la palanca: solo cuenta el mismo dedo o la misma tecla que la tomó */
function suelta(lag,id){ if(mode!=='play'||!run.hold||run.hold.id!==id)return; const n=run.hold.n,e=judged()-lag-n.t; run.hold=null; if(n.s)return; if(Math.abs(e)<=SOLTAR)land([n],e);else lose(n,e<0?'muy pronto':'muy tarde') }
/* Deslizar. Al poner el dedo todavía no se sabe si es toque o deslizada, así que decide la nota que sigue.
   El tiempo se mide sobre el movimiento, desde que el dedo arranca hasta que ya avanzó. */
const dedos=new Map();
function esReja(t){ let b=null,d=.35; for(const n of run.notes){if(n.t>t+1.2)break;if(n.s||n.up)continue;const q=Math.abs(n.t-t);if(q<d){d=q;b=n}else if(!b&&n.t>t){b=n;break}} return b?.lane===1?b:null }
function pone(e,lag){ const p={x:e.clientX,y:e.clientY,ini:e.timeStamp,reja:!!esReja(judged()-lag)}; dedos.set(e.pointerId,p); if(!p.reja)tap(lag,0,e.pointerId) }
function mueve(e,lagOf){ const p=dedos.get(e.pointerId); if(!p?.reja||p.ya||mode!=='play')return;
  const L=e.getCoalescedEvents?.(); for(const q of L?.length?L:[e]){const d=Math.hypot(q.clientX-p.x,q.clientY-p.y); if(d<4)p.ini=q.timeStamp;else if(d>=18){p.ya=1;tap(lagOf(q),1,e.pointerId,Math.min(.09,(q.timeStamp-p.ini)/1000));return}else if(q.timeStamp-p.ini>160){p.x=q.clientX;p.y=q.clientY;p.ini=q.timeStamp}} }
function quita(e,lag){ const p=dedos.get(e.pointerId); if(!p)return; dedos.delete(e.pointerId); if(mode!=='play')return;
  if(p.reja&&!p.ya){const t=judged()-lag,n=esReja(t); if(n&&Math.abs(n.t-t)<WIN+.03)lose(n,'¡desliza!');else{run.stray++;run.combo=0;G.onStray()}} suelta(lag,e.pointerId) }
function land(all,e,auto){
  const q=Math.abs(e)<=TIGHT?2:1; for(const n of all){n.s=1;n.q=q}
  if(!auto){run.errs.push(e);run.combo+=all.length;run.top=Math.max(run.top,run.combo);run.life=Math.min(1,run.life+.012)}
  G.onHit(all,q,auto?'':q===1?(e<0?'un pelito antes':'un pelito tarde'):'');
}
function step(now){
  const jt=now-set.lag/1000+NUDGE;
  for(const n of run.notes){ if(n.t>jt)break; if(n.s)continue;
    if(n.auto){if(now>=n.t&&!n.no)land(run.notes.filter(m=>!m.s&&!m.no&&Math.abs(m.t-n.t)<.012),0,true)}
    if(n.s)continue; if(jt>n.t+lim(n)){if(n.no){n.s=3;G.onDodge?.(n)}else if(n.t<run.grace){n.s=9;if(n.par)n.par.s=9}else lose(n,'')} }
  $('bar').firstElementChild.style.width=Math.min(100,100*Math.max(0,now)/run.len)+'%'; $('combo').textContent=run.combo>2?run.combo+' seguidas':'';
  if((run.L.endless&&run.life<=0)||now>run.len+(run.tail??.6))finish();
}
function finish(){
  const r=run,N=r.notes.filter(n=>!n.no&&!n.auto&&(n.s===1||n.s===2)),hit=N.filter(n=>n.s===1),burn=r.notes.filter(n=>n.burn).length;
  const pct=a=>a.length?Math.round(100*a.reduce((x,n)=>x+(n.s===1?(n.q===2?1:.7):0),0)/a.length):0;
  clearInterval(timer);
  if(r.L.lesson){leave('learn');$('learnmsg').textContent=`Hiciste ${hit.length} de ${N.length}. ${hit.length>=N.length-1?'¡Ya la tienes!':'Toca otra vez para repetirla.'}`;return}
  const all=Math.max(0,pct(N)-Math.round(50*(r.stray+burn*2)/Math.max(1,N.length))),key=r.L.id+(r.pitch?'-dark':''),old=set.best[key]||0,val=r.L.endless?hit.length:all,rec=val>old;
  if(rec){set.best[key]=val;save('best',set.best)}
  const clean=hit.length===N.length&&!r.stray&&!burn&&N.length, T=G.text;
  $('rank').textContent=r.L.endless?T.endless(hit.length):clean?T.ranks[0]:all>=88?T.ranks[1]:all>=68?T.ranks[2]:T.ranks[3];
  $('line').textContent=(r.L.endless&&r.life<=0?T.over+' ':'')+T.count(hit.length,N.length)+(r.pitch?' Todo de oído.':'')+` Racha más larga: ${r.top}.`+(rec?' ¡Nuevo récord!':old?` Récord: ${old}${r.L.endless?'':'%'}.`:'');
  const by={}; for(const n of N)(by[n.group]=by[n.group]||[]).push(n);
  $('meters').innerHTML=Object.entries(by).map(([a,x])=>`<div class="meter"><span>${a}</span><div><i style="width:${pct(x)}%"></i></div><span>${pct(x)}%</span></div>`).join('');
  const avg=r.errs.length?Math.round(1000*r.errs.reduce((a,b)=>a+b,0)/r.errs.length):0;
  $('tip').textContent=burn?T.burnt(burn):r.errs.length<8?T.help:Math.abs(avg)<=12?'Tus toques cayeron justo en el centro del tiempo.':`En promedio tocaste ${Math.abs(avg)} ms ${avg<0?'antes':'después'} de tiempo.`+(Math.abs(avg)>30?' Si te pasa siempre, ajusta Sonido y sincronía.':'');
  mode='done'; G.onDone?.(r,all,$); show(); $('again2').focus();
}

/* ---------- sincronía ---------- */
function calStart(){ audio().then(()=>{newBus();songA=songF=null;drift=null;cal={ev:[],ei:0,start:ac.currentTime+.6,d:[]};for(let i=0;i<14;i++)cal.ev.push({t:i*.6,f:x=>kit.tick(x,i%4===0)});mode='cal';$('pad').textContent='Toca aquí con cada tic';clearInterval(timer);timer=setInterval(pump,25)}) }
function calTap(lag){const t=heard()-lag-cal.start,k=Math.round(t/.6);if(k>=2&&k<14)cal.d.push(t-k*.6)}
function calEnd(){ clearInterval(timer);mode='set';const d=cal.d.sort((a,b)=>a-b); if(d.length<6){$('pad').textContent='Muy pocos toques. ¿Otra vez?';return}
  set.lag=Math.max(-100,Math.min(250,Math.round((d[d.length>>1]+NUDGE)*200)*5));save('lag',set.lag);sync();$('pad').textContent='Guardado. ¿Quieres repetirlo?' }
function sync(){$('vol').value=set.vol;$('lag').value=set.lag;$('guide').checked=set.guide;$('lagv').textContent=set.lag?`${Math.abs(set.lag)} ms ${set.lag>0?'más tarde':'más temprano'}`:'sin ajuste'}

/* ---------- pantalla ---------- */
const V={W:0,H:0,top:0,floor:0,goalTop:0,goalFloor:0,dark:0,calm};
function measure(){
  if(!$('menu').hidden){
    const T=$('top');T.classList.remove('franja');T.style.minHeight='';V.goalTop=Math.ceil(T.getBoundingClientRect().bottom)+8;document.documentElement.style.setProperty('--cab',V.goalTop+'px');
    V.goalFloor=$('menu').getBoundingClientRect().top;const hueco=V.goalFloor-V.goalTop;T.classList.toggle('franja',hueco<210);if(hueco<70)T.style.minHeight=V.goalFloor+'px';
  }else{V.goalTop=64;V.goalFloor=V.H*(G.floor||.86)}
  if(!V.top||calm){V.top=V.goalTop;V.floor=V.goalFloor}
}
function size(){const c=$('c'),d=Math.min(2,devicePixelRatio||1);V.W=innerWidth;V.H=innerHeight;c.width=V.W*d;c.height=V.H*d;c.getContext('2d').setTransform(d,0,0,d,0,0);measure();V.top=V.goalTop;V.floor=V.goalFloor}
function show(){
  const m=mode; $('menu').hidden=$('top').hidden=!['menu','set','cal','learn','cast','extra'].includes(m); $('hud').hidden=!['play','pause'].includes(m);
  for(const [i,q] of [['pausep','pause'],['donep','done'],['learnp','learn'],['castp','cast'],['extrap','extra']])if($(i))$(i).hidden=m!==q; $('setp').hidden=m!=='set'&&m!=='cal'; $('pause').textContent=run?.L.lesson?'Salir':'Pausa';
  /* con un panel abierto, lo de atrás no recibe foco */
  $('menu').inert=$('top').inert=['set','cal','learn','cast','extra'].includes(m); $('hud').inert=m==='pause'; measure();
}
let last=performance.now(),castT=0;
function frame(p){
  requestAnimationFrame(frame); const dt=Math.min(.05,(p-last)/1000); last=p; const sec=performance.now()/1000;
  if(mode==='cal'&&heard()-cal.start>14*.6+.2)calEnd();
  if(mode==='play'){run.now=heard()-run.start;step(run.now)}
  const e=calm?1:Math.min(1,dt*7);V.top+=(V.goalTop-V.top)*e;V.floor+=(V.goalFloor-V.floor)*e;
  const pit=!!run?.pitch&&mode!=='done'; V.dark+=((pit||(!run&&set.dark)?1:run&&mode!=='done'?G.shade?.(run)||0:0)-V.dark)*Math.min(1,dt*6);
  const g=$('c').getContext('2d'); if(!(pit&&V.dark>.985))G.draw(g,V,{run,now:run?run.now:0,dt,sec,mode,look}); else G.tick?.({run,now:run.now,dt,sec});
  if(V.dark>.01){g.fillStyle=`rgba(${G.night},${(pit?1:.9)*V.dark})`;g.fillRect(0,0,V.W,V.H);if(V.dark>.3)G.eyes(g,V,{run,sec,dt,still:pit})}
  G.over?.(g,V,{run,now:run?run.now:0,sec,dt,mode,pit});
  if(mode==='cast'&&(castT+=dt)>.03){castT=0;G.cast.forEach((c,i)=>{const q=document.querySelectorAll('#cast canvas')[i],x=q.getContext('2d');x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,220,170);x.save();x.translate(110,150);c.draw(x,sec);x.restore()})}
}
function levels(){
  $('levels').innerHTML=G.levels.map((l,i)=>{const b=set.best[l.id+(set.dark?'-dark':'')];return `<button data-i="${i}" style="--c:${l.color};--t:${l.ink}"><b>${l.name}</b><span>${l.note}</span><span>${[l.niv,b?(set.dark?'Récord de oído: ':'Récord: ')+b+(l.endless?'':'%'):l.sub.replaceAll(' ','\u00a0')].filter(Boolean).join('. ')}</span></button>`}).join('');
  $('intro').textContent=set.dark?`${G.text.dark}: la escena se apaga y juegas solo con los sonidos. Los récords de este modo van aparte.`:G.text.intro;
}
function start(game){
  G=game; for(const k of['vol','lag','guide','dark','best'])set[k]=load(k,set[k]); const T=G.text;
  document.body.insertAdjacentHTML('beforeend',`
<style>${CSS}</style><canvas id="c" tabindex="-1" aria-label="${T.scene}"></canvas>
<header id="top"><h1>${G.name}</h1><p id="intro" aria-live="polite"></p><p id="teclas">${T.teclas||'Teclado: barra espaciadora o cualquier letra. Esc pausa.'}</p></header>
<nav id="menu"><div><div id="levels"></div><div id="foot">${HUB?'<button id="hub">Todos los juegos</button>':''}<button id="dark" aria-pressed="false">${T.dark}</button><button id="openlearn">${T.learn}</button>${G.panel?`<button id="openextra">${G.panel.name}</button>`:''}<button id="opencast">Personajes</button><button id="openset">Sonido y sincronía</button></div></div></nav>
<div id="hud" hidden><button id="pause">Pausa</button><div id="bar"><i></i></div><div id="combo"></div></div>
<div class="over" id="pausep" hidden><div class="card" role="dialog" aria-modal="true" aria-label="En pausa"><h2>En pausa</h2><p>Al volver tienes un segundo de gracia.</p><div class="row"><button class="go" id="resume">Seguir</button><button id="again1">Empezar de nuevo</button><button id="quit1">${T.quit}</button></div></div></div>
<div class="over" id="donep" hidden><div class="card" role="dialog" aria-modal="true" aria-label="Resultados"><h2 id="rank"></h2><p id="line"></p><div id="meters"></div><p id="tip"></p><div class="row"><button class="go" id="again2">Jugar otra vez</button><button id="quit2">${T.other}</button></div></div></div>
<div class="over" id="learnp" hidden><div class="card big" role="dialog" aria-modal="true" aria-label="${T.learn}"><h2>${T.learn}</h2><p>${T.learnp}</p><div id="calls">${G.lessons.map((c,i)=>`<button data-i="${i}"><b>${c.name}</b><span>${c.desc}</span></button>`).join('')}</div><p id="learnmsg" role="status">${T.learnend}</p><div class="row"><button class="go" id="closelearn">Listo</button></div></div></div>
${G.panel?`<div class="over" id="extrap" hidden><div class="card big" role="dialog" aria-modal="true" aria-label="${G.panel.name}"><h2>${G.panel.name}</h2><div id="extra"></div><div class="row"><button class="go" id="closeextra">Listo</button></div></div></div>`:''}
<div class="over" id="castp" hidden><div class="card big" role="dialog" aria-modal="true" aria-label="Personajes"><h2>Personajes</h2><div id="cast">${G.cast.map(c=>`<figure><canvas width="440" height="340" aria-label="${c.name}"></canvas><figcaption><b>${c.name}</b><span>${c.desc}</span></figcaption></figure>`).join('')}</div><div class="row"><button class="go" id="closecast">Listo</button></div></div></div>
<div class="over" id="setp" hidden><div class="card" role="dialog" aria-modal="true" aria-label="Sonido y sincronía"><h2>Sonido y sincronía</h2><label for="vol">Volumen</label><input id="vol" type="range" min="0" max="100"><label for="lag">Sincronía del toque: <span id="lagv"></span></label><input id="lag" type="range" min="-100" max="250" step="5"><button id="pad">Ajústala tocando al ritmo</button><label for="guide"><input id="guide" type="checkbox">${T.guide}</label><div class="row"><button class="go" id="closeset">Listo</button></div></div></div>`);
  const lagOf=e=>Math.max(0,Math.min(.1,(performance.now()-e.timeStamp)/1000||0)), go=(m,f)=>e=>{vuelve=e.currentTarget;mode=m;show();f?.()},
    arriba=i=>{const c=$(i).querySelector('.card');$(i).scrollTop=0;c.tabIndex=-1;c.focus({preventScroll:true})};
  $('levels').onclick=e=>{const b=e.target.closest('button');if(b)play(G.levels[b.dataset.i])}; for(const ev of['pointerover','focusin'])$('levels').addEventListener(ev,e=>{const b=e.target.closest('button');if(b)look=+b.dataset.i});
  $('c').addEventListener('pointerdown',e=>{if(mode==='play'){e.preventDefault();if(G.gestos){try{$('c').setPointerCapture(e.pointerId)}catch{}if(e.button>0)tap(lagOf(e),1);else pone(e,lagOf(e))}else tap(lagOf(e),G.lanes&&e.clientX>innerWidth/2?1:0)}});
  if(G.gestos){$('c').addEventListener('pointermove',e=>mueve(e,lagOf));for(const v of['pointerup','pointercancel'])$('c').addEventListener(v,e=>quita(e,lagOf(e)));$('c').addEventListener('contextmenu',e=>e.preventDefault())}
  const DER=/^(Key[YUIOPHJKLNM]|Digit[67890]|ArrowRight|ArrowUp|Enter|Semicolon|Quote|BracketLeft|BracketRight|Comma|Period|Slash|Minus|Equal|Backslash)$/;
  addEventListener('keydown',e=>{ if(e.key==='Escape'){if(mode==='play')run.L.lesson?leave('learn'):pause();else if(mode==='pause')resume();else if(['set','cal','learn','cast','extra'].includes(mode))leave();else if(HUB&&mode==='menu')volver();return}
    if(e.ctrlKey||e.metaKey||e.altKey||e.target===$('pause')&&(e.key===' '||e.key==='Enter'))return; if((mode==='play'||mode==='cal')&&(e.key===' '||e.key==='Enter'||e.key.length===1||e.key.startsWith('Arrow'))){e.preventDefault();if(!e.repeat)tap(lagOf(e),G.lanes&&(G.der||DER).test(e.code)?1:0,e.code)} });
  addEventListener('keyup',e=>{if(G.gestos)suelta(lagOf(e),e.code);if((mode==='play'||mode==='cal')&&e.key===' '&&e.target!==$('pause'))e.preventDefault()}); document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  $('pause').onclick=()=>run?.L.lesson?leave('learn'):pause(); $('resume').onclick=resume; $('again1').onclick=$('again2').onclick=()=>play(run.L); $('quit1').onclick=$('quit2').onclick=()=>leave();
  if(HUB)$('hub').onclick=volver;
  $('dark').onclick=()=>{set.dark=!set.dark;save('dark',set.dark);$('dark').setAttribute('aria-pressed',set.dark);levels();measure()}; $('dark').setAttribute('aria-pressed',set.dark);
  $('openlearn').onclick=go('learn',()=>{$('learnmsg').textContent=T.learnend;$('calls').firstElementChild.focus()}); $('calls').onclick=e=>{const b=e.target.closest('button');if(b)play({...G.lessons[b.dataset.i],lesson:1})};
  $('opencast').onclick=go('cast',()=>arriba('castp')); $('openset').onclick=go('set',()=>{sync();$('pad').textContent='Ajústala tocando al ritmo';$('vol').focus()}); for(const i of['closelearn','closecast','closeset'])$(i).onclick=()=>leave();
  if(G.panel){$('openextra').onclick=go('extra',()=>{G.panel.open($('extra'));arriba('extrap')});$('closeextra').onclick=()=>leave()}
  $('vol').oninput=e=>{set.vol=+e.target.value;save('vol',set.vol);if(master)master.gain.value=(set.vol/100)**1.6}; $('vol').onchange=()=>audio().then(()=>{if(!bus)newBus();osc(ac.currentTime+.02,hz(79),{d:.6,g:.3,wet:1})});
  $('lag').oninput=e=>{set.lag=+e.target.value;save('lag',set.lag);sync()}; $('guide').onchange=e=>{set.guide=e.target.checked;save('guide',set.guide)};
  $('pad').addEventListener('pointerdown',e=>{if(mode==='cal'){e.preventDefault();tap(lagOf(e))}}); $('pad').onclick=()=>{if(mode==='set')calStart()};
  addEventListener('resize',size); levels(); size(); show(); document.fonts?.ready.then(measure); requestAnimationFrame(frame);
}
/* práctica: una base sencilla de compases a cierto tempo */
function band(ev,bars,b,root,tri){for(let i=0;i<bars;i++)for(let x=0;x<4;x++){const t=(i*4+x)*b;ev.push({t,f:x%2?kit.snare:kit.kick});for(const q of tri?[0,1/3,2/3]:[0,.5])ev.push({t:t+q*b,f:z=>kit.hat(z,q?.035:.06)});if(x%2===0)ev.push({t,f:z=>kit.bass(z,root+(x?7:0),b*.9)})}}
/* toca un sonido ya hecho, con algo de sala */
function suena(b,t,v,sala){const n=ac.createBufferSource(),a=ac.createGain();n.buffer=b;a.gain.value=v;n.connect(a).connect(bus);if(sala){const w=ac.createGain();w.gain.value=sala;a.connect(w).connect(room)}n.start(t)}
return {start,suena,muestra,audio,newBus,load,save,fetchBank:then=>G.bank.buf?then():(audio(),fetchSong(G.bank,then)),osc,hiss,hz,kit,duck,band,set,heard,calm,get ac(){return ac},get bus(){return bus},get mode(){return mode},get run(){return run},
  /* solo para pruebas */ _:{tap,suelta,play,get songA(){return songA},swap(o){const k=[ac,bus,room,noise,songA];ac=o.ac;bus=o.bus;room=o.room;noise=o.noise;songA=o.songA||null;return ()=>{[ac,bus,room,noise,songA]=k}},get noise(){return noise}}};
})();
