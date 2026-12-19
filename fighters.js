window.TitleBout=(()=>{
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Y=V(0,1),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>{t=clamp(t);return t*t*(3-2*t)};
const profiles={volkan:[0xc68155,0x191619,.065,1],taepung:[0x965c40,0xd8c59a,.025,.94],iron:[0xb97652,0x39231d,.012,1.12],guard:[0x72402e,0x171316,.038,1.09],viper:[0xbf825e,0x24191b,.082,.96]};
const mats=new Map(),geos=new Map();
function group(parent,x=0,y=0,z=0){let g=new THREE.Group();parent.add(g);g.position.set(x,y,z);return g}
function mesh(parent,geo,c,x=0,y=0,z=0){
 if(!mats.has(c))mats.set(c,new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),roughness:.68,metalness:.02,side:THREE.DoubleSide}));
 const m=new THREE.Mesh(geo,mats.get(c));m.userData.rgb=c;parent.add(m);m.position.set(x,y,z);return m;
}
function oval(p,c,x,y,z,a,b,d){if(!geos.has('ball'))geos.set('ball',new THREE.SphereGeometry(1,12,9));const m=mesh(p,geos.get('ball'),c,x,y,z);m.scale.set(a,b,d);return m}
// Cross sections run upward along each anatomical segment. Radii are sagittal and lateral.
function loft(p,c,rows,n=16){
 const key=JSON.stringify(rows)+n;
 if(!geos.has(key)){
 const verts=[],idx=[];
 rows.forEach(([y,a,b,x=0],j)=>{for(let i=0;i<n;i++){
 const t=i*Math.PI*2/n;verts.push(x+a*Math.cos(t),y,b*Math.sin(t));if(j){const k=(j-1)*n+i,l=(j-1)*n+(i+1)%n;idx.push(k,k+n,l,l,k+n,l+n)}
 }});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setIndex(idx);g.computeVertexNormals();geos.set(key,g)}
 return mesh(p,geos.get(key),c);
}
function limb(p,c,length,rows){return loft(p,c,rows.map(([t,a,b,x])=>[t*length,a,b,x]),12)}
function build(parent,cd,side){
 const [skin,hair,cut,broad]=profiles[cd.id],band=side===1?0xdb283b:0x2672dc,black=0x171920;
 const root=group(parent);root.scale.setScalar(cd.scale);root.rotation.y=side===1?0:Math.PI;
 const pelvis=group(root),body=group(pelvis),head=group(body,.073,.706);
 loft(body,skin,[[-.078,.094,.12],[.01,.12,.148],[.109,.114,.131],[.207,.116,.144],[.31,.135,.18],[.41,.143,.204],[.49,.114,.214],[.537,.091,.165],[.58,.074,.083],[.63,.062,.058]].map(([y,a,b])=>[y,a,b*broad]));
 // The neck bridges both the shoulder girdle and the base of the skull throughout rotation.
 oval(body,skin,.037,.587,0,.089,.139,.087);
 for(let s of [-1,1]){
 oval(body,skin,.092,.409,s*.095*broad,.065,.072,.108*broad);
 oval(body,skin,.008,.512,s*.103,.082,.049,.112).rotation.x=s*.23;
 for(let j=0;j<3;j++)oval(body,skin,.094+.006*j,.157+j*.071,s*.045,.021,.038,.045);
 }
 loft(head,skin,[[-.133,.018,.028,.065],[-.119,.069,.061,.035],[-.072,.1,.086,.013],[-.002,.109,.096],[.054,.103,.097,-.006],[.095,.079,.08,-.012],[.122,.02,.018,-.014]]);
 const cap=group(head,0,.046,0);loft(cap,hair,[[-.015,.109,.098,-.008],[.02,.105,.1,-.008],[.063+cut*.55,.083,.082,-.016],[.077+cut*.7,.037,.05,-.02],[.08+cut*.7,0,0,-.02]]);
 oval(head,hair,-.077,.015,0,.046,.079,.085);
 if(cd.id==='volkan'||cd.id==='viper')for(let j=-2;j<=2;j++)oval(head,hair,.015,.118,j*.03,.087,.032,.03).rotation.z=.18;
 for(const s of [-1,1]){
 oval(head,skin,-.018,-.031,s*.093,.024,.037,.014);
 const brow=oval(head,hair,.096,.008,s*.045,.014,.009,.035);brow.rotation.x=-s*.21;
 oval(head,0xead8c5,.097,-.009,s*.045,.012,.006,.021);
 oval(head,0x181318,.107,-.01,s*.048,.007,.007,.011);
 }
 oval(head,skin,.104,-.035,0,.027,.035,.019).rotation.z=.23;
 oval(head,0x63342b,.107,-.084,0,.007,.006,.034);
 if(cd.id==='iron'||cd.id==='guard')loft(head,hair,[[-.154,.01,.02,.047],[-.127,.076,.073,.036],[-.097,.093,.084,.022],[-.078,.081,.083,.016]]);
 loft(pelvis,black,[[-.128,.115,.16],[-.055,.14,.18],[.046,.14,.167],[.06,.14,.167]]);
 loft(pelvis,band,[[.018,.144,.175],[.064,.144,.175]]);
 const limbs=[];
 for(let s of [-1,1]){
 const thigh=group(root),shin=group(root),foot=group(root),arm=group(body),fore=group(body),hand=group(body);
 limb(thigh,skin,.462,[[0,.077,.074],[.19,.088,.088],[.47,.108,.094],[.79,.114,.106],[1,.094,.087]]);
 limb(thigh,black,.462,[[.41,.12,.106],[.73,.132,.119],[1,.115,.106]]);
 limb(thigh,band,.462,[[.4,.121,.107],[.46,.123,.11]]);
 oval(thigh,band,0,.316,s*.11,.048,.112,.012).rotation.z=.28;
 oval(thigh,skin,.024,0,0,.064,.073,.067);
 limb(shin,skin,.446,[[0,.043,.039],[.18,.046,.044],[.4,.056,.056,-.008],[.67,.078,.069,-.016],[.81,.075,.068,-.012],[1,.063,.064]]);
 oval(foot,skin,.056,-.036,0,.126,.042,.058);oval(foot,skin,.01,-.009,0,.064,.057,.048);
 for(let j=0;j<5;j++)oval(foot,skin,.165-.005*j,-.052,s*(j-2)*.021,.031,.021,.012);
 oval(arm,skin,0,0,0,.091,.092,.096);
 limb(arm,skin,.319,[[0,.076,.075],[.23,.084,.078],[.49,.079,.074],[.8,.054,.055],[1,.051,.051]]);
 oval(fore,skin,0,0,0,.054,.055,.055);
 limb(fore,skin,.329,[[0,.052,.05],[.23,.069,.059],[.55,.055,.05],[.85,.039,.038],[1,.037,.038]]);
 limb(fore,0xece8de,.329,[[.68,.053,.05],[.93,.051,.049]]);
 limb(fore,band,.329,[[.85,.055,.054],[.95,.055,.053]]);
 oval(hand,black,.005,.006,0,.086,.084,.075);oval(hand,0x282b34,.043,.02,0,.055,.069,.078);
 oval(hand,black,.03,-.033,-s*.049,.051,.04,.038);oval(hand,band,.063,.045,0,.025,.014,.061);
 limbs.push({s,arm,fore,hand,thigh,shin,foot});
 }
 return {root,pelvis,body,head,limbs,cd,side,broad};
}
function link(node,a,b){node.position.copy(a);node.quaternion.setFromUnitVectors(Y,b.clone().sub(a).normalize())}
function joint(a,b,u,v,pole){
 const axis=b.clone().sub(a),d=clamp(axis.length(),Math.abs(u-v)+.001,u+v-.0001);axis.normalize();b.copy(a).addScaledVector(axis,d);
 const k=(d*d+u*u-v*v)/(2*d);pole.addScaledVector(axis,-axis.dot(pole)).normalize();
 return a.clone().addScaledVector(axis,k).addScaledVector(pole,Math.sqrt(Math.max(0,u*u-k*k)));
}
function pose(m,f,op,t,intro){
 const {root,pelvis,body,head,side,cd}=m,walk=intro>=3&&intro<6,step=intro>=6&&intro<9;
 const u=clamp((intro-3)/3),v=clamp((intro-6)/2.25),pace=u*Math.PI*6;
 const entry=walk?1.38*(1-u):0,advance=step?1-ease(v):walk?1:0;
 const strike=f.attack,amt=f.extension||0,wind=f.wind||0,duck=f.rig.currentPose==='duck'?1:0;
 const hurt=clamp(f.recoilAmt||0),ko=f.ko?ease(f.koProg):0,roll=f.dodgeHold==='roll'||f.dodge==='roll';
 const lead=f.stance==='left'?1:-1,beat=Math.sin(t*4.4+side),shift=(f.weaveActive?Math.cos(f.weaveProg*Math.PI)*.19:0);
 const x=-.47-advance*.39-entry+.062*amt-.039*wind-.055*hurt;
 const height=.867+.009*beat-.13*duck-.035*wind-.37*ko+(walk?.027*Math.abs(Math.sin(pace)):0);
 pelvis.position.set(x,height,shift*.42);pelvis.rotation.y=-lead*.12;
 body.rotation.order='ZXY';body.rotation.z=-.125-.20*amt+.11*wind+.21*hurt-.36*duck+.78*ko;
 body.rotation.x=shift+(roll?-.18:0);body.rotation.y=.12*lead+(strike==='jab'?lead:-lead)*amt*.44;
 const target=(op.stats.scale*(1.58-(op.rig.currentPose==='duck'?.25:0)))/cd.scale;
 head.rotation.z=clamp(Math.atan2(target-height-.69,.76)-body.rotation.z-.06,-.44,.43);
 head.rotation.y=-body.rotation.y-pelvis.rotation.y-side*.085;head.rotation.x=-body.rotation.x*.6;
 root.updateMatrixWorld(true);
 for(const l of m.limbs){
 const {s,thigh,shin,foot,arm,fore,hand}=l,front=s===lead;
 const hip=V(x,height,s*.094+shift*.42);
 const footPos=V(front?-.133/cd.scale-advance*.5:-.785-advance*.32,.078,front?-side*.086:s*.19);
 if(walk){const b=ease((u-.85)/.15);footPos.x=(x+Math.cos(pace)*s*.225)*(1-b)+footPos.x*b;footPos.y+=Math.max(0,s*Math.sin(pace))*.135*(1-b)}
 if(step&&front)footPos.y+=Math.min(1,Math.sin(v*Math.PI)*1.45)*.34;
 
 const maxY=Math.sqrt(Math.max(.001,.907**2-(hip.x-footPos.x)**2-(hip.z-footPos.z)**2))+footPos.y;
 if(hip.y>maxY){pelvis.position.y=Math.min(pelvis.position.y,maxY);hip.y=maxY;}
 const knee=joint(hip,footPos,.462,.446,V(1,0,s*.2));link(thigh,knee,hip);link(shin,footPos,knee);foot.position.copy(footPos);foot.rotation.y=-s*(front?.09:.48);
 const base=V(.006,.46,s*.202*m.broad),glove=V(front?.33:.24,.54+beat*.009,s*.126);
 if(walk)glove.set(.22+s*.13*Math.sin(pace),.08+.05*Math.cos(pace),s*.23);
 if(f.celebrate)glove.set(.08,1.06,s*.29);
 if(f.ko)glove.set(.25,.02,s*.29);
 if(f.parryTimer>0)glove.set(.4,.65,s*.079);
 if(strike&&(front===(strike==='jab'||strike==='hook'))){
 const dest=V(.265*side*op.stats.scale,strike==="body"?op.stats.scale*1.03:op.stats.scale*1.55,0);
 body.worldToLocal(dest);dest.z+=s*(strike==='hook'?.21*Math.sin(amt*Math.PI):.03);
 if(strike==='uppercut')glove.y-=.32*wind;
 glove.x-=.1*wind;glove.lerp(dest,amt);
 }
 const elbow=joint(base,glove,.319,.329,V(-.28,-1,s*(strike==='hook'?.92:.24)));
 link(arm,base,elbow);link(fore,elbow,glove);hand.position.copy(glove);
 }
 root.updateMatrixWorld(true);
}
return {build,pose};
})();
