/**
 * Teachable Machine camera adapter.
 *
 * Exact exported model labels are mapped to the four existing website states.
 * A short stability window prevents a single uncertain frame from changing the scene.
 */
(()=>{'use strict';
const MODEL_URL='model/';
const CONFIDENCE_THRESHOLD=.82;
const STABLE_FRAMES=8;
const LABEL_TO_STATE=Object.freeze({
  'No (2TU)':'no',
  'Unresolved (2PING)':'open',
  'Yes (1TU 1PING)':'yes',
  'Waiting':'idle'
});

const cameraButton=document.getElementById('camera');
const cameraLabel=document.getElementById('camera-label');
const toast=document.getElementById('toast');
let model=null,webcam=null,running=false,frameId=0,lastCandidate='',stableCount=0,toastTimer=0;

function message(text,duration=3600){
  toast.textContent=text;
  toast.hidden=false;
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{toast.hidden=true},duration);
}

function setButton(status){
  cameraButton.classList.toggle('is-loading',status==='loading');
  cameraButton.classList.toggle('is-error',status==='error');
  cameraButton.disabled=status==='loading';
  cameraButton.setAttribute('aria-pressed',String(status==='on'));
  const labels={off:'Camera off',loading:'Loading…',on:'Camera on',error:'Camera error'};
  cameraLabel.textContent=labels[status];
  cameraButton.setAttribute('aria-label',status==='on'?'Stop camera recognition':'Start camera recognition');
}

async function loadModel(){
  if(model)return;
  if(!window.tmImage)throw new Error('The Teachable Machine library could not be loaded. Check the internet connection.');
  model=await tmImage.load(MODEL_URL+'model.json',MODEL_URL+'metadata.json');
  const labels=model.getClassLabels();
  const missing=labels.filter(label=>!LABEL_TO_STATE[label]);
  if(missing.length)throw new Error('Unmapped model label: '+missing.join(', '));
}

async function start(){
  setButton('loading');
  try{
    await loadModel();
    webcam=new tmImage.Webcam(224,224,true);
    await webcam.setup({facingMode:'environment'});
    await webcam.play();
    running=true;
    lastCandidate='';
    stableCount=0;
    setButton('on');
    message('Camera recognition started · hold the jiaobei inside the frame');
    frameId=requestAnimationFrame(predict);
  }catch(error){
    running=false;
    setButton('error');
    console.error('[Jiaobei recognition]',error);
    const denied=error?.name==='NotAllowedError'||error?.name==='PermissionDeniedError';
    message(denied?'Camera permission was denied. Allow camera access and try again.':error.message||'Camera recognition could not start.',6000);
  }
}

function stop(){
  running=false;
  cancelAnimationFrame(frameId);
  webcam?.stop();
  webcam=null;
  lastCandidate='';
  stableCount=0;
  setButton('off');
  message('Camera recognition stopped');
}

async function predict(){
  if(!running||!webcam)return;
  webcam.update();
  try{
    const predictions=await model.predict(webcam.canvas);
    const best=predictions.reduce((a,b)=>b.probability>a.probability?b:a);
    const candidate=best.probability>=CONFIDENCE_THRESHOLD?best.className:'';
    if(candidate&&candidate===lastCandidate)stableCount+=1;
    else{lastCandidate=candidate;stableCount=candidate?1:0;}
    if(stableCount===STABLE_FRAMES){
      const state=LABEL_TO_STATE[candidate];
      window.oracle?.setResult(state);
      cameraButton.title=`${candidate} · ${Math.round(best.probability*100)}%`;
    }
  }catch(error){
    console.error('[Jiaobei prediction]',error);
    stop();
    setButton('error');
    message('Recognition stopped because prediction failed.',6000);
    return;
  }
  frameId=requestAnimationFrame(predict);
}

cameraButton.addEventListener('click',()=>running?stop():start());
window.addEventListener('pagehide',()=>webcam?.stop());
window.jiaobeiRecognition={start,stop,getMapping:()=>({...LABEL_TO_STATE})};
})();
