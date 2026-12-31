const $=s=>document.querySelector(s),canvas=$('canvas')
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
renderer.shadowMap.enabled=true
renderer.shadowMap.type=T.PCFSoftShadowMap
const sun=new T.DirectionalLight(0xffefda,2),sky=new T.HemisphereLight(0xffffff,0xffe2cd,1.65)
sun.position.set(-3,18,13);sun.target.position.set(6,0,7)
sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-12,right:12,top:12,bottom:-12})
sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.025
scene.add(sun,sun.target,sky)
const rooms=[['全屋概览',6,7.5,22],['客厅与餐厅',9,2.3,8],['开放式厨房',9,5.8,7],['主卧',2,13.4,6],['卧室二',2,10.1,6],['卧室三',2,6.75,6],['卧室四',2,1.8,6],['双车库',9.35,11.2,10]]
const modes=[...document.querySelectorAll('.bar button')]
let room=0,mode=0,yaw=.56,tilt=.94,zoom=1,timer
const clamp=(v,a,b)=>Math.min(b,Math.max(v,a))
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,a=w/h
 const [label,x,z,size]=rooms[room]
 const span=size/zoom*Math.max(1,1/a)
 const eye=mode===2
 const cam=eye?new T.PerspectiveCamera(82/zoom,a,.03,70):new T.OrthographicCamera(-span*a/2,span*a/2,span/2,-span/2,.1,100)
 const v=new T.Vector3().setFromSphericalCoords(1,Math.PI/2-tilt,yaw)
 if(eye){
 cam.position.set(x+1.04,1.48,z+(room===7?3:1.13))
 cam.lookAt(cam.position.clone().sub(v))
 }else{
 cam.position.copy(v.multiplyScalar(40)).add(new T.Vector3(x,.5,z));cam.lookAt(x,.5,z)
 }
 renderer.render(scene,cam)
 $('output').textContent=label
}
function select(i,m){
 mode=m;room=m===2&&!i?1:i;zoom=1
 yaw=m===1?0:.56;tilt=[.94,Math.PI/2-.0001,.43][m]
 modes.forEach((b,k)=>b.classList.toggle('active',k===mode))
 const buttons=[...document.querySelectorAll('nav button')]
 buttons.forEach((b,k)=>b.classList.toggle('active',k===room))
 buttons[room].scrollIntoView({block:'nearest',inline:'nearest'})
 draw()
}
function stop(){clearInterval(timer);timer=null;$('#tour').textContent='▷　开始导览'}
rooms.forEach(([name],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<b>0'+(i+1)+'</b>'+name
 b.onclick=()=>{stop();select(i,i?mode:0)}
 $('nav').append(b)
})
modes.forEach((b,i)=>b.onclick=()=>{stop();select(room,i)})
$('#tour').onclick=()=>{
 if(timer)return stop()
 $('#tour').textContent='Ⅱ　暂停导览'
 function step(){select((room+1)%rooms.length,0)}
 step();timer=setInterval(step,3500)
}
$('#theme').onclick=e=>{
 const dusk=document.body.classList.toggle('night')
 sky.intensity=dusk?.68:1.65;sun.color.set(dusk?0xff9452:0xffefda)
 sun.position.y=dusk?8:18;e.currentTarget.textContent=dusk?'☀　日光':'☾　黄昏';draw()
}
function scale(f){zoom=clamp(zoom*f,.7,mode===2?2:4);draw()}
document.querySelectorAll('#zoom button').forEach((b,i)=>b.onclick=()=>{stop();i===2?select(0,0):scale(i?.82:1.22)})
canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.001))}
const points=new Map()
function gap(){const [a,b]=points.values();return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
canvas.onpointerdown=e=>{stop();canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,e)}
canvas.onlostpointercapture=e=>points.delete(e.pointerId)
canvas.onpointermove=e=>{
 const p=points.get(e.pointerId);if(!p)return
 const old=points.size===2?gap():0
 points.set(e.pointerId,e)
 if(old)return scale(gap()/old)
 yaw-=(e.clientX-p.clientX)*.008
 if(mode!==1)tilt=clamp(tilt+(e.clientY-p.clientY)*.006,mode===2?-.5:.18,1.56)
 draw()
}
function resize(){renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);draw()}
window.onresize=resize;resize();select(0,0)
