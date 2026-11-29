const K='#1E1713',G='#FFD87A',R='#B8292F',O='#FF7A1A',FN='"Trebuchet MS",sans-serif',M=Math,tau=M.PI*2;
export function drawStageHazards(ctx, stage, fallingJars, clouds, camX, timeSec) {
  for(const s of stage.spills||[]){
    const x=s.x-camX;if(x>=-120&&x<=1140){ell(ctx,x,s.y,s.radius,s.radius*0.44,'#9A5B25',3);ell(ctx,x-10,s.y-4,s.radius*0.25,s.radius*0.1,G,0);
    ctx.save();ctx.strokeStyle=K;ctx.lineWidth=2;box(ctx,x-37,s.y+18,74,16,5,'#F7EEDB');ctx.fillStyle=K;ctx.font=`900 9.5px ${FN}`;ctx.textAlign='center';ctx.fillText('GRAVY SLIP!',x,s.y+29);ctx.restore();}
  }
  for(const c of stage.covers||[]){
    if(c.broken)continue;const x=c.x-camX;if(x<-100||x>1120)continue;
    ctx.save();ctx.translate(x+(c.shakeTimer>0?M.sin(timeSec*55)*4:0),c.y);ctx.strokeStyle=K;ctx.lineWidth=3.2;
    if(c.kind==='barrel'){box(ctx,-28,-42,56,70,14,'#A05B32');ctx.fillStyle=K;ctx.fillRect(-28,-22,56,5);ctx.fillRect(-28,8,56,5);}
    else if(c.kind==='spicesack'){ell(ctx,0,-10,30,28,'#EFE0C1',3.2);ctx.fillStyle=R;ctx.fillRect(-12,-18,24,14);}
    else{box(ctx,-34,-30,68,48,8,'#E5B24A');ctx.strokeStyle=R;ctx.beginPath();ctx.moveTo(-14,-30);ctx.lineTo(-14,18);ctx.moveTo(14,-30);ctx.lineTo(14,18);ctx.stroke();}
    ctx.restore();
  }
  for(const p of stage.cagedPoults||[]){const x=p.x-camX;if(x>=-120&&x<=1140)drawCagedPoult(ctx,x,p.y,p.freed,timeSec);}
  for(const oven of stage.ovens||[]){
    const x=oven.x-camX;if(x<-180||x>1200)continue;ctx.save();ctx.translate(x,oven.y);const hot=oven.state==='PREHEAT'||oven.state==='ROASTING';
    if(hot){const fl=ctx.createRadialGradient(0,24,18,0,44,152);fl.addColorStop(0,'rgba(255,140,28,0.68)');fl.addColorStop(0.6,'rgba(255,112,24,0.28)');fl.addColorStop(1,'rgba(217,93,36,0)');ctx.fillStyle=fl;ctx.beginPath();ctx.ellipse(0,42,148,54,0,0,tau);ctx.fill();drawFloorBlaze(ctx,oven.state==='ROASTING',timeSec);}
    ctx.strokeStyle=K;ctx.lineWidth=3.2;ctx.fillStyle='#3B302C';ctx.fillRect(-56,-218,28,78);ctx.strokeRect(-56,-218,28,78);
    box(ctx,18,-166,40,26,7,'#C96E36');box(ctx,-78,-142,156,152,12,'#2D2421');box(ctx,-56,-68,112,64,8,'#3B1915');
    if(hot)drawRoaringFlames(ctx,timeSec);ell(ctx,0,-108,24,19,G,2.8);ctx.fillStyle=K;ctx.font=`900 13.5px ${FN}`;ctx.textAlign='center';ctx.fillText('425F',0,-104);
    if(oven.state==='ROASTING'){ctx.font='900 18px Georgia,serif';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle=K;ctx.strokeText('OVEN BLAST!',0,-152);ctx.fillStyle=G;ctx.fillText('OVEN BLAST!',0,-152);}
    ctx.restore();
  }
  for(const k of stage.knives||[]){
    const x=k.x-camX;if(x<-160||x>1180)continue;ctx.save();
    ctx.fillStyle='rgba(184,41,47,0.14)';ctx.beginPath();ctx.moveTo(x,k.y);ctx.ellipse(x,k.y,k.sweepRadius,k.sweepRadius*0.66,0,-M.PI*0.62,M.PI*0.52);ctx.fill();
    ctx.strokeStyle=R;ctx.lineWidth=4.6;ctx.setLineDash([8,6]);ctx.beginPath();ctx.ellipse(x,k.y,k.sweepRadius,k.sweepRadius*0.66,0,-M.PI*0.62,M.PI*0.52);ctx.stroke();ctx.setLineDash([]);ell(ctx,x,k.y,8,8,'#6B3E26',2.5);
    ctx.translate(k.bladeX-camX,k.bladeY);ctx.rotate(k.angle+M.PI*0.5);ctx.scale(1.85,1.85);ctx.fillStyle='#DDE3E8';ctx.strokeStyle=K;ctx.lineWidth=2.2;
    ctx.beginPath();ctx.moveTo(-8,16);ctx.quadraticCurveTo(-9,-18,0,-42);ctx.quadraticCurveTo(14,-12,12,16);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#FFF';ctx.beginPath();ctx.moveTo(-4,12);ctx.quadraticCurveTo(-4,-16,0,-37);ctx.lineTo(3,12);ctx.fill();
    ctx.fillStyle=G;ctx.fillRect(-5,15,14,4);ctx.fillStyle='#5A2D18';ctx.fillRect(-4,19,9,16);ctx.strokeRect(-4,19,9,16);ctx.fillStyle=G;ctx.fillRect(-1,22,3,3);ctx.fillRect(-1,29,3,3);ctx.restore();
  }
  for(const k of stage.knives||[]){
    const x=k.x-camX;if(x>=-160&&x<=1180&&k.sweepRadius>=70&&(k.telegraphing||k.activeSwing)){ctx.save();ctx.strokeStyle=K;ctx.lineWidth=2.2;box(ctx,x-42,k.y-26,84,20,6,G);ctx.fillStyle=K;ctx.font=`900 11px ${FN}`;ctx.textAlign='center';ctx.fillText(`KNIFE ${M.max(0.1,k.period*0.72-k.phase).toFixed(1)}s`,x,k.y-12);ctx.restore();}
  }
  for(const jar of fallingJars){const x=jar.x-camX;ell(ctx,x,jar.y,28,13,'transparent',2.5,R);ctx.strokeStyle=K;ctx.lineWidth=2.8;box(ctx,x-12,jar.y-jar.z-16,24,30,5,jar.spice==='pepper'?R:'#F7EEDB');}
  for(const c of clouds){ctx.save();ctx.globalAlpha=M.min(0.65,c.ttl*0.3);ell(ctx,c.x-camX,c.y-14,c.radius*0.72,c.radius*0.72,c.type==='pepper'?'#D95D24':'#F7EEDB',2.5);ctx.restore();}
}
function drawFloorBlaze(ctx,roasting,t){
  const sw=M.sin(t*15)*6;ctx.strokeStyle=K;ctx.lineWidth=2.4;
  [[R,116,72,1],[O,92,58,0],[G,62,44,0]].forEach(([col,w,h,st])=>{
    const hw=w*0.58;ctx.fillStyle=col;ctx.globalAlpha=roasting?0.94:0.54;ctx.beginPath();ctx.moveTo(-hw,10);
    ctx.quadraticCurveTo(-hw*0.9,h*0.75,-hw*0.45+sw*0.4,h*0.92);ctx.quadraticCurveTo(-hw*0.2,h*0.52,sw*0.5,h);
    ctx.quadraticCurveTo(hw*0.24,h*0.54,hw*0.48-sw*0.4,h*0.9);ctx.quadraticCurveTo(hw*0.92,h*0.74,hw,10);ctx.closePath();ctx.fill();if(st)ctx.stroke();
  });
  ctx.globalAlpha=1;for(let i=0;i<6;i+=1){ctx.fillStyle=i%2?O:G;ctx.beginPath();ctx.arc(-62+i*25+sw*0.4,24+(i%3)*14,3.2,0,tau);ctx.fill();}
}
function drawCagedPoult(ctx,x,y,freed,t){
  ctx.save();ctx.translate(x,y);ctx.strokeStyle=K;ctx.lineWidth=2.6;if(freed)ell(ctx,0,-10,42,30,'rgba(255,216,122,0.34)',0);
  box(ctx,-28,-36,56,48,6,'#B8743B');const hop=freed?-M.abs(M.sin(t*9))*18-10:0;
  ell(ctx,0,-6+hop,11,9,'#C85A26',2);ell(ctx,7,-14+hop,6,6,'#4B677E',2);ell(ctx,9,-15+hop,2.5,2.5,'#F7EEDB',1.4);ctx.fillStyle=G;ctx.fillRect(12,-15+hop,5,3);
  ctx.fillStyle='#8F5A36';[-18,-4,10].forEach((sx)=>ctx.fillRect(sx,-34,8,44));box(ctx,-59,freed?-68:-54,118,19,6,freed?'#4A6B49':G);ctx.fillStyle=freed?'#F7EEDB':K;ctx.font=`900 10.5px ${FN}`;ctx.textAlign='center';ctx.fillText(freed?'POULT FREED!':'FREE ME! [E] +1000',0,freed?-55:-41);ctx.restore();
}
function drawRoaringFlames(ctx,t){
  const sw=M.sin(t*14)*4;[[R,44,-48,30,sw*0.5],[O,32,-38,20,sw*0.4],[G,18,-26,12,0]].forEach(([col,w,top,h,dx])=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-w,0);ctx.quadraticCurveTo(-w*0.9,-h,-w*0.4+dx,top+6);ctx.quadraticCurveTo(0,top,w*0.4-dx,top+8);ctx.quadraticCurveTo(w*0.9,-h,w,0);ctx.fill();});
}
function box(ctx,x,y,w,h,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();ctx.stroke();}
function ell(ctx,x,y,rx,ry,fill,lw=2.5,stroke=K){ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);if(fill!=='transparent'){ctx.fillStyle=fill;ctx.fill();}if(lw)ctx.stroke();}
