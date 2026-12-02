import * as THREE from 'three';
import {STLLoader} from 'three/addons/loaders/STLLoader.js';

const canvas=document.getElementById('three-scene');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(34,innerWidth/innerHeight,.1,100);
camera.position.set(0,0,7);

scene.add(new THREE.HemisphereLight(0xfff4df,0x192620,2.2));
const key=new THREE.DirectionalLight(0xffead2,4.2);key.position.set(-4,5,7);scene.add(key);
const redLight=new THREE.PointLight(0xff3f25,8,11);redLight.position.set(4,-2,4);scene.add(redLight);
const greenLight=new THREE.PointLight(0xc7ff38,0,10);greenLight.position.set(-3,1,3);scene.add(greenLight);

const root=new THREE.Group(),pair=new THREE.Group(),wheel=new THREE.Group();
root.add(wheel,pair);scene.add(root);
let left,right,leftWire,rightWire,wheelMeshes=[],phase='opening',scrollProgress=0,localProgress=0,state='idle',ready=false;
const target={wheelOpacity:0,wireOpacity:0,pairX:0,pairY:0,pairScale:1,wheelScale:1};

function paintGeometry(source){
  const geometry=source.toNonIndexed();geometry.computeBoundingBox();
  const box=geometry.boundingBox,size=new THREE.Vector3();box.getSize(size);const center=new THREE.Vector3();box.getCenter(center);geometry.translate(-center.x,-center.y,-center.z);
  const max=Math.max(size.x,size.y,size.z);geometry.scale(2.35/max,2.35/max,2.35/max);geometry.computeBoundingBox();geometry.computeVertexNormals();
  const pos=geometry.attributes.position,colors=new Float32Array(pos.count*3),bb=geometry.boundingBox,span=new THREE.Vector3();bb.getSize(span);
  const base=new THREE.Color(),red=new THREE.Color('#bb2d22'),ink=new THREE.Color('#211d18');
  for(let i=0;i<pos.count;i+=3){
    let x=0,y=0,z=0;for(let j=0;j<3;j++){x+=pos.getX(i+j);y+=pos.getY(i+j);z+=pos.getZ(i+j)}x/=3;y/=3;z/=3;
    const nx=x/span.x,ny=y/span.y,nz=z/span.z,variation=.82+((i/3*17)%13)/100;base.setRGB(variation,variation*.985,variation*.94);
    let c=base.clone();
    if(Math.abs(nx-.02)<.055)c.copy(red);
    const top=nz>.26,bottom=nz<-.26;
    const qian=[-.22,0,.22].some(k=>Math.abs(ny-(k+.055*Math.sin(nx*8)))<.025);
    const kun=qian&&Math.abs(nx)>.09;
    if((top&&qian)||(bottom&&kun))c.copy(ink);
    if((i/3*31)%197<2&&Math.abs(nz)>.18)c.lerp(red,.65);
    for(let j=0;j<3;j++){colors[(i+j)*3]=c.r;colors[(i+j)*3+1]=c.g;colors[(i+j)*3+2]=c.b}
  }
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));return geometry;
}
function modelSet(geometry){
  const material=new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.78,metalness:.02,side:THREE.DoubleSide});
  const wireMaterial=new THREE.MeshBasicMaterial({color:0xc7ff38,wireframe:true,transparent:true,opacity:0,depthWrite:false});
  function unit(){const g=new THREE.Group(),m=new THREE.Mesh(geometry,material),w=new THREE.Mesh(geometry,wireMaterial.clone());w.scale.setScalar(1.006);g.add(m,w);return {g,m,w}}
  const a=unit(),b=unit();left=a.g;right=b.g;leftWire=a.w;rightWire=b.w;pair.add(left,right);left.position.x=-1.15;right.position.x=1.15;left.rotation.z=.28;right.rotation.z=-.28;
  const wheelMaterial=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false});
  for(let i=0;i<18;i++){const angle=i/18*Math.PI*2,m=new THREE.Mesh(geometry,wheelMaterial.clone());m.position.set(Math.cos(angle)*3.35,Math.sin(angle)*2.05,-1.8);m.scale.setScalar(.34);m.rotation.z=angle+Math.PI/2;m.rotation.x=i%2?Math.PI:0;wheel.add(m);wheelMeshes.push(m)}
  ready=true;document.getElementById('model-loader').classList.add('loaded');window.dispatchEvent(new CustomEvent('jiaobei:3d-ready'));
}
new STLLoader().load('assets/jiaobei_single_80mm.stl',g=>modelSet(paintGeometry(g)),undefined,error=>{console.error(error);document.getElementById('model-loader').textContent='3D MODEL COULD NOT LOAD'});

function orientForResult(){if(!ready)return;const faces=window.JIAOBEI_CONFIG.scenes[state].faces;[left,right].forEach((object,i)=>{const face=faces[i];object.userData.targetX=face==='flat'?Math.PI:face==='convex'?0:.55;object.userData.float=face==='hover'})}
window.addEventListener('jiaobei:state',e=>{state=e.detail.state;orientForResult()});
window.addEventListener('jiaobei:scroll',e=>{phase=e.detail.phase;scrollProgress=e.detail.progress;localProgress=e.detail.local});

function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}addEventListener('resize',resize);resize();
function damp(a,b,f){return a+(b-a)*f}
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const t=clock.getElapsedTime();if(!ready){renderer.render(scene,camera);return}
  const cyber=['threshold','machine','result','return'].includes(phase);target.wireOpacity=cyber?(phase==='threshold'?localProgress*.28:.22):0;target.wheelOpacity=phase==='threshold'?localProgress*.26:phase==='machine'?.22:phase==='return'?.14:phase==='result'?.06:0;target.pairScale=phase==='opening'?1.05:phase==='physical'?.62:phase==='threshold'?.72:phase==='machine'?.82:phase==='result'?1.2:.7;target.pairX=phase==='machine'?1.65:0;target.pairY=phase==='opening'?.15:phase==='physical'?-1:phase==='result'?.4:0;
  pair.scale.lerp(new THREE.Vector3(target.pairScale,target.pairScale,target.pairScale),.045);pair.position.x=damp(pair.position.x,target.pairX,.045);pair.position.y=damp(pair.position.y,target.pairY,.045);
  wheel.rotation.z=-scrollProgress*Math.PI*5+t*.025;wheel.rotation.x=Math.sin(scrollProgress*Math.PI)*.22;wheelMeshes.forEach((m,i)=>{m.material.opacity=damp(m.material.opacity,target.wheelOpacity*(.45+.55*Math.sin(t*.3+i)*.5+.25),.05)});
  leftWire.material.opacity=damp(leftWire.material.opacity,target.wireOpacity,.05);rightWire.material.opacity=damp(rightWire.material.opacity,target.wireOpacity,.05);
  if(phase!=='result'&&state==='idle'){left.userData.targetX=.45+Math.sin(t*.35)*.2;right.userData.targetX=-.35-Math.sin(t*.31)*.2}
  [left,right].forEach((o,i)=>{o.rotation.x=damp(o.rotation.x,o.userData.targetX??0,.045);o.rotation.y+=cyber?.0025:.001;o.position.y=(o.userData.float||phase!=='result')?Math.sin(t*.7+i*2.2)*.12:0});
  pair.rotation.z=phase==='opening'?Math.sin(t*.18)*.08:0;pair.rotation.y=damp(pair.rotation.y,(scrollProgress-.5)*.55,.025);
  greenLight.intensity=damp(greenLight.intensity,cyber?6:0,.04);redLight.intensity=damp(redLight.intensity,cyber?3.2:7,.04);renderer.render(scene,camera)
}orientForResult();animate();
