/* eslint-disable */
/**
 * Covered paddy field simulation (ported from covered-paddy-field-v2).
 * - three r128 (CDN) -> three 0.187 (npm), cannon.js 0.6.2 (CDN) -> cannon-es 0.20 (npm): no third-party scripts at runtime.
 * - Mounts inside a React-owned container instead of document.body, pauses when off-screen / tab hidden, disposes the GPU on unmount.
 * - Legacy colour + light behaviour is kept for this scene only (ColorManagement is restored on dispose so other 3D views are unaffected).
 * - All sensor numbers are SIMULATED from the 3D model. Nothing here reads or sends user data.
 */
import * as THREE from 'three'
import * as CANNON from 'cannon-es'

export function createPaddyField(root, opts = {}) {
const host=root.querySelector('[data-host]');
const LOW=opts.quality==='low';
/* embed: the canvas sits inside a normal page, so it must not capture the mouse wheel (page scroll keeps working) */
const EMB=!!opts.embed;
const prevCM=THREE.ColorManagement.enabled;THREE.ColorManagement.enabled=false;

const R=THREE,$=i=>root.querySelector('#'+i),cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=Math.random;
const W=45,L=45,PX=25,PZ=25,H=13.25,RH=20,TX=-35,TZ=-29,SL=(RH-H)/PX;
const U={t:{value:0},w:{value:1}};
const ren=new R.WebGLRenderer({antialias:!LOW,powerPreference:'high-performance',alpha:true});ren.setClearColor(0x000000,0);ren.outputColorSpace=R.LinearSRGBColorSpace;ren.setPixelRatio(Math.min(window.devicePixelRatio||1,LOW?1.25:2));ren.shadowMap.enabled=true;ren.shadowMap.type=R.PCFShadowMap;
const cv=ren.domElement;host.appendChild(cv);
const real=new R.Scene(),cam=new R.PerspectiveCamera(50,1,.5,1600);let scene=real;const farm=new R.Group();farm.scale.setScalar(1.2);real.add(farm);
/* MVP 2: no fog, no sky colour, no big terrain: the model floats on whatever page it is placed on */
const rs=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};const ro=new ResizeObserver(rs);ro.observe(host);rs();
/* sky + light */
const skyU={top:{value:new R.Color()},bot:{value:new R.Color()}};
const hemi=new R.HemisphereLight(0xdfefff,0x5a6b3a,.7),sun=new R.DirectionalLight(0xfff2d6,1.1);
sun.castShadow=true;sun.shadow.mapSize.set(LOW?1024:2048,LOW?1024:2048);const S=sun.shadow.camera;S.left=S.bottom=-52;S.right=S.top=52;S.far=400;sun.shadow.bias=-.0005;
scene.add(hemi,sun,sun.target);
/* helpers */
const M=(c,o={})=>new R.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o));
/* Scene base and atmospheric clouds. Kept as real 3D objects so they scale and orbit with the model. */
const baseM=M(0x6f9f43,{roughness:.92}),baseEdgeM=M(0x8f6f45,{roughness:.95}),baseShadowM=M(0x314b2a,{roughness:1});
const baseShadow=new R.Mesh(new R.CircleGeometry(63,64),baseShadowM);baseShadow.rotation.x=-Math.PI/2;baseShadow.position.y=-2.15;baseShadow.scale.set(1.12,.72,1);baseShadow.receiveShadow=true;real.add(baseShadow);
const base=new R.Mesh(new R.CylinderGeometry(58,62,3.2,64),baseM);base.position.y=-1.45;base.receiveShadow=true;base.castShadow=true;real.add(base);
const baseEdge=new R.Mesh(new R.TorusGeometry(58,1.15,10,64),baseEdgeM);baseEdge.rotation.x=Math.PI/2;baseEdge.position.y=-2.8;baseEdge.scale.y=.72;baseEdge.receiveShadow=true;real.add(baseEdge);
const cloudM=new R.MeshStandardMaterial({color:0xffffff,roughness:.82,transparent:true,opacity:.92,depthWrite:false});
const clouds=new R.Group();
const cloudSpecs=[[[-58,36,-38],[1.6,1,1.3]],[[58,44,-50],[1.9,1.15,1.2]],[[-72,30,18],[1.35,.9,1.1]],[[38,32,42],[1.55,.95,1.25]],[[0,48,-68],[2,.95,1.35]]];
cloudSpecs.forEach(([position,scale])=>{const cloud=new R.Group();cloud.position.set(position[0],position[1],position[2]);cloud.scale.set(...scale);
[[0,0,0,7],[7,1,1,5],[-7,1,-1,5],[14,-1,2,4],[-14,-1,1,4],[1,5,0,5]].forEach(([x,y,z,r])=>{const puff=new R.Mesh(new R.SphereGeometry(r,14,10),cloudM);puff.position.set(x,y,z);puff.castShadow=false;puff.receiveShadow=false;cloud.add(puff)});
clouds.add(cloud)});real.add(clouds);
const add=(g,m,x,y,z,p=scene)=>{const o=new R.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
const bx=(w,h,d,m,x,y,z,p)=>add(new R.BoxGeometry(w,h,d),m,x,y,z,p);
const steel=M(0x8a929c,{metalness:.85,roughness:.38}),dark=M(0x30353b,{metalness:.7,roughness:.5}),orange=M(0xd9822b,{roughness:.5,metalness:.3});
function beam(a,b,t=.2,m=steel){const A=new R.Vector3(...a),B=new R.Vector3(...b),o=new R.Mesh(new R.BoxGeometry(t,t,A.distanceTo(B)),m);o.position.copy(A).add(B).multiplyScalar(.5);o.lookAt(B);o.castShadow=true;scene.add(o)}
function pipe(a,b,r,m=orange){const A=new R.Vector3(...a),B=new R.Vector3(...b),d=B.clone().sub(A),o=new R.Mesh(new R.CylinderGeometry(r,r,d.length(),10),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new R.Vector3(0,1,0),d.normalize());scene.add(o)}
const sway=(m,a)=>{m.onBeforeCompile=s=>{s.uniforms.uT=U.t;s.uniforms.uW=U.w;s.vertexShader='uniform float uT,uW;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;vec4 ip=instanceMatrix*vec4(0.,0.,0.,1.);float ph=uT*1.6+ip.x*.35+ip.z*.22;transformed.x+=sin(ph)*position.y*position.y*'+a+'*uW;transformed.z+=cos(ph*.8)*position.y*position.y*'+(a*.5)+'*uW;')}};
function geo(build){const pos=[],col=[],idx=[];let n=0;
build((a,S,f,c1,c2)=>{const ca=Math.cos(a),sa=Math.sin(a);for(let i=0;i<=S;i++){const t=i/S,q=f(t),c=c1.clone().lerp(c2,t);pos.push(ca*q[0]-sa*q[2],q[1],sa*q[0]+ca*q[2],ca*q[0]+sa*q[2],q[1],sa*q[0]-ca*q[2]);col.push(c.r,c.g,c.b,c.r,c.g,c.b);if(i<S)idx.push(n,n+1,n+2,n+1,n+3,n+2);n+=2}});
const g=new R.BufferGeometry();g.setAttribute('position',new R.Float32BufferAttribute(pos,3));g.setAttribute('color',new R.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g}
const D=new R.Object3D();
function inst(g,m,pts,fn){const im=new R.InstancedMesh(g,m,pts.length);pts.forEach((p,i)=>{fn(D,p);D.updateMatrix();im.setMatrixAt(i,D.matrix)});im.frustumCulled=false;scene.add(im);return im}
/* plain light + dark green grass */
const gc=document.createElement('canvas');gc.width=gc.height=64;{const x=gc.getContext('2d');x.fillStyle='#8cc968';x.fillRect(0,0,64,32);x.fillStyle='#4f9a3c';x.fillRect(0,32,64,32)}
const gt=new R.CanvasTexture(gc);gt.wrapS=gt.wrapT=R.RepeatWrapping;gt.repeat.set(1,42);
const tMat=new R.MeshLambertMaterial({map:gt});/* big 700x700 grass terrain removed in MVP 2 */
scene=farm;
const mudM=M(0x4a3524,{roughness:1}),pathM=M(0x9a7b52,{roughness:1}),watM=M(0x5f7f86,{roughness:.1,metalness:.2,transparent:true,opacity:.6});
const flat=(w,d,m,x,y)=>{const o=new R.Mesh(new R.PlaneGeometry(w,d),m);o.rotation.x=-Math.PI/2;o.position.set(x,y,0);o.receiveShadow=true;scene.add(o);return o};
const Q=20,PW=2.5;flat(W,L,mudM,0,.01);flat(2*PW,84,pathM,0,.02);flat(W+2,2*PW,pathM,0,.025);
for(const sx of[-1,1])for(const sz of[-1,1]){const w=flat(Q-.4,Q-.4,watM,sx*(PW+Q/2),.2);w.position.z=sz*(PW+Q/2)}
const bundM=M(0x6b4f33,{roughness:1});
for(const s of[-1,1]){bx(.7,.5,L+1.4,bundM,s*(W/2+.3),.2,0);for(const e of[-1,1])bx(W/2-3,.5,.7,bundM,s*(3+(W/2-3)/2),.2,e*(L/2+.3));for(const e of[-1,1]){bx(.5,.4,Q,bundM,s*PW,.2,e*(PW+Q/2));bx(Q,.4,.5,bundM,s*(PW+Q/2),.2,e*PW)}}
/* rice */
const g1=new R.Color(0x2a6b1c),g2=new R.Color(0x9ccc3a),gold=new R.Color(0xc9d65a);
const riceG=geo(strip=>{for(let b=0;b<5;b++){const a=b/5*6.28+rnd()*.5,len=.9+rnd()*.35,ln=.12+rnd()*.3;strip(a,4,t=>[ln*t*t*len*1.3,t*len,.035*(1-t*.85)],g1,g2)}
for(let p=0;p<2;p++)strip(p*3.4+.7,4,t=>[.34*t,.95+.2*t-.6*t*t,.04*(1-t*.6)],g2,gold)});
const riceM=new R.MeshLambertMaterial({vertexColors:true,side:R.DoubleSide});sway(riceM,.12);
const rp=[];for(const sx of[-1,1])for(const sz of[-1,1])for(let x=PW+.5;x<PW+Q-.4;x+=.5)for(let z=PW+.5;z<PW+Q-.4;z+=.5)rp.push([sx*x+(rnd()-.5)*.1,sz*z+(rnd()-.5)*.1]);
inst(riceG,riceM,rp,(o,p)=>{o.position.set(p[0],0,p[1]);o.rotation.set(0,rnd()*6.28,0);const s=.85+rnd()*.3;o.scale.set(s,s*(.9+rnd()*.25),s)});
scene=farm;
const bt=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.fillStyle='#b9b0a0';x.fillRect(0,0,128,128);for(let r=0;r<8;r++)for(let k=0;k<5;k++){x.fillStyle='hsl('+(12+rnd()*8)+','+(45+rnd()*10)+'%,'+(34+rnd()*10)+'%)';x.fillRect(k*32+(r%2?-16:0)+1,r*16+1,30,14)}const t=new R.CanvasTexture(c);t.wrapS=t.wrapT=R.RepeatWrapping;t.repeat.set(1,8);return t})();
const brickM=M(0xffffff,{map:bt,roughness:.9}),conc=M(0xa8a49a,{roughness:.9});
for(const sx of[-1,1])for(const sz of[-1,1]){const x=sx*PX,z=sz*PZ;const tp_=H-.25;bx(1.4,tp_+.6,1.4,brickM,x,(tp_-.6)/2,z);bx(1.9,.5,1.9,conc,x,.2,z);bx(1.6,.15,1.6,steel,x,tp_+.07,z);
for(const dx of[-.55,.55])for(const dz of[-.55,.55])bx(.1,.1,.1,dark,x+dx,tp_+.2,z+dz);
beam([x,H-2.3,z],[x,H,z-sz*2.3],.16);beam([x,H-2.3,z],[x-sx*2.3,H,z],.16)}
for(const sx of[-1,1]){beam([sx*PX,H,-PZ],[sx*PX,H,PZ],.35);beam([sx*PX,H,-PZ],[sx*PX,H,PZ],.35)}
beam([0,RH,-PZ],[0,RH,PZ],.3);
for(let z=-PZ;z<=PZ+.1;z+=PZ/3){beam([-PX,H,z],[PX,H,z],.2);beam([0,H,z],[0,RH,z],.16);
for(const sx of[-1,1]){beam([0,RH,z],[sx*PX,H,z],.2);beam([0,H,z],[sx*PX/2,(RH+H)/2,z],.12)}}
for(const x of[PX/3,2*PX/3])for(const sx of[-1,1])beam([sx*x,RH-x*SL+.05,-PZ],[sx*x,RH-x*SL+.05,PZ],.12);
for(const e of[-1,1])beam([-PX,H,e*PZ],[PX,H,e*PZ],.3);
/* rain covers: rolled at ridge/eave, unfold downward, steel rod weight at the end */
const pc=document.createElement('canvas');pc.width=pc.height=64;{const x=pc.getContext('2d');x.fillStyle='#eef8fb';x.fillRect(0,0,64,64);x.fillStyle='#8fb0bf';x.fillRect(0,0,64,2);x.fillRect(0,0,2,64)}
const pt=new R.CanvasTexture(pc);pt.wrapS=pt.wrapT=R.RepeatWrapping;pt.repeat.set(10,10);
const polyM=new R.MeshStandardMaterial({map:pt,color:0xffffff,transparent:true,opacity:.62,roughness:.25,side:R.DoubleSide,depthWrite:false}),shM=polyM.clone();shM.color.set(0xe4f4e0);
function curtain(p0,p1,wd,mat,N=40,par=farm,nr=0){const dx=p1[0]-p0[0],dy=p1[1]-p0[1],len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,nx=-uy,ny=ux;
const g=new R.PlaneGeometry(wd,1,1,N),P=g.attributes.position,m=new R.Mesh(g,mat);m.frustumCulled=false;m.castShadow=true;par.add(m);const rk=Math.floor(N/(nr+1)),rr=[];for(let q=0;q<nr;q++){const r=new R.Mesh(new R.CylinderGeometry(.11,.11,wd+.2,8),rodM);r.rotation.x=Math.PI/2;r.castShadow=true;par.add(r);rr.push(r)}
const rod=new R.Mesh(new R.CylinderGeometry(.14,.14,wd+.3,10),dark);rod.rotation.x=Math.PI/2;rod.castShadow=true;par.add(rod);
for(const e of[-1,1]){const w=new R.Mesh(new R.CylinderGeometry(.26,.26,.5,12),steel);w.position.y=e*(wd/2+.1);rod.add(w)}
const ro=new R.Mesh(new R.CylinderGeometry(.28,.28,wd+.4,12),steel);ro.rotation.x=Math.PI/2;ro.position.set(p0[0],p0[1],0);par.add(ro);
return{rods:rr,update(t){t=Math.max(t,.015);const sl=t*len/N,am=(1-t)*.5+.02;
for(let i=0;i<=N;i++){const s=i*sl,pl=i?(i&1?1:-1)*am:0,x=p0[0]+ux*s+nx*pl,y=p0[1]+uy*s+ny*pl;P.setXYZ(i*2,x,y,-wd/2);P.setXYZ(i*2+1,x,y,wd/2);if(i&&i<N&&i%rk==0)rr[i/rk-1].position.set(x,y,0)}
P.needsUpdate=true;g.computeVertexNormals();rod.position.set(p0[0]+ux*t*len,p0[1]+uy*t*len,0)}}}
const rodM=M(0x30353b,{metalness:.7,roughness:.5}),roofs=[],shields=[];
for(const sx of[-1,1]){const ex=PX+1.8;roofs.push(curtain([sx*.35,RH+.25],[sx*ex,RH-ex*SL+.25],2*PZ+3.6,polyM,40,farm,4));shields.push(curtain([sx*(PX+1.8),H-.6],[sx*(PX+1.8),.35],2*PZ+3.6,shM))}
const ease=x=>x*x*(3-2*x);let cov=0,covG=0,stl=0,stG=0,cyc=false;
/* inner corrugated steel storm shields (sides + ends) and front/back poly shields */
const cvs=document.createElement('canvas');cvs.width=4;cvs.height=16;{const x=cvs.getContext('2d');for(let i=0;i<16;i++){x.fillStyle=i%4<2?'#aab2ba':'#7c848c';x.fillRect(0,i,4,1)}}
const ct=new R.CanvasTexture(cvs);ct.wrapS=ct.wrapT=R.RepeatWrapping;ct.repeat.set(1,40);
const stM=new R.MeshStandardMaterial({map:ct,metalness:.7,roughness:.45,side:R.DoubleSide}),steels=[],ends=[],gab=[];
const NB=6,BW=2*PZ/NB,NE=5,BX=2*PX/NE,SX=PX-1.2,EZ=PZ-1.2;
for(let k=0;k<=NB;k++)for(const sx of[-1,1])bx(.3,H-.2,.3,steel,sx*SX,(H-.2)/2,-PZ+k*BW);
for(let k=0;k<=NE;k++)for(const e of[-1,1])bx(.3,H-.2,.3,steel,-PX+k*BX,(H-.2)/2,e*EZ);
for(const y of[.3,H-.3])for(const sx of[-1,1])beam([sx*SX,y,-PZ],[sx*SX,y,PZ],.22);
for(const e of[-1,1]){beam([-PX,H-.3,e*EZ],[PX,H-.3,e*EZ],.22);for(const s of[-1,1])beam([s*3.4,.3,e*EZ],[s*PX,.3,e*EZ],.22)}
for(const sx of[-1,1])for(let k=0;k<NB;k++){const g=new R.Group();g.position.set(0,0,-PZ+(k+.5)*BW);farm.add(g);steels.push(curtain([sx*SX,H-.3],[sx*SX,.35],BW-.5,stM,24,g,3))}
for(const e of[-1,1]){const g0=new R.Group();g0.position.set(0,0,e*(PZ+.7));g0.rotation.y=Math.PI/2;farm.add(g0);const c0=curtain([0,H-.1],[0,.35],2*PX+3.6,shM,40,g0);c0.update(0);ends.push({c:c0,k:0,e,v:0});
for(let k=0;k<NE;k++){const g=new R.Group();g.position.set(-PX+(k+.5)*BX,0,e*EZ);g.rotation.y=Math.PI/2;farm.add(g);const c=curtain([0,H-.3],[0,.35],BX-.5,stM,24,g,3);c.update(0);ends.push({c,k:1,e,v:0})}}
const gables=[];
function gable(z){const N=8,y0=H,om=M(0xe07b1f,{metalness:.5,roughness:.5}),g=new R.PlaneGeometry(1,1,1,N),P=g.attributes.position,m=new R.Mesh(g,shM);m.frustumCulled=false;m.castShadow=true;farm.add(m);
const rods=[];for(let i=0;i<=N;i++){const r=new R.Mesh(new R.CylinderGeometry(.07,.07,1,6),i==N?om:dark);r.rotation.z=Math.PI/2;farm.add(r);rods.push(r)}
pipe([0,y0,z],[0,RH,z],.09,steel);beam([-PX,y0,z],[0,RH,z],.14);beam([PX,y0,z],[0,RH,z],.14);bx(1.1,.7,.9,om,0,y0-.6,z);
const car=bx(.6,.8,.6,om,0,y0,z);let last=-1;
const up=e=>{if(Math.abs(e-last)<1e-4)return;last=e;const yl=y0+Math.max(e,.02)*(RH-y0),am=(1-e)*.5+.03;
for(let i=0;i<=N;i++){const y=y0+i/N*(yl-y0),w=2*PX*(RH-y)/(RH-y0),zz=z+(i&&i<N?(i&1?1:-1)*am:0);P.setXYZ(i*2,-w/2,y,zz);P.setXYZ(i*2+1,w/2,y,zz);rods[i].position.set(0,y,zz);rods[i].scale.y=Math.max(w,.01)}
car.position.y=yl;P.needsUpdate=true;g.computeVertexNormals()};up(0);return{update:up}}
for(const e of[-1,1])gables.push(gable(e*(PZ+.5)));
const applySt=()=>steels.forEach(c=>c.update(ease(stl)));applySt();
const anem=new R.Group();anem.position.set(0,RH+.9,0);farm.add(anem);pipe([0,RH,0],[0,RH+.9,0],.06,steel);add(new R.TorusGeometry(.9,.03,6,16),steel,0,0,0,anem).rotation.x=Math.PI/2;for(let i=0;i<3;i++)add(new R.SphereGeometry(.28,8,6),dark,Math.cos(i*2.094)*.9,0,Math.sin(i*2.094)*.9,anem);
/* roof cover mechanism: motors, drive shaft, guide cables, pulleys, rain sensor, solar control box */
const orng=M(0xe07b1f,{metalness:.5,roughness:.5});
for(const sx of[-1,1]){const ex=PX+1.8,ey=RH-ex*SL+.25;bx(1,1,1.4,orng,sx*.35,RH+.3,PZ+1.1);bx(.5,.5,.8,dark,sx*.35,RH+.3,PZ+2);pipe([sx*.35,RH+.3,-PZ-.6],[sx*.35,RH+.3,PZ+.6],.05,dark);
for(let k=0;k<=6;k++){const z=-PZ+k*PZ/3;pipe([sx*.35,RH+.3,z],[sx*ex,ey,z],.035,steel);add(new R.CylinderGeometry(.3,.3,.15,12),dark,sx*ex,ey-.05,z,farm).rotation.x=Math.PI/2}}
bx(1.2,1.8,.6,orng,PX-2.4,.9,PZ-2.2);pipe([PX-2.4,1.8,PZ-2.2],[PX-2.4,3.4,PZ-2.2],.08,steel);const sol=bx(2.6,.08,1.7,M(0x1d3a6b,{metalness:.6,roughness:.25}),PX-2.4,3.5,PZ-2.2);sol.rotation.x=-.45;
pipe([0,RH,10],[0,RH+1.3,10],.05,steel);bx(.9,.06,.6,dark,0,RH+1.35,10);const led=new R.Mesh(new R.SphereGeometry(.18,10,8),new R.MeshBasicMaterial({color:0x30ff60}));led.position.set(0,RH+1.6,10);farm.add(led);
function applyCov(){const r=cl(cov/.6,0,1),s=cl((cov-.5)/.5,0,1);roofs.forEach(c=>c.update(ease(r)));shields.forEach(c=>c.update(ease(s)))}applyCov();
/* gutters + downspouts */
for(const sx of[-1,1]){const x=sx*(PX+.9);bx(.6,.06,2*PZ,steel,x,H-.9,0);for(const d of[-.3,.3])bx(.05,.22,2*PZ,steel,x+d,H-.8,0);pipe([x,H-.9,-PZ],[x,-.9,-PZ],.13,steel)}
/* underground drainage */
for(const z of[-18,-9,0,9,18]){pipe([-PX-.9,-.7,z],[PX+.9,-.7,z],.2);for(const sx of[-1,1]){pipe([sx*21,-.7,z],[sx*21,.12,z],.14);bx(.7,.08,.7,dark,sx*21,.15,z)}}
for(const sx of[-1,1])pipe([sx*(PX+.9),-.9,PZ],[sx*(PX+.9),-.9,TZ],.3);
pipe([PX+.9,-.9,TZ],[TX,-.9,TZ],.3);
/* tank */
const tkM=M(0xb8b5ad,{transparent:true,opacity:.45,side:R.DoubleSide}),tank=add(new R.CylinderGeometry(3.3,3.3,5.5,28,1,true),tkM,TX,-.25,TZ);tank.castShadow=false;
const twM=M(0x3f7fb0,{roughness:.1,transparent:true,opacity:.8}),tw=add(new R.CylinderGeometry(3.15,3.15,5.4,28),twM,TX,-3,TZ);tw.castShadow=false;
add(new R.TorusGeometry(3.3,.15,8,28),conc,TX,2.5,TZ).rotation.x=Math.PI/2;
let lvl=.25;bx(3,2.5,3,conc,-31,1.25,-17);add(new R.ConeGeometry(2.6,1.4,4),M(0xa04a2a),-31,3.2,-17).rotation.y=Math.PI/4;pipe([-31,0,-12],[-31,9,-12],.12,dark);bx(2.5,.12,.12,dark,-31,8.6,-12);
/* gates (front and back) */
const gateM=M(0x2d5b9a,{metalness:.6,roughness:.45});
function grille(w,h,m){const g=new R.Group(),a=(x,y,z,X,Y)=>{const o=new R.Mesh(new R.BoxGeometry(x,y,z),m);o.position.set(X,Y,0);o.castShadow=true;g.add(o)};
for(const y of[0,h/2,h])a(w,.1,.1,0,y);const n=Math.round(w/.5);for(let i=0;i<=n;i++)a(.06,h,.06,-w/2+i*w/n,h/2);return g}
const gates=[];
for(const e of[-1,1]){const z=e*PZ;for(const s of[-1,1]){const f=grille(PX-.7-3,2.4,steel);f.position.set(s*(3+(PX-3.7)/2),.2,z);scene.add(f);bx(.25,2.9,.25,dark,s*3.05,1.45,z);
const lf=grille(2.9,2.4,gateM);lf.position.set(s*1.5,.2,z+e*.2);scene.add(lf);gates.push({g:lf,s,e,o:0})}}
const gO={1:0,'-1':0};let gOpen=false;
/* tractor */
const tr=new R.Group(),red=M(0xc62828,{roughness:.45}),blk=M(0x181818,{roughness:.9}),yel=M(0xe8b923),glass=M(0x8fc4e8,{transparent:true,opacity:.5,roughness:.1}),wheels=[];
bx(1.3,.5,3.6,dark,0,1,0,tr);bx(1.1,.9,1.8,red,0,1.5,1.1,tr);bx(1.5,1.7,1.4,glass,0,2.4,-.8,tr);bx(1.7,.12,1.7,red,0,3.3,-.8,tr);
add(new R.CylinderGeometry(.08,.08,1.1,8),dark,.4,2.5,1.7,tr);
for(const q of[[1,.95,-.9,.95,.6],[1,.55,1.6,.55,.4]])for(const s of[-1,1]){const w=add(new R.CylinderGeometry(q[3],q[3],q[4],16),blk,s*(q[0]*(q[3]>.6?1.05:.85)),q[1],q[2],tr);w.rotation.z=Math.PI/2;w.userData.r=q[3];const h=add(new R.CylinderGeometry(q[3]*.45,q[3]*.45,q[4]+.05,10),yel,0,0,0,w);wheels.push(w)}
scene.add(tr);let tz=40,tdir=-1,tOn=true;
const hvg=new R.Group(),grn=M(0x2e7d32,{roughness:.5});hvg.visible=false;
bx(2.8,1.8,5.6,grn,0,2.2,-.3,hvg);bx(2.6,1.4,3,grn,0,3.9,-1.2,hvg);bx(2.2,1.6,1.8,glass,0,3.9,1.7,hvg);bx(4.8,.7,1.4,yel,0,1.1,3.7,hvg);add(new R.CylinderGeometry(.5,.5,4.8,10),yel,0,1.9,3.7,hvg).rotation.z=Math.PI/2;bx(.4,.4,3,dark,1.4,5,-1,hvg);
for(const q of[[1.5,1.05,1.2,1.05,.7],[1.1,.65,-2.8,.65,.5]])for(const s of[-1,1]){const w=add(new R.CylinderGeometry(q[3],q[3],q[4],16),blk,s*q[0],q[1],q[2],hvg);w.rotation.z=Math.PI/2;w.userData.r=q[3];wheels.push(w)}
scene.add(hvg);
/* spraying drone: 10 L hexacopter class (EFT E610-style frame, X6 motors, 12S battery), scaled x1.8 */
const dr=new R.Group(),dcar=M(0x2b2f36,{roughness:.5,metalness:.3}),dwht=M(0xf2f2f0,{roughness:.4}),dgrn=M(0x2e9e44,{roughness:.4}),props=[];
dr.rotation.order='YXZ';dr.scale.setScalar(1.8);
bx(.5,.2,.7,dwht,0,0,0,dr);bx(.36,.14,.3,dcar,0,.17,-.1,dr);bx(.1,.08,.1,dark,0,0,.4,dr);bx(.08,.05,.08,dark,0,-.2,.4,dr);
add(new R.CylinderGeometry(.015,.015,.3,6),steel,0,.33,.15,dr);add(new R.CylinderGeometry(.09,.09,.04,12),dgrn,0,.5,.15,dr);
bx(.46,.3,.58,M(0xcfe9f2,{transparent:true,opacity:.35,roughness:.1}),0,-.27,0,dr);
const lq=new R.Mesh(new R.BoxGeometry(.42,1,.54).translate(0,.5,0),M(0x58c26a,{transparent:true,opacity:.85}));lq.position.set(0,-.4,0);dr.add(lq);
bx(.1,.1,.14,orng,0,-.47,-.3,dr);
for(const z of[.35,-.35]){bx(1.5,.03,.03,dark,0,-.42,z,dr);for(const x of[.7,-.7])add(new R.CylinderGeometry(.02,.04,.07,8),yel,x,-.46,z,dr)}
for(const x of[.3,-.3]){bx(.04,.04,.9,dcar,x,-.76,0,dr);for(const z of[.28,-.28])bx(.03,.5,.03,dcar,x,-.5,z,dr)}
for(const l of[[-.28,.38,0xff2020],[.28,.38,0x20ff40],[0,-.38,0xffffff]]){const m=new R.Mesh(new R.SphereGeometry(.03,6,6),new R.MeshBasicMaterial({color:l[2]}));m.position.set(l[0],.05,l[1]);dr.add(m)}
for(let k=0;k<6;k++){const arm=new R.Group();arm.rotation.y=k*Math.PI/3;dr.add(arm);bx(.07,.07,.95,dcar,0,0,.475,arm);add(new R.CylinderGeometry(.07,.07,.12,10),dgrn,0,.06,.95,arm);
const pg=new R.Group();pg.position.set(0,.16,.95);arm.add(pg);bx(.64,.01,.05,dcar,0,0,0,pg);const ds=new R.Mesh(new R.CircleGeometry(.32,18),new R.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.18,side:R.DoubleSide}));ds.rotation.x=-Math.PI/2;ds.position.y=.01;ds.visible=false;pg.add(ds);props.push({g:pg,d:k&1?1:-1,m:ds})}
const DPX=-7;dr.position.set(DPX,1.45,0);scene.add(dr);
add(new R.CircleGeometry(1.8,24),M(0xffd54a),DPX,.06,0,farm).rotation.x=-Math.PI/2;add(new R.CircleGeometry(1.35,24),M(0xffffff),DPX,.07,0,farm).rotation.x=-Math.PI/2;
for(const q of[[.2,1.2,-.5,0],[.2,1.2,.5,0],[1.2,.2,0,0]])bx(q[0],.02,q[1],M(0xd32f2f),DPX+(q[2]),.09,0,farm);
const dpath=[],Pw=(x,y,z,s)=>dpath.push({p:[x,y,z],s:!!s});Pw(DPX,7,0);
for(const[sx,sz]of[[-1,-1],[-1,1],[1,1],[1,-1]]){let ze=0;for(let k=0;k<4;k++){const x=sx*(5+5*k),z0=k%2?sz*22:sz*3,z1=k%2?sz*3:sz*22;if(!k){Pw(x,7,z0);Pw(x,3.5,z0)}else Pw(x,3.5,z0);Pw(x,3.5,z1,1);ze=z1}Pw(sx*20,7,ze)}
Pw(DPX,7,0);Pw(DPX,.05,0);
let dOn=false,dSt='idle',dWp=0,dT=0,dTank=10,dBat=100,dSort=0,dYaw=0,dSpray=false;
const NS=500,spP=new Float32Array(NS*3).fill(-100),spV=new Float32Array(NS*3),spL=new Uint8Array(NS),NZ=[[1.26,.63],[-1.26,.63],[1.26,-.63],[-1.26,-.63]];let spI=0;
const spG=new R.BufferGeometry();spG.setAttribute('position',new R.BufferAttribute(spP,3));
const spr=new R.Points(spG,new R.PointsMaterial({color:0xcfeaff,size:.14,transparent:true,opacity:.75}));spr.frustumCulled=false;scene.add(spr);
/* SIM-START: farm sensor simulation + crop health model (pure logic, feeds the AI JSON) */
const SN={q:[0,1,2,3].map(i=>({d:[5,4.2,3.2,5.5][i],pH:[6.6,6.4,6.9,6.5][i],ec:[1,1.1,.9,1.2][i],N:[52,40,36,48][i],P:[22,20,18,24][i],K:[130,112,125,140][i],ndvi:.6,wet:10,risk:0,h:90,sm:50,ws:0,ns:0})),T:25,RH:60,PAR:0,wind:8,rainmm:0,farm:90,alerts:[],prot:0,tick:0,log:[],act:[]};
let aiOn=false,lastSort=0;
const PROMPT='You are an agronomy assistant for an Indian covered paddy field. Using the sensor JSON below, rate crop health, name the top 3 risks, and recommend actions for the next 48 hours (irrigation, nutrients, disease, rain cover, drainage, drone spraying). State your assumptions.\n\n';
function note(t){SN.act.unshift(new Date().toLocaleTimeString()+' '+t);if(SN.act.length>4)SN.act.length=4}
function simStep(d){
 const e=Math.sin(tm*Math.PI),dayf=Math.max(0,e)*(1-nightK),r=ease(cl(cov/.6,0,1)),hrs=d/4,rainIn=cov>.55?.05:1;
 SN.T=23+9*dayf-3*rainK-5*nightK+2.5*r;SN.RH=cl(Math.max(88-38*dayf+10*rainK+4*r,rainK>.5?93:0),35,100);SN.PAR=2000*dayf*(1-.15*r)*(1-.7*rainK);SN.wind=8+(U.w.value-1)*18;SN.rainmm=rainK>.5?(cyc?55:18):0;
 if(dSort>lastSort){lastSort=dSort;SN.prot=1}SN.prot=Math.max(0,SN.prot-.01*d);
 let tot=0;
 SN.q.forEach(q=>{
  q.d+=SN.rainmm*.1*hrs*rainIn-(.06*(.6+dayf)+.03)*hrs;
  if(q.d>8){const x=Math.min(q.d-7.5,2*hrs);q.d-=x;lvl=Math.min(1,lvl+x*.002)}
  q.d=Math.max(0,q.d);q.N=Math.max(15,q.N-.12*hrs);q.P=Math.max(8,q.P-.03*hrs);q.K=Math.max(60,q.K-.06*hrs);q.pH+=(rnd()-.5)*.01;
  const wt=SN.rainmm>0?95:(SN.RH>92?75:SN.RH>85?40:8);q.wet+=(wt-q.wet)*(wt<q.wet?.1:.3);
  const base=cl((q.wet-40)/60,0,1)*.5+cl((SN.RH-85)/15,0,1)*.3+(SN.T>=18&&SN.T<=30?.2:0),rk=cl(base*(q.N>55?1.2:1),0,1)*(1-.7*SN.prot);
  q.risk+=(rk-q.risk)*(rk<q.risk?.1:.3);
  const ws=q.d<2?cl((2-q.d)/2,0,1):q.d>10?cl((q.d-10)/6,0,1):0,ns=cl((35-q.N)/20,0,1),ps=(q.pH<5.5||q.pH>7.5)?.5:0;
  q.ws=ws;q.ns=ns;q.ndvi+=(.85-.3*ws-.25*ns-.2*q.risk-.1*ps-q.ndvi)*.05;
  q.h=cl(60*(1-(.35*ws+.25*ns+.25*q.risk+.15*ps))+40*cl(q.ndvi/.85,0,1),0,100);q.sm=cl(35+q.d*3,35,58);tot+=q.h});
 SN.farm=tot/4;
 const al=[];SN.q.forEach((q,i)=>{const n='Q'+(i+1);if(q.d<2.5)al.push(n+': water low, irrigate');if(q.d>9)al.push(n+': water high, drain');if(q.N<36)al.push(n+': nitrogen low, fertigate');if(q.risk>.65)al.push(n+': blast risk high')});
 if(SN.wind>60)al.push('High wind: ground drone, close shields');if(lvl<.15)al.push('Tank low');if(cyc)al.push('Cyclone mode: steel shields closed');
 SN.alerts=al;
 if(aiOn){SN.q.forEach((q,i)=>{const n='Q'+(i+1);if(q.d<2.5&&lvl>.08){q.d=5;lvl-=.04;note(n+' irrigated from tank')}if(q.N<36){q.N+=18;note(n+' fertigation +18 mg/kg N')}});
  if(SN.q.some(q=>q.risk>.65)&&!rainOn&&!cyc&&!dOn&&SN.prot<.3){dOn=true;$('bD').classList.add('on');note('spray drone launched')}}
 const row=[new Date().toISOString(),Math.round(SN.farm),SN.T.toFixed(1),Math.round(SN.RH),Math.round(SN.PAR),Math.round(SN.wind),SN.rainmm,Math.round(lvl*100)];
 SN.q.forEach(q=>row.push(q.d.toFixed(1),Math.round(q.sm),q.pH.toFixed(2),q.ec.toFixed(2),Math.round(q.N),Math.round(q.P),Math.round(q.K),Math.round(q.wet),q.ndvi.toFixed(2),q.risk.toFixed(2),Math.round(q.h)));
 SN.log.push(row);if(SN.log.length>300)SN.log.shift()}
function snap(){return{timestamp:new Date().toISOString(),farm_health:Math.round(SN.farm),weather:{air_temp_c:+SN.T.toFixed(1),humidity_pct:Math.round(SN.RH),par_umol_m2_s:Math.round(SN.PAR),wind_kmh:Math.round(SN.wind),rain_mm_h:SN.rainmm},water_tank_pct:Math.round(lvl*100),
 zones:SN.q.map((q,i)=>({id:'Q'+(i+1),water_depth_cm:+q.d.toFixed(1),soil_vwc_pct:Math.round(q.sm),soil_ph:+q.pH.toFixed(2),ec_ds_m:+q.ec.toFixed(2),nitrogen_mg_kg:Math.round(q.N),phosphorus_mg_kg:Math.round(q.P),potassium_mg_kg:Math.round(q.K),leaf_wetness_pct:Math.round(q.wet),ndvi:+q.ndvi.toFixed(2),blast_risk_0_1:+q.risk.toFixed(2),water_stress_0_1:+q.ws.toFixed(2),nitrogen_stress_0_1:+q.ns.toFixed(2),health_0_100:Math.round(q.h)})),
 actuators:{rain_cover_pct:Math.round(cov*100),steel_shield_pct:Math.round(stl*100),spray_drone_state:dSt,spray_drone_tank_l:+dTank.toFixed(1),spray_sorties:dSort},alerts:SN.alerts}}
function csvText(){const h=['time','farm_health','air_c','rh_pct','par','wind_kmh','rain_mm_h','tank_pct'];for(let i=1;i<=4;i++)['depth_cm','vwc_pct','ph','ec','n','p','k','leaf_wet_pct','ndvi','risk','health'].forEach(k=>h.push('q'+i+'_'+k));return[h.join(',')].concat(SN.log.map(r=>r.join(','))).join('\n')}
function senHtml(){const c=v=>v>75?'#2e9e44':v>55?'#c9a000':'#d32f2f',f=v=>v.toFixed(1);
 let h='<b>Farm sensors</b> · health <b style="color:'+c(SN.farm)+'">'+Math.round(SN.farm)+'</b>/100 (AI actions '+(aiOn?'on':'off')+')<br>Air '+f(SN.T)+' °C · RH '+Math.round(SN.RH)+'% · PAR '+Math.round(SN.PAR)+' · wind '+Math.round(SN.wind)+' km/h · rain '+SN.rainmm+' mm/h · tank '+Math.round(lvl*100)+'%';
 h+='<table style="width:100%;border-collapse:collapse;margin-top:4px;text-align:center"><tr><th>Zone</th><th>Water cm</th><th>VWC %</th><th>pH</th><th>EC</th><th>N-P-K</th><th>NDVI</th><th>Risk</th><th>Health</th></tr>';
 SN.q.forEach((q,i)=>{h+='<tr><td>Q'+(i+1)+'</td><td>'+f(q.d)+'</td><td>'+Math.round(q.sm)+'</td><td>'+f(q.pH)+'</td><td>'+f(q.ec)+'</td><td>'+Math.round(q.N)+'-'+Math.round(q.P)+'-'+Math.round(q.K)+'</td><td>'+q.ndvi.toFixed(2)+'</td><td>'+Math.round(q.risk*100)+'%</td><td style="color:'+c(q.h)+'"><b>'+Math.round(q.h)+'</b></td></tr>'});
 h+='</table>'+(SN.alerts.length?'<b>Alerts</b><br>'+SN.alerts.join('<br>'):'No alerts');if(SN.act.length)h+='<br><b>AI actions</b><br>'+SN.act.join('<br>');return h}
function sensHud(){return ' · Farm health '+Math.round(SN.farm)}
/* SIM-END */

/* farm sensor hardware in the 3D scene: soil/water probes, weather mast, tank level, NDVI cameras, LoRa pulses */
let wanRef=null;const sNodes=[],solarM=M(0x1d3a6b,{metalness:.6,roughness:.25}),senEl=$('sens');
[[-1,-1],[-1,1],[1,1],[1,-1]].forEach(([sx,sz],i)=>{const x=sx*12.5,z=sz*12.5;pipe([x,-.6,z],[x,2.4,z],.035,steel);bx(.32,.22,.22,dwht,x,2.5,z);const sp=bx(.46,.03,.32,solarM,x,2.7,z);sp.rotation.x=-.4;add(new R.CylinderGeometry(.06,.06,.08,10),dark,x,2.32,z);
 const led=new R.Mesh(new R.SphereGeometry(.07,8,6),new R.MeshBasicMaterial({color:0x30ff60}));led.position.set(x,2.5,z+.13);scene.add(led);
 const ring=new R.Mesh(new R.RingGeometry(.4,.46,28),new R.MeshBasicMaterial({color:0x4fc3f7,transparent:true,opacity:0,side:R.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,2.9,z);scene.add(ring);sNodes.push({led,ring,ph:i*.7,z:i})});
{const WX=21.6;pipe([WX,0,0],[WX,5,0],.06,steel);const wan=new R.Group();wan.position.set(WX,5.25,0);scene.add(wan);add(new R.TorusGeometry(.4,.025,6,14),steel,0,0,0,wan).rotation.x=Math.PI/2;for(let i=0;i<3;i++)add(new R.SphereGeometry(.12,8,6),dark,Math.cos(i*2.094)*.4,0,Math.sin(i*2.094)*.4,wan);
 for(let i=0;i<4;i++)add(new R.CylinderGeometry(.2,.2,.03,12),dwht,WX,3.3+i*.07,0);
 pipe([WX+.6,0,0],[WX+.6,1,0],.04,steel);add(new R.CylinderGeometry(.2,.15,.35,12),steel,WX+.6,1.2,0);
 bx(.5,.35,.2,orng,WX,4.4,.2);pipe([WX+.15,4.55,.2],[WX+.15,5.3,.2],.02,dark);const sp=bx(.9,.03,.6,solarM,WX,2.5,-.5);sp.rotation.x=.4;
 wanRef=wan}
{const led=new R.Mesh(new R.SphereGeometry(.07,8,6),new R.MeshBasicMaterial({color:0x30ff60}));led.position.set(TX,2.9,TZ+.2);scene.add(led);add(new R.CylinderGeometry(.18,.18,.1,12),dark,TX,2.8,TZ);sNodes.push({led,ring:null,ph:0,z:4})}
for(const sx of[-1,1])for(const sz of[-1,1]){const x=sx*(PX-1.2),z=sz*(PZ-1.2);bx(.38,.26,.3,dark,x,10,z);const l=new R.Mesh(new R.SphereGeometry(.09,8,6),new R.MeshBasicMaterial({color:0x7e57c2}));l.position.set(x-sx*.2,9.95,z-sz*.1);scene.add(l)}
senEl.querySelector('#bI').onclick=()=>{aiOn=!aiOn;$('bI').classList.toggle('on',aiOn);if(aiOn){auto=true;$('bU').classList.add('on')}};
senEl.querySelector('#bJ').onclick=()=>{const t=$('ajson');t.style.display=t.style.display=='block'?'none':'block';if(t.style.display=='block'){t.value=PROMPT+JSON.stringify(snap(),null,1);t.select();try{navigator.clipboard&&navigator.clipboard.writeText(t.value)}catch(e){}}};
senEl.querySelector('#bV').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csvText()],{type:'text/csv'}));a.download='farm-sensors.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)};
$('bS2').onclick=()=>{const open=senEl.style.display=='none';senEl.style.display=open?'block':'none';$('bom').style.display='none';$('bP').classList.remove('on');$('bS2').classList.toggle('on',open);if(open)$('sdata').innerHTML=senHtml()};
function sensorsStep(dt,now){wanRef.rotation.y+=dt*SN.wind*.25;SN.tick+=dt;
 sNodes.forEach((n,i)=>{if(n.ring){const p=(now/1000+n.ph)%3,s=1+p*2.5;n.ring.scale.set(s,s,s);n.ring.material.opacity=Math.max(0,.65-p*.45)}
  const h=n.z<4?SN.q[n.z].h:(lvl>.12?100:30);n.led.material.color.setHex(h>75?0x30ff60:h>55?0xffc400:0xff3030)});
 if(SN.tick>=1){const d=SN.tick;SN.tick=0;simStep(d);if(senEl.style.display=='block')$('sdata').innerHTML=senHtml()}}

function droneHud(){return(dOn||dSt=='fly')?' · Drone '+(dSt=='fly'?(dSpray?'spraying':'flying'):(rainOn||cyc?'grounded (weather)':'ready'))+' · tank '+dTank.toFixed(1)+' L · batt '+Math.round(dBat)+'% · sorties '+dSort:''}
function droneStep(dt){const fly=dSt=='fly';props.forEach(q=>{q.g.rotation.y+=q.d*(fly?60:0)*dt;q.m.visible=fly});
if((rainOn||cyc)&&fly&&dWp<dpath.length-2)dWp=dpath.length-2;
if(!fly){dT-=dt;if(dOn&&dT<=0&&!rainOn&&!cyc){dSt='fly';dWp=0}}
else{const w=dpath[dWp],tx=w.p[0],ty=w.p[1]+1.4,tz=w.p[2],q=dr.position,dx=tx-q.x,dy=ty-q.y,dz=tz-q.z,hd=Math.hypot(dx,dz),d=Math.hypot(hd,dy),sp=(hd<.1?2.5:5)*dt;dSpray=w.s&&q.y<5.4;
if(d<=sp){q.set(tx,ty,tz);dWp++;if(dWp>=dpath.length){dSt='idle';dT=5;dSort++;dTank=10;dBat=100;dSpray=false}}
else{q.x+=dx/d*sp;q.y+=dy/d*sp;q.z+=dz/d*sp;if(hd>.3){let da=Math.atan2(dx,dz)-dYaw;da=Math.atan2(Math.sin(da),Math.cos(da));dYaw+=da*Math.min(1,dt*3)}}
dr.rotation.set(hd>.3?.1:0,dYaw,0);dBat=Math.max(0,dBat-.28*dt);if(dSpray)dTank=Math.max(0,dTank-.05*dt)}
if(dSpray){const n=Math.ceil(dt*220),cy=Math.cos(dYaw),sy=Math.sin(dYaw);for(let i=0;i<n;i++){const z=NZ[i&3],k=spI++%NS;spP[k*3]=dr.position.x+z[0]*cy+z[1]*sy;spP[k*3+1]=dr.position.y-.83;spP[k*3+2]=dr.position.z-z[0]*sy+z[1]*cy;spV[k*3]=(rnd()-.5)*1.6;spV[k*3+1]=-4-rnd()*2;spV[k*3+2]=(rnd()-.5)*1.6;spL[k]=1}}
for(let k=0;k<NS;k++)if(spL[k]){spP[k*3]+=spV[k*3]*dt;spP[k*3+1]+=spV[k*3+1]*dt;spP[k*3+2]+=spV[k*3+2]*dt;spV[k*3+1]-=6*dt;if(spP[k*3+1]<1.15){spL[k]=0;spP[k*3+1]=-100}}
spG.attributes.position.needsUpdate=true;lq.scale.y=Math.max(.001,.26*dTank/10)}
scene=farm;
const NR=LOW?1600:3500,RP=new Float32Array(NR*4),rg=new R.BufferGeometry(),rpos=new Float32Array(NR*6);
for(let i=0;i<NR;i++){RP.set([(rnd()-.5)*90,rnd()*48,(rnd()-.5)*100,32+rnd()*10],i*4)}
rg.setAttribute('position',new R.BufferAttribute(rpos,3));
const rain=new R.LineSegments(rg,new R.LineBasicMaterial({color:0xc4dcff,transparent:true,opacity:.5}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);
/* flow dots in pipes */
const paths=[[[-PX-.9,-.9,PZ],[-PX-.9,-.9,TZ],[TX,-.9,TZ]],[[PX+.9,-.9,PZ],[PX+.9,-.9,TZ],[TX,-.9,TZ]]],dots=[],dm=new R.MeshBasicMaterial({color:0x5ec2ff});
paths.forEach(p=>{p.len=0;for(let i=1;i<p.length;i++){p.len+=Math.hypot(p[i][0]-p[i-1][0],p[i][2]-p[i-1][2])}for(let k=0;k<12;k++){const d=new R.Mesh(new R.SphereGeometry(.2,8,6),dm);d.userData={p,u:k/12};d.visible=false;scene.add(d);dots.push(d)}});
scene=real;
let night=false,nightK=0;const moon=new R.DirectionalLight(0x9db4ff,0);moon.position.set(-60,90,-40);real.add(moon);
const lamps=[];for(const sx of[-1,1])for(const sz of[-1,1]){const l=new R.PointLight(0xffe2a8,0,45,2);l.position.set(sx*(PX-2),H-1.2,sz*(PZ-2));farm.add(l);lamps.push(l);const b=new R.Mesh(new R.SphereGeometry(.25,8,6),new R.MeshBasicMaterial({color:0xffe2a8}));b.position.copy(l.position);farm.add(b)}
let rainOn=false,rainK=0,xray=false,wind=false,tm=.35,auto=false,hv=false;
const fade=[[mudM,1],[pathM,1],[watM,.6]];
const tgl=(id,f)=>$(id).addEventListener('click',()=>{f();});
tgl('bC',()=>covG=covG>.5?0:1);
tgl('bR',()=>{rainOn=!rainOn;if(rainOn)covG=1});
tgl('bG',()=>{gOpen=!gOpen;$('bG').classList.toggle('on',gOpen)});
tgl('bT',()=>{tOn=!tOn;$('bT').classList.toggle('on',tOn)});
tgl('bU',()=>{auto=!auto;$('bU').classList.toggle('on',auto)});
tgl('bH',()=>{hv=!hv;$('bH').classList.toggle('on',hv);tr.visible=!hv;hvg.visible=hv});
tgl('bD',()=>{dOn=!dOn;$('bD').classList.toggle('on',dOn)});
tgl('bN',()=>{night=!night;$('bN').classList.toggle('on',night)});
tgl('bP',()=>{const b=$('bom');b.style.display=b.style.display=='none'?'block':'none';$('bP').classList.toggle('on',b.style.display=='block')});
function analyse(){const an=$('an'),kmh=+$('sw').value,v=kmh/3.6,p=.5*1.225*v*v*1.2,b=BW,h=H,nr=3,E=2.1e11,fy=250e6,Do=.219,di=Do-.016,I=Math.PI/64*(Do**4-di**4),Z=I/(Do/2);
const w=p*h/(nr+1),M0=w*b*b/8,sig=M0/Z,xs=5*w*b**4/(384*E*I),Fp=p*b*h,k=Fp/xs,m=7850*(.0008*b*h+nr*Math.PI/4*(Do*Do-di*di)*b);let xm=xs,xd=0,eng='static formulas only';
if(typeof CANNON!=='undefined'){eng='cannon.js rigid-body sim';const run=deb=>{const wd=new CANNON.World();wd.gravity.set(0,0,0);const A=new CANNON.Body({mass:0}),P=new CANNON.Body({mass:m,shape:new CANNON.Box(new CANNON.Vec3(.05,h/2,b/2))});wd.addBody(A);wd.addBody(P);
const sp=new CANNON.Spring(P,A,{restLength:0,stiffness:k,damping:.1*Math.sqrt(k*m)});if(deb){const D=new CANNON.Body({mass:4,shape:new CANNON.Sphere(.15)});D.position.set(-2,0,0);D.velocity.set(Math.min(.4*v,30),0,0);wd.addBody(D)}
let mx=0;const dt=1/240;for(let i=0;i<2400;i++){const t=i*dt;sp.applyForce();if(!deb)P.force.x+=Fp*Math.min(1,t/1.5)*(.8+.2*Math.sin(4.4*t)+.1*Math.sin(13*t+1));P.velocity.y=P.velocity.z=0;P.angularVelocity.set(0,0,0);wd.step(dt);mx=Math.max(mx,P.position.x)}return mx};xm=run(false);xd=run(true)}
const st=sig*(xm+xd)/xs,ok=st<fy;rodM.color.setHSL(.33*(1-Math.min(1,st/fy)),.8,.4);
an.innerHTML='<b>Shield analysis</b> ('+eng+')<br>Wind '+kmh+' km/h: '+(p/1000).toFixed(2)+' kPa, '+(Fp/1000).toFixed(0)+' kN per bay<br>Sag '+(xm*1000).toFixed(0)+' mm + debris '+(xd*1000).toFixed(0)+' mm (4 kg at '+Math.min(.4*v,30).toFixed(0)+' m/s)<br>Rod stress '+(st/1e6).toFixed(0)+' / 250 MPa, safety factor '+(fy/st).toFixed(2)+'<br><b>'+(ok?'SAFE':'OVERSTRESSED: add rods or a thicker wall')+'</b> (safe up to about '+Math.round(kmh*Math.sqrt(Math.min(fy/st,2)))+' km/h)'}
$('sw').oninput=()=>$('sv').textContent=$('sw').value;$('bA').onclick=analyse;
tgl('bW',()=>{wind=!wind;$('bW').classList.toggle('on',wind)});
tgl('bS',()=>stG=stG?0:1);
tgl('bY',()=>{cyc=!cyc;$('bY').classList.toggle('on',cyc);if(cyc){stG=1;covG=1;rainOn=true}else{stG=0;rainOn=false}});
tgl('bX',()=>{xray=!xray;$('bX').classList.toggle('on',xray);fade.forEach(f=>{f[0].transparent=xray||f[1]<1;f[0].opacity=xray?.1:f[1];f[0].depthWrite=!xray;f[0].needsUpdate=true})});
$('sc').addEventListener('input',e=>{cov=covG=e.target.value/100;applyCov()});
$('st').addEventListener('input',e=>tm=e.target.value/100);
/* camera */
const G={az:.6,pol:1.08,dist:160,t:[0,6,0]},C={az:.6,pol:1.08,dist:160,t:[0,6,0]};
const view=(az,pol,dist,t)=>Object.assign(G,{az,pol,dist,t});
$('v0').onclick=()=>view(.6,1.08,160,[0,6,0]);$('v1').onclick=()=>view(0,.12,180,[0,0,0]);$('v2').onclick=()=>view(Math.PI,1.5,30,[0,6,26]);
$('bZoomIn').onclick=()=>{G.dist=cl(G.dist*.82,12,230)};
$('bZoomOut').onclick=()=>{G.dist=cl(G.dist*1.22,12,230)};
const pts=new Map();let pd=0;const pinch=()=>{const a=[...pts.values()];return a.length<2?0:Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])};
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);pd=pinch()});
cv.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];pts.set(e.pointerId,[e.clientX,e.clientY]);
if(pts.size==1){G.az-=dx*.006;G.pol=cl(G.pol-dy*.005,.1,1.52)}else{const d=pinch();if(d&&pd)G.dist=cl(G.dist*pd/d,12,230);pd=d}});
const up=e=>pts.delete(e.pointerId);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
if(!EMB)cv.addEventListener('wheel',e=>{e.preventDefault();G.dist=cl(G.dist*Math.exp(e.deltaY*.001),12,230)},{passive:false});
/* time of day */
const tp1=new R.Color(),tp2=new R.Color(),tc2=new R.Color();
function light(){const a=tm*Math.PI,e=Math.sin(a),k=1-Math.min(1,e*2.6);
sun.position.set(Math.cos(a)*140,Math.max(e,.04)*110+4,50);
tp1.set(0x2f78d0).lerp(tc2.set(0x2b2f66),k).lerp(tc2.set(0x6b7885),rainK*.75);
tp2.set(0xbfe0f5).lerp(tc2.set(0xf2a35e),k).lerp(tc2.set(0x9aa6b0),rainK*.8);
sun.color.set(0xfff4dc).lerp(tc2.set(0xff9a4a),k);sun.intensity=(.12+e*1.05)*(1-.65*rainK);hemi.intensity=(.28+e*.5)*(1-.3*rainK);
nightK+=((night?1:0)-nightK)*.05;tc2.set(0x070b18);tp2.lerp(tc2,nightK);sun.intensity*=1-.93*nightK;hemi.intensity=hemi.intensity*(1-.75*nightK)+.1*nightK;moon.intensity=.4*nightK*Math.PI;sun.intensity*=Math.PI;hemi.intensity*=Math.PI;lamps.forEach(l=>l.intensity=nightK*260)}
/* loop */
let last=performance.now(),fr=0,raf=0,inView=true,disposed=false;
function loop(now){raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;fr++;
U.t.value+=dt;U.w.value+=((cyc?5.5:wind?2.4:1)-U.w.value)*dt*2;rainK+=((rainOn?1:0)-rainK)*dt*1.5;
clouds.position.x=Math.sin(now*.00008)*3;
const d=covG-cov;if(Math.abs(d)>1e-4){cov+=Math.sign(d)*Math.min(Math.abs(d),dt/7);$('sc').value=cov*100;applyCov()}
$('bC').classList.toggle('on',covG>.5);$('bR').classList.toggle('on',rainOn);
light();
if(auto){covG=rainOn?1:0;stG=cyc?1:0}led.material.color.setHex(rainOn?0xff3030:0x30ff60);
const dS=stG-stl;if(Math.abs(dS)>1e-4){stl+=Math.sign(dS)*Math.min(Math.abs(dS),dt/5);applySt()}$('bS').classList.toggle('on',stG>.5);
const csd=ease(cl((cov-.5)/.5,0,1));ends.forEach(o=>{const near=tOn&&Math.abs(tz-o.e*PZ)<22,tg=near?0:(o.k?ease(stl):csd),d=tg-o.v;if(Math.abs(d)>.001){o.v+=d*Math.min(1,dt*2.5);o.c.update(o.v)}});{const ge=ease(cl((cov-.45)/.4,0,1));gables.forEach(g=>g.update(ge))}
anem.rotation.y+=dt*U.w.value*3;
if(tOn){tz+=tdir*7*dt;if(Math.abs(tz)>40){tdir=-tdir;tz=Math.sign(tz)*40}wheels.forEach(w=>w.rotation.x+=7*dt/w.userData.r)}
tr.position.set(0,Math.sin(now*.02)*.01,tz);tr.rotation.y=tdir<0?Math.PI:0;hvg.position.copy(tr.position);hvg.rotation.y=tr.rotation.y;droneStep(dt);sensorsStep(dt,now);
for(const e of[-1,1]){const t=gOpen||(tOn&&Math.abs(tz-e*PZ)<20)?1:0;gO[e]+=(t-gO[e])*Math.min(1,dt*2)}
gates.forEach(q=>q.g.position.x=q.s*(1.5+3*gO[q.e]));
rain.visible=rainK>.02;
if(rain.visible){const covered=cov>.55,tl=cyc?1.4:wind?.3:.1;
for(let i=0;i<NR;i++){const j=i*4,x=RP[j],z=RP[j+2],py=RP[j+1];let y=py-RP[j+3]*dt;
if(y<0||(covered&&Math.abs(x)<PX+.5&&y<RH-Math.abs(x)*SL+.3&&py>=RH-Math.abs(x)*SL+.3)){RP[j]=(rnd()-.5)*90;RP[j+2]=(rnd()-.5)*100;y=42+rnd()*6}
RP[j+1]=y;const q=i*6;rpos[q]=RP[j];rpos[q+1]=y;rpos[q+2]=RP[j+2];rpos[q+3]=RP[j]+tl;rpos[q+4]=y+1.1;rpos[q+5]=RP[j+2]}
rg.attributes.position.needsUpdate=true;lvl=Math.min(1,lvl+dt*.012)}else lvl=Math.max(.05,lvl-dt*.002);
tw.scale.y=lvl;tw.position.y=-3+lvl*2.7;
dots.forEach(o=>{o.visible=rainOn;if(!rainOn)return;const p=o.userData.p;o.userData.u=(o.userData.u+dt*.07)%1;let s=o.userData.u*p.len;
for(let i=1;i<p.length;i++){const sl=Math.hypot(p[i][0]-p[i-1][0],p[i][2]-p[i-1][2]);if(s<=sl){const f=s/sl;o.position.set(p[i-1][0]+(p[i][0]-p[i-1][0])*f,-.9,p[i-1][2]+(p[i][2]-p[i-1][2])*f);break}s-=sl}});
for(const k of['az','pol','dist'])C[k]+=(G[k]-C[k])*Math.min(1,dt*5);for(let i=0;i<3;i++)C.t[i]+=(G.t[i]-C.t[i])*Math.min(1,dt*5);
cam.position.set(C.t[0]+C.dist*Math.sin(C.pol)*Math.sin(C.az),C.t[1]+C.dist*Math.cos(C.pol),C.t[2]+C.dist*Math.sin(C.pol)*Math.cos(C.az));cam.lookAt(C.t[0],C.t[1],C.t[2]);
if(fr%10==0)$('hud').textContent='Tank '+Math.round(lvl*100)+'% · Cover '+Math.round(cov*100)+'% · '+(rainOn?'Raining':'Dry')+' · Light ~'+Math.round(100-15*ease(cl(cov/.6,0,1)))+'% (assumed 85% film)'+droneHud()+sensHud();
ren.render(scene,cam)}

/* lifecycle: render only while visible, free GPU memory on unmount */
const start=()=>{if(raf||disposed)return;last=performance.now();raf=requestAnimationFrame(loop)};
const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0};
const sync=()=>{(inView&&!document.hidden)?start():stop()};
const io=new IntersectionObserver(([e])=>{inView=e.isIntersecting;sync()});io.observe(host);
document.addEventListener('visibilitychange',sync);
sync();
return()=>{disposed=true;stop();io.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',sync);
real.traverse(o=>{if(o.geometry)o.geometry.dispose();const m=o.material;if(m)(Array.isArray(m)?m:[m]).forEach(x=>{if(x.map)x.map.dispose();x.dispose()})});
ren.dispose();ren.forceContextLoss();cv.remove();R.ColorManagement.enabled=prevCM}
}
