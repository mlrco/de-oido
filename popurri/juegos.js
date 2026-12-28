/* ================ LA NOCHE: lo que comparten los cinco lugares en el popurrí techno ================ */
/* NEO.x es en qué tiempo va la canción; todo lo que prende y apaga sale de ahí, así que late justo con el bombo */
const NEO=(()=>{
  const C={ro:'#ff3fa4',ci:'#2fe6ff',li:'#c8ff3d',na:'#ff8a2b',vi:'#8b5cff',am:'#ffe14d'},TODOS=[C.ro,C.am,C.ci,C.li,C.vi,C.na],K='#0d0720',calm=Core.calm;
  const fr=v=>v-Math.floor(v),ran=(i,n)=>fr(Math.abs(Math.sin(i*12.9898+n*78.233)*43758.5453));
  const N={C,TODOS,x:0,ran,
    /* golpe del bombo: 1 en el tiempo y se apaga. Con menos movimiento se queda quieto a media luz */
    get p(){return calm?.4:Math.max(0,1-fr(N.x)*1.7)**1.7},
    /* ecualizador: a qué altura va la barra i, de 0 a 1 */
    eq(i){if(calm)return .25+.5*ran(i,1);const u=N.x*2,n=Math.floor(u),f=u-n,a=ran(i,n),b=ran(i,n+1);return Math.min(1,(a+(b-a)*f*f*(3-2*f))*.72+N.p*.28)},
    /* ¿le toca prender? alterna cada n tiempos */
    toca(i,n=1,m=2){return ((i+(calm?0:Math.floor(N.x/n)))%m+m)%m===0},
    l(g,c,w,fn){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()},
    f(g,c,fn){g.fillStyle=c;g.beginPath();fn();g.fill()},
    /* tubo de neón: halo, color y centro blanco */
    tubo(g,c,w,fn,a=1){const z=g.globalAlpha;g.globalAlpha=z*.13*a;N.l(g,c,w*4.4,fn);g.globalAlpha=z*.24*a;N.l(g,c,w*2.4,fn);g.globalAlpha=z*(.35+.65*a);N.l(g,c,w,fn);g.globalAlpha=z*.8*a;N.l(g,'#fff',w*.34,fn);g.globalAlpha=z},
    letras(g,t,x,y,font,c,a=1){g.font=font;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const z=g.globalAlpha;g.strokeStyle=c;g.globalAlpha=z*.2*a;g.lineWidth=13;g.strokeText(t,x,y);g.globalAlpha=z*.34*a;g.lineWidth=7;g.strokeText(t,x,y);g.globalAlpha=z*(.45+.55*a);g.fillStyle=c;g.fillText(t,x,y);g.globalAlpha=z*.5*a;g.fillStyle='#fff';g.fillText(t,x,y);g.globalAlpha=z},
    cielo(g,W,H,a){const k=g.createLinearGradient(0,0,0,H);a.forEach((c,i)=>k.addColorStop(i/(a.length-1),c));g.fillStyle=k;g.fillRect(0,0,W,H*1.6)},
    /* rayo de luz: angosto donde nace y ancho al final */
    rayo(g,x,y,ang,L,w,c,a=.3){g.save();g.translate(x,y);g.rotate(ang);const k=g.createLinearGradient(0,0,L,0);k.addColorStop(0,c);k.addColorStop(1,c+'00');g.globalAlpha=a;g.fillStyle=k;g.beginPath();g.moveTo(0,-1.5);g.lineTo(L,-w);g.lineTo(L,w);g.lineTo(0,1.5);g.fill();g.restore()},
    /* abanico de rayos que va y viene cada dos compases */
    abanico(g,x,y,n,c0,abre=1.1,L=520,dir=-Math.PI/2,a=.26){const s=calm?.4:Math.sin(N.x*Math.PI/4);for(let i=0;i<n;i++){const u=n>1?i/(n-1)-.5:0;N.rayo(g,x,y,dir+u*abre*(.55+.45*Math.abs(s))+s*.32,L,10,TODOS[(c0+i)%6],a*(.55+.45*N.p))}},
    /* bola de espejos */
    bola(g,x,y,r,cuelga=0){if(cuelga)N.l(g,'#6a5a9a',2.4,()=>{g.moveTo(x,y-r);g.lineTo(x,y-r-cuelga)});g.save();g.translate(x,y);N.f(g,'#4a4482',()=>g.arc(0,0,r,0,7));g.beginPath();g.arc(0,0,r,0,7);g.clip();const gi=calm?0:N.x*.25;
      for(let j=-3;j<=3;j++){const yy=j*r/3.5,R=Math.sqrt(Math.max(0,r*r-yy*yy));for(let i=0;i<9;i++){const a=((i+fr(gi))/9)*Math.PI-Math.PI/2,x0=Math.sin(a)*R,w=Math.cos(a)*R*.32,b=ran(i-Math.floor(gi)+40,j+5),lit=b>.72;g.fillStyle=lit?TODOS[(i-Math.floor(gi)+j+120)%6]:b>.4?'#a9a4dc':'#7a74b4';g.globalAlpha=lit?.9:.65;g.fillRect(x0-w/2,yy-r/7.6,w*.86,r/3.9)}}
      g.globalAlpha=1;g.restore();N.l(g,K,Math.max(3,r*.13),()=>g.arc(x,y,r,0,7));const d=r*.55*(.6+.4*N.p);N.f(g,'#fff',()=>{const X=x-r*.4,Y=y-r*.42;g.moveTo(X,Y-d);g.quadraticCurveTo(X,Y,X+d,Y);g.quadraticCurveTo(X,Y,X,Y+d);g.quadraticCurveTo(X,Y,X-d,Y);g.quadraticCurveTo(X,Y,X,Y-d)})},
    /* una torre de bocinas con el pie en (x,y) */
    bocina(g,x,y,w,n,c){const h=w*1.02;for(let i=0;i<n;i++){const Y=y-(i+1)*h,k=1+N.p*.09*(i%2?.6:1);g.fillStyle='#191033';g.strokeStyle=K;g.lineWidth=4.5;g.beginPath();g.roundRect(x-w/2,Y,w,h,5);g.fill();g.stroke();N.f(g,'#2c1f55',()=>g.arc(x,Y+h*.52,w*.39,0,7));N.f(g,'#120a28',()=>g.arc(x,Y+h*.52,w*.32*k,0,7));N.f(g,c,()=>g.arc(x,Y+h*.52,w*.12*k,0,7));g.globalAlpha=.35+.5*N.p;N.l(g,c,2.6,()=>g.arc(x,Y+h*.52,w*.4,0,7));g.globalAlpha=1}},
    /* pista de baile: cuadros en perspectiva que se turnan */
    pista(g,hw,y0,H,cols,a=.75){const F=[0,.2,.46,.8,1.25,1.8],an=i=>74*(1+F[i]*1.05),yy=i=>y0+F[i]*92;for(let r=0;r<F.length-1;r++){if(yy(r)>H)break;const n=Math.ceil((hw+20)/an(r))+1;for(let i=-n;i<n;i++){const q=((i+r*3+(calm?0:Math.floor(N.x)))%4+4)%4,on=q===0,k=on?a*(.45+.55*N.p):q===2?a*.22:0;if(!k)continue;g.globalAlpha=k;N.f(g,cols[((i*3+r)%cols.length+cols.length)%cols.length],()=>{const A=an(r),B=an(r+1),m=2.4;g.moveTo(i*A+m,yy(r)+m);g.lineTo((i+1)*A-m,yy(r)+m);g.lineTo((i+1)*B-m,yy(r+1)-m);g.lineTo(i*B+m,yy(r+1)-m)})}}g.globalAlpha=1},
    /* público de espaldas, con barritas de luz */
    publico(g,hw,y,c,alto=1,paso=58){const n=Math.ceil(hw/paso)+1;for(let i=-n;i<=n;i++){const x=i*paso+(ran(i,3)-.5)*20,b=calm?0:Math.max(0,Math.sin((N.x+((i%2+2)%2)*.5)*Math.PI*2))*7,k=alto*(.86+ran(i,7)*.3);
      if(((i%3)+3)%3===1){const a=(calm?0:Math.sin(N.x*Math.PI+i)*.35)+(i%2?.2:-.2);g.save();g.translate(x+20*k,y-46*k-b);g.rotate(a);N.l(g,c,8*k,()=>{g.moveTo(-8*k,30*k);g.lineTo(0,2)});N.tubo(g,TODOS[((i%6)+6)%6],4.4,()=>{g.moveTo(0,0);g.lineTo(2,-26*k)});g.restore()}
      N.f(g,c,()=>{g.ellipse(x,y-34*k-b,17*k,17*k,0,0,7);g.moveTo(x+30*k,y+20);g.ellipse(x,y+8-b,30*k,32*k,0,0,7);if(i%2){g.moveTo(x-16*k,y-38*k-b);g.lineTo(x-14*k,y-62*k-b);g.lineTo(x-2*k,y-46*k-b);g.moveTo(x+16*k,y-38*k-b);g.lineTo(x+14*k,y-62*k-b);g.lineTo(x+2*k,y-46*k-b)}})}},
    /* audífonos: quien los trae en verde limón eres tú */
    audif(g,x,y,r,c=C.li,INK=K,cu=1){const arco=()=>g.arc(x,y,r,Math.PI*1.02,-Math.PI*.02);N.l(g,INK,r*.32,arco);N.l(g,c,r*.13,arco);for(const e of[-1,1]){g.fillStyle=c;g.strokeStyle=INK;g.lineWidth=r*.12;g.beginPath();g.ellipse(x+e*r,y+r*.12,r*.2*cu,r*.33*cu,0,0,7);g.fill();g.stroke()}}
  };return N})();

/* ================ g1 ================ */
{
/* bpm y acordes por compás, y los lanzamientos de cada parte. Ocho casillas por compás (medios tiempos):
   l limón, h huevo, e elote, s sandía, p palomitas, c chile. */
const DATA={"dos": {"size": 0, "voces": 0}, "hora": {"size": 0, "voces": 0}, "apagon": {"size": 0, "voces": 0}, "turno": {"size": 0, "voces": 0}, "quincena": {"size": 0, "voces": 0}, "tianguis": {"size": 0, "voces": 0}};
const {osc,hiss,hz,kit,duck,band,calm}=Core;
/* cada cosa: cuántas casillas tarda en caer, altura del arco, color */
const IT={
 l:{n:'Limón',d:[2],h:95,c:'#7fc241',s:'un tiempo'},h:{n:'Huevo',d:[3],h:150,c:'#fff6e2',s:'un tiempo y medio'},e:{n:'Elote',d:[4],h:215,c:'#ffcf3f',s:'dos tiempos'},
 s:{n:'Sandía',d:[6],h:430,c:'#2f8a57',s:'tres tiempos'},p:{n:'Palomitas',d:[4,4+2/3,4+4/3],h:185,c:'#fff1c9',s:'tres seguidas'},c:{n:'Chile',d:[4],h:215,c:'#ff5a2b',s:'no se toca'}};
const S={
  /* lanzamientos: el sonido dice qué viene y cuánto tarda */
  l(t){for(const q of[0,.055]){osc(t+q,1500,{to:2700,sl:.035,d:.1,g:.62,w:'triangle'});osc(t+q,3000,{to:5400,sl:.035,d:.07,g:.24});hiss(t+q,.02,.5,'bandpass',4200,1.5)}},
  h(t){for(const q of[0,.13]){osc(t+q,520,{to:930,sl:.035,to2:430,d:.12,g:.55,w:'sawtooth',a:.005});osc(t+q,1040,{to:1750,sl:.035,d:.09,g:.34});hiss(t+q,.03,.3,'bandpass',3200,2)}},
  e(t){osc(t,620,{to:1500,sl:.16,to2:820,d:.34,g:.5,a:.012,wet:1});osc(t,1240,{to:3000,sl:.16,to2:1640,d:.34,g:.05,a:.02})},
  s(t,b){osc(t,150,{to:58,sl:.14,d:.42,g:.75});hiss(t,.12,.4,'lowpass',500);osc(t+.08,1250,{to:330,d:b*3-.14,g:.085,a:.08,flat:1});osc(t+.08,1262,{to:333,d:b*3-.14,g:.05,a:.08,flat:1})},
  p(t,b){for(const q of[0,1/3,2/3]){osc(t+q*b,420,{to:1700,sl:.03,d:.065,g:.85});hiss(t+q*b,.035,.95,'bandpass',3000,1.4)}},
  c(t){for(let q=0;q<9;q++)hiss(t+q*.045,.03,.6-.03*q,'bandpass',6200,2.5);hiss(t+.05,.6,.16,'highpass',3500);osc(t,95,{to:70,d:.4,g:.2,w:'sawtooth',flat:1})},
  /* atrapadas */
  got(t,k,m,v){const f=hz(m);if(k==='s'){osc(t,f/4,{to:f/8,sl:.1,d:.3,g:v*1.5});osc(t,f/2,{d:.5,g:v,wet:1,w:'triangle'})}
    else if(k==='e')[[1,1,.4],[3.9,.3,.09],[.5,.4,.3]].forEach(([r,g,d])=>osc(t,f*r,{g:v*g,d,wet:1}));
    else if(k==='h')osc(t,f/2,{to:f/2.02,d:.35,g:v*1.2,a:.012,wet:1}),osc(t,f*1.5,{d:.08,g:v*.25});
    else if(k==='p')osc(t,f,{d:.16,g:v,w:'triangle',wet:1}),hiss(t,.02,v*.5,'highpass',4000);
    else [[1,1,.7],[2.01,.3,.3],[4.1,.12,.1]].forEach(([r,g,d])=>osc(t,f*r,{g:v*g,d,wet:1}))},
  splat(t){hiss(t,.18,.35,'bandpass',800,.8);osc(t,220,{to:80,d:.16,g:.2})}, air:t=>hiss(t,.09,.12,'bandpass',1500,1,3200),
  burn(t){hiss(t,.5,.3,'highpass',2500);osc(t,900,{to:1500,sl:.1,to2:300,d:.6,g:.2,w:'square'})}, ladra(t){for(const q of[0,.14])osc(t+q,330,{to:520,sl:.03,to2:240,d:.09,g:.22,w:'sawtooth'})}
};

/* ---------- partida ---------- */
/* turno sin fin: lanzamientos al azar que siempre se pueden atrapar con un solo botón */
function azar(){
  const good=new Set(),bad=new Set(),key=x=>Math.round(x*3);
  const libre=(x)=>{for(const g of good)if(Math.abs(g/3-x)>.1&&Math.abs(g/3-x)<.95)return false;for(const b of bad)if(Math.abs(b/3-x)<.95)return false;return true};
  return i=>{let t='';const nivel=(i-2)/8|0,pool=i<2?'':['l','le','leel','lehs','lehsc','lehscp'][Math.min(5,nivel)],dens=.34+Math.min(.42,nivel*.035);
    for(const q of[good,bad])for(const g of q)if(g<(i-3)*24)q.delete(g);
    for(let k=0;k<8;k++){let c='.';if(pool&&(k%2===0||(nivel>5&&Math.random()<.12))&&Math.random()<dens*(k%4?1:1.35)){c=pool[Math.random()*pool.length|0];
        const at=IT[c].d.map(d=>i*8+k+d); if(c==='c'?[...good].some(g=>Math.abs(g/3-at[0])<.95):!at.every(libre))c='.';else at.forEach(x=>(c==='c'?bad:good).add(key(x)))}
      t+=c} return t};
}
function build(L){
  const ev=[],notes=[],bars=[],vuelo=[],tiros=[],T=[],D=L.data,sinfin=!!L.endless; let toks=[],bpm=[],lad='',parts=[],t=0;
  if(L.lesson){toks=L.map;bpm=toks.map(()=>108);lad=parts=null;band(ev,toks.length,60/108,43)}
  else if(!sinfin){bpm=D.bpm;lad=D.lad;toks=D.parts.flatMap(p=>p[1]);parts=D.parts.flatMap(p=>p[1].map((_,k)=>({n:p[0],sc:p[2],k})))}
  const at=x=>{const i=Math.min(bpm.length-1,Math.floor(x/8));return T[i]+(x-i*8)*30/bpm[i]};
  const pitch=(x,j)=>{const i=Math.min(bpm.length-1,Math.floor(x/8));return lad?+lad.substr(i*10+j*2,2):[74,79,83,86,91][j]};
  const pon=(tk,i)=>{const b=60/bpm[i];bars.push({t:T[i],b,...(parts?.[i]||{})});
    [...tk].forEach((c,k)=>{if(c==='.')return;const x=i*8+k,t0=at(x),I=IT[c],auto=L.lesson&&i<4;
      ev.push({t:t0,f:z=>{S[c](z,b);duck(z-.03,.34);duck(z+b*.42,.5)}});
      I.d.forEach((d,q)=>{const n={t:at(x+d),t0:c==='p'?t0+q*b/3:t0,k:c,group:I.n,no:c==='c',s:0,m:pitch(x+d,{l:3,h:2,e:1,s:0,p:2+q}[c]??2),auto};notes.push(n);vuelo.push(n)});
      tiros.push({t:t0,k:c})})};
  const r={notes,ev,bars,vuelo,tiros,len:0,tail:L.song?1:.3,poda:['bars','vuelo','tiros']};
  if(!sinfin){toks.forEach((_,i)=>{T.push(t);t+=240/bpm[i]});T.push(t);toks.forEach(pon);r.len=t;tiros.sort((a,b)=>a.t-b.t);return r}
  /* sin fin: primero las 14 horas en orden y luego las rápidas, revueltas y en otros tonos. Siempre hay una hora de más ya escrita, porque lo que se lanza al final de una cae en la siguiente */
  const H=[];{let b=0,z=0;for(const p of D.parts){H.push({b,z,n:p[1].length,sc:p[2]});for(const _ of p[1])z+=240/D.bpm[b++]}} H.pop();
  const lanza=azar(),B=H.map((h,i)=>i>8?D.bpm[h.b]:0); let j=0,hecho=0;
  r.mas=()=>{const [p,k]=j<H.length?[j,0]:Core.otra(r,B,166,187),h=H[p],rit=2**(k/12);r.ult=p;
    ev.push({t,justo:1,f:z=>Core.corte(z,L.buf,L.lead+h.z,h.n*240/D.bpm[h.b]/rit,rit)});
    for(let b=0;b<h.n;b++){const i=h.b+b;bpm.push(D.bpm[i]*rit);T.push(t);t+=240/bpm.at(-1);for(let q=0;q<5;q++)lad+=+D.lad.substr(i*10+q*2,2)+k;parts.push({n:j?`Hora ${j}`:'',sc:h.sc,k:b})}
    j++;for(;hecho<T.length-h.n;hecho++)pon(lanza(hecho),hecho);r.len=T[hecho]};
  return r;
}


/* ---------- dibujo ---------- */
const st={fx:[],bw:0,vb:0,sw:0,vs:0,mood:0,until:0,tieso:0,gula:0,perro:0,rain:0,gente:4,cesta:[],salto:0};
const now=()=>performance.now();
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const E=(g,c,x,y,a,b,r=0)=>f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
function cosa(g,k,x,y,r=0,z=1){
  g.save();g.translate(x,y);g.rotate(r);g.scale(z,z);
  if(k==='l'){E(g,'#6bb336',0,0,17,14);f(g,'#6bb336',()=>{g.moveTo(13,-5);g.lineTo(23,0);g.lineTo(13,5)});E(g,'#a9df6d',-5,-4,8,5,-.4);f(g,'#2f8a57',()=>{g.moveTo(-12,-8);g.quadraticCurveTo(-18,-22,-4,-19);g.quadraticCurveTo(-6,-10,-12,-8)})}
  if(k==='h'){E(g,'#fff6e2',0,0,15,19);E(g,'#ecd3a6',4,5,9,12,.3);E(g,'#fff6e2',-1,0,13,17);E(g,'#ffffff',-5,-7,4,6,.4)}
  if(k==='e'){E(g,'#ffcf3f',0,-4,13,30);g.save();g.beginPath();g.ellipse(0,-4,13,30,0,0,7);g.clip();for(let a=-30;a<28;a+=8)for(let b=-10;b<14;b+=8)E(g,'#f2a922',b+(a/8%2?4:0),a,2.4,2.6);g.restore();f(g,'#5fae4c',()=>{g.moveTo(-15,2);g.quadraticCurveTo(-20,30,0,34);g.quadraticCurveTo(20,30,15,2);g.quadraticCurveTo(6,18,0,20);g.quadraticCurveTo(-6,18,-15,2)})}
  if(k==='s'){E(g,'#2f8a57',0,0,43,34);g.save();g.beginPath();g.ellipse(0,0,43,34,0,0,7);g.clip();for(const a of[-30,-12,8,28])l(g,'#1d5f3d',7,()=>{g.moveTo(a,-36);g.quadraticCurveTo(a*1.5+4,0,a,36)});E(g,'#ffffff30',-14,-16,17,8,-.4);g.restore();l(g,'#7a5a34',5,()=>{g.moveTo(0,-33);g.quadraticCurveTo(4,-42,11,-42)})}
  if(k==='p'){for(const [a,b,q] of[[-7,2,9],[7,3,9],[0,-7,10]])E(g,'#fff1c9',a,b,q,q);E(g,'#ffd98a',2,3,5,4)}
  if(k==='c'){const w=Math.sin(now()/60);f(g,'#ffb52e',()=>{g.moveTo(-26,-4);g.quadraticCurveTo(-30,-30+w*4,-10,-34);g.quadraticCurveTo(-8,-48-w*5,8,-36);g.quadraticCurveTo(30,-34+w*3,24,-4)});f(g,'#ff7a1f',()=>{g.moveTo(-18,-4);g.quadraticCurveTo(-18,-24,-2,-26-w*4);g.quadraticCurveTo(18,-22,16,-4)});f(g,'#d9231c',()=>{g.moveTo(-26,-9);g.quadraticCurveTo(0,16,34,2);g.quadraticCurveTo(10,30,-16,12);g.quadraticCurveTo(-28,4,-26,-9)});l(g,'#2f8a57',7,()=>{g.moveTo(-24,-6);g.lineTo(-34,-14)})}
  g.restore();
}
/* Don Bufo: origen en el mostrador; gula infla el buche, tiro mueve el brazo (0 a 1) */
function bufo(g,sec,o={}){
  const u=o.gula||0,br=Math.sin(sec*2.4)*2;
  E(g,'#5b7d34',0,-52,64,66+br);E(g,'#76a043',-4,-58,59,62+br);E(g,'#cfe08f',-2,-26,42,34);
  f(g,'#fff3d9',()=>{g.moveTo(-42,2);g.lineTo(-35,-46);g.lineTo(33,-46);g.lineTo(42,2)});l(g,'#e2402f',5,()=>{g.moveTo(-34,-40);g.lineTo(32,-40)});
  for(const [a,b,q] of[[-46,-70,5],[-52,-52,4],[44,-64,5],[-30,-108,4]])E(g,'#5b7d34',a,b,q,q);
  E(g,o.color||'#f7a14b',0,-66,30+u*22,14+u*30);E(g,'#ffffff40',-10,-74-u*10,10+u*8,4+u*7,-.4);
  l(g,'#34183f',5,()=>{g.moveTo(-34,-86);g.quadraticCurveTo(0,-72-u*4,34,-86)});
  for(const e of[-1,1]){E(g,'#76a043',e*27,-114,19,19);E(g,'#fff',e*27,-115,13,13);const m=u>.5?0:Math.sin(sec*.7)*3;f(g,'#34183f',()=>g.ellipse(e*27+4+m*.4,-115,8,u>.5?2.5:6,0,0,7))}
  g.fillStyle='#34183f';for(const e of[-1,1]){g.beginPath();g.moveTo(0,-92);g.quadraticCurveTo(e*20,-104,e*36,-88);g.quadraticCurveTo(e*18,-86,0,-92);g.fill()}
  E(g,'#fff3d9',0,-150,34,15);for(const a of[-22,0,22])E(g,'#fff3d9',a,-164,17,16);f(g,'#2fe6ff',()=>g.rect(-29,-147,58,9));NEO.audif(g,0,-104,52,NEO.C.na,'#34183f');
  const a=o.tiro||0;g.save();g.translate(50,-48);g.rotate(-.2-a*2.1);l(g,'#5b7d34',20,()=>{g.moveTo(0,0);g.lineTo(38,8)});E(g,'#76a043',44,9,13,11);g.restore();
}
/* Tula: origen en el tubo del que cuelga. o: vaivén, estira, ánimo (1 feliz, -1 susto), tiesa */
function tula(g,sec,o={}){
  const sw=o.sw||0,b=o.bw||0,m=o.mood||0,X=o.tieso;
  g.save();g.rotate(sw);
  l(g,'#e58fa0',11,()=>{g.moveTo(-3,86);g.bezierCurveTo(34,52,16,20,0,-2);g.bezierCurveTo(-14,-14,-22,2,-8,8)});l(g,'#f4b3bd',4,()=>{g.moveTo(0,84);g.bezierCurveTo(33,52,14,22,2,2)});
  g.translate(0,84);g.scale(1-b*.08,1+b*.14);
  E(g,'#6c6488',0,38,39,54);E(g,'#8b83a8',-5,36,33,50);E(g,'#d9d2e6',-4,40,20,34);
  for(const e of[-1,1]){l(g,'#6c6488',15,()=>{g.moveTo(e*22,2);g.lineTo(e*28,-16)});E(g,'#e58fa0',e*29,-20,9,7)}
  f(g,'#a8e0c8',()=>{g.moveTo(-28,22);g.lineTo(26,22);g.lineTo(30,66);g.quadraticCurveTo(0,80,-32,66)});f(g,'#7cc7aa',()=>g.rect(-10,44,20,16));
  // brazos y canasta
  g.save();g.translate(0,104);
  for(const e of[-1,1])l(g,'#6c6488',14,()=>{g.moveTo(e*26,-34);g.quadraticCurveTo(e*62,X?6:-8,e*(X?38:44),X?58:42)});
  // cabeza de cabeza
  for(const e of[-1,1]){E(g,'#3b2b4d',e*31,18,16,19,e*.3);E(g,'#e58fa0',e*31,20,8,11,e*.3)}
  f(g,'#fbf3ea',()=>{g.moveTo(-34,-2);g.bezierCurveTo(-44,-40,44,-40,34,-2);g.bezierCurveTo(30,16,12,20,0,14);g.bezierCurveTo(-12,20,-30,16,-34,-2)});
  f(g,'#fbf3ea',()=>{g.moveTo(-16,-18);g.quadraticCurveTo(0,-62,16,-18)});E(g,'#e8707f',0,-45,7,6);
  for(const e of[-1,1]){f(g,'#6c6488',()=>g.ellipse(e*16,-7,11,14,e*.25,0,7));
    if(X)l(g,'#fff',4,()=>{g.moveTo(e*16-5,-12);g.lineTo(e*16+5,-2);g.moveTo(e*16+5,-12);g.lineTo(e*16-5,-2)});
    else if(m>0)l(g,'#fff',4,()=>g.arc(e*16,-10,6,.2,Math.PI-.2));
    else{E(g,'#fff',e*16,-7,7,m<0?9:7.5);E(g,'#34183f',e*16+(o.mira||0)*2,-5,m<0?2.5:4.5,m<0?2.5:5)}}
  if(X)f(g,'#e8707f',()=>g.ellipse(7,-46,6,14,.5,0,7));else l(g,'#34183f',3.5,()=>{m<0?g.ellipse(0,-32,4,5,0,0,7):g.arc(0,-34,8,Math.PI+.3,-.3)});
  g.save();g.scale(1,-1);NEO.audif(g,0,2,41,NEO.C.li,'#34183f');g.restore();for(const e of[-1,1])l(g,e>0?'#2fe6ff':'#ffe14d',6,()=>{g.moveTo(e*50-5,8);g.lineTo(e*50+6,5)});
  for(const e of[-1,1])for(const q of[-3,4])l(g,'#34183f66',1.6,()=>{g.moveTo(e*9,-40+q);g.lineTo(e*30,-46+q*2)});
  g.restore();
  // canasta: la boca queda en y=136 desde el cuerpo
  g.save();g.translate(X?0:0,X?170:146);if(X)g.rotate(.5);
  (o.cesta||[]).forEach((k,i,a)=>cosa(g,k,(i-(a.length-1)/2)*20,-8,i,.62));
  f(g,'#b8752f',()=>{g.moveTo(-54,-6);g.lineTo(54,-6);g.quadraticCurveTo(46,38,20,40);g.lineTo(-20,40);g.quadraticCurveTo(-46,38,-54,-6)});
  g.save();g.beginPath();g.moveTo(-54,-6);g.lineTo(54,-6);g.quadraticCurveTo(46,38,20,40);g.lineTo(-20,40);g.quadraticCurveTo(-46,38,-54,-6);g.clip();for(let y=0;y<44;y+=11)for(let x=-60;x<60;x+=22)f(g,'#d99a4e',()=>g.rect(x+(y%22?11:0),y-4,13,6));f(g,'#34183f22',()=>g.rect(20,-6,40,50));g.restore();
  f(g,'#e0a860',()=>g.roundRect(-59,-12,118,12,6));
  for(const e of[-1,1])E(g,'#e58fa0',e*46,-6,10,8);
  g.restore();g.restore();
}
function perro(g,sec,boca){ // Firulais, origen en el suelo
  const b=boca,r=Math.sin(sec*2)*1.5;
  E(g,'#8a4f2b',34,-20,46,24+r);E(g,'#a8653a',30,-24,42,20+r);l(g,'#8a4f2b',9,()=>{g.moveTo(74,-26);g.quadraticCurveTo(94,-34-Math.sin(sec*9)*b*12,90,-50)});
  g.save();g.translate(-14,-26-b*20);g.rotate(-b*.75);f(g,'#a8653a',()=>g.ellipse(0,0,25,21,0,0,7));f(g,'#c98a55',()=>g.ellipse(-20,3-b*5,18,10,-b*.2,0,7));if(b>.1)f(g,'#7a1f2b',()=>g.ellipse(-18,13,15,8*b,.3,0,7));f(g,'#c98a55',()=>g.ellipse(-16,13+b*10,14,6,.2,0,7));
  E(g,'#34183f',-37,-2-b*6,5,4);f(g,'#5e3219',()=>{g.moveTo(8,-16);g.quadraticCurveTo(30,-26,30,8);g.quadraticCurveTo(14,8,8,-16)});f(g,'#34183f',()=>{g.roundRect(-17,-14,15,10,3);g.roundRect(0,-14,13,9,3);g.rect(-4,-12,6,3)});f(g,'#2fe6ff',()=>{g.rect(-14,-12,9,5);g.rect(3,-12,7,4)});g.restore();
}
const CLI=[['#4b2a80',0],['#331a5e',1],['#5a3290',2],['#3b2070',3],['#4b2a80',1],['#331a5e',0],['#5a3290',3],['#3b2070',2]];
function cliente(g,x,y,z,c,tipo,br){ // siluetas de espaldas: gato, ratón, búho, polilla
  g.save();g.translate(x,y-br);g.scale(z,z);{const e=tipo%2?-1:1;g.save();g.translate(e*44,-6);g.rotate(e*.25+(calm?0:Math.sin(NEO.x*Math.PI+tipo)*.3));l(g,c,15,()=>{g.moveTo(-e*6,34);g.lineTo(0,0)});NEO.tubo(g,NEO.TODOS[(tipo*2+(z>.9?1:0))%6],6,()=>{g.moveTo(0,-4);g.lineTo(0,-42)});g.restore()}f(g,c,()=>g.ellipse(0,40,48,52,0,0,7));f(g,c,()=>g.ellipse(0,-14,32,29,0,0,7));
  if(tipo===0)for(const e of[-1,1])f(g,c,()=>{g.moveTo(e*30,-18);g.lineTo(e*27,-56);g.lineTo(e*6,-38)});
  if(tipo===1)for(const e of[-1,1])f(g,c,()=>g.arc(e*27,-38,17,0,7));
  if(tipo===2)for(const e of[-1,1])f(g,c,()=>{g.moveTo(e*32,-22);g.lineTo(e*34,-50);g.quadraticCurveTo(e*14,-46,e*4,-40)});
  if(tipo===3){for(const e of[-1,1]){l(g,c,4,()=>{g.moveTo(e*8,-38);g.quadraticCurveTo(e*14,-66,e*30,-66)});f(g,c,()=>g.ellipse(e*52,30,30,46,e*-.4,0,7))}}
  g.restore();
}
const VE={cx:0,s:1};
const POS={x0:-104,y0:-205,x1:142,y1:-168};
function lugar(n,t){const I=IT[n.k],u=(t-n.t0)/(n.t-n.t0);return [POS.x0+(POS.x1-POS.x0)*u,POS.y0+(POS.y1-POS.y0)*u-4*I.h*u*(1-u),u]}
function draw(g,V,o){
  const {W,H}=V,r=o.run,t=r?r.now:o.sec%8,sec=o.sec,L=r&&r.L.sky?r.L:G.levels[r?0:o.look]; mover(o);
  const s=VE.s=Math.max(.3,Math.min(1.45,W/490,(V.floor-V.top)/478)),cx=VE.cx=W/2;
  const bar=r?.bars.findLast(b=>b.t<=t),bt=bar&&t>0?Math.max(0,1-((t-bar.t)/bar.b%1)*2.4)**2:Math.max(0,1-(sec*1.8%1)*2.4)**2;
  // la ciudad es un ecualizador y la luna una bola de espejos
  NEO.cielo(g,W,V.floor,['#12052a','#3d0f55','#8f1f6c']);
  g.save();g.translate(cx,V.floor);g.scale(s,s);const hw=W/2/s+4,mx=-hw+Math.min(110,hw*.32);
  for(const e of[-1,1])NEO.abanico(g,e*(hw*.72),-215,4,e>0?0:3,1.1,600,-Math.PI/2-e*.2,.6);
  NEO.bola(g,mx,-430,40);
  for(let q=0;q<2;q++){const an=q?92:78;for(let x=-10;x<11;x++){const X=x*an;if(X>hw+6||X+an<-hw-6)continue;const a=Math.abs(Math.sin(x*12.9+q*4)*43758)%1,h=(q?150:230)+a*(q?90:130);f(g,q?'#260a41':'#3a1259',()=>g.rect(X-1,-h,an*.82+1,h));
      const n=Math.floor((h-34)/24),on=Math.round(NEO.eq(x*3+q*7)*n);for(let k=0;k<n;k++){if(k>=on&&q)continue;g.globalAlpha=k<on?(q?.95:.5):.12;f(g,k>n*.72?'#ff3fa4':k>n*.42?'#ff8a2b':'#ffe14d',()=>{g.rect(X+an*.14,-30-k*24-14,an*.2,13);g.rect(X+an*.46,-30-k*24-14,an*.2,13)})}g.globalAlpha=1}}
  f(g,'#1b0a33',()=>g.rect(-hw,-26,hw*2,H/s));f(g,'#3a1560',()=>g.rect(-hw,-26,hw*2,6));
  // puesto: luz negra adentro, repisa con botellas que brillan
  const luz=V.dark<.5;f(g,'#2d0e52',()=>g.rect(-222,-392,444,300));g.globalAlpha=.16+.3*NEO.p;f(g,'#ff3fa4',()=>{g.moveTo(-60,-392);g.lineTo(60,-392);g.lineTo(190,-92);g.lineTo(-190,-92)});g.globalAlpha=1;
  for(let q=0;q<11;q++){const h=18+NEO.eq(q+20)*92;g.globalAlpha=.3;f(g,NEO.TODOS[q%6],()=>g.rect(-34+q*23,-150-h,16,h));g.globalAlpha=1}
  f(g,'#7a4dff',()=>g.rect(-222,-318,150,7));for(const [x,c,h] of[[-210,'#ff3fa4',34],[-186,'#2fe6ff',42],[-160,'#ffe14d',30],[-134,'#8b5cff',40],[-108,'#c8ff3d',32]]){f(g,c,()=>g.roundRect(x,-318-h,18,h,4));f(g,'#ffffffb0',()=>g.rect(x+4,-318-h*.8,4,h*.55))}
  // comal y vapor
  f(g,'#34183f',()=>g.ellipse(14,-126,52,11,0,0,7));f(g,'#574067',()=>g.ellipse(14,-129,46,8,0,0,7));for(let q=0;q<4;q++){const u=(sec*.45+q/4)%1;E(g,`rgba(255,255,255,${.34*(1-u)*Math.min(1,u*5)})`,14+Math.sin(u*7+q*2)*16+(q-1.5)*14,-140-u*130,9+u*18,8+u*15)}
  // Don Bufo
  const px=r?r.tiros.findLast(q=>q.t<=t):null,dd=px?t-px.t:9,pr=r?r.tiros.find(q=>q.t>t):null,ap=pr?Math.max(0,1-(pr.t-t)/.28):0;
  g.save();g.translate(-142,-112);bufo(g,sec,{gula:Math.max(NEO.p*.16,ap*.7,dd<.3?1-dd/.3:0),tiro:dd<.26?Math.sin(Math.min(1,dd/.13)*1.57)*(1-Math.max(0,(dd-.13)/.13)):-ap*.35,color:px&&dd<.4?IT[px.k].c:pr&&ap>0?IT[pr.k].c:undefined});g.restore();
  f(g,'#28104c',()=>g.rect(-240,-120,480,120));f(g,'#ff3fa4',()=>g.roundRect(-250,-134,500,18,8));g.globalAlpha=.3+.5*NEO.p;f(g,'#ff3fa4',()=>g.rect(-240,-117,480,7));g.globalAlpha=1;
  for(let x=-228;x<220;x+=38)for(let y=0;y<2;y++){const k=Math.round((x+228)/38),on=NEO.toca(k+y);f(g,on?NEO.TODOS[(k+y)%6]:'#3a1768',()=>g.rect(x+1.5,-28+y*14+1,35,12))}
  f(g,'#14062b',()=>g.roundRect(-158,-103,316,62,16));NEO.tubo(g,'#2fe6ff',4,()=>g.roundRect(-152,-98,304,52,13),.7);NEO.letras(g,'Antojitos La Luna',0,-71,'900 31px "Sansita Swashed",Georgia,serif','#ff3fa4',.55+.45*NEO.p);
  // toldo
  for(const x of[-236,226])f(g,'#4a2a7a',()=>g.rect(x,-410,10,300));
  for(let q=0;q<10;q++){const x=-260+q*52,c=q%2?'#f4e6ff':'#ff3fa4';f(g,c,()=>{g.moveTo(x+(5-q)*5,-462);g.lineTo(x+52+(4-q)*5,-462);g.lineTo(x+52,-404);g.lineTo(x,-404)});f(g,q%2?'#c9aef0':'#c4207a',()=>{g.moveTo(x,-405);g.lineTo(x+52,-405);g.arc(x+26,-405,26,0,Math.PI)})}
  // tubo y Tula
  f(g,'#9a93b5',()=>g.roundRect(82,-386,122,9,4));
  g.save();g.translate(POS.x1,-384);const nx=r?r.notes.find(n=>!n.s&&!n.no&&n.t>t-.05):null;
  tula(g,sec,{sw:st.sw+Math.sin(sec*1.7)*.025,bw:st.bw+bt*.12,mood:now()<st.until?st.mood:0,tieso:now()<st.tieso,cesta:st.cesta,mira:-1});g.restore();
  // guía: un aro que se cierra sobre la canasta
  if(r&&Core.set.guide&&V.dark<.5)for(const n of r.notes){if(n.t>t+1.3)break;if(n.s||t<n.t0)continue;const u=(n.t-t);if(u<-.05)continue;l(g,n.no?'#ff5a2b':IT[n.k].c,n.no?3:5,()=>{if(n.no){for(let q=0;q<8;q++){const a=q*.785;g.moveTo(POS.x1+Math.cos(a)*(34+u*95),POS.y1+Math.sin(a)*(34+u*95)*.5);g.lineTo(POS.x1+Math.cos(a+.35)*(34+u*95),POS.y1+Math.sin(a+.35)*(34+u*95)*.5)}}else g.ellipse(POS.x1,POS.y1,34+u*95,(34+u*95)*.5,0,0,7)})}
  // lo que va por el aire
  if(r)for(const n of r.vuelo){if(n.t0>t+.01||n.s===1||n.fin)continue;let [x,y,u]=lugar(n,t);if(u>1){const d=t-n.t;y=POS.y1+d*420+d*d*600;x=POS.x1+d*46;if(n.no&&n.s!==2){y=POS.y1-Math.sin(Math.min(1,d*2.4)*3.14)*70+d*260;x=POS.x1+d*330}if(y>-14){n.fin=1;caer(n,x);continue}if(x>hw+60){n.fin=1;continue}}
    cosa(g,n.k,x,y,(t-n.t0)*(n.k==='s'?2:5)+(n.k==='e'?1:0),n.k==='p'?1.1:1)}
  // focos
  for(let q=0;q<9;q++){const x=-hw+(q+.5)*hw*2/9,y=-486+Math.sin((q+.5)/9*Math.PI)*22,on=luz&&(q/9<=(r?r.life:.8)+.05);if(q)l(g,'#160828',3,()=>{g.moveTo(x-hw*2/9,-486+Math.sin((q-.5)/9*Math.PI)*22);g.quadraticCurveTo(x-hw/9,y+10,x,y)});const co=NEO.TODOS[q%6],pr=on&&NEO.toca(q);if(pr){g.globalAlpha=.3;E(g,co,x,y+12,22+bt*6,22+bt*6);g.globalAlpha=1}E(g,pr?co:'#6b5a94',x,y+12,8,10);if(pr)E(g,'#fff',x,y+11,3.4,4.6)}
  g.save();g.translate(Math.min(hw-60,214),2);perro(g,sec,st.perro);g.restore();
  // la fila de clientes crece con las rachas
  const n=Math.round(st.gente);for(let q=0;q<8;q++){const v=Math.max(0,Math.min(1,st.gente-q)),x=[-20,70,-105,-190,150,-270,240,-345][q];if(v>0&&Math.abs(x)<hw+40)cliente(g,x,64+(1-v)*150+(q%2)*8,.92,CLI[q][0],CLI[q][1],(q%2?bt:1-bt)*7*(calm?0:1)+st.salto*18*(q%3?1:.6))}
  part(g,o.dt);g.restore();
}
function caer(n,x){if(n.no){return} st.perro=1;S.ladra(Core.ac.currentTime);for(let q=0;q<7;q++)st.fx.push({x,y:-20,vx:(Math.random()-.5)*240,vy:-90-Math.random()*150,r:3+Math.random()*4,c:n.k==='s'?'#f0506a':IT[n.k].c,v:.5,m:.5})}
function part(g,dt){for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=dt;if(q.v<=0){st.fx.splice(i,1);continue}if(q.txt){const k=q.v/q.m;g.globalAlpha=Math.min(1,k*2.2);g.font=`900 ${q.z||26}px "Sansita Swashed",Georgia,serif`;g.textAlign='center';g.lineWidth=8;g.lineJoin='round';g.strokeStyle='#34183f';g.strokeText(q.txt,q.x,q.y-(1-k)*40);g.fillStyle=q.c||'#fff3d9';g.fillText(q.txt,q.x,q.y-(1-k)*40);g.globalAlpha=1;continue}q.vy+=820*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;E(g,q.c,q.x,q.y,q.r,q.r)}}
function mover(o){
  const dt=o.dt,r=o.run;st.vb+=(-st.bw*380-st.vb*20)*dt;st.bw+=st.vb*dt;st.vs+=(-st.sw*60-st.vs*4.5)*dt;st.sw+=st.vs*dt;st.perro=Math.max(0,st.perro-dt*2.2);st.salto=Math.max(0,st.salto-dt*3.5);
  const q=r?2+r.life*6:5;st.gente+=(q-st.gente)*Math.min(1,dt*2);
}
const di=(txt,x,y,z,c,v=.7)=>st.fx.push({txt,x,y,z,c,v,m:v});
const G={
  id:'tlacuache',name:'Turno de tlacuache',songVol:.5,night:'22,10,34',floor:.84,
  text:{scene:'Escena: un sapo cocinero lanza comida y una tlacuacha colgada de la cola la atrapa con su canasta',intro:'Son las dos de la mañana y el puesto está lleno. Toca para atrapar lo que lanza Don Bufo, justo cuando cae en la canasta.',
    dark:'Apagón',learn:'Aprende los ingredientes',quit:'Cerrar el puesto',other:'Ver el menú',guide:'Mostrar el aro que se cierra sobre la canasta',
    learnp:'Cada cosa suena distinto y tarda distinto en caer. Elige una: las primeras las atrapa Tula sola y luego te toca a ti.',learnend:'Si dos cosas caen al mismo tiempo, un solo toque atrapa las dos.',
    ranks:['Ni una se cayó','Turno perfecto, casi','Nada que no limpie un trapo','Medio puesto en el piso','El perro cenó como rey'],endless:n=>n===1?'1 atrapada':`${n} atrapadas`,over:'Los clientes se fueron.',count:(a,b)=>`Atrapaste ${a} de ${b}.`,
    help:'Fíjate en el sonido de cada lanzamiento. Puedes practicarlos uno por uno en Aprende los ingredientes.',burnt:n=>`Agarraste ${n===1?'un chile':n+' chiles'} en llamas. Suenan a cascabel: cuando lo oigas, no toques.`},
  levels:[
    {id:'dos',name:'Las dos de la mañana',note:'Limón, elote, sandía y chile',niv:'Fácil',sub:'104 a 110 bpm',song:'dos.mp3',data:DATA.dos,color:'#fff3d9',ink:'#34183f',sky:['#5b3a86','#c06a9a']},
    {id:'hora',name:'Hora pico',note:'Llegan huevos y palomitas',niv:'Media',sub:'126 a 150 bpm',song:'hora.mp3',data:DATA.hora,color:'#f7c04a',ink:'#34183f',sky:['#6a3a78','#f08a6a']},
    {id:'apagon',name:'Se va la luz',note:'Todo junto y a oscuras',niv:'Difícil',sub:'88 a 160 bpm',song:'apagon.mp3',data:DATA.apagon,color:'#4a2a63',ink:'#fff3d9',sky:['#2f2458','#6d4a94']},
    {id:'tianguis',name:'Domingo de tianguis',note:'Unas cosas rebasan a otras',niv:'Muy difícil',sub:'126 a 166 bpm',song:'tianguis.mp3',data:DATA.tianguis,color:'#f08a9b',ink:'#34183f',sky:['#3f6fa8','#ffc48a']},
    {id:'quincena',name:'Viernes de quincena',note:'Nadie se quiere ir',niv:'Imposible',sub:'104 a 192 bpm',song:'quincena.mp3',data:DATA.quincena,color:'#34183f',ink:'#f7c04a',sky:['#7a1f4a','#ff7a4f']},
    {id:'turno',name:'Turno doble',note:'Siempre distinto, desde 100 bpm',sub:'Sin fin',song:'turno.mp3',data:DATA.turno,endless:1,color:'#a8e0c8',ink:'#34183f',sky:['#3f3f86','#8f7ac0']}],
  lessons:[['l','Un tic-tic agudo que sube. Cae un tiempo después',['l...l...','l...l...']],['h','Dos cacareos. Cae un tiempo y medio después, a contratiempo',['h.......','h...h...']],['e','Un silbido que sube y baja. Cae dos tiempos después',['e.......','e...e...']],['s','Un bombazo y una caída larga. Cae tres tiempos después',['s.......','s.......']],['p','Tres tronidos. Dos tiempos después caen con el mismo ritmo',['p.......','p.......']],['c','Suena a cascabel. ¡No lo toques!',['c...l...','c.......']]].map(([k,d,m])=>({name:IT[k].n,desc:d,map:['........',m[0],m[0],m[1],m[0],m[1],m[1],m[0],m[1],'........']})),
  cast:[{name:'Tula',desc:'Tlacuacha y mesera del turno de noche. Atrapa todo colgada de la cola. Si se asusta, se hace la muerta.',draw(g,t){g.scale(.56,.56);g.translate(0,-262);f(g,'#9a93b5',()=>g.roundRect(-70,-4,140,9,4));const q=t%6;tula(g,t,{sw:Math.sin(t*1.7)*.05,mood:q<2.5?1:0,tieso:q>4.6,cesta:q>4.6?[]:['l','e','h']})}},
    {name:'Don Bufo',desc:'Sapo, cocinero y dueño del puesto. Infla el buche del color de lo que va a lanzar.',draw(g,t){g.scale(.8,.8);const q=t%1.6,k='lehspc'[Math.floor(t/1.6)%6];bufo(g,t,{gula:q<.5?q*2:Math.max(0,1-(q-.5)*4),tiro:q>.5&&q<.8?Math.sin((q-.5)/.3*3.14):0,color:IT[k].c})}},
    {name:'Firulais',desc:'Vive bajo el puesto. Todo lo que se cae al piso es suyo.',draw(g,t){g.scale(1.05,1.05);g.translate(-22,0);perro(g,t,Math.max(0,Math.sin(t*2.2)))}}],
  build,draw,shade:r=>{const b=r.bars.findLast(b=>b.t<=r.now);return b?.sc==='oscuro'?1:b?.sc==='vela'?.62:0},
  reset(){st.cesta=[];st.fx.length=0;st.tieso=0;st.until=0},
  onTap(){st.vb=9},
  onHit(all,q,why){const t=Core.ac.currentTime;all.forEach((n,i)=>S.got(t+i*.012,n.k,n.m,(q===2?.34:.24)*(all.length>1?.8:1)));st.mood=1;st.until=now()+320;st.vs+=.5*(Math.random()<.5?-1:1);st.salto=all.length>1?1:.35;
    for(const n of all){st.cesta.push(n.k==='p'?'p':n.k);if(st.cesta.length>4)st.cesta.shift()}
    if(all.length>1)di(all.length>2?'¡Triple!':'¡Doble!',POS.x1,-300,all.length>2?46:36,'#f7c04a',.9);else if(why)di(why,POS.x1,-262,22);
    for(let i=0;i<(q===2?8:4)*all.length;i++)st.fx.push({x:POS.x1+(Math.random()-.5)*60,y:POS.y1-8,vx:(Math.random()-.5)*260,vy:-130-Math.random()*190,r:2.5+Math.random()*3.5,c:IT[all[i%all.length].k].c,v:.5,m:.5})},
  onMiss(n,why){S.splat(Core.ac.currentTime);st.mood=-1;st.until=now()+420;if(why)di(why,POS.x1,-262,24,'#ffb9a8')},
  onStray(){S.air(Core.ac.currentTime)},
  onBurn(n){n.fin=1;S.burn(Core.ac.currentTime);st.tieso=now()+1100;st.cesta=[];st.vs=1.4;di('¡Me morí!',POS.x1-20,-300,34,'#ff8a5a',1);for(let i=0;i<14;i++)st.fx.push({x:POS.x1,y:POS.y1,vx:(Math.random()-.5)*380,vy:-160-Math.random()*240,r:3+Math.random()*4,c:i%2?'#ff7a1f':'#ffcf3f',v:.6,m:.6})},
  onDone(r){st.tieso=0},
  tick(o){mover(o);for(const n of o.run.vuelo)if(!n.fin&&n.s!==1&&o.now>n.t+.35){n.fin=1;if(!n.no)caer(n,POS.x1)}},
  eyes(g,V,o){const s=VE.s||1;g.save();g.translate(VE.cx||V.W/2,V.floor);g.scale(s,s);const x=o.still?0:POS.x1,y=o.still?-240:-188+Math.sin(o.sec*1.7)*2,m=now()<st.until?st.mood:0,X=now()<st.tieso;
    for(const e of[-1,1]){if(X)l(g,'#fff',4,()=>{g.moveTo(x+e*16-5,y-6);g.lineTo(x+e*16+5,y+4);g.moveTo(x+e*16+5,y-6);g.lineTo(x+e*16-5,y+4)});else if(m>0)l(g,'#fff',4,()=>g.arc(x+e*16,y-3,6,.2,Math.PI-.2));else{E(g,'#fff',x+e*16,y,7,m<0?9:7.5);E(g,'#160a22',x+e*16,y+1,m<0?2.5:4.5,m<0?2.5:5)}}
    if(o.still)part(g,o.dt);g.restore()},
  over(g,V,o){const r=o.run;if(!r||o.pit&&o.now>4||!['play','pause'].includes(o.mode))return;const i=r.bars.findLastIndex(b=>b.t<=o.now),b=r.bars[Math.max(0,i)];
    const txt=r.L.lesson?(i<4?'Mira y escucha':i<5?'¡Te toca!':r.L.name):o.pit?'Solo escucha':b.k<2&&b.n?b.n:'';if(!txt)return;
    const z=Math.min(36,V.W*.075);g.font=`900 ${z}px "Sansita Swashed",Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.lineJoin='round';g.strokeStyle='#34183f';g.strokeText(txt,V.W/2,V.top+z*.8);g.fillStyle='#fff3d9';g.fillText(txt,V.W/2,V.top+z*.8)}
};
Core.pon(G,{S});
}
/* ================ g11 ================ */
{
/* Cada horneada trae mv, una letra por jugada: N normal, D doble, E espera, F espera larga, R rápido, V vuela, T triplete.
   En una jugada normal el gorila pega en el tiempo 1 y tú volteas en el 2. bpm lleva la velocidad de cada compás, porque la música sí acelera. */
const DATA={"harina": {"size": 0, "voces": 0}, "horneada": {"size": 0, "voces": 0}, "pico": {"size": 0, "voces": 0}, "urgente": {"size": 0, "voces": 0}, "bodas": {"size": 0, "voces": 0}, "madre": {"size": 0, "voces": 0}}, BANCO={"m":{"pum":[0.2045,0.432,0,0.0],"pum2":[0.6865,0.312,0,0.0],"plas0":[1.0485,0.212,0,0.0],"plas1":[1.3105,0.212,0,0.0],"plas2":[1.5725,0.212,0,0.0],"nota":[1.8345,0.712,76,0.0],"chop":[2.5965,0.432,0,0.0],"plop":[3.0785,0.172,0,0.0],"din":[3.3005,1.312,0,0.0],"a":[4.6625,0.368,60,0.0],"la2":[5.0805,0.384,60,0.054],"ma":[5.5145,0.404,60,0.054],"sa":[5.9685,0.751,60,0.054],"da":[6.7695,0.378,60,0.024],"le":[7.1975,0.637,60,0.054],"do":[7.8845,0.326,60,0.027],"ble":[8.2605,0.584,60,0.089],"ra2":[8.8945,0.53,60,0.132],"pi":[9.4745,0.4,60,0.034],"do2":[9.9245,0.511,60,0.054]}};
const {osc,hiss,kit,calm}=Core;
const DUR={N:1,D:1,E:2,F:3,R:2,V:2,T:2}, GRUPO={N:'Normales',D:'¡Doble!',E:'¡Espera!',F:'¡Espera!',R:'¡Rápido!',V:'¡Vuela!',T:'¡Triplete!'};
let plas=0;
const S={
  /* el mazo es el bombo de la banda y tu manazo es la tarola */
  pum(t,k){Core.muestra(t,k===2?'PUM':k?'pum2':'pum',0,k===2?.8:k?.6:.66)},
  volteo(t,m,v){Core.muestra(t,'plas'+(plas=(plas+1)%3),0,v);Core.muestra(t,'nota',m,v*.5)},
  grita(t,s,k,d,v=.92){Core.silaba(t,s,60+(k>6?k-12:k),v,d)},
  /* la masa sube y baja: el silbido cae justo cuando te toca */
  vuela(t,d){osc(t+.05,420,{to:1500,sl:d*.48,to2:430,d:d-.07,g:.085,a:.03,flat:1})},
  cruje(t,d){for(let i=0;i<5;i++)osc(t+d*(.1+i*.17),150+i*24,{to:190+i*24,d:.07,g:.05,w:'sawtooth'})},
  aplasta(t){Core.muestra(t,'chop',0,.62);Core.muestra(t+.52,'plop',0,.42)}, din(t){Core.muestra(t,'din',0,.5)}
};
/* de tiempos a segundos, con la velocidad de cada compás. x puede ser negativo */
function reloj(bpm,t0,rit=1){const A=[t0];for(const b of bpm)A.push(A.at(-1)+240/(b*rit));const T=x=>{const q=Math.max(0,Math.min(bpm.length-1,Math.floor(x/4)));return A[q]+(x-q*4)*60/(bpm[q]*rit)};T.fin=A.at(-1);return T}
const TRI=(c,k)=>{const L=c.map(x=>72+((x+k-72)%12+12)%12).sort((a,b)=>a-b);return [...L,L[0]+12]};
/* pega una horneada. T(x) da el segundo del tiempo x contado desde su primer golpe */
function horneada(r,z,T,o={}){
  const mv=z.mv,sec={t:T(0),fin:T(z.n*4),t2:T(z.n*4+4),pd:z.pd,auto:!!o.auto,T,n:z.n,tu:T(1)};r.S.push(sec);let u=0,F=null,c=0;const g=(x,s,d,txt,v)=>{const t=T(x),q=txt?{t,t2:T(x+d),txt,k:1}:null;if(q)r.G.push(q);r.ev.push({t:t-.15,justo:1,f:w=>S.grita(w+.15,s,z.k,T(x+d)-t,v)})};
  for(const q of mv){
    const b=u*2;if(q!=='N'||!F)F={N:[],t:T(b)};
    const pum=(x,k=0)=>{const t=T(b+x);r.P.push({t,k,vuelo:k===2?T(b+2)-t:0});r.ev.push({t,justo:1,f:w=>S.pum(w,k)})},
      vol=x=>{const L=TRI(z.ch[Math.min(z.ch.length-1,(b+x)/4|0)],z.dk||0),n={t:T(b+x),s:0,m:L[c++%4],F,g:q,group:GRUPO[q],b:T(b+x+1)-T(b+x)};if(o.auto)n.auto=true;F.N.push(n);r.notes.push(n)},
      no=x=>{if(!o.auto)r.notes.push({t:T(b+x),s:0,no:1,F,g:q})};
    if(q==='N'){pum(0);vol(1)}
    if(q==='D'){g(b-1,'do',.45,'¡Do');g(b-.5,'ble',.42,'ble!');pum(0,1);pum(.5,1);vol(1);vol(1.5)}
    if(q==='E'||q==='F'){const w=q==='E'?2:4;g(b-1,'es',.45,'¡Es');g(b-.5,'pe',.48,'pe');g(b,'ra',Math.min(w-.45,2.6),'raaa!');r.H.push({t:T(b),t2:T(b+w)});r.ev.push({t:T(b),f:x=>{Core.duck(x,G.songVol*.1);S.cruje(x,T(b+w)-T(b)-.1)}},{t:T(b+w)-.02,f:x=>Core.duck(x,G.songVol)});no(1);if(w===4)no(3);pum(w);vol(w+1)}
    if(q==='R'){g(b-1.5,'ra2',.47,'¡Rá');g(b-1,'pi',.45,'pi');g(b-.5,'do2',.42,'do!');for(let i=0;i<4;i++){pum(i,1);vol(i+.5)}}
    if(q==='V'){g(b-1,'vue',.95,'¡Vue');g(b,'la',.9,'la!',.8);pum(0,2);no(1);vol(2);const t=T(b),d=T(b+2)-t;r.ev.push({t,f:x=>S.vuela(x,d)})}
    if(q==='T'){g(b-1.5,'tri',.47,'¡Tri');g(b-1,'ple',.46,'ple');g(b-.5,'te',.42,'te!');pum(0,1);pum(.5,1);pum(1,1);vol(2);vol(2.5);vol(3)}
    u+=DUR[q];
  }
  return sec;
}
/* entre horneadas: sale la charola y el gorila pide otra. "¡dale!" avisa que la que viene acelera */
function descanso(r,T,x,k,dale){
  const s=(y,n,d,txt)=>{const t=T(x+y);r.G.push({t,t2:T(x+y+d),txt,k:1});r.ev.push({t:t-.15,justo:1,f:w=>S.grita(w+.15,n,k,T(x+y+d)-t,.8)})};
  r.ev.push({t:T(x),f:S.din});s(1,'lis',.45,'¡Lis');s(1.5,'to',.8,'to!');if(dale===undefined)return;
  if(dale){s(3,'da',.45,'¡Da');s(3.5,'le',.42,'le!')}else{s(3,'o',.45,'¡O');s(3.5,'tra',.42,'tra!')}
}
/* la cuenta para arrancar: cuatro sílabas, una por tiempo, y al siguiente cae el primer golpe */
function cuenta(r,T,x,k){['a','la2','ma','sa'].forEach((n,i)=>{const t=T(x+i),y={t,t2:T(x+i+.8),txt:['¡A ','la ','ma','sa!'][i],k:1};r.G.push(y);r.ev.push({t:t-.15,justo:1,f:w=>S.grita(w+.15,n,k,(T(x+i+1)-t)*.75,.85)})})}
const az=a=>a[Math.random()*a.length|0], ent=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
/* inventa las jugadas de una horneada: gritos con descansos de por medio, sin repetir el mismo dos veces seguidas */
function jugadas(n,pool,a,b,cierre=''){
  const D=s=>[...s].reduce((x,c)=>x+DUR[c],0),fin=D(cierre);let o=a?'NN':'N',ult='';
  for(;;){const q=[...pool].filter(c=>D(o)+DUR[c]+fin+(fin?1:0)<=n&&(c!==ult||new Set(pool).size===1));if(!q.length)break;const c=az(q);o+=c;ult=c;o+='N'.repeat(Math.max(0,Math.min(c==='T'?Math.max(1,ent(a,b)):ent(a,b),n-fin-D(o))))}
  return o+'N'.repeat(n-fin-D(o))+cierre;
}
const PROD=['pan','dona','cuerno','galleta','pizza','pretzel','pastel'];
function build(L){
  const r={notes:[],ev:[],P:[],G:[],S:[],H:[],len:0,tail:1.6};
  if(L.lesson){
    const b=L.b||.54,bpm=Array(40).fill(60/b),T0=reloj(bpm,.3),ch=[[0,4,7],[9,0,4],[2,5,9],[7,11,2]],nn=s=>[...s].reduce((x,c)=>x+DUR[c],0)/2;let i=1;r.tail=.5;
    const chs=n=>Array.from({length:n},(_,q)=>ch[q%4]);cuenta(r,T0,0,0);
    horneada(r,{mv:L.demo,n:nn(L.demo),k:0,ch:chs(9),pd:'pan'},x=>T0(4+x),{auto:1});i+=nn(L.demo);cuenta(r,T0,i*4,0);i++;const i1=i;
    horneada(r,{mv:L.tu,n:nn(L.tu),k:0,ch:chs(12),pd:'dona'},x=>T0(i1*4+x));i+=nn(L.tu);r.len=T0(i*4);
    /* tuba y platillo, sin bombo: el bombo es él */
    for(let x=4;x<i*4;x++){const t=T0(x),c=ch[((x/4|0)-1)%4];r.ev.push(x%2?{t,f:z=>{kit.hat(z,.06);for(const q of c)osc(z,Core.hz(60+(q+5)%12-5),{w:'triangle',d:.13,g:.045})}}:{t,f:z=>kit.bass(z,36+(x%4?c[2]:c[0])%12,b*.8)})}
    return r;
  }
  if(L.endless)return sinFin(L,r);
  const D=L.data,T0=reloj(D.bpm,0);cuenta(r,T0,4,D.secs[0].k);
  D.secs.forEach((z,q,A)=>{horneada(r,{...z,ch:D.ch.slice(z.i,z.i+z.n)},x=>T0(z.i*4+x));descanso(r,T0,(z.i+z.n)*4,z.k,A[q+1]?.ac??(A[q+1]?false:undefined))});
  r.total=D.secs.length;r.len=T0.fin-.8;return r;
}
/* Masa madre: nueve temas grabados que aceleran; las jugadas se inventan al momento y cada vez hay más gritos */
function sinFin(L,r){
  const D=L.data,Z=D.secs.map(s=>({...s,bpm:D.bpm.slice(s.i,s.i+s.n+1),ch:D.ch.slice(s.i,s.i+s.n)}));let q=0;for(const s of Z){s.z=q;s.d=s.bpm.reduce((a,b)=>a+240/b,0);q+=s.d}
  let j=0,t=0,sale=null;r.poda=['P','G','S','H'];const V=Z.map(s=>Math.max(...s.bpm));
  { const T=reloj([Z[0].bpm[0],Z[0].bpm[0]],.2);cuenta(r,T,0,Z[0].k);for(let i=0;i<4;i++)r.ev.push({t:T(i),f:x=>kit.bass(x,36+Z[0].k+(i%2?7:0),.3)});t=T(4) }
  r.mas=()=>{const [p,k]=j<Z.length?[j,0]:Core.otra(r,V,166,206,3),s=Z[p],rit=2**(k/12),T=reloj(s.bpm,t,rit),kk=((s.k+k)%12+12)%12;r.ult=p;
    const pool=['D','DE','DVE','RDVE','RDVEF','RTDVE'][j]||'RTDVEF',[a,b]=j<2?[1,2]:j<6?[0,2]:[0,1],pd=PROD[(j*3+1)%7],nx=Z[j+1];
    if(sale)descanso(r,sale[0],sale[1],sale[2],Math.max(...s.bpm)/s.bpm[0]>1.09);
    r.ev.push({t,justo:1,f:w=>Core.corte(w,L.buf,L.lead+s.z,s.d/rit,rit)});
    horneada(r,{mv:jugadas(s.n*2,pool,a,b,j>1?'V':''),n:s.n,k:kk,dk:k,ch:s.ch,pd},T);sale=[T,s.n*4,kk];t=T.fin;j++;r.len=t-.5};
  /* el descanso de cada horneada se escribe cuando ya se sabe cuál sigue, así que siempre va una adelantada */
  const mas=r.mas;r.mas=()=>{mas();if(j===1)mas()};return r;
}

/* ---------- dibujo ---------- */
const st={fx:[],mood:0,until:0,g:-9e9,mal:-9e9,giro:0,yaPlop:0,vista:0};
const now=()=>performance.now();
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const INK='#251a3a',CRE='#fff4d9',MASA='#ffe3ae',PEL='#6a6596',PEL2='#57527f',CARA='#d3ab93',HOR='#ff8a3c';
const t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const E=(g,c,x,y,a,b,r=0,w=4)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
const tubo=(g,c,w,fn)=>{l(g,INK,w+9,fn);l(g,c,w,fn)};
const MY=-62, MX=48; /* la mesa y dónde cae el mazo */
/* lo que sale del horno. Cada uno mide más o menos 50 por 34 */
const PRO={
  pan(g){t_(g,'#e09a4c',4.5,()=>{g.moveTo(-27,14);g.bezierCurveTo(-38,-8,-22,-20,0,-20);g.bezierCurveTo(22,-20,38,-8,27,14);g.closePath()});l(g,CRE,4,()=>{for(const x of[-13,1,15]){g.moveTo(x-5,-10);g.lineTo(x+4,2)}})},
  dona(g){t_(g,'#e09a4c',4.5,()=>g.ellipse(0,0,27,18,0,0,7));t_(g,'#ff86b0',4,()=>g.ellipse(0,-3,25,15,0,0,7));t_(g,'#c9b6ee',4,()=>g.ellipse(0,-3,8,4.4,0,0,7));l(g,CRE,3.4,()=>{for(const [x,y] of[[-17,-3],[-9,-11],[8,-12],[17,-2],[10,7],[-9,7]]){g.moveTo(x-2,y);g.lineTo(x+2,y+1.5)}})},
  cuerno(g){t_(g,'#e9a653',4.5,()=>{g.moveTo(-32,12);g.quadraticCurveTo(-27,-19,0,-20);g.quadraticCurveTo(27,-19,32,12);g.quadraticCurveTo(24,14,19,4);g.quadraticCurveTo(0,-7,-19,4);g.quadraticCurveTo(-24,14,-32,12)});l(g,INK,3.4,()=>{for(const [a,b,c,d] of[[-20,-13,-14,1],[-7,-19,-4,-3],[7,-19,4,-3],[20,-13,14,1]]){g.moveTo(a,b);g.lineTo(c,d)}})},
  galleta(g){t_(g,'#dfa05a',4.5,()=>g.ellipse(0,-2,23,17,0,0,7));for(const [x,y] of[[-11,-7],[3,-10],[12,-1],[-3,3],[-14,3],[7,8]])E(g,'#5b3a2c',x,y,3.3,2.7,0,0)},
  pizza(g){t_(g,'#e09a4c',4.5,()=>g.ellipse(0,0,32,16,0,0,7));f(g,'#ffcf4d',()=>g.ellipse(0,-1,25,11,0,0,7));for(const [x,y] of[[-14,-3],[-1,3],[11,-4],[1,-7]])E(g,'#e5484d',x,y,4.6,3,0,2.4);l(g,'#4c9a56',3.2,()=>{g.moveTo(-7,1);g.lineTo(-9,4);g.moveTo(15,3);g.lineTo(18,2)})},
  pretzel(g){const c=()=>{g.moveTo(-15,15);g.bezierCurveTo(8,6,34,-8,20,-18);g.bezierCurveTo(9,-24,2,-14,0,-6);g.bezierCurveTo(-2,-14,-9,-24,-20,-18);g.bezierCurveTo(-34,-8,-8,6,15,15)};l(g,INK,15,c);l(g,'#c9762f',7.5,c);l(g,CRE,3,()=>{for(const [x,y] of[[-22,-11],[22,-11],[-8,5],[9,4]]){g.moveTo(x,y);g.lineTo(x+1,y+1)}})},
  pastel(g){t_(g,'#ffb7d0',4.5,()=>g.roundRect(-27,-3,54,19,4));t_(g,CRE,4.5,()=>g.roundRect(-18,-19,36,16,4));l(g,CRE,4,()=>{g.moveTo(-23,3);for(let x=-23;x<23;x+=11.5)g.quadraticCurveTo(x+5.7,11,x+11.5,3)});E(g,'#e8487a',0,-25,5.5,5.5,0,3.6)}
};
/* Migajón. b: boca, up: qué tan arriba va el mazo, ap: aprieta los ojos, oh: susto */
function gorila(g,sec,o={}){
  const b=o.b||0,br=calm?0:Math.sin(sec*2.1)*1.6,e=o.est||0;
  g.save();g.scale(1,1+e*.05);
  t_(g,PEL,6,()=>{g.moveTo(-84,8);g.bezierCurveTo(-112,-66,-96,-120+br,-48,-128+br);g.lineTo(48,-128+br);g.bezierCurveTo(96,-120+br,112,-66,84,8);g.closePath()});
  l(g,PEL2,5,()=>{for(const [x,y] of[[-78,-60],[-84,-34],[78,-60],[84,-34]]){g.moveTo(x-5,y);g.quadraticCurveTo(x,y+9,x+6,y)}});
  t_(g,CRE,5,()=>{g.moveTo(-44,-92+br);g.quadraticCurveTo(0,-80+br,44,-92+br);g.lineTo(58,8);g.lineTo(-58,8);g.closePath()});l(g,CRE,9,()=>{g.moveTo(-43,-91+br);g.lineTo(-52,-124+br);g.moveTo(43,-91+br);g.lineTo(52,-124+br)});
  l(g,'#e8487a',4.5,()=>{g.moveTo(0,-38);g.bezierCurveTo(-18,-54,-8,-66,0,-56);g.bezierCurveTo(8,-66,18,-54,0,-38)});
  g.translate(0,-150+br+(o.cab||0));g.rotate(o.lad||0);
  for(const s of[-1,1])E(g,CARA,s*47,2,9,11,0,5);
  t_(g,PEL,6,()=>{g.moveTo(-46,20);g.bezierCurveTo(-56,-26,-34,-64,0,-68);g.bezierCurveTo(34,-64,56,-26,46,20);g.bezierCurveTo(40,46,-40,46,-46,20)});
  t_(g,CARA,5,()=>{g.moveTo(0,-20);g.bezierCurveTo(16,-38,40,-28,36,-6);g.bezierCurveTo(52,14,34,38,0,38);g.bezierCurveTo(-34,38,-52,14,-36,-6);g.bezierCurveTo(-40,-28,-16,-38,0,-20)});
  l(g,INK,8,()=>{const d=o.oh?-8:o.ap?5:0;g.moveTo(-31,-21+d*.3);g.quadraticCurveTo(-18,-29+d,-5,-20+d);g.moveTo(31,-21+d*.3);g.quadraticCurveTo(18,-29+d,5,-20+d)});
  for(const s of[-1,1]){const x=s*17;if(o.ap)l(g,INK,5,()=>{g.moveTo(x-s*6,-13);g.lineTo(x+s*3,-8);g.lineTo(x-s*6,-3)});else if(sec%4.1<.1)l(g,INK,4.5,()=>{g.moveTo(x-6,-7);g.lineTo(x+6,-7)});else if(o.oh){E(g,'#fff',x,-7,8.5,9.5,0,3.6);E(g,INK,x+2,-5,2.8,3.2,0,0)}else{E(g,INK,x,-7,5.4,6.2,0,0);E(g,'#fff',x+1.8,-9.5,1.9,1.9,0,0)}}
  E(g,INK,-8,9,4.4,3.2,.3,0);E(g,INK,8,9,4.4,3.2,-.3,0);f(g,'#ffffffb0',()=>{g.ellipse(-30,14,7,4,.3,0,7);g.ellipse(27,20,5,3,-.2,0,7)});
  if(b>.05)t_(g,'#7a1838',4.5,()=>g.ellipse(0,24,11+b*7,3+b*11,0,0,7));else if(o.ap)l(g,INK,4.5,()=>{g.moveTo(-13,25);g.lineTo(-6,21);g.lineTo(0,25);g.lineTo(6,21);g.lineTo(13,25)});else if(o.oh)E(g,'#7a1838',0,25,6,5,0,4);else l(g,INK,4.5,()=>{g.moveTo(-14,21);g.quadraticCurveTo(0,30,14,21)});if(b>.45)f(g,'#ff8a8a',()=>g.ellipse(0,28+b*4,9,4,0,0,7));
  NEO.audif(g,0,-6,51,NEO.C.na,INK,1.25);
  g.translate(4,-64);g.rotate(.1);t_(g,'#fff',4.5,()=>{g.moveTo(-17,6);g.lineTo(-19,-10);g.bezierCurveTo(-34,-14,-28,-34,-13,-30);g.bezierCurveTo(-8,-42,12,-42,15,-30);g.bezierCurveTo(30,-32,33,-13,19,-10);g.lineTo(17,6);g.quadraticCurveTo(0,11,-17,6)});l(g,'#d9cdf0',3.5,()=>{g.moveTo(-6,-4);g.lineTo(-7,-13);g.moveTo(6,-4);g.lineTo(7,-13)});
  g.restore();
}
/* brazos y mazo. u: 0 pegado a la masa, 1 arriba, más de 1 para el golpe gigante */
function mazo(g,x0,u,tem=0){
  const k=Math.min(1,u),ex=Math.max(0,u-1),a=(-3-97*k-34*ex)*Math.PI/180+tem*.02,hx=-40+6*k+tem,hy=-131-84*k-12*ex,L=88;
  for(const [sx,ex2,ey] of[[x0+62,x0+96,-128-38*k],[x0-62,x0-34+10*k,-112-22*k]])tubo(g,PEL,25,()=>{g.moveTo(sx,-172);g.quadraticCurveTo(ex2,ey,hx-(sx<x0?16*Math.cos(a):0),hy-(sx<x0?16*Math.sin(a):0))});
  g.save();g.translate(hx,hy);g.rotate(a);l(g,INK,21,()=>{g.moveTo(-32,0);g.lineTo(L,0)});l(g,'#f0b56c',11,()=>{g.moveTo(-32,0);g.lineTo(L,0)});
  t_(g,'#c9762f',6,()=>g.roundRect(L-29,-42,58,84,12));f(g,'#dd8f43',()=>g.roundRect(L-23,-36,17,72,7));l(g,INK,5,()=>{g.moveTo(L-29,-25);g.lineTo(L+29,-25);g.moveTo(L-29,25);g.lineTo(L+29,25)});
  for(const x of[-18,3]){E(g,PEL,x,2,13,14.5,0,5);l(g,INK,3.2,()=>{for(const y of[-4,3]){g.moveTo(x+4,y);g.lineTo(x+11,y)}})}g.restore();
}
/* Miga. pl: qué tan plana está (0 normal, 1 papel), h: brazos arriba, m: humor */
function miga(g,sec,o={}){
  const m=o.m||0,h=o.h||0,pl=o.pl||0,w=calm?0:Math.sin(sec*7)*2;g.save();g.scale((o.d||-1)*(1+pl*.75),1-pl*.86);
  tubo(g,'#ff9db4',4,()=>{g.moveTo(-12,-7);g.bezierCurveTo(-36,-2,-40,-24+w,-28,-28+w)});
  for(const x of[-7,8])E(g,'#ff9db4',x+2,-2,8,4,0,4);
  t_(g,'#fffaf2',5,()=>{g.moveTo(-15,-4);g.bezierCurveTo(-20,-24,-10,-36,0,-36);g.bezierCurveTo(12,-36,19,-22,15,-4);g.quadraticCurveTo(0,1,-15,-4)});t_(g,'#6d46b8',4,()=>{g.moveTo(-3,-24);g.lineTo(15,-22);g.quadraticCurveTo(18,-12,15,-4);g.quadraticCurveTo(5,0,-4,-2);g.closePath()});
  for(const s of[0,1]){const yy=-24-h*22,xx=17+s*3+h*4;l(g,INK,11,()=>{g.moveTo(5+s*4,-27);g.quadraticCurveTo(15,-20-h*10,xx,yy+(h?0:s*5+w*.5))});l(g,'#fffaf2',4.5,()=>{g.moveTo(5+s*4,-27);g.quadraticCurveTo(15,-20-h*10,xx,yy+(h?0:s*5+w*.5))})}
  g.translate(3,-46);g.rotate(m>0?-.14:0);
  E(g,'#fffaf2',-15,-20,15,15.5,0,5);E(g,'#ff9db4',-15,-19,8.5,9,0,0);
  t_(g,'#fffaf2',5,()=>{g.moveTo(-19,2);g.bezierCurveTo(-21,-24,8,-26,17,-10);g.lineTo(31,1);g.quadraticCurveTo(33,7,25,8);g.bezierCurveTo(12,17,-16,18,-19,2)});E(g,'#fffaf2',5,-22,13.5,14,0,5);E(g,'#ff9db4',5,-21,7.5,8,0,0);t_(g,'#fffaf2',0.01,()=>g.ellipse(2,-6,12,9,0,0,7));
  E(g,'#ff6b8b',30,2,4.6,4.2,0,3.4);t_(g,'#ff8a3c',4,()=>{g.moveTo(-17,9);g.quadraticCurveTo(0,20,17,10);g.lineTo(18,17);g.quadraticCurveTo(0,27,-17,16);g.closePath()});
  if(pl>.5)l(g,INK,4,()=>{for(const x of[1,14]){g.moveTo(x-4,-6);g.lineTo(x+4,3);g.moveTo(x+4,-6);g.lineTo(x-4,3)}});
  else if(m>0)l(g,INK,4,()=>{g.arc(1,0,5,Math.PI+.2,-.2);g.moveTo(17,0);g.arc(13,0,4,Math.PI+.2,-.2)});
  else{E(g,INK,3,-1,4,5,0,0);E(g,'#fff',4.4,-2.8,1.5,1.5,0,0);E(g,INK,14,-1,3.4,4.4,0,0);l(g,INK,4.2,()=>{g.moveTo(-5,-11);g.lineTo(7,-7.5);g.moveTo(19,-9);g.lineTo(12,-7)})}
  l(g,INK,2.4,()=>{g.moveTo(17,5);g.lineTo(4,9);g.moveTo(18,7);g.lineTo(7,13)});l(g,INK,8.5,()=>g.arc(-4,-2,22,Math.PI*1.12,Math.PI*1.72));l(g,NEO.C.li,3.8,()=>g.arc(-4,-2,22,Math.PI*1.12,Math.PI*1.72));t_(g,NEO.C.li,3.8,()=>g.ellipse(-11,-1,7,9,.1,0,7));g.restore();
}
/* recién aplastada: una tortilla con orejas */
function papel(g,k){const w=1+.12*k;g.save();g.scale(w,1);l(g,INK,10,()=>{g.moveTo(40,-5);g.quadraticCurveTo(62,-14,70,-3)});l(g,'#ff9db4',4,()=>{g.moveTo(40,-5);g.quadraticCurveTo(62,-14,70,-3)});for(const x of[-34,-6]){E(g,'#fffaf2',x,-15,19,9,0,5);E(g,'#ff9db4',x,-15,11,4.6,0,0)}
  t_(g,'#fffaf2',5.5,()=>{g.moveTo(-52,-4);g.bezierCurveTo(-54,-17,-14,-17,4,-16);g.bezierCurveTo(34,-16,54,-13,50,-4);g.bezierCurveTo(46,4,-46,4,-52,-4)});f(g,'#6d46b8',()=>{g.moveTo(14,-14);g.bezierCurveTo(36,-14,50,-11,47,-4);g.bezierCurveTo(40,0,24,1,12,1)});l(g,HOR,5,()=>{g.moveTo(9,-14);g.lineTo(7,0)});E(g,'#ff6b8b',-53,-8,5,4,0,3.4);
  l(g,INK,4,()=>{for(const x of[-36,-18]){g.moveTo(x-5,-11);g.lineTo(x+5,-4);g.moveTo(x+5,-11);g.lineTo(x-5,-4)}});g.restore()}
/* la masa: ap aplastada, gi vuelta */
function masa(g,ap,gi,y=0,c=MASA){g.save();g.translate(MX,MY-1-y);if(gi){g.translate(0,-14);g.rotate(gi);g.translate(0,14)}const w=36+ap*17,h=29-ap*17;t_(g,c,5.5,()=>{g.moveTo(-w,-2);g.bezierCurveTo(-w-7,-h*.9,-w*.5,-h,-w*.1,-h);g.bezierCurveTo(w*.6,-h*1.04,w+8,-h*.8,w,-2);g.quadraticCurveTo(0,4,-w,-2)});f(g,'#ffffff90',()=>g.ellipse(-w*.45,-h*.68,w*.2,Math.max(1.5,h*.12),-.25,0,7));l(g,'#e8bf78',3.6,()=>{g.moveTo(w*.15,-h*.35);g.quadraticCurveTo(w*.35,-h*.2,w*.55,-h*.38)});g.restore()}
const VE={cx:0,s:1};
const SALA={harina:['#d3c5f5','#c3b2ec','#ff9f8a','#ffe0a8'],horneada:['#c3dcf7','#afcdf0','#ffd08a','#fff3c4'],pico:['#f7d6e4','#f0c2d6','#7fc4f0','#dff3ff'],urgente:['#b7a4e6','#a48fdb','#ff6f61','#ffc27a'],bodas:['#8d7fc4','#7d6eb7','#2b2360','#6a4fa8'],madre:['#d3c5f5','#c3b2ec','#ff9f8a','#ffe0a8'],prac:['#d3c5f5','#c3b2ec','#ff9f8a','#ffe0a8']};
function mover(o){const d=o.dt;for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;q.x+=(q.vx||0)*d;q.y+=(q.vy||0)*d;if(q.gv)q.vy+=q.gv*d;if(q.v<=0)st.fx.splice(i,1)}
  const r=o.run;if(r){const p=r.P.findLast(q=>q.t<=r.now);if(p&&p!==st.vista&&r.now-p.t<.12){st.vista=p;for(let k=0;k<(p.k===2?16:p.k?5:8);k++)st.fx.push({x:MX+(Math.random()-.5)*70,y:MY-12,vx:(Math.random()-.5)*(p.k===2?420:240),vy:-60-Math.random()*(p.k===2?300:150),gv:620,r:2+Math.random()*3.5,c:k%3?'#ffffff':MASA,v:.45,m:.45})}}}
const secDe=(r,t)=>r.S.findLast(q=>q.t<=t+.001)||r.S[0];
/* altura del mazo en el segundo t: sube después de cada golpe y baja justo antes del que sigue */
function alto(r,t){const p=r.P.findLast(q=>q.t<=t),i=p?r.P.indexOf(p)+1:0,n=r.P[i],h=r.H.findLast(q=>q.t<=t+.01),esp=h&&t<h.t2,gg=n?.k===2;let a=1;const hu=p&&n?n.t-p.t:1;if(p)a=Math.min(a,(t-p.t-.035)/Math.min(.24,hu*.42));if(n)a=Math.min(a,(n.t-t)/Math.min(.12,hu*.38));a=Math.max(0,a);a=a*a*(3-2*a);if(gg&&n.t-t<.7)a*=1+.5*Math.min(1,(.7-(n.t-t))/.3);return [a*(!n&&p&&t-p.t>1?.55:1),esp&&!calm?Math.sin(t*60)*1.6:0,esp,gg&&n.t-t<.55,p,n]}
function draw(g,V,o){
  const {W,H}=V,r=o.run,t=r?r.now:0,sec=o.sec,N=r?r.L:G.levels[o.look]||G.levels[0],C=SALA[N.id]||SALA.prac;mover(o);
  const s=VE.s=Math.max(.2,Math.min(1.6,W/440,(V.floor-V.top)/345)),cx=VE.cx=W/2,hw=W/2/s+4;let A=[0,0,false,false,null,null];
  if(r)A=alto(r,t);else{const q=(sec%1.1)/1.1;A[0]=q<.05?0:q<.4?(q-.05)/.35:q>.9?(1-q)/.1:1;A[4]={t:sec-(sec%1.1),k:0}}
  const [u,tem,esp,gig,P]=A,dt=r?(P?t-P.t:9):(sec%1.1),sac=calm?0:Math.max(0,1-dt/.16)*(P?.k===2?9:P?.k?3:4.5);
  g.fillStyle='#071a47';g.fillRect(0,0,W,H);g.save();g.translate(cx,V.floor+sac*(dt<.05?1:-.5));g.scale(s,s);const alt=V.floor/s,hx=Math.min(hw-52,176);
  // la pared es una pantalla: columnas que suben y bajan
  {const nc=Math.ceil(hw/44)+1;for(let i=-nc;i<nc;i++){const n=Math.min(16,Math.ceil((alt-136)/22)),on=NEO.eq(i*2+50)*Math.min(n,11);for(let k=0;k<n;k++){const lit=k<on;g.globalAlpha=lit?.5:.09;f(g,k>7?'#ff3fa4':k>4?'#8b5cff':'#2fa8ff',()=>g.rect(i*44+3,-158-k*22,38,17))}}g.globalAlpha=1}
  if(hw>300)for(const e of[-1,1])NEO.abanico(g,e*(hw-16),-alt+8,3,e>0?1:4,.8,620,Math.PI/2+e*.62,.5);
  // los azulejos, prendidos como botones de una caja de ritmos
  f(g,'#0b1233',()=>g.rect(-hw-10,-128,hw*2+20,70));for(let x=-Math.ceil(hw/34);x<hw/34;x++)for(let y=0;y<2;y++){const b=calm?1:Math.floor(NEO.x*2),on=NEO.ran(x+y*9,b)>.72;f(g,on?NEO.TODOS[((x*3+y+b)%6+6)%6]:'#1d2a63',()=>g.roundRect(x*34+2.5,-126+y*33,29,28,4))}t_(g,'#2fe6ff',4.5,()=>g.rect(-hw-10,-137,hw*2+20,8));
  // ventana a la misma ciudad
  const vx=22;t_(g,'#24439a',5.5,()=>g.roundRect(vx-50,-318,100,92,9));g.save();g.beginPath();g.roundRect(vx-42,-310,84,76,5);g.clip();const sk=g.createLinearGradient(0,-310,0,-234);sk.addColorStop(0,'#1a0838');sk.addColorStop(1,'#b0247c');g.fillStyle=sk;g.fillRect(vx-50,-318,100,92);NEO.abanico(g,vx-10,-236,3,0,1,120,-Math.PI/2,.5);NEO.bola(g,vx+18,-288,12);f(g,'#12052a',()=>{g.rect(vx-42,-252,22,30);g.rect(vx-16,-262,18,40);g.rect(vx+6,-248,14,30);g.rect(vx+24,-268,20,40)});for(const [x,i] of[[-39,1],[-13,2],[27,3]])f(g,NEO.TODOS[i],()=>g.rect(vx+x,-232-NEO.eq(i*5)*(i===3?30:18),12,60));g.restore();l(g,INK,8,()=>{g.moveTo(vx,-310);g.lineTo(vx,-234)});l(g,'#4f78e0',3.5,()=>{g.moveTo(vx,-310);g.lineTo(vx,-234)});t_(g,'#24439a',5,()=>g.roundRect(vx-58,-230,116,11,4));
  // el horno, con boca de neón
  const boca=()=>{g.moveTo(hx-31,-62);g.lineTo(hx-31,-108);g.quadraticCurveTo(hx,-150,hx+31,-108);g.lineTo(hx+31,-62)};t_(g,'#3c1c6e',5.5,()=>{g.moveTo(hx-54,-56);g.lineTo(hx-54,-128);g.quadraticCurveTo(hx-50,-172,hx,-172);g.quadraticCurveTo(hx+50,-172,hx+54,-128);g.lineTo(hx+54,-56)});l(g,'#2a1152',3.4,()=>{for(const [a,b,c] of[[-46,-140,-28],[28,-140,46],[-50,-112,-38],[38,-112,50],[-18,-164,4]]){g.moveTo(hx+a,b);g.lineTo(hx+c,b)}});t_(g,'#1c0830',5,boca);const lum=calm?1:.85+NEO.p*.3;f(g,HOR,()=>{g.moveTo(hx-22,-62);g.quadraticCurveTo(hx-20,-92*lum,hx-9,-84);g.quadraticCurveTo(hx-2,-118*lum,hx+7,-88);g.quadraticCurveTo(hx+18,-98*lum,hx+22,-62)});f(g,'#ffe14d',()=>{g.moveTo(hx-12,-62);g.quadraticCurveTo(hx-6,-86*lum,hx+1,-76);g.quadraticCurveTo(hx+9,-88*lum,hx+13,-62)});NEO.tubo(g,'#ff8a2b',4.4,boca,.5+.5*NEO.p);
  // repisa con lo horneado
  repisa(g,r,t,hw,hx,sec);
  // a los lados, si cabe
  if(hw>300)for(const e of[-1,1])for(let q=0;q<Math.ceil((hw-280)/104);q++)NEO.bocina(g,e*(326+q*104),-58,96,2+(q%2),q%2?'#ff3fa4':'#ff8a2b');
  // Migajón
  const X0=-104,gr=r?r.G.findLast(q=>q.t<=t):null,bo=gr&&t<gr.t2+.03?Math.min(1,(t-gr.t)/.05+.4):0,su=now()-st.mal<700;
  g.save();g.translate(X0,MY);gorila(g,sec,{b:bo,ap:gig||esp&&!bo||dt<.07&&P?.k===2,oh:su&&!bo,est:gig?1:0,cab:u<.12?5:0,lad:esp&&!calm?Math.sin(sec*31)*.012:0});g.restore();
  // mostrador
  t_(g,'#2b56c4',6,()=>g.rect(-hw-10,MY-2,hw*2+20,22));f(g,'#0a1c50',()=>g.rect(-hw-10,MY+23,hw*2+20,H));l(g,INK,5,()=>{g.moveTo(-hw,MY+22);g.lineTo(hw,MY+22)});
  // el frente del mostrador: controles que se mueven solos
  for(let i=-Math.ceil(hw/37);i<=hw/37;i++){const x=i*37,y0=MY+44,k=NEO.eq(i+90);if((i%4+4)%4===3){E(g,'#1d2f78',x,y0+18,13,13,0,4);const a=-2.3+k*4;l(g,'#ffe14d',4,()=>{g.moveTo(x,y0+18);g.lineTo(x+Math.cos(a-1.57)*10,y0+18+Math.sin(a-1.57)*10)});continue}l(g,'#050d2c',7,()=>{g.moveTo(x,y0);g.lineTo(x,y0+38)});g.globalAlpha=.8;l(g,NEO.TODOS[((i%6)+6)%6],3.4,()=>{g.moveTo(x,y0+38);g.lineTo(x,y0+38-k*36)});g.globalAlpha=1;t_(g,'#e8ecff',3,()=>g.roundRect(x-8,y0+34-k*36,16,8,3))}
  // la masa va sobre un tornamesa
  t_(g,'#1a0f3a',5,()=>g.ellipse(MX,MY+3,92,14,0,0,7));for(const k of[.84,.66,.48])l(g,'#4a3a86',1.8,()=>g.ellipse(MX,MY+2,92*k,14*k,0,0,7));{const a=calm?.6:NEO.x*Math.PI*.5;g.globalAlpha=.75;for(const q of[0,Math.PI])f(g,'#8f7ff0',()=>{g.moveTo(MX,MY+2);for(let z=0;z<=4;z++){const b=a+q+z*.09;g.lineTo(MX+Math.cos(b)*86,MY+2+Math.sin(b)*12.4)}});g.globalAlpha=1}t_(g,'#ff8a2b',3,()=>g.ellipse(MX,MY+2,30,5,0,0,7));
  // la masa
  const S0=r?secDe(r,t):null,ya=(now()-st.g)/1000,D=r?r.notes.findLast(n=>n.auto&&n.s===1&&n.t<=t):null,gol=D?Math.min(ya,t-D.t):r?ya:Math.max(0,sec%1.1-.55),vu=P?.vuelo&&t<P.t+P.vuelo?(t-P.t)/P.vuelo:-1,lib=!r||t<S0.fin||t>S0.t2-(S0.t2-S0.fin)*.32,ciego=r&&r.L.ciego;
  const gi=gol<.24&&!calm?gol/.24*Math.PI*2:0,ap=P&&dt>=0?(gol<dt?Math.max(0,.25-gol)*.5:Math.max(0,1-dt*.9)*(dt<.05?1:.86)):0;
  if(lib){const nue=r&&t>S0.fin?Math.max(0,1-(t-(S0.t2-(S0.t2-S0.fin)*.32))/.16)*70:0;if(vu>=0){const y=4*150*vu*(1-vu);masa(g,.1,vu*9,y);l(g,'#ffffffa0',4,()=>{for(const e of[-24,0,24]){g.moveTo(MX+e,MY-y+(vu<.5?18:-46));g.lineTo(MX+e,MY-y+(vu<.5?36:-64))}})}else masa(g,ap,gi,(gol<.24?Math.sin(gol/.24*Math.PI)*30:0)+nue)}
  const pm=(now()-st.mal)/1000;mazo(g,X0,pm<.3&&(!r||r.L)?Math.min(u,pm<.1?.16:.16+(pm-.1)*4.2):u,tem);
  if(dt<.13&&!calm){const k=dt/.13;l(g,'#fff',5*(1-k)+1,()=>{const n=P?.k===2?9:6;for(let q=0;q<n;q++){const a=Math.PI+(q+.5)/n*Math.PI,R=48+k*(P?.k===2?70:34);g.moveTo(MX+Math.cos(a)*R,MY-10+Math.sin(a)*R*.62);g.lineTo(MX+Math.cos(a)*(R+15),MY-10+Math.sin(a)*(R+15)*.62)}})}
  // Miga: entra, voltea y sale. Si algo sale mal, queda como papel
  const pla=pm<.46?1:pm<.72&&!calm?-.28*Math.sin((pm-.46)/.26*Math.PI):0,ent=gol<.2?1-Math.max(0,(gol-.07)/.13):0;
  g.save();if(pm<.46&&ya>pm){g.save();g.translate(MX+14,MY-24*(1-Math.min(1,ap*1.4+.1)));papel(g,calm?0:Math.sin(pm*40)*Math.max(0,1-pm*3));g.restore()}
  if(pm<.72&&ya>pm)g.translate(MX+40+Math.max(0,pm-.46)*180,MY);else g.translate(136-ent*50,MY-(calm?0:Math.sin(ent*Math.PI)*8)-(vu>0?0:0));
  if(r&&t<r.S[0].t+1.2||r&&S0.auto===false&&t<S0.tu&&r.L.lesson){const q=calm?0:Math.sin(sec*12)*3;t_(g,HOR,4.5,()=>{g.roundRect(-25,-124+q,50,30,12)});t_(g,HOR,4.5,()=>{g.moveTo(-8,-95+q);g.lineTo(0,-83+q);g.lineTo(8,-95+q)});f(g,HOR,()=>g.rect(-8,-101+q,16,7));g.fillStyle=INK;g.font='800 19px Sniglet,"Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TÚ',0,-108+q)}
  g.scale(1.12,1.12);if(!(pm<.46&&ya>pm))miga(g,sec,{pl:pm<.46?0:pla,h:ent>.05?1:vu>.2?.7:0,m:now()<st.until?st.mood:vu>=0?-1:0});g.restore();
  if(ciego)harina(g,sec,hw);
  if(gr&&Core.set.guide&&!ciego&&t<gr.t2+.45)globo(g,r,t);
  part(g);g.restore();
}
function repisa(g,r,t,hw,hx,sec){
  const n=r?(r.mas?5:r.total||0):5;if(!n)return;const an=Math.min(43,(Math.min(hw-14,232)-92)/(n-.4)),x0=100,y=-196;t_(g,'#ff3fa4',5,()=>g.roundRect(x0-22,y,(n-1)*an+44,11,4));l(g,INK,5,()=>{for(const x of[x0-8,x0+(n-1)*an+8]){g.moveTo(x,y+11);g.lineTo(x,y+23)}});
  const L=r?r.mas?r.S.filter(q=>q.t<=t).slice(-6):r.S:PROD.slice(0,5).map(pd=>({pd,fin:-9})),of=r?.mas?Math.max(0,L.length-5-(L.length===6&&t<L[5].fin?1:0)):0,e=Math.min(1,an/52);
  L.slice(of).forEach((q,i)=>{if(i>=n)return;const x=x0+i*an,k=q.fin<-1?1:Math.max(0,Math.min(1,(t-q.fin)/((q.t2-q.fin)*.36)));if(k<=0){g.save();g.globalAlpha=.28;f(g,INK,()=>g.ellipse(x,y-13*e,15*e,10*e,0,0,7));g.restore();return}
    const z=1-(1-k)**3,px=MX+(x-MX)*z,py=(MY-22)+(y-15*e-(MY-22))*z-Math.sin(k*Math.PI)*46,ss=(1.5*(1-z)+z)*e*.9;g.save();g.translate(px,py);if(k<1&&!calm)g.rotate((1-k)*6.28);g.scale(ss,ss);PRO[q.pd](g);g.restore()});
}
/* el globo va armando el grito sílaba por sílaba, al mismo tiempo que se oye */
function globo(g,r,t){
  const L=[];for(let i=r.G.length-1;i>=0;i--){const q=r.G[i];if(q.t>t)continue;if(q.t<t-2.6)break;L.unshift(q);if(q.txt[0]==='¡')break}if(!L.length||L[0].txt[0]!=='¡')return;const tx=L.map(q=>q.txt).join(''),k=Math.min(1,(t-L[0].t)/.08);
  g.save();g.translate(-8,-338+16);g.rotate(-.04);g.scale(.7+.3*k,.7+.3*k);g.font='400 40px Modak,"Arial Black",sans-serif';const w=Math.max(96,g.measureText(tx).width+44);t_(g,CRE,5.5,()=>g.roundRect(-w/2,-28,w,54,26));t_(g,CRE,5.5,()=>{g.moveTo(-34,22);g.quadraticCurveTo(-38,40,-54,46);g.quadraticCurveTo(-26,44,-14,24)});f(g,CRE,()=>g.rect(-36,12,24,11));g.textAlign='center';g.textBaseline='middle';g.fillStyle='#4b2f8a';g.fillText(tx,0,2);g.restore();
}
function harina(g,sec,hw){for(let q=0;q<13;q++){const x=((q*83+sec*(9+q%3*6))%420)-190,y=-78-(q*61%215);f(g,q%2?'#fffdf6':'#f1e8f8',()=>{g.ellipse(x,y,64,36,0,0,7);g.ellipse(x+38,y+12,42,27,0,0,7);g.ellipse(x-36,y+13,40,24,0,0,7)})}}
function part(g){for(const q of st.fx){const k=Math.max(0,q.v/q.m);g.globalAlpha=Math.min(1,k*2.4);if(q.txt){g.font=`400 ${q.z}px Modak,"Arial Black",sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y)}else f(g,q.c,()=>g.arc(q.x,q.y,q.r,0,7));g.globalAlpha=1}}
const di=(txt,x,y,z,c=CRE,v=.75)=>st.fx.push({txt,x,y,z,c,v,m:v,vy:-30});
const NIV=[['harina','Harina y agua','Dos gritos: doble y espera','Fácil','de paseo','#fff4d9',INK],['horneada','Primera horneada','La masa sale volando','Media','tres gritos','#ffd48a',INK],['pico','Hora pico','Ahora también va rápido','Difícil','cuatro gritos','#ff9d5c',INK],['urgente','Pedido urgente','Tripletes y esperas largas','Muy difícil','cinco gritos','#f2688f',INK],['bodas','Pastel de bodas','Un grito tras otro y harina por todos lados','Imposible','no se ve nada',INK,'#fff4d9'],['madre','Masa madre','Nunca se acaba y nunca es igual','','Sin fin','#c9b6ee',INK]]
  .map(([id,name,note,niv,sub,color,ink])=>({id,name,note,niv,sub,color,ink,song:id+'.mp3',data:DATA[id],endless:id==='madre',ciego:id==='bodas'}));
const LEC=[['¡PUM! y plas','Él pega, tú volteas. Uno y uno',{demo:'NNNN',tu:'NNNNNNNN'}],['¡Doble!','Dos golpes seguidos: volteas dos veces igual de seguido',{demo:'NNDN',tu:'NNDNNDND'}],['¡Espera!','Se queda con el mazo arriba. Tú también te esperas hasta que baje',{demo:'NNENN',tu:'NNENNENN'}],['¡Vuela!','Golpe gigante: la masa sube, el silbido baja y ahí la volteas',{demo:'NNVNN',tu:'NNVNNVNN'}],['¡Rápido!','Cuatro golpes al doble de velocidad, y tú en medio de cada uno',{demo:'NNRNN',tu:'NNRNNRNN'}],['¡Triplete!','Tres golpes seguidos. Lo dejas acabar y volteas tres veces',{demo:'NNTNN',tu:'NNTNNTNN'}]];
const G={
  id:'masa',name:'Manos en la masa',night:'16,9,32',floor:.8,songVol:.5,avisoArriba:1,
  bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: en una panadería al amanecer, un gorila enorme con gorrito le pega a la masa con un mazo gigante y una ratona diminuta la voltea entre golpe y golpe',intro:'Migajón le pega a la masa y tú la volteas justo después: ¡PUM!, plas. Cada vez va más rápido, y a gritos te avisa cuando algo cambia. Si te equivocas, te aplasta.',
    dark:'Con la luz apagada',learn:'Práctica',quit:'Salir de la panadería',other:'Elegir otra canción',guide:'Mostrar los gritos en globos',
    learnp:'Aquí está cada grito por separado. Primero lo hace Miga sola y después, con "¡a la masa!", te toca a ti.',learnend:'Un truco: no veas el mazo, óyelo. Si no hubo golpe, no metas la mano.',
    ranks:['¡Horneada perfecta!','Crujiente por fuera, suavecita por dentro','Se tostaron las orillas','Salió medio aplastada','Hoy se vende tortilla de ratón'],count:(a,b)=>`Volteaste ${a} de ${b}.`,help:'En Práctica puedes probar cada grito por separado.',burnt:n=>`Metiste la mano antes de tiempo ${n===1?'una vez':n+' veces'}. Si no hubo golpe, no hay nada que voltear.`,endless:n=>n===1?'1 volteada':`${n} volteadas`,over:'Quedaste como papel.'},
  levels:NIV,lessons:LEC.map(([name,desc,o])=>({name,desc,id:'prac',...o})),
  cast:[{name:'Migajón',desc:'Gorila panadero. Es buenísimo, pero no mide su fuerza ni su volumen.',draw(g,t){g.translate(0,16);g.scale(.66,.66);gorila(g,t,{b:t%3<.9?Math.abs(Math.sin(t*9)):0,ap:t%3>2.2})}},
    {name:'Miga',desc:'Ratona. Eres tú. Lleva 312 aplastadas y ni una sola queja por escrito.',draw(g,t){g.translate(4,6);g.scale(1.75,1.75);const q=t%3.4;miga(g,t,{d:1,h:q<.25?1:0,m:q<.4?1:0,pl:q>2.5&&q<3?1:q>=3&&q<3.25?-.28*Math.sin((q-3)/.25*Math.PI):0})}}],
  build,draw,tick:mover,
  reset(){st.fx.length=0;st.until=0;st.g=-9e9;st.mal=-9e9;st.vista=0},
  onTap(){},
  onHit(a,q,why){const n=a[0];S.volteo(Math.max(Core.ac.currentTime,n.auto?Core.run.start+n.t:0),n.m,n.auto?.56:q===2?.7:.58);if(!n.auto||1){st.g=now()}st.mal=-9e9;st.mood=1;st.until=now()+230;for(let k=0;k<(q===2?6:3);k++)st.fx.push({x:MX+20+(Math.random()-.5)*30,y:MY-34,vx:(Math.random()-.5)*190,vy:-90-Math.random()*120,gv:520,r:1.8+Math.random()*2.4,c:k%2?'#fff':HOR,v:.4,m:.4});if(why)di(why,132,-178,20)},
  onMiss(n,why){aplasta(why)},
  onBurn(n){n.F.mal=1;aplasta(n.g==='V'?'¡Va volando!':n.g==='T'?'¡Déjalo acabar!':'¡Te dijo espera!')},
  onDodge(){}, onStray(){aplasta('')},
  eyes(g,V,o){const s=VE.s||1,m=now()<st.until?st.mood:0,r=o.run,pm=now()-st.mal<560;g.save();g.translate(VE.cx||V.W/2,V.floor);g.scale(s,s);const y=MY-157;
    for(const e of[-1,1]){const x=-104+e*17;if(r&&alto(r,r.now)[2])l(g,'#fff',5,()=>{g.moveTo(x-e*7,y-5);g.lineTo(x+e*4,y);g.lineTo(x-e*7,y+5)});else{E(g,'#fff',x,y,9,10,0,0);E(g,'#100920',x+3,y+2,4,4.6,0,0)}}
    for(const e of[-1,1]){const x=(o.still?126:128)+e*7,yy=MY-(pm?6:52);if(pm)l(g,'#ffb0b0',3.5,()=>{g.moveTo(x-3.5,yy-3.5);g.lineTo(x+3.5,yy+3.5);g.moveTo(x+3.5,yy-3.5);g.lineTo(x-3.5,yy+3.5)});else if(m>0)l(g,'#fff',3.5,()=>g.arc(x,yy+2,4.5,Math.PI+.2,-.2));else{E(g,'#fff',x,yy,5,5.6,0,0);E(g,'#100920',x-1.5,yy+1,2.2,2.6,0,0)}}
    if(o.still)part(g);g.restore()},
  over(g,V,o){const r=o.run;if(!r||!['play','pause'].includes(o.mode)||!Core.set.guide)return;const t=o.now,q=secDe(r,t);let a='';
    if(r.L.lesson)a=t<r.S[0].t?'Primero lo hace Miga':q.auto?(t<q.fin?'Mírala':'¡Te toca!'):'';else if(t<r.S[0].t)a='';else if(!o.pit&&!r.mas&&t<q.t2)a=`Horneada ${r.S.indexOf(q)+1} de ${r.total}`;
    if(a)letrero(g,V,a)}
};
function aplasta(why){S.aplasta(Core.ac.currentTime);st.mal=now();st.mood=-1;st.until=now()+620;if(why)di(why,why.length>13?92:118,-150,why.length>13?19:21,'#ffd3df',.95)}
function letrero(g,V,a){const z=Math.min(27,V.W*.062),y=V.H-z*1.4;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=INK;g.fillStyle=CRE;g.font=`400 ${z}px Sniglet,"Trebuchet MS",sans-serif`;g.lineWidth=7;g.strokeText(a,V.W/2,y);g.fillText(a,V.W/2,y)}
Core.pon(G,{S,horneada,TRI,st,now});
}
/* ================ g9 ================ */
{
/* Cada tramo: t inicio, b segundos por tiempo, n compases, k tónica, E estornudos [en qué tiempo empieza, quién, falsa alarma].
   La separación entre los dos respiros es la misma que hay entre el segundo respiro y el estornudo.
   El colibrí es tan rápido que con dos no alcanzaba el tiempo de reaccionar: él da cuatro, igual de parejitos. */
const DATA={"sala": {"size": 0, "voces": 0}, "gripa": {"size": 0, "voces": 0}, "aire": {"size": 0, "voces": 0}, "clima": {"size": 0, "voces": 0}, "polvo": {"size": 0, "voces": 0}, "polen": {"size": 0, "voces": 0}, "epidemia": {"size": 0, "voces": 0}, "noche": {"size": 0, "voces": 0}}, BANCO={"m":{"Va0":[10.4855,0.507,55,0.03],"Va1":[11.0425,0.507,60,0.03],"Va2":[11.5995,0.507,65,0.03],"Vf0":[12.1565,0.462,55,0.03],"Vf1":[12.6685,0.462,60,0.03],"Vf2":[13.1805,0.462,65,0.03],"Vchu0":[13.6925,0.488,55,0.054],"Vchu1":[14.2305,0.488,60,0.054],"Vchu2":[14.7685,0.488,65,0.054],"Ea0":[15.3065,1.037,46,0.03],"Ea1":[16.3935,1.037,51,0.03],"Ea2":[17.4805,1.037,56,0.03],"Ef0":[18.5675,0.942,46,0.03],"Ef1":[19.5595,0.942,51,0.03],"Ef2":[20.5515,0.942,56,0.03],"Echu0":[21.5435,0.608,46,0.054],"Echu1":[22.2015,0.608,51,0.054],"Echu2":[22.8595,0.608,56,0.054],"Ca0":[23.5175,0.287,76,0.03],"Ca1":[23.8545,0.287,81,0.03],"Ca2":[24.1915,0.287,86,0.03],"Cf0":[24.5285,0.427,76,0.03],"Cf1":[25.0055,0.427,81,0.03],"Cf2":[25.4825,0.427,86,0.03],"Cchu0":[25.9595,0.347,76,0.054],"Cchu1":[26.3565,0.347,81,0.054],"Cchu2":[26.7535,0.347,86,0.054],"trompa":[27.1505,0.512,46,0.0],"pano":[27.7125,0.172,0,0.0],"salpica":[27.9345,0.512,0,0.0],"tsk":[28.4965,0.082,0,0.0],"pagina":[28.6285,0.412,0,0.0]}};
const {osc,hiss,kit,calm}=Core, az=a=>a[Math.random()*a.length|0];
const G_={V:[1,[0]],E:[2,[0]],C:[.5,[0],4],P:[1,[0,.5]],S:[1.5,[0]]}, RES=w=>G_[w][2]||2, NOM={V:'Vaca',E:'Elefante',C:'Colibrí',P:'Pato',S:'Perezoso'};
const RAIZ={V:[55,60,65],E:[46,51,56],C:[76,81,86],P:[65,70,75],S:[58,63,68]}, DURA={V:.42,E:.95,C:.2,P:.22,S:.6}, LADO={V:.45,E:-.45,C:.3,P:.35,S:-.35};
const cerca=(L,m)=>{let b=0;L.forEach((q,i)=>{if(Math.abs(q-m)<Math.abs(L[b]-m))b=i});return b};
const S={
  /* cada animal respira con su voz. que: a respira, f se desinfla, chu estornuda */
  voz(t,w,que,m,v,d){Core.silaba(t,w+que+cerca(RAIZ[w],m),m,v,d,false,LADO[w])},
  trompa(t,m){Core.silaba(t,'trompa',m,.5,.4,false,-.45)},
  pano(t,v){Core.muestra(t,'pano',0,v)}, salpica(t){Core.muestra(t,'salpica',0,.75);Core.muestra(t+.17,'tsk',0,.5)}, eh(t){osc(t,300,{to:220,d:.12,g:.12,w:'triangle'})}, pagina(t){Core.muestra(t,'pagina',0,.16)}
};
const PENT=[[0,2,4,7,9],[0,3,5,7,10]];
/* tres alturas que suben por la escala; si es falsa alarma, la segunda baja */
function alturas(w,k,men){const N=[],c=RAIZ[w][1];for(let m=c-14;m<c+16;m++)if(PENT[men].includes(((m-k)%12+12)%12))N.push(m);const i=cerca(N,c-3)+(Math.random()<.4?1:0);if(RES(w)===4)return [[N[i-2],N[i-1],N[i],N[i+1]],[N[i-1],N[i],N[i-2],N[i-4]],N[i+3]];return [N[i],N[i+1],N[i+3],N[Math.max(0,i-2)]]}
/* pega un estornudo a la partida: t0 primer respiro */
function estornudo(r,t0,b,w,falsa,k,men,auto){
  const [g,M]=G_[w],R=RES(w),A=alturas(w,k,men),a3=A[2],T=t0+R*g*b,d=Math.min(DURA[w],(M[1]||g)*b*.88),F={N:[]},B={t:t0,w,falsa,g:R/2*g*b,paso:g*b,R,T,fin:T+(M.at(-1))*b,b,auto};r.B.push(B);
  const suena=(t,que,m,v,dd)=>r.ev.push({t:t-.1,justo:1,f:z=>S.voz(z+.1,w,que,m,v,dd)});
  /* de cuatro en cuatro: suben hasta el estornudo. Si es falsa alarma, los dos últimos van para abajo, así que se sabe un tiempo antes */
  if(R===4)for(let i=0;i<4;i++)suena(t0+i*g*b,falsa&&i>2?'f':'a',A[falsa?1:0][i],falsa&&i>1?.42:.36+i*.09,falsa&&i>2?.4:d);
  else for(const o of M){const [a1,a2,,a4]=A;suena(t0+o*b,'a',a1,.62,d);suena(t0+(g+o)*b,falsa?'f':'a',falsa?a4:a2,falsa?.7:.78,falsa?.6:d)}
  if(falsa){r.notes.push({t:T,s:0,no:1,B,w,F});return}
  for(const o of M){const n={t:T+o*b,s:0,B,w,F,group:NOM[w]};if(auto)n.auto=true;F.N.push(n);r.notes.push(n);suena(n.t,'chu',a3,.8,Math.max(.22,d));if(w==='E')r.ev.push({t:n.t-.1,justo:1,f:z=>S.trompa(z+.1,a3-12)})}
}
/* ¿cabe otro estornudo? Dos golpes nunca caen juntos y dos respiros nunca se tapan. Es la misma regla con la que se hicieron las canciones */
const golpes=(s,w)=>G_[w][1].map(o=>s+RES(w)*G_[w][0]+o), respiros=(s,w)=>[...Array(RES(w)).keys()].flatMap(i=>G_[w][1].map(o=>s+i*G_[w][0]+o));
function cabe(E,s,w,fin,sep,max){const h=golpes(s,w);if(h.at(-1)>fin)return false;for(const [s2,w2] of E){const h2=golpes(s2,w2);if(h.some(a=>h2.some(b=>Math.abs(a-b)<sep-1e-6))||respiros(s,w).some(a=>respiros(s2,w2).some(b=>Math.abs(a-b)<.5-1e-6)))return false;if(w===w2&&!(s>=h2.at(-1)+(w==='P'?.5:0)||s2>=h.at(-1)+(w==='P'?.5:0)))return false}
  for(let q=0;q<=fin;q+=.5){let n=0;for(const [a,b] of[...E,[s,w]])if(a<=q&&q<golpes(a,b)[0])n++;if(n>max)return false}return true}
function llena(quien,fin,n,sep,max,falsas){const E=[];let k=0;for(let i=0;i<3000&&k<n;i++){const w=az(quien),s=Math.floor(Math.random()*fin*2)/2;if('VEP'.includes(w)&&s%1)continue;if(cabe(E,s,w,fin,sep,max)){const f=Math.random()<falsas?1:0;E.push([s,w,f]);k+=f?0:G_[w][1].length}}return E.sort((a,b)=>a[0]-b[0])}
const vacio=van=>({notes:[],ev:[],B:[],len:0,tail:1.2,van});
function build(L){
  const r=vacio(L.van);
  if(L.lesson){
    const b=L.b||.52,t0=.4+4*b;let t=t0;r.tail=.4;for(let i=0;i<4;i++)r.ev.push({t:.4+i*b,f:z=>kit.tick(z,i===0)});
    const pon=(z,auto)=>{const E=z.split(' ').map(x=>[+x.slice(1),x[0].toUpperCase(),x[0]!==x[0].toUpperCase()?1:0]);for(const [s,w,f] of E)estornudo(r,t+s*b,b,w,f,0,0,auto)};
    pon(L.demo,1);t+=L.nd*b;r.tu=t;pon(L.tu,0);t+=L.nt*b;r.len=t;
    for(let i=0;t0+i*b<t-.01;i++){const T=t0+i*b;r.ev.push({t:T,f:i%2?z=>kit.hat(z,.05):kit.kick});if(i%4===0)r.ev.push({t:T,f:z=>kit.bass(z,[48,45,41,43][(i/4|0)%4],b*1.6)})}
    return r;
  }
  if(L.endless)return sinFin(L,r);
  for(const s of L.data.secs)for(const [a,w,f] of s.E)estornudo(r,s.t+a*s.b,s.b,w,f,s.k,L.data.men);
  r.len=L.data.len-1.2;return r;
}
/* Abierto toda la noche: música grabada por tramos de ocho compases; quién estornuda y cuándo se inventa al jugar */
function sinFin(L,r){
  const T=L.data.secs,VEL=T.map(s=>60/s.b),NIV=[['V',2.2,1,1,0],['VE',2.6,1,1,0],['VEC',3.2,1,1,0],['VCP',3.6,1,1,0],['VECS',3.6,1,1,0],['VESCP',4,1,1,0],['VESCP',4,1,2,0],['VSCP',4.4,.5,2,0]];let j=0,t=0;r.poda=['B'];
  r.mas=()=>{const [p,k]=j<T.length?[j,0]:Core.otra(r,VEL,118,160,3),s=T[p],rit=2**(k/12),b=s.b/rit,[q,den,sep,max,fa]=j<NIV.length?NIV[j]:['VESCP',Math.min(5.6,4.4+j*.06),.5,j>16&&Math.random()<.4?3:2,j>12?Math.min(.15,.05+(j-12)*.02):0];r.ult=p;
    r.ev.push({t,justo:1,f:w=>Core.corte(w,L.buf,L.lead+s.t,4*s.n*s.b,rit)});for(const [a,w,f] of llena(q,31,den*4,sep,max,fa))estornudo(r,t+a*b,b,w,f,((s.k+k)%12+12)%12,L.data.men);j++;t+=4*s.n*b;r.len=t};
  return r;
}

/* ---------- dibujo ---------- */
const st={fx:[],mood:0,until:0,br:null,harta:0,moja:-9e9,hoja:-9e9,tapa:{}};
const now=()=>performance.now();
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const INK='#1c0a1a',PAP='#fff6e3',ROJ='#ff3fa4';
const t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const E=(g,c,x,y,a,b,r=0,w=4)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
const tubo=(g,c,w,fn)=>{l(g,INK,w+8,fn);l(g,c,w,fn)};
/* ojo de resfriado: párpado a medias; ap de apretado */
const ojo=(g,x,y,r,ap,piel,dx=0)=>{if(ap){l(g,INK,4.5,()=>{g.moveTo(x-r*.8,y-r*.4);g.lineTo(x+r*.5,y+r*.1);g.lineTo(x-r*.8,y+r*.6)});return}E(g,'#fff',x,y,r,r,0,3.6);E(g,INK,x+dx,y+r*.2,r*.38,r*.42,0,0);f(g,piel,()=>{g.ellipse(x,y-r*.35,r*1.02,r*.72,0,Math.PI,0)});l(g,INK,3.6,()=>{g.moveTo(x-r,y-r*.3);g.lineTo(x+r,y-r*.3)})};
/* DUNA. Feneca. Lee. (Origen: el centro de la mesa, a la altura de su orilla) */
function duna(g,sec,o={}){
  const m=o.mood||0,br=calm?0:Math.sin(sec*1.7)*1.4,mira=o.oreja||0,h=o.harta||0,moj=o.moja||0;
  // cola y cuerpo
  t_(g,'#f3c98e',5,()=>{g.moveTo(34,-20);g.bezierCurveTo(92,-14,104,-70+br*2,78,-92+br*2);g.bezierCurveTo(74,-60,58,-48,34,-52)});f(g,PAP,()=>{g.moveTo(80,-88+br*2);g.bezierCurveTo(92,-74,88,-58,78,-50);g.bezierCurveTo(76,-66,76,-76,80,-88+br*2)});
  t_(g,'#e9a92f',5.5,()=>{g.moveTo(-42,4);g.bezierCurveTo(-48,-40,-34,-72+br,-18,-80+br);g.lineTo(18,-80+br);g.bezierCurveTo(34,-72+br,48,-40,42,4)});l(g,'#c98a1c',3.5,()=>{for(const x of[-22,-8,8,22]){g.moveTo(x*.7,-68+br);g.lineTo(x*1.2,-6)}});
  t_(g,'#e9a92f',5,()=>g.roundRect(-21,-94+br,42,20,8));l(g,'#c98a1c',3,()=>{for(const x of[-11,0,11]){g.moveTo(x,-90+br);g.lineTo(x,-79+br)}});
  l(g,INK,11,()=>g.arc(0,-98+br,27,.35,Math.PI-.35));l(g,NEO.C.li,4.6,()=>g.arc(0,-98+br,27,.35,Math.PI-.35));for(const e of[-1,1])E(g,NEO.C.li,e*27,-86+br,7,10,e*.25,4);
  g.save();g.translate(0,-112+br);g.rotate(m<0?0:-.03+mira*.03);
  // orejotas: giran hacia quien va a estornudar aunque ella no lo voltee a ver
  for(const e of[-1,1]){g.save();g.translate(e*25,-20);g.rotate(e*.42+mira*.2+(m<0?e*.55:0)+(st.br&&now()-st.br.t<160?e*.08:0));t_(g,'#f3c98e',5.5,()=>{g.moveTo(-17,8);g.bezierCurveTo(-27,-34,-12,-74,2,-84);g.bezierCurveTo(18,-68,28,-30,17,10);g.closePath()});f(g,'#ff9f98',()=>{g.moveTo(-9,3);g.bezierCurveTo(-16,-30,-7,-56,2,-66);g.bezierCurveTo(12,-52,17,-26,10,4)});l(g,PAP,4,()=>{g.moveTo(-6,2);g.lineTo(-4,-16);g.moveTo(2,3);g.lineTo(3,-14)});g.restore()}
  t_(g,'#f3c98e',5.5,()=>{g.moveTo(-41,-6);g.bezierCurveTo(-40,-38,40,-38,41,-6);g.bezierCurveTo(40,14,16,24,0,30);g.bezierCurveTo(-16,24,-40,14,-41,-6)});f(g,PAP,()=>{g.moveTo(-34,4);g.bezierCurveTo(-20,-4,-8,4,0,10);g.bezierCurveTo(8,4,20,-4,34,4);g.bezierCurveTo(22,20,10,23,0,27);g.bezierCurveTo(-10,23,-22,20,-34,4)});
  t_(g,'#f3c98e',4,()=>{g.moveTo(-9,-33);g.quadraticCurveTo(-13,-46-moj*4,-3,-43);g.quadraticCurveTo(0,-54-moj*6,6,-42);g.quadraticCurveTo(14,-45,9,-33)});
  E(g,INK,0,13,6,4.4,0,0);
  // ojos y lentes
  const cho=m<0?.16:0;for(const e of[-1,1]){const X=e*18;if(m<0){E(g,'#fff',X,-5,12,9,0,0);E(g,INK,X,-4,3.6,3.8,0,0);f(g,'#f3c98e',()=>g.rect(X-14,-20,28,11));l(g,INK,4.5,()=>{g.moveTo(X-12,-9+(e<0?-1:1)*(h>1?-3:0));g.lineTo(X+12,-9+(e<0?1:-1)*(h>1?-3:0))})}else{E(g,'#fff',X,-3,11,10,0,0);E(g,INK,X+(o.lee||0)*2.4,2.5,4,4,0,0);f(g,'#f3c98e',()=>g.rect(X-13,-17,26,15));l(g,INK,4.5,()=>{g.moveTo(X-10,-2);g.lineTo(X+10,-2)});if(m>0&&e>0)l(g,INK,4,()=>{g.moveTo(X-9,-20);g.quadraticCurveTo(X,-26,X+9,-21)})}}
  g.save();g.rotate(cho);l(g,INK,4,()=>{for(const e of[-1,1]){g.moveTo(e*18+15.5,-3);g.arc(e*18,-3,15.5,0,7)}g.moveTo(-3,-5);g.quadraticCurveTo(0,-8,3,-5);g.moveTo(-33,-5);g.lineTo(-40,-9);g.moveTo(33,-5);g.lineTo(40,-9)});g.restore();
  l(g,INK,3.6,()=>{if(m<0){g.moveTo(-7,22);g.lineTo(7,20)}else{g.moveTo(-6,20.5);g.quadraticCurveTo(0,22.5,m>0?8:6,m>0?18:20.5)}});
  if(moj>0)for(const [x,y] of[[-34,-22],[30,-28],[-24,14],[36,6],[2,-34]])t_(g,'#a8e3ff',2.8,()=>{const Y=y+(1-moj)*22;g.moveTo(x,Y-7);g.quadraticCurveTo(x+6,Y+2,x,Y+4);g.quadraticCurveTo(x-6,Y+2,x,Y-7)});
  if(h>1&&m<0){l(g,ROJ,4.5,()=>{const x=36,y=-38;g.moveTo(x-7,y-3);g.lineTo(x-3,y-3);g.lineTo(x-3,y-8);g.moveTo(x+3,y-8);g.lineTo(x+3,y-3);g.lineTo(x+8,y-3);g.moveTo(x-7,y+3);g.lineTo(x-3,y+3);g.lineTo(x-3,y+8);g.moveTo(x+3,y+8);g.lineTo(x+3,y+3);g.lineTo(x+8,y+3)})}
  if(h>2&&m<0)for(const e of[-1,1]){const u=(sec*2+e*.25+1)%1;g.globalAlpha=1-u;E(g,'#fff',e*(50+u*20),-34-u*20,6+u*7,5+u*6,0,3);g.globalAlpha=1}
  g.restore();
}
/* el libro va encima de todo lo de ella, con las dos patas... bueno, con una */
function libro(g,sec,titulo,o={}){
  const u=Math.min(1,(now()-st.hoja)/380);g.save();g.translate(0,-4);
  t_(g,PAP,4,()=>{g.moveTo(-50,-52);g.quadraticCurveTo(-24,-60,0,-50);g.quadraticCurveTo(24,-60,50,-52);g.lineTo(50,-2);g.lineTo(-50,-2);g.closePath()});if(u<1){const a=Math.cos(u*Math.PI);t_(g,'#fff',3.5,()=>{g.moveTo(0,-50);g.quadraticCurveTo(a*24,-76,a*46,-60);g.lineTo(a*46,-10);g.lineTo(0,-4)})}
  t_(g,'#2f6f8f',5,()=>{g.moveTo(-56,-46);g.lineTo(-4,-42);g.lineTo(-4,6);g.lineTo(-56,2);g.closePath();g.moveTo(56,-46);g.lineTo(4,-42);g.lineTo(4,6);g.lineTo(56,2);g.closePath()});t_(g,'#245a75',4,()=>g.rect(-5,-43,10,49));l(g,'#8fd0e8',2.5,()=>{g.moveTo(49,-38);g.lineTo(11,-35);g.lineTo(11,-3);g.lineTo(49,-6);g.closePath()});
  g.fillStyle=PAP;g.textAlign='center';g.textBaseline='middle';g.font=`400 ${Math.min(14,68/titulo.length)}px Caprasimo,Georgia,serif`;g.fillText(titulo,-26,-21);g.restore();
  const e=o.lado||-1;for(const y of[-30,-20,-10])E(g,'#f3c98e',e*57,y,8,5.6,-e*.1,3.8);
}
/* ELEFANTE: r respiro, e estornudo, z alivio */
function elefante(g,sec,o={}){
  const r=o.r||0,e=o.e||0,b=calm?0:Math.sin(sec*1.3)*1.5;g.save();g.translate(e*16,0);
  t_(g,'#8f86b5',6,()=>{g.moveTo(-74,10);g.bezierCurveTo(-82,-50,-52,-78,-6,-78);g.bezierCurveTo(34,-78,56,-40,54,10)});t_(g,'#2fe6ff',4.5,()=>{g.moveTo(-8,-46);g.lineTo(-30,-60);g.lineTo(-30,-32);g.closePath();g.moveTo(-8,-46);g.lineTo(14,-60);g.lineTo(14,-32);g.closePath()});E(g,'#2fe6ff',-8,-46,6,7,0,4);
  g.save();g.translate(-8,-104+b);g.rotate(-r*.2+e*.22);g.scale(1+r*.07,1+r*.07);
  for(const [x,k] of[[-46,1],[34,-1]]){g.save();g.translate(x,-10);g.rotate(k*(.1+r*.12+(calm?0:Math.sin(sec*2)*.04)));t_(g,'#8f86b5',5.5,()=>{g.moveTo(0,-34);g.bezierCurveTo(-k*62,-52,-k*66,34,-k*8,38);g.closePath()});f(g,'#e6a6bd',()=>{g.moveTo(-k*4,-20);g.bezierCurveTo(-k*42,-34,-k*46,20,-k*8,24)});g.restore()}
  t_(g,'#a29ac6',6,()=>{g.moveTo(-50,-2);g.bezierCurveTo(-52,-62,42,-62,42,-4);g.bezierCurveTo(42,28,16,40,-4,40);g.bezierCurveTo(-28,40,-50,26,-50,-2)});
  const T=r>0||e>0?[[8,4],[46,26-r*40],[64-r*30+e*24,20-r*78+e*46],[62-r*34+e*42,-14*r+e*8+22]]:[[8,4],[36,30],[34,58],[52,60]];const ruta=()=>{g.moveTo(...T[0]);g.bezierCurveTo(...T[1],...T[2],...T[3])};l(g,INK,34,ruta);l(g,'#a29ac6',25,ruta);l(g,'#7d74a6',2.5,()=>{for(const u of[.35,.5,.65,.8]){const a=1-u,x=a*a*a*T[0][0]+3*a*a*u*T[1][0]+3*a*u*u*T[2][0]+u*u*u*T[3][0],y=a*a*a*T[0][1]+3*a*a*u*T[1][1]+3*a*u*u*T[2][1]+u*u*u*T[3][1];g.moveTo(x-6,y-5);g.quadraticCurveTo(x+2,y,x+4,y+7)}});E(g,'#ff9fa8',T[3][0]+5,T[3][1],7,9.5,.2,4);
  ojo(g,-22,-10,9,r>.7||e>.1,'#a29ac6',2);ojo(g,14,-12,9,r>.7||e>.1,'#a29ac6',2);f(g,'#f08fa0',()=>{g.ellipse(-30,8,8,5,0,0,7)});t_(g,PAP,4,()=>{g.moveTo(-18,22);g.quadraticCurveTo(-12,40,4,38);g.quadraticCurveTo(-4,30,-4,20)});g.restore();g.restore();
}
/* VACA, del otro lado, mira hacia la izquierda */
function vaca(g,sec,o={}){
  const r=o.r||0,e=o.e||0,b=calm?0:Math.sin(sec*1.6+1)*1.4;g.save();g.translate(-e*18,0);
  t_(g,PAP,6,()=>{g.moveTo(-46,10);g.bezierCurveTo(-46,-44,-26,-66,8,-66);g.bezierCurveTo(48,-66,64,-36,64,10)});f(g,'#6b4033',()=>{g.ellipse(38,-28,18,24,.3,0,7)});t_(g,ROJ,4.5,()=>{g.moveTo(-34,-56);g.quadraticCurveTo(4,-38,40,-58);g.lineTo(44,-42);g.quadraticCurveTo(4,-20,-38,-40)});t_(g,ROJ,4.5,()=>{g.moveTo(-6,-34);g.lineTo(-14,2);g.lineTo(6,4);g.lineTo(10,-34)});
  g.save();g.translate(2,-96+b);g.rotate(r*.24-e*.26);g.scale(1+r*.08,1+r*.08);
  for(const k of[-1,1]){t_(g,'#e9d4b0',4.5,()=>{g.moveTo(k*20,-36);g.quadraticCurveTo(k*36,-46,k*32,-62);g.quadraticCurveTo(k*18,-56,k*10,-40)});t_(g,k<0?PAP:'#6b4033',5,()=>{g.moveTo(k*32,-24);g.quadraticCurveTo(k*64,-34+r*6,k*66,-12+r*8);g.quadraticCurveTo(k*46,-4,k*32,-12)})}
  t_(g,PAP,6,()=>{g.moveTo(-36,-22);g.bezierCurveTo(-34,-50,34,-50,36,-22);g.lineTo(32,14);g.lineTo(-32,14);g.closePath()});f(g,'#6b4033',()=>{g.moveTo(6,-41);g.bezierCurveTo(30,-42,35,-26,33.5,-4);g.quadraticCurveTo(12,-4,6,-41)});
  if(e>.05)t_(g,'#7a1838',4.5,()=>g.ellipse(-8,38,20,10+e*9,0,0,7));t_(g,'#ffaebb',5.5,()=>{g.ellipse(-4,18,41,22+r*2,0,0,7)});for(const k of[-1,1])E(g,INK,-4+k*16,14,5+r*2.5,4+r*2.5,0,0);if(e<=.05)l(g,INK,4,()=>{g.moveTo(-18,29);g.quadraticCurveTo(-4,r>.4?24:33,10,29)});
  ojo(g,-15,-17,8.5,r>.7||e>.1,PAP,-2);ojo(g,18,-17,8.5,r>.7||e>.1,'#6b4033',-2);g.restore();g.restore();
}
/* PATO con impermeable */
function pato(g,sec,o={}){
  const r=o.r||0,e=o.e||0,b=calm?0:Math.sin(sec*2.2+2);g.save();g.translate(-e*10,0);
  for(const x of[-10,10])t_(g,'#ff9a3c',3.8,()=>g.ellipse(x,1,11,5,0,0,7));t_(g,'#ffcf3f',5,()=>{g.moveTo(-26,-2);g.bezierCurveTo(-32,-34,-16,-46,0,-46);g.bezierCurveTo(18,-46,34,-32,28,-2);g.closePath()});l(g,'#d99c12',3,()=>{g.moveTo(-3,-42);g.lineTo(-3,-6)});for(const y of[-32,-20])E(g,INK,4,y,2.2,2.2,0,0);t_(g,'#ffcf3f',4.5,()=>{g.moveTo(18,-34);g.quadraticCurveTo(38-r*4,-24-r*10,30,-10);g.quadraticCurveTo(20,-14,16,-22)});
  g.save();g.translate(-2,-62+b);g.rotate(r*.3-e*.32);g.scale(1+r*.12,1+r*.12);t_(g,'#2f9a63',5,()=>g.ellipse(0,0,21,20,0,0,7));t_(g,'#ffcf3f',4.5,()=>{g.moveTo(-21,-6);g.quadraticCurveTo(-18,-28,2,-29);g.quadraticCurveTo(22,-28,25,-4);g.quadraticCurveTo(4,-16,-21,-6)});
  const a=e>.05?9:r*3;t_(g,'#ff9a3c',4,()=>{g.moveTo(-14,5);g.quadraticCurveTo(-34,3+a,-38,9+a);g.quadraticCurveTo(-26,14+a,-13,12)});t_(g,'#ff9a3c',4,()=>{g.moveTo(-13,-2);g.quadraticCurveTo(-32,-6-a*.4,-41,3-a*.5);g.quadraticCurveTo(-26,9,-13,8)});ojo(g,-3,-3,6.5,r>.7||e>.1,'#2f9a63',-1.5);g.restore();g.restore();
}
/* COLIBRÍ */
function colibri(g,sec,o={}){
  const r=o.r||0,e=o.e||0,b=calm?0:Math.sin(sec*3.4)*5;g.save();g.translate(-e*12,b);const a=calm?.4:Math.sin(sec*46);
  for(const k of[-1,1]){g.save();g.translate(8,-4);g.rotate(-.9+k*.35+a*.55*k);g.globalAlpha=.85;t_(g,'#bff0e4',3.8,()=>g.ellipse(22,0,27,9,0,0,7));g.globalAlpha=1;g.restore()}
  t_(g,'#12806f',4,()=>{g.moveTo(12,14);g.lineTo(34,34);g.lineTo(22,36);g.lineTo(4,20)});E(g,'#2cc2a3',4,6,17,20+r*4,-.35,4.6);f(g,PAP,()=>g.ellipse(-1,11,9,11,-.35,0,7));
  g.save();g.translate(-6,-14);g.rotate(r*.35-e*.3);g.scale(1+r*.14,1+r*.14);t_(g,INK,2,()=>{g.moveTo(-10,-3);g.lineTo(-44,2);g.lineTo(-10,4)});E(g,'#2cc2a3',0,0,15,14,0,4.6);t_(g,'#e0488a',3.8,()=>{g.moveTo(-10,9);g.quadraticCurveTo(2,18,13,7);g.lineTo(15,14);g.quadraticCurveTo(2,26,-12,16)});ojo(g,-2,-2,5.6,r>.7||e>.1,'#2cc2a3',-1);g.restore();g.restore();
}
/* PEREZOSO, colgado de una mano */
function perezoso(g,sec,o={}){
  const r=o.r||0,e=o.e||0,w=calm?0:Math.sin(sec*.9)*.06;g.save();g.rotate(w+r*.12-e*.2);
  tubo(g,'#8c6f56',13,()=>{g.moveTo(0,0);g.quadraticCurveTo(-6,42,-14,74)});for(const x of[-7,0,7])l(g,INK,5,()=>{g.moveTo(x,6);g.quadraticCurveTo(x,-8,x+5,-9)});
  g.translate(-4,112);t_(g,'#8c6f56',5.5,()=>{g.moveTo(-26,-26);g.bezierCurveTo(-34,10,-32,44,-4,48);g.bezierCurveTo(28,46,32,8,24,-26)});E(g,'#c9a98a',-2,18,15,20,0,0);tubo(g,'#8c6f56',12,()=>{g.moveTo(20,-8);g.quadraticCurveTo(40,10+r*4,34,34)});tubo(g,'#8c6f56',11,()=>{g.moveTo(-14,42);g.lineTo(-18,60);g.moveTo(12,42);g.lineTo(14,60)});
  g.save();g.translate(2,-30);g.rotate(-r*.24+e*.3);g.scale(1+r*.08,1+r*.08);E(g,'#8c6f56',0,0,31,26,0,5.5);E(g,'#f0dcbc',2,3,23,18,0,0);for(const k of[-1,1])f(g,'#5d4636',()=>g.ellipse(2+k*12,1,8,5.4,k*.45,0,7));for(const k of[-1,1]){if(r>.7||e>.1)l(g,PAP,3.6,()=>{g.moveTo(2+k*12-4,-1);g.lineTo(2+k*12+3,2);g.lineTo(2+k*12-4,4)});else{E(g,PAP,2+k*12,2,3.6,2.6,0,0)}}E(g,INK,3,9,5.5+r*1.5,4+r*1.5,0,0);if(e>.05)E(g,'#7a1838',4,18,7,5+e*3,0,3.6);else l(g,INK,3.4,()=>{g.moveTo(-6,15);g.quadraticCurveTo(3,20,12,14)});t_(g,'#8c6f56',4,()=>{g.moveTo(-10,-23);g.lineTo(-4,-34);g.lineTo(1,-24);g.lineTo(9,-33);g.lineTo(11,-21)});g.restore();g.restore();
}
const QUI={E:[elefante,-158,-58],V:[vaca,158,-58],P:[pato,86,-46],C:[colibri,92,-262],S:[perezoso,-86,-352]};
/* a dónde tiene que llegar el pañuelo */
const NAR={E:[-88,-134],V:[118,-138],P:[48,-108],C:[50,-272],S:[-80,-262]};
const VE={cx:0,s:1};
const LUZ={sala:['#6d1f3a','#7d2a47'],gripa:['#1f5a56','#29706a'],aire:['#24506f','#2f6386'],clima:['#6b2f55','#7f3d66'],polen:['#7a5a1c','#91702b'],polvo:['#4a3a63','#5b4a78'],epidemia:['#2a2036','#382b47'],noche:['#1d2f5c','#284075'],prac:['#6d1f3a','#7d2a47']}, TIT={sala:'SHHH',gripa:'GÉRMENES',aire:'ABRÍGATE',clima:'PARAGUAS',polen:'FLORES',polvo:'TOMO 9',epidemia:'CALMA',noche:'INSOMNIO',prac:'BÁSICO'};
function mover(o){const d=o.dt;for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;q.x+=(q.vx||0)*d;q.y+=(q.vy||0)*d;if(q.gv)q.vy+=q.gv*d;if(q.v<=0)st.fx.splice(i,1)}
  const r=o.run;if(!r)return;const t=r.now;
  /* la letra de cada respiro */
  for(const B of r.B){if(B.t>t)break;if(B.v>=2||t-B.t>4)continue;const [x,y]=NAR[B.w];if(!B.v&&t>=B.t){B.v=1;if(Core.set.guide&&!r.L.ciego)letra(B.w==='P'||B.R>2?'a-a…':'a…',x,y,17)}if(B.v===1&&t>=B.t+B.g){B.v=2;if(Core.set.guide&&!r.L.ciego)letra(B.falsa?'ah…':B.w==='P'||B.R>2?'¡a-a…!':'¡aa…!',x,y,B.falsa?17:24,B.falsa?70:-60)}}}
const letra=(txt,x,y,z,vy=-46)=>st.fx.push({txt,x:x+(x<0?(y<-200?-52:16):(y<-200?62:-16)),y:y-26,z,c:PAP,v:.6,m:.6,vy});
/* en qué anda cada quien: r cuánto aire trae, e estornudo, z alivio */
function anda(r,w,t){const B=r.B.findLast(q=>q.w===w&&q.t<=t);if(!B)return {};if(B.R>2&&t<B.T&&!(B.falsa&&t>=B.t+B.g)){const i=Math.floor((t-B.t)/B.paso),u=Math.min(1,(t-B.t-i*B.paso)/.07);return {r:Math.min(1,.25*(i+u))}}if(t<B.t+B.g)return {r:.45*Math.min(1,(t-B.t)/.12)};if(B.falsa){const u=t-B.t-B.g;return {r:Math.max(0,.45-u*1.6),z:u<.7?1:0}}if(t<B.T)return {r:.45+.55*Math.min(1,(t-B.t-B.g)/.14)};const u=t<B.fin-.02?t-B.T:t-B.fin;return {e:Math.max(0,1-u/.26),r:t<B.fin-.02?Math.max(0,.6-u*2):0}}
function draw(g,V,o){
  const {W,H}=V,r=o.run,t=r?r.now:0,sec=o.sec,N=r?r.L:G.levels[o.look]||G.levels[0],C=LUZ[N.id]||LUZ.prac;mover(o);
  const s=VE.s=Math.max(.3,Math.min(1.5,W/468,(V.floor-V.top)/372)),cx=VE.cx=W/2,hw=W/2/s+4,alto=V.floor/s;
  g.fillStyle='#2a0716';g.fillRect(0,0,W,H);g.save();g.translate(cx,V.floor);g.scale(s,s);const van=r?r.van:N.van||'VECPS',bo=calm?0:NEO.p*2.6;
  f(g,'#340a1d',()=>{for(let x=-Math.ceil(hw/44)*44;x<hw;x+=44)g.rect(x,-alto,22,alto)});
  // la puerta del fondo: del otro lado está la fiesta y la luz se cuela por la orilla
  {const co=NEO.TODOS[(calm?0:Math.floor(NEO.x)%6+6)%6],pu=()=>g.roundRect(-62,-276,124,222,[14,14,0,0]);g.globalAlpha=.2+.35*NEO.p;f(g,co,()=>{g.moveTo(-60,-60);g.lineTo(60,-60);g.lineTo(150,0);g.lineTo(-150,0)});g.globalAlpha=1;NEO.tubo(g,co,7,pu,.35+.65*NEO.p);t_(g,'#1c0510',4,()=>g.roundRect(-56,-270,112,216,[10,10,0,0]));l(g,'#45122a',4,()=>{g.roundRect(-42,-256,84,88,6);g.roundRect(-42,-156,84,92,6)})}
  // libreros: los lomos son el ecualizador, y todo brinca tantito con cada golpe de al lado
  const LO=['#ff3f78','#ffb02e','#2fb8a8','#5a7dff','#ff7a4a','#a8c93a','#c98bff'];
  for(const e of[-1,1])for(let q=0;q<Math.ceil((hw-96)/104);q++){const x=e*(152+q*104);t_(g,'#4d1a38',5,()=>g.rect(x-50,-alto+(r?0:V.top/s-6),100,alto));for(let k=0;k<16;k++){const y=-70-k*66;if(y<-alto+(r?0:V.top/s)-10)break;f(g,'#1d0713',()=>g.rect(x-43,y-54,86,54));let b=x-41;for(let i=0;b<x+34;i++){const h=NEO.ran(i+q*9,k+e+4),an=9+h*6,al=14+34*NEO.eq(i+q*13+k*5+(e>0?60:0));g.globalAlpha=.62;f(g,LO[(h*97|0)%7],()=>g.rect(b,y-al-bo,Math.min(an,x+41-b)-1.8,al));g.globalAlpha=1;f(g,'#fff6e3',()=>g.rect(b,y-al-bo,Math.min(an,x+41-b)-1.8,2.6));b+=an}t_(g,'#6e2750',4,()=>g.rect(x-50,y,100,8))}}
  if(alto>(r?330:300)+(r?0:V.top/s)){const y=-316;l(g,INK,3.5,()=>{g.moveTo(-34,y-30);g.lineTo(-34,-alto);g.moveTo(34,y-30);g.lineTo(34,-alto)});t_(g,'#1c0510',5,()=>g.roundRect(-68,y-35,136,42,8));NEO.tubo(g,'#ff2f5e',3.4,()=>g.roundRect(-62,y-30,124,32,6),.8);NEO.letras(g,'SILENCIO',0,y-13,'400 21px Caprasimo,Georgia,serif','#ff4f6d',.9)}
  if(van.includes('S')){t_(g,'#c98a4b',4.5,()=>g.roundRect(-150,-361,128,9,4))}
  const m=now()<st.until?st.mood:0,moj=Math.max(0,1-(now()-st.moja)/1500),B=r?r.B.findLast(q=>q.t+q.g<=t&&t<q.T+.12&&!q.falsa):null,ore=B?Math.sign(NAR[B.w][0])*(Math.abs(NAR[B.w][0])>70?1:.6):0;
  st.ore=(st.ore||0)+(ore-(st.ore||0))*Math.min(1,o.dt*14);
  const pinta=w=>{const [fn,x,y]=QUI[w];g.save();g.translate(x,y);const a=r?anda(r,w,t):demo(w,sec);if(w==='P')g.scale(1.12,1.12);if(w==='C')g.scale(1.15,1.15);fn(g,sec,a);if(r&&r.L.ciego)periodico(g,w,a);g.restore()};
  for(const w of'ESV')if(van.includes(w))pinta(w);
  g.save();g.translate(0,-50);duna(g,sec,{mood:m,oreja:st.ore,harta:st.harta,moja:moj,lee:calm?0:Math.sin(sec*.8)});g.restore();
  // mesa
  t_(g,'#8a2a58',5.5,()=>g.rect(-hw-10,-58,hw*2+20,22));f(g,'#c2447e',()=>g.rect(-hw-10,-54,hw*2+20,5));t_(g,'#451232',5,()=>g.rect(-hw-10,-36,hw*2+20,H));f(g,'#380d28',()=>{for(let x=-Math.ceil(hw/120)*120;x<hw;x+=120)g.rect(x+8,-22,104,H)});l(g,INK,3,()=>{for(let x=-Math.ceil(hw/120)*120;x<hw;x+=120)g.rect(x+8,-22,104,H)});
  // taza, libros apilados
  g.save();g.translate(-96,-46-bo*1.6);for(const [y,c,a] of[[0,'#3f8f8a',0],[-12,'#e9b84a',4],[-24,'#d8413f',-3]])t_(g,c,4,()=>g.roundRect(-26+a,y-10,52,11,2));t_(g,PAP,4,()=>{g.moveTo(-13,-50);g.lineTo(13,-50);g.lineTo(10,-35);g.lineTo(-10,-35);g.closePath()});l(g,INK,3.5,()=>g.arc(15,-43,5,-1.3,1.4));if(!calm)l(g,'#ffffff88',3,()=>{for(const x of[-4,5]){g.moveTo(x,-56);g.quadraticCurveTo(x+5*Math.sin(sec*2+x),-63,x,-71)}});g.restore();
  const bz=brazo();manga(g,bz);g.save();g.translate(0,-46);libro(g,sec,TIT[N.id]||'SHHH',{lado:-bz.e});g.restore();
  for(const w of'CP')if(van.includes(w))pinta(w);
  panuelo(g,bz);part(g);g.restore();
}
/* en el menú se turnan para casi estornudar */
const demo=(w,sec)=>{const i='VECPS'.indexOf(w),u=(sec*.9+i*1.1)%5.5;return u<.4?{r:.45}:u<.9?{r:.95}:u<1.2?{e:1-(u-.9)/.3}:{}};
/* en Epidemia todos se esconden detrás del periódico: hay que oírlos */
function periodico(g,w,a){const [x,y,k]={E:[14,-100,1.25],V:[-6,-92,1.15],P:[-8,-52,.66],C:[-10,-8,.56],S:[-2,84,.8]}[w],q=(a.r||0)*3;g.save();g.translate(x-(a.e||0)*8,y);g.rotate((x>0?.04:-.04)+(calm?0:Math.sin(a.r*40)*.02*q));g.scale(k,k);t_(g,'#e9e2d2',5,()=>{g.moveTo(-56,-40);g.lineTo(0,-34);g.lineTo(56,-40);g.lineTo(56,38);g.lineTo(0,44);g.lineTo(-56,38);g.closePath()});l(g,INK,3,()=>{g.moveTo(0,-34);g.lineTo(0,44)});g.fillStyle=INK;g.font='400 13px Caprasimo,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('¡ACHÚ!',-28,-25);l(g,'#8b8296',2.5,()=>{for(let i=0;i<5;i++){g.moveTo(-49,-10+i*9);g.lineTo(-9,-7+i*9);g.moveTo(9,-24+i*12);g.lineTo(49,-27+i*12)}});g.restore()}
/* el brazo se estira solo. Ella no voltea. El pañuelo se queda en la pata que lo usó y la otra detiene el libro (e: 1 derecha, -1 izquierda) */
function brazo(){
  const q=st.br,u=q?(now()-q.t)/1000:9,k=u<.055?u/.055:u<.24?1:Math.max(0,1-(u-.24)/.16),e=q&&NAR[q.w][0]<0?-1:1,rx=e*72,ry=-62;let X=rx,Y=ry;if(k>0){const [a,b]=NAR[q.w];X=rx+(a-rx)*k;Y=ry+(b-ry)*k}
  return {u,k,e,X,Y};
}
/* la manga: sale del hombro y va por detrás del libro. Al estirarse rodea la cabeza en vez de cruzarla */
function manga(g,{k,e,X,Y}){const ox=e*27,oy=-119,alto=Math.max(0,Math.min(1,(-150-Y)/90));tubo(g,'#e9a92f',11,()=>{g.moveTo(ox,oy);g.quadraticCurveTo(k>0?(ox+X)/2+e*(10+alto*34):e*64,k>0?(oy+Y)/2+12*(1-alto)+alto*26:-104,X,Y)})}
function panuelo(g,{u,k,e,X,Y}){
  g.save();g.translate(X,Y);g.scale(k>0?1.25:.9,k>0?1.25:.9);if(k>0)g.rotate(Math.sin(u*60)*.05);t_(g,'#ffffff',4,()=>{g.moveTo(-20,-12);g.quadraticCurveTo(-8,-22,2,-15);g.quadraticCurveTo(14,-24,21,-9);g.quadraticCurveTo(26,4,17,13);g.quadraticCurveTo(6,22,-4,14);g.quadraticCurveTo(-18,20,-21,6);g.quadraticCurveTo(-27,-4,-20,-12)});l(g,'#b9c6e0',2.8,()=>{g.moveTo(-10,-6);g.quadraticCurveTo(0,2,10,-5);g.moveTo(-6,8);g.quadraticCurveTo(2,3,9,8)});E(g,'#f3c98e',-e*9,3,8.5,7,0,4);g.restore();
}
function part(g){for(const q of st.fx){const k=Math.max(0,q.v/q.m);g.globalAlpha=Math.min(1,k*2.4);if(q.txt){g.font=`400 ${q.z}px Caprasimo,"Cooper Black",Georgia,serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y)}else t_(g,q.c,2.6,()=>g.ellipse(q.x,q.y,q.r,q.r*1.2,Math.atan2(q.vy,q.vx)+1.57,0,7));g.globalAlpha=1}}
const di=(txt,x,y,z,c=PAP,v=.8)=>st.fx.push({txt,x,y,z,c,v,m:v,vy:-30});
const NIV=[['sala','Sala de lectura','Una vaca y un elefante, por turnos','Fácil','sin sorpresas','#f0b23e','VE'],['gripa','Temporada de gripe','El colibrí respira cuatro veces y el pato va doble','Media','de a uno','#7cc4a4','VECP'],['aire','Corriente de aire','Se despierta el perezoso, pero van de a uno','Difícil','de a uno','#8fc7e8','VECPS'],['clima','Cambio de clima','Uno empieza antes de que acabe el otro','Difícil','de a dos','#f08fb0','VECPS'],['polvo','Polvo de archivo','Encimados y más seguidos','Muy difícil','de a dos','#a99be0','VECPS'],['polen','Alergia al polen','A veces solo era falsa alarma','Imposible','falsas alarmas','#e98a4a','VECPS'],['epidemia','Epidemia','Falsas alarmas, y todos detrás de su periódico','Imposible','puro oído','#231527','VECPS'],['noche','Abierto toda la noche','Llega quien quiere, cuando quiere','','Sin fin','#7db4f0','VECPS']]
  .map(([id,name,note,niv,sub,color,van])=>({id,name,note,niv,sub,color,van,ink:INK,song:id+'.mp3',data:DATA[id],endless:id==='noche',ciego:id==='epidemia'}));
const LEC=[['La vaca','Respira, respira y estornuda. Los tres van igual de separados',{demo:'V0 V4',nd:8,tu:'V0 V4 V8 V10 V12',nt:16,van:'V'}],['El elefante','Lo mismo, pero se toma su tiempo',{demo:'E0',nd:8,tu:'E0 E8 E12',nt:18,van:'E',b:.5}],['El colibrí','Cuatro respiritos rapidísimos, parejitos, y ahí cae',{demo:'C0 C4',nd:8,tu:'C0 C4 C8 C10 C12',nt:16,van:'C',b:.54}],['El pato','Respira doble, así que estornuda doble',{demo:'P0 P4',nd:8,tu:'P0 P4 P8 P12',nt:16,van:'P'}],['El perezoso','Ni rápido ni lento: cae donde le da la gana, pero parejo',{demo:'S0 S4',nd:8,tu:'S0 S4 S8 S12',nt:16,van:'S'}],['Falsa alarma','Si los respiros bajan en vez de subir, ya se le pasó. No toques',{demo:'V0 v4',nd:8,tu:'v0 V4 V8 v12 E16 e20',nt:26,van:'VE'}]];
const G={
  id:'salud',name:'¡Salud!',night:'20,10,22',floor:.86,songVol:.4,avisoArriba:1,
  bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: en una biblioteca, una zorrita del desierto de orejas enormes lee sentada a la mesa, rodeada de animales resfriados que están a punto de estornudar',intro:'Todos están resfriados y Duna solo quiere leer. Oye los respiros: el estornudo cae a la misma distancia. Toca justo ahí para taparlo con el pañuelo.',
    dark:'Se fue la luz',learn:'Práctica',quit:'Salir de la biblioteca',other:'Elegir otra canción',guide:'Mostrar las letras de los respiros',
    learnp:'Primero lo hace Duna sola y después te toca. No hay que aprenderse nada: la separación entre los respiros te dice cuándo cae el estornudo.',learnend:'Un truco: cuenta "uno, dos" con los respiros y toca en el "tres". Con el colibrí cuenta hasta cuatro y toca en el "cinco".',
    ranks:['Ni una gota','Leyó casi todo el capítulo','Libro húmedo','Se corrió toda la tinta','Hay que secar la biblioteca'],count:(a,b)=>`Tapaste ${a} de ${b} estornudos.`,help:'En Práctica puedes conocer a cada quien por separado.',burnt:n=>n===1?'Le tapaste la nariz a alguien que ni iba a estornudar.':`Le tapaste la nariz a ${n} que ni iban a estornudar.`,endless:n=>n===1?'1 estornudo':`${n} estornudos`,over:'Duna cerró el libro y se fue.'},
  levels:NIV,lessons:LEC.map(([name,desc,o])=>({name,desc,id:'prac',...o})),
  cast:[{name:'Duna',desc:'Zorrita del desierto. Va en la página 340 y no piensa voltear. Oye un respiro a tres pasillos.',draw(g,t){g.translate(-4,14);g.scale(.76,.76);const q=t%7;duna(g,t,{mood:q>5?-1:q>3.4?1:0,harta:q>5?2:0,moja:q>5?1-(q-5)/2:0,lee:Math.sin(t),oreja:Math.sin(t*.9)});libro(g,t,'SHHH')}},
    {name:'Vaca',desc:'Estornuda como vive: en compás.',draw(g,t){g.translate(4,16);g.scale(.86,.86);vaca(g,t,demo('V',t*1.6))}},{name:'Elefante',desc:'Avisa con tiempo. Con muchísimo tiempo.',draw(g,t){g.translate(0,16);g.scale(.8,.8);elefante(g,t,demo('E',t))}},
    {name:'Colibrí',desc:'Respira cuatro veces en lo que los demás respiran una.',draw(g,t){g.translate(8,-52);g.scale(1.75,1.75);colibri(g,t,demo('C',t*2))}},{name:'Pato',desc:'Todo lo dice dos veces, dos veces.',draw(g,t){g.translate(4,-4);g.scale(1.5,1.5);pato(g,t,demo('P',t*1.6))}},{name:'Perezoso',desc:'Lleva desde el martes con este estornudo.',draw(g,t){g.translate(4,-128);g.scale(.8,.8);perezoso(g,t,demo('S',t))}}],
  build,draw,tick:mover,
  reset(){st.fx.length=0;st.until=0;st.br=null;st.harta=0;st.moja=-9e9;st.hoja=-9e9;st.ore=0},
  onTap(){},
  onHit(a,q,why){const n=a[0],[x,y]=NAR[n.w];S.pano(Core.ac.currentTime,q===2?.85:.6);st.br={w:n.w,t:now()};st.mood=1;st.until=now()+320;st.harta=0;st.moja=-9e9;for(let k=0;k<(q===2?5:2);k++){const a=k/5*6.28;st.fx.push({x:x+Math.cos(a)*24,y:y+Math.sin(a)*20,vx:Math.cos(a)*90,vy:Math.sin(a)*90,r:3.4,c:'#fff',v:.24,m:.24})}if(why)di(why,0,-262,17);const c=Core.run?.combo;if(c&&c%8===0&&!n.auto){st.hoja=now();S.pagina(Core.ac.currentTime)}},
  onMiss(n,why){const [x,y]=NAR[n.w];S.salpica(Core.ac.currentTime);st.harta=Math.min(3,st.harta+1);st.moja=now();st.mood=-1;st.until=now()+1100;const D=Math.hypot(x,y+150)||1;for(let k=0;k<16;k++){const v=260+Math.random()*320,a=Math.atan2(-160-y,-x)+(Math.random()-.5)*.8;st.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,gv:500,r:3+Math.random()*3.6,c:k%3?'#a8e3ff':'#d6f3ff',v:.5,m:.5})}di(why||az(['perdón','ups','perdón, perdón']),y<-200?x+(x<0?-46:66):x*1.1,y-46,why?17:16,why?'#ffd0c8':PAP,.95)},
  onStray(){S.pano(Core.ac.currentTime,.3);S.eh(Core.ac.currentTime+.04);st.mood=-1;st.until=now()+260},
  onBurn(n){const [x,y]=NAR[n.w];S.pano(Core.ac.currentTime,.6);S.eh(Core.ac.currentTime+.08);st.br={w:n.w,t:now()};st.mood=-1;st.until=now()+700;st.harta=Math.min(3,st.harta+1);di('¿yo?',x*1.1,y-44,20,'#ffd0c8',.95)},
  eyes(g,V,o){const s=VE.s||1,m=now()<st.until?st.mood:0;g.save();g.translate(VE.cx||V.W/2,V.floor);g.scale(s,s);const Y=-165;
    for(const e of[-1,1]){l(g,'#fff6e3',3,()=>g.arc(e*18,Y,15.5,0,7));if(m<0)l(g,'#fff',4,()=>{g.moveTo(e*18-8,Y-2);g.lineTo(e*18+8,Y-2)});else l(g,'#fff',4,()=>g.arc(e*18,Y-3,7,.3,Math.PI-.3))}if(o.still)part(g);g.restore()},
  over(g,V,o){const r=o.run;if(!r||!['play','pause'].includes(o.mode))return;const t=o.now;if(r.L.lesson)return letrero(g,V,t<r.tu-.2?'Mira a Duna':t<r.tu+2.4?'¡Te toca!':'');if(r.L.id==='sala'&&t<7&&Core.set.guide&&!o.pit)letrero(g,V,'Un respiro, otro respiro… ¡y tapas!')}
};
function letrero(g,V,a){if(!a)return;const z=Math.min(25,V.W*.056),y=V.H-z*1.7;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=INK;g.fillStyle=PAP;g.font=`400 ${z}px Caprasimo,"Cooper Black",Georgia,serif`;g.lineWidth=8;g.strokeText(a,V.W/2,y);g.fillText(a,V.W/2,y)}
Core.pon(G,{S,estornudo,vacio,st,now});
}
/* ================ g10 ================ */
{
/* Una canción es una lista de gritos: [en qué tiempo arranca, cuál]. Cada grito pide algo distinto y se reconoce desde la primera palabra.
   Cada quien tiene su sílaba: nadie alza las aletas callado. Lo que pregona Pita solo (¡listos!, ¡vamos!, ¡tira…!) no mueve a nadie. Las tarjetas con dibujo salen nada más en los gritos con esp.
   T: en qué tiempo cae cada sílaba. R: lo mismo a la carrera. tu: las sílabas de Copito. n: su nota. sol: cuándo se suelta. Con f va a la carrera: suena un redoble y todo pasa al doble. */
const DATA={"primer": {"size": 0, "voces": 0}, "porra": {"size": 0, "voces": 0}, "extra": {"size": 0, "voces": 0}, "penales": {"size": 0, "voces": 0}, "nevada": {"size": 0, "voces": 0}, "casa": {"size": 0, "voces": 0}}, BANCO={"m":{"qi":[29.0905,0.174,67,0.0],"qd":[29.3145,0.214,0,0.0],"qb":[29.5785,0.314,0,0.0],"qn":[29.9425,0.564,91,0.0],"qt1":[30.5565,0.214,0,0.0],"Yvie0":[30.8205,0.532,63,0.0887],"Yvie1":[31.4025,0.532,70,0.0887],"Yya0":[31.9845,0.592,63,0.1467],"Yya1":[32.6266,0.592,70,0.1467],"Ybum0":[33.2686,0.557,63,0.1113],"Ybum1":[33.8756,0.557,70,0.1113],"Ycha0":[34.4826,0.602,63,0.1599],"Ycha1":[35.1346,0.602,70,0.1599],"Yyo0":[35.7866,0.557,63,0.1129],"Yyo1":[36.3936,0.557,70,0.1129],"Ygo0":[37.0006,3.367,63,0.16],"Ygo1":[40.4176,3.367,70,0.16],"Ytu0":[43.8346,0.572,63,0.1273],"Ytu1":[44.4566,0.572,70,0.1273],"Li":[45.0786,2.517,0,0.0405],"Ld":[47.6456,1.962,0,0.0879],"Lb":[49.6576,2.367,0,0.0411],"Lq":[52.0746,1.996,0,0.1188],"Ls":[54.1206,1.825,0,0.0986],"Lg":[55.9956,2.007,0,0.1002],"carton":[58.0526,0.144,0,0.0]}}, PIC={"disco":["#2fe6ff",{"k":"#0d0720","g":"#33265e","w":"#ffffff","r":"#ff3fa4"},["......ggg......","....ggkkkgg....","...gkkgggkkg...","..gwwgkkkggkg..","..gkgwrrrkgkg..","..gkgrrkrrgkg..","..gkgrrkrrgkg..","..gkgkrrrwgkg..","..gkggkkkgwwg..","...gkgggggkg...","....gkkkkkg....","......ggg......"],["......ggg......","....ggkkkgg....","...gkkgggwwg...","..gkggkkkwgkg..","..gkgkrrrkgkg..","..gkgrrkrrgkg..","..gkgrrkrrgkg..","..gkgkrrrkgkg..","..gkgwkkkggkg..","...gwwggggkg...","....gkkkkkg....","......ggg......"]],"bola":["#2b1470",{"p":"#ff3fa4","c":"#2fe6ff","y":"#ffe14d","w":"#ffffff"},[".......w.......","......www......",".w..pypcwcy....","...pwycpwycp.w.","...cccyyywww...","..pywcwpypcwc..","..pwycpwycpwy..","..wpppcccyyyw..","..wcypywcwpyp..","...ycpwycpwy...","....wwpppcc....",".....wcypy....."],[".......w.......","......ccc......","....ypywcwp....","...ycpwycpwy...","...wwwpppccc...","..ypcwcypywcw..","..ycpwycpwycp..","..cyyywwwpppc..","..cwpypcwcypy..","...pwycpwycp...","..w.ccyyyww.w..",".....cwpyp....."]],"rayo":["#8b5cff",{"y":"#ffe14d"},["........yyyy...",".......yyyy....","......yyyy.....",".....yyyy......","....yyyyyyyy...","...yyyyyyyy....","......yyyy.....",".....yyyy......","....yyyy.......","....yyy........","...yy..........","...y..........."],[".......yyyy....","........yyyy...",".....yyyy......","......yyyy.....","...yyyyyyyy....","....yyyyyyyy...",".....yyyy......","......yyyy.....","...yyyy........",".....yyy.......","..yy...........","....y.........."]],"barras":["#160b38",{"r":"#ff3fa4","y":"#ffe14d","l":"#c8ff3d"},["...............","...rr..........","...rr....rr....","...yy....yy....","...yy.yy.yy....","...yy.yy.yy....","ll.ll.ll.ll....","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll."],["......rr.......","......rr.......","rr....rr.......","yy....yy....yy.","yy....yy....yy.","yy.yy.yy....yy.","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll.","ll.ll.ll.ll.ll."]],"lentes":["#ff3fa4",{"y":"#ffe14d","k":"#0d0720","c":"#2fe6ff","w":"#ffffff","r":"#ff8a2b"},["...............",".....yyyyy.....","...yyyyyyyyy...","..yyyyyyyyyyy..",".kkkkkkkkkkkkk.",".ykcckykkcckyy.",".ykkkkykkkkkyy.",".yyyyyyyyyyyyy.","..ykyyyyyyyky..","..yykkkkkkkyy..","....yyyyyyy....","..............."],["...............",".....yyyyy.....","...yyyyyyyyy...","..yyyyyyyyyyy..",".kkkkkkkkkkkkk.",".ykwwkykkwwkyy.",".ykkkkykkkkkyy.",".yyyyyyyyyyyyy.","..yyyyyyyyyyy..","..yykkkkkkkyy..","....ykrrrky....","......kkk......"]]};
const {osc,hiss,kit,calm}=Core;
/* seis columnas por seis filas. Tú: tercera columna desde la izquierda, segunda fila desde arriba */
const COL=6, FIL=6, TU=[2,1], YO=TU[1]*COL+TU[0], SITIOS=COL*FIL;
const OLA={
  i:{s:['¡Lis','tos! ','¡A','hí ','VIE','ne ','la o','la!'],T:[0,.5,1,1.5,2,2.5,3,3.5],R:[0,.25,.5,.75,1,1.25,1.5,1.75],tu:[4],n:[5],y:['vie'],g:'¡Ahí viene!',pita:2},
  d:{s:['¡Des','de a','cá ','VIE','ne ','ya!'],r0:'¡Y des',T:[0,.5,1,1.5,2,2.5],R:[.25,.5,.75,1,1.25,1.5],tu:[3],n:[5],y:['vie'],g:'¡Desde acá!',pita:0},
  b:{s:['¡U','no! ','¡Dos! ','¡Tres! ','¡YA!'],T:[0,.5,1,2,3],R:[0,.25,.5,1,1.5],tu:[4],n:[5],y:['ya'],g:'Uno, dos, tres',pita:0},
  q:{s:['¿Quién ','ga','nó? ','¡YO, ','YO!'],T:[0,.5,1,2,2.5],R:[0,.25,.5,1,1.5],tu:[3,4],n:[3,5],y:['yo','yo'],g:'¿Quién ganó?',pita:0},
  s:{s:['¡Va','mos! ','¡BUM, ','BUM, ','CHA!'],T:[0,.5,1,1.5,2],tu:[2,3,4],n:[0,0,5],y:['bum','bum','cha'],g:'Bum, bum, cha',pita:2},
  g:{s:['¡Ti','ra… ','¡GOOOOOL!'],T:[0,.5,1],R:[0,.5,1],tu:[2],n:[3],y:['go'],g:'¡Goool!',pita:2,sol:[3,2]}};
/* en qué sílaba alza las aletas cada asiento */
const toca_=(c,i)=>{const x=i%COL,y=i/COL|0;return c==='i'?2+x:c==='d'?COL-1-x:c==='b'?[4,4,3,2,1,0][y]:c==='q'?(x>2?COL-1-x:3):c==='s'?4:2};
const PEN=[[0,2,4,7,9],[0,3,5,7,10]], nota=(K,q,me)=>K+PEN[me?1:0][((q%5)+5)%5]+12*Math.floor(q/5), raiz=k=>{const K=60+((k%12)+18)%12-6;return K<=60?K:K-12};
const VG=.78;
const S={
  /* el grito completo, grabado en el tono y al paso de su tramo. La voz se mueve con la ola: de lado a lado, o de la pregunta a la respuesta */
  grita(z,F,v,c,X,b,rit=1){
    const ac=Core.ac,ya=Math.max(z,ac.currentTime),tarde=ya-z;if(!F.buf||tarde>v[1]/rit-.03)return;const q=ac.createBufferSource(),a=ac.createGain(),T=z+v[2]/rit;q.buffer=F.buf;q.playbackRate.value=rit;
    a.gain.setValueAtTime(0,ya);a.gain.linearRampToValueAtTime(VG,ya+(tarde?.012:.003));let fin=a;
    if('idq'.includes(c)&&ac.createStereoPanner){fin=ac.createStereoPanner();a.connect(fin);const p=fin.pan,en=x=>Math.max(ya+.002,T+x*b);
      if(c==='i'){p.setValueAtTime(0,ya);p.setValueAtTime(-.9,en(X[2]-.06));p.linearRampToValueAtTime(.9,en(X[7]))}else if(c==='d'){p.setValueAtTime(.9,ya);p.linearRampToValueAtTime(-.9,en(X[5]))}else{p.setValueAtTime(.8,ya);p.setValueAtTime(-.35,en(X[3]-.08))}}
    q.connect(a);fin.connect(Core.bus);q.start(ya,F.lead+v[0]+tarde*rit,Math.max(.01,v[1]-tarde*rit));
  },
  /* con la primera sílaba suena también el instrumento de ese grito */
  entra(t,c,K){const m=Core.muestra;if(c==='i')m(t,'qi',K+12,.5);else if(c==='d')m(t,'qd',0,.45);else if(c==='b')m(t,'qb',0,.5);else if(c==='q')m(t,'qn',K+31,.45);else if(c==='s')m(t,'qt1',0,.55);else m(t,'qi',K+19,.42)},
  /* a la carrera: Retumbo redobla justo antes */
  redobla(t,b){for(let k=0;k<4;k++){hiss(t+k*b/8,.07,.12+k*.05,'bandpass',1900,.7);osc(t+k*b/8,190,{to:150,d:.06,g:.1+k*.04,w:'triangle'})}},
  pisa(t,v){osc(t,105,{to:46,d:.17,g:v,w:'sine'});hiss(t,.05,v*.35,'lowpass',900,.7)},
  yo(t,n,v,seco){const A=Core.ac.currentTime;let m=n.m;while(m<60)m+=12;while(m>76)m-=12;Core.silaba(t,'Y'+n.y+(m>66?1:0),m,v,n.dur,seco);if(n.y==='bum')S.pisa(Math.max(A,t),.5);else Core.muestra(Math.max(A,t),'carton',0,.5)},
  /* el gol dura lo que lo aguantes */
  larga(t,n,v,dur,seco){S.calla();const B=G.bank;let m=n.m;while(m<60)m+=12;const q=B.data.m['Ygo'+(m>66?1:0)],ac=Core.ac,s=ac.createBufferSource(),a=ac.createGain(),r=2**((m-q[2])/12),pre=q[3]/r,z=Math.max(ac.currentTime,seco?0:t-pre),de=seco?Math.max(0,q[3]-.012):Math.max(0,(z-(t-pre))*r);
    s.buffer=B.buf;s.playbackRate.value=r;a.gain.setValueAtTime(v,z);s.connect(a);a.connect(Core.bus);s.start(z,B.lead+q[0]+de,q[1]-de);st.voz={a,s};if(dur){a.gain.setValueAtTime(v,t+dur-.02);a.gain.linearRampToValueAtTime(0,t+dur+.04);s.stop(t+dur+.06);st.voz=null}Core.muestra(Math.max(ac.currentTime,t),'carton',0,.5)},
  calla(){const q=st.voz;if(!q)return;st.voz=null;const t=Core.ac.currentTime;try{q.a.gain.cancelScheduledValues(t);q.a.gain.setTargetAtTime(0,t,.018);q.s.stop(t+.12)}catch{}},
  grito(t,v,d=1.1){hiss(t,d,v,'bandpass',1150,.7);hiss(t+.03,d*.75,v*.7,'bandpass',700,.9)},
  mal(t){osc(t,330,{to:150,d:.2,g:.16,w:'sawtooth'});hiss(t,.1,.14,'bandpass',900,1)},
  chist(t){hiss(t+.16,.22,.07,'highpass',5200)}
};
const lee=w=>{const m=/^([idbqsg])(f?)([\d.]*)$/.exec(w);return {w:m[1]+m[2],c:m[1],f:!!m[2],L:+m[3]||0,av:m[2]?m[1]==='g'?3:2:{i:4,d:3,b:4,q:3,s:3,g:4}[m[1]],toques:OLA[m[1]].tu.length+(m[1]==='g'?1:0)}};
const NOMP=Object.keys(PIC);
/* pone un grito que arranca en t. F: de dónde sale; v: [inicio, duración, lo que suena antes de la primera vocal] */
function ola(r,w,t,b,K,me,F,v,o={}){
  const q=lee(w),O=OLA[q.c],X=q.f?O.R:O.T,TT=X.map(x=>t+x*b),k=r.np=(r.np??-1)+1,sol=O.sol?t+O.sol[+q.f]*b:0,B={t,c:q.c,f:q.f,b,O,TT,hit:TT[O.tu[0]],ult:sol||TT[O.tu.at(-1)],sol,fin:sol||TT.at(-1),ent:t,N:[],pic:NOMP[k%NOMP.length],v:(k/NOMP.length|0)%2,auto:!!o.auto,K};B.t2=B.fin+1;
  const pre=v[2]/(o.rit||1);r.ev.push({t:t-pre,justo:1,f:z=>S.grita(z,F,v,q.c,q.c==='d'&&q.f?[0,.5,.75,1,1.25,1.5]:X,b,o.rit)},{t,justo:1,f:z=>S.entra(z,q.c,K)});
  if(q.f)r.ev.push({t:t-.5*b,justo:1,f:z=>S.redobla(z,b)});
  if(q.c==='s')for(const x of[2,3])r.ev.push({t:TT[x],justo:1,f:z=>S.pisa(z,.4)});
  if(sol)r.ev.push({t:B.hit+.04,f:z=>S.grito(z,.07,sol-B.hit)});
  O.tu.forEach((x,j)=>{const T=TT[x],sig=O.tu[j+1],n={t:T,s:0,c:q.c,j,y:O.y[j],m:nota(K,O.n[j],me),K,me,dur:Math.min(.32,sig?(TT[sig]-T)*.92:.32),F:B,B,group:O.g};if(o.auto)n.auto=true;B.N.push(n);r.notes.push(n);
    if(sol){const u={t:sol,s:0,up:1,c:q.c,j:1,B,F:B,group:O.g};if(o.auto)u.auto=true;n.par=u;B.N.push(u);r.notes.push(u)}});
  B.esp=+!!o.esp;if(o.esp)B.pic=NOMP[o.esp%NOMP.length];r.B.push(B);return B;
}
const vacio=()=>({notes:[],ev:[],B:[],len:0,tail:1.4});
const deBanco=w=>{const q=BANCO.m['L'+w];return [q[0],q[1],q[3]]};
function build(L){
  const r=vacio();
  if(L.lesson){
    const b=.6;let t=.2+4*b;const t0=t;r.tail=.4;for(let i=0;i<4;i++)r.ev.push({t:.2+i*b,f:i%2?kit.snare:kit.kick});
    const pon=(L_,o)=>{for(const x of L_.split(' ')){const q=lee(x);ola(r,q.w,t,b,raiz(0),0,G.bank,deBanco(q.w),o);t+=q.L*b}};
    pon(L.demo,{auto:1});
    /* el pollito avisa que ya vas tú: "¡tú, tú!" */
    r.turno=t;for(const e of[0,1])r.ev.push({t:t+e*b,justo:1,f:z=>Core.silaba(z,'Ytu1',raiz(0)+16,.7,.3)});t+=4*b;pon(L.tu);
    r.len=t;for(let i=0;t0+i*b<t-.01;i++){const T=t0+i*b;r.ev.push({t:T,f:i%2?kit.snare:kit.kick},{t:T+b/2,f:z=>kit.hat(z,.05)});if(i%2===0)r.ev.push({t:T,f:z=>kit.bass(z,[48,43][(i/2|0)%2],b*1.2)})}
    return r;
  }
  if(L.endless)return sinFin(L,r);
  /* el dibujo sale contadas veces: en el primer gol de la segunda mitad y en el último grito, que se queda arriba hasta que acaba todo */
  const D=L.data,n=D.secs.length,nv=NIV.findIndex(q=>q.id===L.id);let medio=1;for(const [i,s] of D.secs.entries()){s.B.forEach(([a,w],k)=>{const fin=i===n-1&&k===s.B.length-1,gol=medio&&w[0]==='g'&&i>=n/2&&i<n-1;if(gol)medio=0;ola(r,w,s.t+a*s.b,s.b,raiz(s.k),D.me,L.voz,s.V[w],{esp:fin?1+nv*2:gol?2+nv*2:0})});r.len=s.t+32*s.b}
  r.B.at(-1).ultimo=1;
  r.len+=.7;return r;
}
/* Nadie se va a su casa: la música ya está grabada por tramos de ocho compases; los gritos se sortean al jugar. [cuáles, cuántos toques por tramo] */
const POOL=[['i d',8],['i d b',9],['i d b q',10],['i d q s s',12],['i d b q s g g',13],['i d q s g if df',14],['i d b q s g if df bf qf',16],['i d b q s g if df bf qf gf',18]];
/* llena n tiempos con más o menos esos toques. Un grito nunca pisa a otro */
function reparte(pool,meta,n=32){let mejor=null;const P=pool.split(' ').map(lee);for(let z=0;z<160;z++){const E=[];let t=0,k=0;for(;;){const C=P.filter(q=>t+q.av<=n&&!(E.length>1&&E.at(-1).w===q.w&&E.at(-2).w===q.w));if(!C.length)break;const q=C[Math.random()*C.length|0];E.push({...q,t});k+=q.toques;t+=q.av+(Math.random()<(meta<14?.45:meta<19?.2:.08)?1:0);if(q.av===3&&t%2&&meta<18&&Math.random()<.5)t++}const d=Math.abs(k-meta)+new Set(pool.split(' ')).size*.3-new Set(E.map(e=>e.w)).size*.3;if(!mejor||d<mejor[0])mejor=[d,E]}return mejor[1]}
function sinFin(L,r){
  const T=L.data.secs,V=T.map(s=>60/s.b);let q=0,t=.2;r.poda=['B'];const b0=T[0].b;for(let i=0;i<4;i++)r.ev.push({t:t+i*b0,f:i%2?kit.snare:kit.kick});t+=4*b0;
  r.mas=()=>{const [p,k]=q<T.length?[q,0]:Core.otra(r,V,96,126,3),s=T[p],rit=2**(k/12),b=s.b/rit,[quien,meta]=q<8?POOL[q]:['i d b q s g if df bf qf gf if df bf qf gf',Math.min(24,18+(q-8)*.6)];r.ult=p;
    r.ev.push({t,justo:1,f:z=>Core.corte(z,L.buf,L.lead+s.z,32*b,rit)});const E_=reparte(quien,meta);E_.forEach((e,i)=>ola(r,e.w,t+e.t*b,b,raiz(s.k)+k,0,L.voz,s.V[e.w],{rit,esp:q%3===2&&i===E_.length-1?1+q:0}));q++;t+=32*b;r.len=t};
  return r;
}

/* ---------- dibujo ---------- */
const st={fx:[],mood:0,until:0,yo:-9e9,mal:-9e9,hold:null,voz:null};
const now=()=>performance.now();
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const INK='#1c1440',PAP='#fffaf0',LIM='#d9f25c',NAR='#ff8a3c',LIL='#8f7bf0';
const t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const E=(g,c,x,y,a,b,r=0,w=4)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
/* un ojo: m 1 contento, -1 enojado, 0 normal; mx,my hacia dónde mira */
function ojo(g,x,y,r,m,sec,mx,my,e){if(m>0){l(g,INK,3.6,()=>g.arc(x,y+2,r*.8,Math.PI+.2,-.2));return}if(m===0&&sec%4.1<.1){l(g,INK,3.4,()=>{g.moveTo(x-r*.7,y);g.lineTo(x+r*.7,y)});return}E(g,'#fff',x,y,r,r*1.1,0,2.8);E(g,INK,x+mx*r*.45,y+my*r*.45,r*.46,r*.5,0,0);if(m<0)l(g,INK,4,()=>{g.moveTo(x-e*r*1.3,y-r*1.45);g.lineTo(x+e*r*.9,y-r*.65)})}
const GORRO=['','#ff5b6e','','#d9f25c','bufanda','','#5fc9e8','orejeras','','#ff8a3c'];
/* Pingüino de la porra. v: cuál es, b: pico abierto, h: brinco, m: humor */
/* una aleta que gira desde el hombro. Por dentro es clara: al alzarla se ve el cambio de color, y así se ve pasar la ola */
function aleta(g,e,x,y,a,L,c,w,c2='#ffd84a'){const q=.34+a*2.42;L*=1+a*.3;g.save();g.translate(e*x,y);g.rotate(-e*q+(a>.5?w*.03:0));t_(g,a>.45?c2:c,4,()=>{g.moveTo(-6,-3);g.bezierCurveTo(-9,L*.4,-7,L*.8,-1,L);g.quadraticCurveTo(4,L+1,6,L*.72);g.bezierCurveTo(8,L*.4,8,4,6,-3)});if(a>.45)f(g,c,()=>{g.moveTo(-6,L*.66);g.quadraticCurveTo(-5,L*.86,-1,L);g.quadraticCurveTo(4,L+1,6,L*.72);g.quadraticCurveTo(0,L*.62,-6,L*.66)});g.restore()}
function pingu(g,sec,o={}){
  const v=o.v||0,b=o.b||0,h=o.h||0,m=o.m||0,a=o.alza||0,w=calm?0:Math.sin(sec*2.2+v*1.7)*1.3,an=(v%3-1)*1.6,G0=GORRO[(v*7+3)%10],c=v%4===1?'#4a3d8c':v%4===2?'#2f2760':'#3a3078';
  g.save();g.translate(w*.6,-h*13);
  for(const e of[-1,1])aleta(g,e,19+an,-41,a,37,c,w);
  for(const e of[-1,1])E(g,NAR,e*11,-1,9,4.6,0,3.4);
  t_(g,c,4.6,()=>{g.moveTo(-24-an,-20);g.bezierCurveTo(-28-an,-52,-20,-67,0,-67);g.bezierCurveTo(20,-67,28+an,-52,24+an,-20);g.quadraticCurveTo(22,-1,0,-1);g.quadraticCurveTo(-22,-1,-24-an,-20)});
  f(g,PAP,()=>{g.moveTo(0,-50);g.bezierCurveTo(8,-62,20,-54,17,-42);g.bezierCurveTo(22,-30,20,-6,0,-5);g.bezierCurveTo(-20,-6,-22,-30,-17,-42);g.bezierCurveTo(-20,-54,-8,-62,0,-50)});
  const mx=o.mx||0,my=o.my||0;for(const e of[-1,1])ojo(g,e*9.5,-46,6.3,m,sec+v,mx,my,e);
  if(b>.1)t_(g,'#a3213f',3.2,()=>g.ellipse(0,-32+b*2,8,3+b*5,0,0,7));t_(g,NAR,3.4,()=>{g.moveTo(-8.5,-38);g.quadraticCurveTo(0,-45,8.5,-38);g.quadraticCurveTo(0,-31+(b>.1?-3:0),-8.5,-38)});
  if(G0==='bufanda'){t_(g,LIM,3.6,()=>g.roundRect(-22,-29,44,9,4));t_(g,LIM,3.6,()=>g.roundRect(8,-24,10,17,3))}else if(G0==='orejeras'){l(g,INK,8,()=>g.arc(0,-49,24,Math.PI+.25,-.25));l(g,'#ff5b6e',3,()=>g.arc(0,-49,24,Math.PI+.25,-.25));for(const e of[-1,1])E(g,'#ff5b6e',e*23,-46,6.5,8.5,0,3.6)}
  else if(G0){t_(g,G0,4,()=>{g.moveTo(-21,-56);g.bezierCurveTo(-19,-78,19,-78,21,-56);g.quadraticCurveTo(0,-64,-21,-56)});E(g,PAP,0,-74,5.5,5.5,0,3.4)}
  g.restore();
}
/* Copito: pollito esponjado, gris, con una bufanda que le queda enorme. Eres tú */
function copito(g,sec,o={}){
  const b=o.b||0,h=o.h||0,m=o.m||0,a=o.alza||0,w=calm?0:Math.sin(sec*3.1)*1.4,T='#cdc7e8';g.save();g.translate(m<0?Math.sin(sec*46)*1.4:w*.5,-h*16);g.scale(1,m<0?.94:1);
  for(const e of[-1,1])aleta(g,e,17,-30,a,30,T,w,'#ff9d5c');for(const e of[-1,1])E(g,NAR,e*8,-1,7.5,4.2,0,3.4);
  t_(g,T,4.6,()=>{const n=15;for(let i=0;i<=n*2;i++){const u=i/(n*2)*Math.PI*2-Math.PI/2,r=i%2?1:1.1,x=Math.cos(u)*23*r,y=-23+Math.sin(u)*21*r;g[i?'lineTo':'moveTo'](x,Math.min(-1,y))}g.closePath()});
  t_(g,'#2f2760',4.6,()=>{g.moveTo(-20,-38);g.bezierCurveTo(-23,-64,23,-64,20,-38);g.bezierCurveTo(18,-25,-18,-25,-20,-38)});f(g,'#fff',()=>{g.ellipse(-8.5,-39,9.5,11,.1,0,7);g.ellipse(8.5,-39,9.5,11,-.1,0,7)});
  l(g,'#2f2760',4,()=>{g.moveTo(-2,-57);g.quadraticCurveTo(-5,-68,-10+w,-67);g.moveTo(1,-57);g.quadraticCurveTo(3,-69,9+w,-67)});
  for(const e of[-1,1])ojo(g,e*8.5,-41,6.6,m,sec,o.mx||0,o.my||0,e);if(m<0)for(const e of[-1,1])f(g,'#ff8fa5',()=>g.ellipse(e*15,-33,4,2.6,0,0,7));
  if(b>.1)t_(g,'#a3213f',3,()=>g.ellipse(0,-27+b*2,6.5,2.5+b*4.5,0,0,7));t_(g,NAR,3.2,()=>{g.moveTo(-6.5,-33);g.quadraticCurveTo(0,-39,6.5,-33);g.quadraticCurveTo(0,-27+(b>.1?-3:0),-6.5,-33)});
  NEO.audif(g,0,-42,24,NEO.C.li,INK,1.15);
  t_(g,NAR,3.8,()=>g.roundRect(-23,-25,46,11,5));t_(g,NAR,3.8,()=>{g.moveTo(8,-18);g.lineTo(21,-17);g.lineTo(23+w,2);g.lineTo(11+w,3);g.closePath()});l(g,PAP,3,()=>{g.moveTo(-12,-24);g.lineTo(-12,-15);g.moveTo(-3,-24);g.lineTo(-3,-15);g.moveTo(12+w*.5,-6);g.lineTo(22+w*.5,-7)});g.restore();
}
/* Retumbo, elefante marino y bombo de la porra. p: golpe reciente (1 a 0) */
function retumbo(g,sec,o={}){
  const p=o.p||0,w=calm?0:Math.sin(sec*2)*1.5;g.save();g.scale(1+p*.03,1-p*.03);t_(g,'#8d86b8',5,()=>{g.moveTo(-48,0);g.bezierCurveTo(-58,-46,-40,-96,-8,-98);g.bezierCurveTo(26,-98,36,-62,42,0);g.closePath()});f(g,'#b9b3dc',()=>g.ellipse(4,-26,24,24,0,0,7));t_(g,'#8d86b8',4.6,()=>{g.moveTo(-44,-6);g.quadraticCurveTo(-74,-12,-78,6);g.lineTo(-40,6)});
  t_(g,'#a59fd0',4.6,()=>{g.moveTo(-2,-76);g.bezierCurveTo(6,-88,30,-84,32,-70);g.bezierCurveTo(40,-52+p*5,34,-38+p*5,24,-40);g.bezierCurveTo(16,-42,20,-52,12,-54);g.quadraticCurveTo(-4,-58,-2,-76)});for(const [x,m] of[[-13,1],[7,-1]]){if(p>.4)l(g,INK,4,()=>{g.moveTo(x-5,-82);g.lineTo(x+4,-79);g.lineTo(x-5,-76)});else E(g,INK,x,-79,3.4,4,0,0)}t_(g,LIM,4,()=>{g.moveTo(-31,-88);g.quadraticCurveTo(-12,-116,16,-96);g.lineTo(28,-90);g.quadraticCurveTo(0,-90,-31,-88)});
  // el bombo
  g.save();g.translate(52,-38);g.rotate(-.06);t_(g,'#ff5b6e',5,()=>g.roundRect(-13,-37,34,74,8));E(g,PAP,-13,0,15+p*2,37,0,5);l(g,INK,3.4,()=>{for(const y of[-24,0,24]){g.moveTo(2,y-7);g.lineTo(19,y);g.lineTo(2,y+7)}});if(p>.2)l(g,'#ffb02e',4,()=>{for(const q of[-.9,0,.9]){g.moveTo(-34-Math.cos(q)*4,Math.sin(q)*34);g.lineTo(-44-p*6,Math.sin(q)*48)}});g.restore();
  const ax=-46+p*66,ay=-92+w+p*50,bx=ax+(1-p)*4+p*14,by=ay-(1-p)*20+p*4,br=()=>{g.moveTo(-22,-52);g.quadraticCurveTo(-34+p*30,-62+p*26,ax,ay)};l(g,INK,20,br);l(g,'#8d86b8',11,br);l(g,INK,8,()=>{g.moveTo(ax,ay);g.lineTo(bx,by)});l(g,'#e9bd74',3,()=>{g.moveTo(ax,ay);g.lineTo(bx,by)});E(g,PAP,bx,by,8.5,8.5,0,4);g.restore();
}
/* Pita, frailecillo que toca todo lo demás. in: instrumento según la ola */
function pita(g,sec,o={}){
  const p=o.p||0,n=o.in||'i',w=calm?0:Math.sin(sec*2.6)*1.5;g.save();g.translate(0,-p*5);for(const e of[-1,1])E(g,NAR,e*10,0,9,4.6,0,3.6);t_(g,INK,4.6,()=>{g.moveTo(-26,-18);g.bezierCurveTo(-32,-66,-18,-84,0,-84);g.bezierCurveTo(20,-84,32,-64,26,-18);g.quadraticCurveTo(0,8,-26,-18)});f(g,PAP,()=>g.ellipse(-2,-26,18,22,0,0,7));f(g,PAP,()=>g.ellipse(-3,-63,16,13,0,0,7));
  ojo(g,-3,-65,6,p>.3?1:0,sec,-.5,0,1);if(o.b)t_(g,'#a3213f',4,()=>{g.moveTo(-14,-58);g.lineTo(-33,-52);g.quadraticCurveTo(-26,-40,-13,-46);g.closePath()});t_(g,'#ffb02e',4,()=>{g.moveTo(-15,-72);g.quadraticCurveTo(-36,-70,-38,-57);g.quadraticCurveTo(-28,-50,-14,-54)});l(g,'#ff5b6e',6,()=>{g.moveTo(-32,-65);g.quadraticCurveTo(-35,-60,-33,-55)});l(g,'#5fc9e8',4,()=>{g.moveTo(-24,-69);g.quadraticCurveTo(-26,-62,-24,-55)});
  if(n==='i'||n==='d'){const u=n==='i'?-1:1;g.save();g.translate(-36,-57);g.rotate(u*.22-p*.12);l(g,INK,11,()=>{g.moveTo(0,0);g.lineTo(-34,0)});l(g,'#ffd84a',5,()=>{g.moveTo(0,0);g.lineTo(-34,0)});t_(g,'#ffd84a',4,()=>{g.moveTo(-30,-4);g.lineTo(-50-p*3,-14-p*3);g.lineTo(-50-p*3,14+p*3);g.lineTo(-30,4);g.closePath()});g.restore()}
  else if(n==='n'){for(let q=0;q<4;q++)t_(g,['#ff5b6e','#ffd84a','#9fe07a','#5fc9e8'][q],3.4,()=>g.roundRect(-60+q*13,-32+q*2-p*2,10,26-q*4,3));l(g,INK,5,()=>{g.moveTo(-14,-42);g.lineTo(-42,-34+p*4-6*(1-p))});E(g,PAP,-44,-33+p*4-6*(1-p),5,5,0,3)}
  else{t_(g,'#d08a45',4,()=>g.roundRect(-58,-36,34,18,5));l(g,INK,4,()=>{g.moveTo(-52,-27);g.lineTo(-32,-27)});l(g,INK,5,()=>{g.moveTo(-14,-44);g.lineTo(-38,-40+p*4-8*(1-p))})}
  for(const e of[1])t_(g,INK,4,()=>{g.moveTo(24,-48);g.quadraticCurveTo(38,-34+w,30,-18);g.quadraticCurveTo(24,-24,20,-28)});g.restore();
}
const VE={cx:0,s:1}, ORDEN=[...Array(SITIOS).keys()].sort((a,b)=>(a/COL|0)-(b/COL|0)||(a===YO)-(b===YO)||a-b);
const DX=60,DY=55,px=i=>(i%COL-(COL-1)/2)*DX,py=i=>-14-(FIL-1-(i/COL|0))*DY;
/* el dibujo (15 x 12 cuadritos) va de lado a lado de la tribuna y a cada tarjeta le toca lo que queda en su lugar */
const PX=COL*DX/15, Y0=(FIL*DY-12*PX)/2;
function pedazo(g,n,v,i,x,y,w,h){const [bg,C,a,b]=PIC[n],M=v?b:a,gx=(i%COL)*DX+(DX-w)/2,gy=(i/COL|0)*DY+(DY-h)/2-Y0;f(g,bg,()=>g.rect(x,y,w,h));
  for(let r=Math.max(0,Math.floor(gy/PX));r<Math.min(12,Math.ceil((gy+h)/PX));r++)for(let q=Math.max(0,Math.floor(gx/PX));q<Math.min(15,Math.ceil((gx+w)/PX));q++){const c=C[M[r][q]];if(!c)continue;const a1=Math.max(gx,q*PX-.2),a2=Math.min(gx+w,(q+1)*PX+.2),b1=Math.max(gy,r*PX-.2),b2=Math.min(gy+h,(r+1)*PX+.2);g.fillStyle=c;g.fillRect(x+a1-gx,y+b1-gy,a2-a1,b2-b1)}}
/* cuándo baja las aletas (o la tarjeta) un asiento: al rato de que acabó el grito, o en cuanto empieza otro, para que cada grito arranque con la tribuna limpia. En el gol, justo cuando se corta la voz */
const baja=(r,B,i)=>{if(B.ultimo)return 9e9;if(B.sol&&!B.esp)return B.sol;const s=r.B[r.B.indexOf(B)+1];
  /* en la ola, cada quien alza y baja: por eso se ve pasar */
  if(!B.esp&&'idb'.includes(B.c))return Math.min(B.TT[toca_(B.c,i)]+Math.max(.2,(B.f?.55:1.05)*B.b),s?s.t-.04:9e9);if(B.sol)return Math.min(B.sol+.5,s?s.t-.04:9e9);return Math.max(B.TT[toca_(B.c,i)]+.16,Math.min(B.fin+.5,s?s.t-.04:9e9))};
/* en qué va cada asiento en el tiempo t. u: cuánto están arriba sus aletas (o su tarjeta); b: si está gritando; h: brinco; ago: qué tan agachado; gol: destello al levantarla.
   Regla: suben en la sílaba que ese asiento grita, y nunca en otra */
function lugar(r,t,i){
  const o={u:0,b:0,h:0,B:null,ago:0,gol:0};
  for(let q=r.B.length-1;q>=0;q--){const B=r.B[q];if(B.t>t+.01)continue;if(B.fin+1.2<t&&!B.ultimo)break;const X=B.TT,k=toca_(B.c,i);
    if(B.c==='s')for(const x of[2,3]){const d=t-X[x];if(d>=0&&d<.26){o.ago=calm?.4:1-d/.26;if(d<.2)o.b=1}}
    const a=X[k];if(a>t)continue;const z=baja(r,B,i);if(t>z+.16)break;const d=t-a;let e=d;
    o.B=B;o.v=B.v;o.u=t>z?Math.max(0,1-(t-z)/.15):calm?1:Math.min(1,d/.06);
    /* los que contestan "¡yo, yo!" la levantan y la sacuden; el gol se grita hasta el final */
    if(B.c==='q'&&k===3&&t>=X[4])e=t-X[4];
    o.gol=Math.max(0,1-e/.2);o.h=calm?0:Math.max(0,Math.sin(Math.min(1,e/.26)*Math.PI));o.d=d;
    o.b=B.sol?+(t<B.sol):+(e<Math.min(.32,B.b*.48));break}
  return o;
}
/* las sombras de los lados siguen la ola: columna c (fuera de 0 a 5), fila y */
function lados(r,t,c,y){for(let q=r.B.length-1;q>=0;q--){const B=r.B[q];if(B.t>t+.01)continue;if(B.fin+1.2<t&&!B.ultimo)break;const X=B.TT;let a,d;
    if('id'.includes(B.c)){const n=B.c==='i'?X[2]-X[1]:X[1]-X[0],p=B.c==='i'?c:COL-1-c;a=(B.c==='i'?X[2]:X[0])+p*n;if(a<B.t)continue;d=Math.max(.2,(B.f?.55:1.05)*B.b)}
    else{const i=y*COL+Math.max(0,Math.min(COL-1,c));a=X[toca_(B.c,i)];d=B.c==='b'?Math.max(.2,(B.f?.55:1.05)*B.b):(B.sol||B.fin+.35)-a}
    if(t<a||t>a+d+.15)continue;return t>a+d?1-(t-a-d)/.15:calm?1:Math.min(1,(t-a)/.07)}return 0}
const CIE={primer:['#080427','#34157a','#4a34b0','#123f55'],porra:['#ff9a6b','#ffe0a8','#8257c9','#a6d36a'],extra:['#7a5bd6','#ffb3c7','#5a45b8','#8cc96a'],penales:['#241a5e','#5a45b8','#4b3aa5','#6fb86a'],nevada:['#9db4d8','#e6eef9','#6a7bc0','#eef4ff'],casa:['#120d38','#43318f','#4b3aa5','#5faa6e'],prac:['#080427','#34157a','#4a34b0','#123f55']};
function mover(o){const d=o.dt;for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;q.x+=(q.vx||0)*d;q.y+=(q.vy||0)*d;if(q.gv)q.vy+=q.gv*d;if(q.v<=0)st.fx.splice(i,1)}
  const r=o.run;if(r&&!calm){const B=r.B.findLast(q=>q.c==='g'&&q.hit<=o.now);if(B&&B!==st.fiesta&&o.now-B.hit<.3){st.fiesta=B;for(let k=0;k<22;k++)st.fx.push({x:(Math.random()-.5)*440,y:-375-Math.random()*40,vx:(Math.random()-.5)*60,vy:60+Math.random()*90,gv:60,r:3+Math.random()*2.4,c:[LIM,NAR,'#ff5b6e','#5fc9e8',PAP][k%5],v:1.5,m:1.5,conf:1})}}}
/* en el menú la porra ensaya sola */
const MENU=(()=>{let r=null;return sec=>{if(!r){r=vacio();let t=0;for(const x of'i5 q4 d4 b5 s4 g4 if3 df3'.split(' ')){const q=lee(x);ola(r,q.w,t,.62,60,0,{},[0,0,0]);t+=q.L*.62}r.dur=t}return [r,sec%r.dur]}})();
function draw(g,V,o){
  const {W,H}=V,r=o.run,sec=o.sec,N=r?r.L:G.levels[o.look]||G.levels[0],C=CIE[N.id]||CIE.prac,noche=true;mover(o);
  const s=VE.s=Math.max(.2,Math.min(1.7,W/444,(V.floor-V.top)/(r?427:391))),cx=VE.cx=W/2,hw=W/2/s+4,alto=V.floor/s;
  const sk=g.createLinearGradient(0,0,0,V.floor);sk.addColorStop(0,C[0]);sk.addColorStop(1,C[1]);g.fillStyle=sk;g.fillRect(0,0,W,H);g.save();g.translate(cx,V.floor);g.scale(s,s);
  if(noche)for(let q=0;q<40;q++){const a=Math.abs(Math.sin(q*91.7)*43758)%1,b=Math.abs(Math.sin(q*37.3)*9631)%1;E(g,`rgba(255,250,240,${.3+.5*Math.abs(Math.sin(sec*1.1+q))})`,-hw+a*hw*2,-355-b*Math.max(40,alto-355),1.3+a*1.4,1.3+a*1.4,0,0)}
  else if(r)for(let q=0;q<4;q++){const x=((q*233+sec*(5+q%3*3))%(hw*2+260))-hw-130,y=-407-q%2*52;g.globalAlpha=.7;f(g,'#fff',()=>{g.ellipse(x,y,38,11,0,0,7);g.ellipse(x+15,y-9,19,13,0,0,7);g.ellipse(x-13,y-6,14,10,0,0,7)});g.globalAlpha=1}
  if(r)for(const e of[-1,1])NEO.abanico(g,e*Math.min(hw-20,262),-398,4,e>0?0:2,1.5,560,-Math.PI/2-e*.35,.6);
  if(r&&alto>430)NEO.bola(g,0,-398,19,60);
  // torres de luz
  if(r)for(const e of[-1,1])for(const X of[262,520]){const x=e*X;if(X-8>hw)continue;l(g,INK,13,()=>{g.moveTo(x,0);g.lineTo(x,-381)});l(g,'#8d86b8',5,()=>{g.moveTo(x,0);g.lineTo(x,-381)});if(noche){g.globalAlpha=.13;f(g,'#fff6c8',()=>{g.moveTo(x-34,-399);g.lineTo(x+34,-399);g.lineTo(x-e*250,0);g.lineTo(x-e*470,0)});g.globalAlpha=1}t_(g,'#4b3aa5',4.5,()=>g.roundRect(x-39,-423,78,48,6));for(let q=0;q<6;q++)E(g,noche||N.id==='extra'?'#fff6c8':'#efeaff',x-25+(q%3)*25,-411+(q/3|0)*23,8.5,8.5,0,3)}
  // la gradería: se sigue a los lados con público de sombra
  const [R_,tq]=r?[r,r.now]:MENU(sec),yb=q=>-14-(FIL-1-q)*DY+4;t_(g,mez(C[2],INK,.35),5,()=>g.rect(-hw-10,yb(0)-DY-4,hw*2+20,DY*FIL+40));for(let q=0;q<FIL;q++){const y=yb(q);f(g,mez(C[2],'#000000',q%2?.08:.0),()=>g.rect(-hw-10,y-DY+3,hw*2+20,DY));
    for(let k=Math.ceil(hw/DX);k>=COL/2;k--)for(const e of[-1,1]){const x=e*(k+.5)*DX,ul=lados(R_,tq,e<0?-1-(k-COL/2):COL+k-COL/2,q),b=(calm?0:Math.max(0,Math.sin(sec*3+q*2+k*1.3))*3)+ul*(calm?3:9);if(ul>.05)f(g,`rgba(255,244,214,${ul*.2})`,()=>g.rect(x-DX/2,y-DY+4,DX,DY-6));if(ul>.05)for(const z of[-1,1])f(g,mez(C[2],'#ffffff',.42),()=>{g.save();g.translate(x+z*15,y-34-b);g.rotate(-z*(.34+ul*2.3));g.roundRect(-5,0,10,30,5);g.restore()});f(g,mez(C[2],INK,ul>.05?.3:.42),()=>{g.moveTo(x-18,y);g.bezierCurveTo(x-22,y-42-b,x-15,y-48-b,x,y-48-b);g.bezierCurveTo(x+15,y-48-b,x+22,y-42-b,x+18,y)})}
    {const co=NEO.TODOS[(q+(calm?0:Math.floor(NEO.x)))%6];f(g,mez(C[2],co,.3+.6*NEO.p),()=>g.rect(-hw-10,y-3,hw*2+20,8))}l(g,INK,3.6,()=>{g.moveTo(-hw-10,y+5);g.lineTo(hw+10,y+5);g.moveTo(-hw-10,y-3);g.lineTo(hw+10,y-3)})}
  const [R,t]=r?[r,r.now]:MENU(sec),yo=(now()-st.yo)/1000,mal=(now()-st.mal)/1000,Bt=R.B.findLast(q=>q.ent<=t+.001);
  // los asientos: Copito se dibuja al final de su fila, un poco más grande que los demás
  const U=R.B.at(-1),claro=r?.L.ciego&&U?.ultimo?Math.max(0,Math.min(1,(t-U.fin)/.7)):0,tapa=r&&r.L.ciego&&claro<=0;if(tapa)nevasca(g,sec,hw,yb);
  // la ola también se ve pasar en las gradas: cada lugar se aclara mientras tiene las aletas arriba
  if(!tapa)for(const i of ORDEN){const Q=lugar(R,t,i),u=r&&i===YO?0:Q.B?.esp?0:Q.u;if(u>.05)f(g,`rgba(255,244,214,${u*.38})`,()=>g.rect(px(i)-DX/2,py(i)-DY+8,DX,DY-6))}
  const orden=tapa?[YO]:ORDEN;
  for(const i of orden){const x=px(i),y=py(i),soy=i===YO,L=lugar(R,t,i);let u=L.u,h=L.h,b=L.b,m=0,mx=0,my=0,mala=false;
    if(soy&&r){/* tus aletas las alzas tú */const a=st.nota,B=a?.B,z=B?baja(R,B,YO):0,viva=a&&t<z+.16&&t>B.hit-.3;L.gol=0;L.ago=0;
      if(st.hold){u=1;b=1;h=calm?0:.5+Math.sin(sec*34)*.06;L.B=st.hold.B;L.v=L.B.v;L.gol=Math.max(0,1-yo/.2)}
      else if(a&&(a.up||a.par&&a.s===1)){u=B.esp&&a.up&&a.s===1?t>z?Math.max(0,1-(t-z)/.15):1:a.up?Math.max(0,1-Math.min(yo,mal)/.15):0;h=b=0;L.B=B;L.v=B.v}
      else if(a?.y==='bum'){u=h=b=0;if(a.s===1&&yo<.26){L.ago=calm?.4:1-yo/.26;b=yo<.2?1:0}}
      else if(viva&&a.s===1){const d=yo;u=t>z?Math.max(0,1-(t-z)/.15):calm?1:Math.min(1,d/.06);h=calm?0:Math.max(0,Math.sin(Math.min(1,d/.26)*Math.PI));b=d<.3?1:0;L.B=B;L.v=B.v;L.gol=Math.max(0,1-d/.2)}else if(viva&&a.s===2&&mal<1.2){u=Math.min(1,mal/.08)*(t>z?Math.max(0,1-(t-z)/.15):1);mala=true;L.B=B;h=0;b=0}else{u=0;h=0;b=0}
      m=now()<st.until?st.mood:0}
    else if(soy)m=u>.5?1:0;
    /* si fallas, los de junto voltean a verte feo */
    const dx=TU[0]-i%COL,dy=TU[1]-(i/COL|0);if(!soy&&r&&mal<1.3&&(!L.B||L.B===st.nota?.B)&&Math.abs(dx)<=1&&Math.abs(dy)<=1){m=-1;mx=Math.sign(dx);my=Math.sign(dy);u=Math.min(u,.0)}else if(!soy){const v=Bt&&t<Bt.hit;mx=v?{i:-1,d:1,q:i%COL<3?1:-1}[Bt.c]||0:0;my=v?{b:1,s:1,g:1}[Bt.c]||0:0}
    const ag=L.ago||0;g.save();g.translate(x,y);if(ag)g.scale(1+ag*.09,1-ag*.17);
    const esp=L.B?.esp;if(!esp&&u>0&&(L.B?.c==='q'||L.B?.sol)&&!calm&&!mala)u*=.9+.1*Math.sin(sec*22+i);if(!esp&&mala){u*=.4;m=-1}
    if(u<.98||mala||!esp){g.save();g.scale(soy?1.04:.79,soy?1.04:.79);(soy?copito:pingu)(g,sec,{v:i,b,h:esp?h*(1-u*.5):h+u*.55,m:m||(!soy&&(esp?L.gol>.4&&u<.9:u>.5&&L.B?.c!=='i'&&L.B?.c!=='d')?1:0),mx,my,alza:u});g.restore();if(u<.05||!esp)t_(g,soy?NAR:'#efeaff',3,()=>{g.moveTo(-20,-7);g.lineTo(20,-7);g.lineTo(22,2);g.lineTo(-22,2);g.closePath()})}
    if(esp&&u>.02)tarjeta(g,i,L.B,t>L.B.fin&&!calm?((t-L.B.fin)/(L.B.b*2)|0)%2:L.v,u,h,L.gol||0,soy,mala,sec);g.restore()}
  if(claro>0&&claro<1){/* en el último grito la nieve se abre y se ve lo que hicieron entre todos */g.save();g.globalAlpha=1-claro;for(const e of[-1,1]){g.save();g.beginPath();g.rect(e<0?-hw-10:0,-420,hw+10,440);g.clip();g.translate(calm?0:e*claro*hw*.8,0);nevasca(g,sec,hw,yb,1);g.restore()}g.restore()}
  // barda y pasto
  t_(g,'#120838',5,()=>g.rect(-hw-10,-6,hw*2+20,30));g.fillStyle=LIM;g.font='900 21px "Londrina Solid","Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';{const A=['DJ PESCADO FRITO','TODA LA NOCHE'],w=A.map(q=>g.measureText(q).width+46),T=w[0]+w[1];for(let x=-Math.ceil((hw+T)/T)*T;x<hw+T;x+=T){g.fillText(A[0],x,10);g.fillText(A[1],x+T/2,10);for(const q of[w[0]/2,T/2+w[1]/2])E(g,LIM,x+q,9,3.4,3.4,0,0)}}
  f(g,C[3],()=>g.rect(-hw-10,24,hw*2+20,H));l(g,INK,5,()=>{g.moveTo(-hw-10,24);g.lineTo(hw+10,24)});for(let x=-Math.ceil(hw/60)*60,i=0;x<hw;x+=60,i++)if(NEO.toca(i,1,3)){g.globalAlpha=.16+.3*NEO.p;f(g,NEO.TODOS[(i+(calm?0:Math.floor(NEO.x)))%6],()=>g.rect(x,27,60,H));g.globalAlpha=1}
  if(!tapa)flechas(g,r,R,t,hw);letreroTu(g,r,R,t,sec);
  // la banda, en el pasto
  const abajo=(H-V.floor)/s;if(r&&abajo>96){const B=R.B.findLast(q=>q.ent<=t+.001),X=B?.TT||[],O=B&&OLA[B.c],pul=(T,d=.24)=>{let m=0;for(const x of T){const e=t-x;if(e>=0&&e<d)m=Math.max(m,1-e/d)}return m},sig=R.B.find(q=>q.f&&t>=q.t-.5*q.b&&t<q.t),
    pb=sig?1-((t-sig.t+.5*sig.b)/(sig.b/8))%1:B?pul(B.c==='s'?[X[2],X[3]]:B.c==='b'?[X[0],X[2],X[3]]:B.c==='g'?[X[2]]:[]):0,pre=B&&O.pita?X.slice(0,O.pita):[],pp=B?pul(pre.length?pre:B.c==='b'?[]:[X[0]]):0,k=Math.min(.95,(abajo-44)/110),x=Math.min(hw-74*k,250);g.save();g.translate(-x+14,Math.min(abajo-14,46+100*k));g.scale(k,k);retumbo(g,sec,{p:pb});g.restore();g.save();g.translate(x,Math.min(abajo-14,46+100*k));g.scale(k,k);if(B&&B.c!=='b')st.ins={q:'n',g:'i'}[B.c]||B.c;pita(g,sec,{p:pp,b:pul(pre,.3)>0?1:0,in:st.ins||'i'});g.restore()}
  if(N.id==='nevada')for(let q=0;q<60;q++){const a=Math.abs(Math.sin(q*12.9)*43758)%1,x=((a*hw*2+sec*(50+q%5*14))%(hw*2))-hw,y=((q*61+sec*(110+q%4*40))%(alto+80))-alto;E(g,'#ffffffdd',x,y,2+a*2.6,2+a*2.6,0,0)}
  part(g);g.restore();
}
/* la seña sale con la primera sílaba y se queda hasta que te toca. Flecha: por dónde viene. ?: alguien pregunta. Dos pisotones y aletas arriba. Balón: gol largo. Naranja y doble si va a la carrera */
function flechas(g,r,R,t,hw){if(r&&!Core.set.guide)return;for(const B of R.B){if(B.t>t+.02)break;if(t>B.hit)continue;const u=(t-B.t)/B.b*2,p=calm?0:Math.max(0,1-(((u%1)+1)%1)*1.8),X=Math.min(hw-30,COL/2*DX+22),ym=py(YO)-22,col=B.f?NAR:LIM;
  const en=(x,y,fn,w=24)=>{g.save();g.translate(x,y);g.scale(1+p*.14,1+p*.14);t_(g,col,4.5,()=>g.roundRect(-w,-24,w*2,48,24));fn();g.restore()};
  const una=(x,y,a)=>en(x,y,()=>{g.rotate(a);for(const q of B.f?[-7,5]:[0])l(g,INK,6,()=>{g.moveTo(q-5,-9);g.lineTo(q+5,0);g.lineTo(q-5,9)});if(!B.f)l(g,INK,6,()=>{g.moveTo(-11,0);g.lineTo(4,0)})});
  if(B.c==='i')una(-X,ym,0);if(B.c==='d')una(X,ym,Math.PI);if(B.c==='b')una(0,py(SITIOS-1)+6,-Math.PI/2);
  if(B.c==='q')en(X,ym,()=>{g.fillStyle=INK;g.font='900 38px "Londrina Solid","Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('?',0,3)});
  if(B.c==='s')en(0,py(SITIOS-1)+6,()=>{E(g,INK,-30,3,8,8,0,0);E(g,INK,-8,3,8,8,0,0);l(g,INK,6.5,()=>{g.moveTo(25,12);g.lineTo(25,0);g.moveTo(25,3);g.lineTo(13,-13);g.moveTo(25,3);g.lineTo(37,-13)})},52);
  if(B.c==='g')for(const e of[-1,1])en(e*X,ym,()=>{E(g,'#fff',0,0,17,17,0,3.6);const P=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];f(g,INK,()=>{for(let q=0;q<5;q++){const a=q*Math.PI*.4-Math.PI/2;g[q?'lineTo':'moveTo'](...P(a,6.5))}g.closePath();for(let q=0;q<5;q++){const a=(q+.5)*Math.PI*.4-Math.PI/2+Math.PI/5;g.moveTo(...P(a-.36,17));g.lineTo(...P(a,10.5));g.lineTo(...P(a+.36,17));g.closePath()}})})}}
const mez=(a,b,k)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
/* la tarjeta sube de un tirón y se pasa tantito */
function tarjeta(g,i,B,v,u,h,gol,soy,mala,sec){
  const w=DX-3,al=DY-2,k=calm?1:1+gol*.09;g.save();g.translate(0,-DY/2+4+(1-u)*36-h*9);if(mala)g.rotate(.2+Math.sin(sec*30)*.02);g.scale(k*(.72+.28*u),k*Math.max(.12,u));
  if(mala){t_(g,'#cbb48f',4,()=>g.rect(-w/2,-al/2,w,al));l(g,'#a98f66',4,()=>{for(let q=-2;q<3;q++){g.moveTo(q*10-4,-al/2+7);g.lineTo(q*10+4,al/2-7)}});g.fillStyle=INK;g.font='900 27px "Londrina Solid","Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('¿?',0,2)}
  else{pedazo(g,B.pic,v,i,-w/2,-al/2,w,al);l(g,INK,soy?6:2.2,()=>g.rect(-w/2,-al/2,w,al));if(soy)l(g,NAR,3,()=>g.rect(-w/2,-al/2,w,al))}
  g.restore();
}
function letreroTu(g,r,R,t,sec){if(r&&!Core.set.guide)return;const L=r&&t>r.B[0].t+9&&!r.L.lesson;const y=py(YO)-66+(calm?0:Math.sin(sec*4)*2.5),x=px(YO),k=L?.62:.8;if(r?st.hold||st.nota&&t<baja(R,st.nota.B,YO)&&t>st.nota.B.hit-.2:lugar(R,t,YO).u>.4)return;g.save();g.translate(x,y);g.scale(k,k);t_(g,NAR,4,()=>{g.moveTo(-21,-32);g.lineTo(21,-32);g.lineTo(21,-3);g.lineTo(8,-3);g.lineTo(0,8);g.lineTo(-8,-3);g.lineTo(-21,-3);g.closePath()});g.fillStyle=INK;g.font='900 21px "Londrina Solid","Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TÚ',0,-14.5);g.restore()}
/* la nevada tapa toda la tribuna menos tu lugar */
function nevasca(g,sec,hw,yb,abre){f(g,'#dfe8f7',()=>g.rect(-hw-10,yb(0)-DY-24,hw*2+20,DY*FIL+40));for(let q=0;q<46;q++){const a=Math.abs(Math.sin(q*17.3)*9631)%1,x=((a*hw*2+sec*(26+q%4*13))%(hw*2+160))-hw-80,y=yb(0)-DY-20+(q*47%365);f(g,q%3?'#ffffffb8':'#c6d4ee9c',()=>g.ellipse(x,y,54+a*36,15+a*10,-.12,0,7))}if(!abre)E(g,'#8295cf',px(YO),py(YO)-31,50,45,0,5)}
function part(g){for(const q of st.fx){const k=Math.max(0,q.v/q.m);g.globalAlpha=Math.min(1,k*2.4);if(q.txt){g.font=`900 ${q.z}px "Londrina Solid","Arial Black",sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y)}else{g.save();g.translate(q.x,q.y);if(q.conf)g.rotate(q.v*7+q.x);g.fillStyle=q.c;g.fillRect(-q.r,-q.r*.7,q.r*2,q.r*1.4);g.restore()}g.globalAlpha=1}}
const di=(txt,x,y,z,c=PAP,v=.75)=>st.fx.push({txt,x,y,z,c,v,m:v,vy:-28});
const NIV=[['primer','Primer tiempo','Cuatro gritos, y cada uno te toca distinto','Fácil','cuatro gritos','#d9f25c',INK],['porra','Se arma la porra','Llegan los pisotones y los goles largos','Media','seis gritos','#a9dcff',INK],['extra','Tiempo extra','Si oyes un redoble, lo que sigue va al doble','Difícil','a la carrera','#ff8a3c',INK],['penales','Tanda de penales','Casi todo va a la carrera y no hay descanso','Muy difícil','sin respiro','#ff7f92',INK],['nevada','Final bajo la nevada','La nieve tapa la tribuna: puro oído','Imposible','no se ve nada',INK,'#fffaf0'],['casa','Nadie se va a su casa','Gritos al azar, cada vez más rápidos','','Sin fin','#cbbcff',INK]]
  .map(([id,name,note,niv,sub,color,ink])=>({id,name,note,niv,sub,color,ink,song:id+'.mp3',data:DATA[id],endless:id==='casa',ciego:id==='nevada',letra:id!=='nevada',voz:{song:id+'-voces.mp3',aviso:'Cargando a la porra',data:{size:DATA[id].voces}}}));
const LEC=[['Ahí viene la ola','“¡Listos! ¡Ahí VIE-ne la ola!” Toca en “vie”',{demo:'i4 i4',tu:'i4 i4 i4 i5 i4'}],['Desde acá','“¡Desde acá VIE-ne ya!” Toca en “vie”, que aquí cae entre un tiempo y otro',{demo:'d4 d4',tu:'d4 d4 d3 d3 d4'}],['Uno, dos, tres','“¡Uno! ¡Dos! ¡Tres! ¡YA!” Toca en “ya”',{demo:'b4 b4',tu:'b4 b4 i4 b4 b4'}],['Quién ganó','“¿Quién ganó? ¡YO, YO!” Contesta con dos toques',{demo:'q4 q4',tu:'q4 q4 b4 q4 q4'}],['Bum, bum, cha','“¡Vamos! ¡BUM, BUM, CHA!” Tres toques parejitos',{demo:'s4 s4',tu:'s4 s4 d4 s4 s4'}],['Gol','“¡Tira… GOOOOL!” Toca en “gol”, aguanta y suelta cuando se corte el grito',{demo:'g4 g4',tu:'g4 g4 q4 g4 g4'}],['A la carrera','Si Retumbo redobla, el grito que sigue va al doble',{demo:'if4 qf4',tu:'if4 df4 bf4 qf4 gf4 if2 bf2 df2 qf2'}]];
const G={
  id:'ola',name:'La ola',gestos:1 /* el gol se aguanta */,night:'14,9,38',floor:.73,songVol:.49,vozVol:0 /* los gritos no van en una pista: S.grita los saca de su archivo uno por uno */,avisoArriba:1,
  bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: una tribuna con treinta y cinco pingüinos en seis filas; tú eres el pollito de la bufanda naranja, en la segunda fila, tercero desde la izquierda',intro:'Cada grito de la porra te pide algo distinto: un toque, dos, tres o aguantar. Oye la primera palabra y ya sabes qué sigue.',
    dark:'Con los ojos cerrados',learn:'Ensayo',quit:'Salir del estadio',other:'Elegir otro partido',guide:'Mostrar tu letrero, las señas y la letra',
    learnp:'Primero Copito lo hace solo. Cuando grita "¡tú, tú!", te toca a ti.',learnend:'Un truco: grita con ellos. Cada grito empieza con otra palabra y siempre te toca en el mismo lugar.',
    ranks:['¡Mosaico perfecto!','La tribuna entera te aplaude','Quedó con algunos huecos','Nadie supo qué decía','Mejor vende palomitas'],count:(a,b)=>`Le atinaste a ${a} de ${b}.`,help:'La primera palabra te dice qué grito es. En Ensayo puedes practicar cada uno por separado.',burnt:()=>'',endless:n=>n===1?'1 acierto':`${n} aciertos`,over:'Te sacaron de la porra.'},
  levels:NIV,lessons:LEC.map(([name,desc,o])=>({name,desc,id:'prac',letra:1,...o})),
  cast:[{name:'Copito',desc:'Eres tú. Es su primer partido y le tocó sentarse entre los más exigentes.',draw(g,t){g.translate(0,8);g.scale(1.75,1.75);const q=t%1.6;copito(g,t,{b:q<.35?1:0,h:q<.3?Math.sin(q/.3*Math.PI):0,m:t%8>6.2?-1:q<.5?1:0,alza:q<.5?.7:0})}},
    {name:'Los de junto',desc:'Tienen abono desde hace veinte años. Si fallas, te lo van a hacer saber.',draw(g,t){g.translate(0,6);g.scale(1.35,1.35);const e=t%6>3.6?-1:0;g.save();g.translate(-35,0);pingu(g,t,{v:4,m:e,mx:e?1:0,b:e?0:t%1<.3?1:0});g.restore();g.translate(35,0);pingu(g,t,{v:9,m:e,mx:e?-1:0,b:e?0:(t+.4)%1<.3?1:0})}},
    {name:'Retumbo y Pita',desc:'La banda. Pita pregona los gritos y Retumbo redobla cuando el que sigue va a la carrera.',draw(g,t){const q=t%.7,p=Math.max(0,1-q/.24),a=(t/2.8|0)%2;g.translate(-46,8);g.scale(.92,.92);retumbo(g,t,{p:a?0:p});g.translate(118,0);pita(g,t,{p:a?p:0,b:a&&p>.1?1:0,in:'inds'[(t/5.6|0)%4]})}}],
  build,draw,tick:mover,
  reset(){st.fx.length=0;st.until=0;st.yo=st.mal=-9e9;st.nota=st.hold=st.voz=st.fiesta=null},
  onLibre(){S.calla();st.hold=null},
  onTap(){},
  onHit(a,q,why){const n=a[0],ya=Core.ac.currentTime,t=n.auto?Math.max(ya,Core.run.start+n.t):0,v=n.auto?.62:q===2?.78:.66;
    if(n.up){S.calla();st.hold=null;if(why)why=why.replace('un pelito','soltaste un pelito')}else if(n.par){S.larga(t||ya,n,v,n.auto?n.par.t-n.t:0,!n.auto);st.hold=n}else{S.calla();st.hold=null;S.yo(t||ya,n,v,!n.auto)}
    st.nota=n;st.yo=now();st.mood=1;st.until=now()+320;if(!n.auto&&!calm)for(let k=0;k<(q===2?6:2);k++)st.fx.push({x:px(YO)+(Math.random()-.5)*60,y:py(YO)-60,vx:(Math.random()-.5)*190,vy:-90-Math.random()*90,gv:420,r:2.6+Math.random()*2,c:k%2?LIM:PAP,v:.5,m:.5});if(why)di(why,px(YO),py(YO)-88,20)},
  onMiss(n,why){S.calla();st.hold=null;if(n.up)why=why==='muy pronto'?'¡aguántala más!':'¡ya bájala!';S.mal(Core.ac.currentTime);S.chist(Core.ac.currentTime);st.nota=n;st.mal=now();st.mood=-1;st.until=now()+900;if(why)di(why,px(YO),py(YO)-88,20,'#ffc7cf',.9)},
  onStray(){S.mal(Core.ac.currentTime);st.mood=-1;st.until=now()+320},onBurn(){},
  eyes(g,V,o){const s=VE.s||1,m=now()<st.until?st.mood:0;g.save();g.translate(VE.cx||V.W/2,V.floor);g.scale(s,s);const X=px(YO),Y=py(YO)-41;
    const par=(x,y,k,m,mx=0,my=0)=>{for(const e of[-1,1]){const q=x+e*9*k;if(m>0)l(g,'#fff',3.6,()=>g.arc(q,y+2,5.4*k,Math.PI+.2,-.2));else{E(g,'#fff',q,y,6*k,6.6*k,0,0);E(g,'#0e0926',q+mx*2.6*k,y+my*2.6*k,2.7*k,3*k,0,0);if(m<0)l(g,'#0e0926',4*k,()=>{g.moveTo(q-e*8*k,y-9*k);g.lineTo(q+e*6*k,y-4*k)})}}};
    if(!o.still)for(const i of[YO-1,YO+1,YO-COL])par(px(i),py(i)-34,.64,0);else if((now()-st.mal)<1300)for(const i of[YO-1,YO+1,YO-COL])par(px(i),py(i)-34,.68,-1,Math.sign(TU[0]-i%COL),Math.sign(TU[1]-(i/COL|0)));par(X,Y,1.1,m);if(o.still)part(g);g.restore()},
  over(g,V,o){const r=o.run;if(!r||!['play','pause'].includes(o.mode)||!Core.set.guide)return;const t=o.now;
    if(r.turno!==undefined){const b=r.L.b||.62;if(t<r.B[0].t-.02)return letrero(g,V,'Mira a Copito','');if(t>=r.turno-.05&&t<r.turno+2.4*b)return letrero(g,V,'¡Te toca!','')}
    if(o.pit){if(t<r.B[0].ent)letrero(g,V,'Escucha a la banda','');return}
    if(!r.L.letra&&!r.L.lesson)return;let B=null;for(const q of r.B){if(q.t>t+.03)break;if(t<q.fin+.55)B=q}if(B)frase(g,V,B,t)}
};
function letrero(g,V,a,b){const z=Math.min(32,V.W*.075),y=V.H-z*1.5;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=INK;g.fillStyle=PAP;g.font=`900 ${z}px "Londrina Solid","Arial Black",sans-serif`;g.lineWidth=9;g.strokeText(a,V.W/2,y);g.fillText(a,V.W/2,y)}
/* la letra del grito: se enciende sílaba por sílaba y las tuyas van en naranja. El gol se va llenando mientras hay que aguantarlo */
function frase(g,V,B,t){const O=OLA[B.c],s=B.f&&O.r0?[O.r0,...O.s.slice(1)]:O.s;let z=Math.min(36,V.W*.088);const F=()=>g.font=`900 ${z}px "Londrina Solid","Arial Black",sans-serif`;F();const an=()=>s.map(q=>g.measureText(q).width+z*.03);let a=an(),T=a.reduce((x,q)=>x+q,0);if(T>V.W-28){z*=(V.W-28)/T;F();a=an();T=a.reduce((x,q)=>x+q,0)}
  const y=V.H-z*1.5;g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';let act=-1;B.TT.forEach((x,i)=>{if(t>=x-.02)act=i});
  for(const capa of[0,1]){let x=V.W/2-T/2;s.forEach((q,i)=>{const tu=O.tu.includes(i),yy=i===act&&!calm&&t<B.TT[i]+.3?y-6:y;if(capa){g.fillStyle=tu?(B.sol?'#ffd9c0':NAR):i<=act?LIM:PAP;g.fillText(q,x,yy);if(tu&&B.sol&&t>B.hit){g.save();g.beginPath();g.rect(x,yy-z,a[i]*Math.min(1,(t-B.hit)/(B.sol-B.hit)),z*2);g.clip();g.fillStyle=NAR;g.fillText(q,x,yy);g.restore()}}else{g.lineWidth=9;g.strokeStyle=INK;g.strokeText(q,x,yy)}x+=a[i]})}}
Core.pon(G,{S,ola,vacio,st,now});
}
/* ================ g12 ================ */
{
/* bars: cada compás es [segundo en que empieza, segundos por tiempo, qué hace la cuerda]
   e entra (gira sola), n normal, p al doble, t a la mitad, c cojeando, r a contratiempo, z tres por cada dos tiempos, a detenida, g brinco grande (un salto, dos vueltas), f fin. av: [segundo, aviso, compás donde manda] */
const DATA={"demo": {"size": 0, "voces": 0}, "parque": {"size": 0, "voces": 0}, "azotea": {"size": 0, "voces": 0}, "gimnasio": {"size": 0, "voces": 0}, "teatro": {"size": 0, "voces": 0}, "tren": {"size": 0, "voces": 0}, "recreo": {"size": 0, "voces": 0}}, BANCO={"m":{"picante":[58.2466,0.997,0,0.0506],"alto":[59.2937,1.187,0,0.041],"entra":[60.5307,2.422,0,0.1119],"pica":[63.0027,2.452,0,0.0717],"@entra18":[65.9046,1.995,0,0.1119],"@v19":[67.9496,2.09,0,0.1387],"@picante20":[70.0896,0.835,0,0.0506],"@v20":[70.9746,1.065,0,0.0398],"@v21":[72.0896,2.0,0,0.0717],"@brinco22":[74.1396,1.095,0,0.055],"@v22":[75.2846,1.145,0,0.1186],"@alto24":[76.4795,0.985,0,0.041],"@v24":[77.5145,1.165,0,0.1376],"@sigue37":[78.7295,1.08,0,0.16],"@picante38":[79.8594,0.81,0,0.0506],"@v38":[80.7194,1.04,0,0.0398],"@v39":[81.8094,1.945,0,0.0717],"@picante49":[83.8044,0.8,0,0.0506],"@v49":[84.6544,1.025,0,0.0398],"@alto50":[85.7293,0.95,0,0.041],"@v50":[86.7293,1.005,0,0.054]}};
const {osc,hiss,kit,calm}=Core;
const S={
  /* la cuerda contra el piso */
  zas(t,v=1){hiss(t,.055,.8*v,'bandpass',2700,.6);hiss(t,.016,.5*v,'highpass',6200);osc(t,190,{to:62,d:.1,g:.34*v})},
  aire(t,d){hiss(t,d,.045,'bandpass',420,1.3,1500)},
  canta(t,q){Core.silaba(t,q,0,q==='pica'?.8:1.15)},
  /* el silbido del brinco grande: sube, se queda y cae */
  silbo(t,b){osc(t,520,{to:1320,sl:b*.85,to2:430,d:b*2,g:.13,flat:1})},
  brinco(t,grande){osc(t,grande?240:330,{to:grande?900:640,d:grande?.24:.09,g:.15,w:'triangle'});hiss(t,.03,.07,'highpass',4200)},
  cae(t){osc(t,120,{to:46,d:.2,g:.28});hiss(t,.12,.12,'lowpass',700)},
  tropiezo(t){osc(t,360,{to:120,d:.22,g:.16,w:'sawtooth'});hiss(t+.02,.12,.18,'bandpass',900,.8);osc(t+.1,210,{to:170,d:.14,g:.12,w:'triangle'})},
  arrastra(t){hiss(t,.1,.12,'bandpass',1500,.9)},
  timbre(t){for(let k=0;k<14;k++){osc(t+k*.075,1480,{d:.09,g:.09});osc(t+k*.075,2215,{d:.07,g:.06})}},
  /* el silbato del tren: tres notas juntas, dos veces */
  pita(t){for(const [a,d] of[[0,.32],[.42,1]])for(const [z,v] of[[587,.075],[740,.06],[880,.05]]){osc(t+a,z*.985,{to:z,sl:.09,d,g:v,flat:1,w:'triangle'});if(z===587)hiss(t+a,d,.05,'bandpass',2100,.7)}},
  palma(t){hiss(t,.07,.2,'bandpass',1500,1.1)},
  aplauso(t){for(let k=0;k<46;k++)hiss(t+k*.032+Math.random()*.03,.05,.13*Math.min(1,k/8)*(k>32?(46-k)/14:1),'bandpass',1100+Math.random()*1300,.9)}
};
const TX={tortuga:'¡Tortuga!',cojito:'¡De cojito!',reves:'¡Al revés!',trenzado:'¡Trenzado!',picante:'¡Picante!',alto:'¡Alto!',brinco:'¡Brinco grande!',sigue:'¡Sigue!',entra:'¡Lista, entra!'};
const LETRA={'una gata de turbante':'Una gata de turbante','fue a comprar un elefante':'fue a comprar un elefante','y les echó':'y les echó…','pica pica pica pica':'¡pica, pica, pica, pica!','pica pica':'¡pica, pica!','estornudó el vigilante':'Estornudó el vigilante','y se cayó del estante':'y se cayó del estante','quién trajo más':'¿Quién trajo más?','el robot cuenta los pasos':'El robot cuenta los pasos','con los dedos en los vasos':'con los dedos en los vasos','se le atora':'Se le atora…','prisa corre por delante':'Prisa corre por delante','porque comió':'porque comió…','y se le derrite un guante':'y se le derrite un guante','una nube pasa lejos':'Una nube pasa lejos','la gata dio un':'La gata dio un…','y se peinó en los espejos':'y se peinó en los espejos','y luego dio un':'Y luego dio un…','y dijo ya':'y dijo: ¡ya!','ya la cuerda va delante':'Ya la cuerda va delante','échale más':'¡Échale más!','quién puso más':'¿Quién puso más?','ya tocaron':'Ya tocaron…'};
const GR={n:'La cuerda',p:'¡Picante!',g:'¡Brinco grande!',t:'¡Tortuga!',c:'¡De cojito!',r:'¡Al revés!',z:'¡Trenzado!'};
/* en qué tiempos del compás pega la cuerda */
const PEGA={u:[0],w:[0,.5,1],e:[0,1,2,3],n:[0,1,2,3],g:[0,1,2,3],p:[0,.5,1,1.5,2,2.5,3,3.5],t:[0,2],c:[0,1.5,2,3.5],r:[.5,1.5,2.5,3.5],z:[0,2/3,4/3,2,8/3,10/3]},PASO={p:.5,z:2/3};
/* arma vueltas de cuerda y brincos. La regla completa: se brinca en cada golpe, menos en el segundo del brinco grande */
function vueltas(r,B){
  for(const [t,b,q,auto] of B){
    r.bars.push({t,b,q,auto});if(q==='a'||q==='f'){r.sl.corta=1;continue}
    PEGA[q].forEach((x,k)=>{const h=t+x*b,pasa=q==='g'&&k===1,u=r.sl.at(-1);if(u&&!r.sl.corta&&h-u.t<2.6*b){u.p=h-u.t;if(u.N&&!u.N.big)u.N.dur=vuelo(u.p,u.N.b,u.N.q2)}r.sl.corta=0;
      const s={t:h,p:(PASO[q]||1)*b,a:u?h-u.t:9,q,pasa};r.sl.push(s);r.ev.push({t:h,f:z=>S.zas(z,pasa?.7:1)});
      if(q==='e'||pasa)return;const N=s.N={t:h,s:0,q2:q,big:q==='g'&&k===0,b,k,group:GR[q],dur:0};N.dur=N.big?b*1.92:vuelo(s.p,b,q);if(auto)N.auto=true;r.notes.push(N)});
    if(q==='g')r.ev.push({t,f:z=>S.silbo(z,b)},{t:t+2*b,f:S.cae});
  }
  for(const s of r.sl){if(s.aire)continue;s.aire=1;const p=Math.min(s.a,.62);if(p>.36&&s.t>p)r.ev.push({t:s.t-p*.42,f:z=>S.aire(z,p*.4)})}
}
/* cuánto dura en el aire: en ¡tortuga! flota, en ¡picante! apenas despega */
const vuelo=(p,b,q)=>q==='t'?Math.min(.8,p*.72):Math.min(.34,Math.max(.12,(q==='p'?.88:.6)*Math.min(p,b)));
function build(L){
  const r={notes:[],ev:[],sl:[],av:[],bars:[],letra:[],len:0,tail:.9};
  if(L.lesson){
    const b=.58,T0=.35;let t=T0,auto=true;const B=[],EMP={picante:2.5,alto:2,brinco:2,sigue:2,entra:0,tortuga:1,cojito:2,reves:2,trenzado:2};r.tail=.35;
    L.seq.forEach(([q,av],i)=>{
      B.push([t,b,q,auto]);const T=t;if(av){r.av.push([T+EMP[av]*b,av,T+4*b]);r.ev.push({t:T+EMP[av]*b-.14,justo:1,f:z=>S.canta(z+.14,av)})}
      if('ptcrz'.includes(q))r.ev.push({t:T+PEGA[q][0]*b-.14,justo:1,f:z=>S.canta(z+.14,q==='p'?'pica':'='+q)});
      if(q==='f'){r.ev.push({t:T,f:z=>{kit.kick(z);kit.bass(z,48,b*2)}})}
      else if(q==='a'){r.ev.push({t:T,f:kit.kick});for(let x=0;x<4;x++)r.ev.push({t:T+x*b,f:z=>kit.tick(z,x===0)})}
      else if(q==='c')for(const x of PEGA.c)r.ev.push({t:T+x*b,f:x%1?S.palma:kit.kick},{t:T+x*b,f:z=>kit.bass(z,x<2?48:43,b*.8)});
      else if(q==='z')PEGA.z.forEach((x,k)=>r.ev.push({t:T+x*b,f:k%3?z=>kit.hat(z,.08):kit.kick},{t:T+x*b,f:z=>kit.bass(z,48+[0,4,7][k%3],b*.5)}));
      else if(q==='r')for(let x=0;x<4;x++)r.ev.push({t:T+x*b,f:kit.kick},{t:T+(x+.5)*b,f:S.palma},{t:T+(x+.5)*b,f:z=>kit.bass(z,x<2?48:43,b*.4)});
      else for(let x=0;x<4;x++){r.ev.push({t:T+x*b,f:x%2?S.palma:kit.kick},{t:T+(x+.5)*b,f:z=>kit.hat(z,.05)});if(x%2===0)r.ev.push({t:T+x*b,f:z=>kit.bass(z,[48,,43][x]+(i%2?-3:0),b*.8)})}
      if(q==='a'&&av==='entra')auto=false;t+=4*b});
    r.tuyo=B.find(q=>!q[3])?.[0]??0;vueltas(r,B);r.len=t-2.4*b;return r;
  }
  if(L.endless)return sinFin(L,r);
  vueltas(r,L.data.bars);r.av=L.data.av;r.letra=L.data.letra;r.ev.push({t:L.data.bars.at(-1)[0]+.05,f:['gimnasio','teatro'].includes(L.id)?S.aplauso:L.id==='tren'?S.pita:S.timbre});r.len=L.data.bars.at(-1)[0]+1.6;return r;
}

/* El recreo eterno: cada lugar está grabado haciendo las ocho cosas que puede hacer la cuerda, con sus cuatro acordes, y al jugar se corta el compás que toque.
   Para cambiar de lugar la cuerda siempre se detiene y se oye "¡lista, entra!" ya con la velocidad nueva. */
const TIPOS='npagtcrz',QUE={p:'picante',a:'alto',g:'brinco',t:'tortuga',c:'cojito',r:'reves',z:'trenzado'},az=a=>a[Math.random()*a.length|0];
function sinFin(L,r){
  const T=L.data.temas,V=T.map(s=>60/s.b);let j=0,t=.1;r.poda=['bars','sl'];r.secs=[];
  r.mas=()=>{const [p,k]=j<T.length?[j,0]:Core.otra(r,V,118,176,3),s=T[p],rit=2**(k/12),b=s.b/rit,D=4*b;r.ult=p;r.secs.push({t,n:s.n});
    const sabe=['pag','pagt','pagtc','pagtcr'][j]||'pagtcrz',cadena=Math.min(.68,.12+j*.09),nuevo=['','t','c','r','z'][j]||'',n=j<1?12:16,q=['a'];let ver=0;
    /* después de un compás especial puede venir otro sin descanso, cada vez más seguido */
    while(q.length<n){const u=q.at(-1),quedan=n-q.length;
      if(q.length===1){q.push('n');ver=1}
      else if(u==='n')if(ver<2-(j>4&&Math.random()<.5)||quedan<2){q.push('n');ver++}else{q.push(nuevo&&!q.includes(nuevo)?nuevo:az([...sabe]));ver=0}
      else if(quedan>1&&Math.random()<cadena)q.push(az([...sabe].filter(c=>c!=='a'||u!=='a')));
      else{q.push('n');ver=1}}
    if(q.at(-1)==='a')q[n-1]='n';
    const voz=(nm,T0,gr)=>{const v=s.v[nm];if(v)r.ev.push({t:Math.max(0,T0-v[2]/rit),justo:1,f:z=>Core.corte(z,L.voz.buf,L.voz.lead+v[0],v[1]/rit,rit,G.vozVol)})};
    const B=[];let par=0;
    q.forEach((c,i)=>{const T0=t+i*D,sig=q[i+1]||'a',z=s.z+(TIPOS.indexOf(c)*4+i%4)*4*s.b;
      r.ev.push({t:T0,justo:1,f:y=>Core.corte(y,L.buf,L.lead+z,D,rit)});B.push([T0,b,c]);
      const av=i===0?'entra':c==='a'&&sig==='n'?'sigue':sig!=='n'?QUE[sig]:null,EMP={picante:2.5,alto:2,brinco:2,sigue:2,entra:0,tortuga:1,cojito:2,reves:2,trenzado:2};
      if(av){r.av.push([T0+EMP[av]*b,av,T0+D]);voz(av,T0+EMP[av]*b)}
      if(c==='n'){if(!av){const e=i%4%2+2*(par%2);voz('v'+e,T0);r.letra.push([T0,s.r[e]]);if(i%2)par++}else if(av==='tortuga'){voz('y',T0);r.letra.push([T0,'Y la…'])}else if(Math.random()<.7){const e=Math.random()*2|0;voz('m'+e,T0);r.letra.push([T0,s.m[e]])}}
      else if(j<9){if(!av)voz('='+c,T0+PEGA[c]?.[0]*b);else if(av!=='tortuga')voz('-'+c,T0+PEGA[c]?.[0]*b)}});
    vueltas(r,B);j++;t+=n*D;r.len=t;for(const x of['av','letra','secs'])if(r[x].length>90)r[x].splice(0,45)};
  return r;
}

/* ---------- dibujo ---------- */
const st={fx:[],hit:-9e9,big:0,dur:.3,mal:-9e9,bufa:-9e9,lado:1,telon:0,racha:0,q:'n',k:0,sig:0,timb:-9e9,tiza:[]};
const now=()=>performance.now();
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const INK='#23304a',PAP='#fffdf2',ROJ='#e8503a',LIM='#cbe35f';
const t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const E=(g,c,x,y,a,b,r=0,w=4)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
const tubo=(g,c,w,fn)=>{l(g,INK,w+8,fn);l(g,c,w,fn)};
const tenis=(g,x,y,c,a=0,e=1)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(e,1);t_(g,c,4,()=>{g.moveTo(-9,-13);g.lineTo(4,-13);g.quadraticCurveTo(8,-6,15,-4);g.quadraticCurveTo(20,-1,18,5);g.lineTo(-10,5);g.closePath()});t_(g,PAP,3.4,()=>g.roundRect(-12,3,32,7,3.5));l(g,PAP,3,()=>{g.moveTo(3,-8);g.lineTo(8,-10);g.moveTo(7,-4);g.lineTo(12,-6)});g.restore()};
const sombra=(g,k=1,a=.2)=>f(g,`rgba(35,48,74,${a})`,()=>g.ellipse(0,3,42*k,9*k,0,0,7));
/* TIESO da vuelta a la cuerda en ocho pasos exactos. mano: a dónde llega su brazo, en sus coordenadas */
function tieso(g,sec,o={}){
  const m=o.mood||0,[mx,my]=o.mano||[62,-104],q=o.p%2?1:-1,z=calm?0:q*1.4;
  for(const e of[-1,1]){l(g,INK,15,()=>{g.moveTo(e*13,-58);g.lineTo(e*15,-12)});l(g,'#b8c7d9',7,()=>{g.moveTo(e*13,-58);g.lineTo(e*15,-12)});tenis(g,e*15-2,-8,ROJ,0,1)}
  // la otra mano, en la cintura
  l(g,INK,15,()=>{g.moveTo(-30,-106);g.lineTo(-58,-88);g.lineTo(-38,-68)});l(g,'#b8c7d9',7,()=>{g.moveTo(-30,-106);g.lineTo(-58,-88);g.lineTo(-38,-68)});
  t_(g,'#5fd3b0',5.5,()=>g.roundRect(-35,-122,70,68,9));f(g,'#3fae8e',()=>g.roundRect(14,-118,17,60,5));t_(g,PAP,4,()=>g.arc(-8,-90,15,0,7));l(g,ROJ,4,()=>{const a=-Math.PI/2+Math.floor(((o.f||0)/(Math.PI*2)+1)%1*8)/8*Math.PI*2;g.moveTo(-8,-90);g.lineTo(-8+Math.cos(a)*10,-90+Math.sin(a)*10)});for(const y of[-108,-98,-88])E(g,INK,23,y,2.4,2.4,0,0);t_(g,ROJ,4,()=>{g.moveTo(-14,-129);g.lineTo(0,-122);g.lineTo(14,-129);g.lineTo(14,-115);g.lineTo(0,-122);g.lineTo(-14,-115);g.closePath()});
  g.save();g.translate(0,-128+z);l(g,INK,6,()=>{g.moveTo(0,-54);g.lineTo(0,-70)});E(g,m>0?'#ffd64f':ROJ,0,-76,8,8,0,4);for(const e of[-1,1])t_(g,'#b8c7d9',4,()=>g.roundRect(e*39-6,-40,12,20,3));t_(g,'#7fe3c5',5.5,()=>g.roundRect(-37,-55,74,52,8));t_(g,INK,3,()=>g.roundRect(-29,-47,58,36,6));
  if(m<0)for(const e of[-1,1])l(g,'#ffd64f',4,()=>{g.moveTo(e*14-5,-37);g.lineTo(e*14+5,-27);g.moveTo(e*14+5,-37);g.lineTo(e*14-5,-27)});else for(const e of[-1,1])f(g,'#ffd64f',()=>sec%3.1<.09?g.rect(e*14-6,-33,12,3):m>0?g.rect(e*14-6,-36,12,8):g.rect(e*14-3,-39,10,13));
  if(o.canta)t_(g,'#ffd64f',2,()=>g.rect(-9,-22,18,8));else l(g,'#7fe3c5',3,()=>{for(let q=-8;q<=8;q+=8){g.moveTo(q,-18);g.lineTo(q+4,-18)}});g.restore();
  l(g,INK,15,()=>{g.moveTo(30,-106);g.lineTo(mx,my)});l(g,'#b8c7d9',7,()=>{g.moveTo(30,-106);g.lineTo(mx,my)});E(g,'#ffd64f',mx,my,9.5,9.5,0,4);
}
/* SUELTA brinca sin apurarse. h: altura (0 a 1), mood: 1 contenta, -1 tropezón, -2 ofendida */
function suelta(g,sec,o={}){
  const h=o.h||0,m=o.mood||0,ag=o.ag||0,w=calm?0:Math.sin(sec*2.3)*(h>.05?.35:1),x=w*7;g.save();if(o.gr){g.translate(0,-95);g.rotate(o.gr);g.translate(0,95)}g.translate(0,ag*7);g.scale(1+ag*.06,1-ag*.07);
  tubo(g,'#ff9d45',11,()=>{g.moveTo(-10,-54);g.bezierCurveTo(-52,-50+w*8+h*26,-66,-88-w*12+h*34,-46-w*10-h*14,-112+h*40);g.quadraticCurveTo(-34-w*8,-126+h*40,-24-w*8,-116+h*40)});
  for(const e of[-1,1]){if(o.cojo&&e>0){tubo(g,'#ff9d45',11,()=>{g.moveTo(8,-54);g.quadraticCurveTo(34,-44,27,-26)});g.save();g.translate(27,-24);g.rotate(1.15);t_(g,'#8a5fd0',4,()=>g.rect(-10,-7,20,11));tenis(g,-1,16,LIM,0,1);g.restore();continue}const d=e*(15+h*9)+(m===-1?e*6:0)+(o.cojo?9:0),y=-14-h*13;tubo(g,'#ff9d45',11,()=>{g.moveTo(e*8,-54);g.quadraticCurveTo(e*(24+h*12)+x*.4,-38-h*5,d,y-10)});t_(g,'#8a5fd0',4,()=>{g.moveTo(d-10,y-18);g.lineTo(d+10,y-18);g.lineTo(d+8,y-6);g.lineTo(d-8,y-6);g.closePath()});tenis(g,d-(e<0?1:4),y+5,LIM,h*e*.3+(m===-1?e*.3:0),e)}
  t_(g,'#ff9d45',5.5,()=>{g.moveTo(-19,-46);g.bezierCurveTo(-34+x,-84,-22-x,-108,-15+x*.6,-126);g.lineTo(17+x*.6,-126);g.bezierCurveTo(26-x,-108,30+x,-84,19,-46);g.quadraticCurveTo(0,-38,-19,-46)});f(g,'#fff0dc',()=>g.ellipse(2+x*.2,-78,11,24,x*.01,0,7));l(g,'#d8702a',5,()=>{for(const y of[-106,-92]){g.moveTo(-19+x*.3,y);g.lineTo(-9+x*.3,y+3)}});
  // brazos de fideo: cruzados si está ofendida
  if(m===-2)for(const e of[1,-1])tubo(g,'#ff9d45',10,()=>{g.moveTo(e*17,-112);g.quadraticCurveTo(e*32,-88,-e*12,-86+e*4)});else for(const e of[-1,1])tubo(g,'#ff9d45',10,()=>{g.moveTo(e*14+x*.6,-116);g.bezierCurveTo(e*38+x*.4,-108-h*16,e*42,-84-w*e*8-h*46,e*(50+h*6),-78+w*e*8-h*62)});
  t_(g,'#8a5fd0',4.5,()=>{g.moveTo(-12+x*.6,-128);g.quadraticCurveTo(-40,-126+w*7-h*22,-58,-106+w*10-h*50);g.lineTo(-50,-95+w*10-h*44);g.quadraticCurveTo(-34,-108+w*7-h*14,-8+x*.6,-113)});t_(g,'#8a5fd0',4.5,()=>g.roundRect(-19+x*.6,-132,40,16,8));
  g.save();g.translate(3+x*.8,-156);g.rotate(w*.1+(m===-1?.22:0));const or=m<0?.55:0;for(const e of[-1,1]){t_(g,'#ff9d45',5,()=>{g.moveTo(e*9,-23);g.lineTo(e*(29+or*22),-45+or*30);g.lineTo(e*34,-9);g.closePath()});f(g,'#ffc9b8',()=>{g.moveTo(e*18,-22+or*4);g.lineTo(e*(26+or*18),-34+or*24);g.lineTo(e*28,-15)})}
  t_(g,'#ff9d45',5.5,()=>{const c=m===-2?4:0;g.moveTo(-37,0);g.bezierCurveTo(-37,-36,37,-36,37,0);g.bezierCurveTo(36+c,30,-36-c,30,-37,0)});l(g,'#d8702a',5,()=>{for(const q of[-8,0,8]){g.moveTo(q,-25);g.lineTo(q*.8,-16)}});f(g,'#fff0dc',()=>g.ellipse(2,12,18,10,0,0,7));
  for(const e of[-1,1]){const X=e*16+2;if(m>0)l(g,INK,4.5,()=>g.arc(X,-1,7,Math.PI+.2,-.2));else{E(g,PAP,X,-3,9.5,m===-1?10.5:9,0,3.6);E(g,INK,m===-2?X+(e<0?4:6):X+2,m===-1?-3:0,3.4,m===-1?3.4:4.6,0,0);if(m!==-1){f(g,'#ff9d45',()=>{g.moveTo(X-11,-16);g.lineTo(X+11,-16);g.lineTo(X+11,m===-2&&e<0?-1:-5);g.lineTo(X-11,m===-2&&e>0?-1:-5)});l(g,INK,4,()=>{g.moveTo(X-9,m===-2&&e>0?-1:-4);g.lineTo(X+9,m===-2&&e<0?-1:-4)})}}}
  f(g,ROJ,()=>{g.moveTo(-3,6);g.lineTo(7,6);g.lineTo(2,11)});if(m===-1)t_(g,'#7a1838',3,()=>g.ellipse(2,18,5,5,0,0,7));else if(m===-2)l(g,INK,3.6,()=>{g.moveTo(-6,18);g.quadraticCurveTo(2,12,10,18)});else l(g,INK,3.4,()=>{g.moveTo(-7,14);g.quadraticCurveTo(-2,19,2,13);g.quadraticCurveTo(6,19,11,14)});if(m===-2)for(const e of[-1,1])f(g,'#ff7a5c88',()=>g.ellipse(e*25+2,9,7,5,0,0,7));
  l(g,INK,2.6,()=>{for(const e of[-1,1]){g.moveTo(e*24+2,8);g.lineTo(e*45+2,4);g.moveTo(e*24+2,13);g.lineTo(e*44+2,17)}});NEO.audif(g,0,-1,38,NEO.C.li,INK,1.05);g.restore();g.restore();
}
/* PRISA quiere darle más rápido. e: hacia dónde mira (-1 izquierda) */
function prisa(g,sec,o={}){
  const m=o.mood||0,e0=o.lado||1,[mx,my]=o.mano||[52,-96],k=calm?0:Math.sin(sec*(o.quieta?9:17))*2.6;g.save();g.scale(e0,1);g.translate(0,calm?0:-Math.abs(k)*1.5);
  for(const e of[-1,1]){const d=e*14+k*e*1.4;tubo(g,'#c9c1d6',8,()=>{g.moveTo(e*6,-50);g.lineTo(e*16+4,-32);g.lineTo(d-4,-14)});tenis(g,d-6,-8+Math.max(0,k*e)*-1.6,'#ffd64f',0,1)}
  E(g,PAP,-22,-52,9,9,0,4);tubo(g,'#c9c1d6',8,()=>{g.moveTo(-10,-103);g.lineTo(-32,-86+k);g.lineTo(-22,-64)});
  t_(g,'#c9c1d6',5.5,()=>{g.moveTo(-17,-48);g.bezierCurveTo(-24,-78,-12,-104,-7,-110);g.lineTo(15,-110);g.bezierCurveTo(22,-92,22,-66,15,-48);g.quadraticCurveTo(0,-40,-17,-48)});
  t_(g,'#ff7fb0',4.5,()=>{g.moveTo(-18,-60);g.lineTo(18,-60);g.lineTo(15,-46);g.quadraticCurveTo(0,-39,-17,-46);g.closePath()});t_(g,PAP,4,()=>g.roundRect(-11,-98,26,27,4));g.save();g.translate(2,-83);g.scale(e0,1);g.fillStyle=INK;g.font='400 21px Boogaloo,"Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('½',0,1);g.restore();
  g.save();g.translate(12,-134);g.rotate(m<0?.25:k*.014);for(const [a,y] of[[-1.05,-12],[-1.32,-17]]){g.save();g.translate(-12,y);g.rotate(a+k*.03);t_(g,'#c9c1d6',5,()=>g.ellipse(0,-34,9.5,38,0,0,7));f(g,'#ffb6cf',()=>g.ellipse(1,-32,4,26,0,0,7));g.restore()}
  t_(g,'#c9c1d6',5.5,()=>{g.moveTo(-27,-2);g.bezierCurveTo(-28,-32,22,-34,27,-8);g.bezierCurveTo(42,-4,40,14,24,17);g.bezierCurveTo(0,25,-26,22,-27,-2)});f(g,PAP,()=>g.ellipse(24,7,12,8.5,0,0,7));t_(g,'#ff7fb0',3,()=>g.ellipse(35,1,5,3.8,0,0,7));f(g,'#ffb6cf',()=>g.ellipse(-2,10,7,4.5,0,0,7));
  if(o.canta)t_(g,'#7a1838',3,()=>g.ellipse(22,15,7,6.5,0,0,7));else t_(g,PAP,3,()=>g.rect(20,13,9,m<0?11:8));
  if(m>0)l(g,INK,4.5,()=>g.arc(8,-5,7,Math.PI+.2,-.2));else{E(g,PAP,8,-7,10,11.5,0,4);E(g,INK,12,-7,3.4,3.8,0,0)}if(!calm&&Math.sin(sec*3)>.3)t_(g,'#8fd8ff',3,()=>{g.moveTo(-30,-22);g.quadraticCurveTo(-38,-10,-31,-8);g.quadraticCurveTo(-24,-10,-30,-22)});g.restore();
  tubo(g,'#c9c1d6',8,()=>{g.moveTo(13,-103);g.quadraticCurveTo(30,(-103+my)/2+10,mx,my)});g.restore();
}
/* la vuelta: 0 es la cuerda en el piso y π arriba. Cuando se detiene, se queda en alto, y baja justo para el golpe que sigue */
function fase(r,t){
  const L=r.sl;let i=st.sig;if(i>=L.length||L[Math.max(0,i-1)].t>t)i=0;while(i<L.length&&L[i].t<=t)i++;st.sig=i;const a=L[i-1],b=L[i],ar=Math.PI,me=calm?0:Math.sin(t*3)*.07;
  if(a&&b&&b.t-a.t<a.p*1.5)return 2*ar*(t-a.t)/(b.t-a.t);
  if(a&&t-a.t<a.p*.5)return 2*ar*(t-a.t)/a.p;if(b&&b.t-t<b.p*.5)return 2*ar-2*ar*(b.t-t)/b.p;return ar+me;
}
const RO={L:[-101,-90],R:[101,-90],R0:98};
function cuerda(g,fi,H,frente){
  const P=[];for(let k=0;k<=24;k++){const u=k/24,s=Math.sin(Math.PI*u)**.72,a=fi+.34*(1-Math.sin(Math.PI*u));P.push([H[0][0]+(H[1][0]-H[0][0])*u,H[0][1]+(H[1][1]-H[0][1])*u+Math.cos(a)*(RO.R0)*s+Math.sin(a)*-9*s])}
  const ruta=()=>P.forEach((p,k)=>g[k?'lineTo':'moveTo'](...p)),w=frente?1.18:.88;
  if(!calm)for(const [d,al] of[[.85,.1],[.5,.17],[.25,.26]]){g.globalAlpha=al;l(g,'#2fe6ff',9*w,()=>{for(let k=0;k<=24;k++){const u=k/24,s=Math.sin(Math.PI*u)**.72,a=fi-d+.34*(1-Math.sin(Math.PI*u));g[k?'lineTo':'moveTo'](H[0][0]+(H[1][0]-H[0][0])*u,H[0][1]+(H[1][1]-H[0][1])*u+Math.cos(a)*RO.R0*s+Math.sin(a)*-9*s)}})}
  g.globalAlpha=.24;l(g,'#2fe6ff',26*w,ruta);g.globalAlpha=1;l(g,INK,12*w,ruta);l(g,'#dffaff',5.8*w,ruta);g.setLineDash([9,15]);l(g,'#ff3fa4',5.8*w,ruta);g.setLineDash([]);
}
const VE={cx:0,s:1};
function mover(o){
  const d=o.dt,r=o.run;for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;q.x+=(q.vx||0)*d;q.y+=(q.vy||0)*d;if(q.gv)q.vy+=q.gv*d;if(q.v<=0)st.fx.splice(i,1)}
  if(r)for(const s of r.sl){if(s.t>r.now)break;if(!s.vio){s.vio=1;if(r.now-s.t<.12)polvo(s.pasa?3:5)}}
}
const polvo=(n,k=1)=>{for(let q=0;q<n;q++)st.fx.push({x:(q/(n-1)-.5)*96,y:6,vx:(q/(n-1)-.5)*150*k,vy:-26-Math.random()*36,r:3.5+Math.random()*3.5*k,c:'#f7d9b4',v:.34,m:.34})};
const arbol=(g,x,y,k,a='#7fae4b',b='#94c25a')=>{f(g,'#8a5b45',()=>g.rect(x-7*k,y-84*k,14*k,90*k));f(g,a,()=>{for(const [p,q,w] of[[0,-124,46],[-34,-98,32],[35,-98,33]]){g.moveTo(x+(p+w)*k,y+q*k);g.arc(x+p*k,y+q*k,w*k,0,7)}});f(g,b,()=>{for(const [p,q,w] of[[-10,-134,26],[28,-110,15]]){g.moveTo(x+(p+w)*k,y+q*k);g.arc(x+p*k,y+q*k,w*k,0,7)}})};
const cielo=(g,hw,alto,C)=>{const k=g.createLinearGradient(0,-alto,0,-70);C.forEach((c,i)=>k.addColorStop(i/(C.length-1),c));g.fillStyle=k;g.fillRect(-hw,-alto-10,hw*2,alto+20)};
const nubes=(g,sec,hw,alto,c)=>{for(let q=0;q<4;q++){const x=((q*173+sec*(3+q))%(hw*2+200))-hw-100,y=-alto*.58-(q%2)*46-28;f(g,c,()=>{g.ellipse(x,y,36,11,0,0,7);g.moveTo(x+32,y-9);g.ellipse(x+13,y-9,19,13,0,0,7);g.moveTo(x+1,y-6);g.ellipse(x-13,y-6,14,10,0,0,7)})}};
const suelo=(g,V,hw,c,c2)=>{f(g,c,()=>g.rect(-hw-10,-58,hw*2+20,V.H));f(g,c2,()=>g.rect(-hw-10,-58,hw*2+20,7));l(g,INK,4.5,()=>{g.moveTo(-hw-10,-58);g.lineTo(hw+10,-58)})};
const vaiven=(sec,v,a)=>calm?0:Math.sin(sec*v)*a;
/* el parque: la fuente de los patos, con los dos zapatos que se cayeron */
function parque(g,V,sec,hw,alto){
  cielo(g,hw,alto,['#8ed3ee','#d6f0e4','#fff3cf']);E(g,'#fff7d0',-hw*.5,-alto*.66,31,31,0,0);nubes(g,sec,hw,alto,'#ffffffd9');
  f(g,'#b7dc8e',()=>{g.moveTo(-hw-10,-50);g.lineTo(-hw-10,-128);g.quadraticCurveTo(-hw*.45,-196,0,-138);g.quadraticCurveTo(hw*.5,-196,hw+10,-120);g.lineTo(hw+10,-50)});
  f(g,'#9ccc72',()=>{g.moveTo(-hw-10,-50);g.lineTo(-hw-10,-92);g.quadraticCurveTo(-hw*.3,-126,hw*.2,-96);g.quadraticCurveTo(hw*.6,-122,hw+10,-88);g.lineTo(hw+10,-50)});
  // globos que se le escaparon al señor
  for(let q=0;q<3;q++){const u=(calm?.3:sec*.035)+q*.34,y=-90-(u%1)*alto,x=(q-1)*hw*.62+vaiven(sec+q*2,1.1,9);l(g,'#23304a77',2,()=>{g.moveTo(x,y+16);g.quadraticCurveTo(x+7,y+34,x,y+52)});t_(g,[ROJ,'#ffd64f','#8a5fd0'][q],3.4,()=>g.ellipse(x,y,14,17,0,0,7));f(g,'#ffffff88',()=>g.ellipse(x-5,y-6,3,5,.4,0,7))}
  arbol(g,-Math.min(hw-6,205),-54,1.02,'#5fa35a','#79b96a');arbol(g,Math.min(hw+2,214),-54,.92,'#5fa35a','#79b96a');
  const ag='#8fd8ef';g.save();g.translate(0,-54);g.scale(1.45,1.45);g.translate(0,54);
  for(const e of[-1,1])for(let q=0;q<3;q++){const u=calm?q/3:(sec*1.1+q/3)%1;E(g,'#e9fbff',e*(6+u*62),-196-58*u+122*u*u,3.6,4.6,0,0)}
  for(const [y,w,h] of[[-172,34,11],[-128,62,14]]){f(g,'#c9c1d6',()=>g.rect(-7,y,14,48));f(g,'#dcd6e6',()=>{g.moveTo(-w,y);g.quadraticCurveTo(0,y+h*2.6,w,y);g.closePath()});f(g,ag,()=>g.ellipse(0,y,w-3,5,0,0,7))}
  f(g,'#c9c1d6',()=>g.roundRect(-104,-86,208,34,9));f(g,'#dcd6e6',()=>g.roundRect(-110,-92,220,14,7));f(g,ag,()=>g.ellipse(0,-90,98,7,0,0,7));
  for(const [x,c] of[[-66,'#ffd64f'],[-38,PAP]]){const y=-94+vaiven(sec+x,2,1.6);E(g,c,x,y,11,7,0,0);E(g,c,x+8,y-9,5.6,5.6,0,0);f(g,'#ff9d45',()=>{g.moveTo(x+13,y-10);g.lineTo(x+20,y-8);g.lineTo(x+13,y-6)});f(g,INK,()=>g.arc(x+9.5,y-10,1.3,0,7))}
  for(const [x,a] of[[40,-.12],[70,.14]]){g.save();g.translate(x,-93+vaiven(sec+x,1.7,1.8));g.rotate(a);f(g,'#7a4a36',()=>{g.moveTo(-11,-8);g.lineTo(-2,-8);g.quadraticCurveTo(3,-3,11,-1);g.lineTo(11,4);g.lineTo(-11,4)});g.restore()}
  g.restore();suelo(g,V,hw,'#8cc46a','#7ab35b');f(g,'#efdcae',()=>g.ellipse(0,40,232,56,0,0,7));
  for(let q=0;q<9;q++){const x=((q*97)%(hw*2))-hw,y=(q%3)*34+62;f(g,q%2?'#fff':'#ffd64f',()=>{for(let k=0;k<5;k++){const a=k*1.257;g.moveTo(x+Math.cos(a)*4+2.4,y+Math.sin(a)*3);g.arc(x+Math.cos(a)*4,y+Math.sin(a)*3,2.4,0,7)}})}
}
/* la azotea: la ropa tendida, y la antena que quiso ser guitarra */
function azotea(g,V,sec,hw,alto){
  cielo(g,hw,alto,['#7b6bb0','#ee8f77','#ffd9a0']);E(g,'#fff0b8',hw*.34,-150,44,44,0,0);nubes(g,sec,hw,alto,'#ffffff66');
  const n=Math.ceil(hw/62)+1,ALT=[92,148,70,176,112,60,134,98];
  for(const [k,c,c2] of[[0,'#b7798f','#d9a0a0'],[1,'#7f5a86','#ffd98a']])for(let q=-n;q<=n;q++){const x=q*62+(k?20:-8),h=ALT[(q*3+k*5+80)%8]*(k?.62:1);f(g,c,()=>g.rect(x,-56-h,56,h));f(g,c2,()=>{for(let a=0;a<3;a++)for(let b=0;b<h/26-1;b++)if((a*7+b*5+q*3+k+90)%4)g.rect(x+9+a*15,-42-h+b*22,8,11)})}
  const xt=-Math.min(hw-34,196);f(g,'#6b4a5e',()=>{g.rect(xt-24,-104,6,50);g.rect(xt+18,-104,6,50)});t_(g,'#5a86a8',4,()=>g.roundRect(xt-32,-158,64,56,10));f(g,'#7ba5c4',()=>g.rect(xt-20,-152,9,44));t_(g,'#48708f',4,()=>g.roundRect(xt-22,-168,44,12,5));
  const xa=Math.min(hw-30,186);g.save();g.translate(xa,-58);g.rotate(vaiven(sec,1.4,.03));l(g,INK,5,()=>{g.moveTo(0,0);g.lineTo(0,-150)});l(g,INK,4,()=>{for(const [y,w] of[[-150,15],[-136,20],[-122,25]]){g.moveTo(-w,y);g.lineTo(w,y)}});E(g,'#e39a4c',0,-84,14,13);E(g,'#e39a4c',0,-60,19,17);E(g,'#7a3f2a',0,-66,6,6,0,0);g.restore();
  // tendedero
  const ruta=x=>-206+30*(1-(Math.max(-220,Math.min(220,x))/220)**2);l(g,INK,3,()=>{for(let x=-hw-10;x<=hw+10;x+=20)g[x>-hw-10?'lineTo':'moveTo'](x,ruta(x))});
  [[-124,'#ffd64f',0],[-78,PAP,1],[82,'#8fd6d2',0],[126,ROJ,2]].forEach(([x,c,k],i)=>{g.save();g.translate(x,ruta(x));g.rotate(vaiven(sec+i*.8,1.8,.07));
    if(k===1)t_(g,c,3.4,()=>g.rect(-17,0,34,44));else if(k===2)t_(g,c,3.4,()=>{g.moveTo(-13,0);g.lineTo(13,0);g.lineTo(16,42);g.lineTo(4,42);g.lineTo(0,16);g.lineTo(-4,42);g.lineTo(-16,42);g.closePath()});
    else t_(g,c,3.4,()=>{g.moveTo(-10,0);g.lineTo(10,0);g.lineTo(23,11);g.lineTo(16,20);g.lineTo(12,16);g.lineTo(12,40);g.lineTo(-12,40);g.lineTo(-12,16);g.lineTo(-16,20);g.lineTo(-23,11);g.closePath()});g.restore()});
  f(g,'#c9785f',()=>g.rect(-hw-10,-88,hw*2+20,32));f(g,'#dd9074',()=>g.rect(-hw-10,-92,hw*2+20,8));l(g,'#a85f4c',2.5,()=>{for(let x=-hw;x<hw+20;x+=34){g.moveTo(x,-84);g.lineTo(x,-58)}});
  suelo(g,V,hw,'#a8697a','#935868');l(g,'#935868',2.6,()=>{for(let q=-6;q<7;q++){g.moveTo(q*60,-50);g.lineTo(q*120,V.H)}for(const y of[-22,22,82]){g.moveTo(-hw-10,y);g.lineTo(hw+10,y)}});g.globalAlpha=.6;l(g,'#fff6e2',3.6,()=>g.ellipse(0,34,205,50,0,0,7));g.globalAlpha=1;
}
/* el gimnasio: el jurado son tres focas. La segunda pidió hielo */
function gimnasio(g,V,sec,hw,alto){
  f(g,'#2d6f86',()=>g.rect(-hw-10,-alto-10,hw*2+20,alto+20));f(g,'#35809a',()=>{for(let x=-hw-20;x<hw+20;x+=64)g.rect(x,-alto-10,32,alto)});
  for(let k=2;k>=0;k--){const y=-122-k*34;for(let x=-Math.ceil(hw/36)*36+k*12;x<hw+20;x+=36){const i=Math.round(x/36)+k*3+99,c=['#8fb0bd','#7a9fb0','#a3bfc9'][i%3],b=vaiven(sec+i*.7,3.2,2);E(g,c,x,y-6+b,12,13,0,0);if(i%2)f(g,c,()=>{g.moveTo(x-11,y-10+b);g.lineTo(x-9,y-26+b);g.lineTo(x-1,y-17+b);g.moveTo(x+11,y-10+b);g.lineTo(x+9,y-26+b);g.lineTo(x+1,y-17+b)})}f(g,['#214f66','#1d475d','#193f53'][k],()=>g.rect(-hw-10,y,hw*2+20,34))}
  f(g,'#f6d04a',()=>g.rect(-hw-10,-94,hw*2+20,8));
  const ym=-Math.min(alto-68,300);l(g,INK,3,()=>{g.moveTo(-118,ym-60);g.lineTo(-112,ym);g.moveTo(118,ym-60);g.lineTo(112,ym)});t_(g,PAP,5,()=>g.roundRect(-128,ym-24,256,48,6));g.fillStyle=ROJ;g.font='400 33px Boogaloo,"Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('¡Gran final!',0,ym+2);
  const mal=(now()-st.mal)/1000<1,nota=mal?['3','2','4']:st.racha>24?['10','10','10']:st.racha>7?['9','8','10']:['7','6','8'];
  g.save();g.translate(0,-82);[-1,0,1].forEach(q=>{const x=q*66-8,b=vaiven(sec+q,2.4,2);g.save();g.translate(x,-96+b);t_(g,['#8d9bb0','#a9b6c8','#7d8ba3'][q+1],4,()=>{g.moveTo(-23,34);g.bezierCurveTo(-26,-34,26,-34,23,34);g.closePath()});
    for(const e of[-1,1]){f(g,INK,()=>g.arc(e*8,-6,2.6,0,7));l(g,INK,1.8,()=>{g.moveTo(e*7,5);g.lineTo(e*19,3);g.moveTo(e*7,8);g.lineTo(e*18,10)})}E(g,INK,0,1,4.4,3.2,0,0);if(mal)l(g,INK,2.4,()=>{for(const e of[-1,1]){g.moveTo(e*13,-14);g.lineTo(e*4,-11)}});if(!q)t_(g,'#bfe9ff',2.6,()=>g.roundRect(-10,-31,20,13,3));g.restore();
    t_(g,PAP,3.4,()=>g.roundRect(x+18,-134+b*.6,30,26,4));g.fillStyle=INK;g.font='400 20px Boogaloo,"Trebuchet MS",sans-serif';g.fillText(nota[q+1],x+33,-120+b*.6)});
  t_(g,'#8a5fd0',4.5,()=>g.roundRect(-114,-80,228,112,5));f(g,'#a47fe0',()=>g.rect(-111,-77,222,8));f(g,'#7750bb',()=>{for(let q=-2;q<3;q++)g.rect(q*44-9,-58,18,86)});g.restore();
  suelo(g,V,hw,'#e0a860','#cf9449');l(g,'#cf9449',2.4,()=>{for(let q=-8;q<9;q++){g.moveTo(q*46,-50);g.lineTo(q*92,V.H)}});l(g,PAP,5,()=>g.ellipse(0,34,205,50,0,0,7));l(g,ROJ,5,()=>g.ellipse(0,34,190,44,0,0,7));
}
/* el teatro de la escuela, con la luna de madera. A media canción se cierra el telón */
function teatro(g,V,sec,hw,alto){
  f(g,'#2c1c44',()=>g.rect(-hw-10,-alto-10,hw*2+20,alto+20));f(g,'#3a2759',()=>g.ellipse(0,-150,Math.max(230,hw*.8),190,0,0,7));f(g,'#4b3570',()=>g.ellipse(0,-140,170,140,0,0,7));
  const yl=Math.min(alto*.66,262),L=alto+10-yl;g.save();g.translate(-74,-alto-10);g.rotate(vaiven(sec,.9,.05));l(g,'#cdb98a',2.6,()=>{g.moveTo(0,0);g.lineTo(0,L-30)});t_(g,'#ffe08a',4.5,()=>{g.arc(0,L,34,-.9,3.9);g.quadraticCurveTo(8,L+10,Math.cos(-.9)*34,L+Math.sin(-.9)*34)});l(g,'#d9b04e',2.4,()=>{g.moveTo(-24,L+4);g.lineTo(-12,L+22);g.moveTo(-14,L+2);g.lineTo(0,L+25)});g.restore();
  [[64,.72,0],[112,.54,1],[24,.86,2]].forEach(([x,k,i])=>{const y=-Math.min(alto*k,300*k);l(g,'#cdb98a',1.8,()=>{g.moveTo(x,-alto-10);g.lineTo(x,y)});g.save();g.translate(x,y);g.rotate(vaiven(sec+i,1.2,.2));t_(g,'#ffd64f',3.4,()=>{for(let q=0;q<10;q++){const R=q%2?6.5:15,b=q*Math.PI/5-Math.PI/2;g[q?'lineTo':'moveTo'](Math.cos(b)*R,Math.sin(b)*R)}g.closePath()});g.restore()});
  t_(g,'#5a9a7a',4,()=>{g.moveTo(-150,-54);g.quadraticCurveTo(-96,-128,-34,-54)});t_(g,'#6fb08c',4,()=>{g.moveTo(20,-54);g.quadraticCurveTo(92,-150,164,-54)});
  suelo(g,V,hw,'#a06a46','#8a5838');l(g,'#8a5838',2.6,()=>{for(const y of[-30,-2,30,68,112]){g.moveTo(-hw-10,y);g.lineTo(hw+10,y)}for(let q=0;q<12;q++){const x=((q*83)%(hw*2))-hw,y=[-50,-30,-2,30,68][q%5];g.moveTo(x,y);g.lineTo(x,y+28)}});
}
/* el telón: k 0 abierto, 1 cerrado. Va por delante de todos */
function telon(g,V,sec,hw,alto,k){
  const w0=Math.max(14,Math.min(90,hw-212)),w=w0+(hw+6-w0)*k,y0=-alto-10,y1=60;
  for(let x=-hw+20;x<hw;x+=62)t_(g,'#ffd64f',3,()=>g.arc(x,y1+16,11,Math.PI,0));
  for(const e of[-1,1]){g.save();g.scale(e,1);const x0=hw+12,xi=x0-w;t_(g,'#b32a3e',5,()=>{g.moveTo(x0,y0);g.lineTo(xi,y0);for(let q=0;q<=8;q++)g.lineTo(xi+vaiven(sec+q*.5,1.6,3*k)*(q/8),y0+(y1-y0)*q/8);for(let x=xi;x<x0;x+=26)g.quadraticCurveTo(x+13,y1+13,x+26,y1);g.lineTo(x0,y0)});
    f(g,'#8f1f33',()=>{const n=Math.max(2,Math.round(w/34));for(let q=0;q<n;q++){const x=xi+(q+.55)*w/n;g.moveTo(x,y0);g.lineTo(x+7,y0);g.lineTo(x+10,y1+4);g.lineTo(x-3,y1+4)}});l(g,'#ffd64f',6,()=>{for(let x=xi+4;x<x0;x+=26){g.moveTo(x,y1-4);g.quadraticCurveTo(x+10,y1+8,x+20,y1-4)}});g.restore()}
  t_(g,'#8f1f33',5,()=>{g.moveTo(-hw-12,y0);g.lineTo(-hw-12,y0+46);for(let x=-hw-12;x<hw+12;x+=44)g.quadraticCurveTo(x+22,y0+76,x+44,y0+46);g.lineTo(hw+60,y0)});
}
const LUGAR={parque,azotea,gimnasio,teatro};

/* el techo de un vagón: todo lo de atrás pasa volando, y pasa al compás (un poste por compás, justo en el uno) */
function tren(g,V,sec,hw,alto,r){
  // cuántos tiempos van: así el paisaje corre más cuando la canción corre más
  let u=calm?1.3:sec*1.6;if(r&&!calm){const t=r.now,i=r.bars.findLastIndex(b=>b.t<=t),B=r.bars[Math.max(0,i)];u=Math.min(Math.max(0,i)*4+(t-B.t)/B.b,(r.bars.length-1)*4+1)}
  const pasa=(v,paso,off,fn)=>{const d=u*v,n0=Math.floor((d-hw-paso)/paso);for(let k=n0;k*paso<d+hw+paso;k++){const x=k*paso+off-d;if(x>-hw-paso&&x<hw+paso)fn(x,((k%997)+997)%997)}};
  cielo(g,hw,alto,['#6cc5dd','#bfe8dc','#ffe6a6']);E(g,'#fff7d0',hw*.44,-alto*.64,34,34,0,0);g.globalAlpha=.4;E(g,'#fff7d0',hw*.44,-alto*.64,49,49,0,0);g.globalAlpha=1;
  pasa(5,210,60,(x,k)=>f(g,'#ffffffd9',()=>{const y=-alto*.56-(k%3)*38;g.ellipse(x,y,38,11,0,0,7);g.moveTo(x+32,y-9);g.ellipse(x+13,y-9,19,13,0,0,7);g.moveTo(x+1,y-6);g.ellipse(x-13,y-6,14,10,0,0,7)}));
  // montañas, y la que ya pasamos
  pasa(9,250,0,(x,k)=>{const h=[150,104,176,126][k%4];f(g,'#8fb7c9',()=>{g.moveTo(x-170,-56);g.lineTo(x,-56-h);g.lineTo(x+170,-56)});f(g,'#e9f5f2',()=>{g.moveTo(x-26,-56-h+23);g.lineTo(x,-56-h);g.lineTo(x+26,-56-h+23);g.lineTo(x+11,-56-h+17);g.lineTo(x,-56-h+27);g.lineTo(x-12,-56-h+17)})});
  pasa(24,300,0,(x,k)=>f(g,'#8fcb7a',()=>g.ellipse(x,-44,190,[74,96,62][k%3],0,Math.PI,0)));
  // lo que va diciendo la rima: vaca, puente, lago, foca con casaca
  pasa(62,430,110,(x,k)=>{const q=k%5;if(q===0){E(g,PAP,x,-88,24,15,0,3.6);E(g,PAP,x+25,-99,10,9,0,3.6);f(g,INK,()=>{g.ellipse(x-7,-91,8,6,.3,0,7);g.moveTo(x+12,-84);g.ellipse(x+8,-84,5,4,0,0,7);g.moveTo(x+30,-100);g.arc(x+28,-100,1.7,0,7)});l(g,INK,4,()=>{for(const e of[-15,-7,9,16]){g.moveTo(x+e,-76);g.lineTo(x+e,-62)}})}
    if(q===1){f(g,'#6fc6e4',()=>g.ellipse(x,-66,92,15,0,0,7));l(g,'#c9eef8',3,()=>{g.moveTo(x-46,-69);g.lineTo(x-18,-69);g.moveTo(x+12,-63);g.lineTo(x+44,-63)})}
    if(q===2){t_(g,'#d9785c',4,()=>{g.rect(x-34,-106,68,48)});t_(g,'#8a4a5c',4,()=>{g.moveTo(x-43,-104);g.lineTo(x,-138);g.lineTo(x+43,-104);g.closePath()});f(g,'#ffe9a8',()=>{g.rect(x-23,-94,16,16);g.rect(x+7,-94,16,16)})}
    if(q===3){l(g,INK,11,()=>g.arc(x,-58,52,Math.PI,0));l(g,'#c9b7a0',6,()=>g.arc(x,-58,52,Math.PI,0));l(g,'#c9b7a0',5,()=>{for(const e of[-26,0,26]){g.moveTo(x+e,-58);g.lineTo(x+e,-58-Math.sqrt(52*52-e*e))}});f(g,'#6fc6e4',()=>g.ellipse(x,-58,42,7,0,0,7))}
    if(q===4){t_(g,'#8d9bb0',4,()=>{g.moveTo(x-17,-58);g.bezierCurveTo(x-19,-112,x+19,-112,x+17,-58);g.closePath()});f(g,ROJ,()=>g.rect(x-15,-80,30,22));for(const e of[-1,1])f(g,INK,()=>g.arc(x+e*6,-90,2,0,7));E(g,INK,x,-85,3.2,2.4,0,0)}});
  // postes y cables: uno por compás
  const pa=300,hy=-Math.min(alto*.62,232);l(g,'#23304a99',2.4,()=>{pasa(pa/4,pa,0,x=>{for(const y of[0,13]){g.moveTo(x,hy+y);g.quadraticCurveTo(x+pa/2,hy+y+34,x+pa,hy+y)}})});
  pasa(pa/4,pa,0,x=>{f(g,'#7d5647',()=>g.rect(x-4,hy-14,8,-hy-40));f(g,'#7d5647',()=>{g.rect(x-23,hy-2,46,5);g.rect(x-17,hy+11,34,5)});f(g,PAP,()=>{for(const e of[-19,0,19])g.arc(x+e,hy-4,3,0,7)})});
  pasa(110,250,0,(x,k)=>f(g,k%2?'#5da55b':'#6fb566',()=>{g.moveTo(x-44,-54);g.arc(x-22,-62,20,Math.PI,0);g.arc(x+12,-64,25,Math.PI,0);g.lineTo(x+44,-54)}));
  // el humo de la máquina, que se va para atrás
  if(!calm)for(let q=0;q<6;q++){const k=((sec*.55+q/6)%1),x=hw+50-k*(hw*2+130),y=-alto*.3-120-k*46+Math.sin(q*5+sec)*6;f(g,`rgba(255,255,255,${.5*(1-k)})`,()=>{g.ellipse(x,y,26+k*44,17+k*22,0,0,7);g.ellipse(x+22,y-9,17+k*24,13+k*14,0,0,7)})}
  // la piraña que nos sigue desde la montaña
  const p0=r&&!calm?r.letra.find(q=>/piraña/.test(q[1])):null;if(p0&&r.now>p0[0]){const v=(r.now-p0[0])/1.2,k=v%2;if(v<14&&k<1){const x=-hw*.5+vaiven(sec,.7,34),y=-66-Math.sin(k*Math.PI)*118;g.save();g.translate(x,y);g.rotate(-.7+k*1.4);t_(g,'#e2574c',4,()=>{g.moveTo(-20,0);g.lineTo(-36,-13);g.lineTo(-34,12);g.closePath()});E(g,'#5a86c4',0,0,25,17);f(g,'#e2574c',()=>g.ellipse(2,8,17,7,0,0,7));E(g,'#fff',10,-5,6,6,0,3);f(g,INK,()=>g.arc(12,-4,2.4,0,7));t_(g,PAP,2.4,()=>{g.moveTo(8,6);g.lineTo(12,12);g.lineTo(15,5);g.lineTo(19,10);g.lineTo(22,3);g.closePath()});g.restore()}}
  // el techo
  suelo(g,V,hw,'#c65145','#ab3f38');const tr=calm?0:Math.sin(u*Math.PI*2)*.7;g.save();g.translate(0,tr);l(g,'#ab3f38',3.4,()=>{for(let q=-5;q<6;q++){g.moveTo(q*74,-50);g.lineTo(q*150,V.H)}});f(g,'#e88a74',()=>{for(let q=-5;q<6;q++)for(const [y,k] of[[-40,1.06],[8,1.38],[72,1.8]]){const x=q*74*k;g.moveTo(x+11,y);g.arc(x+9,y,2.4+k*.6,0,7)}});g.restore();
  g.globalAlpha=.75;l(g,'#ffe9a8',4,()=>g.ellipse(0,34,205,50,0,0,7));g.globalAlpha=1;
  if(hw>228){ // la escotilla del chivo y una chimenea
    const x=-Math.min(hw-46,264),b=vaiven(sec,2.1,2);g.save();g.translate(x,-6);t_(g,'#7a2e2e',4.5,()=>g.ellipse(0,0,36,10,0,0,7));g.save();g.beginPath();g.rect(-60,-120,120,120);g.clip();g.translate(0,b);t_(g,PAP,4.5,()=>{g.moveTo(-15,10);g.lineTo(-13,-40);g.quadraticCurveTo(0,-62,13,-40);g.lineTo(15,10)});for(const e of[-1,1]){t_(g,'#e0b25c',3.4,()=>{g.moveTo(e*4,-52);g.quadraticCurveTo(e*7,-74,e*19,-76);g.quadraticCurveTo(e*13,-62,e*12,-49);g.closePath()});E(g,PAP,e*20,-41,9,4.6,e*.35,3.4);f(g,INK,()=>g.ellipse(e*6,-38,2,3.4,0,0,7))}E(g,'#f3b7a6',0,-24,8,5.4,0,2.6);l(g,INK,2.4,()=>{g.moveTo(-3,-16);g.quadraticCurveTo(0,-13,3,-16)});f(g,'#e6dcc6',()=>{g.moveTo(-5,-12);g.lineTo(0,3);g.lineTo(5,-12)});g.restore();l(g,INK,4.5,()=>g.ellipse(0,0,36,10,0,0,Math.PI));g.restore();
    g.save();g.translate(Math.min(hw-46,264),-4);t_(g,'#8d97a8',4.5,()=>g.rect(-11,-46,22,48));t_(g,'#aab4c4',4.5,()=>g.ellipse(0,-50,24,11,0,0,7));g.restore()}
}
LUGAR.tren=tren;
/* el patio de la escuela, después de la última campana: pista que se prende, bocinas y público detrás de la barda */
function rave(g,V,sec,hw,alto,r){
  const k=g.createLinearGradient(0,-alto,0,-60);k.addColorStop(0,'#02151a');k.addColorStop(.55,'#06403f');k.addColorStop(1,'#12806a');g.fillStyle=k;g.fillRect(-hw,-alto-10,hw*2,alto+20);
  for(const e of[-1,1])NEO.abanico(g,e*Math.min(hw*.86,300),-150,4,e>0?1:3,1.2,640,-Math.PI/2-e*.3,.55);
  // la escuela: ventanas que se turnan y todo el contorno en neón
  f(g,'#062b30',()=>g.rect(-176,-206,352,150));f(g,'#041f25',()=>{g.moveTo(-190,-204);g.lineTo(-164,-236);g.lineTo(164,-236);g.lineTo(190,-204)});f(g,'#062b30',()=>{g.moveTo(-44,-204);g.lineTo(-44,-262);g.lineTo(0,-292);g.lineTo(44,-262);g.lineTo(44,-204)});
  [-152,-104,72,120].forEach((x,i)=>{const on=NEO.toca(i,1,2);f(g,on?NEO.TODOS[(i*2+1)%6]:'#0b4a4c',()=>{g.rect(x,-188,14,25);g.rect(x+18,-188,14,25);g.rect(x,-159,14,25);g.rect(x+18,-159,14,25)})});
  NEO.tubo(g,'#ff8a2b',4.6,()=>{g.moveTo(-190,-204);g.lineTo(-164,-236);g.lineTo(-47,-236);g.lineTo(-47,-263);g.lineTo(0,-296);g.lineTo(47,-263);g.lineTo(47,-236);g.lineTo(164,-236);g.lineTo(190,-204)},.45+.55*NEO.p);
  E(g,'#02151a',0,-240,18,18,0,0);NEO.tubo(g,'#2fe6ff',3,()=>g.arc(0,-240,17,0,7),.7);const a=calm?0:Math.floor(NEO.x)*Math.PI/2;l(g,'#fff',3.4,()=>{g.moveTo(0,-240);g.lineTo(Math.sin(a)*11,-240-Math.cos(a)*11);g.moveTo(0,-240);g.lineTo(6,-234)});
  f(g,'#02151a',()=>g.roundRect(-24,-176,48,120,[24,24,0,0]));g.globalAlpha=.4+.5*NEO.p;f(g,'#ff3fa4',()=>g.roundRect(-17,-168,34,112,[17,17,0,0]));g.globalAlpha=1;
  // focos de un lado al otro
  const n=11;for(let i=0;i<=n;i++){const u=i/n,x=-hw+u*hw*2,y=-alto*.0-Math.min(alto-26,338)+Math.sin(u*Math.PI*3)**2*26;if(i){const v=(i-1)/n,x0=-hw+v*hw*2,y0=-Math.min(alto-26,338)+Math.sin(v*Math.PI*3)**2*26;l(g,'#02151a',2.6,()=>{g.moveTo(x0,y0);g.quadraticCurveTo((x+x0)/2,(y+y0)/2+12,x,y)})}const on=NEO.toca(i),c=NEO.TODOS[i%6];if(on){g.globalAlpha=.28;E(g,c,x,y+8,17,17,0,0);g.globalAlpha=1}E(g,on?c:'#1a5a5a',x,y+8,6,8,0,0)}
  NEO.publico(g,hw,-64,'#031a1f',1.02);
  f(g,'#04252a',()=>g.rect(-hw-10,-84,hw*2+20,30));NEO.tubo(g,'#c8ff3d',3.6,()=>{g.moveTo(-hw-10,-84);g.lineTo(hw+10,-84)},.6);
  // piso: la pista
  f(g,'#05262b',()=>g.rect(-hw-10,-58,hw*2+20,V.H));NEO.pista(g,hw,-56,V.H,['#ff8a2b','#2fe6ff','#ff3fa4','#c8ff3d']);l(g,INK,4.5,()=>{g.moveTo(-hw-10,-58);g.lineTo(hw+10,-58)});
  if(hw>250)for(const e of[-1,1])for(let q=0;q<Math.ceil((hw-215)/100);q++)NEO.bocina(g,e*(262+q*98),-10+q*2,92,3-(q%2),q%2?'#2fe6ff':'#ff8a2b');
  g.globalAlpha=.85;NEO.tubo(g,'#fff6e2',3.4,()=>g.ellipse(0,34,205,50,0,0,7),.35+.5*NEO.p);g.globalAlpha=1;
}
LUGAR.rave=rave;
function patio(g,V,sec,hw,alto,r){
  // cielo, sol y nubes
  const sk=g.createLinearGradient(0,-alto,0,-70);sk.addColorStop(0,'#7fcdc9');sk.addColorStop(.62,'#cfeadb');sk.addColorStop(1,'#ffeebc');g.fillStyle=sk;g.fillRect(-hw,-alto-10,hw*2,alto+20);
  E(g,'#fff7d0',hw*.52,-alto*.62,33,33,0,0);g.globalAlpha=.4;E(g,'#fff7d0',hw*.52,-alto*.62,47,47,0,0);g.globalAlpha=1;
  for(let q=0;q<4;q++){const x=((q*173+sec*(3+q))%(hw*2+200))-hw-100,y=-alto*.58-(q%2)*46-28;f(g,'#ffffffcc',()=>{g.ellipse(x,y,36,11,0,0,7);g.moveTo(x+32,y-9);g.ellipse(x+13,y-9,19,13,0,0,7);g.moveTo(x+1,y-6);g.ellipse(x-13,y-6,14,10,0,0,7)})}
  // papalote atorado en el aire de la tarde
  if(r||hw>330){const kx=-hw*(hw>330?.74:.56)+(calm?0:Math.sin(sec*.8)*9),ky=-Math.min(alto*(r?.7:.58),345)+(calm?0:Math.sin(sec*1.3)*7);l(g,'#23304a66',2.4,()=>{g.moveTo(kx,ky+18);g.quadraticCurveTo(kx-40,ky+120,-hw-6,-150)});t_(g,ROJ,4,()=>{g.moveTo(kx,ky-26);g.lineTo(kx+19,ky);g.lineTo(kx,ky+24);g.lineTo(kx-19,ky);g.closePath()});l(g,INK,3,()=>{g.moveTo(kx,ky-24);g.lineTo(kx,ky+22);g.moveTo(kx-17,ky);g.lineTo(kx+17,ky)})}
  // la escuela
  f(g,'#e9b98f',()=>g.rect(-176,-206,352,150));f(g,'#dda678',()=>g.rect(-176,-94,352,38));f(g,'#c65b45',()=>{g.moveTo(-190,-204);g.lineTo(-164,-236);g.lineTo(164,-236);g.lineTo(190,-204)});f(g,'#e9b98f',()=>{g.moveTo(-44,-204);g.lineTo(-44,-262);g.lineTo(0,-292);g.lineTo(44,-262);g.lineTo(44,-204)});f(g,'#c65b45',()=>{g.moveTo(-54,-258);g.lineTo(0,-298);g.lineTo(54,-258);g.lineTo(54,-248);g.lineTo(0,-287);g.lineTo(-54,-248)});
  for(const x of[-152,-104,72,120]){f(g,'#fff3d2',()=>g.rect(x,-188,32,54));f(g,'#7fb9bd',()=>{g.rect(x+4,-184,11,22);g.rect(x+17,-184,11,22);g.rect(x+4,-159,11,21);g.rect(x+17,-159,11,21)})}
  E(g,'#fff7e6',0,-240,17,17,0,0);l(g,'#8a4a3a',3,()=>{g.arc(0,-240,17,0,7)});l(g,'#8a4a3a',3,()=>{g.moveTo(0,-240);g.lineTo(0,-251);g.moveTo(0,-240);g.lineTo(8,-234)});
  // la campana, que suena al final
  const ti=(now()-st.timb)/1000,ba=ti<1.6&&!calm?Math.sin(ti*42)*.35*(1.6-ti):0;g.save();g.translate(0,-206);g.rotate(ba);f(g,'#f2b632',()=>{g.moveTo(-10,14);g.quadraticCurveTo(-8,0,0,-1);g.quadraticCurveTo(8,0,10,14)});E(g,'#8a4a3a',0,16,3,3,0,0);g.restore();
  f(g,'#8c5a44',()=>g.roundRect(-24,-176,48,120,[24,24,0,0]));f(g,'#a9705a',()=>g.rect(-19,-150,17,94));f(g,'#a9705a',()=>g.rect(2,-150,17,94));
  // árbol, seto y barda
  const ar=(x,y,k)=>arbol(g,x,y,k);if(hw>205){ar(-hw*.5-122,-56,1.12);ar(hw*.5+128,-56,.96)}else{ar(-hw+6,-56,.92);ar(hw+4,-56,.8)}
  f(g,'#8dba4f',()=>{g.moveTo(-hw-10,-52);for(let x=-hw-10;x<hw+30;x+=22)g.arc(x+11,-68,13,Math.PI,0);g.lineTo(hw+20,-52)});
  // piso con rayones de gis
  f(g,'#dc8a62',()=>g.rect(-hw-10,-58,hw*2+20,V.H));f(g,'#d17c55',()=>g.rect(-hw-10,-58,hw*2+20,7));l(g,INK,4.5,()=>{g.moveTo(-hw-10,-58);g.lineTo(hw+10,-58)});
  g.save();g.globalAlpha=.62;l(g,'#fff6e2',3.6,()=>{g.ellipse(0,34,205,50,0,0,7)});
  if(hw<395){g.restore();return mochilas(g,hw)}g.translate(-hw+94,10);const cu=[[0,0],[1,0],[2,-.5],[2,.5],[3,0],[4,-.5],[4,.5]];l(g,'#fff6e2',3.2,()=>{for(const [a,b] of cu)g.rect(a*36-88,b*25,36,25)});g.font='500 17px Mali,"Comic Sans MS",sans-serif';g.fillStyle='#fff6e2';g.textAlign='center';g.textBaseline='middle';cu.forEach(([a,b],i)=>g.fillText(i+1,a*36-70,b*25+13));g.restore();
  mochilas(g,hw);
}
function mochilas(g,hw){
  if(hw>228)for(const [e,c,c2] of[[-1,'#4bb6ae','#3b958f'],[1,'#8a5fd0','#6f49b0']]){const x=e*Math.min(hw-44,262);g.save();g.translate(x,-6);sombra(g,.8);l(g,INK,7,()=>g.arc(0,-50,9,Math.PI,0));t_(g,c,5,()=>g.roundRect(-24,-50,48,52,[20,20,8,8]));t_(g,c2,4,()=>g.roundRect(-16,-24,32,21,6));l(g,PAP,3,()=>{g.moveTo(-8,-15);g.lineTo(8,-15)});g.restore()}
}
function draw(g,V,o){
  const {W,H}=V,r=o.run,t=r?r.now:0,sec=o.sec;mover(o);
  const s=VE.s=Math.max(.3,Math.min(1.6,W/424,(V.floor-V.top)/(r?300:306))),cx=VE.cx=W/2,hw=W/2/s+4,mal=(now()-st.mal)/1000,base=V.floor-(r?0:12);VE.y=base;
  g.save();g.translate(cx+(calm||mal>.22?0:Math.sin(sec*80)*4*(1-mal/.22)),base);g.scale(s,s);
  const lug=r?r.secs?.findLast(q=>q.t<=t+.02)?.n||r.L.id:G.levels[o.look]?.id;rave(g,V,sec,hw,base/s,r);
  // en el menú la cuerda gira sola y Suelta brinca
  const per=.62,fi=r?fase(r,t):2*Math.PI*((sec%per)/per),pos=((fi%(2*Math.PI))+2*Math.PI)%(2*Math.PI),enr=mal<.36,B=r?r.bars.findLast(b=>b.t<=t+.001)||r.bars[0]:null,para=B&&(B.q==='a'||B.q==='f');
  const qf=Math.round(pos/(Math.PI/4))*Math.PI/4,mano=(a,R)=>[Math.sin(a)*-R*.5,Math.cos(a)*R];
  const kT=.8,xT=-153,xP=153,a1=mano(qf,13),a2=mano(pos+.22,15),HL=[RO.L[0]+a1[0],RO.L[1]+a1[1]],HR=[RO.R[0]+a2[0],RO.R[1]+a2[1]];
  const av=r?r.av.findLast(a=>a[0]<=t+.02):null,gri=av&&t<av[2]-.1&&t>=av[0]-.02,ver=r?r.letra.findLast(q=>q[0]<=t):null,ca=r?gri||ver&&t-ver[0]<(B?B.b*3.8:2)&&B&&t-B.t<B.b*(B.q==='p'?4:3.9)&&ver[0]>=B.t-.01:sec%5<3,boca=ca&&Math.sin(sec*(gri?24:20))>-.2;
  for(const [x,F] of[[xT,(q)=>tieso(q,sec,{mano:[(HL[0]-xT)/kT,(HL[1]+4)/kT],f:pos,p:Math.floor(pos/(Math.PI/2)),mood:enr?-1:gri?1:0,canta:gri&&boca})],[xP,(q)=>prisa(q,sec,{mano:[(xP-HR[0])/kT,(HR[1]+4)/kT],lado:-1,quieta:para,mood:enr?-1:0,canta:boca})]]){g.save();g.translate(x,-4);g.scale(kT,kT);sombra(g);F(g);g.restore()}
  // Suelta
  const y=(now()-st.hit)/1000,D=st.dur,men=(sec%per)/per;let h=0,gr=0,alto=26;if(r){if(y<D){h=st.big?Math.sin(Math.PI*y/D)**.8:Math.sin(Math.PI*y/D)**.7;alto=st.big?150:st.q==='t'?66:st.q==='c'?20:26;if(st.big&&!calm)gr=Math.PI*2*Math.min(1,Math.max(0,(y/D-.12)/.76))}}else h=men<.62?Math.sin(Math.PI*men/.62)**.7:0;
  const ag=r?(()=>{const n=r.notes.find(n=>!n.s&&n.t>t);return n&&n.t-t<.11&&h<.05?1-(n.t-t)/.11:0})():men>.84?(men-.84)/.16:0,mood=enr?-1:(now()-st.bufa)/1000<.95&&h<.3?-2:st.big&&h>.2?1:0,detras=Math.sin(pos)>0;
  if(!enr&&detras)cuerda(g,pos,[HL,HR],false);
  g.save();g.translate(0,0);sombra(g,1-h*.35*(st.big?1.4:1));g.translate(0,-h*alto);g.scale(.84,.84);const Q=r&&B?B.q:'n';st.lado+=((Q==='r'?-1:1)-st.lado)*Math.min(1,o.dt*22);if(!calm)g.scale(Math.abs(st.lado)<.12?.12:st.lado,1);if(Q==='z'&&!calm&&!st.big)g.rotate((st.k%2?1:-1)*.17*h);suelta(g,sec,{h:Math.min(1,h*(st.big?1:.8)),mood:mood||(Q==='t'&&h>.2?1:0),ag,gr,cojo:Q==='c'&&!st.big});g.restore();
  if(enr){const P=()=>{g.moveTo(...HL);g.quadraticCurveTo(-52,4,-20,-8);g.moveTo(20,-6);g.quadraticCurveTo(52,8,...HR)},Q=()=>{for(const [a,b] of[[-10,25],[-21,23],[-31,20]]){g.moveTo(b,a);g.ellipse(0,a,b,7,.12*(a%3),0,7)}};for(const [c,w] of[[INK,12],['#dffaff',5.4]]){l(g,c,w,P);l(g,c,w,Q)}}
  else if(!detras)cuerda(g,pos,[HL,HR],true);
  if(lug==='teatro'){const S0=r?.secs?.findLast(q=>q.t<=t+.02),cie=r&&(S0?t>S0.t+4*B.b:t>(r.bars[10]?.t??0)&&t<r.bars.at(-1).t-.1);st.telon+=((cie?1:0)-st.telon)*Math.min(1,o.dt*2.2);telon(g,V,sec,hw,base/s,st.telon)}else st.telon=0;
  if(gri&&Core.set.guide&&!r.L.ciego)globo(g,av,t,s,W);
  part(g);g.restore();
}
/* el grito del que da vuelta a la cuerda, con una sílaba a la vez */
function globo(g,a,t,s,W){
  const T=TX[a[1]],k=Math.min(1,(t-a[0]+.02)/.09),c={tortuga:'#a5d98a',cojito:'#ffb26b',reves:'#c3b0f2',trenzado:'#ffa9c8',picante:ROJ,alto:'#fff',brinco:LIM,sigue:'#ffd64f',entra:'#ffd64f'}[a[1]],z=36;g.font=`400 ${z}px Boogaloo,"Trebuchet MS",sans-serif`;const w=g.measureText(T).width/2+20;
  g.save();g.translate(0,-248);g.scale(.72+.28*k,.72+.28*k);g.rotate(-.03);t_(g,c,5,()=>g.roundRect(-w,-27,w*2,54,16));for(const e of[-1,1]){t_(g,c,5,()=>{g.moveTo(e*(w-34),22);g.lineTo(e*(w-10),46);g.lineTo(e*(w-14),20)});f(g,c,()=>g.rect(e*(w-24)-12,12,24,12))}g.fillStyle=a[1]==='picante'?'#fffdf2':INK;g.textAlign='center';g.textBaseline='middle';g.fillText(T,0,2);g.restore();
}
function part(g){for(const q of st.fx){const k=Math.max(0,q.v/q.m);g.globalAlpha=Math.min(1,k*2.2);if(q.txt){g.font=`400 ${q.z}px Boogaloo,"Trebuchet MS",sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y)}else f(g,q.c,()=>g.ellipse(q.x,q.y,q.r*(1.5-k*.5),q.r*(1.5-k*.5),0,0,7));g.globalAlpha=1}}
const di=(txt,x,y,z,c=PAP,v=.75)=>st.fx.push({txt,x,y,z,c,v,m:v,vy:-30});
const LEC=[['La cuerda','Brinca cada vez que pega en el piso',[['e','entra'],['n'],['n','alto'],['a','entra'],['n'],['n'],['n'],['n','alto'],['f']]],
  ['¡Picante!','La cuerda va al doble durante un compás: ocho brincos',[['e','entra'],['n','picante'],['p'],['n','alto'],['a','entra'],['n','picante'],['p'],['n'],['n','picante'],['p'],['n','alto'],['f']]],
  ['¡Alto!','La cuerda se queda arriba. No brinques hasta después de "¡sigue!"',[['e','entra'],['n','alto'],['a','sigue'],['n','alto'],['a','entra'],['n','alto'],['a','sigue'],['n'],['n','alto'],['a','sigue'],['n','alto'],['f']]],
  ['¡Brinco grande!','Un solo salto para dos vueltas: déjala pasar una vez',[['e','entra'],['n','brinco'],['g'],['n','alto'],['a','entra'],['n','brinco'],['g'],['n'],['n','brinco'],['g'],['n','alto'],['f']]],
  ...[['¡Tortuga!','La cuerda va a la mitad: solo dos brincos en el compás','t','tortuga'],['¡De cojito!','La cuerda cojea: largo, corto, largo, corto','c','cojito'],['¡Al revés!','La cuerda cae justo entre un tiempo y otro','r','reves'],['¡Trenzado!','Tres brincos parejitos donde cabían dos','z','trenzado']].map(([a,b,c,d])=>[a,b,[['e','entra'],['n',d],[c],['n','alto'],['a','entra'],['n',d],[c],['n'],['n',d],[c],['n','alto'],['f']]])];
const G={
  id:'cuerda',name:'A la cuerda',night:'14,20,38',floor:.76,songVol:.38,vozVol:.55,bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: un robot y una liebre dan vuelta a una cuerda larga y una gata la brinca en medio',intro:'Tieso y Prisa dan vuelta a la cuerda y tú brincas con Suelta. Toca cada vez que pega en el piso. La rima grita lo que viene en el compás que sigue.',
    dark:'Con los ojos cerrados',learn:'Práctica',quit:'Salir al salón',other:'Volver al patio',guide:'Mostrar los globos y la letra',
    learnp:'Primero lo hace Suelta sola. Luego la cuerda se detiene, oyes "¡lista, entra!" y te toca a ti.',learnend:'Un truco: no mires la cuerda. Síguela con el pie y deja que la rima te diga cuándo cambia.',
    ranks:['¡Ni una vez se atoró!','Reina del patio','Con raspones, pero de pie','Más nudos que brincos','La cuerda ganó esta vez'],count:(a,b)=>`Brincaste ${a} de ${b} vueltas.`,help:'En Práctica puedes probar cada grito por separado.',burnt:()=>'',endless:n=>n===1?'1 brinco':`${n} brincos`,over:'Sonó la campana.'},
  levels:[['demo','El patio','Los tres primeros gritos','Fácil','104 a 118 bpm',LIM,INK],['parque','Domingo en el parque','¡Tortuga!: a la mitad','Media','112 a 126 bpm','#a9dcff',INK],['azotea','La azotea','¡De cojito!: largo y corto','Difícil','120 a 138 bpm','#ffb27a',INK],['gimnasio','Gran final','¡Al revés!: a contratiempo','Muy difícil','128 a 150 bpm','#f6d04a',INK],['teatro','Detrás del telón','¡Trenzado!, y luego a ciegas','Imposible','132 a 168 bpm','#8f1f33','#fffdf2'],['tren','Se nos va el tren','Todo a la vista, pero volando','Ni de chiste','172 a 204 bpm','#ff9fb2',INK],['recreo','El recreo eterno','Todos los gritos, en desorden','','Sin fin','#d3c2f2',INK]]
    .map(([id,name,note,niv,sub,color,ink])=>({id,name,note,niv,sub,color,ink,song:id+'.mp3',data:DATA[id],endless:id==='recreo',ciego:id==='teatro',voz:{song:id+'-voces.mp3',aviso:'Cargando las voces',data:{size:DATA[id].voces}}})),
  lessons:LEC.map(([name,desc,seq])=>({name,desc,id:'prac',seq})),
  cast:[{name:'Suelta',desc:'Brinca como si no le importara. Si se atora, sí le importa.',draw(g,t){g.translate(2,14);g.scale(.66,.66);const q=(t%.62)/.62,h=q<.62?Math.sin(Math.PI*q/.62)**.7:0,m=t%7>5.4?-2:0;sombra(g,1-h*.3);g.translate(0,m?0:-h*24);suelta(g,t,{h:m?0:h*.8,mood:m})}},
    {name:'Tieso',desc:'Da vueltas perfectas, en ocho pasos exactos.',draw(g,t){g.translate(-14,12);g.scale(.7,.7);const a=Math.round((t%.62)/.62*8)/8*Math.PI*2;sombra(g);tieso(g,t,{mano:[64-Math.sin(a)*8,-104+Math.cos(a)*16],f:a,p:Math.floor(t/.31)})}},
    {name:'Prisa',desc:'Quisiera darle al doble todo el tiempo. Por eso grita ¡picante!',draw(g,t){g.translate(-16,12);g.scale(.72,.72);const a=(t%.5)/.5*Math.PI*2;sombra(g);prisa(g,t,{mano:[54-Math.sin(a)*8,-94+Math.cos(a)*18],canta:t%2<.9&&Math.sin(t*22)>0})}}],
  build,draw,tick:mover,
  reset(){Object.assign(st,{hit:-9e9,mal:-9e9,bufa:-9e9,sig:0,timb:-9e9,big:0,racha:0,q:'n',k:0});st.fx.length=0},
  onTap(){},
  onHit(a,q,why){const n=a[0],t=Core.ac.currentTime;S.brinco(n.auto?Math.max(t,Core.run.start+n.t):t,n.big);st.hit=now();st.big=n.big;st.dur=n.dur;st.q=n.q2;st.k=n.k;st.racha++;polvo(n.big?6:3,n.big?1.6:.7);if(why)di(why,0,-206,22)},
  onMiss(n,why){S.tropiezo(Core.ac.currentTime);st.mal=st.bufa=now();st.hit=-9e9;st.racha=0;di(why||'¡se atoró!',0,-206,25,'#ffd9cd',.9)},
  onStray(){const r=Core.run,t=r?Core.heard()-r.start:0,B=r?.bars.findLast(b=>b.t<=t+.15);S.arrastra(Core.ac.currentTime);st.bufa=now();if(B)di({a:'¡quieta!',g:'¡déjala pasar!',e:'¡todavía no!',t:'¡más lento!',c:'¡largo, corto!',r:'¡entre un tiempo y otro!',z:'¡de tres en tres!'}[B.q]||'¡de más!',0,-206,24,'#ffe9a8',.8)},onBurn(){},
  eyes(g,V,o){const s=VE.s||1,k=(now()-st.hit)/1000<st.dur?(st.big?-70:-20):0,m=(now()-st.mal)<360?-1:0;g.save();g.translate(VE.cx||V.W/2,VE.y||V.floor);g.scale(s,s);
    for(const e of[-1,1]){const x=e*14+4,y=-134+k;if(m)l(g,'#fff',4,()=>{g.moveTo(x-e*5,y-5);g.lineTo(x+e*4,y);g.lineTo(x-e*5,y+5)});else{f(g,'#ffcf96',()=>g.ellipse(x,y,8.5,5.6,0,0,7));f(g,'#0e1426',()=>g.ellipse(x+2,y+1,3.4,4.2,0,0,7))}
      f(g,'#ffd64f',()=>g.rect(-153+e*11-4,-138,8,10));f(g,'#fff',()=>g.ellipse(147+e*7,-116,5.5,7,0,0,7));f(g,'#0e1426',()=>g.ellipse(144+e*7,-116,2.4,3,0,0,7))}if(o.still)part(g);g.restore()},
  onDone(){},
  over(g,V,o){const r=o.run;if(!r)return;const t=o.now;if(r.L.data&&!r.secs&&t>r.bars.at(-1).t&&st.timb<0)st.timb=now();if(!['play','pause'].includes(o.mode)||!Core.set.guide)return;
    const B=r.bars.findLast(b=>b.t<=t+.001)||r.bars[0],q=r.letra.findLast(q=>q[0]<=t+.02&&q[0]>=B.t-.01),z=Math.min(24,V.W*.058);let T=q?LETRA[q[1]]||q[1]:'';
    if(r.L.lesson)T=B.auto?(B.q==='a'?'Ahora tú':'Mira y oye'):B.q==='f'?'':'Te toca';else if(B.q==='e'||r.secs&&B.q==='a'&&r.av.findLast(a=>a[0]<=B.t+.01)?.[1]==='entra')T='Espera a que digan "¡entra!"';if(!T||r.L.ciego&&t>r.bars[12].t)return;
    const y=V.H-z*1.7;g.font=`700 ${z}px Mali,"Comic Sans MS",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=7;g.strokeStyle=INK;g.strokeText(T,V.W/2,y);g.fillStyle=PAP;g.fillText(T,V.W/2,y)}
};
Core.pon(G,{S,vueltas,vuelo,st,now});
}