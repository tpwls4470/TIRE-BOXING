window.FightSkin=(()=>{
 const maps=new Map(),faceBounds={guard:[178,33,232,106],viper:[84,13,152,112],volkan:[116,13,181,103],iron:[116,14,184,113],taepung:[131,4,185,74]};
 function load(key,src){
  const image=new Image(),map=new THREE.Texture(image),asset={image,map};maps.set(key,asset);
  map.encoding=THREE.sRGBEncoding;map.minFilter=THREE.LinearFilter;map.generateMipmaps=false;
  image.onload=()=>{const c=document.createElement('canvas');c.width=image.width;c.height=image.height;const ctx=c.getContext('2d');ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,c.width,c.height),d=pixels.data;
  // Extend the profile edge under the narrow rim of the cheek and chin.
  if(faceBounds[key]){
   const [l,t,r,b]=faceBounds[key];
   for(let y=t;y<=b;y++){
    const opaque=[];
    for(let x=l;x<=r;x++)if(d[4*(y*c.width+x)+3]>208)opaque.push(x);
    if(!opaque.length)continue;
    for(let x=l;x<=r;x++)if(d[4*(y*c.width+x)+3]<208){
      const nearest=opaque.reduce((a,b)=>Math.abs(b-x)<Math.abs(a-x)?b:a);
      d.copyWithin(4*(y*c.width+x),4*(y*c.width+nearest),4*(y*c.width+nearest)+4);
    }
   }
   ctx.putImageData(pixels,0,0);map.image=c;
  }
  asset.data=d;map.needsUpdate=true;window.dispatchEvent(new Event('skinready'))};image.src=src;
 }
 function init(paths){load('body','assets/arena/anatomy.webp');for(const [key,src] of Object.entries(paths))load(key,src)}
 const skins=new Map(),tints={volkan:[1.09,1.04,1.02],iron:[1.02,.98,.98],taepung:[.82,.82,.83],guard:[.66,.6,.58],viper:[1.05,1.01,.99]};
 function dress(m,id,coords,face=false,plain=false){
  const asset=maps.get(face?id:'body'),tint=face||plain?[1,1,1]:tints[id];
  const key=[id,face,plain].join('/');if(!skins.has(key))skins.set(key,new THREE.MeshBasicMaterial({map:asset.map,color:new THREE.Color(...tint.map(v=>v**2.2)),side:THREE.DoubleSide,toneMapped:false}));
  m.material=skins.get(key);m.userData.skin={asset,tint};
  const geo=m.geometry.clone(),p=geo.attributes.position,uv=[];
  for(let i=0;i<p.count;i++){const [x,y]=coords(p.getX(i),p.getY(i),p.getZ(i),i);uv.push(x,1-y)}
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));m.geometry=geo;return m
 }
 function head(parent,id,side){
  const [left,top,right,bottom]=faceBounds[id],im=maps.get(id).image;
  const sizes={guard:[384,512],viper:[229,610],volkan:[268,583],iron:[273,605],taepung:[260,445]};
  const [w,h]=sizes[id],verts=[],uv=[],idx=[],N=32;
  const rows=[
  [0,.023,.031,.037,.48,.59],[.025,.04,.047,.035,.35,.75],
  [.09,.055,.059,.031,.29,.85],[.18,.069,.071,.014,.17,.86],
  [.245,.082,.077,.004,.085,.91],[.302,.09,.08,.001,.048,.935],
  [.35,.092,.081,.0,.036,.964],[.4,.095,.083,-.003,.035,.968],
  [.47,.098,.085,-.006,.035,.972],[.56,.101,.087,-.007,.04,.97],
  [.68,.103,.089,-.008,.04,.956],[.78,.1,.087,-.008,.068,.934],
  [.86,.093,.081,-.01,.099,.897],[.93,.073,.064,-.013,.17,.81],
  [.98,.04,.038,-.015,.3,.67],[1,.003,.003,-.015,.47,.55]];
  rows.forEach(([t,rx,rz,x0,L,R],j)=>{for(let i=0;i<N;i++){
    const a=i*2*Math.PI/N,c=Math.cos(a),s=Math.sin(a),nose=.012*Math.exp(-(((t-.36)/.09)**2))*Math.max(0,c)**18;
    verts.push(x0+c*rx+nose,-.126+t*(id==='iron'?.27:.255),s*rz);
    uv.push((left+(right-left)*(L+(R-L)*(.5+.5*c)))/w,1-(bottom-(bottom-top)*(.025+.95*t))/h);
    if(j){const k=(j-1)*N+i,l=(j-1)*N+(i+1)%N;idx.push(k,k+N,l,l,k+N,l+N)}
  }});
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(idx);geo.computeVertexNormals();
  const m=new THREE.Mesh(geo);parent.add(m);dress(m,id,(x,y,z,i)=>[uv[i*2],1-uv[i*2+1]],true);
 }
 function section(m,id,rows,plain=false){
  return dress(m,id,(x,y,z,i)=>{
   const f=Math.min(1,Math.max(0,(y-rows[0][0])/(rows[rows.length-1][0]-rows[0][0]))),k=f*(rows.length-1),j=Math.min(rows.length-2,Math.floor(k)),q=k-j;
   const blend=n=>rows[j][n]*(1-q)+rows[j+1][n]*q;
   return [(blend(1)+Math.max(-1,Math.min(1,x/blend(4)))*blend(2))/512,blend(3)/512]
  },false,plain)
 }
 function sculptColor(id,x,y,z,w){
  const body=maps.get('body'),face=maps.get(id);
  if(!body?.data||!face?.data)return null;
  const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
  function pixel(asset,u,v){const im=asset.image,ix=clamp(Math.round(u*im.width),0,im.width-1),iy=clamp(Math.round(v*im.height),0,im.height-1),k=4*(iy*im.width+ix);return Array.from(asset.data.subarray(k,k+3));}
  // Project anterior skin onto the sculpt; the lateral/back region uses a separate side reference.
  const yy=clamp(209-y*230,83,208),width=24+Math.sin(clamp(y/.52,0,1)*Math.PI)*18;
  const frontal=pixel(body,(154+clamp(z/.19,-.93,.93)*width)/512,yy/512);
  const lateral=pixel(body,(376+clamp(x/.15,-.85,.85)*12)/512,yy/512);
  let f=smooth((x+.07)/.18),c=lateral.map((v,i)=>(v+(frontal[i]-v)*f)*tints[id][i]);
  if(w.arm){const t=clamp((.46-y)/.63,0,1),a=pixel(body,(373+clamp(x/.12,-.9,.9)*9)/512,(107+t*109)/512);c=c.map((v,i)=>v+(a[i]*tints[id][i]-v)*w.arm);}
  if(y>.568){
   const [l,t,r,b]=faceBounds[id],h=clamp((y-.565)/.315,0,1),front=clamp((x-.075)/.095,-1,1),u=.5+.43*front;
   const k=smooth((y-.579)/.063),src=pixel(face,(l+(r-l)*u)/face.image.width,(b-(b-t)*h)/face.image.height);
   c=c.map((v,i)=>v+(src[i]-v)*k);
  }
  return c;
 }
 return {init,head,section,dress,sculptColor};
})();
window.CrowdLive=(()=>{
 const atlas=new Image(),people=[];
 atlas.onload=()=>{
  const scale=atlas.width/600;
  const cuts=[[0,0,213,198],[216,0,411,198],[413,0,600,198],[0,200,216,400],[218,200,406,400],[410,200,600,400]];
  const arms=[[[49,112,0,0,77,108],[171,111,145,0,213,103]],[[36,103,0,0,75,97]],[],[[39,139,0,0,73,131],[180,139,149,0,216,136]],[],[[36,130,0,0,61,106]]];
  for(let i=0;i<6;i++){
   const [x,y,X,Y]=cuts[i],c=document.createElement('canvas');c.width=(X-x)*scale;c.height=(Y-y)*scale;
   const g=c.getContext('2d');g.drawImage(atlas,-x*scale,-y*scale);
   const im=g.getImageData(0,0,c.width,c.height),d=im.data;
   for(let a=0;a<d.length;a+=4){let excess=d[a+1]-Math.max(d[a],d[a+2]);if(excess>18){d[a+3]=Math.max(0,255-(excess-18)*3.8);d[a+1]=Math.min(d[a+1],Math.max(d[a],d[a+2])+5)}}
   g.putImageData(im,0,0);
   const fade=g.createLinearGradient(0,c.height*.84,0,c.height);
   fade.addColorStop(0,'white');fade.addColorStop(1,'transparent');
   g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over';
   const parts=arms[i].map(([ax,ay,l,t,r,b])=>{
    const arm=document.createElement('canvas');arm.width=c.width;arm.height=c.height;const h=arm.getContext('2d');
    h.drawImage(c,l*scale,t*scale,(r-l)*scale,b*scale,l*scale,t*scale,(r-l)*scale,b*scale);
    g.clearRect(l*scale,0,(r-l)*scale,(b-13)*scale);
    return {arm,x:ax*scale,y:(b-8)*scale};
   });
   people.push({c,parts});
  }
 };
 atlas.src='assets/arena/supporters.webp';
 function draw(canvas,t){
  const w=innerWidth,h=innerHeight;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const g=canvas.getContext('2d');g.clearRect(0,0,w,h);if(people.length<6)return;
  const shade=g.createLinearGradient(0,0,0,h);shade.addColorStop(0,"#05081445");shade.addColorStop(.54,"#080816ed");shade.addColorStop(1,"#060911");g.fillStyle=shade;g.fillRect(0,0,w,h);
  for(let row=0;row<2;row++){
   const size=h*[.41,.69][row],spacing=size*.84;
   for(let i=-2;i<w/spacing+2;i++){
    const j=i+20+row*7,idx=[[4,1,5,2,3,0],[3,0,4,1,5,2],[1,5,3,0,2,4]][row][(i+12)%6],{c,parts}=people[idx];
    const phase=j*2.39+t*(5.2+(j%5)*.74),jump=Math.max(0,Math.sin(phase)),s=size/c.height;
    const x=(i+[.38,.7,.22][row])*spacing+(t-1.5)*size*.096,y=h*[.65,1.12][row]-jump*size*.10;
    g.save();g.translate(x,y);g.rotate(.066*Math.sin(phase*.61));g.scale(s*(j%2?1:-1),s);g.translate(-c.width/2,-c.height);
    g.globalAlpha=1;g.drawImage(c,0,0);
    for(let k=0;k<parts.length;k++){const a=parts[k];g.save();g.translate(a.x,a.y);g.rotate(.156*Math.sin(phase+k*2.7));g.drawImage(a.arm,-a.x,-a.y);g.restore()}
    g.restore();
   }
  }
  const grad=g.createLinearGradient(0,0,w,0);grad.addColorStop(0,'#94001945');grad.addColorStop(.45,'#120e1411');grad.addColorStop(1,'#0643bf55');g.fillStyle=grad;g.fillRect(0,0,w,h);
 }
 return {draw}
})();
