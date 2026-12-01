/**
 * JIAOBEI — animation and interaction engine.
 * No external dependencies. All artwork is drawn procedurally with Canvas 2D.
 * Recognition entry point: window.oracle.setResult('yes'|'no'|'open'|'idle').
 * The Teachable Machine camera adapter is implemented in recognition.js.
 */
(()=>{'use strict';
const $=id=>document.getElementById(id),canvas=$('art'),ctx=canvas.getContext('2d'),app=$('app');
const { scenes, elements } = window.JIAOBEI_CONFIG;
let state='idle',variant=6,w=0,h=0,r=0,cx=0,cy=0,now=0,start=0,last=0,transition=1,copyTimer,toastTimer,projection=false,audio=null,audioOn=false,previousFocus=null;
let pausedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand=n=>{let x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)},lerp=(a,b,t)=>a+(b-a)*t;
const particles=Array.from({length:100},(_,i)=>({x:rand(i+1),y:rand(i+202),s:.4+rand(i+409)*1.2,phase:rand(i+909)*6.28}));
const color=(rgb,a)=>`rgba(${rgb},${Math.max(0,Math.min(1,a))})`;
function size(){w=app.clientWidth;h=app.clientHeight;const d=Math.min(devicePixelRatio||1,1.8);canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);ctx.setTransform(d,0,0,d,0,0);cx=w/2;cy=h*.405;r=Math.min(w*.315,h*.265,285);if(w<760){r=Math.min(w*.40,h*.235);cy=h*.385;}}
new ResizeObserver(size).observe(app);size();
function line(points,stroke,width=1){ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}
function ring(t){ctx.save();ctx.translate(cx,cy);ctx.rotate(Math.sin(t*.05)*.025);[1,1.035,1.16].forEach((k,i)=>{ctx.beginPath();ctx.arc(0,0,r*k,0,Math.PI*2);ctx.strokeStyle=color('182,154,97',i===1?.24:.16);ctx.lineWidth=i===1?.65:1;ctx.stroke()});
for(let i=0;i<64;i++){let a=i*Math.PI/32;const major=i%8===0;line([[Math.cos(a)*r*1.07,Math.sin(a)*r*1.07],[Math.cos(a)*r*(major?1.115:1.085),Math.sin(a)*r*(major?1.115:1.085)]],color('182,154,97',major?.30:.12),.7)}
for(let i=0;i<16;i++){let a=i*Math.PI/8;ctx.beginPath();ctx.arc(Math.cos(a)*r*1.16,Math.sin(a)*r*1.16,i%4===0?2.2:1.2,0,6.283);ctx.fillStyle=color('182,154,97',i%4===0?.5:.24);ctx.fill()}
ctx.setLineDash([2,7]);ctx.beginPath();ctx.arc(0,0,r*.86,0,6.283);ctx.strokeStyle=color('182,154,97',.06);ctx.stroke();ctx.setLineDash([]);ctx.restore()}
function cloud(x,y,s,alpha,flip,t){ctx.save();ctx.translate(x,y);ctx.scale(s*(flip?-1:1),s);ctx.strokeStyle=color('182,154,97',alpha);ctx.lineWidth=.8/Math.max(s,.1);for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(-75-k*10,22+k*8);ctx.bezierCurveTo(-30,25+k*8,-57,-10-k*5,-18,-7-k*8);ctx.bezierCurveTo(-25,-45-k*7,35,-57-k*3,38,-18-k*4);ctx.bezierCurveTo(66,-23-k*4,87,0,67,13+k*5);ctx.bezierCurveTo(42,32+k*9,11,8+k*4,21,-5);ctx.bezierCurveTo(28,-15,41,-7,35,1);ctx.stroke()}ctx.restore()}
function atmosphere(t){particles.forEach((p,i)=>{let xx=(p.x*w+Math.sin(t*.055+p.phase)*18),yy=(p.y*h-t*(1+p.s)*1.5)%h;if(yy<0)yy+=h;let a=(.10+.13*(.5+.5*Math.sin(t*.6+p.phase)));ctx.fillStyle=color('211,190,139',a);ctx.beginPath();ctx.arc(xx,yy,p.s*.65,0,6.283);ctx.fill()});
for(let i=0;i<6;i++){let a=i*Math.PI/3+t*.008;let rr=r*(.9+.11*Math.sin(t*.12+i));cloud(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr*.65,r/240*(.55+rand(i+29)*.5),state==='open'?.17:.11,i%2===0,t)}
const grad=ctx.createRadialGradient(cx,cy,0,cx,cy,r*1.6);grad.addColorStop(0,color(state==='no'?'100,77,48':'139,107,58',state==='yes'?.08:.04));grad.addColorStop(1,'transparent');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h)}
function moon(x,y,length,height,angle,light,alpha,t){ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(length/190,height/95);const p=new Path2D();p.moveTo(-95,-9);p.bezierCurveTo(-59,-27,44,-31,95,-9);p.bezierCurveTo(69,67,-48,76,-95,-9);p.closePath();
ctx.shadowColor=light?'#b9a57433':'#bc4e3930';ctx.shadowBlur=24;let g=ctx.createLinearGradient(-65,-30,60,75);if(light){g.addColorStop(0,color('229,216,181',alpha*.85));g.addColorStop(.45,color('182,163,118',alpha*.66));g.addColorStop(1,color('95,91,66',alpha*.15))}else{g.addColorStop(0,color('201,102,72',alpha));g.addColorStop(.45,color('176,73,47',alpha*.94));g.addColorStop(1,color('91,48,32',alpha*.64))}ctx.fillStyle=g;ctx.fill(p);ctx.shadowBlur=0;ctx.strokeStyle=color(light?'226,206,157':'210,123,88',alpha*.8);ctx.lineWidth=.75;ctx.stroke(p);
ctx.save();ctx.clip(p);for(let j=0;j<22;j++){let yy=j*4-18;ctx.beginPath();ctx.moveTo(-110,yy);ctx.bezierCurveTo(-30,yy+12+Math.sin(t*.2+j)*2,20,yy-12,110,yy+2);ctx.strokeStyle=color(light?'235,220,180':'230,143,96',alpha*(j%4===0?.12:.04));ctx.lineWidth=.6;ctx.stroke()}ctx.restore();ctx.restore()}
function paired(t,age){let sx=r*.32,sy=r*.14,len=r*.73,ht=r*.36,a=-.38,b=2.75,opacity=.95;const breath=Math.sin(t*.5)*3;
if(state==='yes'){sx=r*.39;sy=r*.12;a=-.3;b=2.84;opacity=.96}
if(state==='no'){sx=r*.39;sy=r*.10;a=-.18;b=2.97;opacity=.86}
if(state==='open'){sx=r*(.32+.08*Math.sin(t*.21));sy=r*.18;a=-.35+Math.sin(t*.16)*.2;b=2.8-Math.sin(t*.18)*.2;opacity=.83+.09*Math.sin(t*.7)}
moon(cx-sx,cy-sy+breath,len,ht,a,state==='yes',opacity*transition,t);
moon(cx+sx,cy+sy-breath,len,ht,b,false,opacity*transition,t+4);
}
function yesVisual(t,age){const reveal=Math.min(1,age/3);ctx.save();ctx.translate(cx,cy);for(let i=0;i<8;i++){ctx.beginPath();let shift=(i-3.5)*5;for(let j=0;j<=100*reveal;j++){let u=j/100,xx=(u-.5)*r*2.6,yy=Math.sin(u*5+t*.15)*r*.16+shift+Math.sin(u*9+t*.3)*3;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.strokeStyle=color('214,192,137',(.18-i*.012)*transition);ctx.lineWidth=i===0?1.3:.65;ctx.stroke()}for(let j=0;j<8;j++){let u=((t*.06+j/8)%1);ctx.beginPath();ctx.arc((u-.5)*r*2.6,Math.sin(u*5+t*.15)*r*.16,1.2,0,6.28);ctx.fillStyle=color('239,219,164',.45*transition);ctx.fill()}ctx.restore()}
function noVisual(t,age){ctx.save();ctx.translate(cx,cy);for(let i=0;i<9;i++){let xx=(i-4)*5;ctx.beginPath();ctx.moveTo(xx,-r*.62);ctx.bezierCurveTo(xx+Math.sin(t*.3+i)*3,-r*.2,xx+Math.cos(t*.3+i)*3,r*.2,xx,r*.62);ctx.strokeStyle=color('182,154,97',(.14-Math.abs(i-4)*.02)*transition);ctx.lineWidth=.7;ctx.stroke()}
for(let k=0;k<7;k++){ctx.beginPath();let yy=(k-3)*9;ctx.moveTo(-r*1.17,yy+Math.sin(t*.3+k)*5);ctx.bezierCurveTo(-r*.65,yy-r*.15,-r*.35,yy+r*.2,-14,yy);ctx.strokeStyle=color('182,154,97',.11*transition);ctx.stroke()}
ctx.beginPath();ctx.ellipse(r*.65,r*.62,r*.3,r*.10,-.2,0,Math.PI*2);ctx.strokeStyle=color('182,154,97',.17*transition);ctx.stroke();ctx.restore()}
function nature(t){ctx.save();ctx.translate(cx,cy);ctx.strokeStyle=color('192,174,127',.32*transition);ctx.lineWidth=.7;const R=r;
if(variant===0){for(let i=0;i<8;i++){ctx.beginPath();ctx.ellipse(0,-R*.08+i*3,R*(.65+i*.06),R*(.35+i*.03),-.28,Math.PI*1.05,Math.PI*2.05);ctx.stroke()}for(let i=0;i<12;i++){let x=(rand(i+800)-.5)*R*1.5,y=(rand(i+600)-.5)*R*1.2;ctx.fillStyle=color('218,200,154',(.2+.1*Math.sin(t+i))*transition);ctx.fillRect(x,y,1.3,1.3)}}
if(variant===1){for(let i=0;i<14;i++){let pts=[];for(let j=0;j<=80;j++){let x=(j/80-.5)*R*1.8,y=R*.25+i*3+Math.sin(j*.075+i*.16+t*.08)*R*.12;pts.push([x,y])}line(pts,color('182,154,97',(.07+i*.007)*transition),.7)}}
if(variant===2){for(let k=0;k<4;k++){let pts=[];for(let j=0;j<9;j++)pts.push([Math.sin(j*1.9+k)*R*.12+(k-1.5)*R*.25,-R*.7+j*R*.17]);line(pts,color('207,187,139',(.08+.05*Math.sin(t*.65+k))*transition),.9)}}
if(variant===3){for(let k=0;k<14;k++){let pts=[];for(let j=0;j<=70;j++){let u=j/70;pts.push([(u-.5)*R*2.2,Math.sin(u*5+t*.22+k*.2)*R*.20+(k-7)*5])}line(pts,color('182,154,97',.23*transition),.65)}}
if(variant===4||variant===7){for(let k=0;k<11;k++){ctx.beginPath();let rr=R*(.20+k*.066);ctx.ellipse(0,R*.2,rr,rr*(variant===7?.35:.58),Math.sin(t*.15)*.08,0,Math.PI*2);ctx.strokeStyle=color('182,154,97',(.12+.04*Math.sin(t-k*.5))*transition);ctx.stroke()}if(variant===7){ctx.beginPath();ctx.arc(0,-R*.2,R*.17,0,6.28);ctx.strokeStyle=color('211,195,149',.2*transition);ctx.stroke()}}
if(variant===5){for(let i=0;i<15;i++){let pts=[];for(let j=0;j<55;j++){let u=j/54;pts.push([Math.sin(u*4+t*.35+i*.18)*R*.12+(i-7)*R*.022*(1-u),R*.6-u*R*1.18])}line(pts,color(i%3?'183,119,74':'210,174,112',.17*transition),.75)}}
if(variant===6){for(let i=0;i<9;i++){let pts=[];for(let j=0;j<85;j++){let u=j/84,x=(u-.5)*R*1.85,y=R*.45-Math.exp(-Math.pow((u-.47)*3.5,2))*R*.97+i*5+Math.sin(u*14+i*.13)*R*.06;pts.push([x,y])}line(pts,color('182,154,97',(.22-i*.016)*transition),.8)}}
ctx.restore()}
function veil(t){ctx.save();for(let i=0;i<5;i++){let x=cx+Math.sin(t*.12+i*2)*r*.55,y=cy+Math.cos(t*.15+i*1.4)*r*.4;let g=ctx.createRadialGradient(x,y,0,x,y,r*.65);g.addColorStop(0,color('19,24,17',.20));g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(cx-r*1.5,cy-r*1.5,r*3,r*3)}ctx.restore()}
function frame(ms){if(!last)last=ms;const dt=Math.min((ms-last)/1000,.05);last=ms;now+=pausedMotion?dt*.14:dt;transition=Math.min(1,transition+dt*.65);ctx.clearRect(0,0,w,h);atmosphere(now);ring(now);if(state==='yes')yesVisual(now,now-start);if(state==='no')noVisual(now,now-start);if(state==='open')nature(now);paired(now,now-start);if(state==='open')veil(now);requestAnimationFrame(frame)}requestAnimationFrame(frame);
function updateText(){const s=scenes[state];$('eyebrow').textContent=(state==='idle'?s.en:s.cn+' · '+s.en)+(state==='open'?' / '+elements[variant].name:'');$('scene-title').textContent=s.title;$('scene-description').textContent=s.text;$('count').textContent=s.index;$('state-mini').textContent=s.en;$('variant-button').hidden=state!=='open';$('variant-button').textContent=state==='open'?elements[variant].name+' · Another image ↻':'';}
function setState(next){if(!scenes[next] || next===state)return;if(next==='open'&&state!=='open')variant=Math.floor(Math.random()*8);state=next;start=now;transition=.25;document.querySelectorAll('.state-button').forEach(b=>{const active=b.dataset.state===state;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});$('copy').classList.add('changing');clearTimeout(copyTimer);copyTimer=setTimeout(()=>{updateText();$('copy').classList.remove('changing')},180);retune();}
document.querySelectorAll('[data-state]').forEach(b=>b.addEventListener('click',()=>setState(b.dataset.state)));
$('variant-button').addEventListener('click',()=>{variant=(variant+1+Math.floor(Math.random()*7))%8;transition=.25;updateText()});
function notify(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3200)}
function toggleProjection(){projection=!projection;document.body.classList.toggle('projection',projection);$('projection').setAttribute('aria-pressed',String(projection));if(projection)notify('Projection view · H to show controls · F for fullscreen');}
$('projection').onclick=toggleProjection;$('exit-projection').onclick=()=>{if(projection)toggleProjection()};
async function fullscreen(){try{if(!document.fullscreenElement){if(!app.requestFullscreen)throw Error();await app.requestFullscreen()}else await document.exitFullscreen()}catch{notify('Fullscreen is unavailable in this preview. Projection view still works.')}}
function showAbout(){previousFocus=document.activeElement;$('about-dialog').hidden=false;$('close-about').focus()}
function closeAbout(){$('about-dialog').hidden=true;previousFocus?.focus()}
$('about').onclick=showAbout;$('close-about').onclick=closeAbout;$('about-dialog').onclick=e=>{if(e.target===$('about-dialog'))closeAbout()};
document.addEventListener('keydown',e=>{if(!$('about-dialog').hidden){if(e.key==='Escape')closeAbout();if(e.key==='Tab'){e.preventDefault();$('close-about').focus()}return;}if(e.altKey||e.ctrlKey||e.metaKey)return;const key=e.key.toLowerCase();if(e.code==='Space'){if(e.target.closest('button'))return;e.preventDefault();setState('idle')}else if(key==='0')setState('idle');else if(key==='1')setState('yes');else if(key==='2')setState('no');else if(key==='3')setState('open');else if(key==='h')toggleProjection();else if(key==='f')fullscreen();else if(key==='Escape'&&projection)toggleProjection();else if(key==='arrowright'||key==='arrowleft'){e.preventDefault();let keys=['idle','yes','no','open'];setState(keys[(keys.indexOf(state)+(key==='arrowright'?1:3))%4])}});
async function sound(){try{if(!audio){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error();const ac=new AC(),gain=ac.createGain();gain.gain.value=0;gain.connect(ac.destination);let oscillators=[110,164.81,220].map((f,i)=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;g.gain.value=[.40,.16,.08][i];o.connect(g);g.connect(gain);o.start();return o});audio={ac,gain,oscillators};}await audio.ac.resume();audioOn=!audioOn;audio.gain.gain.setTargetAtTime(audioOn?.075:0,audio.ac.currentTime,.8);$('sound-label').textContent=audioOn?'Sound on':'Sound off';$('sound').setAttribute('aria-pressed',String(audioOn));$('sound').setAttribute('aria-label',audioOn?'Disable ambient sound':'Enable ambient sound');retune()}catch{notify('Audio is unavailable in this browser. The visual experience is still active.')}}
function retune(){if(!audio)return;const notes=state==='yes'?[110,165,220]:state==='no'?[98,147,196]:state==='open'?[103.83,155.56,207.65]:[110,164.81,220];audio.oscillators.forEach((o,i)=>o.frequency.setTargetAtTime(notes[i],audio.ac.currentTime,1.4))}
$('sound').onclick=sound;
// Recognition adapters call oracle.setResult('yes'|'no'|'open'|'idle').
// The unresolved image variant is randomized whenever that state first opens.
// Repeated identical results are ignored to prevent animation flicker.
window.addEventListener('jiaobei:result', event => {
  const result = typeof event.detail === 'string' ? event.detail : event.detail?.result;
  setState(result);
});
window.oracle={setResult:setState,getState:()=>({state,variant:elements[variant].name}),nextVariant:()=>$('variant-button').click()};
})();
