window.Ringside=(()=>{
 function shade(g,x,y,rx,ry){
  g.save();g.translate(x,y);g.scale(rx,ry);
  const grad=g.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,'#050507ba');grad.addColorStop(1,'#05050700');g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore();
 }
 return {shade};
})();
