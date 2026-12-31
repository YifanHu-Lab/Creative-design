// Coordinates in metres. North is the rear garden, positive Z faces the street.
const T=THREE, scene=new T.Scene(), shell=new T.Group()
scene.add(shell)
const cube=new T.BoxGeometry(), orb=new T.SphereGeometry(1,16,10)
const oak=0xb67e50, linen=0xfff4df, sage=0x728775, ink=0x293737, clay=0xc36e47
const batches=new Map()
function piece(x,z,w,d,h,color,y=0,shape=cube,angle=0){
 const key=color+':'+shape.id
 if(!batches.has(key)) batches.set(key,{shape,color,poses:[]})
 const obj=new T.Object3D()
 obj.position.set(x,y+h/2,z);obj.rotation.y=angle
 obj.scale.set(w,h,d).multiplyScalar(shape===orb?.5:1)
 obj.updateMatrix();batches.get(key).poses.push(obj.matrix)
}
function plant(x,z,s=1){
 piece(x,z,.4*s,.4*s,.48*s,clay)
 for(let i=0;i<9;i++)piece(x+.18*s*Math.sin(i*4),z+.18*s*Math.cos(i*4),.24*s,.15*s,(.5+i*.06)*s,[0x406748,0x668450,0x94a95d][i%3],.38*s,orb,i)
}
function wall(x,z,w,d){
 piece(x,z,w,d,1.25,linen)
 piece(x,z,w+.01,d+.01,.035,0x685a49,1.25)
}
piece(6,7.5,12.35,15.35,.34,0x887761,-.36)
for(let i=0;i<48;i++)piece(.125+i*.25,7.5,.246,15,.03,[0xe7c299,0xeacaa7,0xe7c6a0][i%3],-.03)
for(const x of [0,12])wall(x,7.5,.16,15.2)
for(const z of [0,15])wall(6,z,12.15,.16)
for(const z of [3.6,5,8.5,11.7])wall(1.95,z,3.9,.13)
for(const z of [1.8,6.75,10.1,13.35])wall(3.9,z,.13,2.2)
for(const z of [1.8,6.75,10.2]) {
 piece(4.75,z,1.55,3.05,.025,0xa2b9b9)
 wall(5.55,z,.12,2.75)
 piece(4.76,z-.85,1.3,1,.58,linen)
 piece(4.76,z-.85,1,.72,.06,0x91adb5,.58,orb)
 piece(4.7,z+.85,.69,.82,.42,linen,0,orb)
}
wall(9.5,7.45,5,.15);wall(6.7,11.85,.15,6.3)
function bedroom(z,c){
 piece(1.9,z,2.95,2.65,.03,0xd5b693)
 piece(1.5,z,2.35,1.85,.35,oak)
 piece(.32,z,.16,2,.99,oak)
 piece(1.56,z,2.22,1.81,.24,linen,.35)
 piece(2,z,1.28,1.83,.09,c,.59)
 piece(2.38,z,.29,1.84,.10,linen,.6)
 for(const side of [-1,1]){
 piece(.81,z+.44*side,.56,.78,.18,0xffffff,.59,orb)
 piece(.53,z+1.19*side,.57,.46,.49,oak)
 piece(.53,z+1.19*side,.27,.27,.28,linen,.49,orb)
 }
 piece(3.4,z,.48,1.9,1.35,0xac805e)
}
;[1.8,6.74,10.1,13.35].forEach((z,i)=>bedroom(z,[sage,clay,0x7f99a5,0xbe935d][i]))
// Living and dining
piece(10,2.28,3.45,3.42,.04,0xf9e7cd)
piece(8.66,2.3,.27,3.03,.88,sage)
for(let i=0;i<3;i++){
 piece(9,1.34+i*.96,.92,.946,.43,sage)
 piece(8.9,1.34+i*.96,.3,.89,.56,0x98ab91,.37)
}
piece(9.45,3.34,.84,.84,.43,sage)
piece(10.39,2.25,1.03,1.33,.39,oak,0,orb)
piece(10.39,2.25,.26,.29,.26,clay,.38,orb)
piece(11.58,2.22,.53,2.6,.48,oak)
piece(11.69,2.22,.09,1.93,1,ink,.49)
for(let i=0;i<6;i++){
 const x=6.3+i%2*1.42,z=1.08+Math.floor(i/2)*.73
 piece(x,z,.45,.51,.47,sage);piece(x+(i%2?.21:-.21),z,.08,.5,.8,sage)
}
piece(7,1.81,1.04,2.4,.12,oak,.74)
for(const z of [1,2.5])piece(7,z,.51,.19,.74,ink)
for(const z of [5.1,7]){
 piece(9.63,z,3.6,.72,.91,oak)
 piece(9.63,z,3.72,.85,.075,linen,.91)
 for(let i=0;i<6;i++)piece(8.14+i*.59,z-.37,.56,.035,.79,0xca9667,.06)
}
piece(10,7,1.12,.55,.03,ink,.99)
piece(8.85,5.1,.86,.54,.03,0x718284,.99)
piece(7.3,6.92,.86,.86,1.85,0xb8c1bb)
for(const x of [8,9,10])piece(x,4.35,.51,.51,.67,ink)
piece(9.36,11.25,5.19,7.4,.03,0xbebdb6)
for(const x of [8.05,10.63]){
 piece(x,11.36,1.92,4.6,.76,x<9?0xf1f0e8:0x49616b,.19)
 piece(x,11.1,1.76,2.83,.58,ink,.91)
 piece(x,11,1.68,1.9,.09,x<9?linen:0x49616b,1.49)
 for(const s of [-1,1])piece(x+s*.61,13.67,.52,.04,.14,linen,.67)
}
for(const [x,z] of [[11.44,.51],[6.14,3.55],[11.5,5.78],[4.6,14.32],[.48,4.21],[6.05,9.6]])plant(x,z)
for(const {shape,color,poses} of batches.values()){
 const mesh=new T.InstancedMesh(shape,new T.MeshStandardMaterial({color}),poses.length)
 poses.forEach((m,i)=>mesh.setMatrixAt(i,m))
 mesh.castShadow=mesh.receiveShadow=true;shell.add(mesh)
}
