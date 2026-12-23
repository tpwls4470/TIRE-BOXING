// Shared, watertight Blender sculpt. Bind to anatomical joints with continuous skin weights.
window.FusedAthlete=(()=>{
const V=(x,y,z)=>new THREE.Vector3(x,y,z),clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
const armBind=s=>{let a=V(.006,.449,s*.176),b=a.clone().add(V(.035,-.260,s*.181).normalize().multiplyScalar(.319)),c=b.clone().add(V(.036,-.294,s*.145).normalize().multiplyScalar(.329));return {a,b,c}};
const bind=[armBind(-1),armBind(1)];
let data=null;
function build(parent,id,skin,broad){
 const raw=window.ATHLETE_MESH;
 if(!data){let bytes=Uint8Array.from(atob(raw),c=>c.charCodeAt(0)),n=new DataView(bytes.buffer).getUint16(0,true),np=new Int16Array(bytes.buffer,2,n*3);
 data={p:Float32Array.from(np,x=>x/20000),i:new Uint16Array(bytes.buffer,2+n*6)};}
 const p=data.p,geo=new THREE.BufferGeometry(),pos=new THREE.BufferAttribute(p.slice(),3).setUsage(THREE.DynamicDrawUsage),rgb=new Float32Array(p.length),colors=new Float32Array(p.length);
 geo.setAttribute('position',pos);const indices=[];for(let k=0;k<data.i.length;k+=3){const a=data.i[k],b=data.i[k+1],c=data.i[k+2];if(Math.min(p[a*3+1],p[b*3+1],p[c*3+1])<.641)indices.push(a,b,c);}geo.setIndex(indices);geo.setAttribute('color',new THREE.BufferAttribute(colors,3));geo.setAttribute('srgb',new THREE.BufferAttribute(rgb,3));geo.computeVertexNormals();
 const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:0,side:THREE.FrontSide});
 const mesh=new THREE.Mesh(geo,mat);mesh.frustumCulled=false;parent.add(mesh);
 const weights=[];
 for(let i=0;i<p.length;i+=3){
  let x=p[i],y=p[i+1],z=p[i+2],s=z<0?0:1,B=bind[s],q=V(x,y,z);
  let u=q.clone().sub(B.a).dot(B.b.clone().sub(B.a).normalize())/.319;
  let arm=smooth((Math.abs(z)-.139)/.125)*smooth((.57-y)/.11);
  // Underarm vertices blend into the rib cage; the elbow shares the same surface.
  if(Math.abs(z)>.27||y<.12&&Math.abs(z)>.22)arm=1;
  const fore=smooth((u-.82)/.36),head=smooth((y-.535)/.105);
  weights.push({s,arm,fore,head});
 }
 function paint(){
  let base=new THREE.Color(skin);
  for(let i=0;i<p.length;i+=3){
   const x=p[i],y=p[i+1],z=p[i+2],w=weights[i/3],sample=FightSkin.sculptColor(id,x,y,z,w);
   for(let j=0;j<3;j++){
    let v=sample?sample[j]/255:[base.r,base.g,base.b][j];rgb[i+j]=v;colors[i+j]=v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
   }
  }
  geo.attributes.color.needsUpdate=true;geo.attributes.srgb.needsUpdate=true;
 }
 paint();window.addEventListener('skinready',paint);
 const v=V(0,0,0),a=V(0,0,0),b=V(0,0,0),c=V(0,0,0),h=V(0,0,0);
 const q1=[new THREE.Quaternion(),new THREE.Quaternion()],q2=[new THREE.Quaternion(),new THREE.Quaternion()];
 const A=V(0,0,0),B=V(0,0,0);
 function pose(head,arms){
  for(let s=0;s<2;s++){let K=bind[s],L=arms[s];q1[s].setFromUnitVectors(A.subVectors(K.b,K.a).normalize(),B.subVectors(L.b,L.a).normalize());q2[s].setFromUnitVectors(A.subVectors(K.c,K.b).normalize(),B.subVectors(L.c,L.b).normalize());}
  for(let i=0;i<p.length;i+=3){
   const w=weights[i/3],K=bind[w.s],L=arms[w.s];
   v.fromArray(p,i);a.copy(v);a.z*=broad;
   if(w.head){h.copy(a).sub(head.position).applyQuaternion(head.quaternion).add(head.position);a.lerp(h,w.head);}
   if(w.arm){b.copy(v).sub(K.a).applyQuaternion(q1[w.s]).add(L.a);c.copy(v).sub(K.b).applyQuaternion(q2[w.s]).add(L.b);b.lerp(c,w.fore);a.lerp(b,w.arm);}
   pos.setXYZ(i/3,a.x,a.y,a.z);
  }
  pos.needsUpdate=true;geo.computeVertexNormals();
 }
 return {mesh,pose,dispose(){window.removeEventListener('skinready',paint);geo.dispose();mat.dispose()}};
}
return {build}
})();
