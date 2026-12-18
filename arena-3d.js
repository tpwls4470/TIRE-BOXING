/* Tire Fight Championship: real-time low-poly articulated athlete and stadium meshes. */
(() => {
  'use strict';
  const V = (x=0,y=0,z=0) => new THREE.Vector3(x,y,z);
  const material = (color,roughness=.72,metalness=0) => new THREE.MeshStandardMaterial({color,roughness,metalness});
  const geo = {};
  function sphere() { return geo.sphere || (geo.sphere=new THREE.SphereGeometry(1,16,12)); }
  function oval(parent,mat,x,y,z,sx,sy,sz) {
    const o = new THREE.Mesh(sphere(),mat); o.position.set(x,y,z); o.scale.set(sx,sy,sz); parent.add(o); return o;
  }
  function box(parent,mat,x,y,z,sx,sy,sz) {
    const mesh = new THREE.Mesh(geo.box||(geo.box=new THREE.BoxGeometry(1,1,1)),mat);
    mesh.position.set(x,y,z); mesh.scale.set(sx,sy,sz); parent.add(mesh); return mesh;
  }
  // Smooth connected elliptical surfaces, sculpted from anatomical cross-sections.
  function profileGeo(rings,segments=24) {
    const p=[],uv=[],idx=[];
    rings.forEach(([y,rx,rz,zc=0],row)=>{
      for(let j=0;j<=segments;j++){
        const a=j/segments*Math.PI*2;
        p.push(Math.cos(a)*rx,y,Math.sin(a)*rz+zc);uv.push(j/segments,row/(rings.length-1));
        if(row<rings.length-1&&j<segments){const k=row*(segments+1)+j;idx.push(k,k+segments+1,k+1,k+1,k+segments+1,k+segments+2);}
      }
    });
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;
  }
  const torsoGeo=()=>geo.torso||(geo.torso=profileGeo([[0,.125,.10,-.01],[.05,.169,.115],[.12,.142,.114],[.20,.147,.109],[.29,.181,.135,.009],[.39,.213,.137,.005],[.47,.203,.112,-.008],[.52,.147,.093,-.012],[.56,.068,.063,-.014],[.57,.025,.025,-.014]]));
  const headGeo=()=>geo.head||(geo.head=profileGeo([[-.113,.018,.026,.020],[-.095,.056,.058,.022],[-.064,.078,.078,.011],[-.026,.092,.087,.0],[.028,.097,.091,-.004],[.073,.085,.081,-.010],[.105,.060,.059,-.014],[.124,.005,.008,-.020]],24));
  function limb(parent,mat,rings) {
    const mesh=new THREE.Mesh(profileGeo(rings,16),mat);parent.add(mesh);return mesh;
  }
  const up=V(0,1,0), tmp=V();
  function align(m,a,b){tmp.subVectors(b,a);m.position.copy(a);m.quaternion.setFromUnitVectors(up,tmp.clone().normalize());m.scale.y=tmp.length();}
  // Character identity is carried by physique, skin tone, jaw, hair, kit and head shape.
  let skinMap;
  function makeSkinMap(){if(skinMap)return skinMap;const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');const a=ctx.createImageData(128,128);let r=177;for(let i=0;i<a.data.length;i+=4){r=(r*1664525+1013904223)>>>0;const d=238+Math.floor((r/4294967296)*17);a.data[i]=d;a.data[i+1]=d;a.data[i+2]=Math.max(0,d-2);a.data[i+3]=255;}ctx.putImageData(a,0,0);skinMap=new THREE.CanvasTexture(c);skinMap.encoding=THREE.sRGBEncoding;return skinMap;}
  const people={
    volkan:{skin:0xbc805c,hair:0x191510,kit:0x151515,accent:0xc92235,width:1.01,head:1.00},
    taepung:{skin:0xd5a17e,hair:0x221b18,kit:0x16191c,accent:0x2665ac,width:.92,head:.96},
    iron:{skin:0x995e3f,hair:0x251912,kit:0x232527,accent:0xc6aa70,width:1.15,head:1.04},
    guard:{skin:0xb17b59,hair:0x342820,kit:0x242424,accent:0x6e848a,width:1.09,head:1.01},
    viper:{skin:0xc99570,hair:0x151715,kit:0x131719,accent:0x508d57,width:.94,head:.95}
  };
  function createAthlete(facing,referee=false){
    const root=new THREE.Group(), body=new THREE.Group();root.add(body);
    const skin=material(0xc48a62,.67), darkSkin=material(0x8e5c43,.81), lips=material(0x92594c,.78),
      hair=material(0x211913,.9), eyes=material(0xddd6c9,.6), pupil=material(0x302821,.6),
      kit=material(0x17191c,.78), stripe=material(0xd52b35,.62), glove=material(0x17191c,.39), wrap=material(0xe8e5dd,.86), sole=material(0x222222,.86);
    skin.map=makeSkinMap();
    const torso=new THREE.Mesh(torsoGeo(),referee?kit:skin); body.add(torso);
    const chest=new THREE.Group();body.add(chest);
    // Shallow chest and abdominal relief, integrated with the torso rather than separated spheres.
    const pecs=[];
    if(!referee){
      for(const sign of [-1,1]){
        pecs.push(oval(chest,skin,sign*.087,.385,.100,.109,.067,.043));
        for(let row=0;row<3;row++)oval(chest,skin,sign*.047,.25-row*.057,.102,.043,.027,.013);
      }
      oval(chest,darkSkin,0,.105,.111,.006,.008,.002);
    }else{
      box(chest,wrap,-.091,.41,.125,.055,.028,.006);
      box(chest,stripe,-.091,.41,.13,.046,.020,.006);
    }
    const pelvis=new THREE.Group();root.add(pelvis);
    const shorts=new THREE.Mesh(profileGeo([[0,.122,.092],[.05,.155,.109],[.125,.165,.111],[.18,.148,.099],[.205,.142,.099]],20),kit);pelvis.add(shorts);
    const waist=new THREE.Mesh(profileGeo([[.18,.151,.105],[.20,.148,.105],[.225,.144,.101]],20),stripe);pelvis.add(waist);
    const belt=new THREE.Group();pelvis.add(belt);belt.visible=false;
    const gold=material(0xe4ba58,.32,.65);const black=material(0x17130e,.65);
    box(belt,black,0,.202,.099,.33,.095,.035);oval(belt,gold,0,.204,.12,.085,.055,.015);
    box(belt,gold,-.098,.205,.12,.044,.05,.01);box(belt,gold,.098,.205,.12,.044,.05,.01);
    const neck=oval(body,skin,0,.542,-.008,.065,.075,.063);
    const head=new THREE.Group();head.position.set(0,.659,.003);body.add(head);
    head.add(new THREE.Mesh(headGeo(),skin));
    // Small human facial landmarks, no exaggerated eyes or ball-like head.
    for(const sign of [-1,1]){
      oval(head,skin,sign*.092,-.015,-.007,.019,.033,.016);
      oval(head,darkSkin,sign*.103,-.015,.001,.006,.018,.007);
      oval(head,darkSkin,sign*.037,.012,.073,.029,.012,.010);
      oval(head,eyes,sign*.036,.012,.080,.018,.0062,.0045);
      oval(head,pupil,sign*.035,.012,.084,.0063,.0063,.0028);
      const brow=oval(head,hair,sign*.039,.029,.074,.024,.0047,.004);brow.rotation.z=-sign*.13;
      oval(head,skin,sign*.036,-.005,.077,.031,.010,.014);
    }
    oval(head,skin,0,-.008,.087,.020,.037,.025);
    oval(head,skin,0,-.028,.101,.026,.012,.019);
    oval(head,darkSkin,-.012,-.033,.108,.007,.004,.002);
    oval(head,darkSkin,.012,-.033,.108,.007,.004,.002);
    oval(head,lips,0,-.058,.080,.028,.005,.009);
    oval(head,skin,0,-.076,.069,.037,.018,.018);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(1,24,12,0,Math.PI*2,0,Math.PI*.54),hair);
    cap.scale.set(.101,.106,.096);cap.position.set(0,.025,-.009);head.add(cap);
    for(let i=0;i<5;i++){const lock=oval(head,hair,-.063+i*.028,.091,.017,.034,.032,.059);lock.rotation.z=-.22;}
    const arms=[],legs=[];
    for(const sign of [-1,1]){
      const shoulder=oval(body,referee?kit:skin,0,0,0,.073,.083,.073);
      const upper=limb(body,referee?kit:skin,[[0,.063,.062],[.18,.070,.065],[.43,.064,.060],[.72,.048,.044],[1,.043,.042]]);
      const elbow=oval(body,skin,0,0,0,.044,.044,.044);
      const fore=limb(body,skin,[[0,.045,.043],[.23,.052,.049],[.54,.045,.039],[.82,.034,.032],[1,.032,.030]]);
      const hand=new THREE.Group();body.add(hand);
      oval(hand,referee?skin:glove,0,0,.01,.048,.058,.069);
      if(!referee){
        oval(hand,glove,sign*.03,-.012,.033,.023,.034,.026);
        oval(hand,wrap,0,-.043,-.007,.039,.021,.039);
        oval(hand,stripe,0,-.041,.031,.029,.009,.005);
        for(let k=0;k<4;k++)oval(hand,glove,-.03+k*.02,.018,.048,.012,.022,.012);
      }
      arms.push({sign,shoulder,upper,elbow,fore,hand});
      const thigh=limb(root,kit,[[0,.101,.098],[.18,.104,.098],[.55,.095,.091],[1,.084,.08]]);
      const upperLeg=limb(root,referee?kit:skin,[[0,.060,.060],[.35,.073,.069],[.72,.087,.081],[1,.085,.079]]);
      const knee=oval(root,referee?kit:skin,0,0,0,.061,.064,.062);
      const shin=limb(root,referee?kit:skin,[[0,.061,.060],[.24,.070,.062],[.53,.062,.054],[.79,.041,.039],[1,.036,.034]]);
      const foot=oval(root,referee?sole:skin,0,0,0,.054,.044,.108);
      const trim=oval(root,stripe,0,0,0,.087,.017,.081);
      const ankles=oval(root,referee?sole:skin,0,0,0,.038,.045,.039);
      legs.push({sign,thigh,upperLeg,knee,shin,foot,trim,ankles});
    }
    let identity=people.volkan,stance='right';
    function apply(id,st){
      identity=people[id]||people.volkan;stance=st||'right';
      skin.color.setHex(referee?0xb18166:identity.skin);
      darkSkin.color.copy(skin.color).multiplyScalar(.57);
      lips.color.copy(skin.color).multiplyScalar(.69);
      hair.color.setHex(referee?0x332821:identity.hair);
      kit.color.setHex(referee?0x14181b:identity.kit);
      stripe.color.setHex(referee?0xc32d38:(facing<0?0x2466c2:0xc72536));
      head.scale.set(identity.head,identity.head,identity.head);
      torso.scale.x=referee?.94:identity.width;chest.scale.x=torso.scale.x;
    }
    const P=(x,y,z)=>V(x,y,z);
    function update(pose,f,clock,progress=0,lean=0,ceremony=false){
      const width=referee?.98:identity.width;
      const duck=pose==='duck'?.17:0;
      const hit=pose==='hurt'?1:0;
      const win=pose==='win';
      const ko=pose==='ko';
      const forward=referee?0: (facing===0?0:facing*.94);
      root.rotation.set(0,forward,ko?facing*1.17:0);
      root.position.set(0,ko?.28:0,0);
      let force=0;
      if(!referee&&['jab','straight','hook','uppercut','body'].includes(pose)) force=progress;
      const rear=stance==='left'?1:-1;
      const punchArm=pose==='jab'?-rear:rear;
      const breath=Math.sin(clock*2.8+(facing<0?1.85:0))*.010;
      body.position.set(0,.85-duck+breath,0);
      body.rotation.set(duck*.30-hit*.13,-punchArm*force*(pose==='hook'?.72:.30),-lean*.45);
      body.scale.set(1,1,1);
      head.rotation.set(-.10+(pose==='hurt'?-.34:0)+(pose==='duck'?.12:0),-punchArm*force*.11,hit*.12);
      pelvis.position.set(0,.67-duck,0);pelvis.rotation.y=body.rotation.y*.40;
      belt.visible=win&&ceremony&&!referee;
      for(const a of arms){
        const s=a.sign, shoulder=P(s*.196*width,.452,0);
        let elbow=P(s*.184,.245,.112), fist=P(s*.112,.49,.238);
        if(referee){
          elbow=P(s*.245,.20,.025);fist=P(s*.221,.018,.063);
          if(win&&s===1){elbow=P(s*.30,.43,.08);fist=P(s*.34,.74,.08);}
        }else if(win){
          elbow=P(s*.30,.57,.01);fist=P(s*.255,.82,.06);
        }else if(ko){
          elbow=P(s*.26,.22,.01);fist=P(s*.37,.08,-.04);
        }else if(pose==='parry'){
          elbow=P(s*.214,.30,.16);fist=P(s*.083,.52,.31);
        }else if(pose==='hurt'){
          elbow=P(s*.235,.20,.01);fist=P(s*.18,.35,.14);
        }else if(a.sign===punchArm&&force>0){
          let target, eTarget;
          if(pose==='hook'){target=P(-s*.14,.49,.43);eTarget=P(s*.29,.43,.29);}
          else if(pose==='uppercut'){target=P(s*.075,.67,.37);eTarget=P(s*.14,.31,.22);}
          else if(pose==='body'){target=P(s*.06,.15,.53);eTarget=P(s*.17,.29,.26);}
          else {target=P(s*.035,.49,.59);eTarget=P(s*.095,.43,.30);}
          elbow.lerp(eTarget,force);fist.lerp(target,force);
        }
        a.shoulder.position.copy(shoulder);align(a.upper,shoulder,elbow);a.elbow.position.copy(elbow);
        align(a.fore,elbow,fist);a.hand.position.copy(fist);
        a.hand.rotation.set(-.08,0,s*.11);
      }
      for(const l of legs){
        const s=l.sign, lead=s===rear?-1:1;const stagger=referee?0:lead*.17;
        const hip=P(s*.08*width,.82-duck,.0),knee=P(s*.10*width,.45-duck*.32,stagger*.43+.056);
        const ankle=P(s*.135*width,.076,stagger);
        // Strong planted feet; leading foot stays inside the central tire.
        const cuff=hip.clone().lerp(knee,.47);
        align(l.thigh,knee,hip); l.thigh.position.copy(cuff);l.thigh.scale.y=hip.distanceTo(cuff);
        align(l.upperLeg,knee,cuff);l.knee.position.copy(knee);align(l.shin,knee,ankle);l.ankles.position.copy(ankle);
        l.foot.position.set(ankle.x,.046,ankle.z+.055);
        l.foot.rotation.y=s*.13;
        l.trim.position.copy(cuff);
      }
    }
    apply('volkan','right');update('idle',null,0);
    return {root,body,skin,apply,update,head, Belt:belt};
  }

  // A single instanced mesh for each body part keeps hundreds of spectators inexpensive.
  function createAudience(scene){
    const n=195, g=new THREE.Group(); scene.add(g);
    const cloth=new THREE.MeshLambertMaterial({color:0xffffff});
    const skinMat=new THREE.MeshLambertMaterial({color:0xffffff});
    const hairMat=new THREE.MeshLambertMaterial({color:0xffffff});
    const shapes=[
      new THREE.CylinderGeometry(.15,.105,.48,7),
      new THREE.SphereGeometry(1,8,6),
      new THREE.SphereGeometry(1,7,5),
      new THREE.CylinderGeometry(.038,.044,.33,6),
      new THREE.SphereGeometry(1,6,4)
    ];
    const body=new THREE.InstancedMesh(shapes[0],cloth,n);
    const heads=new THREE.InstancedMesh(shapes[1],skinMat,n);
    const hair=new THREE.InstancedMesh(shapes[2],hairMat,n);
    const arms=new THREE.InstancedMesh(shapes[3],cloth,n*2);
    const hands=new THREE.InstancedMesh(shapes[4],skinMat,n*2);
    [body,heads,hair,arms,hands].forEach(m=>{m.frustumCulled=false;g.add(m)});
    const temp=new THREE.Object3D(), A=V(), B=V(), C=V();
    const palette=[0x25262c,0x343b44,0x655e57,0xb9b4ac,0x79313b,0x325577,0x2e4a3a,0x171719,0xc0b5a4,0x626b78,0x774e35];
    const tones=[0xe0af88,0xc18564,0x9e6344,0x805036,0xe8bd9d,0xcaa17e];
    const data=[]; let seed=32877;
    const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
    function stamp(mesh,i,x,y,z,sx,sy,sz,ry=0){
      temp.position.set(x,y,z);temp.rotation.set(0,ry,0);temp.scale.set(sx,sy,sz);temp.updateMatrix();mesh.setMatrixAt(i,temp.matrix);
    }
    for(let i=0;i<n;i++){
      const row=Math.floor(i/39),slot=i%39;
      const a=.48*Math.PI+(slot+.35+rand()*.3)/39*1.04*Math.PI;
      const radius=6.05+row*.80;const x=Math.sin(a)*radius,z=Math.cos(a)*radius,y=.26+row*.49;
      const h=.88+rand()*.26,rot=Math.atan2(-x,-z);
      const c=new THREE.Color(palette[Math.floor(rand()*palette.length)]),sk=new THREE.Color(tones[Math.floor(rand()*tones.length)]);
      body.setColorAt(i,c);heads.setColorAt(i,sk);hair.setColorAt(i,new THREE.Color(rand()>.2?0x241d19:0x6c5140));arms.setColorAt(i*2,c);arms.setColorAt(i*2+1,c);hands.setColorAt(i*2,sk);hands.setColorAt(i*2+1,sk);
      const dy=y+h*.70;stamp(body,i,x,dy,z,1,h,1,rot);stamp(heads,i,x,dy+.35*h,z,.09*h,.123*h,.089*h);stamp(hair,i,x,dy+.40*h,z-.008,.092*h,.076*h,.091*h);
      data.push({x,y:dy,z,h,rot,cheer:rand()<.30,phase:rand()*6.28});
    }
    let prior=-1;
    function animate(clock,excitement){
      const frame=Math.floor(clock*14);if(frame===prior)return;prior=frame;
      for(let i=0;i<data.length;i++){
        const d=data[i];for(let j=0;j<2;j++){
          const s=j?1:-1,ct=Math.cos(d.rot),st=Math.sin(d.rot),off=s*.15;
          A.set(d.x+off*ct,d.y+.17*d.h,d.z-off*st);
          const lift=d.cheer? (.12+.16*Math.sin(clock*3.2+d.phase+j)+excitement*.28):-.22;
          B.set(A.x+s*.13*ct,A.y+lift,A.z-s*.13*st+.07);
          C.copy(B).add(A).multiplyScalar(.5);
          temp.position.copy(C);temp.quaternion.setFromUnitVectors(up,tmp.subVectors(B,A).normalize());temp.scale.set(d.h,A.distanceTo(B)/.33,d.h);temp.updateMatrix();arms.setMatrixAt(i*2+j,temp.matrix);
          stamp(hands,i*2+j,B.x,B.y,B.z,.047,.055,.045);
        }
      }
      arms.instanceMatrix.needsUpdate=true;hands.instanceMatrix.needsUpdate=true;
    }
    animate(0,.1);return {animate,group:g};
  }
  window.TireArena3D={createAthlete,createAudience};
})();
