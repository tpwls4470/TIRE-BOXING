/* Rigid neck articulation and depth for original photo poses. */
window.Ringside=(()=>{
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), cache=new Map(),depths=new Map();
 function eye(f){
  const r=f.rig,p=r.currentPose,d=window.TIRE_FOOT_ANCHORS[f.charId][p]||window.TIRE_FOOT_ANCHORS[f.charId].idle,h=2.04*f.stats.scale;
  return {x:r.anchor.position.x+r.facing*(d[6]-d[0]+.046)*h*d[2],y:(d[3]-d[7]-.012)*h};
 }
 function track(f,opp,dt){
  const a=eye(f),b=eye(opp),r=f.rig;
  const tilt=Math.atan2(a.y-b.y,Math.max(.68,Math.abs(a.x-b.x)));
  const rest={volkan:.13,taepung:.10,iron:.07,guard:.09,viper:.1}[f.charId]||0;
  const desired=['hurt','ko','win'].includes(r.currentPose)?0:clamp(tilt*.77-rest,-.32,.29);
  r.gaze=(r.gaze||0)+(desired-(r.gaze||0))*(1-Math.exp(-dt*20));
 }
 function face(im,d,angle){
  if(!im?.naturalWidth||!angle)return im;
  const k=im.src+':'+Math.round(angle*36);
  if(cache.has(k))return cache.get(k);
  const c=document.createElement('canvas'),w=c.width=im.naturalWidth,h=c.height=im.naturalHeight,g=c.getContext('2d');
  const x=d[6]*w,y=d[7]*h,py=y+.054*h;
  g.drawImage(im,0,0);
  function mask(){g.beginPath();g.ellipse(x,y,.069*h,.081*h,0,0,Math.PI*2)}
  g.globalCompositeOperation='destination-out';mask();g.fill();g.globalCompositeOperation='source-over';
  g.translate(x,py);g.rotate(Math.round(angle*36)/36);g.translate(-x,-py);mask();g.clip();g.drawImage(im,0,0);
  if(cache.size>36)cache.delete(cache.keys().next().value);cache.set(k,c);return c;
 }
 function volume(im){
  if(!im?.naturalWidth)return null;
  if(depths.has(im.src))return depths.get(im.src);
  const c=document.createElement('canvas');c.width=73;c.height=97;
  const g=c.getContext('2d');g.drawImage(im,0,0,73,97);
  const rgba=g.getImageData(0,0,73,97).data,z=new Float32Array(73*97);
  for(let i=0;i<z.length;i++)if(rgba[i*4+3]>80)z[i]=1+Math.min(z[i-1]||0,z[i-73]||0);
  for(let i=z.length-1;i>=0;i--)z[i]=Math.min(z[i],1+Math.min(z[i+1]||0,z[i+73]||0));
  for(let i=0;i<z.length;i++)z[i]=.033*Math.sqrt(z[i]);
  depths.set(im.src,z);return z;
 }
 function shape(r,info,lean,lift){
  const pos=r.plane.geometry.attributes.position,z=volume(r.mat.map?.image),h=r.plane.scale.y,wide=r.plane.scale.x;
  const ax=info[6],ay=info[7]+.054,theta=r.gaze||0,co=Math.cos(theta),si=Math.sin(theta);
  for(let i=0;i<pos.count;i++){
   const x=i%73/72,y=Math.floor(i/73)/96,dx=(x-ax)*info[2],dy=y-ay;
   const a=clamp((info[3]-y-.18)/.51,0,1),k=a*a*(3-2*a);
   const mask=clamp((.118-Math.hypot(dx,dy+.05))/.038,0,1);
   pos.setXYZ(i,x-.5+lean*k/wide+mask*((co-1)*dx-si*dy)/info[2],.5-y+lift*k/h-mask*(si*dx+(co-1)*dy),z?z[i]:0);
  }
  pos.needsUpdate=true;
 }
 function shade(g,x,y,rx,ry){
  g.save();g.translate(x,y);g.scale(rx,ry);
  const grad=g.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,'#050507ba');grad.addColorStop(1,'#05050700');g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore();
 }
 function tire(g,x,y,r,front){
  g.save();g.translate(x,y);g.scale(r,r);
  const a=front?0:Math.PI,b=a+Math.PI;
  if(!front)shade(g,0,.09,1.46,.52);
  for(let j=16;j>=0;j--){
   g.beginPath();g.ellipse(0,j*.012-.14,.91,.29,0,a,b);g.lineWidth=.24;g.strokeStyle=j===0?'#3b3b40':j<4?'#242529':'#101115';g.stroke();
  }
  g.lineWidth=.025;g.strokeStyle='#66676a';g.beginPath();g.ellipse(0,-.14,.81,.255,0,a,b);g.stroke();
  for(let i=0;i<44;i++){const t=a+Math.PI*i/44;g.beginPath();g.moveTo(.94*Math.cos(t),-.14+.3*Math.sin(t));g.lineTo(1.016*Math.cos(t+.019),-.13+.326*Math.sin(t+.019));g.lineTo(1.017*Math.cos(t+.019),-.05+.326*Math.sin(t+.019));g.strokeStyle='#0c0d10';g.stroke()}
  g.restore();
 }
 return {track,shape,face,eye,tire,shade};
})();
