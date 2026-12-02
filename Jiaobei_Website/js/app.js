(()=>{'use strict';
const $=id=>document.getElementById(id),scenes=window.JIAOBEI_CONFIG.scenes;
let state='idle',toastTimer=0,previousFocus=null,scrollQueued=false;
function notify(text,duration=3600){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,duration)}
function setState(next){if(!scenes[next])return;state=next;document.body.dataset.state=state;const scene=scenes[state];$('result-title').textContent=scene.title;$('result-cn').textContent=scene.cn;$('result-text').textContent=scene.text;$('header-state').textContent=state==='idle'?'WAITING':scene.cn+' / '+state.toUpperCase();document.querySelectorAll('[data-state]').forEach(b=>b.classList.toggle('active',b.dataset.state===state));window.dispatchEvent(new CustomEvent('jiaobei:state',{detail:{state,scene}}))}
document.querySelectorAll('[data-state]').forEach(b=>b.addEventListener('click',()=>setState(b.dataset.state)));

function updateScroll(){scrollQueued=false;const sections=[...document.querySelectorAll('[data-chapter]')],probe=innerHeight*.48;let current=sections[0];for(const section of sections){const rect=section.getBoundingClientRect();if(rect.top<=probe&&rect.bottom>probe){current=section;break}if(Math.abs(rect.top-probe)<Math.abs(current.getBoundingClientRect().top-probe))current=section}const rect=current.getBoundingClientRect(),local=Math.max(0,Math.min(1,(probe-rect.top)/rect.height)),max=document.documentElement.scrollHeight-innerHeight,progress=max?scrollY/max:0;document.body.dataset.phase=current.dataset.chapter;document.documentElement.style.setProperty('--story-progress',progress);window.dispatchEvent(new CustomEvent('jiaobei:scroll',{detail:{phase:current.dataset.chapter,progress,local}}));
  if(current.dataset.chapter==='physical'){document.querySelectorAll('.photo-card').forEach((card,i)=>{const shift=(local-.5)*(i-1)*85,spin=(i-1)*5+(local-.5)*(i%2?14:-14);card.style.transform=`translate3d(${shift}px,0,${i*35}px) rotate(${spin}deg)`})}
}
addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}},{passive:true});addEventListener('resize',updateScroll);updateScroll();

function syncCamera(active){$('camera-call').textContent=active?'STOP MACHINE DIVINATION':'BEGIN MACHINE DIVINATION';$('header-state').parentElement.classList.toggle('active',active);document.querySelector('.camera-window').classList.toggle('active',active)}
$('camera-call').addEventListener('click',()=>$('camera').click());
window.addEventListener('jiaobei:camera-status',e=>syncCamera(e.detail.status==='on'));
window.addEventListener('jiaobei:prediction',e=>{const d=e.detail||{},pct=Math.round((d.probability||0)*100);$('model-class').textContent=d.className||'UNRESOLVED SIGNAL';$('model-confidence').textContent=pct+'%';$('confidence-fill').style.width=pct+'%'});
window.addEventListener('jiaobei:result',e=>setState(typeof e.detail==='string'?e.detail:e.detail?.result));

function showAbout(){previousFocus=document.activeElement;$('about-dialog').hidden=false;$('close-about').focus()}function closeAbout(){$('about-dialog').hidden=true;previousFocus?.focus()}
$('about').onclick=showAbout;$('close-about').onclick=closeAbout;$('about-dialog').onclick=e=>{if(e.target===$('about-dialog'))closeAbout()};
async function fullscreen(){try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch{notify('Fullscreen is unavailable in this browser.')}}
document.addEventListener('keydown',e=>{if(!$('about-dialog').hidden){if(e.key==='Escape')closeAbout();return}if(e.altKey||e.ctrlKey||e.metaKey)return;const k=e.key.toLowerCase();if(k==='0')setState('idle');else if(k==='1')setState('yes');else if(k==='2')setState('no');else if(k==='3')setState('open');else if(k==='f')fullscreen()});
window.oracle={setResult:setState,getState:()=>({state}),notify};setState('idle');
})();
