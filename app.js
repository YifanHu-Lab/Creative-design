const T=THREE, V=T.Vector3;
let seed=169,rand=()=> (seed=seed*16807%2147483647)/2147483647;
const objs=[],walls=[],trees=[],boxGeo=new T.BoxGeometry(),ball=new T.SphereGeometry(.5,10,7),cyl=new T.CylinderGeometry(.5,.5,1,16),cone=new T.CylinderGeometry(.40,.5,1,18),shapes={};
const white='plaster',wood='walnut',black='#25282a',ink='#393937',sand='linen',sage='#626b5c',glass='glass',steel='metal',porcelain='#fdfaf6',stone='stone',led='#fffadc';
function box(x,z,w,d,y,h,col,p=0,geo=boxGeo){
 let o=new T.Object3D();o.position.set(x,y+h/2,z);o.scale.set(w,h,d);Object.assign(o,{geo,col,group:p});objs.push(o);return o}
function round(x,z,w,d,y,h,c,p=0){return box(x,z,w,d,y,h,c,p,cyl)}
function solid(x,z,w,d){walls.push([x-w*.5,z-d*.5,x+w*.5,z+d*.5])}
function block(x,z,w,d,h,c,y=0){solid(x,z,w,d);return box(x,z,w,d,y,h,c)}
function bar(a,b,r,col,p=0){let A=new V(...a),B=new V(...b),m=A.clone().lerp(B,.5),len=A.distanceTo(B),o=round(m.x,m.z,r,r,m.y-len/2,len,col,p);o.quaternion.setFromUnitVectors(new V(0,1,0),B.sub(A).normalize());return o}
function soft(x,z,w,d,y,h,c,r=3){
 let key=[w,d,h,r].join('_')
 if(!shapes[key]){
 let g=new T.BoxGeometry(1,1,1,3,3,3),a=g.attributes.position,lim=new V(w/2-r,h/2-r,d/2-r);
 for(let i=0;i<a.count;i++){let v=new V().fromBufferAttribute(a,i),n=v.clone();for(let k of ['x','y','z']){let t=v[k];v[k]=Math.sign(t)*lim[k];if(Math.abs(t)<.48)n[k]=0}
 v.addScaledVector(n.normalize(),r);a.setXYZ(i,v.x/w,v.y/h,v.z/d)}
 g.computeVertexNormals();shapes[key]=g}
 return box(x,z,w,d,y,h,c,0,shapes[key])}
function pane(corners,col,g=1){
 let a=new T.BufferGeometry();a.setAttribute('position',new T.Float32BufferAttribute(corners.flat(),3));a.setIndex(corners.length==3?[0,1,2]:[0,1,2,0,2,3]);a.computeVertexNormals();return box(0,0,1,1,-.5,1,col,g,a)}
// Groups: 0 building interior, 1 roof, 2 grounds, 3 entrance leaf, 4 sliding glazing, 5 vegetation.
box(362,418,687,790,-8,8,'oak');box(188,840,340,67,-8,8,'carpet')
box(610,622,357,382,-8,8.3,'concrete')
for(let [x,z,w,d] of [[188,770,332,202],[138,580,228,196],[118,386,187,191],[118,122,189,192]])box(x,z,w,d,0,.35,'carpet')
box(325,898,279,55,-8,7,'paver');box(412,841,109,61,-8,7,'paver')
function line(v,n,...arr){for(let i=0;i<arr.length;i+=2){
 let a=arr[i],b=arr[i+1],m=(a+b)/2,l=b-a,type=typeof arr[i+2]=='string'?arr[i+2]:''
 if(type)i++
 let face=v?(n==23?-1:n==699||n==786?1:0):(n==27||(n==434&&m>700)?-1:n==870||n==810?1:0)
 let skin=n==870?(m<162?'brick':'timber'):(n==810?'render':'brick')
 function strip(t,len,y,h,c,w=7,offset=0,group=0){return box(v?n+offset:t,v?t:n+offset,v?w:len,v?len:w,y,h,c,group)}
 function wall(y,h){strip(m,l,y,h,white);if(face)strip(m,l+.15,y,h,skin,3,face*5)}
 if(!type){wall(0,153);strip(m,l,0,5,'#ede7dc',8.7)}
 if(type!='door'&&type!='entry'&&type!='slider')solid(v?n:m,v?m:n,v?8:l,v?l:8)
 if(type=='slider'){solid(a+38,n,76,7);strip(m,l,0,1.4,black,12);strip(a+37,74,1,131,glass,1);for(let t of [a,a+74,b])strip(t,2,0,132,black,9);strip(m,l,130,2,black,10);wall(132,21)}
 else if(type){let high=type=='win'?134:129,low=type=='win'?(n===870?11:35):0
 wall(high,153-high);if(low)wall(0,low)
 let frame=type=='door'&&!face?'#f2eee7':black
 for(let t of [a+1.15,b-1.15])strip(t,2.3,low,high-low,frame,face?12:10)
 strip(m,l,high-2.2,2.2,frame,face?12:10)
 if(low){strip(m,l,low,high-low,glass,.6,1.75*face);strip(m,l,low,2.7,black,12);strip(m,l+4,low-2,2,'#ebe6dd',16)
 strip(m,l,high-34,2.2,black,6);if(n!=870)strip(m,1.9,low,high-low,black,5)
 strip(m,l,high-11,11,'blind',2,-5*face);strip(m,l+3,high-11.8,1,'#a6a095',2,-5*face)}
 }
 if(!type||type!=='garage'){strip(m,l,146,6,'#eeebe4',10);strip(m,l,150,3,white,13)}
}}
const X=(...a)=>line(false,...a),Z=(...a)=>line(true,...a)
X(27,23,226,226,312,'win',312,352,352,501,'slider',501,554,554,664,'win',664,700)
Z(23,27,85,85,171,'win',171,340,340,423,'win',423,535,535,622,'win',622,870)
Z(699,27,251,251,360,'win',360,434)
X(870,23,46,46,154,'win',154,244,244,337,'win',337,356)
Z(355,711,722,722,774,'door',774,870)
X(810,355,380,380,430,'entry',430,466,466,758,'garage',758,786)
Z(786,434,810);X(434,437,725,725,772,'door',772,786);Z(437,434,448,448,500,'door',500,810)
Z(212,27,218,292,480,548,670);X(218,23,151,151,204,'door',204,224,224,265,'door',265,332)
X(291,23,151,151,204,'door',204,220,220,272,'door',272,373)
Z(323,27,98,98,150,'door',150,218);X(162,212,323)
X(481,23,373);Z(373,291,481);Z(251,481,489,489,542,'door',542,550)
X(550,212,368);Z(368,550,710);X(670,23,240);Z(240,670,711,778,810,855,870);X(710,240,290,290,341,'door',341,368);X(778,240,355)
box(405,810,46,3,0,127,'#8a8176',3);box(395,812,6,.6,14,102,'#c69c71',3);bar([388,42,814],[388,81,814],1.6,steel,3)
box(464,26,73,1,0,131,glass,4);for(let x of [429,499])box(x,26,2,4,0,130,black,4)
box(613,808,290,4,0,128,black);box(613,804,290,2,0,128,'garage');for(let j=1;j<8;j++)box(613,802,290,2,j*15.9,.9,steel);for(let x of [475,747])box(x,800,3,5,0,131,steel)
for(let i=0;i<8;i++)box(612,811,289,3,i*15.9,15.13,'garage')
for(let x of [463,760])box(x,815,7,5,0,131,'render')
box(613,815,309,6,128,9,'render')
// Low hipped roof, ribbed tile planes, ridge cappings, eaves, rainscreen.
function hip(x,z,w,d,h){
let a=w/2,b=d/2,u=Math.max(a-b,0),v=Math.max(b-a,0),pts=[[-a,0,-b],[a,0,-b],[a,0,b],[-a,0,b],[-u,h,-v],[u,h,v]].map(([i,j,k])=>[i+x,165+j,k+z])
for(let f of (u?[[0,4,5,1],[1,5,2],[2,5,4,3],[3,4,0]]:[[0,4,1],[1,4,5,2],[2,5,3],[3,5,4,0]]))pane(f.map(i=>pts[i]),'tileRoof')
for(let [i,j] of [[0,4],[1,u?5:4],[2,5],[3,u?4:5],[4,5]])bar(pts[i],pts[j],7.3,'#444241',1)
box(x,z,w,d,153,9,'render',1);box(x,z,w+4,d+4,161,5,black,1);box(x,z,w-8,d-8,152,1,'#faf6ed',1)}
hip(360,416,724,826,123);hip(192,694,394,408,73);hip(609,624,404,434,76);hip(310,789,361,318,83)
for(let [x,z] of [[14,43],[14,862],[709,45],[794,445],[778,820]])round(x,z,5,5,-6,162,'#504d47',1)
for(let x of [171,446]){box(x,909,33,33,-1,155,'render');solid(x,909,33,33)}
box(309,909,309,33,134,19,'render');box(308,902,308,49,152,5,black)
box(355,842,10,68,0,153,'timber');box(30,874,27,10,-5,157,'brick')
for(let x=202;x<350;x+=9)if(x<241||x>338)box(x,877,.7,1.3,0,153,'#422f25')
box(304,941,314,32,-7,4,'paver',2)
for(let z=975;z<=1120;z+=33)box(404,z,88,31,-7,2,'paver',2)
box(640,1064,289,502,-7,2,'drive',2)
for(let z of [931,1052,1173])box(640,z,290,1,-5,.1,'#756b61',2)
box(640,1060,1,488,-5,.1,'#6d6159',2)
box(402,1174,4350,78,-7,2,'drive',2);box(402,1318,4350,9,-9,4,'concrete',2);box(402,1526,4350,406,-11,2,'road',2)
box(402,1780,4350,85,-10,5,'drive',2);box(402,0,4800,2640,-13,6,'lawn',2)
box(400,2050,4800,600,-14,7,'lawn',2);box(401,450,13000,13000,-20,6,'#72834c',2)
box(171,1032,349,201,-7,1,'mulch',2);box(170,1054,345,33,-6,.35,'gravel',2)
for(let [x,z,w,d] of [[402,-331,879,4],[-36,253,4,1171],[840,253,4,1171],[402,1950,3000,4]]){
 box(x,z,w,d,-8,110,'fence',2);box(x,z,w+1,d+1,101,3.5,black,2)
 for(let k=0;k<Math.max(w,d);k+=130)box(w>d?x-w/2+k:x,d>w?z-d/2+k:z,5,5,-7,112,'#454748',2)}
for(let z=35;z<900;z+=44)for(let x of [-7,813])box(x,z,35,40,-7,1.1,'paver',2)
box(500,-52,370,140,-7,4,'deck',2)
box(479,1106,33,28,-6,75,'brick',2);box(479,1106,34,29,69,2,'brick',2);box(479,1121,20,2,32,28,black,2);box(479,1122.5,16,1,54,2,'#111313',2);box(479,1122.5,17,.7,37,9,'number',2);solid(479,1106,33,28)
function bush(x,z,w,h,k,y=-11){trees.push({x,z,w,h,k,y});box(x,z,w,h*.45,y,h,'leaf'+k,5)}
for(let i=0;i<46;i++){let x=i<16?i*130-550:i%2?-370-rand()*175:1180+rand()*165,z=i<16?-475:rand()*1260;
 bush(x,z,310+rand()*280,360+rand()*330,i%2)}
for(let i=0;i<20;i++)bush(i*150-900,2020+rand()*200,530,340+rand()*330,i%2)
for(let i=0;i<19;i++)bush(-10+i*48,-298,80,71+rand()*44,3)
for(let i=0;i<8;i++)bush(85+rand()*120,970+rand()*43,65+rand()*29,65+rand()*48,3)
for(let j=0;j<2;j++)for(let i=0;i<12;i++)bush(5+i*29+rand()*20,1008+j*90+rand()*18,48+rand()*17,34+rand()*19,2)
for(let i=0;i<11;i++)bush(855+rand()*18,890+i*23,48,43,2)
for(let [x,z] of [[-189,960],[11,1247],[942,1245],[-296,1265],[1131,1284]])bush(x,z,320,398,0)
function plant(x,z,y=0,size=1){
 let f=size;box(x,z,14*f,14*f,y,16*f,'#dacbb8',0,cone)
 for(let i=0;i<8;i++){let a=i*2.4,p=Math.sin(a),q=Math.cos(a),h=14+rand()*14
 let o=box(x+6*p*f,z+6*q*f,5*f,3*f,y+f*12,h*f,i%2?'#628054':'#374f35',0,ball);o.quaternion.setFromUnitVectors(new V(0,1,0),new V(p*.6,1,q*.6).normalize())}}
function bed(x,z,r,c){
 let f=(a,b,w,d,y,h,k,g=boxGeo,rad=0)=>{let e=[x+(r?b:a),z+(r?a:z===416?-b:b),r?d:w,r?w:d,y,h,k];return rad?soft(...e,rad):box(...e,0,g)}
 solid(x,z,r?120:94,r?94:120);f(0,0,93,120,3,15,'linen',null,3);f(0,-59,105,7,0,62,'linen',null,3)
 f(0,0,93,114,16,12,'sheets',null,4);f(0,17,98,84,25,11,'sheets',null,5);f(0,-20,97,13,33,6,'sheets',null,2);f(0,39,99,29,35,3,c,null,1.4);f(0,51,99,2,38,.3,'#e7dbc5')
 for(let a of [-23,23]){
 let p=f(a,-40,44,26,30,15,'sheets',null,6);if(r)p.rotation.z=-.28;else p.rotation.x=z===416?-.3:.3
 f(a*2.8,-43,26,26,4,26,white);f(a*2.8,-43,27,27,30,2,wood);f(a*2.8,-30,22,1,18,.7,wood)
 f(a*2.8,-44,8,8,32,13,wood,cyl);f(a*2.8,-44,19,19,43,14,'lamp',cone)}
 f(0,-30,31,14,31,17,'#604938',null,6)
 f(0,-64,79,2,78,40,black);f(0,-62.8,78,.8,79,38,r?'artside':'art')}
bed(113,97,0,'#756657');bed(114,409,0,'#af8674');bed(113,552,0,'#657980');bed(96,765,1,'#857464')
for(let [x,z,w,d] of [[86,254,106,61],[232,579,31,54],[352,365,34,142],[291,795,98,24],[336,836,24,58]]){
 block(x,z,w,d,134,'#b6a585')
 for(let i=-1;i<=1;i++)box(x+(w>d?i*w/3:0),z+(w>d?0:i*d/3),w>d?w/3-.6:w+1,w>d?d+1:d/3-.6,3,131.3,white)}
for(let [x,z,w,d] of [[268,123,103,181],[291,385,148,182],[290,627,146,154]]){
 box(x,z,w,d,0,.6,'bath')
 if(z==123)box(x-w/2+.1,z,1,d,0,143,'bath');if(z!=123)box(x+w/2-.1,z,1,d,0,143,'bath')
 if(z!=123)box(x,z-d/2, w,1,0,143,'bath')}
for(let [x,z] of [[297,188],[339,675]]){
 round(x,z,37,24,1,23,porcelain);soft(x+13,z,11,24,19,27,porcelain,3);round(x-4,z,29,22,23,2,'#d0cdc8');round(x-4,z,30,23,25,2,porcelain)}
function sink(x,z,s=1){box(x,z,27*s,20*s,54,2,porcelain);box(x,z,23*s,17*s,56,.3,steel);round(x,z,3,3,56.3,.3,black);round(x,z-11,1.45,1.45,55,14,steel);box(x,z-6,1.45,11,68,1.45,steel);round(x,z-1,1.45,1.45,66,3,steel)}
for(let [x,z] of [[239,126],[316,390],[237,636]])sink(x,z,.86)
block(239,92,39,110,53,white);box(256,65,4,39,0,51,'#e1dfd9');round(258,65,26,26,14,2,black).rotation.z=1.57
for(let [x,z] of [[316,390],[237,636]]){
 block(x,z,34,45,45,wood,8);box(x,z,35,45,53,2,stone);box(x+(x>250?17:-17),z,2,45,63,66,'mirror')}
round(290,453,86,39,1,32,porcelain);round(290,453,80,33,33,.7,'#a0ada7');round(290,453,73,27,33.8,.3,'#e8f2ef')
for(let [x,z] of [[304,321],[289,579]]){
 box(x,z+26,x>300?53:98,1,1,118,glass);box(x,z+26,x>300?53:98,1,118,2,steel);round(x,z,13,13,118,1.3,steel);round(x,z-17,1.7,1.7,62,58,steel);box(x,z-8,2,18,119,2,steel)}
// Kitchen, Warm series.
block(555,308,158,44,52,white);box(555,308,165,54,52,2,stone);sink(564,305,1.25)
for(let x of [475,635])box(x,308,3,54,0,54,stone)
block(579,415,143,32,52,white);box(579,415,145,35,52,2,stone);box(578,428,149,2,54,43,'bath')
block(475,410,49,39,118,ink)
for(let x of [463,487]){box(x,390,23.4,2,21,96,steel);box(x+(x==463?9:-9),388,1,2,47,36,'#525459')}
box(475,390,47,2,2,18,steel);box(475,411,49,38,118,29,white);box(503,411,6,38,0,147,white);box(674,411,4,29,0,145,white)
block(670,410,40,39,147,white);box(657,389,1.5,2,53,23,steel)
for(let x=518;x<643;x+=20.6)box(x,418,20.2,26,94,54,wood)
box(578,414,55,29,54,1,black);for(let x of [561,577,593])for(let z of [408,420]){round(x,z,10,10,55,1,steel);round(x,z,8,8,56,1,ink)}
box(578,398,54,3,3,48,black);box(578,396,48,1,10,27,'mirror');box(578,394,47,3,39,2,steel)
for(let x of [561,572,583,594])round(x,394,3,3,44,2,steel).rotation.x=1.57
for(let x of [501,555,609]){
 box(x,330,52,2,2,50,white);box(x,332,13,1.8,43,1,steel)
 for(let a of [-1,1])for(let b of [-1,1])bar([x+a*10,1,258+b*10],[x+a*6,37,258+b*6],2.6,wood)
 box(x,250,19,1.5,13,1.5,steel);round(x,258,24,24,36,3,wood)}
plant(619,308,54,.9)
for(let x of [510,600]){round(x,306,.6,.6,109,44,black);box(x,306,19,19,98,13,'#ab7953',0,cone);round(x,306,18,18,97,1,'lamp')}
block(405,139,54,111,3,wood,44)
for(let i of [-1,1])for(let j of [-1,0,1]){
 let x=405+i*43,z=139+37*j
 for(let a of [-8,8])for(let b of [-8,8])round(x+a,z+b,1.9,1.9,0,26,wood)
 round(x,z,24,24,24,4,sand);soft(x+i*11,z,4,22,24,22,sand,1.8);round(405+i*15,z,16,16,47,1.2,porcelain);round(405+i*15,z,13,13,48.2,.4,'#d6cbb7');round(405+i*15,z,12,12,48.6,.3,porcelain)}
plant(405,139,47,.72)
box(585,128,176,176,0,.6,'rug');block(523,125,53,156,16,sand,3);soft(499,125,11,156,17,32,sand)
for(let z of [75,125,175]){soft(526,z,46,49,17,11,'linen',4);soft(511,z,16,48,25,27,'linen',6).rotation.z=.2;soft(522,z,11,25,26,22,z==125?sage:'#ad7955',4).rotation.x=.19}
for(let z of [49,201])soft(523,z,54,8,15,24,sand)
round(601,130,35,49,1,24,wood);round(601,130,50,73,25,3,stone);plant(600,132,28,.65);box(597,112,16,10,28,2,ink);box(598,111,17,11,30,1,white).rotation.y=.18
block(680,130,25,152,20,wood,5);box(691,130,3,113,42,66,black);box(689,130,1,109,44,62,'tv');plant(655,62,0,1.45);plant(163,696,0,1.21)
for(let x of [406,565,623,115,284,745])for(let z=72;z<800;z+=143){if(x>700&&z<435)continue;round(x,z,8,8,151,.8,'#b0a99c',1);round(x,z,6,6,150.7,.4,'lamp',1)}
box(373,652,2,46,66,61,black);box(374.5,652,1.3,44,67,59,'artside')

// Garden setting and garage side exit.
box(748.5,434,42,3,0,126,'#645f56',6);box(764,431,8,4,61,2,steel,6)
for(let x of [551,649]){
 for(let a of [-14,14])for(let b of [-14,14])round(x+a,-70+b,2.3,2.3,-3,26,black,2)
 box(x,-70,36,36,20,4,'linen',2);box(x,-53,36,4,24,23,wood,2)
 solid(x,-70,36,36)}
round(600,-81,18,18,-3,25,wood,2);round(600,-81,45,45,22,3,stone,2);solid(600,-81,40,40)
for(let x of [54,113,172,231,282])bush(x,-41,49,42,2)
for(let i=0;i<14;i++)bush(810,-278+i*32,49,42+i%3*7,i%2?2:3)
for(let i=0;i<12;i++)bush(126+50*i,-283,43,41+i%2*10,2)
for(let i=0;i<10;i++){bush(-96,60+i*95,108,116+rand()*39,3);bush(898,50+i*100,100,120+rand()*20,3)}
for(let i=0;i<14;i++){bush(923+i*72,970,98,98+rand()*22,3);bush(-116-i*72,970,98,90+rand()*27,3)}
for(let x of [-180,983]){box(x,475,218,895,-7,155,'brick',2);box(x,475,241,918,148,16,black,2)}
for(let x of [-607,-48,481,1061,1630]){box(x,2150,493,395,-7,169,'render',2);box(x,2150,527,438,158,26,black,2)}
for(let x of [330,397,473])round(x,894,7,7,150.8,.7,'lamp',1)
for(let n=0;n<8;n++){let x=615+Math.sin(n*7)*8,z=309+Math.cos(n*7)*6
 bar([619,66,308],[x,80+n*1.3,z],.45,'#564a36');box(x,z,3,3,79+n*1.3,7,sage,0,ball).rotation.z=n}
for(let [x,z,w] of [[580,405,52],[554,331,44],[538,104,0]])if(w>0)box(x,z,w,1,53.2,.45,'#afaca2')
for(let x of [533,540,547]){round(x,419,5,5,54,7,'#dbd2bb');round(x,419,5,5,61,1.1,wood)}
for(let x of [504,509,514]){box(x,315,3,12,54,14,'#cdba92')}
for(let z of [64,73,82,91])box(678,z,13,6,25,15,z%2?sand:'#67584c')
for(let z of [187,196])round(677,z,7,7,25,8,white)
for(let [x,z,r] of [[291,450,0],[241,636,0],[316,390,0]]){round(x+10,z+7,3,3,x==291?33:55,7,'#a37f56');round(x+10,z+7,2,2,x==291?40:62,2,black)}

// Keep the walking route clear of low furnishings and bathroom fittings.
solid(601,130,45,68);solid(291,453,85,36);solid(299,188,33,23);solid(345,675,32,23);
for(let x of [501,555,609])solid(x,258,18,18)
for(let x of [362,448])for(let z of [102,139,176])solid(x,z,19,19)
solid(293,347,64,2);solid(306,605,65,2)
const cuts=[],triangles=[],AW=2048;
function geometry(){
 for(let [id,o] of objs.entries()){
 o.updateMatrix()
 let g=o.geo,idx=g.index.array,a=g.attributes.position,verts=[],nn=[],N=new T.Matrix3().getNormalMatrix(o.matrix)
 for(let i=0;i<a.count;i++){
 verts.push(new V().fromBufferAttribute(a,i).applyMatrix4(o.matrix));nn.push(new V().fromBufferAttribute(g.attributes.normal,i).applyMatrix3(N).normalize())}
 o.pos=verts;o.nn=nn;o.cells=[]
 if(o.group===5||o.group===6)continue
 if(o.col!='glass'&&o.group!=4&&o.group!=3)for(let j=0;j<idx.length;j+=3)triangles.push(...verts[idx[j]].toArray(),...verts[idx[j+1]].toArray(),...verts[idx[j+2]].toArray())
 if(o.group===3||o.group===4||o.col==='glass'||o.col==='lamp')continue
 if(g===boxGeo){
 for(let i=0;i<24;i+=4){
 let p=verts[i],u=verts[i+1].clone().sub(p),v=verts[i+2].clone().sub(p),U=u.length(),D=v.length(),n=nn[i]
 if(n.y<-.99&&p.y<.4||p.y<-9||U*D<36||Math.min(U,D)<1.3)continue
 let r=o.group==2?3.4:2.55;if(U*D>1e6)r=10;if(U>4500||D>4500)continue
 let w=Math.min(650,Math.ceil(U/r)+1),h=Math.min(650,Math.ceil(D/r)+1)
 let cell={p:p.toArray(),u:u.toArray(),v:v.toArray(),n:n.toArray(),w,h};cuts.push(cell);for(let k=i;k<i+4;k++)o.cells[k]=cell
 }}}
 cuts.sort((a,b)=>b.h-a.h||b.w-a.w)
 let x=0,y=0,m=0
 for(let c of cuts){if(x+c.w+2>AW){y+=m+2;x=m=0}
 c.x=x+1;c.y=y+1;x+=c.w+2;m=Math.max(m,c.h)}
 return y+m+2
}
let AH=geometry()
const $=id=>document.getElementById(id),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),tau=2*Math.PI,PI=Math.PI
let maps={},skyMap,LM;
function surface(w,h=w){let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d',{willReadFrequently:true})}
function loadImage(src){return new Promise((done,fail)=>{let i=new Image();i.onload=()=>done(i);i.onerror=fail;i.src=src})}
async function textures(){
let [light,leaf]=await Promise.all([loadImage(files.light),loadImage(files.leaf)])
let gx=surface(AW,AH);gx.drawImage(light,0,0);LM={canvas:gx.canvas,pixels:gx.getImageData(0,0,AW,AH).data}
function map(name,color,u=100,v=u,noise=0,fn=null,size=256){
 let g=surface(size);g.fillStyle=color;g.fillRect(0,0,size,size);if(fn){g.save();g.scale(size/512,size/512);fn(g);g.restore()}
 let data=g.getImageData(0,0,size,size),p=data.data
 if(noise){for(let i=0;i<p.length;i+=4){let a=(rand()+rand()+rand()-1.5)*noise;for(let j=0;j<3;j++)p[i+j]+=a}g.putImageData(data,0,0)}
 maps[name]={canvas:g.canvas,pixels:new Uint32Array(p.buffer),size,u,v,name}
}
map('plaster','#f9f6ee',90,90,4);map('render','#45423f',70,70,12);map('garage','#948f89',135,90,4)
map('concrete','#b8b5ad',100,100,17);map('road','#666765',99,99,29);map('drive','#c8bdb1',99,99,17);map('paver','#b0a695',99,99,18)
map('gravel','#9b8e79',57,57,75);map('mulch','#694a30',36,36,53,g=>{
for(let i=0;i<2700;i++){g.fillStyle=rand()>.5?'#24130494':'#95623baf';g.fillRect(rand()*512,rand()*512,rand()*22,rand()*9)}})
map('brick','#cfbfb0',84,40,30,g=>{
 for(let i=0;i<8;i++)for(let j=-1;j<=6;j++){
 let x=j*512/6+(i%2)*512/12,z=i*64
 g.fillStyle='#6d5044';g.fillRect(x+2,z+3,81,58);g.fillStyle=['#965b4c','#915346','#a26956','#814e44','#995d4b'][Math.floor(rand()*5)]
 g.fillRect(x+3,z+5,79,56)
 for(let a=0;a<120;a++){g.fillStyle=rand()>.45?'#4f271c30':'#ffffff28';g.fillRect(x+4+rand()*72,z+5+rand()*52,rand()*6,rand()*4)}
 }},512)
function boards(n,c,stride,rot,u,v){
 map(n,c[0],u,v,9,g=>{
 if(rot){g.rotate(PI/2);g.translate(0,-512)}
 for(let j=0;j<512;j+=stride){
 for(let i=-256*(j/stride%2);i<512;i+=512){
 g.fillStyle=c[Math.floor(rand()*c.length)];g.fillRect(i,j,512,stride)
 for(let k=0;k<stride*9;k++){g.fillStyle=rand()>.5?'#2f1f1124':'#f4e0c120';g.fillRect(i+rand()*512,j+rand()*stride,rand()*100,.4+rand())}
 g.strokeStyle='#3d28155e';g.lineWidth=1.6;g.strokeRect(i,j,512,stride)
 }}},512)}
boards('oak',['#d3ac83','#ddbb92','#d2ab7a','#dcb490','#c9a47f'],64,1,82,131)
boards('deck',['#927254','#946d4e','#a77a53'],64,0,130,61)
boards('walnut',['#b38c69','#b99170','#bc9977'],128,1,81,85)
boards('timber',['#986745','#a47350','#996642','#9f7250'],64,1,70,162)
map('tileRoof','#242628',105,94,10,g=>{
 for(let y=0;y<512;y+=64){
 let a=g.createLinearGradient(0,y,0,y+64);a.addColorStop(0,'#191a1b');a.addColorStop(.20,'#3e4042');a.addColorStop(.86,'#4c4d50');a.addColorStop(.93,'#626366');a.addColorStop(1,'#25272c');g.fillStyle=a;g.fillRect(0,y,512,64)
 for(let x=0;x<512;x+=64){let b=g.createLinearGradient(x,y,x+16,y);b.addColorStop(0,'#11121293');b.addColorStop(.4,'#e6ddc837');b.addColorStop(1,'#20212500');g.fillStyle=b;g.fillRect(x,y,16,62)}
 }},512)
map('fence','#565655',71,111,7,g=>{for(let x=0;x<512;x+=32){g.fillStyle='#434747';g.fillRect(x,0,6,512);g.fillStyle='#737570';g.fillRect(x+6,0,3,512)}})
map('lawn','#76924b',111,111,28,g=>{
for(let i=0;i<33000;i++){let x=rand()*512,y=rand()*512;g.strokeStyle=rand()>.5?'#2e490e85':'#bfc66580';g.lineWidth=1+rand()*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+rand()*8-4,y-8*rand());g.stroke()}},512)
map('bath','#ded7ca',75,75,9,g=>{g.strokeStyle='#aca794';g.lineWidth=2.5;for(let i=0;i<512;i+=256)for(let j=0;j<512;j+=256)g.strokeRect(i,j,256,256)})
map('stone','#f8f7f1',91,91,4,g=>{for(let i=0;i<16;i++){g.strokeStyle='#63544918';g.lineWidth=rand()*3;g.beginPath();let x=rand()*600,y=rand()*500;for(let j=0;j<75;j++){x-=rand()*6;y+=rand()*9-3;g.lineTo(x,y)}g.stroke()}})
map('carpet','#c9bdb0',51,51,25);map('rug','#c9bda4',47,47,22,g=>{g.fillStyle='#82705d55';for(let j=0;j<512;j+=8)g.fillRect(0,j,512,3)})
map('sheets','#f1ede6',35,35,9);map('linen','#c8b7a6',55,55,18);map('blind','#c9c0b4',33,33,11)
map('metal','#a7a7a5',80,80,5,g=>{let a=g.createLinearGradient(0,0,512,0);a.addColorStop(0,'#898b88');a.addColorStop(.42,'#e6e2d9');a.addColorStop(.78,'#bbbebc');a.addColorStop(1,'#898b88');g.fillStyle=a;g.fillRect(0,0,512,512)})
map('lamp','#fff9e9')
for(let n of ['art','artside'])map(n,'#f3e9da',78,38,13,g=>{g.fillStyle='#383735';for(let i=0;i<4;i++)for(let j=0;j<2;j++){g.beginPath();g.ellipse(92+i*110,140+j*222,53,106,0,(i+j)%2?0:PI/2,(i+j)%2?tau:PI*1.5);g.fill()}})
map('number','#242627',17,9,1,g=>{g.fillStyle='#f3eada';g.font='bold 172px Arial';g.textAlign='center';g.fillText('1202',256,322)})
map('glass','#a4c0c7',151,144,0,g=>{let a=g.createLinearGradient(0,0,0,512);a.addColorStop(0,'#abc5dd');a.addColorStop(.48,'#e4dfd3');a.addColorStop(.55,'#59665d');a.addColorStop(.76,'#858878');a.addColorStop(1,'#94abc2');g.fillStyle=a;g.fillRect(0,0,512,512);g.globalAlpha=.67;g.drawImage(leaf,627,0,627,627,-45,110,384,232);g.drawImage(leaf,0,0,627,627,195,68,362,270)})
map('tv','#1f2527',80,80,2);map('mirror','#b7bdbb',60,65,3)
for(let k=0;k<4;k++)map('leaf'+k,'#0000',1,1,0,g=>g.drawImage(leaf,k%2*627+2,k>1?628:1,623,624,0,0,512,512),512)
for(let o of objs)if(!maps[o.col])map(o.col,o.col,1,1,0,null,1)
}
const C=new T.PerspectiveCamera(65,1,1.35,9000),can=$('scene'),chunks=[],byMat={},Wmat=new T.Matrix4()
let sideAmount=0,device,openAmount=0,rearAmount=0,mode=0,dirty=true,lastTime=0,drag=false
function batches(){
 for(let o of objs){
 let {geo,col,group,nn,pos,cells}=o,tex=maps[col],fol=group==5
 if(group==2&&o.scale.y>130)group=7
 let index=geo.index.array,n=fol?4:pos.length,data=new Float32Array(n*10)
 let planes=fol?[0,1,2,0,2,3]:index
 let code=group+':'+col,B=byMat[code]??={tex,group,arr:[],faces:[]}
 let k=B.arr.length/10,e=o.position,rad=o.scale.length()/2
 if(geo!==boxGeo&&!fol&&geo!==cyl&&geo!==cone&&geo!==ball&&o.group==1)rad=2500
 for(let i=0;i<n;i++){
 let a=pos[i],normal=nn[i],c=cells[i],u=a.x,v=a.z,l=-2,t=0,bright=.83+.10*normal.y+.06*normal.x+.035*normal.z
 if(Math.abs(normal.y)<.71){u=Math.abs(normal.x)>.71?-a.z:a.x;v=-a.y}
 if(col==='tileRoof'){u=Math.abs(normal.x)>.22?a.z:a.x;v=-a.y;bright=.87+.26*normal.x+.14*normal.z}
 if(col==='artside'||col==='art'||col==='number'){u=(u-(col=='artside'?-e.z:e.x))/tex.u+.5;v=(e.y-a.y)/tex.v+.5}
 else{u/=tex.u;v/=tex.v}
 if(c){l=(c.x+.5+(i%2)*(c.w-1))/AW;t=(c.y+.5+(i%4>=2)*(c.h-1))/AH}
 if(col==='glass')bright=.61
 if(col==='lamp')bright=1.18
 if(fol){a=e;u=i==0||i==3?.001:.999;v=i<2?.999:.001;bright=.96}
 data.set([a.x,a.y,a.z,u,v,l,t,bright,fol?(u-.5)*o.scale.x:0,fol?(.5-v)*o.scale.y:0],i*10)
 }
 for(let i of planes)B.faces.push(i+k)
 B.arr.push(...data)
 chunks.push({tex,group,data,planes,e,rad,twoside:fol||col==='glass'||col==='tileRoof',fol,fade:col==='glass'})
 }
 chunks.sort((a,b)=>(a.fade?5:a.fol?4:a.group==2?3:a.rad>45?0:1)-(b.fade?5:b.fol?4:b.group==2?3:b.rad>45?0:1))
}
const skyA='#79a9d7',skyB='#f3eddf'
function makeGL(gl){
 let R=new T.WebGLRenderer({canvas:can,context:gl,antialias:true,alpha:false}),S=new T.Scene(),groups=Array.from({length:8},()=>new T.Group())
 S.add(...groups);let hide={value:0}
 let light=new T.CanvasTexture(LM.canvas);light.flipY=false;light.generateMipmaps=false;light.minFilter=T.LinearFilter
 let sky=new T.Mesh(new T.SphereGeometry(6400,32,18),new T.ShaderMaterial({
 uniforms:{dusk:twilight},side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 ray; void main(){ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform float dusk;varying vec3 ray; void main(){vec3 r=normalize(ray);float t=clamp(r.y*1.72,0.,1.);vec3 a=mix(vec3(.985,.961,.908),vec3(.386,.618,.864),pow(t,.72));float f=max(0.,dot(r,normalize(vec3(.77,.56,.39))));a=mix(a,mix(vec3(1.,.63,.39),vec3(.15,.21,.43),pow(t,.60)),dusk);gl_FragColor=vec4(a+vec3(.31,.23,.14)*pow(f,8.)+vec3(.66,.65,.63)*pow(f,140.),1.);}'}))
 sky.renderOrder=-5;S.add(sky)
 for(let b of Object.values(byMat)){
 let g=new T.BufferGeometry(),buf=new T.InterleavedBuffer(new Float32Array(b.arr),10)
 g.setAttribute('position',new T.InterleavedBufferAttribute(buf,3,0));g.setAttribute('st',new T.InterleavedBufferAttribute(buf,2,3));g.setAttribute('lm',new T.InterleavedBufferAttribute(buf,3,5));g.setAttribute('shift',new T.InterleavedBufferAttribute(buf,2,8));g.setIndex(b.faces)
 let m=b.tex,leaf=b.group==5,see=m.name=='glass'
 if(!m.texture){let a=m.texture=new T.CanvasTexture(m.canvas);a.flipY=false;a.anisotropy=4;a.wrapS=a.wrapT=T.RepeatWrapping}
 let mat=new T.ShaderMaterial({uniforms:{dusk:twilight,cut:hide,albedo:{value:m.texture},irr:{value:light},opacity0:{value:see?.24:1}},side:leaf||see||m.name=='tileRoof'?T.DoubleSide:T.FrontSide,transparent:see,depthWrite:!see,
 vertexShader:`uniform float cut;attribute vec2 st,shift;attribute vec3 lm;varying vec2 coord;varying vec3 lux;varying float dist;
 void main(){vec4 p=modelViewMatrix*vec4(position,1.);p.xy+=shift;if(cut>0.&&abs(shift.y)>120.&&dot(position.xz-vec2(405.,457.),cameraPosition.xz-vec2(405.,457.))>0.)p.z=2.;dist=-p.z;gl_Position=projectionMatrix*p;coord=st;lux=lm;}`,
 fragmentShader:`uniform sampler2D albedo,irr;uniform float dusk,opacity0;varying vec2 coord;varying vec3 lux;varying float dist;
 void main(){vec4 a=texture2D(albedo,coord);if(a.a<.39)discard;float l=lux.x<0.?lux.z:texture2D(irr,lux.xy).r*1.433;vec3 c=a.rgb*l*vec3(1.026,1.,.964);c=mix(c,vec3(.825,.871,.89),smoothstep(590.,3750.,dist)*.56);vec3 evening=c*mix(vec3(.51,.58,.83),vec3(1.12,.78,.52),smoothstep(.42,1.24,l));
 if(opacity0<.5) evening=mix(evening,vec3(1.,.68,.33),.63);
 gl_FragColor=vec4(mix(c,evening,dusk),opacity0);}`})
 let mesh=new T.Mesh(g,mat);mesh.frustumCulled=false;groups[b.group].add(mesh)
 }
 return {resize(){R.setPixelRatio(Math.min(devicePixelRatio,1.85));R.setSize(innerWidth,innerHeight,false)},draw(){
 hide.value=mode===1?1:0;groups[7].visible=mode===0;sky.position.copy(C.position);sky.visible=mode!=2;S.background=new T.Color('#e5e9e6')
 for(let k of [1,2,5])groups[k].visible=mode!=2
 groups[3].rotation.y=-openAmount*1.48
 groups[3].position.set(428,0,810).sub(new V(428,0,810).applyQuaternion(groups[3].quaternion))
 groups[4].position.x=-rearAmount*70
 groups[6].rotation.y=sideAmount*1.5
 groups[6].position.set(769,0,434).sub(new V(769,0,434).applyQuaternion(groups[6].quaternion))
 R.render(S,C)
 }}
}
function software(){
 document.body.classList.add("software")
 let ctx=can.getContext('2d',{alpha:false}),W,H,buf,pix,zbuf,F,scale=0,light=LM.pixels,farLimit=6000
 let tr=new Float64Array(3000*8),cl=new Float64Array(64),proj=new Float64Array(64)
 for(let m of Object.values(maps)){
 m.levels=[m.pixels];for(let s=m.size/2;s>=4;s/=2){let g=surface(s);g.drawImage(m.canvas,0,0,s,s);m.levels.push(new Uint32Array(g.getImageData(0,0,s,s).data.buffer))}
 }
 function resize(r=1){W=Math.round(innerWidth*r);H=Math.round(innerHeight*r);can.width=W;can.height=H;buf=ctx.createImageData(W,H);pix=new Uint32Array(buf.data.buffer);zbuf=new Float32Array(W*H);scale=r}
 function tri(i,j,k,b,q){
 let x0=q[i],x1=q[j],x2=q[k],y0=q[i+1],y1=q[j+1],y2=q[k+1],dx=x1-x0,dy=y1-y0,ex=x2-x0,ey=y2-y0,det=dx*ey-dy*ex
 if(det>0&&!b.twoside||Math.abs(det)<.1)return
 let minY=Math.max(0,Math.ceil(Math.min(y0,y1,y2))),maxY=Math.min(H-1,Math.max(y0,y1,y2))
 if(maxY<minY||Math.max(x0,x1,x2)<0||Math.min(x0,x1,x2)>=W)return
 let m=b.tex,layer=Math.max(0,Math.min(m.levels.length-1,Math.floor(Math.log2(m.size*3/(F*(q[i+2]+q[j+2]+q[k+2])*(b.fol?350:m.u)))-.1))),tex=m.levels[layer],sz=m.size>>layer,mask=sz-1
 let da=ey/det,db=-dy/det,dc=-ex/det,dd=dx/det
 let az=q[i+2],au=q[i+3],av=q[i+4],al=q[i+5],at=q[i+6],ag=q[i+7],
 bz=q[j+2]-az,bu=q[j+3]-au,bv=q[j+4]-av,bl=q[j+5]-al,bt=q[j+6]-at,bg=q[j+7]-ag,
 cz=q[k+2]-az,cu=q[k+3]-au,cv=q[k+4]-av,cl=q[k+5]-al,ct=q[k+6]-at,cg=q[k+7]-ag
 let dz=bz*da+cz*db,du=bu*da+cu*db,dv=bv*da+cv*db,dl=bl*da+cl*db,dt=bt*da+ct*db,dg=bg*da+cg*db
 let d1=dx/dy,d2=ex/ey,d3=(x2-x1)/(y2-y1),lit=al>=0,fade=b.fade
 for(let y=minY;y<=maxY;y++){
 let a=1e9,h=-1e9
 if((y-y0)*(y-y1)<=0&&dy!==0)a=h=x0+(y-y0)*d1
 if((y-y0)*(y-y2)<=0&&ey!==0){let x=x0+(y-y0)*d2;a=Math.min(a,x);h=Math.max(h,x)}
 if((y-y1)*(y-y2)<=0&&y1!=y2){let x=x1+(y-y1)*d3;a=Math.min(a,x);h=Math.max(h,x)}
 let l=Math.max(0,Math.ceil(a-.0001)),r=Math.min(W-1,h+.0001)
 let f=(l-x0)*da+(y-y0)*dc,g=(l-x0)*db+(y-y0)*dd
 let z=az+bz*f+cz*g,U=au+bu*f+cu*g,V=av+bv*f+cv*g,L=al+bl*f+cl*g,M=at+bt*f+ct*g,G=ag+bg*f+cg*g
 for(let x=l,n=y*W+l;x<=r;x++,n++,z+=dz,U+=du,V+=dv,L+=dl,M+=dt,G+=dg){
 if(z<=zbuf[n])continue
 let d=1/z,p=tex[(Math.floor(V*d*sz)&mask)*sz+(Math.floor(U*d*sz)&mask)]
 if((p>>>24)<100)continue
 let s=G*d
 if(lit){let l=L*d*AW-.5,m=M*d*AH-.5,c=l|0,b=m|0,t=(c+b*AW)*4,dx=l-c,dy=m-b,s1=light[t]+(light[t+4]-light[t])*dx,t2=t+8192,s2=light[t2]+(light[t2+4]-light[t2])*dx;s=(s1+dy*(s2-s1))*.00562}
 let fog=Math.max(0,Math.min(.54,(d-720)*.000167));s*=1-fog
 let R=(p&255)*s*1.026+fog*210,B=(p>>>16&255)*s*.964+fog*227,D=(p>>8&255)*s+fog*222
 if(fade){let a=pix[n];R=R*.24+(a&255)*.76;D=D*.24+(a>>8&255)*.76;B=B*.24+(a>>16&255)*.76}
 pix[n]=0xff000000|Math.min(255,R)|Math.min(255,D)<<8|Math.min(255,B)<<16;zbuf[n]=z
 }
 }}
 function project(arr,j,out,k){let z=1/arr[j+2];out[k]=W*.5+F*arr[j]*z;out[k+1]=H*.5-F*arr[j+1]*z;out[k+2]=z;for(let i=3;i<8;i++)out[k+i]=arr[j+i]*z}
 let VP=new T.Matrix4(),MV=new T.Matrix4(),frustum=new T.Frustum(),sph=new T.Sphere()
 return {resize(){scale=0},draw(moving){
 let res=Math.min(moving?.72:Math.min(devicePixelRatio,1.5),Math.sqrt((moving?295000:2020000)/(innerWidth*innerHeight)))
 if(scale!=res)resize(res)
 F=C.projectionMatrix.elements[5]*H/2;zbuf.fill(0)
 VP.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse);frustum.setFromProjectionMatrix(VP)
 if(mode==2)pix.fill(0xffe5e9e5)
 else for(let y=0;y<H;y++){let k=clamp(((H*.5-y)/F+Math.sin(C.rotation.x))*1.66,0,1)**.71;pix.fill(0xff000000|(249-141*k)|(244-79*k)<<8|(233-13*k)<<16,y*W,(y+1)*W)}
 for(let b of chunks){
 if(b.group==7&&mode!=0||mode==1&&b.fol&&b.rad>145&&(b.e.x-405)*(C.position.x-405)+(b.e.z-457)*(C.position.z-457)>0)continue
 if(mode==2&&(b.group==1||b.group==2||b.group==5))continue
 sph.center.copy(b.e);sph.radius=b.rad+(b.group==3||b.group==4||b.group==6?85:0)
 if(!frustum.intersectsSphere(sph))continue
 let M=C.matrixWorldInverse.elements
 if(b.group===3||b.group===4||b.group===6){
 if(b.group===3){let a=-openAmount*1.48;MV.makeRotationY(a);MV.setPosition(428-428*Math.cos(a)-810*Math.sin(a),0,810+428*Math.sin(a)-810*Math.cos(a))}
 else if(b.group===6){let a=sideAmount*1.5;MV.makeRotationY(a);MV.setPosition(769-769*Math.cos(a)-434*Math.sin(a),0,434+769*Math.sin(a)-434*Math.cos(a))}else MV.makeTranslation(-rearAmount*70,0,0)
 MV.premultiply(C.matrixWorldInverse);M=MV.elements}
 let data=b.data,idx=b.planes,near=false,inside=false
 for(let i=0,j=0;i<data.length;i+=10,j+=8){
 let x=data[i],y=data[i+1],z=data[i+2]
 tr[j]=M[0]*x+M[4]*y+M[8]*z+M[12]+data[i+8];tr[j+1]=M[1]*x+M[5]*y+M[9]*z+M[13]+data[i+9];tr[j+2]=-M[2]*x-M[6]*y-M[10]*z-M[14]
 for(let k=3;k<8;k++)tr[j+k]=data[i+k]
 if(tr[j+2]<1.35)near=true;else inside=true
 }
 if(!inside)continue
 if(!near){for(let i=0;i<data.length*.8;i+=8)project(tr,i,tr,i)
 for(let i=0;i<idx.length;i+=3)tri(idx[i]*8,idx[i+1]*8,idx[i+2]*8,b,tr)}
 else for(let i=0;i<idx.length;i+=3){
 let m=0,prev=idx[i+2]*8
 for(let ii=i;ii<i+3;ii++){
 let j=idx[ii]*8,d=tr[j+2],last=tr[prev+2]
 if((d>=1.35)!=(last>=1.35)){let t=(1.35-d)/(last-d);for(let k=0;k<8;k++)cl[m+k]=tr[j+k]+t*(tr[prev+k]-tr[j+k]);m+=8}
 if(d>=1.35){for(let k=0;k<8;k++)cl[m+k]=tr[j+k];m+=8}prev=j}
 for(let j=0;j<m;j+=8)project(cl,j,proj,j)
 for(let j=16;j<m;j+=8)tri(0,j-8,j,b,proj)
 }
 }
 ctx.putImageData(buf,0,0)
 }}
}
const icons={
bed:'M2 18V5M2 15h20v3M2 10h5v5m0-5V8h9q6 0 6 7M4 18v2m16-2v2',
bath:'M2 12h20M4 12V5a2 2 0 0 1 4 0v1M3 12q0 7 5 7h8q5 0 5-7M7 19v2m10-2v2',
car:'M2 17h20v-5l-3-2-2-5H7l-2 5-3 2zM5 10h14M5 13h2m10 0h2M4 17v3m16-3v3',
walk:'M14 4a1.6 1.6 0 1 0 .1 0M7 22l4-7 2-7-5 2-2 4M13 8l3 5h4M11 14l5 3 1 5',
orbit:'M6 15C0 13 0 9 7 7M17 7c8 2 8 8-3 9H9l3-3m-3 3 3 3M9 5h6v6H9z',
plan:'M3 3h18v18H3zM9 3v8H3m6 10v-6m0-4h5m3 0h4M14 15v6',
auto:'M7 4v16l13-8z',stop:'M8 5v14M16 5v14',
places:'M12 22s8-8.1 8-13a8 8 0 1 0-16 0c0 4.9 8 13 8 13zM15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
refs:'M3 4h18v16H3zM3 16l5-5 5 5 3-3 5 5M16 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
home:'M3 11l9-8 9 8M5 10v11h5v-7h4v7h5V10',full:'M3 9V3h6M15 3h6v6m0 6v6h-6m-6 0H3v-6'}
function icon(n){return '<svg viewBox="0 0 24 24"><path d="'+icons[n]+'"/></svg>'}
for(let b of document.querySelectorAll('[data-i]'))b.innerHTML=icon(b.dataset.i)+b.innerHTML
$('home').innerHTML=icon('home');$('full').innerHTML=icon('full')
let en=Number(new URLSearchParams(location.search).get("lang")=="en"),auto=false,spot=0,yaw=0,pitch=0,dist=1450,moveX=0,moveY=0,keys={},moving=false,stamp=0,ref=0,style=2,modal='',lastPlace=-1
const stops=[
 ['街景','Street view',401,1580,0,.038],
 ['门廊','Porch',405,1041,0,.01],
 ['玄关','Entry',404,751,0,-.11],
 ['厨房','Kitchen',477,167,2.72,-.18],
 ['客厅','Living',649,222,-.58,-.17],
 ['餐厅','Dining',357,245,.54,-.18],
 ['主卧','Main bedroom',218,839,-.94,-.165],
 ['主卫','Ensuite',305,686,-.56,-.28],
 ['衣帽间','Walk-in robe',267,841,1.3,-.16],
 ['卧室 2','Bedroom 2',181,634,-.64,-.16],
 ['卧室 3','Bedroom 3',176,317,-2.53,-.16],
 ['卧室 4','Bedroom 4',180,191,-.63,-.16],
 ['浴室','Bathroom',247,316,2.8,-.28],
 ['客厕','WC',242,189,1.57,-.51],
 ['洗衣房','Laundry',291,137,-.63,-.28],
 ['双车库','Garage',473,466,2.69,-.18],
 ['左侧院','Left path',-8,806,0,-.04],
 ['后院','Back garden',391,-239,PI,.006],
 ['右侧院','Right path',810,220,-3,-.1],
 ['车道','Driveway',727,1225,-.55,.025]
]
const path=[[402,1580,394,785,94],[218,1408,383,800,103],[22,1157,272,862,99],[-9,955,27,787,92],[-8,838,0,490,84],[-8,360,8,110,81],[-8,60,30,-181,87],[1,-71,194,-167,85],[110,-185,275,27,104],[399,-240,420,27,102],[701,-171,500,40,97],[791,-57,644,154,90],[809,147,777,397,81],[810,417,802,666,82],[810,764,787,1020,86],[812,976,568,1013,90],[722,1219,425,802,96],[405,1350,400,870,94],[405,1016,405,790,91],[405,883,405,596,87],[405,713,405,210,72]]
let tourPos=0;for(let i=0;i<path.length-1;i++){let a=path[i],b=path[i+1];a[5]=Math.hypot(b[0]-a[0],b[1]-a[1])}
function mid(l,r){return en?r:l}
function paintUI(){
 $('mouseView').textContent=mid('鼠标漫游','Mouse look')
 $('mouseView').hidden=!can.requestPointerLock||!!mode
 studioLabels()
 document.documentElement.lang=en?'en':'zh';$('lang').textContent=mid('EN','中')
 let names={walk:['自由行走','Walk'],orbit:['外观环视','Orbit'],plan:['俯视户型','Floor plan'],auto:auto?['停止绕行','Stop tour']:['自动绕房','Guided walk'],places:['空间跳转','Rooms'],refs:['原图对照','Brochure']}
 for(let n in names)$(n).innerHTML=icon(n=='auto'&&auto?'stop':n)+names[n][en]
 ;['walk','orbit','plan'].forEach((id,i)=>$(id).classList.toggle('on',mode==i))
 $('auto').classList.toggle('active',auto);$('routeName').hidden=!auto
 $('help').textContent=auto?mid('拖动画面即可接管行走','Drag to take control'):mode?mid('拖动旋转 · 滚轮或双指缩放','Drag to orbit · Pinch or scroll to zoom'):mid('拖动环视 · 摇杆或 WASD 行走','Drag to look · Move with joystick or WASD')
 $('note').textContent=mid('户型依据 MAC Living 图册 · 立面、庭院及软装为示意，以合同图纸为准','Based on MAC Living floor plan · Illustrative finishes and landscaping only')
 $('where').textContent=mid('选择空间','Explore rooms')
 $('stick').hidden=$('compass').hidden=mode!=0
 if(!auto&&!mode){
 $('help').textContent=document.pointerLockElement===can?mid('WASD 移动 · Shift 快走 · Esc 释放鼠标','WASD move · Shift speed · Esc release'):
 matchMedia('(pointer:coarse)').matches?mid('左侧摇杆行走 · 拖动画面转头','Joystick to walk · Drag to look'):
 mid('按住 W 走进大门 · A S D 移动 · 拖动转头','Hold W to enter · A S D move · Drag to look')
 }
 lastPlace=-1;dirty=true
}
let snapToStreet=true,baseFov=62
function fov(){
 let a=C.aspect
 C.fov=mode?41:snapToStreet?clamp(2*Math.atan(.755/a)*180/PI,38,111):clamp(baseFov+(1.35-a)*18,43,98)
 C.updateProjectionMatrix()}
function resize(){C.aspect=innerWidth/innerHeight;fov();device?.resize();dirty=true}
function go(m,i=0){
 auto=false;mode=m;spot=i;snapToStreet=m==0&&i==0;keys={};moveX=moveY=0
 if(!m){let [,,x,z,angle,tilt]=stops[i];C.position.set(x,eye(x,z),z);yaw=angle;pitch=tilt;baseFov=i==0?54:i==1?64:72}
 else{yaw=m==1?.22:-.21;pitch=m==1?.34:1.21;dist=(m==1?1650:1910)*Math.max(1,.97/C.aspect)}
 openAmount=rearAmount=0;fov();paintUI()
}
function eye(x,z){return z>1318?87:z>870||x<20||x>790||z<22?90:96}
function runTour(dt){
 let i=Math.floor(tourPos),a=path[i],b=path[i+1];if(!b){go(0,2);return}
 let f=tourPos-i,p=C.position,k=Math.min(1,tourPos*1.2)
 let c=path[Math.max(i-1,0)],d=path[Math.min(i+2,path.length-1)]
 function val(j){
 if(j<2)return a[j]*(1-f)+b[j]*f
 let u=(b[j]-c[j])*.36,v=(d[j]-a[j])*.36
 return a[j]+u*f+((b[j]-a[j])*3-2*u-v)*f*f+((a[j]-b[j])*2+u+v)*f*f*f}
 let x=val(0),z=val(1)
 p.set(x,eye(x,z)+.54*Math.sin(tourPos*11),z)
 let aim=Math.atan2(val(2)-x,z-val(3)),s=1-Math.exp(-dt*4)
 yaw+=Math.atan2(Math.sin(aim-yaw),Math.cos(aim-yaw))*s
 pitch+=(Math.atan2(val(4)-p.y,Math.hypot(val(2)-x,z-val(3)))-pitch)*s
 C.fov=clamp(2*Math.atan(.755/C.aspect)*180/PI,38,111)*(1-k)+clamp(63+(1.25-C.aspect)*19,56,93)*k;C.updateProjectionMatrix()
 $('routeName').textContent=[0,0,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,1,1,2][i]!=null?stops[[0,0,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,1,1,2][i]][en]:''
 tourPos+=pace*dt*Math.min(.53,(i>=17?79:118)/a[5]);dirty=true
}
function take(){if(auto){auto=false;paintUI();snapToStreet=false}}
$('auto').onclick=()=>{if(auto){take();return}go(0);auto=true;tourPos=0;$('routeName').textContent=stops[0][en];paintUI()}
$('home').onclick=()=>go(0);$('walk').onclick=()=>go(0,mode?1:0);$('orbit').onclick=()=>go(1);$('plan').onclick=()=>go(2)
$('lang').onclick=()=>{en=1-en;paintUI()}
$('full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>{})}
function clearPopup(){if(modal)$(modal).hidden=true;modal='';dirty=true}
function showPopup(id){clearPopup();modal=id;$(id).hidden=false;keys={};moveX=moveY=0}
for(let el of document.querySelectorAll('.overlay'))el.onclick=e=>{if(e.target==el||e.target.closest('.close'))clearPopup()}
$('places').onclick=$('compass').onclick=()=>{
 $('list').innerHTML='';$('planWrap').querySelectorAll('button').forEach(b=>b.remove());$('floor').src=files.plan
 stops.forEach((s,i)=>{
 let b=document.createElement('button'),num=String(i+1).padStart(2,'0');b.innerHTML='<small>'+num+'</small>'+s[en];b.className=lastPlace==i?'sel':'';b.onclick=()=>{clearPopup();go(0,i)};$('list').append(b)
 if(i>=2&&i<=15){let a=document.createElement('button');a.textContent=num;a.style.left=s[2]/820*100+'%';a.style.top=s[3]/940*100+'%';a.onclick=b.onclick;a.title=s[en];$('planWrap').append(a)}
 });showPopup('menu')}
function gallery(){
 let tabs=mid(['正立面','厨房','卧室','卫浴','厨房侧面','平面图'],['Front','Kitchen','Bedroom','Bathroom','Kitchen side','Plan'])
 $('label').textContent='MAC Living   /   '+tabs[ref]
 $('caption').textContent=mid('建筑商宣传册原图 · 效果图仅示意风格，切换配色只改变对照图片','Original brochure imagery · Scheme selection changes the reference image only')
 $('tabs').innerHTML='';$('series').innerHTML=''
 tabs.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.className=i==ref?'on':'';b.onclick=()=>{ref=i;gallery()};$('tabs').append(b)})
 if(ref>0&&ref<5)['Dark','Light','Warm'].forEach((s,i)=>{let b=document.createElement('button');b.textContent=s+' Series';b.className=i==style?'on':'';b.onclick=()=>{style=i;gallery()};$('series').append(b)})
 $('photo').src=files[ref==0?'000':ref==5?'plan':String(2+style*4+ref).padStart(3,'0')]}
$('refs').onclick=()=>{ref=mode==2?5:mode==1?0:[0,0,5,1,4,1,2,3,2,2,2,2,3,3,4,5,0,0,0,0][lastPlace]??0;gallery();showPopup('photos')}
let map=$('map').getContext('2d')
function mini(){
 let p=C.position,g=map;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,330,441)
 g.translate(165,218);g.scale(.217,.217);g.translate(-400,-634)
 g.fillStyle='#d5e0c8';g.fillRect(-38,-333,879,1651);g.fillStyle='#ddd6c8';g.fillRect(455,810,334,508)
 g.fillStyle='#fffcf2';g.fillRect(23,27,676,784);g.fillRect(23,800,335,72);g.fillRect(432,434,354,375)
 for(let [a,b,c,d] of walls){g.fillStyle=c-a<10||d-b<10?'#2e4038':'#d3cbbd';g.fillRect(a,b,c-a+3,d-b+3)}
 g.translate(p.x,p.z);g.rotate(yaw);g.beginPath();g.moveTo(-75,-118);g.lineTo(75,-118);g.lineTo(0,0);g.fillStyle='#c4683470';g.fill()
 g.beginPath();g.arc(0,0,39,0,tau);g.fillStyle='#b55229';g.fill();g.lineWidth=10;g.strokeStyle='white';g.stroke()
 let near=Infinity,r=0
 stops.forEach((s,i)=>{let d=Math.hypot(p.x-s[2],p.z-s[3]);if(d<near){r=i;near=d}})
 if(p.x<18&&p.z>0&&p.z<900)r=16
 if(p.x>790&&p.z>0&&p.z<900)r=18
 if(p.z<18)r=17;if(p.z>1140)r=p.x>508&&p.x<790&&p.z<1315?19:0
 if(p.x>25&&p.x<210&&p.z>28&&p.z<218)r=11
 if(p.x>25&&p.x<210&&p.z>291&&p.z<481)r=10
 if(p.x>25&&p.x<210&&p.z>481&&p.z<668)r=9
 if(p.x>25&&p.x<352&&p.z>710&&p.z<870)r=p.x>240&&p.z>778?8:6
 if(p.x>213&&p.x<368&&p.z>550&&p.z<710)r=7
 if(p.x>213&&p.x<370&&p.z>291&&p.z<482)r=12
 if(p.x>211&&p.x<326&&p.z>28&&p.z<219)r=p.z>162?13:14
 if(p.x>331&&p.x<700&&p.z>27&&p.z<435)r=p.z>221?3:p.x<459?5:4
 if(Math.hypot(p.x-stops[spot][2],p.z-stops[spot][3])<22)r=spot
 if(p.x>439&&p.x<786&&p.z>436&&p.z<809)r=15
 if(p.x>370&&p.x<435&&p.z>496&&p.z<811)r=2
 if(lastPlace!=r){
 if(!auto&&!mode&&!document.pointerLockElement&&!matchMedia('(pointer:coarse)').matches){
 $('help').textContent=r===0||r===1?mid('按住 W 走进大门 · A S D 移动 · 拖动转头','Hold W to enter · A S D move · Drag to look'):mid('WASD 行走 · ← → 转头 · Shift 快走','WASD move · ← → turn · Shift speed')
 }
 $('locationName').textContent=stops[r][en];lastPlace=r}
}
function zoom(k){take();if(mode)dist=clamp(dist*k,mode==1?800:675,4600);else{snapToStreet=false;C.fov=clamp(C.fov*k,34,113);C.updateProjectionMatrix()}dirty=true}
let pt={}
can.onwheel=e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))}
can.onpointerdown=e=>{take();can.setPointerCapture(e.pointerId);pt[e.pointerId]=e}
can.onpointerup=can.onpointercancel=e=>delete pt[e.pointerId]
can.onpointermove=e=>{let p=pt[e.pointerId];if(!p)return;let q=Object.values(pt).find(t=>t!=p);if(q){let len=t=>Math.hypot(q.clientX-t.clientX,q.clientY-t.clientY);zoom((len(p)+1)/(len(e)+1))}
else{yaw-=(e.clientX-p.clientX)*.0058;pitch=clamp(pitch+(e.clientY-p.clientY)*.0046,mode?.025:-1.52,1.548);dirty=true}pt[e.pointerId]=e}
let joy=$('stick'),idJoy=-1
function joystick(e){if(e.pointerId!=idJoy)return;let r=joy.getBoundingClientRect(),d=r.width*.31,x=(e.clientX-r.left-r.width/2)/d,z=(e.clientY-r.top-r.height/2)/d,m=Math.max(1,Math.hypot(x,z));moveX=x/m;moveY=-z/m;$('knob').style.transform='translate('+moveX*38+'px,'+-moveY*38+'px)'}
joy.onpointerdown=e=>{take();joy.setPointerCapture(e.pointerId);idJoy=e.pointerId;joystick(e)}
joy.onpointermove=joystick
function release(){idJoy=-1;moveX=moveY=0;$('knob').style.transform=''}
joy.onlostpointercapture=joy.onpointerup=joy.onpointercancel=release
$('mouseView').onclick=async()=>{
 take()
 try{await can.requestPointerLock()}catch{$('help').textContent=mid('请按住鼠标拖动转头','Click and drag to look')}
}
document.onpointerlockchange=()=>{
 document.body.classList.toggle('locked',document.pointerLockElement===can)
 keys={};pt={};paintUI()
}
document.addEventListener('mousemove',e=>{
 if(document.pointerLockElement!==can||mode||modal)return
 yaw+=e.movementX*.0024
 pitch=clamp(pitch-e.movementY*.0024,-1.48,1.48)
 dirty=true
})
window.onkeydown=e=>{
 if(e.ctrlKey||e.altKey||e.metaKey)return
 if(e.code.startsWith('Shift'))keys[e.code]=1
 if(e.key=='Escape'){clearPopup();take();return}
 if(modal)return
 if(['PageUp','PageDown','KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyE'].includes(e.code)){
 e.preventDefault();if(mode)go(0,spot);take();keys[e.code]=1}
}
window.onkeyup=e=>keys[e.code]=0;window.onblur=()=>{keys={};pt={};release()}
function ok(x,z){
 if(x<-22||x>828||z<-311||z>1670)return false
 return !walls.some(([a,b,c,d])=>x>a-8&&x<c+8&&z>b-8&&z<d+8)}
function tick(t){
 requestAnimationFrame(tick);let dt=Math.min(.16,(t-lastTime)*.001);lastTime=t
 if(modal||!device)return
 let p=C.position,held=!!(Object.values(keys).some(Boolean)||moveX||moveY||auto||Object.keys(pt).length)
 if(auto&&!paused)runTour(dt)
 if(!mode){
 let f=!!(keys.KeyW||keys.ArrowUp)-!!(keys.KeyS||keys.ArrowDown)+moveY,r=!!keys.KeyD-!!keys.KeyA+moveX
 pitch=clamp(pitch+dt*((keys.PageUp?1:0)-(keys.PageDown?1:0)),-1.5,1.5);if(keys.PageUp||keys.PageDown)dirty=true
 let turn=!!(keys.ArrowRight||keys.KeyE)-!!(keys.ArrowLeft||keys.KeyQ)
 if(turn){yaw+=dt*turn*1.7;dirty=true}
 if(f||r){
 let speed=dt*((keys.ShiftLeft||keys.ShiftRight)?162:102)/Math.max(1,Math.hypot(f,r)),s=Math.sin(yaw),c=Math.cos(yaw)
 // Sweep in short increments so a slow frame cannot skip a wall.
 const steps=Math.ceil(speed/3)||1
 for(let j=0;j<steps;j++){
 const x=p.x+speed*(s*f+c*r)/steps,z=p.z+speed*(s*r-c*f)/steps
 if(ok(x,p.z))p.x=x
 if(ok(p.x,z))p.z=z
 }
 p.y+=(eye(p.x,p.z)-p.y)*Math.min(1,dt*7);dirty=true
 if(snapToStreet){C.fov=clamp(2*Math.atan(.755/C.aspect)*180/PI,38,111)*clamp((p.z-1130)/450,0,1)+clamp(69+(1.2-C.aspect)*22,56,90)*clamp((1580-p.z)/450,0,1);C.updateProjectionMatrix();if(p.z<1130)snapToStreet=false}
 }
 C.rotation.set(pitch,-yaw,0,'YXZ')
 }else{
 let l=dist*Math.cos(pitch);p.set(405+Math.sin(yaw)*l,63+dist*Math.sin(pitch),457+Math.cos(yaw)*l);C.lookAt(405,65,457)}
 let gate=!mode&&Math.hypot(p.x-748,p.z-434)<76?1:0;if(sideAmount!=gate){sideAmount+=clamp(gate-sideAmount,-dt*2.5,dt*2.5);dirty=true;held=true}
 let a=!mode&&Math.hypot(p.x-405,p.z-810)<91?1:0,b=!mode&&Math.hypot(p.x-465,p.z-27)<109?1:0
 if(openAmount!=a||rearAmount!=b){openAmount+=clamp(a-openAmount,-dt*2.5,dt*2.5);rearAmount+=clamp(b-rearAmount,-dt*2.5,dt*2.5);dirty=true;held=true}
 if(dirty){stamp=t;moving=held}
 else if(moving&&t-stamp>150){moving=false;dirty=true}
 if(dirty){C.updateMatrixWorld();device.draw(moving);if(!mode)mini();dirty=false}
}

const twilight={value:0}, highlights=[4,3,2,0]
let pace=1, cursor=0
function studioLabels(){
 const night=twilight.value
 $('lightMode').textContent=night?mid('☀ 日光','☀ Day'):mid('☾ 黄昏','☾ Dusk')
 $('quick').textContent=auto?mid('速度 ','Speed ')+pace+'×':mid('直达 ','Go to ')+stops[highlights[cursor]][en]
 $('nextRoom').textContent=auto?'Ⅱ':'→'
 $('nextRoom').ariaLabel=auto?mid('暂停','Pause'):mid('切换目的地','Next destination')
 if(!auto) paused=false
 syncPause()
}
let paused=false
function syncPause(){
 if(auto) $('nextRoom').textContent=paused?'▶':'Ⅱ'
 if(paused) $('nextRoom').ariaLabel=mid('继续','Resume')
}
$('lightMode').onclick=()=>{
 twilight.value=1-twilight.value
 document.body.classList.toggle('dusk',!!twilight.value)
 dirty=true;studioLabels()
}
$('quick').onclick=()=>{
 if(auto){pace=pace===1?1.5:pace===1.5?.5:1;studioLabels();return}
 const dest=highlights[cursor];cursor=(cursor+1)%highlights.length;go(0,dest)
}
$('nextRoom').onclick=()=>{
 if(auto){paused=!paused;syncPause();return}
 cursor=(cursor+1)%highlights.length;studioLabels()
}
async function boot(){
 await textures();batches()
 let gl=can.getContext('webgl2',{antialias:true,alpha:false})
 device=gl?makeGL(gl):software()
 resize();go(0);window.onresize=resize;tick(performance.now());$('load').hidden=true
}
boot().catch(err=>{$('load').querySelector('span').textContent=err.message;console.error(err)})
