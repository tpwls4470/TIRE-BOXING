// CPU z-buffer for browsers where WebGL is disabled. Uses the same articulated meshes.
window.drawBout3D=(()=>{
 let layer=document.createElement('canvas'),g=layer.getContext('2d'),pixels,depth,w,h,tmp=new Float32Array(65536);
 const vp=new THREE.Matrix4(),mat=new THREE.Matrix4(),normal=new THREE.Matrix3(),colors=new Map();
 let tex=null,uv=null,srgb=null;
 function triangle(a,b,c,color){
 const x=tmp[a],y=tmp[a+1],bx=tmp[b]-x,by=tmp[b+1]-y,cx=tmp[c]-x,cy=tmp[c+1]-y,D=bx*cy-by*cx;
 if(Math.abs(D)<.015)return;
 const x0=Math.max(0,Math.ceil(x+Math.min(0,bx,cx))),x1=Math.min(w-1,Math.floor(x+Math.max(0,bx,cx)));
 const y0=Math.max(0,Math.ceil(y+Math.min(0,by,cy))),y1=Math.min(h-1,Math.floor(y+Math.max(0,by,cy)));
 const a2=a/2,b2=b/2,c2=c/2;
 const du=cy/D,dv=-by/D,z=tmp[a+2],dz=tmp[b+2]-z,ez=tmp[c+2]-z,l=tmp[a+3],dl=tmp[b+3]-l,el=tmp[c+3]-l;
 for(let j=y0;j<=y1;j++){
 let u=(x0-x)*du-(j-y)*cx/D,v=(x0-x)*dv+(j-y)*bx/D;
 for(let i=x0,k=j*w+i;i<=x1;i++,k++,u+=du,v+=dv){
 if(u<-.0001||v<-.0001||u+v>1.0001)continue;
 const d=z+dz*u+ez*v;if(d>=depth[k])continue;depth[k]=d;
 const m=l+dl*u+el*v,q=k*4;if(tex){
  const asset=tex.asset,data=asset.data,im=asset.image;
  const tx=(uv[a2]*(1-u-v)+uv[b2]*u+uv[c2]*v)*im.width;
  const ty=(1-uv[a2+1]*(1-u-v)-uv[b2+1]*u-uv[c2+1]*v)*im.height;
  const src=((ty|0)*im.width+(tx|0))*4,tint=tex.tint,L=.64+.41*m;
  pixels[q]=data[src]*L*tint[0];pixels[q+1]=data[src+1]*L*tint[1];pixels[q+2]=data[src+2]*L*tint[2];pixels[q+3]=255;continue;
 }
 if(srgb){const A=a/4*3,B=b/4*3,C=c/4*3;for(let k=0;k<3;k++)pixels[q+k]=255*(srgb[A+k]*(1-u-v)+srgb[B+k]*u+srgb[C+k]*v)*m;}
 else{pixels[q]=color[0]*m;pixels[q+1]=color[1]*m;pixels[q+2]=color[2]*m;}pixels[q+3]=255;
 }
 }
 }
 function render(o){
 if(!o.isMesh||!o.visible)return;
 const geo=o.geometry,P=geo.attributes.position.array,N=geo.attributes.normal.array,I=geo.index?.array;
 tex=o.userData.skin?.asset.data?o.userData.skin:null;uv=geo.attributes.uv?.array;srgb=geo.attributes.srgb?.array;
 mat.multiplyMatrices(vp,o.matrixWorld);normal.getNormalMatrix(o.matrixWorld);
 const e=mat.elements,n=normal.elements,C=o.material.color,hex=o.userData.rgb??C.getHex();
 if(!colors.has(hex))colors.set(hex,[hex>>16,(hex>>8)&255,hex&255]);
 const color=colors.get(hex);
 for(let i=0,j=0;i<P.length;i+=3,j+=4){
 const x=P[i],y=P[i+1],z=P[i+2],s=e[3]*x+e[7]*y+e[11]*z+e[15];
 tmp[j]=(1+(e[0]*x+e[4]*y+e[8]*z+e[12])/s)*w*.5;tmp[j+1]=(1-(e[1]*x+e[5]*y+e[9]*z+e[13])/s)*h*.5;tmp[j+2]=e[15]===1&&e[3]===0&&e[7]===0&&e[11]===0?e[2]*x+e[6]*y+e[10]*z+e[14]:s;
 const a=N[i],b=N[i+1],c=N[i+2],X=n[0]*a+n[3]*b+n[6]*c,Y=n[1]*a+n[4]*b+n[7]*c,Z=n[2]*a+n[5]*b+n[8]*c;
 const inv=1/(Math.sqrt(X*X+Y*Y+Z*Z)||1);
 tmp[j+3]=.52+.59*Math.max(0,(-X*.35+Y*.74+Z*.57)*inv)+.18*Math.max(0,(X*.8+Y*.6)*inv);
 if(geo.attributes.color&&!srgb)tmp[j+3]*=geo.attributes.color.array[i];
 }
 if(I)for(let i=0;i<I.length;i+=3)triangle(I[i]*4,I[i+1]*4,I[i+2]*4,color);
 else for(let i=0;i<P.length/3;i+=3)triangle(i*4,i*4+4,i*4+8,color);
 }
 return (ctx,camera,roots,quality=1)=>{
 const W=ctx.canvas.width,H=ctx.canvas.height,scale=Math.min(1,quality*1000/W,quality*800/H);
 if(w!==Math.round(W*scale)||h!==Math.round(H*scale)){w=layer.width=Math.round(W*scale);h=layer.height=Math.round(H*scale);depth=new Float32Array(w*h);pixels=new Uint8ClampedArray(w*h*4)}
 depth.fill(Infinity);pixels.fill(0);camera.updateMatrixWorld(true);vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
 for(const root of roots){root.updateMatrixWorld(true);root.traverseVisible(render)}
 g.putImageData(new ImageData(pixels,w,h),0,0);ctx.drawImage(layer,0,0,W,H);
 };
})();
