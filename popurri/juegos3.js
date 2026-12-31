const BANCO3={song:'banco3.mp3',data:{size:1177436}};
(()=>{/* ================ contragotas ================ */
{
const {osc,hiss,hz,calm}=Core;
const S={
  plink(t,m,v){const f=hz(m);[[1,1,.95],[2.01,.34,.5],[3.93,.16,.22],[5.4,.07,.1]].forEach(([k,x,d])=>osc(t,f*k,{g:v*x,d,wet:1}));hiss(t,.02,v*.4,'highpass',5000)},
  /* right pipe: a round, felt-soft drop an octave down, with no metal in it */
  bloop(t,m,v){const f=hz(m-12);osc(t,f*1.06,{to:f,sl:.05,g:v*.85,a:.012,d:.42,wet:1});osc(t,f*2,{g:v*.1,a:.014,d:.16})},
  kick:t=>osc(t,150,{to:44,sl:.09,d:.26,g:.62}),
  snare(t){hiss(t,.13,.2,'bandpass',1900,.6);osc(t,210,{to:150,d:.09,g:.13})},
  hat:(t,v)=>hiss(t,.04,v,'highpass',8200),
  tick(t,hi){osc(t,hi?1500:1120,{d:.06,g:.24,w:'triangle'})},
  bass:(t,m,d)=>osc(t,hz(m),{w:'triangle',d,g:.34,a:.008}),
  stab:(t,ch,v)=>ch.slice(1).forEach(m=>osc(t,hz(m),{w:'triangle',d:.19,g:.06*v,a:.006,wet:1})),
/* off the beat: bright droplets that jump upwards. They land between the beats, exactly where you will have to tap */
  gota(t,k,v=1){const f=[700,880,1110][k];osc(t,f,{to:f*2,sl:.085,d:.17,g:.4*v,a:.006,wet:1});osc(t,f*2,{w:'triangle',to:f*3.6,sl:.07,d:.09,g:.1*v,a:.004});hiss(t,.014,.22*v,'highpass',4200)},
  clank(t,k,v=1){const f=[820,650,515][k];[1,1.48,2.11,2.74].forEach((r,i)=>osc(t,f*r,{w:i?'sine':'square',d:.26-i*.04,g:(i?.17:.075)*v,wet:1}))},
  whistle(t,d,f,to){[[1,.07],[2.01,.022]].forEach(([k,v])=>{
    const n=Core.ac.createOscillator(),a=Core.ac.createGain();n.frequency.setValueAtTime(f*k,t);n.frequency.exponentialRampToValueAtTime(to*k,t+d);
    a.gain.setValueAtTime(.0005,t);a.gain.exponentialRampToValueAtTime(v,t+d*.92);a.gain.linearRampToValueAtTime(0,t+d);n.connect(a).connect(Core.bus);n.start(t);n.stop(t+d+.02)})},
  /* back and forth: a see-saw horn, high on the beat and low between beats */
  seesaw(t,hi,d,top){const f=top?932:hi?698:415,n=Core.ac.createOscillator(),l=Core.ac.createBiquadFilter(),a=Core.ac.createGain();n.type='sawtooth';l.type='lowpass';l.frequency.value=hi?2600:1500;l.Q.value=2;
    n.frequency.setValueAtTime(hi?500:590,t);n.frequency.exponentialRampToValueAtTime(f,t+.045);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(.24,t+.012);a.gain.setValueAtTime(.24,t+d*.62);a.gain.linearRampToValueAtTime(0,t+d*.9);
    n.connect(l).connect(a).connect(Core.bus);n.start(t);n.stop(t+d);osc(t,f,{g:.16,a:.01,d:d*.9})},
  /* stop: a steam whistle, one toot per beat on a single note. The last one is cut dead on beat one, right on your last tap */
  vapor(t,d,v=1){[[1175,.075],[1397,.06],[1760,.045]].forEach(([f,q])=>{const n=Core.ac.createOscillator(),a=Core.ac.createGain();n.type='triangle';n.frequency.setValueAtTime(f*.93,t);n.frequency.exponentialRampToValueAtTime(f,t+.05);
      a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(q*v,t+.02);a.gain.setValueAtTime(q*v,t+d-.025);a.gain.linearRampToValueAtTime(0,t+d);n.connect(a).connect(Core.bus);n.start(t);n.stop(t+d+.01)});
    const h=Core.ac.createBufferSource(),l=Core.ac.createBiquadFilter(),a=Core.ac.createGain();h.buffer=Core._.noise;h.loop=true;l.type='bandpass';l.frequency.value=3600;l.Q.value=.8;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(.2*v,t+.02);a.gain.setValueAtTime(.2*v,t+d-.025);a.gain.linearRampToValueAtTime(0,t+d);h.connect(l).connect(a).connect(Core.bus);h.start(t);h.stop(t+d+.01)},
  /* the valve only squeaks for "skip one" */
  ratchet(t,k,v=1){for(let q=0;q<4;q++){hiss(t+q*.03,.028,.75*v,'bandpass',[3300,2700,2100][k],4);osc(t+q*.03,[1700,1400,1100][k],{w:'square',d:.022,g:.07*v})}osc(t+.1,[1250,1050,880][k],{to:[1650,1400,1180][k],d:.13,g:.15*v,a:.02})},
  /* skip one: the valve shuts for a moment and opens again */
  reopen(t,v=1){osc(t,950,{to:2300,d:.15,g:.2*v,a:.012});hiss(t+.1,.05,.4*v,'bandpass',2600,2)},
  thunk(t){osc(t,190,{to:52,sl:.1,d:.3,g:.6});hiss(t,.09,.4,'lowpass',900)},
  crash:t=>hiss(t,.7,.13,'highpass',5200),
  tom:(t,k)=>osc(t,120+k*12,{to:70+k*8,sl:.1,d:.18,g:.16+k*.04}),
  boom(t){hiss(t,1.5,.5,'lowpass',210,.5);hiss(t+.09,.8,.24,'lowpass',420,.4)},
  splat(t){hiss(t,.16,.2,'bandpass',900,.8);osc(t,240,{to:90,d:.14,g:.16})},
  clonk(t){osc(t,196,{w:'square',to:150,d:.09,g:.06})}
};

let g=null,W=0,H=0,s=1,cx=0,top_=0,floor=0,cam=null,run=null,mode='play';const set={strip:false},look={id:'x',wall:'#f5b82e',stripe:'#efa81c',roof:'#24348c',sky:'#7dbcf0',low:'#d8f0ff',rain:.5},pal={...look};
const fx=[],face={mood:0,until:0},sp={lean:-1,vl:0,pop:0,vp:0,dark:0,flash:0,water:0,shL:0,shR:0,ring:0,hop:0,vh:0};
const mood=(m,t)=>{face.mood=m;face.until=performance.now()+t},say=(txt,side)=>fx.push({k:'txt',txt,x:side*150,y:-260,life:.6,max:.6});
const splash=(side,n,y)=>{for(let i=0;i<n;i++)fx.push({k:'d',x:side*118+(Math.random()-.5)*50,y,vx:(Math.random()-.5)*300,vy:-120-Math.random()*220,life:.6,max:.6,r:3+Math.random()*4})};
const mix=(a,b,k)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')};
const INK='#1c1440';
const path=(f,fill,line,w)=>{g.beginPath();f();if(fill){g.fillStyle=fill;g.fill()}if(line){g.lineWidth=w||5;g.strokeStyle=line;g.stroke()}};
const rr=(x,y,w,h,r)=>g.roundRect(x,y,w,h,r);
const streaks=Array.from({length:70},()=>[Math.random(),Math.random(),.7+Math.random()*.6]);

function drop(x,y,r,k=1){
  g.save();g.translate(x,y);g.scale(1,k);
  path(()=>{g.moveTo(0,-r*2);g.bezierCurveTo(r*.5,-r*1.1,r,-r*.5,r,0);g.arc(0,0,r,0,Math.PI);g.bezierCurveTo(-r,-r*.5,-r*.5,-r*1.1,0,-r*2)},'#9fd6ff',INK,3.5);
  path(()=>g.ellipse(-r*.35,-r*.05,r*.2,r*.36,.3,0,7),'#fff');g.restore();
}
function scene(now,bt,tsec){
  // wall
  g.fillStyle=pal.wall;g.fillRect(0,0,W,H);
  g.fillStyle=pal.stripe;const sw=46*s;for(let x=cx%(sw*2)-sw*2.5;x<W;x+=sw*2)g.fillRect(x,0,sw,H);
  // round window, behind the snail
  g.save();g.translate(cx,floor);g.scale(s,s);
  const wy=-282,R=178;
  path(()=>g.arc(8,wy+12,R+18,0,7),'#1c144033');
  path(()=>g.arc(0,wy,R+15,0,7),'#fff8ec',INK,5);
  g.save();g.beginPath();g.arc(0,wy,R,0,7);g.clip();
  const sk=g.createLinearGradient(0,wy-R,0,wy+R);sk.addColorStop(0,pal.sky);sk.addColorStop(1,pal.low);g.fillStyle=sk;g.fillRect(-R,wy-R,R*2,R*2);
  // far town
  const far=mix(pal.low,pal.sky,.55),near=mix(pal.sky,INK,.38);
  path(()=>{g.moveTo(-R,wy+R);[[-180,70],[-130,34],[-84,74],[-60,74],[-60,18],[-34,18],[-34,82],[10,52],[52,86],[52,40],[92,12],[130,42],[130,90],[180,60]].forEach(p=>g.lineTo(p[0],wy+p[1]));g.lineTo(R,wy+R)},far);
  path(()=>{g.moveTo(-R,wy+R);[[-190,124],[-140,84],[-92,122],[-92,136],[-20,136],[24,98],[70,136],[104,136],[104,104],[180,104]].forEach(p=>g.lineTo(p[0],wy+p[1]));g.lineTo(R,wy+R)},near);
  g.fillStyle='#ffd84f';[[-146,118],[-128,118],[16,128],[126,120],[146,120]].forEach(p=>g.fillRect(p[0],wy+p[1],10,13));
  g.strokeStyle='#ffffffa0';g.lineWidth=2.4;g.beginPath();const nR=look.rain?Math.round(20+50*look.rain):0;
  for(let i=0;i<nR;i++){const q=streaks[i],y=((q[1]+tsec*q[2]*(calm?.3:1.5))%1)*R*2.2-R*1.1,x=q[0]*R*2.4-R*1.1-y*.18;g.moveTo(x,wy+y);g.lineTo(x-5,wy+y+24)}g.stroke();
  g.restore();
  path(()=>g.arc(0,wy,R,0,7),null,INK,5);
  path(()=>{g.moveTo(-R,wy-40);g.lineTo(R,wy-40)},null,INK,15);path(()=>{g.moveTo(-R+4,wy-40);g.lineTo(R-4,wy-40)},null,'#fff8ec',7);
  // suitcases, left
  [[-420,0,190,74,'#2f6bde'],[-404,-74,158,58,'#c9284a'],[-388,-132,112,44,'#fff8ec']].forEach(([x,y,w,h,c])=>{path(()=>rr(x,y-h,w,h,10),c,INK,5);path(()=>rr(x+w-22,y-h+3,19,h-6,6),'#1c144030');g.fillStyle=INK;g.fillRect(x+w*.24,y-h,8,h);g.fillRect(x+w*.7,y-h,8,h)});
  // umbrella in a bucket, right
  path(()=>{g.moveTo(330,-60);g.lineTo(372,-210)},null,INK,9);
  path(()=>{g.moveTo(336,-92);g.quadraticCurveTo(318,-160,373,-214);g.quadraticCurveTo(392,-150,354,-86);g.closePath()},'#c9284a',INK,5);
  path(()=>{g.moveTo(350,-100);g.quadraticCurveTo(352,-160,373,-214)},null,INK,3);
  path(()=>{g.moveTo(276,-92);g.lineTo(412,-92);g.lineTo(394,0);g.lineTo(294,0);g.closePath()},'#8fb4e8',INK,5);
  path(()=>{g.moveTo(366,-90);g.lineTo(408,-90);g.lineTo(391,-3);g.lineTo(360,-3);g.closePath()},'#1c144030');
  g.restore();
  // roof
  path(()=>{g.moveTo(0,0);g.lineTo(W,0);g.lineTo(W,top_+150*s);g.lineTo(Math.min(W,cx+330*s),top_);g.lineTo(Math.max(0,cx-330*s),top_);g.lineTo(0,top_+150*s);g.closePath()},pal.roof,INK,5);
  g.strokeStyle='#ffffff1f';g.lineWidth=3;g.beginPath();for(let i=1;i<4;i++){const y=top_*i/4;g.moveTo(0,y+110*s*i/4);g.lineTo(Math.max(0,cx-330*s),y);g.lineTo(Math.min(W,cx+330*s),y);g.lineTo(W,y+110*s*i/4)}g.stroke();
  piso();
}
function piso(){
  g.fillStyle=mix(pal.roof,'#000000',.15);g.fillRect(0,floor,W,H-floor);
  g.fillStyle=INK;g.fillRect(0,floor-2.5,W,5);
  g.strokeStyle='#ffffff14';g.lineWidth=3;g.beginPath();for(let i=-7;i<8;i++){g.moveTo(cx+i*110*s,floor+4);g.lineTo(cx+i*250*s,H)}g.stroke();
}
function pipes(now,bt){
  for(const side of[-1,1]){
    const sh=(side<0?sp.shL:sp.shR), j=calm?0:Math.sin(now*70)*5*sh;
    g.save();g.translate(cx,top_+j*s);g.scale(side*s,s);
    const C='#f0744f';
    path(()=>{g.moveTo(1200,20);g.lineTo(140,20);g.quadraticCurveTo(118,20,118,42);g.lineTo(118,58)},null,INK,40);
    path(()=>{g.moveTo(1200,20);g.lineTo(140,20);g.quadraticCurveTo(118,20,118,42);g.lineTo(118,58)},null,C,30);
    path(()=>{g.moveTo(1200,12);g.lineTo(142,12)},null,'#ffb08e',5);
    if(sh>.05){g.globalAlpha=Math.min(1,sh*.8);path(()=>{g.moveTo(1200,20);g.lineTo(140,20);g.quadraticCurveTo(118,20,118,42);g.lineTo(118,58)},null,side<0?'#ffe45c':'#fff',28);g.globalAlpha=1}
    path(()=>rr(92,52+sh*5,52,18,6),'#fff8ec',INK,5);
    path(()=>rr(196,-2,20,44,6),'#fff8ec',INK,5);
    if(side<0){g.save();g.translate(262,20);g.rotate(sh*5);path(()=>g.arc(0,0,25,0,7),'#c9284a',INK,5);path(()=>{for(let i=0;i<3;i++){const a=i*Math.PI/3;g.moveTo(Math.cos(a)*24,Math.sin(a)*24);g.lineTo(-Math.cos(a)*24,-Math.sin(a)*24)}},null,INK,5);g.restore()}
    else{path(()=>g.arc(262,20,26,0,7),'#fff',INK,5);const a=-2.4+sh*2.6+bt*.25;path(()=>{g.moveTo(262,20);g.lineTo(262+Math.cos(a)*17,20+Math.sin(a)*17)},null,'#c9284a',5)}
    g.restore();
  }
}
function lamp(now,bt){
  const x=cx-Math.min(W/2-38,250*s), a=calm?0:Math.sin(now*2.2)*.1, on=sp.dark<.4;
  g.save();g.translate(x,top_+20*s);g.scale(s,s);g.rotate(a);
  path(()=>{g.moveTo(0,0);g.lineTo(0,74)},null,INK,5);
  if(on)path(()=>g.arc(0,118,64+bt*7,0,7),'#fff6b83d');
  path(()=>g.arc(0,116,17,0,7),on?'#fff6b8':'#7d86b8',INK,5);
  path(()=>{g.moveTo(-34,104);g.quadraticCurveTo(-28,70,0,70);g.quadraticCurveTo(28,70,34,104);g.closePath()},'#2f6bde',INK,5);
  g.restore();
}
function snail(now,bt,onlyEyes,still){
  const lx=still?0:sp.lean, pop=Math.max(-.4,sp.pop), hx=lx*118, hy=-168-pop*24+bt*7, m=performance.now()<face.until?face.mood:0;
  g.save();g.translate(cx,floor-60*s);g.scale(s,s);
  if(onlyEyes&&!still)g.translate(0,Math.min(0,sp.hop)*34);
  if(!onlyEyes){
    // crate
    if(!sp.libre){path(()=>rr(-112,0,224,60,6),'#b9652f',INK,5);path(()=>{g.moveTo(-108,30);g.lineTo(108,30)},null,INK,4);path(()=>g.rect(70,3,39,54),'#1c144038');}
    g.translate(0,Math.min(0,sp.hop)*34);g.lineCap='round';g.lineJoin='round';
    const sq=1+bt*.035;
    // shell
    g.save();g.translate(42,-6);g.scale(sq,2-sq);g.translate(0,-74);g.rotate(lx*.06);
    path(()=>g.arc(0,0,76,0,7),'#c9284a',INK,6);
    g.save();g.beginPath();g.arc(0,0,73,0,7);g.clip();path(()=>{g.arc(0,0,76,0,7);g.arc(-18,-16,78,0,7,true)},'#8d1540');g.restore();
    path(()=>{for(let i=0;i<=60;i++){const a=i*.21+.6,r=62-i*1.02;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}},null,'#ffb04f',11);
    path(()=>g.ellipse(-34,-46,16,8,-.7,0,7),'#ff8c9c');
    g.restore();
    // foot and neck, outline first
    const neck=()=>{g.moveTo(-20,-26);g.bezierCurveTo(-20-lx*26,-86,hx-lx*34,-104,hx,hy)}, foot=()=>g.ellipse(-6,-20,118*sq,25,0,0,7);
    path(foot,null,INK,11);path(neck,null,INK,63);path(()=>g.arc(hx,hy,37,0,7),null,INK,11);
    path(foot,'#ffe6c4');path(neck,null,'#ffe6c4',52);path(()=>g.arc(hx,hy,37,0,7),'#ffe6c4');
    path(()=>g.ellipse(-6,-6,104*sq,9,0,0,7),'#f3bd8e');
    g.save();g.translate(12,4);path(()=>{g.moveTo(-14,-34);g.bezierCurveTo(-14-lx*26,-86,hx-lx*34+4,-104,hx+6,hy+28)},null,'#f3bd8e',9);g.restore();
  }
  // eye stalks
  for(const e of[-1,1]){
    const ex=hx+e*(66+pop*4),ey=hy-20+pop*16-(still?0:sp.vl*e*1.2);
    if(!onlyEyes){path(()=>{g.moveTo(hx+e*22,hy);g.quadraticCurveTo(hx+e*52,hy+8,ex,ey)},null,INK,20);path(()=>{g.moveTo(hx+e*20,hy);g.quadraticCurveTo(hx+e*52,hy+8,ex,ey)},null,'#ffe6c4',10)}
    const blink=(now%3.7)<.11;
    path(()=>g.arc(ex,ey,17,0,7),'#fff',INK,5);
    if(m>0)path(()=>g.arc(ex,ey+4,9,Math.PI,0),null,INK,5);
    else if(m<0)path(()=>{g.moveTo(ex-8*e,ey-7);g.lineTo(ex+6*e,ey);g.lineTo(ex-8*e,ey+7)},null,INK,5);
    else if(blink)path(()=>{g.moveTo(ex-10,ey);g.lineTo(ex+10,ey)},null,INK,5);
    else path(()=>g.arc(ex+lx*3,ey-5,7.5,0,7),INK);
  }
  if(!onlyEyes){
    path(()=>{m<0?g.ellipse(hx,hy+15,8,10,0,0,7):g.arc(hx,hy+7,m>0?15:10,.25,Math.PI-.25)},m<0?'#8d1540':null,INK,5);
    for(const e of[-1,1])path(()=>g.ellipse(hx+e*25,hy+12,7,5,0,0,7),'#ff9c86');
    // saucepan
    g.save();g.translate(hx,hy-31-pop*20);g.rotate(lx*.05-sp.vl*.012);
    path(()=>rr(46,-28,72,13,6),'#2f6bde',INK,5);path(()=>g.arc(107,-21.5,2.6,0,7),'#fff');
    path(()=>{g.moveTo(-50,-32);g.lineTo(50,-32);g.lineTo(44,-3);g.quadraticCurveTo(42,3,34,3);g.lineTo(-34,3);g.quadraticCurveTo(-42,3,-44,-3);g.closePath()},'#fff',INK,5);
    path(()=>{g.moveTo(22,-29);g.lineTo(47,-29);g.lineTo(41,-4);g.quadraticCurveTo(39,0,33,0);g.lineTo(16,0);g.closePath()},'#c6d6f2');
    path(()=>rr(-56,-39,112,11,5),'#2f6bde',INK,5);
    if(sp.ring>.02)path(()=>g.ellipse(0,-40,30+(1-sp.ring)*52,(30+(1-sp.ring)*52)*.3,0,0,7),null,`rgba(255,255,255,${sp.ring})`,6);
    g.restore();
  }
  g.restore();
}
/* retratos del panel de personajes: el mismo dibujo del juego, en un lienzo chico */
function water(now){
  if(sp.water<.004)return; const h=sp.water*190*s+6, y=floor-h, wv=x=>y+Math.sin(x/(44*s)+now*2.4)*4*s;
  g.save();g.translate(Math.max(56*s,cx-215*s),wv(cx-215*s)+2);g.scale(s,s);g.rotate(Math.sin(now*1.7)*.09);
  path(()=>{g.moveTo(-22,-14);g.lineTo(0,-52);g.lineTo(22,-14);g.closePath()},'#fff',INK,4.5);path(()=>{g.moveTo(-50,-22);g.lineTo(50,-22);g.lineTo(28,8);g.lineTo(-28,8);g.closePath()},'#fff8ec',INK,4.5);g.restore();
  g.beginPath();g.moveTo(0,floor);for(let x=0;x<=W+16;x+=16)g.lineTo(x,wv(x));g.lineTo(W,floor);g.closePath();g.fillStyle='#2f6bdec9';g.fill();
  g.beginPath();for(let x=0;x<=W+16;x+=16)g[x?'lineTo':'moveTo'](x,wv(x));g.strokeStyle='#c9e8ff';g.lineWidth=5*s;g.stroke();
}
function drips(r,now){
  const y0=top_+72*s, yp=floor-(60+232)*s, yf=floor-sp.water*190*s;
  for(const n of r.notes){
    const fall=Math.min(.62,n.b*1.05), t=now-(n.t-fall); if(t<-.3)break; if(n.gone||(n.s===1&&!(n.hold&&r.held===n)))continue;
    const x=cx+n.side*118*s;
    if(n.head)continue;
    if(n.hold){ // a stream: its head reaches the pan on time, its tail when it is time to let go
      const go=u=>y0+(yp-y0)*Math.min(1.6,Math.max(0,u/fall))**2, held=n.s===1, a=go(t-n.hold), z=Math.min(held?yp+4*s:yf,go(t));
      if(t<0){drop(x,y0+4*s,(6+11*(1+t/.3))*s,.9);continue}
      if(a>=z-2){if(t>n.hold)n.gone=1;continue}
      const wob=Math.sin(now*26)*1.6*s;path(()=>{g.moveTo(x,a);g.quadraticCurveTo(x+wob,(a+z)/2,x,z)},null,INK,23*s);path(()=>{g.moveTo(x,a);g.quadraticCurveTo(x+wob,(a+z)/2,x,z)},null,'#9fd6ff',15*s);path(()=>{g.moveTo(x-3*s,a);g.lineTo(x-3*s+wob,z)},null,'#fff',3.5*s);
      if(Math.random()<.35)fx.push({k:'d',x:-118+(Math.random()-.5)*40,y:held?-232:60-sp.water*190,vx:(Math.random()-.5)*200,vy:-60-Math.random()*110,life:.35,max:.35,r:2+Math.random()*3});
      continue}
    if(t<0){drop(x,y0+4*s,(5+9*(1+t/.3))*s,.9);continue}
    const p=t/fall, y=y0+(yp-y0)*p*p;
    if(y>=yf){n.gone=1;if(n.s!==9)for(let i=0;i<7;i++)fx.push({k:'d',x:n.side*118+(Math.random()-.5)*20,y:60-sp.water*190,vx:(Math.random()-.5)*260,vy:-90-Math.random()*160,life:.45,max:.45,r:3+Math.random()*4});continue}
    drop(x,y,14*s,1+.35*p);
  }
}
function particles(dt,flip){
  const put=()=>{g.save();if(flip){g.translate(0,top_+floor);g.scale(1,-1)}g.translate(cx,floor-60*s);g.scale(s,s)};
  put();
  for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.life-=dt;if(f.life<=0){fx.splice(i,1);continue}
    if(f.k==='txt')continue; f.vy+=(f.k==='b'?-60:900)*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;
    if(f.k==='b')path(()=>g.arc(f.x,f.y,f.r,0,7),'#ffffff66',INK,3);else path(()=>g.arc(f.x,f.y,f.r,0,7),'#bfe4ff',INK,2.5)}
  g.restore();
  g.save();g.translate(cx,flip?top_+60*s:floor-60*s);g.scale(s,s);g.textAlign='center';
  for(const f of fx)if(f.k==='txt'){const k=f.life/f.max;let y=(flip?-f.y:f.y)-(1-k)*34;if(cam)y=(Math.min(floor-20,cam.y+cam.z*(floor+(y-60)*s))-floor)/s+60;g.globalAlpha=Math.min(1,k*2);g.font=`900 ${Math.max(24,17/s)}px Grandstander,sans-serif`;g.lineWidth=7;g.strokeStyle=INK;g.lineJoin='round';g.strokeText(f.txt,f.x*1.05,y);g.fillStyle='#fff';g.fillText(f.txt,f.x*1.05,y);g.globalAlpha=1}
  g.restore();
}
const KIND={A:['A tiempo','#ffd84f'],B:['Contratiempo','#ff7d6b'],D:['Vaivén','#ffffff'],T:['Tres rápidas','#ffd9b0'],K:['Sáltate una','#b8c6ff'],S:['Alto','#b8c6ff'],L:['La última','#ffd84f']};
/* the sign on the roof: where the drips go next, which pipe, and how many beats are left (0 = now) */
function banner(ty,left,bt){
  const [txt,col]=KIND[ty], w=Math.min(W-28,470), h=Math.min(58,top_-70), y=62+(top_-62)/2-2, k=1+(calm?0:bt*.05);
  g.save();g.translate(cx,y);g.scale(k,k);
  path(()=>rr(-w/2,-h/2+6,w,h,16),INK);path(()=>rr(-w/2,-h/2,w,h,16),left?col:'#fff',INK,5);
  const tri=e=>path(()=>{g.moveTo(e*(w/2-14),0);g.lineTo(e*(w/2-34),-14);g.lineTo(e*(w/2-34),14);g.closePath()},'#c9284a',INK,4);
  if(!'BER'.includes(ty))tri(-1);if('BDT'.includes(ty))tri(1);
  const f=Math.min(30,w*.076);g.font=`900 ${f}px Grandstander,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=INK;
  if(left){const tw=g.measureText(txt).width;g.fillText(txt,-26,2);path(()=>g.arc(tw/2+8,0,h*.36,0,7),INK);g.fillStyle='#fff';g.fillText(left,tw/2+8,2)}
  else g.fillText('¡'+txt+'!',0,2);
  g.restore();
}


function olla(x,y,a){g.save();g.translate(x,y);g.rotate(a);
    path(()=>rr(46,-28,72,13,6),'#2f6bde',INK,5);path(()=>g.arc(107,-21.5,2.6,0,7),'#fff');
    path(()=>{g.moveTo(-50,-32);g.lineTo(50,-32);g.lineTo(44,-3);g.quadraticCurveTo(42,3,34,3);g.lineTo(-34,3);g.quadraticCurveTo(-42,3,-44,-3);g.closePath()},'#fff',INK,5);
    path(()=>{g.moveTo(22,-29);g.lineTo(47,-29);g.lineTo(41,-4);g.quadraticCurveTo(39,0,33,0);g.lineTo(16,0);g.closePath()},'#c6d6f2');
    path(()=>rr(-56,-39,112,11,5),'#2f6bde',INK,5);
    if(sp.ring>.02)path(()=>g.ellipse(0,-40,30+(1-sp.ring)*52,(30+(1-sp.ring)*52)*.3,0,0,7),null,`rgba(255,255,255,${sp.ring})`,6);
  g.restore()}
/* el caracol en cualquier lado: k es la escala y la orilla de abajo queda en 0 */
function caracol(q,k,t,o={}){const de=[g,W,H,s,cx,top_,floor,{...sp},cam,{...face}];g=q;g.lineCap=g.lineJoin='round';cam=null;s=k;floor=60*k;cx=0;top_=-999;Object.assign(sp,{lean:0,vl:0,pop:0,hop:0,ring:0,dark:0,libre:1,...o});face.mood=o.mood||0;face.until=o.mood?1e12:0;snail(t,0);let z,w;[g,W,H,s,cx,top_,floor,z,cam,w]=de;sp.libre=0;Object.assign(sp,z);Object.assign(face,w)}

/* señal en los tiempos 2, 3 y 4 de un compás: A a tiempo, B contratiempo, D vaivén. Manda desde el compás que sigue. T pasa de tiempos a segundos */
function senal(r,T,q){const b=T(1)-T(0),e=(x,f)=>r.ev.push({t:T(x),justo:1,f});r.sen.push(q==='S'?{t:T(-3),fin:T(0),q}:q==='T'?{t:T(0),fin:T(1.5),q}:{t:T(1),fin:T(4),q});if(q==='S'){for(const j of[0,1,2])e(j-3,z=>S.vapor(z,b*(j<2?.62:1),1.26));e(0,S.thunk)}if(q==='T')[0,.5,1].forEach((x,j)=>e(x,z=>S.seesaw(z,j!==1,j===2?b*.95:b/2,j===2)));
  if(q==='A')[1,2,3].forEach((x,j)=>e(x,z=>S.clank(z,j,2.4)));if(q==='B')[1.5,2.5,3.5].forEach((x,j)=>e(x,z=>S.gota(z,j,1.35)));if(q==='D')for(let k=2;k<8;k++)e(k/2,z=>S.seesaw(z,k%2===0,b/2))}
const vacio=()=>({notes:[],ev:[],sen:[],bars:[],water:0,held:null,len:0,tail:1});
function gota(r,t,b,lado,m){const n={t,b,side:lado,m,s:0,group:'Contragotas'};r.notes.push(n);return n}
const CAE={A:[0,1,2,3],B:[.5,1.5,2.5,3.5],D:[0,.5,1,1.5,2,2.5,3,3.5]};
/* práctica: un compás de señal y un compás de gotas. La primera vuelta se toca sola */
function build(){const r=vacio(),b=.6,T0=.4+4*b,V=[['A',1],['B',1],['D',1],['A',0],['B',0],['D',0],['B',0],['A',0]];r.latido=t=>Math.max(0,1-((((t-T0)/b)%1+1)%1)*2.6)**2;
  for(let i=0;i<4;i++)r.ev.push({t:.4+i*b,f:z=>Core.kit.tick(z,i===0)});V.forEach(([q,auto],i)=>{const T=x=>T0+(i*8+x)*b;if(i===3)r.tu=T(0);senal(r,T,q);CAE[q].forEach((x,j)=>{const n=gota(r,T(4+x),b,x%1?1:-1,[67,71,74,79,76,74,71,79][j]);n.group='Práctica';if(auto)n.auto=true});for(let k=0;k<8;k++)r.ev.push({t:T(k),f:k%2?z=>Core.kit.hat(z,.05):Core.kit.kick})});
  r.len=T0+V.length*8*b+.3;return r}
let rt=0,ult=0;
function mover(o){const dt=o.dt,r=run=o.run;if(!r)return;const now=r.now,sq=r.sen.findLast(q=>q.t<=now&&now<q.fin),ease=(k,v,q)=>sp[k]+=(v-sp[k])*Math.min(1,dt*q),be=r.latido?.(now)??0,k=.45+be*1.1;
  ease('shL',sq&&sq.q!=='B'?k:0,26);ease('shR',sq&&sq.q!=='A'?k:0,26);ease('water',r.water,5);sp.ring=Math.max(0,sp.ring-dt*4);
  const nx=r.notes.find(n=>!n.s&&n.t>now-.05),want=nx&&nx.t-now<1.6?nx.side:0;for(let n=Math.max(1,Math.ceil(dt/.01)),h=dt/n;n--;){sp.vl+=((want-sp.lean)*520-sp.vl*30)*h;sp.lean+=sp.vl*h;sp.vp+=(-sp.pop*420-sp.vp*22)*h;sp.pop+=sp.vp*h}rt+=dt}
function draw(g_,V,o){g=g_;W=V.W;H=V.H;top_=Math.max(118,H*.19);floor=H*.86;if(V.goalFloor!==undefined&&V.vin){top_=V.top;floor=V.floor}cx=W/2;s=Math.max(.3,Math.min(1.5,W/540,(floor-top_)/455));mover(o);const sec=o.sec,r=o.run,be=r?.latido?.(r.now)??0;sp.dark=0;
  scene(r?r.now:sec,be,rt);lamp(rt,be);pipes(sec,be);if(r)drips(r,r.now);globalThis.PAPEL?PAPEL.sarten({g,cx,floor,s,top_,sp,sec,face,olla},()=>snail(sec,be)):snail(sec,be);if(r)water(sec);particles(o.dt)}

const con_g=(q,fn)=>{const a=g;g=q;fn();g=a};
const G={id:'contragotasU',songVol:.55,floor:.86,night:'10,8,30',build,draw,tick:mover,
  cast:[{name:'El caracol',desc:'Llegó huyendo de la lluvia y encontró un ático con goteras. La cacerola era para la sopa.',draw(q,t){const de=[g,W,H,s,cx,top_,floor,{...sp}],c=cam;g=q;g.lineCap=g.lineJoin='round';cam=null;floor=46;s=.52;cx=-10;top_=-450;Object.assign(sp,{lean:Math.sin(t*1.1)*.75,vl:0,pop:0,hop:0,ring:Math.max(0,1-t%2.8*3),dark:0});snail(t,Math.max(0,1-(t*2%1)*2.6)**2);let z;[g,W,H,s,cx,top_,floor,z]=de;Object.assign(sp,z);cam=c}}],
  reset(){fx.length=0;sp.water=0;face.until=0},onTap(){sp.vp=9},
  onHit(a,q,why){const n=a[0];S[n.side<0?'plink':'bloop'](Core.ac.currentTime,n.m,(q===2?.3:.2)*1.25);sp.ring=1;splash(n.side,q===2?9:5,-232);mood(1,300);if(run)run.water=Math.max(0,run.water-.012);if(why)say(why,n.side)},
  onMiss(n,why){if(run)run.water=Math.min(.5,run.water+.05);mood(-1,420);if(why)say(why,n.side);S.splat(Core.ac.currentTime)},onStray(){S.clonk(Core.ac.currentTime);mood(-1,260)},onBurn(){},
  eyes(g_,V,o){g=g_;W=V.W;H=V.H;snail(o.sec,0,true,o.still);particles(o.dt)},
  over(g_,V,o){g=g_;W=V.W;H=V.H;cx=W/2;top_=Math.max(118,H*.19);const r=o.run;if(!r||o.pit||!Core.set.guide)return;const q=r.sen.findLast(q=>q.t-.05<=r.now&&r.now<q.fin);if(q){const b=(q.fin-q.t)/3;banner(q.q,Math.max(1,3-Math.floor((r.now-q.t+.05)/b)),r.latido?.(r.now)??0)}}};
Core.pon(G,{S,senal,gota,vacio,sp,splash,mood,CAE,olla,caracol,pinta(p){Object.assign(pal,p);Object.assign(look,p)}});
}

})();
(()=>{/* ================ g3 ================ */
{
/* Cada lucha: compases con su bpm y frases. Una frase es [tiempo de inicio, tiempos que dura, golpes, encadenada].
   P pisotón (izquierda), L palmada (derecha), Z los dos. El Blindado la hace y Centella la repite igual, después del ¡va!
   Encadenada: él no espera, así que copias una frase mientras oyes la siguiente. */
const DATA={"uno": {"size": 0, "voces": 0}, "dos": {"size": 0, "voces": 0}, "tres": {"size": 0, "voces": 0}, "mascara": {"size": 0, "voces": 0}, "campal": {"size": 0, "voces": 0}, "limite": {"size": 0, "voces": 0}};
const {osc,hiss,kit,duck,band,calm}=Core;
/* Palmadas de verdad: puro ruido con forma, sin ninguna nota. Varios choques de piel separados por milisegundos y una cola corta de sala,
   filtrados por el hueco de las manos (grande y grave las de él, chiquito y agudo las tuyas). Hay cinco de cada una para que no suenen a máquina. */
const PALMAS={};
function palma(sr,q){
  const N=Math.ceil(sr*.3),x=new Float32Array(N),y=new Float32Array(N);
  for(const [d,g,tau] of q.ch){const a=Math.round((d+Math.random()*.0012)*sr);for(let i=a;i<N;i++){const e=Math.exp(-(i-a)/sr/tau);if(e<.001)break;x[i]+=(Math.random()*2-1)*g*e}}
  const [c0,cg,ct]=q.cola,a0=Math.round(c0*sr);for(let i=a0;i<N;i++)x[i]+=(Math.random()*2-1)*cg*Math.exp(-(i-a0)/sr/ct);
  for(const [f,Q,g] of q.hueco){const w=2*Math.PI*f/sr,al=Math.sin(w)/2/Q,A=1+al;let x1=0,x2=0,y1=0,y2=0;for(let i=0;i<N;i++){const o=(al*x[i]-al*x2+2*Math.cos(w)*y1-(1-al)*y2)/A;x2=x1;x1=x[i];y2=y1;y1=o;y[i]+=o*g}}
  let h=0,p=0,m=0;const k=Math.exp(-2*Math.PI*q.piso/sr);for(let i=0;i<N;i++){const v=y[i]+x[i]*q.aire;h=k*(h+v-p);p=v;y[i]=h;m=Math.max(m,Math.abs(h))}
  for(let i=0;i<N;i++)y[i]=Math.tanh(y[i]/m*1.7)/Math.tanh(1.7)*Math.min(1,(N-i)/200);return y;
}
const MANOS={'él':{ch:[[0,.42,.0022],[.0075,.5,.0022],[.014,1,.0055]],cola:[.018,.2,.036],hueco:[[950,1.5,1],[1650,1.8,.85],[2700,1.6,.35]],aire:.07,piso:480},
  'tú':{ch:[[0,1,.0032],[.0085,.42,.0022]],cola:[.006,.17,.02],hueco:[[1380,1.5,1],[2250,1.8,.85],[3500,1.6,.28]],aire:.06,piso:800}};
/* Pisotón: un tablazo que cae de tono, "¡tum!". El cuerpo va saturado para que también se oiga en bocinas chicas, que no dan graves;
   encima lleva el chasquido de la bota, y atrás el rebote de las tablas del ring. */
const PIES={'él':{f:112,cae:320,baja:.032,dura:.11,tabla:[420,.9,.030],bota:[1500,.5,.0045],rebote:.06},'tú':{f:205,cae:420,baja:.02,dura:.055,tabla:[820,.7,.018],bota:[2600,.45,.0035],rebote:.045}};
function pisoton(sr,q){
  const N=Math.ceil(sr*.42),y=new Float32Array(N);let fa=0,l1=0,l2=0,h=0,p=0;
  const w=2*Math.PI*q.tabla[0]/sr,al=Math.sin(w)/2/1.1,A=1+al;let x1=0,x2=0,y1=0,y2=0;const k=Math.exp(-2*Math.PI*q.bota[0]/sr);
  for(let i=0;i<N;i++){const t=i/sr;fa+=2*Math.PI*(q.f+q.cae*Math.exp(-t/q.baja))/sr;
    const golpe=(t,g)=>t<0?0:g*Math.exp(-t/q.dura)*Math.min(1,t/.0008), cuerpo=Math.tanh(Math.sin(fa)*(golpe(t,1)+golpe(t-q.rebote,.22))*3.2)*.8;
    const n=Math.random()*2-1,x=n*(Math.exp(-t/q.tabla[2])+(t>q.rebote?.45*Math.exp(-(t-q.rebote)/q.tabla[2]):0)),o=(al*x-al*x2+2*Math.cos(w)*y1-(1-al)*y2)/A;x2=x1;x1=x;y2=y1;y1=o;
    const c=n*Math.exp(-t/q.bota[2]);h=k*(h+c-p);p=c;y[i]=cuerpo+o*q.tabla[1]*1.6+h*q.bota[1]}
  let m=0;for(let i=0;i<N;i++)m=Math.max(m,Math.abs(y[i]));for(let i=0;i<N;i++)y[i]=Math.tanh(y[i]/m*1.5)/Math.tanh(1.5)*Math.min(1,(N-i)/400);return y;
}
function piso(t,de,v){const L=PALMAS['p'+de]??=Array.from({length:3},()=>{const d=pisoton(44100,PIES[de]),b=new AudioBuffer({length:d.length,sampleRate:44100,numberOfChannels:1});b.copyToChannel(d,0);return b});Core.suena(L[Math.random()*3|0],Math.max(Core.ac.currentTime,t),v,.25)}
/* Los dos a la vez: un sonido que no se parece a ninguno. Es la lámina del esquinero: un ¡CLANG! que se queda sonando.
   El pisotón y la palmada son cortos y secos; esto es lo único que resuena. */
function lamina(t,f,v,d){[[1,.5,1],[1.504,.42,.85],[2.27,.34,.7],[3.03,.26,.55],[4.41,.18,.35],[5.93,.12,.22]].forEach(([r,g,q])=>{osc(t,f*r,{g:g*v,d:d*q,a:.001,wet:1});osc(t,f*r*1.006,{g:g*v*.6,d:d*q,a:.001})});hiss(t,.09,.5*v,'bandpass',f*5,1.2);hiss(t,d*.7,.13*v,'highpass',5200)}
function manos(t,de,v){
  const ac=Core.ac,L=PALMAS[de]??=Array.from({length:5},()=>{const d=palma(44100,MANOS[de]),b=new AudioBuffer({length:d.length,sampleRate:44100,numberOfChannels:1});b.copyToChannel(d,0);return b});
  let k;do k=Math.random()*5|0;while(k===PALMAS[de+'!']);PALMAS[de+'!']=k;Core.suena(L[k],Math.max(ac.currentTime,t),v,.5);
}
const S={
  /* los de él son enormes; los tuyos, los mismos golpes pero chiquitos */
  pum(t){piso(t,'él',.95)},
  plas(t){manos(t-.014,'él',1.5)},
  pim(t,v){piso(t,'tú',.62*v)},
  plis(t,v){manos(t,'tú',1.45*v)},
  zas(t){piso(t,'él',.24);manos(t-.014,'él',.3);lamina(t,466,.9,.8)},
  /* cuando tú logras los dos juntos, tu lámina, más chica */
  zis(t){lamina(t,784,.5,.5)},
  /* el réferi: dos sílabas que suben. Lo que sigue te toca a ti */
  va(t){osc(t,560,{to:800,sl:.05,d:.075,g:.3,w:'square'});osc(t+.075,880,{to:1320,sl:.05,d:.13,g:.34,w:'square'});osc(t+.075,1760,{to:2640,sl:.05,d:.1,g:.12})},
  campana(t){for(const q of[0,.16,.32])[[1,.3,.8],[2.1,.16,.5],[3.3,.09,.25]].forEach(([r,g,d])=>osc(t+q,880*r,{g,d,wet:1}))},
  bu(t){osc(t,190,{to:120,d:.35,g:.16,w:'sawtooth',a:.05});hiss(t,.3,.1,'bandpass',500,1)}, ole(t){hiss(t,.7,.22,'bandpass',1100,.6);osc(t,330,{to:494,sl:.25,d:.6,g:.07,w:'sawtooth',a:.1})}, aire:t=>hiss(t,.08,.14,'bandpass',900,1)
};
/* sin límite de tiempo: frases al azar que se van alargando y enredando */
function azar(j,h=0){
  const r=Math.random,pick=a=>a[r()*a.length|0],out=[];let t=0;const niv=Math.min(5,j/2.2|0)+Math.min(2,h/2.5);
  const frase=(b,g)=>{const n=b*g,lim=Math.floor((b-.5)*g+.001);let w='',seg=0,ult='';for(let k=0;k<n;k++){const fuerte=k%g===0,p=fuerte?.86:(g===2?.3+niv*.075:.12+niv*.05);let c='.';if(k<=lim&&(k===0||r()<p)){c=r()<(niv>1?.12+Math.max(0,niv-5)*.05:0)&&seg===0?'Z':pick(['P','L']);if(g===4&&c===ult&&seg)c=c==='P'?'L':'P'}seg=c==='.'?0:seg+1;if(seg>(g===2?niv>6?6:4:3)){c='.';seg=0}if(c!=='.')ult=c;w+=c}return w};
  while(t<32){const q=32-t,o=[4,4];if(niv>0)o.push(2);if(niv>2)o.push(8,2);if(niv>5.8)o.push(8,8);if(niv>3&&q>=16&&!out.some(x=>x[3])&&r()<.4){const n=3;for(let k=0;k<n;k++){out.push([t,4,frase(4,2),true]);t+=4}t+=4;continue}
    const b=pick(o),k=b===2?2:1;if(b*2*k>q)continue;for(let z=0;z<k;z++){out.push([t,b,frase(b,niv>2&&r()<.22&&j<9?4:2),false]);t+=b*2}}
  return out;
}
function build(L){
  const ev=[],notes=[],el=[],frases=[],secs=[],T=[],sinfin=!!L.endless,D=L.data;let bpm,sec,t=0;
  if(L.lesson){const b=L.map.reduce((a,x)=>Math.max(a,x[0]+x[1]*2),0)/4;bpm=Array(b+1).fill(L.bpm||100);sec=[{n:L.name,bars:b,r:L.map}];band(ev,b+1,60/(L.bpm||100),41,L.tri)}
  else if(sinfin){bpm=[D.bpm[0],D.bpm[1]];sec=[]}else{bpm=D.bpm;sec=D.chart}
  for(const b of bpm){T.push(t);t+=240/b}
  const at=x=>{const i=Math.min(bpm.length-1,Math.floor(x/4+1e-6));return T[i]+(x-i*4)*60/bpm[i]};
  let b0=L.lesson?0:2;if(!L.lesson)ev.push({t:.02,f:S.campana});
  const pon=s=>{secs.push({t:T[b0],n:s.n,o:s.o||0});
    s.r.forEach(([x,b,w,ch],k)=>{const st=b0*4+x,g=b/w.length,yo=st+b,auto=L.lesson&&k<1,F={t:at(st),va:at(st+b-.5),t2:at(yo),fin:at(yo+b),b,g,w,ch,N:[]};frases.push(F);
      [...w].forEach((c,q)=>{if(c==='.')return;const h=at(st+q*g),m=at(yo+q*g);
        ev.push({t:h,f:{P:S.pum,L:S.plas,Z:S.zas}[c]});
        for(const [l,ok] of[[0,c!=='L'],[1,c!=='P']])if(ok){el.push({t:h,lane:l,z:c==='Z'});const n={t:m,lane:l,z:c==='Z',s:0,auto,group:c==='Z'?'Los dos':l?'Palmada':'Pisotón',F};notes.push(n);F.N.push(n)}});
      ev.push({t:F.t,f:z=>duck(z-.03,.27)},{t:F.va,f:S.va},{t:F.fin,f:z=>duck(z,.5)})});
    b0+=s.bars};
  if(sinfin){
    /* las 14 partes en orden y después las rápidas, revueltas y en otros tonos */
    let j=0;const r={notes,ev,el,frases,secs,bpm,T,len:t,tail:.8,poda:['el','frases']},P=14,B=Array.from({length:P},(_,i)=>i>7?D.bpm[2+i*8]:0),Z=x=>D.bpm.slice(0,x).reduce((a,b)=>a+240/b,0);
    ev.push({t:0,justo:1,f:z=>Core.corte(z,L.buf,L.lead,Z(2))});
    r.mas=()=>{const [p,k]=j<P?[j,0]:Core.otra(r,B,150,176,3,1.22),rit=2**(k/12),b=2+p*8;r.ult=p;ev.push({t,justo:1,f:z=>Core.corte(z,L.buf,L.lead+Z(b),8*240/D.bpm[b]/rit,rit)});
      for(let i=0;i<8;i++){bpm.push(D.bpm[b+i]*rit);T.push(t);t+=240/bpm.at(-1)}pon({n:`Asalto ${j+1}`,bars:8,r:azar(j,Core.hondo(r))});j++;el.sort((a,b)=>a.t-b.t);frases.sort((a,b)=>a.t-b.t);r.len=t};
    return r}
  sec.forEach(pon);
  el.sort((a,b)=>a.t-b.t);ev.push({t:at(b0*4),f:S.campana});
  return {notes,ev,el,frases,secs,bpm,T,len:L.lesson?at(b0*4):t,tail:L.song?.8:.3};
}

/* ---------- dibujo ---------- */
const st={fx:[],el:[-9,-9],yo:[-9,-9],zas:-9,temb:0,mood:0,until:0,porra:0,buu:0,pro:0};
const now=()=>performance.now();
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const INK='#1d1740',RED='#d8282b',BLU='#1f56c9',YEL='#ffc71f',PAP='#f7e8c4';
/* tinta: relleno con contorno, como cartel impreso */
const t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=INK;g.lineJoin='round';g.stroke()};
const E=(g,c,x,y,a,b,r=0,w=4)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
let tramas={};
function trama(g,c,p=7,z=1.7){const k=c+p+z;if(!tramas[k]){const q=document.createElement('canvas');q.width=q.height=p*2;const x=q.getContext('2d');x.fillStyle=c;for(const [a,b] of[[p/2,p/2],[p*1.5,p*1.5]]){x.beginPath();x.arc(a,b,z,0,7);x.fill()}tramas[k]=g.createPattern(q,'repeat')}return tramas[k]}
const ram=u=>u<0?0:u<.12?1:Math.max(0,1-(u-.12)/.2);
/* El Blindado: armadillo gigante. pi y pa van de 0 a 1 en cada golpe; za es el salto con los dos */
function blindado(g,sec,o={}){
  const pi=o.pi||0,pa=o.pa||0,za=o.za||0,br=Math.sin(sec*2.2)*2,y=-za*30;
  g.save();g.translate(0,y);
  t_(g,'#b98a5a',4,()=>{g.moveTo(-34,-66);g.quadraticCurveTo(-100,-44,-122,2);g.quadraticCurveTo(-80,-8,-20,-8)});for(let q=0;q<4;q++)l(g,INK,3,()=>{g.moveTo(-64-q*13,-31+q*5);g.lineTo(-58-q*14,-9+q*2)});
  const pie=(x,s,h)=>{g.save();g.translate(x,-h*46);g.rotate(-h*s*.22);t_(g,'#e0b684',4,()=>g.roundRect(-20,-50,40,44,10));t_(g,RED,4,()=>g.roundRect(-24,-20,50,20,5));t_(g,YEL,3,()=>g.rect(-22,-34,44,9));g.restore()};pie(34,1,0);pie(-26,-1,pi);
  E(g,'#8d5f3a',-8,-112,82,78+br);g.save();g.beginPath();g.ellipse(-8,-112,82,78+br,0,0,7);g.clip();for(let q=0;q<5;q++){l(g,INK,4,()=>g.ellipse(-8+q*4,-112,82-q*17,92,0,1.8,4.5))}g.fillStyle=trama(g,'#1d174044');g.fillRect(-92,-90,170,70);g.restore();
  E(g,'#e8c795',18,-96,52,56+br);l(g,INK,2.5,()=>{for(let q=0;q<3;q++){g.moveTo(-16,-76+q*13);g.quadraticCurveTo(20,-68+q*13,54,-78+q*13)}});
  t_(g,BLU,4,()=>{g.moveTo(-34,-62);g.quadraticCurveTo(18,-46,68,-64);g.lineTo(60,-34);g.quadraticCurveTo(18,-26,-26,-34)});t_(g,YEL,4,()=>g.ellipse(22,-54,17,12,0,0,7));f(g,INK,()=>estrella(g,22,-54,8));
  // brazos: en la palmada se juntan al frente
  const arm=(x0,s)=>{const X=pa?18+s*4:x0+s*34,Y=pa?-150-0:-92;const x=x0+(X-x0)*1,yy=-142+(pa?6:0);l(g,INK,32,()=>{g.moveTo(x0,-138);g.quadraticCurveTo(x0+s*(pa?46:40),-128,x,Y+(pa?18:0))});l(g,'#e0b684',24,()=>{g.moveTo(x0,-138);g.quadraticCurveTo(x0+s*(pa?46:40),-128,x,Y+(pa?18:0))});E(g,'#e0b684',x,Y+(pa?18:0),17,16);l(g,RED,9,()=>{g.moveTo(x-s*12,Y+(pa?6:-16));g.lineTo(x+s*10,Y+(pa?4:-18))})};
  arm(-52,-1);
  g.save();g.translate(28,-196+br);g.rotate(pi*.05-pa*.05);
  for(const e of[-1,1])t_(g,'#e0b684',4,()=>{g.moveTo(e*16-6,-34);g.quadraticCurveTo(e*22-8,-82,e*36-8,-66);g.quadraticCurveTo(e*44-8,-46,e*32-8,-24)});
  t_(g,RED,4,()=>{g.moveTo(-46,6);g.bezierCurveTo(-52,-54,42,-56,44,-8);g.quadraticCurveTo(84,-2,88,16);g.quadraticCurveTo(70,32,34,30);g.quadraticCurveTo(-34,40,-46,6)});
  f(g,YEL,()=>{g.moveTo(-4,-44);g.lineTo(10,-20);g.lineTo(-2,-18);g.lineTo(12,4);g.lineTo(-20,-16);g.lineTo(-8,-18);g.lineTo(-20,-40)});
  E(g,'#e0b684',76,14,15,12);E(g,INK,86,9,6,5,0,0);t_(g,'#fff',3.5,()=>g.ellipse(28,-9,14,o.mal?9:13,-.1,0,7));E(g,INK,33,-8,5,6,0,0);l(g,INK,6,()=>{g.moveTo(12,-25);g.lineTo(42,-19)});
  if(pi||pa||za)t_(g,'#7a1524',3,()=>g.ellipse(48,24,13,8+4*(pi+pa),.1,0,7));else l(g,INK,4,()=>{g.moveTo(36,23);g.lineTo(62,22)});g.restore();
  arm(66,1);g.restore();
}
const estrella=(g,x,y,r,n=5,k=.45)=>{for(let q=0;q<n*2;q++){const a=-Math.PI/2+q*Math.PI/n,z=q%2?r*k:r;g[q?'lineTo':'moveTo'](x+Math.cos(a)*z,y+Math.sin(a)*z)}g.closePath()};
/* Centella: cuya chiquita con una máscara que le queda grande */
function centella(g,sec,o={}){
  const pi=o.pi||0,pa=o.pa||0,za=o.za||0,m=o.mood||0,br=Math.sin(sec*3.4)*1.2;
  g.save();g.translate(0,-za*26);g.scale(-1,1);
  // capa
  t_(g,YEL,4,()=>{g.moveTo(-16,-62);g.quadraticCurveTo(-52-pi*6,-40,-50+Math.sin(sec*4)*4,-6);g.lineTo(-12,-12)});
  const pie=(x,h)=>{g.save();g.translate(x,-h*24);t_(g,BLU,3.5,()=>g.roundRect(-9,-15,23,15,4));g.restore()};pie(12,0);pie(-13,pi);
  E(g,'#f4e2c0',0,-36,33,31+br);f(g,'#b9642f',()=>{g.moveTo(-32,-30);g.quadraticCurveTo(-34,-66,-4,-67);g.quadraticCurveTo(-16,-40,-32,-30)});l(g,INK,3.5,()=>g.ellipse(0,-36,33,31+br,0,0,7));t_(g,RED,3.5,()=>g.roundRect(-31,-27,62,10,3));f(g,YEL,()=>g.ellipse(3,-22,7,6,0,0,7));
  const arm=(x,s)=>{const X=pa?7+s*3:x+s*13,Y=pa?-66:-34;l(g,INK,15,()=>{g.moveTo(x,-48);g.quadraticCurveTo(x+s*18,-46,X,Y)});l(g,'#f4e2c0',9,()=>{g.moveTo(x,-48);g.quadraticCurveTo(x+s*18,-46,X,Y)})};arm(-24,-1);
  g.save();g.translate(4,-84+br);g.rotate(m<0?.12:0);
  for(const e of[-1,1])t_(g,'#f2a08a',3.5,()=>g.ellipse(e*31,-15,12,15,e*.5,0,7));
  t_(g,BLU,4,()=>{g.moveTo(-39,2);g.bezierCurveTo(-42,-46,42,-46,39,2);g.bezierCurveTo(38,34,-38,34,-39,2)});f(g,YEL,()=>{g.moveTo(-9,-34);g.lineTo(11,-34);g.lineTo(4,-18);g.lineTo(13,-18);g.lineTo(-7,6);g.lineTo(-2,-11);g.lineTo(-12,-11)});
  t_(g,'#f4e2c0',3,()=>g.ellipse(4,17,15,10,0,0,7));E(g,'#e76f6a',4,10,5,3.6,0,2.5);
  for(const e of[-1,1]){const x=e*19+2;t_(g,'#fff',3.5,()=>g.ellipse(x,-1,10.5,m<0?12:11,0,0,7));if(m>0)l(g,INK,4.5,()=>g.arc(x,2,5.5,Math.PI+.2,-.2));else if(m<0)E(g,INK,x+2,1,2.6,3,0,0);else if(sec%3.6<.1)l(g,INK,4,()=>{g.moveTo(x-7,0);g.lineTo(x+7,0)});else E(g,INK,x+3,0,5,6,0,0)}
  if(m<0||pi||pa)t_(g,'#7a1524',2.5,()=>g.ellipse(4,22,5,5,0,0,7));else l(g,INK,3,()=>g.arc(4,16,6,.3,Math.PI-.3));g.restore();
  arm(25,1);g.restore();
}
/* Palomo, el réferi: va de 0 a 1 cuando pasa el turno */
function palomo(g,sec,o={}){
  const u=o.va||0,b=Math.sin(sec*2.7)*1.2;for(const x of[-8,8])l(g,INK,4,()=>{g.moveTo(x,-12);g.lineTo(x,0);g.lineTo(x+7,0)});
  t_(g,'#8fa6c9',3.5,()=>{g.moveTo(-22,-36);g.lineTo(-46,-14);g.lineTo(-18,-16)});E(g,'#fff',0,-32,24,23+b);g.save();g.beginPath();g.ellipse(0,-32,24,23+b,0,0,7);g.clip();for(let x=-20;x<26;x+=13)f(g,INK,()=>g.rect(x,-60,6,60));g.restore();l(g,INK,3.5,()=>g.ellipse(0,-32,24,23+b,0,0,7));
  g.save();g.translate(4,-66+b);E(g,'#8fa6c9',0,0,15,15);t_(g,YEL,3,()=>{g.moveTo(13,-3);g.lineTo(27+u*3,1);g.lineTo(13,6+u*6)});E(g,'#fff',4,-3,4.5,4.5,0,2.5);E(g,INK,5,-3,2,2,0,0);g.restore();
  g.save();g.translate(12,-42);g.rotate(.7-u*2.1);t_(g,'#8fa6c9',3.5,()=>g.ellipse(21,0,24,9,0,0,7));g.restore();
}
/* Doña Cuca, en primera fila */
function cuca(g,sec,ale,buu){
  const h=ale*8*Math.abs(Math.sin(sec*9));g.save();g.translate(0,-h);t_(g,'#a63d6a',4,()=>{g.moveTo(-34,40);g.quadraticCurveTo(-38,-18,0,-20);g.quadraticCurveTo(38,-18,34,40)});
  for(const e of[-1,1]){const a=ale?-2.3-Math.sin(sec*9)*.3:buu?-1.1:.7;g.save();g.translate(e*28,0);g.scale(e,1);g.rotate(a);t_(g,'#fff6e4',3.5,()=>g.ellipse(17,0,21,9,0,0,7));g.restore()}
  E(g,'#fff6e4',0,-38,21,21);t_(g,RED,3,()=>{g.moveTo(-9,-56);g.quadraticCurveTo(-13,-72,-3,-65);g.quadraticCurveTo(1,-78,6,-65);g.quadraticCurveTo(15,-70,11,-55)});E(g,'#d9d2e6',-13,-52,9,7,0,2.5);E(g,'#d9d2e6',14,-51,8,7,0,2.5);
  for(const e of[-1,1]){l(g,INK,2.5,()=>g.ellipse(e*9,-40,7,7,0,0,7));buu?l(g,INK,3,()=>{g.moveTo(e*9-4,-43);g.lineTo(e*9+4,-39)}):E(g,INK,e*9,-39,2.4,2.8,0,0)}t_(g,YEL,2.5,()=>{g.moveTo(-5,-33);g.lineTo(5,-33);g.lineTo(0,-24+ale*3)});g.restore();
}
const VE={cx:0,s:1};
const GOL=(L,t,k)=>{let u=-9;for(const q of L)if(q.t<=t&&q.lane===k)u=q.t;else if(q.t>t)break;return t-u};
function mover(o){const d=o.dt;st.temb=Math.max(0,st.temb-d*5);st.porra=Math.max(0,st.porra-d*1.2);st.buu=Math.max(0,st.buu-d*1.4)}
const CU=[[-172,-138,-104],[-110,-70,-30]];
/* los postes de enfrente, y sus cuerdas: a: qué tanto se ven; z: qué tanto ya las pasó la cámara */
function enfrente(g,a,z){const tinte=(c,m)=>{const q=g.createLinearGradient(-262,0,262,0),n=parseInt(c.slice(1),16),v=k=>`rgba(${n>>16},${n>>8&255},${n&255},${k})`;q.addColorStop(0,v(1));q.addColorStop(.05,v(1));q.addColorStop(.2,v(m));q.addColorStop(.8,v(m));q.addColorStop(.95,v(1));q.addColorStop(1,v(1));return q};
  for(const [k,c] of[[0,'#ffffff'],[1,RED],[2,YEL]]){const y=CU[1][k],b=st.temb*8+z*10;for(const [w,q,m] of[[11,INK,a*a],[6,c,Math.max(a,.2)]])l(g,tinte(q,m),w,()=>{g.moveTo(-262,y);g.quadraticCurveTo(0,y+7+b,262,y)})}
  for(const e of[-1,1]){t_(g,'#3a3170',4.5,()=>g.roundRect(e*262-9,-142,18,172,5));t_(g,e<0?RED:'#3f7be8',4,()=>g.roundRect(e*262-12,-122,24,106,8));f(g,'#ffffff44',()=>g.roundRect(e*262-7,-114,6,90,3))}}
function draw(g,V,o){
  const {W,H}=V,r=o.run,t=r?r.now:0,sec=o.sec;mover(o);const s=VE.s=Math.max(.3,Math.min(1.45,W/480,(V.floor-V.top)/390)),cx=VE.cx=W/2;
  const F=r?r.frases.findLast(q=>q.t<=t):null,mia=r?.frases.find(q=>t>=q.va&&t<q.fin-.02),suya=F&&t<F.va;
  // fondo de cartel: rayos que giran, trama y gradas
  g.fillStyle=BLU;g.fillRect(0,0,W,H);g.save();g.translate(cx,V.floor-150*s);g.fillStyle='#2f6be0';const R=Math.hypot(W,H);for(let q=0;q<14;q++){const a=q*Math.PI/7+(calm?0:sec*.05);g.beginPath();g.moveTo(0,0);g.arc(0,0,R,a,a+Math.PI/14);g.fill()}g.restore();
  g.save();g.translate(cx+(calm?0:Math.sin(sec*90)*st.temb*5),V.floor+(calm?0:Math.cos(sec*70)*st.temb*4));g.scale(s,s);const hw=W/2/s+8;
  for(let fila=0;fila<3;fila++){const y=-196+fila*34,c=['#173f97','#143581','#102a69'][fila];for(let n=Math.max(9,Math.ceil(hw/58)+1),q=-n;q<=n;q++){const h=Math.abs(Math.sin(q*12.9+fila*7)*4375)%1,x=q*58+(fila%2)*29,b=(h>.45?1:0)*st.porra*14*Math.abs(Math.sin(sec*8+q))+Math.sin(sec*2+q+fila)*1.5;if(Math.abs(x)>hw+30)continue;f(g,c,()=>{g.ellipse(x,y-b,23,26,0,0,7);g.rect(x-30,y+10-b,60,80);if(h>.5){g.moveTo(x-20,y-12-b);g.lineTo(x-18,y-44-b);g.lineTo(x-2,y-24-b);g.moveTo(x+20,y-12-b);g.lineTo(x+18,y-44-b);g.lineTo(x+2,y-24-b)}else if(h<.25){g.moveTo(x+24,y-24-b);g.arc(x+18,y-26-b,11,0,7);g.arc(x-18,y-26-b,11,0,7)}});if(st.porra>.1&&h>.7)f(g,c,()=>{g.roundRect(x+18,y-60-b,15,46,6)})}}
  g.fillStyle=trama(g,'#0c1f5155',9,2.2);g.fillRect(-hw,-330,hw*2,230);
  // ring
  t_(g,PAP,5,()=>{g.moveTo(-214,-66);g.lineTo(214,-66);g.lineTo(262,22);g.lineTo(-262,22)});g.save();g.beginPath();g.moveTo(-214,-66);g.lineTo(214,-66);g.lineTo(262,22);g.lineTo(-262,22);g.clip();f(g,YEL,()=>g.ellipse(0,-20,104,27,0,0,7));f(g,RED,()=>g.ellipse(0,-20,80,20,0,0,7));f(g,PAP,()=>{g.save();g.translate(0,-20);g.scale(1,.27);estrella(g,0,0,64);g.restore()});g.restore();
  t_(g,RED,5,()=>{g.moveTo(-262,22);g.lineTo(262,22);g.lineTo(256,84);g.lineTo(-256,84)});g.fillStyle=trama(g,'#1d174055',9,2.4);g.fillRect(-256,54,512,30);g.fillStyle=YEL;g.font='400 38px Anton,Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('ARENA CACHETES',0,52);
  // las cuerdas: atrás y a los lados siempre; las de enfrente se quitan de en medio cuando empieza la lucha
  for(const [k,c] of[[0,'#fff'],[1,RED],[2,YEL]]){const y=CU[0][k],Y=CU[1][k],b=st.temb*7;for(const [w,q] of[[9,INK],[4.5,c]]){l(g,q,w,()=>{g.moveTo(-222,y);g.quadraticCurveTo(0,y+5+b,222,y)});l(g,q,w,()=>{for(const e of[-1,1]){g.moveTo(e*222,y);g.quadraticCurveTo(e*(243+st.temb*4),(y+Y)/2+4+b*.6,e*262,Y)}})}}
  for(const e of[-1,1]){t_(g,'#3a3170',4,()=>g.roundRect(e*222-7,-198,14,140,4));t_(g,e<0?RED:'#3f7be8',3.5,()=>g.roundRect(e*222-9,-180,18,86,6))}
  // de quién es el turno: un reflector de tinta
  if(r&&(suya||mia)){const x=mia&&!(suya&&F.ch&&false)?118:-112;g.globalAlpha=.5;f(g,'#fff',()=>g.ellipse(x,4,x>0?70:100,15,0,0,7));g.globalAlpha=1}
  const vu=F?Math.max(0,1-Math.abs(t-F.va-.1)/.28):0;g.save();g.translate(12,-34);g.scale(.86,.86);palomo(g,sec,{va:F&&t>F.va-.02&&t<F.va+.45?Math.min(1,vu*1.5):0});g.restore();
  const eg=[0,1].map(k=>r?ram(GOL(r.el,t,k)):k?ram((sec%1.6)-.8):ram(sec%1.6)),an=r?r.el.find(q=>q.t>t):null,pre=an?Math.max(0,1-(an.t-t)/.11):0,ez=r?r.el.findLast(q=>q.t<=t):null,z=ez?.z&&t-ez.t<.3;
  g.save();g.translate(-118,6);g.scale(.98,.98);blindado(g,sec,{pi:an&&an.lane===0&&!an.z?pre*.9:0,pa:eg[1],za:z?Math.sin(Math.min(1,(t-ez.t)/.3)*Math.PI)*0:an?.z?pre:0,mal:1});if(eg[0]>0&&!z)golpe(g,-30,-2,eg[0],RED);if(eg[1]>0)golpe(g,26,-150,eg[1],YEL);g.restore();
  const yg=[0,1].map(k=>ram((now()-st.yo[k])/1000));g.save();g.translate(128,8);centella(g,sec,{pi:yg[0]>.95?.0:yg[0]*.9,pa:yg[1],mood:now()<st.until?st.mood:0,za:now()-st.zas<260?Math.sin((now()-st.zas)/260*Math.PI):0});if(yg[0]>0)golpe(g,14,-2,yg[0]*.8,RED);if(yg[1]>0)golpe(g,-8,-68,yg[1]*.8,YEL);g.restore();
  const abre=!r||o.mode==='done'?0:calm?+(t>r.frases[0].t-.7):Math.max(0,Math.min(1,(t-r.frases[0].t+1.5)/1.1)),ab=abre*abre*(3-2*abre);enfrente(g,!r||o.mode==='done'?0:1-ab,ab<1?ab:0);
  if(W>620||!r||!Core.set.guide){g.save();g.translate(-Math.min(hw-52,206),112);g.scale(1.1,1.1);cuca(g,sec,st.porra>.15?1:0,st.buu>.1);g.restore()}
  part(g,o.dt);g.restore();
  if(r&&Core.set.guide&&V.dark<.5)cinta(g,V,r,t);
}
/* Los dos botones a la vista. Cada lado enseña su figura, su nombre y su tecla. Al principio van en grande; luego se encogen y se quedan de foco:
   apagado = nada más escucha, parpadeando = ya casi te toca, encendido = tócalo. M: {B:[{nom,c,t,pinta}×2], on:[0..1,0..1], ya:[..], golpe:[0..1,..], u: 0 grande a 1 chico, P:[x,y] del izquierdo, R, tinta, letra} */
const MANDO={dedo:matchMedia('(pointer:coarse)').matches};
addEventListener('pointerdown',e=>{MANDO.dedo=e.pointerType==='touch'},true);addEventListener('keydown',e=>{if(e.key.length===1)MANDO.dedo=false},true);
function mandos(g,V,sec,M){
  const u=M.u*M.u*(3-2*M.u),W=V.W;g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
  if(MANDO.dedo&&u<1){g.globalAlpha=.5*(1-u);g.strokeStyle='#fff';g.lineWidth=3;g.setLineDash([9,11]);g.beginPath();g.moveTo(W/2,M.raya[0]);g.lineTo(W/2,M.raya[1]);g.stroke();g.setLineDash([]);g.globalAlpha=1}
  for(const z of[0,1]){const B=M.B[z],on=M.on[z],ya=M.ya?.[z]||0,p=M.golpe[z]||0,x0=M.P[0]+(M.p[0]-M.P[0])*u,x=z?W-x0:x0,y=M.P[1]+(M.p[1]-M.P[1])*u,R=M.R+(M.r-M.R)*u,pul=calm?0:on?Math.sin(sec*7)*.02:0,luz=Math.max(on,ya*(calm?.6:.35+.45*Math.abs(Math.sin(sec*11))),p*.8);
    g.save();g.translate(x,y);const k=1+pul-p*.13;
    if(luz>.02){g.globalAlpha=luz*.34;g.fillStyle=B.c;g.beginPath();g.arc(0,0,R*(1.34+p*.3),0,7);g.fill();g.globalAlpha=1}
    g.save();g.scale(k*R/40,k*R/40);const cuerpo=()=>{g.beginPath();B.pinta(g);g.closePath()};cuerpo();g.strokeStyle=M.tinta;g.lineWidth=11;g.stroke();g.fillStyle=B.c;g.fill();B.dentro(g,p);
    const sombra_=(1-luz)*(.62*u+(M.on[1-z]?.5:.18)*(1-u));if(sombra_>.01){g.globalAlpha=sombra_;cuerpo();g.fillStyle=M.tinta;g.fill();g.globalAlpha=1}g.restore();
    const escribe=(s,z_,yy,c)=>{g.font=`400 ${z_}px ${M.letra}`;g.lineWidth=z_*.32;g.strokeStyle=M.tinta;g.strokeText(s,0,yy);g.fillStyle=c;g.fillText(s,0,yy)};
    // el nombre se queda; la tecla también, porque es lo que más se olvida
    const q=R/40,zn=Math.max(12,(M.cabe||99)<99?Math.min(18*q,M.cabe):18*q);g.globalAlpha=Math.max(.72,luz,1-u);escribe(B.nom,zn,R+zn*.95,'#fff');
    const yt=R+zn*2.35,a=Math.max(13,17*q);
    if(MANDO.dedo){if(u<1){g.globalAlpha=1-u;escribe(z?'lado derecho':'lado izquierdo',zn*.78,R+zn*2.05,'#fff')}}
    else if(!M.sinTecla){g.beginPath();g.roundRect(-a*.72,yt-a*.62+(p>.3?3:0),a*1.44,a*1.36,a*.28);g.fillStyle='#fff';g.strokeStyle=M.tinta;g.lineWidth=3.4;g.stroke();g.fill();g.fillStyle='#cfd3e2';g.fillRect(-a*.6,yt+a*.52+(p>.3?3:0),a*1.2,a*.14);g.fillStyle='#15182c';g.font=`700 ${a*.88}px Outfit,"Trebuchet MS",sans-serif`;g.fillText(z?'J':'F',0,yt+a*.02+(p>.3?3:0))}
    g.restore()}
  g.restore();
}

/* pisotón: el círculo rojo de la cinta con una bota; palmada: la estrella amarilla con dos manos */
const BOT=[{nom:'PISOTÓN',c:RED,pinta:g=>g.arc(0,0,38,0,7),dentro(g,p){const y=p*5-3;t_(g,PAP,4,()=>{g.moveTo(-13,-24+y);g.lineTo(6,-24+y);g.lineTo(7,-4+y);g.quadraticCurveTo(24,-3+y,24,12+y);g.lineTo(-13,12+y);g.closePath()});t_(g,INK,3,()=>g.roundRect(-16,11+y,42,7,2));l(g,YEL,4,()=>{g.moveTo(-10,-16+y);g.lineTo(4,-16+y)});l(g,PAP,4,()=>{for(const [a,b,c,d] of[[-24,20,-29,24],[26,22,31,24]]){g.moveTo(a,b);g.lineTo(c,d)}})}},
  {nom:'PALMADA',c:YEL,pinta(g){for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,r=i%2?33:44;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}},dentro(g,p){const d=7-p*5;for(const e of[-1,1]){g.save();g.translate(e*d,3);g.rotate(e*.22);t_(g,PAP,4,()=>{g.moveTo(e*-2,18);g.lineTo(e*-2,-15);g.quadraticCurveTo(e*3,-23,e*7,-15);g.lineTo(e*13,-9);g.quadraticCurveTo(e*16,12,e*9,18);g.closePath()});g.restore()}l(g,INK,4,()=>{for(const [a,b,c,q] of[[0,-23,0,-31],[-12,-22,-16,-28],[12,-22,16,-28]]){g.moveTo(a,b);g.lineTo(c,q)}})}}];
/* prendidos cuando te toca; mientras oyes, brincan con cada golpe de El Blindado para que veas cuál es cuál */
function botones(g,V,o){
  const r=o.run,t=o.now,s=VE.s,F0=r.frases[0],mia=r.frases.some(q=>t>=q.va-.02&&t<q.fin+.05),pre=r.frases.some(q=>t>q.va-.75&&t<q.va),lado=V.W/2-282*s,osc=V.dark>.5,hy=k=>Math.max(0,1-(now()-st.yo[k])/190),el=k=>osc||mia?0:Math.max(0,1-GOL(r.el,t,k)/.2);
  const M={B:BOT,on:[+mia,+mia],ya:[+pre,+pre],golpe:[Math.max(hy(0),el(0)),Math.max(hy(1),el(1))],u:Math.max(0,Math.min(1,(t-F0.fin)/.5)),tinta:INK,letra:'Anton,Impact,sans-serif'};
  if(lado>92){const x=Math.max(lado/2,lado-120);M.R=Math.min(52,lado*.36);M.r=Math.min(34,M.R*.72);const tope=k=>V.floor+92*s-16-k*2.75;M.P=[x,Math.min(V.floor-88*s,tope(M.R))];M.p=[x,Math.min(V.floor-40*s,tope(M.r))]}
  else{const arr=V.floor-232*s;M.R=Math.min(46,V.W*.115);M.r=Math.min(25,V.W*.062);M.P=[V.W*.25,Math.max(V.top+Math.min(40,V.W*.085)*2+M.R+8,arr-M.R*2.6)];M.p=[M.r+22,arr-M.r*2+4]}
  M.raya=[Math.max(V.top+70,V.floor-420*s),V.floor-205*s];mandos(g,V,o.sec,M);
}
const golpe=(g,x,y,k,c)=>{g.globalAlpha=Math.min(1,k*1.6);t_(g,c,3.5,()=>estrella(g,x,y,26+(1-k)*26,9,.62));g.globalAlpha=1};
/* La cinta: cada golpe de El Blindado se estampa a la izquierda y viaja hasta tu marco, a la derecha. Llega justo cuando te toca,
   así que también el primero se ve venir. El tramo claro es tu turno y la banderita amarilla es el ¡va! del réferi. */
function cinta(g,V,r,t){
  const vivas=r.frases.filter(q=>t>=q.t-.02&&t<q.fin+.2);if(!vivas.length)return;
  const ancho=V.W>620,W=ancho?Math.min(V.W-190,620):V.W-20,h=Math.min(64,(V.H-V.floor)*.33),x=V.W/2-W/2+(ancho?72:0),y=Math.min(V.floor+92*VE.s+16,V.H-h-12),xa=x+24,xb=x+W-58,D=xb-xa,ya=y+h*.29,yb=y+h*.71;
  g.globalAlpha=1;t_(g,'#2b2260',4,()=>g.rect(x,y,W,h));g.save();g.beginPath();g.rect(x+2,y+2,W-4,h-4);g.clip();
  const F0=vivas[0],bt=(F0.t2-F0.t)/F0.b;
  for(const q of vivas){const X=T=>xb-(T-t)/(q.t2-q.t)*D,u=(q.t2-q.t)/q.b,a=X(q.fin),b=X(q.t2),va=X(q.va),sola=!q.ch||r.frases.find(z=>z.ch&&Math.abs(z.fin-q.t2)<.02)===undefined;
    f(g,PAP,()=>g.rect(a,y,b-a,h));for(let k=0;k<q.b;k++)l(g,k?'#1d174033':INK,k?2:4,()=>{g.moveTo(X(q.t2+k*u),y);g.lineTo(X(q.t2+k*u),y+h)});
    if(sola){f(g,YEL,()=>{g.moveTo(b,y);g.lineTo(va-8,y);g.lineTo(va,y+h/2);g.lineTo(va-8,y+h);g.lineTo(b,y+h)});if(va-b>30){g.fillStyle=INK;g.font=`400 ${Math.min(22,(va-b)*.42)}px Anton,Impact,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('¡VA!',(b+va)/2-3,y+h/2+1)}}
    const rr=Math.min(h*.2,D/q.w.length*.6);
    for(const n of q.N){if(t<n.t-(q.t2-q.t)-.005)continue;const XX=X(n.t),nace=Math.min(1,(t-(n.t-(q.t2-q.t)))/.09),z=rr*(1.7-.7*nace)*(n.s===1?1.12:1),c=n.s===1?'#2f9e58':n.s===2?'#9a93a8':n.lane?YEL:RED;n.lane?t_(g,c,3,()=>estrella(g,XX,ya,z*1.3,8,.62)):t_(g,c,3,()=>g.arc(XX,yb,z,0,7))}}
  g.restore();
  // el sello de él y tu marco
  const hit=[0,1].map(k=>Math.max(0,1-GOL(r.el,t,k)/.16)),yo=[0,1].map(k=>Math.max(0,1-(now()-st.yo[k])/150)),mia=vivas.some(q=>t>=q.va&&t<q.fin-.02);
  const marco=(X,w,c,tx,e)=>{const k=Math.max(e[0],e[1])*4;l(g,INK,10,()=>g.roundRect(X-w-k,y-5-k,w*2+k*2,h+10+k*2,7));l(g,c,5,()=>g.roundRect(X-w-k,y-5-k,w*2+k*2,h+10+k*2,7));t_(g,c,3.5,()=>g.roundRect(X-19,y-25-k,38,21,4));g.fillStyle=c===YEL?INK:'#fff';g.font='400 16px Anton,Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(tx,X,y-13.5-k)};
  marco(xa,17,RED,'ÉL',hit);marco(xb,20,mia?YEL:'#3f7be8','TÚ',yo);
}
function part(g,d){for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;if(q.v<=0){st.fx.splice(i,1);continue}const k=q.v/q.m;g.globalAlpha=Math.min(1,k*2.4);g.font=`400 ${q.z}px Anton,Impact,sans-serif`;g.textAlign='center';g.lineWidth=9;g.lineJoin='round';g.strokeStyle=INK;g.save();g.translate(q.x,q.y-(1-k)*30);g.rotate(q.a||0);g.strokeText(q.txt,0,0);g.fillStyle=q.c;g.fillText(q.txt,0,0);g.restore();g.globalAlpha=1}}
const di=(txt,x,y,z,c=PAP,v=.6)=>st.fx.push({txt,x,y,z,c,v,m:v,a:(Math.random()-.5)*.24});
const G={
  id:'manoU',name:'Mano a mano',lanes:2,songVol:.5,night:'14,10,38',floor:.74,
  text:{scene:'Escena: en un ring de lucha, un armadillo enmascarado y una cuya chiquita se retan con pisotones y palmadas',intro:'El Blindado te reta con pisotones y palmadas. Cuando el réferi grite ¡va!, haz exactamente lo mismo. Izquierda pisa, derecha aplaude.',teclas:'Teclado: F pisa y J aplaude, o cualquier tecla de cada lado. Esc pausa.',
    dark:'A oscuras',learn:'Entrenamiento',quit:'Bajarse del ring',other:'Elegir otra lucha',guide:'Mostrar la cinta que te trae los golpes',
    learnp:'La primera la hace Centella para que la oigas. Después te toca. En el teclado, la mitad izquierda pisa y la derecha aplaude; F y J son buen lugar para empezar.',learnend:'Copia siempre desde el principio de la frase, justo en el tiempo que sigue al ¡va!',
    ranks:['¡Máscara invicta!','Campeona de la arena','Aguantó las tres caídas','Perdió por decisión','La mandaron a la lona'],endless:n=>n===1?'1 golpe copiado':`${n} golpes copiados`,over:'El público pidió la salida.',count:(a,b)=>`Copiaste ${a} de ${b} golpes.`,help:'Primero oye la frase completa y luego repítela. En Entrenamiento puedes practicar cada truco.',burnt:()=>''},
  levels:[['uno','Primera caída','Frases cortas','100 a 108 bpm',PAP,INK,'Fácil'],['dos','Segunda caída','Los dos a la vez','122 a 134 bpm','#fff',INK,'Media'],['tres','Tercera caída','Tresillos y cadenas','104 a 140 bpm',RED,'#fff','Difícil'],['mascara','Máscara contra cabellera','Todo y a oscuras','116 a 160 bpm',INK,'#ffc71f','Muy difícil'],['campal','Lucha campal','Frases larguísimas y sin respiro','112 a 170 bpm','#7a1524','#ffc71f','Imposible'],['limite','Sin límite de tiempo','Siempre distinta, desde 96 bpm','Sin fin',BLU,'#fff']].map(([id,name,note,sub,color,ink,niv])=>({id,name,note,niv,sub,color,ink,song:id+'.mp3',data:DATA[id],endless:id==='limite'})),
  lessons:[['Pisotón','Grave. Mitad izquierda','P...P...',4],['Palmada','Aguda. Mitad derecha','L...L...',4],['Alternar','Grave y agudo, uno tras otro','P.L.PPL.',4],['Los dos','Un ¡clang! de lámina. Las dos manos a la vez','P.L.Z...',4],['Frase larga','Dos compases completos de memoria','P...L...P.P.L...',8],['Cadena','No te espera: copia una frase mientras oyes la siguiente','c',4]].map(([name,desc,w,b])=>({name,desc,map:w==='c'?[[0,4,'P...L...',true],[4,4,'P.P.L...',true],[8,4,'L.L.P...',true],[12,4,'P...L...',true],[16,4,'P.L.L...',true]]:Array.from({length:b===8?3:4},(_,k)=>[k*b*2,b,k%2&&b===4?(name==='Pisotón'?'P.P.P...':name==='Palmada'?'L.L.L...':name==='Alternar'?'L.P.LLP.':'PPL.Z...'):w,false])})),
  cast:[{name:'El Blindado',desc:'Armadillo rudo. Nadie le ha quitado la máscara porque nadie la alcanza.',draw(g,t){g.scale(.56,.56);g.translate(8,2);const q=t%2;blindado(g,t,{pi:q<.5?0:q<.62?(q-.5)/.12:0,pa:ram(q-1.2),mal:1})}},
    {name:'Centella',desc:'Cuya técnica. Mide veinte centímetros y no se raja con nadie.',draw(g,t){g.scale(1.08,1.08);g.translate(4,-2);const q=t%2;centella(g,t,{pi:ram(q-.6)*.9,pa:ram(q-1.3),mood:q>1.2?1:0})}},
    {name:'Palomo',desc:'Réferi. Estricto, puntual y un poco ciego.',draw(g,t){g.scale(1.45,1.45);g.translate(-4,-2);palomo(g,t,{va:Math.max(0,Math.sin(t*2.4))**3})}},
    {name:'Doña Cuca',desc:'No falta un viernes. Si fallas, te lo va a decir.',draw(g,t){g.scale(1.25,1.25);g.translate(0,-36);cuca(g,t,t%4<2.4?1:0,t%4>2.9)}}],
  build,draw,shade:r=>r.secs.findLast(q=>q.t<=r.now)?.o?1:0,
  reset(){st.fx.length=0;st.until=0;st.yo=[-9e9,-9e9];st.zas=-9e9;st.racha=0},
  onTap(k){st.yo[k]=now();(k?S.plis:S.pim)(Core.ac.currentTime,.9)},
  onHit(a,q,why){const auto=a[0].auto;if(auto)for(const n of a){st.yo[n.lane]=now();(n.lane?S.plis:S.pim)(Core.ac.currentTime,.8)}st.mood=1;st.until=now()+300;st.temb=Math.max(st.temb,.35);const n=a[0],F=n.F;if(n.z&&F.N.filter(m=>m.z&&Math.abs(m.t-n.t)<.01).every(m=>m.s===1)){st.zas=now();st.temb=1;S.zis(Core.ac.currentTime);di('¡ZAS!',128,-150,44,YEL)}else if(why)di(why,128,-140,22);
    if(F.N.every(m=>m.s===1)&&!auto){st.porra=1;S.ole(Core.ac.currentTime+.05);di(['¡Eso!','¡Igualito!','¡Bravo!','¡Qué copia!'][Math.random()*4|0],60,-226,32,YEL,.8)}},
  onMiss(n,why){S.bu(Core.ac.currentTime);st.buu=1;st.mood=-1;st.until=now()+420;if(why)di(why,128,-140,24,'#ff9a8a')},
  onStray(){S.aire(Core.ac.currentTime);st.mood=-1;st.until=now()+260},onBurn(){},tick:mover,
  eyes(g,V,o){const s=VE.s||1,x=o.still?0:122,y=o.still?-120:-77,m=now()<st.until?st.mood:0;g.save();g.translate(VE.cx||V.W/2,V.floor);g.scale(s,s);for(const e of[-1,1]){if(m>0)l(g,'#fff',5,()=>g.arc(x+e*19,y+3,7,Math.PI+.2,-.2));else{f(g,'#fff',()=>g.ellipse(x+e*19,y,10,m<0?12:10.5,0,0,7));f(g,'#0e0a26',()=>g.ellipse(x+e*19-(o.still?0:3),y,m<0?3:5,m<0?3:6,0,0,7))}}if(!o.still)f(g,'#fff',()=>g.ellipse(-62,-196,12,10,0,0,7)),f(g,'#0e0a26',()=>g.ellipse(-58,-195,5,6,0,0,7));else part(g,o.dt);g.restore()},
  over(g,V,o){const r=o.run;if(!r||!['play','pause'].includes(o.mode))return;if(Core.set.guide)botones(g,V,o);const t=o.now,z=Math.min(40,V.W*.085),q=r.secs.findLast(q=>q.t<=t),F=r.frases.findLast(q=>q.t<=t+.02),mia=r.frases.some(q=>t>=q.va&&t<q.fin-.05);let txt=t<(r.secs[0]?.t||0)?(o.pit?'Solo escucha':'¡En esta esquina…!'):q&&t-q.t<1.5&&!r.L.lesson?q.n:o.pit?'':F?.ch&&mia&&t<F.t2?'Copia y escucha':mia?'¡Te toca!':F&&t<F.t2?'Escucha':'';if(!txt)return;
    g.font=`400 ${z}px Anton,Impact,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=10;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(txt.toUpperCase(),V.W/2,V.top+z*.9);g.fillStyle=mia?YEL:'#fff';g.fillText(txt.toUpperCase(),V.W/2,V.top+z*.9)}
};
/*hook*/
Core.pon(G,{S,st,VE});
}
})();
(()=>{/* ================ piso_u ================ */
{
/* Cada canción trae sus órdenes: [tiempo en que empieza, orden]. Las voces ya vienen cantadas en su propia pista. */
const DATA={};
/* en qué tiempo cae cada sílaba de cada orden, y al final cuándo acaba la frase */
const SIL={"1":[0,0.5,1,1.7],"2":[0,1,1.75],"3":[0.5,1,1.75],"4":[0,1,1.5,1.9],"b":[0,1,1.8],"A":[0,1,2,3.2],"c":[0,1,1.8],"T":[0,1,2.5,3,3.45],"m":[0,0.5,1,1.55]};
/* cómo se responde: [tiempo después de que empieza la orden, qué se hace, cuándo se suelta]. b botón, h palanca, r reja */
const RES={1:[[2,'b']],2:[[2,'b'],[3,'b']],3:[[2,'b'],[2.5,'b'],[3,'b']],4:[[2,'b'],[2.5,'b'],[3,'b'],[3.5,'b']],b:[[2,'h',3]],A:[[4,'h',7]],c:[[2,'r']],T:[[4,'h',6],[7,'r']]};
const NOM={1:'uno',2:'dos',3:'tres',4:'cuatro',b:'baja',A:'arriba',c:'cierra',T:'atico',m:'mismo'}, TXT={1:'¡Al uno!',2:'¡Al dos!',3:'¡Al tres!',4:'¡Al cuatro!',b:'¡Baja!',A:'¡Arriba!',c:'¡Cierra!',T:'¡Al ático!',m:'¡Lo mismo!'};
const QUIEN={1:'fla',2:'fla',3:'fla',4:'fla',b:'mor',A:'mor',c:'rat',T:'ran',m:'lor'};
const VOCES={};
/* Sin escalas: diez tramos de música y las nueve órdenes cantadas a cada velocidad */
const ETERNO={"secs":[],"bpm":[],"voces":[],"vsize":0};
const {osc,hiss,kit,hz,band,calm}=Core;
let motor=null;
const S={
  /* timbre de mostrador: sube con cada piso */
  din(t,m,v){const f=hz(m);[[1,.26,.55],[2.76,.12,.26],[5.4,.06,.1]].forEach(([r,g,d])=>osc(t,f*r,{g:g*v,d,a:.001,wet:1}));hiss(t,.018,.12*v,'highpass',5000)},
  /* palanca: un clac de fierro, y el motor que zumba mientras la sostienes */
  toma(t,sube,dur){hiss(t,.045,.5,'bandpass',1150,1);hiss(t+.028,.03,.34,'bandpass',2300,1.4);osc(t,300,{to:95,sl:.035,d:.13,g:.52});osc(t,620,{to:410,sl:.02,d:.05,g:.2,w:'square'});S.calla(t);const ac=Core.ac,o=ac.createOscillator(),p=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain(),[a,b]=sube?[82,165]:[165,82];o.type='sawtooth';p.type='triangle';for(const [x,k] of[[o,1],[p,2.005]]){x.frequency.setValueAtTime(a*k,t);x.frequency.exponentialRampToValueAtTime(b*k,t+dur);x.connect(l)}l.type='lowpass';l.frequency.value=720;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.13,t+.06);l.connect(g).connect(Core.bus);o.start(t);p.start(t);o.stop(t+dur+.5);p.stop(t+dur+.5);motor=g},
  calla(t){if(motor){motor.gain.cancelScheduledValues(t);motor.gain.setTargetAtTime(0,t,.015);motor=null}},
  suelta(t,m,v){S.calla(t);hiss(t,.045,.3*v,'bandpass',1500,1.1);osc(t,300,{to:150,sl:.03,d:.08,g:.26*v,w:'square'});[[m,0],[m+7,.06]].forEach(([q,d])=>osc(t+d,hz(q),{g:.2*v,d:.5,a:.001,wet:1}))},
  /* reja: golpe seco de fierro y la vibración de las varillas */
  reja(t,v){osc(t,190,{to:70,sl:.05,d:.16,g:.5*v});[[1210,.2,.2],[1873,.16,.15],[2741,.12,.12],[3960,.08,.08]].forEach(([f,g,d])=>osc(t,f,{g:g*v,d,a:.001,wet:1}));hiss(t,.07,.42*v,'bandpass',2600,.8);for(let k=1;k<5;k++)hiss(t+k*.032,.022,.17*v*(1-k*.18),'bandpass',3400+k*250,2)},
  clic(t){hiss(t,.03,.16,'bandpass',1100,1);osc(t,170,{to:110,d:.05,g:.14})},
  bu(t){osc(t,150,{to:92,d:.26,g:.2,w:'sawtooth',a:.004});osc(t,158,{to:97,d:.26,g:.14,w:'square',a:.004})},
  moneda(t){osc(t,hz(88),{d:.07,g:.08,w:'square'});osc(t+.07,hz(93),{d:.22,g:.08,w:'square'})},
  orden(t,c){const [,,ad]=VOCES[NOM[c]];Core.muestra(Math.max(Core.ac.currentTime,t-ad),NOM[c],0,.7)}
};
/* '2+3+b': cada + encima la orden siguiente, que empieza dos tiempos antes */
function lee(txt){let x=0;const o=[];for(const w of txt.split(' ')){const q=w.split('+');q.forEach((c,j)=>{if(c==='-'){x+=4;return}o.push([x,c]);x+=(c==='A'||c==='T'?8:4)-(j+1<q.length?2:0)})}return [o,x]}
/* ocho compases de órdenes al azar. Las encimadas siempre cierran en la barra, el loro solo repite órdenes cortas y antes de la reja hay por lo menos un tiempo libre */
function pide(j,ant,h=0){
  const r=Math.random,pool=['12c','123cc','123cb','123cbA','1234cbAm','1234ccbATm'][Math.min(5,j)].replace(/$/,j>6?'34bm':''),encima=j<6?0:Math.min(.8+Math.min(.17,h*.035),.3+.06*(j-6)),out=[];
  let x=0,ult=ant&&!'AT'.includes(ant)?ant:null,previa='';
  const corta=c=>!'AT'.includes(c),sirve=(c,sig)=>!(c==='m'&&!ult)&&c!==previa&&!(c==='m'&&previa==='m')&&(!sig||c!=='c');
  const mete=(c,paso)=>{out.push([x,c]);x+=paso;previa=c;if(corta(c)){if(c!=='m')ult=c}else ult=null};
  while(x<32){
    const q=32-x;
    if(r()<encima&&q>=8){
      // una cadena: cada orden empieza dos tiempos antes de que termine la anterior
      for(let vez=0;vez<40;vez++){const n=2+(r()*Math.min(6+Math.min(2,h*.4),2+(j-5)/2)|0),w=[];let a=ult,p=previa,t=0,ok=1,real=a;
        for(let k=0;k<n&&ok;k++){const fin=k===n-1;let c=pool[r()*pool.length|0];if(c===p&&c!=='m'||c==='m'&&(!a||p==='m')||c==='c'&&!fin){ok=0;break}
          if(c==='c'&&real==='4'){ok=0;break}w.push([t,c]);t+=(corta(c)?4:8)-(fin?0:2);p=c;if(c==='m')real=a;else{real=c;a=corta(c)?c:null}}
        if(ok&&t%4===0&&t<=q&&n>1){for(const [y,c] of w){out.push([x+y,c]);previa=c;if(corta(c)){if(c!=='m')ult=c}else ult=null}x+=t;break}}
      if(r()<.5)continue}
    if(x>=32)break;let c;do c=pool[r()*pool.length|0];while(!sirve(c)||(!corta(c)&&32-x<8));mete(c,corta(c)?4:8)}
  return [out,ult];
}
function build(L){
  const ev=[],notes=[],O=[],secs=[],sinfin=!!L.endless,T=[];let bpm=[],sw=.5,lista=[],lad=null,t=0;
  if(L.lesson){const [o,n]=lee(L.map);bpm=Array(n/4+2).fill(112);lista=o.map(([x,c])=>[x+4,c]);band(ev,bpm.length-1,60/112,48)}
  else if(!sinfin){bpm=L.data.bpm;sw=L.data.sw;lista=L.data.O;lad=L.data.lad;let b=0;for(const [n,k,o] of L.data.parts){secs.push({b,n,o});b+=k}}
  for(const b of bpm){T.push(t);t+=240/b}
  const at=x=>{const i=Math.min(bpm.length-1,Math.floor(x/4+1e-6)),r=x-i*4,w=Math.floor(r+1e-6);let f=r-w;f=f<.5?f/.5*sw:sw+(f-.5)/.5*(1-sw);return T[i]+(w+f)*60/bpm[i]};
  for(const s of secs)s.t=T[s.b];if(!L.lesson&&!sinfin)secs.pop();
  let ant=null;
  const pon=([x,c],k)=>{
    const r=c==='m'?ant:c;if(!'AT'.includes(r))ant=r;const auto=!!L.lesson&&k<(L.demo||1),F={k,c,r,h:QUIEN[c],t:at(x),syl:SIL[c].map(q=>at(x+q)),N:[],x,junto:lista[k+1]&&lista[k+1][0]-x<('AT'.includes(c)?8:4)||k&&x-lista[k-1][0]<('AT'.includes(lista[k-1][1])?8:4)};
    if(L.lesson)ev.push({t:Math.max(0,F.t-.3),f:()=>0},{t:F.t+(SIL[c][0]?at(x+SIL[c][0])-F.t:0)-.02,f:z=>S.orden(z+.02-(at(x+SIL[c][0])-F.t),c)});
    RES[r].forEach(([d,q,u],j)=>{const m=lad?+lad.substr(Math.floor((x+d)/4)*10+(j%5)*2,2):72+[0,4,7,12][j%4],n={t:at(x+d),lane:q==='r'?1:0,k:q,m,j,s:0,auto,F,group:{b:'Botón',h:'Palanca',r:'Reja'}[q]};notes.push(n);F.N.push(n);
      if(q==='h'){const z={t:at(x+u),lane:0,k:'u',up:1,m:m+5,j,s:0,auto,F,group:'Palanca'};n.par=z;n.sube=r!=='b';notes.push(z);F.N.push(z)}});
    F.r0=F.N[0].t;F.fin=at(x+('AT'.includes(r)?8:4));O.push(F)};
  if(sinfin)return eterno();
  lista.forEach(pon);
  return {notes,ev,O,secs,bpm,T,at,len:L.lesson?T[bpm.length-1]:t,tail:L.song?.9:.2};
  function eterno(){
    const D=L.data,B=D.secs.map((s,i)=>i>5?s[1]:0),TONO=[0,2,-1,3,0,2,-2,1,-1,0];let j=0,previa=null;lad='';
    const r={notes,ev,O,secs,bpm,T,at,len:0,tail:.9,poda:['O']};
    r.mas=()=>{const [p,k]=j<D.secs.length?[j,TONO[j]]:Core.otra(r,B,160,188,3,1.17),rit=2**(k/12),b0=bpm.length,z0=[...Array(p).keys()].reduce((a,q)=>a+8*240/D.secs[q][1],0),v=D.voces[p];r.ult=p;
      secs.push({b:b0,n:`Piso ${(j+1)*10}`,o:j>5&&Math.random()<.2+Math.min(.25,Core.hondo(r)*.05)?'o':'',t});ev.push({t,justo:1,f:z=>Core.corte(z,L.buf,L.lead+z0,8*240/D.secs[p][1]/rit,rit)});
      for(let i=0;i<8;i++){bpm.push(D.secs[p][1]*rit);T.push(t);t+=240/bpm.at(-1);for(let q=0;q<5;q++)lad+=+D.lad.substr((p*8+i)*10+q*2,2)+k}
      const [o,u]=pide(j,previa,Core.hondo(r));previa=u;/* los dos primeros compases son para agarrar el ritmo */lista=(j?o:o.filter(q=>q[0]>=8)).map(([x,c])=>[b0*4+x,c]);const n0=O.length;lista.forEach(pon);
      for(const F of O.slice(n0)){const q=v[NOM[F.c]];ev.push({t:Math.max(0,F.t-q[2]/rit),justo:1,f:z=>Core.corte(z,L.voz.buf,L.voz.lead+q[0],q[1]/rit,rit,G.vozVol)},{t:F.t-.04,f:z=>Core.duck(z,.2)},{t:F.syl.at(-1),f:z=>{if(!O.some(X=>X!==F&&X.t-.05<=F.syl.at(-1)&&X.syl.at(-1)>F.syl.at(-1)+.02))Core.duck(z,.5)}})}
      j++;r.len=t};
    return r}
}

/* ---------- dibujo ---------- */
const st={fx:[],alt:3,meta:3,tap:-9e9,reja:-9e9,atora:-9e9,hold:null,sube:1,temb:0,mood:0,until:0,susto:-9e9,racha:0};
const now=()=>performance.now();
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const INK='#1b1233',ORO='#ffc83d',ROSA='#ff8bad',MORA='#6a329b',MENTA='#cfeee4',BLA='#fffdf7';
const t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const E=(g,c,x,y,a,b,r=0,w=4)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
/* trazo grueso con contorno: brazos, cuellos y colas */
const tubo=(g,c,w,fn)=>{l(g,INK,w+8,fn);l(g,c,w,fn)};
const ojo=(g,x,y,o={})=>{const {a=8,b=10,dx=2,m=0,sec=0}=o;if(m>0)l(g,INK,4.5,()=>g.arc(x,y+3,a*.7,Math.PI+.15,-.15));else if(sec%3.7<.1)l(g,INK,4.5,()=>{g.moveTo(x-a*.7,y);g.lineTo(x+a*.7,y)});else{E(g,'#fff',x,y,a,m<0?b*1.12:b,0,3.5);E(g,INK,x+dx,y+1,m<0?2.4:a*.48,m<0?2.4:b*.52,0,0)}};
const ram=(u,a=.05,d=.16)=>u<0?0:u<a?1:Math.max(0,1-(u-a)/d);
/* El botones: tap aprieta el timbre, hold jala la palanca, reja barre con la otra aleta */
function pinguino(g,sec,o={}){
  const ta=o.tap||0,ho=o.hold||0,re=o.reja||0,m=o.mood||0,br=Math.sin(sec*2.6)*1.3,q=ta*7+ho*5;
  g.save();g.translate(0,0);
  for(const x of[-19,17])t_(g,'#ff9a2e',4,()=>{g.moveTo(x-15,0);g.quadraticCurveTo(x-13,-13,x,-13);g.quadraticCurveTo(x+15,-13,x+17,0);g.closePath()});
  g.translate(0,q*.4);
  // aleta de la reja, por detrás cuando descansa
  const ala=(x0,y0,cx,cy,x,y)=>{l(g,INK,27,()=>{g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x,y)});l(g,MORA,19,()=>{g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x,y)});g.save();const a=Math.atan2(y-cy,x-cx);g.translate(x,y);g.rotate(a);t_(g,'#2a3560',4,()=>g.ellipse(9,0,15,9.5,0,0,7));t_(g,BLA,3,()=>g.roundRect(-9,-10.5,8,21,3));g.restore()};
  if(!re)ala(-32,-70+br,-56,-58,-54,-30);
  t_(g,'#2a3560',4.5,()=>{g.moveTo(-42,-40);g.bezierCurveTo(-42,-104,42,-104,42,-40);g.bezierCurveTo(42,2,-42,2,-42,-40)});
  t_(g,MORA,4.5,()=>{g.moveTo(-41,-30);g.bezierCurveTo(-46,-92,46,-92,41,-30);g.quadraticCurveTo(0,-14,-41,-30)});
  t_(g,BLA,4,()=>{g.moveTo(-13,-82);g.lineTo(13,-82);g.lineTo(0,-40);g.closePath()});t_(g,'#e8344f',3.5,()=>{g.moveTo(0,-74);g.lineTo(-13,-82);g.lineTo(-12,-66);g.closePath();g.moveTo(0,-74);g.lineTo(13,-82);g.lineTo(12,-66);g.closePath()});
  for(const e of[-1,1])for(let k=0;k<3;k++)E(g,ORO,e*(23-k*2.5),-64+k*14,4,4,0,2.5);
  g.save();g.translate(0,-112+br+q);g.rotate(m<0?Math.sin(sec*30)*.05:re*.12-ho*.06);
  E(g,'#2a3560',0,0,45,39,0,4.5);f(g,BLA,()=>{g.ellipse(-16,5,20,25,.1,0,7);g.ellipse(16,5,20,25,-.1,0,7);g.ellipse(0,18,24,15,0,0,7)});
  for(const e of[-1,1]){f(g,'#ffb3c7',()=>g.ellipse(e*28,16,7,5,0,0,7));ojo(g,e*16,-1,{a:9,b:11,dx:o.mira??2,m:ho>.5?0:m,sec});if(ho>.5)l(g,INK,4,()=>{g.moveTo(e*26,-17);g.lineTo(e*8,-12)})}
  t_(g,'#ff9a2e',4,()=>{g.moveTo(-13,9);g.quadraticCurveTo(0,-1,13,9);g.quadraticCurveTo(0,m||re?28:20,-13,9)});if(m)l(g,INK,3,()=>{g.moveTo(-10,11);g.quadraticCurveTo(0,15,10,11)});
  // gorra
  g.save();g.translate(9,-34-q*.5);g.rotate(.2);t_(g,MORA,4.5,()=>{g.moveTo(-26,4);g.lineTo(-23,-21);g.quadraticCurveTo(0,-30,23,-21);g.lineTo(26,4);g.quadraticCurveTo(0,12,-26,4)});l(g,ORO,5.5,()=>{g.moveTo(-23,-2);g.quadraticCurveTo(0,6,23,-2)});E(g,ORO,0,-25,5,4.5,0,3);g.restore();
  g.restore();
  if(ho)ala(32,-70+br,60,-92,66,-104+ho*2);else if(ta)ala(32,-70+br,44,-112,55,-96+ta*6);else ala(32,-70+br,52,-66,54,-90);
  if(re)ala(-32,-70+br,-52+re*30,-84,-86+re*84,-62+re*6);
  g.restore();
}
/* pedestal del elevadorista: timbre arriba, palanca al lado */
function pedestal(g,ta,ho,sube){
  t_(g,'#b07a12',4.5,()=>g.roundRect(-25,-13,50,15,4));t_(g,ORO,4.5,()=>{g.moveTo(-15,-12);g.lineTo(-19,-66);g.lineTo(19,-66);g.lineTo(15,-12);g.closePath()});
  g.save();g.translate(10,-58);g.rotate(ho?(sube?-.4:-1.05):.12);l(g,INK,12,()=>{g.moveTo(0,0);g.lineTo(0,-52)});l(g,'#dfe6f2',5,()=>{g.moveTo(0,0);g.lineTo(0,-50)});E(g,'#2a3560',0,-56,10,10,0,4);g.restore();
  t_(g,ORO,4.5,()=>g.roundRect(-26,-74,52,17,8));t_(g,'#e8344f',4.5,()=>{g.moveTo(-23,-75);g.bezierCurveTo(-23,-97+ta*9,3,-97+ta*9,3,-75);g.closePath()});
}
/* Filomena: v es qué tan abierto canta */
function filomena(g,sec,o={}){
  const v=o.v||0,m=o.mood||0,s=Math.sin(sec*2.1)*3;
  for(const x of[-9,11])l(g,INK,8,()=>{g.moveTo(x,-78);g.lineTo(x+(x<0?-3:3),-3);g.moveTo(x-9,-3);g.lineTo(x+9,-3)}),l(g,'#ff5d8f',3,()=>{g.moveTo(x,-78);g.lineTo(x+(x<0?-3:3),-5)});
  t_(g,'#ff5d8f',4.5,()=>{g.moveTo(26,-126);g.quadraticCurveTo(74,-140,66,-92);g.quadraticCurveTo(48,-76,18,-84)});
  const cue=()=>{g.moveTo(-14,-124);g.bezierCurveTo(-58,-158,34+s,-190,-2+s,-226)};
  E(g,'#ff7aa6',6,-108,44,36+s*.3,-.14,4.5);tubo(g,'#ff7aa6',20,cue);f(g,'#ff7aa6',()=>g.ellipse(-4,-112,20,18,0,0,7));l(g,INK,4,()=>{g.moveTo(4,-116);g.quadraticCurveTo(30,-100,46,-116);g.moveTo(10,-102);g.quadraticCurveTo(28,-92,42,-102)});
  for(let k=0;k<5;k++)E(g,k%2?ORO:'#2ec4b6',-27+k*8.5,-133+Math.sin(k*.8)*9,5.5,5.5,0,3);
  g.save();g.translate(-2+s,-236);g.rotate(-v*.14+(m<0?Math.sin(sec*30)*.06:0));
  t_(g,'#e0467a',4,()=>{g.moveTo(-14,7);g.quadraticCurveTo(-36,6+v*22,-40,25+v*23);g.quadraticCurveTo(-24,20+v*20,-7,15)});if(v>.2)f(g,'#7a1238',()=>{g.moveTo(-15,8);g.lineTo(-33,14+v*10);g.lineTo(-10,14)});
  E(g,'#ff7aa6',0,0,24,21,0,4.5);t_(g,'#ffe3ea',4,()=>{g.moveTo(-15,-13);g.quadraticCurveTo(-46,-10,-48,16);g.quadraticCurveTo(-33,8,-15,9)});f(g,INK,()=>{g.moveTo(-40,-3);g.quadraticCurveTo(-49,3,-49,17);g.quadraticCurveTo(-40,10,-32,8)});
  // lentes y sombrero
  for(const x of[-9,12])t_(g,'#2ec4b6',4,()=>g.ellipse(x,-4,10.5,9.5,0,0,7));l(g,'#fff',3,()=>{g.moveTo(-14,-7);g.lineTo(-9,-10);g.moveTo(7,-7);g.lineTo(12,-10)});
  g.rotate(.1);t_(g,ORO,4.5,()=>g.ellipse(3,-19,42,9.5,0,0,7));t_(g,ORO,4.5,()=>{g.moveTo(-17,-21);g.bezierCurveTo(-17,-50,23,-50,23,-21);g.quadraticCurveTo(3,-14,-17,-21)});l(g,'#e8344f',6.5,()=>{g.moveTo(-15,-26);g.quadraticCurveTo(3,-19,21,-26)});
  g.restore();
}
/* Don Baltasar, morsa en bata */
function baltasar(g,sec,o={}){
  const v=o.v||0,m=o.mood||0,b=Math.sin(sec*1.7)*2.5;
  for(const x of[-34,30])t_(g,'#e8344f',4.5,()=>g.ellipse(x,-7,25,10,0,0,7));
  t_(g,'#8d5a3c',5,()=>{g.moveTo(-76,-12);g.bezierCurveTo(-98,-110,-66,-212-b,0,-212-b);g.bezierCurveTo(66,-212-b,98,-110,76,-12);g.closePath()});
  g.save();g.beginPath();g.moveTo(-76,-12);g.bezierCurveTo(-98,-110,-66,-212-b,0,-212-b);g.bezierCurveTo(66,-212-b,98,-110,76,-12);g.clip();
  f(g,'#3f7bd9',()=>{g.moveTo(-110,0);g.lineTo(-110,-104);g.quadraticCurveTo(-30,-112,-6,-22);g.lineTo(-6,0);g.moveTo(110,0);g.lineTo(110,-104);g.quadraticCurveTo(30,-112,6,-22);g.lineTo(6,0)});for(let k=0;k<4;k++)l(g,'#fff',6,()=>{g.moveTo(-84+k*18,-112);g.lineTo(-90+k*20,4);g.moveTo(84-k*18,-112);g.lineTo(90-k*20,4)});
  l(g,INK,4.5,()=>{g.moveTo(-92,-106);g.quadraticCurveTo(-30,-112,-6,-20);g.moveTo(92,-106);g.quadraticCurveTo(30,-112,6,-20)});g.restore();t_(g,ORO,4.5,()=>g.roundRect(-84,-48,168,14,6));
  l(g,INK,5,()=>{g.moveTo(-76,-12);g.bezierCurveTo(-98,-110,-66,-212-b,0,-212-b);g.bezierCurveTo(66,-212-b,98,-110,76,-12);g.closePath()});
  g.save();g.translate(0,-b);
  for(const e of[-1,1])ojo(g,e*25,-166,{a:8,b:9,m,sec:sec+1});l(g,INK,5,()=>{g.moveTo(-36,-184-v*5);g.lineTo(-17,-181-v*5);g.moveTo(36,-184-v*5);g.lineTo(17,-181-v*5)});
  t_(g,'#7a1238',4.5,()=>g.ellipse(0,-119+v*7,17,6+v*18,0,0,7));if(v>.3)f(g,'#ff6b8b',()=>g.ellipse(0,-109+v*12,10,6,0,0,7));
  for(const e of[-1,1])t_(g,BLA,4,()=>{g.moveTo(e*12,-126);g.lineTo(e*29,-126);g.quadraticCurveTo(e*29,-96,e*19,-82);g.quadraticCurveTo(e*11,-100,e*12,-126)});
  for(const e of[-1,1]){E(g,'#e9c39d',e*18,-135-v*3,23,17,e*.15,4.5);for(let k=0;k<3;k++)f(g,INK,()=>g.arc(e*(13+k*7),-134-v*3+(k%2)*6,2,0,7))}E(g,INK,0,-149-v*3,10,7,0,0);
  t_(g,'#3f7bd9',4.5,()=>{g.moveTo(-43,-190);g.quadraticCurveTo(-26,-236,24,-238);g.quadraticCurveTo(64,-240,72,-196);g.quadraticCurveTo(54,-214,41,-190);g.closePath()});t_(g,'#fff',4.5,()=>g.roundRect(-49,-198,97,16,8));E(g,'#fff',73,-191,11,11,0,4.5);
  g.restore();
}
/* El señor Normal: tres ratones en una gabardina */
function normal(g,sec,o={}){
  const v=o.v||0,m=o.mood||0,w=Math.sin(sec*2.3)*2.2+v*Math.sin(sec*26)*2;
  const cab=(x,y,r,ca,k)=>{g.save();g.translate(x,y);g.rotate(k*.05+(m<0?Math.sin(sec*32+k)*.08:0));for(const e of[-1,1]){E(g,ca,e*r*.86,-r*.8,r*.58,r*.62,0,4);f(g,'#ffb3c7',()=>g.ellipse(e*r*.86,-r*.76,r*.32,r*.36,0,0,7))}E(g,ca,0,0,r*1.08,r,0,4.5);for(const e of[-1,1])ojo(g,e*r*.42,-r*.18,{a:r*.24,b:r*.32,dx:1.5,m,sec:sec+k*.9});
    if(v>.1)t_(g,'#7a1238',3,()=>g.ellipse(0,r*.56,r*.25,r*.12+v*r*.3,0,0,7));E(g,'#ff7aa6',0,r*.24,r*.17,r*.13,0,3);l(g,INK,2.5,()=>{for(const e of[-1,1]){g.moveTo(e*r*.5,r*.3);g.lineTo(e*r*1.15,r*.18);g.moveTo(e*r*.5,r*.45);g.lineTo(e*r*1.1,r*.52)}});g.restore()};
  for(const x of[-13,13])E(g,'#ffb3c7',x,-5,12,6,0,4);
  t_(g,'#e3b05c',5,()=>{g.moveTo(-42,-8);g.quadraticCurveTo(-50+w,-80,-34+w,-132);g.quadraticCurveTo(w,-146,34+w,-132);g.quadraticCurveTo(50+w,-80,42,-8);g.quadraticCurveTo(0,2,-42,-8)});
  // las cabezas de abajo se asoman entre los botones
  t_(g,'#5a3a1c',4,()=>g.ellipse(0,-34,29,21,0,0,7));cab(0,-32,17,'#fff',1);t_(g,'#5a3a1c',4,()=>g.ellipse(w*.6,-88,28,21,0,0,7));cab(w*.6,-86,17,'#b9bfcc',2);
  for(const y of[-60,-114])E(g,INK,w*.7,y,4,4,0,0);t_(g,'#f0c778',4.5,()=>{g.moveTo(-30+w,-134);g.lineTo(-5+w,-112);g.lineTo(-24+w,-104);g.closePath();g.moveTo(30+w,-134);g.lineTo(5+w,-112);g.lineTo(24+w,-104);g.closePath()});
  for(const e of[-1,1])tubo(g,'#e3b05c',15,()=>{g.moveTo(e*34+w,-120);g.quadraticCurveTo(e*58+w,-96,e*50+w,-68-v*10)});for(const e of[-1,1])E(g,'#fff',e*50+w,-60-v*10,8,8,0,4);
  g.save();g.translate(w*1.3,-160);cab(0,0,23,'#fff',3);t_(g,'#5a3a1c',4.5,()=>g.ellipse(0,-20,33,7,0,0,7));t_(g,'#7a5230',4.5,()=>{g.moveTo(-20,-21);g.lineTo(-17,-46);g.quadraticCurveTo(0,-38,17,-46);g.lineTo(20,-21);g.quadraticCurveTo(0,-15,-20,-21)});l(g,'#e8344f',5.5,()=>{g.moveTo(-18,-27);g.quadraticCurveTo(0,-20,18,-27)});
  if(!v)l(g,INK,5,()=>{g.moveTo(-10,12);g.quadraticCurveTo(-5,7,0,11);g.quadraticCurveTo(5,7,10,12)});g.restore();
}
/* La Gran Croá, soprano */
function croa(g,sec,o={}){
  const v=o.v||0,m=o.mood||0,b=Math.sin(sec*2)*1.6;
  t_(g,'#c42a6b',5,()=>{g.moveTo(-58,0);g.quadraticCurveTo(-52,-52,-26,-60);g.lineTo(26,-60);g.quadraticCurveTo(52,-52,58,0);g.quadraticCurveTo(43,8,29,0);g.quadraticCurveTo(14,8,0,0);g.quadraticCurveTo(-14,8,-29,0);g.quadraticCurveTo(-43,8,-58,0)});
  for(const e of[-1,1])tubo(g,'#7ccf4a',11,()=>{g.moveTo(e*30,-50);g.quadraticCurveTo(e*(54+v*10),-44-v*18,e*(46+v*24),-26-v*42)});
  g.save();g.translate(0,-86+b-v*6);g.rotate(m<0?Math.sin(sec*30)*.05:0);
  for(const e of[-1,1])E(g,'#7ccf4a',e*29,-27,18,18,0,4.5);
  t_(g,'#7ccf4a',5,()=>{g.moveTo(-60,4);g.bezierCurveTo(-60,-36,60,-36,60,4);g.bezierCurveTo(58,34+v*22,-58,34+v*22,-60,4)});f(g,'#7ccf4a',()=>{g.ellipse(-29,-22,14,12,0,0,7);g.ellipse(29,-22,14,12,0,0,7)});
  for(const e of[-1,1]){if(v>.45)l(g,INK,5,()=>g.arc(e*29,-30,9,.2,Math.PI-.2));else ojo(g,e*29,-29,{a:10,b:11,m,sec:sec+2});l(g,'#8a4fd0',5,()=>g.arc(e*29,-31,14,Math.PI+.5,-.5));f(g,'#ff9ab8',()=>g.ellipse(e*46,4,8,5,0,0,7))}
  if(v>.08){t_(g,'#e8344f',4.5,()=>g.ellipse(0,9+v*9,24+v*10,7+v*20,0,0,7));f(g,'#7a1238',()=>g.ellipse(0,9+v*9,17+v*9,3+v*15,0,0,7));f(g,'#ff8ba0',()=>g.ellipse(0,17+v*17,11+v*4,3+v*6,0,0,7))}else{l(g,INK,10,()=>{g.moveTo(-27,7);g.quadraticCurveTo(0,17,27,7)});l(g,'#e8344f',4.5,()=>{g.moveTo(-26,7);g.quadraticCurveTo(0,17,26,7)})}
  t_(g,ORO,4,()=>{g.moveTo(-19,-29);g.lineTo(-22,-49);g.lineTo(-9,-39);g.lineTo(0,-55);g.lineTo(9,-39);g.lineTo(22,-49);g.lineTo(19,-29);g.closePath()});E(g,'#2ec4b6',0,-38,4,4.5,0,2.5);g.restore();
  for(let k=0;k<7;k++)E(g,BLA,-30+k*10,-52+Math.sin(k/6*Math.PI)*12+b,5.5,5.5,0,3);
}
/* Bis, el loro del aro */
function bis(g,sec,o={}){
  const v=o.v||0,m=o.mood||0,a=calm?0:Math.sin(sec*1.9)*.09+v*Math.sin(sec*20)*.05;
  g.save();g.rotate(a);l(g,INK,4,()=>{g.moveTo(0,-33);g.lineTo(0,0)});l(g,INK,11,()=>g.arc(0,46,46,0,7));l(g,ORO,4,()=>g.arc(0,46,46,0,7));
  g.translate(0,88);t_(g,'#2f8fe0',4.5,()=>{g.moveTo(-9,-8);g.lineTo(-15,46);g.lineTo(0,34);g.lineTo(13,48);g.lineTo(10,-8)});
  E(g,'#ff8a1f',0,-32,26,32,0,4.5);E(g,ORO,1,-22,15,19,0,0);for(const e of[-1,1]){g.save();g.translate(e*23,-36);g.rotate(e*(-.15-v*.9));t_(g,'#2f8fe0',4.5,()=>g.ellipse(0,15,10,22,0,0,7));g.restore()}
  g.save();g.translate(0,-64);g.rotate(m<0?Math.sin(sec*30)*.09:v*.1);for(const [q,h] of[[-.5,20],[0,27],[.5,20]]){g.save();g.rotate(q-v*.1);t_(g,'#e8344f',4,()=>g.ellipse(0,-20-h*.3,6,h*.62,0,0,7));g.restore()}
  E(g,'#ff8a1f',0,0,25,22,0,4.5);for(const e of[-1,1]){E(g,BLA,e*12,-3,10,10.5,0,0);ojo(g,e*12,-3,{a:7,b:8.5,dx:1,m,sec:sec+.5})}t_(g,'#5b6172',4,()=>{g.moveTo(-9,10);g.quadraticCurveTo(0,18+v*20,9,10)});t_(g,'#454a5c',4,()=>{g.moveTo(-12,6-v*3);g.quadraticCurveTo(0,-10-v*3,12,6-v*3);g.quadraticCurveTo(7,22-v*4,0,24-v*4);g.quadraticCurveTo(-7,22-v*4,-12,6-v*3)});g.restore();
  for(const x of[-8,8])E(g,'#454a5c',x,1,6,5,0,3.5);g.restore();
}
const GENTE={mor:{x:-103,y:-12,z:.98,d:baltasar,ojos:[[-25,-168],[25,-168]]},fla:{x:-6,y:-14,z:1,d:filomena,ojos:[[-11,-240],[10,-240]]},rat:{x:41,y:-4,z:.92,d:normal,ojos:[[-10,-164],[10,-164],[-7,-88],[7,-88],[-7,-34],[7,-34]]},lor:{x:86,y:-292,z:.72,d:bis,ojos:[[-12,20],[12,20]]},ran:{x:-34,y:5,z:.8,d:croa,ojos:[[-29,-116],[29,-116]]}};
const VE={cx:0,s:1},FH=440;
/* qué tan abierta va la boca: se abre en cada sílaba */
function boca(F,t){if(!F||t<F.syl[0]-.05||t>F.syl.at(-1))return 0;let k=0;while(k<F.syl.length-2&&F.syl[k+1]<=t)k++;const a=F.syl[k],d=F.syl[k+1]-a,u=(t-a)/d;return u<0?.3:Math.min(1,u*d/.05)*(u>.78?Math.max(.15,(1-u)/.22):1)}
function pulso(r,t){const i=Math.max(0,r.T.findLastIndex(x=>x<=t));return i*4+(t-r.T[i])*r.bpm[i]/60}
function mover(o){const d=o.dt,r=o.run;st.temb=Math.max(0,st.temb-d*4);if(st.hold)st.meta+=(st.sube?1:-1)*d*.95;if(!r&&!calm)st.meta+=d*.07;if(calm)st.alt=st.meta=3;else st.alt+=(st.meta-st.alt)*Math.min(1,d*7);
  for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;q.x+=(q.vx||0)*d;q.y+=(q.vy||0)*d;if(q.vy)q.vy+=900*d;if(q.v<=0)st.fx.splice(i,1)}}
const HA=k=>{const x=Math.sin(k*91.7)*4375.5;return x-Math.floor(x)};
/* el hotel en corte: cuartos a los lados y el cubo del elevador en medio */
function cuarto(g,k,x,w,m){
  const c=[['#ffa9c1','#ff97b4'],['#ffd98a','#ffcf6e'],['#b9a4ec','#ab93e6']][((k%3)+3)%3];f(g,c[0],()=>g.rect(x,-FH,w,FH));f(g,c[1],()=>{for(let q=x+14;q<x+w;q+=44)g.rect(q,-FH,18,FH)});f(g,BLA,()=>g.rect(x,-92,w,92));l(g,INK,4,()=>{g.moveTo(x,-92);g.lineTo(x+w,-92)});l(g,'#d9cfe6',3,()=>{for(let q=x+24;q<x+w;q+=54){g.rect(q,-74,34,56)}});
  const p=m>0?x+96:x+w-96,q=HA(k*3+m);
  if(q<.4){t_(g,'#3f7bd9',5,()=>g.roundRect(p-52,-226,104,226,[14,14,0,0]));l(g,INK,3.5,()=>{g.roundRect(p-34,-206,68,78,6);g.roundRect(p-34,-112,68,88,6)});E(g,ORO,p+m*-36,-106,6,6,0,4);t_(g,ORO,4,()=>g.roundRect(p-24,-262,48,26,6));g.fillStyle=INK;g.font='400 19px "Titan One","Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(((k%9)+9)%9+1+'0'+(m>0?2:1),p,-248)}
  else if(q<.72){t_(g,'#b07a12',5,()=>g.roundRect(p-46,-292,92,116,8));f(g,'#bfe6f7',()=>g.rect(p-36,-282,72,96));f(g,'#5fb56a',()=>{g.moveTo(p-36,-186);g.lineTo(p-10,-232);g.lineTo(p+8,-206);g.lineTo(p+22,-224);g.lineTo(p+36,-186)});E(g,ORO,p+16,-258,9,9,0,0);
    t_(g,'#8d5a3c',4.5,()=>{g.moveTo(p-28,-2);g.lineTo(p-20,-60);g.lineTo(p+20,-60);g.lineTo(p+28,-2);g.closePath()});for(const a of[-.8,-.35,.1,.55,.95]){g.save();g.translate(p,-58);g.rotate(a);t_(g,'#2ea36b',4,()=>g.ellipse(0,-42,10,42,0,0,7));g.restore()}}
  else{t_(g,'#e8344f',5,()=>g.roundRect(p-70,-104,140,60,16));t_(g,'#e8344f',5,()=>g.roundRect(p-82,-82,28,66,10));t_(g,'#e8344f',5,()=>g.roundRect(p+54,-82,28,66,10));t_(g,'#ff6b81',5,()=>g.roundRect(p-56,-60,112,30,8));l(g,INK,6,()=>{g.moveTo(p,-FH);g.lineTo(p,-318)});t_(g,ORO,4.5,()=>{g.moveTo(p-12,-318);g.lineTo(p+12,-318);g.lineTo(p+36,-282);g.lineTo(p-36,-282);g.closePath()})}
}
function reja(g,k,jal){
  if(k<.01){for(const x of[-179,-168,-157]){l(g,INK,9,()=>{g.moveTo(x,-312);g.lineTo(x,-4)});l(g,ORO,3.5,()=>{g.moveTo(x,-312);g.lineTo(x,-4)})}return}
  const n=8,W=370,w=(26+k*(W-26))/n,x0=-185;g.save();if(jal)g.translate(Math.sin(now()*.09)*3,0);
  const z=()=>{for(let q=0;q<n;q++){const a=x0+q*w,b=a+w;for(let y=-300;y<-20;y+=70){g.moveTo(a,y);g.lineTo(b,y+70);g.moveTo(b,y);g.lineTo(a,y+70)}}},v=()=>{for(let q=0;q<=n;q++){g.moveTo(x0+q*w,-312);g.lineTo(x0+q*w,-6)}};
  l(g,INK,7,z);l(g,'#e39b1b',2.5,z);l(g,INK,9.5,v);l(g,ORO,4,v);g.restore();
}
function draw(g,V,o){
  const {W,H}=V,r=o.run,t=r?r.now:0,sec=o.sec;mover(o);const s=VE.s=Math.max(.28,Math.min(1.5,W/434,(V.floor-V.top)/(r?452:398))),cx=VE.cx=W/2,L=r?.L,mal=now()-st.susto<420;
  g.fillStyle='#34194f';g.fillRect(0,0,W,H);g.save();g.translate(cx,V.floor-(r?0:25*s));g.scale(s,s);const hw=W/2/s+4,ar=-V.floor/s-10,ab=(H-V.floor)/s+10;
  // cubo y cuartos
  const y0=st.alt*FH,k0=Math.floor((y0-ab)/FH),k1=Math.ceil((y0-ar)/FH);
  for(let k=k0;k<=k1;k++){g.save();g.translate(0,y0-k*FH+34);if(hw>236){cuarto(g,k,236,hw-236,1);cuarto(g,k,-hw,hw-236,-1)}
    f(g,k%2?'#4a2670':'#42205f',()=>g.rect(-232,-FH,464,FH));l(g,'#5d3488',5,()=>{for(let y=-FH+40;y<-20;y+=44){g.moveTo(-226+(y%88?0:30),y);g.lineTo(-150+(y%88?0:30),y);g.moveTo(150-(y%88?0:30),y);g.lineTo(226-(y%88?0:30),y)}});
    g.font='400 58px "Titan One","Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#6d42a0';g.fillText('PISO '+(((k%60)+60)%60+1),0,-FH/2-8);t_(g,'#e8d7ff',5,()=>g.rect(-hw-9,-15,hw*2+18,20));g.restore()}
  for(const e of[-1,1]){l(g,INK,13,()=>{g.moveTo(e*221,ar);g.lineTo(e*221,ab)});l(g,'#9aa5c0',5,()=>{g.moveTo(e*221,ar);g.lineTo(e*221,ab)})}
  l(g,INK,5,()=>{g.moveTo(-26,ar);g.lineTo(-26,-350);g.moveTo(26,ar);g.lineTo(26,-350);g.moveTo(0,ar);g.lineTo(0,-350)});
  // cabina
  const bt=r?pulso(r,Math.max(0,t)):sec*1.9,sal=calm?0:Math.abs(Math.sin(bt*Math.PI))*2.4;
  g.save();if(!calm){g.translate(Math.sin(sec*83)*(st.temb*7+(st.hold?1.5:0)),Math.cos(sec*71)*(st.temb*4+(st.hold?1.2:0)));g.rotate(Math.sin(sec*37)*st.temb*.014)}
  t_(g,ORO,6,()=>g.roundRect(-206,-354,412,376,[30,30,10,10]));t_(g,MENTA,5,()=>g.roundRect(-185,-318,370,318,[16,16,0,0]));
  g.save();g.beginPath();g.roundRect(-185,-318,370,318,[16,16,0,0]);g.clip();f(g,'#bfe4d8',()=>{for(let x=-180;x<190;x+=52)g.rect(x,-318,24,220)});f(g,'#9fd3c4',()=>g.rect(-185,-112,370,90));l(g,INK,4,()=>{g.moveTo(-185,-112);g.lineTo(185,-112)});l(g,'#7fbcab',3.5,()=>{for(let x=-172;x<180;x+=58)g.roundRect(x,-98,44,60,6)});
  f(g,BLA,()=>g.rect(-185,-28,370,30));f(g,INK,()=>{for(let k=-6;k<7;k++)for(const q of[0,1]){const u=k*36+q*18;g.moveTo(u*(1-q*.0),-28+q*14);g.lineTo(u+18,-28+q*14);g.lineTo(u+18,-14+q*14);g.lineTo(u,-14+q*14)}});l(g,INK,4,()=>{g.moveTo(-185,-28);g.lineTo(185,-28)});g.restore();l(g,INK,5,()=>g.roundRect(-185,-318,370,318,[16,16,0,0]));
  g.fillStyle=INK;g.font='400 19px "Titan One","Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('GRAN HOTEL ESPUMA',0,-335);
  // huéspedes
  const act=r?r.O.filter(F=>t>=F.t-.05&&t<F.syl.at(-1)+.05):[],hay=L?L.gente:null,m=now()<st.until?st.mood:0;
  for(const [id,p] of Object.entries(GENTE)){if(hay&&!hay.includes(id))continue;const F=act.findLast(q=>q.h===id),v=F?boca(F,t):0,k=1+v*.05;g.save();g.translate(p.x,p.y-(id==='lor'?0:sal*(id==='mor'?.6:1)));g.scale(p.z*(2-k),p.z*k);p.d(g,sec,{v,mood:mal?-1:m>0&&!v?0:0});g.restore()}
  const ur=(now()-st.reja)/1000,kr=ur<0?0:ur<.05?ur/.05:ur<.3?1:Math.max(0,1-(ur-.3)/.22),at=(now()-st.atora)/1000,ka=at<.45?.42*Math.sin(Math.min(1,at/.45)*Math.PI):0;reja(g,Math.max(kr,ka),at<.45);
  t_(g,ORO,5,()=>g.roundRect(-206,-2,412,24,[0,0,10,10]));
  const ta=ram((now()-st.tap)/1000,.05,.12),ho=st.hold?1:0;g.save();g.translate(165,4);pedestal(g,ta,ho,st.sube);g.restore();
  g.save();g.translate(112,8-sal*.6);g.scale(.9,.9);pinguino(g,sec,{tap:ta,hold:ho,reja:ur<.34?Math.min(1,ur/.05):0,mood:m,mira:ur<.4?-3:ho||ta?3:act.length?-2:2});g.restore();
  g.restore();
  if(r&&!L.ciego&&Core.set.guide&&!r.pitch)globos(g,r,t,hw);
  part(g);g.restore();
}
/* El globo escribe la orden y dibuja la respuesta: círculo es toque, barra es mantener, flecha es deslizar.
   En las canciones encimadas hay dos a la vez: a la izquierda la que contestas, a la derecha la que va llegando. */
const TINTE={fla:'#ff5d8f',mor:'#3f7bd9',rat:'#b07a12',ran:'#c42a6b',lor:'#e06a00'};
function globos(g,r,t,hw){
  const viv=r.O.filter(F=>t>=F.t-.02&&t<Math.max(F.fin-.12,F.N.at(-1).t+(F.c==='m'?.42:.14)));if(!viv.length)return;const juntos=viv.some(F=>F.junto);
  viv.slice(-2).forEach((F,i,A)=>{const lado=!juntos?0:A.length>1?(i?1:-1):t>=F.r0-.12?-1:1,k=juntos?.74:1,nace=calm?1:Math.min(1,(t-F.t+.02)/.09),x=lado*Math.min(104,hw*.5),y=-398;g.save();g.translate(x,y);g.scale(k*(.7+.3*nace),k*(.7+.3*nace));
    g.font='400 31px "Titan One","Trebuchet MS",sans-serif';const w=Math.max(g.measureText(TXT[F.c]).width+40,150),p=GENTE[F.h].x-x,pu=()=>{g.moveTo(Math.max(-w/2+26,Math.min(w/2-26,p/k))-12,38);g.lineTo(Math.max(-w/2+10,Math.min(w/2-10,p/k)),64);g.lineTo(Math.max(-w/2+26,Math.min(w/2-26,p/k))+12,38)};
    t_(g,BLA,5,()=>g.roundRect(-w/2,-42,w,82,24));t_(g,BLA,5,pu);f(g,BLA,()=>g.rect(Math.max(-w/2+26,Math.min(w/2-26,p/k))-9,30,18,9));
    g.fillStyle=TINTE[F.h];g.textAlign='center';g.textBaseline='middle';g.fillText(TXT[F.c],0,-17);
    // la respuesta. La del loro se dibuja hasta que la orden termina, porque hay que acordarse
    if(F.c==='m'&&F.N.some(n=>!n.s)){g.fillStyle=INK;g.font='700 20px Signika,sans-serif';g.fillText('¿Cuál era?',0,18)}
    else{const N=F.N.filter(n=>!n.up),an=N.map(n=>n.k==='h'?(n.par.t-n.t)/(F.fin-F.t)*150+22:n.k==='r'?46:22),tot=an.reduce((a,b)=>a+b,0)+(N.length-1)*12;let X=-tot/2;
      N.forEach((n,j)=>{const a=an[j],z=n.s===1||n.s===0&&n.par?.s===1,c=n.s===2||n.par?.s===2?'#b8b0c4':n.s===1&&(!n.par||n.par.s===1)?'#2fae66':'#e9e2f2',e=n.s===1&&t-n.t<.12?3:0;
        if(n.k==='b')E(g,c,X+11,18,11+e,11+e,0,4);else if(n.k==='h'){t_(g,c,4,()=>g.roundRect(X,8,a,20,10));if(n.s===1&&n.par.s===0){const u=Math.min(1,(t-n.t)/(n.par.t-n.t));f(g,ORO,()=>g.roundRect(X+3,11,Math.max(12,(a-6)*u),14,7))}}
        else t_(g,c,4,()=>{g.moveTo(X,11-e);g.lineTo(X+24,11-e);g.lineTo(X+24,3-e);g.lineTo(X+44+e,18);g.lineTo(X+24,33+e);g.lineTo(X+24,25+e);g.lineTo(X,25+e);g.closePath()});X+=a+12})}
    g.restore()})
}
function part(g){for(const q of st.fx){const k=q.v/q.m;g.globalAlpha=Math.min(1,k*2.6);if(q.mon){g.save();g.translate(q.x,q.y);g.scale(Math.cos(q.v*14)||.1,1);E(g,ORO,0,0,12,12,0,4);g.restore()}else{g.font=`400 ${q.z}px "Titan One","Trebuchet MS",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y-(1-k)*22);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y-(1-k)*22)}g.globalAlpha=1}}
const di=(txt,z=24,c='#fff',v=.55)=>st.fx.push({txt,x:92,y:-186,z,c,v,m:v});
const ac=()=>Core.ac.currentTime, NIV=[['checkin','Check-in','Botón y reja','108 a 112 bpm','#ff8bad',INK,'Fácil','fla rat'],['desayuno','Desayuno incluido','Llega la palanca','120 a 132 bpm',ORO,INK,'Media','fla rat mor'],['gala','Noche de gala','Una soprano y un loro','128 a 142 bpm','#c42a6b','#fff','Difícil','fla rat mor ran lor'],['trabado','Se trabó','Órdenes encimadas','116 a 168 bpm',MORA,'#fff','Muy difícil','fla rat mor ran lor'],['cien','Piso cien','Encimadas y sin globos','126 a 194 bpm',INK,ORO,'Imposible','fla rat mor ran lor']];
const G={
  id:'pisoU',name:'¿A qué piso?',lanes:2,gestos:1,der:/^(Key[YUIOPHJKLNM]|Digit[67890]|Arrow\w+|Enter|Semicolon|Quote|BracketLeft|BracketRight|Comma|Period|Slash|Minus|Equal|Backslash)$/,songVol:.5,vozVol:.7,night:'20,9,36',floor:.86,
  bank:{song:'ordenes.mp3',data:{size:177050,m:Object.fromEntries(Object.entries(VOCES).map(([k,q])=>[k,[q[0],q[1],0]]))}},
  text:{scene:'Escena: el elevador de un hotel, con Tomasa, una pingüina que trabaja de botones, y huéspedes que cantan a qué piso van',intro:'Cada huésped canta su orden y tú respondes a tiempo: toca el botón, mantén y suelta la palanca, o desliza para cerrar la reja.',teclas:'Teclado: espacio es botón y palanca; una flecha o Enter cierra la reja. Esc pausa.',
    dark:'A oscuras',learn:'Aprende las órdenes',quit:'Bajarse aquí',other:'Elegir otra canción',guide:'Mostrar las órdenes en globos',
    learnp:'La primera la contesta Tomasa, la botones, para que la oigas. Después te toca. Con ratón, el clic derecho también cierra la reja.',learnend:'La respuesta siempre empieza en el mismo tiempo de la orden, así que basta con reconocer la voz.',
    ranks:['¡Botones de oro!','Empleado del mes','Nadie se quejó mucho','Ya hay fila en la recepción','Mejor por la escalera'],endless:n=>n===1?'1 movimiento':`${n} movimientos`,over:'Los huéspedes prefirieron la escalera.',count:(a,b)=>`Cumpliste ${a} de ${b} movimientos.`,help:'Cada voz pide siempre lo mismo. Practícalas una por una en Aprende las órdenes.',burnt:()=>''},
  levels:NIV.map(([id,name,note,sub,color,ink,niv,ge])=>({id,name,note,niv,sub,color,ink,song:id+'.mp3',data:{},voz:{song:id+'-voces.mp3',aviso:'Cargando las voces',data:{size:0}},gente:ge.split(' '),ciego:id==='cien'})).concat({id:'sinfin',name:'Sin escalas',note:'Siempre distinto, desde 108 bpm',niv:'',sub:'Sin fin',color:'#2ec4b6',ink:INK,song:'sinfin.mp3',data:ETERNO,voz:{song:'sinfin-voces.mp3',aviso:'Cargando las voces',data:{size:ETERNO.vsize}},gente:Object.keys(GENTE),endless:true}),
  lessons:[['Al uno, al dos','Toca tantas veces como el piso','1 2 1 2 1 2','fla',2],['Al tres, al cuatro','Los toques van al doble','3 3 4 4 3 4','fla',1],['Cierra','Desliza para cerrar la reja. Una flecha o Enter, si juegas con teclas','c c c c','rat',1],['Baja','Mantén un tiempo y suelta','b b b b b','mor',1],['Arriba','Mantén tres tiempos y suelta','A A A A','mor',1],['Al ático','Mantén dos tiempos, suelta y desliza','T T T T','ran',1],['Lo mismo','Repite la orden anterior de memoria','2 m b m c m 3 m','fla mor rat lor',2],['Encimadas','Contesta una mientras oyes la que sigue','2+3+2 b+1+b 3+b+2 b+2+c','fla mor rat',3]].map(([name,desc,map,ge,demo])=>({name,desc,map,demo,gente:ge.split(' ')})),
  cast:[{name:'Tomasa',desc:'La botones. Lleva once años en el puesto y nunca ha usado la escalera.',draw(g,t){g.scale(.82,.82);const q=t%3;pinguino(g,t,{tap:q<.17?1-q/.17:q>.5&&q<.67?1-(q-.5)/.17:0,reja:q>1.7&&q<2.1?Math.min(1,(q-1.7)/.06):0,mood:q>1&&q<1.6?1:0})}},
    {name:'Filomena',desc:'De vacaciones desde 1987. Siempre sabe a qué piso va.',draw(g,t){g.scale(.49,.49);g.translate(8,2);filomena(g,t,{v:Math.max(0,Math.sin(t*5))**2*(t%4<1.6)})}},
    {name:'Don Baltasar',desc:'Bajó por un café en 2019. Cambia de opinión a medio camino.',draw(g,t){g.scale(.6,.6);baltasar(g,t,{v:Math.max(0,Math.sin(t*4))**2*(t%5<1.6)})}},
    {name:'Señor Normal',desc:'Un huésped común y corriente. Uno solo. No haga preguntas.',draw(g,t){g.scale(.65,.65);g.translate(0,2);normal(g,t,{v:Math.max(0,Math.sin(t*11))*(t%3.4<1.2)})}},
    {name:'La Gran Croá',desc:'Soprano. Exige el ático, el piano y silencio.',draw(g,t){g.scale(.9,.9);g.translate(0,-4);croa(g,t,{v:Math.max(0,Math.sin(t*2.6))**.7*(t%4.8<2.4)})}},
    {name:'Bis',desc:'Vive en el elevador. Lo mismo digo.',draw(g,t){g.translate(0,-118);g.scale(.84,.84);bis(g,t,{v:Math.max(0,Math.sin(t*7))*(t%3<1.3)})}}],
  build,draw,shade:r=>r.secs.findLast(q=>q.t<=r.now)?.o?1:0,
  reset(){st.fx.length=0;st.until=0;st.tap=st.reja=st.atora=st.susto=-9e9;st.hold=null;st.temb=0;motor=null},
  onLibre(){st.hold=null;S.calla(ac())},
  onHit(a,q,why){const n=a[0],F=n.F,t=ac(),v=n.auto?.8:1;st.mood=1;st.until=now()+330;
    if(n.k==='b'){st.tap=now();S.din(t,n.m,v);st.meta+=.3}else if(n.k==='h'){st.hold=n;st.sube=n.sube;S.toma(t,n.sube,Math.max(.1,n.par.t-n.t))}else if(n.k==='u'){st.hold=null;S.suelta(t,n.m,v);st.temb=Math.max(st.temb,.3)}else{st.reja=now();S.reja(t,v);st.temb=Math.max(st.temb,.45)}
    if(why)di(why,20);else if(!n.auto&&F.N.every(m=>m.s===1)&&F.N.every(m=>m.q===2||m===n&&q===2)){const p=GENTE[F.h];st.fx.push({mon:1,x:p.x,y:-150,vx:(100-p.x)/.55,vy:-330,v:.56,m:.56});S.moneda(t+.03)}},
  onMiss(n,why){const t=ac();S.calla(t);S.bu(t);st.hold=null;st.mood=-1;st.until=now()+420;st.susto=now();st.temb=Math.max(st.temb,.6);if(n.lane)st.atora=now();if(n.up&&!why)why='¡suéltala!';if(n.up&&why==='muy pronto')why='¡no la sueltes!';if(why==='¡la otra!')why=n.lane?'¡era la reja!':'¡era el botón!';if(why)di(why,22,'#ffd0dc')},
  onStray(){S.clic(ac());st.tap=now()},onBurn(){},tick:mover,
  eyes(g,V,o){const s=VE.s||1,m=now()<st.until?st.mood:0,r=o.run,t=r?r.now:0,mal=now()-st.susto<420,hay=r?.L.gente;g.save();g.translate(VE.cx||V.W/2,V.floor);g.scale(s,s);const par=(x,y,a,b,p,v)=>{if(!mal&&(o.sec+p*.37)%3.9<.1){l(g,'#fff',3,()=>{g.moveTo(x-a,y);g.lineTo(x+a,y)});return}f(g,'#fff',()=>g.ellipse(x,y,a,b*(1+v*.2),0,0,7));f(g,INK,()=>g.ellipse(x+2,y,mal?a*.3:a*.52,mal?a*.3:b*.55,0,0,7))};
    if(!o.still)for(const [id,p] of Object.entries(GENTE)){if(hay&&!hay.includes(id))continue;const F=r?.O.findLast(q=>q.h===id&&t>=q.t&&t<q.syl.at(-1)),v=F?boca(F,t):0;for(const [x,y] of p.ojos)par(p.x+x*p.z,p.y+y*p.z,id==='rat'?4.5:8,id==='rat'?6:10,p.x+200,v)}
    const x=o.still?0:112,y=o.still?-150:-94;for(const e of[-1,1])if(m>0)l(g,'#fff',5,()=>g.arc(x+e*16,y+3,7,Math.PI+.2,-.2));else par(x+e*16,y,9.5,11.5,0,0);if(o.still)part(g);g.restore()},
  over(g,V,o){const r=o.run;if(!r||!['play','pause'].includes(o.mode))return;if(r.mas&&o.now<5.5)return;const t=o.now,z=Math.min(30,V.W*.066),q=r.secs.findLast(q=>q.t<=t);let txt=t<(r.O[0]?.t??0)-.05?(o.pit?'Solo escucha':r.L.lesson?'Primero, Tomasa':'¿A qué piso?'):r.L.lesson?(t<(r.O[r.L.demo||1]?.t??0)-.05?'Primero, Tomasa':t<r.O[r.L.demo||1].t+1.6?'¡Ahora tú!':''):q&&t-q.t<1.6?q.n:'';if(!txt)return;
    const y=Math.min(V.H-z*.9,V.floor+22*VE.s+(V.H-V.floor-22*VE.s)*.52);g.font=`400 ${z}px "Titan One","Trebuchet MS",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(txt,V.W/2,y);g.fillStyle=ORO;g.fillText(txt,V.W/2,y)}
};
/*hook*/
Core.pon(G,{S,st,VE,RES,QUIEN,SIL,TXT,now});
}
})();
(()=>{/* ================ g9 ================ */
{
/* Cada tramo: t inicio, b segundos por tiempo, n compases, k tónica, E estornudos [en qué tiempo empieza, quién, falsa alarma].
   La separación entre los dos respiros es la misma que hay entre el segundo respiro y el estornudo.
   El colibrí es tan rápido que con dos no alcanzaba el tiempo de reaccionar: él trina dos tiempos, acentuando cada medio. */
const DATA={"sala": {"size": 0, "voces": 0}, "gripa": {"size": 0, "voces": 0}, "aire": {"size": 0, "voces": 0}, "clima": {"size": 0, "voces": 0}, "polvo": {"size": 0, "voces": 0}, "polen": {"size": 0, "voces": 0}, "noche": {"size": 0, "voces": 0}}, BANCO={"m":{"Va0":[45.4882,0.507,55,0.03],"Vchu0":[46.0452,0.488,55,0.054],"Vf0":[46.5832,0.462,55,0.03],"Va1":[47.0952,0.507,60,0.03],"Vchu1":[47.6522,0.488,60,0.054],"Vf1":[48.1902,0.462,60,0.03],"Va2":[48.7022,0.507,65,0.03],"Vchu2":[49.2592,0.488,65,0.054],"Vf2":[49.7972,0.462,65,0.03],"Ea0":[50.3092,1.037,46,0.03],"Echu0":[51.3962,0.608,46,0.054],"Ef0":[52.0542,0.942,46,0.03],"Ea1":[53.0462,1.037,51,0.03],"Echu1":[54.1332,0.608,51,0.054],"Ef1":[54.7912,0.942,51,0.03],"Ea2":[55.7832,1.037,56,0.03],"Echu2":[56.8702,0.608,56,0.054],"Ef2":[57.5282,0.942,56,0.03],"Ca0":[58.5202,0.287,76,0.03],"Cchu0":[58.8572,0.347,76,0.054],"Cf0":[59.2542,0.427,76,0.03],"Ca1":[59.7312,0.287,81,0.03],"Cchu1":[60.0682,0.347,81,0.054],"Cf1":[60.4652,0.427,81,0.03],"Ca2":[60.9422,0.287,86,0.03],"Cchu2":[61.2792,0.347,86,0.054],"Cf2":[61.6762,0.427,86,0.03],"Pa0":[62.1532,0.242,65,0.0],"Pchu0":[62.4452,0.351,65,0.054],"Pf0":[62.8463,0.427,65,0.03],"Pa1":[63.3233,0.242,70,0.0],"Pchu1":[63.6153,0.351,70,0.054],"Pf1":[64.0163,0.427,70,0.03],"Pa2":[64.4933,0.242,75,0.0],"Pchu2":[64.7853,0.351,75,0.054],"Pf2":[65.1863,0.427,75,0.03],"pano":[65.6633,0.172,0,0.0],"salpica":[65.8853,0.512,0,0.0],"tsk":[66.4473,0.082,0,0.0],"pagina":[66.5793,0.412,0,0.0],"trompa":[67.0413,0.512,46,0.0]}};
const {osc,hiss,kit,calm}=Core, az=a=>a[Math.random()*a.length|0];
const G_={V:[1,[0]],E:[2,[0]],C:[.5,[0],4],P:[1,[0,.5]],S:[1.5,[0]]}, RES=w=>G_[w][2]||2, NOM={V:'Vaca',E:'Elefante',C:'Colibrí',P:'Pato',S:'Perezoso'};
const RAIZ={V:[55,60,65],E:[46,51,56],C:[76,81,86],P:[65,70,75],S:[58,63,68]}, DURA={V:.42,E:.95,C:.2,P:.22,S:.6}, LADO={V:.45,E:-.45,C:.3,P:.35,S:-.35};
const cerca=(L,m)=>{let b=0;L.forEach((q,i)=>{if(Math.abs(q-m)<Math.abs(L[b]-m))b=i});return b};
const S={
  /* cada animal respira con su voz. que: a respira, f se desinfla, chu estornuda */
  voz(t,w,que,m,v,d){Core.silaba(t,w+que+cerca(RAIZ[w],m),m,v,d,false,LADO[w])},
  trino(t,m,v,p){const q=Math.min(.075,p*.72),h=Core.hz(m+12);osc(t,h*.86,{to:h*1.16,sl:q*.7,d:q,g:.25*v,a:.004});osc(t,h*1.72,{to:h*2.32,sl:q*.7,d:q*.8,g:.07*v,a:.004})},
  trompa(t,m){Core.silaba(t,'trompa',m,.5,.4,false,-.45)},
  pano(t,v){Core.muestra(t,'pano',0,v)}, salpica(t){Core.muestra(t,'salpica',0,.75);Core.muestra(t+.17,'tsk',0,.5)}, eh(t){osc(t,300,{to:220,d:.12,g:.12,w:'triangle'})}, pagina(t){Core.muestra(t,'pagina',0,.16)}
};
const PENT=[[0,2,4,7,9],[0,3,5,7,10]];
/* tres alturas que suben por la escala; si es falsa alarma, la segunda baja */
function alturas(w,k,men){const N=[],c=RAIZ[w][1];for(let m=c-14;m<c+16;m++)if(PENT[men].includes(((m-k)%12+12)%12))N.push(m);const i=cerca(N,c-3)+(Math.random()<.4?1:0);if(RES(w)===4)return [[N[i-2],N[i-1],N[i],N[i+1]],0,N[i+3]];return [N[i],N[i+1],N[i+3],N[Math.max(0,i-2)]]}
/* pega un estornudo a la partida: t0 primer respiro */
function estornudo(r,t0,b,w,falsa,k,men,auto){
  const [g,M]=G_[w],R=RES(w),A=alturas(w,k,men),a3=A[2],T=t0+R*g*b,d=Math.min(DURA[w],(M[1]||g)*b*.88),F={N:[]},B={t:t0,w,falsa,g:R/2*g*b,paso:g*b,R,T,fin:T+(M.at(-1))*b,b,auto};r.B.push(B);
  const suena=(t,que,m,v,dd)=>r.ev.push({t:t-.1,justo:1,f:z=>S.voz(z+.1,w,que,m,v,dd)});
  /* el colibrí no respira: trina, ocho notitas que suben sin parar, con acento en cada medio tiempo. Solo la vaca se aguanta (el segundo respiro baja) */
  if(R===4)for(let i=0;i<8;i++)r.ev.push({t:t0+i*g*b/2-.1,justo:1,f:z=>S.trino(z+.1,A[0][i>>1]+(i%2?2:0),(i%2?.62:1)*(.8+i*.045),g*b/2)});
  else for(const o of M){const [a1,a2,,a4]=A;suena(t0+o*b,'a',a1,.62,d);suena(t0+(g+o)*b,falsa?'f':'a',falsa?a4:a2,falsa?.7:.78,falsa?.6:d)}
  if(falsa){r.notes.push({t:T,s:0,no:1,B,w,F});return}
  for(const o of M){const n={t:T+o*b,s:0,B,w,F,group:NOM[w]};if(auto)n.auto=true;F.N.push(n);r.notes.push(n);suena(n.t,'chu',a3,.8,Math.max(.22,d));if(w==='E')r.ev.push({t:n.t-.1,justo:1,f:z=>S.trompa(z+.1,a3-12)})}
}
/* ¿cabe otro estornudo? Dos golpes nunca caen juntos y dos respiros nunca se tapan. El colibrí siempre canta solo: nadie respira ni estornuda desde medio tiempo antes hasta medio tiempo después. Es la misma regla con la que se hicieron las canciones */
const golpes=(s,w)=>G_[w][1].map(o=>s+RES(w)*G_[w][0]+o), respiros=(s,w)=>[...Array(RES(w)).keys()].flatMap(i=>G_[w][1].map(o=>s+i*G_[w][0]+o));
function cabe(E,s,w,fin,sep,max){const h=golpes(s,w);if(h.at(-1)>fin)return false;for(const [s2,w2] of E){const h2=golpes(s2,w2);if(h.some(a=>h2.some(b=>Math.abs(a-b)<sep-1e-6))||respiros(s,w).some(a=>respiros(s2,w2).some(b=>Math.abs(a-b)<.5-1e-6)))return false;if(w===w2&&!(s>=h2.at(-1)+(w==='P'?.5:0)||s2>=h.at(-1)+(w==='P'?.5:0))||(w==='C'||w2==='C')&&!(s>=h2.at(-1)+.5||s2>=h.at(-1)+.5))return false}
  for(let q=0;q<=fin;q+=.5){let n=0;for(const [a,b] of[...E,[s,w]])if(a<=q&&q<golpes(a,b)[0])n++;if(n>max)return false}return true}
function llena(quien,fin,n,sep,max,falsas){const E=[];let k=0;for(let i=0;i<3000&&k<n;i++){const w=az(quien),s=Math.floor(Math.random()*fin*2)/2;if('VEP'.includes(w)&&s%1)continue;if(cabe(E,s,w,fin,sep,max)){const f=w==='V'&&Math.random()<falsas?1:0;E.push([s,w,f]);k+=f?0:G_[w][1].length}}return E.sort((a,b)=>a[0]-b[0])}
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
  r.mas=()=>{const [p,k]=j<T.length?[j,0]:Core.otra(r,VEL,118,160,3,1.25),s=T[p],rit=2**(k/12),b=s.b/rit,h=Core.hondo(r),[q,den,sep,max,fa]=j<NIV.length?NIV[j]:['VESCP',Math.min(5.6,4.4+j*.06)+Math.min(3.4,h*.7),.5,j>16&&Math.random()<.4+h*.1?3:2,j>8?Math.min(.3+Math.min(.2,h*.04),.1+(j-8)*.03):0];r.ult=p;
    r.ev.push({t,justo:1,f:w=>Core.corte(w,L.buf,L.lead+s.t,4*s.n*s.b,rit)});for(const [a,w,f] of llena(q,31,den*4,sep,max,fa))estornudo(r,t+a*b,b,w,f,((s.k+k)%12+12)%12,L.data.men);j++;t+=4*s.n*b;r.len=t};
  return r;
}

/* ---------- dibujo ---------- */
const st={fx:[],mood:0,until:0,br:null,harta:0,moja:-9e9,hoja:-9e9,tapa:{}};
const now=()=>performance.now();
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const INK='#231527',PAP='#fff6e3',ROJ='#d8413f';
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
  t_(g,'#8f86b5',6,()=>{g.moveTo(-74,10);g.bezierCurveTo(-82,-50,-52,-78,-6,-78);g.bezierCurveTo(34,-78,56,-40,54,10)});t_(g,'#4b7bd0',4.5,()=>{g.moveTo(-8,-46);g.lineTo(-30,-60);g.lineTo(-30,-32);g.closePath();g.moveTo(-8,-46);g.lineTo(14,-60);g.lineTo(14,-32);g.closePath()});E(g,'#4b7bd0',-8,-46,6,7,0,4);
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
  for(const B of r.B){if(B.t>t)break;if(B.v>=2||t-B.t>4)continue;const [x,y]=NAR[B.w];if(!B.v&&t>=B.t){B.v=1;if(Core.set.guide&&!r.L.ciego)letra(B.w==='P'?'cuac-cuac…':B.R>2?'prrrr…':'a…',x,y,17)}if(B.v===1&&t>=B.t+B.g){B.v=2;if(Core.set.guide&&!r.L.ciego)letra(B.falsa?'ah…':B.w==='P'?'¡cuac-cuac…!':B.R>2?'¡prrrí…!':'¡aa…!',x,y,B.falsa?17:24,B.falsa?70:-60)}}}
const letra=(txt,x,y,z,vy=-46)=>st.fx.push({txt,x:x+(x<0?(y<-200?-52:16):(y<-200?62:-16)),y:y-26,z,c:PAP,v:.6,m:.6,vy});
/* en qué anda cada quien: r cuánto aire trae, e estornudo, z alivio */
function anda(r,w,t){const B=r.B.findLast(q=>q.w===w&&q.t<=t);if(!B)return {};if(B.R>2&&t<B.T&&!(B.falsa&&t>=B.t+B.g)){const i=Math.floor((t-B.t)/B.paso),u=Math.min(1,(t-B.t-i*B.paso)/.07);return {r:Math.min(1,.25*(i+u))}}if(t<B.t+B.g)return {r:.45*Math.min(1,(t-B.t)/.12)};if(B.falsa){const u=t-B.t-B.g;return {r:Math.max(0,.45-u*1.6),z:u<.7?1:0}}if(t<B.T)return {r:.45+.55*Math.min(1,(t-B.t-B.g)/.14)};const u=t<B.fin-.02?t-B.T:t-B.fin;return {e:Math.max(0,1-u/.26),r:t<B.fin-.02?Math.max(0,.6-u*2):0}}
function draw(g,V,o){
  const {W,H}=V,r=o.run,t=r?r.now:0,sec=o.sec,N=r?r.L:G.levels[o.look]||G.levels[0],C=LUZ[N.id]||LUZ.prac;mover(o);
  const s=VE.s=Math.max(.3,Math.min(1.5,W/468,(V.floor-V.top)/372)),cx=VE.cx=W/2,hw=W/2/s+4,alto=V.floor/s;
  g.fillStyle=C[0];g.fillRect(0,0,W,H);g.save();g.translate(cx,V.floor);g.scale(s,s);
  f(g,C[1],()=>{for(let x=-Math.ceil(hw/44)*44;x<hw;x+=44)g.rect(x,-alto,22,alto)});
  // libreros
  for(const e of[-1,1])for(let q=0;q<Math.ceil((hw-96)/104);q++){const x=e*(152+q*104);t_(g,'#7a432a',5,()=>g.rect(x-50,-alto+(r?0:V.top/s-6),100,alto));for(let k=0;k<16;k++){const y=-70-k*66;if(y<-alto+(r?0:V.top/s)-10)break;f(g,'#4f2a1c',()=>g.rect(x-43,y-54,86,54));let b=x-41;for(let i=0;b<x+36;i++){const h=Math.abs(Math.sin(k*17.3+i*7.7+q*3.1+e)*4375)%1,an=8+h*8,al=32+((h*37)%1)*17;if(h>.12)f(g,['#d8413f','#e9b84a','#3f8f8a','#5a6fb8','#e58f7f','#8a9b4a','#c9b8a0'][(h*97|0)%7],()=>g.rect(b,y-al,Math.min(an,x+41-b)-1.5,al));if(h>.5)f(g,'#fff6e388',()=>g.rect(b+1.5,y-al+8,Math.min(an,x+41-b)-4.5,3));b+=an}t_(g,'#a3623a',4,()=>g.rect(x-50,y,100,8))}}
  // letrero y lámparas
  const van=r?r.van:N.van||'VECPS';
  if(alto>(r?330:300)+ (r?0:V.top/s)){const y=-316;l(g,INK,3.5,()=>{g.moveTo(-34,y-30);g.lineTo(-34,-alto);g.moveTo(34,y-30);g.lineTo(34,-alto)});t_(g,PAP,5,()=>g.roundRect(-58,y-32,116,36,5));g.fillStyle=ROJ;g.textAlign='center';g.textBaseline='middle';g.font='400 21px Caprasimo,Georgia,serif';g.fillText('SILENCIO',0,y-13)}
  g.globalAlpha=.16;f(g,'#ffe9a8',()=>{g.moveTo(-26,-250);g.lineTo(26,-250);g.lineTo(150,-40);g.lineTo(-150,-40)});g.globalAlpha=1;
  if(van.includes('S')){t_(g,'#c98a4b',4.5,()=>g.roundRect(-150,-361,128,9,4))}
  const m=now()<st.until?st.mood:0,moj=Math.max(0,1-(now()-st.moja)/1500),B=r?r.B.findLast(q=>q.t+q.g<=t&&t<q.T+.12&&!q.falsa):null,ore=B?Math.sign(NAR[B.w][0])*(Math.abs(NAR[B.w][0])>70?1:.6):0;
  st.ore=(st.ore||0)+(ore-(st.ore||0))*Math.min(1,o.dt*14);
  const pinta=w=>{const [fn,x,y]=QUI[w];g.save();g.translate(x,y);const a=r?anda(r,w,t):demo(w,sec);if(w==='P')g.scale(1.12,1.12);if(w==='C')g.scale(1.15,1.15);fn(g,sec,a);if(r&&r.L.ciego)periodico(g,w,a);g.restore()};
  for(const w of'ESV')if(van.includes(w))pinta(w);
  g.save();g.translate(0,-50);duna(g,sec,{mood:m,oreja:st.ore,harta:st.harta,moja:moj,lee:calm?0:Math.sin(sec*.8)});g.restore();
  // mesa
  t_(g,'#b8713f',5.5,()=>g.rect(-hw-10,-58,hw*2+20,22));f(g,'#d08a50',()=>g.rect(-hw-10,-54,hw*2+20,6));t_(g,'#8f5230',5,()=>g.rect(-hw-10,-36,hw*2+20,H));f(g,'#7d4527',()=>{for(let x=-Math.ceil(hw/120)*120;x<hw;x+=120)g.rect(x+8,-22,104,H)});l(g,INK,3,()=>{for(let x=-Math.ceil(hw/120)*120;x<hw;x+=120)g.rect(x+8,-22,104,H)});
  // taza, libros apilados
  g.save();g.translate(-96,-46);for(const [y,c,a] of[[0,'#3f8f8a',0],[-12,'#e9b84a',4],[-24,'#d8413f',-3]])t_(g,c,4,()=>g.roundRect(-26+a,y-10,52,11,2));t_(g,PAP,4,()=>{g.moveTo(-13,-50);g.lineTo(13,-50);g.lineTo(10,-35);g.lineTo(-10,-35);g.closePath()});l(g,INK,3.5,()=>g.arc(15,-43,5,-1.3,1.4));if(!calm)l(g,'#ffffff88',3,()=>{for(const x of[-4,5]){g.moveTo(x,-56);g.quadraticCurveTo(x+5*Math.sin(sec*2+x),-63,x,-71)}});g.restore();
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
const NIV=[['sala','Sala de lectura','Una vaca y un elefante, por turnos','Fácil','sin sorpresas','#f0b23e','VE'],['gripa','Temporada de gripe','El colibrí trina y el pato va doble','Media','de a uno','#7cc4a4','VECP'],['aire','Corriente de aire','Se despierta el perezoso, pero van de a uno','Difícil','de a uno','#8fc7e8','VECPS'],['clima','Cambio de clima','Uno empieza antes de que acabe el otro','Difícil','de a dos','#f08fb0','VECPS'],['polen','Alergia al polen','A veces la vaca se aguanta','Muy difícil','vaca con pena','#e98a4a','VECPS'],['polvo','Polvo de archivo','Encimados, seguidos, y la vaca también se aguanta','Imposible','de a dos','#a99be0','VECPS'],['noche','Abierto toda la noche','Llega quien quiere, cuando quiere','','Sin fin','#7db4f0','VECPS']]
  .map(([id,name,note,niv,sub,color,van])=>({id,name,note,niv,sub,color,van,ink:INK,song:id+'.mp3',data:DATA[id],endless:id==='noche'}));
const LEC=[['La vaca','Respira, respira y estornuda. Los tres van igual de separados',{demo:'V0 V4',nd:8,tu:'V0 V4 V8 V10 V12',nt:16,van:'V'}],['El elefante','Lo mismo, pero se toma su tiempo',{demo:'E0',nd:8,tu:'E0 E8 E12',nt:18,van:'E',b:.5}],['El colibrí','No respira: trina. Sube, sube, sube, y ahí cae',{demo:'C0 C4',nd:8,tu:'C0 C4 C8 C11 C14',nt:18,van:'C',b:.54}],['El pato','Cuac-cuac, cuac-cuac: avisa doble, así que estornuda doble',{demo:'P0 P4',nd:8,tu:'P0 P4 P8 P12',nt:16,van:'P'}],['El perezoso','Ni rápido ni lento: cae donde le da la gana, pero parejo',{demo:'S0 S4',nd:8,tu:'S0 S4 S8 S12',nt:16,van:'S'}],['La vaca se aguanta','Si su segundo respiro baja en vez de subir, ya se le pasó. No toques. Solo ella puede',{demo:'V0 v4',nd:8,tu:'v0 V4 V8 v12 E16 v20',nt:26,van:'VE'}]];
const G={
  id:'saludU',name:'¡Salud!',night:'20,10,22',floor:.86,songVol:.4,avisoArriba:1,
  bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: en una biblioteca, una zorrita del desierto de orejas enormes lee sentada a la mesa, rodeada de animales resfriados que están a punto de estornudar',intro:'Todos están resfriados y Duna solo quiere leer. Oye los respiros: el estornudo cae a la misma distancia. Toca justo ahí para taparlo con el pañuelo.',
    dark:'Se fue la luz',learn:'Práctica',quit:'Salir de la biblioteca',other:'Elegir otra canción',guide:'Mostrar las letras de los respiros',
    learnp:'Primero lo hace Duna sola y después te toca. No hay que aprenderse nada: la separación entre los respiros te dice cuándo cae el estornudo.',learnend:'Un truco: cuenta "uno, dos" con los respiros y toca en el "tres". El colibrí es un solo trino: toca donde termina de subir.',
    ranks:['Ni una gota','Leyó casi todo el capítulo','Libro húmedo','Se corrió toda la tinta','Hay que secar la biblioteca'],count:(a,b)=>`Tapaste ${a} de ${b} estornudos.`,help:'En Práctica puedes conocer a cada quien por separado.',burnt:n=>n===1?'Le tapaste la nariz a la vaca y ni iba a estornudar.':`Le tapaste la nariz a la vaca ${n} veces y ni iba a estornudar.`,endless:n=>n===1?'1 estornudo':`${n} estornudos`,over:'Duna cerró el libro y se fue.'},
  levels:NIV,lessons:LEC.map(([name,desc,o])=>({name,desc,id:'prac',...o})),
  cast:[{name:'Duna',desc:'Zorrita del desierto. Va en la página 340 y no piensa voltear. Oye un respiro a tres pasillos.',draw(g,t){g.translate(-4,14);g.scale(.76,.76);const q=t%7;duna(g,t,{mood:q>5?-1:q>3.4?1:0,harta:q>5?2:0,moja:q>5?1-(q-5)/2:0,lee:Math.sin(t),oreja:Math.sin(t*.9)});libro(g,t,'SHHH')}},
    {name:'Vaca',desc:'Estornuda como vive: en compás.',draw(g,t){g.translate(4,16);g.scale(.86,.86);vaca(g,t,demo('V',t*1.6))}},{name:'Elefante',desc:'Avisa con tiempo. Con muchísimo tiempo.',draw(g,t){g.translate(0,16);g.scale(.8,.8);elefante(g,t,demo('E',t))}},
    {name:'Colibrí',desc:'No respira para estornudar. Agarra vuelo.',draw(g,t){g.translate(8,-52);g.scale(1.75,1.75);colibri(g,t,demo('C',t*2))}},{name:'Pato',desc:'Todo lo dice dos veces, dos veces.',draw(g,t){g.translate(4,-4);g.scale(1.5,1.5);pato(g,t,demo('P',t*1.6))}},{name:'Perezoso',desc:'Lleva desde el martes con este estornudo.',draw(g,t){g.translate(4,-128);g.scale(.8,.8);perezoso(g,t,demo('S',t))}}],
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
/*hook*/
Core.pon(G,{S,st,VE,estornudo,vacio,now});
}
})();
(()=>{/* ================ g10 ================ */
{
/* Una canción es una lista de gritos: [en qué tiempo arranca, cuál]. Cada grito pide algo distinto y se reconoce desde la primera palabra.
   Cada quien tiene su sílaba: nadie alza las aletas callado. Lo que pregona Pita solo (¡listos!, ¡vamos!, ¡tira…!) no mueve a nadie. Las tarjetas con dibujo salen nada más en los gritos con esp.
   T: en qué tiempo cae cada sílaba. R: lo mismo a la carrera. tu: las sílabas de Copito. n: su nota. sol: cuándo se suelta. Con f va a la carrera: dos silbatazos en el tiempo de antes y todo pasa al doble. Solo los gritos de un toque. */
const DATA={"primer": {"size": 0, "voces": 0}, "porra": {"size": 0, "voces": 0}, "extra": {"size": 0, "voces": 0}, "penales": {"size": 0, "voces": 0}, "nevada": {"size": 0, "voces": 0}, "casa": {"size": 0, "voces": 0}}, BANCO={"m":{"qi":[67.6033,0.174,67,0.0],"qd":[67.8273,0.214,0,0.0],"qb":[68.0913,0.314,0,0.0],"qn":[68.4553,0.564,91,0.0],"qt1":[69.0693,0.214,0,0.0],"Yvie0":[69.3333,0.532,63,0.0887],"Yvie1":[69.9153,0.532,70,0.0887],"Yya0":[70.4973,0.592,63,0.1467],"Yya1":[71.1393,0.592,70,0.1467],"Ybum0":[71.7813,0.557,63,0.1113],"Ybum1":[72.3883,0.557,70,0.1113],"Ycha0":[72.9954,0.602,63,0.1599],"Ycha1":[73.6474,0.602,70,0.1599],"Yyo0":[74.2994,0.557,63,0.1129],"Yyo1":[74.9064,0.557,70,0.1129],"Ygo0":[75.5134,3.367,63,0.16],"Ygo1":[78.9304,3.367,70,0.16],"Ytu0":[82.3474,0.572,63,0.1273],"Ytu1":[82.9694,0.572,70,0.1273],"Li":[83.5914,2.517,0,0.0405],"Ld":[86.1584,1.962,0,0.0879],"Lb":[88.1704,2.367,0,0.0411],"Lq":[90.5874,1.996,0,0.1188],"Ls":[92.6334,2.425,0,0.0986],"Lg":[95.1084,2.607,0,0.1002],"carton":[97.7654,0.144,0,0.0]}}, PIC={"pez":["#7fd3ea",{"o":"#ff8a3c","r":"#e2543a","w":"#ffffff","k":"#1c1440","b":"#dff6ff"},["...............","......ooo......","....ooooooo..o.","...ooooooooooo.","..owwoooroooo..","..owkoorooooo..","..ooooooroooo..","..rroooorooooo.","...ooooooooo.oo",".....ooooo.....","...b...........","..............."],["...............","..b...ooo......","b...ooooooo...o","...oooooooooooo","..owwoooroooo..","..okwoorooooo..","..kkoooorooo...","..kkooorooooo..","...oooooooo.ooo",".....ooooo....o","...............","..............."]],"cor":["#fff1d6",{"r":"#ff4f6d","p":"#ffb3bf","k":"#1c1440"},["...............","...rrr...rrr...","..rpprr.rrrrr..",".rpprrrrrrrrrr.",".rprrrrrrrrrrr.",".rrrrrrrrrrrrr.","..rrrrrrrrrrr..","...rrrrrrrrr...","....rrrrrrr....",".....rrrrr.....","......rrr......",".......r......."],["..rrr.....rrr..",".rpprr...rrrrr.","rpprrrr.rrrrrrr","rprrrrrrrrrrrrr","rrrkkrrrrrkkrrr","rrrkkrrrrrkkrrr",".rrrrrrrrrrrrr.","..rrkrrrrrkrr..","...rrkkkkkrr...","....rrrrrrr....",".....rrrrr.....","......rrr......"]],"cara":["#8f7bf0",{"y":"#ffd84a","k":"#1c1440","r":"#ff5b6e","w":"#ffffff"},["...............",".....yyyyy.....","...yyyyyyyyy...","..yyyyyyyyyyy..","..yykkyyykkyy..",".yyykkyyykkyyy.",".yyyyyyyyyyyyy.",".yykyyyyyyykyy.","..yykyyyyykyy..","..yyykkkkkyyy..","....yyyyyyy....","..............."],["...............",".....yyyyy.....","...yyyyyyyyy...","..yyyyyyyyyyy..","..yykkyyyyyyy..",".yyykkyykkkkyy.",".yyyyyyyyyyyyy.",".yykkkkkkkkkyy.","..yykwwwwwkyy..","..yyykrrrkyyy..","....yykkkyy....","..............."]],"balon":["#9fe07a",{"w":"#ffffff","k":"#1c1440","g":"#d5d0ea"},["...............",".....wwwww.....","...wwwkkkwww...","..wwwwkkkwwww..","..wwwwwkwwwww..",".kkwwwwwwwwwkk.",".kkkwwwwwwwkkk.",".wkwwwkkkwwwkw.","..wwwkkkkkwww..","..gwwwkkkwwwg..","...ggwwwwwgg...",".....ggggg....."],["......www......","....wwwwwww....","...kwwwwwwwk...","..kkkwwwwwkkk..","..kkwwwkwwwkk..","..wwwwkkkwwww..","..wwwkkkkkwww..","..wwwwkkkwwww..","..gkwwwwwwwkg..","...kkwwwwwkk...","....ggggggg....","..............."]],"pulpo":["#ffd9ec",{"m":"#b04be0","l":"#d58bf5","w":"#ffffff","k":"#1c1440"},["...............",".....mmmmm.....","....mlmmmmm....","...mmmmmmmmm...","...mwwmmmwwm...","...mkwmmmkwm...","...mmmmkmmmm...","....mmmmmmm....","..mmmmmmmmmmm..",".mm.mm.m.mm.mm.",".m..m..m..m..m.",".mm..m...m..mm."],["mm...........mm",".m...mmmmm...m.",".mm.mlmmmmm.mm.","..mmmmmmmmmmm..","...mwwmmmwwm...","...mwkmmmwkm...","...mmmkkkmmm...","....mmkkkmm....","...mmmmmmmmm...","..mm.mm.mm.mm..","..m..m...m..m..",".mm..mm.mm..mm."]],"polo":["#6fd6c4",{"c":"#ff7fae","v":"#ffe08a","d":"#d99a4e","k":"#1c1440","w":"#ffffff"},["...............","......ccc......","....ccccccc....","...cwwcccccc...","...cwccccccc...","...ccccccccc...","....vvvvvvv....","....dkdkdkd....",".....dkdkd.....",".....ddkdd.....","......dkd......",".......d......."],["......ccc......","....ccccccc....","...cwwcccccc...","...cwccccccc...",".....ccccccc...","......cccccc...","....v..vvvv....","....dkdkdkd....",".....dkdkd.....",".....ddkdd.....","......dkd......",".......d......."]],"flor":["#3a2f8f",{"p":"#ff8fc7","m":"#ff5fa8","y":"#ffd84a","k":"#1c1440","g":"#7fd36a"},["...............","....pp...pp....","...pppp.pppp...","...pppyyyppp...","....pyyyyyp....","..ppyykykyypp..","..ppyyyyyyypp..","....pyyyyyp....","...pppyyyppp...","...pppgggppp...","....pp.g.pp....","...gg..g..gg..."],[".....ppppp.....","...p.ppppp.p...","..ppp.ppp.ppp..",".ppppyyyyypppp.",".pppyyyyyyyppp.","..pyykyyykyyp..","...yyyyyyyyy...","..pyykkkkkyyp..",".pppyykkkyyppp.","..pppyyyyyppp..","...p..ggg..p...",".....g.g......."]]};
const {osc,hiss,kit,calm}=Core;
/* seis columnas por seis filas. Tú: tercera columna desde la izquierda, segunda fila desde arriba */
const COL=6, FIL=6, TU=[2,1], YO=TU[1]*COL+TU[0], SITIOS=COL*FIL;
const OLA={
  i:{s:['¡Lis','tos! ','¡A','hí ','VIE','ne ','la o','la!'],T:[0,.5,1,1.5,2,2.5,3,3.5],R:[0,.25,.5,.75,1,1.25,1.5,1.75],tu:[4],n:[5],y:['vie'],g:'¡Ahí viene!',pita:2},
  d:{s:['¡Des','de a','cá ','VIE','ne ','ya!'],r0:'¡Y des',T:[0,.5,1,1.5,2,2.5],R:[.25,.5,.75,1,1.25,1.5],tu:[3],n:[5],y:['vie'],g:'¡Desde acá!',pita:0},
  b:{s:['¡U','no! ','¡Dos! ','¡Tres! ','¡YA!'],T:[0,.5,1,2,3],R:[0,.25,.5,1,1.5],tu:[4],n:[5],y:['ya'],g:'Uno, dos, tres',pita:0},
  q:{s:['¿Quién ','ga','nó? ','¡YO, ','YO!'],T:[0,.5,1,2,2.5],R:[0,.25,.5,1,1.5],tu:[3,4],n:[3,5],y:['yo','yo'],g:'¿Quién ganó?',pita:0},
  s:{s:['¡Va','mos, ','va','mos! ','¡BUM, ','BUM, ','CHA!'],T:[0,.5,1,1.5,2,2.5,3],tu:[4,5,6],n:[0,0,5],y:['bum','bum','cha'],g:'Bum, bum, cha',pita:4},
  g:{s:['¡Ti','ra, ','ti','ra… ','¡GOOOOOL!'],T:[0,.5,1,1.5,2],tu:[4],n:[3],y:['go'],g:'¡Goool!',pita:4,sol:4}};
/* en qué sílaba alza las aletas cada asiento */
const toca_=(c,i)=>{const x=i%COL,y=i/COL|0;return c==='i'?2+x:c==='d'?COL-1-x:c==='b'?[4,4,3,2,1,0][y]:c==='q'?(x>2?COL-1-x:3):c==='s'?6:4};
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
  /* a la carrera: Pita da dos silbatazos en el tiempo de antes. Nada más en el juego suena a silbato */
  silba(t,b){const A=Core.ac;for(const e of[0,.5]){const z=t+e*b,d=Math.min(.2,b*.36);for(const [f0,q] of[[2350,.17],[2790,.075]]){const o=A.createOscillator(),m=A.createOscillator(),k=A.createGain(),a=A.createGain();o.type='triangle';o.frequency.value=f0;m.type='square';m.frequency.value=34;k.gain.value=130;m.connect(k).connect(o.frequency);
    a.gain.setValueAtTime(0,z);a.gain.linearRampToValueAtTime(q,z+.012);a.gain.setValueAtTime(q,z+d-.02);a.gain.linearRampToValueAtTime(0,z+d);o.connect(a).connect(Core.bus);o.start(z);m.start(z);o.stop(z+d+.01);m.stop(z+d+.01)}hiss(z,d,.09,'bandpass',2600,1.5)}},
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
const lee=w=>{const m=/^([idbqsg])(f?)([\d.]*)$/.exec(w);return {w:m[1]+m[2],c:m[1],f:!!m[2],L:+m[3]||0,av:m[2]?2:{i:4,d:3,b:4,q:3,s:4,g:5}[m[1]],ult:OLA[m[1]].sol||(m[2]?OLA[m[1]].R:OLA[m[1]].T)[OLA[m[1]].tu.at(-1)],toques:OLA[m[1]].tu.length+(m[1]==='g'?1:0)}};
const NOMP=Object.keys(PIC);
/* pone un grito que arranca en t. F: de dónde sale; v: [inicio, duración, lo que suena antes de la primera vocal] */
function ola(r,w,t,b,K,me,F,v,o={}){
  const q=lee(w),O=OLA[q.c],X=q.f?O.R:O.T,TT=X.map(x=>t+x*b),k=r.np=(r.np??-1)+1,sol=O.sol?t+O.sol*b:0,B={t,c:q.c,f:q.f,b,O,TT,hit:TT[O.tu[0]],ult:sol||TT[O.tu.at(-1)],sol,fin:sol||TT.at(-1),ent:t,N:[],pic:NOMP[k%NOMP.length],v:(k/NOMP.length|0)%2,auto:!!o.auto,K};B.t2=B.fin+1;
  const pre=v[2]/(o.rit||1);r.ev.push({t:t-pre,justo:1,f:z=>S.grita(z,F,v,q.c,q.c==='d'&&q.f?[0,.5,.75,1,1.25,1.5]:X,b,o.rit)},{t,justo:1,f:z=>S.entra(z,q.c,K)});
  if(q.f)r.ev.push({t:t-b,justo:1,f:z=>S.silba(z,b)});
  if(q.c==='s')for(const x of[4,5])r.ev.push({t:TT[x],justo:1,f:z=>S.pisa(z,.4)});
  if(sol)r.ev.push({t:B.hit+.04,f:z=>S.grito(z,.07,sol-B.hit)});
  O.tu.forEach((x,j)=>{const T=TT[x],sig=O.tu[j+1],n={t:T,s:0,c:q.c,j,y:O.y[j],m:nota(K,O.n[j],me),K,me,dur:Math.min(.32,sig?(TT[sig]-T)*.92:.32,TT[x+1]&&!q.f?(TT[x+1]-T)*1.05:.32),F:B,B,group:O.g};if(o.auto)n.auto=true;B.N.push(n);r.notes.push(n);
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
const POOL=[['i d',8],['i d b',9],['i d b q',10],['i d q s s',12],['i d b q s g g',13],['i d q s g if df if',13],['i d b q s g if df bf',14],['i d q q s s g if df bf if',16]];
/* llena n tiempos con más o menos esos toques. Un grito nunca pisa a otro */
function reparte(pool,meta,n=32){let mejor=null;const P=pool.split(' ').map(lee);for(let z=0;z<160;z++){const E=[];let t=0,k=0,libre=0;for(;;){const C=P.filter(q=>t+q.av<=n&&(!q.f||t>=libre+1.5)&&!(E.length>1&&E.at(-1).w===q.w&&E.at(-2).w===q.w));if(!C.length){if(t+2.5>31)break;t+=.5;continue}const q=C[Math.random()*C.length|0];E.push({...q,t});k+=q.toques;libre=t+q.ult;t+=q.av+(Math.random()<(meta<14?.45:meta<19?.2:.08)?1:0);if(q.av===3&&t%2&&meta<18&&Math.random()<.5)t++}const d=Math.abs(k-meta)+new Set(pool.split(' ')).size*.3-new Set(E.map(e=>e.w)).size*.3;if(!mejor||d<mejor[0])mejor=[d,E]}return mejor[1]}
function sinFin(L,r){
  const T=L.data.secs,V=T.map(s=>60/s.b);let q=0,t=.2;r.poda=['B'];const b0=T[0].b;for(let i=0;i<4;i++)r.ev.push({t:t+i*b0,f:i%2?kit.snare:kit.kick});t+=4*b0;
  r.mas=()=>{const [p,k]=q<T.length?[q,0]:Core.otra(r,V,96,126,3,1.28),s=T[p],rit=2**(k/12),b=s.b/rit,[quien,meta]=q<8?POOL[q]:['i d b q q s s g if df bf if df',Math.min(21,16+(q-8)*.5)+Math.min(8,Core.hondo(r)*1.6)];r.ult=p;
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
  else if(n==='p'){g.save();g.translate(-44,-54);t_(g,'#ff5b6e',4,()=>{g.arc(-6,3,10,0,7)});t_(g,'#ff5b6e',4,()=>g.roundRect(-8,-9,20,9,2));E(g,INK,-6,3,3.4,3.4,0,0);if(p>.15)l(g,NAR,5,()=>{for(const q of[-.7,0,.7]){g.moveTo(-22-Math.cos(q)*2,3+Math.sin(q)*17);g.lineTo(-30-p*9,3+Math.sin(q)*(26+p*6))}});g.restore()}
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
    if(B.c==='s')for(const x of[4,5]){const d=t-X[x];if(d>=0&&d<.26){o.ago=calm?.4:1-d/.26;if(d<.2)o.b=1}}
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
const CIE={primer:['#a9dcff','#e8f7ff','#7a5fd0','#b9e07a'],porra:['#ff9a6b','#ffe0a8','#8257c9','#a6d36a'],extra:['#7a5bd6','#ffb3c7','#5a45b8','#8cc96a'],penales:['#241a5e','#5a45b8','#4b3aa5','#6fb86a'],nevada:['#9db4d8','#e6eef9','#6a7bc0','#eef4ff'],casa:['#120d38','#43318f','#4b3aa5','#5faa6e'],prac:['#a9dcff','#e8f7ff','#7a5fd0','#b9e07a']};
function mover(o){const d=o.dt;for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;q.x+=(q.vx||0)*d;q.y+=(q.vy||0)*d;if(q.gv)q.vy+=q.gv*d;if(q.v<=0)st.fx.splice(i,1)}
  const r=o.run;if(r&&!calm){const B=r.B.findLast(q=>q.c==='g'&&q.hit<=o.now);if(B&&B!==st.fiesta&&o.now-B.hit<.3){st.fiesta=B;for(let k=0;k<22;k++)st.fx.push({x:(Math.random()-.5)*440,y:-375-Math.random()*40,vx:(Math.random()-.5)*60,vy:60+Math.random()*90,gv:60,r:3+Math.random()*2.4,c:[LIM,NAR,'#ff5b6e','#5fc9e8',PAP][k%5],v:1.5,m:1.5,conf:1})}}}
/* en el menú la porra ensaya sola */
const MENU=(()=>{let r=null;return sec=>{if(!r){r=vacio();let t=0;for(const x of'i5 q4 d4 b5 s6 g6 if3 df3'.split(' ')){const q=lee(x);ola(r,q.w,t,.62,60,0,{},[0,0,0]);t+=q.L*.62}r.dur=t}return [r,sec%r.dur]}})();
function draw(g,V,o){
  const {W,H}=V,r=o.run,sec=o.sec,N=r?r.L:G.levels[o.look]||G.levels[0],C=CIE[N.id]||CIE.prac,noche=['penales','casa'].includes(N.id);mover(o);
  const s=VE.s=Math.max(.2,Math.min(1.7,W/444,(V.floor-V.top)/(r?427:391))),cx=VE.cx=W/2,hw=W/2/s+4,alto=V.floor/s;
  const sk=g.createLinearGradient(0,0,0,V.floor);sk.addColorStop(0,C[0]);sk.addColorStop(1,C[1]);g.fillStyle=sk;g.fillRect(0,0,W,H);g.save();g.translate(cx,V.floor);g.scale(s,s);
  if(noche)for(let q=0;q<40;q++){const a=Math.abs(Math.sin(q*91.7)*43758)%1,b=Math.abs(Math.sin(q*37.3)*9631)%1;E(g,`rgba(255,250,240,${.3+.5*Math.abs(Math.sin(sec*1.1+q))})`,-hw+a*hw*2,-355-b*Math.max(40,alto-355),1.3+a*1.4,1.3+a*1.4,0,0)}
  else if(r)for(let q=0;q<4;q++){const x=((q*233+sec*(5+q%3*3))%(hw*2+260))-hw-130,y=-407-q%2*52;g.globalAlpha=.7;f(g,'#fff',()=>{g.ellipse(x,y,38,11,0,0,7);g.ellipse(x+15,y-9,19,13,0,0,7);g.ellipse(x-13,y-6,14,10,0,0,7)});g.globalAlpha=1}
  // torres de luz
  if(r)for(const e of[-1,1])for(const X of[262,520]){const x=e*X;if(X-8>hw)continue;l(g,INK,13,()=>{g.moveTo(x,0);g.lineTo(x,-381)});l(g,'#8d86b8',5,()=>{g.moveTo(x,0);g.lineTo(x,-381)});if(noche){g.globalAlpha=.13;f(g,'#fff6c8',()=>{g.moveTo(x-34,-399);g.lineTo(x+34,-399);g.lineTo(x-e*250,0);g.lineTo(x-e*470,0)});g.globalAlpha=1}t_(g,'#4b3aa5',4.5,()=>g.roundRect(x-39,-423,78,48,6));for(let q=0;q<6;q++)E(g,noche||N.id==='extra'?'#fff6c8':'#efeaff',x-25+(q%3)*25,-411+(q/3|0)*23,8.5,8.5,0,3)}
  // la gradería: se sigue a los lados con público de sombra
  const [R_,tq]=r?[r,r.now]:MENU(sec),yb=q=>-14-(FIL-1-q)*DY+4;t_(g,mez(C[2],INK,.35),5,()=>g.rect(-hw-10,yb(0)-DY-4,hw*2+20,DY*FIL+40));for(let q=0;q<FIL;q++){const y=yb(q);f(g,mez(C[2],'#000000',q%2?.08:.0),()=>g.rect(-hw-10,y-DY+3,hw*2+20,DY));
    for(let k=Math.ceil(hw/DX);k>=COL/2;k--)for(const e of[-1,1]){const x=e*(k+.5)*DX,ul=lados(R_,tq,e<0?-1-(k-COL/2):COL+k-COL/2,q),b=(calm?0:Math.max(0,Math.sin(sec*3+q*2+k*1.3))*3)+ul*(calm?3:9);if(ul>.05)f(g,`rgba(255,244,214,${ul*.2})`,()=>g.rect(x-DX/2,y-DY+4,DX,DY-6));if(ul>.05)for(const z of[-1,1])f(g,mez(C[2],'#ffffff',.42),()=>{g.save();g.translate(x+z*15,y-34-b);g.rotate(-z*(.34+ul*2.3));g.roundRect(-5,0,10,30,5);g.restore()});f(g,mez(C[2],INK,ul>.05?.3:.42),()=>{g.moveTo(x-18,y);g.bezierCurveTo(x-22,y-42-b,x-15,y-48-b,x,y-48-b);g.bezierCurveTo(x+15,y-48-b,x+22,y-42-b,x+18,y)})}
    f(g,mez(C[2],'#ffffff',.3),()=>g.rect(-hw-10,y-3,hw*2+20,8));l(g,INK,3.6,()=>{g.moveTo(-hw-10,y+5);g.lineTo(hw+10,y+5);g.moveTo(-hw-10,y-3);g.lineTo(hw+10,y-3)})}
  const [R,t]=r?[r,r.now]:MENU(sec),yo=(now()-st.yo)/1000,mal=(now()-st.mal)/1000,Bt=R.B.findLast(q=>q.ent<=t+.001);
  // los asientos: Copito se dibuja al final de su fila, un poco más grande que los demás
  const U=R.B.at(-1),claro=r?.L.id==='nevada'?U?.ultimo?1-Math.max(0,Math.min(1,(t-U.fin)/.7)):1:0;
  // la ola también se ve pasar en las gradas: cada lugar se aclara mientras tiene las aletas arriba
  for(const i of ORDEN){const Q=lugar(R,t,i),u=r&&i===YO?0:Q.B?.esp?0:Q.u;if(u>.05)f(g,`rgba(255,244,214,${u*.38})`,()=>g.rect(px(i)-DX/2,py(i)-DY+8,DX,DY-6))}
  for(const i of ORDEN){const x=px(i),y=py(i),soy=i===YO,L=lugar(R,t,i);let u=L.u,h=L.h,b=L.b,m=0,mx=0,my=0,mala=false;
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
    const esp=L.B?.esp,[cara,vu]=esp?vuelta(t,L.B,i):[0,1];if(!esp&&u>0&&(L.B?.c==='q'||L.B?.sol)&&!calm&&!mala)u*=.9+.1*Math.sin(sec*22+i);if(!esp&&mala){u*=.4;m=-1}
    if(u<.98||mala||!esp||vu<1){g.save();g.scale(soy?1.04:.79,soy?1.04:.79);(soy?copito:pingu)(g,sec,{v:i,b,h:esp?h*(1-u*.5):h+u*.55,m:m||(!soy&&(esp?L.gol>.4&&u<.9:u>.5&&L.B?.c!=='i'&&L.B?.c!=='d')?1:0),mx,my,alza:u});g.restore();if(u<.05||!esp)t_(g,soy?NAR:'#efeaff',3,()=>{g.moveTo(-20,-7);g.lineTo(20,-7);g.lineTo(22,2);g.lineTo(-22,2);g.closePath()})}
    if(esp&&u>.02)tarjeta(g,i,L.B,cara,u,h,L.gol||0,soy,mala,sec,vu);g.restore()}
  if(claro>0){/* en el último grito la nieve se quita y se ve lo que hicieron entre todos */g.globalAlpha=claro;bancos(g,sec,hw);g.globalAlpha=1}
  // barda y pasto
  t_(g,LIM,5,()=>g.rect(-hw-10,-6,hw*2+20,30));g.fillStyle=INK;g.font='900 21px "Londrina Solid","Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';{const A=['PESCADO FRITO EL FIORDO','ABRIGOS LA FOCA'],w=A.map(q=>g.measureText(q).width+46),T=w[0]+w[1];for(let x=-Math.ceil((hw+T)/T)*T;x<hw+T;x+=T){g.fillText(A[0],x,10);g.fillText(A[1],x+T/2,10);for(const q of[w[0]/2,T/2+w[1]/2])E(g,INK,x+q,9,3.4,3.4,0,0)}}
  f(g,C[3],()=>g.rect(-hw-10,24,hw*2+20,H));l(g,INK,5,()=>{g.moveTo(-hw-10,24);g.lineTo(hw+10,24)});f(g,'#00000012',()=>{for(let x=-Math.ceil(hw/120)*120;x<hw;x+=120)g.rect(x,26,60,H)});
  flechas(g,r,R,t,hw);letreroTu(g,r,R,t,sec);
  // la banda, en el pasto
  const abajo=(H-V.floor)/s;if(r&&abajo>96){const B=R.B.findLast(q=>q.ent<=t+.001),X=B?.TT||[],O=B&&OLA[B.c],pul=(T,d=.24)=>{let m=0;for(const x of T){const e=t-x;if(e>=0&&e<d)m=Math.max(m,1-e/d)}return m},sig=R.B.find(q=>q.f&&t>=q.t-q.b&&t<q.t),
    pb=B?pul(B.c==='s'?[X[4],X[5]]:B.c==='b'?[X[0],X[2],X[3]]:B.c==='g'?[X[4]]:[]):0,pre=B&&O.pita?X.slice(0,O.pita):[],pp=sig?1-((t-sig.t+sig.b)/(sig.b/2))%1:B?pul(pre.length?pre:B.c==='b'?[]:[X[0]]):0,k=Math.min(.95,(abajo-44)/110),x=Math.min(hw-74*k,hw>430?345:250);g.save();g.translate(-x+14,Math.min(abajo-14,46+100*k));g.scale(k,k);retumbo(g,sec,{p:pb});g.restore();g.save();g.translate(x,Math.min(abajo-14,46+100*k));g.scale(k,k);if(B&&B.c!=='b')st.ins={q:'n',g:'i'}[B.c]||B.c;pita(g,sec,{p:pp,b:!sig&&pul(pre,.3)>0?1:0,in:sig?'p':st.ins||'i'});g.restore()}
  if(N.id==='nevada')for(let q=0;q<60;q++){const a=Math.abs(Math.sin(q*12.9)*43758)%1,x=((a*hw*2+sec*(50+q%5*14))%(hw*2))-hw,y=((q*61+sec*(110+q%4*40))%(alto+80))-alto;E(g,'#ffffffdd',x,y,2+a*2.6,2+a*2.6,0,0)}
  part(g);g.restore();
}
/* la seña sale con la primera sílaba y se queda hasta que te toca. Flecha: por dónde viene. ?: alguien pregunta. Dos pisotones y aletas arriba. Balón: gol largo. Naranja y doble si va a la carrera */
function flechas(g,r,R,t,hw){if(r&&!Core.set.guide)return;for(const B of R.B){if(B.t-(B.f?B.b:0)>t+.02)break;if(t>B.hit)continue;const u=(t-B.t)/B.b*2,p=calm?0:Math.max(0,1-(((u%1)+1)%1)*1.8),X=Math.min(hw-30,COL/2*DX+22),ym=py(YO)-22,col=B.f?NAR:LIM;
  const en=(x,y,fn,w=24)=>{g.save();g.translate(x,y);g.scale(1+p*.14,1+p*.14);t_(g,col,4.5,()=>g.roundRect(-w,-24,w*2,48,24));fn();g.restore()};
  const una=(x,y,a)=>en(x,y,()=>{g.rotate(a);for(const q of B.f?[-7,5]:[0])l(g,INK,6,()=>{g.moveTo(q-5,-9);g.lineTo(q+5,0);g.lineTo(q-5,9)});if(!B.f)l(g,INK,6,()=>{g.moveTo(-11,0);g.lineTo(4,0)})});
  if(B.c==='i')una(-X,ym,0);if(B.c==='d')una(X,ym,Math.PI);if(B.c==='b')una(0,py(SITIOS-1)+6,-Math.PI/2);
  if(B.c==='q')en(X,ym,()=>{g.fillStyle=INK;g.font='900 38px "Londrina Solid","Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('?',0,3)});
  if(B.c==='s')en(0,py(SITIOS-1)+6,()=>{E(g,INK,-30,3,8,8,0,0);E(g,INK,-8,3,8,8,0,0);l(g,INK,6.5,()=>{g.moveTo(25,12);g.lineTo(25,0);g.moveTo(25,3);g.lineTo(13,-13);g.moveTo(25,3);g.lineTo(37,-13)})},52);
  if(B.c==='g')for(const e of[-1,1])en(e*X,ym,()=>{E(g,'#fff',0,0,17,17,0,3.6);const P=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];f(g,INK,()=>{for(let q=0;q<5;q++){const a=q*Math.PI*.4-Math.PI/2;g[q?'lineTo':'moveTo'](...P(a,6.5))}g.closePath();for(let q=0;q<5;q++){const a=(q+.5)*Math.PI*.4-Math.PI/2+Math.PI/5;g.moveTo(...P(a-.36,17));g.lineTo(...P(a,10.5));g.lineTo(...P(a+.36,17));g.closePath()}})})}}
const mez=(a,b,k)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
/* el dibujo de vuelta va atrás de la misma tarjeta: cada tres tiempos la voltean, de izquierda a derecha y de arriba abajo. Regresa qué cara se ve y qué tan volteada va (1: quieta) */
function vuelta(t,B,i){const P=B.b*3,k=calm?0:Math.max(0,Math.floor((t-B.fin)/P)),d=t-B.fin-k*P-(i%COL)*.05-(i/COL|0)*.02,vu=k?Math.max(0,Math.min(1,d/.28)):1;return [(B.v+k+(vu<.5?1:0))%2,vu]}
/* la tarjeta sube de un tirón y se pasa tantito */
function tarjeta(g,i,B,v,u,h,gol,soy,mala,sec,vu=1){
  const w=DX-3,al=DY-2,k=calm?1:1+gol*.09;g.save();g.translate(0,-DY/2+4+(1-u)*36-h*9);if(mala)g.rotate(.2+Math.sin(sec*30)*.02);g.scale(k*(.72+.28*u)*Math.max(.05,Math.abs(Math.cos(vu*Math.PI))),k*Math.max(.12,u));
  if(mala){t_(g,'#cbb48f',4,()=>g.rect(-w/2,-al/2,w,al));l(g,'#a98f66',4,()=>{for(let q=-2;q<3;q++){g.moveTo(q*10-4,-al/2+7);g.lineTo(q*10+4,al/2-7)}});g.fillStyle=INK;g.font='900 27px "Londrina Solid","Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('¿?',0,2)}
  else{pedazo(g,B.pic,v,i,-w/2,-al/2,w,al);l(g,INK,soy?6:2.2,()=>g.rect(-w/2,-al/2,w,al));if(soy)l(g,NAR,3,()=>g.rect(-w/2,-al/2,w,al))}
  g.restore();
}
function letreroTu(g,r,R,t,sec){if(r&&!Core.set.guide)return;const L=r&&t>r.B[0].t+9&&!r.L.lesson;const y=py(YO)-66+(calm?0:Math.sin(sec*4)*2.5),x=px(YO),k=L?.62:.8;if(r?st.hold||st.nota&&t<baja(R,st.nota.B,YO)&&t>st.nota.B.hit-.2:lugar(R,t,YO).u>.4)return;g.save();g.translate(x,y);g.scale(k,k);t_(g,NAR,4,()=>{g.moveTo(-21,-32);g.lineTo(21,-32);g.lineTo(21,-3);g.lineTo(8,-3);g.lineTo(0,8);g.lineTo(-8,-3);g.lineTo(-21,-3);g.closePath()});g.fillStyle=INK;g.font='900 21px "Londrina Solid","Arial Black",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TÚ',0,-14.5);g.restore()}
/* bancos de nieve que cruzan la tribuna: tapan un rato a unos y luego a otros, también a Copito */
function bancos(g,sec,hw){const paso=290,n=Math.ceil((hw*2+320)/paso),L=n*paso,top=py(0)-DY;g.save();
  for(let f0=0;f0<3;f0++)for(let k=0;k<n;k++){const x=((k*paso+f0*113+sec*(calm?14:[46,62,38][f0]))%L+L)%L-hw-160,y=py(f0*2*COL)+3;
    for(const [c,d] of[['#b9c8e6',5],['#eef4fd',0]])f(g,c,()=>{for(const [a,b,rx,ry] of[[-54,-22,44,30],[0,-38,56,44],[56,-20,42,30],[-18,-4,62,26],[34,-2,52,24]]){g.moveTo(x+a+rx,y+b+d);g.ellipse(x+a,y+b+d,rx,ry,0,0,7)}})}g.restore()}
function part(g){for(const q of st.fx){const k=Math.max(0,q.v/q.m);g.globalAlpha=Math.min(1,k*2.4);if(q.txt){g.font=`900 ${q.z}px "Londrina Solid","Arial Black",sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y)}else{g.save();g.translate(q.x,q.y);if(q.conf)g.rotate(q.v*7+q.x);g.fillStyle=q.c;g.fillRect(-q.r,-q.r*.7,q.r*2,q.r*1.4);g.restore()}g.globalAlpha=1}}
const di=(txt,x,y,z,c=PAP,v=.75)=>st.fx.push({txt,x,y,z,c,v,m:v,vy:-28});
const NIV=[['primer','Primer tiempo','Cuatro gritos, y cada uno te toca distinto','Fácil','cuatro gritos','#d9f25c',INK],['porra','Se arma la porra','Llegan los pisotones y los goles largos','Media','seis gritos','#a9dcff',INK],['extra','Tiempo extra','Dos silbatazos: lo que sigue va al doble','Difícil','a la carrera','#ff8a3c',INK],['penales','Tanda de penales','Un grito tras otro y sin descanso','Muy difícil','sin respiro','#ff7f92',INK],['nevada','Final bajo la nevada','Más rápido, y la nieve tapa a ratos','Imposible','ventisca',INK,'#fffaf0'],['casa','Nadie se va a su casa','Gritos al azar, cada vez más rápidos','','Sin fin','#cbbcff',INK]]
  .map(([id,name,note,niv,sub,color,ink])=>({id,name,note,niv,sub,color,ink,song:id+'.mp3',data:DATA[id],endless:id==='casa',letra:1,voz:{song:id+'-voces.mp3',aviso:'Cargando a la porra',data:{size:DATA[id].voces}}}));
const LEC=[['Ahí viene la ola','“¡Listos! ¡Ahí VIE-ne la ola!” Toca en “vie”',{demo:'i4 i4',tu:'i4 i4 i4 i5 i4'}],['Desde acá','“¡Desde acá VIE-ne ya!” Toca en “vie”, que aquí cae entre un tiempo y otro',{demo:'d4 d4',tu:'d4 d4 d3 d3 d4'}],['Uno, dos, tres','“¡Uno! ¡Dos! ¡Tres! ¡YA!” Toca en “ya”',{demo:'b4 b4',tu:'b4 b4 i4 b4 b4'}],['Quién ganó','“¿Quién ganó? ¡YO, YO!” Contesta con dos toques',{demo:'q4 q4',tu:'q4 q4 b4 q4 q4'}],['Bum, bum, cha','“¡Vamos, vamos! ¡BUM, BUM, CHA!” Tres toques parejitos',{demo:'s6 s6',tu:'s6 s6 d4 s6 s6'}],['Gol','“¡Tira, tira… GOOOOL!” Toca en “gol”, aguanta y suelta cuando se corte el grito',{demo:'g6 g6',tu:'g6 g6 q4 g6 g6'}],['A la carrera','Si suenan dos silbatazos, el grito que sigue va al doble. Solo pasa con los de un toque',{demo:'if4 df4',tu:'if4 df4 bf4 if4 df3 bf3 if3'}]];
const G={
  id:'olaU',name:'La ola',gestos:1 /* el gol se aguanta */,night:'14,9,38',floor:.73,songVol:.49,vozVol:0 /* los gritos no van en una pista: S.grita los saca de su archivo uno por uno */,avisoArriba:1,
  bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: una tribuna con treinta y cinco pingüinos en seis filas; tú eres el pollito de la bufanda naranja, en la segunda fila, tercero desde la izquierda',intro:'Cada grito de la porra te pide algo distinto: un toque, dos, tres o aguantar. Oye la primera palabra y ya sabes qué sigue.',
    dark:'Con los ojos cerrados',learn:'Ensayo',quit:'Salir del estadio',other:'Elegir otro partido',guide:'Mostrar tu letrero, las señas y la letra',
    learnp:'Primero Copito lo hace solo. Cuando grita "¡tú, tú!", te toca a ti.',learnend:'Un truco: grita con ellos. Cada grito empieza con otra palabra y siempre te toca en el mismo lugar.',
    ranks:['¡Mosaico perfecto!','La tribuna entera te aplaude','Quedó con algunos huecos','Nadie supo qué decía','Mejor vende palomitas'],count:(a,b)=>`Le atinaste a ${a} de ${b}.`,help:'La primera palabra te dice qué grito es. En Ensayo puedes practicar cada uno por separado.',burnt:()=>'',endless:n=>n===1?'1 acierto':`${n} aciertos`,over:'Te sacaron de la porra.'},
  levels:NIV,lessons:LEC.map(([name,desc,o])=>({name,desc,id:'prac',letra:1,...o})),
  cast:[{name:'Copito',desc:'Eres tú. Es su primer partido y le tocó sentarse entre los más exigentes.',draw(g,t){g.translate(0,8);g.scale(1.75,1.75);const q=t%1.6;copito(g,t,{b:q<.35?1:0,h:q<.3?Math.sin(q/.3*Math.PI):0,m:t%8>6.2?-1:q<.5?1:0,alza:q<.5?.7:0})}},
    {name:'Los de junto',desc:'Tienen abono desde hace veinte años. Si fallas, te lo van a hacer saber.',draw(g,t){g.translate(0,6);g.scale(1.35,1.35);const e=t%6>3.6?-1:0;g.save();g.translate(-35,0);pingu(g,t,{v:4,m:e,mx:e?1:0,b:e?0:t%1<.3?1:0});g.restore();g.translate(35,0);pingu(g,t,{v:9,m:e,mx:e?-1:0,b:e?0:(t+.4)%1<.3?1:0})}},
    {name:'Retumbo y Pita',desc:'La banda. Pita pregona los gritos y silba dos veces cuando el que sigue va a la carrera.',draw(g,t){const q=t%.7,p=Math.max(0,1-q/.24),a=(t/2.8|0)%2;g.translate(-46,8);g.scale(.92,.92);retumbo(g,t,{p:a?0:p});g.translate(118,0);pita(g,t,{p:a?p:0,b:a&&p>.1?1:0,in:'inds'[(t/5.6|0)%4]})}}],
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
/*hook*/
Core.pon(G,{S,ola,vacio,st,now});
}
})();
(()=>{/* ================ g12 ================ */
{
/* bars: cada compás es [segundo en que empieza, segundos por tiempo, qué hace la cuerda]
   e entra (gira sola), n normal, p al doble, t a la mitad, c cojeando, r a contratiempo, z tres por cada dos tiempos, a detenida, g brinco grande (un salto, dos vueltas), f fin. av: [segundo, aviso, compás donde manda] */
const DATA={"demo": {"size": 0, "voces": 0}, "parque": {"size": 0, "voces": 0}, "azotea": {"size": 0, "voces": 0}, "gimnasio": {"size": 0, "voces": 0}, "teatro": {"size": 0, "voces": 0}, "tren": {"size": 0, "voces": 0}, "bala": {"size": 0, "voces": 0}, "recreo": {"size": 0, "voces": 0}}, BANCO={"m":{}};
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
const PEGA={e:[0,1,2,3],n:[0,1,2,3],g:[0,1,2,3],p:[0,.5,1,1.5,2,2.5,3,3.5],t:[0,2],c:[0,1.5,2,3.5],r:[.5,1.5,2.5,3.5],z:[0,2/3,4/3,2,8/3,10/3]},PASO={p:.5,z:2/3};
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
const vuelo=(p,b,q)=>q==='t'?Math.min(.8,p*.72):Math.min(.34,Math.max(p<.13?.1:.12,(q==='p'?.88:.6)*Math.min(p,b)));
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
  vueltas(r,L.data.bars);r.av=L.data.av;r.letra=L.data.letra;
  if(L.id==='bala'){
    /* la ¡picante! del final va a casi nueve brincos por segundo: en todo el tramo se perdona uno que falte y un toque de más */
    const P=r.notes.filter(n=>n.q2==='p');r.H={win:.125,faltan:1,sobran:1,a:P[0].t,b:P.at(-1).t};for(const n of P)n.H=r.H;
    r.zonas=L.data.zonas;r.salida=r.bars.find(b=>b.q==='n').t;r.len=r.bars.at(-1).t+2.85;if(st.vista)r.salta=TI.corta;st.vista=1;return r}
  r.ev.push({t:L.data.bars.at(-1)[0]+.05,f:['gimnasio','teatro'].includes(L.id)?S.aplauso:L.id==='tren'?S.pita:S.timbre});r.len=L.data.bars.at(-1)[0]+1.6;return r;
}

/* El recreo eterno: cada lugar está grabado haciendo las ocho cosas que puede hacer la cuerda, con sus cuatro acordes, y al jugar se corta el compás que toque.
   Para cambiar de lugar la cuerda siempre se detiene y se oye "¡lista, entra!" ya con la velocidad nueva. */
const TIPOS='npagtcrz',QUE={p:'picante',a:'alto',g:'brinco',t:'tortuga',c:'cojito',r:'reves',z:'trenzado'},az=a=>a[Math.random()*a.length|0];
function sinFin(L,r){
  const T=L.data.temas,V=T.map(s=>60/s.b);let j=0,t=.1;r.poda=['bars','sl'];r.secs=[];
  r.mas=()=>{const [p,k]=j<T.length?[j,0]:Core.otra(r,V,118,176,3,1.2),s=T[p],rit=2**(k/12),b=s.b/rit,D=4*b;r.ult=p;r.secs.push({t,n:s.n});
    const sabe=['pag','pagt','pagtc','pagtcr'][j]||'pagtcrz',h=Core.hondo(r),cadena=Math.min(.68,.12+j*.09)+Math.min(.2,h*.04),nuevo=['','t','c','r','z'][j]||'',n=j<1?12:16,q=['a'];let ver=0;
    /* después de un compás especial puede venir otro sin descanso, cada vez más seguido */
    while(q.length<n){const u=q.at(-1),quedan=n-q.length;
      if(q.length===1){q.push('n');ver=1}
      else if(u==='n')if(ver<2-(j>4&&Math.random()<.5+Math.min(.5,h*.1))||quedan<2){q.push('n');ver++}else{q.push(nuevo&&!q.includes(nuevo)?nuevo:az([...sabe]));ver=0}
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
const st={fx:[],vuelos:-1,hit:-9e9,big:0,dur:.3,mal:-9e9,bufa:-9e9,lado:1,telon:0,racha:0,q:'n',k:0,sig:0,timb:-9e9,tiza:[]};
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
  l(g,INK,2.6,()=>{for(const e of[-1,1]){g.moveTo(e*24+2,8);g.lineTo(e*45+2,4);g.moveTo(e*24+2,13);g.lineTo(e*44+2,17)}});g.restore();g.restore();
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
  const ruta=()=>P.forEach((p,k)=>g[k?'lineTo':'moveTo'](...p)),w=frente?1.18:.88;l(g,INK,12*w,ruta);l(g,'#fff3c4',5.4*w,ruta);g.setLineDash([9,15]);l(g,ROJ,5.4*w,ruta);g.setLineDash([]);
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
/* visitas de otros juegos, con sus propios trazos (los junta partes/arma_cielo12.py) */
const VISITA={
perezoso:(()=>{function perezoso(g,sec,o={}){
  const r=o.r||0,e=o.e||0,w=calm?0:Math.sin(sec*.9)*.06;g.save();g.rotate(w+r*.12-e*.2);
  tubo(g,'#8c6f56',13,()=>{g.moveTo(0,0);g.quadraticCurveTo(-6,42,-14,74)});for(const x of[-7,0,7])l(g,INK,5,()=>{g.moveTo(x,6);g.quadraticCurveTo(x,-8,x+5,-9)});
  g.translate(-4,112);t_(g,'#8c6f56',5.5,()=>{g.moveTo(-26,-26);g.bezierCurveTo(-34,10,-32,44,-4,48);g.bezierCurveTo(28,46,32,8,24,-26)});E(g,'#c9a98a',-2,18,15,20,0,0);tubo(g,'#8c6f56',12,()=>{g.moveTo(20,-8);g.quadraticCurveTo(40,10+r*4,34,34)});tubo(g,'#8c6f56',11,()=>{g.moveTo(-14,42);g.lineTo(-18,60);g.moveTo(12,42);g.lineTo(14,60)});
  g.save();g.translate(2,-30);g.rotate(-r*.24+e*.3);g.scale(1+r*.08,1+r*.08);E(g,'#8c6f56',0,0,31,26,0,5.5);E(g,'#f0dcbc',2,3,23,18,0,0);for(const k of[-1,1])f(g,'#5d4636',()=>g.ellipse(2+k*12,1,8,5.4,k*.45,0,7));for(const k of[-1,1]){if(r>.7||e>.1)l(g,PAP,3.6,()=>{g.moveTo(2+k*12-4,-1);g.lineTo(2+k*12+3,2);g.lineTo(2+k*12-4,4)});else{E(g,PAP,2+k*12,2,3.6,2.6,0,0)}}E(g,INK,3,9,5.5+r*1.5,4+r*1.5,0,0);if(e>.05)E(g,'#7a1838',4,18,7,5+e*3,0,3.6);else l(g,INK,3.4,()=>{g.moveTo(-6,15);g.quadraticCurveTo(3,20,12,14)});t_(g,'#8c6f56',4,()=>{g.moveTo(-10,-23);g.lineTo(-4,-34);g.lineTo(1,-24);g.lineTo(9,-33);g.lineTo(11,-21)});g.restore();g.restore();
}return perezoso})(),
vaca:(()=>{const ojo=(g,x,y,r,ap,piel,dx=0)=>{if(ap){l(g,INK,4.5,()=>{g.moveTo(x-r*.8,y-r*.4);g.lineTo(x+r*.5,y+r*.1);g.lineTo(x-r*.8,y+r*.6)});return}E(g,'#fff',x,y,r,r,0,3.6);E(g,INK,x+dx,y+r*.2,r*.38,r*.42,0,0);f(g,piel,()=>{g.ellipse(x,y-r*.35,r*1.02,r*.72,0,Math.PI,0)});l(g,INK,3.6,()=>{g.moveTo(x-r,y-r*.3);g.lineTo(x+r,y-r*.3)})};
function vaca(g,sec,o={}){
  const r=o.r||0,e=o.e||0,b=calm?0:Math.sin(sec*1.6+1)*1.4;g.save();g.translate(-e*18,0);
  t_(g,PAP,6,()=>{g.moveTo(-46,10);g.bezierCurveTo(-46,-44,-26,-66,8,-66);g.bezierCurveTo(48,-66,64,-36,64,10)});f(g,'#6b4033',()=>{g.ellipse(38,-28,18,24,.3,0,7)});t_(g,ROJ,4.5,()=>{g.moveTo(-34,-56);g.quadraticCurveTo(4,-38,40,-58);g.lineTo(44,-42);g.quadraticCurveTo(4,-20,-38,-40)});t_(g,ROJ,4.5,()=>{g.moveTo(-6,-34);g.lineTo(-14,2);g.lineTo(6,4);g.lineTo(10,-34)});
  g.save();g.translate(2,-96+b);g.rotate(r*.24-e*.26);g.scale(1+r*.08,1+r*.08);
  for(const k of[-1,1]){t_(g,'#e9d4b0',4.5,()=>{g.moveTo(k*20,-36);g.quadraticCurveTo(k*36,-46,k*32,-62);g.quadraticCurveTo(k*18,-56,k*10,-40)});t_(g,k<0?PAP:'#6b4033',5,()=>{g.moveTo(k*32,-24);g.quadraticCurveTo(k*64,-34+r*6,k*66,-12+r*8);g.quadraticCurveTo(k*46,-4,k*32,-12)})}
  t_(g,PAP,6,()=>{g.moveTo(-36,-22);g.bezierCurveTo(-34,-50,34,-50,36,-22);g.lineTo(32,14);g.lineTo(-32,14);g.closePath()});f(g,'#6b4033',()=>{g.moveTo(6,-41);g.bezierCurveTo(30,-42,35,-26,33.5,-4);g.quadraticCurveTo(12,-4,6,-41)});
  if(e>.05)t_(g,'#7a1838',4.5,()=>g.ellipse(-8,38,20,10+e*9,0,0,7));t_(g,'#ffaebb',5.5,()=>{g.ellipse(-4,18,41,22+r*2,0,0,7)});for(const k of[-1,1])E(g,INK,-4+k*16,14,5+r*2.5,4+r*2.5,0,0);if(e<=.05)l(g,INK,4,()=>{g.moveTo(-18,29);g.quadraticCurveTo(-4,r>.4?24:33,10,29)});
  ojo(g,-15,-17,8.5,r>.7||e>.1,PAP,-2);ojo(g,18,-17,8.5,r>.7||e>.1,'#6b4033',-2);g.restore();g.restore();
}return vaca})(),
copito:(()=>{const NAR='#ff8a3c';function ojo(g,x,y,r,m,sec,mx,my,e){if(m>0){l(g,INK,3.6,()=>g.arc(x,y+2,r*.8,Math.PI+.2,-.2));return}if(m===0&&sec%4.1<.1){l(g,INK,3.4,()=>{g.moveTo(x-r*.7,y);g.lineTo(x+r*.7,y)});return}E(g,'#fff',x,y,r,r*1.1,0,2.8);E(g,INK,x+mx*r*.45,y+my*r*.45,r*.46,r*.5,0,0);if(m<0)l(g,INK,4,()=>{g.moveTo(x-e*r*1.3,y-r*1.45);g.lineTo(x+e*r*.9,y-r*.65)})}
function aleta(g,e,x,y,a,L,c,w,c2='#ffd84a'){const q=.34+a*2.42;L*=1+a*.3;g.save();g.translate(e*x,y);g.rotate(-e*q+(a>.5?w*.03:0));t_(g,a>.45?c2:c,4,()=>{g.moveTo(-6,-3);g.bezierCurveTo(-9,L*.4,-7,L*.8,-1,L);g.quadraticCurveTo(4,L+1,6,L*.72);g.bezierCurveTo(8,L*.4,8,4,6,-3)});if(a>.45)f(g,c,()=>{g.moveTo(-6,L*.66);g.quadraticCurveTo(-5,L*.86,-1,L);g.quadraticCurveTo(4,L+1,6,L*.72);g.quadraticCurveTo(0,L*.62,-6,L*.66)});g.restore()}
function copito(g,sec,o={}){
  const b=o.b||0,h=o.h||0,m=o.m||0,a=o.alza||0,w=calm?0:Math.sin(sec*3.1)*1.4,T='#cdc7e8';g.save();g.translate(m<0?Math.sin(sec*46)*1.4:w*.5,-h*16);g.scale(1,m<0?.94:1);
  for(const e of[-1,1])aleta(g,e,17,-30,a,30,T,w,'#ff9d5c');for(const e of[-1,1])E(g,NAR,e*8,-1,7.5,4.2,0,3.4);
  t_(g,T,4.6,()=>{const n=15;for(let i=0;i<=n*2;i++){const u=i/(n*2)*Math.PI*2-Math.PI/2,r=i%2?1:1.1,x=Math.cos(u)*23*r,y=-23+Math.sin(u)*21*r;g[i?'lineTo':'moveTo'](x,Math.min(-1,y))}g.closePath()});
  t_(g,'#2f2760',4.6,()=>{g.moveTo(-20,-38);g.bezierCurveTo(-23,-64,23,-64,20,-38);g.bezierCurveTo(18,-25,-18,-25,-20,-38)});f(g,'#fff',()=>{g.ellipse(-8.5,-39,9.5,11,.1,0,7);g.ellipse(8.5,-39,9.5,11,-.1,0,7)});
  l(g,'#2f2760',4,()=>{g.moveTo(-2,-57);g.quadraticCurveTo(-5,-68,-10+w,-67);g.moveTo(1,-57);g.quadraticCurveTo(3,-69,9+w,-67)});
  for(const e of[-1,1])ojo(g,e*8.5,-41,6.6,m,sec,o.mx||0,o.my||0,e);if(m<0)for(const e of[-1,1])f(g,'#ff8fa5',()=>g.ellipse(e*15,-33,4,2.6,0,0,7));
  if(b>.1)t_(g,'#a3213f',3,()=>g.ellipse(0,-27+b*2,6.5,2.5+b*4.5,0,0,7));t_(g,NAR,3.2,()=>{g.moveTo(-6.5,-33);g.quadraticCurveTo(0,-39,6.5,-33);g.quadraticCurveTo(0,-27+(b>.1?-3:0),-6.5,-33)});
  t_(g,NAR,3.8,()=>g.roundRect(-23,-25,46,11,5));t_(g,NAR,3.8,()=>{g.moveTo(8,-18);g.lineTo(21,-17);g.lineTo(23+w,2);g.lineTo(11+w,3);g.closePath()});l(g,PAP,3,()=>{g.moveTo(-12,-24);g.lineTo(-12,-15);g.moveTo(-3,-24);g.lineTo(-3,-15);g.moveTo(12+w*.5,-6);g.lineTo(22+w*.5,-7)});g.restore();
}return copito})(),
miga:(()=>{function miga(g,sec,o={}){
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
  l(g,INK,2.4,()=>{g.moveTo(17,5);g.lineTo(4,9);g.moveTo(18,7);g.lineTo(7,13)});g.restore();
}return miga})(),
luna:(()=>{const PAP='#fff4d9',O=(g,c,x,y,a,b=a,w=4,r=0)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
function cara(g,x,y,k,e,o={}){
  const s=(o.sep||12)*k,w=Math.max(2.6,4*k),ch=o.ch;
  if(ch)for(const q of[-1,1])f(g,ch,()=>g.ellipse(x+q*(s+7*k),y+7*k,5*k,3.6*k,0,0,7));
  for(const q of[-1,1]){const X=x+q*s;
    if(e==='z')l(g,INK,w,()=>g.arc(X,y-2*k,5.5*k,.25,Math.PI-.25));
    else if(e==='u')l(g,INK,w,()=>g.arc(X,y+3*k,5.5*k,Math.PI+.25,-.25));
    else if(e==='x')l(g,INK,w,()=>{g.moveTo(X-4.5*k,y-4.5*k);g.lineTo(X+4.5*k,y+4.5*k);g.moveTo(X+4.5*k,y-4.5*k);g.lineTo(X-4.5*k,y+4.5*k)});
    else if(e==='o'){O(g,'#fff',X,y-k,7*k,8*k,w*.8);O(g,INK,X,y,2.6*k,2.8*k,0)}
    else{O(g,'#fff',X,y,6.6*k,6.6*k,w*.8);O(g,INK,X,y+2*k,2.8*k,2.8*k,0);f(g,o.piel||PAP,()=>g.rect(X-9*k,y-9*k,18*k,8*k));l(g,INK,w,()=>{g.moveTo(X-7*k,y-k);g.lineTo(X+7*k,y-k)})}}
  const Y=y+(o.boca||11)*k;
  if(e==='o')O(g,'#7a1838',x,Y+1.5*k,4.2*k,5.4*k,w*.8);else if(e==='x')l(g,INK,w,()=>{g.moveTo(x-7*k,Y+k);g.quadraticCurveTo(x-3.5*k,Y-4*k,x,Y+k);g.quadraticCurveTo(x+3.5*k,Y+5*k,x+7*k,Y)});
  else if(e==='u')t_(g,'#7a1838',w*.8,()=>{g.moveTo(x-6*k,Y-2*k);g.lineTo(x+6*k,Y-2*k);g.quadraticCurveTo(x+4*k,Y+6*k,x,Y+6*k);g.quadraticCurveTo(x-4*k,Y+6*k,x-6*k,Y-2*k)});
  else if(e==='z')O(g,INK,x,Y,2.4*k,2.8*k,0);else l(g,INK,w,()=>{g.moveTo(x-4*k,Y);g.lineTo(x+4*k,Y)});
}return function L(g,sec,o){O(g,'#fff0b8',0,0,40,40,5.5);f(g,'#efcf80',()=>{g.arc(0,0,37,-.95,2.05);g.quadraticCurveTo(24,18,21.5,-30)});for(const [x,y,r] of[[-23,17,6],[-12,27,3.6],[24,16,5]])f(g,'#e6c06d',()=>g.arc(x,y,r,0,7));
    cara(g,-4,2,1.1,o.e,{ch:'#ffb0a0',sep:13,piel:'#fff0b8'});
    const v=o.gorro||0;t_(g,'#7d5be0',5,()=>{g.moveTo(-34,-20);g.bezierCurveTo(-26,-56,14,-60,32,-42-v*10);g.bezierCurveTo(48,-32-v*18,52,-16-v*26,50,0-v*30);g.bezierCurveTo(42,-12-v*16,36,-20,26,-27);g.quadraticCurveTo(-4,-40,-34,-20)});t_(g,PAP,4.5,()=>{g.moveTo(-38,-15);g.quadraticCurveTo(-6,-42,31,-25);g.quadraticCurveTo(36,-18,29,-15);g.quadraticCurveTo(-6,-29,-32,-6);g.quadraticCurveTo(-41,-6,-38,-15)});O(g,PAP,50,3-v*30,7.5,7.5,4)}})()};
/* ---------- ¡brinco grande!: la cámara se va para arriba con Suelta ----------
   Para quitarlo todo basta con SUBE=false: el resto del juego no depende de nada de aquí. */
const SUBE=true;
/* cuánto ha subido la cámara, de 0 a 1: arranca rápido y regresa antes de que caiga, para que se vea dónde pega la cuerda */
const camara=u=>{const q=(a,b)=>{const k=Math.max(0,Math.min(1,(u-a)/(b-a)));return k*k*(3-2*k)};return q(0,.4)*(1-q(.46,.84))};
/* lo que hay allá arriba. k: qué tanto se ve, l: de qué lado, w: el tiempo. Cada quien se dibuja con el centro en 0,0 */
const globoG=(g,a,b,y=0)=>{t_(g,a,5,()=>{g.moveTo(-13,y+4);g.bezierCurveTo(-20,y-14,-50,y-30,-50,y-66);g.bezierCurveTo(-50,y-128,50,y-128,50,y-66);g.bezierCurveTo(50,y-30,20,y-14,13,y+4);g.closePath()});g.save();g.beginPath();g.moveTo(-13,y+4);g.bezierCurveTo(-20,y-14,-50,y-30,-50,y-66);g.bezierCurveTo(-50,y-128,50,y-128,50,y-66);g.bezierCurveTo(50,y-30,20,y-14,13,y+4);g.clip();f(g,b,()=>{g.ellipse(0,y-60,17,62,0,0,7);g.rect(-60,y-120,20,130);g.rect(40,y-120,20,130)});f(g,'#ffffff55',()=>g.ellipse(-26,y-84,8,16,.5,0,7));g.restore()};
const AFUERA=[
  (g,w,de)=>{g.scale(de,1);VISITA.luna(g,w,{e:'z',gorro:vaiven(w,2,.1)});g.font='400 26px Boogaloo,"Trebuchet MS",sans-serif';g.fillStyle=PAP;g.strokeStyle=INK;g.lineWidth=6;g.lineJoin='round';g.scale(de,1);for(let q=0;q<2;q++){g.strokeText('z',46+q*15,-36-q*20);g.fillText('z',46+q*15,-36-q*20)}},
  (g,w,de)=>{const b=vaiven(w,2,4);g.translate(0,b+30);globoG(g,'#ff7fb0','#ffd64f',-34);l_(g);g.save();g.translate(0,18);g.scale(1.02,1.02);VISITA.copito(g,w,{b:1,m:1,alza:.8,h:Math.max(0,vaiven(w,7,.4))});g.restore();t_(g,'#b8753f',5,()=>{g.moveTo(-27,-2);g.lineTo(27,-2);g.lineTo(21,28);g.lineTo(-21,28);g.closePath()});l_c(g)},
  (g,w,de)=>{g.scale(1,1);g.save();g.translate(0,24);g.scale(.78,.78);VISITA.vaca(g,w,{});g.restore();g.globalAlpha=.3;t_(g,'#bdf3ff',4,()=>g.ellipse(0,-16,56,54,0,Math.PI,0));g.globalAlpha=1;t_(g,'#8a94b8',5,()=>g.ellipse(0,20,86,21,0,0,7));f(g,'#c3cbe6',()=>g.ellipse(0,14,70,12,0,0,7));for(let q=-2;q<3;q++)E(g,(Math.floor(w*5)+q+9)%3?'#6b7497':'#ffd64f',q*31,25-Math.abs(q)*3,5.5,4.6,0,3);t_(g,'#6b7497',4,()=>{g.moveTo(-22,37);g.lineTo(22,37);g.lineTo(13,46);g.lineTo(-13,46);g.closePath()})},
  (g,w,de)=>{const a=vaiven(w,3,.07);g.rotate(a);t_(g,'#ffe3ae',5,()=>{g.moveTo(-70,16);g.bezierCurveTo(-40,4+vaiven(w,9,5),-16,26,8,16);g.bezierCurveTo(30,8,52,20+vaiven(w+1,9,5),74,10);g.quadraticCurveTo(66,30,40,32);g.bezierCurveTo(10,30,-20,40,-46,32);g.quadraticCurveTo(-64,28,-70,16)});g.save();g.translate(-4,18);g.scale(-de*1.15,1.15);VISITA.miga(g,w,{d:1,h:1,m:1});g.restore();l(g,'#ffffffb0',4,()=>{for(const [x,y] of[[-92,8],[-104,22],[-90,34]]){g.moveTo(de*x,y);g.lineTo(de*(x-26),y)}})},
  (g,w,de)=>{t_(g,'#fff',5,()=>{for(const [x,y,r] of[[-44,-50,20],[-16,-64,26],[18,-60,24],[44,-48,19]]){g.moveTo(x+r,y);g.arc(x,y,r,0,7)}});f(g,'#fff',()=>{for(const [x,y,r] of[[-44,-50,19],[-16,-64,25],[18,-60,23],[44,-48,18],[0,-48,22]]){g.moveTo(x+r,y);g.arc(x,y,r,0,7)}});l(g,'#cfe3ee',4,()=>{g.moveTo(-40,-36);g.quadraticCurveTo(0,-28,40,-34)});g.translate(4,-34);g.scale(.92,.92);VISITA.perezoso(g,w,{})},
  (g,w,de)=>{g.rotate(vaiven(w,1.3,.12)+de*.1);for(const e of[-1,1]){t_(g,'#3f7fc4',4.5,()=>g.rect(e*62-30,-15,60,30));l(g,INK,2.6,()=>{for(const q of[-15,0,15]){g.moveTo(e*62+q,-15);g.lineTo(e*62+q,15)}g.moveTo(e*62-30,0);g.lineTo(e*62+30,0)});l(g,INK,5,()=>{g.moveTo(e*32,0);g.lineTo(e*24,0)})}l(g,INK,5,()=>{g.moveTo(0,-26);g.lineTo(0,-44)});E(g,Math.floor(w*4)%2?ROJ:'#ffd64f',0,-50,7,7,0,4);t_(g,'#7fe3c5',5,()=>g.roundRect(-25,-28,50,54,9));t_(g,INK,3,()=>g.roundRect(-19,-20,38,26,5));for(const e of[-1,1])l(g,'#ffd64f',3.6,()=>g.arc(e*9,-5,5,Math.PI+.2,-.2));l(g,'#3fae8e',3,()=>{g.moveTo(-10,15);g.quadraticCurveTo(0,21,10,15)})}];
const l_=g=>l(g,INK,3,()=>{for(const e of[-1,1]){g.moveTo(e*13,-32);g.lineTo(e*24,0)}}),l_c=g=>l(g,INK,2.6,()=>{for(const y of[7,16]){g.moveTo(-25+y*.2,y);g.lineTo(25-y*.2,y)}});
const GIMNASIO_=[
  (g,w,de)=>{t_(g,'#e8875a',5,()=>g.rect(-1200,-64,2400,13));g.translate(0,-50);VISITA.perezoso(g,w,{})},
  (g,w,de)=>{g.translate(0,-96);g.rotate(vaiven(w,3,.26));l(g,INK,3.6,()=>{for(const e of[-1,1]){g.moveTo(e*26,-60);g.lineTo(e*26,96)}});l(g,INK,11,()=>{g.moveTo(-34,96);g.lineTo(34,96)});l(g,'#ffd64f',4.5,()=>{g.moveTo(-34,96);g.lineTo(34,96)});g.translate(0,94);VISITA.copito(g,w,{b:1,m:1,alza:.9})},
  (g,w,de)=>{t_(g,'#e8875a',5,()=>g.rect(-1200,34,2400,13));for(const [x,c,r] of[[-34,'#ff9d45',22],[14,PAP,17],[48,ROJ,14]]){E(g,c,x,34-r,r,r,0,5);l(g,INK,3,()=>{g.moveTo(x-r,34-r);g.quadraticCurveTo(x,30-r*1.4,x+r,34-r);g.moveTo(x,34-r*2);g.lineTo(x,34)})}g.font='400 21px Boogaloo,"Trebuchet MS",sans-serif';g.fillStyle=PAP;g.textAlign='center';g.fillText('desde 1998',0,66)}];
const TEATRO_=[
  (g,w,de)=>{const b=vaiven(w,2,6);g.translate(0,b);t_(g,'#f4f0ff',5,()=>{g.moveTo(-34,40);g.lineTo(-34,-14);g.bezierCurveTo(-34,-58,34,-58,34,-14);g.lineTo(34,40);for(let q=0;q<4;q++)g.quadraticCurveTo(34-q*17-8.5,40+(q%2?-10:12),34-q*17-17,40);g.closePath()});for(const e of[-1,1])E(g,INK,e*11,-20,4.5,7,0,0);E(g,'#7a1838',0,-1,5,6,0,3);f(g,'#ffb0c4',()=>{g.ellipse(-20,-7,6,4,0,0,7);g.ellipse(20,-7,6,4,0,0,7)});t_(g,ROJ,4.5,()=>g.roundRect(-37,10,74,14,7));t_(g,ROJ,4.5,()=>g.roundRect(13,18,13,30,4))},
  (g,w,de)=>{l(g,'#cdb98a',5,()=>{g.moveTo(0,-140);g.lineTo(0,20)});t_(g,'#7a4a36',5,()=>g.rect(-170,48,340,14));l(g,INK,4,()=>{for(const x of[-150,-75,75,150]){g.moveTo(x,48);g.lineTo(x,8)}g.moveTo(-170,8);g.lineTo(170,8)});g.save();g.translate(-22*de,48);g.scale(de*1.35,1.35);VISITA.miga(g,w,{d:1,h:Math.max(0,vaiven(w,6,1)),m:0});g.restore()},
  (g,w,de)=>{t_(g,'#7a4a36',5,()=>g.rect(-1200,-70,2400,12));for(let q=-2;q<3;q++){g.save();g.translate(q*46,-58);g.rotate(vaiven(w+q,1.4,.08));t_(g,q?'#4b3570':'#6a4d99',4.5,()=>{g.moveTo(-13,0);g.quadraticCurveTo(-19,34,-7,48);g.quadraticCurveTo(0,54,7,48);g.quadraticCurveTo(19,34,13,0);g.closePath()});if(!q){for(const e of[-1,1])E(g,'#fff',e*5,40,4.4,5,0,2.6);for(const e of[-1,1])E(g,INK,e*5,41,1.8,2,0,0)}else l(g,'#2c1c44',3,()=>{for(const e of[-1,1]){g.moveTo(e*3,40);g.lineTo(e*9,40)}});g.restore()}}];
/* de qué color sigue el cielo (o la pared) más arriba de donde se acaba el dibujo del lugar */
const TECHO={parque:['#8ed3ee','#4a9fd6'],azotea:['#7b6bb0','#33326e'],tren:['#6cc5dd','#3a8fc0'],gimnasio:['#2d6f86','#1b4a5e'],teatro:['#2c1c44','#160c28']};
function arriba(g,lug,sec,hw,alto,sube,k,tope){
  const aire=lug==='bala'?PAIS[zona(Core.run,Core.run?.now||0)[1]].c:0,[c0,c1]=aire?[aire[1],aire[0]]:TECHO[lug]||['#7fcdc9','#3b8fb8'],y1=-alto-8,y0=y1-sube-14,L=lug==='gimnasio'?GIMNASIO_:lug==='teatro'?TEATRO_:lug==='bala'?BALA_:AFUERA,n=st.vuelos,fuera=L===AFUERA,q=g.createLinearGradient(0,y1,0,y1-Math.max(260,sube));q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(-hw-10,y0,hw*2+20,sube+24);
  if(lug==='gimnasio')f(g,'#35809a',()=>{for(let x=-hw-20;x<hw+20;x+=64)g.rect(x,y0,32,sube+20)});
  if(fuera&&(lug==='azotea'||sube>250))for(let i=0;i<14;i++){const a=Math.abs(Math.sin(i*12.9)*43758)%1,b=Math.abs(Math.sin(i*78.2)*9631)%1;f(g,`rgba(255,253,242,${(lug==='azotea'?.9:.55)*(.5+.5*Math.sin(sec*3+i))})`,()=>g.arc((a*2-1)*hw,y1-60-b*sube,1.6+a*1.6,0,7))}
  if(fuera)for(let i=0;i<3;i++){const x=(i-1)*hw*.8+vaiven(sec+i*3,.5,14),y=y1-40-i*sube*.3;f(g,'#ffffff66',()=>{g.ellipse(x,y,40,11,0,0,7);g.moveTo(x+34,y-9);g.ellipse(x+14,y-9,20,13,0,0,7)})}
  if(lug==='bala')azotea_(g,sec,hw,y1,sube);
  /* en el teatro brinca por encima del telón: se ve de qué está colgado */
  if(lug==='teatro'){t_(g,'#7a4a36',5,()=>g.rect(-hw-20,y1-8,hw*2+40,16));for(let x=-Math.ceil(hw/44)*44;x<hw+20;x+=44)t_(g,'#ffd64f',3,()=>g.arc(x,y1+10,7,0,7))}
  /* la visita: se queda a un lado, a la altura donde Suelta da la voltereta, y va cambiando de lado */
  const l_ado=n%2?1:-1,z=Math.min(1.25,Math.max(.8,alto/420));g.save();g.globalAlpha=Math.min(1,k*5);g.translate(l_ado*Math.min(hw-92*z,128+hw*.06),-(alto+tope)+Math.min(alto*(alto>520?.36:.42),tope-66*z));g.scale(z,z);L[n%L.length](g,sec,-l_ado);g.restore();g.globalAlpha=1;
}
/* ---------- El tren bala ----------
   Adentro: un vagón con ventanas grandes; afuera el paisaje cambia cada vez que se sale de un túnel, y cada túnel es un ¡alto!
   Al empezar se ve el tren por fuera, la cámara lo alcanza, se mete por la ventana y ahí están los tres. Al final hace lo mismo al revés. */
const VB={x:-1053,w:236,h:112,y:-224}, CREMA='#fff5df', AZU='#2f6bde', AMA='#ffd64f', suave=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
/* cuántos tiempos van: el paisaje corre lo que corre la canción */
const tiempos=(r,sec)=>{if(!r)return calm?1.3:sec*3.6;const t=r.now,i=Math.max(0,r.bars.findLastIndex(b=>b.t<=t)),B=r.bars[i];return calm?1.3:i*4+Math.min(8,(t-B.t)/B.b)};
const zona=(r,t)=>r?.zonas?r.zonas.findLast(z=>z[0]<=t+.01)||r.zonas[0]:[0,'campo',240];
const nubeB=(g,c,x,y,k=1)=>f(g,c,()=>{g.ellipse(x,y,46*k,14*k,0,0,7);g.moveTo(x+38*k,y-10*k);g.ellipse(x+14*k,y-11*k,24*k,17*k,0,0,7);g.moveTo(x+2*k,y-7*k);g.ellipse(x-17*k,y-7*k,18*k,13*k,0,0,7)});
const monte=(g,x,y,c)=>{f(g,c,()=>{g.moveTo(x-250,y);g.quadraticCurveTo(x-90,y-60,x-30,y-168);g.lineTo(x+30,y-168);g.quadraticCurveTo(x+90,y-60,x+250,y)});f(g,'#fff',()=>{g.moveTo(x-60,y-112);g.quadraticCurveTo(x-42,y-140,x-30,y-168);g.lineTo(x+30,y-168);g.quadraticCurveTo(x+42,y-140,x+60,y-112);g.lineTo(x+34,y-124);g.lineTo(x+14,y-108);g.lineTo(x-8,y-124);g.lineTo(x-30,y-106)})};
const letrero=(g,t,x,y,z,c)=>{g.fillStyle=c;g.font=`400 ${z}px Boogaloo,"Trebuchet MS",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)};
/* el talón de un boleto: con sus muescas, su línea punteada y la orilla arrancada */
const talon=(g,x,y,a)=>{
  g.save();g.translate(x,y);g.rotate(a);
  const borde=()=>{g.moveTo(-31,-17);g.lineTo(-17,-17);g.arc(-12,-17,5,Math.PI,0,true);g.lineTo(27,-17);for(const [p,q] of[[21,-11.5],[28,-6],[21.5,-.5],[29,5],[22,10.5],[27,17]])g.lineTo(p,q);g.lineTo(-7,17);g.arc(-12,17,5,0,Math.PI,true);g.lineTo(-31,17);g.closePath()};
  t_(g,AMA,4.5,borde);f(g,ROJ,()=>g.rect(-28.6,-14.6,9,29.2));
  g.setLineDash([3.4,3.6]);l(g,INK,2.4,()=>{g.moveTo(-12,-9.5);g.lineTo(-12,11)});g.setLineDash([]);
  f(g,INK,()=>{for(let i=0;i<10;i++){const w=i*Math.PI/5-Math.PI/2,r=i%2?3.7:8.6;g[i?'lineTo':'moveTo'](5+Math.cos(w)*r,.6+Math.sin(w)*r)}g.closePath()});
  g.restore();
};
const PAIS={
  ciudad:{c:['#6fc3f0','#cdeafd','#fff0c4'],p(g,hw,y,u,pasa,sec){
    E(g,'#fffbe6',hw*.3,-222,24,24,0,0);pasa(2,1100,-160,x=>monte(g,x,y,'#93b6e6'));pasa(3,330,40,(x,k)=>nubeB(g,'#ffffffd0',x,-232+(k%3)*16,.8));
    pasa(8,150,0,(x,k)=>f(g,'#a7c6ea',()=>{const h=[72,108,54,122,84][k%5];g.rect(x-34,y-h,68,h);if(k%3===1)g.rect(x-4,y-h-24,8,26);g.rect(x+40,y-h*.6,46,h*.6)}));
    pasa(26,170,30,(x,k)=>{const h=[62,92,50,78][k%4];f(g,['#5f86d4','#7a73c9','#4f9bc4'][k%3],()=>g.rect(x-42,y-h,84,h));f(g,'#fff2b4',()=>{for(let a=0;a<4;a++)for(let b=0;b<Math.floor(h/22);b++)if((a*7+b*5+k*3)%4)g.rect(x-33+a*18,y-h+10+b*20,10,10)})});
    pasa(75,600,200,(x,k)=>{l(g,INK,5,()=>{for(const e of[-34,34]){g.moveTo(x+e,y);g.lineTo(x+e,y-62)}});t_(g,k%2?ROJ:'#4bb6ae',4,()=>g.roundRect(x-62,y-112,124,54,6));letrero(g,k%2?'¡Ya pasó!':'Atunes Lili',x,y-84,25,PAP)});
    f(g,'#3f5fa8',()=>g.rect(-hw,y-10,hw*2,14))}},
  campo:{c:['#5fbfe0','#c4ecdf','#fff1bd'],p(g,hw,y,u,pasa,sec){
    pasa(2.4,900,120,x=>monte(g,x,y,'#7fa9d8'));pasa(5,300,0,(x,k)=>nubeB(g,'#ffffffd9',x,-236+(k%3)*18,.9));
    pasa(16,320,0,(x,k)=>f(g,'#93d07c',()=>g.ellipse(x,y+8,210,[66,88,54][k%3],0,Math.PI,0)));
    pasa(26,420,150,(x,k)=>{l(g,PAP,7,()=>{g.moveTo(x,y);g.lineTo(x,y-104)});g.save();g.translate(x,y-104);g.rotate(calm?.4:sec*2.6+k);f(g,PAP,()=>{for(let q=0;q<3;q++){const a=q*2.094;g.moveTo(Math.cos(a-.35)*7,Math.sin(a-.35)*7);g.lineTo(Math.cos(a)*50,Math.sin(a)*50);g.lineTo(Math.cos(a+.35)*7,Math.sin(a+.35)*7)}});g.restore();E(g,ROJ,x,y-104,5,5,0,0)});
    pasa(48,640,330,x=>{g.save();g.translate(x,y-2);g.scale(.42,.42);VISITA.vaca(g,sec,{});g.restore()});
    f(g,'#6dbb5e',()=>g.rect(-hw,y-14,hw*2,20));pasa(96,60,0,(x,k)=>{l(g,'#3f8f4a',4,()=>{g.moveTo(x,y+4);g.lineTo(x,y-20-(k%3)*5)});E(g,AMA,x,y-24-(k%3)*5,9,9,0,0);E(g,'#8a4a3a',x,y-24-(k%3)*5,4,4,0,0)})}},
  mar:{c:['#0e5aa6','#1a86c6','#3cbcd0'],p(g,hw,y,u,pasa,sec){
    f(g,'#ffffff1c',()=>{for(let q=-3;q<4;q++){const x=q*170+vaiven(sec+q,.5,20);g.moveTo(x,-290);g.lineTo(x+46,-290);g.lineTo(x-40,y);g.lineTo(x-130,y)}});
    pasa(6,1050,520,x=>{g.save();g.translate(x,-176+vaiven(sec,1,7));f(g,'#7fb4e6',()=>{g.moveTo(-128,6);g.bezierCurveTo(-120,-58,60,-66,96,-8);g.quadraticCurveTo(120,-2,142,-34);g.quadraticCurveTo(152,-4,128,16);g.bezierCurveTo(80,52,-110,56,-128,6)});f(g,'#e6f3ff',()=>{g.moveTo(-126,14);g.quadraticCurveTo(-30,30,60,26);g.bezierCurveTo(0,54,-106,50,-126,14)});E(g,INK,-88,-4,4.6,5.4,0,0);l(g,INK,3,()=>{g.moveTo(-122,14);g.quadraticCurveTo(-104,22,-90,14)});g.restore()});
    pasa(24,260,60,(x,k)=>{const c=['#ffb04a','#ff7fb0','#ffe45c'][k%3];for(let q=0;q<3;q++){const X=x+q*30,Y=-120-(k%4)*30+(q%2)*18+vaiven(sec*3+q+k,1,4);f(g,c,()=>{g.ellipse(X,Y,13,8,0,0,7);g.moveTo(X+10,Y);g.lineTo(X+22,Y-8);g.lineTo(X+22,Y+8)});E(g,INK,X-6,Y-1,1.8,1.8,0,0)}});
    pasa(38,780,240,x=>{g.save();g.translate(x,-124+vaiven(sec,2,6));t_(g,ROJ,4,()=>{g.moveTo(-44,-34);g.quadraticCurveTo(0,-84,44,-34);g.quadraticCurveTo(30,-42,15,-34);g.quadraticCurveTo(0,-42,-15,-34);g.quadraticCurveTo(-30,-42,-44,-34)});l(g,INK,4,()=>{g.moveTo(0,-36);g.lineTo(0,-2)});t_(g,'#b78be0',4,()=>{g.moveTo(-20,22);g.bezierCurveTo(-32,-22,32,-22,20,22);for(let q=0;q<4;q++)g.quadraticCurveTo(20-q*10-5,38+(q%2)*5,10-q*10,22)});for(const e of[-1,1])E(g,'#fff',e*7,4,5,6,0,2.6);for(const e of[-1,1])E(g,INK,e*7-1,5,2,2.6,0,0);g.restore()});
    pasa(74,130,0,(x,k)=>l(g,k%2?'#2c9a86':'#1f7f8a',11,()=>{const h=40+(k%4)*18;g.moveTo(x,y+6);g.bezierCurveTo(x+16+vaiven(sec+k,2,8),y-h*.4,x-14,y-h*.7,x+6+vaiven(sec+k,2,10),y-h)}));
    if(!calm)for(let q=0;q<12;q++){const k=(sec*.5+q*.173)%1,x=((q*211)%(hw*2))-hw+Math.sin(sec*3+q)*5;l(g,'#dff7ff',2.4,()=>g.arc(x,y-k*210,3+q%3*2,0,7))}
    f(g,'#0c4a86',()=>g.rect(-hw,y-6,hw*2,12))}},
  nubes:{c:['#ff8f7c','#ffbf8a','#ffe8b6'],p(g,hw,y,u,pasa,sec){
    E(g,'#fff3c4',-hw*.22,-128,56,56,0,0);g.globalAlpha=.35;E(g,'#fff3c4',-hw*.22,-128,78,78,0,0);g.globalAlpha=1;
    pasa(5,260,0,(x,k)=>nubeB(g,'#ffd7b8',x,-206+(k%3)*22,1));pasa(18,210,50,(x,k)=>nubeB(g,'#fff1de',x,-112+(k%2)*20,1.35));
    // la nube que pide asiento, con su maleta
    pasa(34,900,430,x=>{g.save();g.translate(x,-150+vaiven(sec,2,5));for(const [a,b,c] of[[-30,0,22],[0,-10,28],[30,0,21]])E(g,'#fff',a,b,c,c*.82,0,5);f(g,'#fff',()=>{g.rect(-34,-10,68,20);g.moveTo(26,-8);g.arc(0,-8,26,0,7)});for(const e of[-1,1])E(g,INK,e*9,-8,3,4.4,0,0);l(g,INK,3,()=>{g.moveTo(-6,3);g.quadraticCurveTo(0,8,6,3)});t_(g,'#b8753f',4,()=>g.roundRect(26,10,30,22,4));l(g,INK,3.4,()=>g.arc(41,10,7,Math.PI,0));g.restore()});
    // pájaros con lentes de piloto
    pasa(44,520,120,(x,k)=>{const Y=-196+(k%3)*24+vaiven(sec*2+k,2,6),w=vaiven(sec+k*.3,16,10);g.save();g.translate(x,Y);t_(g,k%2?'#5a86c4':'#e2574c',4,()=>{g.moveTo(-26,0);g.quadraticCurveTo(-8,-15,16,-7);g.quadraticCurveTo(26,0,14,8);g.quadraticCurveTo(-8,13,-26,0)});t_(g,PAP,3.6,()=>{g.moveTo(-6,-3);g.quadraticCurveTo(-14,-20+w,-30,-18+w);g.quadraticCurveTo(-18,-4,2,2)});t_(g,'#ff9d45',3,()=>{g.moveTo(20,-3);g.lineTo(32,1);g.lineTo(19,5)});l(g,INK,8,()=>{g.moveTo(4,-4);g.lineTo(16,-4)});E(g,'#bdf0ff',12,-4,5.4,5,0,3);g.restore()});
    pasa(92,190,0,(x,k)=>nubeB(g,'#ffffff',x,y+2,1.7+(k%3)*.3))}},
  espacio:{c:['#150d3a','#2c1c66','#5a389c'],p(g,hw,y,u,pasa,sec){
    pasa(10,64,0,(x,k)=>E(g,k%5?'#fff':AMA,x,-270+(k*61)%200,1.5+(k%3)*.7,1.5+(k%3)*.7,0,0));
    // la Luna compró boleto
    pasa(12,1000,200,x=>{g.save();g.translate(x,-168);g.scale(.8,.8);VISITA.luna(g,sec,{e:'z',gorro:vaiven(sec,2,.1)});talon(g,50,27,-.16+vaiven(sec,1.6,.05));g.restore()});
    pasa(16,1000,700,x=>{E(g,'#ff9a5c',x,-150,42,42,0,5);l(g,'#e0763a',7,()=>{g.moveTo(x-34,-162);g.quadraticCurveTo(x,-152,x+35,-164);g.moveTo(x-35,-134);g.quadraticCurveTo(x,-122,x+33,-136)});for(const e of[-1,1])l(g,INK,3.4,()=>g.arc(x+e*12,-150,5,.2,Math.PI-.2));l(g,INK,11,()=>g.ellipse(x,-150,66,15,-.22,-.35,Math.PI+.35));l(g,AMA,5,()=>g.ellipse(x,-150,66,15,-.22,-.35,Math.PI+.35))});
    pasa(30,1300,1000,x=>{g.save();g.translate(x,-196+vaiven(sec,3,6));g.scale(.5,.5);AFUERA[2](g,sec,1);g.restore()});
    pasa(150,420,0,(x,k)=>l(g,['#7fe3ff','#ff9be0','#ffe45c'][k%3],4,()=>{const Y=-262+(k*47)%196;g.moveTo(x,Y);g.lineTo(x+110,Y)}));
    f(g,'#2a1a5e',()=>g.rect(-hw,y-4,hw*2,10))}}
};
const pasaCon=(u,hw)=>(v,paso,off,fn)=>{const d=u*v,n0=Math.floor((d-hw-paso-off)/paso);for(let k=n0;k*paso+off<d+hw+paso;k++){const x=k*paso+off-d;if(x>-hw-paso&&x<hw+paso)fn(x,((k%997)+997)%997)}};
/* qué tan metido va en el túnel: [cuánto ha entrado, cuánto ha salido] */
function tunel(r,t){
  if(!r?.zonas||t<r.salida)return null;const i=r.bars.findLastIndex(b=>b.t<=t+.001),B=r.bars[i];if(!B)return null;
  if(B.q==='a'&&r.bars[i-1].q!=='a')return [Math.min(1,(t-B.t)/.2),Math.max(0,(t-(B.t+4*B.b-.1))/.2)];
  if(r.bars[i-1]?.q==='a'){const k=(t-(B.t-.1))/.2;if(k<1)return [1,k]}return null;
}
/* el final: gritan ¡alto! en Marte, se hace el silencio, y como este tren no tiene frenos se sigue de largo.
   x: cuántos compases van del ¡picante! (0 a 2); w: qué tan al doble va; est: qué tanto ha llegado a la estación; antes: ya casi */
function pason(r,t){
  if(!r?.zonas)return {w:0};const p=r.bars.findIndex(b=>b.q==='p'),B=r.bars[p];if(!B||t<r.bars[p-4].t)return {w:0};
  const d=t-B.t,C=4*B.b,L=C*r.bars.filter(b=>b.q==='p').length,A=r.bars[p-1].t-.1;
  return {antes:d<0,est:d<0&&t>=A?(t-A)/(B.t-A):0,x:d/C,seg:d,w:d<0?0:d<L?Math.min(1,d/.1):Math.max(0,1-(d-L)/.45),ups:d>=L};
}
/* Marte: contento cuando te espera, asustado cuando te sigues, y corriendo para alcanzarte */
function marteCara(g,X,Y,r,modo,sec){
  g.save();g.translate(X,Y);g.scale(r/100,r/100);
  if(modo==='corre'){const a=sec*34;for(const e of[0,Math.PI]){const x=Math.sin(a+e)*46,y=100+Math.max(0,Math.cos(a+e))*-20;l(g,INK,20,()=>{g.moveTo(Math.sin(a+e)*14,80);g.lineTo(x,y+34)});l(g,'#e8643c',9,()=>{g.moveTo(Math.sin(a+e)*14,80);g.lineTo(x,y+34)});t_(g,PAP,6,()=>g.ellipse(x+9,y+38,20,10,0,0,7))}g.rotate(.12)}
  t_(g,'#e8643c',7,()=>g.arc(0,0,100,0,7));f(g,'#c94a2a',()=>{for(const [a,b,c] of[[-60,-38,17],[54,-62,12],[66,34,18],[-40,62,14]]){g.moveTo(a+c,b);g.ellipse(a,b,c,c*.8,0,0,7)}});
  if(modo==='feliz'){for(const e of[-1,1])l(g,INK,8,()=>g.arc(e*30,-8,15,Math.PI*1.12,Math.PI*1.88));t_(g,'#7a1f18',6,()=>{g.moveTo(-24,16);g.quadraticCurveTo(0,20,24,16);g.quadraticCurveTo(18,48,0,48);g.quadraticCurveTo(-18,48,-24,16);g.closePath()});for(const e of[-1,1])E(g,'#ff9f86',e*56,14,13,8,0,0)}
  else{const m=modo==='corre'?6:-6;for(const e of[-1,1]){E(g,'#fff',e*28,-14,17,21,0,6);E(g,INK,e*28+m,-14,6,8,0,0)}t_(g,'#7a1f18',6,()=>g.ellipse(0,34,modo==='corre'?17:12,modo==='corre'?11:17,0,0,7));if(modo==='corre')for(const q of[0,1,2]){const k=(sec*3+q/3)%1;E(g,'#9be4ff',-96-k*70,-50-q*22-k*20,9*(1-k*.6),12*(1-k*.6),.6,4)}}
  g.restore();
}
const anden=hw=>hw>228?[Math.min(240,hw-62),-166,80]:[70,-163,45];
/* la estación, quieta: aquí es donde uno cree que ya llegó */
function estacion(g,hw,e,sec){
  const k=1-(1-Math.min(1,e*1.5))**3,D=(1-k)*(hw+260),[X,Y,r]=anden(hw),gr=g.createLinearGradient(0,-300,0,-60);gr.addColorStop(0,'#150d3a');gr.addColorStop(1,'#5a389c');g.fillStyle=gr;g.fillRect(-hw,-300,hw*2,250);
  for(let q=0;q<34;q++)E(g,q%5?'#fff':AMA,((q*137+D*.3)%(hw*2))-hw,-290+(q*61)%200,1.6+(q%3)*.6,1.6+(q%3)*.6,0,0);
  t_(g,'#c94a2a',5,()=>g.rect(-hw-10+D,-86,hw*2+20,40));l(g,AMA,4,()=>{g.moveTo(-hw+D,-79);g.lineTo(hw+D,-79)});
  if(hw>228){const S=Math.max(-234,-hw+80)+D;l(g,INK,7,()=>{for(const e of[-46,46]){g.moveTo(S+e,-84);g.lineTo(S+e,-176)}});t_(g,ROJ,5,()=>g.roundRect(S-72,-232,144,56,8));letrero(g,'MARTE',S,-203,40,PAP)}
  marteCara(g,X+D,Y+(calm?0:vaiven(sec,9,3)),r,'feliz',sec);
}
/* y aquí es donde no: se pasa todas las estaciones */
const PASADAS=['JÚPITER','SATURNO','URANO','NEPTUNO','PLUTÓN','FIN DEL MAPA'];
function marte(g,hw,Q,sec){
  const {x,w}=Q,[X0,Y0,r0]=anden(hw);g.save();g.globalAlpha=x<1?1:w;f(g,'#1a0b45',()=>g.rect(-hw,-300,hw*2,250));g.globalAlpha=1;
  l(g,'#ffffffd0',3.4,()=>{for(let q=0;q<30;q++){const L=(90+(q*53)%170)*w,Y=-292+(q*89)%236,X=hw+200-((x*5200*(1+(q%4)*.3)+q*271)%(hw*2+460));g.moveTo(X,Y);g.lineTo(X+L,Y)}});
  for(const [c,o] of[['#7fe3ff',0],['#ff9be0',1],['#ffe45c',2]])l(g,c,5,()=>{for(let q=0;q<5;q++){const Y=-280+((q*3+o)*61)%220,X=hw+300-((x*7400+(q*3+o)*433)%(hw*2+700));g.moveTo(X,Y);g.lineTo(X+240*w,Y)}});
  // Marte se queda atrás…
  const X=X0-(X0+hw+r0+30)*(Q.seg/.42)**2;if(X>-hw-r0-20)marteCara(g,X,Y0,r0,'susto',sec);
  // …y en el segundo compás casi los alcanza
  if(x>.95&&x<2.2){const k=Math.sin(Math.PI*Math.min(1,(x-.95)/1.15))**.7,A=hw>228?-198:-64;marteCara(g,-hw-70+(A+hw+70)*k,-150-Math.abs(Math.sin(sec*17))*9,hw>228?46:34,'corre',sec)}
  const V=hw*5+900;PASADAS.forEach((n,q)=>{const S=hw+170+(q+.35)*V/3-x*V;if(S<-hw-130||S>hw+130)return;const a=q===5?98:82;l(g,INK,7,()=>{for(const e of[-46,46]){g.moveTo(S+e,-50);g.lineTo(S+e,-120)}});t_(g,q%2?'#4bb6ae':ROJ,5,()=>g.roundRect(S-a,-176,a*2,62,8));letrero(g,n,S,-144,q===5?32:38,PAP)});
  g.restore();
}
/* lo que se ve por la ventana: el paisaje, o el túnel si la cuerda está detenida */
function ventana(g,hw,r,sec,u,t,T){
  const z=zona(r,t),P=PAIS[z[1]],y=-60,k=g.createLinearGradient(0,-300,0,y);P.c.forEach((c,i)=>k.addColorStop(i/2,c));g.fillStyle=k;g.fillRect(-hw,-300,hw*2,250);P.p(g,hw,y,u,pasaCon(u,hw),sec);
  if(!calm)l(g,'#ffffff8c',3,()=>{const n=4+(z[2]-200)/8,L=hw*2+300;for(let q=0;q<n;q++){const v=1.5+(q%4)*.3,x=hw+150-((u*v*74+q*487)%L),Y=-256+(q*71)%180;g.moveTo(x,Y);g.lineTo(x+70+(q%3)*46,Y)}});
  const Q=pason(r,t);if(Q.est)estacion(g,hw,calm?1:Q.est,sec);if(Q.w>0&&!calm)marte(g,hw,Q,sec);
  if(!T)return;const an=hw*2+60,x0=hw+30-an*T[0],x1=hw+30-an*T[1];if(x1<=x0)return;g.save();g.beginPath();g.rect(x0,-300,x1-x0,250);g.clip();f(g,'#1d2140',()=>g.rect(-hw-60,-300,hw*2+120,260));f(g,'#2b3160',()=>g.rect(-hw-60,-94,hw*2+120,50));
  const pa=pasaCon(u,hw);pa(130,105,0,x=>f(g,'#39407a',()=>g.rect(x,-300,9,250)));pa(130,210,50,x=>{f(g,'#ffe49a55',()=>g.ellipse(x,-226,74,26,0,0,7));f(g,'#fff1c0',()=>g.roundRect(x-34,-233,68,12,6))});g.restore();for(const x of[x0,x1])if(Math.abs(x)<hw+20)l(g,'#8d97c4',12,()=>{g.moveTo(x,-300);g.lineTo(x,-50)});
}
function maleta(g,x,y,w,h,c,a=0){g.save();g.translate(x,y);g.rotate(a);l(g,INK,5,()=>g.arc(0,-h,8,Math.PI,0));t_(g,c,4.5,()=>g.roundRect(-w/2,-h,w,h,6));l(g,INK,3,()=>{for(const e of[-1,1]){g.moveTo(e*w*.28,-h);g.lineTo(e*w*.28,0)}});g.restore()}
function bala(g,V,sec,hw,alto,r){
  const t=r?r.now:0,u=tiempos(r,sec),z=zona(r,t),flota=z[1]==='espacio'&&r&&!calm?suave((t-z[0])/1.5):0,T=tunel(r,t),osc=T?Math.max(0,Math.min(1,T[0]-T[1])):0,fz=pason(r,t),tr=calm?0:Math.sin(u*Math.PI*2)*(.8+fz.w*2.4);
  ventana(g,hw,r,sec,u,t,T);g.save();g.translate(0,tr);
  // la pared, con las ventanas recortadas
  const P=316,n=Math.ceil(hw/P)+1,hoyo=()=>{for(let k=-n;k<=n;k++)g.roundRect(k*P-P/2+13,-266,P-26,190,30)};g.fillStyle=CREMA;g.beginPath();g.rect(-hw-10,-alto-30,hw*2+20,alto+30);hoyo();g.fill('evenodd');l(g,'#d9c9a6',12,hoyo);l(g,INK,4.5,hoyo);
  f(g,'#ffffff2e',()=>{for(let k=-n;k<=n;k++){const x=k*P;g.moveTo(x-104,-262);g.lineTo(x-66,-262);g.lineTo(x-112,-80);g.lineTo(x-136,-80);g.lineTo(x-136,-140);g.closePath()}});
  f(g,AZU,()=>g.rect(-hw-10,-70,hw*2+20,9));
  // el techo: luz corrida, y si hay espacio, tragaluces y portaequipaje
  f(g,'#e6ecf8',()=>g.rect(-hw-10,-alto-30,hw*2+20,alto-268));l(g,INK,4,()=>{g.moveTo(-hw-10,-298);g.lineTo(hw+10,-298)});f(g,'#fff',()=>g.rect(-hw-10,-294,hw*2+20,9));
  if(alto>430){const y=-alto*.5-86;for(let k=-1;k<2;k++){const X=k*190,c=g.createLinearGradient(0,y-90,0,y+60),Q=PAIS[z[1]].c;c.addColorStop(0,osc>.5?'#1d2140':Q[0]);c.addColorStop(1,osc>.5?'#2b3160':Q[1]);g.save();g.beginPath();g.roundRect(X-82,y-84,164,132,24);g.fillStyle=c;g.fill();g.clip();if(osc<.5)pasaCon(u,130)(30,170,k*60,(x,q)=>z[1]==='espacio'?E(g,'#fff',X+x,y-60+(q*37)%100,2+fz.w*46,2,0,0):nubeB(g,'#ffffffc0',X+x,y-44+(q*37)%80,.7));g.restore();l(g,'#c3cde2',11,()=>g.roundRect(X-82,y-84,164,132,24));l(g,INK,4,()=>g.roundRect(X-82,y-84,164,132,24))}
    const yr=-alto*.5+4;l(g,INK,11,()=>{g.moveTo(-hw,yr);g.lineTo(hw,yr)});l(g,'#b8c3da',4,()=>{g.moveTo(-hw,yr);g.lineTo(hw,yr)});[[-150,54,34,'#e8503a'],[-84,40,26,'#8a5fd0'],[70,60,38,'#4bb6ae'],[146,42,46,'#ffb04a']].forEach(([x,w,h,c],i)=>maleta(g,x-flota*vaiven(sec+i,.7,10),yr-6-flota*(16+i*7+vaiven(sec+i,1.3,6)),w,h,c,flota*vaiven(sec+i*2,.9,.3)))}
  // el letrero: la velocidad es la de la canción
  t_(g,'#1c2438',4.5,()=>g.roundRect(-78,-316,156,29,7));letrero(g,fz.antes?'MARTE':fz.ups?'¡UPS!':fz.w?`${z[2]*2} km/h`:osc>.5?'TÚNEL':r?.zonas&&t<r.salida?'¡BUEN VIAJE!':`${z[2]} km/h`,0,-300.5,22,AMA);g.restore();
  suelo(g,V,hw,'#7787c9','#6474b5');l(g,'#6474b5',4,()=>{const m=Math.ceil(hw/70)+1;for(let q=-m;q<=m;q++){g.moveTo(q*70,-50);g.lineTo(q*142,V.H)}});g.globalAlpha=.8;l(g,'#ffe9a8',4,()=>g.ellipse(0,34,205,50,0,0,7));g.globalAlpha=1;
  // los asientos: una fila pegada a la pared y otra más cerca, con el pasillo libre en medio para brincar. En el espacio los pasajeros se despegan
  const butaca=(x,y,k,c,c2,q,n)=>{const b=flota*(26+vaiven(sec+n,1.1,9));g.save();g.translate(x,y);g.scale(k,k);sombra(g,1.3);t_(g,c,5,()=>g.roundRect(-46,-128,92,124,20));t_(g,PAP,4,()=>g.roundRect(-30,-126,60,30,9));if(q){g.save();g.translate(0,-22-b);g.rotate(flota*vaiven(sec+n*2,.8,.12));const [w,h]={vaca:[-.62,.62],copito:[.86,.86],miga:[1.1,1.1],perezoso:[.5,.5]}[q]||[1,1];if(q==='maleta')maleta(g,0,0,44,40,'#ffb04a');else{if(q==='perezoso')g.translate(0,-98);g.scale(n<0?w:Math.abs(w)*(q==='vaca'?-1:1),h);VISITA[q](g,sec+n,{b:0,m:1,h:0,d:n<0?1:-1})}g.restore()}t_(g,c2,5,()=>g.roundRect(-52,-34,104,34,12));l(g,INK,9,()=>{for(const q of[-34,34]){g.moveTo(q,2);g.lineTo(q,9)}});g.restore()};
  const A1=['#c9574f','#a5433d'],A2=['#4f97a6','#3a7886'],B1=[ROJ,'#c23a27'],B2=['#4bb6ae','#2f918a'],xa=Math.min(hw-34,290);
  for(const e of[-1,1])for(let k=0;k<8;k++){const x=196+k*88;if(x-40>hw)break;butaca(e*x,-34,.74,...((k+(e>0))%2?A2:A1),e<0?[,'miga',,'copito',,'miga',,][k]:[,'perezoso',,'miga',,'copito',,][k],e*(k+2))}
  if(hw>228)for(const e of[-1,1])for(let k=0;k<6;k++){const x=xa+k*124;if(x-50>hw)break;butaca(e*x,-2,1,...((k+(e>0))%2?B2:B1),e<0?['vaca',,'copito',,'miga',][k]:['copito',,'vaca',,'miga',][k],e*(k+1))}
  if(osc>.02){g.fillStyle=`rgba(29,33,64,${.34*osc})`;g.fillRect(-hw-10,-alto-30,hw*2+20,alto+30+V.H)}
}
LUGAR.bala=bala;
/* el tren por fuera. (0,0) es la punta, a la altura del riel; corre hacia la derecha. pinta: lo que se ve por la ventana de en medio del primer vagón */
const cabina=g=>{g.moveTo(-392,-236);g.bezierCurveTo(-320,-232,-290,-192,-236,-172);g.lineTo(-392,-172);g.closePath()};
function porFuera(g,x0,x1,sec,pinta){
  const Y=-250,B=-46,marco=x=>g.roundRect(x-VB.w/2,VB.y,VB.w,VB.h,26);
  for(let c=0;c<5;c++){
    const a=-620-c*880,b=a-866;if(a<x0-60||b>x1+60)continue;
    f(g,INK,()=>{for(let q=0;q<3;q++)g.roundRect(b+90+q*300,-50,120,24,8)});for(let q=0;q<3;q++)for(const e of[26,92])E(g,'#5a6484',b+90+q*300+e,-20,19,19,0,5);
    t_(g,'#fffdf7',6,()=>g.roundRect(b,Y,866,204,14));f(g,AZU,()=>g.rect(b+3,-104,860,28));f(g,AMA,()=>g.rect(b+3,-72,860,7));f(g,'#c9d3ea',()=>g.rect(b+3,-62,860,13));if(c)t_(g,'#8d97b4',5,()=>g.rect(a-1,Y+16,16,174));
    // en cada ventana va alguien
    for(let q=0;q<3;q++){const x=a-433+(q-1)*272,k=c*3+q;if(x+VB.w<x0||x-VB.w>x1)continue;g.save();g.beginPath();marco(x);if(!c&&q===1){g.clip();pinta()}else{g.fillStyle='#ffe9b0';g.fill();g.clip();f(g,'#f3d690',()=>g.rect(x-120,VB.y+74,240,40));const m=['miga',,'perezoso','vaca','copito','miga','vaca','copito'][k%8]||'copito';g.translate(x,VB.y+(m==='perezoso'?-10:m==='miga'?116:112));g.scale(...{vaca:[.6,.6],copito:[.98,.98],miga:[1.25,1.25],perezoso:[.62,.62]}[m]);VISITA[m](g,sec+k,{b:0,m:1,h:0,d:1})}g.restore();l(g,'#c9d3ea',11,()=>marco(x));l(g,INK,5,()=>marco(x))}
  }
  if(x1<-640)return;
  f(g,INK,()=>{g.roundRect(-600,-50,150,24,8);g.roundRect(-250,-50,120,24,8)});for(const e of[-570,-482,-226,-154])E(g,'#5a6484',e,-20,19,19,0,5);
  t_(g,'#fffdf7',6,()=>{g.moveTo(-634,B);g.lineTo(-634,Y);g.lineTo(-430,Y);g.bezierCurveTo(-300,Y,-270,-176,-120,-132);g.bezierCurveTo(-30,-106,0,-84,0,-66);g.quadraticCurveTo(0,B,-34,B);g.closePath()});
  f(g,AZU,()=>{g.moveTo(-631,-104);g.lineTo(-250,-104);g.quadraticCurveTo(-120,-104,-10,-78);g.lineTo(-3,-68);g.quadraticCurveTo(-120,-78,-250,-76);g.lineTo(-631,-76)});f(g,AMA,()=>{g.moveTo(-631,-72);g.lineTo(-250,-72);g.quadraticCurveTo(-120,-74,-6,-62);g.lineTo(-10,-57);g.quadraticCurveTo(-130,-67,-250,-65);g.lineTo(-631,-65)});
  // quien maneja va dormido… con los ojos abiertos
  t_(g,'#8fd8ff',5,()=>cabina(g));g.save();g.beginPath();cabina(g);g.clip();g.translate(-346,-170);t_(g,'#d3ab93',5,()=>g.ellipse(0,-14,26,24,0,0,7));for(const e of[-9,9])E(g,'#fff',e+3,-16,6,7,0,3);for(const e of[-9,9])E(g,INK,e+5,-15,2.4,3,0,0);t_(g,AZU,5,()=>{g.moveTo(-28,-26);g.quadraticCurveTo(-2,-62,26,-26);g.closePath()});g.restore();l(g,INK,5,()=>cabina(g));
  // la cara: un faro con párpado, chapita y sonrisa
  E(g,'#ffb7c4',-150,-117,13,7,.12,0);E(g,'#fff6c9',-88,-106,16,10,.3,5);l(g,INK,6,()=>{g.moveTo(-108,-120);g.quadraticCurveTo(-90,-125,-71,-107)});l(g,INK,5,()=>{g.moveTo(-96,-56);g.quadraticCurveTo(-50,-46,-14,-60)});
}
/* los tiempos de la entrada, en segundos. corta: desde dónde empieza si ya se vio */
const TI={llega:1.75,junto:4.2,entra:4.05,dentro:5.75,corta:3.95};
/* la entrada y la salida. Regresa false cuando toca ver el vagón normal */
function viaje(g,V,o){
  const r=o.run,t=r.now,fin=r.bars.at(-1).t+.4,sale=t>fin;if(t>=TI.dentro&&!sale)return false;if(calm&&(t>=TI.entra||sale))return false;
  const {W,H}=V,sec=o.sec,sE=Math.max(.56,Math.min(1.4,H/620,W/620)),cy=H*.6,Zf=Math.max(W/VB.w,H/VB.h)*1.12,xv=VB.x,yv=VB.y+VB.h/2;
  // cam: qué punto del tren queda al centro. Z: aumento. pv: qué tan pegados a la ventana estamos
  let cam,Z,pv,alza=0;
  if(!sale){const k=suave((t-TI.llega)/(TI.junto-TI.llega));cam=calm?-560:1250+(xv-1250)*k;pv=calm?0:suave((t-TI.entra)/(TI.dentro-TI.entra));Z=calm?sE*.8:sE*(.86+.14*k)*(Zf/sE)**pv}
  else{const q=t-fin,k=Math.max(0,q-1.05);pv=1-suave(q/1.05);Z=sE*(Zf/sE)**pv*(1-.35*suave((q-.9)/1.2));cam=xv-k*k*11000;alza=k*k*330}
  const yc=yv+(-112-yv)*(1-suave(pv*1.6)),u=calm?1.3:sale?tiempos(r,sec)+(t-fin)*4:Math.max(0,t-TI.llega)**2*1.5,hw=W/2/Z+20,zn=PAIS[sale?'espacio':'ciudad'];
  // el paisaje crece menos que el tren: está lejos
  const Zp=sE*(1+.5*pv),hp=W/2/Zp+20,al=cy/Zp+10,bj=(H-cy)/Zp+10,gr=g.createLinearGradient(0,-al,0,90);g.save();g.translate(W/2,cy);g.scale(Zp,Zp);zn.c.forEach((c,i)=>gr.addColorStop(i/2,c));g.fillStyle=gr;g.fillRect(-hp,-al,hp*2,al+bj);g.translate(0,sale?40:120);const pa=pasaCon(u*1.2,hp);zn.p(g,hp,-60,u*1.2,(v,paso,off,fn)=>{if(!sale||paso<1000)return pa(v,paso,off,fn);let q;pa(v,paso,off,(x,k)=>{if(!q||Math.abs(x)<Math.abs(q[0]))q=[x,k]});q&&fn(...q)},sec);
  if(!sale)f(g,'#6dbb5e',()=>g.rect(-hp,-60,hp*2,bj+120));else{f(g,zn.c[2],()=>g.rect(-hp,-58,hp*2,bj+120));for(let q=0;q<26;q++)E(g,'#fff',((q*173+400-u*9)%(hp*2)+hp*2)%(hp*2)-hp,-40+(q*67)%Math.max(80,bj+40),1.8,1.8,0,0)}g.restore();
  g.save();g.translate(W/2,cy+(H/2-cy)*suave(pv*1.4)-alza*Z);g.scale(Z,Z);if(alza)g.rotate(-Math.min(.16,alza*.0009));g.translate(-cam,-yc);
  if(!sale){ // el viaducto
    const d=calm?0:u*620,p=460,x0=cam-hw,x1=cam+hw;for(let k=Math.floor((x0+d)/p)-1;k*p-d<x1+p;k++){const x=k*p-d;t_(g,'#d8c7a4',6,()=>{g.moveTo(x,14);g.lineTo(x,900);g.lineTo(x+70,900);g.lineTo(x+70,170);g.quadraticCurveTo(x+70,66,x+p/2+35,66);g.quadraticCurveTo(x+p,66,x+p,170);g.lineTo(x+p,14);g.closePath()})}t_(g,'#efe2c4',6,()=>g.rect(x0-60,0,hw*2+120,26));l(g,'#7d86a4',7,()=>{g.moveTo(x0-60,-1);g.lineTo(x1+60,-1)});
    // unas piedritas que tiemblan antes de que llegue
    if(!calm&&t<3)for(let q=0;q<7;q++){const tb=Math.max(0,Math.min(1,(t-.9)/1.2)),x=cam-300+q*100;E(g,'#fffdf2',x,-8-Math.abs(Math.sin(t*26+q))*16*tb,6,5,0,3)}}
  else if(!calm)for(const [c,y] of[['#ff6f6f',-214],['#ffb04a',-186],['#ffe45c',-158],['#7ed98a',-130],['#6cb8ff',-102],['#a98cff',-74]])f(g,c,()=>g.rect(-10400,y,5390,29));
  porFuera(g,cam-hw,cam+hw,sec,()=>{const s=Math.max(.3,Math.min(1.6,W/424,(V.floor-V.top)/300));g.translate(xv,yv);g.scale(1/Zf,1/Zf);g.translate(-W/2,-H/2);escena(g,V,o,VB.w*Zf/2/s+8)});
  // el reflejo del vidrio se quita al ir entrando
  if(pv<1){g.save();g.globalAlpha=.3*(1-pv);g.beginPath();g.roundRect(xv-VB.w/2,VB.y,VB.w,VB.h,26);g.clip();f(g,'#fff',()=>{for(const [a,b] of[[-60,34],[-8,14]]){g.moveTo(xv+a,VB.y+120);g.lineTo(xv+a+60,VB.y);g.lineTo(xv+a+60+b,VB.y);g.lineTo(xv+a+b,VB.y+120);g.closePath()}});g.restore()}
  if(!calm&&(t>2.2||sale))l(g,'#ffffffa8',4,()=>{for(let q=0;q<9;q++){const x=cam+hw-((sec*2300+q*377)%(hw*2+400)),y=-300+(q*83)%300;g.moveTo(x,y);g.lineTo(x+150,y)}});
  g.restore();
  // se pierde a lo lejos y deja un brillo
  if(sale){const q=t-fin-1.85;if(q>0&&q<.5){const k=Math.sin(q/.5*Math.PI),x=W*.84,y=H*.2,R=Math.min(W,H)*.09*k;f(g,'#fff6c4',()=>{for(let i=0;i<8;i++){const a=i*Math.PI/4,R1=i%2?R*.24:R;g[i?'lineTo':'moveTo'](x+Math.cos(a)*R1,y+Math.sin(a)*R1)}g.closePath()})}}
  return true;
}
/* en el brinco grande se asoma por el techo: ahí van los que no alcanzaron asiento. El viento siempre pega hacia la izquierda */
const lentes=(g,x,y,k=1)=>{l(g,INK,9*k,()=>{g.moveTo(x-20*k,y);g.lineTo(x+20*k,y)});for(const e of[-1,1])E(g,'#bdf0ff',x+e*9*k,y,8*k,7*k,0,3.6)};
const banda=(g,x,y,c,w,n=62)=>t_(g,c,4.5,()=>{const b=vaiven(w,19,8),d=vaiven(w+.1,19,12);g.moveTo(x,y-6);g.quadraticCurveTo(x-n*.5,y-14+b,x-n,y-4+d);g.lineTo(x-n+3,y+9+d);g.quadraticCurveTo(x-n*.5,y+b,x,y+8);g.closePath()});
const BALA_=[
  (g,w)=>{g.translate(0,46);g.rotate(-.12+vaiven(w,17,.02));banda(g,-8,-50,ROJ,w);g.scale(1.1,1.1);VISITA.copito(g,w,{b:1,m:1,alza:.5});lentes(g,2,-66,.9)},
  (g,w)=>{l(g,INK,11,()=>{g.moveTo(40,54);g.lineTo(40,-42)});l(g,'#b8c3da',5,()=>{g.moveTo(40,54);g.lineTo(40,-42)});g.translate(40,-36);g.rotate(1.42+vaiven(w,15,.07));g.scale(.86,.86);VISITA.perezoso(g,w,{})},
  (g,w)=>{const x=-20+vaiven(w,5,8),y=-16+vaiven(w,7,9);l(g,INK,3,()=>{g.moveTo(64,54);g.quadraticCurveTo(40,20,x+24,y+6)});g.save();g.translate(x,y);g.rotate(.5+vaiven(w,9,.09));t_(g,AMA,5,()=>{g.moveTo(0,-52);g.lineTo(40,0);g.lineTo(0,46);g.lineTo(-40,0);g.closePath()});l(g,INK,3,()=>{g.moveTo(0,-52);g.lineTo(0,46);g.moveTo(-40,0);g.lineTo(40,0)});g.translate(2,32);g.scale(1.05,1.05);VISITA.miga(g,w,{d:1,h:1,m:1});g.restore()},
  (g,w)=>{g.translate(4,50);g.rotate(-.08+vaiven(w,16,.015));banda(g,-22,-52,'#4bb6ae',w,70);g.scale(-.74,.74);VISITA.vaca(g,w,{});g.scale(-1,1);lentes(g,38,-112,1.25);maleta(g,-78,2,46,38,'#8a5fd0')}];
/* el techo del vagón y el cielo que toque */
function azotea_(g,sec,hw,y1,sube){
  l(g,'#ffffff9c',4,()=>{for(let q=0;q<9&&!calm;q++){const x=hw-((sec*1900+q*311)%(hw*2+300)),y=y1-34-(q*67)%Math.max(60,sube);g.moveTo(x,y);g.lineTo(x+130,y)}});
  t_(g,'#fffdf7',6,()=>g.rect(-hw-20,y1-16,hw*2+40,30));f(g,AZU,()=>g.rect(-hw-20,y1-3,hw*2+40,8));t_(g,'#26304f',5,()=>g.roundRect(-66,y1-24,132,16,7));t_(g,'#e6ecf8',5,()=>{g.moveTo(66,y1-20);g.lineTo(112,y1-66);g.lineTo(122,y1-58);g.lineTo(80,y1-14);g.closePath()});
}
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
/* el tren bala empieza y termina por fuera; lo demás siempre es la escena normal */
function draw(g,V,o){mover(o);if(o.run?.L.id==='bala'&&viaje(g,V,o))return;escena(g,V,o)}
function escena(g,V,o,hw2=0){
  const {W,H}=V,r=o.run,t=r?r.now:0,sec=o.sec;
  const s=VE.s=Math.max(.3,Math.min(1.6,W/424,(V.floor-V.top)/(r?300:306))),cx=VE.cx=W/2,hw=Math.max(W/2/s+4,hw2),mal=(now()-st.mal)/1000,base=V.floor-(r?0:12);VE.y=base;
  g.save();g.translate(cx+(calm||mal>.22?0:Math.sin(sec*80)*4*(1-mal/.22)),base);g.scale(s,s);
  const lug=r?r.secs?.findLast(q=>q.t<=t+.02)?.n||r.L.id:G.levels[o.look]?.id;
  /* en el brinco grande la cámara sube con ella: baja todo menos Suelta */
  const vu=(now()-st.hit)/1000/st.dur,kc=SUBE&&r&&st.big&&!calm&&vu<1&&mal>.4?camara(vu):0,tope=(base/s*.42+80)*Math.min(1,st.dur/.8)*(lug==='teatro'?1.24:1),sube=kc*tope;
  g.translate(0,sube);(LUGAR[lug]||patio)(g,V,sec,hw,base/s,r);if(sube>1)arriba(g,lug,sec,hw,base/s,sube,kc,tope);
  // en el menú la cuerda gira sola y Suelta brinca
  const per=.62,fi=r?fase(r,t):2*Math.PI*((sec%per)/per),pos=((fi%(2*Math.PI))+2*Math.PI)%(2*Math.PI),enr=mal<.36,B=r?r.bars.findLast(b=>b.t<=t+.001)||r.bars[0]:null,para=B&&(B.q==='a'||B.q==='f');
  const qf=Math.round(pos/(Math.PI/4))*Math.PI/4,mano=(a,R)=>[Math.sin(a)*-R*.5,Math.cos(a)*R];
  const kT=.8,xT=-153,xP=153,a1=mano(qf,13),a2=mano(pos+.22,15),HL=[RO.L[0]+a1[0],RO.L[1]+a1[1]],HR=[RO.R[0]+a2[0],RO.R[1]+a2[1]];
  const av=r?r.av.findLast(a=>a[0]<=t+.02):null,gri=av&&t<av[2]-.1&&t>=av[0]-.02,ver=r?r.letra.findLast(q=>q[0]<=t):null,ca=r?gri||(ver?.[2]?t<ver[2]-.1:ver&&t-ver[0]<(B?B.b*3.8:2)&&B&&t-B.t<B.b*(B.q==='p'?4:3.9)&&ver[0]>=B.t-.01):sec%5<3,boca=ca&&Math.sin(sec*(gri?24:20))>-.2;
  for(const [x,F] of[[xT,(q)=>tieso(q,sec,{mano:[(HL[0]-xT)/kT,(HL[1]+4)/kT],f:pos,p:Math.floor(pos/(Math.PI/2)),mood:enr?-1:gri?1:0,canta:gri&&boca})],[xP,(q)=>prisa(q,sec,{mano:[(xP-HR[0])/kT,(HR[1]+4)/kT],lado:-1,quieta:para,mood:enr?-1:0,canta:boca})]]){g.save();g.translate(x,-4);g.scale(kT,kT);sombra(g);F(g);g.restore()}
  // Suelta
  const y=(now()-st.hit)/1000,D=st.dur,men=(sec%per)/per;let h=0,gr=0,alto=26;if(r){if(y<D){h=st.big?Math.sin(Math.PI*y/D)**.8:Math.sin(Math.PI*y/D)**.7;alto=st.big?150:st.q==='t'?66:st.q==='c'?20:26;if(st.big&&!calm)gr=Math.PI*2*Math.min(1,Math.max(0,(y/D-.12)/.76))}}else h=men<.62?Math.sin(Math.PI*men/.62)**.7:0;
  const ag=r?(()=>{const n=r.notes.find(n=>!n.s&&n.t>t);return n&&n.t-t<.11&&h<.05?1-(n.t-t)/.11:0})():men>.84?(men-.84)/.16:0,mood=enr?-1:(now()-st.bufa)/1000<.95&&h<.3?-2:st.big&&h>.2?1:0,detras=Math.sin(pos)>0;
  if(!enr&&detras)cuerda(g,pos,[HL,HR],false);
  g.save();g.translate(0,0);sombra(g,1-h*.35*(st.big?1.4:1));g.translate(0,-h*alto-sube+kc*30);g.scale(.84,.84);const Q=r&&B?B.q:'n';st.lado+=((Q==='r'?-1:1)-st.lado)*Math.min(1,o.dt*22);if(!calm)g.scale(Math.abs(st.lado)<.12?.12:st.lado,1);if(Q==='z'&&!calm&&!st.big)g.rotate((st.k%2?1:-1)*.17*h);suelta(g,sec,{h:Math.min(1,h*(st.big?1:.8)),mood:mood||(Q==='t'&&h>.2?1:0),ag,gr,cojo:Q==='c'&&!st.big});g.restore();
  if(enr){const P=()=>{g.moveTo(...HL);g.quadraticCurveTo(-52,4,-20,-8);g.moveTo(20,-6);g.quadraticCurveTo(52,8,...HR)},Q=()=>{for(const [a,b] of[[-10,25],[-21,23],[-31,20]]){g.moveTo(b,a);g.ellipse(0,a,b,7,.12*(a%3),0,7)}};for(const [c,w] of[[INK,12],['#fff3c4',5.4]]){l(g,c,w,P);l(g,c,w,Q)}}
  else if(!detras)cuerda(g,pos,[HL,HR],true);
  if(lug==='teatro'){const S0=r?.secs?.findLast(q=>q.t<=t+.02),cie=r&&(S0?t>S0.t+4*B.b:t>(r.bars[10]?.t??0)&&t<r.bars.at(-1).t-.1);st.telon+=((cie?1:0)-st.telon)*Math.min(1,o.dt*2.2);telon(g,V,sec,hw,base/s,st.telon)}else st.telon=0;
  if(gri&&Core.set.guide&&!r.L.ciego)globo(g,av,t,kc*Math.max(0,160-sube));
  part(g);g.restore();
}
/* el grito del que da vuelta a la cuerda, con una sílaba a la vez */
function globo(g,a,t,baja){ // baja: en un brinco corto el globo se quita de encima de Suelta
  const T=TX[a[1]],k=Math.min(1,(t-a[0]+.02)/.09),c={tortuga:'#a5d98a',cojito:'#ffb26b',reves:'#c3b0f2',trenzado:'#ffa9c8',picante:ROJ,alto:'#fff',brinco:LIM,sigue:'#ffd64f',entra:'#ffd64f'}[a[1]],z=36;g.font=`400 ${z}px Boogaloo,"Trebuchet MS",sans-serif`;const w=g.measureText(T).width/2+20;
  g.save();g.translate(0,-248+baja);g.scale(.72+.28*k,.72+.28*k);g.rotate(-.03);t_(g,c,5,()=>g.roundRect(-w,-27,w*2,54,16));for(const e of[-1,1]){t_(g,c,5,()=>{g.moveTo(e*(w-34),22);g.lineTo(e*(w-10),46);g.lineTo(e*(w-14),20)});f(g,c,()=>g.rect(e*(w-24)-12,12,24,12))}g.fillStyle=a[1]==='picante'?'#fffdf2':INK;g.textAlign='center';g.textBaseline='middle';g.fillText(T,0,2);g.restore();
}
function part(g){for(const q of st.fx){const k=Math.max(0,q.v/q.m);g.globalAlpha=Math.min(1,k*2.2);if(q.txt){g.font=`400 ${q.z}px Boogaloo,"Trebuchet MS",sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y)}else f(g,q.c,()=>g.ellipse(q.x,q.y,q.r*(1.5-k*.5),q.r*(1.5-k*.5),0,0,7));g.globalAlpha=1}}
/* si hay un grito a la vista, el aviso sale en el piso para no taparlo; y nunca hay dos avisos encimados */
const libre=()=>{st.fx=st.fx.filter(q=>!q.txt);const r=Core.run,a=r?.av?.findLast(a=>a[0]<=r.now+.02);return a&&r.now<a[2]?58:-206};
const di=(txt,x,y,z,c=PAP,v=.75)=>st.fx.push({txt,x,y,z,c,v,m:v,vy:-30});
const LEC=[['La cuerda','Brinca cada vez que pega en el piso',[['e','entra'],['n'],['n','alto'],['a','entra'],['n'],['n'],['n'],['n','alto'],['f']]],
  ['¡Picante!','La cuerda va al doble durante un compás: ocho brincos',[['e','entra'],['n','picante'],['p'],['n','alto'],['a','entra'],['n','picante'],['p'],['n'],['n','picante'],['p'],['n','alto'],['f']]],
  ['¡Alto!','La cuerda se queda arriba. No brinques hasta después de "¡sigue!"',[['e','entra'],['n','alto'],['a','sigue'],['n','alto'],['a','entra'],['n','alto'],['a','sigue'],['n'],['n','alto'],['a','sigue'],['n','alto'],['f']]],
  ['¡Brinco grande!','Un solo salto para dos vueltas: déjala pasar una vez',[['e','entra'],['n','brinco'],['g'],['n','alto'],['a','entra'],['n','brinco'],['g'],['n'],['n','brinco'],['g'],['n','alto'],['f']]],
  ...[['¡Tortuga!','La cuerda va a la mitad: solo dos brincos en el compás','t','tortuga'],['¡De cojito!','La cuerda cojea: largo, corto, largo, corto','c','cojito'],['¡Al revés!','La cuerda cae justo entre un tiempo y otro','r','reves'],['¡Trenzado!','Tres brincos parejitos donde cabían dos','z','trenzado']].map(([a,b,c,d])=>[a,b,[['e','entra'],['n',d],[c],['n','alto'],['a','entra'],['n',d],[c],['n'],['n',d],[c],['n','alto'],['f']]])];
const G={
  id:'cuerdaU',name:'A la cuerda',night:'14,20,38',floor:.76,songVol:.38,vozVol:.55,bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: un robot y una liebre dan vuelta a una cuerda larga y una gata la brinca en medio',intro:'Tieso y Prisa dan vuelta a la cuerda y tú brincas con Suelta. Toca cada vez que pega en el piso. La rima grita lo que viene en el compás que sigue.',
    dark:'Con los ojos cerrados',learn:'Práctica',quit:'Salir al salón',other:'Volver al patio',guide:'Mostrar los globos y la letra',
    learnp:'Primero lo hace Suelta sola. Luego la cuerda se detiene, oyes "¡lista, entra!" y te toca a ti.',learnend:'Un truco: no mires la cuerda. Síguela con el pie y deja que la rima te diga cuándo cambia.',
    ranks:['¡Ni una vez se atoró!','Reina del patio','Con raspones, pero de pie','Más nudos que brincos','La cuerda ganó esta vez'],count:(a,b)=>`Brincaste ${a} de ${b} vueltas.`,help:'En Práctica puedes probar cada grito por separado.',burnt:()=>'',endless:n=>n===1?'1 brinco':`${n} brincos`,over:'Sonó la campana.'},
  levels:[['demo','El patio','Los tres primeros gritos','Fácil','104 a 118 bpm',LIM,INK],['parque','Domingo en el parque','¡Tortuga!: a la mitad','Media','112 a 126 bpm','#a9dcff',INK],['azotea','La azotea','¡De cojito!: largo y corto','Difícil','120 a 138 bpm','#ffb27a',INK],['gimnasio','Gran final','¡Al revés!: a contratiempo','Muy difícil','128 a 150 bpm','#f6d04a',INK],['teatro','Detrás del telón','¡Trenzado!, y luego a ciegas','Para expertos','132 a 168 bpm','#8f1f33','#fffdf2'],['tren','Se nos va el tren','Todo a la vista, pero volando','Casi imposible','172 a 204 bpm','#ff9fb2',INK],['bala','El tren bala','Más rápido que ninguna','Imposible','216 a 264 bpm','#2f6bde','#fffdf2'],['recreo','El recreo eterno','Todos los gritos, en desorden','','Sin fin','#d3c2f2',INK]]
    .map(([id,name,note,niv,sub,color,ink])=>({id,name,note,niv,sub,color,ink,song:id+'.mp3',data:DATA[id],endless:id==='recreo',ciego:id==='teatro',voz:{song:id+'-voces.mp3',aviso:'Cargando las voces',data:{size:DATA[id].voces}}})),
  lessons:LEC.map(([name,desc,seq])=>({name,desc,id:'prac',seq})),
  cast:[{name:'Suelta',desc:'Brinca como si no le importara. Si se atora, sí le importa.',draw(g,t){g.translate(2,14);g.scale(.66,.66);const q=(t%.62)/.62,h=q<.62?Math.sin(Math.PI*q/.62)**.7:0,m=t%7>5.4?-2:0;sombra(g,1-h*.3);g.translate(0,m?0:-h*24);suelta(g,t,{h:m?0:h*.8,mood:m})}},
    {name:'Tieso',desc:'Da vueltas perfectas, en ocho pasos exactos.',draw(g,t){g.translate(-14,12);g.scale(.7,.7);const a=Math.round((t%.62)/.62*8)/8*Math.PI*2;sombra(g);tieso(g,t,{mano:[64-Math.sin(a)*8,-104+Math.cos(a)*16],f:a,p:Math.floor(t/.31)})}},
    {name:'Prisa',desc:'Quisiera darle al doble todo el tiempo. Por eso grita ¡picante!',draw(g,t){g.translate(-16,12);g.scale(.72,.72);const a=(t%.5)/.5*Math.PI*2;sombra(g);prisa(g,t,{mano:[54-Math.sin(a)*8,-94+Math.cos(a)*18],canta:t%2<.9&&Math.sin(t*22)>0})}}],
  build,draw,tick:mover,
  reset(r){if(!r)st.vista=0;Object.assign(st,{hit:-9e9,mal:-9e9,bufa:-9e9,sig:0,timb:-9e9,big:0,racha:0,q:'n',k:0});st.fx.length=0},
  /* un toque durante la entrada del tren bala la salta */
  onTap(){const r=Core.run;if(r?.salida&&!r.salta&&Core.heard()-r.start<TI.corta-.4){st.vista=1;Core._.play(r.L)}},
  onHit(a,q,why){const n=a[0],t=Core.ac.currentTime;S.brinco(n.auto?Math.max(t,Core.run.start+n.t):t,n.big);st.hit=now();st.big=n.big;if(n.big)st.vuelos++;st.dur=n.dur;st.q=n.q2;st.k=n.k;st.racha++;polvo(n.big?6:3,n.big?1.6:.7);if(why)di(why,0,-206,22)},
  onMiss(n,why){S.tropiezo(Core.ac.currentTime);st.mal=st.bufa=now();st.hit=-9e9;st.racha=0;di(why||'¡se atoró!',0,libre(),25,'#ffd9cd',.9)},
  onStray(){const r=Core.run,t=r?Core.heard()-r.start:0;if(r?.salida&&t<TI.corta+.1)return;const B=r?.bars.findLast(b=>b.t<=t+.15);S.arrastra(Core.ac.currentTime);st.bufa=now();if(B)di({a:'¡quieta!',g:'¡déjala pasar!',e:'¡todavía no!',t:'¡más lento!',c:'¡largo, corto!',r:'¡entre un tiempo y otro!',z:'¡de tres en tres!'}[B.q]||'¡de más!',0,libre(),24,'#ffe9a8',.8)},onBurn(){},
  eyes(g,V,o){const s=VE.s||1,k=(now()-st.hit)/1000<st.dur?(st.big?-70:-20):0,m=(now()-st.mal)<360?-1:0;g.save();g.translate(VE.cx||V.W/2,VE.y||V.floor);g.scale(s,s);
    for(const e of[-1,1]){const x=e*14+4,y=-134+k;if(m)l(g,'#fff',4,()=>{g.moveTo(x-e*5,y-5);g.lineTo(x+e*4,y);g.lineTo(x-e*5,y+5)});else{f(g,'#ffcf96',()=>g.ellipse(x,y,8.5,5.6,0,0,7));f(g,'#0e1426',()=>g.ellipse(x+2,y+1,3.4,4.2,0,0,7))}
      f(g,'#ffd64f',()=>g.rect(-153+e*11-4,-138,8,10));f(g,'#fff',()=>g.ellipse(147+e*7,-116,5.5,7,0,0,7));f(g,'#0e1426',()=>g.ellipse(144+e*7,-116,2.4,3,0,0,7))}if(o.still)part(g);g.restore()},
  onDone(){},
  over(g,V,o){const r=o.run;if(!r)return;const t=o.now;if(r.L.data&&!r.secs&&t>r.bars.at(-1).t&&st.timb<0)st.timb=now();if(!['play','pause'].includes(o.mode)||!Core.set.guide)return;
    const B=r.bars.findLast(b=>b.t<=t+.001)||r.bars[0],q=r.letra.findLast(q=>q[0]<=t+.02&&(q[2]?t<q[2]:q[0]>=B.t-.01)),z=Math.min(24,V.W*.058);let T=q?LETRA[q[1]]||q[1]:'';
    if(r.salida&&t<TI.corta)T=!r.salta&&t>.5&&t<3.5?'Toca para saltar la entrada':'';else if(r.L.lesson)T=B.auto?(B.q==='a'?'Ahora tú':'Mira y oye'):B.q==='f'?'':'Te toca';else if(B.q==='e'||r.secs&&B.q==='a'&&r.av.findLast(a=>a[0]<=B.t+.01)?.[1]==='entra')T='Espera a que digan "¡entra!"';if(!T||r.L.ciego&&t>r.bars[12].t)return;
    const y=V.H-z*1.7;g.font=`700 ${z}px Mali,"Comic Sans MS",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=7;g.strokeStyle=INK;g.strokeText(T,V.W/2,y);g.fillStyle=PAP;g.fillText(T,V.W/2,y)}
};
/*hook*/
Core.pon(G,{S,vueltas,vuelo,st,now});
}
})();
(()=>{/* ================ rebote ================ */
{
/* PANZA ARRIBA. Una sola regla de oído: lo que canta alguien cae igualito dos tiempos después (el Sol, cuatro).
   Los pesados (Luna y planeta) rebotan largo y parejo, cada dos tiempos. Los chiquitos usan el hueco que queda en medio:
   cantan en un hueco y caen en el siguiente, siempre con el mismo ritmo y la misma voz. Nadie avisa mientras otro chiquito está cayendo.
   Los que rebotan muchas veces (Luna, planeta, lunita y cometa) no dicen cuántas: si la voz sube, alguien llega; si baja, el rebote de dos tiempos después es el último. */
const DATA={"facil": {"size": 0, "voces": 0}, "dos": {"size": 0, "voces": 0}, "media": {"size": 0, "voces": 0}, "nube": {"size": 0, "voces": 0}, "dificil": {"size": 0, "voces": 0}, "sinfin": {"size": 0, "voces": 0}}, BANCO={"m":{"aL0":[0.2045,0.472,58,0.0],"fL0":[0.7265,0.532,58,0.0],"aL1":[1.3085,0.472,65,0.0],"fL1":[1.8305,0.532,65,0.0],"aP":[2.4125,0.492,67,0.0],"aC":[2.9545,0.312,79,0.0],"aM":[3.3165,0.212,88,0.0],"fP":[3.5785,0.492,67,0.0],"fC":[4.1205,0.312,79,0.0],"fM":[4.4825,0.212,88,0.0],"aE":[4.7445,0.412,91,0.0],"aN":[5.2065,0.312,69,0.0],"aS":[5.5685,0.712,45,0.0],"bL0":[6.3305,0.762,48,0.0],"bL1":[7.1425,0.762,55,0.0],"bL2":[7.9545,0.762,60,0.0],"bE0":[8.7665,0.312,79,0.0],"bE1":[9.1285,0.312,86,0.0],"bP0":[9.4905,0.712,52,0.0],"bP1":[10.2524,0.712,57,0.0],"bP2":[11.0144,0.712,64,0.0],"bM0":[11.7764,0.252,81,0.0],"bM1":[12.0784,0.252,88,0.0],"bC0":[12.3804,0.432,69,0.0],"bC1":[12.8624,0.432,76,0.0],"bC2":[13.3444,0.432,83,0.0],"bN0":[13.8264,0.562,62,0.0],"bN1":[14.4384,0.562,69,0.0],"bS":[15.0504,1.512,48,0.0],"ting":[16.6124,1.112,91,0.0],"zape":[17.7744,0.412,0,0.0],"pop":[18.2364,0.232,0,0.0],"rueda":[18.5184,1.012,0,0.0],"pajaros":[19.5804,2.212,0,0.0]}};
const {hiss,kit,hz,calm}=Core;
/* E: tres seguidas. N: dos a contratiempo. Los demás repiten cada tantos tiempos (per) hasta que se van */
const SOLO={E:[0,.5,1],N:[0,1],S:[0]}, AVISO={S:4}, PESADO={L:1,P:1,S:1};
const NOM={L:'Los pesados',P:'Los pesados',S:'Los pesados',M:'La lunita',E:'Estrellitas',C:'El cometa',N:'La nube'};
/* altura de cada rebote, para la vista y para el silbido: entre más tarda en caer, más alto llega */
const tabla=(T,d)=>{const k=Object.keys(T).map(Number).sort((a,b)=>a-b);if(d<=k[0])return T[k[0]];for(let i=1;i<k.length;i++)if(d<=k[i])return T[k[i-1]]+(T[k[i]]-T[k[i-1]])*(d-k[i-1])/(k[i]-k[i-1]);return T[k.at(-1)]};
const alto=d=>tabla({.5:.2,1:.45,2:1,4:1.62},d), pico=d=>tabla({.5:5,1:8,2:14,4:19},d);
const BASE={L:48,P:55,M:84,E:76,C:69,N:62,S:48}, SUBE={L:k=>[0,7][k%2],P:k=>[0,4][k%2],M:k=>[0,4,7,4][k%4],E:k=>[0,4,9][k],C:k=>[0,3][k%2],N:k=>[0,5][k],S:()=>0}, OCT={L:12,E:12,P:12,C:12,N:0,M:0}, LADO={L:.2,E:0,P:-.2,C:-.35,N:.3,S:0,M:.4};
/* la nota del acorde más cercana a la que se quiere */
const cerca=(pcs,m)=>{for(let d=0;d<7;d++)for(const e of[1,-1])if(pcs.includes(((m+d*e)%12+12)%12))return m+d*e;return m};
const S={
  /* un silbido que dibuja la altura: 'cae', 'arco' o 'sube' */
  silba(t,d,w,a,p,b,modo){
    const A=Core.ac,z=Math.max(t,A.currentTime),o=A.createOscillator(),v=A.createGain(),pa=A.createStereoPanner(),n=14,q={L:['triangle',.15],E:['sine',.075],P:['triangle',.12],C:['sine',.12],N:['sine',.08],S:['triangle',.2],M:['sine',.045]}[w],
      m=u=>12+(modo==='cae'?p+(b-p)*u*u:modo==='sube'?a+(p-a)*(1-(1-u)**2):a+(b-a)*u+(p-(a+b)/2)*4*u*(1-u))-(w==='M'?12:0);
    o.type=q[0];o.frequency.setValueAtTime(hz(m(0)),z);for(let i=1;i<=n;i++)o.frequency.linearRampToValueAtTime(hz(m(i/n)+(w==='L'&&i<n?.35*Math.sin(i*2.6):w==='P'&&i<n?.5*Math.sin(i*1.9):0)),z+d*i/n);
    v.gain.setValueAtTime(0,z);v.gain.linearRampToValueAtTime(q[1]*(modo==='cae'?.8:modo==='arco'?.62:1),z+Math.min(.03,d*.2));if(modo==='arco')v.gain.linearRampToValueAtTime(q[1]*.62,z+d*.5);v.gain.linearRampToValueAtTime(q[1]*(modo==='sube'?.6:1),z+d*.85);v.gain.linearRampToValueAtTime(0,z+d-.004);
    pa.pan.value=LADO[w];o.connect(v);v.connect(pa);pa.connect(Core.bus);o.start(z);o.stop(z+d+.02);
    if(w==='C'||w==='N'){const g=w==='C'?.05:.075,f0=hz(m(0)),f1=hz(m(.5)),f2=hz(m(1));if(modo==='arco'){hiss(z,d*.5,g*.5,'bandpass',f0*1.5,2,f1*1.5);hiss(z+d*.4,d*.6,g,'bandpass',f1*1.5,2,f2*1.5)}else hiss(z,d,g,'bandpass',f0*1.5,2,f2*1.5)}
  },
  avisa(t,w,m,k){Core.muestra(t,w==='L'?(m<62?'aL0':'aL1'):'a'+w,m,{L:.54,E:.62,P:.52,C:.8,N:.68,S:.85,M:.48}[w]*(.9+.07*k))},
  /* la misma voz, pero de bajada: el que sigue es su último rebote. k: qué tan fuerte */
  adios(t,w,m,k=1){Core.muestra(t,w==='L'?(m<62?'fL0':'fL1'):'f'+w,m,{L:.7,P:.66,C:1.15,M:.74}[w]*k)},
  boing(t,w,m,v){const L=Object.keys(BANCO.m).filter(k=>k.startsWith('b'+w)),k=L.reduce((a,b)=>Math.abs(BANCO.m[b][2]-m)<Math.abs(BANCO.m[a][2]-m)?b:a);Core.muestra(t,k,m,v*{L:.72,E:.5,P:.7,C:.54,N:.6,S:.95,M:.5}[w]*({media:.84,nube:.78,dificil:.7,sinfin:.82}[Core.run?.L.id??S.id]||.93))},
  ting(t,m,v=.42){Core.muestra(t,'ting',m,v)}, zape(t){Core.muestra(t,'zape',0,.8)}, pop(t,v){Core.muestra(t,'pop',0,v)}, rueda(t){Core.muestra(t,'rueda',0,.5)}, pajaros(t){Core.muestra(t,'pajaros',0,.5)}
};
/* alguien se cae del cielo. t0: su primer rebote; n: cuántos da; per: cada cuántos tiempos; ac(t): el acorde que suena entonces */
function caida(r,t0,b,w,n,per,ac,auto,con){
  const P=SOLO[w]||Array.from({length:n},(_,k)=>k*per),av=AVISO[w]||2,q={w,b,t0,P,per,con,call:t0-av*b,cae:t0-(w==='S'?4:PESADO[w]?1.25:1)*b,T:P.map(x=>t0+x*b),N:[],i:r.cu++,orden:r.ord[w]=(r.ord[w]??-1)+1,auto,F:r.mas?{}:null};
  q.C=SOLO[w]?P:[0];q.fin=q.t2=q.T.at(-1)+b;if(!SOLO[w]&&P.length>1)q.ad=q.T.at(-1)-2*b;const unico=!SOLO[w]&&P.length===1;q.m=P.map((x,k)=>cerca(ac(q.T[k]+.02),BASE[w]+SUBE[w](k)));if(w==='E')for(let k=1;k<3;k++)q.m[k]=Math.max(q.m[k],q.m[k-1]);r.Q.push(q);
  const ev=(t,f)=>r.ev.push({t,f});
  if(w==='S')for(let k=0;k<4;k++)ev(q.call+k*b,z=>S.avisa(z,'S',cerca(ac(q.call+.02),[55,50,46,42][k]),k));
  else{let u=-9;q.C.forEach((x,k)=>{const t=q.call+x*b,m=u=Math.max(u,cerca(ac(t+.02),BASE[w]+OCT[w]+SUBE[w](k)));ev(t,z=>unico?S.adios(z,w,cerca(ac(t+.02),m+5)):S.avisa(z,w,m,k))});
    if(q.ad!==undefined){const m=cerca(ac(q.ad+.02),BASE[w]+OCT[w]+7);ev(q.ad,z=>S.adios(z,w,m,con?.95:1))}}
  if(w!=='M'||!con){const c0=cerca(ac(q.cae+.02),q.m[0]+pico(1)+(w==='S'?9:2));ev(q.cae,z=>S.silba(z,t0-q.cae,w,0,c0,q.m[0],'cae'))}
  q.T.forEach((t,k)=>{const n={t,s:0,Q:q,k,w,last:k===P.length-1,group:NOM[w]};if(auto)n.auto=true;if(q.F)n.F=q.F;q.N.push(n);r.notes.push(n);
    /* en el último brinco no silba: ahí va su despedida */
    if(!n.last&&!(per===2&&q.ad!==undefined&&k===P.length-2)){const d=q.T[k+1]-t;ev(t,z=>S.silba(z,d,w,q.m[k],cerca(ac(t+d/2),q.m[k]+pico(P[k+1]-P[k])),q.m[k+1],'arco'))}});
  if(w!=='M'&&!r.vis.has(w)){r.vis.add(w);r.pre.push(q)}
  if(q.ad!==undefined&&r.enseña){r.enseña=0;r.pre.push({w:'A',call:q.ad,fin:q.ad+3.4*b})}
  return q;
}
/* una sola queja a la vez, para que no se encimen */
const queja=(...a)=>{st.fx=st.fx.filter(q=>!q.que);di(...a);st.fx.at(-1).que=1};
/* 'P8:4' = el planeta cae en el tiempo 8 y da 4 rebotes, con su lunita en medio. 'L0:4:4' = cuatro rebotes de cuatro tiempos */
const lee=txt=>txt.split(' ').flatMap(x=>{const w=x[0],[a,n=1,per=2]=x.slice(1).split(':').map(Number);return w==='P'&&per===2&&n>1?[[a,w,n,per],[a+1,'m',n-1,2]]:[[a,w,n,per]]});
const mete=(r,E,t,b,ac,auto)=>{for(const [a,w,n,per] of E)caida(r,t+a*b,b,w.toUpperCase(),n,per,ac,auto,w==='m')};
const vacio=van=>({notes:[],ev:[],Q:[],len:0,tail:.7,van,dia:0,mala:[],secs:[],cu:0,ord:{},vis:new Set,pre:[],enseña:0});
function build(L){
  const r=vacio(L.van);
  if(L.lesson){
    const b=L.b||.52,T0=.4+4*b,C=[[0,4,7],[9,0,4],[5,9,0],[7,11,2]],ac=t=>C[(Math.max(0,Math.floor((t-T0)/b/4+1e-6)))%4],E=L.caen.split('|').map(lee),veces=L.paso>12?3:4;let t=T0;
    for(let i=0;i<4;i++)r.ev.push({t:.4+i*b,f:z=>kit.tick(z,i===0)});
    for(let k=0;k<veces;k++){if(k===1)r.tu=t;if(L.paso>12)r.mala.push([t,t+15*b]);mete(r,E[k%E.length],t+2*b,b,ac,k<1);t+=L.paso*b}
    r.len=t+b;for(let i=0;T0+i*b<r.len+.3;i++){const T=T0+i*b;r.ev.push({t:T,f:i%2?z=>kit.hat(z,.05):kit.kick});if(i%2===0)r.ev.push({t:T,f:z=>kit.bass(z,[48,45,41,43][(i/4|0)%4]+(i%4?7:0),b*.9)})}
    r.tail=.3;return r;
  }
  if(L.endless)return sinFin(L,r);r.enseña=L.id==='facil';
  const B=[];for(const s of L.data.secs)s.ch.forEach((c,i)=>B.push([s.t+i*4*s.b,c]));const ac=t=>(B.findLast(x=>x[0]<=t+.001)||B[0])[1];
  for(const s of L.data.secs){mete(r,s.E,s.t,s.b,ac);if(s.j){r.mala.push([s.t-s.b,s.t+(s.n*4-2)*s.b]);r.pre.push({w:'J',call:s.t-s.b,fin:s.t+4*s.b})}}
  r.secs=L.data.secs;r.pulso=pulso(r);
  r.sol=r.Q.find(q=>q.w==='S');if(r.sol)r.ev.push({t:r.sol.t0+r.sol.b*3,f:S.pajaros});
  /* en los demás niveles el Sol nomás se asoma, ya que acabó todo, y lo regresan */
  if(L.data.asoma){const b=L.data.secs.at(-1).b,t=L.data.asoma;r.asoma={t,b};[55,50].forEach((m,k)=>r.ev.push({t:t+k*b,f:z=>S.avisa(z,'S',cerca(ac(t+.02),m),k)}));r.ev.push({t:t+4*b,f:z=>S.pop(z,.8)})}
  r.len=L.data.len-.6;return r;
}
const pulso=r=>t=>{const s=r.secs.findLast(x=>x.t<=t)||r.secs[0];return (((t-s.t)/s.b)%1+1)%1};
/* Lluvia de todo. La música ya está grabada por tramos de ocho compases; quién se cae y cuántas veces rebota se sortea al jugar, con las mismas reglas de los niveles.
   Llegan de uno en uno: [pesados, chiquitos]. Los tramos de circo son de malabares */
const LLEGAN=[['L',''],['L','E'],['P',''],['LP','E'],['LP','CE'],['J','E'],['LP','CE'],['L','NE'],['LP','NCE'],['J','NCEM']], az_=(a,z)=>a+(Math.random()*(z-a+1)|0);
function inventa(j,p,h){
  const [pe,ch]=j<LLEGAN.length?LLEGAN[j]:[p===5||p===9?'J':'LP',p===5||p===9?'NCEM':'NCE'],den=Math.min(.97,(j<10?.5+j*.03:.8)+h*.06),E=[],
    chicos=(g,z,quien)=>{while(g<=z&&quien){if(Math.random()>den){g+=2;continue}const w=quien[Math.random()*quien.length|0],cabe=(z-g)/2+1;
      if(w==='E'||w==='N'){E.push([g+.5,w,1,2]);g+=4}
      else if(w==='M'){if(cabe<3){g+=2;continue}const n=az_(3,Math.min(6,cabe));E.push([g+1,'M',n,2]);g+=2*n+2}
      else{const n=az_(j<6||Math.random()<.7?2:1,Math.min(4,cabe));if(n>cabe){g+=2;continue}E.push([g+1.5,'C',n,2]);g+=2*n+2}}};
  if(pe==='J'){E.push([0,'L',8,4],[2,'P',7,4]);chicos(4,24,ch);return E}
  for(let a=0;a<=24;){const w=pe[Math.random()*pe.length|0],cabe=(28-a)/2+1;let n=az_(3,8);if(cabe-n<5)n=cabe;E.push([a,w,n,2]);const u=a+2*(n-1);if(w==='P')E.push([a+1,'m',n-1,2]);
    /* con el planeta la lunita ya ocupa el centro del hueco: ahí nada más cabe el cometa */
    chicos(a+2,u-2,w==='P'?ch.replace(/[^C]/g,''):ch);a=u+4}
  return E;
}
function sinFin(L,r){
  const T=L.data.secs,V=T.map(s=>60/s.b),b0=T[0].b;let j=0,t=.2+4*b0;r.poda=['Q'];r.enseña=1;for(let i=0;i<4;i++)r.ev.push({t:.2+i*b0,f:z=>kit.tick(z,i===0)});r.pulso=pulso(r);
  r.mas=()=>{const [p,k]=j<T.length?[j,0]:Core.otra(r,V,112,154,3,1.1),s=T[p],rit=2**(k/12),b=s.b/rit,t0=t,ch=s.ch.map(c=>c.map(x=>((x+k)%12+12)%12)),ac=x=>ch[Math.max(0,Math.min(7,Math.floor((x-t0)/b/4)))];r.ult=p;
    r.ev.push({t,justo:1,f:z=>Core.corte(z,L.buf,L.lead+s.t,32*b,rit)});const E=inventa(j,p,Core.hondo(r));if(E.some(e=>e[3]===4)){r.mala.push([t-b,t+30*b]);if(!r.vis.has('J')){r.vis.add('J');r.pre.push({w:'J',call:t-b,fin:t+4*b})}}
    mete(r,E,t,b,ac);r.secs.push({t,b,n:8});if(r.secs.length>12)r.secs.shift();j++;t+=32*b;r.len=t};
  return r;
}

/* ---------- dibujo: línea gruesa y color plano ---------- */
const INK='#1d1838',PAP='#fff4d9',ROS='#ff7d9c',AMA='#ffd23f';
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const O=(g,c,x,y,a,b=a,w=4,r=0)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
const tubo=(g,c,w,fn)=>{l(g,INK,w+9,fn);l(g,c,w,fn)};
const mezcla=(a,b,k)=>{if(k<=0)return a;if(k>=1)return b;const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
/* la misma cara para todo el cielo. z dormido, o susto, u contento, d con sueño, x mareado */
function cara(g,x,y,k,e,o={}){
  const s=(o.sep||12)*k,w=Math.max(2.6,4*k),ch=o.ch;
  if(ch)for(const q of[-1,1])f(g,ch,()=>g.ellipse(x+q*(s+7*k),y+7*k,5*k,3.6*k,0,0,7));
  for(const q of[-1,1]){const X=x+q*s;
    if(e==='z')l(g,INK,w,()=>g.arc(X,y-2*k,5.5*k,.25,Math.PI-.25));
    else if(e==='u')l(g,INK,w,()=>g.arc(X,y+3*k,5.5*k,Math.PI+.25,-.25));
    else if(e==='x')l(g,INK,w,()=>{g.moveTo(X-4.5*k,y-4.5*k);g.lineTo(X+4.5*k,y+4.5*k);g.moveTo(X+4.5*k,y-4.5*k);g.lineTo(X-4.5*k,y+4.5*k)});
    else if(e==='o'){O(g,'#fff',X,y-k,7*k,8*k,w*.8);O(g,INK,X,y,2.6*k,2.8*k,0)}
    else{O(g,'#fff',X,y,6.6*k,6.6*k,w*.8);O(g,INK,X,y+2*k,2.8*k,2.8*k,0);f(g,o.piel||PAP,()=>g.rect(X-9*k,y-9*k,18*k,8*k));l(g,INK,w,()=>{g.moveTo(X-7*k,y-k);g.lineTo(X+7*k,y-k)})}}
  const Y=y+(o.boca||11)*k;
  if(e==='o')O(g,'#7a1838',x,Y+1.5*k,4.2*k,5.4*k,w*.8);else if(e==='x')l(g,INK,w,()=>{g.moveTo(x-7*k,Y+k);g.quadraticCurveTo(x-3.5*k,Y-4*k,x,Y+k);g.quadraticCurveTo(x+3.5*k,Y+5*k,x+7*k,Y)});
  else if(e==='u')t_(g,'#7a1838',w*.8,()=>{g.moveTo(x-6*k,Y-2*k);g.lineTo(x+6*k,Y-2*k);g.quadraticCurveTo(x+4*k,Y+6*k,x,Y+6*k);g.quadraticCurveTo(x-4*k,Y+6*k,x-6*k,Y-2*k)});
  else if(e==='z')O(g,INK,x,Y,2.4*k,2.8*k,0);else l(g,INK,w,()=>{g.moveTo(x-4*k,Y);g.lineTo(x+4*k,Y)});
}
const curita=(g,x,y,k=1)=>{g.save();g.translate(x,y);g.rotate(-.6);t_(g,'#ffc9a3',3.2*k,()=>g.roundRect(-13*k,-5.5*k,26*k,11*k,5*k));f(g,'#e89a72',()=>g.rect(-4*k,-3.5*k,8*k,7*k));g.restore()};
const CIELO={
  L(g,sec,o){O(g,'#fff0b8',0,0,40,40,5.5);f(g,'#efcf80',()=>{g.arc(0,0,37,-.95,2.05);g.quadraticCurveTo(24,18,21.5,-30)});for(const [x,y,r] of[[-23,17,6],[-12,27,3.6],[24,16,5]])f(g,'#e6c06d',()=>g.arc(x,y,r,0,7));
    cara(g,-4,2,1.1,o.e,{ch:'#ffb0a0',sep:13,piel:'#fff0b8'});
    const v=o.gorro||0;t_(g,'#7d5be0',5,()=>{g.moveTo(-34,-20);g.bezierCurveTo(-26,-56,14,-60,32,-42-v*10);g.bezierCurveTo(48,-32-v*18,52,-16-v*26,50,0-v*30);g.bezierCurveTo(42,-12-v*16,36,-20,26,-27);g.quadraticCurveTo(-4,-40,-34,-20)});t_(g,PAP,4.5,()=>{g.moveTo(-38,-15);g.quadraticCurveTo(-6,-42,31,-25);g.quadraticCurveTo(36,-18,29,-15);g.quadraticCurveTo(-6,-29,-32,-6);g.quadraticCurveTo(-41,-6,-38,-15)});O(g,PAP,50,3-v*30,7.5,7.5,4)},
  E(g,sec,o){const F=()=>{for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?14.5:26;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath()};l(g,INK,17,F);l(g,AMA,7,F);f(g,AMA,F);cara(g,0,0,.8,o.e,{sep:9.5,boca:10,piel:AMA})},
  P(g,sec,o){const aro=(a,b)=>{for(const [c,w] of[[INK,15],['#4fd0c4',6.5]])l(g,c,w,()=>g.ellipse(0,3,47,13,-.2,a,b))};aro(Math.PI,Math.PI*2);O(g,'#ff8f6b',0,0,30,30,5.5);g.save();g.beginPath();g.arc(0,0,27.4,0,7);g.clip();l(g,'#ffb592',7,()=>{g.moveTo(-34,-17);g.quadraticCurveTo(0,-10,34,-23)});l(g,'#e8704e',6,()=>{g.moveTo(-34,25);g.quadraticCurveTo(0,32,34,18)});g.restore();aro(.02,Math.PI-.02);cara(g,0,-6,.86,o.e,{sep:11,boca:11,piel:'#ff8f6b'})},
  M(g,sec,o){O(g,'#c9f5dd',0,0,21,21,5.2);f(g,'#93dcb9',()=>{g.arc(0,0,18.4,-.7,1.9);g.quadraticCurveTo(11,8,10.5,-12)});f(g,'#93dcb9',()=>{g.arc(-10,10,3.2,0,7);g.moveTo(6,-14);g.arc(4,-14,2.2,0,7)});cara(g,-1,-1,.76,o.e,{sep:9.5,boca:11,ch:'#ff9fb4',piel:'#c9f5dd'})},
  C(g,sec,o){const a=o.cola??-.7,w=calm?0:Math.sin(sec*11);g.save();g.rotate(a);for(const [c,k,b] of[['#3f7ff0',1,5.5],['#bff0ff',.56,0]]){const F=()=>{g.moveTo(-4,-22*k);g.bezierCurveTo(28,-28*k,44*k+8,-20*k+w*2,(70+w*3)*k,-14*k+w*3);g.quadraticCurveTo(46*k,-6*k,(58-w*4)*k,2);g.quadraticCurveTo(42*k,4*k,(66+w*2)*k,16*k-w*2);g.bezierCurveTo(44*k+4,20*k,28,26*k,-4,22*k);g.closePath()};b?t_(g,c,b,F):f(g,c,F)}g.restore();
    O(g,'#6fd6ff',0,0,24,24,5.5);f(g,'#a9eaff',()=>g.ellipse(-8,-12,8,5,-.6,0,7));cara(g,0,-1,.86,o.e,{sep:9.5,boca:10.5,piel:'#6fd6ff'})},
  N(g,sec,o){const B=[[-27,5,16],[-12,-10,18],[11,-13,19],[29,3,17],[12,10,17],[-10,11,17]];for(const [x,y,r] of B)O(g,INK,x,y,r+5.4,r+5.4,0);for(const [x,y,r] of B)O(g,'#fbf5ff',x,y,r,r,0);f(g,'#d9cdf2',()=>{g.moveTo(-38,14);g.quadraticCurveTo(0,20,43,12);g.quadraticCurveTo(38,20,28,20);g.quadraticCurveTo(22,28,10,26);g.quadraticCurveTo(-2,31,-14,27);g.quadraticCurveTo(-32,26,-38,14)});cara(g,0,0,.98,o.e,{sep:12.5,boca:10,ch:'#ffb9d0',piel:'#fbf5ff'})},
  S(g,sec,o){const G=calm?0:sec*.35;t_(g,'#ff8a3c',6,()=>{for(let i=0;i<24;i++){const a=G+i*Math.PI/12,r=i%2?59:80;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath()});O(g,'#ffc531',0,0,55,55,6);cara(g,0,-3,1.55,o.e,{ch:'#ff8a5c',sep:15,boca:12,piel:'#ffc531'})}
};
const RAD={L:40,E:26,P:30,C:24,N:30,S:58,M:21}, CASA={L:.62,E:.46,P:.6,C:.62,N:.62,S:.95,M:.56};
/* BOMBO. Oso acostado. (Origen: el piso, a la mitad de la panza.) pop: se infla, dent: se hunde, dx: dónde */
const TOPE=120;
const alto_=(dx,o={})=>-TOPE*(1+.018*(o.br||0))-(o.pop||0)*24+dx*dx/9025*34;
function bombo(g,sec,o={}){
  const m=o.m||0,p=o.pop||0,d=o.dent||0,dx=o.dx||0,T=TOPE*(1+.018*(o.br||0))+p*24-d*7,[mx,my]=o.mira||[0,-1],bz=o.brazos??p;
  // mantel
  t_(g,PAP,5,()=>{g.moveTo(-186,-3);g.lineTo(158,-3);g.lineTo(178,24);g.lineTo(-206,24);g.closePath()});g.save();g.beginPath();g.moveTo(-184,-1);g.lineTo(156,-1);g.lineTo(174,21.5);g.lineTo(-202,21.5);g.clip();f(g,'#ff8b7e',()=>{for(let x=-210;x<190;x+=44){g.moveTo(x,24);g.lineTo(x+22,24);g.lineTo(x+22+(-x-11)*.09,-3);g.lineTo(x+(-x)*.09,-3)}});f(g,'#e8604f66',()=>g.rect(-210,8,400,14));g.restore();
  // almohada, piernas
  t_(g,'#8fb4ff',5,()=>{g.moveTo(-176,-34);g.quadraticCurveTo(-132,-46,-92,-32);g.quadraticCurveTo(-82,-14,-94,3);g.quadraticCurveTo(-134,10,-178,2);g.quadraticCurveTo(-190,-16,-176,-34)});
  for(const [x,y,a,s] of[[129,-33,.2,.94],[103,-31,-.06,1]]){const P=(calm?0:Math.sin(sec*2+x)*.05)+p*.35+(o.patas||0)*.5;tubo(g,'#b5613b',25,()=>{g.moveTo(66,-22);g.lineTo(x-7,y+11-(o.patas||0)*20)});g.save();g.translate(x,y-(o.patas||0)*24);g.rotate(a+P);g.scale(s,s);O(g,'#b5613b',0,0,19,27,5);O(g,'#f2a98e',0,6,10.5,11,0);for(const [q,z] of[[-9.5,-10],[0,-15],[9.5,-10]])O(g,'#f2a98e',q,z,4.2,4.6,0);g.restore()}
  // la panza
  const dome=(k,z)=>{const W=98*k*(1+p*.05+d*.05),t=-T+(z||0);g.moveTo(-W+4,3);g.bezierCurveTo(-W-10*k,-T*.68,-66*k+dx*.2,t-d*5,dx*.7-9,t+d*12);g.quadraticCurveTo(dx*.7,t+d*14,dx*.7+9,t+d*12);g.bezierCurveTo(66*k+dx*.2,t-d*5,W+10*k,-T*.68,W-4,3);g.closePath()};
  t_(g,'#b5613b',6,()=>dome(1));g.save();g.beginPath();dome(1);g.clip();
  f(g,'#ffe0ad',()=>{const t=-T;g.moveTo(-56,t+6);g.bezierCurveTo(-88,-T*.62,-74,-22,-8,-20);g.bezierCurveTo(56,-20,82,-T*.62,58,t+6);g.lineTo(58,t-30);g.lineTo(-56,t-30)});
  t_(g,'#3fb8ae',5,()=>{g.moveTo(40,12);g.quadraticCurveTo(52,-34,112,-52);g.lineTo(130,12)});f(g,PAP,()=>{for(const q of[0,1,2]){g.moveTo(56+q*17,12);g.quadraticCurveTo(62+q*16,-24,92+q*16,-52);g.lineTo(100+q*16,-50);g.quadraticCurveTo(70+q*16,-20,64+q*17,12)}});l(g,INK,5,()=>{g.moveTo(40,12);g.quadraticCurveTo(52,-34,112,-52)});g.restore();t_(g,'#0000',6,()=>dome(1));
  /* el ombligo: está acostado boca arriba, así que va hasta arriba de la panza y se ve de ladito */
  {const x=10+dx*.2,y=-T+17+d*13;l(g,'#c98d5c',4.4,()=>{g.moveTo(x-8,y-3);g.lineTo(x+7,y+3.500);g.moveTo(x+7,y-3);g.lineTo(x-8,y+3.500)})}
  // sombra de quien viene cayendo
  if(o.som)for(const [x,k,R] of o.som){g.globalAlpha=.16+.36*k;f(g,'#8a4a2a',()=>g.ellipse(x,-T+8+x*x/9025*30,R*(.3+.62*k),3+3.5*k,x*.006,0,7));g.globalAlpha=1}
  // cabeza
  g.save();g.translate(-122,-56-p*3+(o.br||0)*1.2);g.rotate(-.2-p*.1+d*.06);g.scale(1.08,1.08);
  for(const e of[-1,1]){O(g,'#b5613b',e*31,-31,14,14,5);O(g,'#f2a98e',e*31,-31,6.5,6.5,0)}
  t_(g,'#b5613b',6,()=>{g.moveTo(-46,2);g.bezierCurveTo(-48,-48,48,-48,46,2);g.bezierCurveTo(48,40,-48,40,-46,2)});
  O(g,'#ffe0ad',2,14,23,16,0);O(g,INK,2,6,8.5,6,0);
  if(m<0)O(g,'#7a1838',2,22,7,6,4);else if(m>0)t_(g,'#7a1838',4,()=>{g.moveTo(-8,16);g.lineTo(12,16);g.quadraticCurveTo(10,27,2,27);g.quadraticCurveTo(-6,27,-8,16)});else{l(g,INK,4,()=>{g.moveTo(-5,20);g.quadraticCurveTo(2,23,9,20)});if(o.lengua)t_(g,'#ff8fa3',3.4,()=>{g.moveTo(3,21);g.lineTo(11,20);g.quadraticCurveTo(13,29,7.5,29);g.quadraticCurveTo(3,29,3,21)})}
  const ant=o.antifaz||0;
  if(ant<.9)for(const e of[-1,1]){const X=e*19+1,Y=-6;if(m<0)l(g,INK,5,()=>{g.moveTo(X-7*e,Y-7);g.lineTo(X+5*e,Y);g.lineTo(X-7*e,Y+7)});else if(m>0)l(g,INK,5,()=>g.arc(X,Y+3,7.5,Math.PI+.2,-.2));else{O(g,'#fff',X,Y,10.5,10.5,4);O(g,INK,X+mx*4.4,Y+1+my*4,4.2,4.4,0);if(sec%4.2<.12&&!calm){O(g,'#b5613b',X,Y,13.5,13.5,0);l(g,INK,4,()=>{g.moveTo(X-8,Y);g.lineTo(X+8,Y)})}else{f(g,'#b5613b',()=>g.rect(X-13,Y-14,26,8));l(g,INK,4.5,()=>{g.moveTo(X-10,Y-6);g.lineTo(X+10,Y-6)})}}}
  // el antifaz: en la frente, o sobre los ojos si se juega de oído
  g.save();g.translate(1,-29+ant*23);g.rotate(ant*.02);t_(g,ROS,4.5,()=>{g.moveTo(-34,-9);g.quadraticCurveTo(0,-17,34,-9);g.quadraticCurveTo(39,8,20,9);g.quadraticCurveTo(6,9,0,2);g.quadraticCurveTo(-6,9,-20,9);g.quadraticCurveTo(-39,8,-34,-9)});for(const e of[-1,1])l(g,INK,3,()=>{g.arc(e*18,-5,6.5,.2,Math.PI-.2)});g.restore();
  if(m<0&&!calm){const u=(sec*1.4)%1;for(let q=0;q<3;q++){const a=sec*5+q*2.1;f(g,AMA,()=>g.arc(Math.cos(a)*38,-48+Math.sin(a)*9,4,0,7))}}
  g.restore();
  // brazo de enfrente: manotea cuando la panza truena
  const H=[-60-bz*6,-54-bz*92+(m<0?20:0)];tubo(g,'#b5613b',17,()=>{g.moveTo(-86+bz*12,-30-bz*14);g.quadraticCurveTo(-96+bz*32,-48-bz*50,H[0],H[1])});O(g,'#b5613b',H[0]+3,H[1],12.5,11.5,5);f(g,'#b5613b',()=>g.arc(H[0]-3,H[1]+3,8.5,0,7));
}
/* COPÉRNICA. Topo astrónoma. ang: a dónde apunta el telescopio */
function copernica(g,sec,o={}){
  const m=o.m||0,b=o.br||0,a=o.ang??-1.1;
  // cuerpo
  t_(g,'#8478a8',5,()=>{g.moveTo(-21,2);g.bezierCurveTo(-29,-34,-20,-66-b*2,2,-66-b*2);g.bezierCurveTo(24,-66-b*2,29,-34,22,2);g.closePath()});f(g,'#b9aed6',()=>{g.moveTo(-10,0);g.bezierCurveTo(-15,-22,-6,-32,0,-32);g.bezierCurveTo(8,-32,15,-22,11,0)});for(const e of[-1,1])O(g,'#ff9fa8',e*11,2,10,4.6,4);
  t_(g,ROS,4,()=>{g.moveTo(-19,-32);g.quadraticCurveTo(2,-24,21,-32);g.lineTo(22,-23);g.quadraticCurveTo(2,-15,-20,-23)});
  // cara: lentes oscuros, no ve nada
  g.save();g.translate(0,-b*2);O(g,'#ff9fa8',-3,-39,8,6,4);for(const e of[-1,1])O(g,INK,-2+e*10,-50,8.5,8,0);l(g,INK,4,()=>{g.moveTo(-12,-51);g.lineTo(8,-51)});for(const e of[-1,1])l(g,'#8fb4ff',2.6,()=>{g.moveTo(-6+e*10,-53);g.lineTo(-2+e*10,-55)});if(m>0)l(g,INK,3.4,()=>g.arc(-3,-32,5,.2,Math.PI-.2));else if(m<0)O(g,'#7a1838',-3,-30,4,3.6,3);l(g,INK,3,()=>{for(const q of[-4,1,6]){g.moveTo(q,-65);g.lineTo(q-2,-72)}});g.restore();
  // telescopio
  g.save();g.translate(-31,-34);l(g,INK,5,()=>{g.moveTo(0,0);g.lineTo(-12,38);g.moveTo(0,0);g.lineTo(11,38)});g.rotate(a);t_(g,'#f2b632',4.5,()=>g.rect(-14,-7,24,14));t_(g,'#4fd0c4',4.5,()=>g.rect(9,-9.500,22,19));O(g,'#d8f6ff',31,0,3.6,9,3.6);g.restore();
  // manotas
  const y=m>0?-62:m<0?-54:-26;tubo(g,'#8478a8',8,()=>{g.moveTo(-15,-22);g.quadraticCurveTo(-24,-20,-26,-30)});O(g,'#ff9fa8',-27,-31,6.5,6.500,4);tubo(g,'#8478a8',8,()=>{g.moveTo(18,-22);g.quadraticCurveTo(32,(y-22)/2,m<0?12:28,y)});O(g,'#ff9fa8',m<0?12:28,y,7.500,7.500,4);
}
/* el globo de Copérnica: quién acaba de cantar. k: qué tan abierto */
function globo(g,sec,w,k){
  g.save();g.translate(2,-104);g.scale(k,k);t_(g,PAP,5,()=>{g.moveTo(-9,24);g.quadraticCurveTo(-4,36,-10,42);g.quadraticCurveTo(6,38,11,24)});O(g,PAP,0,0,28,28,5);f(g,PAP,()=>g.rect(-7,18,15,9));
  const z={L:.44,P:.44,E:.66,C:.6,N:.5,S:.3,M:.8}[w];g.translate(w==='C'?-5:0,w==='C'?5:0);g.scale(z,z);CIELO[w](g,sec,{e:'o',gorro:0,cola:-.75});g.restore();
}
/* ---------- escena ---------- */
const st={fx:[],m:0,until:-9,pop:-9,fza:0,dent:-9,dfz:1,dx:0,cm:0,cmu:-9,golpe:-9,z:1,ay:null};
const VE={cx:0,s:1}, az=a=>a[Math.random()*a.length|0];
const LUZ={facil:['#262563','#312f7d','#3d3a95','#1f3b63','#3a9a77','#4fb38a'],media:['#143a5c','#1b4d74','#256489','#1a4f5c','#3a9a77','#4fb38a'],dos:['#3b2a6b','#4a3584','#5d4499','#2c3a66','#3a9a77','#4fb38a'],nube:['#24407a','#2f5194','#3f66ad','#24507a','#3f9f8a','#56b79b'],sinfin:['#4a1f52','#61296a','#7a3682','#3f2a62','#2f8a80','#43a496'],dificil:['#3a1f5c','#4a2873','#5e338c','#3a2a66','#2f8a80','#43a496'],dia:['#7fd4f0','#a5e2f4','#ffe9a8','#6fb7a0','#6cc56a','#8ed67c']};
const reloj=o=>o.run?o.run.now:o.sec;
/* dónde vive cada quien cuando no se ha caído */
let CASAS=null;
function casas(hw,te){
  const k=Math.round(hw)+'|'+Math.round(te);if(CASAS?.k===k)return CASAS;const X=Math.max(116,Math.min(260,hw*.68)),y=u=>-(168+u*(te-216)),C={k,L:[X+6,y(1)],P:[-X-8,y(.62)],C:[-X+14,y(1.02)],N:[X+8,y(.52)],S:[Math.min(hw>300?150:86,hw-90),y(.8)],E:[]};
  const ocup=[C.L,C.P,C.C,C.N];for(let i=0,j=0;C.E.length<16&&j<900;j++){const e=j%2?1:-1,x=e*((hw>300?152:98)+(j*.618034%1)*(Math.min(hw,420)-(hw>300?170:116))),Y=y(.2+(j*.4142136+.13)%1*.84),d=j<500?1:.7;if([...ocup.map(c=>[...c,50*d]),...C.E.map(c=>[...c,36*d])].every(([a,b,m])=>Math.hypot(a-x,b-Y)>m))C.E.push([x,Y])}
  while(C.E.length<16)C.E.push([(C.E.length%2?1:-1)*(90+C.E.length*5),y(C.E.length/16)]);
  return CASAS=C;
}
/* la lunita da vueltas alrededor de donde vive el planeta */
const orbita=(C,t)=>calm?[C.P[0]+38,C.P[1]-12]:[C.P[0]+42*Math.cos(t*1.7),C.P[1]-2+13*Math.sin(t*1.7)];
/* dónde pega en la panza: los pesados al centro (o alternados cuando hay malabares), los chiquitos a los lados. La estrellita la cruza trotando y la nube flota de lado a lado */
const dondeX=(q,k)=>{const e=q.i%2?-1:1;return q.w==='E'?(k-1)*46*e:q.w==='N'?(k?48:-48)*e:q.w==='C'?-54:q.w==='M'?50:q.w==='S'?0:q.per>2?(q.w==='L'?-24:24):0};
/* los que comparten el hueco se abren hacia afuera para no chocar con el pesado */
const ABRE={C:-24,M:20}, abre=q=>q.per>2&&PESADO[q.w]?(q.w==='L'?-26:26):ABRE[q.w]||0;
/* todo sale del reloj de la canción: dónde anda q en el segundo t */
function anda(q,t,C,te){
  const w=q.w,R=RAD[w],casa=x=>w==='E'?C.E[q.orden%16]:w==='S'?[60,-te-150]:w==='M'?orbita(C,x):C[w],kc=CASA[w],b=q.b,Hm=Math.max(84,Math.min(250,(te-TOPE-R*2-20)*.94)),piso=k=>-TOPE+dondeX(q,k)**2/9025*34-R+3,ult=q.N.at(-1),n=q.T.length;
  if(t<q.cae){const h=casa(t);let g=0,a=0,pu=0;q.C.forEach((x,k)=>{const s=t-q.call-x*b;if(s>=0){g+=3.5;a+=(k%2?-1:1)*.3*Math.exp(-s/.12);pu=Math.max(pu,Math.exp(-s/.13))}});return {x:h[0],y:h[1]+(w==='M'?0:g),k:kc*(1+.5*pu),rot:a,sx:1,sy:1,e:'o',fuera:t<q.call,canta:pu}}
  let x,y,k=1,c=0,rot=0,sx=1,sy=1,e='o',vy=0;
  if(t<q.T[0]){const h=casa(q.cae),u=(t-q.cae)/(q.T[0]-q.cae),v=w==='S'?u**1.7:u*u;x=h[0]+(dondeX(q,0)-h[0])*(w==='S'?v:u);y=h[1]+(piso(0)-h[1])*v;k=kc+(1-kc)*u;vy=u*.9;c=Math.max(0,1-(q.T[0]-t)/.05)}
  else{let i=n-1;while(q.T[i]>t)i--;
    if(i<n-1){const d=q.T[i+1]-q.T[i],u=(t-q.T[i])/d,db=q.P[i+1]-q.P[i],Hh=Hm*alto(db)*(w==='M'?.7:w==='C'?.78:1)*(q.per>2&&!calm?1.3:1);x=dondeX(q,i)+(dondeX(q,i+1)-dondeX(q,i))*u+abre(q)*4*u*(1-u);y=piso(i)+(piso(i+1)-piso(i))*u-Hh*4*u*(1-u);vy=(2*u-1)*Math.min(1,Hh/170);c=Math.max(0,1-Math.min(t-q.T[i],q.T[i+1]-t)/(PESADO[w]?.075:.05));e=q.N[i].s===2?'x':q.N[i].s===1?'u':'o';if(w==='E'||w==='M')rot=u*Math.PI*2*(q.i%2?1:-1);else if(w==='L'||w==='P')rot=db>2&&!calm?u*Math.PI*2*(w==='L'?1:-1):.12*Math.sin(u*6.283)*(i%2?1:-1)}
    else if(ult.s===1||ult.s===9){const h=w==='S'?C.S:casa(q.fin),ya=ult.ya??ult.t,u=Math.min(1,(t-ya)/Math.max(.05,q.fin-ya)),v=1-(1-u)**2.3;x=dondeX(q,n-1)+(h[0]-dondeX(q,n-1))*v;y=piso(n-1)+(h[1]-piso(n-1))*v;k=1+(kc-1)*v;vy=-(1-u);e='u';if(u>=1){const s=t-q.fin,p=calm?0:Math.exp(-s/.13)*Math.cos(s*24),z=casa(w==='M'?t:q.fin);k=kc*(1+.4*p);vy=0;e=s<1.6||w==='E'||w==='S'||w==='M'?'u':'z';return {x:w==='S'?h[0]:z[0],y:w==='S'?h[1]:z[1],k,rot:0,sx:1,sy:1,e,casa:1}}if(w==='E')rot=u*Math.PI*4}
    else if(ult.s===2){const s=t-ult.ya,h=casa(t);e='x';
      if(s>1.05)return w==='E'||w==='S'?{fuera:1,perdida:1,s}:{x:h[0],y:h[1],k:kc*Math.min(1,.2+(s-1.05)*5),rot:0,sx:1,sy:1,e:'d',cur:1,casa:1};
      const x0=dondeX(q,n-1),y0=piso(n-1);
      // los pesados se resbalan y ruedan; los chiquitos salen botados directo a la nariz de Bombo
      if(PESADO[w]){x=x0+150*s;y=y0-150*s+560*s*s;rot=s*7}else if(s<NARIZ){const u=s/NARIZ;x=x0+(-124-x0)*u;y=y0+(-66-R*.7-y0)*u-64*4*u*(1-u);rot=-u*9}else{const z=s-NARIZ;x=-124-150*z;y=-66-R*.7-230*z+900*z*z;rot=-9-z*12}
      return {x,y,k:1,rot,sx:1,sy:1,e,frente:1}}
    else{x=dondeX(q,n-1);y=piso(n-1);c=1}}
  // aplastado al caer, estirado cuando va rápido; lo pesado se hunde más en la panza
  const es=calm?0:.2*Math.abs(vy)*(1-c),ap=PESADO[w]?.3:.24;sx=1+ap*c-es*.75;sy=1-ap*c+es;y+=c*(R*ap+(PESADO[w]?9:4));
  return {x,y,k,rot,sx,sy,e,vy,c,gorro:Math.max(-.2,Math.min(1,.4+vy)),cola:w==='C'?(vy>0?-1.57-.35:1.57+.35):0};
}
const NARIZ=.3;
function pinta(g,w,a,sec){g.save();g.translate(a.x,a.y);g.rotate(calm?0:a.rot||0);g.scale(a.k*a.sx,a.k*a.sy);CIELO[w](g,sec,{e:a.e,gorro:a.casa||a.gorro===undefined?0:a.gorro,cola:a.casa||a.vy===undefined?-.75:a.cola});if(a.cur)curita(g,RAD[w]*.42,-RAD[w]*.5,1);g.restore()}
const PINO=(g,x,y,k,c)=>f(g,c,()=>{for(const [w,h] of[[34,0],[27,-26],[19,-50]]){g.moveTo(x-w*k,y+h*k);g.lineTo(x,y+(h-46)*k);g.lineTo(x+w*k,y+h*k)}g.rect(x-5*k,y-2,10*k,16*k)});
function fondo(g,hw,alto,C,te,o,r,dia){
  const base=LUZ[o.nivel]||LUZ.facil,q=i=>mezcla(base[i],LUZ.dia[i],dia),sec=o.sec;
  f(g,q(0),()=>g.rect(-hw,-alto-20,hw*2,alto+80));
  // luz de luna por capas: marca la columna donde rebotan
  O(g,q(1),0,-60,330,330,0);O(g,q(2),0,-60,205,205,0);
  // estrellitas de fondo, chiquitas y quietas
  if(dia<.9){g.globalAlpha=(1-dia)*.75;f(g,'#b9b6f0',()=>{for(let i=0;i<70;i++){const x=((i*.7548777)%1*2-1)*hw,y=-150-((i*.5698403)%1)*(te-120),R=i%7?1.5:2.6;g.moveTo(x+R,y);g.arc(x,y,R,0,7)}});g.globalAlpha=1}
  if(dia>.05){g.globalAlpha=dia*.9;for(const [x,y,k] of[[-hw*.62,-te*.55,1],[hw*.72,-te*.34,.8],[-hw*.3,-te*.96,.7]])f(g,'#fff',()=>{const X=x+(calm?0:Math.sin(sec*.3+x)*8);g.ellipse(X,y,40*k,12*k,0,0,7);g.moveTo(X,y-9*k);g.ellipse(X-8*k,y-9*k,22*k,14*k,0,0,7);g.moveTo(X+20*k,y);g.ellipse(X+16*k,y-6*k,16*k,10*k,0,0,7)});g.globalAlpha=1}
}
function monte(g,hw,abajo,o,r,dia,salto=0){
  const base=LUZ[o.nivel]||LUZ.facil,q=i=>mezcla(base[i],LUZ.dia[i],dia),lej=q(3),osc=mezcla('#1d3f55','#4a9a78',dia);
  // cerros y pinos de atrás
  f(g,lej,()=>{g.moveTo(-hw-10,20);g.lineTo(-hw-10,-64);g.quadraticCurveTo(-hw*.62,-118,-hw*.18,-40);g.quadraticCurveTo(hw*.3,-10,hw*.52,-62);g.quadraticCurveTo(hw*.8,-112,hw+10,-70);g.lineTo(hw+10,20)});
  for(let i=0;i<Math.ceil((hw-150)/52);i++)for(const e of[-1,1]){const x=e*(196+i*52+(i%2)*9);PINO(g,x,4,.72+((i*7+(e>0?3:0))%5)*.09,osc)}
  if(hw>330){// casa de campaña
    g.save();g.translate(-hw+Math.min(190,(hw-196)*.5),6);t_(g,'#ff8a5c',5.5,()=>{g.moveTo(-88,2);g.lineTo(-8,-104);g.lineTo(16,-104);g.lineTo(98,2);g.closePath()});t_(g,'#ffb04a',5.5,()=>{g.moveTo(-88,2);g.lineTo(-8,-104);g.lineTo(56,2);g.closePath()});t_(g,mezcla('#3a2350','#7a4a3a',dia),5,()=>{g.moveTo(-34,2);g.quadraticCurveTo(-16,-40,-8,-74);g.quadraticCurveTo(4,-34,24,2);g.closePath()});l(g,INK,5,()=>{g.moveTo(-8,-104);g.lineTo(-14,-116);g.moveTo(-8,-104);g.lineTo(0,-117)});g.restore()}
  t_(g,q(4),6,()=>{g.moveTo(-hw-20,34);g.quadraticCurveTo(-hw*.7,2,-Math.min(210,hw*.95),-2);g.lineTo(Math.min(214,hw*.95),-2);g.quadraticCurveTo(hw*.75,4,hw+20,30);g.lineTo(hw+20,abajo+20);g.lineTo(-hw-20,abajo+20)});
  f(g,q(5),()=>{for(let i=0;i<Math.ceil(hw/38);i++)for(const e of[-1,1]){const x=e*(24+i*76+(e>0?31:0)),y=52+((i*37+(e>0?19:0))%3)*21;if(y>abajo)continue;g.moveTo(x-9,y);g.quadraticCurveTo(x-8,y-9,x-12,y-14);g.quadraticCurveTo(x-2,y-10,x-1,y-3);g.quadraticCurveTo(x+1,y-12,x+8,y-17);g.quadraticCurveTo(x+6,y-6,x+8,y);g.closePath()}});
  if(hw>300){g.save();g.translate(0,-salto*9);const x=hw-88;l(g,INK,5,()=>g.arc(x,-28,13,Math.PI,0));g.globalAlpha=.22*(1-dia);O(g,'#ffd97a',x,-8,62,62,0);g.globalAlpha=1;t_(g,'#ffe28a',5,()=>g.roundRect(x-15,-26,30,36,5));t_(g,'#e8604f',4.5,()=>{g.rect(x-19,8,38,9)});t_(g,'#e8604f',4.5,()=>{g.moveTo(x-18,-25);g.lineTo(x-9,-35);g.lineTo(x+9,-35);g.lineTo(x+18,-25);g.closePath()});f(g,'#ff9a3c',()=>{g.moveTo(x,-16);g.quadraticCurveTo(x+9,-2,x,4);g.quadraticCurveTo(x-9,-2,x,-16)});g.restore()}
  // luciérnagas: llegan de a poco mientras no fallas
  const lu=dia>.5?0:Math.min(14,Math.floor((r?.combo||0)/5));for(let i=0;i<lu;i++){const e=i%2?1:-1,x=e*(118+((i*.618034)%1)*Math.min(150,hw-130))+(calm?0:Math.sin(o.sec*.7+i*2)*13),y=-28-((i*.4142)%1)*78+(calm?0:Math.cos(o.sec*.9+i)*9),v=calm?.8:.45+.55*Math.max(0,Math.sin(o.sec*2.3+i*1.7));g.globalAlpha=.25*v;O(g,'#e8ff8a',x,y,9,9,0);g.globalAlpha=v;O(g,'#f3ffb8',x,y,2.8,2.8,0);g.globalAlpha=1}
}
function mover(o){const d=o.dt;if(st.ay&&!st.ay.ya&&reloj(o)>=st.ay.t){st.ay.ya=1;queja('¡mi nariz!',-84,-138,23,'#ffc9c0',.85)}for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;q.x+=(q.vx||0)*d;q.y+=(q.vy||0)*d;if(q.gv)q.vy+=q.gv*d;if(q.v<=0)st.fx.splice(i,1)}
  const r=o.run;if(!r)return;if(r.sol){const u=r.sol.N[0];if(u.s)r.dia=Math.min(1,Math.max(r.dia,r.alba||0)+d*(u.s!==2?.95:r.now>u.ya+1.1?.5:0));else r.alba=Math.max(0,Math.min(.22,(r.now-r.sol.call)/(4*r.sol.b)*.22))}
  if(r.asoma){const u=(r.now-r.asoma.t)/r.asoma.b;r.alba=u<0?0:.26*Math.min(1,u*1.2)*Math.max(0,Math.min(1,(4.6-u)/.6))}
  for(const q of r.Q){if(q.call>r.now)break;if(!q.tor){q.tor=1;const C=CASAS;if(C&&q.w!=='S'&&q.w!=='M'&&r.now-q.call<.2){const h=q.w==='E'?C.E[q.orden%16]:C[q.w];st.fx.push({tor:1,x:h[0],y:h[1]-RAD[q.w]*CASA[q.w]-4,vx:(h[0]>0?-1:1)*34,vy:-90,gv:620,v:.9,m:.9})}}}}
function draw(g,V,o){
  const {W,H}=V,r=o.run,t=r?r.now:0,sec=o.sec;mover(o);
  // en los malabares la cámara se aleja tantito para que quepan todos; el Sol da un empujón
  const T=reloj(o),mal=r?.mala.find(([a,b])=>t>=a&&t<b),zg=calm?0:.045*Math.exp(-Math.max(0,T-st.golpe)/.16)*(T>=st.golpe?1:0);st.z+=((mal&&!calm?.9:1)-st.z)*Math.min(1,o.dt*2.6);const z=st.z*(1+zg);
  const nivel=o.nivel=r?(r.L.lesson?'facil':r.L.id):(G.levels[o.look]||G.levels[0]).id,s0=Math.max(.3,Math.min(1.7,W/405,(V.floor-V.top)/(r?424:372))),piso=V.floor-(r?0:26*s0),cx=VE.cx=W/2-12*s0,hw0=W/2/s0+16,te=VE.te=(piso-V.top)/s0,C=casas(hw0-28,te),s=VE.s=s0*z,hw=hw0/z,dia=r?Math.max(r.dia,r.alba&&!r.dia?r.alba:0):0;
  /* en los rebotes más altos la cámara se va para arriba con quien va volando y Bombo queda a medias. Lo que hay que ver (dónde cae) nunca sale del todo */
  const cam=st.cam=calm||!r?0:(st.cam||0)+((st.camT||0)-(st.cam||0))*Math.min(1,o.dt*4.5);
  g.save();g.translate(cx,piso+cam*s);g.scale(s,s);fondo(g,hw,piso/s+cam,C,te/z+30+cam,o,r,dia);
  const van=r?r.van:G.levels[o.look]?.van||'LEPMC',J=[];
  const pu=r?.pulso?r.pulso(t):0,late=calm?0:.05*Math.exp(-pu/.18),enCasa=w=>{const h=w==='M'?orbita(C,r?t:sec):C[w];return {x:h[0],y:h[1]+(r||calm||w==='M'?0:Math.sin(sec*1.2+C[w][0])*3),k:CASA[w],rot:0,sx:1,sy:1,e:'z',casa:1}};
  let canta=null;
  if(r){
    const visto={};for(const q of r.Q){if(q.call>t)break;visto[q.w]=q;if(t<q.t0&&!(q.con&&t>=q.call))canta=q;const a=anda(q,t,C,te);if(q.w==='E'||q===visto[q.w])J.push([q,a])}
    for(const w of'LPMCN')if(van.includes(w)&&!visto[w])J.push([{w},enCasa(w)]);
  }else for(const w of'LPMC')if(van.includes(w))J.push([{w},enCasa(w)]);
  const ult={};for(const z of J)if(z[0].w!=='E')ult[z[0].w]=z;const vivos=J.filter(z=>!z[1].fuera&&(z[0].w==='E'||ult[z[0].w]===z));
  for(const [q,a] of vivos)if(a.casa&&!(q.w==='N'&&r?.asoma&&t>r.asoma.t+1.8*r.asoma.b)){g.globalAlpha=q.w==='S'?1:Math.max(q.w==='E'?.06:.28,1-dia);pinta(g,q.w,{...a,k:a.k*(1+(q.w==='E'?late:late*.5))},sec);g.globalAlpha=1}
  if(r?.sol?.N[0].s===2){const s2=t-r.sol.N[0].ya-1.1;if(s2>0)pinta(g,'S',{x:C.L[0]-10,y:60-(te*.5+60)*(1-Math.exp(-s2*1.1)),k:.95,rot:0,sx:1,sy:1,e:'d',cur:1},sec)}
  // un golpe pesado hace brincar todo lo que está en el pasto
  const gl=T-st.golpe,salto=calm||gl<0||gl>.34?0:Math.sin(gl/.34*Math.PI);
  monte(g,hw,(H-piso)/s,o,r,dia,salto);
  const cae=vivos.filter(z=>!z[1].casa&&z[1].y!==undefined);
  {let y=0;for(const [q,a] of cae)if((q.per>2||q.w==='S')&&!a.frente&&t>=q.cae&&t<q.fin)y=Math.max(y,-a.y+RAD[q.w]*1.15);st.camT=Math.max(0,Math.min(Math.min(170,(H-piso)/s+52),y-te/z+16))}
  for(const [q,a] of cae)if(q.ad!==undefined&&!q.dicho&&t>=q.ad){q.dicho=1;if(Core.set.guide&&!q.con&&t-q.ad<.3&&(r.L.lesson||r.L.id==='facil'||r.L.id==='dos'||!r.vis.has('a'+q.w))){r.vis.add('a'+q.w);q.dice=t}}
  if(!r){// en el menú se ve la idea: uno pesado, y alguien más en el hueco
    if(!calm){const per=1.1,p=(sec%per)/per,p2=((sec+per/2)%per)/per,otro={facil:'E',dos:'M',media:'C',nube:'N',dificil:'N',sinfin:'C'}[nivel],H1=Math.min(168,te-TOPE-96),fila=(p,H)=>[-TOPE-H*4*p*(1-p),Math.max(0,1-Math.min(p,1-p)/.06)];
      if(H1>40){const [y,c]=fila(p,H1),[y2,c2]=fila(p2,H1*.62),w='LPL'[nivel==='dos'||nivel==='dificil'?1:0];cae.push([{w},{x:-4,y:y-RAD[w]+3+c*17,k:1,rot:.12*Math.sin(p*6.283),sx:1+.3*c-.1*Math.abs(2*p-1),sy:1-.3*c+.12*Math.abs(2*p-1),e:'u',c}]);cae.push([{w:otro},{x:52+22*4*p2*(1-p2),y:y2-RAD[otro]+12+c2*7,k:1,rot:otro==='M'?p2*6.283:0,sx:1+.24*c2,sy:1-.24*c2,e:'u',c:c2,cola:p2>.5?-1.9:1.9}]);
        if(p*per<.03&&T-st.pop>.4){st.pop=st.golpe=T;st.fza=.9;st.dx=-4}else if(p2*per<.03&&T-st.pop>.4){st.pop=T;st.fza=.5;st.dx=46}}}}
  const e=T-st.pop,pop=calm?(e<.14?.5*st.fza:0):e<0?0:e<.05?st.fza*e/.05:st.fza*Math.exp(-(e-.05)/.13)*Math.cos((e-.05)*21),de=T-st.dent,con=cae.reduce((m,z)=>Math.max(m,(z[1].c||0)*({L:1.05,P:1,S:1.4,E:.45,M:.35}[z[0].w]||.6)),0),dent=Math.max(con*(e<.06?.3:1),de>=0?st.dfz*Math.exp(-de/.25):0);
  // mira a quien le toca caer primero
  const prox=cae.filter(z=>z[0].T&&!z[1].frente).map(z=>[z[0].T.find(x=>x>t-.02)??1e9,z[1]]).sort((a,b)=>a[0]-b[0])[0],obj=prox&&prox[0]<1e9?prox[1]:cae.length?cae[0][1]:null,mx=obj?(obj.x+122)/300:.35,my=obj?(obj.y+60)/260:-.6,ml=Math.hypot(mx,my)||1;st.mi=st.mi||[.3,-.8];const ka=Math.min(1,o.dt*16);st.mi[0]+=(mx/Math.max(1,ml)-st.mi[0])*ka;st.mi[1]+=(my/Math.max(1,ml)-st.mi[1])*ka;
  const br=calm?0:r?.pulso?Math.cos(pu*6.283)*.8:Math.sin(sec*3),m=st.ay&&T>=st.ay.t&&T<st.ay.t+.45?-1:T<st.until?st.m:0,dorm=dia>=1&&r&&r.sol&&t>r.sol.t0+4.6*r.sol.b;st.an=(st.an||0)+(((!r&&Core.set.dark)||dorm?1:0)-(st.an||0))*Math.min(1,o.dt*9);
  // la sombra nace un tiempo antes de caer y se cierra justo en el toque
  const som=[];if(r&&Core.set.guide)for(const [q,a] of cae){if(a.frente||!q.T||t<q.cae)continue;const k=q.T.findIndex(x=>x>t-.03);if(k<0)continue;const u=1-(q.T[k]-t)/q.b;if(u>0&&(k===0||(q.T[k]-t)<(q.T[k]-q.T[k-1])*.62))som.push([dondeX(q,k),Math.min(1,u),RAD[q.w]])}
  const pat=calm||gl<0||gl>.5?0:Math.sin(Math.min(1,gl/.5)*Math.PI)*.8,cp=cae.find(z=>z[1].c>.05);
  bombo(g,sec,{m:dorm?0:m,pop,dent,patas:Math.max(pat,de>=0&&de<.5&&!calm?st.dfz*Math.sin(de/.5*Math.PI):0),dx:con>.05&&cp?Math.max(-50,Math.min(50,cp[1].x)):Math.abs(e)<.6||de<.6?Math.max(-50,Math.min(50,st.dx)):0,br,mira:st.mi,som,antifaz:st.an,brazos:Math.max(0,Math.min(1,pop*1.1)),lengua:!!mal&&!dorm});
  g.save();g.translate(176,14-salto*10);const ob2=canta&&!calm?J.find(z=>z[0]===canta)?.[1]:obj,an=ob2&&ob2.y!==undefined?Math.atan2(ob2.y+10,ob2.x-146):-2.1;st.te=(st.te??-2.1)+(Math.max(-2.75,Math.min(-1.75,an))-(st.te??-2.1))*Math.min(1,o.dt*10);copernica(g,sec,{m:T<st.cmu?st.cm:canta?1:0,br,ang:st.te});
  if(canta){const u=t-canta.call,v=canta.t0-t,k=calm?1:Math.min(1,u/.09)*(1+.22*Math.exp(-u/.07)*(u>.05?1:0))*Math.min(1,v/.1);if(k>.02)globo(g,sec,canta.w,k)}g.restore();
  if(r?.asoma)asoma(g,C,te,r,t,sec);
  part(g,1);cae.sort((a,b)=>(RAD[b[0].w]||0)-(RAD[a[0].w]||0));for(const [q,a] of cae){pinta(g,q.w,a,sec);if(a.canta>.05&&!calm)notita(g,a,RAD[q.w]*CASA[q.w]);
    // el letrerito se va volando con quien se despide
    const v=q.dice===undefined?1:(t-q.dice)/(q.b*1.7);if(v>=0&&v<1){const e=q.w==='C'?-1:1;g.save();g.globalAlpha=Math.min(1,v*9,(1-v)*5);g.font='400 19px "Cherry Bomb One","Arial Rounded MT Bold",sans-serif';g.textAlign=e>0?'left':'right';g.textBaseline='middle';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.fillStyle=PAP;const X=a.x+e*(RAD[q.w]+(q.w==='P'?24:12)),Y=a.y-RAD[q.w]*.35;g.strokeText('¡adiós!',X,Y);g.fillText('¡adiós!',X,Y);g.restore()}}
  part(g);g.restore();
}
/* EL SOL SE ASOMA: ya que acabó la canción baja tantito, a ver si ya le toca. Siempre lo regresan */
const gorroSol=g=>{g.save();g.translate(2,-14);g.scale(1.42,1.42);t_(g,'#7d5be0',5,()=>{g.moveTo(-34,-20);g.bezierCurveTo(-26,-56,14,-60,32,-42);g.bezierCurveTo(48,-32,52,-16,50,0);g.bezierCurveTo(42,-12,36,-20,26,-27);g.quadraticCurveTo(-4,-40,-34,-20)});t_(g,PAP,4.5,()=>{g.moveTo(-38,-15);g.quadraticCurveTo(-6,-42,31,-25);g.quadraticCurveTo(36,-18,29,-15);g.quadraticCurveTo(-6,-29,-32,-6);g.quadraticCurveTo(-41,-6,-38,-15)});O(g,PAP,50,3,7,7,4);g.restore()};
function asoma(g,C,te,r,t,sec){
  const A=r.asoma,u=(t-A.t)/A.b,id=r.L.id;if(u<0||u>5.2)return;const su=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},baja=calm?(u<4?1:0):su(u/.8)*(1-su((u-4)/.7)),x=C.S[0]-18,y=-te-86+baja*166,e=u<2?'d':u<4?'o':'x';
  if(baja<=0)return;pinta(g,'S',{x,y,k:.95*(1+(calm?0:.06*Math.exp(-(u%1)/.18)*(u<2?1:0))),rot:0,sx:1,sy:1,e},sec);if(id==='media'){g.save();g.translate(x,y);gorroSol(g);g.restore()}
  // cada noche lo corre alguien distinto
  if(id==='dos'&&u>1.8){const v=su((u-1.8)/1.6);pinta(g,'E',{x:x-6+(1-v)*-210,y:y+78+(1-v)*90,k:1,rot:calm?0:-(1-v)*6,sx:1,sy:1,e:'u'},sec)}
  if(id==='nube'&&u>1.8){const v=su((u-1.8)/1.2);pinta(g,'N',{x:x-(1-v)*330,y:y+16,k:2.1,rot:0,sx:1,sy:1,e:u<3?'d':'z'},sec)}
  const dice=(k,f)=>{if(u>=k&&!A['d'+k]){A['d'+k]=1;f()}},S_=txt=>di(txt,x-(id==='media'?70:60),y+96,20,PAP,1),K_=txt=>{di(txt,128,-92,21,PAP,1.1);st.cm=-1;st.cmu=t+1};
  if(id==='facil'){dice(1,()=>S_('¿ya?'));dice(2.6,()=>K_('¡Todavía no!'))}
  else if(id==='dos'){dice(1,()=>S_('¿y ahora?'));dice(3.2,()=>K_('¡Que no!'))}
  else if(id==='media'){dice(1,()=>S_('Soy la Luna.'));dice(2.6,()=>K_('…no.'))}
  else{dice(1,()=>S_('¿ya, ya, ya?'));dice(3,()=>S_('¡shhh!'))}
}
/* las rayitas de quien está cantando */
function notita(g,a,R){const k=a.canta;for(let i=0;i<5;i++){const an=-Math.PI*(.14+.18*i),d=R*1.35+10+(1-k)*13;l(g,PAP,3.4*k+.6,()=>{g.moveTo(a.x+Math.cos(an)*d,a.y+Math.sin(an)*d);g.lineTo(a.x+Math.cos(an)*(d+9*k),a.y+Math.sin(an)*(d+9*k))})}}
function part(g,ray){for(const q of st.fx){if(!!q.ray!==!!ray)continue;const k=Math.max(0,q.v/q.m);g.globalAlpha=Math.min(1,k*2.4);
  if(q.txt){g.font=`400 ${q.z}px "Cherry Bomb One","Arial Rounded MT Bold",sans-serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y)}
  else if(q.tor){g.save();g.translate(q.x,q.y);g.rotate(q.v*14);t_(g,'#c9c6e6',2.6,()=>{g.rect(-5,-7,10,5);g.rect(-2,-2,4,9)});g.restore()}
  else if(q.ray){const u=1-k,a=q.x0+q.R*(.75+u*.5),b=q.R*(1.05+u*.62);l(g,q.c,5*k+1,()=>{g.moveTo(q.x+Math.cos(q.a)*q.R*(.8+u*.5),q.y+Math.sin(q.a)*q.R*(.45+u*.35));g.lineTo(q.x+Math.cos(q.a)*b,q.y+Math.sin(q.a)*b*.62)})}
  else t_(g,q.c,2.6,()=>g.ellipse(q.x,q.y,q.r,q.r,0,0,7));g.globalAlpha=1}}
const di=(txt,x,y,z,c=PAP,v=.8)=>st.fx.push({txt,x,y,z,c,v,m:v,vy:-34});
const LEC=[['Llega y se va','L','Si la voz sube, alguien llega. Si baja, el rebote que sigue es el último',['L0:3|L0:5|L0:2|L0:4',12]],['Luna y estrellita','LE','En el hueco, tres rebotitos seguidos',['L0:4 E2.5|L0:3 E2.5|L0:5 E4.5|L0:4 E2.5',12]],['El planeta y su lunita','PM','Él cae largo y parejo; ella, justo en medio',['P0:4|P0:3|P0:5|P0:2',12]],['Luna y cometa','LC','El cometa va tarde: cae pegadito antes que ella',['L0:5 C3.5:2|L0:5 C1.5:3|L0:5 C3.5:2|L0:4 C1.5:2',12]],['Luna y nube','LN','Dos a contratiempo, uno de cada lado',['L0:5 N2.5 N6.5|L0:5 N4.5|L0:5 N2.5 N6.5|L0:3 N2.5',12]],['Lunita y cometa','PMC','Los dos en el mismo hueco: en medio y pegadito',['P0:5 C3.5:3|P0:4 C3.5:2|P0:5 C1.5:3|P0:3 C1.5:2',12]],['Malabares','LPE','La Luna y el planeta se turnan, y en medio se cuela alguien',['L0:4:4 P2:3:4 E8.5',16]]];
const G={
  id:'panzaU',name:'Panza arriba',night:'18,14,46',floor:.86,songVol:.48,
  bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: de noche, en un campamento, un oso acostado boca arriba rebota con la panza todo lo que se cae del cielo, mientras una topo astrónoma mira por su telescopio',
    intro:'El cielo está mal atornillado y todo rebota en la panza de Bombo. Si una voz sube, alguien llega dos tiempos después. Si baja, le queda un solo rebote.',
    dark:'Con antifaz',learn:'Práctica',quit:'Salir del campamento',other:'Elegir otra canción',guide:'Mostrar la sombra de lo que cae',
    learnp:'Primero lo hace Bombo y después te toca. Cada vez rebotan distinto número de veces: oye cuándo se despiden.',learnend:'Un truco: los pesados son tu pulso. No dejes de contarlos y mete a los chiquitos en medio.',
    ranks:['Cada quien en su lugar','El cielo quedó casi igual','Quedó medio chueco','Hay una luna en el jardín','Se cayó el cielo completo'],count:(a,b)=>`Le atinaste a ${a} de ${b} rebotes.`,help:'En Práctica puedes ensayar a cada pareja por separado.',burnt:()=>'',over:'Bombo ya no puede ni con una pluma.',endless:n=>n<30?`${n} rebotes. Apenas la entrada`:n<150?`${n} rebotes. Panza de campeón`:n<350?`${n} rebotes. El cielo te debe una`:n<700?`${n} rebotes. Ya nadie sabe qué va en dónde`:`${n} rebotes. Bombo es patrimonio del bosque`},
  levels:[['facil','Noche de campamento','La Luna y la estrellita','Fácil',AMA,'LE'],['dos','Donde cabe uno','El planeta no viaja solo','Fácil','#ffa07a','LEPM'],['media','Se aflojó un tornillo','Llega el cometa, siempre tarde','Media','#7fd8c8','LEPMC'],['nube','En las nubes','Una nube que cae a contratiempo','Difícil','#cdbcf5','LEPMCN'],['dificil','Se cayó todo','Todos juntos, y el que faltaba','Imposible','#ff8b7e','LEPMCN'],['sinfin','Lluvia de todo','Llegan de uno en uno','Sin fin','#ffc531','LEPMCN']].map(([id,name,note,niv,color,van])=>({id,name,note,niv,sub:id==='sinfin'?'cada vez más rápido':`${Math.round(DATA[id].len)} s`,color,van,ink:INK,song:id+'.mp3',data:DATA[id],endless:id==='sinfin'})),
  lessons:LEC.map(([name,van,desc,[caen,paso]])=>({name,desc,id:'prac',van,caen,paso,b:.52})),
  cast:[{name:'Bombo',desc:'Oso. Salió a ver las estrellas acostado. Ahora trabaja.',draw(g,t){g.translate(12,-6);g.scale(.6,.6);const p=t%1.05,q=t%7>5.2;bombo(g,t,{m:q?-1:0,pop:!q&&p<.4?Math.exp(-p/.1)*Math.cos(p*20):0,dent:q?.8:0,mira:[.5,-.8],br:Math.sin(t*3)})}},
    {name:'Copérnica',desc:'Topo y astrónoma. No ve nada, así que oye primero que nadie quién viene.',draw(g,t){g.translate(16,-2);g.scale(1.75,1.75);copernica(g,t,{m:t%6>4.6?1:0,ang:-2.1+Math.sin(t)*.3,br:Math.sin(t*3)})}},
    {name:'La Luna',desc:'Pesada y puntual: cae cada dos tiempos y ni se despierta.',draw(g,t){g.translate(-4,-58);g.scale(1.35,1.35);CIELO.L(g,t,{e:t%5>3.8?'o':'z',gorro:Math.sin(t*2)*.1})}},
    {name:'La estrellita',desc:'Tomó café. Cruza la panza en tres brinquitos.',draw(g,t){g.translate(0,-54-Math.abs(Math.sin(t*6))*18);g.scale(1.9,1.9);CIELO.E(g,t,{e:'o'})}},
    {name:'El planeta',desc:'Jura que ese aro es un hula-hula. Rebota altísimo, siempre igual.',draw(g,t){g.translate(0,-65);g.rotate(Math.sin(t*4)*.1);g.scale(1.7,1.7);CIELO.P(g,t,{e:t%6>4.4?'u':'d'})}},
    {name:'La lunita',desc:'Va con el planeta a todos lados. Cuando él sube, ella baja.',draw(g,t){g.translate(0,-52-Math.abs(Math.sin(t*3))*34);g.scale(2.5,2.5);CIELO.M(g,t,{e:t%5>3.8?'o':'u'})}},
    {name:'El cometa',desc:'Pasa cada 76 años y siempre va tarde: cae pegadito antes que el pesado.',draw(g,t){g.translate(-26,-48);g.scale(1.7,1.7);CIELO.C(g,t,{e:t%5>3.6?'u':'d',cola:-.6})}},
    {name:'La nube',desc:'No pesa nada. Flota de un lado al otro y cae a contratiempo.',draw(g,t){g.translate(-2,-66+Math.sin(t*1.5)*6);g.scale(1.7,1.7);CIELO.N(g,t,{e:t%7>5?'z':'d'})}},
    {name:'El Sol',desc:'Todavía no es su turno.',draw(g,t){g.translate(0,-65);g.scale(.92,.92);CIELO.S(g,t,{e:'d'})}}],
  build,draw,tick:mover,
  reset(){st.fx.length=0;st.cam=st.camT=0;st.ay=null;st.until=st.cmu=st.pop=st.dent=st.golpe=-9;st.fza=0;st.dx=0;st.dfz=1},
  onTap(){},
  onHit(a,q,why){const r=Core.run,A=Core.ac.currentTime;for(const n of a){n.ya=r.now;S.boing(A,n.w,n.Q.m[n.k],q===2?1:.78);const x=dondeX(n.Q,n.k),gr={L:1.1,P:1.05,S:1.6,E:.6,N:.75,M:.5}[n.w]||.8,pe=PESADO[n.w];st.pop=r.now;st.fza=gr;st.dx=x;st.m=1;st.until=r.now+(pe?.34:.2);st.dent=-9;if(pe)st.golpe=r.now;
      const N=q===2?6:4;for(let k=0;k<N;k++)st.fx.push({ray:1,a:Math.PI+(k<N/2?.07+k*.115:.93-(N-1-k)*.115)*Math.PI,x,y:-TOPE+4+x*x/9025*30,R:pe?60+gr*22:30+gr*22,c:q===2?PAP:'#cfc6f5',v:.26,m:.26});
      if(n.last){const Q=n.Q,m=Q.m[n.k];S.silba(A,Math.max(.12,Q.fin-r.now),n.w,m,m+17,0,'sube');if(pe||n.w==='E')S.ting(r.start+Q.fin,n.w==='S'?84+(m%12):cerca([m%12,(m+7)%12],n.w==='E'?93:n.w==='L'?84:88),pe?.42:.26);st.cm=1;st.cmu=Q.fin+.35}}
    if(why)di(why,0,-TOPE-6+58,17)},
  onMiss(n,why){const r=Core.run,A=Core.ac.currentTime,pe=PESADO[n.w],x=dondeX(n.Q,n.k);n.ya=r.now;S.zape(A);if(n.last){if(pe)S.rueda(A+.16);else{S.pop(A+NARIZ,.9);st.ay={t:r.now+NARIZ-.02}}}
    st.m=-1;st.until=r.now+(pe?.62:.42);st.dent=r.now;st.dfz=pe?1.35:.6;st.dx=x;st.pop=-9;st.cm=-1;st.cmu=r.now+.7;queja(why||(pe?az(['¡uf!','¡ay, mi panza!','¡auch!']):az(['ups','ay'])),-62,-TOPE-30,why?19:23,'#ffc9c0',.85)},
  onStray(){const r=Core.run;S.pop(Core.ac.currentTime,.7);st.pop=r.now;st.fza=.4;st.dx=0},
  onBurn(){},
  eyes(g,V,o){const s=VE.s||1,T=reloj(o),m=T<st.until?st.m:0,e=T-st.pop,p=e>=0&&e<.4&&!calm?st.fza*Math.exp(-e/.1):0;g.save();g.translate(VE.cx||V.W/2,V.floor);g.scale(s,s);g.save();g.translate(-116,-62-p*12);g.rotate(-.2);g.scale(1.15,1.15);t_(g,ROS,4.5,()=>{g.moveTo(-34,-9);g.quadraticCurveTo(0,-17,34,-9);g.quadraticCurveTo(39,8,20,9);g.quadraticCurveTo(6,9,0,2);g.quadraticCurveTo(-6,9,-20,9);g.quadraticCurveTo(-39,8,-34,-9)});for(const e of[-1,1])l(g,INK,3.4,()=>{if(m<0){g.moveTo(e*18-6,-6);g.lineTo(e*18+6,2);g.moveTo(e*18+6,-6);g.lineTo(e*18-6,2)}else g.arc(e*18,-5,6.5,.2,Math.PI-.2)});g.restore();
    l(g,'#ffe0ad',4.5,()=>{g.ellipse(4,0,97+p*5,TOPE+p*22,0,Math.PI*1.1,Math.PI*1.97)});if(o.still)part(g);g.restore()},
  over(g,V,o){const r=o.run;if(!r||!['play','pause'].includes(o.mode))return;const t=o.now;if(r.L.lesson)return letrero(g,V,t<r.tu-.1?'Oye el aviso y mira a Bombo':t<r.tu+2.6?'¡Te toca!':'');
    if(!Core.set.guide)return;const q=r.pre.findLast(q=>t>=q.call-.1&&t<Math.min(q.fin,q.call+3.6));if(q)letrero(g,V,{L:'Luna: larga y pareja',P:'Planeta largo, lunita en medio',M:'La lunita: justo en medio',E:'Estrellita: tres seguidas',C:'Cometa: pegadito antes',N:'Nube: dos a contratiempo',S:'¡¿El Sol?!',J:'¡Malabares!',A:'Si baja, el que sigue es el último'}[q.w])}
};
function letrero(g,V,a){if(!a)return;const z=Math.min(27,V.W*.058,V.H*.056),y=V.H-z*(V.H<480?.9:1.5);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=INK;g.fillStyle=PAP;g.font=`400 ${z}px "Cherry Bomb One","Arial Rounded MT Bold",sans-serif`;{const w=g.measureText(a).width;if(w>V.W-28)g.font=g.font.replace(/[\d.]+px/,(z*(V.W-28)/w).toFixed(1)+'px')}g.lineWidth=8;g.strokeText(a,V.W/2,y);g.fillText(a,V.W/2,y)}
/*hook*/
Core.pon(G,{S,st,VE,caida,vacio});

}
})();
(()=>{/* ================ copias ================ */
{
/* MURCIÉLAGO CARTERO. Una sola regla de oído: plin, plon, chillas. Lo que tarde en volver el eco es justo lo que falta para la roca: espera lo mismo y esquiva.
   La medida la empiezas tú con tu propio toque. Cada distancia tiene además su voz: cerca, agudo y seco (y las gotas rebotan desde antes); lejos, grave y con mucha cueva.
   Si el eco vuelve como timbre es un buzón: el mismo tiempo, pero entregas.
   Mientras sople el viento (un túnel), cada esquivada vuelve a chillar. El viento se corta con el último eco: el toque que sigue ya solo esquiva. */
const DATA={"ronda": {"len": 0, "size": 0, "voces": 0}, "mojado": {"len": 0, "size": 0, "voces": 0}, "luna": {"len": 0, "size": 0, "voces": 0}, "pico": {"len": 0, "size": 0, "voces": 0}, "urgente": {"len": 0, "size": 0, "voces": 0}, "noche": {"len": 0, "size": 0, "voces": 0}}, BANCO={"m":{"plin":[21.8424,0.612,88,0.0],"plon":[22.5044,0.712,84,0.0],"gotita":[23.2664,0.172,96,0.0],"chillido":[23.4884,0.252,93,0.0],"ecoC":[23.7904,0.212,99,0.0],"ecoN":[24.0524,0.872,84,0.0],"ecoL":[24.9744,2.012,72,0.0],"dinC":[27.0363,0.412,91,0.0],"dinN":[27.4983,1.172,84,0.0],"dinL":[28.7203,2.012,76,0.0],"fuit":[30.7823,0.512,76,0.0],"clac":[31.3443,0.312,0,0.0],"ting":[31.7063,0.912,88,0.0],"bonk":[32.6683,0.512,0,0.0],"cof":[33.2303,0.272,0,0.0],"shh":[33.5523,0.562,0,0.0],"hmf":[34.1643,0.462,45,0.0],"pop":[34.6763,0.132,0,0.0]}};
const {hiss,kit,hz,calm}=Core;
/* d: tiempos entre tu chillido y el eco. e: los ecos que vuelven, contados desde el primero */
const TIPO={C:{d:.5,e:[0],n:'De cerca'},N:{d:1,e:[0],n:'Un tiempo'},L:{d:2,e:[0],n:'De lejos'},D:{d:1,e:[0,.5],n:'Dobles'},X:{d:4,e:[0],n:'La Luna'}};
/* ---------- notas ---------- */
const cerca=(pcs,m)=>{for(let d=0;d<7;d++)for(const e of[1,-1])if(pcs.includes(((m+d*e)%12+12)%12))return m+d*e;return m}, abajo=(pcs,m)=>{while(!pcs.includes(m%12))m--;return m}, arriba=(pcs,m)=>{while(!pcs.includes(m%12))m++;return m};
/* en un acorde con séptima mayor, la raíz y la séptima chocan entre sí: los avisos se quedan con la tercera y la quinta */
const sinroce=c=>{const v=c.filter(x=>!c.some(y=>(x-y+12)%12===1||(y-x+12)%12===1));return v.length>1?v:c};
/* ---------- sonidos ---------- */
/* una muestra sin sala y con lado: lo que está cerca suena seco */
const seca=(t,n,m,v,lado=0)=>{const q=BANCO.m[n],A=Core.ac,s=A.createBufferSource(),a=A.createGain(),p=A.createStereoPanner();s.buffer=GbatU.bank.buf;s.playbackRate.value=q[2]&&m?2**((m-q[2])/12):1;a.gain.value=v;p.pan.value=lado;s.connect(a);a.connect(p);p.connect(Core.bus);s.start(t,GbatU.bank.lead+q[0],q[1])};
const VOL={gota:.62,gotita:.46,ecoC:.74,ecoN:.74,ecoL:.66,ecoX:.75,dinC:.52,dinN:.55,dinL:.62,viento:.36,chilla:.56,gira:.62,entrega:.55};
const hay=(n,o)=>BANCO.m[n]?n:o;
const S={
  gota(t,k,m){Core.muestra(t,k?'plon':'plin',m,VOL.gota)},
  gotita(t,m,lado=.1,v=1.35){seca(t,'gotita',m,VOL.gotita*v,lado)},
  eco(t,k,m,v=1){k=k==='D'?'N':k;seca(t,'eco'+k,m,VOL['eco'+k]*v,{C:.1,N:.22,L:.3,X:.3}[k])},
  timbre(t,k,a,b,q){k=k==='D'?'N':k;const v=VOL['din'+k],l={C:.1,N:.22,L:.3}[k];seca(t,'din'+k,a,v,l);seca(t+q,'din'+k,b,v*.95,l)},
  brillo(t,m){Core.muestra(t,'ting',m,.36)},
  chilla(t,m){Core.muestra(t,'chillido',m,VOL.chilla)},
  gira(t,m){Core.muestra(t,'fuit',m,VOL.gira)},
  entrega(t,ms){seca(t,'clac',0,VOL.entrega);ms.forEach((m,i)=>Core.muestra(t+.012+i*.07,'ting',m,VOL.entrega*(i?.62:.8)))},
  gorra(t){seca(t,'pop',0,.3)}, bonk(t){seca(t,'bonk',0,.75)}, cof(t){seca(t,'cof',0,.6)}, shh(t){seca(t,'shh',0,.5,.35);seca(t+.09,'shh',0,.32,-.5)}, hmf(t,m){Core.muestra(t,'hmf',m,.5)},
  papel(t,v){seca(t,'papel',0,v||.6)}, clic(t,v=.9){seca(t,'clic',0,v)}, apaga(t){seca(t,'apaga',0,.5)},
  viento(t,d,H){vienta(t,d,H,VOL.viento)}, calma(t){seca(t,hay('fup','pop'),0,.6,-.2)},
  ambos(t,m,mi){Core.muestra(t,hay('chifuit','fuit'),m,VOL.gira);if(!BANCO.m.chifuit)Core.muestra(t,'chillido',mi,.4)},
  salida(t,ms){Core.muestra(t,'fuit',ms[0],VOL.gira);ms.forEach((m,i)=>Core.muestra(t+.004+i*.06,'ting',m+(i?0:12),.4))},
  toc(t,d){seca(t,hay('toc','clac'),0,d?.8:.7)}, corre(t){seca(t,hay('corre','shh'),0,.85)}, portazo(t){seca(t,hay('portazo','bonk'),0,1.2)}, bisagra(t){seca(t,hay('bisagra','hmf'),0,.5)}, moquea(t){seca(t,hay('moquea','cof'),0,1.6)},
  pinza(t,d){Core.muestra(t,hay('pinza','clic'),0,.8)}, mece(t){seca(t,hay('mece','hmf'),0,.6)}, plop(t){seca(t,hay('plop','pop'),0,.8)}, inhala(t,_,b){seca(t,hay('inhala','shh'),0,.9)}, achu(t){seca(t,hay('achu','cof'),0,.95)}, zafa(t,d){seca(t,hay('zafa','pop'),0,.6)}, chapuzon(t){seca(t,hay('chapuzon','shh'),0,.9)},
  frenazo(t){seca(t,hay('frenazo','shh'),0,.8)}, frenito(t){seca(t,hay('frenito','shh'),0,.5)}, zapato(t,d){seca(t,hay('zapato','clic'),0,d?.8:.95)}, semaforo(t,d){seca(t,hay('semaforo'+d,'clic'),0,.7)}, claxon(t){seca(t,hay('claxon','hmf'),0,.7)}, suspiro(t){seca(t,hay('suspiro','hmf'),0,.6)},
  bum(t){seca(t,hay('bum','bonk'),0,1)}, brasa(t){seca(t,hay('brasa','papel'),0,.55)}, dobla(t){seca(t,'papel',0,.6)}, luz(t){seca(t,'clic',0,.9)}, sorpresa(t,d){seca(t,d?hay('viva','shh'):hay('sorpresa','shh'),0,d?.7:.85)}, espantasuegras(t,d){seca(t,hay('espanta','hmf'),0,d?1.05:.7)}, uy(t){seca(t,hay('uy','hmf'),0,.6)}, cohetito(t,d){seca(t,hay('cohetito','pop'),0,1.4)}
}, AVISAN=['gota','gotita','eco','timbre','brillo','viento','calma'], TUYOS=['chilla','gira','entrega','ambos','salida'];
/* el viento del túnel: aire que silba en la quinta del acorde sobre un zumbido en la raíz. H: a qué nota va en cada momento */
function vienta(t,d,H,v=1){
  const A=Core.ac,s=A.createBufferSource(),g=A.createGain(),B=[],O=[],T=t+d;s.buffer=Core._.noise;s.loop=true;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.09);g.gain.setValueAtTime(v,Math.max(t+.1,T-.02));g.gain.linearRampToValueAtTime(0,T+.004);
  for(const [o,q,a] of[[0,26,1.5],[12,30,.45],[0,1.1,.05]]){const f=A.createBiquadFilter(),w=A.createGain();f.type='bandpass';f.Q.value=q;w.gain.value=a;s.connect(f);f.connect(w);w.connect(g);f.frequency.setValueAtTime(hz(H[0].q+o),t);B.push([f,o])}
  for(const [o,a] of[[0,.1],[7,.05],[12,.035]]){const n=A.createOscillator(),w=A.createGain();n.type='triangle';w.gain.value=a;n.connect(w);w.connect(g);n.frequency.setValueAtTime(hz(H[0].r+o),t);n.start(t);n.stop(T+.02);O.push([n,o])}
  for(const h of H.slice(1)){for(const [f,o] of B)f.frequency.setTargetAtTime(hz(h.q+o),t+h.t,.035);for(const [n,o] of O)n.frequency.setTargetAtTime(hz(h.r+o),t+h.t,.03)}
  g.connect(Core.bus);s.start(t,.1);s.stop(T+.02);
}
/* ---------- la canción se vuelve notas ----------
   Cada tramo entre un chillido y su esquivada es un q (r.Q). Un túnel son varios q seguidos con q.tun={i,n}; el toque que comparten dos tramos es una sola nota. */
const VECINO=['topo','arana','gusanos','gruta'];
const vacio=()=>({notes:[],ev:[],avisos:[],Q:[],vientos:[],tramos:[],finales:[],buzones:0,cuenta:0,len:0,tail:.9});
const nuevoQ=(r,q)=>{q.i=r.cuenta++;q.t2=q.tg.at(-1);q.ini=q.t0??q.ts-q.b;q.sig=null;const u=r.Q.at(-1);if(u)u.sig=q;r.Q.push(q);return q};
/* el eco de un tramo, con la voz de su distancia. sube: escalones que ya se treparon dentro de un túnel */
function eco(r,q,c,sube=0){
  const {k,b}=q;q.te.forEach((t,j)=>{
    if(q.buz&&k!=='X'){const a=cerca(c(t),{C:91,N:84,L:77}[k]+1+sube),co=c(t).filter(x=>c(q.tg[0]).includes(x)),z2=abajo(co.length&&!r.quieta?co:c(t),a-3);r.ev.push({t,f:z=>S.timbre(z,k,a,z2,b/4)});r.avisos.push([+t.toFixed(4),k==='C'?.17:.3,'timbre '+k])}
    else{const m=cerca(c(t),{C:98,N:84,D:84,L:72,X:64}[k]+j*2+sube);const v=q.tun&&k==='C'?1.22:1;/* que le gane al viento */r.ev.push({t,f:z=>S.eco(z,k,m,v)});r.avisos.push([+t.toFixed(4),k==='C'?.17:.3,'eco '+k])}});
}
function reparto(r,t0,b,k,ac,buz,auto){
  const T=TIPO[k],D=T.d*b,ts=t0+2*b,c=t=>ac(t+.02),q=nuevoQ(r,{k,b,t0,ts,D,te:T.e.map(e=>ts+D+e*b),tg:T.e.map(e=>ts+2*D+e*b),buz:buz||k==='X',N:[],auto});
  const {plin,plon}=llama(r,t0,b,c),mi=cerca(c(ts),93),ev=(t,f)=>r.ev.push({t,f}),av=(t,n,d=.3)=>r.avisos.push([+t.toFixed(4),d,n]);
  q.vec=buz?VECINO[r.buzones++%4]:0;q.dir=T.e.map((_,j)=>k==='D'?-1:r.dir=-(r.dir||1));
  // con algo pegado, cada gota rebota: se sabe desde antes de chillar
  if(k==='C')[[.5,plin],[1.5,plon]].forEach(([x,m])=>{const g=m+12>101&&!r.quieta?m:m+12;ev(t0+x*b,z=>S.gotita(z,g,.1,r.quieta?1:1.35));av(t0+x*b,'gotita',.1)});
  eco(r,q,c);
  if(k==='X')for(const [a,s] of[[ts,1],[q.te[0],-1]])for(let j=1;j<4;j++){const m=arriba(c(a+j*b),s>0?84+j*4:100-j*4);ev(a+j*b,z=>S.brillo(z,m));av(a+j*b,'brillo',.2)}
  const mete=(t,w,o)=>{const n={t,s:0,w,Q:q,...o};if(auto)n.auto=true;q.N.push(n);r.notes.push(n)};
  mete(ts,'ik',{m:mi,group:'Chillidos'});
  q.tg.forEach((t,j)=>{const a=c(t),m=cerca(a,j?81:76);mete(t,'va',{j,m,ms:[m,arriba(a,m+3),arriba(a,arriba(a,m+3)+3),...(k==='X'?[m+12]:[])],group:k==='X'?'La Luna':buz?'Buzones':T.n})});
  return q;
}
/* plin, plon: siempre igual */
function llama(r,t0,b,c){
  const plin=cerca(c(t0),88),plon=abajo(c(t0+b),plin-3);r.ev.push({t:t0,f:z=>S.gota(z,0,plin)},{t:t0+b,f:z=>S.gota(z,1,plon)});r.avisos.push([+t0.toFixed(4),.3,'plin'],[+(t0+b).toFixed(4),.3,'plon']);return {plin,plon};
}
/* un túnel. P: las distancias de cada tramo, p. ej. 'NNC'. El viento empieza con el plin y se corta con el último eco.
   Todo va trepando por el acorde: cada toque es la siguiente nota de la escalera, y la última esquivada suelta el acorde entero. */
function tunel(r,t0,b,P,ac,buz,auto){
  const c=t=>ac(t+.02),n=P.length,{plin,plon}=llama(r,t0,b,c),L=[];let ts=t0+2*b,ant=null,alto=71;
  const pone=(t,w,o)=>{const x={t,s:0,w,...o};if(auto)x.auto=true;r.notes.push(x);return x};
  for(let i=0;i<n;i++){
    const k=P[i],D=TIPO[k].d*b,q=nuevoQ(r,{k,b,t0:i?null:t0,ts,D,te:[ts+D],tg:[ts+2*D],buz:!!buz&&i===n-1,N:[],auto,tun:{i,n}});
    q.vec=q.buz?VECINO[r.buzones++%4]:0;q.dir=[r.dir=-(r.dir||1)];
    if(!i)ant=pone(ts,'ik',{m:cerca(c(ts),93),Q:q,group:'Chillidos'});else ant.R=q;q.N.push(ant);
    // lo de cerca se avisa como siempre: dos rebotes, tiempo y medio y medio tiempo antes de chillar. Si siguen varios de cerca, la gota no deja de rebotar
    if(k==='C')for(const x of[1.5,.5]){const t=ts-x*b;if(L.some(y=>Math.abs(y-t)<.01))continue;L.push(t);const g=i?cerca(c(t),90):cerca(c(t),x>1?96:93);r.ev.push({t,f:z=>S.gotita(z,g,i?-.45:.1)});r.avisos.push([+t.toFixed(4),.1,'gotita'])}
    eco(r,q,c,Math.min(k==='C'?5:7,i));
    const t=q.tg[0],a=c(t),fin=i===n-1;alto=arriba(a,alto+1);if(alto>93)alto-=12;const m=fin&&alto<76?arriba(a,76):alto,m2=arriba(a,m+3);
    ant=pone(t,'va',{j:0,m,mi:cerca(a,Math.min(98,m+14)),ms:[m,m2,arriba(a,m2+3)],Q:q,R:null,fin,group:q.buz?'Buzones':'Túneles'});q.N.push(ant);ts=t;
  }
  const u=r.Q.at(-1),a=t0,z=u.te[0],w=[a,z];r.vientos.push(w);r.avisos.push([+a.toFixed(4),+(z-a).toFixed(4),'viento'],[+z.toFixed(4),.1,'calma']);
  // el zumbido va en la raíz del acorde y el silbido en su quinta
  const H=[];for(let x=a;x<z-.01;x+=b){const p=c(x),g=ac.todo?ac.todo(x+.02):p,h=g[0]*12+g[2];if(!H.length||H.at(-1).h!==h)H.push({t:x-a,h,r:cerca([g[0]%12],53),q:cerca([(g[2]??g[0])%12],79)})}
  r.ev.push({t:a,f:y=>S.viento(y,z-a,H)},{t:z,f:y=>S.calma(y)});
  return u;
}
/* lo que suena en cada final, contado en tiempos desde r.fin: [tiempo, sonido, dato] */
const FINALES={
  ronda:[[2,'toc',0],[2.5,'toc',1],[6,'toc',0],[6.5,'toc',1],[9,'corre'],[10,'portazo'],[12,'bisagra'],[14,'papel',1.9],[14.5,'moquea']],
  mojado:[[2,'pinza',0],[3,'pinza',1],[4,'pinza',2],[5,'pinza',3],[8,'pinza',4],[8.5,'mece'],[10,'plop'],[11,'inhala'],[12,'achu'],[13,'zafa',0],[13.25,'zafa',1],[13.5,'zafa',2],[13.75,'zafa',3],[14,'chapuzon']],
  pico:[[0,'frenazo'],[2,'zapato',0],[3,'zapato',1],[4,'zapato',0],[5,'zapato',1],[6,'zapato',0],[7,'zapato',1],[8,'semaforo',1],[9,'claxon'],[12,'corre'],[13,'semaforo',0],[13,'frenito'],[14,'suspiro']],
  urgente:[[0,'bum'],[4,'papel',1],[4,'brasa'],[10,'dobla'],[12,'luz'],[12,'sorpresa'],[12,'espantasuegras',0],[14,'uy'],[16,'espantasuegras',1],[17,'cohetito',0],[17.5,'cohetito',1],[18,'sorpresa',1]]};
const mete1=(r,s,ac,[x,k,z,P])=>k==='T'?tunel(r,s.t+x*s.b,s.b,P,ac,z):reparto(r,s.t+x*s.b,s.b,k,ac,z&&k!=='X');
function build(L){
  const r=vacio();
  if(L.lesson)return practica(L,r);
  if(L.endless)return turno(L,r);
  r.quieta=L.id==='luna';const D=L.data,B=[];for(const s of D.secs)s.ch.forEach((c,i)=>B.push([s.t+i*(s.d||4)*s.b,c]));const ac=t=>(B.findLast(x=>x[0]<=t+.001)||B[0])[1];ac.todo=t=>{const x=B.findLast(x=>x[0]<=t+.001)||B[0];return x[2]||x[1]};if(!r.quieta)for(const x of B){x[2]=x[1];x[1]=sinroce(x[1])}
  D.secs.forEach((s,i)=>{r.tramos.push({t:s.t,b:s.b,n:s.n,st:s.st,i});for(const e of s.E)mete1(r,s,ac,e)});
  const f=D.secs.at(-1),T=x=>f.t+x*f.b;r.fin=f.t;r.fb=f.b;r.F=T;
  if(L.id==='luna'){r.luna={abre:T(16),ve:T(18),jala:T(20.6),clic:T(22),e:[T(23),T(23.5),T(24)]};r.ev.push({t:T(15.7),f:S.papel},{t:T(22),f:z=>{S.clic(z);S.apaga(z+.03)}},...r.luna.e.map((t,i)=>({t,f:z=>S.clic(z,.5-.1*i)})))}
  for(const [x,n,d] of FINALES[L.id]||[]){r.finales.push({t:T(x),x,n,d});r.ev.push({t:T(x),f:z=>S[n](z,d,f.b)})}
  r.pulso=t=>{const s=D.secs.findLast(x=>x.t<=t)||D.secs[0];return (((t-s.t)/s.b)%1+1)%1};
  r.len=D.len;r.tail=1.5;return r;
}
/* ---------- práctica ---------- */
function practica(L,r){
  const b=.54,t0=.4+4*b,A=[[9,0,4,6],[5,9,0,3]],ac=t=>A[Math.max(0,Math.floor((t-t0)/b/4+1e-6))%2],bajo=[[45,48,52,42],[41,45,48,46]];let x=0;
  L.pasos.split(' ').forEach((p,i)=>{if(i===2)r.tu=t0+x*b;p[0]==='T'?tunel(r,t0+x*b,b,p.slice(2).replace('.',''),ac,0,i<2):reparto(r,t0+x*b,b,p[0],ac,p.includes('*'),i<2);x+=p.endsWith('.')?4:8*(p[0]==='T'?Math.ceil((2+[...p.slice(2)].reduce((a,c)=>a+2*(TIPO[c]?.d||0),0))/8-.01):1)});
  r.len=t0+x*b-b*.5;for(let i=-4;i<x;i++){const t=t0+i*b,c=((Math.floor(i/4)%2)+2)%2;r.ev.push({t,f:z=>kit.bass(z,bajo[c][((i%4)+4)%4],b*.42)});r.ev.push({t:t+b/2,f:z=>kit.hat(z,.03)});if(i%2)r.ev.push({t,f:z=>hiss(z,.05,.07,'bandpass',2600,1.2)})}
  r.pulso=t=>(((t-t0)/b)%1+1)%1;r.tail=.4;return r;
}
/* ---------- turno de noche: no tiene fin ----------
   La música ya está grabada por tramos (L.data.secs, uno tras otro en el archivo). Qué hay en el camino se inventa al jugar.
   PASOS: qué puede salir en cada tramo. K: tipos y qué tan seguido. hueco: tiempos libres entre uno y otro (al azar entre los dos). T: túneles posibles y qué tan seguido */
const PASOS=[
  {K:{N:1},hueco:[4,4]},
  {K:{N:3,'N*':2},hueco:[0,4]},
  {K:{N:3,'N*':1,L:3},hueco:[0,2]},
  {K:{N:2,C:4,'C*':1},hueco:[1,3]},
  {K:{L:1},hueco:[6,8],resp:1},
  {K:{N:3,C:3,L:2,'N*':1,'C*':1,'L*':1},hueco:[0,1]},
  {K:{N:2,C:2,D:3,L:1,'C*':1},hueco:[0,1]},
  {K:{N:2,C:2},T:{NN:2,NNN:2},hueco:[0,2]},
  {K:{L:1,'L*':1},hueco:[5,8],resp:1},
  {K:{N:1,C:2,D:1,'N*':1},T:{CCCC:3,NNNN:1},hueco:[0,1]},
  {K:{C:3,N:1,L:1,'C*':1,D:1},T:{CCCC:1,NCC:2,CCN:1,NNCC:1},hueco:[0,.5]},
  {K:{C:2,'N*':1,'L*':1,D:1},T:{CCCCCC:2,NCCNCC:2,CNCCN:1,LCCN:1},hueco:[0,.5],buz:.3},
  {K:{C:2,'C*':1,N:1,D:2},T:{CCCCCCCC:2,NCCNCCNN:2,CCNCCN:1,LCCNCC:2},hueco:[0,0],buz:.3}];
/* a fondo: casi no hay gotas sueltas y lo que más sale es lo doble y los túneles largos */
const FONDO={K:{C:1,'C*':2,'N*':1,D:4,'L*':1},T:{CCCCCCCC:2,NCCNCCNN:3,CNCCNCCN:2,LCCNCC:3},hueco:[0,0],buz:.45};
const dado=w=>{const E=Object.entries(w);let x=Math.random()*E.reduce((a,[,v])=>a+v,0);for(const [k,v] of E)if((x-=v)<0)return k;return E[0][0]};
const largo=k=>k.length>2||/^[NCL]{2}/.test(k)?2+[...k].reduce((a,c)=>a+2*TIPO[c].d,0):2+2*TIPO[k[0]].d+TIPO[k[0]].e.at(-1);
/* llena un tramo de n tiempos. Regresa [tiempo, tipo, buzón, túnel] */
function inventa(P,n,x0,tu=.42){
  const E=[];let x=x0,ant='',antes='';
  for(let v=0;v<60;v++){
    const tun=P.T&&Math.random()<tu,k=tun?dado(P.T):dado(P.K),l=largo(k);if(k===ant&&(k===antes||tun))continue;
    // los túneles y lo que va de lejos entran en tiempo entero y procuran acabar en el 1 del compás
    let X=Math.ceil(x);if(tun||k[0]==='L')for(let q=0;q<4;q++)if((X+q+l)%2===0){X+=q;break}
    if(X+l>n-1){if(v>30)break;continue}
    E.push(tun?[X,'T',Math.random()<(P.buz||0)?1:0,k]:[X,k[0],k.endsWith('*')?1:0]);antes=ant;ant=k;x=X+l+P.hueco[0]+Math.random()*(P.hueco[1]-P.hueco[0]);
  }
  return E;
}
const firma=E=>E.map(e=>e.join('')).join(' ');
function turno(L,r){
  const T=L.data.secs,LARGO=T.map(s=>4*s.n);let j=0,t=0,ant=-1,cual=-1,fir='',A=[];
  r.pasos=PASOS.length;
  r.mas=()=>{
    const ahora=r.now??0,P=PASOS[Math.min(j,PASOS.length-1)],h=Core.hondo(r),calma=j>=PASOS.length&&(j-PASOS.length)%6===5&&(h<3||(j-PASOS.length)%12===11),Q=calma?PASOS[8]:Math.random()<h*.25?FONDO:P;
    // primero en orden; después cualquiera de los tramos rápidos (o de los de descanso), un poco más arriba o más abajo, sin repetir el anterior
    let p=j,k=0;if(j>=T.length){const [mi,ma]=Core.ritmo(r,118,146,1.22),min=calma?118:mi,mx=calma?146:ma,al=calma?3:3+Math.ceil(12*Math.log2(ma/146)-.01);let c=[];for(let lo=min;c.length<4&&lo>90;lo*=.96){c=[];T.forEach((s,i)=>{if(i===cual)return;for(let q=-3;q<=al;q++){const v=60/s.b*2**(q/12);if(calma?s.resp&&Math.abs(q)<2:!s.resp&&v>=lo&&v<=mx)c.push([i,q])}});if(calma)break}[p,k]=c[Math.random()*c.length|0]}
    cual=p;const s=T[p],rit=2**(k/12),b=s.b/rit,n=4*s.n,ac0=s.ch.map(c=>sinroce(c.map(x=>((x+k)%12+12)%12))),t1=t,ac=z=>z<t1-.001?(A.findLast(a=>a[0]<=z+.001)||A[0]||[0,ac0[0]])[1]:ac0[Math.max(0,Math.min(ac0.length-1,Math.floor((z-t1)/b/(s.d||4)+1e-6)))];
    let E,v=0;do E=inventa(Q,n,j?0:4,.42+Math.min(.23,h*.05));while((firma(E)===fir||!E.length)&&v++<20);fir=firma(E);
    r.ev.push({t,justo:1,f:z=>Core.corte(z,L.buf,L.lead+s.t,(n+2)*b,rit)});
    const u={t,b,n:s.n,st:s.st,i:j,resp:s.resp?1:0};r.tramos.push(u);const antes=r.avisos.length,q0=r.Q.length;for(const e of E){const n0=r.notes.length,F={};mete1(r,{t,b},ac,e);for(let i=n0;i<r.notes.length;i++)r.notes[i].F=F/* en un obstáculo con error, lo demás ya no devuelve energía */}
    // la música ya está grabada, así que se agacha aquí: un poco mientras dura cada obstáculo (mucho en los túneles) y otro poco en cada aviso
    const V=GbatU.songVol,baja=(z,v)=>r.ev.push({t:z,f:w=>Core.duck(w,V*v)}),nivel=z=>{const q=r.Q.find((q,i)=>i>=q0&&z>=q.ini-.05&&z<q.t2-.02);return q?q.tun?.36:.8:1};
    const Z=r.avisos.slice(antes).filter(a=>!['viento','calma','brillo'].includes(a[2])).sort((a,b)=>a[0]-b[0]);
    Z.forEach(([z,d,n],i)=>{const c=n==='gotita'?.1:n.endsWith('C')?.16:Math.min(d,.24);baja(z-.05,Math.min(c<.2?.22:.4,nivel(z)*.6));if(!(Z[i+1]?.[0]-z<c+.09))baja(z+c,nivel(z+c+.01))});
    for(let i=q0;i<r.Q.length;i++)if(!r.Q[i].sig||r.Q[i].sig.ini>r.Q[i].t2+.05)baja(r.Q[i].t2,1);
    A=ac0.map((c,i)=>[t+i*(s.d||4)*b,c]);
    // lo que ya pasó se tira, para que diez minutos pesen lo mismo que uno
    const poda=(x,f)=>{let i=0;while(i<x.length&&f(x[i])<ahora-16)i++;if(i)x.splice(0,i)};poda(r.Q,q=>q.t2);poda(r.vientos,q=>q[1]);poda(r.tramos,q=>q.t+q.n*4*q.b);if(!r.guarda)poda(r.avisos,q=>q[0]+q[1]);
    t+=n*b;j++;r.len=t};
  r.pulso=t=>{const s=r.tramos.findLast(x=>x.t<=t)||r.tramos[0];return s?(((t-s.t)/s.b)%1+1)%1:0};
  return r;
}
/* ---------- pincel ----------
   LZ.k: cuánta luz le cae a lo que se dibuja (0 a 1). LZ.halo: primera pasada, solo la orilla luminosa. */
const NOCHE='#0f0b26',INK='#1a1136',PAP='#fdf3dc',MENTA='#7ff5e0',COR='#ff8fa3',VIO='#b3a2ff',AMB='#ffc84a',AZU='#4f86ff',PIEL='#b795ec',PIEL2='#dcc8ff',ALA='#7d3f9c',BOLSA='#e2574c';
const COLOR={C:COR,N:MENTA,D:MENTA,L:VIO,X:'#fff0b8'}, LZ={k:1,halo:0,c:MENTA};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), mezcla=(a,b,k)=>{const A=rgb(a),B=rgb(b);k=k<0?0:k>1?1:k;return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')}, velo=(c,a)=>{const [r,v,b]=rgb(c);return `rgba(${r},${v},${b},${a<0?0:a.toFixed(3)})`};
const CT=new Map, tin=c=>{if(LZ.k>=.985)return c;const q=Math.round(LZ.k*24),K=c+q;let v=CT.get(K);if(!v)CT.set(K,v=mezcla(NOCHE,c,q/24));return v};
const l=(g,c,w,fn)=>{g.strokeStyle=LZ.halo?LZ.c:tin(c);g.lineWidth=LZ.halo?w+7:w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const f=(g,c,fn)=>{if(LZ.halo)return;g.fillStyle=tin(c);g.beginPath();fn();g.fill()};
const t_=(g,c,w,fn)=>{g.beginPath();fn();if(!LZ.halo){g.fillStyle=tin(c);g.fill()}g.lineWidth=LZ.halo?w+7:w;g.strokeStyle=LZ.halo?LZ.c:INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const E=(g,c,x,y,a,b=a,w=4,r=0)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
const tubo=(g,c,w,fn)=>{l(g,INK,w+7,fn);if(!LZ.halo)l(g,c,w,fn)};
/* dibuja algo con orilla luminosa: c color de la orilla, k luz sobre la figura, h luz de la orilla */
const brilla=(g,c,k,h,fn)=>{const a={...LZ};if(h>.03){LZ.halo=1;LZ.c=mezcla(NOCHE,c,h);fn()}LZ.halo=0;LZ.k=k;fn();Object.assign(LZ,a)};
const az=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)}, lim=(x,a=0,b=1)=>x<a?a:x>b?b:x, suave=u=>{u=lim(u);return u*u*(3-2*u)}, cae=(a,d)=>a<0?0:Math.exp(-a/d), ancho=x=>x.replaceAll(' ','  ')/* el espacio de esta letra es muy angosto */, LETRA='Ranchers,"Arial Rounded MT Bold",sans-serif';
/* niveles, prácticas y textos. r.L.id es el lugar que se dibuja */
const LEC=[['A un tiempo','Chillas, esperas uno, eco. Esperas uno, esquivas.','N N N N N N'],
  ['El buzón','Si el eco suena din-don no esquives: entrega. El tiempo es el mismo.','N* N* N N* N N*'],
  ['De lejos','El eco tarda dos. La piedra también.','L L L L L L'],
  ['De cerca','Si las gotas rebotan, la piedra está encima: todo va al doble.','C C C C C. C. C'],
  ['Doble','Vuelven dos ecos y esquivas dos veces, igualito.','D D D D D D'],
  ['El túnel','Mientras sople el viento, cada esquivada vuelve a chillar. Se corta el viento: la última ya solo esquiva.','T:NN T:NN T:NN T:NNN T:CCCC T:CCCC T:NCC']];
const TEXTO={scene:'Escena: en una cueva casi negra, un murciélago cartero vuela con una bolsa más grande que él. Cada chillido suelta un aro de luz que dibuja la cueva',
    intro:'Plin, plon… y chillas. Lo que tarde en volver el eco es justo lo que falta para la piedra: espera lo mismo y esquiva.',
    dark:'Como murciélago',learn:'Práctica',quit:'Dejar el reparto',other:'Volver',guide:'Mostrar las palabras de ayuda',
    learnp:'Primero lo hace Don Plinio dos veces y luego te toca.',learnend:'Un truco: no cuentes la piedra, cuenta tu eco. Lo que esperaste es lo que falta.',
    ranks:['Correo certificado','Entrega puntual','Llegó, algo arrugado','Se perdió una que otra','Devuélvase al remitente'],count:(a,b)=>`Le atinaste a ${a} de ${b}.`,help:'En Práctica puedes ensayar cada distancia por separado.',burnt:()=>'',
    over:'Se te cerraron los ojos en pleno vuelo.',endless:n=>n<20?`${n} toques. Eso fue una siesta`:n<80?`${n} toques. Media ruta`:n<200?`${n} toques. Ruta completa`:n<450?`${n} toques. Doble turno`:`${n} toques. Ya amaneció y sigue`};
const NIVELES=[['ronda','Primera ronda','Su barrio, sus vecinos, sus propias narices','Fácil','#ffc84a','#1a1136'],
  ['mojado','Correo mojado','Se inundó la cueva y todo queda más cerca','Media','#6fd3e8','#1a1136'],
  ['luna','Recibo de luz','Dobles, y una clienta que vive lejísimos','Difícil','#fff0b8','#1a1136'],
  ['pico','Hora pico','Túneles: cada esquivada vuelve a chillar','Muy difícil','#ff8fa3','#1a1136'],
  ['urgente','Entrega inmediata','La carta ya está echando humo','Imposible','#e2574c','#fdf3dc'],
  ['noche','Turno de noche','Cada vez toca otra ruta','','#1a1136','#fdf3dc']]
  .map(([id,name,note,niv,color,ink])=>({id,name,note,niv,sub:id==='noche'?'Sin fin':`${Math.round(DATA[id].len)} s`,color,ink,song:id+'.mp3',data:DATA[id],endless:id==='noche'}));
/* ---------- todo lo que se ve va en este bloque (partes 2, 5 y 3) ----------
   El pincel es el de 1-reglas.js, pero aquí lo oscuro se tiñe del color de cada lugar (LZ.n): por eso se vuelve a declarar adentro del bloque. */
{
const LZ={k:1,halo:0,c:MENTA,n:NOCHE}, CT=new Map, tin=c=>{if(LZ.k>=.985)return c;const q=Math.round(LZ.k*24),K=LZ.n+c+q;let v=CT.get(K);if(!v){if(CT.size>4000)CT.clear();CT.set(K,v=mezcla(LZ.n,c,q/24))}return v};
const l=(g,c,w,fn)=>{g.strokeStyle=LZ.halo?LZ.c:tin(c);g.lineWidth=LZ.halo?w+7:w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const f=(g,c,fn)=>{if(LZ.halo)return;g.fillStyle=tin(c);g.beginPath();fn();g.fill()};
const t_=(g,c,w,fn)=>{g.beginPath();fn();if(!LZ.halo){g.fillStyle=tin(c);g.fill()}g.lineWidth=LZ.halo?w+7:w;g.strokeStyle=LZ.halo?LZ.c:INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const E=(g,c,x,y,a,b=a,w=4,r=0)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
const tubo=(g,c,w,fn)=>{l(g,INK,w+7,fn);if(!LZ.halo)l(g,c,w,fn)};
const brilla=(g,c,k,h,fn)=>{const {k:k0,halo,c:c0}=LZ;if(h>.03){LZ.halo=1;LZ.c=mezcla(LZ.n,c,h);fn()}LZ.halo=0;LZ.k=k;fn();LZ.k=k0;LZ.halo=halo;LZ.c=c0};
/* algo que da luz propia: nunca queda más oscuro que m */
const arde=(m,fn)=>{const k=LZ.k;if(!LZ.halo)LZ.k=Math.max(k,m);fn();LZ.k=k};
const letra=(g,txt,x,y,z,c=INK,al='center',fam)=>{if(LZ.halo)return;g.fillStyle=tin(c);g.textAlign=al;g.textBaseline='middle';g.font=fam?`700 ${z}px "Courier Prime",monospace`:`400 ${z}px ${LETRA}`;g.fillText(fam?txt:ancho(txt),x,y)};
/* ---------- personajes ---------- */
/* e: 'd' con sueño, 'o' abierto, 'u' contento, 'x' mareado, 'z' dormido, 'p' apretado */
function ojo(g,x,y,r,e,mx=0,my=0,lid=PIEL,lado=1){
  const w=Math.max(2.6,r*.36);
  if(e==='u')return l(g,INK,w,()=>g.arc(x,y+r*.35,r*.75,Math.PI+.2,-.2));if(e==='z')return l(g,INK,w,()=>g.arc(x,y-r*.1,r*.75,.25,Math.PI-.25));
  if(e==='x')return l(g,INK,w,()=>{const d=r*.62;g.moveTo(x-d,y-d);g.lineTo(x+d,y+d);g.moveTo(x+d,y-d);g.lineTo(x-d,y+d)});
  if(e==='p')return l(g,INK,w,()=>{g.moveTo(x-r*.7*lado,y-r*.6);g.lineTo(x+r*.55*lado,y);g.lineTo(x-r*.7*lado,y+r*.6)});
  E(g,'#ffffff',x,y,r,r*1.12,w*.9);E(g,INK,x+mx*r*.38,y+(e==='d'?r*.32:my*r*.36),r*.4,r*.44,0);E(g,'#ffffff',x+mx*r*.38+r*.13,y+(e==='d'?r*.2:my*r*.36-r*.16),r*.13,r*.13,0);
  if(e==='d')t_(g,lid,w*.9,()=>{g.ellipse(x,y,r,r*1.12,0,Math.PI-.06,.06);g.closePath()});
}
const carta=(g,x,y,r,k=1,c=PAP)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);t_(g,c,3.6,()=>g.roundRect(-15,-10,30,20,2.5));l(g,INK,2.6,()=>{g.moveTo(-13,-8);g.lineTo(0,3);g.lineTo(13,-8)});f(g,COR,()=>g.arc(0,2,3.6,0,7));g.restore()};
/* el ala: brazo, tres dedos y la telita. e: lado, a: 1 arriba, -1 abajo */
function ala(g,x,y,e,a){
  g.save();g.translate(x,y);g.scale(e,1);const u=-a*38,v=-a*30-6;
  t_(g,ALA,4.6,()=>{g.moveTo(0,-8);g.quadraticCurveTo(12,-14+u*.7,30,-14+u);g.quadraticCurveTo(56,-16+u*.95,78,2+v*1.15);g.quadraticCurveTo(62,2+v*.75,56,15+v*.55);g.quadraticCurveTo(44,6+v*.42,34,20+v*.3);g.quadraticCurveTo(22,12,0,16);g.closePath()});
  l(g,'#5b2a78',3.2,()=>{g.moveTo(30,-12+u);g.quadraticCurveTo(46,0+v*.8,55,12+v*.55);g.moveTo(29,-10+u);g.quadraticCurveTo(32,4+v*.4,34,16+v*.3)});g.restore();
}
/* gorra de cartero; el origen es el centro de la orilla de abajo */
function gorra(g){
  t_(g,AZU,4.6,()=>{g.moveTo(-23,1);g.quadraticCurveTo(-31,-19,-24,-25);g.quadraticCurveTo(0,-36,26,-26);g.quadraticCurveTo(31,-16,23,1);g.quadraticCurveTo(0,-6,-23,1)});
  f(g,'#7ba6ff',()=>{g.moveTo(-24,-21);g.quadraticCurveTo(0,-31,24,-22);g.quadraticCurveTo(0,-24,-24,-21)});l(g,INK,3,()=>{g.moveTo(-25,-9);g.quadraticCurveTo(0,-17,25,-9)});
  t_(g,'#26356e',4.4,()=>{g.moveTo(-2,-3);g.quadraticCurveTo(26,-7,42,6);g.quadraticCurveTo(28,10,2,5);g.closePath()});t_(g,AMB,3.2,()=>g.roundRect(-3,-23,17,12,2.5));l(g,INK,2.2,()=>{g.moveTo(-1,-21);g.lineTo(5.5,-16);g.lineTo(12,-21)});
}
/* el ala doblada como capita, para cuando está parado */
function capa(g,e,k=0){g.save();g.translate(e*33,-6);g.scale(e,1);g.rotate(k);t_(g,ALA,4.6,()=>{g.moveTo(-6,-10);g.quadraticCurveTo(10,-14,14,0);g.quadraticCurveTo(22,28,12,58);g.quadraticCurveTo(6,48,0,54);g.quadraticCurveTo(-6,44,-12,46);g.quadraticCurveTo(-4,18,-6,-10)});l(g,'#5b2a78',3,()=>{g.moveTo(6,-4);g.quadraticCurveTo(12,22,1,44)});g.restore()}
/* el ala usada como brazo: del hombro a donde esté la mano (x, y) */
function brazo(g,e,x,y,d=16){const X=e*35,Y=13,mx=(X+x)/2+e*d*.4,my=(Y+y)/2+d;
  t_(g,ALA,4.4,()=>{g.moveTo(X-e*4,Y-9);g.quadraticCurveTo(mx,my-9,x,y-4);g.lineTo(x-e*2,y+6);g.quadraticCurveTo(mx-e*4,my+14,X-e*2,Y+22);g.closePath()});l(g,'#5b2a78',3,()=>{g.moveTo(mx,my-2);g.quadraticCurveTo(mx-e*6,my+8,X+e*2,Y+18)});
  t_(g,'#8d5fc4',3.8,()=>g.ellipse(x,y,8.5,7.5,0,0,7));l(g,INK,2.4,()=>{for(const q of[-3,2]){g.moveTo(x+e*2,y+q);g.lineTo(x+e*6.5,y+q-1)}})}
const pie=(g,x,y,k=0)=>{t_(g,'#8d5fc4',4,()=>g.ellipse(x+4,y-k,13,7,-k*.03,0,7));l(g,INK,2.4,()=>{g.moveTo(x+8,y-k-2);g.lineTo(x+8,y-k+3);g.moveTo(x+13,y-k-1);g.lineTo(x+13,y-k+3)})};
/* gorro de fiesta y gorro de dormir; el origen es la orilla de abajo */
function gorrito(g,c='#ff8fa3',c2=AMB,k=1){g.save();g.scale(k,k);t_(g,c,4.2,()=>{g.moveTo(-17,2);g.quadraticCurveTo(0,8,17,2);g.lineTo(2,-40);g.closePath()});f(g,c2,()=>{g.moveTo(-13,-6);g.quadraticCurveTo(0,0,14,-5);g.lineTo(11,-13);g.quadraticCurveTo(0,-9,-10,-14);g.closePath();g.moveTo(-7,-21);g.quadraticCurveTo(0,-18,8,-20);g.lineTo(6,-27);g.lineTo(-4,-28);g.closePath()});t_(g,PAP,3.4,()=>{for(let i=0;i<9;i++){const a=i*.7,R=i%2?5.5:9.5;g[i?'lineTo':'moveTo'](2+Math.cos(a)*R,-42+Math.sin(a)*R)}g.closePath()});g.restore()}
function gorroNoche(g,c='#7a62e8',k=1,v=0){g.save();g.scale(k,k);const cl=mezcla(c,'#ffffff',.38);t_(g,c,4.4,()=>{g.moveTo(-24,1);g.bezierCurveTo(-24,-36,2,-46,26,-36+v*.5);g.quadraticCurveTo(48,-26+v,50,4+v);g.quadraticCurveTo(38,-12,24,1);g.closePath()});
  l(g,cl,5,()=>{g.moveTo(-12,-25);g.quadraticCurveTo(-4,-14,-4,-3);g.moveTo(5,-35);g.quadraticCurveTo(14,-22,13,-5);g.moveTo(26,-32);g.quadraticCurveTo(33,-22,33,-10)});l(g,INK,4.4,()=>{g.moveTo(-24,1);g.quadraticCurveTo(0,-7,24,1)});pega(g,51,8+v,()=>t_(g,AMB,3.2,()=>{for(let i=0;i<10;i++){const a=i*Math.PI/5-1.57,R=i%2?4:9;g[i?'lineTo':'moveTo'](Math.cos(a)*R,Math.sin(a)*R)}g.closePath()}));g.restore()}
/* Don Plinio. Mira a la derecha; el origen es el centro del cuerpo.
   ala, boca, oreja (0 a 1), infla (0 a 1), ojo, gor (false: la gorra anda volando), golpe: gota en la gorra, chueca, bolsa: vaivén, cura, tapa: se tapa la boca
   mx, my: a dónde mira. sopla: orejas y bigote hacia atrás. parado: alas dobladas y patas. md, mi: mano derecha e izquierda [x,y]. sinbolsa. tizne. mojado. feliz: la boca. fiesta, dormir: gorros. visera: gorra hasta los ojos */
function plinio(g,sec,o={}){
  const a=o.ala??0,b=o.boca||0,or=o.oreja||0,inf=o.infla||0,e=o.ojo||'d',bz=o.bolsa||0,tw=calm?0:Math.sin(sec*1.7)*.03;
  const so=o.sopla||0,PI=o.tizne?'#3a2b45':PIEL,PI2=o.tizne?'#5a4866':PIEL2;
  if(o.parado){for(const [x,q] of[[-24,0],[12,1]])pie(g,x,o.sinbolsa?44:80,o.pie&&q?o.pie*9:0);const kc=o.sinbolsa?.72:1;g.save();g.scale(1,kc);if(!o.mi)capa(g,-1,so*.4);if(!o.md)capa(g,1,-so*.3);g.restore()}else{if(!o.md)ala(g,26,-2,1,a);if(!o.mi)ala(g,-26,-2,-1,a)}
  // orejotas redondas con pliegues: se paran cuando vuelve el eco
  for(const [x,q] of[[-23,-1],[24,1]]){g.save();g.translate(x,-13);g.rotate(q*(.34-or*.2)+tw*q+or*.12-so*(q<0?.62:.5));g.scale(1+or*.14-Math.abs(so)*.12,1+or*.34);t_(g,PI,4.6,()=>{g.moveTo(-14,10);g.bezierCurveTo(-31,-18,-22,-54,q*4,-58);g.bezierCurveTo(24,-54,31,-18,14,10);g.closePath()});
    f(g,'#ff9db0',()=>{g.moveTo(-7,4);g.bezierCurveTo(-21,-18,-15,-43,q*3,-48);g.bezierCurveTo(16,-43,21,-18,8,4)});l(g,'#d9688a',3,()=>{for(const y of[-14,-24,-34]){g.moveTo(q*13-q*(y+14)*-.08,y);g.quadraticCurveTo(q*8,y+4,q*3,y+1)}});g.restore()}
  // cuerpo de una pieza, con cuello de pelusa
  t_(g,PI,5,()=>{g.moveTo(-37-inf*5,2);g.bezierCurveTo(-40-inf*6,-40-inf*3,40+inf*6,-41-inf*3,41+inf*6,2);g.bezierCurveTo(42+inf*6,38,-38-inf*6,39,-37-inf*5,2)});
  f(g,PI2,()=>{g.moveTo(-20,-12);g.bezierCurveTo(-20,-30,4,-29,9,-19);g.bezierCurveTo(14,-30,38,-28,36,-10);g.bezierCurveTo(40,14,28,22,9,22);g.bezierCurveTo(-12,22,-22,10,-20,-12)});
  // bolsa más grande que él, con cartas asomadas
  if(!o.sinbolsa){g.save();g.translate(-3,24);g.rotate(bz);
  l(g,INK,11,()=>{g.moveTo(-32,14);g.quadraticCurveTo(-38,-8,-32,-26)});l(g,'#a8332f',4.5,()=>{g.moveTo(-32,14);g.quadraticCurveTo(-38,-8,-32,-26)});
  carta(g,-25,3,-.4,.95);carta(g,25,4,.36,.95,'#cfe6ff');
  t_(g,BOLSA,5,()=>{g.moveTo(-43,9);g.quadraticCurveTo(0,2,41,9);g.quadraticCurveTo(52,30,43,46);g.quadraticCurveTo(2,57,-44,46);g.quadraticCurveTo(-53,28,-43,9)});
  t_(g,'#f07a62',4.4,()=>{g.moveTo(-45,8);g.quadraticCurveTo(0,1,43,8);g.quadraticCurveTo(47,18,43,25);g.quadraticCurveTo(18,28,0,38);g.quadraticCurveTo(-20,28,-46,25);g.quadraticCurveTo(-49,16,-45,8)});t_(g,PAP,3.6,()=>g.roundRect(-10,25,19,14,3));l(g,INK,2.6,()=>{g.moveTo(-8,27);g.lineTo(-.5,33);g.lineTo(7,27)});
  for(const x of[-28,24]){t_(g,'#8d5fc4',3.8,()=>g.ellipse(x,9,8.5,6.5,0,0,7));l(g,INK,2.4,()=>{g.moveTo(x-2,10);g.lineTo(x-2,14);g.moveTo(x+3,10);g.lineTo(x+3,14)})}g.restore()}
  else l(g,'#a78ae0',3,()=>{g.moveTo(-8,28);g.quadraticCurveTo(2,33,12,28)});
  // cara
  const ex=9,ey=-11;const mx=o.mx??1;ojo(g,ex-14,ey,10.5*(o.ojote||1),e,mx,o.my||0,o.tizne?'#4a3858':'#9a78d8',-1);ojo(g,ex+15,ey-.5,10.5*(o.ojote||1),e,mx,o.my||0,o.tizne?'#4a3858':'#9a78d8',1);
  if(o.lagrima)for(const q of[-1,1]){const u=calm?.5:(sec*.8+q*.25+1)%1;t_(g,'#bfeaff',2.8,()=>g.ellipse(ex+q*20,ey+9+u*16,3.6+u,5+u*2,0,0,7))}
  // boca con colmillos, abajo del bigote
  if(b>.04){t_(g,'#6a1537',4.2,()=>{g.ellipse(11,15+b*7,6+b*9,3+b*11,0,0,7)});f(g,'#ff7f96',()=>g.ellipse(11,19+b*12,3+b*5,1+b*4,0,0,7));f(g,'#ffffff',()=>{for(const q of[-1,1]){g.moveTo(11+q*(2+b*3),8-b*1.5);g.lineTo(11+q*(7+b*5),9-b*1);g.lineTo(11+q*(4.500+b*4),15+b)}})}
  else t_(g,'#ffffff',2.6,()=>{for(const q of[-1,1]){g.moveTo(11+q*3,13);g.lineTo(11+q*10,12);g.lineTo(11+q*6.5,21);g.closePath()}});
  // bigote digno y nariz de hoja, de murciélago
  t_(g,PAP,3.6,()=>{g.moveTo(11,8-b*2);g.quadraticCurveTo(-3,4-b*3,-13-so*8,14-b*8-so*9);g.quadraticCurveTo(-1,19-b*5,11,13-b*3);g.quadraticCurveTo(23,19-b*5,35-so*16,14-b*8+so*4);g.quadraticCurveTo(25,4-b*3,11,8-b*2)});
  t_(g,'#ff7f96',3.6,()=>{g.moveTo(11,-13);g.quadraticCurveTo(15,-5,20,-1);g.quadraticCurveTo(23,8,11,9);g.quadraticCurveTo(-1,8,2,-1);g.quadraticCurveTo(7,-5,11,-13)});for(const q of[-1,1])E(g,INK,11+q*3.6,3.4,1.7,2.1,0);
  if(o.cura){g.save();g.translate(11,-1);g.rotate(-.25);t_(g,'#ffd9b8',3,()=>g.roundRect(-16,-5.5,32,11,5));f(g,'#e0936c',()=>g.rect(-5,-3.500,10,7));g.restore()}
  if(o.tapa)t_(g,ALA,4.6,()=>{g.moveTo(-34,24);g.quadraticCurveTo(-20,2,12,4);g.quadraticCurveTo(32,6,36,18);g.quadraticCurveTo(26,15,20,24);g.quadraticCurveTo(10,18,2,27);g.quadraticCurveTo(-12,20,-34,24)});
  if(o.moja)for(let i=0;i<4;i++){const u=calm?.4:(sec*1.3+i*.27)%1;f(g,'#9fdcff',()=>g.ellipse(-26+i*19,10+u*44,2.6,4.6*(1-u*.4),0,0,7))}
  if(o.fiesta||o.dormir){g.save();g.translate(1,-29+(o.golpe||0)*6);g.rotate(-.1+(o.chueca||0));o.fiesta?gorrito(g):gorroNoche(g,'#7a62e8',1.05,calm?0:Math.sin(sec*2)*2);g.restore()}
  else if(o.gor!==false){const vi=o.visera||0;g.save();g.translate(1+vi*4,-30+(o.golpe||0)*6+vi*31);g.rotate(-.1+(o.chueca||0)+vi*.12);g.scale((1+(o.golpe||0)*.12)*(1+vi*.36),(1-(o.golpe||0)*.25)*(1+vi*.3));gorra(g);g.restore()}
  if(o.mi)brazo(g,-1,...o.mi);if(o.md)brazo(g,1,...o.md);
}
/* ---------- vecinos ---------- todos con el piso en y=0, o colgados de y=0 */
/* Doña Dioptría, topo con lentes de fondo de botella */
function topo(g,sec,o={}){
  const j=o.j||0;g.save();g.translate(0,-j*16);
  for(const x of[-15,15])t_(g,'#ff9db0',3.8,()=>g.ellipse(x,-2+j*5,12,6,0,0,7));
  t_(g,'#7f78a8',5,()=>{g.moveTo(-32,-4);g.bezierCurveTo(-44,-60,-26,-92,2,-92);g.bezierCurveTo(32,-92,42,-58,32,-4);g.quadraticCurveTo(0,6,-32,-4)});f(g,'#b9b3d9',()=>g.ellipse(2,-20,18,17,0,0,7));
  t_(g,'#e2574c',4.2,()=>{g.moveTo(-36,-34);g.quadraticCurveTo(0,-20,36,-34);g.lineTo(34,-22);g.quadraticCurveTo(0,-8,-34,-22)});
  for(const q of[-1,1]){g.save();g.translate(q*33,-30-j*16);g.rotate(q*(-.3-j*1.1));t_(g,'#ff9db0',3.8,()=>g.ellipse(0,0,8,13,0,0,7));g.restore()}
  for(const [x,r] of[[-15,17],[17,18]]){E(g,'#cfeaff',x,-62,r,r,5);E(g,'#f4fbff',x,-62,r*.72,r*.72,0);const e=o.e||'o';if(e==='o'){E(g,INK,x+3,-62+(sec%4<.12?0:0),r*.42,sec%4<.12?2:r*.46,0);E(g,'#ffffff',x+6,-66,r*.14,r*.14,0)}else ojo(g,x,-62,r*.5,e)}
  for(let i=0;i<(o.lentes||0);i++)for(const x of[-15,17]){g.globalAlpha*=.82;E(g,'#e6f6ff',x+(i%2?3:-3),-62-i*3,21+i*5,21+i*5,5);g.globalAlpha/=.82;E(g,INK,x+3,-62-i*2,9+i*2.6,10+i*2.6,0);E(g,'#ffffff',x+7+i,-67-i*3,3.4+i,3.4+i,0)}
  l(g,INK,4.6,()=>{g.moveTo(1,-64);g.lineTo(0,-64);g.moveTo(-32,-64);g.lineTo(-37,-70);g.moveTo(35,-64);g.lineTo(39,-70)});
  E(g,'#ff7f96',0,-46,9,7,4);if(o.e==='x')l(g,INK,3.6,()=>g.arc(0,-28,5,Math.PI+.3,-.3));else t_(g,'#6a1537',3.4,()=>{g.moveTo(-6,-37);g.lineTo(6,-37);g.quadraticCurveTo(4,-28,0,-28);g.quadraticCurveTo(-4,-28,-6,-37)});if(o.gorro)pega(g,3,-89,()=>o.gorro>1?gorroNoche(g,'#e0708a',1.1,calm?0:Math.sin(sec*2)*2):gorrito(g,'#7ff5e0'));g.restore();
}
/* Los Vatio: gusanos de luz colgados, del papá al bebé. Son los únicos que brillan solos */
function gusanos(g,sec,o={}){
  const j=o.j||0;[[-46,54,1],[-12,72,.92],[18,50,.74],[42,34,.56]].forEach(([x,L,k],i)=>{L+=o.largo?.[i]||0;const pr=o.pr?o.pr[i]:1,w=(calm?0:Math.sin(sec*2+i)*3)+j*Math.sin(sec*22+i*2)*6;l(g,INK,5,()=>{g.moveTo(x,-40);g.lineTo(x+w*.4,L-34*k)});l(g,'#8d86c9',2,()=>{g.moveTo(x,-40);g.lineTo(x+w*.4,L-34*k)});
    g.save();g.translate(x+w*.5,L-j*10*(i%2?1:-.5));g.scale(k,k);const k0=LZ.k;if(!LZ.halo)LZ.k=Math.max(k0,.2+.3*pr);if(pr>1&&!LZ.halo){g.globalAlpha*=.24;E(g,'#e6ff6e',0,16,34*pr,34*pr,0);g.globalAlpha/=.24}E(g,mezcla('#56663a','#e6ff6e',pr),0,18,14,15,4.4);E(g,mezcla('#6b7d48','#fbffcf',pr),-3,16,6,7,0);LZ.k=k0;E(g,'#8bcf6a',0,-1,15,13,4.4);E(g,'#9fe07c',0,-19,16,14,4.6);
    for(const q of[-1,1]){l(g,INK,3.4,()=>{g.moveTo(q*6,-31);g.quadraticCurveTo(q*8,-40,q*13,-41)});E(g,'#e6ff6e',q*13,-41,3.4,3.4,2.6);ojo(g,q*6.5,-20,5.2,o.es?.[i]||o.e||(sec%3.1+i*.2<.1?'z':'o'),-.6,.2)}
    if(i===0)t_(g,INK,1,()=>{g.moveTo(0,-13);g.quadraticCurveTo(-9,-15,-12,-9);g.quadraticCurveTo(-4,-8,0,-10);g.quadraticCurveTo(4,-8,12,-9);g.quadraticCurveTo(9,-15,0,-13)});else l(g,INK,3,()=>g.arc(0,-13,3.5,o.e==='x'?Math.PI+.2:.2,o.e==='x'?-.2:Math.PI-.2));if(i===1)t_(g,COR,3,()=>{g.moveTo(-4,-33);g.lineTo(-14,-39);g.lineTo(-13,-28);g.closePath();g.moveTo(-4,-33);g.lineTo(6,-39);g.lineTo(5,-28);g.closePath()});if(o.gorro)pega(g,0,-31,()=>gorrito(g,[COR,MENTA,AMB,VIO][i],PAP,.8));if(o.carta===i)carta(g,0,40,.1,1);g.restore()});
}
/* dónde queda la manopla i, de arriba abajo por la izquierda y de regreso por la derecha */
const manopla=i=>{const q=i<4?-1:1,n=i<4?i:7-i;return [q*(50+n%2*13),-34+n*24]};
/* Tía Manoplas: ocho patas, ocho manoplas, ninguna del mismo par */
function arana(g,sec,o={}){
  const j=o.j||0,C=['#ff8fa3','#ffc84a','#7ff5e0','#4f86ff','#e2574c','#fdf3dc','#8bcf6a','#b3a2ff'];if(!o.sinhilo)l(g,INK,6,()=>{g.moveTo(0,-300);g.lineTo(0,-26)});if(!o.sinhilo)l(g,'#d8d2f5',2.4,()=>{g.moveTo(0,-300);g.lineTo(0,-26)});g.save();g.translate(0,(calm?0:Math.sin(sec*1.6)*4)-j*12);
  for(let i=0;i<8;i++){const q=i<4?-1:1,n=i%4,w=(calm?0:Math.sin(sec*2.4+i*1.3)*3)+j*Math.sin(sec*24+i)*7,x=q*(50+n%2*13),y=-34+n*24+w-j*12;tubo(g,'#5a3f8f',4,()=>{g.moveTo(q*16,-4+n*4);g.quadraticCurveTo(q*(34+n*3),-44+n*17,x,y)});t_(g,C[i],3.8,()=>{g.roundRect(x-9,y-12,18,19,8);g.ellipse(x-q*10,y-1,5,6.5,q*.5,0,7)});l(g,INK,2.6,()=>{g.moveTo(x-8,y+3);g.lineTo(x+8,y+3)})}
  E(g,'#7b57c2',0,0,29,27,5);f(g,'#9a78dd',()=>g.ellipse(-8,-13,11,6,-.4,0,7));for(const [x,r] of[[-10,8.5],[10,8.5]])ojo(g,x,-2,r,o.e||'o',-.7,.3);for(const [x,y] of[[-20,-12],[-9,-17],[3,-18],[15,-15]])E(g,INK,x,y,2.6,2.6,0);
  if(o.e==='x')l(g,INK,3.4,()=>g.arc(0,17,6,Math.PI+.3,-.3));else{l(g,INK,3.4,()=>g.arc(0,9,6,.2,Math.PI-.2));f(g,'#ffffff',()=>{g.moveTo(-4,13);g.lineTo(0,14);g.lineTo(-2,19);g.moveTo(4,13);g.lineTo(0,14);g.lineTo(2,19)})}if(o.gorro)pega(g,0,-24,()=>o.gorro>1?gorroNoche(g,'#3f9fb0',.95):gorrito(g,AMB,COR));g.restore();
}
/* La cara de una piedra. Las de arriba son parientes de Don Goterón y están de malas; las de abajo duermen. m: 'g' gruñona, 'z' dormida, '!' le pegaste, 'u' feliz */
function caraPiedra(g,m,sec,luz2='#8f80d8'){
  if(m==='z'){for(const x of[-9,9])l(g,INK,3.4,()=>g.arc(x,-2,5.5,.2,Math.PI-.2));E(g,INK,0,12,3.4,3.8,0);return}
  const u=m==='u',s=m==='!';for(const x of[-9.5,9.5]){if(u)ojo(g,x,0,7,'u');else{E(g,'#ffffff',x,0,6.8,s?8.500:6,3);E(g,INK,x-(s?0:2),s?0:1,2.6,2.8,0)}}
  if(!u)l(g,INK,4.4,()=>{const d=s?-6:0;g.moveTo(-18,-9+d);g.lineTo(-3,-4+d*1.6);g.moveTo(18,-9+d);g.lineTo(3,-4+d*1.6)});
  t_(g,luz2,3.8,()=>{g.moveTo(-5,5);g.quadraticCurveTo(-12,24,0,26);g.quadraticCurveTo(12,24,5,5)});
  if(s)E(g,'#6a1537',0,36,8,6,3.4);else l(g,INK,3.8,()=>u?g.arc(0,29,8,.2,Math.PI-.2):g.arc(0,39,8,Math.PI+.35,-.35));
}
/* Una piedra que estorba. y0: de dónde sale, y1: la punta. baja: cuelga del techo. est: de qué lugar es. kx: qué tan angosta (en los túneles van apretadas) */
const PIE={luna:['#6b5cb8','#8f80d8','#51449a'],ronda:['#9a6590','#c08bb0','#6f4672'],mojado:['#3f86a8','#72bdd2','#2b6485'],pico:['#66766f','#93a69c','#465550'],urgente:['#7d3d4a','#b06070','#552836'],noche:['#4d5a9c','#7a8bd0','#384178']};
function piedra(g,y0,y1,baja,m,sec,seed=0,est='luna',kx=1){
  const d=baja?-1:1,Y=q=>y1+d*q,h=Math.abs(y0-y1),[c,cl,co]=PIE[est]||PIE.luna;g.save();g.scale(kx,1);
  const cara=(y,k=.94)=>{g.save();g.translate(2,Y(y));g.scale(k/kx*Math.min(1,kx*1.3),k*Math.min(1,kx*1.3));caraPiedra(g,m,sec,cl);g.restore()};
  if(est==='mojado'&&!baja){
    // piedritas apiladas, lisas de tanta agua
    let y=y1,r=30;const P=[];for(let i=0;y<y0+20;i++){const H=i?21+i*2.5:26;P.push([(az(seed,i)-.5)*(i?16:0),y+H,r,H]);y+=H*1.72;r=Math.min(62,r+8+az(seed,i+4)*5)}
    for(let i=P.length-1;i>=0;i--){const [x,yy,R,H]=P[i];t_(g,i%2?co:c,5.4,()=>g.ellipse(x,yy,R,H,(az(seed,i+9)-.5)*.12,0,7));f(g,i%2?c:cl,()=>g.ellipse(x-R*.3,yy-H*.42,R*.42,H*.26,-.2,0,7))}
    g.save();g.translate(P[0][0],P[0][1]-4);g.scale(.8/kx*Math.min(1,kx*1.3),.8*Math.min(1,kx*1.3));caraPiedra(g,m==='g'?'g':m,sec,cl);g.restore();
    const [x,yy,R]=P[1];t_(g,COR,3,()=>{for(let i=0;i<10;i++){const a=i*Math.PI/5-1.4,q=i%2?4.5:11;g[i?'lineTo':'moveTo'](x+R*.62+Math.cos(a)*q,yy+Math.sin(a)*q)}g.closePath()});
  }else if(est==='urgente'){
    const L=[[-13,0],[-20,24],[-15,40],[-29,70],[-25,h*.5],[-42,h*.66],[-40,h*.84],[-58,h]],D=[[11,5],[24,30],[17,52],[30,78],[27,h*.52],[44,h*.7],[41,h*.88],[56,h]];
    t_(g,c,5.4,()=>{L.forEach(([x,q],i)=>g[i?'lineTo':'moveTo'](x,Y(Math.min(q,h))));D.slice().reverse().forEach(([x,q])=>g.lineTo(x,Y(Math.min(q,h))));g.closePath()});
    f(g,cl,()=>{g.moveTo(-11,Y(4));g.lineTo(-17,Y(24));g.lineTo(-12,Y(41));g.lineTo(-25,Y(70));g.lineTo(-22,Y(h*.5));g.lineTo(-36,Y(h*.68));g.lineTo(-20,Y(h*.55));g.lineTo(-13,Y(72));g.lineTo(-3,Y(40));g.closePath()});
    // grietas con lumbre adentro
    arde(.62,()=>{for(const [w,k] of[[6,'#ff5a2a'],[2.6,'#ffd05a']])l(g,k,w,()=>{g.moveTo(20,Y(h*.96));g.lineTo(10,Y(h*.84));g.lineTo(18,Y(h*.7));g.lineTo(6,Y(h*.58));g.moveTo(-26,Y(h*.98));g.lineTo(-18,Y(h*.86));g.lineTo(-27,Y(h*.76))})});cara(baja?72:46);
  }else{
    const p=est==='pico'?.35:est==='ronda'?.75:.55;// qué tan cuadrada de hombros
    if(est==='pico')t_(g,c,5.4,()=>{g.moveTo(-52,y0);g.lineTo(-42,Y(h*.62));g.lineTo(-31,Y(h*.55));g.lineTo(-28,Y(14));g.quadraticCurveTo(-27,Y(0),-14,Y(0));g.lineTo(14,Y(0));g.quadraticCurveTo(27,Y(0),28,Y(14));g.lineTo(32,Y(h*.55));g.lineTo(43,Y(h*.62));g.lineTo(52,y0)});
    else t_(g,c,5.4,()=>{g.moveTo(-54,y0);g.quadraticCurveTo(-34,Y(h*p),-27-(est==='ronda'?5:0),Y(58));g.quadraticCurveTo(-26,Y(26),-13,Y(8));g.quadraticCurveTo(0,Y(-8),13,Y(8));g.quadraticCurveTo(26,Y(26),28+(est==='ronda'?5:0),Y(58));g.quadraticCurveTo(36,Y(h*p),54,y0)});
    if(est!=='pico')f(g,cl,()=>{g.moveTo(-23,Y(56));g.quadraticCurveTo(-22,Y(26),-9,Y(9));g.quadraticCurveTo(-13,Y(40),-15,Y(74));g.quadraticCurveTo(-22,Y(h*.6),-36,Y(h-8));g.quadraticCurveTo(-28,Y(h*.55),-23,Y(56))});
    if(est==='ronda')l(g,co,3.6,()=>{for(let i=0;i<5;i++){const y=Y(98+i*26);if(Math.abs(y-y1)>h-12)break;const w=26+i*3,o=i%2?9:-7;g.moveTo(-w,y);g.lineTo(w,y);g.moveTo(o,y);g.lineTo(o,y+d*24)}});
    else if(est!=='pico')l(g,co,4,()=>{for(let i=0;i<3;i++){const y=Y(92+i*42);if(Math.abs(y-y1)>h-14)break;const x=(i%2?-10:4)+az(seed,i)*10;g.moveTo(x,y);g.quadraticCurveTo(x+9,y+5,x+17,y-1)}});
    if(est==='pico'){
      // pintada de advertencia, como todo lo que estorba en la estación
      const a=baja?96:78,bb=a+34;f(g,AMB,()=>{g.moveTo(-27.5,Y(a));g.lineTo(28,Y(a));g.lineTo(29,Y(bb));g.lineTo(-28.5,Y(bb));g.closePath()});f(g,'#26222e',()=>{for(let i=0;i<4;i++){const x=-27+i*15;g.moveTo(x,Y(bb));g.lineTo(x+7,Y(bb));g.lineTo(Math.min(28,x+17),Y(a));g.lineTo(Math.min(28,x+10),Y(a));g.closePath()}});l(g,INK,3.6,()=>{g.moveTo(-28,Y(a));g.lineTo(28.5,Y(a));g.moveTo(-28.5,Y(bb));g.lineTo(29,Y(bb))});
      f(g,cl,()=>g.roundRect(-23,Math.min(Y(8),Y(62)),7,54,3.5));l(g,co,3.4,()=>{for(let i=0;i<4;i++){const y=Y(bb+18+i*22);if(Math.abs(y-y1)>h-12)break;g.moveTo(-14+i%2*9,y);g.lineTo(6+i%2*8,y)}});
    }
    cara(baja?66:est==='pico'?38:42);
    if(est==='ronda'){if(baja){// gorrito tejido: alguien le tuvo lástima
        g.save();g.translate(0,Y(25));t_(g,['#ff8fa3','#7ff5e0','#ffc84a'][seed%3],4.4,()=>{g.moveTo(-25,-4);g.quadraticCurveTo(-20,26,0,30);g.quadraticCurveTo(20,26,25,-4);g.closePath()});t_(g,PAP,4,()=>g.roundRect(-29,-11,58,12,6));l(g,INK,2.4,()=>{for(let i=-2;i<3;i++){g.moveTo(i*10,-9);g.lineTo(i*10,-1)}});E(g,PAP,0,31,8,8,4);g.restore()}
      else{// tejadito de casa con todo y chimenea
        g.save();g.translate(0,Y(20));t_(g,'#b98552',4,()=>g.rect(10,-26,12,20));t_(g,'#e8814e',4.8,()=>{g.moveTo(-43,8);g.quadraticCurveTo(-22,-4,0,-25);g.quadraticCurveTo(22,-4,43,8);g.quadraticCurveTo(0,15,-43,8)});l(g,'#a84a30',3,()=>{for(let i=-2;i<3;i++){g.moveTo(i*13-5,2-Math.abs(i));g.quadraticCurveTo(i*13,8,i*13+5,2-Math.abs(i))}g.moveTo(-9,-9);g.quadraticCurveTo(-4,-3,1,-9);g.quadraticCurveTo(5,-3,10,-9)});g.restore()}}
    if(est==='noche'){g.save();g.translate(0,Y(baja?18:15));if(baja)g.scale(1,-1);gorroNoche(g,['#7a62e8','#3f9fb0','#c9853a'][seed%3],.98,calm?0:Math.sin(sec*2+seed)*2);g.restore()}
    if(est==='luna'&&!baja)for(const [x,y,k] of[[-30,Y(78),1],[-19,Y(87),.7]]){t_(g,PAP,3,()=>g.rect(x-3*k,y-2,6*k,11*k));t_(g,'#ff8fa3',3.4,()=>{g.moveTo(x-12*k,y);g.quadraticCurveTo(x,y-19*k,x+12*k,y);g.closePath()})}
  }
  g.restore();
}
/* buzón. el origen es la ranura; piso: hasta dónde llega el poste. b: bandera (0 a 1), s: sacudida, ab: se traga la carta */
function buzon(g,piso,b,s,ab){
  tubo(g,'#b98552',8,()=>{g.moveTo(0,22);g.lineTo(0,piso)});g.save();g.translate(0,24);g.rotate(s*.14);g.translate(0,-24);
  t_(g,'#ff6f5e',5,()=>{g.moveTo(-31,24);g.lineTo(-31,-6);g.quadraticCurveTo(-31,-29,-8,-29);g.lineTo(18,-29);g.quadraticCurveTo(35,-27,35,-6);g.lineTo(35,24);g.closePath()});t_(g,'#ff9a86',4.4,()=>{g.moveTo(-31,24);g.lineTo(-31,-6);g.quadraticCurveTo(-31,-29,-10,-29);g.quadraticCurveTo(10,-28,10,-6);g.lineTo(10,24);g.closePath()});
  t_(g,'#3a1230',3.6,()=>g.roundRect(-24,-7-ab*4,27,7+ab*8,3));g.save();g.translate(25,-4);g.rotate(-1.57*b);l(g,INK,9,()=>{g.moveTo(0,0);g.lineTo(-24,0)});if(!LZ.halo)l(g,AMB,3.6,()=>{g.moveTo(0,0);g.lineTo(-24,0)});t_(g,AMB,3.4,()=>g.rect(-30,-12,14,12));g.restore();g.restore();
}
/* La Luna, señora de rulos. ojo, antifaz (0 puesto, 1 en la frente), papel (0 a 1), cordon (0 a 1 la mano), sobre: trae la carta pegada en la frente, boca */
function luna(g,sec,o={}){
  const z=o.ojo||'z',an=o.antifaz||0,p=o.papel||0,c=o.cordon||0,w=calm?0:Math.sin(sec*1.3)*2;
  // cordón de la lámpara
  const jy=c>.9?16:0;l(g,INK,8,()=>{g.moveTo(138,-700);g.lineTo(138,-14+jy)});l(g,'#d9cfa8',3.4,()=>{g.moveTo(138,-700);g.lineTo(138,-14+jy)});E(g,PAP,138,-6+jy,8,9,4);
  // rulos de atrás
  for(const [a,k] of[[-2.35,1],[-1.95,1.1],[-1.57,1.15],[-1.18,1.1],[-.78,1]]){g.save();g.translate(Math.cos(a)*109,Math.sin(a)*109-(o.susto||0)*(9+k*6));g.rotate(a+1.57);t_(g,'#ff8fa3',4.6,()=>g.roundRect(-19*k,-14*k,38*k,27*k,9));l(g,'#d85f7e',3.4,()=>{for(const x of[-9,0,9]){g.moveTo(x*k,-8*k);g.lineTo(x*k,8*k)}});g.restore()}
  E(g,'#ffeeb0',0,0,100,100,6);f(g,'#f3d27c',()=>{g.arc(0,0,97,-.85,1.95);g.quadraticCurveTo(62,46,64,-73)});for(const [x,y,r] of[[-66,-24,9],[-52,46,13],[-30,68,6],[60,58,10]])f(g,'#e6bf66',()=>g.arc(x,y,r,0,7));
  for(const q of[-1,1])f(g,'#ffb3a0',()=>g.ellipse(-6+q*46,24,13,9,0,0,7));
  // cara
  if(an>.3)for(const q of[-1,1]){const x=-6+q*25;ojo(g,x,-6,z==='O'?18:14,z==='O'?'o':z,z==='O'?-.9:-.4,z==='O'?.9:.3,'#f3d27c');if(z!=='O')l(g,INK,4,()=>{g.moveTo(x-9,-27);g.quadraticCurveTo(x,-32,x+9,-27)});else l(g,INK,4.4,()=>{g.moveTo(x-10,-37);g.quadraticCurveTo(x,-45,x+10,-37)})}
  t_(g,'#f3d27c',4,()=>{g.moveTo(-10,8);g.quadraticCurveTo(-22,24,-7,26);g.quadraticCurveTo(4,25,0,14)});
  if(o.boca)E(g,'#6a1537',-6,47,7+o.boca*7,5+o.boca*12,4.4);else if(z==='u')l(g,INK,4.6,()=>g.arc(-6,36,14,.25,Math.PI-.25));else E(g,INK,-6,42,4,z==='z'?5+w:3.4,0);
  // antifaz de dormir
  g.save();g.translate(-4,-8-an*47);g.rotate(-an*.05);g.scale(1,1-an*.35);l(g,INK,13,()=>{g.moveTo(-88,-6);g.lineTo(88,-6)});l(g,'#5b45b8',6,()=>{g.moveTo(-88,-6);g.lineTo(88,-6)});t_(g,'#7a62e8',5,()=>{g.moveTo(-56,-16);g.quadraticCurveTo(0,-26,56,-16);g.quadraticCurveTo(62,16,30,18);g.quadraticCurveTo(10,18,0,4);g.quadraticCurveTo(-10,18,-30,18);g.quadraticCurveTo(-62,16,-56,-16)});l(g,'#d8ceff',4,()=>{for(const x of[-28,28]){g.moveTo(x+11,0);g.arc(x,-2,11,.2,Math.PI-.2)}});g.restore();
  if(o.sobre)carta(g,-14,-52,-.2,1.5);
  const brazo=(x0,y0,x,y)=>tubo(g,'#ffeeb0',11,()=>{g.moveTo(x0,y0);g.quadraticCurveTo((x0+x)/2,Math.max(y0,y)+22,x,y)}), palma=(x,y)=>E(g,'#ffffff',x,y,12,11,4.4);if(p>0)brazo(-70,66,-150,26);
  // el recibo
  if(p>0){const h=20+116*p;g.save();g.translate(-92,40);g.rotate(-.06+(calm?0:Math.sin(sec*(o.boca?26:2))*(o.boca?.02:.01)));t_(g,'#ffffff',4.6,()=>{g.moveTo(-58,-14);g.lineTo(58,-14);g.lineTo(58,h);for(let i=0;i<6;i++){g.lineTo(58-(i+.5)*19.33,h+7);g.lineTo(58-(i+1)*19.33,h)}g.closePath()});
    if(!LZ.halo&&p>.5){g.globalAlpha=lim((p-.5)*3);g.fillStyle=tin('#c93345');g.textAlign='center';g.textBaseline='middle';g.font=`400 18.5px ${LETRA}`;g.fillText(ancho('RECIBO DE LUZ'),0,13);l(g,INK,3,()=>{g.moveTo(-46,28);g.lineTo(46,28)});g.fillStyle=tin(INK);g.font='700 12.5px "Courier Prime",monospace';g.fillText('4,500 millones',0,43);g.fillText('de años',0,57);l(g,INK,2.4,()=>{g.moveTo(-46,71);g.lineTo(46,71)});g.font=`400 25px ${LETRA}`;g.fillText(ancho('TOTAL: ¡UY!'),0,91);g.globalAlpha=1}
    g.restore()}
  // manos
  if(p>0)palma(-151,26);else if(o.pide){brazo(-74,64,-118,14);palma(-118,14)}
  if(p>0||c>0){const u=suave(c),x=-33+(138+33)*u,y=22+(-14+jy-22)*u-46*Math.sin(Math.PI*u);brazo(78,58,x,y);palma(x,y)}
}
/* ---------- lugares ----------
   f: pared del fondo, m: lo que va en medio, r: piedra maciza, o: orilla que prende el chillido, l: líneas del fondo, v: vetas, a: contorno de Don Plinio, est: qué piedras estorban */
const LUG={
  ronda:{f:'#200f28',m:'#2d1537',r:'#110614',o:'#ffb98a',l:'#c4705f',v:'#94607f',a:'#9a63c9',est:'ronda',n:'#1a0c22'},
  mojado:{f:'#06223a',m:'#0b3049',r:'#03111e',o:'#63c4ff',l:'#3a83c4',v:'#2c7aa8',a:'#4f86e6',est:'mojado',n:'#051a2c'},
  luna:{f:'#151037',m:'#1b1546',r:'#0a0720',o:MENTA,l:'#7c68e6',v:'#5f8fd8',a:'#6f5fd0',est:'luna',n:NOCHE},
  pico:{f:'#12221f',m:'#1b332d',r:'#070f0d',o:'#d3f56a',l:'#5f9a63',v:'#7f9140',a:'#8b74ee',est:'pico',n:'#0b1614'},
  urgente:{f:'#310c17',m:'#46121e',r:'#16040a',o:'#ff8f45',l:'#c8432c',v:'#a8331f',a:'#ff7a4a',est:'urgente',n:'#200711'},
  noche:{f:'#070b1f',m:'#0c1330',r:'#03050f',o:'#8fb0ff',l:'#4a62b8',v:'#3d5296',a:'#5f74d8',est:'noche',n:'#060918'}};
let LU=LUG.luna, LID='luna';
/* ---------- el viaje: dónde va la cámara en cada segundo ----------
   Afuera avanza a VEL. En los túneles el viento lo empuja y va más rápido; en los finales frena. Todo sale del segundo de canción. */
const VEL=220, OFF=72, VT=.52, FRENO={ronda:[-.1,1.2],mojado:[-.4,1.2],pico:[0,.62],urgente:[0,.8]};
const rampa=(u,R)=>u<=0?0:u>=R?u-R/2:R*((u/R)**3-(u/R)**4/2);
const via={r:null,base:0,tu:[],ult:-1,fre:null};
function vias(r,t){
  if(via.r!==r){via.r=r;via.base=0;via.tu=[];via.ult=-1;via.fre=r?.fin!==undefined&&FRENO[r.L.id]||null}
  if(!r)return;
  for(const q of r.Q){if(q.i<=via.ult)continue;via.ult=q.i;if(!q.tun||q.tun.i)continue;let u=q;while(u.sig&&u.sig.tun&&u.sig.tun.i===u.tun.i+1)u=u.sig;via.tu.push({a:q.t0,ts:q.ts,corte:u.te[0],z:u.tg[0],i:q.i})}
  // lo que ya quedó muy atrás se resume en un número
  while(via.tu.length&&via.tu[0].z<t-20){const u=via.tu.shift();via.base+=VEL*VT*(u.z+.15-u.a)}
}
function camara(t){let c=VEL*t+via.base;for(const u of via.tu)c+=VEL*VT*(rampa(t-u.a,.6)-rampa(t-u.z-.15,.6));const F=via.fre;if(F)c-=VEL*rampa(t-via.r.fin-F[0],F[1]);return c}
/* dónde se ve ahora algo que Plinio alcanza en el segundo q */
const cuando=(q,t)=>M.xb+OFF+camara(q)-camara(t);
/* las paredes se cierran entre la boca del túnel y la salida */
const APRIETA=44;
function cierre(X){let k=0;for(const u of M.tun)k=Math.max(k,suave((X-u.xa+30)/110)*(1-suave((X-u.xz+70)/110)));return k}
/* ---------- estampas ----------
   Lo que no cambia se dibuja una sola vez, apagado y encendido, y después nomás se pega: B es la caja [x0,y0,x1,y1] alrededor del origen, k cuánta luz le toca */
const EST={m:new Map,R:0};
function estampa(g,clave,B,k,c,fn,o=.12,hal=.75){
  if(EST.R!==M.res){EST.m.clear();EST.R=M.res}const w=B[2]-B[0],h=B[3]-B[1],R=EST.R;let e=EST.m.get(clave);if(!e){if(EST.m.size>130)EST.m.clear();EST.m.set(clave,e=[])}
  const haz=q=>{const s=document.createElement('canvas');s.width=Math.ceil(w*R);s.height=Math.ceil(h*R);const x=s.getContext('2d');x.scale(R,R);x.translate(-B[0],-B[1]);brilla(x,c,q?1:o,q?hal:hal*.2,()=>fn(x));return s};
  // si la estampa mide justo lo que va a ocupar, se pega pixel con pixel, que es lo más barato
  const T=g.getTransform?.(),justo=T&&T.b===0&&Math.abs(T.a/R-1)<.004;if(justo){g.save();g.setTransform(1,0,0,1,Math.round(T.e+B[0]*T.a),Math.round(T.f+B[1]*T.d))}const pon=c=>justo?g.drawImage(c,0,0):g.drawImage(c,B[0],B[1],w,h);
  if(k<.97)pon(e[0]??=haz(0));if(k>.03){const a=g.globalAlpha;g.globalAlpha=a*lim(k);pon(e[1]??=haz(1));g.globalAlpha=a}if(justo)g.restore()
}
/* lo mismo, a otro tamaño, sin perder lo de pixel con pixel */
const chico=(k,fn,kx=k)=>x=>{x.save();x.scale(kx,k);fn(x);x.restore()};
/* recorre lo que se repite cada tanto en una capa que se mueve a c */
const cada=(x0,x1,c,paso,fn)=>{for(let i=Math.floor((x0+c)/paso)-1;i<=(x1+c)/paso+1;i++)fn(i,i*paso-c)};
const pega=(g,x,y,fn,k=1,r=0)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(k!==1)g.scale(k,k);fn();g.restore()};
/* ---------- noche: por dónde va pasando ----------
   Cada tramo de la canción es otro sitio. Se decide por el lugar del mundo, así que lo nuevo entra por la derecha y nada cambia de golpe. */
const SITIOS=['luciernagas','tejados','pozo','raices','descanso','minas','organos','relojes','faro'];
const deTramo=u=>{if(!u)return 'luciernagas';const n=u.st.replace(/\d/g,'');return SITIOS.includes(n)?n:'luciernagas'};
function sitios(r,t){M.sit=[];if(LID!=='noche')return;const T=r?.tramos;if(!T?.length){M.sit=[[1e9,'luciernagas']];return}for(const u of T)M.sit.push([cuando(u.t+u.n*4*u.b-.2,t),deTramo(u)])}
const sitio=X=>{if(LID!=='noche')return LID;for(const [x,s] of M.sit)if(X<x)return s;return M.sit.at(-1)?.[1]||'luciernagas'};
/* ---------- la orilla de la piedra, distinta en cada lugar ---------- */
const FILO={
  luna(g,X,y,cel,y2,m,p,e,i,k,sem){if(p>.36){const L=(e<0?22:14)+(p-.36)*(e<0?105:58)*k,w=(14+az(i,sem+7)*13)*k,c=X+cel*(.35+az(i,sem+9)*.3);g.lineTo(c-w,m);g.quadraticCurveTo(c-w*.35,m-e*L*.42,c,m-e*L);g.quadraticCurveTo(c+w*.35,m-e*L*.42,c+w,m)}},
  ronda(g,X,y,cel,y2,m,p,e,i){// techo de olanes, piso de piedras redondas
    if(e<0){const n=3,w=cel/n;for(let q=0;q<n;q++){const D=q===1&&p>.62?40+p*22:13+az(i,q+80)*9,a=X+q*w,yy=y+(y2-y)*(q+1)/n;g.bezierCurveTo(a+w*.02,yy+D*1.25,a+w*.98,yy+D*1.25,a+w,yy)}}
    else{const n=4,w=cel/n;for(let q=0;q<n;q++){const a=X+q*w,yy=y+(y2-y)*(q+1)/n,D=9+az(i,q+90)*8;g.bezierCurveTo(a+w*.05,yy-D*1.2,a+w*.95,yy-D*1.2,a+w,yy)}}},
  mojado(g,X,y,cel,y2,m,p,e,i,k,sem){if(e<0){for(const q of[.27,.72]){const pp=az(i,sem+q*50);if(pp<.3)continue;const L=20+pp*74,w=8+pp*7,c=X+cel*q,yy=y+(y2-y)*q;g.quadraticCurveTo(c-w*2,yy,c-w,yy+L*.35);g.quadraticCurveTo(c-w*.5,yy+L,c,yy+L);g.quadraticCurveTo(c+w*.5,yy+L,c+w,yy+L*.35);g.quadraticCurveTo(c+w*2,yy,c+w*3,yy)}}else if(p>.5)g.bezierCurveTo(X+cel*.2,m-30*p,X+cel*.7,m-34*p,X+cel,y2)},
  pico(g,X,y,cel,y2,m,p,e,i){const a=X+cel*.3,b=X+cel*.78,D=p>.45?16+p*22:0,yy=m-e*D;g.lineTo(a,y);g.lineTo(a+4,yy);g.lineTo(b-4,yy);g.lineTo(b,y2)},
  urgente(g,X,y,cel,y2,m,p,e,i,k,sem){for(const q of[.18,.5,.82]){const pp=az(i,sem+q*70),L=(e<0?16:10)+pp**1.6*(e<0?92:34),c=X+cel*q;g.lineTo(c-10-pp*7,m+(az(i,q*99)-.5)*8);g.lineTo(c-3,m-e*L);g.lineTo(c+3,m-e*L*.9);g.lineTo(c+12+pp*5,m)}},
  noche(g,X,y,cel,y2,m,p,e,i,k,sem){const c=X+cel*.5;if(p>.5){const L=(e<0?30:16)+p*(e<0?44:18);g.bezierCurveTo(c-22,m,c-14,m-e*L,c,m-e*L);g.bezierCurveTo(c+14,m-e*L,c+22,m,X+cel,y2)}else g.quadraticCurveTo(c,m+e*7,X+cel,y2)},
  tunel(g,X,y,cel,y2,m,p,e){g.quadraticCurveTo(X+cel*.25,y+e*3,X+cel*.5,m);g.quadraticCurveTo(X+cel*.75,m-e*6,X+cel,y2)}};
FILO.tejados=FILO.ronda;FILO.pozo=FILO.mojado;FILO.minas=FILO.pico;FILO.organos=FILO.luna;FILO.raices=FILO.descanso=FILO.relojes=FILO.faro=FILO.luciernagas=FILO.noche;
function borde(g,e,x0,x1,cam,cel,Y,alto,sem){
  const a=Math.floor((x0+cam)/cel)-1,b=Math.ceil((x1+cam)/cel)+1,h=i=>{const X=i*cel-cam;return Y-e*(az(i,sem)*alto+(M.tun.length?cierre(X)*APRIETA:0))};
  let y=h(a);for(let i=a;i<=b;i++){const X=i*cel-cam,y2=h(i+1);i===a?g.moveTo(X,y):g.lineTo(X,y);const T=M.tun.length&&cierre(X+cel/2)>.5;(T?FILO.tunel:FILO[sitio(X)])(g,X,y,cel,y2,(y+y2)/2,az(i,sem+5),e,i,cel/96,sem);y=y2}
}
/* ---------- fondos ---------- */
/* La pared de atrás no cambia: se pinta una vez en una tira que se repite cada P (opaca, que es lo más barato de pegar) y encima solo se dibuja lo que prende la luz.
   pinta recibe de dónde a dónde y la cámara, igual que un fondo normal. Se guardan dos tiras: en el menú se ven dos lugares a la vez mientras uno borra al otro */
const PARED=new Map;
function pared(g,x0,x1,c,P,pinta){
  const R=M.res,{yT,yF,yW,meta}=M,k=[R,meta.yT,meta.yF].join();let e=PARED.get(LID);
  if(e?.k!==k){const h=meta.yF-meta.yT+100,s=e?.s||document.createElement('canvas');s.width=Math.ceil(P*R)+2;s.height=Math.ceil(h*R);const x=s.getContext('2d',{alpha:false}),z={...LZ};LZ.k=1;LZ.halo=0;Object.assign(M,meta);x.setTransform(R,0,0,R,0,-(M.yT-60)*R);f(x,LU.f,()=>x.rect(-9,M.yT-70,P+30,h+20));pinta(x,0,P+4,0);Object.assign(M,{yT,yF,yW});Object.assign(LZ,z);PARED.delete(LID);PARED.set(LID,e={k,s,h});if(PARED.size>2)PARED.delete(PARED.keys().next().value)}
  const T=g.getTransform?.(),H=yF-yT+100,justo=T&&T.b===0&&Math.abs(T.a/R-1)<1e-4&&Math.abs(H-e.h)<.01;g.save();if(justo)g.setTransform(1,0,0,1,0,0);
  for(let j=Math.floor((x0+c)/P);j*P-c<x1;j++){const X=j*P-c;justo?g.drawImage(e.s,Math.round(T.e+X*T.a),Math.round(T.f+(yT-60)*T.d)):g.drawImage(e.s,X,yT-60,e.s.width/R,H)}g.restore();
}
/* traza solo lo que el chillido acaba de tocar: dos franjas, una a cada lado, de un ancho L que se va apagando hasta cero */
function prende(g,c,max,w,x0,x1,fn,L=560){
  if(!M.luz)return;const {xb,R}=M,q=Math.sqrt(Math.max(0,Math.max(0,R-L)**2-280**2)),T=q<60?[[xb-R,xb+R]]:[[xb-R,xb-q],[xb+q,xb+R]];
  colorTinta(g,brasa(g,c,max,0,L),w,()=>{for(const [a,b] of T){const u=Math.max(x0,a),v=Math.min(x1,b);if(v>u+4)fn(u,v)}});
}
const vuelta=(i,n)=>((i%n)+n)%n;
const VERTI=(g,x,c1,c2,y0,y1)=>{const GbatU=g.createLinearGradient(0,y0,0,y1);GbatU.addColorStop(0,c1);GbatU.addColorStop(1,c2);return GbatU};
const FONDO={};
/* LUNA: la cueva de siempre, columnas y vecinos dormidos */
FONDO.luna=(g,x0,x1,sec)=>{
  const {yT,yF,cam}=M,c2=cam*.42,ym=(yT+yF)/2,col=(i,X)=>{const x=X+az(i,31)*90,w=34+az(i,32)*30;return [x,w]};
  const LN=(g,x0,x1,c2)=>cada(x0,x1,c2,250,(j,X0)=>{const i=vuelta(j,5),[X,w]=col(i,X0);for(const e of[-1,1]){g.moveTo(X+e*w*1.9,yT-60);g.quadraticCurveTo(X+e*w*.5,ym-40,X+e*w*.6,ym+20);g.quadraticCurveTo(X+e*w*.7,yF-60,X+e*w*2.1,yF+40)}for(let q=0;q<3;q++){const y=yT+60+(yF-yT-90)*(q+az(i,40+q)*.6)/3;g.moveTo(X-8+az(i,q+44)*16,y);g.quadraticCurveTo(X+4,y+7,X+13,y-2)}});
  pared(g,x0,x1,c2,1250,(g,x0,x1,c2)=>{f(g,LU.m,()=>cada(x0,x1,c2,250,(j,X0)=>{const i=vuelta(j,5),[X,w]=col(i,X0);g.moveTo(X-w*1.9,yT-60);g.quadraticCurveTo(X-w*.5,ym-40,X-w*.6,ym+20);g.quadraticCurveTo(X-w*.7,yF-60,X-w*2.1,yF+40);g.lineTo(X+w*2.1,yF+40);g.quadraticCurveTo(X+w*.7,yF-60,X+w*.6,ym+20);g.quadraticCurveTo(X+w*.5,ym-40,X+w*1.9,yT-60)}));
  colorTinta(g,velo(LU.l,.07),4,()=>LN(g,x0,x1,c2))});prende(g,LU.l,.75,4,x0,x1,(a,b)=>LN(g,a,b,c2));
  dormidos(g,x0,x1,sec,MENTA);
};
/* vecinos dormidos: en lo oscuro solo un par de ojos */
function dormidos(g,x0,x1,sec,c,filtro=()=>true){
  const {yT,yF,cam}=M,c3=cam*.8;cada(x0,x1,c3,430,(i,X0)=>{const X=X0+az(i,52)*200;if(az(i,51)<.2||!filtro(X))return;const ar=az(i,53)>.45,y=ar?yT+18:yF-6,k=luz(X,y+(ar?40:-30),.8);g.save();g.translate(X,y);const n=Math.abs(i);if(k>.05)brilla(g,c,Math.min(1,k*1.25),k*.7,()=>(ar?dormilon:honguito)(g,sec,n,k));
    if(k<.5&&(sec+az(i,54)*5)%4.6>1.4&&(sec+n)%2.9>.12){g.globalAlpha=(1-k*2)*.62;for(const q of[-1,1])E(g,'#fff6cf',q*(ar?6:5.5),ar?46:-16,3.4,3.8,0);g.globalAlpha=1}g.restore()});
}
/* ---- RONDA: su barrio. Puertas y ventanas en la piedra, que se van prendiendo cuando pasa ---- */
const VID='#ffd676', CORT=['#ff8fa3','#7ff5e0','#b3a2ff','#ffc84a'];
const vidrio=(g,on,fn)=>on?arde(.96,()=>t_(g,VID,4.2,fn)):t_(g,'#4a3a6a',4.2,fn);
function puerta(g,c,on,n,quien){
  t_(g,'#7a5278',4.8,()=>{g.moveTo(-45,2);g.lineTo(-45,-50);g.arc(0,-50,45,Math.PI,0);g.lineTo(45,2);g.closePath()});l(g,'#553555',3,()=>{for(const a of[-2.6,-2.1,-1.57,-1.05,-.55]){g.moveTo(Math.cos(a)*36,-50+Math.sin(a)*36);g.lineTo(Math.cos(a)*44,-50+Math.sin(a)*44)}});
  t_(g,c,4.4,()=>{g.moveTo(-32,2);g.lineTo(-32,-50);g.arc(0,-50,32,Math.PI,0);g.lineTo(32,2);g.closePath()});l(g,mezcla(c,INK,.45),3,()=>{for(const x of[-13,11]){g.moveTo(x,-22);g.lineTo(x,0)}});
  vidrio(g,on,()=>g.arc(0,-52,15,0,7));if(on&&quien)E(g,'#8a4a2f',2,-46,9,9,0);l(g,INK,3,()=>{g.moveTo(-15,-52);g.lineTo(15,-52);g.moveTo(0,-67);g.lineTo(0,-37)});E(g,AMB,22,-27,4,4,3);
  t_(g,'#b98552',4,()=>g.roundRect(-34,-3,68,9,3));l(g,PAP,2.4,()=>{for(let i=0;i<5;i++){g.moveTo(-20+i*10,0);g.lineTo(-16+i*10,3)}});
  t_(g,PAP,3,()=>g.roundRect(-9,-94,18,13,3));letra(g,n,0,-87,11);
}
function ventana(g,c,on,quien){
  t_(g,'#7a5278',4.8,()=>{g.moveTo(-34,34);g.lineTo(-34,-14);g.arc(0,-14,34,Math.PI,0);g.lineTo(34,34);g.closePath()});vidrio(g,on,()=>{g.moveTo(-23,26);g.lineTo(-23,-12);g.arc(0,-12,23,Math.PI,0);g.lineTo(23,26);g.closePath()});
  if(on&&quien){f(g,'#a85a34',()=>{g.arc(3,8,11,0,7);g.rect(-10,16,26,10)});if(quien>1)f(g,'#a85a34',()=>{g.moveTo(-6,2);g.lineTo(-7,-12);g.lineTo(3,-2);g.moveTo(6,-2);g.lineTo(14,-11);g.lineTo(13,3)})}
  t_(g,c,3.6,()=>{g.moveTo(-23,-14);g.quadraticCurveTo(-4,-8,-14,24);g.lineTo(-23,24);g.closePath();g.moveTo(23,-14);g.quadraticCurveTo(4,-8,14,24);g.lineTo(23,24);g.closePath()});l(g,INK,3,()=>{g.moveTo(0,-34);g.lineTo(0,26)});
  t_(g,'#b98552',4,()=>g.roundRect(-38,26,76,12,3));for(let i=0;i<4;i++){l(g,'#5fa15a',3,()=>{g.moveTo(-26+i*17,26);g.lineTo(-26+i*17,18)});E(g,CORT[(i+1)%4],-26+i*17,15,5,5,2.6)}
}
function tienda(g,on){
  t_(g,'#7a5278',4.8,()=>g.roundRect(-62,-84,124,88,8));vidrio(g,on,()=>g.roundRect(-52,-62,76,48,4));t_(g,'#8a5a3a',4.2,()=>g.roundRect(32,-62,22,64,4));E(g,AMB,37,-28,2.6,2.6,2);
  [[-36,-24,11,COR],[-14,-23,12,MENTA],[8,-25,10,VIO],[-25,-40,10,AMB],[-2,-41,9,COR]].forEach(([x,y,r,c])=>{E(g,c,x,y,r,r,3.4);l(g,mezcla(c,INK,.4),2,()=>{g.arc(x-2,y-2,r*.55,.4,2.4);g.moveTo(x+4,y-6);g.arc(x+2,y+1,r*.55,-1.2,.8)})});
  t_(g,COR,4.2,()=>{g.moveTo(-66,-84);for(let i=0;i<6;i++){g.lineTo(-66+i*22,-70);g.quadraticCurveTo(-55+i*22,-58,-44+i*22,-70)}g.lineTo(66,-84);g.lineTo(58,-100);g.lineTo(-58,-100);g.closePath()});t_(g,PAP,3.6,()=>g.roundRect(-34,-122,68,22,5));letra(g,'SE TEJE',0,-110,16);
}
function tendedero(g){
  const y=x=>30*(1-(x/78)**2);l(g,'#d8c4d0',3,()=>{g.moveTo(-78,0);g.quadraticCurveTo(0,60,78,0)});
  const ropa=[[-50,(x)=>{g.moveTo(-9,0);g.lineTo(9,0);g.lineTo(9,20);g.lineTo(18,26);g.quadraticCurveTo(16,36,4,33);g.lineTo(-9,26);g.closePath()},'#7ff5e0'],[-20,()=>{g.moveTo(-15,0);g.lineTo(15,0);g.lineTo(12,14);g.lineTo(3,9);g.lineTo(-3,9);g.lineTo(-12,14);g.closePath()},'#ff8fa3'],[14,()=>{g.moveTo(-18,2);g.lineTo(-8,0);g.quadraticCurveTo(0,5,8,0);g.lineTo(18,2);g.lineTo(16,14);g.lineTo(10,12);g.lineTo(10,32);g.lineTo(-10,32);g.lineTo(-10,12);g.lineTo(-16,14);g.closePath()},'#ffc84a'],[50,()=>{g.moveTo(-9,0);g.lineTo(9,0);g.lineTo(9,20);g.lineTo(18,26);g.quadraticCurveTo(16,36,4,33);g.lineTo(-9,26);g.closePath()},'#ff8fa3']];
  for(const [x,fn,c] of ropa){g.save();g.translate(x,y(x)-2);t_(g,c,3.6,fn);t_(g,'#b98552',2.4,()=>g.rect(-6,-5,4,9));t_(g,'#b98552',2.4,()=>g.rect(3,-5,4,9));g.restore()}
}
function farol(g){l(g,INK,9,()=>{g.moveTo(0,-70);g.lineTo(0,-20)});l(g,'#8a5f7a',3.6,()=>{g.moveTo(0,-70);g.lineTo(0,-20)});t_(g,'#553a5a',4,()=>{g.moveTo(-13,-14);g.lineTo(0,-28);g.lineTo(13,-14);g.closePath()});arde(.96,()=>t_(g,VID,4,()=>{g.moveTo(-11,-14);g.lineTo(11,-14);g.lineTo(8,10);g.lineTo(-8,10);g.closePath()}));t_(g,'#553a5a',3.6,()=>g.rect(-9,9,18,5))}
function barrio(g,x0,x1,sec,ok,apagado){
  const {yT,yF,cam,xb}=M,c3=cam*.78;
  cada(x0,x1,c3,250,(i,X0)=>{const X=X0+az(i,120)*70;if(!ok(X))return;const n=Math.abs(i),p=[.2,.8,.3,.45,.1,.9,.25][n%7],on=apagado?n%5===2:X<xb+96,kl=luz(X,yF-60,.8)*.62;
    if(p<.36)pega(g,X,yF-20,()=>{if(on){g.globalAlpha=.13;E(g,VID,0,-50,72,72,0);g.globalAlpha=1}estampa(g,`pu${n%4}${on?1:0}${n%2}${apagado}`,[-52,-104,52,12],kl,LU.o,x=>puerta(x,['#d9694f','#4f8f8a','#7a62c9','#c9973f'][n%4],on,`${n%4*2+2}`,n%2),apagado?.3:.14)});
    else if(p<.5)pega(g,X-20,yF-20,()=>{if(on){g.globalAlpha=.12;E(g,VID,-14,-40,84,60,0);g.globalAlpha=1}estampa(g,`ti${on?1:0}${apagado}`,[-74,-130,74,10],kl,LU.o,x=>tienda(x,on),apagado?.3:.14)});
    if(p>.42)pega(g,X+(p<.5?120:0),yT+(yF-yT)*(.36+.2*az(i,122)),()=>{if(on){g.globalAlpha=.13;E(g,VID,0,0,62,62,0);g.globalAlpha=1}estampa(g,`ve${n%4}${on?1+n%3:0}`,[-43,-52,43,43],luz(X,(yT+yF)/2,.8)*.62,LU.o,chico(.92,x=>ventana(x,CORT[n%4],on,on?n%3:0)),apagado?.3:.14)});
    if(n%5===1||n%5===3)pega(g,X+118,yT+34,()=>estampa(g,'tend',[-90,-10,90,76],Math.max(luz(X+118,yT+50,.8)*.75,0),LU.o,tendedero),1,calm?0:Math.sin(sec*1.3+i)*.02);
    else if(n%5===4&&!apagado)pega(g,X+110,yT+66,()=>{g.globalAlpha=.12;E(g,VID,0,0,66,66,0);g.globalAlpha=1;estampa(g,'farol',[-20,-76,20,20],luz(X+110,yT+66,.8)*.7,LU.o,farol)},1,calm?0:Math.sin(sec*1.6+i)*.06)});
}
FONDO.ronda=(g,x0,x1,sec)=>{
  const {yT,yF,cam,xb}=M,c2=cam*.42,H=yF-yT,casa=(i)=>[80+az(i,131)*46,yT+H*(.3+az(i,132)*.36)];
  // casas del fondo, labradas en la piedra
  const caja=(g,X,w,y)=>{g.lineTo(X-w,y+30);g.quadraticCurveTo(X-w,y,X-w+34,y-6);g.quadraticCurveTo(X,y-34,X+w-34,y-6);g.quadraticCurveTo(X+w,y,X+w,y+30)},LN=(g,x0,x1,c2)=>cada(x0,x1,c2,210,(j,X)=>{const [w,y]=casa(vuelta(j,6));g.moveTo(X-w,yF);caja(g,X,w,y);g.lineTo(X+w,yF)}),
    VE=(g,x0,x1,c2,ok)=>cada(x0,x1,c2,210,(j,X)=>{const i=vuelta(j,6),[w,y]=casa(i);for(let q=0;q<4;q++){if(az(i,q+140)<.3)continue;const xx=X-w*.6+q%2*w*.75+az(i,q+144)*18,yy=y+34+(q>>1)*58;if(yy<=yF-40&&ok(xx,i,q))g.roundRect(xx,yy,15,20,7)}});
  pared(g,x0,x1,c2,1260,(g,x0,x1,c2)=>{f(g,LU.m,()=>cada(x0,x1,c2,210,(j,X)=>{const i=vuelta(j,6),[w,y]=casa(i);g.moveTo(X-w,yF+30);caja(g,X,w,y);g.lineTo(X+w,yF+30);g.closePath();if(i%2)g.rect(X-w*.5,y-44,20,40)}));colorTinta(g,velo(LU.l,.09),4,()=>LN(g,x0,x1,c2));f(g,'#43224c',()=>VE(g,x0,x1,c2,()=>true))});
  prende(g,LU.l,.6,4,x0,x1,(a,b)=>LN(g,a,b,c2));f(g,'#e0a04e',()=>VE(g,x0,xb+160,c2,(xx,i,q)=>xx<xb+60+az(i,q+148)*90));
  barrio(g,x0,x1,sec,()=>true,0);
};
/* ---- MOJADO: se inundó. Arcos, cascaditas y lo que se quedó flotando ---- */
function patito(g){t_(g,AMB,4.2,()=>{g.moveTo(-24,2);g.quadraticCurveTo(-34,-14,-20,-14);g.quadraticCurveTo(-6,-8,0,-16);g.arc(8,-24,13,2.6,.9);g.quadraticCurveTo(26,-6,18,6);g.quadraticCurveTo(0,14,-24,2)});t_(g,'#ff8a4a',3.2,()=>{g.moveTo(20,-27);g.lineTo(32,-23);g.lineTo(20,-18);g.closePath()});ojo(g,11,-28,3.4,'u');l(g,'#d99a2a',3,()=>{g.moveTo(-14,-4);g.quadraticCurveTo(-4,4,4,-4)})}
function barca(g){l(g,INK,8,()=>{g.moveTo(4,-8);g.lineTo(4,-74)});l(g,'#b98552',3.6,()=>{g.moveTo(4,-8);g.lineTo(4,-74)});t_(g,PAP,4,()=>{g.moveTo(9,-70);g.quadraticCurveTo(44,-44,42,-18);g.lineTo(9,-18);g.closePath()});l(g,'#c9b78f',2.6,()=>{g.moveTo(16,-34);g.lineTo(30,-34);g.moveTo(16,-27);g.lineTo(34,-27)});t_(g,'#a8683c',4.6,()=>{g.moveTo(-52,-12);g.quadraticCurveTo(0,-2,54,-14);g.quadraticCurveTo(44,18,0,18);g.quadraticCurveTo(-42,18,-52,-12)});pega(g,-22,-9,()=>honguito(g,0,1,0),.72)}
function periscopio(g){l(g,INK,20,()=>{g.moveTo(0,20);g.lineTo(0,-40);g.quadraticCurveTo(0,-54,14,-54)});l(g,'#8fa8b8',12,()=>{g.moveTo(0,20);g.lineTo(0,-40);g.quadraticCurveTo(0,-54,14,-54)});E(g,'#e6f6ff',18,-54,9,11,4);E(g,INK,20,-54,3.6,4,0)}
function buzo(g){t_(g,'#ff8fa3',4,()=>{g.moveTo(-16,8);g.lineTo(-10,-26);g.lineTo(10,-26);g.lineTo(16,8);g.closePath()});f(g,PAP,()=>{g.moveTo(-13,-8);g.lineTo(13,-8);g.lineTo(12,-16);g.lineTo(-12,-16)});arde(.9,()=>E(g,'#fff0b8',0,-33,7,7,3.6))}
FONDO.mojado=(g,x0,x1,sec)=>{
  const {yT,yF,cam}=M,c2=cam*.42,ag=M.yW,LN=(g,x0,x1,c2)=>cada(x0,x1,c2,300,(j,X)=>{const i=vuelta(j,4),w=30+az(i,152)*14;g.moveTo(X-w,yF+10);g.lineTo(X-w,yT+150);g.quadraticCurveTo(X-w,yT+20,X-w-88,yT+4);g.moveTo(X+w,yF+10);g.lineTo(X+w,yT+150);g.quadraticCurveTo(X+w,yT+20,X+w+88,yT+4);for(let q=0;q<4;q++){const y=yT+120+q*56+az(i,q+155)*20;if(y>ag-10)break;g.moveTo(X-12+az(i,q+160)*14,y);g.lineTo(X+6+az(i,q+160)*14,y)}});
  pared(g,x0,x1,c2,1200,(g,x0,x1,c2)=>{f(g,LU.m,()=>{g.rect(x0-20,yT-80,x1-x0+40,72);cada(x0,x1,c2,300,(j,X)=>{const i=vuelta(j,4),w=30+az(i,152)*14;g.moveTo(X-w-120,yT-10);g.quadraticCurveTo(X-w,yT+10,X-w,yT+150);g.lineTo(X-w-6,yF+30);g.lineTo(X+w+6,yF+30);g.lineTo(X+w,yT+150);g.quadraticCurveTo(X+w,yT+10,X+w+120,yT-10)})});
  colorTinta(g,velo(LU.l,.09),4,()=>LN(g,x0,x1,c2))});prende(g,LU.l,.7,4,x0,x1,(a,b)=>LN(g,a,b,c2));
  // cascaditas
  g.save();if(!calm)g.lineDashOffset=-sec*190;for(const [w,a,D] of[[7,.2,[70,26]],[3,.42,[34,40]]]){g.setLineDash(D);colorTinta(g,brasa(g,'#9fe0ff',a*1.7,a*.45),w,()=>cada(x0,x1,c2,300,(i,X)=>{if(az(i,165)<.35)return;const x=X+150;for(const q of w>5?[-12,8]:[-3,17]){g.moveTo(x+q,yT-10);g.quadraticCurveTo(x+q+4,yT+90,x+q+3,ag-4)}}))}g.restore();
  colorTinta(g,brasa(g,'#c8f0ff',.6,.16),3,()=>cada(x0,x1,c2,300,(i,X)=>{if(az(i,165)<.35)return;for(const q of[0,1]){const u=calm?.5:(sec*1.2+q*.5)%1;g.moveTo(X+152+20*u+8,ag+4);g.ellipse(X+152,ag+4,8+20*u+8,4+3*u,0,0,7)}}));
};
/* lo que flota va delante de la pared y detrás de las piedras */
function flota(g,x0,x1,sec,ok){const {cam,yW}=M;cada(x0,x1,cam*.82,390,(i,X0)=>{const X=X0+az(i,170)*170;if(!ok(X))return;const n=Math.abs(i)%4,F=[['pato',[-40,-46,40,14],patito],['barca',[-62,-84,62,24],barca],['peri',[-16,-72,36,26],periscopio],['boya',[-22,-46,22,14],buzo]][n];pega(g,X,yW+4+(calm?0:Math.sin(sec*1.7+i*2)*4),()=>estampa(g,F[0],F[1],luz(X,yW-20,.8)*.8,LU.o,F[2]),.95,calm?0:Math.sin(sec*1.3+i)*.08)})}
/* ---- PICO: la estación. Azulejos, letreros y murciélagos de oficina que van tarde ---- */
function flechaS(g,txt,c,ct=INK){t_(g,c,4.6,()=>g.roundRect(-62,-22,124,44,6));letra(g,txt,-12,1,25,ct);l(g,ct,5.5,()=>{g.moveTo(26,0);g.lineTo(50,0);g.moveTo(41,-9);g.lineTo(50,0);g.lineTo(41,9)});l(g,INK,4,()=>{g.moveTo(-40,-22);g.lineTo(-40,-60);g.moveTo(40,-22);g.lineTo(40,-60)})}
function mapa(g){t_(g,'#dfe9d8',4.6,()=>g.roundRect(-46,-40,92,80,5));[[AMB,[[-34,-20],[-10,-20],[6,-4],[34,-4]]],[COR,[[-34,14],[-14,14],[-10,-20],[14,-30]]],['#4f86ff',[[-22,30],[6,-4],[30,26]]]].forEach(([c,P])=>{l(g,c,5,()=>P.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y)))});for(const [x,y] of[[-34,-20],[-10,-20],[6,-4],[34,-4],[-34,14],[14,-30],[30,26]])E(g,'#ffffff',x,y,3.4,3.4,2.4)}
function reloj(g,h=4.45){E(g,'#dfe9d8',0,0,30,30,5);l(g,INK,2.6,()=>{for(let i=0;i<12;i++){const a=i*Math.PI/6;g.moveTo(Math.cos(a)*22,Math.sin(a)*22);g.lineTo(Math.cos(a)*25,Math.sin(a)*25)}});l(g,INK,4.4,()=>{g.moveTo(0,0);g.lineTo(Math.cos(h)*12,Math.sin(h)*12)});l(g,INK,3.2,()=>{g.moveTo(0,0);g.lineTo(Math.cos(h*5)*19,Math.sin(h*5)*19)});E(g,COR,0,0,3,3,0)}
function cartelP(g,a,b,c){t_(g,c,4.6,()=>g.roundRect(-44,-34,88,68,4));letra(g,a,0,-11,19,INK);letra(g,b,0,14,11,INK,'center',1)}
/* murciélago de oficina, volando. w: 0 o 1, el aleteo */
function oficinista(g,n,w){
  const c=['#8f9bb0','#a5927c','#8fa58a'][n%3],cl=mezcla(c,'#ffffff',.35);
  for(const e of[-1,1])t_(g,mezcla(c,INK,.45),3.8,()=>{const u=w?-22:12;g.moveTo(e*14,-4);g.quadraticCurveTo(e*30,u-8,e*50,u);g.quadraticCurveTo(e*40,u*.4+10,e*30,u*.3+14);g.quadraticCurveTo(e*22,8,e*13,12);g.closePath()});
  for(const e of[-1,1])t_(g,c,3.6,()=>{g.moveTo(e*3,-18);g.quadraticCurveTo(e*8,-40,e*19,-38);g.quadraticCurveTo(e*22,-24,e*15,-12);g.closePath()});
  E(g,c,0,0,20,22,4.4);f(g,PAP,()=>{g.moveTo(-9,8);g.lineTo(9,8);g.lineTo(6,21);g.lineTo(-6,21)});t_(g,['#e2574c','#4f86ff','#ffc84a'][n%3],2.8,()=>{g.moveTo(-3,9);g.lineTo(3,9);g.lineTo(5,22);g.lineTo(0,28);g.lineTo(-5,22);g.closePath()});
  for(const q of[-7,7])ojo(g,q,-6,5,n%4===3?'z':'d',n%2?-1:1,0,mezcla(c,INK,.25));l(g,INK,2.8,()=>g.arc(0,5,3.5,Math.PI+.3,-.3));
  // portafolios o café, según el día
  if(n%3!==1){t_(g,'#8a5a34',4,()=>g.roundRect(12,20,30,21,4));l(g,INK,3,()=>{g.moveTo(21,20);g.quadraticCurveTo(27,12,33,20);g.moveTo(12,29);g.lineTo(42,29)});f(g,AMB,()=>g.rect(24,27,6,5))}else{t_(g,PAP,3.6,()=>{g.moveTo(16,12);g.lineTo(32,12);g.lineTo(29,33);g.lineTo(19,33);g.closePath()});t_(g,'#8a5a34',2.6,()=>g.rect(17.500,18,13,8))}
}
function pasajeros(g,x0,x1,sec){
  const {yT,yF,cam,yb}=M,H=yF-yT;if(M.solo>=1)return;g.save();g.globalAlpha=1-(M.solo||0);// en el final ya se fueron todos a su casa
  for(const [dir,py,par,v,k0,paso] of[[-1,.17,.5,120,.56,150],[1,.3,.62,46,.7,210],[-1,.86,.7,150,.62,230]])cada(x0,x1,cam*par-(calm?0:sec*v*dir),paso,(i,X0)=>{if(az(i,180+py*10)<.22)return;const X=X0+az(i,181)*60,y=yT+H*py+(az(i,182)-.5)*34+(calm?0:Math.sin(sec*3+i)*5),n=Math.abs(i)%6,w=calm?0:(sec*(3.4+az(i,183))+az(i,184))%1<.5?0:1;
    pega(g,X,y,()=>estampa(g,`of${n}${w}${k0}`,[-58*k0,-50*k0,58*k0,48*k0],luz(X,y,.75)*.6,LU.o,chico(k0,x=>oficinista(x,n,w),dir*k0),.2,.6))});g.restore();
}
FONDO.pico=(g,x0,x1,sec)=>{
  const {yT,yF,cam}=M,c2=cam*.42,H=yF-yT;
  // azulejos, franja de la estación y pilares
  const LN=(g,x0,x1,c2)=>cada(x0,x1,c2,370,(i,X)=>{for(const e of[-1,1]){g.moveTo(X+e*44,yT);g.lineTo(X+e*44,yT+22);g.lineTo(X+e*26,yT+22);g.lineTo(X+e*26,yF-46);g.lineTo(X+e*38,yF-46);g.lineTo(X+e*38,yF)}}),AZ=(g,x0,x1,c2)=>{for(let q=1;q<7;q++){const y=yT+H*q/7;g.moveTo(x0,y);g.lineTo(x1,y)}cada(x0,x1,c2,74,(i,X)=>{for(let q=0;q<7;q++){const x=X+(q%2?37:0);if(x<x0||x>x1)continue;g.moveTo(x,yT+H*q/7);g.lineTo(x,yT+H*(q+1)/7)}})};
  pared(g,x0,x1,c2,370,(g,x0,x1,c2)=>{colorTinta(g,velo('#3f6a58',.13),2.6,()=>AZ(g,x0-9,x1+9,c2));f(g,mezcla(LU.f,'#c94f45',.32),()=>g.rect(x0-9,yT+H*2/7,x1-x0+18,H/7));f(g,LU.m,()=>cada(x0,x1,c2,370,(i,X)=>{g.rect(X-26,yT-60,52,H+90);g.rect(X-44,yT-60,88,82);g.rect(X-38,yF-46,76,80)}));colorTinta(g,velo(LU.l,.1),4,()=>LN(g,x0,x1,c2))});
  prende(g,'#5a9a80',.34,2.6,x0,x1,(a,b)=>AZ(g,a,b,c2),380);prende(g,LU.l,.7,4,x0,x1,(a,b)=>LN(g,a,b,c2));
  cada(x0,x1,c2,370,(i,X0)=>{const X=X0+185,n=((i%6)+6)%6,y=yT+H*(n%2?.3:.4);const F=[['sal',[-70,-66,70,30],x=>flechaS(x,'SALIDA','#8bcf6a')],['mapa',[-54,-48,54,48],mapa],['rel',[-38,-38,38,38],x=>reloj(x)],['ande',[-70,-66,70,30],x=>flechaS(x,'ANDÉN','#ffc84a')],['cart',[-52,-42,52,42],x=>cartelP(x,'SE RENTA','cueva chica','#ffb3a0')],['obj',[-52,-42,52,42],x=>cartelP(x,'PERDIDO','1 paraguas','#bfe0ff')]][n];pega(g,X,y,()=>estampa(g,F[0],F[1].map(v=>v*.88),luz(X,y,.8)*.7,LU.o,chico(.86,F[2]),.2))});
  pasajeros(g,x0,x1,sec);
};
/* semáforo de luciérnagas: tres frascos, un gusano en cada uno. v: 0 rojo, 1 ámbar, 2 verde */
function semaforo(g,sec,v,k=1,o={}){
  l(g,INK,9,()=>{g.moveTo(0,-170);g.lineTo(0,-64)});l(g,'#93a69c',3.6,()=>{g.moveTo(0,-170);g.lineTo(0,-64)});t_(g,'#3a4a48',5,()=>g.roundRect(-27,-68,54,136,14));
  ['#ff5b5b','#ffc84a','#8bf06a'].forEach((c,i)=>{const on=i===v,y=-42+i*42;if(on&&!LZ.halo){g.globalAlpha*=.28;E(g,c,0,y,34,34,0);g.globalAlpha/=.28}const p=()=>{E(g,on?c:mezcla(c,'#20302e',.78),0,y,17,17,4.4);if(on)E(g,mezcla(c,'#ffffff',.6),-5,y-6,5,4,0)};on?arde(1,p):p();
    // el que vive en el frasco
    const e=on?(o.e||'d'):'z';for(const q of[-5.5,5.5])ojo(g,q,y-1,4.2,e,o.mx??-.6,0,c);if(on)l(g,INK,2.4,()=>g.arc(0,y+6,2.6,o.bosteza?0:Math.PI+.3,o.bosteza?7:-.3));l(g,INK,3,()=>{g.moveTo(-19,y-13);g.quadraticCurveTo(0,y-24,19,y-13)})});
}
/* ---- URGENTE: el volcán. La luz viene de abajo ---- */
function letreroQ(g){l(g,INK,10,()=>{g.moveTo(0,30);g.lineTo(0,-10)});l(g,'#8a5a34',4,()=>{g.moveTo(0,30);g.lineTo(0,-10)});t_(g,PAP,4.4,()=>{g.moveTo(-40,-46);g.lineTo(38,-50);g.lineTo(42,-12);g.lineTo(-38,-8);g.closePath()});letra(g,'QUEMA',1,-29,24,'#c93345')}
function olla(g){t_(g,'#5a6070',4.6,()=>{g.moveTo(-34,-34);g.lineTo(34,-34);g.quadraticCurveTo(36,6,0,6);g.quadraticCurveTo(-36,6,-34,-34)});t_(g,'#7f8698',4.2,()=>g.roundRect(-40,-42,80,11,5));t_(g,'#ffb04a',3.4,()=>{g.arc(-14,-44,8,Math.PI,0);g.arc(4,-45,10,Math.PI,0);g.arc(20,-44,7,Math.PI,0);g.closePath()});for(const q of[-8,10])ojo(g,q,-16,5,'u')}
function bañista(g){t_(g,'#e2574c',4.2,()=>{g.moveTo(-40,4);g.quadraticCurveTo(-10,-22,24,-8);g.quadraticCurveTo(40,-22,46,-8);g.quadraticCurveTo(44,6,28,4);g.quadraticCurveTo(-4,12,-40,4)});t_(g,'#26222e',3,()=>{g.roundRect(28,-15,10,7,2);g.roundRect(39,-14,8,6,2)});l(g,INK,3,()=>g.arc(38,-4,4,.2,2.6));t_(g,AMB,3.4,()=>{g.moveTo(-34,-22);g.quadraticCurveTo(-6,-66,30,-30);g.quadraticCurveTo(0,-34,-34,-22)});l(g,INK,4,()=>{g.moveTo(-2,-38);g.lineTo(4,-6)})}
FONDO.urgente=(g,x0,x1,sec)=>{
  const {yT,yF,cam}=M,c2=cam*.42,H=yF-yT,P=(i,X)=>{const w=38+az(i,192)*34;return [[X-w*2.4,yT-20],[X-w*1.1,yT+H*.18],[X-w*1.3,yT+H*.3],[X-w*.5,yT+H*.5],[X-w*.9,yT+H*.68],[X-w*1.6,yT+H*.78],[X-w*2.2,yF+30]]},Pd=(i,X)=>P(i,X).map(([x,y],q)=>[2*X-x+(q%2?12:-8),y+(q%2?9:-14)]);
  // brasa en el aire (la pared de atrás se aclara hacia abajo), chorros de lava y columnas
  const LN=(g,x0,x1,c2)=>cada(x0,x1,c2,280,(j,X)=>{const i=vuelta(j,4);for(const L of[P(i,X),Pd(i,X)])L.forEach(([x,y],q)=>g[q?'lineTo':'moveTo'](x,y))});
  pared(g,x0,x1,c2,1120,(g,x0,x1,c2)=>{g.fillStyle=VERTI(g,0,'rgba(255,96,32,0)','rgba(255,96,32,.34)',yT+H*.25,yF);g.fillRect(x0-9,yT,x1-x0+18,H+44);
    cada(x0,x1,c2,280,(j,X)=>{const i=vuelta(j,4);if(i%2)return;const x=X+140,w=8+az(i,196)*8;for(const [q,c,a] of[[w*2.6,'#ff5a2a',.16],[w,'#ff7a2e',.75],[w*.45,'#ffd05a',.9]]){g.globalAlpha=a;l(g,c,q,()=>{g.moveTo(x,yT-20);g.quadraticCurveTo(x+8,yT+H*.5,x-2,yF)})}g.globalAlpha=1});
    f(g,LU.m,()=>cada(x0,x1,c2,280,(j,X)=>{const i=vuelta(j,4);P(i,X).forEach(([x,y],q)=>g[q?'lineTo':'moveTo'](x,y));Pd(i,X).reverse().forEach(([x,y])=>g.lineTo(x,y));g.closePath()}));colorTinta(g,velo(LU.l,.2),4,()=>LN(g,x0,x1,c2))});
  prende(g,LU.l,.8,4,x0,x1,(a,b)=>LN(g,a,b,c2));
  cada(x0,x1,cam*.8,430,(i,X0)=>{const X=X0+az(i,197)*170,n=((i%3)+3)%3,F=[['quema',[-50,-58,50,34],letreroQ],['olla',[-46,-60,46,12],olla],['ban',[-46,-66,54,14],bañista]][n];if(az(i,198)<.2)return;pega(g,X,yF-(n===2?42:34),()=>estampa(g,F[0],F[1],Math.max(.3,luz(X,yF-50,.8)*.8),LU.o,F[2],.25))});
};
/* de vez en cuando se desprende una piedra allá atrás. Nunca a la altura de donde vuela él */
function derrumbes(g,x0,x1,sec){const {yT,yF,cam}=M;cada(x0,x1,cam*.62,520,(i,X0)=>{const X=X0+az(i,206)*300,P=3.4+az(i,207)*2,u=calm?-1:((sec/P+az(i,208))%1)*P;if(u<0||u>1.05)return;const y=yT+10+(yF-yT)*u*u,k=u<.25?Math.sin(u*90)*2:0;g.globalAlpha=.55;l(g,'#ff9a5a',2.6,()=>{for(const q of[-7,1,8]){g.moveTo(X+q,y-16-u*22);g.lineTo(X+q,y-26-u*58)}});g.globalAlpha=1;pega(g,X+k,y,()=>brilla(g,LU.o,.62,.3,()=>t_(g,PIE.urgente[0],4,()=>{g.moveTo(-14,-6);g.lineTo(-4,-15);g.lineTo(11,-10);g.lineTo(15,3);g.lineTo(4,14);g.lineTo(-11,9);g.closePath()})),.85+az(i,209)*.4,u*4)})}
/* chispas que suben. Van delante de todo, son poquitas y chicas */
function brasas(g,x0,x1,sec,n=26){const {yT,yF,cam}=M,H=yF-yT,W=x1-x0+80;for(const c of[0,1])f(g,c?'#ffd05a':'#ff7a2e',()=>{for(let i=c;i<n;i+=2){const v=.16+az(i,200)*.2,u=calm?az(i,203):(sec*v+az(i,201))%1,x=((az(i,202)*W*3-cam*(.7+az(i,204)*.5))%W+W)%W+x0-40+Math.sin(sec*2+i)*9,y=yF-u*H*.95,R=(1.6+az(i,205)*2.4)*(1-u*.7);g.moveTo(x+R,y);g.arc(x,y,R,0,7)}})}
/* ---- NOCHE: techo de luciérnagas y, abajo, lo que va tocando en la ruta ---- */
const FIGURAS=[ // constelaciones: puntos y con qué otro se unen
  {n:'carta',p:[[-60,-34],[60,-34],[60,34],[-60,34],[0,8]],u:[[0,1],[1,2],[2,3],[3,0],[0,4],[4,1]]},{n:'gorra',p:[[-46,18],[-40,-20],[0,-32],[40,-18],[44,16],[82,28],[20,24]],u:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]]},
  {n:'caracol',p:[[-62,30],[56,30],[70,2],[62,-20],[30,22],[24,-18],[-8,-34],[-36,-10],[-22,18],[0,0]],u:[[0,1],[1,2],[2,3],[4,5],[5,6],[6,7],[7,8],[8,9]]},{n:'manopla',p:[[-26,40],[-30,-10],[-8,-40],[22,-26],[24,4],[46,-8],[50,10],[24,40]],u:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0]]},{n:'pez',p:[[-56,0],[-20,-26],[26,-16],[58,-30],[58,26],[26,14],[-20,24]],u:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0]]}];
function luciernagas(g,x0,x1,sec){
  const {yT,yF,cam}=M,H=yF-yT,c1=cam*.3;
  // hilitos con su foco
  colorTinta(g,'rgba(120,150,230,.2)',1.6,()=>cada(x0,x1,c1,34,(i,X)=>{const x=X+az(i,210)*30,L=18+az(i,211)**2*H*.42;g.moveTo(x,yT-10);g.lineTo(x,yT+L)}));
  for(const h of[1,0])for(const c of[0,1,2])f(g,h?['rgba(110,220,255,.16)','rgba(160,255,190,.15)','rgba(255,236,150,.15)'][c]:['#9fe8ff','#c9ffd2','#fff3b8'][c],()=>cada(x0,x1,c1,34,(i,X)=>{if(((i%3)+3)%3!==c||h&&az(i,212)<.45)return;const x=X+az(i,210)*30,L=18+az(i,211)**2*H*.42,R=(h?4.2:1)*(1.8+az(i,212)*2.6)*(calm?1:.78+.3*Math.sin(sec*(1.4+az(i,213))+i*9));g.moveTo(x+R,yT+L);g.arc(x,yT+L,R,0,7)}));
  // constelaciones de vez en cuando
  cada(x0,x1,c1,620,(i,X0)=>{const F=FIGURAS[((i%5)+5)%5],X=X0+300,y=yT+H*(.27+.06*az(i,215)),k=.34+.66*luz(X,y,1);g.globalAlpha=k*.6;l(g,'#8fb0ff',2.4,()=>{for(const [a,b] of F.u){g.moveTo(X+F.p[a][0],y+F.p[a][1]);g.lineTo(X+F.p[b][0],y+F.p[b][1])}});g.globalAlpha=1;f(g,'#e8f4ff',()=>F.p.forEach(([a,b],q)=>{const R=3.6+(calm?0:Math.sin(sec*2.2+q*1.7)*.9);g.moveTo(X+a+R,y+b);g.arc(X+a,y+b,R,0,7)}))});
}
function vagoneta(g){for(const x of[-22,22]){E(g,'#5a6078',x,2,9,9,4);E(g,'#a9b4d8',x,2,3,3,0)}for(const [x,y,c] of[[-22,-44,MENTA],[2,-52,VIO],[24,-43,COR]])t_(g,c,3.8,()=>{g.moveTo(x-10,y+16);g.lineTo(x-7,y-6);g.lineTo(x+1,y-15);g.lineTo(x+8,y-4);g.lineTo(x+11,y+16);g.closePath()});t_(g,'#6d5a86',4.6,()=>{g.moveTo(-40,-32);g.lineTo(40,-32);g.lineTo(31,-3);g.lineTo(-31,-3);g.closePath()});for(const q of[-9,9])ojo(g,q,-18,5,'z')}
function tubos(g){[[-56,96],[-36,132],[-14,164],[10,184],[34,158],[56,120]].forEach(([x,h],i)=>{t_(g,i%2?'#8a7ac0':'#a08fd6',4.4,()=>{g.roundRect(x-10,-h,20,h,9)});t_(g,INK,2,()=>{g.moveTo(x-6,-h*.32);g.lineTo(x+6,-h*.32);g.lineTo(x,-h*.32+11);g.closePath()});l(g,'#d8ceff',2.6,()=>{g.moveTo(x-4,-h+12);g.lineTo(x-4,-h+34)})});t_(g,'#5b4a8a',4.6,()=>g.roundRect(-74,-22,148,26,6));for(const q of[-10,10])ojo(g,q,-10,5,'z')}
function cucu(g,h){l(g,INK,4,()=>{g.moveTo(-10,36);g.lineTo(-10,74);g.moveTo(10,36);g.lineTo(10,92)});E(g,'#c9973f',-10,78,6,10,3.6);E(g,'#c9973f',10,96,6,10,3.6);t_(g,'#8a5f7a',4.6,()=>{g.moveTo(-38,-22);g.lineTo(0,-56);g.lineTo(38,-22);g.lineTo(32,38);g.lineTo(-32,38);g.closePath()});pega(g,0,6,()=>reloj(g,h),.82);t_(g,'#3a2350',3.4,()=>g.roundRect(-8,-42,16,16,7))}
function faro(g){t_(g,PAP,4.8,()=>{g.moveTo(-26,4);g.lineTo(-16,-150);g.lineTo(16,-150);g.lineTo(26,4);g.closePath()});for(const [a,b] of[[-118,-90],[-60,-30]])f(g,COR,()=>{const w=y=>16+10*(y+150)/154;g.moveTo(-w(a),a);g.lineTo(w(a),a);g.lineTo(w(b),b);g.lineTo(-w(b),b)});l(g,INK,4.8,()=>{g.moveTo(-26,4);g.lineTo(-16,-150);g.moveTo(16,-150);g.lineTo(26,4)});t_(g,'#5b4a8a',4.4,()=>g.roundRect(-24,-158,48,11,4));arde(1,()=>t_(g,'#fff0b8',4.4,()=>g.rect(-13,-182,26,24)));t_(g,COR,4.4,()=>{g.moveTo(-20,-182);g.lineTo(0,-204);g.lineTo(20,-182);g.closePath()});for(const q of[-6,6])ojo(g,q,-171,4,'d',.6)}
function hoguera(g){l(g,INK,13,()=>{g.moveTo(-24,2);g.lineTo(24,-8);g.moveTo(-24,-8);g.lineTo(24,2)});l(g,'#8a5a34',6,()=>{g.moveTo(-24,2);g.lineTo(24,-8);g.moveTo(-24,-8);g.lineTo(24,2)})}
FONDO.noche=(g,x0,x1,sec,t)=>{
  const {yT,yF,cam}=M,H=yF-yT,c2=cam*.42,c3=cam*.8,en=n=>X=>sitio(X)===n,hay=n=>M.sit.some(([x,s],i)=>s===n&&x>x0-200&&(i?M.sit[i-1][0]:-1e9)<x1+200);
  luciernagas(g,x0,x1,sec);
  f(g,LU.m,()=>cada(x0,x1,c2,230,(i,X)=>{const h=H*(.16+az(i,220)*.2);g.moveTo(X-150,yF+30);g.bezierCurveTo(X-70,yF-h*.2,X-60,yF-h,X,yF-h);g.bezierCurveTo(X+60,yF-h,X+70,yF-h*.2,X+150,yF+30)}));
  if(hay('tejados'))barrio(g,x0,x1,sec,en('tejados'),1);
  if(hay('raices'))for(const [w,c] of[[1,INK],[0,mezcla(LU.f,'#a07a5a',.62)]])for(const gr of[0,1])l(g,c,(gr?7:14)+w*6,()=>cada(x0,x1,c3,150,(i,X0)=>{const X=X0+az(i,225)*70;if(!en('raices')(X))return;const L=H*(.2+az(i,226)*.3),e=i%2?1:-1,s=calm?0:Math.sin(sec*1.1+i)*4;
      if(!gr){g.moveTo(X,yT-14);g.bezierCurveTo(X+e*4,yT+L*.4,X-e*30,yT+L*.5,X-e*8,yT+L)}else{g.moveTo(X-e*8,yT+L);g.bezierCurveTo(X+e*6,yT+L+30,X-e*30+s,yT+L+44,X-e*34+s,yT+L+20);g.moveTo(X-e*11,yT+L*.55);g.bezierCurveTo(X+e*26,yT+L*.6,X+e*44+s,yT+L*.8,X+e*38+s,yT+L+16);g.moveTo(X+2,yT+L*.2);g.bezierCurveTo(X-e*34,yT+L*.25,X-e*52,yT+L*.4,X-e*50-s,yT+L*.68)}}));
  const pon=(n,paso,ar,F,k=.95)=>{if(hay(n))cada(x0,x1,c3,paso,(i,X0)=>{const X=X0+az(i,230)*paso*.4;if(sitio(X)!==n)return;F(i,X)})};
  pon('minas',330,0,(i,X)=>pega(g,X,yF-40,()=>estampa(g,'vag',[-48,-76,48,18],luz(X,yF-50,.8)*.8,LU.o,vagoneta,.36)));
  if(hay('minas'))colorTinta(g,brasa(g,'#8fa8d8',.6,.2),4,()=>cada(x0,x1,c3,40,(i,X)=>{if(sitio(X)!=='minas')return;g.moveTo(X,yF-30);g.lineTo(X+40,yF-30);g.moveTo(X+10,yF-30);g.lineTo(X+5,yF-12)}));
  pon('organos',360,0,(i,X)=>pega(g,X,yF-14,()=>estampa(g,'tub',[-82,-194,82,12],luz(X,yF-90,.8)*.7,LU.o,tubos,.34)));
  pon('relojes',210,0,(i,X)=>pega(g,X,yT+H*(.3+.3*az(i,232)),()=>estampa(g,'cu'+((i%7)+7)%7,[-46,-64,46,112],luz(X,yT+H*.45,.8)*.75,LU.o,x=>cucu(x,((i%7)+7)%7*.9),.36),.9,calm?0:Math.sin(sec*2+i)*.05));
  pon('faro',760,0,(i,X)=>{const a=calm?-.4:sec*.9+i;for(const e of[0,Math.PI]){const co=Math.cos(a+e);if(Math.abs(co)<.02)continue;const GbatU=g.createLinearGradient(X,0,X+co*640,0);GbatU.addColorStop(0,velo('#fff0b8',.3*Math.abs(co)));GbatU.addColorStop(1,velo('#fff0b8',0));g.fillStyle=GbatU;g.beginPath();g.moveTo(X,yF-186);g.lineTo(X+co*640,yF-300);g.lineTo(X+co*640,yF-90);g.fill()}pega(g,X,yF-14,()=>estampa(g,'faro',[-32,-212,32,12],Math.max(.25,luz(X,yF-100,.8)*.85),LU.o,faro,.42))});
  pon('descanso',420,0,(i,X)=>pega(g,X,yF-42,()=>{g.globalAlpha=.15;E(g,'#ff9a4a',0,-20,110+(calm?0:Math.sin(sec*9)*5),90,0);g.globalAlpha=1;for(const [x,n] of[[-72,0],[66,1]])pega(g,x,0,()=>estampa(g,'ho'+n,[-36,-62,36,10],.6,'#ff9a4a',q=>{honguito(q,0,n,0)},.5),.9);hoguera(g);LZ.k=1;for(const [c,k] of[['#ff7a2e',1],['#ffd05a',.55]])f(g,c,()=>{const w=calm?0:Math.sin(sec*13)*4;g.moveTo(-17*k,-4);g.quadraticCurveTo(-20*k,-26*k,-4*k+w,-46*k);g.quadraticCurveTo(4*k,-30*k,10*k-w*.5,-34*k);g.quadraticCurveTo(20*k,-16*k,16*k,-4)})}));
  dormidos(g,x0,x1,sec,LU.o,X=>['luciernagas','raices'].includes(sitio(X)));
};
/* ---------- agua y lava ---------- */
function agua(g,x0,x1,sec){
  const {yW}=M,A=M.abajo+20,cq=mezcla(LU.f,'#3f9fe0',.24);let a=x0-10,b=x1+10;
  if(LID==='noche'){const L=M.sit.findIndex(s=>s[1]==='pozo'&&s[0]>x0);if(L<0)return;const i0=L?M.sit[L-1][0]:-1e9;if(i0>x1)return;a=Math.max(a,i0);b=Math.min(b,M.sit[L][0])}
  const ola=(d,am,fr,v)=>{const p=8;g.moveTo(a,yW+d);for(let x=a;x<=b+p;x+=p*2){const X=Math.min(x,b);g.lineTo(X,yW+d+(calm?0:am*Math.sin((X+M.cam)*fr+sec*v)))}};
  f(g,cq,()=>{ola(0,2.4,.03,2.2);g.lineTo(b,A);g.lineTo(a,A);g.closePath()});
  // el reflejo: lo de arriba otra vez, de cabeza y aplastado, en tres franjas que se mecen cada una por su lado
  if(M.espejo){const D=Math.min(A-yW,100),K=.44,F=[0,.2,.48,1];g.save();for(let i=0;i<3;i++){const y0=yW+D*F[i]+(i?0:3),y1=yW+D*F[i+1],s=calm?0:Math.sin(sec*3.1+i*1.9)*(1.6+i*2.4);g.save();g.beginPath();g.rect(a,y0,b-a,y1-y0);g.clip();g.translate(s,yW*(1+K));g.transform(1,0,calm?0:.05*Math.sin(sec*2.3+i),1,0,0);g.scale(1,-K);g.globalAlpha=.5;M.espejo(1/K);g.restore()}g.restore();g.fillStyle=VERTI(g,0,velo(cq,.12),velo(LU.r,.94),yW,yW+D);g.fillRect(a,yW+2,b-a,A-yW+10)}
  colorTinta(g,brasa(g,'#d8f6ff',.95,.4),4,()=>ola(0,2.4,.03,2.2));colorTinta(g,brasa(g,LU.o,.6,.14),3,()=>{cada(a,b,M.cam*.94,74,(i,X)=>{const q=Math.floor(az(i,240)*4),y=yW+12+q*15,x=X+(calm?0:Math.sin(sec*1.6+i)*5);if(x>a+20&&x<b-40){g.moveTo(x,y);g.quadraticCurveTo(x+13+q*3,y-4,x+26+q*6,y)}})});
}
/* peces ciegos: siguen a las gotas, por si es comida. Brincan en cada plin y cada plon */
function peces(g,Q,t,sec){
  const {yW,xb}=M;if(sitio(xb+20)!=='mojado'&&sitio(xb+20)!=='pozo')return;
  for(let j=0;j<3;j++){const x=xb-52+j*54+(calm?0:Math.sin(sec*.9+j*2)*10);let u=-1;for(const q of Q){if(q.t0===null)continue;for(const [d,js] of[[q.t0,[0,2]],[q.t0+q.b,[1]]]){const a=(t-d-.05-j*.03)/.52;if(js.includes(j)&&a>0&&a<1)u=a}}
    if(u<0||calm){const y=yW+24+(j%2)*9;brilla(g,'#9fdcff',.46,.2,()=>pega(g,x,y,()=>pez(g,sec+j,{}),.42));continue}
    const y=yW+10-58*4*u*(1-u);if(y<yW+6)brilla(g,'#bfeaff',.95,.7,()=>pega(g,x+(u-.5)*22,y,()=>pez(g,sec+j,{boca:u<.55?1:0}),.5,(u-.5)*2.2));
    if(u<.2||u>.8)l(g,'#c8f0ff',2.8,()=>{for(const e of[-1,1]){g.moveTo(x+e*9,yW-2);g.quadraticCurveTo(x+e*15,yW-14,x+e*21,yW-4)}})}
}
function lava(g,x0,x1,sec){
  const {yL,cam}=M,A=M.abajo+20,y=X=>yL+(calm?0:3*Math.sin((X+cam)*.02+sec*1.4)+2*Math.sin((X+cam)*.047-sec*2));
  const sup=d=>{g.moveTo(x0-10,y(x0-10)+d);for(let X=x0-10;X<=x1+20;X+=20)g.lineTo(X,y(X)+d)};
  g.globalAlpha=.2;l(g,'#ff7a2e',26,()=>sup(0));g.globalAlpha=1;f(g,'#ff6a26',()=>{sup(0);g.lineTo(x1+20,A);g.lineTo(x0-10,A);g.closePath()});f(g,'#e2431f',()=>{sup(20);g.lineTo(x1+20,A);g.lineTo(x0-10,A);g.closePath()});f(g,'#b52a1c',()=>{sup(46);g.lineTo(x1+20,A);g.lineTo(x0-10,A);g.closePath()});l(g,'#ffd05a',4.6,()=>sup(1));
  // costras y burbujas
  f(g,'#5a1620',()=>cada(x0,x1,cam,150,(i,X)=>{const x=X+az(i,250)*90,w=22+az(i,251)*30,yy=y(x)+14+az(i,252)*10;g.moveTo(x+w,yy);g.ellipse(x,yy,w,6,0,0,7)}));
  cada(x0,x1,cam,210,(i,X)=>{const x=X+az(i,255)*150,u=calm?.4:(sec*(.7+az(i,256)*.5)+az(i,257))%1,R=11*suave(u/.8);if(u<.86)t_(g,'#ff9a3c',3,()=>{g.arc(x,y(x)+3,R,Math.PI,0);g.closePath()});else l(g,'#ffd05a',3,()=>{for(const e of[-1,0,1]){g.moveTo(x+e*9,y(x)-8);g.lineTo(x+e*14,y(x)-17)}})});
}
/* ---------- túneles ---------- */
function bocaTunel(g){t_(g,'#26352f',5,()=>g.roundRect(-74,-31,148,62,7));l(g,AMB,3,()=>g.roundRect(-67,-24,134,48,4));letra(g,'TÚNEL',0,-9,25,AMB);letra(g,'chille al esquivar',0,12,11,PAP,'center',1);l(g,INK,4,()=>{g.moveTo(-50,-31);g.lineTo(-50,-80);g.moveTo(50,-31);g.lineTo(50,-80)})}
function tunelFondo(g,x0,x1,sec,t){
  const {yT,yF,cam}=M;for(const u of M.tun){if(u.xa>x1+80||u.xz<x0-80)continue;const a=Math.max(x0-20,u.xa),b=Math.min(x1+20,u.xz+20),c=mezcla(LU.f,LU.r,.72);
    // la boca y la salida son arcos: la pared de atrás se oscurece entre uno y otro
    f(g,c,()=>{const ym=(yT+yF)/2,H=(yF-yT)/2+30;if(u.xa>x0-20){g.moveTo(u.xa+34,ym-H);g.quadraticCurveTo(u.xa-34,ym,u.xa+34,ym+H)}else{g.moveTo(a,ym-H);g.lineTo(a,ym+H)}g.lineTo(b,ym+H);if(u.xz<x1){g.quadraticCurveTo(u.xz-40,ym,b,ym-H)}else g.lineTo(b,ym-H);g.closePath()});
    // costillas
    colorTinta(g,brasa(g,LU.o,.5,.12),4.4,()=>cada(a,b,cam,150,(i,X)=>{if(X<u.xa+30||X>u.xz-40)return;g.moveTo(X+16,yT+APRIETA-10);g.quadraticCurveTo(X-22,(yT+yF)/2,X+16,yF-APRIETA+10)}));
    // la salida solo se ve cuando se calla el viento
    const s=t>=u.corte?suave((t-u.corte)/.12):0;if(s>0&&u.xz<x1+260){const ym=(yT+yF)/2,H=(yF-yT)/2-APRIETA*.6;g.globalAlpha=s;{const GbatU=g.createLinearGradient(u.xz-300,0,u.xz,0);GbatU.addColorStop(0,velo(LU.o,0));GbatU.addColorStop(1,velo(LU.o,.36));g.fillStyle=GbatU;g.beginPath();g.moveTo(u.xz+6,ym-H*.9);g.lineTo(u.xz-300,ym-H*.42);g.lineTo(u.xz-300,ym+H*.42);g.lineTo(u.xz+6,ym+H*.9);g.fill()}g.globalAlpha=s*.85;f(g,mezcla(LU.o,'#ffffff',.45),()=>g.ellipse(u.xz+2,ym,34,H,0,0,7));g.globalAlpha=s;l(g,LU.o,7,()=>g.ellipse(u.xz+2,ym,34,H,0,0,7));g.globalAlpha=1}
  }
}
/* el marco de la boca y su letrero; van delante de las paredes */
function tunelFrente(g,x0,x1,sec,t){
  const {yT,yF}=M;for(const u of M.tun){if(u.xa<x0-60||u.xa>x1+130)continue;const v=t-u.ts;colorTinta(g,INK,22,()=>{g.moveTo(u.xa+34,yT+10);g.quadraticCurveTo(u.xa-34,(yT+yF)/2,u.xa+34,yF-10)});colorTinta(g,velo(AMB,.95),10,()=>{g.moveTo(u.xa+34,yT+10);g.quadraticCurveTo(u.xa-34,(yT+yF)/2,u.xa+34,yF-10)});g.save();g.setLineDash([16,20]);colorTinta(g,'#26222e',10,()=>{g.moveTo(u.xa+34,yT+10);g.quadraticCurveTo(u.xa-34,(yT+yF)/2,u.xa+34,yF-10)});g.restore();
    pega(g,u.xa-66,yT+66,()=>estampa(g,'bocaT',[-82,-84,82,38],1,LU.o,bocaTunel,.4),.86,calm?0:Math.sin(sec*7)*.05)}
}
/* rayas de viento: empujan hacia adentro. Se callan de golpe */
function viento(g,t,sec){
  const {hw,yT,yF}=M;let k=0,q=0;for(const u of M.tun)if(t>=u.a&&t<u.corte+.1){k=lim((t-u.a)/.25)*lim(1-(t-u.corte)/.1);q=t-u.a}if(k<=0)return 0;
  if(calm){g.globalAlpha=k*.3;l(g,PAP,3,()=>{for(let i=0;i<8;i++){const x=-hw+az(i,260)*hw*2,y=yT+60+az(i,261)*(yF-yT-120);g.moveTo(x,y);g.lineTo(x+70,y)}});g.globalAlpha=1;return k}
  for(const c of[0,1]){g.globalAlpha=k*(c?.42:.2);l(g,c?PAP:LU.o,c?3:5,()=>{for(let i=c;i<16;i+=2){const W=hw*2+320,v=620+az(i,262)*420,x=((az(i,263)*W+q*v)%W)-hw-160,y=yT+54+az(i,264)*(yF-yT-108),L=70+az(i,265)*90,s=Math.sin(q*3+i)*7;g.moveTo(x-L,y);g.quadraticCurveTo(x-L*.5,y+s,x,y);if(i%4===c)g.bezierCurveTo(x+30,y-2,x+34,y-24,x+16,y-23)}})}g.globalAlpha=1;return k;
}
/* ---------- lo de hasta adelante: puras siluetas al ras del piso ---------- */
function frente(g,x0,x1,sec){
  const {yF,cam}=M,n=LID,y=yF+16,c=cam*1.45;if(n==='luna')return;
  if(n==='ronda'||n==='pico'){const P=()=>cada(x0,x1,c,520,(i,X)=>{if(n==='ronda'){g.rect(X,y-6,150,60);for(let q=0;q<4;q++){g.moveTo(X+6+q*38,y-6);g.lineTo(X+6+q*38,y-30);g.lineTo(X+18+q*38,y-42);g.lineTo(X+30+q*38,y-30);g.lineTo(X+30+q*38,y-6)}}else{g.rect(X,y-36,220,7);for(let q=0;q<4;q++)g.rect(X+8+q*66,y-36,7,60)}});f(g,LU.r,P);colorTinta(g,velo(LU.o,.16),3,P);return}
  if(n==='mojado'){const J=(i,X,q)=>{const x=X+q*15+az(i,q+270)*8,h=20+az(i,q+274)*34,s=calm?0:Math.sin(sec*1.4+i+q)*4;return [x,x+s+(q-1)*5,y+22-h]};
    l(g,LU.r,5,()=>cada(x0,x1,c,560,(i,X)=>{for(let q=0;q<4;q++){const [a,b,yy]=J(i,X,q);g.moveTo(a,y+70);g.quadraticCurveTo(a,y+20,b,yy)}}));f(g,LU.r,()=>cada(x0,x1,c,560,(i,X)=>{for(let q=0;q<4;q+=2){const [a,b,yy]=J(i,X,q);g.moveTo(b+5,yy);g.ellipse(b,yy,5,13,.08*(q-1),0,7)}}))}
  if(n==='urgente')f(g,LU.r,()=>cada(x0,x1,c,480,(i,X)=>{const h=30+az(i,280)*34,A=Math.max(y+70,M.abajo+20);g.moveTo(X-70-(A-y-70)*.4,A);g.lineTo(X-34,y-h*.4);g.lineTo(X-22,y-h*.2);g.lineTo(X,y-h);g.lineTo(X+16,y-h*.5);g.lineTo(X+30,y-h*.7);g.lineTo(X+76+(A-y-70)*.4,A);g.closePath()}));
  if(n==='noche')f(g,LU.r,()=>cada(x0,x1,c,460,(i,X)=>{for(let q=0;q<7;q++){const x=X+q*13,h=24+az(i,q+290)*36,s=calm?0:Math.sin(sec*1.2+i+q*.5)*5;g.moveTo(x-5,y+60);g.quadraticCurveTo(x-3,y,x+s+(q-3)*5,y-h);g.quadraticCurveTo(x+5,y,x+6,y+60)}}));
}
/* ---------- los nuevos ---------- */
/* Estela, pez ciego: nunca ha visto una carta y contesta todas. El origen es el centro; nada parada, con la trompa arriba. boca 0 a 1 */
function pez(g,sec,o={}){
  const b=o.boca||0,w=calm?0:Math.sin(sec*7)*.16;g.save();
  g.save();g.translate(0,34);g.rotate(w);t_(g,'#ff9db0',4.6,()=>{g.moveTo(0,-6);g.quadraticCurveTo(-26,10,-24,32);g.quadraticCurveTo(-8,24,0,30);g.quadraticCurveTo(8,24,24,32);g.quadraticCurveTo(26,10,0,-6)});g.restore();
  for(const q of[-1,1])t_(g,'#ff9db0',4,()=>{g.moveTo(q*22,-2);g.quadraticCurveTo(q*46,2+w*30,q*42,20);g.quadraticCurveTo(q*30,16,q*19,16);g.closePath()});
  t_(g,'#f6e3ef',5,()=>{g.moveTo(-17,-44);g.bezierCurveTo(-40,-22,-32,28,0,42);g.bezierCurveTo(32,28,40,-22,17,-44);g.closePath()});f(g,'#ffffff',()=>g.ellipse(-12,-8,8,18,.2,0,7));l(g,'#d9b4cc',3,()=>{for(const y of[8,18])for(const q of[-8,6]){g.moveTo(q-4,y);g.quadraticCurveTo(q,y+5,q+5,y)}});
  // donde irían los ojos nada más hay pestañas
  for(const q of[-15,15])l(g,INK,3.4,()=>{g.arc(q,-20,7,.25,Math.PI-.25);g.moveTo(q-6,-15);g.lineTo(q-10,-11);g.moveTo(q+6,-15);g.lineTo(q+10,-11)});
  t_(g,'#6a1537',4.4,()=>g.ellipse(0,-45,13+b*6,4+b*10,0,0,7));l(g,INK,13,()=>{g.moveTo(-15-b*5,-43);g.quadraticCurveTo(0,-34+b*12,15+b*5,-43)});l(g,'#ff6f8f',7,()=>{g.moveTo(-15-b*5,-43);g.quadraticCurveTo(0,-34+b*12,15+b*5,-43)});
  if(o.gorro)pega(g,0,-50,()=>gorrito(g,VIO,AMB,.8));g.restore();
}
/* Raudo, caracol mensajero (de otra empresa). Mira a la izquierda. ojos: qué tanto los estira (1 normal), dentro: 0 a 1, metido en su concha */
function caracol(g,sec,o={}){
  const d=o.dentro||0,L=o.ojos??1,m=o.mal,w=calm?0:Math.sin(sec*2.2)*3;
  if(d<.95){g.save();g.translate(d*34,0);g.scale(1-d*.85,1-d*.5);
    for(const [x,q] of[[-40,-1],[-27,1]]){const X=x+q*6*L+w*.6-(L-1)*22,Y=-40-26*L;l(g,INK,11,()=>{g.moveTo(x+4,-30);g.quadraticCurveTo(x+q*3,-44,X,Y)});l(g,'#ffc9a0',5,()=>{g.moveTo(x+4,-30);g.quadraticCurveTo(x+q*3,-44,X,Y)});ojo(g,X,Y,9.5,o.e||'d',o.mx??-1,0,'#ffb98a')}
    t_(g,'#ffc9a0',4.8,()=>{g.moveTo(58,2);g.quadraticCurveTo(66,-4,50,-13);g.lineTo(-6,-16);g.quadraticCurveTo(-14,-40,-34,-40);g.quadraticCurveTo(-56,-40,-56,-20);g.quadraticCurveTo(-58,2,-42,2);g.closePath()});
    if(m)l(g,INK,3.4,()=>g.arc(-46,-8,5,Math.PI+.3,-.3));else l(g,INK,3.4,()=>g.arc(-46,-18,6,.3,Math.PI-.2));E(g,'#ff9d8a',-34,-17,5,3.4,0);g.restore()}
  t_(g,'#7ff5e0',5,()=>{g.arc(16,-38,36,Math.PI*.78,Math.PI*.22);g.quadraticCurveTo(16,2,-13,-12);g.closePath()});l(g,'#2f9c94',5.4,()=>{for(let a=0;a<11;a+=.35){const R=27-a*2.5,x=16+Math.cos(a+.4)*R,y=-36+Math.sin(a+.4)*R;a?g.lineTo(x,y):g.moveTo(x,y)}});f(g,'#c8fff6',()=>g.ellipse(2,-60,10,5,-.6,0,7));
  // le pintó un rayo para verse veloz
  t_(g,AMB,3.2,()=>{g.moveTo(24,-62);g.lineTo(12,-40);g.lineTo(22,-41);g.lineTo(16,-22);g.lineTo(36,-47);g.lineTo(25,-46);g.lineTo(33,-61);g.closePath()});
  if(o.gorro)pega(g,16,-72,()=>gorrito(g,COR,PAP));
}
/* Lic. Ojeras, murciélago de oficina. Viaja como todos: colgado del tubo y de cabeza. El origen es el centro del cuerpo; la agarradera llega de arriba */
function lic(g,sec,o={}){
  const s=calm?0:Math.sin(sec*1.9)*.07,c='#8f9bb0';g.save();if(!o.sintubo){l(g,INK,8,()=>{g.moveTo(0,-240);g.lineTo(0,-78)});l(g,'#93a69c',3.4,()=>{g.moveTo(0,-240);g.lineTo(0,-78)});l(g,INK,12,()=>g.arc(0,-68,11,0,7));l(g,AMB,5,()=>g.arc(0,-68,11,0,7))}
  g.translate(0,-62);g.rotate(s);g.translate(0,62);
  for(const x of[-9,9]){l(g,INK,8,()=>{g.moveTo(x*.6,-62);g.lineTo(x,-30)});l(g,'#5b6680',3.4,()=>{g.moveTo(x*.6,-62);g.lineTo(x,-30)})}
  // alas cruzadas como saco
  for(const q of[-1,1])t_(g,c,4.4,()=>{g.moveTo(q*6,28);g.quadraticCurveTo(q*9,56,q*22,58);g.quadraticCurveTo(q*31,42,q*22,22);g.closePath()});
  t_(g,c,5,()=>{g.moveTo(-25,-24);g.bezierCurveTo(-34,4,-34,40,0,41);g.bezierCurveTo(34,40,34,4,25,-24);g.quadraticCurveTo(0,-42,-25,-24)});
  t_(g,'#4a5570',4.4,()=>{g.moveTo(-25,-25);g.quadraticCurveTo(0,-42,25,-25);g.quadraticCurveTo(30,-12,30,0);g.lineTo(4,-8);g.lineTo(-4,-8);g.lineTo(-30,0);g.quadraticCurveTo(-30,-12,-25,-25)});f(g,PAP,()=>{g.moveTo(-8,-7);g.lineTo(8,-7);g.lineTo(0,3)});
  for(const q of[-1,1]){f(g,'#6a748c',()=>g.ellipse(q*12,16,10,8,0,0,7));g.save();g.translate(q*12,17);g.rotate(Math.PI);ojo(g,0,0,8,o.e||'d',(o.mx??.8)*q*-0+(o.mx??.8),0,'#7a86a0');g.restore()}
  l(g,INK,3,()=>o.e==='u'?g.arc(0,5,5,Math.PI+.3,-.3):g.arc(0,2,5,.3,Math.PI-.3));
  // la corbata le cae en la cara: para eso es la gravedad
  g.save();g.translate(0,-6);g.rotate(-s*3);t_(g,'#e2574c',3.6,()=>{g.moveTo(-5,0);g.lineTo(5,0);g.lineTo(9,34);g.lineTo(0,46);g.lineTo(-9,34);g.closePath()});l(g,'#ffb0a0',2.4,()=>{g.moveTo(-5,16);g.lineTo(6,12);g.moveTo(-6,28);g.lineTo(8,23)});g.restore();
  if(o.gorro)pega(g,0,42,()=>{g.scale(1,-1);gorrito(g,AMB,COR)});g.restore();
}
/* Doña Brasa, salamandra de volcán. Todo lo que toca lo quiere mucho y se le quema. guantes: 0 a 1 */
function brasa_(g,sec,o={}){
  const w=calm?0:Math.sin(sec*11)*3,j=o.j||0;g.save();g.translate(0,-j*14);
  l(g,INK,17,()=>{g.moveTo(16,-10);g.bezierCurveTo(56,2,62,-30,42,-38)});l(g,'#ff7a4a',10,()=>{g.moveTo(16,-10);g.bezierCurveTo(56,2,62,-30,42,-38)});arde(1,()=>{t_(g,'#ff7a2e',3.6,()=>{g.moveTo(34,-36);g.quadraticCurveTo(30,-54,42+w,-64);g.quadraticCurveTo(52,-50,49,-36);g.closePath()});f(g,'#ffd05a',()=>{g.moveTo(38,-37);g.quadraticCurveTo(38,-48,42+w*.5,-53);g.quadraticCurveTo(47,-46,45,-37)})});
  // chongo de lumbre
  arde(1,()=>{t_(g,'#ff6a26',4.4,()=>{g.moveTo(-24,-74);g.quadraticCurveTo(-34,-98,-16+w,-112);g.quadraticCurveTo(-14,-100,-6,-104);g.quadraticCurveTo(-4,-120,8-w,-126);g.quadraticCurveTo(8,-110,16,-108);g.quadraticCurveTo(24,-110,24+w,-116);g.quadraticCurveTo(36,-94,24,-74);g.closePath()});f(g,'#ffd05a',()=>{g.moveTo(-14,-78);g.quadraticCurveTo(-18,-92,-8+w*.6,-100);g.quadraticCurveTo(-2,-94,4,-102);g.quadraticCurveTo(10,-96,16,-98);g.quadraticCurveTo(22,-88,14,-78)})});
  for(const x of[-13,13])t_(g,'#e2574c',4,()=>g.ellipse(x,-2,12,6.5,0,0,7));
  t_(g,'#ff7a4a',5,()=>{g.moveTo(-23,-4);g.bezierCurveTo(-34,-34,-38,-52,-34,-64);g.bezierCurveTo(-28,-88,28,-88,34,-64);g.bezierCurveTo(38,-52,34,-34,23,-4);g.quadraticCurveTo(0,4,-23,-4)});f(g,AMB,()=>{g.moveTo(-13,-6);g.bezierCurveTo(-19,-26,-14,-38,0,-38);g.bezierCurveTo(14,-38,19,-26,13,-6)});for(const [x,y] of[[-25,-32],[26,-28],[-27,-76],[28,-72]])f(g,'#c93f2c',()=>g.arc(x,y,4,0,7));
  for(const q of[-1,1])ojo(g,q*15,-62,9.5,o.e||'o',o.mx??-.7,.2,'#e2574c');for(const q of[-1,1])f(g,'#ffb04a',()=>g.ellipse(q*27,-50,5,3.4,0,0,7));if(o.e==='x')l(g,INK,3.4,()=>g.arc(0,-40,5,Math.PI+.3,-.3));else t_(g,'#6a1537',3.4,()=>{g.moveTo(-8,-52);g.quadraticCurveTo(0,-49,8,-52);g.quadraticCurveTo(6,-41,0,-41);g.quadraticCurveTo(-6,-41,-8,-52)});
  const mz=o.manos||[[-32,-26],[32,-24]];mz.forEach(([x,y],i)=>{const q=i?1:-1;tubo(g,'#ff7a4a',7,()=>{g.moveTo(q*27,-40);g.quadraticCurveTo((q*32+x)/2+q*6,(y-40)/2+6,x,y)});if(o.guantes)t_(g,i?MENTA:COR,4,()=>{g.roundRect(x-11,y-13,22,24,10);g.ellipse(x-q*12,y,5,7,q*.4,0,7)});else E(g,'#ff9a6a',x,y,7,6.5,3.8)});
  if(o.gorro)pega(g,0,-84,()=>gorrito(g,'#4f86ff',PAP));g.restore();
}
const pastel=(g,sec,vela=1)=>{t_(g,'#a8683c',4,()=>g.roundRect(-34,-4,68,8,3));t_(g,PAP,4.4,()=>g.roundRect(-28,-26,56,23,5));t_(g,COR,4,()=>{g.moveTo(-29,-26);g.quadraticCurveTo(0,-36,29,-26);g.lineTo(29,-16);for(let i=0;i<4;i++)g.quadraticCurveTo(22-i*14.5,-6,14.5-i*14.5,-16);g.closePath()});t_(g,MENTA,3,()=>g.rect(-3,-48,7,18));if(vela)arde(1,()=>t_(g,AMB,3,()=>{const w=calm?0:Math.sin(sec*12)*2;g.moveTo(0,-49);g.quadraticCurveTo(-7,-55,1+w,-65);g.quadraticCurveTo(9,-55,1,-49)}))};
const globito=(g,txt,x,y,z=16)=>{if(LZ.halo)return;g.font=`400 ${z}px ${LETRA}`;const w=g.measureText(ancho(txt)).width/2+10;arde(.96,()=>{t_(g,PAP,3.8,()=>{g.roundRect(x-w,y-z*.85,w*2,z*1.7,z*.7)});letra(g,txt,x,y+1,z)})};
const llamita=(g,x,y,k,sec)=>arde(1,()=>{const w=calm?0:Math.sin(sec*17+x)*3;t_(g,'#ff6a26',3.4,()=>{g.moveTo(x-10*k,y);g.quadraticCurveTo(x-13*k,y-15*k,x-1+w,y-28*k);g.quadraticCurveTo(x+13*k,y-15*k,x+10*k,y);g.closePath()});f(g,'#ffd05a',()=>{g.moveTo(x-5*k,y-1);g.quadraticCurveTo(x-6*k,y-9*k,x+w*.5,y-15*k);g.quadraticCurveTo(x+6*k,y-9*k,x+5*k,y-1)})});
const sudor=(g,x,y,sec)=>{for(const q of[0,1]){const u=calm?.4:(sec*1.6+q*.5)%1;t_(g,'#bfeaff',2.6,()=>g.ellipse(x+q*12,y+u*16,3,5,0,0,7))}};
const zzz=(g,x,y,sec,k=1)=>{if(LZ.halo)return;for(let i=0;i<2;i++){const u=calm?.3+i*.4:(sec*.5+i/2)%1;g.globalAlpha=Math.sin(Math.PI*u);letra(g,'z',x+u*16*k,y-u*34*k,(14+u*12)*k,PAP);g.globalAlpha=1}};
/* ---------- las escenas del buzón ----------
   Cada carta es una escenita y va avanzando: [quién, qué le pasa]. s: a (segundos desde que entregaste, -1 si no), u (desde el eco), mal (la carta le cayó en la cara), acto, e (ojos), j (brinco), piso */
const RUTA={ronda:[['topo',0],['arana',0],['gusanos',0],['gruta',0],['topo',1],['arana',1],['gusanos',1]],mojado:[['caracol',0],['pez',0],['gruta',1],['pez',1],['caracol',1],['pez',2]],luna:[['topo',2],['arana',2],['gusanos',2],['gruta',2],['topo',1],['arana',1]],
  pico:[['lic',0],['caracol',2],['lic',1],['lic',2]],urgente:[['brasa',0],['topo',3],['brasa',1],['arana',3],['gusanos',3],['gruta',3]],noche:[['topo',4],['gusanos',4],['arana',4],['lic',1],['gruta',4],['caracol',0],['arana',0],['topo',1],['gruta',1],['gusanos',0],['lic',0],['caracol',1]],prac:[['topo',2],['arana',2],['gusanos',2],['gruta',2]]};
const ruta={r:null,n:0,ult:-1};
/* a cada buzón nuevo le toca la escena que sigue. No guarda nada más que un contador, así que en el turno sin fin no crece */
function asigna(r){if(ruta.r!==r){ruta.r=r;ruta.n=0;ruta.ult=-1}for(const q of r.Q){if(q.i<=ruta.ult)continue;ruta.ult=q.i;if(q.buz&&q.k!=='X'){const R=RUTA[r.L.lesson?'prac':r.L.id]||RUTA.luna;q.esc=R[ruta.n++%R.length]}}}
const salto=a=>calm||a<.2?0:Math.abs(Math.sin((a-.2)*9))*Math.exp(-(a-.2)/.5);
const repisa=(g,ab)=>t_(g,PIE[LU.est][2],5,()=>{g.moveTo(-66,ab);g.quadraticCurveTo(-54,2,-30,0);g.lineTo(34,0);g.quadraticCurveTo(58,2,70,ab)});
/* dónde se para cada quien, medido desde el buzón */
const PUESTO={topo:s=>[78,s.piso],caracol:s=>[86,s.piso],brasa:s=>[84,s.piso],arana:()=>[96,M.yb-124],gusanos:()=>[76,M.yb-158],lic:()=>[92,M.yb-146],pez:()=>[84,Math.min(M.yW+6,M.yb+190)],gruta:()=>[96,0]};
const ESC={
  topo(g,sec,s){const {a,u,acto,mal}=s;repisa(g,M.yF-s.piso+30);
    if(acto===4){// ni se despierta: usa la carta de cobija
      topo(g,sec,{e:mal?'o':'z',gorro:2,j:calm?0:.12*Math.sin(sec*2.2)});if(a>.22)carta(g,2,-20,.06,2.1*suave((a-.2)/.15));if(!mal)zzz(g,30,-96,sec);return}
    if(acto===3){// ¿pastel? ¿cuál pastel?
      const esc=u>0?suave(u/.25):0;pega(g,20+34*esc,-2-26*(1-esc),()=>pastel(g,sec),.8);topo(g,sec,{e:mal?'x':a>.2?'u':'o',j:s.j*.5});if(u>0){sudor(g,-44,-86,sec);if(!mal&&a>.25)globito(g,'¿pastel?',2,8,18)}return}
    const lee=a>.24&&!mal;
    if(acto===0){// la carta está al derecho: la que se voltea es ella
      const v=lee?suave((a-.48)/.3):0;g.save();g.translate(0,-46);g.rotate(calm?(v>.5?Math.PI:0):v*Math.PI);g.translate(0,46+(-v*(1-v)*70));topo(g,sec,{e:mal?'x':lee&&a>.86?'u':'o',j:0});if(lee)carta(g,1,-24,Math.PI+.06*Math.sin(sec*8),1.7);g.restore();return}
    if(acto===1){// saca otros lentes, y otros
      const n=lee?Math.min(3,Math.floor((a-.24)/.17)+1):0;topo(g,sec,{e:mal?'x':'o',lentes:n,j:a>.85?s.j+.4*Math.abs(Math.sin(sec*9)):.25*cae((a-.24)%.17,.05)*(lee&&n<3?1:0)});if(lee)carta(g,1,-20,.05*Math.sin(sec*9),1.55);return}
    topo(g,sec,{j:s.j,e:s.e})},
  arana(g,sec,s){const {a,u,acto,mal}=s;
    if(acto===0&&a>.22&&!mal){// la carta pasa por las ocho manoplas
      arana(g,sec,{e:a>1.05?'u':'o',j:a>1.05?.5:.12});const p=lim((a-.22)/.85)*7,i=Math.min(6,Math.floor(p)),w=p-i,A=manopla(i),B=manopla(i+1);carta(g,A[0]+(B[0]-A[0])*w,A[1]+(B[1]-A[1])*w-(i===3?66:20)*4*w*(1-w)*(i===3?-.5:1),w*6.283,1.1);return}
    if(acto===3){// una manta que nadie debía ver
      const k=1-suave((u-.02)/.22);arana(g,sec,{e:mal?'x':a>.2?'u':'o',j:s.j*.4});if(k>.05)pega(g,0,52,()=>{t_(g,PAP,4.4,()=>g.roundRect(-78*k,-17,156*k,34,4));if(k>.8)letra(g,'¡SORPRE',-6,1,25,'#c93345')});else{pega(g,46,40,()=>t_(g,PAP,4,()=>{for(let i=0;i<9;i++){const A=i*.7,R=13+i%2*5;g[i?'lineTo':'moveTo'](Math.cos(A)*R,Math.sin(A)*R)}g.closePath()}));sudor(g,-46,-30,sec);if(a>.25&&!mal)globito(g,'nada, nada',0,-58,16)}return}
    if(acto===4){// teje dormida: la bufanda ya va en el piso
      const L=Math.min(M.yF-M.yb+96-20,210),n=Math.floor(L/18);for(let i=n;i>=0;i--)t_(g,[COR,AMB,MENTA,VIO][i%4],3.6,()=>g.rect(-15,30+i*18,30,19));if(a>.24)carta(g,0,62,0,1.05);arana(g,sec,{e:mal?'o':'z',gorro:2,j:calm?0:.08+.08*Math.sin(sec*9)});if(!mal)zzz(g,24,-46,sec);return}
    arana(g,sec,{j:acto===1&&a>.25?.35:s.j,e:s.e})},
  gusanos(g,sec,s){const {a,acto,mal}=s;l(g,INK,10,()=>{g.moveTo(-64,-40);g.lineTo(62,-40)});l(g,'#a3793f',5,()=>{g.moveTo(-64,-40);g.lineTo(62,-40)});const yT=M.yT-M.yb+120;l(g,INK,4,()=>{g.moveTo(-54,-40);g.lineTo(-54,yT);g.moveTo(52,-40);g.lineTo(52,yT)});
    const o={j:s.j,e:s.e==='o'?0:s.e};
    if(!mal){if(acto===0){// leen a oscuras hasta que alguien se acuerda de que son focos
        o.pr=[0,1,2,3].map(i=>a<0?.22:a<.28+i*.15?.22:1+.5*cae(a-.28-i*.15,.16)+(a>.9?.25:0));if(a>=0){o.es=[0,1,2,3].map(i=>a>.3+i*.15?(a>.92?'u':'o'):'d');o.j=a>.92?.4*Math.abs(Math.sin(sec*10)):0}}
      else if(acto===1){// la carta le toca al bebé
        const x=a>.24?a-.24:-1,b=x<0?0:x<.34?104*suave(x/.34)**1.2:104*Math.exp(-(x-.34)*3.4)*Math.cos((x-.34)*17);o.j=0;o.largo=[0,0,0,calm?(x>0?40:0):b];o.carta=x>0?3:-1;o.es=x<0?0:['o','o','o',x<.5?'x':'u']}
      else if(acto===3){const ap=a>.26&&a<.72;o.j=0;o.pr=[0,1,2,3].map(()=>ap?0:a>=.72?1.3:1);o.gorro=a>=.72;o.es=ap?['o','o','o','o']:a>=.72?['u','u','u','u']:0}
      else if(acto===4){// a las nueve se apagan; el bebé, no
        o.j=0;const n=a<0?-1:(a-.26)/.16;o.pr=[1,2,3].reduce((p,i)=>(p[i]=n>i-1?(i===3&&a>1?1.3:.06):1,p),[1]);o.es=['d',n>0?'z':'o',n>1?'z':'o',a>1?'u':n>2?'z':'o']}}
    if(LZ.k<.95||!LZ.halo)gusanos(g,sec,o)},
  gruta(g,sec,s){const {a,acto,mal}=s,{yT,yb}=M,P=(m,d=0)=>piedra(g,yT-10,yb-64+d,1,m,sec,3,LU.est==='urgente'?'luna':LU.est);
    if(acto===4){const b=calm?.6:.5+.5*Math.sin(sec*1.7),pop=a>.22;P(pop?mal?'!':'u':'z');if(!pop&&!LZ.halo){g.globalAlpha=.75;E(g,'#cfeaff',3,yb-64-28,8+b*15,8+b*15,3.4);g.globalAlpha=1}else if(a<.42&&pop)l(g,'#cfeaff',3.4,()=>{for(let i=0;i<7;i++){const A=i*.9;g.moveTo(3+Math.cos(A)*22,yb-92+Math.sin(A)*22);g.lineTo(3+Math.cos(A)*32,yb-92+Math.sin(A)*32)}});return}
    if(mal||a<.22){if(acto===3){P(mal?'!':'g');pega(g,2,yb-72,()=>{g.scale(1,-1);gorrito(g,MENTA,COR,.95)});return}P(mal?'!':'g');return}
    if(acto===0){// se le pega en la nariz. Hace mucho que no olía nada
      const k=calm?0:Math.sin(a*13)*Math.exp(-a*2);P(a>.7?'u':'g',-3*s.j);carta(g,4,yb-64-30,.2+k*.5,1.35);l(g,'#a8f0d8',4,()=>{g.moveTo(6,yb-108);g.quadraticCurveTo(6,yb-96,4,yb-90)});return}
    if(acto===1){// está resfriado
      const x=a-.62;if(x<0){const h=suave((a-.24)/.36);g.save();g.translate(0,yT);g.scale(1+.05*h,1-.05*h);g.translate(0,-yT);P(a>.4?'!':'g');carta(g,4,yb-96,.2,1.3);g.restore();return}
      const k=calm?0:Math.sin(x*60)*7*Math.exp(-x*7);g.save();g.translate(k,8*Math.exp(-x*9));P(x<.3?'!':'u');g.restore();if(!LZ.halo&&x<.9)for(let i=0;i<11;i++){const A=.35+i*.24,v=190+az(i,300)*170;t_(g,i%3?PAP:COR,2.4,()=>g.rect(2-Math.cos(A)*v*x-5,yb-88+Math.sin(A)*v*x*.9+220*x*x-4,10,8))}if(x<.4)globito(g,'¡ACHÚ!',-60,yb-122,24);return}
    if(acto===3){P('u');pega(g,2,yb-72,()=>{g.scale(1,-1);gorrito(g,MENTA,COR,.95)});globito(g,'es moda',0,yb-150,16);return}
    P('u',-s.j*8)},
  caracol(g,sec,s){const {a,u,acto,mal}=s;repisa(g,M.yF-s.piso+30);
    if(acto===0){// ya viene
      const L=a>.2?1+1.5*suave((a-.2)/.9):1;pega(g,a>.2&&!calm?-(a-.2)*7:0,0,()=>caracol(g,sec,{ojos:L,e:mal?'x':a>.3?'o':'d'}));if(a>.3&&!mal){tubo(g,'#b98552',5,()=>{g.moveTo(56,-4);g.lineTo(68,-58)});globito(g,'ya voy',68,-64,19)}return}
    if(acto===1){// una carta más y cierra
      const d=a>.3&&!mal?suave((a-.42)/.16):0,c=a>.24?1:0;caracol(g,sec,{dentro:d,e:mal?'x':'o',mx:c?1:-1});[[2,-80,.1,PAP],[14,-92,-.12,'#cfe6ff'],...(c?[[8,-104-60*(1-lim((a-.24)/.14)),.05,'#ffd9e0']]:[])].forEach(([x,y,r,cc])=>carta(g,x,y+(d>.9?2*Math.sin(sec*30)*cae(a-.58,.1):0),r,1,cc));if(d>.95){globito(g,'cerrado',-34,-16,16)}return}
    // va tarde a la oficina: es el que corre
    caracol(g,sec,{e:mal?'x':a>.2?'u':'p',ojos:1.1});pega(g,-52,4,()=>{t_(g,'#8a5a34',4,()=>g.roundRect(-14,-18,28,19,4));l(g,INK,3,()=>{g.moveTo(-6,-18);g.quadraticCurveTo(0,-26,6,-18);g.moveTo(-14,-10);g.lineTo(14,-10)})});sudor(g,-70,-74,sec);if(!calm)l(g,PAP,3,()=>{for(let i=0;i<3;i++){const x=60+((sec*2+i*.33)%1)*26;g.moveTo(x,-46+i*17);g.lineTo(x+18,-46+i*17)}});if(a>.28&&!mal)globito(g,'¡voy tarde!',4,8,18)},
  lic(g,sec,s){const {a,u,acto,mal}=s;
    if(acto===1){// dormido de pie, o de cabeza. La carta le sirve de antifaz
      lic(g,sec,{e:mal?'o':'z'});if(a>.24)carta(g,0,18,.04,1.75);if(!mal)zzz(g,34,20,sec);return}
    if(acto===2){// trámite
      const k=a-.42;lic(g,sec,{e:mal?'x':k>0?'u':'d'});if(a>.22&&!mal){pega(g,0,66,()=>{const z=k<0?1:1-.12*cae(k,.05);g.scale(z,z);t_(g,PAP,4.4,()=>g.roundRect(-46,-26,92,52,4));if(k>=0)pega(g,0,0,()=>{t_(g,PAP,3.6,()=>g.roundRect(-38,-13,76,26,3));LZ.halo||(l(g,'#d8323f',3.6,()=>g.roundRect(-38,-13,76,26,3)),letra(g,'RECIBIDO',0,1,19,'#d8323f'))},1,-.16)});const y=k<0?66-70*(1-lim((a-.24)/.18)):66-46*lim(k/.2);if(k<.3)pega(g,46,y-14,()=>{t_(g,'#8a5a34',4,()=>g.roundRect(-7,-34,14,24,5));t_(g,'#26222e',4,()=>g.roundRect(-20,-12,40,13,3))})}return}
    // no baja el periódico ni para agarrar la carta
    const b=a>.7&&a<1.05?suave(Math.sin((a-.7)/.35*Math.PI)):0;lic(g,sec,{e:b>.1?'o':'d',mx:-.9});if(mal)return;pega(g,0,20+b*20,()=>{for(const q of[-1,1])t_(g,'#e6ead8',4.4,()=>{g.moveTo(0,-26);g.lineTo(q*46,-30);g.lineTo(q*46,26);g.lineTo(0,30);g.closePath()});if(!LZ.halo){letra(g,'EL ECO',-23,-15,14);letra(g,'nada nuevo',23,-15,7,INK,'center',1);l(g,'#8a90a0',2.4,()=>{for(let i=0;i<4;i++)for(const q of[-1,1]){g.moveTo(q*7,-3+i*7);g.lineTo(q*40,-5+i*7)}})}if(a>.22)pega(g,-49,-6,()=>carta(g,0,0,-.2,1.1));for(const q of[-1,1])t_(g,'#8f9bb0',3.6,()=>g.ellipse(q*46,8,6,8,0,0,7))},1,a>.22&&a<.4&&!calm?.06*Math.sin(a*40):0)},
  pez(g,sec,s){const {a,u,acto,mal}=s,y0=26;
    const onda=(x,k)=>l(g,'#c8f0ff',3.4,()=>{for(const q of[-1,1]){g.moveTo(x+q*16*k,-4);g.quadraticCurveTo(x+q*26*k,-34*k,x+q*38*k,-6)}});
    if(mal){pega(g,0,-10,()=>pez(g,sec,{boca:.3}));return}
    if(acto===1){// contesta sin leer
      const x=a-.62;pega(g,0,-16+(calm?0:Math.sin(sec*3)*3),()=>{const m=a>.22&&x<0?.5+.5*Math.sin(a*42):x>=0&&x<.18?1:a<0?.6:0;pez(g,sec,{boca:m})});if(a>.3&&x<0)globito(g,'glup',44,-74,15);if(x>=0&&x<.42){const k=x/.42,X=-84-OFF-10-(M.v*(a-0))*-1;// de regreso a su bolsa
        const tx=M.xb-s.x-84+20;carta(g,tx*k,-62+(M.yb-10-(M.yW+6)+62)*k-90*4*k*(1-k)*.6,k*9,1.15,'#cfe6ff')}return}
    if(acto===2){// nado sincronizado
      const k=a>.24?lim((a-.24)/.8):0;for(const i of[-1,0,1]){const h=k?74*Math.sin(Math.PI*lim(k*1.15-Math.abs(i)*.1)):8;pega(g,i*46,y0-h,()=>pez(g,sec,{boca:k?0:.7}),.62,i*.16*(k?1:0));if(k&&i===0)carta(g,0,y0-h-44,sec*9,1.1)}if(k>0&&k<.25||k>.85)for(const i of[-1,0,1])onda(i*46,.6);return}
    if(a<.2)pega(g,0,-6+(calm?0:Math.sin(sec*3)*3),()=>pez(g,sec,{boca:.75}))},
  brasa(g,sec,s){const {a,acto,mal}=s;repisa(g,M.yF-s.piso+30);
    if(mal||a<.22){brasa_(g,sec,{e:s.e,guantes:acto===1});return}
    if(acto===0){// la abre con mucho cariño
      const x=a-.34;brasa_(g,sec,{e:x<.12?'u':x<.5?'o':'u',manos:[[-15,-20],[15,-20]]});if(x<.45){carta(g,0,-26,0,1.7*(1-suave((x-.18)/.27)*.6),x>0?mezcla(PAP,'#3a2230',lim(x/.4)):PAP);if(x>0)for(const q of[-14,0,14])llamita(g,q*(1-x),-28,(.8+az(q,3)*.5)*Math.sin(Math.PI*lim(x/.5)),sec+q)}else{f(g,'#5a4650',()=>g.ellipse(0,-15,15,5,0,0,7));globito(g,'ya la leí',0,8,18)}return}
    // con guantes de Tía Manoplas. Los guantes también se queman
    const x=a-.66;brasa_(g,sec,{guantes:1,e:x<0?'o':'p',mx:0,manos:x<0?[[-22,-24],[22,-24]]:[[-40,-58+Math.sin(sec*30)*5],[40,-58-Math.sin(sec*30)*5]]});if(x<0)carta(g,0,-28,.04*Math.sin(sec*8),1.8);else{carta(g,-6,-6+0*x,.3,1.4);for(const q of[-40,40])llamita(g,q,-68,1,sec+q)}}
};
/* lo que va delante del buzón: el suéter que le tejen y el brinco de Estela, que saca la carta y se la traga */
function escFrente(g,q,s){
  if(q.esc[0]==='pez'&&q.esc[1]===0&&!s.mal&&s.a>.2){const [px,py]=PUESTO.pez(s),onda=(x,k)=>l(g,'#c8f0ff',3.4,()=>{for(const q of[-1,1]){g.moveTo(x+q*16*k,-4);g.quadraticCurveTo(x+q*26*k,-34*k,x+q*38*k,-6)}});g.save();g.translate(px,py-M.yb-94);const {a}=s,x=(a-.2)/.62;
    if(x<1){const X=20-176*x,Y=30-100*4*x*(1-x);pega(g,X,Y,()=>{pez(g,s.a*8,{boca:x<.3?1:0});if(x<.5)carta(g,0,-52,.3,1)},.92,-2.5*(x-.42))}
    if(x<.25)onda(20,1);if(x>.92&&x<1.4)onda(-156,1.2);if(x>1.1){const w=lim((x-1.1)/.9),R=9+8*w;if(w<.95&&!LZ.halo){g.globalAlpha=.9;E(g,'#cfeaff',-156,-10-70*w,R+5,R+5,3.4);carta(g,-156,-10-70*w,.2,.5);g.globalAlpha=1}}g.restore();return}
  if(q.esc[0]==='arana'&&q.esc[1]===1&&!s.mal&&s.a>.24){const k=lim((s.a-.24)/.4),n=Math.ceil(k*5);for(let i=0;i<n;i++)t_(g,[COR,MENTA,AMB,VIO,COR][i],3.4,()=>g.roundRect(-34,17-i*7.5-3,72,8.5,3));if(k>=1){for(const e of[-1,1])E(g,PAP,2+e*14,30,5,5,3);l(g,PAP,3,()=>{g.moveTo(-12,28);g.quadraticCurveTo(2,20,16,28)})}}}
/* ---------- finales ----------
   T: tiempos contados desde r.fin (los golpes caen donde dice CONTRATO.md). El escenario se para solo: la cámara frena y queda centrado en x=0, con el piso en M.yF.
   atras: escenografía, actor: dónde está Don Plinio y con qué cara, frente: lo que va delante de él, cam: [acercamiento, x, y] */
const tr=(T,a,b)=>suave((T-a)/(b-a)), gol=(T,a,d=.35)=>T<a?0:Math.exp(-(T-a)/d), pop=u=>{u=lim(u);return u<=0?0:calm?1:1+2.2*(u-1)**3+1.2*(u-1)**2}, mez=(a,b,u)=>a+(b-a)*u;
const piso=()=>M.yF-30, deps=sb=>piso()-(sb?45:76), amplio=()=>calm?1:lim(M.hw/235,1,1.24);// el piso del escenario y dónde queda el centro de Don Plinio parado
const tarima=(g,w)=>{const y=piso();t_(g,LU.r,5,()=>{g.moveTo(-w,M.yF+40);g.quadraticCurveTo(-w+6,y+2,-w+34,y);g.lineTo(w-34,y);g.quadraticCurveTo(w-6,y+2,w,M.yF+40)});l(g,LU.o,4.4,()=>{g.moveTo(-w,M.yF+40);g.quadraticCurveTo(-w+6,y+2,-w+34,y);g.lineTo(w-34,y);g.quadraticCurveTo(w-6,y+2,w,M.yF+40)})};
const rayitas=(g,x,y,R,n,k,c=PAP,a0=0,ab=6.283)=>{if(k>.03)l(g,c,5*k+.6,()=>{for(let i=0;i<n;i++){const a=a0+ab*i/n,r=R+(1-k)*26;g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.lineTo(x+Math.cos(a)*(r+13),y+Math.sin(a)*(r+13))}})};
const grito=(g,txt,x,y,z,c=PAP,k=1,r=0)=>{if(k<=.02)return;g.save();g.translate(lim(x,-M.hw+z*txt.length*.26,M.hw-z*txt.length*.26),y);g.rotate(r);g.scale(k,k);g.font=`400 ${z}px ${LETRA}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=9;g.strokeStyle=INK;g.strokeText(ancho(txt),0,0);g.fillStyle=c;g.fillText(ancho(txt),0,0);g.restore()};
const sale=(T,a,b)=>T<a||T>b?0:pop((T-a)/.35)*lim((b-T)/.25);// un letrerito que brota y se va
const bolsa=(g,x,y,k=1,r=0)=>pega(g,x,y,()=>{g.translate(3,-50);l(g,INK,11,()=>{g.moveTo(-32,14);g.quadraticCurveTo(0,-46,32,14)});l(g,'#a8332f',4.5,()=>{g.moveTo(-32,14);g.quadraticCurveTo(0,-46,32,14)});carta(g,-22,3,-.4,.95);carta(g,22,4,.36,.95,'#cfe6ff');t_(g,BOLSA,5,()=>{g.moveTo(-43,9);g.quadraticCurveTo(0,2,41,9);g.quadraticCurveTo(52,30,43,46);g.quadraticCurveTo(2,57,-44,46);g.quadraticCurveTo(-53,28,-43,9)});t_(g,'#f07a62',4.4,()=>{g.moveTo(-45,8);g.quadraticCurveTo(0,1,43,8);g.quadraticCurveTo(47,18,43,25);g.quadraticCurveTo(18,28,0,38);g.quadraticCurveTo(-20,28,-46,25);g.quadraticCurveTo(-49,16,-45,8)});t_(g,PAP,3.6,()=>g.roundRect(-10,25,19,14,3));l(g,INK,2.6,()=>{g.moveTo(-8,27);g.lineTo(-.5,33);g.lineTo(7,27)})},k,r);
const corazon=(g,x,y,k,c=COR)=>pega(g,x,y,()=>t_(g,c,3,()=>{g.moveTo(0,8);g.bezierCurveTo(-16,-4,-8,-15,0,-6);g.bezierCurveTo(8,-15,16,-4,0,8)}),k);
/* llega volando desde donde venía hasta (x, y), y se posa en a..b */
const llega=(T,a,b,x,y,p)=>{const u=tr(T,a,b);return {...p,x:mez(M.x0+(p.x||0),x,u),y:mez(M.yb+(p.y||0),y,u)-36*Math.sin(Math.PI*u),rot:calm?0:-.16*Math.sin(Math.PI*u)}};
const FINAL={
  /* ---- su propia casa ---- */
  ronda:{
    puerta:62,k:1.42,
    atras(g,T,sec){
      const {puerta:px,k}=this,y=piso(),ab=T<8.7?0:T<10?tr(T,8.7,8.95):T<11.8?0:pop((T-11.8)/.5),tie=calm?0:Math.sin(T*40)*(gol(T,2,.12)+gol(T,2.5,.12)+gol(T,6,.14)+gol(T,6.5,.14))*2.4+Math.sin(T*50)*gol(T,10,.3)*5,luzv=T>10.4||T>8.9&&T<10;
      brilla(g,LU.o,1,.75,()=>{
        // la fachada
        t_(g,'#5a3a5e',5.4,()=>{g.moveTo(-34,y+6);g.quadraticCurveTo(-40,y-150,-2,y-206);g.quadraticCurveTo(30,y-246,84,y-240);g.quadraticCurveTo(168,y-236,184,y-120);g.quadraticCurveTo(192,y-60,190,y+6);g.closePath()});
        l(g,'#40274a',3.6,()=>{for(const [x,q,w] of[[-14,-96,18],[-8,-160,20],[24,-214,22],[150,-196,18],[166,-52,16],[128,-226,14]]){g.moveTo(x,y+q);g.quadraticCurveTo(x+w/2,y+q+6,x+w,y+q-1)}});
        t_(g,'#b98552',4.4,()=>g.rect(118,y-268,22,38));tarima(g,215);
        pega(g,150,y-128,()=>ventana(g,COR,luzv,T>10.4&&T<11.8?2:0),.82)});
      if(luzv){g.globalAlpha=.16;E(g,VID,150,y-130,58,58,0);g.globalAlpha=1}
      pega(g,px+tie,y-2,()=>{g.scale(k,k);brilla(g,LU.o,1,.6,()=>{
          t_(g,'#7a5278',4.8,()=>{g.moveTo(-45,2);g.lineTo(-45,-50);g.arc(0,-50,45,Math.PI,0);g.lineTo(45,2);g.closePath()});l(g,'#553555',3,()=>{for(const a of[-2.6,-2.1,-1.05,-.55]){g.moveTo(Math.cos(a)*36,-50+Math.sin(a)*36);g.lineTo(Math.cos(a)*44,-50+Math.sin(a)*44)}});
          const hoja=()=>{g.moveTo(-32,2);g.lineTo(-32,-50);g.arc(0,-50,32,Math.PI,0);g.lineTo(32,2);g.closePath()};
          t_(g,ab>.02?'#ffcf6e':'#d9694f',4.4,hoja);
          if(ab>.02){g.save();g.beginPath();hoja();g.clip();f(g,'#e8a950',()=>g.rect(-34,-14,70,18));t_(g,'#b98552',3,()=>g.rect(12,-62,13,16));f(g,'#7ff5e0',()=>g.rect(14,-60,9,12));g.restore();l(g,INK,4.4,hoja)}});
        this.dentro?.(g,T,sec,ab);
        // la hoja de la puerta, que se abre hacia afuera a la izquierda
        const w=1-ab;brilla(g,LU.o,1,.3,()=>{g.save();g.translate(-32,0);g.scale(ab>.02?-.34*ab+Math.max(0,w)*.9:1,1);g.translate(32,0);if(ab<=.02||w<.8){t_(g,'#d9694f',4.4,()=>{g.moveTo(-32,2);g.lineTo(-32,-50);g.arc(0,-50,32,Math.PI,0);g.lineTo(32,2);g.closePath()});l(g,'#96402f',3,()=>{for(const x of[-13,11]){g.moveTo(x,-22);g.lineTo(x,0)}});vidrio(g,luzv,()=>g.arc(0,-52,14,0,7));l(g,INK,3,()=>{g.moveTo(-14,-52);g.lineTo(14,-52);g.moveTo(0,-66);g.lineTo(0,-38)});E(g,AMB,22,-26,4,4,3)}g.restore();
          t_(g,'#b98552',4,()=>g.roundRect(-38,-3,76,9,3))})});
      // la placa: primero puro polvo
      const lim_=tr(T,7.25,7.9),zp=1+.18*gol(T,8,.5);pega(g,px,y-166,()=>{g.scale(zp,zp);t_(g,'#e9c98a',4.6,()=>g.roundRect(-44,-24,88,48,6));letra(g,'8',0,-8,26);letra(g,'DON PLINIO',0,13,15);if(lim_<1){g.globalAlpha=1-lim_;t_(g,'#8d7f8f',4.6,()=>g.roundRect(-44,-24,88,48,6));l(g,'#a99bab',4,()=>{g.moveTo(-32,-10);g.quadraticCurveTo(-10,-18,30,-8);g.moveTo(-34,6);g.quadraticCurveTo(0,-4,34,10)});g.globalAlpha=1}});
      if(T>7.2&&T<8.3)for(let i=0;i<7;i++){const u=lim((T-7.2-i*.08)/.7);if(u>0&&u<1){g.globalAlpha=1-u;E(g,'#a99bab',px-40+i*14,y-170+u*u*46,4+u*5,4+u*4,0);g.globalAlpha=1}}
      // el farol
      const fx=px-72,fy=y-196;g.globalAlpha=.13;f(g,VID,()=>{g.moveTo(fx-8,fy+8);g.lineTo(fx-92,y);g.lineTo(fx+64,y);g.lineTo(fx+8,fy+8);g.closePath()});g.globalAlpha=.2;E(g,VID,fx,fy,46,46,0);g.globalAlpha=1;pega(g,fx,fy-64,()=>{g.rotate(calm?0:.03*Math.sin(sec*1.7)+.34*Math.sin(T*5)*gol(T,10,1.2));g.translate(0,64);brilla(g,LU.o,1,.4,()=>farol(g))});
      // quedó la bolsa afuera
      if(T>=9.05)pega(g,-70,y+2,()=>brilla(g,LU.a,1,.8,()=>bolsa(g,0,0,.88,calm?0:.2*Math.sin(T*9)*gol(T,9.05,.5))));
      // polvo del portazo
      if(T>10&&T<11.3)for(let i=0;i<8;i++){const u=lim((T-10)/1.2),e=i%2?1:-1;g.globalAlpha=.5*(1-u);E(g,'#d8b8c8',px+e*(50+u*(26+i*7)),y-6-(i>>1)*u*13,(6+i)*(.6+u),(5+i)*(.6+u),0);g.globalAlpha=1}
    },
    // en la puerta, ya de inquilino
    dentro(g,T,sec,ab){if(T<11.9)return;const fuera=T>12.72&&T<13.42;if(fuera)return;const k=ESC_/this.k*.92,ll=T>=14;g.save();g.beginPath();g.rect(-90,-140,180,141);g.clip();g.translate(2,-30);const u=pop((T-(T<13?11.9:13.42))/.4),b=calm?0:Math.sin(T*Math.PI)*1.5;g.scale(k*(2-u),k*u);brilla(g,'#6f3fa0',1,0,()=>plinio(g,sec,{parado:1,sinbolsa:1,dormir:1,ojo:T<12.7?'d':ll?(T>14.9?'u':'o'):'o',my:ll?.6:0,mx:T<12.7?-.4:ll?.3:-1,oreja:ll?0:.5,boca:T>12&&T<12.35?.5:0,lagrima:T>14.3,infla:ll?.3+.2*Math.sin(Math.max(0,T-14.3)*6)*gol(T,14.3,.9):0,md:ll?[20,32]:undefined,mi:ll?[-14,34]:T>13.42?[-64,2]:undefined,bolsa:0}));if(ll)carta(g,4,34-2*b,-.08,2);g.restore()},
    actor(T,p,sec){
      const {puerta:px}=this,X=-52,Y=deps();if(T<1.7)return llega(T,-.6,1.7,X,Y,{...p,ojo:T>1.2?'o':'d'});
      if(T>9.12&&(T<12.72||T>13.42))return null;
      const q={...p,x:X,y:Y+5*gol(T,1.7,.18),rot:0,sx:1+.14*gol(T,1.7,.16),sy:1-.16*gol(T,1.7,.16),parado:1,ojo:'d',my:0,mx:1,bolsa:calm?0:.12*Math.sin(T*9)*gol(T,1.7,.5),vuela:null,golpe:0};
      if(T>12.72){// el de afuera, otra vez cartero
        const u=pop((T-12.72)/.3);return {...q,sinbolsa:1,y:deps(1),x:mez(px-20,X,u),sx:calm?1:1+.5*(1-lim((T-12.72)/.2)),md:[62,-14],ojo:'d'}}
      const toc=[2,2.5,6,6.5].reduce((m,t)=>Math.max(m,T<t?lim((T-t+.3)/.22)*.6:gol(T,t,.16)),0),toca=(T>1.7&&T<2.9)||(T>5.7&&T<6.95);
      if(toca){const pega_=[2,2.5,6,6.5].some(t=>T>=t&&T<t+.14);q.md=pega_?[74,-14]:[52,-26];q.x+=pega_?9:3;q.ojo=pega_?'p':'d';q.sx*=pega_?1.05:1}
      if(T>=2.9&&T<5.7){q.mx=T>3.9&&T<4.9?0:1;q.my=T>4.9?-.8:0;q.pie=T>3?gol((T%1),0,.12):0;q.rot=0}
      if(T>=6.95&&T<7.25)q.rot=calm?0:.1;
      if(T>=7.2&&T<8){q.md=[66+16*Math.sin((T-7.2)*18),-92];q.my=-1;q.ojo='o'}
      if(T>=8){q.ojo='o';q.my=-1;q.oreja=1.2;q.sy*=1+.1*gol(T,8,.25);q.susto=gol(T,8,.5)}
      if(T>=8.6){const u=tr(T,8.6,8.85),v=lim((T-8.85)/.27);q.ojo='p';q.my=0;q.x+=-13*u*(1-v)+(px-X+4)*v*v;q.sx=calm?1:1-.12*u+.55*v*(1-v)*2;q.sy=calm?1:1+.06*u-.3*v;q.x>px-30&&(q.sx*=1-v*.5)}
      return q},
    frente(g,T,sec){const y=piso(),px=this.puerta;for(const [t,x,d,z,r] of[[2,-14,-62,28,-.14],[2.5,26,-104,30,.1],[6,-12,-60,34,-.16],[6.5,26,-104,42,.12]])grito(g,'¡toc!',px+x,y+d,z,AMB,sale(T,t,t+.75),r);
      if(T>8&&T<8.62)grito(g,'¡…!',-52,y-186,38,PAP,sale(T,8,8.7));if(T>10&&T<10.9){rayitas(g,px,y-80,74,12,1-(T-10)/.9);grito(g,'¡PUM!',px-4,y-94,46,AMB,sale(T,10,10.95),-.08)}
      if(T>12&&T<12.75)pega(g,px-74,y-120,()=>globito(g,'¿Sí?',0,0,24),sale(T,12,12.8));
      if(T>=12.8&&T<14){const u=T<13.35?0:lim((T-13.35)/.6);pega(g,mez(4,20,u)+(T<13.35?0:0),y-76+8*Math.sin(u*Math.PI)*-1,()=>brilla(g,PAP,1,.4,()=>carta(g,0,0,calm?-.1:-.1+.12*Math.sin(T*9),1.5)));if(T<13.42)globito(g,'¡Carta!',-50,y-168,20)}
      if(T>13.36&&T<13.62&&!calm)l(g,PAP,4,()=>{for(let i=0;i<5;i++){g.moveTo(-70+i*8,y-118+i*19);g.lineTo(-14+i*6,y-118+i*19)}});
      if(T>14.2&&!LZ.halo)for(let i=0;i<4;i++){const u=lim((T-14.2-i*.35)/1.6);if(u>0&&u<1)corazon(g,px-34+i*24+Math.sin(u*6+i)*7,y-118-u*70,(.8+.3*(i%2))*Math.min(1,(1-u)*3))}},
    cam(T){const b=mez(1,amplio(),tr(T,1,2.6)),z=T<9?mez(b,1.42,tr(T,7.6,8.05)):mez(1.42,b,tr(T,9,9.4)),u=tr(T,13.9,15.4);return [mez(z,1.62,u),mez(this.puerta-34,this.puerta-6,u),mez(piso()-120,piso()-46,u)]}
  },
  /* ---- la ropa tendida ---- */
  mojado:{
    X:[-152,-108,-64,-20],yo:52,
    cuerda(){return M.yb-66},
    atras(g,T,sec){
      const Y=this.cuerda(),W=192,peso=T<14?1:0,s=calm?0:Math.sin(T*3.2)*2*(1+3*gol(T,8.5,.8)),sac=calm?0:Math.sin(T*60)*6*gol(T,12,.35),yc=x=>Y+(26+s+sac+10*tr(T,7.8,8.2)*(T<13.75?1:0))*(1-(x/W)**2);this.yc=yc;
      brilla(g,LU.o,1,.85,()=>{for(const e of[-1,1]){const x=e*(W+10);t_(g,PIE.mojado[0],5.4,()=>{g.moveTo(x-44,M.yW+60);g.quadraticCurveTo(x-22,Y+90,x-13,Y-6);g.quadraticCurveTo(x,Y-24,x+13,Y-6);g.quadraticCurveTo(x+22,Y+90,x+44,M.yW+60)});pega(g,x,Y+34,()=>caraPiedra(g,T>12&&T<13?'!':'z',sec,PIE.mojado[1]),.72)}});
      l(g,INK,8,()=>{g.moveTo(-W,Y);for(let x=-W;x<=W;x+=16)g.lineTo(x,yc(x));g.lineTo(W,Y)});l(g,'#e8dcc0',3.6,()=>{g.moveTo(-W,Y);for(let x=-W;x<=W;x+=16)g.lineTo(x,yc(x));g.lineTo(W,Y)});
      this.X.forEach((x,i)=>{const t0=2+i,tf=13+i*.25;if(T<t0-.02)return;const a=T-tf,cae_=a>0?a:0,y=yc(x)+cae_*cae_*150*(M.yW-Y)/184,w=calm?0:Math.sin(T*2.6+i)*.09+.5*Math.sin((T-t0)*13)*gol(T,t0,.35)+(a>0?Math.sin(a*11+i)*.7:0);
        if(y<M.yW-4){pega(g,x,y,()=>{pega(g,0,19,()=>carta(g,0,0,0,1.3,i%2?'#cfe6ff':PAP));if(a<=0)for(let q=0;q<2;q++){const u=calm?.5:(T*.8+q*.5+i*.3)%1;f(g,'#9fdcff',()=>g.ellipse(-8+q*16,34+u*46,2.4,4.4,0,0,7))}},1,w);if(a<=0)pinza(g,x,yc(x),i)}
        else{const u=T-tf;pega(g,x-6,M.yW-3+(calm?0:2*Math.sin(T*3+i)),()=>carta(g,0,0,.12*Math.sin(T*2+i),1.2,i%2?'#cfe6ff':PAP));rayitas(g,x,M.yW-4,14,5,lim(1-(T-tf-1)/.4),'#c8f0ff',-2.7,2.8)}
        if(a>0&&a<.9)pinza(g,x+a*30*(i%2?1:-1),yc(x)-60*a+130*a*a,i,a*9);
        if(T>=t0&&T<t0+.4)rayitas(g,x,yc(x)-6,14,7,1-(T-t0)/.4,PAP)});
      // la bolsa también está escurriendo
      if(T>6.6&&T<14){const x=134,a=T-13.62;pega(g,x,yc(x)+30+(a>0?a*a*560:0),()=>brilla(g,LU.a,1,.7,()=>bolsa(g,0,46,.72)),1,calm?0:Math.sin(T*2.2)*.06);if(a<=0)pinza(g,x,yc(x),4)}
    },
    actor(T,p,sec){
      const Y=this.cuerda(),yc=this.yc||(()=>Y),{X,yo}=this;let q={...p,moja:1,vuela:null,golpe:0};
      if(T<7.4){// va prendiendo cartas, una por tiempo
        const px=i=>X[i]+58,at=T<2?tr(T,-.6,1.7):1,i=Math.max(0,Math.min(3,Math.floor(T-2))),u=T<2?0:suave((T-2-i-.45)/.5),x0=px(i),x1=i<3?px(i+1):114,x=T<2?mez(M.x0+p.x,px(0),at):mez(x0,x1,u),k=[2,3,4,5].reduce((m,t)=>Math.max(m,gol(T,t,.12)),0);
        q.x=x-7*k;q.y=T<2?mez(M.yb+p.y,Y+42,at):Y+42+(calm?0:3*Math.sin(T*6.28));q.rot=0;q.mi=T>1.4&&T<5.6?[-52+4*k,-30-6*k]:undefined;q.ojo=k>.4?'p':'d';q.mx=-1;if(T>5.6){q.mx=T>6.6?1:0;q.ojo='d'}if(T>6.4&&T<7.1)q.mi=undefined;return q}
      if(T<8){const u=tr(T,7.4,8);q.x=mez(114,yo,u);q.y=mez(Y+42,Y+88,u)-50*Math.sin(Math.PI*u);q.rot=calm?(u>.5?Math.PI:0):Math.PI*u;q.sinbolsa=1;q.ojo='p';return q}
      // colgado, como debe ser
      const c=T-13.82,sw=calm?0:.09*Math.sin((T-8)*3)*(.35+gol(T,8,1.2)),inh=T<11?0:T<12?suave((T-11)/.85):0,ach=gol(T,12,.22);if(T>14.02)return null;
      q={...q,parado:1,sinbolsa:1,moja:T<14,x:yo,y:yc(yo)+44+(c>0?c*c*2600:0)+12*ach,rot:Math.PI+sw,ojo:T<9?'u':T<10?'z':T<10.5?'o':T<11?'d':T<12?(inh>.5?'p':'o'):T<12.4?'p':T<13.4?'d':'o',mx:T>12.6?0:1,my:0,boca:T>=12&&T<12.5?1:inh*.5,infla:1.7*inh+.3*ach,sx:1+.14*inh+.12*ach,sy:1+.05*inh-.1*ach,oreja:T>10?.7*gol(T,10,.3)+inh*.5:0,gor:T<12};q.capa=1;return q},
    frente(g,T,sec){const yc=this.yc,{yo}=this;if(!yc)return;
      if(T>=8&&T<13.8)for(const e of[-12,10])pinza(g,yo+e,yc(yo),e>0?1:2);if(T>=8&&T<8.4)rayitas(g,yo,yc(yo),20,9,1-(T-8)/.4,PAP);
      const nx=yo-9,ny=yc(yo)+40;if(T>9.3&&T<10){const u=lim((T-9.3)/.7);brilla(g,'#8fd8ff',1,.9,()=>{const y=mez(M.yT+30,ny,u*u);t_(g,'#bfeaff',3.6,()=>{g.moveTo(nx,y-17);g.quadraticCurveTo(nx+10,y-3,nx+8,y+3);g.arc(nx,y+2,8,.2,Math.PI-.2);g.quadraticCurveTo(nx-10,y-3,nx,y-17)})})}
      if(T>=10&&T<10.5)rayitas(g,nx,ny,13,8,1-(T-10)/.5,'#bfeaff');if(T>=10&&T<10.8)grito(g,'plop',nx-74,ny+2,24,'#bfeaff',sale(T,10,10.8));
      if(T>11&&T<12)l(g,'#c8f0ff',3.4,()=>{for(let i=0;i<5;i++){const u=(T*2+i*.2)%1,a=2.1+i*.5;g.moveTo(nx+Math.cos(a)*(80-52*u),ny+30+Math.sin(a)*(80-52*u));g.lineTo(nx+Math.cos(a)*(64-52*u),ny+30+Math.sin(a)*(64-52*u))}});
      if(T>=12&&T<13){rayitas(g,yo,ny+16,56,14,1-(T-12)/.7,'#c8f0ff');grito(g,'¡ACHÚ!',yo-104,ny+44,50,AMB,sale(T,12,12.95),-.12)}
      if(T>=12){const u=T-12,x=yo+u*70,y=yc(yo)+108-250*u+230*u*u;if(y<M.yW-6)pega(g,x,y,()=>gorra(g),.95,calm?0:u*5)}
      if(T>=13.95){const a=T-14,u=lim(a/1.1);// chapuzón
        if(u<1){const H=190*Math.sin(Math.PI*Math.min(1,u*1.1))**.7;t_(g,'#9fdcff',4.6,()=>{g.moveTo(yo-72-26*u,M.yW+12);g.quadraticCurveTo(yo-50,M.yW-H*.5,yo-34,M.yW-H*.82);g.quadraticCurveTo(yo-18,M.yW-H*.4,yo,M.yW-H);g.quadraticCurveTo(yo+16,M.yW-H*.4,yo+36,M.yW-H*.75);g.quadraticCurveTo(yo+50,M.yW-H*.5,yo+72+26*u,M.yW+12);g.closePath()});f(g,'#d8f6ff',()=>{for(let i=0;i<12;i++){const A=-2.6+i*.19,v=190+az(i,310)*150,x=yo+Math.cos(A)*v*a*.7,y=M.yW+Math.sin(A)*v*a*1.1+210*a*a;if(y<M.yW){g.moveTo(x+6,y);g.arc(x,y,3+az(i,311)*4,0,7)}}})}
        if(a>.75){// quedan sus ojos… y a alguien le quedó bien la gorra
          const e=pop((a-.75)/.35),b=calm?0:2*Math.sin(T*3);pega(g,yo+100,M.yW+24-44*pop((a-1)/.4)+b,()=>{if(a>1)brilla(g,'#bfeaff',1,.7,()=>{pez(g,sec,{boca:.2});pega(g,-2,-48,()=>gorra(g),.95)})},.82);
          pega(g,yo,M.yW+30-34*e+b,()=>{g.beginPath();g.rect(-90,-110,180,112-(30-34*e)-b);g.clip();brilla(g,LU.a,1,.9,()=>plinio(g,sec,{gor:false,sinbolsa:1,ojo:'d',mx:a>1.35?1:0,moja:1,parado:1}))},.88)}}
      agua(g,-M.hw-20-M.xf,M.hw+20-M.xf,sec);},
    cam(T){const b=mez(1,amplio(),tr(T,.9,2.4));return [mez(b,b+.24,tr(T,10.4,11.9)*(1-tr(T,13,13.5))),this.yo*tr(T,8,11)*(1-tr(T,13,13.6)),M.yb+70]}
  },
  /* ---- el semáforo ---- */
  pico:{
    atras(g,T,sec){
      const y=piso(),v=T<8?0:T<13?2:0,x0=104;brilla(g,LU.o,1,.7,()=>tarima(g,M.hw*2+300));
      g.save();g.globalAlpha=.9;f(g,'#dfe9d8',()=>{for(let i=0;i<5;i++){const x=6+i*26;g.moveTo(x,y+7);g.lineTo(x+15,y+7);g.lineTo(x+7,y+30);g.lineTo(x-10,y+30);g.closePath()}});g.restore();
      const kk=1.05+.1*(gol(T,0,.3)+gol(T,8,.25)+gol(T,13,.25));g.globalAlpha=.1;E(g,v?'#8bf06a':'#ff5b5b',x0,y-206+(v?42:-42),130,130,0);g.globalAlpha=1;
      pega(g,x0,y-206,()=>brilla(g,LU.o,1,.7,()=>semaforo(g,sec,v,1,{e:T>=13?'u':T>=8?'u':'d',bosteza:T>12.5&&T<12.95,mx:-.8})),kk,calm?0:.05*Math.sin(T*5)*gol(T,0,1.5));
      // nadie. Ni un alma
      if(T>3.4&&T<8.2){const u=(T-3.4)/4.6,x=M.hw+40-u*(M.hw*2+110),b=calm?0:Math.abs(Math.sin(T*3.1))*26;pega(g,x,y-15-b,()=>brilla(g,'#93a69c',.8,.4,()=>{l(g,INK,8,()=>{for(let a=0;a<17;a+=.5){const R=6+9*Math.abs(Math.sin(a*1.7));a?g.lineTo(Math.cos(a)*R,Math.sin(a)*R):g.moveTo(Math.cos(a)*R,Math.sin(a)*R)}});l(g,'#b3a58a',3,()=>{for(let a=0;a<17;a+=.5){const R=6+9*Math.abs(Math.sin(a*1.7));a?g.lineTo(Math.cos(a)*R,Math.sin(a)*R):g.moveTo(Math.cos(a)*R,Math.sin(a)*R)}})}),1.1,-T*4)}
      for(const [t,x,d] of[[2.9,-150,-150],[4.9,24,-128],[6.6,-140,-120]])grito(g,'cri, cri',lim(x,-M.hw+60,M.hw-60),y+d,18,'#93a69c',sale(T,t,t+1.1));
    },
    actor(T,p,sec){
      const X=-58,Y=deps(),z=[2,3,4,5,6,7].reduce((m,t)=>Math.max(m,T<t?lim((T-t+.42)/.3)*(T>t-.42?1:0):gol(T,t,.09)*-0),0);let q={...p,vuela:null,golpe:0,mx:1,my:0};
      if(T<1.5){const u=T<0?0:1-Math.exp(-T*3.2),k=T<0?0:gol(T,0,.55);q.x=T<0?p.x+M.x0:mez(M.x0,X,u)+34*k*Math.min(1,T*6);q.y=mez(M.yb+p.y,Y,tr(T,-.5,.7));q.rot=calm?0:-.5*k*Math.min(1,T*9+.2);q.ala=.9;q.ojo=T<.9?'p':'o';q.bolsa=calm?0:.6*k;q.boca=.5*k;q.frena=k;q.parado=T>.8;q.sx=1-.1*k;return q}
      q={...q,x:X,y:Y,rot:0,parado:1,ojo:'d',bolsa:calm?0:.1*Math.sin(T*8)*gol(T,1.5,.6),pie:T<7.6?z:0,ala:0};
      if(T<8){q.mx=T>=3.8&&T<4.8?-1:T>=5.8&&T<6.8?1:T>=6.8?0:.6;q.my=T<3.8||(T>=4.8&&T<5.8)?-.8:0;q.volt=T>=3.8&&T<4.8?-1:1;if(T>4&&T<4.4||T>6&&T<6.4)q.ojo='o'}
      else if(T<9){q.ojo=T<8.5?'o':'u';q.my=-.6;q.x+=8*tr(T,8.4,8.95);q.sy=1-.07*tr(T,8.4,8.9)}
      else if(T<11.7){q.ojo=T<9.5?'o':'d';q.x+=-10*gol(T,9,.3);q.oreja=gol(T,9,.4);q.sy=1+.08*gol(T,9,.2);q.mx=T<9.9?1:T<10.9?.2:-1;q.my=.8}
      else if(T<13){const a=tr(T,11.7,12),b=lim(T-12);q.x+=-10*a+(88)*suave(b);q.ojo=T<12?'p':'u';q.rot=calm?0:-.08*a*(T<12?1:0)+.2*Math.sin(Math.PI*b);q.sx=1+.12*b*(1-b)*4;q.y-=calm?0:Math.abs(Math.sin(b*9.4))*11;q.pie=Math.abs(Math.sin(b*9.4))}
      else{const k=gol(T,13,.25),s=T<14?0:T<14.9?suave((T-14)/.5):1;q.x=X+78+12*k*Math.min(1,(T-13)*9);q.rot=calm?0:-.3*k;q.ojo=T<13.7?'o':'d';q.my=T<13.8?-.7:.2;q.mx=T<14.4?1:0;q.sy=1-.13*s+.06*lim((T-13.7)/.3)*(1-s);q.sx=1+.09*s;q.oreja=k;q.sopla=0;q.visera=T>15?pop((T-15)/.22)*.8:0;q.boca=T>14&&T<14.7?.25:0}
      return q},
    frente(g,T,sec){const y=piso(),P=-58;
      if(T>=0&&T<1.6){const k=gol(T,0,.6);grito(g,'¡ÑIIIC!',lim(-20,-M.hw+90,0),y-238,44,AMB,sale(T,0,1.5),-.06);if(!calm){l(g,PAP,4,()=>{for(let i=0;i<4;i++){g.moveTo(P-60-i*22,y-3+i*3);g.lineTo(P-130*k-60-i*22,y-3+i*3)}});for(let i=0;i<6;i++){g.globalAlpha=.5*k;E(g,'#c8d8c0',P+20-i*17-40*T,y-8-i*4*T,7+i*1.5,6+i,0);g.globalAlpha=1}}}
      if(T<7.4)for(const t of[2,3,4,5,6,7])if(T>=t&&T<t+.35)rayitas(g,P+14,y+2,8,5,1-(T-t)/.35,PAP,-2.9,3.1);
      // Raudo tiene prioridad
      if(T>8.1&&T<13.4){const x=T<9?mez(M.hw+90,62,tr(T,8.1,9)):T<9.6?62:62-(T-9.6)*mez(70,96,.5),X=T<9.6?x:mez(62,-M.hw-110,lim((T-9.6)/3.8));pega(g,X,y+22,()=>{brilla(g,LU.o,1,.8,()=>caracol(g,sec*(T>9.6?3:1),{ojos:1+.35*gol(T,9,.3),e:T<9.5?'p':'d'}));brilla(g,LU.o,1,.4,()=>{tubo(g,AMB,6,()=>{g.moveTo(-30,-22);g.lineTo(-58,-30)});t_(g,AMB,4,()=>{g.moveTo(-56,-36);g.lineTo(-80,-46);g.lineTo(-78,-16);g.lineTo(-56,-25);g.closePath()});const k=1-.3*gol(T,9,.15);E(g,'#e2574c',-24,-22,9*k,9,4)})},1.02);if(T>=9&&T<9.9){rayitas(g,X-92,y-8,12,6,1-(T-9)/.6,AMB,2.2,1.9);grito(g,'¡PIIIP!',lim(X+10,-M.hw+80,M.hw),y-128,40,AMB,sale(T,9,9.9),.08)}}
      if(T>=13&&T<13.6)grito(g,'¡ñic!',P+78,y-196,28,AMB,sale(T,13,13.7),-.06);
      if(T>=14&&T<15.4){const u=(T-14)/1.4,x=P+78+58+u*46;g.globalAlpha=1-u;for(let i=0;i<3;i++)E(g,'#dfe9d8',x+i*13,y-72-i*6-u*18,8+u*8-i*1.5,6+u*7-i,3);g.globalAlpha=1}},
    cam(T){const b=mez(1,amplio(),tr(T,.9,2.2));return [b+(T<8?.12*tr(T,2.4,7.4):.12*(1-tr(T,8,8.5)))+.24*tr(T,13.5,15),mez(14,24,tr(T,13,14)),piso()-126]}
  },
  /* ---- la carta que echaba humo ---- */
  urgente:{
    oscuro(T){return T<0?0:T<12?(T<.35?0:tr(T,.35,1)):0},
    atras(g,T,sec){
      if(T<12)return;const y=piso(),W=Math.min(M.hw-8,360),S=W/200,yT=M.yT,L=T-12,bc=x=>calm?0:Math.abs(Math.sin(T*Math.PI+x))*(L>1.9||L<1?1:.25);
      const GbatU=(i,x,Y,fn,k=1,ar=0)=>{const u=pop((L-i*.045)/.42);if(u<=0)return;pega(g,x*S,Y+(ar?-1:1)*(1-u)*150-(ar?0:7*bc(i)),()=>{if(ar)g.rotate(calm?0:.05*Math.sin(T*3.1+i));brilla(g,AMB,1,.45,fn)},k)};
      // el salón: es la misma cueva, pero con papel picado de sobres
      f(g,'#4a1d5c',()=>g.rect(-M.hw-60,-M.te-400,M.hw*2+120,M.te+900));f(g,'#5a2670',()=>{for(let x=-M.hw-60,i=0;x<M.hw+60;x+=64,i++)if(i%2)g.rect(x,-M.te-400,64,M.te+800)});
      g.globalAlpha=.16;f(g,'#ffe9a8',()=>{g.moveTo(-36,yT-80);g.lineTo(-W*1.05,y);g.lineTo(W*1.05,y);g.lineTo(36,yT-80);g.closePath()});g.globalAlpha=1;
      // la Luna se asoma por el tragaluz
      GbatU(3,0,yT+34,()=>pega(g,0,0,()=>{luna(g,sec,{ojo:'u',antifaz:1});pega(g,0,-122,()=>gorrito(g,'#4f86ff',PAP,1.6))},.52),1,1);
      for(const [Y,a] of[[yT+22,1],[yT+70,-1]]){l(g,INK,5,()=>{g.moveTo(-M.hw-20,Y-20*a);g.quadraticCurveTo(0,Y+64,M.hw+20,Y-20*-a)});const n=Math.round(M.hw/24);for(let i=0;i<n;i++){const u=(i+.5)/n,x=mez(-M.hw-20,M.hw+20,u),yy=(1-u)**2*(Y-20*a)+2*u*(1-u)*(Y+64)+u*u*(Y+20*a);t_(g,[COR,AMB,MENTA,PAP,'#ff9a5a'][i%5],3,()=>{g.moveTo(x-10,yy-1);g.lineTo(x+10,yy-1);g.lineTo(x,yy+19);g.closePath()})}}
      t_(g,'#2c1038',5,()=>g.rect(-M.hw-60,y,M.hw*2+120,400));l(g,AMB,3.4,()=>{g.moveTo(-M.hw-60,y+13);g.lineTo(M.hw+60,y+13)});
      const baila=L>1.9?.35*bc(0):0,e=L<1.2||L>2?'u':'o';
      GbatU(4,-104,yT+172,()=>arana(g,sec,{e,gorro:1,j:baila}),.9,1);GbatU(5,112,yT+92,()=>{l(g,INK,9,()=>{g.moveTo(-64,-40);g.lineTo(62,-40)});l(g,'#a3793f',4.5,()=>{g.moveTo(-64,-40);g.lineTo(62,-40)});gusanos(g,sec,{gorro:1,es:[e,e,e,e],pr:[0,1,2,3].map(i=>calm?1.2:.8+.7*bc(i*.8)),j:baila})},.92,1);
      GbatU(1,-163,y,()=>topo(g,sec,{e,gorro:1,j:baila}),.92);GbatU(2,164,y,()=>brasa_(g,sec,{e,gorro:1,j:baila,guantes:1,manos:[[-38,-62],[38,-62]]}),.92);
      GbatU(6,-54,yT+116,()=>lic(g,sec,{e,gorro:1}),.72,1);GbatU(7,58,yT+66,()=>{piedra(g,-140,64,1,'u',sec,3,'luna',.8);pega(g,0,58,()=>{g.scale(1,-1);gorrito(g,MENTA,COR,.9)})},.72,1);
      GbatU(8,102,y+16,()=>{// Estela vino con todo y casa
        t_(g,'#8fd8ff',4.6,()=>{g.arc(0,-34,36,-.9,Math.PI+.9);g.closePath()});pega(g,0,-48-6*bc(2),()=>pez(g,sec,{boca:.6,gorro:1}),.6);LZ.halo||(g.globalAlpha=.4,t_(g,'#5fb8ea',0.1,()=>{g.arc(0,-34,34,-.1,Math.PI+.1);g.closePath()}),g.globalAlpha=1);l(g,INK,4.6,()=>g.arc(0,-34,36,-.9,Math.PI+.9))},.92);
      GbatU(9,-96,y+20,()=>caracol(g,sec,{e:'d',gorro:1,ojos:1.1}),.8);
    },
    actor(T,p,sec){
      const X=0,Y=M.yb+20,F=deps(1)-3;if(T<0)return {...p,x:p.x+M.x0,y:p.y+M.yb};
      if(T<12){const u=tr(T,0,1.2),k=gol(T,0,.4);let q={...p,vuela:null,golpe:0,x:mez(M.x0,X,u)+(calm?0:24*k*Math.sin(T*30)),y:mez(M.yb,Y,u)+(calm?0:4*Math.sin(T*3.14)),rot:calm?0:6.283*(1-tr(T,0,1.1)),ojo:T<1.4?'x':'o',mx:0,my:0,ala:calm?0:Math.cos(T*6.28)*.6};
        if(T>2.2&&T<8){q.my=.9;q.mx=.4;q.ojo=T>4?'o':'d';q.mi=[-28,34];q.md=[34,34]}if(T>=6&&T<8)q.my=.6;if(T>=8&&T<10){q.my=0;q.mx=0;q.ojo='o';q.oreja=.8;q.mi=[-28,36];q.md=[34,36]}if(T>=10){q.ojo=T<11?'z':'d';q.mx=T<11.4?-1:1;q.my=-.6;q.silba=T>10.7}return q}
      const L=T-12,fz=pop((L-2)/.3),hop=calm?0:Math.abs(Math.sin(T*Math.PI))*13;let q={...p,vuela:null,golpe:0,x:X,y:F,rot:0,parado:1,mx:0,my:0,ojo:'d',ala:0,fiesta:0,sinbolsa:1};
      if(L<.5)q.y-=calm?0:26*Math.sin(Math.PI*lim(L/.5));if(L<2)q.ojo=L<.7?'o':'d';
      else if(L<4){q.mi=[-58,-40-14*fz];q.md=[60,-40-14*fz];q.boca=L<3.4?.9:0;q.ojo='d';q.mx=L>3?1:0;q.rot=calm?0:.05*Math.sin(L*20)*gol(L,2,.4)}
      else{q.y-=hop;q.ojo='u';q.fiesta=1;q.rot=calm?0:.1*Math.sin(T*Math.PI);q.mi=[-52,-30-hop];q.md=[54,-30-hop];q.boca=.5}
      return q},
    frente(g,T,sec){
      const X=0,Y=M.yb+20,hw=M.hw;
      if(T<12){const hoja=T<3.9?0:T<6?tr(T,3.9,4.7):T<8?1:T<10?1:1-tr(T,10,10.7),gr=calm?(T>5.7&&T<8?1:0):tr(T,5.6,6)*(1-tr(T,7.8,8.2));
        // la esquinita que echa humo es la única luz
        const r=T<4?70+8*Math.sin(sec*9):150+10*Math.sin(sec*8);if(T>1){const cx=X+4,cy=Y+40,GbatU=g.createRadialGradient(cx,cy,4,cx,cy,r);GbatU.addColorStop(0,`rgba(255,140,60,${.4*Math.min(1,T-1)*(hoja>.05||T<4?1:.6)})`);GbatU.addColorStop(1,'rgba(255,120,40,0)');g.fillStyle=GbatU;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()}
        if(T>1.6){const h=hoja,cx=X+2,cy=Y+mez(42,48,h);if(h<.98||gr<.02){if(h>.02)pega(g,cx,cy-18*h,()=>{t_(g,'#ffe9cf',4,()=>g.rect(-34,-24*h,68,58*h));if(T>8)l(g,'#d8b89a',3,()=>{for(let i=0;i<3;i++){g.moveTo(-22,-8+i*13);g.lineTo(22-i*7,-8+i*13)}})});if(h<.6)carta(g,cx,cy,-.06,2)}
          if(h>=.02&&gr<.02){}const qx=cx+27,qy=cy+(h>.5?12:12);arde(1,()=>{E(g,'#ff6a26',qx,qy,5+Math.sin(sec*11),5,0);E(g,'#ffd05a',qx,qy,2.6,2.6,0)});if(!calm)for(let i=0;i<4;i++){const u=(sec*.6+i/4)%1;g.globalAlpha=.34*(1-u);E(g,'#c8a8a0',qx+Math.sin(u*6+i)*8,qy-8-u*70,4+u*9,4+u*8,0);g.globalAlpha=1}}
        if(gr>0){// la carta, para que la leamos todos
          const k=Math.min(1,(hw*2-24)/330)*mez(.3,1,gr);pega(g,0,Y-26,()=>{g.globalAlpha=lim(gr*2);t_(g,'#fff1dc',5,()=>{g.moveTo(-160,-104);g.lineTo(160,-104);g.lineTo(160,70);g.quadraticCurveTo(146,74,140,86);g.quadraticCurveTo(126,88,120,104);g.lineTo(-160,104);g.closePath()});arde(1,()=>l(g,'#ff7a2e',6,()=>{g.moveTo(160,70);g.quadraticCurveTo(146,74,140,86);g.quadraticCurveTo(126,88,120,104)}));letra(g,'FIESTA SORPRESA',0,-62,41,'#c93345');letra(g,'PARA DON PLINIO',0,-16,35);l(g,INK,3,()=>{g.moveTo(-120,12);g.lineTo(120,12)});letra(g,'Que no se entere.',0,44,24,INK,'center',1);g.globalAlpha=1},k,calm?0:-.03*(1-gr)+.012*Math.sin(sec*2))}
        if(T>=0&&T<.6){const k=1-T/.6,xc=M.x0-M.xb;g.globalAlpha=k*(calm?.4:.95);f(g,'#fff0c8',()=>g.rect(xc-hw-60,-M.te-300,hw*2+120,M.te+900));g.globalAlpha=1;grito(g,'¡BUM!',xc,M.yb,90*(1+.3*(1-k)),'#ff7a2e',1,-.05)}
        if(T>10.8&&!calm)for(let i=0;i<2;i++){const u=((T-10.8)*1.1+i*.5)%1;g.globalAlpha=1-u;pega(g,X+62+u*26,Y-20-u*40,()=>l(g,PAP,4,()=>{g.moveTo(0,0);g.lineTo(0,-20);g.lineTo(9,-16);g.moveTo(0,1);g.ellipse(-4,1,4,3,0,0,7)}));g.globalAlpha=1}
        return}
      const L=T-12,yT=M.yT,y=piso();{const u=pop((L-.1)/.42);if(u>0)pega(g,0,y+46+(1-u)*120,()=>brilla(g,AMB,1,.45,()=>pastel(g,sec)),1.15)}
      // papelitos: sobres y timbres
      if(!calm||L<3)for(let i=0;i<54;i++){const v=.5+az(i,320)*.7,ti=L-az(i,321)*.12-(i>34?6:0)*.96;if(ti<0)continue;const x=(az(i,322)*2-1)*Math.min(hw,420)+Math.sin(ti*3+i)*14,yy=yT-40-(i%3?0:60)+ti*v*150*Math.min(1,.4+ti)-(ti<.4?(.4-ti)*-60:0);if(yy>y+60)continue;t_(g,[COR,AMB,MENTA,PAP,VIO][i%5],2.4,()=>{const w=6*Math.abs(Math.cos(ti*7+i))+1.4;g.rect(x-w,yy-4.5,w*2,9)})}
      if(L<1.8)grito(g,'¡SORPRESA!',0,yT+(M.te>560?300:246),Math.min(74,hw*.33),AMB,sale(L,0,1.85),calm?0:-.03+.02*Math.sin(L*30)*gol(L,0,.3));
      if(L>=2&&L<3.9)pega(g,0,deps(1)-104,()=>globito(g,'oh. qué sorpresa.',0,0,24),sale(L,2,3.95));
      // espantasuegras y cohetitos
      for(const [t0,x,e] of[[0,-150,1],[0,150,-1],[4,-150,1],[4,150,-1]]){const a=L-t0,S=Math.min(hw-8,360)/200;if(a<0||a>.9)continue;const u=a<.12?a/.12:a<.55?1:1-(a-.55)/.3;if(u<=0)continue;const X0=x*S*1.087+e*4,Y0=y-(e>0?33:44);tubo(g,COR,7,()=>{g.moveTo(X0,Y0);g.quadraticCurveTo(X0+e*24*u,Y0-10,X0+e*62*u,Y0-14*u)});E(g,AMB,X0+e*62*u,Y0-14*u,8,8,4)}
      for(const [t0,x,c] of[[5,-.52,MENTA],[5.5,.52,COR],[6,0,AMB],[6,-.7,VIO],[6,.7,PAP]]){const a=L-t0;if(a<0||a>1.3)continue;const X0=x*Math.min(hw,340),Y0=yT+150+(x?0:30),R=12+72*(1-Math.exp(-a*4)),k=lim(1-a/1.3);l(g,c,6*k+1,()=>{for(let i=0;i<12;i++){const A=i*Math.PI/6+x;g.moveTo(X0+Math.cos(A)*R,Y0+Math.sin(A)*R+30*a*a);g.lineTo(X0+Math.cos(A)*(R+17*k),Y0+Math.sin(A)*(R+17*k)+30*a*a)}})}
      if(L>=6)grito(g,'¡SORPRESA!',0,yT+(M.te>560?300:246),Math.min(60,hw*.28),PAP,sale(L,6,8.6))},
    cam(T){return T<12?[1+.16*tr(T,1,3.8)*(1-tr(T,5.6,6))+.24*tr(T,8,8.5)*(1-tr(T,11.4,11.9)),0,M.yb+10]:[1+.36*tr(T,13.8,14.15)*(1-tr(T,15.6,16)),0,deps(1)-14]}
  }
};
const pinza=(g,x,y,i=0,r=0)=>pega(g,x,y,()=>{t_(g,[AMB,COR,MENTA,VIO,PAP][i%5],3.4,()=>{g.moveTo(-6,-12);g.lineTo(6,-12);g.lineTo(5,13);g.lineTo(1.5,13);g.lineTo(0,2);g.lineTo(-1.5,13);g.lineTo(-5,13);g.closePath()});l(g,INK,2.6,()=>{g.moveTo(-6,-2);g.lineTo(6,-2)})},1,r);
/* ---------- la cueva ----------
   Todo sale del segundo de canción que se oye. La cueva avanza a M.v y la luz del chillido a tres veces eso:
   así va, toca la piedra y regresa justo cuando suena el eco, a cualquier distancia. */
const CEL=96, ESC_=.88;
const st={fx:[],mal:-9,shh:null,cura:-9,nf:0,ni:0,sal:-9,py:0,pr:0,pt:0,bo:0,bv:0,or:0,ov:0,ve:0,mesa:null}, M={s:1,cx:0,hw:200,te:400,xb:-90,yb:-200,yT:-380,yF:-20,yW:-50,yL:-36,cam:0,R:-1,ry:0,a:9,g:0,v:VEL,chi:3*VEL,res:2,tun:[],sit:[],luz:false,espejo:null};
const di=(txt,x,y,z,c=PAP,v=.85)=>{st.fx=st.fx.filter(q=>!q.txt);st.fx.push({txt,x,y,z,c,v,m:v,vy:-14})};   // un solo aviso a la vez
function mover(o){for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=o.dt;q.x+=(q.vx||0)*o.dt;q.y+=(q.vy||0)*o.dt;if(q.gv)q.vy+=q.gv*o.dt;if(q.vr)q.r+=q.vr*o.dt;if(q.v<=0)st.fx.splice(i,1)}}
function part(g){for(const q of st.fx){const k=Math.max(0,q.v/q.m);g.globalAlpha=Math.min(1,k*2.6);
  if(q.txt){g.font=`400 ${q.z}px ${LETRA}`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;const T=ancho(q.txt),w=g.measureText(T).width/2+8,x=lim(q.x,w-M.hw,M.hw-w);g.strokeText(T,x,q.y);g.fillStyle=q.c;g.fillText(T,x,q.y)}
  else if(q.carta)carta(g,q.x,q.y,q.r,q.k);
  else if(q.pluma)pega(g,q.x+Math.sin(k*9+q.r)*8,q.y,()=>t_(g,PAP,2.4,()=>{g.moveTo(-8,0);g.quadraticCurveTo(0,-7,9,0);g.quadraticCurveTo(0,5,-8,0)}),1,q.r);
  else if(q.polilla)pega(g,q.x+Math.sin(k*22)*7,q.y+Math.cos(k*17)*5,()=>{const w=Math.abs(Math.sin(k*40));for(const e of[-1,1])t_(g,'#e8d3a8',2.6,()=>g.ellipse(e*7,-3,8*(.35+.65*w),7,e*.4,0,7));E(g,INK,0,0,2.4,6,0)});
  else if(q.humo){g.globalAlpha*=.55;E(g,q.c||'#8d7f98',q.x,q.y,q.R*(1.7-k*.8),q.R*(1.6-k*.8),0)}
  else if(q.ray)l(g,q.c,4.5*k+.8,()=>{const a=q.R*(1+(1-k)*.55),b=q.R*(1.3+(1-k)*.75);g.moveTo(q.x+Math.cos(q.a)*a,q.y+Math.sin(q.a)*a);g.lineTo(q.x+Math.cos(q.a)*b,q.y+Math.sin(q.a)*b)});
  else if(q.aro)l(g,q.c,7*k+.8,()=>g.arc(q.x,q.y,q.R*(1+(1-k)*2.6),0,7));
  else E(g,q.c,q.x,q.y,q.R*k,q.R*k,0);g.globalAlpha=1}}
/* pintura para una línea que solo se ve por donde acaba de pasar el chillido */
function brasa(g,c,max,amb,L=0){
  if(!M.luz)return velo(c,amb);const z=L?Math.exp(-L/(M.chi*.45)):0;const R=Math.max(12,M.R),GbatU=g.createRadialGradient(M.xb,M.ry,0,M.xb,M.ry,R),n=7;
  for(let i=0;i<=n;i++){const u=1-(1-i/n)**1.6,k=Math.max(0,(Math.exp(-(1-u)*R/(M.chi*.45))-z)/(1-z))*M.g;GbatU.addColorStop(Math.min(.997,u),velo(c,amb+(max-amb)*k))}GbatU.addColorStop(1,velo(c,amb));return GbatU;
}
/* cuánta luz tiene ahora algo que está en x, y */
const luz=(x,y,d=.55)=>{const q=Math.hypot(x-M.xb,y-M.ry);return M.R>q?M.g*Math.exp(-(M.R-q)/(M.chi*d)):0};
const colorTinta=(g,est,w,fn)=>{g.strokeStyle=est;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.beginPath();fn();g.stroke()};
/* los que viven aquí y solo quieren dormir */
function dormilon(g,sec,i,k){
  const c=['#c98bb5','#8fb0d9','#d9b36f'][i%3],a=k>.45;l(g,INK,5,()=>{g.moveTo(-5,-26);g.lineTo(-5,-8);g.moveTo(5,-26);g.lineTo(5,-8)});t_(g,c,4.4,()=>{g.moveTo(-9,-10);g.bezierCurveTo(-27,8,-20,40,0,42);g.bezierCurveTo(20,40,27,8,9,-10);g.closePath()});
  t_(g,'#5b3f86',4.2,()=>{g.moveTo(-9,-9);g.quadraticCurveTo(-30,16,-4,35);g.quadraticCurveTo(4,14,-1,-9);g.closePath();g.moveTo(9,-9);g.quadraticCurveTo(30,16,4,35);g.quadraticCurveTo(-2,14,1,-9);g.closePath()});
  for(const q of[-1,1])t_(g,c,3.8,()=>{g.moveTo(q*5,52);g.quadraticCurveTo(q*20,62,q*17,75);g.quadraticCurveTo(q*4,72,q*1,60)});E(g,c,0,46,15,14,4.2);ojo(g,-6,46,4.4,a?'o':'z',-.6,0);ojo(g,6,46,4.4,a&&i%2?'d':'z',-.6,0,c);
}
function honguito(g,sec,i,k){
  const c=['#ff8fa3','#ffc84a','#8fd0ff'][i%3];t_(g,PAP,4.4,()=>{g.moveTo(-13,6);g.quadraticCurveTo(-12,-22,-10,-30);g.lineTo(10,-30);g.quadraticCurveTo(12,-22,14,6)});for(const q of[-5.5,5.5])ojo(g,q,-16,4.6,k>.45?'o':'z',-.6,0);
  t_(g,c,4.6,()=>{g.moveTo(-31,-25);g.bezierCurveTo(-28,-62,28,-62,31,-25);g.quadraticCurveTo(0,-34,-31,-25)});f(g,PAP,()=>{g.ellipse(-12,-42,6,4.5,-.4,0,7);g.ellipse(9,-46,5,3.500,.3,0,7);g.ellipse(20,-34,4,3,.5,0,7)});
}
function cueva(g,x0,x1,sec,t){
  f(g,LU.f,()=>g.rect(x0,-3000,x1-x0,5000));
  // adentro de un túnel la pared de atrás es otra: ahí el fondo ni se dibuja
  let V=[[x0,x1]];for(const u of M.tun)V=V.flatMap(([a,b])=>[[a,Math.min(b,u.xa+36)],[Math.max(a,u.xz-44),b]]).filter(([a,b])=>b>a+1);
  for(const [a,b] of V){g.save();if(M.tun.length){g.beginPath();g.rect(a,-2000,b-a,4000);g.clip()}(FONDO[LID]||FONDO.luna)(g,a,b,sec,t);g.restore()}
  // resplandor del chillido
  if(M.R>0&&M.R<M.hw*3){const GbatU=g.createRadialGradient(M.xb,M.ry,Math.max(0,M.R-190),M.xb,M.ry,M.R),k=.2*M.g*lim(1-M.a/1.25);GbatU.addColorStop(0,velo(LU.o,0));GbatU.addColorStop(1,velo(LU.o,k));g.fillStyle=GbatU;g.beginPath();g.arc(M.xb,M.ry,M.R,0,6.2832);if(M.R>200)g.arc(M.xb,M.ry,M.R-190,6.2832,0,true);g.fill()}
}
function orillas(g,x0,x1){const {yT,yF,cam}=M;
  for(const e of[-1,1]){const Y=e<0?yT:yF,B=()=>borde(g,e,x0,x1,cam,CEL,Y,30,e<0?1:21);f(g,LU.r,()=>{B();g.lineTo(x1+CEL*2,Y+e*1600);g.lineTo(x0-CEL*2,Y+e*1600);g.closePath()});
    // de noche se ve una rayita; lo demás lo prende la luz, y solo por donde acaba de pasar (el resplandor ancho es lo más caro)
    const amb=LID==='luna'?.2:.26,O=(a,b)=>borde(g,e,a,b,cam,CEL,Y,30,e<0?1:21);prende(g,LU.o,.2,17,x0,x1,O,460);colorTinta(g,velo(LU.o,amb),4.6,B);prende(g,LU.o,1,4.6,x0,x1,O,760);
    // vetas en la piedra maciza
    if(e<0||!M.liq)prende(g,LU.v,.62,3.4,x0,x1,(a,b)=>{for(let i=Math.floor((a+cam)/64);i<=(b+cam)/64;i++)for(let q=0;q<4;q++){const X=i*64-cam+az(i,60+q+e)*50,y=Y+e*(44+q*52+az(i,70+q+e)*26);if(y<-M.te-70/M.s||y>M.abajo)continue;if(q%2){g.moveTo(X-8,y);g.quadraticCurveTo(X,y+7,X+9,y-2)}else if(LID==='pico'||LID==='ronda'){g.rect(X-9,y-5,18,10)}else{g.moveTo(X+5,y);g.ellipse(X,y,5,3.5,0,0,7)}}})}
}
/* ---------- Plinio en cada instante ---------- */
/* maneras de estrellarse. a: segundos desde el golpe. Todas acaban en menos de .8 s y él nunca se sale de su lugar por mucho */
const CHOQUE={
  plancha(p,a){if(a<.17){p.x-=M.v*a;p.sx=.5;p.sy=1.24;p.ala=.6;p.rot=0}else{const u=(a-.17)/.58,k=1-suave(u);p.x-=M.v*.17*k+26*Math.sin(Math.PI*u);p.y+=30*Math.sin(Math.PI*u);p.rot+=calm?0:-.7*k*Math.cos(u*9);p.ala=-.6}},
  visera(p,a){const v=a<.09?a/.09:a<.5?1:1-suave((a-.5)/.13);p.visera=v;p.x-=24*Math.sin(Math.PI*lim(a/.7));if(!calm){p.rot+=.2*Math.sin(a*22)*v;p.ala=Math.cos(a*46);p.y+=9*Math.sin(a*19)*v}p.ojo=a<.55?'p':'o'},
  acordeon(p,a){const k=calm?.3*lim(1-a/.5):Math.exp(-a*4.6),c=calm?1:Math.cos(a*27);p.sx=1-.52*k*c;p.sy=1+.4*k*c;p.x-=20*k;p.ojo=a<.42?'x':'o';p.ala=.5*c},
  trompo(p,a){const u=lim(a/.7);p.x-=30*Math.sin(Math.PI*u);if(!calm){const c=Math.cos(18.85*u*(2-u));p.sx=Math.sign(c||1)*Math.max(.16,Math.abs(c))}p.ojo='x';p.estrellas=1-u;p.y+=8*Math.sin(Math.PI*u)},
  almohada(p,a){const u=lim((a-.05)/.65);p.almohada=a;p.x-=34*Math.sin(Math.PI*u);p.rot+=calm?0:-.5*Math.sin(Math.PI*u);p.ojo=a<.4?'p':'o'},
  chapuzon(p,a){const H=M.yW-M.yb+30;if(a<.24){p.y+=H*(a/.24)**2;p.rot+=calm?0:a*3;p.ojo='o';p.ala=1}else if(a<.4){p.y+=H+30;p.bajo=1}else{const u=suave((a-.4)/.34);p.y+=H*(1-u)-22*Math.sin(Math.PI*u);p.conpez=1;p.ojo='d'}p.moja=a>.24},
  multa(p,a){p.x-=20*Math.sin(Math.PI*lim(a/.6));p.multa=a;p.ojo=a<.14?'x':'d';p.my=-1;p.sx*=1-.3*cae(a,.06);p.sy*=1+.2*cae(a,.06)},
  tizne(p,a){p.x-=22*Math.sin(Math.PI*lim(a/.6));p.tizne=a<.68;p.ojo='o';p.mx=0;p.sx*=1+.2*cae(a,.07);p.sy*=1-.15*cae(a,.07);p.oreja=.9*cae(a,.3)},
  siesta(p,a){const u=lim(a/.62);p.dormir=1;p.ojo=a<.55?'z':'o';p.x-=14*Math.sin(Math.PI*u);p.y+=30*suave(u*1.3)*(1-suave((a-.55)/.17));p.rot+=calm?0:.2*suave(u*2)*(1-suave((a-.55)/.15));p.ala=a<.55?-.7:.9;p.ron=a<.55},
  tope(p,a){const u=lim(a/.3);p.x-=20*Math.sin(Math.PI*u);p.sx*=1-.3*cae(a,.05);p.sy*=1+.2*cae(a,.05);p.rot+=calm?0:-.26*Math.sin(Math.PI*u);p.ojo='x'}};
const FALLAS={ronda:['plancha','almohada','visera','trompo'],mojado:['chapuzon','plancha','visera','acordeon'],luna:['plancha','trompo','visera','acordeon'],pico:['multa','plancha','acordeon','trompo'],urgente:['tizne','plancha','trompo','acordeon'],noche:['siesta','plancha','almohada','visera']}, CORTAS={luna:['plancha','visera','acordeon'],pico:['multa','visera','plancha','acordeon'],urgente:['tizne','visera','plancha','acordeon']};// cuando ya viene la siguiente seña
/* después de entregar se levanta un poco, para que se vea completo al que vive abajo cuando le pasa por enfrente */
const ABAJO=['topo','caracol','brasa','pez'], sube=(q,a)=>ABAJO.includes(q.esc?.[0])?40*suave((a-.18)/.3)*(1-suave((a-1.02)/.34)):0;
function pose(Q,t,fase){
  const p={x:0,y:calm?0:-4*Math.sin(fase*6.283),rot:0,sx:1,sy:1,ala:Math.cos(fase*6.283+.6)*.95,boca:0,oreja:0,infla:0,ojo:'d',golpe:0,chueca:0,vuela:null,cura:t-st.cura>=0&&t-st.cura<4.2,tapa:0,saca:0,bolsa:calm?0:Math.sin(fase*6.283-1)*.05};
  for(const q of Q){if(q.ini-t>1||t-q.tg.at(-1)>3)continue;const [ik,...va]=q.N;
    if(q.t0!==null){
      if(t>=q.t0){p.golpe=Math.max(p.golpe,cae(t-q.t0,.09));if(q.k==='C')p.golpe=Math.max(p.golpe,.5*cae(t-q.t0-q.b/2,.07));if(t-q.t0<.12)p.ojo='p'}
      const n=t-q.t0-q.b;if(n>=0&&!ik.s&&t<q.ts+.12){p.infla=suave(n/q.b*1.15);p.ojo=n<.13?'p':'o'}}
    else if(q.k==='C')for(const x of[1.5,.5])p.golpe=Math.max(p.golpe,.55*cae(t-q.ts+x*q.b,.06));
    if(ik.w==='ik'&&ik.s===1){const a=t-ik.ya;if(a>=0&&a<.4){p.boca=a<.16?1:lim(1-(a-.16)/.2);p.ojo='p';const k=calm?0:cae(a,.09);p.sx*=1+.16*k;p.sy*=1-.13*k;p.x+=9*k;p.infla=.3*cae(a,.06)}else if(a>=.4&&t<q.te[0]){p.oreja=.4;p.ojo='d'}}
    if(ik.w==='ik'&&ik.s===2){const a=t-ik.ya;if(a>=0&&a<.35){p.boca=.25;p.ojo='x';p.rot+=calm?0:Math.sin(a*50)*.06}}
    q.te.forEach((e,j)=>{const a=t-e;if(a>=0){p.oreja=Math.max(p.oreja,cae(a,.17));if(t<q.tg.at(-1)+.05&&!va[j].s)p.ojo='o'}});
    // en lo que llega la piedra se agacha un poco hacia el otro lado, para tomar vuelo
    const f0=va.find(v=>!v.s);if(f0&&t>=q.te[0]&&t<f0.t+.1&&!va[0].s&&!calm){const u=suave(1-(f0.t-t)/Math.min(.42,q.D));p.y-=q.dir[f0.j]*(q.buz?-5:q.tun?6:9)*u;p.sy*=1-.07*u;p.sx*=1+.05*u;if(q.buz)p.saca=u}
    for(const v of va){const e=q.dir[v.j]||-1,otro=v.R?.N[1];if(q.tun&&otro&&otro.s&&t>=otro.ya)continue;
      if(v.s===1&&t>=v.ya){const a=t-v.ya;
        if(q.buz){const u=a/.55;if(u<1){p.y+=14*Math.sin(Math.PI*u);p.rot+=calm?0:.22*Math.sin(Math.PI*u);p.ojo='u';p.saca=0}if(a<.62&&!calm)p.vuela={u:a/.62,h:34,v:0};p.y-=sube(q,a)}
        else if(v.R){// en el túnel: se hace tornillo y chilla en la misma vuelta
          const d=Math.min(.56,(v.R.tg[0]-v.t)*.92),u=a/d,w=lim(u)**.8;if(u<1){const S=Math.sin(Math.PI*w);p.y+=e*60*S;if(!calm){p.rot+=e*6.283*suave(u*1.05);const k=cae(a,.07);p.sx*=1+.26*S*(1-w)+.12*k;p.sy*=1-.2*S*(1-w)-.1*k;p.x+=12*S}p.ala=.75-1.5*w;p.oreja=0}
          p.boca=a<.15?1:lim(1-(a-.15)/.12);if(a<.2)p.ojo='p';else if(u<1)p.ojo='u'}
        else if(q.tun){// la salida: vueltota con las alas abiertas
          const u=a/1.02,w=lim(u)**.8;if(u<1){p.ojo='u';p.y+=e*82*Math.sin(Math.PI*w);if(!calm){p.rot+=e*12.566*suave(u*1.02);p.x+=30*Math.sin(6.283*w)}p.ala=.7;p.boca=.55*(1-u)}if(!calm&&a<1.12)p.vuela={u:a/1.12,h:84,v:2}}
        else{const d={C:.56,N:.66,L:.94,D:v.j?.62:va[1]?.s===1?va[1].ya-v.ya+.62:.9}[q.k],u=a/d,w=lim(u)**.74,S=lim(1.32*Math.sin(Math.PI*w));if(u<1){p.ojo='u';
          if(q.k==='L'&&!calm){p.y+=e*60*(1-Math.cos(6.283*w));p.x+=42*Math.sin(6.283*w);p.rot+=e*6.283*suave(w);p.ala=.5}
          else if(q.k==='C'){p.y+=e*84*S**.85;if(!calm){p.sx*=1+.42*S;p.sy*=1-.44*S}p.ala=-.1}
          else if(q.k==='D'){p.y+=e*(v.j?44:74)*S**.85;p.rot+=calm?0:e*3.1416*(v.j?suave(u):va[1].s===2?0:suave(a/.24));p.ala=.15}
          else{p.y+=e*90*S**.85;p.rot+=calm?0:e*6.283*suave(u*1.04);p.ala=.1}
          // se estira al salir y se aplasta al volver
          if(!calm&&q.k!=='C'){const k=cae(a,.07);p.sx*=1-.1*k;p.sy*=1+.14*k}}
          else if(!calm&&a<d+.3&&q.k!=='D'){const k=Math.exp(-(a-d)*13)*Math.cos((a-d)*26);p.sx*=1+.09*k;p.sy*=1-.1*k}
          const d2=d*1.12;if(!calm&&q.k!=='C'&&(q.k!=='D'||v.j)&&a<d2)p.vuela={u:a/d2,h:q.k==='L'?92:62,v:2}}
        if(v.q===1&&t-v.ya>.4&&!q.tun)p.chueca=.4*(t<(v.sig??1e9)?1:0)}
      if(v.s===2){const a=t-Math.max(v.ya,v.t+.03);if(a>=0&&a<(q.tun?.3:.78)){p.vuela=null;p.ojo='x';if(q.buz){p.rot+=calm?0:Math.sin(a*30)*.07*(1-a/.75);p.ojo='o'}else(CHOQUE[v.X]||CHOQUE.plancha)(p,a)}}
    }}
  for(const q of Q)if(q.buz&&q.k!=='X'&&q.N[1].s===2&&t>q.N[1].ya)p.y-=sube(q,t-q.N[1].ya);
  const s=t-st.mal;if(s>=0&&s<.5){p.tapa=1;p.ojo='o'}
  return p;
}
/* la gorra sola, mientras él da la vuelta */
function gorraSuelta(g,v){const u=lim(v.u),y=-34-v.h*Math.sin(Math.PI*u);g.save();g.translate(1+8*Math.sin(Math.PI*u),y);g.rotate(-.1+v.v*6.283*suave(u));gorra(g);g.restore()}
/* orejas, bolsa y bigote llegan tarde a todo: dos resortes que siguen lo que hace el cuerpo */
function resortes(p,t,k){
  const d=t-st.pt;if(d<0||d>.2){st.bo=st.bv=st.or=st.ov=0;st.pt=t;st.py=p.y;st.pr=p.rot;return}
  if(calm||d<.0005)return;let dr=p.rot-st.pr;if(Math.abs(dr)>1.5)dr=0;const vy=lim((p.y-st.py)/d,-900,900),vr=lim(dr/d,-20,20);st.pt=t;st.py=p.y;st.pr=p.rot;st.ve+=(k-st.ve)*Math.min(1,d*14);
  for(let n=2,h=Math.min(d,.05)/2;n--;){st.bv+=((-.2*st.ve-vr*.03+vy*.00016-st.bo)*230-st.bv*9)*h;st.bo+=st.bv*h;st.ov+=((.85*st.ve+vr*.045-vy*.0003-st.or)*260-st.ov*11)*h;st.or+=st.ov*h}
  p.bolsa+=lim(st.bo,-.5,.5);p.sopla=lim(st.or,-.9,1.1);
}
/* ---------- piedras, buzones y luz que va y viene ---------- */
function obstaculo(g,q,t,sec,x1){
  const {xb,yb,yT,yF,hw}=M,est=LID==='noche'?(SITEST[sitio(cuando(q.tg[0],t))]||'noche'):LU.est;
  q.te.forEach((te,j)=>{const v=q.N[1+j],x=cuando(q.tg[j],t),t1=q.ts+(te-q.ts)/2;if(t<t1||x>hw+120||x<-hw-190||x>x1)return;
    const pas=lim(1-(xb-60-x)/260),k=(t<te?.5*lim((t-t1)/.1):.74+.26*cae(t-te,.22))*(.35+.65*pas),h=(t<te?.75:1)*(.4+.6*pas),c=q.buz?AMB:COLOR[q.k],pu=calm?0:.09*cae(t-te,.08),e=q.dir[j],bon=v.s===2&&!q.buz&&t>v.t+.03;
    g.save();g.translate(x,0);
    if(q.buz){const a=v.s===1?t-v.ya:-1,mal=v.s===2&&t>=v.ya+.16,sac=calm?0:Math.sin((t-te)*42)*cae(t-te,.16),by=yb+94,piso_=Math.min((M.liq?M.yW:yF)-24,yb+184);
      const [quien,acto]=q.esc||[q.vec||'topo',2],s={a,u:t-te,mal,acto,e:mal?'x':a>.2?'u':'o',j:salto(a),piso:piso_,x},[px,py]=PUESTO[quien](s);
      // pega un brinquito cuando suena su timbre
      const kv_=a>=0?Math.max(k,.98*suave(1.6-a)):k,br=calm?0:7*Math.sin(Math.PI*lim((t-te)/.2))*(quien==='gruta'?0:1);
      brilla(g,c,kv_,h*.8,()=>pega(g,px,py-br,()=>ESC[quien](g,sec,s)));
      if(v.dice&&mal&&t-v.ya<1.15){const [ox,oy]=quien==='gruta'?[0,yb-150]:BOCA[quien]||[4,8];globito(g,v.dice,px+ox,py+oy,17)}
      brilla(g,c,Math.min(1,Math.max(k*1.2,kv_)),h,()=>{g.save();g.translate(0,by);g.scale(1+pu,1+pu);buzon(g,yF-by+10,lim((a-.2)/.1),sac,a>=0&&a<.26?1:0);if(q.esc)escFrente(g,q,s);g.restore()});
      if(t>=te&&t<te+.5&&!calm){g.globalAlpha=1-(t-te)/.5;l(g,AMB,4,()=>{for(const z of[-1,1])for(let w=0;w<2;w++){const X=z*(44+w*11+(t-te)*30);g.moveTo(X,by-12);g.quadraticCurveTo(X+z*7,by,X,by+12)}});g.globalAlpha=1}}
    else{const tu=q.tun,tip=q.k==='D'?yb+(j?-40:0):e<0?yb+(tu?20:-2):yb+(tu?-14:10),kx=tu?(q.k==='C'?.72:.9):1;
      brilla(g,c,k,h,()=>{g.save();g.scale(1+pu,1);piedra(g,e<0?yF+8:yT-8,tip,e>0,bon?'!':e>0&&est!=='noche'?'g':'z',sec,q.i*3+j,est,kx);g.restore()});
      if(bon&&v.X==='plancha'){g.save();g.translate(0,yb+(e<0?12:-12));LZ.k=k;f(g,mezcla(PIE[est][2],INK,.4),()=>{g.ellipse(-4,0,19,20,0,0,7);g.moveTo(-18,-10);g.lineTo(-17,-38);g.lineTo(-4,-16);g.moveTo(0,-16);g.lineTo(10,-38);g.lineTo(11,-10)});LZ.k=1;g.restore()}}
    g.restore();
    // la luz de regreso, de la piedra a sus orejas
    if(t<te&&M.g>0){const u=(t-t1)/(te-t1),X=x-26,d=(X-xb-34)*u;l(g,c,4.6,()=>{for(let w=0;w<3;w++){const r=d-w*13+8;if(r<8)continue;g.moveTo(X+Math.cos(Math.PI-.55)*r,yb+Math.sin(Math.PI-.55)*r);g.arc(X,yb,r,Math.PI-.55,Math.PI+.55)}})}
  });
}
/* dónde le cabe un globito a cada quien sin taparle la cara ni a Don Plinio */
const BOCA={arana:[0,-58],gusanos:[0,-14],lic:[0,-34],pez:[0,-86]};
const SITEST={tejados:'ronda',pozo:'mojado',minas:'luna',organos:'luna'};
/* el buzón se traga la carta, o la carta se le va a la cara a alguien */
function cartasVolando(g,q,t){
  if(!q.buz||q.k==='X')return;const {xb,yb}=M,v=q.N[1];if(!v.s)return;const a=t-v.ya,x=cuando(q.tg[0],t)-10,y=yb+90;
  if(v.s===1&&a>=0&&a<.21){const u=a/.21;carta(g,xb+12+(x-xb-12)*u,yb+24+(y-yb-24)*u-46*4*u*(1-u)*.6,calm?0:u*6.283,1.15)}
  if(v.s===2&&a>=0&&a<.9){const u=Math.min(1,a/.18),X=x+92,Y=yb-70;carta(g,xb+12+(X-xb-12)*u,yb+20+(Y-yb-20)*u+(a>.18?300*(a-.18)**2*2:0),a*9,1.15)}
}
const gota=(g,X,Y,k)=>t_(g,'#bfeaff',3.6,()=>{g.moveTo(X,Y-15*k);g.quadraticCurveTo(X+9*k,Y-3*k,X+7*k,Y+2*k);g.arc(X,Y+1*k,7*k,.2,Math.PI-.2);g.quadraticCurveTo(X-9*k,Y-3*k,X,Y-15*k)});
const salpica=(g,s,X,y,c)=>{if(s>=0&&s<.26)l(g,c,4*(1-s/.26)+.6,()=>{for(let i=0;i<5;i++){const an=-Math.PI*(.12+.19*i),r=9+s*88;g.moveTo(X+Math.cos(an)*r,y+Math.sin(an)*r*.8);g.lineTo(X+Math.cos(an)*(r+8),y+Math.sin(an)*(r+8)*.8)}})};
function gotas(g,q,t,p){
  const {yT}=M,xb=M.xb+p.x;
  if(q.t0===null){// en un túnel, lo de cerca se avisa con una gota que el viento sacude del techo y rebota en su gorra
    if(q.k==='C')for(const x of[1.5,.5]){const a=t-q.ts+x*q.b,y=M.yb+Math.max(-30,p.y)-58;if(a>-.2&&a<0){const u=1+a/.2;brilla(g,COR,1,.9,()=>gota(g,xb+14+46*(1-u),yT+80+(y-yT-80)*u*u,1))}if(a>=0&&a<.2){const u=a/.2;brilla(g,COR,1,.9,()=>gota(g,xb+14-40*u,y-8-34*4*u*(1-u),.8))}salpica(g,a,xb+14,y,'#ffc2cd')}return}
  const yb=M.yb+p.y*lim(2-(t-q.t0)/q.b),cae_=.36;for(const [t0,x,y,dx] of[[q.t0,xb+2,yb-52,-16],[q.t0+q.b,xb+16,yb-3,20]]){
    const a=t-t0;
    if(a>-cae_&&a<0){const u=1+a/cae_;brilla(g,'#8fd8ff',1,.9,()=>gota(g,x,yT+20+(y-yT-28)*u*u,1.35))}
    // con algo cerca, la gota rebota medio tiempo
    if(q.k==='C'&&a>=0&&a<q.b/2){const u=a/(q.b/2);brilla(g,COR,1,.9,()=>gota(g,x+dx*u,y-8-34*4*u*(1-u),.72))}
    salpica(g,a,x,y,'#bfeaff');if(q.k==='C')salpica(g,a-q.b/2,x+dx,y,'#ffc2cd')}
}
/* ---------- afuera ---------- */
const ESTR=Array.from({length:150},(_,i)=>[az(i,91)*2-1,az(i,92),1.4+az(i,93)**3*3.4,i%3]);
function cielo(g,t,r,sec,b0){
  const {hw,te,cam,s}=M,L=r.luna,ap=t>=L.clic?1:0,H=M.abajo;f(g,ap?'#0b0820':'#23327f',()=>g.rect(-hw-60,-te-900,hw*2+120,te+2000));
  if(!ap){f(g,'#2f429a',()=>{g.moveTo(-hw-60,-te*.30);g.quadraticCurveTo(-hw*.2,-te*.62,hw+60,-te*.98);g.lineTo(hw+60,-te*.62);g.quadraticCurveTo(0,-te*.36,-hw-60,-te*.08);g.closePath()})}
  for(const [x,y,z,q] of ESTR){if(t>=L.e[q])continue;const tw=calm?1:.72+.28*Math.sin(sec*2.4+x*40);f(g,ap?'#8f96cf':'#fff6cf',()=>g.arc(x*(hw+20),-te-60+y*(te*.98),z*tw,0,7))}
  // cerritos dormidos
  const c=cam*.12,on=!ap;f(g,on?'#19245f':'#080618',()=>{g.moveTo(-hw-60,60);for(let x=-hw-60;x<=hw+90;x+=30)g.lineTo(x,-34-20*Math.sin((x+c)*.011)-10*Math.sin((x+c)*.027));g.lineTo(hw+90,H);g.lineTo(-hw-60,H)});
  const c1=cam*.2;if(t<L.e[2])for(let i=Math.floor((c1-hw)/210);i<=(c1+hw)/210;i++){const x=i*210-c1+az(i,97)*90;f(g,on?'#ffc84a':'#5c4a2c',()=>{g.rect(x,-16,6,7);g.rect(x+11,-13,6,7)})}
  f(g,on?'#10184a':'#050411',()=>{g.moveTo(-hw-60,80);for(let x=-hw-60;x<=hw+90;x+=30)g.lineTo(x,6-13*Math.sin((x+c1)*.016)-7*Math.sin((x+c1)*.041));g.lineTo(hw+90,H);g.lineTo(-hw-60,H)});
}
/* dónde queda la Luna: que quepan el recibo por un lado y el cordón por el otro */
function sitioLuna(){const {hw,te}=M,k=Math.min(1.12,(hw*2-16)/306,te/330);return {k,x:Math.min(hw*.5,hw-154*k),y:-te+(te>520?te*.075:0)+142*k}}
const MANO=[-118,14];
function lunaEn(g,t,q,r,sec,ent){
  const P=r.luna,L=sitioLuna(),v=q.N[1],ap=t>=P.clic,te=q.te[0],tm=(q.ts+te)/2,y=L.y-(1-ent)*(L.k*300),lle=v.s?v.ya+.42:1e9,mal=v.s===2;
  let o={};if(t<te)o={ojo:'z',antifaz:0,susto:t>tm?.3*cae(t-tm,.12):0};else o={ojo:'d',antifaz:suave((t-te)/.2),pide:1};
  if(t>=lle&&t<P.abre)o={ojo:mal?'x':'u',antifaz:1,pide:!mal,sobre:mal};if(t>=P.abre)o={ojo:'d',antifaz:1,papel:suave((t-P.abre)/.42)};if(t>=P.ve)o={ojo:'O',antifaz:1,papel:1,boca:1,susto:calm?0:cae(t-P.ve,.16)};
  if(t>=P.jala)o={ojo:'O',antifaz:1,papel:1,boca:.2,cordon:lim((t-P.jala)/(P.clic-P.jala-.06))};if(ap)o.cordon=1;
  g.save();g.translate(L.x,y);g.scale(L.k,L.k);
  if(!ap){g.globalAlpha=.16;E(g,'#fff0b8',0,0,150+(calm?0:Math.sin(sec*2)*4),150,0);g.globalAlpha=.12;E(g,'#fff0b8',0,0,196,196,0);g.globalAlpha=1}
  if(ap)brilla(g,'#5a5f9c',.07,.32,()=>luna(g,sec,o));else luna(g,sec,o);
  if(ap){const pa=(t-P.clic)%1.7;for(const x of[-31,19])if(pa>.1){E(g,'#ffffff',x,-6,14,15.5,0);E(g,INK,x-5,-1,5.5,6,0);f(g,'#0d0a26',()=>{g.ellipse(x,-6,15.5,17,0,Math.PI-.05,.05);g.closePath()})}else l(g,'#ffffff',4,()=>{g.moveTo(x-12,-4);g.lineTo(x+12,-4)})}
  // ronquido
  if(t<te&&!calm)for(let i=0;i<3;i++){const u=((sec*.45+i/3)%1);g.globalAlpha=Math.sin(Math.PI*u);g.font=`400 ${20+u*20}px ${LETRA}`;g.textAlign='center';g.lineWidth=7;g.strokeStyle=INK;g.strokeText('z',-46-u*52,34-u*70+70);g.fillStyle='#fff6cf';g.fillText('z',-46-u*52,34-u*70+70);g.globalAlpha=1}
  g.restore();
  // el chillido va hasta allá y regresa; una estrella por tiempo
  const bx=M.bx,by=M.by,dx=L.x-bx,dy=y-by,D=Math.hypot(dx,dy)-100*L.k,an=Math.atan2(dy,dx),ik=q.N[0];
  if(ik.s&&t<te){const u=(t-q.ts)/(te-q.ts)*2,ida=u<1,d=34+(D-34)*(ida?u:2-u);if(u>=0)l(g,ida?MENTA:'#fff0b8',6,()=>{for(let w=0;w<3;w++){const R=ida?d-w*15:D+110-d+w*-15;if(R<10)continue;ida?g.arc(bx,by,R,an-.42,an+.42):0;if(!ida){const X=bx+Math.cos(an)*d,Y=by+Math.sin(an)*d;g.moveTo(X+Math.cos(an+1.2)*(26+w*5)+Math.cos(an)*w*13,Y+Math.sin(an+1.2)*(26+w*5)+Math.sin(an)*w*13);g.quadraticCurveTo(X-Math.cos(an)*14+Math.cos(an)*w*13,Y-Math.sin(an)*14+Math.sin(an)*w*13,X+Math.cos(an-1.2)*(26+w*5)+Math.cos(an)*w*13,Y+Math.sin(an-1.2)*(26+w*5)+Math.sin(an)*w*13)}else if(w<2){const R2=d-(w+1)*15;if(R2>10)g.moveTo(bx+Math.cos(an-.42)*R2,by+Math.sin(an-.42)*R2)}}})}
  for(let j=1;j<4;j++)for(const [t0,z] of[[q.ts,j],[te,4-j]]){const a=t-t0-j*q.b;if(a>=0&&a<1.05){const d=D*(z===j?j:4-j)/4,X=bx+Math.cos(an)*(20+d)+Math.cos(an+1.57)*46,Y=by+Math.sin(an)*(20+d)+Math.sin(an+1.57)*46,k=(1+.7*cae(a,.1))*(1-a/1.4);t_(g,'#fff0b8',3.6,()=>{for(let i=0;i<8;i++){const R=(i%2?7.5:22)*k,A=i*Math.PI/4;g[i?'lineTo':'moveTo'](X+Math.cos(A)*R,Y+Math.sin(A)*R)}g.closePath()})}}
  // la carta va en camino
  if(v.s&&t>=v.ya&&t<lle){const u=(t-v.ya)/.42,tx=L.x+(mal?-14:MANO[0])*L.k,ty=y+(mal?-52:MANO[1])*L.k;carta(g,bx+20+(tx-bx-20)*u,by+20+(ty-by-20)*u-70*4*u*(1-u)*.5,calm?-.2:u*12.57-.2,1.15+.35*u)}
  if(v.s===1&&t>=lle&&t<P.abre)carta(g,L.x+MANO[0]*L.k,y+(MANO[1]-12)*L.k,-.2,1.5*L.k);
}
/* un ensayo sin fin para el menú: en cada lugar pasa lo suyo */
function ensayo(sec,id){
  const P=4.4,b=.55,n=Math.floor(sec/P),Q=[],R=RUTA[id]||RUTA.luna;for(let i=Math.max(0,n-1);i<=n;i++){const t0=i*P+.3,buz=i%2===1,ts=t0+2*b,D=b,m=(t,w,o)=>({t,w,...o,s:sec>=t?1:0,ya:t,q:2});Q.push({k:'N',b,t0,ini:t0,ts,D,te:[ts+D],tg:[ts+2*D],t2:ts+2*D,buz,esc:buz?R[(i>>1)%R.length]:0,sig:null,dir:[i%4?1:-1],i,N:[m(ts,'ik'),m(ts+2*D,'va',{j:0})]})}return Q;
}
/* lo que se le pega o le da vueltas cuando se estrella */
function estragos(g,p,sec){
  if(p.estrellas>0&&!calm)for(let i=0;i<4;i++){const a=sec*9+i*1.571,x=6+Math.cos(a)*44,y=-62+Math.sin(a)*13;pega(g,x,y,()=>t_(g,AMB,3,()=>{for(let q=0;q<10;q++){const R=q%2?4:9.5,A=q*Math.PI/5-1.57;g[q?'lineTo':'moveTo'](Math.cos(A)*R,Math.sin(A)*R)}g.closePath()}),Math.min(1,p.estrellas*3))}
  if(p.almohada!==undefined&&p.almohada<.36){const a=p.almohada,u=lim(a/.07),x=mez(120,26,u)+(a>.12?(a-.12)*60:0),y=-6+(a>.12?300*(a-.12)**2*3:0);pega(g,x,y,()=>t_(g,'#ffd9e6',4.6,()=>{g.moveTo(-26,-34);g.quadraticCurveTo(0,-26,26,-36);g.quadraticCurveTo(20,0,27,34);g.quadraticCurveTo(0,26,-27,35);g.quadraticCurveTo(-19,0,-26,-34)}),1,a*3)}
  if(p.multa!==undefined){const a=p.multa,u=lim(a/.08),f_=a>.5?(a-.5)/.28:0;pega(g,9+f_*-70,-14-20*(1-u)+f_*40,()=>{t_(g,'#fff6c8',3.8,()=>g.rect(-21,-24,42,44));letra(g,'MULTA',0,-13,15,'#c93345');l(g,INK,2.2,()=>{for(let i=0;i<3;i++){g.moveTo(-14,-1+i*7);g.lineTo(14-i*5,-1+i*7)}})},1.25,-.14+f_*3)}
  if(p.conpez)pega(g,2,-62,()=>pez(g,sec,{boca:.4}),.5,2.7);
  if(p.ron)zzz(g,40,-50,sec*2,1.2);
}
/* sus puros ojos, para cuando todo está negro */
function ojosSolos(g,p,sec){const e=p.ojo;for(const x of[-5,24])if(e==='o'||e==='d'){E(g,'#ffffff',x,-11,10,11.2,0);E(g,INK,x+(p.mx??1)*3.8,-11+(e==='d'?3.4:(p.my||0)*4),4,4.4,0);if(e==='d')f(g,'#0d0a26',()=>{g.ellipse(x,-11,11,12.2,0,Math.PI-.05,.05);g.closePath()})}else l(g,'#ffffff',3.8,()=>{if(e==='x'){g.moveTo(x-6,-17);g.lineTo(x+6,-5);g.moveTo(x+6,-17);g.lineTo(x-6,-5)}else if(e==='u')g.arc(x,-7,8,Math.PI+.2,-.2);else g.arc(x,-13,8,.25,Math.PI-.25)})}
/* ---------- cuadro por cuadro ---------- */
/* todo se mide desde el centro de la pantalla y el piso; hw es media pantalla, xb e yb donde vuela él, yT e yF techo y piso */
function medidas(V,r){
  const s=M.s=Math.max(.3,Math.min(1.55,V.W/415,(V.floor-V.top)/(r?400:330))),hw=M.hw=V.W/2/s,te=M.te=(V.floor-V.top)/s;M.cx=V.W/2;M.abajo=(V.H-V.floor)/s+30;
  const alto=te=>{const yb=-te*.5,Hc=Math.min(te*.5+(r?14:4),te>560?te*.41:236);return {yT:yb-Hc,yF:yb+Hc,yW:yb+Hc-32}};
  M.xb=-Math.min(hw*.47,190);M.yb=-te*.5;Object.assign(M,alto(te));M.yL=M.yF-14;
  // y las mismas medidas para cuando la pantalla se termine de acomodar: con esas se hacen las tiras y las estampas
  const a=(V.goalFloor||V.floor)-(V.goalTop||V.top),sg=Math.max(.3,Math.min(1.55,V.W/415,a/(r?400:330)));M.meta=alto(a/sg);M.res=Math.min(3,sg*Math.min(2,globalThis.devicePixelRatio||1));
}
function draw(g,V,o){
  mover(o);const r=o.run;medidas(V,r);const s=M.s;
  if(r){st.mesa=null;escena(g,V,o,r.L.lesson?(r.vientos.length?'pico':'luna'):LUG[r.L.id]?r.L.id:'luna');return}
  // en el menú se ve el lugar del nivel que estás mirando; al cambiar, un chillido borra el anterior
  const id=GbatU.levels[o.look||0]?.id||'luna',Z=st.mesa??={id,ant:null,t:-9};if(Z.id!==id){Z.ant=Z.id;Z.id=id;Z.t=o.sec}
  const a=(o.sec-Z.t)/.62;if(Z.ant&&a<1&&!calm){escena(g,V,o,Z.ant);const cx=V.W/2+M.xb*s,cy=V.floor+M.yb*s,R=30+suave(a)**1.3*Math.hypot(V.W,V.H);g.save();g.beginPath();g.arc(cx,cy,R,0,7);g.clip();escena(g,V,o,id);g.restore();g.lineWidth=7;g.strokeStyle=LUG[id].o;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke()}else{Z.ant=null;escena(g,V,o,id)}
}
function escena(g,V,o,id){
  const r=o.run,t=r?r.now:o.sec,sec=o.sec,s=M.s;LID=id;LU=LUG[id];LZ.n=LU.n;LZ.k=1;LZ.halo=0;
  const Q=r?r.Q:ensayo(sec,id),fase=r?r.pulso(t):(sec-.3)/.55%1;vias(r,t);if(r)asigna(r);
  const {hw,te}=M;M.liq=id==='mojado'||id==='urgente';M.cam=camara(t);M.v=(camara(t+.01)-camara(t-.01))/.02;
  M.tun=via.tu.map(u=>({...u,xa:M.xb+64+camara(u.ts)-M.cam,xz:M.xb+OFF+150+camara(u.z)-M.cam})).filter(u=>u.xa<hw+400&&u.xz>-hw-400);sitios(r,t);
  // el último chillido manda la luz
  let ul=null;for(const q of Q){const n=q.N[0];if(n.s&&n.s!==9&&n.ya<=t&&q.k!=='X')ul=q}
  if(ul){const n=ul.N[0],a=t-ul.ts;ul.chi??=3*(camara(ul.tg[0])-camara(ul.ts))/(2*ul.D);M.chi=ul.chi;M.a=Math.max(0,t-n.ya);M.g=n.s===1?1:.55;M.ry=M.yb;M.R=Math.max(40*lim(M.a/.05),OFF*(1-Math.exp(-Math.max(0,a)/.05))+M.chi*Math.max(0,a))}else{M.R=-1;M.g=0;M.a=9;M.chi=3*VEL}
  // pasado un rato ya no queda nada prendido y se dibuja más barato
  M.luz=M.R>0&&M.g>0&&M.R<hw*1.6+M.chi*1.5;
  const P=r?.luna,fin=P?r.fin:1e9,xe=M.xb+90+VEL*(fin-t),afuera=xe<hw+80,ent=suave((t-fin-.15)/1.3),X=afuera?Q.find(q=>q.k==='X'):null,kf=suave((t-fin)/1.5);
  const F=r&&!P&&r.fin!==undefined&&FINAL[id]&&t>r.fin-2.2?FINAL[id]:null,T=F?(t-r.fin)/r.fb:0, xf=F?camara(r.fin+5)-M.cam:0;
  M.xf=xf;M.x0=M.xb-xf;M.solo=F&&id==='pico'?tr(T,-2,.4):0;const bx=M.bx=M.xb+(-Math.min(hw*.62,300)-M.xb)*kf,by=M.by=M.yb+(-Math.min(te*.25,170)-M.yb)*kf;
  let z=1,ox=M.xb,oy=M.yb;
  if(!calm){if(P){z=1+.1*suave((t-fin+1.6)/1.5)*(1-suave((t-fin)/.9));z*=1+(hw<260?.07:.16)*suave((t-P.ve+.1)/.35)*(1-suave((t-P.clic-.5)/1));if(t>fin+1){const L=sitioLuna();ox=L.x*.25;oy=L.y+60}}
    else if(F&&T>.9)[z,ox,oy]=F.cam(T);else{const a=t-st.sal;z=1+.045*st.ve+.13*lim(a/.09)*Math.exp(-Math.max(0,a-.09)*3.4)*(a>=0?1:0)}}
  // que el acercamiento nunca enseñe lo que no hay
  g.save();g.translate(M.cx,V.floor);g.scale(s,s);if(z!==1){g.translate(ox,oy);g.scale(z,z);g.translate(-ox,-oy)}M.z=z;
  if(F&&id==='urgente'&&!calm&&T>=0&&T<1.4)g.translate(9*Math.sin(t*71)*cae(T,.4),7*Math.sin(t*57)*cae(T,.4));if(F&&id==='mojado'&&!calm&&T>14)g.translate(0,8*Math.sin(t*60)*cae(T-14,.35));
  const osc=F?.oscuro?F.oscuro(T):0,x0=-hw-20,x1=hw+20;
  if(afuera){cielo(g,t,r,sec);if(t>fin-.2)lunaEn(g,t,X,r,sec,ent)}
  const piedras=()=>{for(const q of Q)if(q.k!=='X'&&t>q.ts&&t<q.tg.at(-1)+3.4)obstaculo(g,q,t,sec,xe-30)};
  const mundo=(a,b)=>{cueva(g,a,b,sec,t);if(M.tun.length)tunelFondo(g,a,b,sec,t);if(id==='mojado')flota(g,a,b,sec,()=>!F||T<-1);if(id==='urgente'){derrumbes(g,a,b,sec);brasas(g,a,b,sec)}piedras();orillas(g,a,b);if(id==='urgente')lava(g,a,b,sec);if(M.tun.length)tunelFrente(g,a,b,sec,t)};
  if(osc<1&&!(F&&id==='urgente'&&T>=12)&&xe>-hw-160){
    if(afuera){const J=[];for(let y=-te-360,i=0;y<M.abajo+260;y+=64+az(i,82)*44,i++)J.push([xe-10+az(i,81)*40-Math.abs(y-M.yb)**1.5*.012,y]);const b=(d=0)=>{J.forEach(([x,y],i)=>{if(!i){g.moveTo(x+d,y);return}const [X,Y]=J[i-1];g.quadraticCurveTo(Math.max(x,X)+34+d,(y+Y)/2,x+d,y)})};
      g.save();g.beginPath();b();g.lineTo(-hw-400,M.abajo+200);g.lineTo(-hw-400,-te-300);g.clip();mundo(x0,Math.min(x1,xe+60));g.restore();l(g,'#0a0720',30,()=>b());l(g,'#7f9ae8',4.6,()=>b(16))}
    else mundo(x0,x1);
    if(ul&&M.a<1.5&&!(F&&T>0)){const k=lim(1-M.a/1.35)*M.g;for(let w=0;w<3;w++){const R=M.R-w*17;if(R<24)continue;g.globalAlpha=k*(1-w*.3);l(g,LU.o,6-w*1.6,()=>g.arc(M.xb,M.ry,R,0,7))}g.globalAlpha=1}
  }
  if(osc>0){g.globalAlpha=osc;f(g,'#050208',()=>g.rect(x0-300,-te-900,hw*2+640,te+2200));g.globalAlpha=1}
  if(F){g.save();g.translate(xf,0);F.atras(g,T,sec);g.restore()}
  const kv=viento(g,t,sec);let p=pose(Q,t,fase),px=bx+p.x,py=by+p.y;resortes(p,t,kv);
  if(F&&T>-.6){p=F.actor(T,p,sec);if(p){px=p.x+xf;py=p.y}}
  if(p&&(!F||T<-.6))for(const q of Q){if(q.k!=='X'||X){if(t>(q.t0??q.ts-q.b*1.6)-.5&&t<q.ini+q.b*2){const a=[M.xb,M.yb,M.yT];if(q.k==='X'){M.xb=bx;M.yb=by;M.yT=by-300}gotas(g,q,t,p);[M.xb,M.yb,M.yT]=a}}}
  for(const q of Q)if(q.buz&&t>q.tg[0]-.3&&t<q.tg[0]+1.3)cartasVolando(g,q,t);
  if(st.shh&&t-st.shh.t>=0&&t-st.shh.t<1&&t<fin-1&&!F)letreros(g,t-st.shh.t,st.shh.n);
  // Plinio
  const ap=P&&t>=P.clic;if(X&&t>X.te[0]&&!X.N[1].s)p.saca=1;
  M.espejo=id==='mojado'||id==='noche'?()=>{F?F.atras(g,T,sec):piedras()}:null;if(p&&!p.bajo){g.save();g.translate(px,py);const quien=()=>{g.save();g.rotate(p.rot);g.scale(ESC_*p.sx*(p.volt||1),ESC_*p.sy);plinio(g,sec,{...p,gor:p.gor!==false&&!p.vuela});if(!LZ.halo)estragos(g,p,sec);if(p.sale)carta(g,72,-2,-.1,1.5);g.restore();if(p.vuela){g.save();g.scale(ESC_,ESC_);gorraSuelta(g,p.vuela);g.restore()}if(p.saca>.02)carta(g,30+p.saca*8,26-p.saca*30,-.3+p.saca*.2,1.1)};
    if(id==='mojado'||id==='noche'){const [X,Y]=[px,py];M.espejo=()=>{if(F)F.atras(g,T,sec);else piedras();if(M.luz&&M.a<1)l(g,LU.o,5,()=>g.arc(M.xb,M.ry,Math.max(1,M.R),0,7));pega(g,X-(F?xf:0),Y,()=>{LZ.k=.9;quien();LZ.k=1})}}
    if(ap){brilla(g,'#5a5f9c',.08,.3,quien);const pa=(t-P.clic+.5)%2.1;for(const x of[0,24])if(pa>.1){E(g,'#ffffff',x*ESC_,-13*ESC_,8.6,9.4,0);E(g,INK,x*ESC_+2.5,-15*ESC_,3.4,3.8,0)}else l(g,'#ffffff',3.4,()=>{g.moveTo(x*ESC_-7,-12);g.lineTo(x*ESC_+7,-12)})}
    else if(osc>.5){brilla(g,'#ff7a3a',T<2.4?.1:.16+.16*tr(T,3.6,5),.34,quien);g.save();g.rotate(p.rot);g.scale(ESC_*p.sx,ESC_*p.sy);ojosSolos(g,p,sec);g.restore()}
    else brilla(g,xe<bx-40?'#8fa4ff':LU.a,1,1,quien);
    // rayitas cuando chilla y cuando oye
    if(!F||T<0){const u=Q.findLast(q=>q.N[0].s===1&&q.N[0].ya<=t),a=u?t-u.N[0].ya:9;if(a<.26&&!calm)l(g,PAP,5*(1-a/.26)+.8,()=>{for(const an of[-.62,-.2,.22,.62]){const R=48+a*70;g.moveTo(Math.cos(an)*R,Math.sin(an)*R+4);g.lineTo(Math.cos(an)*(R+15),Math.sin(an)*(R+15)+4)}});
      for(const q of Q)q.te.forEach(e=>{const a=t-e;if(a>=0&&a<.3)l(g,q.buz&&q.k!=='X'?AMB:COLOR[q.k],5*(1-a/.3)+.6,()=>{for(const z of[-1,1])for(let w=0;w<2;w++){const X=z*(30+w*2)+3,R=13+w*9+a*26;g.moveTo(X+Math.cos(-1.57+z*.9)*R,-50+Math.sin(-1.57+z*.9)*R);g.arc(X,-50,R,-1.57+z*.9,-1.57-z*.1,z>0)}})})}
    g.restore()}
  if(p?.bajo)salpica(g,.1,M.xb-16,M.yW,'#c8f0ff');
  if(!F||T<-1){if(id==='mojado'||id==='noche')agua(g,x0,x1,sec);if(id==='mojado'||id==='noche')peces(g,Q,t,sec);if(xe>hw)frente(g,x0,x1,sec)}
  if(F){g.save();g.translate(xf,0);F.frente(g,T,sec);g.restore()}
  part(g);g.restore();
}
/* los vecinos se quejan con letrero */
function letreros(g,a,n){
  const k=calm?1:lim(a/.12)*(1+.25*Math.sin(lim(a/.25)*Math.PI))*lim((1-a)/.15),{hw,yF,yT}=M;for(const [x,ab,q] of[[-hw*.62,1,0],[hw*.2,1,1],[hw*.68,0,2]]){const y=ab?yF-4:yT+16;g.save();g.translate(x,y);g.scale(k,k);g.rotate(((q+n)%3-1)*.08);brilla(g,'#6f5fd0',1,1,()=>{const e=ab?-1:1;tubo(g,'#b98552',6,()=>{g.moveTo(0,0);g.lineTo(0,e*46)});t_(g,PAP,4.6,()=>g.roundRect(-38,ab?-78:42,76,36,6))});g.fillStyle=INK;g.font=`400 25px ${LETRA}`;g.textAlign='center';g.textBaseline='middle';g.fillText('¡shhh!',0,ab?-59:61);for(const z of[-1,1]){E(g,'#ffffff',z*7+30,ab?-10:12,6,6.500,0);E(g,INK,z*7+30-1.5,ab?-10:12,2.4,2.600,0)}g.restore()}
}
/* ---------- las palabras de abajo: lo que se oye, en el orden en que se oye. Los puntitos son la espera: los mismos antes y después del eco */
function guia(g,V,q,t){
  const n={C:0,N:1,D:1,L:3,X:3}[q.k],tu=q.tun,eco=q.k==='X'?'eco':q.buz?'din-don':'eco',ya=q.k==='X'||q.buz?'¡entrega!':tu&&tu.i<tu.n-1?'¡y chilla!':'¡esquiva!',T=q.t0===null?[['¡chilla!',q.ts,MENTA]]:[['plin',q.t0,'#bfeaff'],['plon',q.t0+q.b,'#bfeaff'],['¡chilla!',q.ts,MENTA]],c=q.buz&&q.k!=='X'?AMB:COLOR[q.k],pt=(a,b)=>{for(let i=1;i<=n;i++)T.push(['·',a+(b-a)*i/(n+1),c])};
  pt(q.ts,q.te[0]);q.te.forEach(e=>T.push([eco,e,c]));pt(q.te.at(-1),q.tg[0]);q.tg.forEach(e=>T.push([q.k==='D'?'¡zas!':ya,e,PAP]));
  let z=Math.min(27,V.W*.062,V.H*.06);g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';g.font=`400 ${z}px ${LETRA}`;const an=()=>T.map(x=>x[0]==='·'?z*.42:g.measureText(x[0]).width),hue=z*.42;let A=an(),tot=A.reduce((a,b)=>a+b,0)+hue*(T.length-1);const cabe=V.W-(tu?92:26);if(tot>cabe){z*=cabe/tot;g.font=`400 ${z}px ${LETRA}`;A=an();tot=A.reduce((a,b)=>a+b,0)+z*.42*(T.length-1)}
  let x=V.W/2-tot/2+(tu?20:0);const y=V.H-z*(V.H<480?.95:1.7);
  if(tu){// mientras sopla, el vientecito sale junto a las palabras
    const u=M.tun.find(u=>t<u.z+.3&&t>u.a-1),on=u&&t>=u.a&&t<u.corte,xx=x-34;g.lineCap='round';for(const [w,cc] of[[9,INK],[4,on?PAP:'#5d5590']]){g.lineWidth=w;g.strokeStyle=cc;g.beginPath();for(let i=0;i<2;i++){const yy=y-5+i*10,d=on&&!calm?Math.sin(t*14+i*2)*3:0;g.moveTo(xx-13+d,yy);g.lineTo(xx+8+d,yy);g.quadraticCurveTo(xx+17+d,yy-1,xx+13+d,yy-8*(i?-1:1))}g.stroke()}}
  T.forEach(([w,h,c],i)=>{const on=t>=h-.02,k=on&&!calm?1+.32*cae(t-h,.1):1;g.save();g.translate(x+A[i]/2,y);g.scale(k,k);if(w==='·'){g.fillStyle=INK;g.beginPath();g.arc(0,0,z*.24+3.5,0,7);g.fill();g.fillStyle=on?c:'#6d64a6';g.beginPath();g.arc(0,0,z*.17,0,7);g.fill()}else{g.lineWidth=8;g.strokeStyle=INK;g.strokeText(w,-A[i]/2,0);g.fillStyle=on?c:'#8c83c4';g.fillText(w,-A[i]/2,0)}g.restore();x+=A[i]+z*.42});
}
function cartel(g,V,a,arr){if(!a)return;a=ancho(a);const z=Math.min(26,V.W*.056,V.H*.055),y=arr;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=INK;g.fillStyle=PAP;g.font=`400 ${z}px ${LETRA}`;g.lineWidth=8;g.strokeText(a,V.W/2,y);g.fillText(a,V.W/2,y)}
const retrato=(k,y,fn)=>(g,t)=>{g.translate(0,y);g.scale(k,k);brilla(g,'#6f5fd0',1,1,()=>fn(g,t))};
const queja=['¡oiga!','¡mi nariz!','¡toque antes!','¡otra vez usted!','¡aquí hay gente!'], reclamo=['¿y mi carta?','¡a la cara no!','¡el buzón es el rojo!','esto no es mío'], tose=['…ik','…hip','…prrt'];
/* var, para que los sonidos de 1-reglas.js también lo vean */
var GbatU={
  id:'murcielagoU',avisoArriba:1,name:'Murciélago cartero',night:'9,6,26',floor:.86,songVol:.5,bank:{song:'banco.mp3',data:BANCO},
  text:TEXTO,levels:NIVELES,lessons:LEC.map(([name,desc,pasos])=>({name,desc,pasos,id:'prac'})),
  cast:[{name:'Don Plinio',desc:'Cartero. No ve nada, pero nunca lo ha admitido.',draw(g,t){if(Core.mode==='gala'){// en la reverencia sale parado, con un ala en el pecho. (Colgado no se puede: el escenario no tiene de dónde)
        const b=calm?0:Math.sin(t*5)*1.5;g.translate(0,-72);g.scale(.84,.84);brilla(g,'#6f5fd0',1,1,()=>plinio(g,t,{parado:1,ojo:'u',oreja:.25+b*.05,md:[58,16-b*2],mi:[-8,16+b],bolsa:b*.02}));return}
      const a=t%2.6;g.translate(-2,-66);g.scale(.88,.88);brilla(g,'#6f5fd0',1,1,()=>plinio(g,t,{ala:Math.cos(t*9)*.9,boca:a>1.9&&a<2.1?1:0,ojo:a>1.9&&a<2.2?'p':a>2.2?'o':'d',oreja:a>2.2?.9:0}))}},
    {name:'Doña Dioptría',desc:'Topo. Lee las cartas al revés y dice que así están mejor.',draw:retrato(1.3,-10,(g,t)=>topo(g,t,{j:Math.max(0,Math.sin(t*5))*(t%5>3.6?1:0),e:t%5>3.6?'u':'o'}))},
    {name:'Tía Manoplas',desc:'Teje de ocho en ocho. Siempre le falta una.',draw:retrato(1.15,-66,(g,t)=>arana(g,t,{j:t%6>4.8?.6:0,e:t%6>4.8?'u':'o'}))},
    {name:'Los Vatio',desc:'Gusanos de luz. El papá apaga a los niños a las nueve.',draw:retrato(1.02,-96,(g,t)=>gusanos(g,t,{j:t%5>4?.6:0}))},
    {name:'Don Goterón',desc:'Estalactita. Lleva cuatro mil años con la nariz tapada.',draw(g,t){g.translate(0,-10);g.scale(1.05,1.05);brilla(g,VIO,1,1,()=>piedra(g,-170,-8,1,t%5>4?'!':'g',t,3))}},
    {name:'Estela',desc:'Pez ciego. Contesta todas las cartas sin leerlas.',draw:retrato(1.18,-74,(g,t)=>pez(g,t,{boca:t%3>2.2?.5+.5*Math.sin(t*24):0}))},
    {name:'Raudo',desc:'Caracol. Trabaja para la competencia y va ganando.',draw:retrato(1.45,-8,(g,t)=>caracol(g,t,{ojos:1+.4*Math.max(0,Math.sin(t*1.4)),e:t%5>4?'z':'d'}))},
    {name:'Lic. Ojeras',desc:'Oficinista. Sale a las seis, no dice de qué día.',draw:retrato(1.25,-62,(g,t)=>lic(g,t,{e:t%4.3>3.4?'z':'d'}))},
    {name:'Doña Brasa',desc:'Salamandra. Abre su correo con mucho cariño y se le quema.',draw:retrato(1.22,-6,(g,t)=>brasa_(g,t,{e:t%5>3.8?'u':'o',mx:0,j:t%5>3.8?Math.abs(Math.sin(t*7))*.7:0}))},
    {name:'La Luna',desc:'Trabaja de noche, duerme de noche. No abre el correo.',draw(g,t){g.translate(8,-62);g.scale(.6,.6);brilla(g,'#6f5fd0',1,1,()=>luna(g,t,t%6>4?{ojo:'d',antifaz:1}:{ojo:'z'}))}}],
  build,draw,tick:mover,
  reset(){st.fx.length=0;st.mal=st.cura=st.sal=-9;st.shh=null;st.nf=st.ni=0;st.pt=0},
  suena(t,n){if(n.w==='ik')S.chilla(t,n.m);else if(n.R)S.ambos(t,n.m,n.mi);else if(n.Q.buz)S.entrega(t,n.ms);else if(n.Q.tun)S.salida(t,n.ms);else S.gira(t,n.m)},
  onHit(a,q,why){const r=Core.run;for(const n of a){const t=n.auto?Math.max(Core.ac.currentTime,r.start+n.t):Core.ac.currentTime;n.ya=r.now;GbatU.suena(t,n);const X=n.Q.k==='X',bx=X?M.bx:M.xb,by=X?M.by:M.yb,tu=n.Q.tun;
      if(n.w==='va'){n.sig=n.Q.sig?n.Q.sig.ini:1e9;if(!n.Q.buz){if(!calm&&!tu&&n.Q.k!=='C'&&(n.Q.k!=='D'||n.j))S.gorra(t+(n.Q.k==='L'?1.05:.73));if(q===2)for(let k=0;k<6;k++)st.fx.push({ray:1,a:k*1.047+.3,x:bx+30,y:by,R:26,c:PAP,v:.28,m:.28});
          if(tu&&n.fin){st.sal=r.now;for(let k=0;k<3;k++)st.fx.push({aro:1,x:bx,y:by,R:30+k*22,c:[LU.o,PAP,AMB][k],v:.5+k*.08,m:.5+k*.08});for(let k=0;k<12;k++)st.fx.push({ray:1,a:k*.5236,x:bx,y:by,R:52,c:k%2?AMB:PAP,v:.5,m:.5})}}
        else if(!X){const x=cuando(n.Q.tg[0],r.now)-10-M.v*.2;for(let k=0;k<7;k++)st.fx.push({x:x+k*4,y:by+10,vx:-90+k*34,vy:-170-(k%3)*50,gv:520,R:5.5,c:[AMB,MENTA,COR][k%3],v:.6,m:.6})}}
      if(why&&!tu){if(n.Q.buz&&!X)di(why,bx-95,by+120,20,PAP,.62);else di(why,bx,by+(X?-96:112),20)}}},
  onMiss(n,why){const r=Core.run,A=Core.ac.currentTime,X=n.Q.k==='X',bx=X?M.bx:M.xb,by=X?M.by:M.yb,ab=by+112,tu=n.Q.tun;n.ya=r.now;
    if(n.w==='ik'){const k=st.ni++%3;S.cof(A);di(why||tose[k],bx,ab,why?20:23,'#ffd0c0');
      if(k===1)st.fx.push({polilla:1,x:bx+34,y:by+10,vx:52,vy:-46,v:1.1,m:1.1});else for(let i=0;i<4;i++)st.fx.push({humo:1,x:bx+34+i*8,y:by+14-i*3,vx:40+i*16,vy:-14-i*9,R:7+i*1.5,c:k?'#bfeaff':'#cfc4e6',v:.5+i*.06,m:.74});return}
    S.bonk(A);
    if(tu&&!n.Q.buz){// en el túnel solo es un tope: el eco que sigue ya viene
      n.X='tope';for(let k=0;k<3;k++)st.fx.push({carta:1,k:.8,x:bx+4,y:by+18,r:az(k,1)*6,vr:(az(k,2)-.5)*18,vx:-300+k*60,vy:-150-k*50,gv:760,v:.6,m:.6});for(let k=0;k<4;k++)st.fx.push({ray:1,a:-1+k*.6,x:bx+24,y:by,R:26,c:AMB,v:.22,m:.22});return}
    st.cura=n.Q.buz?st.cura:r.now+.8;
    if(!n.Q.buz){const s=n.Q.sig,corta=s&&s.ini-n.t<.95,L=corta?CORTAS[LID]||CORTAS.luna:FALLAS[LID]||FALLAS.luna;n.X=L[st.nf++%L.length];const m=n.X;
      if(m!=='siesta'&&m!=='multa')for(let k=0;k<(m==='plancha'?corta?6:10:corta?3:5);k++)st.fx.push({carta:1,k:.8+az(k,3)*.35,x:bx+4,y:by+18,r:az(k,1)*6,vr:(az(k,2)-.5)*18,vx:-360+az(k,4)*(corta?300:440),vy:-150-az(k,5)*(corta?140:270),gv:760,v:1.05,m:1.05});
      if(m==='almohada')for(let k=0;k<9;k++)st.fx.push({pluma:1,x:bx+30+az(k,6)*30,y:by-20+az(k,7)*30,r:az(k,8)*6,vr:2,vx:-90+az(k,9)*180,vy:-90-az(k,1)*60,gv:150,v:.9,m:.9});
      if(m==='tizne')for(let k=0;k<7;k++)st.fx.push({humo:1,x:bx-20+k*9,y:by-20+az(k,3)*30,vx:-60+k*18,vy:-50-az(k,4)*50,R:12+az(k,5)*8,c:'#5a4650',v:.7,m:.7});
      for(let k=0;k<5;k++)st.fx.push({ray:1,a:-2.6+k*.5,x:bx+24,y:by,R:30,c:AMB,v:.3,m:.3});
      if(n.Q.dir[n.j]>0&&!corta){S.hmf(A+.13,45);di(why||queja[st.nf%5],bx+(why?0:20),ab,why?21:25,'#ffd0c0',.95)}else di(why||{chapuzon:'¡splash!',siesta:'zzz',multa:'¡multa!',tizne:'¡fum!',trompo:'¡uy, uy, uy!'}[m]||'¡bonk!',bx,ab,why?21:27,'#ffd0c0',corta?.6:.95)}
    else if(X)di(why||'¡auch!',sitioLuna().x,sitioLuna().y+150,22,'#ffd0c0',.95);
    else if(why)di(why,bx-95,by+120,21,'#ffd0c0',.62);else n.dice=reclamo[st.nf++%4]},
  onStray(){const r=Core.run;S.shh(Core.ac.currentTime);st.mal=r?r.now:-9;st.shh={t:st.mal,n:(st.shh?.n||0)+1}},onBurn(){},
  /* como murciélago: solo se ven sus ojos… y de vez en cuando los de alguien más */
  eyes(g,V,o){const r=o.run;medidas(V,r);if(o.still){M.bx=M.xb;M.by=M.yb;M.v=VEL}const s=M.s,t=r?r.now:o.sec,p=r?pose(r.Q,t,r.pulso(t)):{ojo:Core.set.dark?'z':'d',x:0,y:0,rot:0,sx:1,sy:1},sec=o.sec;
    const par=(x,y,e,k=1,mx=.6,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);for(const q of[-13,13]){if('zupx'.includes(e))l(g,PAP,4.4,()=>{if(e==='x'){g.moveTo(q-7,-7);g.lineTo(q+7,7);g.moveTo(q+7,-7);g.lineTo(q-7,7)}else if(e==='u')g.arc(q,4,8,Math.PI+.2,-.2);else if(e==='p'){const d=q<0?1:-1;g.moveTo(q-6*d,-7);g.lineTo(q+6*d,0);g.lineTo(q-6*d,7)}else g.arc(q,-3,8,.2,Math.PI-.2)});else{E(g,'#ffffff',q,0,10,11,0);E(g,INK,q+mx*5,e==='o'?0:3,4,4.6,0);if(e==='d')f(g,'#090618',()=>g.rect(q-12,-13,24,11))}}g.restore()};
    LZ.k=1;LZ.halo=0;g.save();g.translate(V.W/2,V.floor);g.scale(s,s);
    if(r&&o.still){const {xb,yb,hw}=M;
      // el que recibió su carta, contento; los que despertaste, no
      for(const q of r.Q){const v=q.N[1];if(q.buz&&q.k!=='X'&&v.s&&t-v.ya<1.1&&t>v.ya)par(lim(xb+OFF+130+M.v*(q.tg[0]-t)*.5,-hw+40,hw-40),yb+40,v.s===1?(t-v.ya>.2?'u':'o'):'x',1.05,-.6)}
      if(st.shh&&t-st.shh.t>=0&&t-st.shh.t<.9)for(const [x,y] of[[-hw*.62,M.yF-20],[hw*.25,M.yF-30],[hw*.66,M.yT+50]])par(x,y,'d',.85,x<xb?.8:-.8);
      if(r.fin!==undefined&&!r.luna&&t>r.fin)finOjos(g,r,t,par,sec)}
    if(!(r&&r.fin!==undefined&&!r.luna&&t>r.fin&&o.still))par((r?M.bx||M.xb:M.xb)+(p.x||0)*.8,(r?M.by||M.yb:M.yb)+(p.y||0)*.8-10,p.ojo,o.still?1.55:1,.6,p.rot||0);
    if(o.still)part(g);g.restore()},
  /* abajo: las palabras, solo la primera vez que sale cada cosa */
  over(g,V,o){const r=o.run;if(!r||!['play','pause'].includes(o.mode))return;const t=o.now,q=r.Q.find(q=>t<(q.tun&&q.sig?.tun&&q.tun.i<q.tun.n-1?q.tg[0]:q.tg.at(-1)+.55)&&t>q.ini-.9);
    if(r.L.lesson){cartel(g,V,t<r.tu-.2?'Mira a Don Plinio':t<r.tu+3?'¡Te toca!':'',V.H-Math.min(26,V.W*.056,V.H*.055)*(V.H<480?2.5:3.4));if(q)guia(g,V,q,t);return}
    if(!Core.set.guide)return;
    // cuántas veces ha salido ya cada cosa. Se cuenta una sola vez por q y no se guarda nada más
    const v=r.pre??={};for(const x of r.Q){if(x.i<=(v.ult??-1))continue;v.ult=x.i;const k=x.tun?(x.tun.i?null:'T'+x.k):x.k+(x.buz&&x.k!=='X'?'*':'');if(k){v[k]=(v[k]||0)+1;v.ok=v[k]<=(x.tun?2:k==='N'?3:k==='C'||k==='L'||k==='D'?2:k==='N*'||k==='X'?1:0)}x.pal=v.ok}
    if(q&&q.pal&&(!r.luna||t<r.luna.abre))guia(g,V,q,t)}
};
/* los finales, contados con puros ojos */
function finOjos(g,r,t,par,sec){const T=(t-r.fin)/r.fb,{xb,yb,hw}=M,id=r.L.id,k=Math.min(1,hw/260),en=(L)=>L.findLast(x=>T>=x[0]);
  const gui={ronda:[[0,'d',.6],[3.9,'d',0],[4.9,'d',.6],[8,'o',.6],[9,'p',1],[10,'',0],[12,'d',0],[12.75,'o',1],[13.4,'o',-1],[14,'u',0]],mojado:[[0,'d',-.6],[8,'z',0],[10,'o',0],[11,'p',0],[12,'x',0],[13,'o',0],[14,'',0],[14.9,'d',.8]],pico:[[0,'p',0],[1.2,'o',.6],[2,'d',.6],[4,'d',-1],[5,'d',.6],[6,'d',1],[7,'d',0],[8,'u',.6],[9,'o',.8],[10.2,'d',-.8],[12,'p',1],[13,'o',.8],[14,'z',0],[15,'d',0]],urgente:[[0,'x',0],[1.4,'o',.3],[8,'o',0],[10,'z',0],[11,'d',.9],[12,'o',0],[14,'d',0],[16,'u',0]]}[id];if(!gui)return;const [t0,e,mx]=en(gui)||gui[0];
  if(e)par(mez(xb,0,tr(T,0,2)),yb-10+(id==='mojado'&&T>8&&T<14?40:0)+(id==='urgente'&&T>16&&!calm?-10*Math.abs(Math.sin(T*3.14)):0),e,1.6,mx,id==='mojado'&&T>8&&T<14?Math.PI:0);
  if(id==='pico'&&T>8.6&&T<12.4)par(mez(hw,-hw,(T-8.6)/3.8),yb+110,'d',.8,-1);
  if(id==='urgente'&&T>=12)[[-.7,-120],[-.35,-150],[.1,-165],[.45,-140],[.75,-100],[-.8,20],[-.45,90],[.4,95],[.8,30]].forEach(([x,y],i)=>{const a=pop((T-12-i*.05)/.3);if(a>0)par(x*Math.min(hw,320),yb+y*k*1.15-(calm?0:7*Math.abs(Math.sin(T*3.14+i))),T<14||T>16?'u':'o',.95*a,-Math.sign(x)*.6)});
  for(const [id2,a,b,txt] of[['ronda',2,2.4,'¡toc!'],['ronda',2.5,3.1,'¡toc!'],['ronda',6,6.4,'¡toc!'],['ronda',6.5,7.1,'¡toc!'],['ronda',10,10.8,'¡PUM!'],['ronda',12,12.7,'¿Sí?'],['ronda',12.8,13.6,'¡Carta!'],['mojado',12,12.9,'¡ACHÚ!'],['mojado',14,14.8,'¡splash!'],['pico',0,1.2,'¡ÑIIIC!'],['pico',9,9.9,'¡PIIIP!'],['pico',14,14.9,'ash…'],['urgente',0,.9,'¡BUM!'],['urgente',12,13.8,'¡SORPRESA!'],['urgente',14,15.8,'oh. qué sorpresa.'],['urgente',18,20,'¡SORPRESA!']])if(id===id2&&T>=a&&T<b)grito(g,txt,0,yb-100*k-34,38,AMB,sale(T,a,b))}
/* cada nivel trae su color de letra (ink), pero kit/pagina.html no lo usa y 'Turno de noche' salía negro sobre negro */

/*hook*/
Core.pon(GbatU,{S,st,M,reparto,vacio,sinroce});
}
}
})();
(()=>{/* ================ copias ================ */
{
const DATA={}, BANCO={"m":{"v_tan":[34.8583,0.572,64,0.0],"v_poing0":[35.4803,0.722,53,0.0],"v_poing1":[36.2523,0.722,60,0.0],"v_pac":[37.0243,0.522,71,0.0],"v_rasca":[37.5963,0.222,0,0.0],"v_tolon":[37.8683,0.642,60,0.0],"v_ti":[38.5603,0.182,93,0.0],"v_tin":[38.7923,0.772,96,0.0],"v_mio":[39.6143,0.822,79,0.0],"v_truena":[40.4863,0.302,0,0.0],"v_gorro":[40.8383,0.422,0,0.0],"v_trastes":[41.3102,0.922,0,0.0],"v_miau":[42.2822,0.642,0,0.0],"v_Ajo0":[42.9742,0.788,59,0.054],"v_Ajo1":[43.8122,0.788,63,0.054],"v_Ajo2":[44.6502,0.788,67,0.054]}};
const MU={};
/* ===== mundo v (generado por mundos.py) ===== */
MU.v=(Core=>{
/* VALLE DE POR MEDIO. Ping-pong con un cencerro entre dos montañas.
   Regla de oído: el sonido del golpe de la tía dice cuándo llega, y lo último que se oye siempre cae un tiempo antes que tú.
     plana   "tan"                  · lámina en 1 · tú en 2
     globo   "poing" y un silbido   · lámina en 3 · tú en 4
     remate  rasca, rasca, "¡PAC!"  · sin lámina  · tú en 1
     campanita "ti-ti"              · tú un tiempo después del primer ti
   Tu golpe siempre tarda dos tiempos en regresar con ella. */
const DATA={demo:{len:0},partido:{len:0}}, BANCO=null;
const {osc,hiss,hz,calm}=Core;
/* ---------- sonidos ---------- */
/* silbido que dibuja la altura: de a sube a p, se queda colgado y cae a z */
function silba(t,d,a,p,z,v,cuelga=.16){
  const A=Core.ac,y=Math.max(t,A.currentTime),o=A.createOscillator(),o2=A.createOscillator(),g=A.createGain(),g2=A.createGain(),n=30,u0=.5-cuelga/2-.04,u1=u0+cuelga,m=u=>u<u0?a+(p-a)*(1-(1-u/u0)**2):u<u1?p+.28*Math.sin((u-u0)*d*36):p+(z-p)*((u-u1)/(1-u1))**1.9;
  o.type='sine';o2.type='sine';for(const [q,k] of[[o,1],[o2,2]]){q.frequency.setValueAtTime(hz(m(0))*k,y);for(let i=1;i<=n;i++)q.frequency.linearRampToValueAtTime(hz(m(i/n))*k,y+d*i/n)}
  g2.gain.value=.3;g.gain.setValueAtTime(0,y);g.gain.linearRampToValueAtTime(v,y+.09);g.gain.linearRampToValueAtTime(v*.75,y+d*.5);g.gain.linearRampToValueAtTime(v,y+d*.92);g.gain.linearRampToValueAtTime(0,y+d-.005);
  o.connect(g);o2.connect(g2).connect(g);g.connect(Core.bus);for(const q of[o,o2]){q.start(y);q.stop(y+d+.02)}
}
const voz=(t,k,m,v,d,seco)=>Core.silaba(t,k,m,v,d,seco);
const S={
  plana(t,m){Core.muestra(t,'tan',m,.66)},
  globo(t,m,mK,b){Core.muestra(t,m<57?'poing0':'poing1',m,.82);silba(t+.05,3*b-.05,m+12,m+24,mK+12,.1)},
  rasca(t,m,b){Core.muestra(t,'rasca',0,.55);Core.muestra(t+b/2,'rasca',0,.66);voz(t,m<61?'Ajo0':m<65?'Ajo1':'Ajo2',m,.46,Math.min(.3,b*.7))},
  remate(t,m){Core.muestra(t,'pac',m,.76)},
  tolon(t,m){Core.muestra(t,'tolon',m,.62)},
  ti(t,m){Core.muestra(t,'ti',m,1.25)},
  mega(t,m,b){Core.muestra(t,'poing0',m+12,.85);Core.muestra(t,'pac',m+24,.45);silba(t+.05,11*b-.05,m+12,m+36,72,.11,.1)},
  cuenta(t,m,k){Core.muestra(t,'tin',m,.55+k*.06);Core.muestra(t,'tan',m-12,.5+k*.06)},
  cachar(t,m){Core.muestra(t,'cachar',m,.4)},
  mio(t,m,v=1){Core.muestra(t,'mio',m,.5*v)},
  truena(t){Core.muestra(t,'truena',0,.5)},
  tilin(t,m){Core.muestra(t,'tin',m,.98)},
  // lo demás
  gorro(t){Core.muestra(t,'gorro',0,.6)}, nariz(t){Core.muestra(t,'gorro',0,.35);osc(t,900,{to:420,d:.14,g:.1,w:'triangle'})},
  fiu(t){hiss(t,.2,.13,'bandpass',900,1.4,2600);osc(t,520,{to:300,d:.16,g:.05,w:'triangle'})},
  cae(t,d){osc(t,1500,{to:260,sl:d,d,g:.045,a:.05,flat:1})}, trastes(t){Core.muestra(t,'trastes',0,.42)}, miau(t){Core.muestra(t,'miau',0,.5)},
  ring(t,v=1){for(let i=0;i<8;i++)Core.muestra(t+i/20,'ring',i%2?89:88,.34*v)}, pop(t){Core.muestra(t,'pop',0,.8)},
  dong(t,m,v=1){Core.muestra(t,'dong',m,.85*v)}, bip(t){for(const q of[0,.09])osc(t+q,2093,{d:.06,g:.05,w:'square'})}, tac(t){osc(t,1050,{to:760,sl:.03,d:.09,g:.22,w:'triangle'})}
}, AVISAN=['plana','globo','rasca','remate','tolon','ti','mega','cuenta'], TUYOS=['mio','truena','tilin'];
/* ---------- el partido se vuelve notas ---------- */
const NOM={p:'Planas',g:'Globos',r:'Remates',F:'El último',c:'La campanita'}, KL={p:1,g:3,F:11}, KH={p:2,g:4,r:1,F:12};
function jugada(r,e,auto){
  const {k,b,T,m}=e,q={...e,i:r.R.length,K:KL[k]?T+KL[k]*b:null,h:KH[k]?T+KH[k]*b:null},ev=(t,f)=>r.ev.push({t,f}),av=(t,d,n)=>r.avisos.push([t,d,n]);r.R.push(q);
  if(k==='p'){ev(T,z=>S.plana(z,m[0]));av(T,.25,'plana')}
  if(k==='g'){ev(T,z=>S.globo(z,m[0],m[1],b));av(T,.35,'globo')}
  if(k==='r'){r.ev.push({t:T-b-.14,justo:1,f:z=>S.rasca(z+.14,e.gr||60,b)});av(T-b,.2,'rasca');ev(T,z=>S.remate(z,m[0]));av(T,.25,'remate')}
  if(k==='x')ev(T,z=>S.cachar(z,m[0]));
  if(k==='F'){ev(T,z=>S.mega(z,m[0],b));av(T,.35,'mega');[94,91,88].forEach((n,j)=>{ev(T+(8+j)*b,z=>S.cuenta(z,n,j));av(T+(8+j)*b,.25,'cuenta')});ev(T+4.6*b,z=>S.bip(z));ev(T+5.6*b,z=>S.bip(z));
    // el despertador. No son avisos: ya no hay nada que tocar
    ev(T+14*b,z=>S.pop(z));for(let i=0;i<6;i++)ev(T+(14+i)*b+.03,z=>S.ring(z,[1,1,.8,.6,.5,.7][i]));ev(T+18*b,z=>S.tac(z));ev(T+19*b,z=>S.rasca(z,60,b));ev(T+20*b,z=>S.remate(z,72));ev(T+21*b,z=>{S.gorro(z);S.tilin(z+.02,89)});ev(T+22.3*b,z=>S.tac(z))}
  if(q.K){ev(q.K,z=>S.tolon(z,m[1]));av(q.K,.3,'tolón')}
  if(q.h){q.n={t:q.h,s:0,k,m:m[2],Q:q,group:NOM[k]};if(auto)q.n.auto=true;r.notes.push(q.n)}
  if(e.c){const [c,a,z1]=e.c;for(const o of[0,b/2]){ev(c+o,z=>S.ti(z,a));av(c+o,.09,'campanita')}q.cn={t:c+b,s:0,k:'c',m:z1,Q:q,group:NOM.c};if(auto)q.cn.auto=true;r.notes.push(q.cn)}
  return q;
}
const DUR={p:4,g:6,r:3,x:4};
function build(L){
  const r={notes:[],ev:[],avisos:[],R:[],secs:[],len:0,tail:.9};
  if(L.lesson){
    const b=.5,t0=0,W=L.van.split(' ');let x=4,j=0;const lin=[79,81,84,81,79,76];
    for(const w of W){const k=w[0],T=t0+x*b,h=T+KH[k]*b,c=w.includes('c')?T+b:w.includes('~')?h+b/2:0;if(j===L.demo)r.tu=T-b*(k==='r'?1:.5);
      jugada(r,{k,s:-1,b,T,fin:T+DUR[k]*b,m:[k==='g'?55:k==='r'?72:64,60,lin[j%6]],c:c?[c,91,96]:null,gr:60},j<L.demo);x+=DUR[k];j++}
    r.len=t0+x*b;Core.band(r.ev,Math.ceil(x/4),b,48);r.secs=[{t:0,b,n:x,st:'practica'}];
  }
  else{r.secs=L.data.secs;for(const e of L.data.E)jugada(r,e);r.len=L.data.len-.35;r.F=r.R.at(-1)}
  r.R.forEach((q,i)=>{q.sig=r.R[i+1]||null});return r;
}

/* ---------- dibujo ----------
   Cartel de turismo de los sesenta: colores planos, sol de anillos y línea gruesa. Unidades: las mismas del kit; origen al centro, al nivel del piso */
const INK='#23213f',NIE='#fff6e3',COR='#e8503a',MOS='#f5b82e',TUR='#4fb9c4',ARC='#e2804a',ROC='#94534b',ROC2='#7b4146',PEZ='#4a3b4e';
const f=(g,c,fn)=>{g.fillStyle=c;g.beginPath();fn();g.fill()}, l=(g,c,w,fn)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();fn();g.stroke()};
const t_=(g,c,w,fn)=>{g.beginPath();fn();g.fillStyle=c;g.fill();g.lineWidth=w;g.strokeStyle=INK;g.lineJoin='round';g.lineCap='round';g.stroke()};
const E=(g,c,x,y,a,b,r=0,w=4)=>w?t_(g,c,w,()=>g.ellipse(x,y,a,b,r,0,7)):f(g,c,()=>g.ellipse(x,y,a,b,r,0,7));
const tubo=(g,c,w,fn)=>{l(g,INK,w+7,fn);l(g,c,w,fn)};
const lim=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), sua=x=>{x=lim(x);return x*x*(3-2*x)}, mz=(a,b,u)=>a+(b-a)*u;
const mezcla=(a,b,u)=>u<=0?a:u>=1?b:'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-u)+parseInt(b.slice(i,i+2),16)*u).toString(16).padStart(2,'0')).join('');
/* la luz avanza con el partido: mañana, tarde, ocaso */
const LUZ=[
  {a0:'#58bfc6',a1:'#83d2cb',a2:'#b7e4cd',a3:'#f8eec4',sol:'#fffbe6',lejos:'#86b9bd',cerca:'#3f8a90',pasto:'#74ad55',pasto2:'#5a9850',casa:'#fff0d2'},
  {a0:'#ef9a4e',a1:'#f5b465',a2:'#fbcc82',a3:'#ffe8b0',sol:'#fffbe6',lejos:'#d89272',cerca:'#a65f55',pasto:'#94a347',pasto2:'#7c8d42',casa:'#ffe9c4'},
  {a0:'#40407f',a1:'#7b4b8c',a2:'#cf5f7d',a3:'#f5976d',sol:'#ffe08a',lejos:'#74508e',cerca:'#3f3569',pasto:'#44705f',pasto2:'#355b55',casa:'#e9c3b4'}];
const luz=u=>{const i=Math.min(1,Math.floor(u)),v=u-i,o={};for(const k in LUZ[0])o[k]=mezcla(LUZ[i][k],LUZ[i+1][k],v);return o};
/* el cencerro. k tamaño, rot giro, (dir,es): se estira es veces hacia dir; ba: badajo */
function cencerro(g,x,y,o={}){
  g.save();g.translate(x,y);const k=o.k||1;if(o.es){g.rotate(o.dir||0);g.scale(1+o.es,1-o.es*.62);g.rotate(-(o.dir||0))}g.rotate(o.rot||0);g.scale(k,k);
  l(g,INK,9,()=>g.arc(0,-15,7,Math.PI,0));l(g,COR,4,()=>g.arc(0,-15,7,Math.PI,0));
  const b=(o.ba||0)*7;E(g,'#c9d3da',b,18,5.5,5.5,0,3.4);
  t_(g,MOS,4.4,()=>{g.moveTo(-10,-14);g.quadraticCurveTo(0,-19,10,-14);g.lineTo(18,13);g.quadraticCurveTo(0,20,-18,13);g.closePath()});
  f(g,'#d88f22',()=>{g.moveTo(5,-14.5);g.lineTo(9,-13);g.lineTo(16,12.5);g.quadraticCurveTo(11,14.4,6,15)});f(g,'#fff0b0',()=>g.ellipse(-7,-1,2.6,8,.2,0,7));l(g,INK,2.6,()=>{g.moveTo(-15.5,6);g.quadraticCurveTo(0,12,15.5,6)});g.restore();
}
/* la campanita: un cascabel con moño */
function campanita(g,x,y,rot=0,k=1){g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);E(g,'#ffe489',0,1,9.5,9.5,0,3.8);l(g,INK,2.8,()=>{g.moveTo(-6,3);g.lineTo(6,3)});E(g,INK,0,6,1.9,1.9,0,0);E(g,'#fffbe0',-3.6,-2.6,2.2,2.8,.5,0);
  for(const e of[-1,1])t_(g,'#ff7f9f',3,()=>{g.moveTo(0,-8);g.lineTo(e*9,-14);g.lineTo(e*9,-4);g.closePath()});E(g,'#ff7f9f',0,-8.5,2.8,2.8,0,2.6);g.restore()}
/* cuerno: anillos encimados */
function cuerno(g,P,r0,r1,n,c){for(let i=n;i>=0;i--){const u=i/n,a=1-u,x=a*a*a*P[0][0]+3*a*a*u*P[1][0]+3*a*u*u*P[2][0]+u*u*u*P[3][0],y=a*a*a*P[0][1]+3*a*a*u*P[1][1]+3*a*u*u*P[2][1]+u*u*u*P[3][1],r=r0+(r1-r0)*u;E(g,i%2?c:'#eccb8f',x,y,r,r,0,3.4)}}
/* Tía Risco, de cuerpo entero, mirando a la derecha.
   cab: giro de la cabeza · ag: agachada · ras: fase de la pezuña que rasca (null si no) · pose: lima, revista, nada, siesta, mira · hoja: pasa la página */
function tia(g,sec,o={}){
  const cab=o.cab||0,p=o.pose||'nada',br=calm?0:Math.sin(sec*2)*1.5,wo=calm?0:Math.sin(sec*1.4)*3,Y=(o.ag||0)*13+br;
  for(const [i,x] of[[0,-52],[1,-30],[2,18],[3,42]]){if(i===3&&p==='lima')continue;const r=i===3&&o.ras!=null,d=r?-Math.sin(o.ras*6.283)*15+7:0,z=r?Math.max(0,Math.cos(o.ras*6.283))*7:0;l(g,INK,17,()=>{g.moveTo(x,-42+Y);g.lineTo(x+d,-8-z)});l(g,'#978a97',9,()=>{g.moveTo(x,-42+Y);g.lineTo(x+d,-8-z)});t_(g,PEZ,3.6,()=>g.roundRect(x+d-10,-12-z,20,13,4))}
  if(p==='revista'){l(g,INK,8,()=>{g.moveTo(104,-2);g.lineTo(104,-66);g.moveTo(94,-1);g.lineTo(114,-1)});l(g,'#c98a4b',3,()=>{g.moveTo(104,-3);g.lineTo(104,-66)});g.save();g.translate(104,-92);g.rotate(.2);t_(g,NIE,4,()=>{g.moveTo(0,-30);g.quadraticCurveTo(-12,-36,-25,-27);g.lineTo(-25,31);g.quadraticCurveTo(-12,23,0,30)});l(g,'#b9b3c4',2.4,()=>{for(const y of[-14,-4,6,16]){g.moveTo(-19,y-2);g.lineTo(-6,y-4)}});
    if(o.hoja>0&&o.hoja<1){const h=Math.cos(o.hoja*Math.PI);t_(g,'#fffdf4',3.4,()=>{g.moveTo(0,-30);g.quadraticCurveTo(-12*h,-46,-24*h,-36);g.lineTo(-24*h,24);g.quadraticCurveTo(-12*h,16,0,30)})}t_(g,COR,4,()=>g.roundRect(-2,-34,9,67,3));g.restore()}
  t_(g,NIE,4.5,()=>{g.moveTo(-86,-104+Y);g.quadraticCurveTo(-112,-118+wo+Y,-104,-94+Y);g.quadraticCurveTo(-98,-84+Y,-82,-88+Y)});
  g.save();g.translate(0,Y);
  t_(g,NIE,5.5,()=>{g.moveTo(-84,-96);g.bezierCurveTo(-84,-140,-20,-148,18,-138);g.bezierCurveTo(58,-134,74,-104,68,-70);for(const [x,y] of[[60,-34],[48,-46],[38,-26],[24,-42],[10,-22],[-4,-40],[-18,-22],[-32,-40],[-46,-24],[-58,-42],[-72,-30],[-78,-56]])g.lineTo(x,y);g.closePath()});
  l(g,'#e6d5c6',4,()=>{for(const [x,y] of[[-60,-66],[-32,-58],[-4,-62],[-66,-92],[40,-66]]){g.moveTo(x-8,y-6);g.quadraticCurveTo(x,y+7,x+9,y-5)}});
  // suéter de club: rayas y nada de humildad
  const M=()=>{g.moveTo(-56,-132);g.quadraticCurveTo(-20,-150,14,-139);g.lineTo(18,-80);g.quadraticCurveTo(-18,-68,-54,-82);g.closePath()};
  t_(g,'#2f6f86',4.5,M);g.save();g.beginPath();M();g.clip();for(const [y,c,w] of[[-116,NIE,8],[-104,COR,6],[-93,NIE,4]])l(g,c,w,()=>{g.moveTo(-62,y+3);g.quadraticCurveTo(-20,y-10,24,y-1)});g.restore();
  if(p==='lima'){tubo(g,'#978a97',9,()=>{g.moveTo(44,-54);g.quadraticCurveTo(84,-46,100,-80)});g.save();g.translate(104,-92);g.rotate(.2);t_(g,PEZ,4,()=>g.roundRect(-14,-13,27,25,6));l(g,'#8a7488',3,()=>{g.moveTo(-8,-7);g.lineTo(6,-7)});g.restore()}
  // cabeza
  g.save();g.translate(50,-126);g.rotate(cab);
  t_(g,NIE,5,()=>{g.moveTo(-22,34);g.quadraticCurveTo(-28,-18,-8,-40);g.lineTo(34,-24);g.quadraticCurveTo(34,14,24,28);for(const [x,y] of[[18,58],[8,40],[0,62],[-8,40]])g.lineTo(x,y);g.closePath()});
  cuerno(g,[[-2,-66],[-26,-128],[-98,-116],[-86,-44]],13,7,21,'#c98d45');
  t_(g,'#f3dcd3',4,()=>{g.moveTo(-6,-44);g.quadraticCurveTo(-38,-44,-40,-28+wo*.6);g.quadraticCurveTo(-22,-22,-4,-32)});
  const b=o.b||0;t_(g,'#f3e6da',4.5,()=>{g.moveTo(26,-18+b*13);g.quadraticCurveTo(24,22+b*10,44+wo*.7-cab*18,46+b*8);g.quadraticCurveTo(46,20,60,-8+b*12)});
  if(b>.05)t_(g,'#7a1838',4.5,()=>{g.moveTo(24,-22);g.lineTo(70,-22);g.quadraticCurveTo(68,-4+b*17,44,-4+b*18);g.quadraticCurveTo(26,-6+b*14,24,-22)});
  t_(g,NIE,5,()=>{g.moveTo(-14,-40);g.bezierCurveTo(-14,-78,34,-82,42,-58);g.bezierCurveTo(56,-54,78,-48,78,-32);g.bezierCurveTo(78,-18,56,-15,38,-17);g.bezierCurveTo(12,-10,-12,-14,-14,-40)});f(g,'#ffb79c',()=>g.ellipse(16,-28,9,5.5,0,0,7));
  E(g,INK,68,-37,4.5,3.4,-.4,0);if(b<=.05)l(g,INK,3.6,()=>{g.moveTo(74,-22);g.quadraticCurveTo(62,-20,52,-23)});cuerno(g,[[12,-72],[-6,-140],[-80,-138],[-76,-62]],14.5,7.5,22,'#dca250');
  // la lima va hasta adelante: la trae mordida del mango
  if(p==='lima'){const v=(calm||o.quieta)?0:Math.sin(sec*9)*11;g.save();g.translate(70,-20);g.rotate(-.12-cab*.8);t_(g,'#d6e3e6',3.8,()=>g.roundRect(-6,6+v*.55,13,62,4));l(g,'#8fa5ae',2,()=>{for(let y=24;y<62;y+=6){g.moveTo(-3,y+v*.55);g.lineTo(4,y+3+v*.55)}});t_(g,COR,3.8,()=>g.roundRect(-6,-8+v*.55,13,22,5));g.restore();
    // el polvito que suelta la pezuña
    if(!calm&&!o.quieta)for(let k=0;k<4;k++){const u=(sec*1.4+k/4)%1;g.save();g.globalAlpha*=1-u;E(g,'#fff',62-u*10+k*3,42+u*34,2.6,2.6,0,1.8);g.restore()}}
  if(p==='mira'){E(g,'#fff',27,-52,13,14,0,4);E(g,INK,28,-51,5,5.6,0,0);E(g,'#fff',29.500,-53.500,1.6,1.6,0,0);l(g,INK,6,()=>{g.moveTo(12,-73);g.quadraticCurveTo(24,-82,40,-73)});t_(g,MOS,3.6,()=>{g.moveTo(-10,-70);g.quadraticCurveTo(16,-92,40,-74);g.lineTo(38,-86);g.quadraticCurveTo(14,-102,-12,-82);g.closePath()})}
  else if(p==='siesta'){t_(g,MOS,4,()=>{g.moveTo(-13,-54);g.lineTo(10,-66);g.quadraticCurveTo(26,-72,41,-61);g.quadraticCurveTo(44,-44,28,-42);g.quadraticCurveTo(14,-41,8,-50);g.lineTo(-14,-42);g.closePath()});l(g,INK,3.2,()=>{g.arc(26,-58,7,.3,Math.PI-.3);g.moveTo(20,-50.500);g.lineTo(18,-47);g.moveTo(26,-50);g.lineTo(26,-46);g.moveTo(32,-51);g.lineTo(34,-47.500)})}
  else{l(g,INK,4.6,()=>{g.moveTo(16,-53);g.quadraticCurveTo(26,-48,37,-52)});l(g,INK,3,()=>{g.moveTo(35,-51);g.lineTo(40,-47);g.moveTo(29,-50);g.lineTo(31,-45)});l(g,INK,6,()=>{g.moveTo(12,-70-(o.ce||0)*6);g.quadraticCurveTo(24,-77-(o.ce||0)*7,38,-69-(o.ce||0)*3)});
    if(p==='revista')l(g,COR,3.6,()=>{g.moveTo(18,-46);g.arc(28,-46,10,Math.PI,0,true);g.closePath();g.moveTo(18,-46);g.lineTo(-4,-44)})}
  g.restore();g.restore();
  if(p==='siesta'&&!calm&&!o.quieta){const u=(sec*.6)%1;g.save();g.globalAlpha*=Math.sin(u*Math.PI);g.fillStyle=NIE;g.strokeStyle=INK;g.lineWidth=6;g.font=`400 ${20+u*10}px Shrikhand,Georgia,serif`;g.textAlign='center';g.strokeText('z',118+u*16,-206-u*34);g.fillText('z',118+u*16,-206-u*34);g.restore()}
}
/* ojo de cabra: pupila acostada que sigue al cencerro */
function ojo(g,x,y,r,m,sec,mx,my){if(m>0){l(g,INK,4.4,()=>g.arc(x,y+2,r*.72,Math.PI+.25,-.25));return}E(g,'#fff',x,y,r,r*1.06,0,3.6);if(m<0){l(g,INK,3,()=>{for(let a=0;a<11;a+=.4){const q=r*.06*a;g.lineTo(x+Math.cos(a+sec*9)*q,y+Math.sin(a+sec*9)*q)}});return}if(sec%3.7<.1){l(g,INK,4,()=>{g.moveTo(x-r*.6,y);g.lineTo(x+r*.6,y)});return}f(g,INK,()=>g.roundRect(x+mx*r*.36-r*.52,y+my*r*.42-r*.27,r*1.04,r*.58,r*.27))}
/* Pico: eres tú. En su propio dibujo mira a la derecha y se voltea al pintarla.
   cab: giro de la cabeza (- atrás, + golpe) · rec: agachada · cor: fase al correr (null quieta) · gor: qué tan metido trae el gorro · mood · gx: voltereta · nar: nariz roja */
function pico(g,sec,o={}){
  const m=o.mood||0,br=calm?0:Math.sin(sec*3)*1.2,cab=o.cab||0,rec=o.rec||0;g.save();g.translate(0,-(o.sal||0));g.scale(-(o.gx??1),1);
  [[-18,0],[-7,1],[10,0],[20,1]].forEach(([x,k])=>{const F=o.cor!=null?o.cor+k*Math.PI:null,d=F!=null?Math.sin(F)*11:m<0?(x>0?6:-6):0,z=F!=null?Math.max(0,Math.cos(F))*8:0;l(g,INK,13,()=>{g.moveTo(x,-28+rec*7);g.lineTo(x+d,-6-z)});l(g,'#a897a8',6,()=>{g.moveTo(x,-28+rec*7);g.lineTo(x+d,-6-z)});l(g,NIE,5,()=>{g.moveTo(x+d-4,-15-z);g.lineTo(x+d+4,-15-z)});t_(g,PEZ,3,()=>g.roundRect(x+d-6.5,-9-z,13,9.5,3))});
  g.save();g.translate(0,rec*8);t_(g,NIE,4,()=>{g.moveTo(-28,-48);g.quadraticCurveTo(-46,-64+(calm?0:Math.sin(sec*9)*(m>0?7:2)),-40,-42);g.quadraticCurveTo(-36,-36,-27,-38)});
  E(g,NIE,0,-38,33*(1+rec*.1),(23+br)*(1-rec*.1),0,5);l(g,'#e6d5c6',3.5,()=>{g.arc(-10,-38,8,.3,2.6);g.moveTo(8,-30);g.arc(2,-32,7,.3,2.6)});g.restore();
  g.save();g.translate(22-rec*6,-72+br+rec*10);g.rotate(cab+(m<0&&!calm?Math.sin(sec*30)*.03:0));
  // el cuello, y la bufanda con dos vueltas alrededor: la punta sale del nudo y se va con el viento
  const vb=calm?0:Math.sin(sec*5)*4-cab*14;t_(g,MOS,4.5,()=>{g.moveTo(-24,14);g.quadraticCurveTo(-40-vb*.5,16,-52-vb,28+vb*.4);g.lineTo(-46-vb,42+vb*.4);g.quadraticCurveTo(-34-vb*.4,32,-20,30)});l(g,NIE,3,()=>{g.moveTo(-43-vb,24+vb*.3);g.lineTo(-37-vb,36+vb*.3)});
  t_(g,NIE,4.5,()=>{g.moveTo(-24,2);g.lineTo(24,8);g.lineTo(27,36);g.lineTo(-27,34);g.closePath()});
  t_(g,MOS,4.5,()=>{g.moveTo(-29,14);g.quadraticCurveTo(-33,22,-27,33);g.quadraticCurveTo(2,49,29,33);g.quadraticCurveTo(35,24,30,15);g.quadraticCurveTo(2,33,-29,14)});l(g,'#d99a22',3.4,()=>{g.moveTo(-28,24);g.quadraticCurveTo(2,41,30,24)});l(g,NIE,3,()=>{for(const [x,y] of[[-14,24],[6,29],[22,24]]){g.moveTo(x,y);g.lineTo(x-1,y+13)}});
  E(g,MOS,-25,23,7.5,8.5,.2,4);
  t_(g,'#f3dcd3',4,()=>{g.moveTo(-20,-6);g.quadraticCurveTo(-50,-2-cab*16,-46,16-cab*18);g.quadraticCurveTo(-28,18,-16,8)});
  const b=o.b||0;if(b>.05){t_(g,'#7a1838',4,()=>{g.moveTo(8,8);g.lineTo(44,8);g.quadraticCurveTo(42,16+b*18,26,17+b*18);g.quadraticCurveTo(10,16+b*13,8,8)});if(b>.3)f(g,'#ff8a8a',()=>g.ellipse(28,14+b*10,8,4,0,0,7))}
  t_(g,NIE,5,()=>{g.moveTo(-26,0);g.bezierCurveTo(-28,-38,26,-40,30,-12);g.bezierCurveTo(42,-10,52,-6,52,4);g.bezierCurveTo(52,16,36,17,24,15);g.bezierCurveTo(2,22,-24,20,-26,0)});f(g,'#ffb79c',()=>g.ellipse(2,8,7.5,4.6,0,0,7));
  if(o.nar)E(g,'#ff5a4a',47,2,8.5,8.5,0,3.6);else E(g,INK,45,1,3.4,2.8,0,0);
  if(o.dor)l(g,INK,4.4,()=>{g.arc(18,-13,8,.25,Math.PI-.25);g.moveTo(11,-5);g.lineTo(9,-1);g.moveTo(18,-4);g.lineTo(18,0);g.moveTo(25,-5);g.lineTo(27,-1)});else ojo(g,18,-10,9.5,m,sec,o.mx||0,o.my||0);if(m===0&&o.con)l(g,INK,4.6,()=>{g.moveTo(8,-25);g.lineTo(27,-19)});
  // el gorro: cuando le pega el cencerro, baja hasta tapar los ojos
  const q=o.gor||0;g.translate(q*4,q*23);g.scale(1+q*.1,1-q*.12);
  t_(g,COR,4.5,()=>{g.moveTo(-28,-13);g.bezierCurveTo(-30,-56,22,-58,27,-22);g.quadraticCurveTo(0,-32,-28,-13)});tubo(g,NIE,5,()=>{g.moveTo(-27,-14);g.quadraticCurveTo(0,-34,26,-22)});for(const [x,y] of[[-14,-38],[8,-42]])t_(g,'#dca250',3.4,()=>{g.moveTo(x-5,y+6);g.quadraticCurveTo(x-6,y-5,x+1,y-9);g.quadraticCurveTo(x+6,y-3,x+6,y+4)});E(g,NIE,-6-cab*9,-55-q*3,9.5,9.5-q*2,0,4.5);if(o.enc){g.scale(-1,1);o.enc(g)}g.restore();g.restore();
}
/* Bruno lleva la cuenta, a su manera. ca: [izquierda, derecha], vu: 0..1 volteando las tarjetas, mx: hacia dónde mira */
function bruno(g,sec,o={}){
  const mx=(o.mx||0)*4,vu=o.vu??1,sy=Math.abs(Math.cos(Math.min(1,vu)*Math.PI));
  // silla de juez
  if(!o.real){l(g,INK,10,()=>{for(const e of[-1,1]){g.moveTo(e*20,-6);g.lineTo(e*46,190)}g.moveTo(-27,40);g.lineTo(27,40)});l(g,NIE,4.4,()=>{for(const e of[-1,1]){g.moveTo(e*20,-6);g.lineTo(e*46,190)}g.moveTo(-27,40);g.lineTo(27,40)});t_(g,COR,4.4,()=>g.roundRect(-28,-8,56,11,4))}
  E(g,'#a86c3f',0,-28,23,24,0,4.5);E(g,'#ecc598',0,-22,13,15,0,0);for(const x of[-11,11])E(g,'#7a4a2b',x,-1,9.5,5.5,0,3.6);
  E(g,'#a86c3f',0,-57,20,17,0,4.5);for(const x of[-14,14])E(g,'#a86c3f',x,-70,6,6,0,3.6);E(g,'#ecc598',mx*1.2,-51,9.5,6.5,0,0);t_(g,NIE,4,()=>{g.moveTo(-19,-64);g.quadraticCurveTo(0,-90,19,-64);g.quadraticCurveTo(0,-70,-19,-64)});t_(g,'#2f6f86',3.6,()=>g.ellipse(mx*2,-64,16,4.6,0,0,7));
  for(const e of[-1,1])E(g,INK,e*7+mx,-57,2.5,3.1,0,0);E(g,INK,mx*1.6,-53,3.2,2.4,0,0);l(g,INK,2.6,()=>{g.moveTo(mx-4,-47);g.lineTo(mx+4,-47)});
  if(o.ca)for(const e of[-1,1]){const x=e*50,T=o.ca[e<0?0:1];tubo(g,'#a86c3f',6,()=>{g.moveTo(e*17,-34);g.quadraticCurveTo(e*30,-22,x-e*8,-26)});g.save();g.translate(x,-46);g.rotate(e*.06);g.scale(1,Math.max(.06,sy));t_(g,NIE,4.4,()=>g.roundRect(-25,-19,50,38,5));l(g,'#d9cdbb',2,()=>{g.moveTo(-23,0);g.lineTo(23,0)});g.fillStyle=e<0?'#2f6f86':COR;let z=25;g.font=`400 ${z}px Shrikhand,Georgia,serif`;const w=g.measureText(T).width;if(w>42)g.font=`400 ${z*42/w}px Shrikhand,Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(T,0,1.5);g.restore()}
}
/* un vecino: cabecita con gorro de dormir. Todos traen el mismo, todo el día, y nadie lo comenta */
function vecino(g,x,y,o={}){g.save();g.translate(x,y);g.scale(o.k||.62,o.k||.62);const e=o.en||0;for(const q of[-1,1])E(g,'#c08a5a',q*6,-7,3.2,3.2,0,2);E(g,'#d8a26c',0,0,8.5,8,0,2.6);for(const q of[-1,1])E(g,INK,q*3+(o.mx||0)*1.6,-.5+(o.my||0)*1.6,1.35,1.7,0,0);if(e)l(g,INK,2,()=>{g.moveTo(-6,-5.500);g.lineTo(-1.500,-3);g.moveTo(6,-5.500);g.lineTo(1.500,-3)});if(e>1){E(g,'#7a1838',0,4,3,2.4,0,1.6)}else l(g,INK,1.7,()=>{e?g.arc(0,6.5,2.6,Math.PI+.4,-.4):g.arc(0,2.6,2.2,.4,Math.PI-.4)});
  t_(g,'#7fa7d8',2.4,()=>{g.moveTo(-8.500,-4);g.quadraticCurveTo(-4,-16,11,-14);g.quadraticCurveTo(8,-9,8.500,-4);g.closePath()});g.restore()}
/* el pueblo. Origen: al centro, sobre el pasto. sq: cuánto se aplasta la casa de la lámina · n: cuántos golpes lleva · to: null o el ángulo de la campana en su torre */
const TECHO=[10,-45], TORRE=[-42,-66], T2=[[56,-47],[91,-35]], CHIM=[-4,-52];
function casa(g,x,w,h,c,te,L,noche){t_(g,c,3.6,()=>g.rect(x-w/2,-h,w,h));t_(g,te,3.6,()=>{g.moveTo(x-w/2-5,-h+1);g.lineTo(x,-h-w*.42);g.lineTo(x+w/2+5,-h+1);g.closePath()})}
function pueblo(g,sec,o){
  const {n=0,sq=0,mx=0,my=0,L,noche=0,fel}=o,vid=noche>.4?'#ffd76a':'#38405f',hop=(calm?0:(o.brinco||0)*5);
  const en=x=>x,vent=(x,y,w,h,on)=>t_(g,on?'#ffd76a':vid,2.6,()=>g.rect(x-w/2,y-h/2,w,h));
  g.save();g.translate(0,-hop);
  // iglesia sin campana
  casa(g,-66,34,25,L.casa,COR);vent(-66,-13,9,11);if(n>13)vecino(g,-66,-13,{en:en(1),mx,my});
  t_(g,L.casa,3.8,()=>g.rect(-54,-82,24,82));t_(g,mezcla('#4d5f86','#2a2a4c',noche),3,()=>{g.moveTo(-50,-53);g.lineTo(-50,-70);g.arc(-42,-70,8,Math.PI,0);g.lineTo(-34,-53);g.closePath()});t_(g,'#2f6f86',3.8,()=>{g.moveTo(-58,-81);g.lineTo(-42,-114);g.lineTo(-26,-81);g.closePath()});l(g,INK,3,()=>{g.moveTo(-42,-114);g.lineTo(-42,-124);g.moveTo(-46,-120);g.lineTo(-38,-120)});
  if(o.to!=null){g.save();g.translate(-42,-75);g.rotate(o.to);cencerro(g,0,13,{k:.62,ba:-o.to*1.4});g.restore()}
  E(g,NIE,-42,-38,6.500,6.500,0,2.6);l(g,INK,1.8,()=>{const a=calm?-1.2:-sec*.9;g.moveTo(-42+Math.cos(a)*4.600,-38+Math.sin(a)*4.600);g.lineTo(-42,-38);g.lineTo(-42+Math.cos(a*.083+2)*3,-38+Math.sin(a*.083+2)*3)});
  if(!o.sinLetrero){g.save();g.translate(-42,-15);g.rotate(o.letrero??-.05);g.scale(o.gr||1,o.gr||1);t_(g,NIE,2.8,()=>g.rect(-23,-12,46,24));g.textAlign='center';g.textBaseline='middle';for(const [T,c,y] of[['SE BUSCA',COR,-4.500],['campana',INK,5.500]]){g.font='400 10px Shrikhand,Georgia,serif';g.fillStyle=c;g.save();g.translate(0,y);const k=Math.min(1,39/g.measureText(T).width);g.scale(k,k);g.fillText(T,0,0);g.restore()}g.restore()}
  // vecinos de la derecha
  {const c=mezcla('#f4f6f2',L.casa,.35);t_(g,c,3.6,()=>g.rect(40,-34,32,34));f(g,mezcla('#7fb3d8','#4a5c96',noche*.6),()=>g.rect(41.800,-8,28.400,6));t_(g,mezcla('#7fb3d8','#4a5c96',noche*.6),3.6,()=>{g.moveTo(37,-33);g.lineTo(47,-48);g.lineTo(65,-48);g.lineTo(75,-33);g.closePath()});t_(g,c,3.4,()=>g.rect(47,-55,18,8))}vent(56,-18,11,12);if(n>10)vecino(g,56,-17,{en:en(n>16?2:1),mx,my});
  casa(g,91,28,24,L.casa,COR);vent(91,-12,10,10);if(n>18)vecino(g,91,-11,{en:en(1),mx,my});
  // la casa del techo de lámina: aguanta todo el partido
  g.save();g.translate(10,0);g.scale(1+sq*.28,1-sq*.34);g.translate(-10,0);
  if(noche<.99||n<28){t_(g,ROC,3,()=>g.rect(-10,-60,9,18))}
  t_(g,mezcla('#ffd98f',L.casa,.35),3.8,()=>g.rect(-14,-33,48,33));t_(g,'#7a4a2b',2.8,()=>g.rect(20,-18,9,18));
  const ab=n>=3&&n<9||n>=12,cierra=n>=9&&n<12;t_(g,n>0?'#ffd76a':vid,2.8,()=>g.rect(-7,-24,17,15));
  if(ab||cierra&&o.dt<.42){g.save();g.beginPath();g.rect(-14,-46,34,36.500);g.clip();vecino(g,1.500,-14+(calm?0:Math.min(0,-sq*6)),{k:.88,en:en(n<4?0:n<7?1:2),mx,my});g.restore();if(n>=6&&n<9){const p=calm?0:Math.sin(sec*16)*3;l(g,INK,6,()=>{g.moveTo(10,-13);g.lineTo(16,-24+p)});l(g,'#d8a26c',2.6,()=>{g.moveTo(10,-13);g.lineTo(16,-24+p)});E(g,'#d8a26c',16,-26+p,3.6,3.6,0,2.2)}}
  const po=ab?1:cierra?(o.dt<.42?1:0):0;for(const e of[-1,1])t_(g,'#3f8a90',2.6,()=>{const a=1.5+e*8.500;po?g.rect(a+(e>0?0:-6.500),-25,6.500,17):g.rect(e>0?1.500:-7,-24,8.500,15)});
  if(n>=20&&n<30){t_(g,NIE,2.4,()=>g.rect(-11,-7,25,0.1));g.save();g.translate(28,-24);g.rotate(calm?-.1:-.1+Math.sin(sec*6)*.12);l(g,INK,3.4,()=>{g.moveTo(0,8);g.lineTo(0,-16)});t_(g,'#fff',2.6,()=>g.rect(0,-17,15,10));g.restore()}
  // la lámina, cada vez más abollada
  t_(g,'#c4d3d8',3.8,()=>{g.moveTo(-21,-31);g.lineTo(-13,-46);const a=Math.min(6,n*.45);for(let i=1;i<5;i++)g.lineTo(-13+i*9.200,-46+(i===2||i===3?a:a*.25)*(i%2?1:.55));g.lineTo(33,-46);g.lineTo(41,-31);g.closePath()});l(g,'#8fa5ae',2.2,()=>{for(let x=-10;x<=30;x+=8){g.moveTo(x,-41+Math.min(3,n*.2));g.lineTo(x+(x-10)*.16,-34)}});
  if(n>=16){g.save();g.translate(10,-48+sq*9);g.scale(1+sq*.2,1-sq*.5);t_(g,'#f7b7c6',3,()=>g.roundRect(-20,-9,40,12,6));l(g,'#e08aa0',2,()=>{g.moveTo(-8,-6);g.lineTo(-8,0);g.moveTo(6,-6);g.lineTo(6,0)});g.restore()}
  g.restore();g.restore();
}
const pino=(g,x,y,k,c)=>f(g,c,()=>{for(const [a,b,h] of[[13,0,20],[10,-12,19],[7,-23,18]]){g.moveTo(x-a*k,y+b*k);g.lineTo(x,y+(b-h)*k);g.lineTo(x+a*k,y+b*k)}});
/* un risco con cancha de arcilla arriba. x,y: la orilla; e: 1 viene de la izquierda, -1 de la derecha */
function risco(g,x,y,e,hw,H,noche){const X=q=>x+e*q,c1=mezcla(ROC,'#5a3a5c',noche),c2=mezcla(ROC2,'#48304f',noche),W=hw+60;
  t_(g,c1,5.5,()=>{g.moveTo(X(-W),y+6);g.lineTo(X(-1),y+6);g.lineTo(X(-10),y+28);g.lineTo(X(-34),y+44);g.lineTo(X(-30),y+72);g.lineTo(X(-46),y+104);g.lineTo(X(-36),y+150);g.lineTo(X(-52),y+200);g.lineTo(X(-44),H+20);g.lineTo(X(-W),H+20);g.closePath()});
  f(g,c2,()=>{g.moveTo(X(-26),y+14);g.lineTo(X(-12),y+28);g.lineTo(X(-36),y+42);g.lineTo(X(-60),y+24);g.moveTo(X(-90),y+40);g.lineTo(X(-48),y+76);g.lineTo(X(-52),y+104);g.lineTo(X(-104),y+92);g.moveTo(X(-150),y+18);g.lineTo(X(-118),y+52);g.lineTo(X(-168),y+88);g.moveTo(X(-60),y+140);g.lineTo(X(-42),y+158);g.lineTo(X(-86),y+196)});
  for(let q=230;q<W;q+=130)f(g,c2,()=>{g.moveTo(X(-q),y+22);g.lineTo(X(-q+34),y+58);g.lineTo(X(-q-20),y+104);g.lineTo(X(-q-44),y+52)});
  const a=mezcla(ARC,'#b3576a',noche*.8);t_(g,a,5.5,()=>{g.moveTo(X(-W),y-10);g.lineTo(X(-10),y-10);g.quadraticCurveTo(X(3),y-4,X(0),y+8);g.lineTo(X(-W),y+8);g.closePath()});l(g,NIE,4,()=>{g.moveTo(X(-W),y-3);g.lineTo(X(-14),y-3)});l(g,NIE,4,()=>{g.moveTo(X(-19),y-7);g.lineTo(X(-14),y+3)})}

/* ---------- lo que era de verdad ----------
   La misma oveja, el mismo despertador y la misma merienda del segundo sueño */
const REAL={a0:'#c9d8dc',a1:'#d6e0de',a2:'#e4e8dd',lj:'#aebd9f',lc:'#9cad8c',pa:'#9aad7b',pa2:'#879a69',ln:'#ebe3d5',ls:'#cdc2b1'};
const rueda=(g,x,y,a,b,n,h=.2,r=0)=>{for(let i=0;i<=n;i++){const q=r+i*6.28319/n,m=q-3.14159/n,k=1/Math.cos(3.14159/n)+h*2;i?g.quadraticCurveTo(x+Math.cos(m)*a*k,y+Math.sin(m)*b*k,x+Math.cos(q)*a,y+Math.sin(q)*b):g.moveTo(x+Math.cos(q)*a,y+Math.sin(q)*b)}g.closePath()};
const ojito=(g,x,y,a,w=3.4,c=INK)=>l(g,c,w,()=>{g.moveTo(x-a,y);g.quadraticCurveTo(x,y+a*.95,x+a,y);g.moveTo(x-a*.55,y+a*.42);g.lineTo(x-a*.75,y+a*.95);g.moveTo(x+a*.55,y+a*.42);g.lineTo(x+a*.75,y+a*.95)});
function dormilona(g,x,y,k,c,cc,o={}){
  g.save();g.translate(x,y);g.scale(k,k);const w=o.plana?0:5/Math.max(.6,k)*Math.min(1,k),J=o.plana?mezcla(cc,'#ffffff',.32):'#fff';
  for(const e of[-1,1])E(g,cc,e*52,-20+(o.or||0)*e*3,25,12,e*.42,w);E(g,cc,0,6,41,52,0,w);t_(g,c,w,()=>rueda(g,0,-38,37,18,8,.2));
  if(!o.plana)for(const e of[-1,1])E(g,'#a4678f',e*25,16,7,4,0,0);
  for(const e of[-1,1])ojito(g,e*17,-2-(o.ce||0)*2,10,o.plana?5:4.600,J);if(o.ce)for(const e of[-1,1])l(g,J,4,()=>{g.moveTo(e*9,-15);g.lineTo(e*24,-21)});
  l(g,J,3.600,()=>{g.moveTo(-5,30);g.lineTo(-3,34);g.moveTo(5,30);g.lineTo(3,34)});o.b?E(g,'#7a2a5c',0,45,6+o.b*4,3+o.b*6,0,0):l(g,J,3.600,()=>{g.moveTo(-7,43);g.quadraticCurveTo(0,48,7,43)});g.restore();
}
function diente(g,x,y,k=1,c='#f6f1e6'){g.save();g.translate(x,y);g.scale(k,k);l(g,'#6f8453',3.400,()=>{g.moveTo(0,0);g.quadraticCurveTo(3,-14,0,-26)});f(g,c,()=>g.arc(0,-34,14,0,7));l(g,'#cfc6b2',1.500,()=>{for(let i=0;i<10;i++){const a=i*.628;g.moveTo(Math.cos(a)*4,-34+Math.sin(a)*4);g.lineTo(Math.cos(a)*13,-34+Math.sin(a)*13)}});f(g,'#a08f6d',()=>g.arc(0,-34,3.500,0,7));g.restore()}
/* el despertador de lata. rep: 0..1 repicando */
function reloj_(g,x,y,k,sec,o={}){const tb=o.rep&&!calm?Math.sin(sec*70)*o.rep:0;g.save();g.translate(x+tb*1.600,y);g.rotate(o.rot||0);g.scale(k,k);
  for(const e of[-1,1]){l(g,INK,9,()=>{g.moveTo(e*15,-8);g.lineTo(e*21,-1)});l(g,'#8a9296',3.500,()=>{g.moveTo(e*15,-8);g.lineTo(e*21,-1)})}l(g,INK,4,()=>g.arc(0,-54,17,Math.PI+.2,-.2));
  for(const e of[-1,1]){g.save();g.translate(e*16,-49);g.rotate(e*.42+tb*.05);t_(g,MOS,3.800,()=>{g.arc(0,0,13.500,Math.PI,0);g.closePath()});l(g,'#fff0b0',2.600,()=>g.arc(0,0,8.500,3.500,4.300));g.restore()}
  g.save();g.translate(tb*6,0);l(g,INK,4,()=>{g.moveTo(0,-50);g.lineTo(0,-64);g.moveTo(-5.500,-60);g.lineTo(5.500,-60)});g.restore();
  E(g,COR,0,-28,27,26,0,4.200);E(g,NIE,0,-29,18,18,0,3.400);l(g,INK,2,()=>{for(let i=0;i<4;i++){const a=i*1.571;g.moveTo(Math.cos(a)*13,-29+Math.sin(a)*13);g.lineTo(Math.cos(a)*15.500,-29+Math.sin(a)*15.500)}});{const m=(o.min||0)*Math.PI/30,h=2.094+(o.min||0)*Math.PI/360;l(g,INK,3,()=>{g.moveTo(0,-29);g.lineTo(Math.sin(m)*12,-29-Math.cos(m)*12);g.moveTo(0,-29);g.lineTo(Math.sin(h)*8,-29-Math.cos(h)*8)})}g.restore()}
/* la merienda: lonchera de lámina, leche y medio sándwich */
function merienda(g){
  t_(g,'#c4d3d8',3.800,()=>g.roundRect(-13,-33,46,35,6));t_(g,'#8fa5ae',3.200,()=>g.rect(-13,-19,46,5));l(g,INK,8,()=>g.arc(10,-34,9,Math.PI,0));l(g,'#c4d3d8',2.600,()=>g.arc(10,-34,9,Math.PI,0));for(const x of[0,20])t_(g,MOS,2.600,()=>g.rect(x-3,-22,6,10));
  g.save();g.translate(56,3);t_(g,'#eef2f4',3.800,()=>g.rect(-15,-34,30,34));t_(g,'#6f9fc9',3.800,()=>{g.moveTo(-18,-34);g.lineTo(-9,-50);g.lineTo(9,-50);g.lineTo(18,-34);g.closePath()});t_(g,'#eef2f4',3.600,()=>g.rect(-9,-57,18,8));g.font='400 9px Shrikhand,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#4a7fae';g.fillText('Leche',0,-19);l(g,'#6f9fc9',2.600,()=>{g.moveTo(-13,-7);g.lineTo(13,-7)});g.restore();
  g.save();g.translate(94,7);t_(g,'#e8c78e',3.800,()=>{g.moveTo(-19,0);g.lineTo(0,-35);g.lineTo(19,0);g.closePath()});l(g,'#7faa58',4.600,()=>{g.moveTo(-12,-6);g.lineTo(0,-27);g.lineTo(12,-6)});l(g,'#d9574c',3,()=>{g.moveTo(-7,-4);g.lineTo(0,-17);g.lineTo(7,-4)});g.restore()}
/* un cabrito del público, de espaldas. d: hacia dónde voltea (-1..1), a: 0..1 mirando las tarjetas */
function cabrito(g,x,y,c,sec,d,a){g.save();g.translate(x,y+(calm?0:Math.sin(sec*2+x)*1.400));t_(g,NIE,4.600,()=>{g.moveTo(-31,260);g.lineTo(-31,58);g.quadraticCurveTo(-29,12,0,12);g.quadraticCurveTo(29,12,31,58);g.lineTo(31,260)});l(g,'#e6d5c6',3.400,()=>{g.moveTo(-14,46);g.quadraticCurveTo(-7,56,1,46);g.moveTo(4,60);g.quadraticCurveTo(11,70,19,60)});t_(g,c,4,()=>g.ellipse(0,15,18,7,0,0,7));
  g.translate(d*5,-a*4);for(const e of[-1,1])t_(g,'#f3dcd3',3.800,()=>g.ellipse(e*23-d*3,-2+a*2,10,6,e*(.5-a*.3),0,7));E(g,NIE,0,-5,20,19,0,4.600);t_(g,c,4.200,()=>{g.moveTo(-20,-8);g.bezierCurveTo(-21,-34,21,-34,20,-8);g.quadraticCurveTo(0,-2,-20,-8)});for(const e of[-1,1])t_(g,'#dca250',3.200,()=>{g.moveTo(e*9-4,-25);g.quadraticCurveTo(e*10,-38,e*15,-38);g.quadraticCurveTo(e*15,-30,e*9+4,-23)});E(g,NIE,0,-30,6.500,6.500,0,3.600);g.restore()}

/* ---------- escena ---------- */
const r_abre=(r,t)=>{const W=(t-r.F.T)/r.F.b-14;return r.L.fin===1?W>4&&W<6:r.L.fin===4&&W>7&&W<9};
const st={fx:[],aire:-9,ale:-9,mal:-9,perf:0,per:null,tar:0,vt:-9,golpe:-9,zx:0,z:1,ult:null}, VE={cx:0,s:1};
const reloj=o=>o.run?o.run.now:o.sec, az=a=>a[Math.random()*a.length|0];
const di=(txt,x,y,z,c=NIE,v=.8)=>{st.fx=st.fx.filter(q=>!q.txt);st.fx.push({txt,x,y,z,c,v,m:v,vy:-30})};
function mover(o){const d=o.dt;for(let i=st.fx.length-1;i>=0;i--){const q=st.fx[i];q.v-=d;q.x+=(q.vx||0)*d;q.y+=(q.vy||0)*d;if(q.gv)q.vy+=q.gv*d;if(q.v<=0)st.fx.splice(i,1)}}
/* capa: 2 detrás de Pico, 1 detrás del cencerro (chispazos), 0 encima; sin capa, todo lo que no va detrás */
function part(g,capa){for(const q of st.fx){const c=q.at?2:q.es||q.ray?1:0;if(capa===undefined?c===2:c!==capa)continue;const k=lim(q.v/q.m);g.globalAlpha=q.es?1:Math.min(1,k*2.4);
  if(q.txt){g.font=`400 ${q.z}px Shrikhand,Georgia,serif`;g.textAlign='center';g.textBaseline='alphabetic';g.lineWidth=8;g.lineJoin='round';g.strokeStyle=INK;g.strokeText(q.txt,q.x,q.y);g.fillStyle=q.c;g.fillText(q.txt,q.x,q.y)}
  else if(q.es){const u=1-k,R=q.R*(u<.6?.7+.5*u:1-(u-.6)*1.6);g.save();g.translate(q.x,q.y);g.rotate(q.a);t_(g,q.c,4*k+1,()=>{const n=q.p||9;for(let i=0;i<n*2;i++){const r=i%2?R*(.42+.4*u):R*(i%4?1:.82),a=i*Math.PI/n;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath()});g.restore()}
  else if(q.ray){const u=1-k;l(g,q.c,5*k+1,()=>{g.moveTo(q.x+Math.cos(q.a)*q.R*(.7+u*.7),q.y+Math.sin(q.a)*q.R*(.7+u*.7));g.lineTo(q.x+Math.cos(q.a)*q.R*(1.1+u*.8),q.y+Math.sin(q.a)*q.R*(1.1+u*.8))})}
  else E(g,q.c,q.x,q.y,q.r*(q.hu?1.4-k*.5:1),q.r*(q.hu?1.4-k*.5:1),0,q.hu?0:3);g.globalAlpha=1}}
const rayos=(x,y,R,c,n,a0=0,a1=6.283)=>{for(let k=0;k<n;k++)st.fx.push({ray:1,x,y,R,c,a:a0+(a1-a0)*(k+.5)/n,v:.24,m:.24})};
/* medidas: dónde va cada quien según el tamaño de la pantalla */
function medidas(V,s){
  const hw=V.W/2/s,te=(V.floor-V.top)/s,X=lim(hw-84,146,250),yT=-44,yP=-22,ks=.8,kv=lim(.94+(X-146)/210,.94,1.35),vx=6,vy=16;
  const a=(p)=>[vx+p[0]*kv,vy+p[1]*kv];
  return {hw,te,X,yT,yP,ks,kv,vx,vy,ab:(V.H-V.floor)/s,HT:[-X+76,yT-172],HP:[X-60,yP-124],HC:[X-74,yP-82],R:a(TECHO),TO:a([-42,-62]),T2:T2.map(a),CH:a(CHIM),A:Math.min(te-40,470)};
}
const PUB=[[-106,'#4fb9c4'],[-60,'#f5b82e'],[60,'#8a6fc0'],[106,'#e8503a']], ZR=1.95;
/* arco de p a q con altura H; pl>2: se queda colgado arriba */
const arco=(p,q,u,H,pl=2)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u-H*(1-Math.abs(2*u-1)**pl)];
const ALT=1900;
/* dónde anda el cencerro en el segundo t de la jugada q */
function bola(q,t,M){
  const b=q.b,n=q.n;let P=null,k=1;
  if(q.k==='x')return {x:M.HT[0],y:M.HT[1]+4,k:1,gira:1};
  const viene=t=>{
    if(q.K2){const Z=M.T2[0];if(t<q.K)return [...arco(M.HT,M.R,(t-q.T)/(q.K-q.T),22),1];if(t<q.K2)return [...arco(M.R,Z,(t-q.K)/(q.K2-q.K),34),1];return [...arco(Z,M.HP,Math.min(1,(t-q.K2)/(q.h-q.K2)),40),1]}
    if(q.k==='r'){const u=(t-q.T)/b;return [mz(M.HT[0],M.HP[0],u),mz(M.HT[1],M.HP[1],u)-14*4*u*(1-u),1]}
    if(q.k==='F'&&t<q.K){const u=(t-q.T)/b;if(u<5.5){const v=u/5.5;return [mz(M.HT[0],10,Math.min(1,v*2)),M.HT[1]-ALT*(1-(1-v)**2.4),1]}const v=(u-5.5)/5.5;return [mz(10,M.R[0],v),mz(M.HT[1]-ALT,M.R[1],v**2.1),1]}
    if(t<q.K){const u=(t-q.T)/(q.K-q.T);if(q.k==='g'){const p=arco(M.HT,M.R,u,M.A-(-M.HT[1]+-M.R[1])/2,2.5),f=1-Math.abs(2*u-1)**2.5;return [...p,1-.42*f]}return [...arco(M.HT,M.R,u,20),1]}
    const u=(t-q.K)/b;return [...arco(M.R,M.HP,Math.min(1,u),40),1]};
  const s=n.s,ya=n.ya??n.t;
  if(s===1||s===9){const t0=s===9?n.t:ya;if(t>=t0){
      const p0=viene(Math.min(t0,q.h));if(t<t0+.042)return {x:p0[0],y:p0[1],k:1,rot:.5,dir:.75,es:calm?0:-.3};const fin=q.k==='F'?q.h+2*b:q.sig?q.sig.T:q.fin,u=(t-t0-.042)/Math.max(.05,fin-t0-.042),de=q.k==='F'?M.TO:M.HT;
      if(u>=1)return {x:de[0],y:de[1],k:q.k==='F'?.7:1,fin:1};
      const p=arco(p0,de,u,q.k==='F'?M.A*.55:78,q.k==='F'?2.2:2),v=1-u;return {x:p[0],y:p[1],k:q.k==='F'?1-.3*u:1-.1*Math.sin(u*3.14),vuelta:u,rot:-u*Math.PI*(q.k==='F'?8:4)}}}
  if(s===2){const tc=q.h+.1;if(t>=tc){const G=[M.X-34,M.yP-128],fin=q.sig?q.sig.T:q.fin;
      if(q.pasa){const d=t-tc;if(d>1.6)return {fuera:1};return {x:G[0]+260*d,y:G[1]-90*d+700*d*d,rot:d*9,k:1,atras:d>.25}}
      if(q.k==='F'){const d=t-tc;return d>2.2?{fuera:1}:{x:G[0]-190*d,y:G[1]-330*d+620*d*d,rot:-d*8,k:1}}
      const u=(t-tc)/Math.max(.05,fin-tc);if(u>=1)return {x:M.HT[0],y:M.HT[1],k:1,fin:1};const p=arco(G,M.HT,u,120);return {x:p[0],y:p[1],k:1,rot:-u*Math.PI*6+Math.sin(u*20)*.4}}
    if(t>=q.h){const u=(t-q.h)/.1;return {x:mz(M.HP[0],M.X-34,u),y:mz(M.HP[1],M.yP-128,u),k:1,rot:u}}}
  if(t>=q.h){const u=Math.min(1,(t-q.h)/.12);return {x:M.HP[0]+u*20,y:M.HP[1]+u*4,k:1,rot:u*.6}}
  P=viene(t);const e=.012,P2=viene(Math.max(q.T,t-e)),dx=P[0]-P2[0],dy=P[1]-P2[1],v=Math.hypot(dx,dy)/e;k=P[2];
  const c=q.K?Math.max(0,1-Math.min(Math.abs(t-q.K),Math.abs(t-(q.K2??q.K)))/.055):0;
  return {x:P[0],y:P[1],k,dir:Math.atan2(dy,dx),es:calm||c>.3?0:lim(v/2600,0,q.k==='r'?.55:.28),rot:(t-q.T)*(q.k==='g'||q.k==='F'?13:q.k==='r'?0:9),c,v};
}
/* la campanita: chimenea, techo, techo, tu nariz. Cada brinco cae en su "ti" */
function chica(q,t,M){
  if(!q.c)return null;const b=q.b,c=q.c[0],n=q.cn,[A,B]=M.T2;
  if(t<c-.45*b)return null;if(t<c)return [...arco(M.CH,A,(t-c+.45*b)/(.45*b),34),1];
  if(t<c+b/2)return [...arco(A,B,(t-c)/(b/2),26),2];
  if(n.s===1||n.s===9){const ya=n.ya??n.t;if(t>=ya){const u=(t-ya)/(1.25*b);return u>=1?null:[...arco(M.HC,M.CH,u,96),3]}}
  if(n.s===2&&t>=n.t+.08){const d=t-n.t-.08;return d>.9?null:[M.HC[0]-70*d,M.HC[1]-210*d+720*d*d,4]}
  const u=(t-c-b/2)/(b/2);return u>1?[M.HC[0]+Math.min(1,(u-1)*3)*8,M.HC[1],2]:[...arco(B,M.HC,u,30),2];
}
/* cabeza de la tía: se echa atrás tantito y pega sin voltear */
function pegaT(d,b,q){if(d<0){const w=.34*b;if(q.k==='r'||q.k==='F'){return d<-b?0:d<-.07?-.42*sua((d+b)/(b*.5)):mz(-.42,.62,(d+.07)/.07)}return d<-w?0:d<-.05?-.26*sua((d+w)/(w-.08)):mz(-.26,.42,(d+.05)/.05)}
  const f=q.k==='r'||q.k==='F'?.62:.42;return calm?(d<.18?f*(1-d/.18):0):f*Math.exp(-d/.11)*Math.cos(d*15)}
const POSE=['lima','lima','revista','revista','nada','revista','espalda','espalda','siesta','siesta','siesta','siesta'];
const TARJ=[['15','0'],['Sí','30'],['Queso','40'],['½','½'],['Martes','7'],['Ñ','Ñ'],['√2','Casi'],['Ayer','15'],['Luna','3'],['∞','2'],['Bota','Pez'],['404','¿?'],['Tía','Tía'],['9 a 9','Lodo'],['Gol','Gol'],['Doce','Doce'],['Hoy no','1'],['Mmm','6 ¾']];
/* un peloteo de mentira para el menú */
const MENU=(()=>{const b=.5,R=[];let x=0;for(const k of'ppgp'){R.push({k,b,T:x*b,fin:(x+DUR[k])*b,K:(x+KL[k])*b,h:(x+KH[k])*b,m:[],n:{s:1,t:(x+KH[k])*b}});x+=DUR[k]}R.forEach((q,i)=>q.sig=R[i+1]||null);return {R,len:x*b}})();
function fondo(g,V,s,sec,P,alt,noche,M){
  // el cielo es plano; con la altura se vuelve noche y luego espacio
  const esp=sua((alt-500)/750);g.fillStyle=mezcla(P.a0,'#171a3d',esp);g.fillRect(0,0,V.W,V.H);
  if(esp>0){g.save();g.globalAlpha=esp;g.fillStyle='#fff6e3';for(let i=0;i<90;i++){const x=(i*.7548777%1)*V.W,y=((i*.5698403%1)*V.H*1.25+alt*s*(.1+.05*(i%3)))%(V.H*1.25)-V.H*.1,gd=Math.sin(i*91.7)>.72,R=gd?4.5:2.2;g.beginPath();g.arc(x,y,R/2,0,7);if(gd){g.moveTo(x-R*1.9,y);g.lineTo(x,y-R*.4);g.lineTo(x+R*1.9,y);g.lineTo(x,y+R*.4);g.moveTo(x,y-R*1.9);g.lineTo(x+R*.4,y);g.lineTo(x,y+R*1.9);g.lineTo(x-R*.4,y)}g.fill()}g.restore()}
}
function lejos(g,sec,P,M,noche,alt){
  const hw=M.hw+6;if(alt<M.te+900){const cy=-Math.min(250,M.te*.62);g.save();g.globalAlpha=1-sua((alt-250)/500);E(g,P.a1,24,cy,430,430,0,0);E(g,P.a2,24,cy,300,300,0,0);E(g,P.a3,24,cy,188,188,0,0);E(g,P.sol,24,cy,84,84,0,0);g.restore()}
  if(alt<M.te+500){
    for(let q=0;q<4;q++){const x=((q*233+sec*(calm?0:5+q%3*3))%(hw*2+260))-hw-130,y=-M.te*.55-(q%3)*70-20;if(y<-M.te+20)continue;f(g,mezcla(NIE,'#e9a08f',noche*.8),()=>{g.ellipse(x,y,42,11,0,0,7);g.moveTo(x+15,y-9);g.ellipse(x+14,y-9,20,14,0,0,7);g.moveTo(x-14,y-6);g.ellipse(x-14,y-6,14,10,0,0,7)})}
    const pic=(x,y,w,h,c)=>{f(g,c,()=>{g.moveTo(x-w,y);g.lineTo(x,y-h);g.lineTo(x+w,y)});f(g,mezcla(NIE,'#f3b9a8',noche),()=>{g.moveTo(x,y-h);g.lineTo(x-w*.36,y-h*.64);g.lineTo(x-w*.15,y-h*.72);g.lineTo(x-w*.03,y-h*.56);g.lineTo(x+w*.14,y-h*.71);g.lineTo(x+w*.36,y-h*.64)});f(g,'#23213f26',()=>{g.moveTo(x,y-h);g.lineTo(x+w,y);g.lineTo(x+w*.12,y)})};
    const n=Math.ceil(hw/92)+1,re=calm?0:Math.sin(sec*1.25);g.save();g.translate(0,34);g.scale(1,1+re*.05);g.translate(0,-34);for(let q=-n;q<=n;q++)pic(q*112+26,24,100,118+Math.abs(Math.sin(q*5.3)*1000%1)*92,P.lejos);for(let q=-n;q<=n;q++)pic(q*98-30,34,88,58+Math.abs(Math.sin(q*3.1)*1000%1)*52,P.cerca);g.restore()}
}
/* la función grande: pinta el partido r (o el del menú) en el segundo t */
function draw(g,V,o){
  mover(o);const r=o.run,sec=o.sec,R=r?r.R:MENU.R,t=r?r.now:calm?1.2:sec%MENU.len,s0=Math.max(.3,Math.min(1.5,V.W/470,(V.floor-V.top)/(r?408:372))),M=medidas(V,s0),b0=R[0].b;VE.M=M;VE.s=s0;VE.cx=V.W/2;
  let i=-1;while(i+1<R.length&&R[i+1].T<=t)i++;const q=R[i]||null,sg=R[i+1]||(r?null:{...R[0],T:MENU.len+R[0].T,h:MENU.len+R[0].h}),an=R[i-1]||null;
  const sec_=r?(r.secs.findLast(x=>x.t<=t+.001)||r.secs[0]):null,js=r&&!r.L.lesson?sec_.js:-1,F=r?.F,uF=F&&t>=F.T?(t-F.T)/F.b:-1,b=q?q.b:b0;
  // luz del día
  const U=js<0?0:js<4?0:js===4?sua((t-sec_.t)/4):js===5?1:js===6?1+sua((t-sec_.t)/2.6):2,P=luz(U),noche=lim(U-1);
  // la cámara: sube con el último globo; de cerca en los remates y en la cuenta final
  let alt=0,z=1,fx=0,fy=-M.te*.4;
  const B=q?bola(q,t,M):{x:M.HT[0],y:M.HT[1]+4,k:1,gira:1};
  if(uF>=0&&uF<11){if(calm)alt=uF<2?0:uF<9?1500:0;else{const a=-B.y,li=uF<6?M.te*.5:mz(M.te*.5,M.te*.84,lim((uF-6)/3));alt=Math.max(0,a-li)}}
  if(!calm&&uF>=0){if(uF>10.4&&uF<12)z=1+.3*sua((uF-10.4)/1.5);else if(F.n.s===1&&t>=F.n.ya&&uF<14)z=1+.3*Math.exp(-(t-F.n.ya)/.16);if(z>1){fx=M.HP[0]-20;fy=M.HP[1]+30}
}
  if(!calm&&uF<0){const d=t-st.golpe;if(d>=0&&d<.7){z=1+st.zf*Math.exp(-d/.13);fx=M.HP[0];fy=M.HP[1]}}
  if(!calm&&uF>=12.5&&uF<14){const k=sua((uF-12.5)/1.4);fx=mz(z>1?fx:0,M.TO[0],k);fy=mz(z>1?fy:-M.te*.4,M.TO[1],k);z=mz(z,ZR,k)}
  if(!r)z=1;

  fondo(g,V,s0,sec,P,alt,noche,M);
  g.save();g.translate(V.W/2,V.floor);g.scale(s0,s0);
  if(z!==1){// el acercamiento no deja huecos en las orillas
    const mx=M.hw*(1-1/z);const cx=lim(fx,-mx,mx);g.translate(0,fy);g.scale(z,z);g.translate(-cx,-fy)}
  g.save();g.translate(0,alt);lejos(g,sec,P,M,noche,alt);
  if(alt<M.te+200)suelo(g,V,o,{r,R,t,sec,M,P,noche,q,sg,an,B,js,uF,F,b});
  g.restore();
  if(alt>0)cielo(g,sec,M,alt,uF,B);
  g.save();g.translate(0,alt);if(alt<M.te)part(g,1);pintaBola(g,R,q,t,M,B,sec,uF,r);if(alt<M.te)part(g,0);g.restore();
  g.restore();
}
/* lo que hay allá arriba: nubes, un ganso, un satélite que se quita y una estrella */
function cielo(g,sec,M,alt,uF,B){
  const Y=a=>alt-a,ve=a=>Y(a)>-M.te-120&&Y(a)<M.ab+80;
  for(const [a,x,k] of[[560,-90,1.3],[690,70,1.7],[820,-30,1],[930,120,1.2]])if(ve(a)){const h=uF>9.9&&a===690?Math.exp(-(uF-10)/.8)*(uF>10?1:0):0;g.save();g.translate(x,Y(a)+h*14);g.scale(k*(1+h*.12),k*(1-h*.25));t_(g,NIE,4,()=>{g.moveTo(-46,12);g.quadraticCurveTo(-58,-8,-34,-10);g.quadraticCurveTo(-26,-32,-4,-22);g.quadraticCurveTo(16,-36,28,-14);g.quadraticCurveTo(56,-14,46,12);g.closePath()});if(a===690){for(const e of[-1,1])E(g,INK,e*8,-3,2.4,3,0,0);l(g,INK,2.6,()=>uF>10?g.arc(0,8,4,Math.PI+.2,-.2):(g.moveTo(-4,5),g.lineTo(4,5)))}g.restore()}
  // la luna, que tampoco pidió esto
  if(ve(1700)||ve(2050)){const x=-Math.min(150,M.hw*.62),y=Y(1880);t_(g,'#ffe9b8',5,()=>g.arc(x,y,54,0,7));f(g,'#efcf94',()=>{g.ellipse(x-22,y-18,11,9,0,0,7);g.moveTo(x+30,y+20);g.ellipse(x+20,y+24,14,10,0,0,7);g.moveTo(x-20,y+28);g.ellipse(x-26,y+26,6,5,0,0,7)});const m=uF>2.6&&uF<7;for(const e of[-1,1]){E(g,'#fff',x+10+e*13,y-8,m?8:6.5,m?9:6.5,0,3);E(g,INK,x+10+e*13+3,y-8+lim((B.y+alt-y)/60,-1,1)*3,2.6,2.6,0,0)}l(g,INK,3.4,()=>{g.moveTo(x+4,y+11);g.lineTo(x+18,y+11)})}
  // ganso
  if(ve(1226)){const h=uF>9?lim((uF-9)*1.6):0,x=mz(-M.hw-40,18,lim((uF-6.4)/2.6))+h*30,w=calm?.4:Math.sin(sec*16);g.save();g.translate(x,Y(1226)+h*h*90);g.rotate(h*.9);g.scale(1.35,1.35);t_(g,'#fff',4,()=>{g.moveTo(-34,-2);g.quadraticCurveTo(-8,-18,18,-8);g.quadraticCurveTo(30,-26,42,-18);g.lineTo(40,-9);g.quadraticCurveTo(26,14,-4,12);g.closePath()});t_(g,MOS,3,()=>{g.moveTo(41,-18);g.lineTo(54,-13);g.lineTo(41,-10);g.closePath()});t_(g,'#dfe6ea',4,()=>{g.moveTo(-14,-6);g.lineTo(-10,-34*w-8);g.lineTo(12,-6);g.closePath()});h?l(g,INK,2.4,()=>{g.moveTo(32,-18);g.lineTo(38,-13);g.moveTo(38,-18);g.lineTo(32,-13)}):E(g,INK,35,-15,2.2,2.2,0,0);g.restore()}
  // satélite: ve venir el cencerro y se hace a un lado
  if(ve(1980)||ve(1840)){const q=sua((uF-3.1)/1.2)-sua((uF-6.2)/1.4),x=22+q*Math.min(120,M.hw*.5),y=Y(1950)+(calm?0:Math.sin(sec*2)*5),as=uF>3&&uF<6.4;g.save();g.translate(x,y);g.rotate(q*.35);g.scale(1.3,1.3);for(const e of[-1,1]){l(g,INK,6,()=>{g.moveTo(e*14,0);g.lineTo(e*30,0)});t_(g,'#4f7fd0',4,()=>g.rect(e>0?28:-74,-15,46,30));l(g,NIE,2,()=>{for(const k of[12,23,34]){g.moveTo((e>0?28:-74)+k,-13);g.lineTo((e>0?28:-74)+k,13)}})}t_(g,'#dfe6ea',4.6,()=>g.roundRect(-18,-20,36,40,7));for(const e of[-1,1]){E(g,'#fff',e*7,-4,as?6.5:5,as?7.5:5,0,2.6);E(g,INK,e*7-(as?2:0),-4+(as?2:0),2,2,0,0)}as?E(g,'#7a1838',0,10,4,4.6,0,2.4):l(g,INK,2.6,()=>g.arc(0,6,5,.3,2.8));l(g,INK,3.4,()=>{g.moveTo(0,-20);g.lineTo(0,-32)});E(g,(sec*4|0)%2&&!calm?'#ff5a4a':MOS,0,-35,4,4,0,2.6);if(as)f(g,'#bfe0ff',()=>{g.moveTo(-17,-34);g.quadraticCurveTo(-24,-26,-18,-24);g.quadraticCurveTo(-12,-26,-17,-34)});g.restore()}
  // la estrella que aguanta el primer golpe de la cuenta
  if(ve(1560)){const h=uF>8?Math.exp(-(uF-8)/.6):0;g.save();g.translate(16,Y(1546)+h*22);g.rotate(h*.5);g.scale(1.4,1.4);t_(g,'#ffe489',4.4,()=>{for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,R=(i%2?11:25)*(1+h*.25);g[i?'lineTo':'moveTo'](Math.cos(a)*R,Math.sin(a)*R)}g.closePath()});for(const e of[-1,1])E(g,INK,e*5,-1,2,h>.2?3.4:2,0,0);g.restore()}
}
function sombrilla(g,M){g.save();g.translate(-M.X-118,M.yT-10);l(g,INK,8,()=>{g.moveTo(0,0);g.lineTo(0,-118)});l(g,NIE,3,()=>{g.moveTo(0,0);g.lineTo(0,-118)});t_(g,COR,5,()=>{g.moveTo(-58,-92);g.quadraticCurveTo(0,-168,58,-92);g.closePath()});f(g,NIE,()=>{g.moveTo(-20,-94.500);g.quadraticCurveTo(-12,-128,0,-128);g.quadraticCurveTo(12,-128,20,-94.500);g.closePath()});g.restore()}
function suelo(g,V,o,C){
  const {r,R,t,sec,M,P,noche,q,sg,an,B,js,uF,F,b}=C,hw=M.hw+6,H=M.ab;
  // valle
  f(g,P.pasto,()=>{g.moveTo(-hw,30);g.quadraticCurveTo(-60,2,30,10);g.quadraticCurveTo(140,0,hw,28);g.lineTo(hw,H+20);g.lineTo(-hw,H+20)});f(g,P.pasto2,()=>{g.moveTo(-hw,96);g.quadraticCurveTo(-40,44,60,66);g.quadraticCurveTo(140,60,hw,92);g.lineTo(hw,H+20);g.lineTo(-hw,H+20)});
  const pc=mezcla(P.pasto2,'#1f3b45',.45);for(const [x,y,k] of[[-108,18,1.1],[-94,26,.8],[118,16,1.1],[104,25,.75],[30,14,.7]])pino(g,M.vx+x*M.kv,y,k*M.kv,pc);
  // el pueblo, cada vez más harto
  let n=r?.n0||0,dt=9;if(r)for(const e of R){if(e.K&&e.K<=t){n++;dt=t-e.K}}else{n=4;for(const e of R)if(e.K<=t)dt=t-e.K}
  const sq=calm?(dt<.12?.4:0):dt<.6?Math.exp(-dt/.09)*Math.cos(dt*24):0,mx=lim((B.x-M.R[0])/150,-1,1),my=lim((B.y+60)/160,-1,.4),gano=F&&F.n.s===1&&t>=F.h+2*F.b,dd=gano?t-F.h-2*F.b:0,falla=F&&F.n.s===2;
  g.save();g.translate(M.vx,M.vy);g.scale(M.kv,M.kv);
  pueblo(g,sec,{n:uF>=0?Math.max(n,29):n,sq,dt,mx,my,L:P,noche,gr:M.hw<300?1.3:1.08,fel:gano&&dd>.12&&dd<3.9*b,to:gano?(calm?.12:Math.sin(dd*6.9)*.62*Math.exp(-dd/3.2)):null,brinco:gano&&dd<.35?Math.sin(dd/.35*Math.PI)*1.6:dt<.25?Math.sin(dt/.25*Math.PI)*.4:0,letrero:gano?Math.min(1.5,dd*5):-.05+(dt<.4?sq*.16:0)});g.restore();
  // Bruno y el público, que siguen el partido con la cabeza
  const yB=Math.min(132,H-66),se=lim(B.x/M.X,-1,1);
  const ax=M.hw<300?.78:1,av=lim((t-st.vt)/.12)*(1-lim((t-st.vt-.55)/.2));PUB.forEach(([X0,c],i)=>cabrito(g,X0*ax,yB+25+(i%3)*3,mezcla(c,'#4a3b5e',.1),sec,mz(se,-X0/150,av),av));
  g.save();g.translate(0,yB);g.scale(.84,.84);const vu=lim((t-st.vt)/.22),cc=TARJ[(st.tar-(vu<.5?1:0)+TARJ.length*9)%TARJ.length];bruno(g,sec,{mx:se,ca:uF>=8&&uF<12?[String(12-Math.floor(uF)),String(12-Math.floor(uF))]:r||calm?cc:TARJ[1],vu:calm?1:vu});g.restore();
  if(H>yB+80){const y=yB+74;for(const x of[-96,0,96]){l(g,INK,13,()=>{g.moveTo(x,y-6);g.lineTo(x,H+20)});l(g,NIE,6,()=>{g.moveTo(x,y-6);g.lineTo(x,H+20)})}t_(g,'#2f6f86',4.4,()=>g.rect(-170,y,340,17));t_(g,NIE,4,()=>g.rect(-170,y+28,340,11))}
  // riscos
  risco(g,-M.X+92,M.yT,1,hw-M.X+100,H,noche);risco(g,M.X-52,M.yP,-1,hw-M.X+100,H,noche);
  if(M.hw>330){// mobiliario del club, donde hay lugar
    sombrilla(g,M);
    g.save();g.translate(M.X+92,M.yP-10);for(const x of[-26,26])l(g,INK,7,()=>{g.moveTo(x,0);g.lineTo(x,-20)});t_(g,'#c98a4b',4.6,()=>g.roundRect(-40,-29,80,10,4));t_(g,NIE,4,()=>g.roundRect(-30,-38,30,10,4));l(g,COR,3,()=>{g.moveTo(-26,-33);g.lineTo(-4,-33)});t_(g,'#7fd0cd',4,()=>{g.roundRect(12,-52,13,24,4)});t_(g,COR,3.4,()=>g.rect(14.500,-58,8,6));g.restore()}
  // ---- Tía Risco
  let cab=0,ag=0,ras=null,ce=0,hoja=-1;const li=(e)=>{if(!e)return;const d=t-e.T;if(d>-e.b*1.05&&d<1)cab+=pegaT(d,e.b,e);if((e.k==='r'||e.k==='F')&&d<0&&d>-e.b){ag=.9*sua((d+e.b)/(e.b*.4));ras=calm?0:(d+e.b)/(e.b*.5)}if(d>=0&&d<.5){ce=Math.exp(-d/.2);if(e.k==='r')ag=-.5*Math.exp(-d/.09)}};li(q);li(sg);
  if(!r&&calm)cab=0;
  if(q&&q.n&&q.n.s===1){const d=t-(q.n.ya??q.n.t);if(d>0)hoja=d/.5}
  let pose=!r?'lima':r.L.lesson?'lima':POSE[Math.max(0,js)],mira=0;
  if(pose==='nada'||pose==='lima'&&(ras!=null))pose='nada';
  const esp=pose==='espalda';
  g.save();g.translate(-M.X+(esp?22:0),M.yT);g.scale(M.ks*(esp?-1:1),M.ks*(1-ag*.06+(ce>.6?.03:0)));tia(g,sec,{cab:esp?-cab*.8:cab,ag:Math.max(0,ag),ras,ce,hoja,pose:esp?'nada':pose,b:ras!=null&&ras<.55?.5:0});g.restore();
  // la tía trae cencerros de repuesto entre la lana
  if(q&&q.n&&q.n.s===2&&q.pasa&&sg&&t>sg.T-.6*b){const u=lim((t-sg.T+.6*b)/(.45*b));cencerro(g,mz(-M.X-6,M.HT[0],u),mz(M.yT-84,M.HT[1],u)-26*Math.sin(u*3.14),{k:.5+.5*u,rot:-u*6.283})}
  // ---- Pico
  const T=t,ca=q&&q.n?q:null,pr=ca&&(!ca.n.s||ca.n.s===2&&t<ca.h)?ca:null;let pc_=0,rec=0,px=0,cor=null,gor=0,mood=0,sal=0,gx=1,pb=0,nar=0,con=0;
  if(pr){const d=pr.h-t,w=Math.min(.62*b,.32);if(d<w){const u=sua((w-d)/(w*.75));pc_=-.62*u;rec=.9*u;con=1}
    if((pr.k==='g'||pr.k==='F')&&!calm){const u=(t-pr.T)/(pr.K-pr.T);if(u<1&&(pr.k==='g'||u>.55)){const v=pr.k==='g'?u:(u-.55)/.45;px=(Math.sin(lim(v)*Math.PI))*24;cor=t*24;con=1}}}
  if(q&&q.cn&&!q.cn.s&&q.cn.t-t<.45*b&&q.cn.t>t-.12){const u=sua((.45*b-(q.cn.t-t))/(.3*b));pc_+=.3*u;con=1}
  const ye=t-st.yo;if(ye>=0&&ye<.75&&st.yo>-5){const chi=st.kt==='c',f0=chi?-.42:st.kt==='r'||st.kt==='F'?.95:.78,w=calm?Math.max(0,1-ye/.2):Math.exp(-ye/.12)*Math.cos(ye*14);if(!(pr&&pr.h-t<.2)){pc_=f0*w;rec=chi?0:-.3*Math.exp(-ye/.1);sal=calm?0:ye<.3?Math.sin(ye/.3*Math.PI)*(chi?5:st.kt==='r'?17:12):0}mood=ye<.55?1:0;pb=ye<.3&&!chi?.7*Math.exp(-ye/.14):0}
  const ma=t-st.mal;if(ma>=0&&ma<1.15&&st.mal>-5){mood=-1;if(st.mt==='c'){nar=1}else gor=ma<.8?Math.min(1,ma/.05):Math.max(0,1-(ma-.8)/.12)*(calm?1:1+.1*Math.sin(ma*40));if(ma<.3&&!calm)px+=Math.sin(ma/.3*Math.PI)*10;pc_=.12;rec=.35}
  const ai=t-st.aire;if(ai>=0&&ai<.5&&st.aire>-5){if(calm)pc_=.5*(1-ai/.5);else{gx=Math.cos(ai/.5*Math.PI*2);sal=Math.sin(ai/.5*Math.PI)*10;pc_=.5}if(ai>.38)mood=-1}
  if(F&&F.n.s===1&&uF>=12.6)mood=1;
  const oy=lim((B.y-(M.yP-90))/170,-1,1),ox=lim((M.X-B.x)/150,-1,1);
  g.save();g.translate(M.X+px,M.yP);g.scale(1.12*(1+rec*.05),1.12*(1-rec*.05));pico(g,sec,{cab:pc_,rec:Math.max(0,rec),cor,gor,mood,sal,gx:Math.abs(gx)<.12?.12*Math.sign(gx||1):gx,b:pb,nar,con,mx:ox,my:uF>=0&&uF<11?-1:oy});g.restore();
  if(mood<0&&!nar&&gor>.5||ai>.38&&ai<.9){for(let k=0;k<3;k++){const a=(calm?0:sec*6)+k*2.1;g.save();g.translate(M.X-22+Math.cos(a)*28,M.yP-150+Math.sin(a)*8);t_(g,'#ffe489',2.8,()=>{for(let i=0;i<8;i++){const R=i%2?3:7.500,an=i*Math.PI/4;g[i?'lineTo':'moveTo'](Math.cos(an)*R,Math.sin(an)*R)}g.closePath()});g.restore()}}
  // polvo de la pezuña
  if(ras!=null&&!calm)for(let k=0;k<3;k++){const u=(ras*2+k/3)%1;g.globalAlpha=.8*(1-u);E(g,'#f2c79f',-M.X+30-u*46,M.yT-12-u*16-k*3,4+u*9,3+u*7,0,0);g.globalAlpha=1}
  part(g,2);
}
function pintaBola(g,R,q,t,M,B,sec,uF,r){
  if(!q){cencerro(g,B.x,B.y,{rot:calm?0:Math.sin(sec*6)*.5});return}
  // el golpe de la tía también truena
  const g0=t-q.T;if(q.k!=='x'&&g0>=0&&g0<.15){const f=q.k==='r'||q.k==='F',u=g0/.15,[x,y]=M.HT;if(f){g.save();g.translate(x-4,y-4);g.rotate(q.T);t_(g,'#ff7a55',4,()=>{const R=58*(u<.5?.75+.5*u:1.5-u);for(let i=0;i<22;i++){const r=i%2?R*.55:R*(i%4?1:.8),a=i*Math.PI/11;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath()});g.restore()}
    else if(q.k==='g'){g.globalAlpha=1-u;for(const k of[0,1])l(g,NIE,4.500,()=>g.ellipse(x,y+10-k*10,20+u*24-k*5,8+u*9,0,0,7));g.globalAlpha=1}else for(let k=0;k<5;k++){const a=-1.9+k*.55;l(g,NIE,4.5*(1-u)+1,()=>{g.moveTo(x+Math.cos(a)*(20+u*20),y+Math.sin(a)*(20+u*20));g.lineTo(x+Math.cos(a)*(31+u*24),y+Math.sin(a)*(31+u*24))})}}
  if(B.fuera||B.fin&&q.k==='F')return;
  if(B.gira){cencerro(g,M.HT[0],M.HT[1]-2,{rot:calm?0:sec*9});}
  else if(!(q.n&&q.n.s===2&&q.pasa&&t>q.h+1.7)){
    // estela: por dónde venía
    if(!calm&&!B.fin){const L=[];for(let k=0;k<=8;k++){const T=t-k*(q.k==='r'&&!B.vuelta?.014:.02);if(T<q.T)break;const p=bola(q,T,M);if(p.fuera)break;L.push([p.x,p.y])}
      if(L.length>2&&!(B.es<0)){const n=L.length,I=[],D=[];for(let k=0;k<n;k++){const a=L[Math.max(0,k-1)],c=L[Math.min(n-1,k+1)],h=Math.hypot(a[0]-c[0],a[1]-c[1])||1,w=11*B.k*(1-k/(n-1))+.6,nx=-(a[1]-c[1])/h*w,ny=(a[0]-c[0])/h*w;I.push([L[k][0]+nx,L[k][1]+ny]);D.push([L[k][0]-nx,L[k][1]-ny])}
        g.globalAlpha=.7;f(g,q.k==='r'&&!B.vuelta?COR:'#f7a45c',()=>{for(const p of[...I,...D.reverse()])g.lineTo(...p);g.closePath()});g.globalAlpha=1}}
    cencerro(g,B.x,B.y,{k:B.k*(uF>0&&uF<11&&!calm?1+.45*sua(uF)*sua((11-uF)/2):1),rot:calm?(B.rot||0)*.12:B.rot,dir:B.dir,es:B.es,ba:Math.sin((B.rot||0)*1.7)});
    if(B.c>.2&&!calm)for(let k=0;k<5;k++){const a=-Math.PI*(.12+.19*k);l(g,NIE,4,()=>{const d=22+(1-B.c)*26;g.moveTo(B.x+Math.cos(a)*d,B.y+8+Math.sin(a)*d*.7);g.lineTo(B.x+Math.cos(a)*(d+13),B.y+8+Math.sin(a)*(d+13)*.7)})}}
  for(const e of[q,q.ant])if(e&&e.c){const c=chica(e,t,M);if(c){const v=c[2]===3||c[2]===4;campanita(g,c[0],c[1]-6,calm?0:t*(v?-14:11),1.35);if(c[2]<3&&!calm){const d=Math.min(Math.abs(t-e.c[0]),Math.abs(t-e.c[0]-e.b/2));if(d<.07)for(const s of[-1,1])l(g,'#ffe489',3.4,()=>{g.moveTo(c[0]+s*14,c[1]+2);g.lineTo(c[0]+s*22,c[1]-3)})}}}
}

/* ---------- el final de cada nivel ----------
   W: tiempos desde la campanada. nv: el nivel. Cada vez son cinco minutos más tarde y Pico trae encima los despertadores de las veces pasadas.
   1 (4:00)  4 te mira · 5 rasca · 6 ¡PAC! · 7 le cae a Pico · 9 otra burbuja, con el segundo sueño
   2 (4:05)  lo mismo, sin abrir los ojos
   3 (4:10)  a la una, a las dos (2 y 4) · 5 ella levanta su paleta · 6 vendido · 8 rasca · 9 ¡PAC! · 10 le cae a Pico · 12 burbuja
   4 (4:15)  3 rasca · 4 ¡PAC! · 5 le cae a Pico. Parece que ya, pero sigue sonando: ver 3c-cuarto.js */
const FIN={1:{pac:6,bu:9},2:{pac:6,bu:9},3:{pac:9,bu:12},4:{pac:4,bu:99}};
function despierta(g,V,C){
  const {s0,M,sec,W}=C,nv=C.nv||1,{pac,bu}=FIN[nv],Z=REAL,hw=M.hw+40,H=M.ab+40,k=M.kv,nx=-M.X+101,ny=M.yT-127,B=sua((W-bu)/7),R=B*Math.min(172,M.te*.4,M.hw*.44),bx=nx+R*.86,by=ny-R*.5,u4=nv===4;
  const cx0=M.vx-20*k,cy0=M.vy;let z=1,fx=M.TO[0],fy=M.TO[1];if(!calm){z=mz(ZR,1,sua((W-.9)/1.7));if(nv===1&&W>3.4&&W<6){z=1+.38*sua((W-3.4)/.7)*(1-sua((W-5)/.7));fx=nx-30;fy=ny}else if(W>=pac&&W<pac+1)z=1+.07*Math.exp(-(W-pac)/.25);else if(W>bu+2){z=1+.5*sua((W-bu-2)/5);fx=bx;fy=by}
    if(nv===3&&W>1&&W<pac){const a=sua((W-1)/.8)*(1-sua((W-7.2)/.7)),d=sua((W-4.4)/.5);z=mz(z,mz(1.75,1.6,d),a);fx=mz(mz(fx,cx0-6,sua((W-1)/.8)),-M.X+70,d);fy=mz(mz(fy,cy0+24,sua((W-1)/.8)),M.yT-120,d)}}
  const ex=C.ex||0,ey=C.ey||0;g.fillStyle=Z.a0;g.fillRect(-ex,-ey,V.W+ex*2,V.H+ey*2);g.save();g.translate(V.W/2,V.floor);g.scale(s0,s0);
  if(z!==1){const mx=M.hw*(1-1/z);g.translate(0,fy);g.scale(z,z);g.translate(-lim(fx,-mx,mx),-fy)}
  // visto desde afuera de la burbuja, el paisaje sigue un poco más allá de la pantalla
  if(ex||ey){const q=hw+ex/s0+4,p=H+ey/s0+4;f(g,Z.a1,()=>g.rect(-q,-M.te*.56,q*2,M.te));f(g,Z.a2,()=>g.rect(-q,-M.te*.28,q*2,M.te));f(g,Z.lj,()=>g.rect(-q,-67,q*2,90));f(g,Z.pa,()=>{g.rect(-q,M.yT-8,q-hw+2,p);g.rect(hw-2,M.yP-8,q-hw+2,p)})}
  f(g,Z.a1,()=>g.rect(-hw,-M.te*.56,hw*2,M.te));f(g,Z.a2,()=>g.rect(-hw,-M.te*.28,hw*2,M.te));f(g,'#f1f3ec',()=>{for(const [x,y,q] of[[-.5,-.8,1],[.45,-.68,.8]]){g.moveTo(x*hw+46*q,y*M.te);g.ellipse(x*hw,y*M.te,46*q,11*q,0,0,7);g.moveTo(x*hw+30*q,y*M.te-9*q);g.ellipse(x*hw+8*q,y*M.te-9*q,22*q,13*q,0,0,7)}});
  f(g,Z.lj,()=>{g.moveTo(-hw,-70);g.quadraticCurveTo(-hw*.4,-118,hw*.1,-66);g.quadraticCurveTo(hw*.6,-110,hw,-64);g.lineTo(hw,40);g.lineTo(-hw,40)});
  // la misma tierra: donde había riscos hay dos lomitas
  f(g,Z.pa,()=>{g.moveTo(-hw,M.yT-8);g.lineTo(-M.X+30,M.yT-8);g.bezierCurveTo(-M.X+110,M.yT-6,-M.X+90,14,-60,14);g.lineTo(M.X-150,12);g.bezierCurveTo(M.X-70,10,M.X-90,M.yP-8,M.X-30,M.yP-8);g.lineTo(hw,M.yP-8);g.lineTo(hw,H);g.lineTo(-hw,H)});if(ex||ey){const q=hw+ex/s0+4;f(g,Z.pa,()=>g.rect(-q,H-3,q*2,ey/s0+8))}
  l(g,Z.pa2,3.400,()=>{for(let i=0;i<34;i++){const x=((i*.618%1)*2-1)*hw,y=26+(i*37.3)%H;g.moveTo(x-4,y);g.lineTo(x-6,y-9);g.moveTo(x,y);g.lineTo(x+1,y-11);g.moveTo(x+4,y);g.lineTo(x+7,y-8)}});
  if(M.hw>330)sombrilla(g,M);
  // la oveja que se durmió de mesa
  const br=calm?0:Math.sin(sec*1.6)*1.500,PAC=W>=pac,P=W-pac,cx=M.vx-42*k,cy=M.vy+4*k,min=(nv-1)*5;
  g.save();g.translate(M.vx,M.vy);g.scale(k,k);t_(g,Z.ln,4.500,()=>rueda(g,14,46+br*.4,112,48-br*.4,15,.12));l(g,Z.ls,3.400,()=>{for(const [x,y] of[[-60,34],[-24,58],[10,34],[-44,66],[34,62],[-84,52]]){g.moveTo(x-8,y-4);g.quadraticCurveTo(x,y+7,x+9,y-5)}});dormilona(g,120,46+br,.54,'#f3ecdf','#57504f');merienda(g);g.restore();
  // ella lo arregla como arregla todo
  const mira=nv===1?W>=4&&P<.05:u4&&W>=7&&W<15,ras=P>=-1&&P<-.25&&!calm?(P+1)/.5:null,sal=P<-.45||P>1.5?0:P<0?sua((P+.45)/.45):1-sua((P-.12)/1.1),dx=(cx-36-M.HT[0])*sal,dy=(cy-52*k-M.HT[1]-26)*sal-(sal>0&&sal<1&&!calm?Math.sin(sal*Math.PI)*34:0);
  let cab=P>=-1&&P<0?-.42*sua((P+1)/.4)*(1-sua((P+.3)/.3))+.5*sua((P+.2)/.2):PAC&&P<1.6?.62*Math.exp(-P/.5):0;if(u4&&W>6.5)cab=-.12*sua((W-7)/.4)*(1-sua((W-14.6)/.6));
  const aq=PAC?.5*Math.exp(-P/.2):P>=-1?.8*sua((P+1)/.4)*(1-sua((P+.4)/.3)):0;
  const suena=()=>{if(!PAC){const rep=W%1<.85?(W<2?1:nv===3?.35:.7):0;reloj_(g,cx,cy,1.32*k,sec,{rep,min});if(rep&&!calm)for(let i=0;i<3;i++){const u=(sec*2.4+i/3)%1;g.save();g.globalAlpha=(1-u)*Math.min(1,rep*1.4);for(const e of[-1,1])l(g,INK,3.600,()=>g.arc(cx,cy-52*k,(46+u*22)*k,e>0?-.5:Math.PI-.3,e>0?.3:Math.PI+.5));g.restore()}}
    else if(P<1){const X=M.X-24,Y=M.yP-134-(nv-1)*52,p=arco([cx,cy-30*k],[X,Y-26],P,120,2),kk=mz(1.32*k,.92,P);reloj_(g,p[0],p[1]+30*kk,kk,sec,{rot:calm?0:P*6.283,min})}};
  if(!PAC)suena();
  // la paleta: cinco pesos por un despertador
  const pal=nv===3?sua((W-4.6)/.4)*(1-sua((W-7.4)/.5)):0;
  const ella=()=>{g.save();g.translate(-M.X+dx,M.yT+dy);g.scale(M.ks,M.ks*(1-aq*.06));
    tia(g,sec,{cab,ag:Math.max(0,aq),ras,pose:mira?'mira':'siesta',b:ras!=null&&ras<.8?.4:0,quieta:W<bu&&!(u4&&W>15)});/* de verdad el cencerro es suyo */cencerro(g,52,-74,{k:.55,ba:calm?0:Math.sin(sec*2)*.4});
    if(pal>0){const y=mz(-40,-196,pal);tubo(g,'#978a97',9,()=>{g.moveTo(48,-58);g.quadraticCurveTo(92,-54,114,y+54)});g.save();g.translate(118,y);g.rotate(calm?.1:.1+Math.sin(sec*9)*.07);l(g,INK,11,()=>{g.moveTo(0,64);g.lineTo(0,20)});l(g,'#c98a4b',5,()=>{g.moveTo(0,64);g.lineTo(0,20)});E(g,NIE,0,-14,37,37,0,5);g.font='400 36px Shrikhand,Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=COR;g.fillText('$5',-1,-12);g.restore()}g.restore()};
  // Pico, que de verdad estaba ahí. Los despertadores se le quedan en el gorro, uno sobre otro
  const h=P-1,cae=h>=0,n=nv-1+(cae?1:0),q_=Math.exp(-Math.max(0,h)/.5),tam=cae&&!calm?Math.sin(h*9)*.1*q_:0,oye=u4&&W>7;
  const pila=n?g=>{g.translate(1,-47);for(let i=0;i<n;i++){const nu=cae&&i===n-1;reloj_(g,(i%2?3:-3)*(i?1:0),-i*47-(nu&&!calm?Math.abs(Math.sin(h*5))*10*q_:0),.82,sec,{rot:(i%2?.07:-.06)+tam*(i+1),min:i*5})}}:null;
  g.save();g.translate(M.X+(cae&&h<.4&&!calm?Math.sin(h/.4*Math.PI)*7:0),M.yP);g.scale(1.12,1.12);pico(g,sec,{cab:oye?-.1:cae?.1:PAC?-.2:0,rec:cae?.5*Math.exp(-h/.5)+.12:0,enc:pila,mood:cae&&h<3?-1:0,mx:-.6,my:PAC&&!cae||oye?-.9:.1,con:PAC&&!cae?1:0});g.restore();
  if(PAC)suena();ella();
  if(PAC&&P<.35){const u=P/.35;g.save();g.translate(cx+6,cy-46*k);t_(g,'#ff7a55',4,()=>{const Q=74*(u<.5?.75+.5*u:1.5-u);for(let i=0;i<22;i++){const r=i%2?Q*.55:Q*(i%4?1:.8),a=i*Math.PI/11;g[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}g.closePath()});g.restore()}
  // el público eran dientes de león. Bruno sí estaba, y sí llevaba la cuenta
  const yB=Math.min(132,M.ab-66),ld=M.hw>330?1.12:1;[[-196,64],[-160,84],[186,78],[214,58]].forEach(([x,y],i)=>diente(g,x*ld,Math.min(y,M.ab-14),1.05+(i%2)*.15));
  const T=nv===1?[[0,'0','0'],[7.4,'15','0']]:nv===2?[[0,'15','0'],[7.4,'30','0']]:nv===3?[[0,'30','0'],[1,'A la','una'],[3,'A las','dos'],[5.6,'¡Ven-','dido!'],[10.4,'40','0']]:[[0,'40','0'],[5.4,'Jue-','go']];
  let i=0;while(i+1<T.length&&W>=T[i+1][0])i++;const vu=lim((W-T[i][0])/.5),ca=T[vu<.5&&i?i-1:i].slice(1);g.save();g.translate(0,yB+12);g.scale(.84,.84);bruno(g,sec,{real:1,ca,vu:i?vu:1,mx:W<pac?-.6:P<3?.8:-.5});g.restore();
  // la siguiente burbuja: ahí viene el sueño que sigue
  const marco=(x,y,R,x0,y0)=>{g.globalAlpha=.24;f(g,'#e6fbff',()=>{g.arc(x,y,R,0,7);g.arc(x+R*.07,y+R*.07,R*.9,7,0,true)});g.globalAlpha=1;l(g,INK,4,()=>g.arc(x,y,R,0,7));l(g,'#fff',Math.max(2,R*.045),()=>g.arc(x,y,R*.83,3.5,4.3));l(g,INK,4,()=>{g.moveTo(x0,y0);const d=Math.hypot(x0-x,y0-y)||1;g.lineTo(x+(x0-x)/d*R,y+(y0-y)/d*R)})};
  if(R>2){g.save();g.save();g.beginPath();g.arc(bx,by,R,0,7);g.clip();
    if(nv===1){const q=R/150;g.translate(bx,by);g.scale(q,q);f(g,'#ffc3dc',()=>g.rect(-160,-160,320,320));E(g,'#ffdbe6',0,-30,112,112,0,0);E(g,'#fff1d6',0,-40,58,58,0,0);f(g,'#ff9fc4',()=>{g.moveTo(-160,40);for(let i=0;i<8;i++)g.quadraticCurveTo(-140+i*40,-2,-120+i*40,36);g.lineTo(160,160);g.lineTo(-160,160)});
      const y0=calm?0:Math.sin(sec*1.6)*2;t_(g,'#f7a9cb',5,()=>rueda(g,-4,106+y0,136,78,17,.11));dormilona(g,66,84+y0,.62,'#ffe3ee','#5a3c6e');reloj_(g,-14,44+y0,.62,sec);
      g.save();g.translate(-86,46+y0);g.scale(.3,.3);tia(g,sec,{pose:'siesta',quieta:1});g.restore();g.save();g.translate(62,34+y0);g.scale(.34,.34);pico(g,sec,{});g.restore()}
    else C.sueno(g,nv===2?['m']:['v','s','m'],bx,by,R,sec);
    g.restore();marco(bx,by,R,nx,ny);g.restore()}
  g.restore();const mz_=M.hw*(1-1/z),donde={x:V.W/2+s0*z*(bx-lim(fx,-mz_,mz_)),y:V.floor+s0*(fy+z*(by-fy)),R:R*s0*z,z};
  // lo que quedó de la burbuja
  if(W<.8&&!calm){const u=W/.8,Q=Math.hypot(V.W,V.H)*.34*(1+u*.8);g.save();g.translate(V.W/2,V.H*.5);g.globalAlpha=1-u;for(let i=0;i<14;i++){const a=i*.4488+.2;l(g,i%3?'#fff':'#bfeaf2',12*(1-u)+2,()=>g.arc(0,0,Q,a,a+.26*(1-u)));f(g,'#fff',()=>g.arc(Math.cos(a+.3)*Q*1.08,Math.sin(a+.3)*Q*1.08+u*u*60,7*(1-u),0,7))}g.restore()}
  return donde;
}

/* ---------- de quién era el sueño ----------
   El final de Ya voy. W: tiempos desde la campanada.
   0 la oveja, el despertador de las 4:15 · 3 rasca · 4 ¡PAC! · 5 le cae a Pico · 5.4 "Juego" · 7 sigue sonando, y ella abre un ojo
   8.4 la cámara se sale: todo eso cabía en una burbuja · 12 el cuarto de Pico, que duerme como si nada junto al despertador de verdad
   19.2 el despertador se rinde
   Nada del cuarto se explica: la foto de la tía, la oveja de peluche, el oso con sus tarjetas, el pueblito de juguete con su tren y el cencerro en la cama */
const SUENA=[[0,1],[1,.8],[2,.8],[3,.9],[7,.2],[8,.28],[9,.36],[10,.42],[11,.46],[12,.6],[13,.46],[14,.46],[15,.6],[16,.5],[17,.55],[18,.35],[18.6,.22]], RINDE=19.2;
const repica=W=>{if(W<4||W>=RINDE)return 0;let v=0;for(const [x,q] of SUENA)if(W>=x&&W<x+.62)v=q;return v>0?.45+v*.6:0};
function cuarto(g,V,C){
  const {W,sec}=C,e=calm?(W>=10?1:0):sua((W-8.4)/3.9),pant=V.H-V.top,s=Math.min(V.W/500,pant/590,1.7),ox=V.W/2,oy=Math.min(V.H-s*246,V.top+pant*.63);
  const Rc=Math.hypot(V.W,V.H)/2*1.01,b0=[-34,-166],X1=ox+b0[0]*s,Y1=oy+b0[1]*s,R1=146*s,k1=R1/Rc,re=calm?1:1+.028*Math.sin(sec*1.6)*sua((e-.8)/.2),k=Math.exp(Math.log(k1)*e)*re,q=(1-Math.exp(Math.log(k1)*e))/(1-k1),cx=mz(V.W/2,X1,q),cy=mz(V.H/2,Y1,q),zr=Math.exp(Math.log(k1)*(e-1));
  if(e>0){g.save();g.translate(cx,cy);g.scale(zr,zr);g.translate(-X1,-Y1);g.translate(ox,oy);g.scale(s,s);
    const hw=V.W/2/s+30,ab=(V.H-oy)/s+30,te=oy/s+30,rep=repica(W),cae=sua((W-RINDE)/.35);
    // pared, tarde y piso
    f(g,'#f6d9a4',()=>g.rect(-hw,-te,hw*2,te+120));f(g,'#f1cd8f',()=>{for(let x=-Math.ceil(hw/56)*56;x<hw;x+=56)g.rect(x,-te,26,te+120)});t_(g,NIE,4.5,()=>g.rect(-hw-9,92,hw*2+18,20));
    f(g,'#b97a50',()=>g.rect(-hw,112,hw*2,ab));l(g,'#a0653f',3.4,()=>{for(let y=146;y<ab;y+=36){g.moveTo(-hw,y);g.lineTo(hw,y)}});l(g,INK,4.5,()=>{g.moveTo(-hw,112);g.lineTo(hw,112)});
    E(g,'#2f8f95',0,206,226,44,0,4.5);l(g,'#8fd4d0',4,()=>g.ellipse(0,206,200,34,0,0,7));
    // la ventana: montañas
    const vent=(x,y,w,h)=>{g.save();g.translate(x,y);t_(g,'#8a5236',4.5,()=>g.roundRect(-w/2-8,-h/2-8,w+16,h+16,5));g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();f(g,'#83d2cb',()=>g.rect(-w/2,-h/2,w,h));E(g,'#fbe9ae',-w*.1,-h*.02,w*.36,w*.36,0,0);E(g,'#fffbe6',-w*.1,-h*.02,w*.2,w*.2,0,0);
      f(g,'#5f8fa0',()=>{g.moveTo(-w*.6,h*.5);g.lineTo(-w*.26,h*.06);g.lineTo(0,h*.4);g.lineTo(w*.28,-h*.06);g.lineTo(w*.7,h*.5)});f(g,NIE,()=>{g.moveTo(w*.28,-h*.06);g.lineTo(w*.17,h*.09);g.lineTo(w*.27,h*.05);g.lineTo(w*.38,h*.1)});f(g,'#74ad55',()=>{g.moveTo(-w/2,h*.34);g.quadraticCurveTo(0,h*.22,w/2,h*.36);g.lineTo(w/2,h/2);g.lineTo(-w/2,h/2)});g.restore();l(g,INK,4,()=>g.rect(-w/2,-h/2,w,h));l(g,INK,9,()=>{g.moveTo(0,-h/2);g.lineTo(0,h/2)});l(g,'#8a5236',3.4,()=>{g.moveTo(0,-h/2);g.lineTo(0,h/2)});g.restore()};
    vent(196,-204,86,112);if(hw>470)vent(-392,-190,120,140);
    // la foto de la tía
    g.save();g.translate(-213,-232);g.rotate(-.05);t_(g,MOS,4.5,()=>g.roundRect(-37,-44,74,88,4));g.save();g.beginPath();g.rect(-28,-35,56,70);g.clip();f(g,'#7cc7c4',()=>g.rect(-28,-35,56,70));g.translate(-22,58);g.scale(.34,.34);tia(g,0,{quieta:1});g.restore();l(g,INK,3.4,()=>g.rect(-28,-35,56,70));g.restore();
    if(hw>420){// un estante con libros, para que la pared no se quede sola
      g.save();g.translate(372,-96);for(const [x,w,h,c] of[[-52,16,50,COR],[-35,13,58,'#2f6f86'],[-21,18,44,MOS],[-2,14,54,'#8a6fc0'],[14,15,47,TUR]])t_(g,c,3.8,()=>g.rect(x,-h,w,h));t_(g,'#8a5236',4.5,()=>g.roundRect(-68,0,136,13,3));g.restore()}
    // la cama
    for(const x of[-66,226])t_(g,'#8a5236',4.5,()=>g.rect(x,88,17,50));t_(g,'#a5653f',5,()=>g.roundRect(222,-46,26,170,9));E(g,'#a5653f',235,-50,14,14,0,4.5);t_(g,NIE,4.5,()=>g.roundRect(-72,52,300,42,9));t_(g,'#a5653f',5,()=>g.roundRect(-78,84,312,24,6));
    cencerro(g,250,-14,{k:.72,ba:rep&&!calm?Math.sin(sec*20)*.5:0,rot:rep&&!calm?Math.sin(sec*20)*.07:0});
    g.save();g.translate(186,26);g.rotate(-.12);t_(g,'#fffdf4',4.5,()=>g.roundRect(-42,-26,84,54,22));g.restore();
    const br=calm?0:Math.sin(sec*1.6);g.save();g.translate(150,78);g.scale(1.15,1.15);pico(g,0.5,{dor:1,rec:.75-br*.1,cab:.2+br*.035});g.restore();
    const Q=()=>{g.moveTo(-84,106);g.quadraticCurveTo(-90,56,-62,50);g.bezierCurveTo(-10,40,30,44,66,30+br*1.5);g.bezierCurveTo(100,14-br*3,168,8-br*4,190,28);g.quadraticCurveTo(208,46,204,106);g.quadraticCurveTo(60,116,-84,106)};
    t_(g,'#2f6f86',5,Q);g.save();g.beginPath();Q();g.clip();for(const [d,c,w] of[[0,NIE,11],[17,COR,8],[31,NIE,5]])for(const x of[-40,56,152])l(g,c,w,()=>{g.moveTo(x+d-10,0);g.quadraticCurveTo(x+d+8,60,x+d-4,120)});g.restore();l(g,INK,5,Q);
    // la oveja de peluche, a los pies
    g.save();g.translate(-40,38);t_(g,'#f7c3d8',4,()=>rueda(g,0,0,27,20,9,.16));dormilona(g,-20,2,.3,'#ffe3ee','#5a3c6e');g.restore();
    // z
    if(!calm){const u=(sec*.45)%1;g.save();g.globalAlpha=Math.sin(u*Math.PI);g.fillStyle=NIE;g.strokeStyle=INK;g.lineWidth=6;g.lineJoin='round';g.font=`400 ${27+u*13}px Shrikhand,Georgia,serif`;g.textAlign='center';g.strokeText('z',158+u*14,-84-u*30);g.fillText('z',158+u*14,-84-u*30);g.restore()}
    // el buró y el despertador de verdad
    for(const x of[-236,-146])t_(g,'#8a5236',4,()=>g.rect(x,104,12,34));t_(g,'#c98a4b',5,()=>g.roundRect(-240,46,112,64,5));t_(g,'#b87a3f',4,()=>g.rect(-228,64,88,30));E(g,MOS,-184,79,5.5,5.5,0,3.4);t_(g,'#c98a4b',5,()=>g.roundRect(-248,38,128,13,5));
    if(rep&&!calm)for(let i=0;i<3;i++){const u=(sec*2.4+i/3)%1;g.save();g.globalAlpha=(1-u)*Math.min(1,rep);for(const d of[-1,1])l(g,INK,4,()=>g.arc(-184,-16,62+u*26,d>0?-.5:Math.PI-.3,d>0?.3:Math.PI+.5));g.restore()}
    {const h=W-RINDE,bo=h>.35&&h<1.2&&!calm?Math.abs(Math.sin((h-.35)*7))*5*(1-(h-.35)/.85):0;g.save();g.translate(-184,39-bo);g.rotate(-cae*.3);g.scale(1+cae*.03,1-cae*.05);reloj_(g,0,cae*3,1.62,sec,{rep,min:15});g.restore();if(h>.1&&h<2.4&&!calm){const u=(h-.1)/2.3;g.save();g.globalAlpha=1-u;for(const [x,y,r] of[[-196,-74,9],[-176,-88,7],[-212,-92,6]])E(g,NIE,x-u*10,y-u*34,r*(.7+u*.8),r*(.7+u*.8),0,3);g.restore()}}
    // lo que hay tirado en el tapete
    g.save();g.translate(150,196);g.scale(.72,.72);pueblo(g,0,{n:0,L:luz(0),dt:9,sinLetrero:1});g.restore();
    trencito(g,-92,206);g.save();g.translate(34,214);g.rotate(.1);g.scale(.78,.78);bruno(g,0,{real:1,ca:['15','40'],mx:-.4});g.restore();
    g.restore()}
  // la burbuja, con todo lo que creíamos que era de verdad
  g.save();g.beginPath();g.arc(cx,cy,Rc*k,0,7);g.clip();g.translate(cx,cy);g.scale(k,k);g.translate(-V.W/2,-V.H/2);C.dentro(g,Rc);g.restore();
  if(e>0){const R=Rc*k,n=[72,2],nx=cx+(ox+n[0]*s-X1)*zr,ny=cy+(oy+n[1]*s-Y1)*zr,d=Math.hypot(nx-cx,ny-cy)||1,w=Math.max(4,4.5*s);g.save();g.globalAlpha=.22*e;f(g,'#e6fbff',()=>{g.arc(cx,cy,R,0,7);g.arc(cx+R*.07,cy+R*.07,R*.9,7,0,true)});g.globalAlpha=1;l(g,INK,w,()=>g.arc(cx,cy,R,0,7));l(g,'#fff',Math.max(3,R*.045),()=>g.arc(cx,cy,R*.84,3.5,4.3));l(g,INK,w,()=>{g.moveTo(nx,ny);g.lineTo(cx+(nx-cx)/d*R,cy+(ny-cy)/d*R)});g.restore()}
}
/* un trenecito de madera */
function trencito(g,x,y){g.save();g.translate(x,y);l(g,INK,4,()=>{g.moveTo(-78,9);g.lineTo(74,9)});for(const [a,w,c] of[[-66,40,MOS],[-18,40,'#4fb9c4']]){t_(g,c,4,()=>g.roundRect(a,-20,w,22,4));for(const q of[9,31])E(g,PEZ,a+q,3,6.5,6.5,0,3.4)}l(g,INK,4,()=>{g.moveTo(-26,-6);g.lineTo(-18,-6);g.moveTo(22,-6);g.lineTo(30,-6)});
  t_(g,COR,4,()=>g.roundRect(30,-22,38,24,5));t_(g,COR,4,()=>g.rect(30,-38,18,18));t_(g,NIE,3,()=>g.rect(34,-34,10,9));t_(g,PEZ,3.4,()=>g.rect(55,-34,8,12));for(const q of[39,59])E(g,PEZ,q,3,6.5,6.5,0,3.4);g.restore()}
/* a oscuras: solo se ve que Pico sigue dormida */
function dormida(g,V,sec){const s=Math.min(V.W/500,(V.H-V.top)/590,1.7);g.save();g.translate(V.W/2,V.H*.56);g.scale(s,s);l(g,'#fff6e3',5,()=>{for(const e of[-13,13]){g.moveTo(e+8.500,1);g.arc(e,-2,9,.35,Math.PI-.35)}});if(!calm){const u=(sec*.45)%1;g.globalAlpha=Math.sin(u*Math.PI);g.fillStyle='#fff6e3';g.font=`400 ${20+u*12}px Shrikhand,Georgia,serif`;g.fillText('z',44+u*14,-34-u*30)}g.restore()}

/* ---------- letreros ---------- */
function letrero(g,V,a){if(!a)return;let z=Math.min(25,V.W*.058,V.H*.054);const F=q=>g.font=`400 ${q}px Shrikhand,Georgia,serif`;g.textAlign='center';g.textBaseline='middle';F(z);let w=g.measureText(a).width;if(w>V.W-64){z*=(V.W-64)/w;F(z);w=V.W-64}const h=z*1.7,x=V.W/2,y=V.H-h/2-(V.H<480?7:16),W=w/2+z*.8;
  for(const e of[-1,1])t_(g,'#b8341f',4,()=>{g.moveTo(x+e*(W-10),y-h/2+7);g.lineTo(x+e*(W+15),y-h/2+7);g.lineTo(x+e*(W+7),y+5);g.lineTo(x+e*(W+15),y+h/2+4);g.lineTo(x+e*(W-10),y+h/2+4);g.closePath()});t_(g,COR,4,()=>g.rect(x-W,y-h/2,W*2,h));g.fillStyle=NIE;g.fillText(a,x,y+z*.06)}
const GUIA={p:'Tan… tolón… ¡pégale!',g:'Sube, cuelga, baja, tolón… ¡pégale!',r:'Rasca, rasca, ¡PAC!… ¡pégale ya!',c:'Ti-ti… ¡tin!',F:'¡¿Hasta dónde la mandó?!'};
const LEC=[['Plana','Tan, tolón y tú. Tres tiempos parejitos','p p p p p p p',2],['Globo','Sube, cuelga y baja. Cae en la lámina y luego contigo','g g g g g g',2],['Remate','Rasca la pezuña, ¡PAC!, y en el que sigue ya es tuya','r r r r p r r r',2],['La campanita','Chiquita y rápida: ti-ti ¡tin!, mientras la grande anda arriba','gc gc gc gc p~ gc p~',2]];
const CAST=(fn)=>(g,t)=>{g.save();fn(g,t);g.restore()};
const G={
  id:'valleU',name:'Valle de por medio',night:'24,22,52',floor:.74,songVol:.62,bank:{song:'banco.mp3',data:BANCO},
  text:{scene:'Escena: dos cabras juegan ping-pong con un cencerro, de una montaña a otra. En medio hay un pueblito que ya no puede más',
    intro:'La Tía Risco te manda un cencerro de montaña a montaña sin voltear a verte. El sonido de su golpe te dice cuándo llega.',dark:'Con los ojos cerrados',learn:'Práctica',quit:'Abandonar el partido',other:'Volver',guide:'Mostrar las ayudas',
    learnp:'Primero lo hace Pico sola y luego te toca.',learnend:'Un truco: lo último que oyes (el tolón o el ¡PAC!) siempre suena un tiempo antes que tú.',
    ranks:['Partido, set y campana','La tía casi voltea','Digno, dice Bruno, y pone un siete','El pueblo pide tiempo','El cencerro sigue cayendo'],count:(a,b)=>`Regresaste ${a} de ${b}.`,help:'En Práctica puedes ensayar cada golpe por separado.',burnt:()=>'',endless:n=>`${n}`},
  levels:[{id:'partido',name:'Jugar el partido',note:'A un solo set. Lo que dure el pueblo',niv:'Media',sub:`${Math.round(DATA.partido.len)} s`,color:MOS,ink:INK,song:'partido.mp3',data:DATA.partido}],
  lessons:LEC.map(([name,desc,van,demo])=>({name,desc,van,demo,id:'prac'})),
  cast:[{name:'Tía Risco',desc:'Invicta desde 1961. No ha visto un solo partido.',draw(g,t){g.translate(-14,10);g.scale(.5,.5);const p=t%2.4;tia(g,t,{pose:'lima',cab:p<.5?.42*Math.exp(-p/.11)*Math.cos(p*15):p>2.2?-.24*sua((p-2.2)/.15):0})}},
    {name:'Pico',desc:'Eres tú. Le pega con todo y con los ojos medio cerrados.',draw(g,t){g.translate(4,8);const p=t%1.6;pico(g,t,{cab:p<.5?.8*Math.exp(-p/.12)*Math.cos(p*14):p>1.25?-.6*sua((p-1.25)/.25):0,rec:p>1.25?sua((p-1.25)/.25):0,sal:p<.3?Math.sin(p/.3*Math.PI)*12:0,mood:p<.55?1:0,con:1,mx:.8})}},
    {name:'Bruno',desc:'Juez. Lleva la cuenta. No dice de qué.',draw(g,t){g.translate(0,-2);g.scale(.98,.98);const k=Math.floor(t/1.3),u=(t%1.3)/.22;bruno(g,t,{mx:Math.sin(t*1.8),ca:TARJ[(k-(u<.5?1:0)+TARJ.length)%TARJ.length],vu:Math.min(1,u)})}},
    {name:'El pueblo',desc:'Fundado en 1702. Tranquilo hasta esta mañana.',draw(g,t){g.translate(-14,6);g.scale(1.02,1.02);const d=t%1.8;pueblo(g,t,{n:14,sq:Math.exp(-d/.09)*Math.cos(d*24),dt:d,mx:Math.sin(t*1.7),my:-.4,L:LUZ[0]})}},
    {name:'La campanita',desc:'Se le perdió a un gato. Está encantada.',draw(g,t){const p=(t*1.6)%1;g.translate(0,-34-Math.abs(Math.sin(p*Math.PI))*52);campanita(g,0,0,t*5,3)}}],
  build,draw,tick:mover,
  reset(){st.fx.length=0;st.yo=st.aire=st.mal=st.golpe=st.vt=-9;st.zf=0;st.tar=0;st.kt=st.mt='';st.pa=0},
  suena(t,n){if(n.k==='c')S.tilin(t,n.m);else{S.mio(t,n.m,n.k==='F'?1.2:1);if(n.k==='r'||n.k==='F')S.truena(t)}},
  onHit(a,ca,why){const r=Core.run,A=Core.ac.currentTime,M=VE.M;for(const n of a){n.ya=n.auto?n.t:r.now;G.suena(n.auto?Math.max(A,r.start+n.t):A,n);st.yo=r.now;st.kt=n.k;st.mal=-9;st.tar++;st.vt=r.now;if(!M)continue;
      const [x,y]=n.k==='c'?M.HC:M.HP,f=n.k==='r'||n.k==='F';
      if(n.k==='c'){rayos(x,y,16,'#ffe489',ca===2?6:4)}
      else{st.fx.push({es:1,x:x-12,y:y-8,R:(f?62:36)*(ca===2?1:.8),a:Math.random(),p:f?11:8,c:f?'#ffe489':'#fff',v:f?.16:.12,m:f?.16:.12});rayos(x,y,f?46:32,NIE,ca===2?9:5);st.golpe=r.now;st.zf=f?.075:ca===2?.03:.012;if(f)for(let k=0;k<4;k++)st.fx.push({at:1,hu:1,x:M.X-20+k*16,y:M.yP-6,vx:30+k*22,vy:-30-k*8,r:7,c:'#f2c79f',v:.4,m:.4})}
      if(n.k==='F'){const h=r.start+n.t,b=n.Q.b;}}
    if(why&&M)di(why,M.X-18,M.yP-176,17)},
  onMiss(n,why){const r=Core.run,A=Core.ac.currentTime,M=VE.M,q=n.Q,tc=r.start+n.t+(n.k==='c'?.08:.1),z=Math.max(A,tc);n.ya=r.now;st.yo=-9;st.mal=Math.max(r.now,n.t+(n.k==='c'?.08:.1));st.mt=n.k;S.fiu(A);
    if(n.k==='c')S.nariz(z);
    else{q.pasa=n.k==='r'||n.k!=='F'&&st.pa++%3===2;if(q.pasa){const m=st.pb=((st.pb??-1)+1)%3,b=q.b;S.gorro(z);S.cae(z+.06,.85*b);if(m<2)S[m?'miau':'trastes'](z+1.15*b);r.cayo={t:n.t+.1+1.15*b,m}}else S.gorro(z);if(n.k==='F')S.cae(z+.1,1.5*q.b)}
    if(M)di(why||(n.k==='c'?az(['¡mi nariz!','¡achú!']):az(['¡mi gorro!','¿quién apagó?','¡auch!'])),M.X-(M.hw<260?34:18),M.yP-184,18,'#ffd0c0',.75)},
  onStray(){const r=Core.run;S.fiu(Core.ac.currentTime);if(r.now-st.mal>.5){st.aire=r.now;st.yo=-9}},onBurn(){},
  /* con los ojos cerrados: solo los ojos (los de la tía, cerrados, como siempre) */
  eyes(g,V,o){const s=VE.s,M=VE.M;if(!M)return;const t=reloj(o),m=t-st.mal<.6&&st.mal>-5?-1:t-st.yo<.4&&st.yo>-5?1:0;g.save();g.translate(VE.cx,V.floor);g.scale(s,s);const F=o.run?.F;if(F&&r_abre(o.run,t)){E(g,'#fff6e3',-M.X+61,M.yT-142,8,9,0,0);E(g,'#181634',-M.X+62,M.yT-141,3.2,3.6,0,0)}else l(g,'#fff6e3',5,()=>{g.moveTo(-M.X+52,M.yT-144);g.quadraticCurveTo(-M.X+61,M.yT-139,-M.X+70,M.yT-143)});
    for(const e of[-1,1]){const x=M.X-46+e*11,y=M.yP-92;if(m>0)l(g,'#fff6e3',5,()=>g.arc(x,y+3,7,Math.PI+.25,-.25));else if(m<0)l(g,'#fff6e3',4.5,()=>{g.moveTo(x-6,y-5);g.lineTo(x+6,y+5);g.moveTo(x+6,y-5);g.lineTo(x-6,y+5)});else E(g,'#fff6e3',x,y,8,8,0,0)}if(o.still)part(g);g.restore()},
  over(g,V,o){const r=o.run;if(!r||!['play','pause'].includes(o.mode))return;const t=o.now;
    if(r.L.lesson)return letrero(g,V,t<r.tu-.05?'Oye y mira a Pico':t<r.tu+2.4?'¡Te toca!':'');
    const F=r.F,u=F?(t-F.T)/F.b:-1;if(u>=8&&u<12){const k=Math.floor(u),p=u-k,z=Math.min(V.W*.26,V.H*.24)*(calm?1:1+.35*Math.exp(-p/.12));g.save();g.globalAlpha=lim((1-p)*3);g.font=`400 ${z}px Shrikhand,Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=z*.16;g.strokeStyle=INK;const x=V.W/2+Math.min(V.W*.25,230),y=V.H*.36;g.strokeText(12-k,x,y);g.fillStyle=k===11?COR:MOS;g.fillText(12-k,x,y);g.restore()}
    if(!Core.set.guide)return;if(!r.pre){const v={};r.pre=[];for(const q of r.R){for(const k of[q.k,q.c?'c':''])if(GUIA[k]){v[k]=(v[k]||0)+1;if(v[k]<=(k==='F'?1:2)){const a=k==='c'?q.c[0]-q.b*.9:q.T-(k==='r'?q.b*1.05:.15);r.pre.push([a,k==='c'?q.c[0]+q.b*2:k==='F'?q.T+5*q.b:q.h+q.b*.8,GUIA[k]])}}}}
    const p=r.pre.find(([a,z])=>t>=a&&t<z);if(p)letrero(g,V,p[2])}
};


return {jugada,G,S,VE,st,draw,letrero,GUIA,despierta,cuarto,dormida,SUENA,RINDE,medidas};
})(Object.create(Core,{muestra:{value:(t,n,...a)=>Core.muestra(t,'v_'+n,...a)},silaba:{value:(t,n,...a)=>Core.silaba(t,'v_'+n,...a)},start:{value(){}}}));

const {G,S,st,VE,jugada}=MU.v;G.bank={song:'banco.mp3',data:BANCO};
/*hook*/
Core.pon(G,{S,st,VE,jugada});
}
})();