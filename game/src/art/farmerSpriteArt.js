const K='#1E1713',G='#FFD87A',R='#B8292F',C='#F7EEDB',FN='"Trebuchet MS",sans-serif',M=Math,tau=M.PI*2;
export function drawFarmerSprite(ctx, farmer, camX, timeSec, turkey = null, scaleOverride = 1) {
  const f=farmer,sc=scaleOverride,fx=f.x-camX,fy=f.y,lx=fx+f.facing*46*sc,ly=fy-46*sc,ch=f.mode==='CHASE'||f.lungeState!=='IDLE';
  ctx.save();ctx.translate(lx,ly);ctx.rotate(f.lanternAngle);const rL=(ch?240:360)*sc,cone=ctx.createRadialGradient(0,0,12,0,0,rL);
  cone.addColorStop(0,ch?'rgba(255,146,42,0.34)':'rgba(255,242,176,0.74)');cone.addColorStop(0.55,ch?'rgba(217,93,36,0.12)':'rgba(255,216,122,0.28)');cone.addColorStop(1,ch?'rgba(184,41,47,0)':'rgba(255,216,122,0)');
  ctx.fillStyle=cone;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,rL,-0.44,0.44);ctx.fill();
  ctx.strokeStyle=ch?'rgba(217,93,36,0.42)':'rgba(255,232,140,0.74)';ctx.lineWidth=ch?1.6:2.2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(M.cos(-0.42)*rL*0.95,M.sin(-0.42)*rL*0.95);ctx.moveTo(0,0);ctx.lineTo(M.cos(0.42)*rL*0.95,M.sin(0.42)*rL*0.95);ctx.stroke();ctx.restore();
  if(ch&&turkey&&!turkey.hidingIn&&sc>=0.8){ctx.save();ctx.strokeStyle=R;ctx.lineWidth=3;ctx.setLineDash([8,5]);ctx.beginPath();ctx.moveTo(lx,ly);ctx.lineTo(turkey.x-camX,turkey.y-turkey.z-20);ctx.stroke();ctx.restore();}
  ctx.save();ctx.fillStyle='rgba(30,23,19,0.28)';ctx.beginPath();ctx.ellipse(fx,fy+30*sc,46*sc,13*sc,0,0,tau);ctx.fill();
  ctx.translate(fx,fy-27*sc);ctx.scale(f.facing*2.15*sc,2.15*sc);const st=M.sin(f.stridePhase)*8;drawLeg(ctx,-6,6,-9-st,22,'#3B5C7A','#5A2D18');drawLeg(ctx,6,6,9+st,22,'#314D68','#5A2D18');
  rbox(ctx,-16,-24,32,31,8,R,2.4);ctx.fillStyle=K;ctx.fillRect(-15,-18,30,3);rbox(ctx,-14,-12,28,21,5,'#3B5C7A',2.4);
  rbox(ctx,-9,-12,18,26,3,C,2);ctx.strokeStyle=C;ctx.lineWidth=2.6;ctx.beginPath();ctx.moveTo(-14,-2);ctx.lineTo(-20,-7);ctx.moveTo(-14,0);ctx.lineTo(-21,3);ctx.stroke();
  ctx.strokeStyle=K;ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-13,-2);ctx.lineTo(13,-2);ctx.stroke();ctx.fillStyle=G;ctx.fillRect(-11,-12,3,3);ctx.fillRect(8,-12,3,3);
  ctx.save();ctx.translate(10,-14);ctx.rotate(f.lungeState==='WINDUP'?-0.15:0.08);rbox(ctx,-2,-3,18,7,3,R,2);rbox(ctx,13,-5,9,12,2,G,2.2);ctx.fillStyle='#FFF5D0';ctx.fillRect(15,-3,5,8);ctx.restore();
  ell(ctx,2,-33,12.5,12,'#F2C6A0',2.4);ctx.fillStyle='#6B3E26';ctx.beginPath();ctx.arc(2,-26,10,0,M.PI);ctx.fill();ctx.stroke();
  ctx.fillStyle='#5A1A1A';ctx.beginPath();ctx.ellipse(9,-28,3.6,2.8,0.1,0,tau);ctx.fill();ell(ctx,10,-33,3.4,2.7,'#D95D24',1.8);
  ctx.fillStyle=C;ctx.beginPath();ctx.arc(8,-37,2.8,0,tau);ctx.fill();ctx.fillStyle=K;ctx.beginPath();ctx.arc(9,-37,1.3,0,tau);ctx.fill();
  ctx.strokeStyle=R;ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(1,-41);ctx.lineTo(12,-38);ctx.stroke();
  if(ch){[[-13,-39],[-18,-31]].forEach(([sx,sy])=>{ctx.fillStyle='#C9ECFF';ctx.strokeStyle=K;ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(sx-2,sy+2);ctx.lineTo(sx-5,sy-3);ctx.lineTo(sx+1,sy-1);ctx.closePath();ctx.fill();ctx.stroke();});}
  ctx.fillStyle=G;ctx.strokeStyle=K;ctx.lineWidth=2.4;ctx.beginPath();[[-24,-43],[-15,-45],[-18,-42],[26,-42],[23,-46],[14,-47],[-19,-47]].forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();ctx.stroke();
  rbox(ctx,-11,-56,24,12,4,G,2.4);ctx.fillStyle=R;ctx.fillRect(-11,-48,24,4);
  ctx.save();ctx.translate(9,-18);ctx.rotate(f.lungeState==='WINDUP'?-0.58:M.sin(timeSec*8)*0.15);
  if(f.lungeState==='WINDUP'){ctx.strokeStyle=K;ctx.lineWidth=2.8;ctx.beginPath();ctx.arc(18,-10,20,-2.6,-0.8);ctx.stroke();ctx.strokeStyle='#FF7A1A';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(20,-10,24,-2.5,-0.9);ctx.stroke();ctx.strokeStyle=G;ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(20,-10,29,-2.4,-1);ctx.stroke();}
  rbox(ctx,-3,-3,19,7,3,R,2);ctx.strokeStyle=K;ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(28,-9);ctx.stroke();rbox(ctx,21,-22,16,12,3,'#DDE3E8',2.4);ctx.strokeStyle='#FFF';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(24,-19);ctx.lineTo(35,-19);ctx.stroke();ctx.restore();
  if(f.stunTimer>0)for(let i=0;i<3;i+=1){const a=timeSec*7+(i*tau)/3;ell(ctx,M.cos(a)*16,-64+M.sin(a)*5,4,4,G,2.2);}ctx.restore();
  if(sc>=0.8&&f.lungeState==='WINDUP')drawLungeCard(ctx,f.lungeTimer);
  if(sc>=0.8&&(f.stunTimer>0||ch||f.mode==='SEARCH'||f.mode==='LURED')){
    const lb=f.stunTimer>0?'STUNNED!':f.lungeState==='WINDUP'?'CORNERING!':f.mode==='CHASE'?'SPOTTED!':f.mode==='LURED'?'DUH?':'SEARCHING ?';
    ctx.save();ctx.font=`900 14px ${FN}`;const w=ctx.measureText(lb).width+18,ty=fy-(ch?178:164)*sc;
    rbox(ctx,fx-w/2,ty,w,24,6,f.mode==='CHASE'?R:G,2.6);ctx.fillStyle=f.mode==='CHASE'?C:K;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lb,fx,ty+12);ctx.restore();
  }
}
function drawLungeCard(ctx,timer){
  const x0=18,by=224,w=214,bx=x0+w/2;ctx.save();rbox(ctx,x0,by,w,54,8,C,2.8);ctx.fillStyle=R;ctx.fillRect(x0+3,by+3,w-6,18);
  ctx.fillStyle=C;ctx.font=`900 11px ${FN}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(`DODGE THE LUNGE! ${M.max(0.1,timer||0.3).toFixed(1)}s`,bx,by+12);
  ctx.fillStyle='#3B261A';ctx.fillRect(x0+10,by+24,w-20,7);ctx.fillStyle='#FF7A1A';ctx.fillRect(x0+10,by+24,(w-20)*M.max(0.08,M.min(1,(timer||0.3)/0.55)),7);
  ctx.fillStyle=K;ctx.font=`900 9.5px ${FN}`;ctx.fillText('[SPACE] FLUTTER · [SHIFT] DASH · [E] DIVE',bx,by+43);ctx.restore();
}
function drawLeg(ctx,hx,hy,fx,fy,c,b){ctx.fillStyle=c;ctx.strokeStyle=K;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(hx-4,hy);ctx.lineTo(fx-3.5,fy);ctx.lineTo(fx+4.5,fy);ctx.lineTo(hx+4,hy);ctx.closePath();ctx.fill();ctx.stroke();rbox(ctx,fx-5,fy-2,13,6.5,3,b,2.2);}
function ell(ctx,x,y,rx,ry,f,lw){ctx.fillStyle=f;ctx.strokeStyle=K;ctx.lineWidth=lw;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,tau);ctx.fill();ctx.stroke();}
function rbox(ctx,x,y,w,h,r,f,lw){ctx.fillStyle=f;ctx.strokeStyle=K;ctx.lineWidth=lw;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();ctx.stroke();}
