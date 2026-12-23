import {makePhoto,printPhoto,imageFor} from './photos.js'
import {archive} from './exports.js'
﻿import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {gsap} from 'gsap'
const $=s=>document.querySelector(s),input=$('#input'),pi=Math.PI,R=Math.random
await Promise.all(['Elite','Prime'].map(f=>document.fonts.load('24px '+f)))
let scene=new T.Scene,cam=new T.PerspectiveCamera(40,1,.03,70),ren=new T.WebGLRenderer({antialias:true}),view=ren.domElement
document.body.prepend(view);ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0x130f09);scene.fog=new T.FogExp2(0x20180e,.026)
function texture(w,h,b,draw,n=0){let a=document.createElement('canvas');a.width=w;a.height=h;let c=a.getContext('2d');c.fillStyle=b;c.fillRect(0,0,w,h);draw?.(c,w,h)
if(n){let d=c.getImageData(0,0,w,h);for(let i=0;i<d.data.length;i+=4){let v=(R()-.5)*n;for(let k=0;k<3;k++)d.data[i+k]+=v}c.putImageData(d,0,0)}
let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function mat(m){return m.isMaterial?m:new T.MeshStandardMaterial(m.isTexture?{map:m}:{color:m})}
function put(o,x,y,z,p=scene){p.add(o);o.position.set(x,y,z);return o}
function mesh(g,m,x,y,z,p){let o=put(new T.Mesh(g,mat(m)),x,y,z,p);o.castShadow=o.receiveShadow=true;return o}
const box=(x,y,z,w,h,d,m,r=0,p)=>mesh(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z,p),cy=(x,y,z,r,h,m,p,b=r)=>mesh(new T.CylinderGeometry(r,b,h,40),m,x,y,z,p),disc=(...a)=>{let o=cy(...a);o.rotation.x=pi/2;return o},group=(...a)=>put(new T.Group,...a)
function label(s,b='#d6c39c',f='#271f15',w=512,h=128){return texture(w,h,b,c=>{c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.font=h*.65+'px Elite';c.fillText(s,w/2,h*.57,w*.92)},22)}
let brass=new T.MeshStandardMaterial({color:0xd7a35c,metalness:.53,roughness:.31}),black=0x171819,green=texture(256,256,'#344441',null,19),steel=0x999489,ink=new T.MeshStandardMaterial({color:0x202523,roughness:.27}),cream=0xe8d5b0
let wood=texture(2048,1024,'#744329',(c,w,h)=>{for(let i=0;i<23000;i++){c.strokeStyle=R()<.5?'#240c041e':'#ffcc8815';let x=R()*w,y=R()*h;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-130,y+R()*9,x-R()*600,y+R()*5);c.stroke()}for(let j=0;j<h;j+=128){c.fillStyle='#271408';c.fillRect(0,j,w,4)}},24)
box(0,-.18,0,11,.36,5.8,wood,.07)
for(let x of [-5,5])for(let z of [-2,2])box(x,-1.7,z,.4,3.3,.4,wood)
let wall=texture(512,512,'#48473b',null,46)
box(0,2,-5,23,40,.2,wall);box(0,-3.4,0,80,.2,80,wood)
for(let x of [-9,9])box(x,2,0,.2,40,40,wall)
for(let x of [-6,-4.4,4.4,6]){box(x,.1,-4,1.59,7,1.6,green,.04)
for(let i=0;i<6;i++){let y=3-i*1.14;box(x,y,-3.16,1.48,1.08,.14,green,.04);box(x,y+.15,-3.07,.64,.29,.05,brass);box(x,y+.15,-3.035,.55,.21,.02,label('A - '+(i+12)));box(x,y-.23,-2.99,.68,.09,.17,brass,.04)}}
let map=texture(1280,720,'#afa483',(c,w,h)=>{for(let i=0;i<120;i++){let x=R()*w,y=R()*h;c.strokeStyle='#645b4266';for(let j=1;j<9;j++){c.beginPath();c.ellipse(x,y,j*13,j*7,1,0,7);c.stroke()}}
for(let i=0;i<32;i++){c.strokeStyle=i%4?'#47382988':'#556976';c.lineWidth=i%4?1:6;c.beginPath();c.moveTo(R()*w,0);c.bezierCurveTo(R()*w,300,R()*w,300,R()*w,h);c.stroke();c.fillStyle='#3a3022';c.font='18px Elite';c.fillText('Pt. '+i,R()*w,R()*h)}
c.fillStyle='#e3cf9f';c.fillRect(35,30,370,85);c.fillStyle='#352514';c.font='40px Elite';c.fillText('SECTOR   VII',60,90)},45)
box(-.65,2,-4.78,5.6,3.3,.16,wood);box(-.65,2,-4.68,5.38,3.09,.04,map)
for(let i=0;i<13;i++)disc(-3+R()*4.6,.7+R()*2.4,-4.58,.065,.13,i%3?0xc12413:cream)
disc(2.67,2.55,-4.55,.84,.24,black);disc(2.67,2.55,-4.39,.77,.1,brass)
disc(2.67,2.55,-4.32,.71,.06,texture(512,512,'#dacda8',c=>{c.textAlign='center';c.font='46px Elite';c.fillStyle='black';for(let i=1;i<=12;i++)c.fillText(i,256+204*Math.sin(i*pi/6),272-204*Math.cos(i*pi/6))},22)).rotateY(pi/2)
let hands=[.36,.54,.59].map((h,i)=>{let p=group(2.67,2.55,-4.26+i*.02);box(0,h/2,0,.05-i*.018,h,.02,i===2?0xb22211:black,0,p);return p})
// desk objects
let phone=group(-3.55,0,-1.54);phone.rotation.y=.33
box(0,.18,0,1.66,.34,1.24,ink,.13,phone);box(0,.44,-.22,1.18,.68,.7,ink,.19,phone)
let dial=group(0,.51,.28,phone);dial.rotation.x=-.82
disc(0,0,0,.45,.1,brass,dial);disc(0,0,.06,.21,.04,cream,dial)
for(let i=0;i<10;i++)disc(.33*Math.cos(i*.54),.33*Math.sin(i*.54),.06,.072,.03,black,dial)
box(0,.98,-.22,1.74,.23,.34,ink,.11,phone)
for(let x of [-.76,.76])cy(x,.84,-.22,.21,.47,ink,phone,.32)
for(let i=0;i<38;i++)mesh(new T.TorusGeometry(.08,.026,6,12),black,-.96-.23*Math.sin(i*.12),.92-i*.023,-.2+i*.024,phone).rotation.x=1.3
for(let i=0;i<6;i++){let p=group(3.45,.04+i*.048,-1.61);p.rotation.y=-.26+R()*.38;box(0,0,0,2.35,.046,1.48,0xb68550,.02,p);box(0,.026,0,1,.005,.32,label('TOP SECRET','#bc905e','#861b12'),0,p)}
cy(2.28,.35,-.48,.36,.69,cream);cy(2.28,.7,-.48,.365,.04,black);cy(2.28,.725,-.48,.324,.015,0x30160a)
mesh(new T.TorusGeometry(.2,.052,12,36),cream,2.67,.37,-.48)
let lamp=group(0,3.54,-1.18)
cy(0,5,0,.032,10,black,lamp);cy(0,.44,0,.19,.42,brass,lamp);cy(0,.17,0,.27,.39,ink,lamp,.88);cy(0,-.03,0,.89,.045,brass,lamp)
cy(0,-.061,0,.85,.018,new T.MeshBasicMaterial({color:0xffebac}),lamp)
let light=put(new T.SpotLight(0xffda9a,66,15,1.11,.72,1.65),0,3.41,-1.18);light.castShadow=true;light.shadow.mapSize.set(1536,1536);light.shadow.normalBias=.009
scene.add(new T.HemisphereLight(0xffedd9,0x977967,.76));put(new T.PointLight(0xffce88,16),-1,3,-2.7);put(new T.PointLight(0xb8dcff,14),4,4,2)
let torch=put(new T.PointLight(0xffdc99,2,3),0,1,1)
// machine
box(0,.21,.71,3.68,.37,2.65,ink,.13);box(0,.42,.7,3.56,.06,2.52,brass,.03)
box(0,.69,.12,3.53,.73,1.48,ink,.16);box(0,.61,1.18,3.4,.22,1.49,black,.06).rotation.x=.26
for(let s of [-1,1]){box(s*1.72,.61,1.1,.17,.42,1.8,ink,.08).rotation.x=.28;cy(s*1.99,1.27,0,.18,.29,black).rotation.z=pi/2;cy(s*1.18,1.06,.32,.33,.085,brass);cy(s*1.18,1.115,.32,.26,.04,black)}
cy(0,1.27,0,.19,3.83,black).rotation.z=pi/2
box(0,.87,.867,1.34,.245,.02,label('Remington','#181c19','#f3cc88'))
let keys={}
;['1234567890-','QWERTYUIOP','ASDFGHJKL','ZXCVBNM,.'].forEach((row,j)=>[...row].forEach((k,i)=>{let p=keys[k]=group((i-row.length/2+.5)*.284,.9-j*.083,.95+j*.277);p.rotation.x=.28;cy(0,0,0,.126,.09,brass,p);cy(0,.05,0,.108,.02,black,p)
mesh(new T.PlaneGeometry(.155,.155),label(k,'#161614','#fff3cf',96,96),0,.063,0,p).rotation.x=-pi/2}))
keys[' ']=box(0,.49,2.04,1.94,.13,.21,ink,.06)
let audio=new AudioContext(),buf,bus=audio.createGain(),delay=audio.createDelay(),echo=audio.createGain()
bus.connect(audio.destination);bus.connect(delay);delay.delayTime.value=.066;delay.connect(echo);echo.gain.value=.11;echo.connect(audio.destination)
fetch('keys.ogg').then(r=>r.arrayBuffer()).then(a=>audio.decodeAudioData(a)).then(b=>buf=b)
let muted=localStorage.mute==='1'
function mute(){bus.gain.value=muted?0:.7;$('#waves').style.display=muted?'none':'';$('#sound').ariaLabel=muted?'Unmute':'Mute'}
mute();$('#sound').onclick=()=>{muted=!muted;localStorage.mute=+muted;mute();if(active)input.focus()}
function play(offset,len=.14,rate=1,vol=.9,time=0){let s=audio.createBufferSource(),g=audio.createGain(),t=audio.currentTime+time
if(offset<0){s.buffer=audio.createBuffer(1,Math.ceil(audio.sampleRate*len),audio.sampleRate);let a=s.buffer.getChannelData(0);for(let i=1;i<a.length;i++)a[i]=a[i-1]*.8+(R()-.5)*.26*Math.sin(pi*i/a.length);offset=0}
else if(buf)s.buffer=buf;else return
s.playbackRate.value=rate*(.97+R()*.06);s.connect(g);g.connect(bus);g.gain.setValueAtTime(vol,t);g.gain.setTargetAtTime(0,t+len*.75,.012);s.start(t,offset);s.stop(t+len)}
function bell(){for(let f of [1320,2627,3480]){let s=audio.createOscillator(),g=audio.createGain();s.frequency.value=f;s.connect(g);g.connect(bus);g.gain.value=.07;g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.94);s.start();s.stop(audio.currentTime+1)}}
let docs=JSON.parse(localStorage.room14||'[]'),active,busy=false,writing=false,files=[],blanks=[],page=0,scroll=0,rows=[],line=0,col=0,cols=48,size=50
let paper=texture(1200,1680,'#f3deb2',null,31),print=texture(1200,1680,'#f3deb2'),ctx=print.image.getContext('2d')
for(let i=0;i<10;i++){let o=box(-3.08,.013+i*.019,.83,2.28,.022,2.97,paper,.009);o.rotation.y=.13+R()*.055;blanks.push(o)}
const num=d=>String(d.id).padStart(3,'0'),title=d=>d.text.replace(/[\ue000-\uf8ff]/g,'[Photo]').trim().split('\n')[0]||'Untitled'
function cover(d){return texture(900,420,'#e1c79b',c=>{c.fillStyle='#912b1c';c.font='52px Elite';c.fillText('FILE  '+num(d),65,106);c.fillStyle='#43301b';c.font='36px Prime';c.fillText(d.date,580,99);c.fillRect(60,150,780,3);c.font='48px Elite';c.fillText(title(d).slice(0,26),60,257,775)},34)}
function stack(){for(let o of files){scene.remove(o);o.material.map.dispose();o.material.dispose();o.geometry.dispose()}files=[]
for(let d of docs.filter(d=>d!==active).slice(-10)){let o=box(3.15,.18+files.length*.061,1.22,2.34,.06,1.1,cover(d),.018);o.rotation.y=-.12+files.length%3*.04;o.userData.d=d;files.push(o)}}
for(let i=0;i<4;i++)box(3.15,.02+i*.037,1.22,2.34,.036,1.1,paper,.012).rotation.y=-.09-i*.024
stack()
let geo=new T.PlaneGeometry(3,4.2,1,180),sheet=mesh(geo,new T.MeshStandardMaterial({map:print,side:T.DoubleSide,emissive:0xffffff,emissiveMap:print,emissiveIntensity:.32}),0,0,0)
sheet.visible=false;sheet.frustumCulled=false
let state={fold:0,feed:0,top:1,zoom:0,shift:0},guide=group(0,1.3,.27),metal=group(0,1.22,.25),bar=group(0,-.47,.03,guide)
cy(0,0,0,.024,3.59,steel,metal).rotation.z=pi/2
for(let s of [-1,1])box(.062*s,-.01,0,.014,.15,.025,brass,0,guide)
box(0,-.076,0,.175,.049,.06,brass,0,guide);box(0,.21,0,.021,.42,.021,steel,0,bar);box(0,.447,0,.077,.071,.04,black,0,bar);bar.rotation.x=1.35
let glow=put(new T.SpotLight(0xffd689,.49,3,.62,.89,1),0,-.04,.22,guide);glow.target=put(new T.Object3D,0,.22,-.07,guide)
mesh(new T.SphereGeometry(.026),new T.MeshBasicMaterial({color:0xffea98}),0,-.055,.036,guide)
function bend(){let a=geo.attributes.position
for(let j=0;j<=180;j++){let y=2.1-j*4.2/180,z=0,v=Math.max(0,Math.abs(y)-.7),angle=state.fold*(y>0?3.126:3.11)
z=v*Math.sin(angle);y+=Math.sign(y)*v*(Math.cos(angle)-1)
let t=Math.max(0,-y-state.top),b=Math.min(pi/2,t/.2)
y+=state.feed*(t-.2*Math.sin(b));z-=state.feed*(.2*(1-Math.cos(b))+Math.max(0,t-.1*pi))
for(let k of [2*j,2*j+1]){a.setY(k,y);a.setZ(k,z)}}
a.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingSphere()}
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
function save(){try{localStorage.room14=JSON.stringify(docs);localStorage.open14=active?.id||'';$('#warn').textContent='';return true}catch{$('#warn').textContent='Storage full — copy your text before leaving.'}}
function prune(d){
 for(const k of Object.keys(d.photos||{}))if(!d.text.includes(k))delete d.photos[k]
}
async function pastePhoto(file){
 const d=active
 if(!d||!file)return
 try{
  const pic=await makePhoto(file)
  if(active!==d||(!writing&&!busy))return
  d.photos??={}
  let n=0xe000
  while(n<=0xf8ff&&(d.photos[String.fromCharCode(n)]||d.text.includes(String.fromCharCode(n))))n++
  if(n>0xf8ff)throw Error()
  const key=String.fromCharCode(n),old=d.text,a=input.selectionStart,b=input.selectionEnd
  d.photos[key]=pic
  input.setRangeText(key,a,b,'end')
  d.text=input.value
  if(!save()){
   delete d.photos[key];d.text=input.value=old;input.setSelectionRange(a,b)
   $('#warn').textContent='Browser storage full. Photo was not added.'
   return
  }
  prune(d);save();layout();play(-1,.25)
 }catch{$('#warn').textContent='Could not add this picture. Try a PNG or JPG.'}
}
document.addEventListener('paste',e=>{
 if(!active)return
 const file=Array.from(e.clipboardData.files).find(f=>f.type.startsWith('image/'))
 if(file){e.preventDefault();pastePhoto(file)}
})
$('#addPhoto').onclick=()=>$('#photoFile').click()
$('#photoFile').onchange=async e=>{
 const file=e.target.files[0];e.target.value=''
 input.focus();await pastePhoto(file)
}
function layout(){
let s=active.text,caret=input.selectionDirection==='backward'?input.selectionStart:input.selectionEnd
cols=innerWidth<620?26:48;size=1000/cols/.6;rows=[];line=0
for(let i=0;i<=s.length;){let end=s.indexOf('\n',i);if(end<0)end=s.length;let next=end+1
const pic=active.photos?.[s[i]]
if(pic){
 const span=Math.ceil(Math.min(395,790*pic.h/pic.w)/step())+1
 while(rows.length%per()+span>=per())rows.push({i,s:''})
 if(i<=caret)line=rows.length
 for(let k=0;k<span;k++)rows.push({i,s:'',photo:k===0?pic:null,span})
 i++;continue
}
for(let k=i+1;k<Math.min(end,i+cols+1);k++)if(active.photos?.[s[k]]){next=end=k;break}
if(end-i>cols){end=i+cols;let sp=s.lastIndexOf(' ',end-1);if(sp>i)end=sp+1;next=end}
if(i<=caret)line=rows.length;rows.push({i,s:s.slice(i,end)});i=next}
col=caret-rows[line].i;page=Math.floor(line/per());scroll=line%per();paint(true)}
const step=()=>Math.round(size*1.42),per=()=>Math.floor(1460/step()),xpos=i=>100+i*1000/cols
function paint(move=false){ctx.drawImage(paper.image,0,0);ctx.font=size+'px Prime';let y=140
for(let r of rows.slice(page*per(),(page+1)*per())){
if(r.photo){
 printPhoto(ctx,r.photo,100,y-size*.65,1000,(r.span-1)*step())
 if(input.selectionStart<=r.i&&input.selectionEnd>r.i){ctx.fillStyle='#447d8855';ctx.fillRect(100,y-size*.65,1000,(r.span-1)*step())}
}
for(let j=0;j<r.s.length;j++){let k=j+r.i,x=xpos(j)
if(k>=input.selectionStart&&k<input.selectionEnd){ctx.fillStyle='#859c99';ctx.fillRect(x,y-size,1000/cols,size*1.24)}
ctx.fillStyle='rgba(22,14,9,'+(.78+.21*Math.abs(Math.sin(k*37)))+')';ctx.fillText(r.s[j],x,y+Math.sin(k)*1.45)}
y+=step()}
print.needsUpdate=true;$('#status').textContent='#'+num(active)+' · '+(page+1)+'/'+Math.ceil(rows.length/per())
let top=(140+step()*scroll)/400-2.1+.015
if(writing){gsap.to(state,{top,duration:reduce?0:.19,overwrite:'auto'});gsap.to(guide.position,{x:xpos(col)/400-1.5,duration:reduce?0:move&&col===0?.23:.054,overwrite:true})}
else{state.top=top;guide.position.x=xpos(col)/400-1.5}}
let yaw=0,pitch=0
function ui(on){$('#addPhoto').hidden=!on;displaySize();for(let s of ['footer','#brand','#files'])$(s).hidden=on;for(let s of ['#closeDoc','#status'])$(s).hidden=!on;$('#panel').hidden=true}
function transition(open,file){busy=true;play(-1,.78);let pile=file?files.at(-1):blanks.at(-1),x=file?3.15:-3.08,z=file?1.22:.83,h=pile?pile.position.y+.043:.2
let tl=gsap.timeline({onComplete(){busy=false;writing=open;if(open){input.focus();layout()}else{sheet.visible=false;active=null;stack();ui(false);save()}}})
let target=state.top
function flight(t){tl.to(sheet.position,{x:0,y:3.4,z:.21,duration:1,ease:'power2.inOut'},t).to(sheet.rotation,{x:0,z:0,duration:1},t).to(state,{fold:0,duration:.66},t+.21)}
if(open){sheet.scale.setScalar(.77);tl.to(sheet.scale,{x:1,y:1,z:1,duration:1},0);sheet.visible=true;sheet.position.set(x,h,z);sheet.rotation.set(-pi/2,0,file?-.12:.15);state.fold=file?1:0;state.feed=0;state.top=2.1
flight(0);tl.set(state,{feed:1},1).to(state,{feed:1,top:target,duration:.76},1).to(state,{zoom:1,duration:1.54,ease:'power2.inOut'},.2)}
else{writing=false;tl.to(sheet.scale,{x:.77,y:.77,z:.77,duration:1},.7);tl.to(state,{zoom:0,duration:1.57,ease:'power2.inOut'},0).to(state,{top:2.1,duration:.68},0).set(state,{feed:0},.69).to(sheet.position,{x,y:h,z,duration:1,ease:'power2.inOut'},.7).to(sheet.rotation,{x:-pi/2,z:file?-.12:.15,duration:1},.7).to(state,{fold:file?1:0,duration:.7},.78)}
tl.timeScale(reduce?12:1)}
function openDoc(d){if(busy||active)return;audio.resume();active=d||{id:Math.max(0,...docs.map(o=>o.id))+1,text:'',date:new Date().toLocaleDateString('en-GB')};if(!d)docs.push(active)
for(const pic of Object.values(active.photos||{}))imageFor(pic).decode().then(()=>{if(active===d){paint();dirty=performance.now()+500}}).catch(()=>{})
ui(true);input.value=active.text;input.focus();input.setSelectionRange(input.value.length,input.value.length);layout();save();stack();transition(true,!!d)}
function closeDoc(){if(!writing)return;input.blur();let file=!!active.text.trim();if(!file)docs=docs.filter(d=>d!==active);transition(false,file)}
$('#start').onclick=()=>openDoc();$('#closeDoc').onclick=closeDoc
$('#files').onclick=()=>archive($('#panel'),docs,openDoc,title,num)
const fullButton=$('#fullscreen'),root=document.documentElement
const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
let exitedAt=-Infinity
function showMode(){
 const full=isFull()
 fullButton.title=fullButton.ariaLabel=full?'Exit fullscreen':'Enter fullscreen'
 fullButton.querySelector('path').setAttribute('d',full?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6')
}
fullButton.hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled)
showMode()
fullButton.onpointerdown=e=>e.preventDefault()
fullButton.onclick=async()=>{
 try{
 if(isFull())await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
 else await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
 }catch{fullButton.title='Fullscreen unavailable in this browser'}
 if(writing)input.focus({preventScroll:true})
}
for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,()=>{
 if(!isFull())exitedAt=performance.now()
 showMode();resize();dirty=performance.now()+800
})
document.onkeydown=e=>{if(e.key==='Escape'){if(isFull()||performance.now()-exitedAt<350)return;closeDoc();$('#panel').hidden=true}else if(writing&&document.activeElement!==input)input.focus()}
input.oninput=e=>{if(!active)return;audio.resume();let prev=line;active.text=input.value;prune(active);save();layout();let k=e.data?.toUpperCase()||'',key=keys[k]
if(key&&!reduce){gsap.killTweensOf(key.position);key.position.y=key.userData.rest??=key.position.y;gsap.to(key.position,{y:'-=0.05',duration:.045,yoyo:true,repeat:1})}
if(prev!==line){play(.57,.25,.65);for(let i=0;i<8;i++)play(.75,.04,1.3,.29,i*.032);if(!reduce)gsap.fromTo(state,{shift:.27},{shift:0,duration:.31})}
else{play([.58,1.19,1.51,1.86][Math.floor(R()*4)],.14,k===' '?.69:1);if(col===cols-5)bell()}
if(k&&k!==' '&&!reduce){gsap.killTweensOf(bar.rotation);gsap.fromTo(bar.rotation,{x:-.12},{x:1.35,duration:.128})}}
input.onkeyup=()=>play(.75,.1,1,.37)
document.onselectionchange=()=>{if(writing&&document.activeElement===input)layout()}
let ray=new T.Raycaster(),down,drag=false
function point(e){ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/view.clientHeight*2},cam)}
function pick(e){point(e);return ray.intersectObjects([...files,...blanks])[0]?.object}
function caret(e){point(e);let uv=ray.intersectObject(sheet)[0]?.uv;if(!uv)return
let j=Math.min(rows.length-1,page*per()+Math.max(0,Math.round(((1-uv.y)*1680-124)/step()))),r=rows[j];return r.i+Math.min(r.s.length,Math.max(0,Math.round((uv.x*1200-100)*cols/1000)))}
view.onpointerdown=e=>{audio.resume();if(busy)return;$('#panel').hidden=true;view.setPointerCapture(e.pointerId);drag=false;down={x:e.clientX,y:e.clientY,yaw,pitch,i:writing?caret(e):null};if(writing)input.focus()}
view.onpointermove=e=>{if(busy)return;let o=pick(e);view.style.cursor=writing?'text':o?'pointer':'grab'
let v=ray.ray.at(cam.position.length()*.9,new T.Vector3);torch.position.copy(v);torch.position.y=Math.max(.55,v.y)
if(!down)return;let x=e.clientX-down.x,y=e.clientY-down.y;if(Math.abs(x)+Math.abs(y)>5)drag=true
if(writing&&drag&&down.i!=null){let i=caret(e);if(i!=null)input.setSelectionRange(Math.min(i,down.i),Math.max(i,down.i),i<down.i?'backward':'forward');paint()}
else if(!writing){yaw=T.MathUtils.clamp(down.yaw-x*.004,-1.15,1.15);pitch=T.MathUtils.clamp(down.pitch+y*.004,-.26,.66)}}
view.onpointerup=e=>{if(down&&!drag){if(writing){if(down.i!=null){input.setSelectionRange(down.i,down.i);layout()}}else{let o=pick(e);if(o)openDoc(o.userData.d)}}down=null}
view.onpointercancel=()=>down=null
function read(delta){if(!writing)return;let n=T.MathUtils.clamp(page*per()+scroll+delta,0,rows.length-1);page=Math.floor(n/per());scroll=n%per();paint()}
view.onwheel=e=>read(Math.sign(e.deltaY)*2)
let ty;view.addEventListener('touchstart',e=>ty=e.touches[0].clientY)
view.addEventListener('touchmove',e=>{let y=e.touches[0].clientY;if(writing&&Math.abs(y-ty)>30){read(Math.sign(ty-y)*2);ty=y;if(down)down.i=null}})
function resize(){let w=innerWidth,h=visualViewport?.height||innerHeight;document.body.style.setProperty("--vh",h+"px");ren.setPixelRatio(Math.min(devicePixelRatio,1.65));ren.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();if(writing)layout()}
window.onresize=resize;visualViewport?.addEventListener('resize',resize);resize()
input.onkeydown=e=>{
if(writing&&['ArrowUp','ArrowDown'].includes(e.key)&&!e.ctrlKey){
e.preventDefault();let n=line+(e.key==='ArrowUp'?-1:1),r=rows[n];while(r&&r.i===rows[line].i){n+=e.key==='ArrowUp'?-1:1;r=rows[n]}
let end=r?r.i+Math.min(col,r.s.length):n<0?0:input.value.length
let start=e.shiftKey?(input.selectionDirection==='backward'?input.selectionEnd:input.selectionStart):end
input.setSelectionRange(Math.min(start,end),Math.max(start,end),start>end?'backward':'forward');layout()}}

const zoomPanel=$('#zoom')
const sizes=['deskSize','writingSize'].map(key=>T.MathUtils.clamp(Number(localStorage[key])||100,70,220))
const zoomState={desk:sizes[0],writing:sizes[1]}
function displaySize(){
 let n=sizes[+!!active]
 $('#reset').textContent=n+'%'
 $('#smaller').disabled=n<=70
 $('#larger').disabled=n>=220
}
function changeSize(delta){
 let i=+!!active,n=sizes[i]=delta?T.MathUtils.clamp(sizes[i]+delta,70,220):100
 if(!delta){yaw=0;pitch=0}
 localStorage[i?'writingSize':'deskSize']=n
 gsap.to(zoomState,{[i?'writing':'desk']:n,duration:reduce?0:.22,overwrite:'auto'})
 displaySize()
 if(writing)input.focus({preventScroll:true})
}
zoomPanel.onpointerdown=e=>e.preventDefault()
$('#smaller').onclick=()=>changeSize(-10)
$('#larger').onclick=()=>changeSize(10)
$('#reset').onclick=()=>changeSize(0)
displaySize()
let restored=docs.find(d=>d.id==localStorage.open14);if(restored)openDoc(restored)
let pos=new T.Vector3,aim=new T.Vector3
let dirty=0,last=-1
for(let event of ['resize','pointermove','pointerdown','pointerup','input','selectionchange','wheel','keydown','touchmove'])window.addEventListener(event,()=>dirty=performance.now()+700,true)
ren.setAnimationLoop(()=>{if(!busy&&performance.now()>dirty&&last===Math.floor(Date.now()/1000))return;last=Math.floor(Date.now()/1000);if(busy)dirty=performance.now()+450;let now=new Date,t=now.getHours()*3600+now.getMinutes()*60+now.getSeconds()
hands.forEach((p,i)=>p.rotation.z=-2*pi*t/[43200,3600,60][i])
let a=state.zoom,d=Math.max(9.2,13.15/cam.aspect+1.25),el=.39+pitch
scene.fog.density=.026*Math.min(1,10/d);pos.set(d*Math.cos(el)*Math.sin(yaw),1.13+d*Math.sin(el),d*Math.cos(el)*Math.cos(yaw)+.4)
let dist=Math.max(5.25,6.55/cam.aspect+1.3), tilt=.33;cam.zoom=T.MathUtils.lerp(zoomState.desk,zoomState.writing,a)/100;cam.updateProjectionMatrix()
cam.position.copy(pos).lerp(new T.Vector3(0,1.14+dist*Math.sin(tilt),.7+dist*Math.cos(tilt)),a)
aim.set(0,1.13,.4).lerp(new T.Vector3(0,1.14,.7),a);cam.lookAt(aim)
if(sheet.visible){if(state.feed||writing){sheet.position.y=1.3+state.top;sheet.position.x=state.shift}bend()}
metal.position.x=state.shift;torch.intensity=5*(1-a);glow.intensity=1.15*a
ren.render(scene,cam)})

