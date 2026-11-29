const K='#1E1713',G='#FFD87A',R='#B8292F',C='#F7EEDB',M=Math,tau=M.PI*2;
export function drawTurkeySprite(ctx, turkey, breed, camX, timeSec, scaleOverride = 1) {
  const t=turkey,sx=t.x-camX,by=t.y-t.z;if(t.hidingIn){drawBarrelPeek(ctx,t.hidingIn.x-camX,t.hidingIn.y);return;}
  ctx.save();if(t.invulnTimer>0&&M.floor(timeSec*16)%2===0)ctx.globalAlpha=0.55;
  const sh=M.max(0.42,1-t.z/210)*scaleOverride;ctx.fillStyle='rgba(30,23,19,0.28)';ctx.beginPath();ctx.ellipse(sx,t.y+24,42*sh,12*sh,0,0,tau);ctx.fill();
  if(t.sprinting||t.vaultTimer>0){ctx.strokeStyle=G;ctx.lineWidth=3.5;for(let i=0;i<4;i+=1){const fx=sx-t.facing*(48+i*16),fy=by-26+i*13;ctx.beginPath();ctx.moveTo(fx,fy);ctx.lineTo(fx-t.facing*18,fy);ctx.stroke();ctx.fillStyle=i%2===0?'#D95D24':G;ctx.beginPath();ctx.ellipse(fx-12,fy+4,7,3,-0.3+i*0.2,0,tau);ctx.fill();}}
  ctx.translate(sx,by-14*scaleOverride);ctx.scale(t.facing*t.squashX*2.15*scaleOverride,t.squashY*2.15*scaleOverride);
  const air=!t.grounded,kick=air?M.sin(timeSec*28)*6:M.sin(t.stridePhase)*8;ctx.strokeStyle=K;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-4,8);ctx.lineTo(-6-kick,air?16:19);ctx.moveTo(5,8);ctx.lineTo(6+kick,air?14:19);ctx.stroke();
  ell(ctx,-6-kick,air?16:19,6,2.6,'#F29F3D',2.2);ell(ctx,6+kick,air?14:19,6,2.6,'#F29F3D',2.2);
  ['#5A2D18',R,'#D95D24',G,'#D95D24',R].forEach((col,i)=>{ctx.save();ctx.translate(-13,-3);ctx.rotate(-2.78+i*0.27+M.sin(timeSec*7+i)*0.04);ell(ctx,16,0,17,6.2,col,2.2);ctx.fillStyle=C;ctx.beginPath();ctx.ellipse(27,0,4.5,3.2,0,0,tau);ctx.fill();ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(24,0);ctx.stroke();ctx.restore();});
  ell(ctx,0,0,20,16,breed?breed.plumage:'#C85A26',2.8);ctx.strokeStyle='rgba(255,232,162,0.85)';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(0,-1,18.2,-2.5,-0.5);ctx.stroke();
  ctx.fillStyle=breed?breed.accent:G;ctx.beginPath();ctx.ellipse(7,2,10,9,0.2,0,tau);ctx.fill();ctx.strokeStyle=K;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(3,1,7,-0.5,0.8);ctx.arc(7,5,6,-0.4,0.9);ctx.stroke();
  ctx.save();ctx.translate(-1,-2);ctx.rotate(t.fluttering?M.sin(timeSec*36)*0.85-0.55:M.sin(t.stridePhase*1.3)*0.18);ell(ctx,-2,4,13,7,'#5A2D18',2.4);ctx.strokeStyle=G;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(-4,5,7,0.4,2.3);ctx.arc(-8,4,5,0.6,2.4);ctx.stroke();ctx.restore();
  ell(ctx,14,-15,10,10,'#4B677E',2.8);ell(ctx,17,-6,4.2,7.2,R,2.4);ctx.fillStyle=R;ctx.beginPath();ctx.ellipse(22,-21,3.5,5,0.4,0,tau);ctx.fill();ctx.stroke();
  ctx.fillStyle=G;ctx.strokeStyle=K;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(21,-17);ctx.lineTo(35,-15);ctx.lineTo(22,-12);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(22,-12);ctx.lineTo(32,-8);ctx.lineTo(21,-9);ctx.closePath();ctx.fill();ctx.stroke();
  ell(ctx,17,-17,4.8,4.8,C,2.4);ctx.fillStyle=K;ctx.beginPath();ctx.arc(18.6,-17,2.2,0,tau);ctx.fill();ctx.fillStyle=C;ctx.beginPath();ctx.arc(19.4,-18,0.9,0,tau);ctx.fill();ctx.strokeStyle=K;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(11,-24);ctx.lineTo(22,-20);ctx.stroke();ctx.restore();
}
export function drawFeatherDecoys(ctx, decoys, camX, aimX, aimY, showReticle) {
  for(const d of decoys){const dx=d.x-camX;ctx.save();ctx.fillStyle='rgba(30,23,19,0.22)';ctx.beginPath();ctx.ellipse(dx,d.y+10,14,6,0,0,tau);ctx.fill();if(d.landed){ctx.strokeStyle=G;ctx.lineWidth=2.8;ctx.beginPath();ctx.arc(dx,d.y-d.z,20+M.sin(d.spin)*4,0,tau);ctx.stroke();}ctx.translate(dx,d.y-d.z);ctx.rotate(d.spin);ell(ctx,0,0,14,6,d.pepperCloud?R:G,2.5);ctx.restore();}
  if(showReticle&&Number.isFinite(aimX)){ctx.save();ctx.strokeStyle=K;ctx.lineWidth=2;ctx.setLineDash([4,3]);ctx.beginPath();ctx.arc(aimX,aimY,13,0,tau);ctx.stroke();ctx.setLineDash([]);ctx.fillStyle=G;ctx.beginPath();ctx.arc(aimX,aimY,3.5,0,tau);ctx.fill();ctx.restore();}
}
function drawBarrelPeek(ctx,hx,hy){
  ctx.save();ctx.translate(hx,hy-34);[R,'#D95D24',G].forEach((col,i)=>{ctx.save();ctx.rotate(-0.4+i*0.4);ell(ctx,-20,-8,12,5,col,2.5);ctx.restore();});
  ctx.fillStyle='#6B3E26';ctx.strokeStyle=K;ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(-24,-14,48,9,4);ctx.fill();ctx.stroke();
  ctx.fillStyle=K;ctx.fillRect(-16,-5,32,11);ctx.fillStyle=C;ctx.beginPath();ctx.arc(-6,0,4.2,0,tau);ctx.arc(6,0,4.2,0,tau);ctx.fill();ctx.fillStyle=K;ctx.beginPath();ctx.arc(-5,0,2,0,tau);ctx.arc(7,0,2,0,tau);ctx.fill();
  ell(ctx,13,4,3.5,5,R,2);ctx.fillStyle=C;ctx.strokeStyle=K;ctx.lineWidth=2.6;ctx.beginPath();ctx.roundRect(-75,-63,150,30,8);ctx.fill();ctx.stroke();
  ctx.fillStyle='#3B7A4A';ctx.beginPath();ctx.roundRect(-72,-60,144,24,6);ctx.fill();
  ctx.font='900 12px "Trebuchet MS",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=G;ctx.fillText('HIDDEN! 92% SAFE',0,-48);ctx.restore();
}
function ell(ctx,x,y,rx,ry,fill,lw){ctx.fillStyle=fill;ctx.strokeStyle=K;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);ctx.fill();ctx.stroke();}
