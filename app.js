import {FLAVOURS,packTotal,canAdd} from './flavours.js';
let current=FLAVOURS[0],cart=[];
const $=id=>document.getElementById(id);
const flavoursEl=$('flavours');
FLAVOURS.forEach(f=>{const b=document.createElement('button');b.className='flavour';b.style.background=f.bg;b.dataset.id=f.id;b.setAttribute('aria-pressed',f===current);
b.innerHTML=`<b>${f.name}</b><span>${f.notes}</span><span><strong>₹${f.price}</strong></span>`;b.onclick=()=>setFlavour(f);flavoursEl.appendChild(b);
 const sw=document.createElement('button');sw.className='swatch';sw.dataset.id=f.id;sw.style.setProperty('--can',f.can);sw.setAttribute('aria-label',f.name);sw.setAttribute('aria-pressed',f===current);sw.onclick=()=>setFlavour(f);$('swatches').appendChild(sw)});
function setFlavour(f){current=f;document.documentElement.style.setProperty('--flavour-bg',f.bg);document.body.classList.add('is-changing');setTimeout(()=>document.body.classList.remove('is-changing'),220);const fl=$('flood');fl.style.background=f.bg;fl.classList.remove('go');requestAnimationFrame(()=>requestAnimationFrame(()=>fl.classList.add('go')));const gf=$('giantFlavour');if(gf)gf.textContent=f.short.split(' ')[0].toUpperCase();const st=$('flavourStatus');if(st)st.textContent=f.name+'. '+f.notes;$('flavourName').innerHTML=f.name.replace(' & ','<br>&amp; ');
$('flavourNotes').textContent=f.notes;$('addBtn').textContent=`Add to fridge · ₹${f.price}`;
document.querySelectorAll('.flavour,.swatch').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===f.id));window.__jopolo?.setFlavour(f)}
const canSVG=(f,uid)=>`<svg class="can-art" viewBox="0 0 80 132" role="img" aria-hidden="true" focusable="false"><defs><linearGradient id="cg${uid}" x1="0" x2="1"><stop offset="0" stop-color="${f.can}"/><stop offset=".28" stop-color="${f.bg}"/><stop offset=".55" stop-color="${f.can}"/><stop offset="1" stop-color="${f.can}"/></linearGradient><linearGradient id="ct${uid}" x1="0" x2="1"><stop offset="0" stop-color="#9aa6b5"/><stop offset=".3" stop-color="#eef2f7"/><stop offset=".6" stop-color="#c3ccd8"/><stop offset="1" stop-color="#8b97a8"/></linearGradient></defs><ellipse cx="40" cy="126" rx="26" ry="5" fill="#0e3a5033"/><path d="M14 18h52l3 8v88q0 12-12 12H23q-12 0-12-12V26z" fill="url(#cg${uid})" stroke="#20131a" stroke-width="2.5"/><path d="M14 18h52l3 8H11z" fill="url(#ct${uid})" stroke="#20131a" stroke-width="2.5"/><ellipse cx="40" cy="18" rx="26" ry="6" fill="url(#ct${uid})" stroke="#20131a" stroke-width="2.5"/><ellipse cx="40" cy="18" rx="11" ry="2.6" fill="none" stroke="#6b7787" stroke-width="2"/><circle cx="40" cy="62" r="21" fill="${f.accent}" stroke="#20131a" stroke-width="2.5"/><text x="40" y="67" text-anchor="middle" font-family="system-ui" font-weight="950" font-size="11" fill="#fff" stroke="#20131a" stroke-width=".4">JOPOLO</text><path d="M20 30q-3 42 1 86" stroke="#ffffffb8" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="27" cy="96" r="3" fill="#ffffffcc"/><circle cx="54" cy="88" r="2.4" fill="#ffffffcc"/><circle cx="48" cy="104" r="3.4" fill="#ffffffaa"/><path d="M12 112h56" stroke="#20131a55" stroke-width="3"/></svg>`;
function renderCart(popIndex=-1){$('cartCount').textContent=cart.length;$('total').textContent='₹'+packTotal(cart);
$('slots').innerHTML=Array.from({length:12},(_,i)=>{const f=FLAVOURS.find(x=>x.id===cart[i]);
return f?`<button class="slot filled${i===popIndex?' pop':''}" data-i="${i}" title="${f.name} — click to remove" aria-label="Remove ${f.name} from slot ${i+1}">${canSVG(f,i)}<span class="slot-x" aria-hidden="true">×</span></button>`:`<div class="slot"><span class="slot-num">${i+1}</span></div>`}).join('');
document.querySelectorAll('.slot.filled').forEach(s=>s.onclick=()=>{cart.splice(+s.dataset.i,1);renderCart()});
$('checkoutBtn').disabled=cart.length!==12;
$('fridgeMsg').textContent=cart.length===12?'Fridge full. 12/12 — ready.':`Add ${12-cart.length} more can${12-cart.length===1?'':'s'} to fill the fridge.`}
$('addBtn').onclick=()=>{if(!canAdd(cart))return $('fridge').scrollIntoView({behavior:'smooth'});cart.push(current.id);renderCart(cart.length-1);window.__jopolo?.fizz(40);
 const fly=document.createElement('div');fly.className='fly';fly.innerHTML=canSVG(current,'fly');document.body.appendChild(fly);
 const a=$('scene').getBoundingClientRect(),b=$('cartBtn').getBoundingClientRect();
 fly.animate([{transform:`translate(${a.left+a.width/2}px,${a.top+a.height/2}px) scale(1.6) rotate(0)`},
 {transform:`translate(${(a.left+b.left)/2}px,${Math.min(a.top,b.top)-90}px) scale(1) rotate(200deg)`,offset:.55},
 {transform:`translate(${b.left+b.width/2}px,${b.top+b.height/2}px) scale(.2) rotate(400deg)`}],{duration:750,easing:'cubic-bezier(.3,0,.2,1)'}).onfinish=()=>{fly.remove();$('cartBtn').animate([{transform:'scale(1.18)'},{transform:'scale(1)'}],{duration:300})}};
$('clearBtn').onclick=()=>{cart=[];renderCart()};
$('cartBtn').onclick=()=>$('fridge').scrollIntoView({behavior:'smooth'});
$('checkoutBtn').onclick=()=>{$('fridgeMsg').textContent='Demo checkout — no payment taken. Your 12-pack looks great.'};
$('shakeBtn').onclick=()=>window.__jopolo?.shake();
renderCart();

try{
 const THREE=await import('three');
 const canvas=$('scene'),renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true});
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(42,1,.1,100);camera.position.set(0,.9,8.6);camera.lookAt(0,-.1,0);
 scene.add(new THREE.AmbientLight(0xffffff,1.4));
 const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(4,6,5);scene.add(key);
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.06;
 const pmrem=new THREE.PMREMGenerator(renderer),env=new THREE.Scene();env.background=new THREE.Color(0x2b2530);
 [[8,12,0xffffff,6,3,5],[6,10,0xffe4ec,-6,2,3],[12,4,0xffffff,0,7,0]].forEach(([w,h,col,px,py,pz])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));m.position.set(px,py,pz);m.lookAt(0,0,0);env.add(m)});
 scene.environment=pmrem.fromScene(env,.035).texture;pmrem.dispose();
 const rim=new THREE.DirectionalLight(current.accent,2.4);rim.position.set(-5,3,-4);scene.add(rim);
 const labelCache=new Map();
 function labelTexture(f){if(labelCache.has(f.id))return labelCache.get(f.id);
  const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');
  const bg=x.createLinearGradient(0,0,1024,512);bg.addColorStop(0,f.can);bg.addColorStop(1,f.bg);x.fillStyle=bg;x.fillRect(0,0,1024,512);
  x.fillStyle=f.accent;x.beginPath();x.arc(512,205,150,0,7);x.fill();x.strokeStyle='#20131a';x.lineWidth=6;x.stroke();
  x.fillStyle='#fff';x.textAlign='center';x.font='950 96px system-ui';x.fillText('JOPOLO',512,238);
  x.fillStyle='#20131a';x.font='800 34px system-ui';f.name.split(' & ').forEach((l,i)=>x.fillText(l.toUpperCase(),512,398+i*40));
  x.fillStyle='#ffffffdd';x.font='800 23px system-ui';x.fillText('SPARKLING · 330ML',150,256);x.fillText('ALL FIZZ',880,256);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());labelCache.set(f.id,t);return t}
 const canMat=new THREE.MeshPhysicalMaterial({map:labelTexture(current),roughness:.32,metalness:.22,clearcoat:.55,clearcoatRoughness:.26});
 const can=new THREE.Group();
 const body=new THREE.Mesh(new THREE.CylinderGeometry(1.15,1.15,3.4,96,1,true,Math.PI),canMat);can.add(body);
 const metal=new THREE.MeshStandardMaterial({color:0xd9dee6,roughness:.25,metalness:.9});
 const top=new THREE.Mesh(new THREE.CylinderGeometry(1.02,1.15,.22,64),metal);top.position.y=1.8;can.add(top);
 const bottom=top.clone();bottom.position.y=-1.8;bottom.rotation.x=Math.PI;can.add(bottom);
 can.rotation.z=.12;scene.add(can);
 const shadow=new THREE.Mesh(new THREE.CircleGeometry(1.7,40),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.22}));
 shadow.rotation.x=-Math.PI/2;shadow.position.y=-2.3;scene.add(shadow);
 // drink waves
 const waveGeo=new THREE.PlaneGeometry(11,5,72,28);
 const wave=new THREE.Mesh(waveGeo,new THREE.MeshStandardMaterial({color:current.accent,transparent:true,opacity:.5,roughness:.15,metalness:.1,side:THREE.DoubleSide}));
 wave.rotation.x=-Math.PI/2;wave.position.set(0,-.35,-.6);wave.scale.set(1.6,1.4,1);scene.add(wave);
 // fruit
 const fruits=[];for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.32+Math.random()*.25,24,24),
  new THREE.MeshStandardMaterial({color:i%2?current.accent:0xffffff,roughness:.4}));
  m.position.set(-4+Math.random()*8,-1.6+Math.random()*3.4,-1.6+Math.random()*2);m.userData.p=Math.random()*7;fruits.push(m);scene.add(m)}
 // bubbles
 const N=420,pos=new Float32Array(N*3),vel=new Float32Array(N);
 for(let i=0;i<N;i++){pos.set([(Math.random()-.5)*9,-3+Math.random()*6,(Math.random()-.5)*3],i*3);vel[i]=.008+Math.random()*.025}
 const bubGeo=new THREE.BufferGeometry();bubGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const bubbles=new THREE.Points(bubGeo,new THREE.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:.85,depthWrite:false,map:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.arc(32,32,24,0,7);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(23,22,6,0,7);x.fill();return new THREE.CanvasTexture(c)})()}));scene.add(bubbles);
 let vx=.004,vy=0,drag=false,px=0,py=0,shakeT=0;
 canvas.addEventListener('pointerdown',e=>{drag=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!drag)return;vx=(e.clientX-px)*.00045;vy=(e.clientY-py)*.0003;can.rotation.y+=(e.clientX-px)*.012;can.rotation.x=Math.max(-.5,Math.min(.6,can.rotation.x+(e.clientY-py)*.006));px=e.clientX;py=e.clientY});
 canvas.addEventListener('pointerup',()=>drag=false);canvas.addEventListener('pointercancel',()=>drag=false);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 window.__jopolo={setFlavour(f){canMat.map=labelTexture(f);canMat.needsUpdate=true;wave.material.color.set(f.accent);rim.color.set(f.accent);
   fruits.forEach((m,i)=>{if(i%2)m.material.color.set(f.accent)});this.fizz(90)},
  shake(){shakeT=1;this.fizz(180)},
  fizz(n){for(let i=0;i<n;i++){const j=Math.floor(Math.random()*N);pos[j*3]=(Math.random()-.5)*3;pos[j*3+1]=-1.8;pos[j*3+2]=(Math.random()-.5)*2;vel[j]=.04+Math.random()*.07}}};
 function resize(){const r=canvas.getBoundingClientRect();renderer.setSize(r.width,r.height,false);renderer.setPixelRatio(Math.min(devicePixelRatio,2));camera.aspect=r.width/r.height;camera.updateProjectionMatrix()}
 addEventListener('resize',resize);resize();
 const clock=new THREE.Clock();
 (function tick(){requestAnimationFrame(tick);const t=clock.getElapsedTime();
  if(!drag){can.rotation.y+=vx;can.rotation.x+=vy;vx*=.985;vy*=.96;can.rotation.x+= (0.08-can.rotation.x)*.01}
  shadow.scale.setScalar(1-Math.abs(Math.sin(t*1.4))*.12);can.position.y=reduced?0:Math.sin(t*1.4)*.18+(shakeT>0?Math.sin(t*55)*.12*shakeT:0);
  can.rotation.z=.12+(shakeT>0?Math.sin(t*48)*.16*shakeT:0);shakeT=Math.max(0,shakeT-.016);
  const p=waveGeo.attributes.position;for(let i=0;i<p.count;i++){p.setZ(i,Math.sin(p.getX(i)*1.3+t*2.2)*.16+Math.cos(p.getY(i)*2+t*1.7)*.1)}p.needsUpdate=true;
  fruits.forEach(m=>{m.position.y+=Math.sin(t*1.6+m.userData.p)*.0035;m.rotation.y+=.008});
  for(let i=0;i<N;i++){pos[i*3+1]+=vel[i];if(pos[i*3+1]>3.4){pos[i*3+1]=-3;vel[i]=.008+Math.random()*.025}}
  bubGeo.attributes.position.needsUpdate=true;renderer.render(scene,camera)})();
}catch(e){$('fallback').hidden=false;console.warn('WebGL fallback',e)}
