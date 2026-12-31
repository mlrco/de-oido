/* COPIA del motor para el popurrí: lo único nuevo es con(), que dice de qué juego es lo que suena o se dibuja (su volumen, su banco y su partida).
   Motor compartido de los minijuegos: reloj de audio, juicio de toques, menús, práctica, sincronía, modo a oscuras y resultados.
   Cada juego define G (textos, niveles, sonidos y dibujo) y llama a Core.start(G). */
const Core=(()=>{
const $=i=>document.getElementById(i), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* dentro del menú general la página se abre con #dentro y ofrece regresar */
const HUB=location.hash==='#dentro'&&parent!==window, volver=()=>parent.postMessage('hub:volver','*');
/* El menú en pantallas chicas: las reglas siempre se leen sobre color liso, los niveles se pueden recorrer,
   y la última línea de cada nivel (dificultad, récord, descarga o error) nunca se esconde. */
const CSS=`#menu{max-height:calc(100vh - var(--cab,0px));max-height:calc(100dvh - var(--cab,0px));overflow-y:auto;overscroll-behavior:contain}
button{touch-action:manipulation}#learnmsg.fija{position:sticky;bottom:-16px;background:inherit;padding-block:9px 12px;font-weight:700}header.franja{background:inherit;padding-bottom:8px}#teclas{display:none}
@media(hover:hover) and (min-width:681px) and (min-height:561px){#teclas{display:block;margin-top:2px}}
@media(max-height:560px),(max-width:680px) and (max-height:860px){#levels span:not(:last-child){display:none}}
@media(max-width:680px) and (max-height:860px){header p{font-size:16px}#menu{padding-block:10px 12px}#foot{margin-top:10px;gap:6px}#foot button{font-size:14px;padding:6px 12px}}`;
const CSS2=()=>MEDCSS+OJOCSS+`#levels button{position:relative;overflow:visible}#levels b:has(.meds){padding-inline-end:12px}#levels b:has(.med+.med){padding-inline-end:36px}#levels .meds{position:absolute;top:-16px;right:-9px;display:flex;align-items:center;gap:1px;pointer-events:none;font-style:normal;z-index:1}.meds .med{width:27px;height:auto}.meds .med4{width:45px;margin:-8px -5px -8px 0}#medal{flex:none;width:62px}#medal:has(.med4){width:92px}#medal:empty,#premio:empty{display:none}#premio{font-weight:800}@media(max-width:680px){.meds .med{width:24px}.meds .med4{width:39px}#medal{width:50px}#medal:has(.med4){width:72px}.cabeza{gap:10px}}@media(prefers-reduced-motion:no-preference){#donep:not([hidden]) #medal{animation:medal .5s cubic-bezier(.2,1.6,.4,1) .55s both}@keyframes medal{from{transform:translateY(-46px) scale(.4);opacity:0}}}.cabeza{display:flex;align-items:center;gap:14px}.cabeza h2{flex:1;min-width:0;text-wrap:balance}#sello{flex:none;width:88px;margin:-4px 0 -4px -6px;rotate:-8deg}#sello svg{display:block;width:100%;overflow:visible}#sello text{font-family:inherit;font-weight:900}#sello:empty{display:none}#fallas{font-weight:800}#fallas:empty{display:none}#donep p{text-wrap:pretty}@media(max-width:400px),(max-height:700px){#sello{width:70px}.cabeza h2{font-size:29px}}@media(max-width:400px){#meters .meter{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr) 3.7em;line-height:1.1}}@media(prefers-reduced-motion:no-preference){#donep:not([hidden]) #sello{animation:sello .42s cubic-bezier(.2,1.5,.4,1) .12s both}@keyframes sello{from{scale:2.1;opacity:0}55%{scale:.92;opacity:1}}}#rayo{width:17px;height:22px;flex:none;margin-inline-end:-6px;overflow:visible}#rayo path{fill:#ffd84a;stroke:#17102b;stroke-width:2.6;stroke-linejoin:round}#bar.vida{background:#17102b}#bar.vida i{background:#ffd84a;transition:width .18s}#bar.poca i{background:#ff5b6e!important}
#aviso{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 32px);background:#fff;color:#17102b;border:3px solid #17102b;border-radius:12px;padding:7px 15px;font-size:16px;line-height:1.25;text-align:center;pointer-events:none}#aviso.arriba{bottom:auto;top:66px}#aviso.hud{top:9px;bottom:auto;left:108px;right:10px;transform:none;width:auto;max-width:400px;margin:0 auto;font-size:15px;line-height:1.15;padding:6px 10px;z-index:3}`;
let vuelve=null; /* a dónde regresa el foco al cerrar un panel */
let G,ac,master,room,bus=null,noise,songF=null,songA=null,timer=0,mode='menu',run=null,cal=null,drift=null,look=0;
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(G.id+'.'+k))??d}catch{return d}}, save=(k,v)=>{try{localStorage.setItem(G.id+'.'+k,JSON.stringify(v));return true}catch{return false}};
const set={vol:80,lag:0,guide:true,dark:false,best:{}};
/* lo guardado puede venir dañado: cada ajuste vuelve a un valor con el que se pueda jugar */
const entre=(v,a,b,d)=>typeof v==='number'&&v>=a&&v<=b?v:d, sano={vol:v=>entre(v,0,100,80),lag:v=>entre(v,-100,250,0),guide:v=>!!v,dark:v=>!!v,best:v=>Object.fromEntries(Object.entries(v&&typeof v==='object'?v:{}).filter(([,x])=>typeof x==='number'&&x>0))};
/* cuánto se sube o se baja cada juego para que todos suenen igual de fuerte */
const GANA={popurri:0.71,salud:1.34,cuerda:1.13,tlacuache:1.51,ola:0.83,masa:0.91,mano:0.73,piso:1.17,pasito:1.38,yunque:0.64,eco:1.02}, nivel=()=>{if(master)master.gain.value=(set.vol/100)**1.6*(GANA[G.id]||1)};

/* ---------- sonido ---------- */
function audio(){
  if(!ac){
    ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive'});
    ac.onstatechange=()=>{if(ac.state!=='running')cortado()};
    master=ac.createGain(); const lim=ac.createDynamicsCompressor(); lim.threshold.value=-10; lim.ratio.value=6;
    /* techo: lo que pasa de .75 se va aplanando y nunca llega a 1, así que nada truena aunque el volumen esté al máximo */
    const baja=ac.createGain(),techo=ac.createWaveShaper(),cu=new Float32Array(8193); baja.gain.value=.5; for(let i=0;i<8193;i++){const x=(i/4096-1)*2,a=Math.abs(x);cu[i]=Math.sign(x)*(a<=.75?a:.75+.23*Math.tanh((a-.75)/.23))} techo.curve=cu;
    master.connect(lim).connect(baja).connect(techo).connect(ac.destination);
    const sr=ac.sampleRate, imp=ac.createBuffer(2,sr*1.2,sr);
    for(let c=0;c<2;c++){const d=imp.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**3}
    room=ac.createConvolver(); room.buffer=imp; const g=ac.createGain(); g.gain.value=.24; room.connect(g).connect(master);
    noise=ac.createBuffer(1,sr*2,sr); const n=noise.getChannelData(0); for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;
  }
  nivel(); return ac.resume();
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
let sonando=[]; const calla=()=>{for(const q of sonando)try{q.stop()}catch{}sonando=[]};
function newBus(){ calla(); if(bus)bus.disconnect(); bus=ac.createGain(); bus.connect(master);
  for(const k in juegos){const b=ac.createGain(),c=ac.createGain(); b.gain.value=c.gain.value=SFX[k]; b.connect(bus); c.connect(room); buses[k]=b; salas[k]=c} }
/* de quién es lo que se está haciendo. Todo es síncrono, así que basta con ponerlo antes y quitarlo después */
const juegos={}, buses={}, salas={}, SFX={contragotasU:1.096,panzaU:1.105,murcielagoU:1.031,saludU:1.326,valleU:0.81,pisoU:1.092,cuerdaU:0.78,olaU:0.717,manoU:0.607,contragotas:1.15,panza:1.2,bat:1.19,salud2:1.7,valle2:1.1,piso:1.4,valle:0.966,murcielago:1.193,cuerda:0.8,salud:1.126,ola:0.697}; let quien=null;
function con(k,fn){ const a=[bus,room,quien], s=run?.sub?.[k]; if(s&&s!==run){s.start=run.start;s.now=run.now;s.life=run.life;s.combo=run.combo}
  if(bus&&buses[k]){bus=buses[k];room=salas[k]} quien=k; try{return fn()}finally{[bus,room,quien]=a} }
const bajos=new WeakMap();
function bajito(v,fn){if(!bus)return fn();const a=[bus,room];let q=bajos.get(bus);if(!q){const b=ac.createGain(),c=ac.createGain();b.connect(bus);c.connect(room);bajos.set(bus,q=[b,c])}for(const x of q)x.gain.value=v;[bus,room]=q;try{return fn()}finally{[bus,room]=a}}
/* v: un número para todos, o cuánto le toca a cada juego */
const mezcla=(v,t)=>{for(const k in buses){const w=typeof v==='number'?v:v[k];if(w!==undefined)for(const q of[buses[k],salas[k]])q.gain.setTargetAtTime(SFX[k]*w,t,.02)}};
/* lo que se oye en este instante, en segundos del reloj de audio */
function heard(){
  const p=performance.now()/1000; let m=ac.currentTime-(ac.outputLatency||ac.baseLatency||0); const o=ac.getOutputTimestamp?.();
  if(o&&o.contextTime>0){const x=o.contextTime+p-o.performanceTime/1000; if(Math.abs(x-m)<.15)m=x}
  const d=m-p; drift=drift===null||Math.abs(d-drift)>.06?d:drift+(d-drift)*.08; return p+drift;
}
/* baja la música un momento para que se oiga una señal */
const duck=(t,v)=>songA?.gain.setTargetAtTime(quien?v/(juegos[quien].songVol||.5)*(G.songVol||.5):v,Math.max(t,0),.03);
function muffle(){ if(songF&&bus){const f=songF.frequency,t=ac.currentTime;f.cancelScheduledValues(t);f.setValueAtTime(500,t);f.exponentialRampToValueAtTime(19000,t+.4)} }
/* Baja una canción, un banco o unas voces. Se guarda el archivo como llegó; la versión lista para sonar pesa diez veces más y solo se conserva la del nivel que se juega.
   El aviso sale donde se tocó: en el nivel, o al pie de la práctica. Si pasan 15 segundos sin que llegue nada, se da por perdida y se puede reintentar. */
async function fetchSong(L,then,at=L){
  const de=mode, donde=()=>de==='learn'?$('learnmsg'):de==='extra'?$('extramsg'):document.querySelector(`#levels [data-i="${G.levels.indexOf(at)}"] span:last-child`), note=x=>{const e=donde();if(e)e.textContent=x};
  if(de==='menu')levels(); L.pide={note,then}; if(L.busy){note(L.dice||'Cargando');return}
  L.busy=1; const di=x=>L.pide.note(L.dice=x), corta=new AbortController(); let reloj=0; const espera=()=>{clearTimeout(reloj);reloj=setTimeout(()=>corta.abort(),15000)};
  di(L.bytes?'Preparando':L.aviso||(de==='menu'?'Cargando la canción':'Cargando los sonidos'));
  try{
    if(!L.bytes){
      espera(); const q=await fetch(L.song,{signal:corta.signal}); if(!q.ok)throw 0; const rd=q.body.getReader(),part=[],size=L.data?.size; let got=0;
      for(;;){espera(); const {done,value}=await rd.read(); if(done)break; part.push(value); got+=value.length; if(size)di(`Cargando ${Math.min(99,Math.round(100*got/size))}%`)}
      clearTimeout(reloj); L.bytes=new Blob(part);
    }
    const buf=await ac.decodeAudioData(await L.bytes.arrayBuffer()), d=buf.getChannelData(0); let i=0; while(i<d.length&&Math.abs(d[i])<.03)i++;
    L.lead=i/buf.sampleRate; L.buf=buf; L.busy=0; if(de==='menu')levels(); else if(mode===de)note(de==='learn'?G.text.learnend:''); L.pide.then();
  }catch{clearTimeout(reloj); L.busy=0; L.bytes=null; L.pide.note(location.protocol==='file:'?'No carga desde tu disco: lee LEEME.txt':'No cargó. Toca para reintentar')}
}

/* ---------- sin fin ----------
   Un nivel sin fin no se arma completo: G.build regresa r.mas(), que agrega un tramo cada vez que faltan pocos segundos.
   La música se corta en la barra y se encadena; cada pedazo arranca en su instante exacto aunque el aviso llegue tarde. */
function corte(t,buf,de,dur,rit=1,vol){
  const z=Math.max(t,ac.currentTime),tarde=z-t; if(tarde>dur-.02)return; const q=ac.createBufferSource(),a=ac.createGain();
  q.buffer=buf; q.playbackRate.value=rit; a.gain.setValueAtTime(0,z); a.gain.linearRampToValueAtTime(vol??1,z+(tarde?.012:.0015)); a.gain.setValueAtTime(vol??1,Math.max(z+.013,t+dur-.007)); a.gain.linearRampToValueAtTime(0,Math.max(z+.014,t+dur+.001));
  q.connect(a).connect(vol===undefined?songF:bus); q.start(z,de+tarde*rit); q.stop(t+dur+.01);
}
/* cuando ya pasaron todas las partes: cualquiera de las rápidas, subida o bajada de tono, sin repetir la anterior */
/* minutos que van desde que se acabó la primera pasada */
const hondo=r=>r.h0===undefined?0:Math.max(0,r.len-r.h0)/60;
/* con los minutos, el tramo más lento que puede salir se acerca al más rápido, y los dos suben hasta `tope` veces (a los cinco minutos) */
function ritmo(r,min,max,tope=1.2){ r.h0??=r.len; const h=hondo(r), f=1+(tope-1)*Math.min(1,h/5); return [(min+(max-min)*Math.min(.8,.35+.15*h))*f,max*f] }
function otra(r,B,min,max,tono=3,tope){ const [a,z]=ritmo(r,min,max,tope), alto=tono+Math.ceil(12*Math.log2(z/max)-.01); let c=[];
  for(let lo=a;c.length<4&&lo>min*.7;lo*=.96){c=[];B.forEach((b,i)=>{for(let k=-tono;k<=alto;k++){const v=b*2**(k/12);if(b&&v>=lo&&v<=z&&i!==r.ult)c.push([i,k])}})} return c[Math.random()*c.length|0] }
function crece(r){
  const a=ac.currentTime-r.start; if(r.len-a>16)return; while(r.len-a<30)r.mas();
  r.ev.splice(0,r.ei); r.ei=0; r.ev.sort((x,y)=>x.t-y.t); r.notes.sort((x,y)=>x.t-y.t);
  /* lo que ya pasó se resume, para que una partida de horas pese lo mismo que una de un minuto */
  let k=0; while(k<r.notes.length&&r.notes[k].t<a-12&&r.notes[k].s)k++;
  for(const n of r.notes.splice(0,k)){if(n.burn)r.quemadas++;if(!n.no&&!n.auto&&(n.s===1||n.s===2))r.viejas.push({s:n.s,q:n.q,group:n.group,t:n.t,lane:n.lane,cola:n.cola})}
  for(const q of r.poda||[]){const x=r[q];let i=0;while(i<x.length-6&&(x[i].t2??x[i].t??x[i])<a-14)i++;x.splice(0,i-i%2)}
}
function acaba(){ if(run?.mas&&[...run.viejas,...run.notes].some(n=>n.s===1||n.s===2)){ac.resume().catch(()=>{});finish()}else leave() }

/* Energía, igual de estricta en todos los juegos: aciertos y errores pesan según cuántas notas vienen por segundo, así que un juego de ráfagas
   no perdona más que uno pausado. Fallar una de cada diez se aguanta varios minutos; una de cada cinco, cerca de uno.
   Si la frase (n.F) ya lleva un error, el resto de sus aciertos no devuelve energía. */
const SUBE=.0155, BAJA=.125;
function peso(n){ let k=0,a=-9; for(const x of run.notes){if(x.t<n.t-.012)continue;if(x.t>n.t+8)break;if(x.no||x.auto||x.t-a<.012&&!G.lanes)continue;a=x.t;k++} return 8/Math.max(4,Math.min(32,k)) }
function pega(n){ const gemela=!G.lanes&&run.notes.some(x=>x!==n&&x.s===2&&Math.abs(x.t-n.t)<.012); if(n.F)n.F.mal=1; run.life=Math.max(0,run.life-(gemela?0:run.L.endless?Math.min(.5,BAJA*(G.duro||1)*peso(n)*caro(n.t)):.06)) }
/* A fondo: desde el minuto 2 de un nivel sin fin, cada error cuesta más y cada acierto devuelve menos, y eso ya no para de subir. Cada tres minutos se avisa. */
const caro=t=>1+.35*Math.max(0,(t-120)/60), poco=t=>1/(1+.25*Math.max(0,(t-120)/60));
const VECES=['','','el doble','el triple','cuatro veces más','cinco veces más','seis veces más','siete veces más','ocho veces más','nueve veces más'];
const AVISO0='No tiene fin y cada vez se pone más difícil. La barra es tu energía: baja con cada error y sube con cada acierto.';
function avisa(t){ const k=Math.floor((t-120)/180), u=t-120-k*180, si=t<5.5||k>=0&&u<4.5, e=$('aviso'); if(si){const x=t<5.5?AVISO0:!k?'¡A fondo! Desde aquí cada error cuesta más.':`Minuto ${2+3*k}. Cada error ya cuesta ${VECES[Math.min(9,Math.floor(caro(t)))]}.`;if(e.textContent!==x)e.textContent=x;e.classList.toggle('hud',t>=5.5)} e.hidden=!si }
function sobra(t){ run.stray++; run.sueltos.push(t); run.combo=0; run.life=Math.max(0,run.life-.03*(run.L.endless?caro(t):1)) }

/* ---------- partida ---------- */
let quiero=null; /* lo último que se tocó: si mientras carga se toca otra cosa o se sale, lo anterior ya no arranca */
function play(L){
  G.elige?.(L); const de=mode, falta=L.song&&!L.buf?L:G.bank&&!G.bank.buf?G.bank:L.voz&&!L.voz.buf?L.voz:null; quiero=L;
  if(falta){audio();fetchSong(falta,()=>{if(quiero===L&&mode===de)play(L)},L);return}
  audio().then(()=>{
    if(quiero!==L)return; quiero=null; relA=-1;
    if(L.song)for(const x of G.levels)if(x!==L){x.buf=null;if(x.voz&&x.voz!==L.voz)x.voz.buf=null}
    newBus(); run=G.build(L); run.L=L; Object.assign(run,{ei:0,combo:0,top:0,stray:0,sueltos:[],errs:[],grace:-1,life:.7,viejas:[],quemadas:0,pitch:set.dark&&!L.lesson,start:ac.currentTime+.5-(run.salta||0)});
    run.notes.sort((a,b)=>a.t-b.t); run.ev.sort((a,b)=>a.t-b.t); drift=null; songF=songA=null;
    /* run.salta: una canción puede empezar más adelante, para no repetir una entrada larga que ya se vio */
    const S0=run.salta||0; while(run.ei<run.ev.length&&run.ev[run.ei].t<S0)run.ei++;
    if(L.song){const q=ac.createBufferSource(); songA=ac.createGain(); songF=ac.createBiquadFilter(); songF.type='lowpass'; songF.frequency.value=19000; songF.Q.value=.3; songA.gain.value=G.songVol||.5; songF.connect(songA).connect(bus); if(!run.mas){q.buffer=L.buf; q.connect(songF); q.start(run.start+S0,L.lead+S0); sonando.push(q)}}
    /* las voces van en su propia pista: un error apaga la música un momento, pero nunca la orden que sigue */
    if(L.voz&&!run.mas){const v=ac.createBufferSource(),a=ac.createGain(); v.buffer=L.voz.buf; a.gain.value=G.vozVol; v.connect(a).connect(bus); v.start(run.start+S0,L.lead+S0); sonando.push(v)}
    mode='play'; G.reset?.(run); show(); clearInterval(timer); timer=setInterval(pump,25); pump(); $('c').focus();
  });
}
function pump(){
  const r=mode==='cal'?cal:mode==='play'?run:null; if(!r)return; if(r.mas)crece(r); const till=ac.currentTime+(fino.m>.0225?.3:.16); /* si el navegador va lento, los sonidos se encargan con más anticipación */
  while(r.ei<r.ev.length&&r.start+r.ev[r.ei].t<till){const e=r.ev[r.ei++]; e.f(e.justo?r.start+e.t:Math.max(ac.currentTime,r.start+e.t))}
}
/* una muestra del banco de instrumentos, afinada a la nota m */
function muestra(t,name,m,v){const B=(quien?juegos[quien]:G).bank,q=B.data.m[name],n=ac.createBufferSource(),a=ac.createGain();n.buffer=B.buf;n.playbackRate.value=q[2]&&m?2**((m-q[2])/12):1;a.gain.value=v;n.connect(a).connect(bus);if(q[2]){const w=ac.createGain();w.gain.value=.35;a.connect(w).connect(room)}n.start(t,B.lead+q[0],q[1])}
/* una sílaba o nota del banco que dura lo que se le pida. q[3] es lo que suena antes del golpe (la consonante): con seco se entra directo en la vocal, para que tu toque suene de inmediato */
function silaba(t,name,m,v,dur=9,seco,lado){
  const B=(quien?juegos[quien]:G).bank,q=B.data.m[name],n=ac.createBufferSource(),a=ac.createGain(),r=q[2]&&m?2**((m-q[2])/12):1,pre=(q[3]||0)/r,ini=seco?ac.currentTime:t-pre,z=Math.max(ac.currentTime,ini),de=(z-ini)*r+(seco?Math.max(0,q[3]-.012):0);
  if(de>=q[1])return; n.buffer=B.buf; n.playbackRate.value=r; a.gain.setValueAtTime(v,z); const fin=Math.max(z+.05,t+dur); a.gain.setValueAtTime(v,fin); a.gain.linearRampToValueAtTime(0,fin+.06);
  let sale=a; if(lado&&ac.createStereoPanner){sale=ac.createStereoPanner();sale.pan.value=lado;a.connect(sale)} n.connect(a); sale.connect(bus); const w=ac.createGain(); w.gain.value=.3; a.connect(w).connect(room); n.start(z,B.lead+q[0]+de,q[1]-de); n.stop(fin+.07);
}
/* El reloj del juego es el sonido. Si el teléfono lo corta (una llamada, otra app), se pausa solo en vez de quedarse congelado. */
let relA=-1,relP=0;
function cortado(){ if(mode==='play')pause(1); else if(mode==='cal'){clearInterval(timer);mode='set';$('pad').textContent='Se cortó el sonido. ¿Otra vez?'} }
function pause(corte){ if(mode!=='play')return;
  if(run.L.lesson){const p=run.L.panel;leave(p||'learn');(p?$('extramsg'):$('learnmsg')).textContent=corte===1?'Algo cortó el sonido. Toca otra vez para repetirla.':'Toca otra vez para repetirla.';return}
  mode='pause'; ac.suspend().catch(()=>{}); $('pausamsg').textContent=(corte===1?'Algo cortó el sonido, así que la canción te espera. ':'')+'Al volver tienes un segundo de gracia.'; show(); $('resume').focus() }
function resume(){ ac.resume().catch(()=>{$('pausamsg').textContent='El sonido sigue ocupado. Inténtalo otra vez en un momento.';throw 0}).then(()=>{if(mode!=='pause')return; drift=null; relA=-1; mode='play'; run.grace=heard()-run.start+1; if(run.hold){run.hold.n.s=9;run.hold=null;G.onLibre?.()} show(); $('c').focus()}).catch(()=>{}) }
function leave(to){ const L=run?.L; quiero=null; G.onLeave?.(); calla(); if(bus)bus.disconnect(); bus=null; ac?.resume().catch(()=>{}); clearInterval(timer); run=null; mode=to||'menu'; G.reset?.(null); levels(); show();
  (L?.panel?$('extra').querySelector('.go'):L?.lesson?$('calls').querySelector(`[data-i="${G.lessons.findIndex(q=>q.name===L.name)}"]`):L?$('levels').querySelector(`[data-i="${G.levels.indexOf(L)}"]`):mode==='menu'?vuelve:null)?.focus() }
const WIN=.11, TIGHT=.045, NUDGE=.03;
/* en los juegos con palanca (G.gestos), n.par es la nota de soltar y n.up la marca; se suelta con un poquito más de margen */
const SOLTAR=.13, lim=n=>n.H?n.H.win:n.up?SOLTAR:WIN;
/* n.H (y run.H): un tramo donde el juego perdona un poco. {win: margen, faltan: cuántas notas se pueden ir (solo si se está tocando), sobran: cuántos toques de más, a y b: dónde empieza y acaba} */
const judged=()=>heard()-run.start-set.lag/1000+NUDGE;
function lose(n,why){ n.s=2; if(n.par){n.par.s=2;n.par.cola=1} if(run.hold?.n===n)run.hold=null; run.combo=0; pega(n); if(!run.L.lesson||!n.auto)muffle(); G.onMiss(n,why) }
/* un segundo después de la última nota ya nada cuenta: el final es para verlo. Antes de eso, un toque de más sigue siendo un error */
const acabo=t=>!run.mas&&t>(run.ultima??=Math.max(...run.notes.map(n=>n.t)))+1;
/* lane: 0 o 1 en los juegos de dos manos (mitad izquierda o derecha de la pantalla o del teclado) */
function tap(lag,lane=0,id,span=0){
  if(mode==='cal'){calTap(lag);return} if(mode!=='play'||acabo(judged()-lag))return;
  const t=judged()-lag, lejos=n=>{const d=n.t-t;return span&&d<0?Math.min(0,d+span):d}; let best=null,bd=9,bad=null,otra=null; G.onTap?.(lane); if(G.free?.(t,run))return;
  for(const n of run.notes){ if(n.t>t+.3)break; if(n.s||n.up)continue; const d=Math.abs(lejos(n)); if((G.lanes||n.manos)&&n.lane!==lane){if(d<WIN&&(!otra||d<Math.abs(otra.t-t)))otra=n;continue} if(n.no){if(d<WIN+.02&&(!bad||d<Math.abs(bad.t-t)))bad=n} else if(d<bd){bd=d;best=n} }
  if(bad&&bd>WIN){bad.s=2;bad.burn=1;run.combo=0;pega(bad);muffle();G.onBurn(bad);return}
  if(otra&&bd>WIN){lose(otra,'¡la otra!');return}
  run.toq=t; const H=best?best.H:run.H&&t>run.H.a-.3&&t<run.H.b+.3?run.H:null; if(H?.sobran>0&&(!best||bd>lim(best))){H.sobran--;return}
  if(!best||bd>.2){ if(run.notes[0]&&t>run.notes[0].t-.3)sobra(t); G.onStray();return }
  const e=-lejos(best); if(bd>lim(best)){lose(best,e<0?'muy pronto':'muy tarde');return}
  /* un juego puede rechazar un toque que cayó cerca pero en el lugar equivocado (tieso cuando tocaba con swing) */
  const mal=G.juicio?.(best,e); if(mal){lose(best,mal);return}
  if(best.par)run.hold={n:best.par,id};
  land(run.notes.filter(n=>!n.s&&!n.no&&!n.up&&(!(G.lanes||n.manos)||n.lane===lane)&&Math.abs(n.t-best.t)<.012),e);
}
/* soltar la palanca: solo cuenta el mismo dedo o la misma tecla que la tomó */
function suelta(lag,id){ if(mode!=='play'||!run.hold||run.hold.id!==id)return; const n=run.hold.n,e=judged()-lag-n.t; run.hold=null; if(n.s)return; if(Math.abs(e)<=SOLTAR)land([n],e);else lose(n,e<0?'muy pronto':'muy tarde') }
/* Deslizar. Al poner el dedo todavía no se sabe si es toque o deslizada, así que decide la nota que sigue.
   El tiempo se mide sobre el movimiento, desde que el dedo arranca hasta que ya avanzó. */
const dedos=new Map();
function esReja(t){ let b=null,d=.35; for(const n of run.notes){if(n.t>t+1.2)break;if(n.s||n.up)continue;const q=Math.abs(n.t-t);if(q<d){d=q;b=n}else if(!b&&n.t>t){b=n;break}} return b?.lane===1&&!b.manos?b:null }
function pone(e,lag){ const p={x:e.clientX,y:e.clientY,ini:e.timeStamp,reja:!!esReja(judged()-lag)}; dedos.set(e.pointerId,p); if(!p.reja)tap(lag,G.mitades&&e.clientX>innerWidth/2?1:0,e.pointerId) }
function mueve(e,lagOf){ const p=dedos.get(e.pointerId); if(!p?.reja||p.ya||mode!=='play')return;
  const L=e.getCoalescedEvents?.(); for(const q of L?.length?L:[e]){const d=Math.hypot(q.clientX-p.x,q.clientY-p.y); if(d<4)p.ini=q.timeStamp;else if(d>=18){p.ya=1;tap(lagOf(q),1,e.pointerId,Math.min(.09,(q.timeStamp-p.ini)/1000));return}else if(q.timeStamp-p.ini>160){p.x=q.clientX;p.y=q.clientY;p.ini=q.timeStamp}} }
function quita(e,lag){ const p=dedos.get(e.pointerId); if(!p)return; dedos.delete(e.pointerId); if(mode!=='play')return;
  if(p.reja&&!p.ya){const t=judged()-lag,n=esReja(t); if(n&&Math.abs(n.t-t)<WIN+.03)lose(n,'¡desliza!');else{sobra(t);G.onStray()}} suelta(lag,e.pointerId) }
function land(all,e,auto){
  const q=Math.abs(e)<=TIGHT?2:1; for(const n of all){n.s=1;n.q=q}
  if(!auto){run.errs.push(e);run.combo+=all.length;run.top=Math.max(run.top,run.combo);run.life=Math.min(1,run.life+(!run.L.endless?.012:all[0].F?.mal?0:SUBE*peso(all[0])*poco(all[0].t)))}
  G.onHit(all,q,auto?'':q===1?(e<0?'un pelito antes':'un pelito tarde'):'');
}
function step(now){
  const jt=now-set.lag/1000+NUDGE;
  for(const n of run.notes){ if(n.t>jt)break; if(n.s)continue;
    if(n.auto){if(now>=n.t&&!n.no)land(run.notes.filter(m=>!m.s&&!m.no&&Math.abs(m.t-n.t)<.012),0,true)}
    if(n.s)continue; if(jt>n.t+lim(n)){if(n.no){n.s=3;G.onDodge?.(n)}else if(n.t<run.grace){n.s=9;if(n.par)n.par.s=9}else if(n.H?.faltan>0&&jt-(run.toq??-9)<.3){n.H.faltan--;n.s=n.q=1;run.top=Math.max(run.top,++run.combo)}else lose(n,'')} }
  $('bar').firstElementChild.style.width=run.mas?100*run.life+'%':Math.min(100,100*Math.max(0,now)/run.len)+'%'; if(run.mas){$('bar').classList.toggle('poca',run.life<.3); avisa(now)} $('combo').textContent=run.combo>2?run.combo+' seguidas':'';
  if((run.L.endless&&run.life<=0)||!run.mas&&now>run.len+(run.tail??.6))finish();
}
/*PON MEDALLA*/
/*MEDALLA*/
/* ---------- medallas ----------
   Bronce con C, plata con B o A, oro con A+ o S, y el diamante con SS. Con D no se pasa. Los récords de oído (ciego) ganan un juego aparte de las mismas, con un ojo cerrado.
   b es un récord: letra*1000 + (999 - errores), y medio punto más si la A es A+ */
const errDe=b=>999-Math.floor(b%1000), esMas=b=>(b/1000|0)===4&&(b%1>0||errDe(b)<=1);
const grado=b=>{const r=!(b>=1000)?0:b/1000|0;return r>=6?4:r===5||esMas(b)?3:r>=3?2:r===2?1:0};
const METAL=['','bronce','plata','oro','diamante'];
function medalla(n,ciego){
  if(!n)return '';
  const K='#1b1430',P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`,L=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`,B=`stroke="${K}" stroke-width="6" stroke-linejoin="round"`,
    ojo=(x,y,k,c,w)=>L(`M${x-15*k} ${y-3*k}Q${x} ${y+13*k} ${x+15*k} ${y-3*k}M${x-12.5*k} ${y+3*k}l${-4.5*k} ${5*k}M${x-4.5*k} ${y+7*k}l${-2*k} ${6.5*k}M${x+4.5*k} ${y+7*k}l${2*k} ${6.5*k}M${x+12.5*k} ${y+3*k}l${4.5*k} ${5*k}`,c,w);
  const di=`Medalla de ${METAL[n]}${ciego?' de oído':''}`;let s='';
  if(n<4){
    const [a,b,c]=[,['#dc8d52','#f7c096','#a3562a'],['#cdd5e6','#f6f9ff','#8390ad'],['#ffc62e','#ffeb9c','#cf8410']][n],[l1,l2]=ciego?['#6c58e0','#4a39b0']:['#f0506a','#c32c4c'];
    s=P('M24 5H46L60 42L40 50Z',l1,B)+P('M76 5H54L40 42L60 50Z',l2,B);
    let p='';for(let i=0;i<64;i++){const q=i/64*Math.PI*2,R=33.5+2.4*Math.cos(q*16);p+=(i?'L':'M')+(50+Math.cos(q)*R).toFixed(1)+' '+(67+Math.sin(q)*R).toFixed(1)}
    s+=P(p+'Z',a,B)+`<circle cx="50" cy="67" r="23.500" fill="${ciego?'#2a1f5c':a}" stroke="${c}" stroke-width="3.600"/>`;
    s+=ciego?ojo(50,63.5,1.02,b,4.6):P('M45.500 49.500h7c1 6 4.500 8 8.500 11.500 5 4.500 5.500 10.500 1.800 16-.4-5.500-4-9-10.300-10.500V76a8.600 7.200 0 1 1-7-6.700z',c);
    s+=L('M24.500 60A27.600 27.600 0 0 1 40 41.500',b,4.4);
  }else{
    // el diamante: cada cara brilla a su tiempo
    const C=ciego?['#7c5cff','#5a3fe0','#3b2a9e','#8f7bff','#4a35c4','#2d1f7d','#6a4df0','#241866']:['#b9f4ff','#7fe0ff','#ffc2ea','#fff6c9','#5cc6ff','#c9b2ff','#9af0dc','#7aa8ff'],F=[[22,22,36,42,6,42],[22,22,50,22,36,42],[50,22,64,42,36,42],[50,22,78,22,64,42],[78,22,94,42,64,42],[6,42,36,42,50,98],[36,42,64,42,50,98],[64,42,94,42,50,98]];
    s=P('M22 22H78L94 42L50 98L6 42Z',K,`stroke="${K}" stroke-width="12" stroke-linejoin="round"`)+F.map((q,i)=>P(`M${q[0]} ${q[1]}L${q[2]} ${q[3]}L${q[4]} ${q[5]}Z`,C[i])+P(`M${q[0]} ${q[1]}L${q[2]} ${q[3]}L${q[4]} ${q[5]}Z`,'#fff',`class="fa" style="--d:${[0,.25,.5,.75,1,.35,.7,1.05][i]}s"`)).join('')+L('M6 42H94M22 22L36 42L50 22L64 42L78 22M36 42L50 98L64 42',ciego?'#1b1430':'#ffffff',2.2,'opacity=".7"');
    if(ciego)s+=ojo(50,52,1.5,K,13)+ojo(50,52,1.5,'#8ff0ff',6);
    const e=(x,y,r,d)=>P(`M${x} ${y-r}Q${x+r*.16} ${y-r*.16} ${x+r} ${y}Q${x+r*.16} ${y+r*.16} ${x} ${y+r}Q${x-r*.16} ${y+r*.16} ${x-r} ${y}Q${x-r*.16} ${y-r*.16} ${x} ${y-r}Z`,ciego?'#8ff0ff':'#fff',`class="ch" style="--d:${d}s;transform-origin:${x}px ${y}px" stroke="${K}" stroke-width="3.500" paint-order="stroke"`);
    s+=e(88,18,14,0)+e(10,74,10,.9)+e(82,86,8,1.6);
  }
  return `<svg class="med med${n}" viewBox="${n<4?'9 0 82 108':'0 4 100 104'}" role="img" aria-label="${di}">${s}</svg>`;
}
const MEDCSS=`.med{display:block;width:100%;overflow:visible}.med .fa{opacity:.12}.med .ch{scale:.8}@media(prefers-reduced-motion:no-preference){.med .fa{animation:medfa 2.6s var(--d) infinite}.med .ch{animation:medch 2.6s var(--d) infinite}.med4{animation:medva 5.2s ease-in-out infinite}}@keyframes medfa{0%,34%,100%{opacity:.08}14%{opacity:.8}}@keyframes medch{0%,45%,100%{scale:0;rotate:0deg}20%{scale:1;rotate:40deg}}@keyframes medva{0%,100%{rotate:-5deg}50%{rotate:5deg}}`;
/* el modo de oído: un ojo cerrado en su botón, y al tocarlo suena un apagador de pared */
const OJO='<svg class="ojo" viewBox="0 0 40 24" aria-hidden="true"><path d="M4 6Q20 24 36 6M7 12L2.500 17M15 16L13 22.500M25 16L27 22.500M33 12L37.500 17" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round"/></svg>';
function apagador(ac,sale,ruido,si){
  const t=ac.currentTime+.012,g=ac.createGain();g.gain.value=.5;g.connect(sale);
  const tic=(x,d,v,f,q)=>{const s=ac.createBufferSource(),l=ac.createBiquadFilter(),a=ac.createGain();s.buffer=ruido;l.type='bandpass';l.frequency.value=f;l.Q.value=q;a.gain.setValueAtTime(v,x);a.gain.exponentialRampToValueAtTime(.0004,x+d);s.connect(l).connect(a).connect(g);s.start(x,.3);s.stop(x+d+.02)},
    toc=(x,d,v,f)=>{const o=ac.createOscillator(),a=ac.createGain();o.type='triangle';o.frequency.setValueAtTime(f,x);o.frequency.exponentialRampToValueAtTime(f*.6,x+d);a.gain.setValueAtTime(v,x);a.gain.exponentialRampToValueAtTime(.0004,x+d);o.connect(a).connect(g);o.start(x);o.stop(x+d+.02)};
  /* el resorte cede, la palanca pega y la caja de plástico contesta. Prender suena un poco más agudo que apagar */
  const k=si?1:1.22;tic(t,.012,.5,3100*k,1.4);tic(t+.021,.022,1.5,2100*k,1.1);tic(t+.021,.008,.7,6200,.8);toc(t+.021,.045,.55,330*k);tic(t+.034,.014,.3,3600*k,2);
}
const OJOCSS='#dark{display:inline-flex;align-items:center;justify-content:center;gap:.5em}.ojo{width:1.55em;height:.93em;flex:none}';
/*FIN MEDALLA*/
/* ---------- calificación ----------
   Letras según cuántos errores hubo. Un error es un toque que se fue o uno que sobró: S es ninguno, SS es ninguno y casi todo justo al centro.
   Los topes de A, B y C crecen con lo larga que sea la canción, y llevan unos cuantos fijos para que las cortas no salgan más duras. El récord se guarda como letra*1000 + (999 - errores).
   Un toque muy a destiempo deja dos huellas: la nota que se fue y el toque que cayó en nada. juntos() las empareja para que cuente como un solo error. */
function juntos(N,sueltos){const F=N.filter(n=>n.s===2&&!n.cola&&!n.burn).map(n=>n.t).sort((a,b)=>a-b);let c=0;for(const s of sueltos){let k=-1;for(let i=0;i<F.length;i++)if(Math.abs(F[i]-s)<=.35&&(k<0||Math.abs(F[i]-s)<Math.abs(F[k]-s)))k=i;if(k>=0){F.splice(k,1);c++}}return c}
/* un récord de antes, con los topes de ahora */
const aldia=(b,c)=>{const e=errDe(b),r=b/1000|0;return b<1000||r>4?b:(z=>z*1000+999-e+(z===4&&e<=c.topeM?.5:0))(Math.max(r,e<=c.tope[1]?4:e<=c.tope[2]?3:e<=c.tope[3]?2:1))};
const RANGO=['','D','C','B','A','S','SS'], letraDe=b=>b>=1000?RANGO[Math.min(6,b/1000|0)]+(esMas(b)?'+':''):'';
function califica(N,mas){
  const g=new Map(); for(const n of N)if(!n.cola){const k=Math.round((n.t??0)*50)+'|'+(n.lane??n.side??0),q=n.s===1?n.q:0;g.set(k,Math.min(g.get(k)??9,q))}
  const v=[...g.values()], tot=v.length, fallos=v.filter(q=>!q).length, van=N.filter(n=>n.s!==1).length, centro=v.filter(q=>q===2).length, err=fallos+mas, ss=Math.ceil(tot*.9), tope=[0,1+Math.round(tot*.02),2+Math.round(tot*.06),4+Math.round(tot*.1)];
  const r=!tot?1:!err?(centro>=ss?6:5):err<=tope[1]?4:err<=tope[2]?3:err<=tope[3]?2:1;
  /* A+: a lo mucho uno de cada cien, y siempre se vale uno */
  const topeM=Math.max(1,Math.round(tot*.01)), mas_=r===4&&err<=topeM;
  return {r,err,fallos,van,centro,tot,ss,tope,topeM,mas:mas_,val:r*1000+999-Math.min(998,err)+(mas_?.5:0)}
}
const cuantos=(n,a,b)=>`${n} ${n===1?a:b}`;
function explica(c,sobra,trampa=0){
  if(c.r===6)return 'Ni un error. Más arriba no hay nada.';
  if(c.r===5)return `Ni un error. ${c.centro} de ${c.tot} toques cayeron justo al centro: con ${c.ss} sacas SS.`;
  const mas=c.van>c.fallos, p=[c.fallos&&cuantos(c.fallos,'fallo','fallos')+(mas?` que se ${c.fallos===1?'llevó':'llevaron'} ${c.van}`:''),sobra&&cuantos(sobra,'toque de más','toques de más'),trampa&&cuantos(trampa,'que no debías tocar','que no debías tocar')].filter(Boolean);
  return `${cuantos(c.err,'error','errores')}${sobra||trampa||mas?': '+(p.length>1?p.slice(0,-1).join(', ')+' y '+p.at(-1):p[0]):''}. `+(c.mas?'Sin errores sacas S.':c.r===4?`Con ${c.topeM===1?'un solo error':c.topeM+' o menos'} sacas A+.`:`Con ${c.tope[4-c.r]===1?'un solo error':c.tope[4-c.r]+' o menos'} sacas ${RANGO[c.r+1]}.`)
}
function sello(r,mas){
  const [f,t]=[0,['#8d8799','#fff'],['#ef8a2b','#1b1430'],['#2f6bde','#fff'],['#238a55','#fff'],['#ffc93c','#1b1430'],['#ffc93c','#1b1430']][r], oro=r>4;
  let p='';for(let i=0;i<=48;i++){const a=i/48*Math.PI*2,R=oro?44+(i%4===0?3:i%2?0:-4):43;p+=(i?'L':'M')+(50+Math.cos(a)*R).toFixed(1)+' '+(50+Math.sin(a)*R).toFixed(1)}
  return `<svg viewBox="0 0 100 100" role="img" aria-label="Calificación: ${RANGO[r]}${mas?'+':''}"><path d="${p}Z" fill="${f}" stroke="#1b1430" stroke-width="6" stroke-linejoin="round"/><circle cx="50" cy="50" r="33.500" fill="none" stroke="${t}" stroke-opacity=".55" stroke-width="2.500"/><text x="50" y="50" dy=".36em" text-anchor="middle" fill="${t}" font-size="${r===6?39:mas?42:52}"${r===6?' textLength="50" lengthAdjust="spacingAndGlyphs"':''}>${RANGO[r]}${mas?'+':''}</text></svg>`
}
/* las medallas de un nivel, y las del juego: la que ya tienen todos sus niveles. Lo que ganas de oído también vale para las normales */
const deNivel=(id,ciego)=>Math.max(grado(set.best[id+'-dark']),ciego?0:grado(set.best[id])), delJuego=ciego=>Math.min(...G.levels.filter(l=>!l.endless).map(l=>deNivel(l.id,ciego)));
const medsDe=l=>{const a=l.endless?0:deNivel(l.id),b=l.endless?0:deNivel(l.id,1);return a?`<em class="meds">${b?medalla(b,1):''}${medalla(a)}</em>`:''};
/* el renglón del premio: qué medalla ganaste, si es nueva y si con ella ya se la ganó el juego completo. Con D no se pasa */
function premia(n,ciego,antes,juego,chiste){
  $('medal').innerHTML=medalla(n,ciego); $('rank').textContent=n?chiste:'Inténtalo de nuevo';
  const g=delJuego(ciego), de=ciego?' de oído':'';
  $('premio').textContent=!n?chiste.replace(/([^.!?…])$/,'$1.'):`Medalla de ${METAL[n]}${de}.${n>antes?' ¡Nueva!':''}${g>juego?` Y con esta, ${G.levels.length>1?`ya tienes ${METAL[g]} en todos los niveles`:'también se la gana el juego'}.`:''}`;
}
function finish(){
  const r=run,N=[...r.viejas,...r.notes.filter(n=>!n.no&&!n.auto&&(n.s===1||n.s===2))],hit=N.filter(n=>n.s===1),burn=r.quemadas+r.notes.filter(n=>n.burn).length;
  if(r.mas&&songA){const g=songA.gain,t=ac.currentTime;g.cancelScheduledValues(t);g.setTargetAtTime(0,t,.3)}
  clearInterval(timer);
  if(r.L.lesson){const p=r.L.panel;leave(p||'learn');(p?$('extramsg'):$('learnmsg')).textContent=`Hiciste ${hit.length} de ${N.length}. ${hit.length>=N.length-1?'¡Ya la tienes!':'Toca otra vez para repetirla.'}`;return}
  const T=G.text, sin=r.L.endless, sobr=r.stray-juntos(N,r.sueltos), c=califica(N,sobr+burn), key=r.L.id+(r.pitch?'-dark':''), old=sin?set.best[key]||0:aldia(set.best[key]||0,c), val=sin?hit.length:c.val, rec=val>old, ciego=!!r.pitch, antes=deNivel(r.L.id,ciego), juego=delJuego(ciego);
  if(rec){set.best[key]=val;save('best',set.best)}
  if(sin){$('rank').textContent=T.endless(hit.length);$('medal').innerHTML='';$('premio').textContent=''}else premia(grado(c.val),ciego,antes,juego,T.ranks[c.r>4?0:5-c.r]);
  $('sello').innerHTML=sin?'':sello(c.r,c.mas); $('sello').style.fontFamily=getComputedStyle($('rank')).fontFamily; $('fallas').textContent=sin?'':explica(c,sobr,burn);
  $('line').textContent=(sin&&r.life<=0?T.over+' ':'')+(r.mas?`Duraste ${Math.floor(Math.max(0,r.now)/60)}:${String(Math.floor(Math.max(0,r.now)%60)).padStart(2,'0')}. `:'')+T.count(hit.length,N.length)+(r.pitch?' Todo de oído.':'')+` Racha más larga: ${r.top}.`
    +(rec?' ¡Nuevo récord!':old?sin?` Récord: ${old}.`:letraDe(old)?` Tu récord: ${letraDe(old)}${errDe(old)?', con '+cuantos(errDe(old),'error','errores'):''}.`:'':'');
  const by={}; for(const n of N)(by[n.group]=by[n.group]||[]).push(n);
  $('meters').innerHTML=Object.keys(by).length<2?'':Object.entries(by).map(([a,x])=>{const h=x.filter(n=>n.s===1).length;return `<div class="meter"><span>${a}</span><div><i style="width:${100*h/x.length}%"></i></div><span aria-label="${h} de ${x.length}">${h}/${x.length}</span></div>`}).join('');
  const avg=r.errs.length?Math.round(1000*r.errs.reduce((a,b)=>a+b,0)/r.errs.length):0;
  /* el promedio solo dice algo si los toques van juntos: también cuenta qué tan regados cayeron y cuántas notas se fueron */
  const riega=r.errs.length?1000*Math.sqrt(r.errs.reduce((a,b)=>a+(b-avg/1000)**2,0)/r.errs.length):0, m=Math.abs(avg), prom=`En promedio tocaste ${m} ms ${avg<0?'antes':'después'} de tiempo.`;
  $('tip').textContent=burn?T.burnt(burn):r.errs.length<8?T.help:m>30?prom+' Si te pasa siempre, ajusta Sonido y sincronía.':hit.length<.7*N.length?T.help:m>12?prom:riega<=28?'Tus toques cayeron justo en el centro del tiempo.':riega<=42?'Vas a tiempo: casi todos tus toques cayeron cerca del centro.':'Unos toques salieron antes y otros después, sin irse hacia un solo lado.';
  G.onDone?.(r,c,$); const ya=()=>{gala=null;mode='done';show();$('donep').scrollTop=0;$('again2').focus({preventScroll:true})};
  /* sin un solo error: antes del resultado, a saludar */
  if(c.r>4&&!sin&&!Core.singala){mode='gala';show();$('c').focus();gala=hazGala({id:G.gala||G.id,n:G.cast.length,ac:()=>ac,bus:()=>bus,calm,gana:GANA[G.id],fuente:getComputedStyle($('rank')).fontFamily,peso:getComputedStyle($('rank')).fontWeight,fin:ya,dibuja(x,i,t){x.translate(110,150);G.cast[i].draw(x,t)}})}else ya();
}
let gala=null;

/*GALA*/
/* ---------- la gala ----------
   Después de una partida sin un solo error se apaga todo, redoblan los tambores, se prende un reflector y queda un último golpe que nadie anuncia:
   si tocas, tu personaje hace una reverencia (las que quieras). Si no tocas, la hace solo.
   o: {id, n (cuántos personajes hay), dibuja(ctx,i,t) en un cuadro de 220 x 170, ac(), bus(), calm, fuente, fin()} */
function hazGala(o){
  const K='#160e2b',calm=o.calm,FLOR=['#ff5b8a','#ffc93c','#fff6e3','#8fd3ff'];
  /* quien: quién sale. lado: 0 de frente, 1 o -1 de perfil. cintura: a qué altura se dobla. pose: qué pedacito de su animación se usa */
  const D={salud:{quien:[0],pose:[3.6,4.8],mesa:1,cintura:.36,tira:'panuelo',telon:'#b3263f'},cuerda:{quien:[0],pose:[.43,.6],cintura:.31,tira:'flor',telon:'#e8503a'},tlacuache:{quien:[0],pose:[.3,2.2],cuelga:1,cintura:.5,tira:'limon',telon:'#c93324'},ola:{quien:[0],pose:[.55,1.5],cintura:.2,tira:'tarjeta',telon:'#6a55d8'},
    masa:{quien:[1],pose:[.3,.39],lado:1,cintura:.4,tira:'pan',telon:'#e8487a'},contragotas:{quien:[0],pose:[0,1.4],cintura:.24,tira:'gota',telon:'#2f6bde'},mano:{quien:[1],pose:[1.62,1.98],cintura:.26,tira:'flor',telon:'#e0322b'},piso:{quien:[0],pose:[1.05,1.55],cintura:.28,tira:'llave',telon:'#d8437a'},
    pasito:{quien:[1],pose:[0,.01],lado:1,cintura:.42,tira:'flor',telon:'#3f7d4e'},yunque:{quien:[0,1],pose:[.45,.54],lado:[1,0],cintura:.5,tira:'chispa',telon:'#0f6a76'},eco:{quien:[1],pose:[6.8,7.8],lado:-1,cintura:.36,tira:'cencerro',telon:'#e07a34'},
    panza:{quien:[0],pose:[.4,1.04],brinca:1,tira:'estrella',telon:'#6a4fd0'},nadie:{quien:[5,0,2,6,1],pose:[[0,1.4],[.3,2.2],[3.6,4.8],[.4,1.04],[.3,.39]],brinca:[0,0,0,1,0],cuelga:[0,0,0,0,0],mesas:[0,0,1,0,0],lado:[0,0,0,0,0],cintura:[.24,.31,.36,.4,.4],tira:'llave',telon:'#3f2c86'},ultima:{gradas:1,ancho:[1,1,1.75,1,1.15,1.2,1.4,1,.9],quien:[1,8,6,7,0,5,2,3,4],pose:[[.3,1.55],[1.05,1.55],[.4,1.04],[1.62,1.98],[.25,.55],[0,1.4],[3.6,4.8],[.55,1.5],[.43,.6]],brinca:[0,0,1,0,0,0,0,0,0],mesas:[0,0,0,0,0,0,1,0,0],lado:[0,0,0,0,0,0,0,0,0],cintura:[.44,.28,.4,.26,.31,.24,.36,.2,.31],tira:'todo',telon:'#b3263f'},popurri:{quien:[0,1,2,3,4],pose:[[.25,.55],[.3,1.55],[3.6,4.8],[.55,1.5],[.43,.6]],lado:[0,0,0,0,0],cuelga:[0],mesas:[0,0,1],cintura:[.31,.44,.36,.2,.31],tira:'todo',telon:'#ff3fa4'}},C={cintura:.46,lado:0,tira:'flor',telon:'#c93345',...D[o.id]};
  const de=(v,i,d)=>Array.isArray(v)?v[i]??d:v??d, t0=performance.now(), seg=()=>(performance.now()-t0)/1000, LUZ=1.3, AUTO=2.5;
  let b0=-9,nb=0,sale=0,acabo=false,cosas=[],aplaude=0,ult=0;
  const R=3,hoja=()=>Object.assign(document.createElement('canvas'),{width:220*R,height:170*R}),SP=C.quien.map(hoja),SOM=[],ruido=(()=>{const a=o.ac(),b=a.createBuffer(1,a.sampleRate*1.5,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})();
  /* ---- sonidos ---- */
  const hs=(t,d,v,f,q=.8,tipo='bandpass')=>{const a=o.ac(),s=a.createBufferSource(),l=a.createBiquadFilter(),g=a.createGain();s.buffer=ruido;s.loop=true;l.type=tipo;l.frequency.value=f;l.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(l).connect(g).connect(o.bus());s.start(t,Math.random());s.stop(t+d+.02)},
    os=(t,f,d,v,w='triangle')=>{const a=o.ac(),s=a.createOscillator(),g=a.createGain();s.type=w;s.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(g).connect(o.bus());s.start(t);s.stop(t+d+.02)};
  const Z=o.ac().currentTime, k=2.1/(o.gana||1);
  for(let i=0,t=.25;t<LUZ-.02;i++,t+=.052)hs(Z+t,.07,(.05+.17*((t-.25)/(LUZ-.25))**1.6)*k,1900,.7);
  os(Z+LUZ,150,.12,.3*k,'square');hs(Z+LUZ,.03,.4*k,3200,1);
  const palmas=(t,d,v)=>{for(let q=0;q<d*36;q++){const u=q/(d*36);hs(t+u*d+Math.random()*.03,.045,v*k*Math.min(1,u*9)*(u>.6?(1-u)/.4:1)*(.6+Math.random()*.4),1000+Math.random()*1500,1)}};
  const tada=(t,n)=>{[60,64,67,72,76].forEach((m,i)=>os(t+i*.018,440*2**((m+(n%3===1?5:n%3===2?7:0)-69)/12),1.1,.1*k));os(t,65.4*2**((n%3===1?5:n%3===2?7:0)/12),.5,.3*k,'sine');hs(t,.9,.13*k,6800,.5,'highpass')};
  const venia=()=>{const t=seg();if(acabo||t<LUZ){return} b0=t;nb++;const z=o.ac().currentTime;tada(z,nb-1);palmas(z+.12,1.7,.12+.03*Math.min(4,nb));aplaude=t;for(let i=0;i<(calm?6:11);i++)cosas.push({x:(Math.random()-.5)*2,z:.2+Math.random()*.75,t:t+.1+Math.random()*.5,a:Math.random()*6,v:Math.random()<.5?-1:1,c:i%4,q:Math.random()});sale=t+1.95};
  const termina=()=>{if(acabo)return;acabo=true;o.fin()};
  /* ---- dibujo ---- */
  const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()},t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=K;g.lineJoin=g.lineCap='round';g.stroke()},mez=(a,b,u)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u).toString(16).padStart(2,'0')).join('');
  const COSA={sobre(g,c){t_(g,['#fdf3dc','#cfe6ff','#ffd9e0','#fff0b8'][c],2.8,()=>g.rect(-13,-9,26,18));g.strokeStyle=K;g.lineWidth=2.4;g.beginPath();g.moveTo(-11,-7);g.lineTo(0,3);g.lineTo(11,-7);g.stroke();f(g,'#ff5b6e',()=>g.arc(0,3,3,0,7))},flor(g,c){for(let q=0;q<5;q++)t_(g,FLOR[c],2.4,()=>g.ellipse(Math.cos(q*1.257)*6.5,Math.sin(q*1.257)*6.5,5,5,0,0,7));f(g,c===1?'#fff':'#ffc93c',()=>g.arc(0,0,4,0,7))},limon(g){t_(g,'#7fc241',2.6,()=>g.ellipse(0,0,11,8.5,0,0,7));f(g,'#c4ee8c',()=>g.ellipse(-3,-3,4,2.2,-.4,0,7))},
    tarjeta(g,c){t_(g,['#ff8a3c','#d9f25c','#5fc9e8','#ff5b6e'][c],2.8,()=>g.rect(-9,-11,18,22))},pan(g){t_(g,'#e09a4c',2.8,()=>{g.moveTo(-14,7);g.bezierCurveTo(-20,-5,-11,-10,0,-10);g.bezierCurveTo(11,-10,20,-5,14,7);g.closePath()});g.strokeStyle='#fff4d9';g.lineWidth=2.4;g.beginPath();for(const x of[-6,1,8]){g.moveTo(x-3,-5);g.lineTo(x+2,1)}g.stroke()},
    panuelo(g){t_(g,'#fff',2.6,()=>{g.moveTo(-11,-6);g.quadraticCurveTo(-3,-12,2,-8);g.quadraticCurveTo(10,-12,12,-3);g.quadraticCurveTo(13,6,5,8);g.quadraticCurveTo(-4,12,-10,7);g.closePath()})},gota(g){t_(g,'#9fd6ff',2.6,()=>{g.moveTo(0,-13);g.bezierCurveTo(4,-6,9,-2,9,4);g.arc(0,4,9,0,Math.PI);g.bezierCurveTo(-9,-2,-4,-6,0,-13)})},
    llave(g,c){t_(g,FLOR[(c+1)%4],2.6,()=>g.roundRect(-4,-3,11,20,3));g.strokeStyle=K;g.lineWidth=6;g.beginPath();g.arc(0,-8,5.5,0,7);g.stroke();g.strokeStyle='#ffc93c';g.lineWidth=2.6;g.stroke()},estrella(g){t_(g,'#ffd84a',2.6,()=>{for(let q=0;q<10;q++){const r=q%2?5:11.5,a=q*Math.PI/5-Math.PI/2;g[q?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath()})},
    chispa(g,c){t_(g,c%2?'#ff8a4a':'#ffd84a',2.4,()=>{for(let q=0;q<8;q++){const r=q%2?3.6:12,a=q*Math.PI/4;g[q?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath()})},cencerro(g){t_(g,'#ffc93c',2.6,()=>{g.moveTo(-5,-9);g.lineTo(5,-9);g.lineTo(10,8);g.lineTo(-10,8);g.closePath()});f(g,K,()=>g.arc(0,10,3,0,7))}};
  const TODO=['limon','pan','panuelo','tarjeta','flor'];
  function cuerpo(i,seg_){const c=SP[i],x=c.getContext('2d'),p=de(C.pose,i),[a,b]=Array.isArray(p)?p:C.pose,L=b-a,u=calm?0:(seg_*.9)%(2*L);x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.setTransform(R,0,0,R,0,0);x.save();o.dibuja(x,C.quien[i],a+(u>L?2*L-u:u));x.restore();return c}
  /* dobla un dibujo plano por la cintura: de frente se viene hacia ti; de perfil gira sobre la cadera; quien cuelga, se dobla de la cintura para abajo */
  function doblado(g,c,k,lado,cin,cuelga){
    const FH=150,q=3,ci=cuelga?FH*cin:FH*(1-cin);
    if(k<.01){g.drawImage(c,-110,-FH,220,170);return}
    if(!lado){const A=k*.98,co=Math.cos(A),si=Math.sin(A);
      if(cuelga){g.drawImage(c,0,0,220*R,ci*R,-110,-FH,220,ci);for(let y=ci;y<170;y+=q){const d=y-ci,s=1+d*si/210,Y=-FH+ci+d*co-d*si*.16;g.drawImage(c,0,y*R,220*R,q*R+1,-110*s,Y,220*s,q*co*s+1.4)}}
      else{g.drawImage(c,0,ci*R,220*R,(170-ci)*R,-110,-FH+ci,220,170-ci);for(let y=ci-q;y>-q;y-=q){const d=ci-y,s=1+d*si/210,Y=-FH+ci-d*co+d*si*.16;g.drawImage(c,0,Math.max(0,y)*R,220*R,q*R+1,-110*s,Y,220*s,q*co*s+1.4)}}
      return}
    const cx=110;g.drawImage(c,0,ci*R,220*R,(170-ci)*R,-110,-FH+ci,220,170-ci);let x=0,y=-FH+ci,a=0;
    for(let d=0;d<ci;d+=2){a=Math.min(1,d/34)*k*1.05*lado;g.save();g.translate(x,y);g.rotate(a);g.drawImage(c,0,(ci-d-2)*R,220*R,8*R,-cx,-2.2,220,8.2);g.restore();x+=Math.sin(a)*2;y-=Math.cos(a)*2}
  }
  function pinta(g,W,H){
    const t=seg(),osc=Math.min(1,t/.4),GR=C.gradas?(W<H*.95?[2,3,4]:[5,4]):0,filas=!GR&&C.quien.length>3&&W<H*.95,S=GR?Math.min(H*(GR.length>2?.2:.27)/150,W*(W<H*.95?.8:.74)/(5*116)):Math.min(H*(filas?.24:.5)/150,W*.72/170/(filas?1.95:C.quien.length>1?C.quien.length*.62:1)),ys=H*.77,cx=W/2,n=C.quien.length,u=calm?1:Math.min(1,Math.max(0,(t-.1)/.5)),ab=1-(1-u)**3,cierra=sale?Math.min(1,Math.max(0,(t-sale+.4)/.4)):0;
    if(t>=AUTO&&!nb)venia();if(sale&&t>=sale||t>20)return termina();
    g.save();g.globalAlpha=osc;f(g,'#130b24',()=>g.rect(0,0,W,H));
    // telón del fondo y tablas
    const osc2=mez(C.telon,'#0b0618',.72),osc3=mez(C.telon,'#0b0618',.8),pl=Math.max(38,W/22);f(g,osc2,()=>g.rect(0,0,W,ys-10));f(g,osc3,()=>{for(let x=cx%pl-pl;x<W+pl;x+=pl)g.rect(x,0,pl*.45,ys-10)});t_(g,'#3a2440',5,()=>g.rect(-10,ys-10,W+20,H));f(g,'#2e1c36',()=>{for(let i=1;i<6;i++)g.rect(0,ys-10+(H-ys)*(i/5)**1.5,W,3)});
    const luz=t>=LUZ;
    if(luz){const k=calm?1:Math.min(1,(t-LUZ)/.05),an=Math.min(W*.46,S*(90+(GR?6:filas?3:n)*62));g.globalAlpha=osc*k*.17;f(g,'#fff3c4',()=>{g.moveTo(cx-W*.05,-10);g.lineTo(cx+W*.05,-10);g.lineTo(cx+an,ys+8);g.lineTo(cx-an,ys+8)});g.globalAlpha=osc*k;f(g,'#ffefc0',()=>g.ellipse(cx,ys+10,an,an*.15,0,0,7));f(g,'#fffbe9',()=>g.ellipse(cx,ys+10,an*.8,an*.115,0,0,7));g.globalAlpha=osc}
    // quien saluda
    const d=t-b0,kb=d<0?0:d<.2?(d/.2)**.6:d<.72?1:d<1.02?1-(d-.72)/.3:0;
    if(filas){const y=ys+8-S*116;t_(g,luz?mez(C.telon,'#0b0618',.45):'#0b0618',5,()=>g.rect(cx-S*165,y,S*330,S*116));if(luz)f(g,mez(C.telon,'#ffffff',.18),()=>g.rect(cx-S*163,y,S*326,S*9))}
    const IF=q=>GR.slice(0,q).reduce((a,b)=>a+b,0),AF=q=>C.ancho.slice(IF(q),IF(q)+GR[q]).reduce((a,b)=>a+b,0);
    if(GR)for(let q=GR.length-1;q>0;q--){const y=ys+8-S*104*q,w=S*(AF(GR.length-1-q)*110+36);t_(g,luz?mez(C.telon,'#0b0618',.35+.12*q):'#0b0618',5,()=>g.rect(cx-w/2,y,w,ys+8-y));if(luz)f(g,mez(C.telon,'#ffffff',.18),()=>g.rect(cx-w/2+2,y,w-4,S*9))}
    const PG=i=>{let q=0,a=i;while(a>=GR[q]){a-=GR[q];q++}const z=IF(q);return [(C.ancho.slice(z,z+a).reduce((a,b)=>a+b,0)+C.ancho[i]/2-AF(q)/2)*110*S,(GR.length-1-q)*104*S]};
    for(let i=0;i<n;i++){const c=cuerpo(i,t),atras=filas&&i<2,x=GR?cx+PG(i)[0]:filas?cx+(atras?(i-.5)*150:(i-3)*112)*S:cx+(i-(n-1)/2)*S*(n>2?104:120),cu=de(C.cuelga,i,0),me=C.mesa||de(C.mesas,i,0);g.save();g.translate(x,ys+8-(GR?PG(i)[1]:atras?S*118:0));g.scale(S,S);
      if(!luz)g.filter='none';const br=de(C.brinca,i,0)&&kb?Math.abs(Math.sin(Math.min(1,d/1.02)*Math.PI*2))*34*(calm?.3:1):0;g.translate(0,-br);
      if(luz)doblado(g,c,de(C.brinca,i,0)?0:kb*(calm?.8:1),de(C.lado,i,0),de(C.cintura,i,.46),cu);else{g.globalAlpha=osc*.9;const s=SOM[i]??=sombra(c,'#0b0618');g.drawImage(s,-110,-150,220,170);g.globalAlpha=osc}
      if(me){t_(g,luz?mez(C.telon,'#ffffff',.12):'#0b0618',4,()=>g.roundRect(-74,-26,148,50,5));if(luz){f(g,mez(C.telon,'#000000',.25),()=>g.rect(-71,-10,142,31));f(g,'#ffd84a',()=>g.rect(-71,-12,142,4))}}g.restore()}
    // lo que avienta el público
    for(const q of cosas){const e=t-q.t;if(e<0)continue;const T=.85,p=Math.min(1,e/T),x1=cx+q.x*Math.min(W*.42,S*150*Math.sqrt(n)),y1=ys+4+q.z*(H-ys)*.42,x0=x1+q.v*W*.16,y0=H+30,x=x0+(x1-x0)*p,y=y0+(y1-y0)*p-Math.sin(p*Math.PI)*H*.34;g.save();g.translate(x,y);const z=Math.min(1.5,S*.62);g.scale(z,z);g.rotate(p<1&&!calm?q.a+e*7*q.v:q.a%.8-.4);(COSA[C.tira==='todo'?TODO[Math.floor(q.q*5)]:C.tira]||COSA.flor)(g,q.c);g.restore()}
    // público: sombras de los demás, de espaldas a ti
    {const P=[...Array(o.n).keys()].filter(i=>!C.quien.includes(i)||n>1),L=P.length&&!['contragotas','masa','yunque'].includes(o.id)?P:C.quien,sz=Math.min(1.15,W/560+.25),an=128*sz,m=Math.ceil(W/an)+1;for(let i=0;i<m;i++){const j=L[(i*2+(i>>1))%L.length],s=publico(j),ap=t-aplaude<1.8&&nb,h=calm?0:ap?Math.abs(Math.sin(t*9+i*1.3))*9:Math.sin(t*1.6+i)*1.5;g.save();g.translate((i-(m-1)/2)*an+cx+(i%2?10:-6),H+58*sz-h+(i%2)*9);g.scale(i%3?sz:-sz,sz);g.drawImage(s,-110,-150,220,170);g.restore()}}
    // telones de los lados: se abren al empezar y se cierran al final
    const an0=W*.52,an1=Math.max(16,W*.1),w=an0+(an1-an0)*ab*(1-cierra)+0,cen=cierra?an1+(an0-an1)*cierra:w;for(const e of[-1,1]){g.save();g.translate(e<0?0:W,0);g.scale(-e,1);const pl2=Math.max(22,W/34);t_(g,C.telon,5,()=>{g.moveTo(-8,-8);g.lineTo(cen,-8);g.quadraticCurveTo(cen-(cierra?0:cen*.35),ys*.55,cen+(cierra?0:6),ys+18);for(let x=cen;x>-8;x-=pl2)g.quadraticCurveTo(x-pl2/2,ys+30,x-pl2,ys+18);g.lineTo(-8,-8)});f(g,mez(C.telon,'#000000',.22),()=>{for(let x=0;x<cen-pl2*.6;x+=pl2)g.rect(x+pl2*.55,-4,pl2*.3,ys+18)});g.restore()}
    t_(g,mez(C.telon,'#000000',.14),5,()=>{const pl3=Math.max(44,W/14);g.moveTo(-10,-10);g.lineTo(-10,H*.05);for(let x=-10;x<W+10;x+=pl3)g.quadraticCurveTo(x+pl3/2,H*.05+pl3*.42,x+pl3,H*.05);g.lineTo(W+20,-10)});
    // el letrero sale con la primera reverencia
    if(nb&&!cierra){const e=t-(ult||=t),z=Math.min(54,W*.088,H*.095)*(calm?1:e<.12?.6+e*4:Math.max(1,1.08-(e-.12)*.5));g.font=`${o.peso||900} ${z}px ${o.fuente||'sans-serif'}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.3;g.strokeStyle=K;const y=Math.max(H*.05+Math.max(44,W/14)*.3+z*.75,H*.17);g.strokeText('¡Sin un solo error!',cx,y);g.fillStyle='#ffd84a';g.fillText('¡Sin un solo error!',cx,y)}
    g.restore();
  }
  function sombra(c,col){const s=hoja(),x=s.getContext('2d');x.drawImage(c,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,s.width,s.height);return s}
  const PUB=[];function publico(j){if(PUB[j])return PUB[j];const c=hoja(),x=c.getContext('2d');x.setTransform(R,0,0,R,0,0);x.save();o.dibuja(x,j,.5);x.restore();return PUB[j]=sombra(c,'#0a0516')}
  return {toca:venia,salta:termina,pinta,lleno:()=>seg()>.45};
}
/*FIN GALA*/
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
/* si el navegador se atrasa a media canción, el lienzo baja de puntos un escalón (nunca los letreros). Si con eso no mejora, la culpa no era de los puntos: se regresa y no vuelve a intentar en un rato */
const fino={k:1,m:0,s:0,n:0,antes:0,hasta:0};
function lienzo(){const c=$('c'),d=Math.min(2,devicePixelRatio||1)*fino.k;c.width=Math.round(V.W*d);c.height=Math.round(V.H*d);c.getContext('2d').setTransform(c.width/V.W,0,0,c.height/V.H,0,0)}
function afina(dt){
  if(mode!=='play'||performance.now()<fino.hasta||dt>.4){fino.s=fino.n=0;return} fino.s+=dt;fino.n++; if(fino.s<1.2)return;
  const m=fino.m=fino.s/fino.n; fino.s=fino.n=0; if(fino.espera){fino.espera=0;return}
  if(fino.antes&&m>fino.antes*.93){fino.k/=.8;fino.antes=0;fino.hasta=performance.now()+20000;lienzo();return}
  if(m>.0225&&Math.min(2,devicePixelRatio||1)*fino.k*.8>=.7){fino.antes=m;fino.k*=.8;fino.espera=1;lienzo()}else fino.antes=0;
}
function size(){V.W=innerWidth;V.H=innerHeight;lienzo();measure();V.top=V.goalTop;V.floor=V.goalFloor}
function show(){
  const m=mode; $('menu').hidden=$('top').hidden=!['menu','set','cal','learn','cast','extra'].includes(m); $('hud').hidden=!['play','pause'].includes(m);
  for(const [i,q] of [['pausep','pause'],['donep','done'],['learnp','learn'],['castp','cast'],['extrap','extra']])if($(i))$(i).hidden=m!==q; $('setp').hidden=m!=='set'&&m!=='cal'; $('pause').textContent=run?.L.lesson?'Salir':'Pausa'; const sf=!!run?.mas; $('rayo').toggleAttribute('hidden',!sf); $('bar').classList.toggle('vida',sf); if(!sf)$('bar').classList.remove('poca'); if(sf&&m==='play')avisa(run.now??0);else{$('aviso').hidden=true;$('aviso').textContent=''} $('quit1').textContent=sf?'Terminar y guardar':G.text.quit;
  /* con un panel abierto, lo de atrás no recibe foco */
  $('menu').inert=$('top').inert=['set','cal','learn','cast','extra'].includes(m); $('hud').inert=m==='pause'; measure();
}
let last=performance.now(),castT=0;
function frame(p){
  requestAnimationFrame(frame); afina((p-last)/1000); const dt=Math.min(.05,(p-last)/1000); last=p; const sec=performance.now()/1000;
  if(mode==='cal'&&heard()-cal.start>14*.6+.2)calEnd();
  if(mode==='play'){const a=ac.currentTime;if(a!==relA){relA=a;relP=p}else if(p-relP>1500)pause(1)}
  if(mode==='play'){run.now=heard()-run.start;step(run.now)}
  const e=calm?1:Math.min(1,dt*7);V.top+=(V.goalTop-V.top)*e;V.floor+=(V.goalFloor-V.floor)*e;
  if(mode==='gala'&&gala.lleno()){gala.pinta($('c').getContext('2d'),V.W,V.H);return}
  const pit=!!run?.pitch&&mode!=='done'; V.dark+=((pit||(!run&&set.dark)?1:run&&mode!=='done'?G.shade?.(run)||0:0)-V.dark)*Math.min(1,dt*6);
  const g=$('c').getContext('2d'); if(!(pit&&V.dark>.985))G.draw(g,V,{run,now:run?run.now:0,dt,sec,mode,look}); else G.tick?.({run,now:run.now,dt,sec});
  if(V.dark>.01){g.fillStyle=`rgba(${G.night},${(pit?1:.9)*V.dark})`;g.fillRect(0,0,V.W,V.H);if(V.dark>.3)G.eyes(g,V,{run,sec,dt,still:pit})}
  if(mode==='gala'){gala.pinta(g,V.W,V.H);return}
  G.over?.(g,V,{run,now:run?run.now:0,sec,dt,mode,pit});
  if(mode==='cast'&&(castT+=dt)>.03){castT=0;G.cast.forEach((c,i)=>{const q=document.querySelectorAll('#cast canvas')[i],x=q.getContext('2d');x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,220,170);x.save();x.translate(110,150);c.draw(x,sec);x.restore()})}
}
function levels(){
  const f=document.activeElement?.closest?.('#levels button')?.dataset.i;
  $('levels').innerHTML=G.levels.map((l,i)=>{const b=set.best[l.id+(set.dark?'-dark':'')];return `<button data-i="${i}" style="--c:${l.color};--t:${l.ink}"><b>${medsDe(l)}${l.name}</b><span>${l.note}</span><span>${(l.niv||'')+(b?(l.niv?'. ':'')+(set.dark?'Récord de oído:\u00a0':'Récord:\u00a0')+(l.endless?b:letraDe(b)||'sin letra'):l.sub?(l.niv?': ':'')+l.sub.replaceAll(' ','\u00a0'):'')}</span></button>`}).join(''); if(f)$('levels').querySelector(`[data-i="${f}"]`).focus();
  $('intro').textContent=set.dark?`${G.text.dark}: la escena se apaga y juegas solo con los sonidos. Los récords de este modo van aparte.`:G.text.intro;
}
function start(game){
  G=game; for(const k of['vol','lag','guide','dark','best'])set[k]=sano[k](load(k,set[k])); const T=G.text;
  document.body.insertAdjacentHTML('beforeend',`
<style>${CSS}${CSS2()}</style><canvas id="c" tabindex="-1" aria-label="${T.scene}"></canvas>
<header id="top"><h1>${G.name}</h1><p id="intro" aria-live="polite"></p><p id="teclas">${T.teclas||'Teclado: barra espaciadora o cualquier letra. Esc pausa.'}</p></header>
<nav id="menu"><div><div id="levels"></div><div id="foot">${HUB?'<button id="hub">Todos los juegos</button>':''}<button id="dark" aria-pressed="false">${OJO}${T.dark}</button><button id="openlearn" hidden>${T.learn}</button>${G.panel?`<button id="openextra">${G.panel.name}</button>`:''}<button id="opencast" hidden>Personajes</button><button id="openset">Sonido y sincronía</button></div></div></nav>
<p id="aviso" role="status"${G.avisoArriba?' class="arriba"':''} hidden></p><div id="hud" hidden><button id="pause">Pausa</button><svg id="rayo" viewBox="0 0 17 22" aria-hidden="true" hidden><path d="M10 1 2 12.5h5L5.5 21 15 8.8H9.6z"/></svg><div id="bar"><i></i></div><div id="combo"></div></div>
<div class="over" id="pausep" hidden><div class="card" role="dialog" aria-modal="true" aria-label="En pausa"><h2>En pausa</h2><p id="pausamsg" role="status"></p><div class="row"><button class="go" id="resume">Seguir</button><button id="again1">Empezar de nuevo</button><button id="quit1">${T.quit}</button></div></div></div>
<div class="over" id="donep" hidden><div class="card" role="dialog" aria-modal="true" aria-label="Resultados"><div class="cabeza"><div id="sello"></div><h2 id="rank"></h2><div id="medal"></div></div><p id="premio"></p><p id="fallas"></p><p id="line"></p><div id="meters"></div><p id="tip"></p><div class="row"><button class="go" id="again2">Jugar otra vez</button><button id="quit2">${T.other}</button></div></div></div>
<div class="over" id="learnp" hidden><div class="card big" role="dialog" aria-modal="true" aria-label="${T.learn}"><h2>${T.learn}</h2><p>${T.learnp}</p><div id="calls">${G.lessons.map((c,i)=>`<button data-i="${i}"><b>${c.name}</b><span>${c.desc}</span></button>`).join('')}</div><p id="learnmsg" role="status">${T.learnend}</p><div class="row"><button class="go" id="closelearn">Listo</button></div></div></div>
${G.panel?`<div class="over" id="extrap" hidden><div class="card big" role="dialog" aria-modal="true" aria-label="${G.panel.name}"><h2>${G.panel.name}</h2><div id="extra"></div><div class="row"><button class="go" id="closeextra">Listo</button></div></div></div>`:''}
<div class="over" id="castp" hidden><div class="card big" role="dialog" aria-modal="true" aria-label="Personajes"><h2>Personajes</h2><div id="cast">${G.cast.map(c=>`<figure><canvas width="440" height="340" aria-label="${c.name}"></canvas><figcaption><b>${c.name}</b><span>${c.desc}</span></figcaption></figure>`).join('')}</div><div class="row"><button class="go" id="closecast">Listo</button></div></div></div>
<div class="over" id="setp" hidden><div class="card" role="dialog" aria-modal="true" aria-label="Sonido y sincronía"><h2>Sonido y sincronía</h2><label for="vol">Volumen</label><input id="vol" type="range" min="0" max="100"><label for="lag">Sincronía del toque: <span id="lagv"></span></label><input id="lag" type="range" min="-100" max="250" step="5"><button id="pad">Ajústala tocando al ritmo</button><label for="guide"><input id="guide" type="checkbox">${T.guide}</label><div class="row"><button class="go" id="closeset">Listo</button></div></div></div>`);
  const lagOf=e=>Math.max(0,Math.min(.1,(performance.now()-e.timeStamp)/1000||0)), go=(m,f)=>e=>{vuelve=e.currentTarget;mode=m;show();f?.()},
    arriba=i=>{const c=$(i).querySelector('.card');$(i).scrollTop=0;c.tabIndex=-1;c.focus({preventScroll:true})};
  $('levels').onclick=e=>{const b=e.target.closest('button');if(b)play(G.levels[b.dataset.i])}; for(const ev of['pointerover','focusin'])$('levels').addEventListener(ev,e=>{const b=e.target.closest('button');if(b)look=+b.dataset.i});
  /* dos dedos que caen juntos cuentan como un solo toque; el botón derecho del ratón no toca (salvo donde sirve para deslizar) */
  let ulT=0,ulM=-1; const junto=e=>{const m=(G.lanes||G.mitades)&&e.clientX>innerWidth/2?1:0,d=e.pointerType==='touch'&&!e.isPrimary&&m===ulM&&e.timeStamp-ulT<45;if(!d){ulT=e.timeStamp;ulM=m}return d};
  $('c').addEventListener('contextmenu',e=>e.preventDefault());
  $('c').addEventListener('pointerdown',e=>{if(mode==='gala'){e.preventDefault();gala.toca();return}if(mode==='play'){e.preventDefault();if(junto(e)||e.button>0&&!G.gestos)return;if(G.gestos){try{$('c').setPointerCapture(e.pointerId)}catch{}if(e.button>0)tap(lagOf(e),1);else pone(e,lagOf(e))}else tap(lagOf(e),G.lanes&&e.clientX>innerWidth/2?1:0)}});
  if(G.gestos){$('c').addEventListener('pointermove',e=>mueve(e,lagOf));for(const v of['pointerup','pointercancel'])$('c').addEventListener(v,e=>quita(e,lagOf(e)))}
  const DER=/^(Key[YUIOPHJKLNM]|Digit[67890]|ArrowRight|ArrowUp|Enter|Semicolon|Quote|BracketLeft|BracketRight|Comma|Period|Slash|Minus|Equal|Backslash)$/;
  addEventListener('keydown',e=>{ if(mode==='gala'){if(e.key==='Escape')gala.salta();else if(!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.key===' '||e.key==='Enter'||e.key.length===1||e.key.startsWith('Arrow'))){e.preventDefault();gala.toca()}return}
    if(e.key==='Escape'){if(mode==='play')run.L.lesson?leave(run.L.panel||'learn'):pause();else if(mode==='pause')resume();else if(['set','cal','learn','cast','extra'].includes(mode))leave();else if(HUB&&mode==='menu')volver();return}
    if(e.ctrlKey||e.metaKey||e.altKey||e.target===$('pause')&&(e.key===' '||e.key==='Enter'))return; if((mode==='play'||mode==='cal')&&(e.key===' '||e.key==='Enter'||e.key.length===1||e.key.startsWith('Arrow'))){e.preventDefault();if(!e.repeat)tap(lagOf(e),(G.lanes||G.mitades)&&(G.der||DER).test(e.code)?1:0,e.code)} });
  addEventListener('keyup',e=>{if(G.gestos)suelta(lagOf(e),e.code);if((mode==='play'||mode==='cal')&&e.key===' '&&e.target!==$('pause'))e.preventDefault()}); document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  $('pause').onclick=()=>run?.L.lesson?leave(run.L.panel||'learn'):pause(); $('resume').onclick=resume; $('again1').onclick=$('again2').onclick=()=>play(run.L); $('quit1').onclick=acaba; $('quit2').onclick=()=>leave();
  if(HUB)$('hub').onclick=volver;
  $('dark').onclick=()=>{set.dark=!set.dark;audio().then(()=>apagador(ac,master,noise,set.dark));save('dark',set.dark);$('dark').setAttribute('aria-pressed',set.dark);levels();measure()}; $('dark').setAttribute('aria-pressed',set.dark);
  $('openlearn').onclick=go('learn',()=>{$('learnmsg').textContent=T.learnend;$('calls').firstElementChild.focus()}); $('calls').onclick=e=>{const b=e.target.closest('button');if(b)play({...G.lessons[b.dataset.i],lesson:1})};
  $('opencast').onclick=go('cast',()=>arriba('castp')); $('openset').onclick=go('set',()=>{sync();$('pad').textContent='Ajústala tocando al ritmo';$('vol').focus()}); for(const i of['closelearn','closecast','closeset'])$(i).onclick=()=>leave();
  if(G.panel){$('openextra').onclick=go('extra',()=>{G.panel.open($('extra'));arriba('extrap')});$('closeextra').onclick=()=>leave()}
  $('vol').oninput=e=>{set.vol=+e.target.value;save('vol',set.vol);nivel()}; $('vol').onchange=()=>audio().then(()=>{if(!bus)newBus();osc(ac.currentTime+.02,hz(79),{d:.6,g:.3,wet:1})});
  $('lag').oninput=e=>{set.lag=+e.target.value;save('lag',set.lag);sync()}; $('guide').onchange=e=>{set.guide=e.target.checked;save('guide',set.guide)};
  $('pad').addEventListener('pointerdown',e=>{if(mode==='cal'){e.preventDefault();tap(lagOf(e))}}); $('pad').onclick=()=>{if(mode==='set')calStart()};
  /* si el volumen o la sincronía cambian en otra pestaña, aquí también */
  addEventListener('storage',e=>{for(const k of['vol','lag'])if(e.key===G.id+'.'+k){set[k]=sano[k](load(k,set[k]));nivel();sync()}});
  /* en pantallas chicas la lista es larga: lo que avisa la práctica (carga, resultado) se queda pegado abajo; el consejo no */
  const mira=()=>$('learnmsg').classList.toggle('fija',$('learnmsg').textContent!==T.learnend); new MutationObserver(mira).observe($('learnmsg'),{childList:true,characterData:true,subtree:true});
  addEventListener('resize',size); levels(); size(); show(); document.fonts?.ready.then(measure); requestAnimationFrame(frame);
}
/* práctica: una base sencilla de compases a cierto tempo */
function band(ev,bars,b,root,tri){for(let i=0;i<bars;i++)for(let x=0;x<4;x++){const t=(i*4+x)*b;ev.push({t,f:x%2?kit.snare:kit.kick});for(const q of tri?[0,1/3,2/3]:[0,.5])ev.push({t:t+q*b,f:z=>kit.hat(z,q?.035:.06)});if(x%2===0)ev.push({t,f:z=>kit.bass(z,root+(x?7:0),b*.9)})}}
/* toca un sonido ya hecho, con algo de sala */
function suena(b,t,v,sala){const n=ac.createBufferSource(),a=ac.createGain();n.buffer=b;a.gain.value=v;n.connect(a).connect(bus);if(sala){const w=ac.createGain();w.gain.value=sala;a.connect(w).connect(room)}n.start(t)}
return {start,play,corte,otra,hondo,ritmo,suena,muestra,silaba,audio,newBus,load,save,fetchBank:then=>G.bank.buf?then():(audio(),fetchSong(G.bank,then)),osc,hiss,hz,kit,duck,band,set,heard,calm,get ac(){return ac},get bus(){return bus},get room(){return room},apaga:si=>apagador(ac,bus,noise,si),bajito,get mode(){return mode},get run(){return quien&&run?.sub?.[quien]||run},con,mezcla,juegos,pon(g,x){juegos[g.id]=g;g._=x},
  /* solo para pruebas */ _:{tap,suelta,play,crece,get songA(){return songA},swap(o){const k=[ac,bus,room,noise,songA];ac=o.ac;bus=o.bus;room=o.room;noise=o.noise;songA=o.songA||null;if('songF' in o)songF=o.songF;return ()=>{[ac,bus,room,noise,songA]=k}},get noise(){return noise}}};
})();
