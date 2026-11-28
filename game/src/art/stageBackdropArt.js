import { STAGE_THEMES } from './autumnPaletteTokens.js';
const K='#1E1713',G='#FFD87A',R='#B8292F',O='#D95D24',S='#4A6B49',C='#F7EEDB',M=Math,tau=M.PI*2;
export function drawStageBackdrop(ctx, stage, camX, timeSec, options = {}) {
  const FN='"Trebuchet MS",sans-serif',st=options.state||'PLAY';
  if(st==='TITLE'||st==='ESCAPED'){drawPosterVista(ctx,st,timeSec);return;}
  const th=STAGE_THEMES[stage.id]||STAGE_THEMES[1],wb=stage.id===5?382:(stage.id===2||stage.id===3)?316:330;
  const sky=ctx.createLinearGradient(0,0,0,wb);sky.addColorStop(0,th.skyTop);sky.addColorStop(1,th.skyBot);ctx.fillStyle=sky;ctx.fillRect(0,0,1024,wb);
  if(stage.id===5)drawKitchen(ctx,wb,timeSec,FN);else if(stage.id===2||stage.id===3)drawBarnCellar(ctx,stage.id,wb,FN);else if(stage.id===4)drawPantry(ctx,camX,wb);else drawFarmyard(ctx,camX,wb);
  drawFloor(ctx,stage.id,th,wb,camX);
  if(th.twilight>0){ctx.fillStyle=`rgba(26,20,38,${th.twilight*0.52})`;ctx.fillRect(0,wb,1024,640-wb);}
  if(options.lastSeen)drawLastSeen(ctx,options.lastSeen.x-camX,options.lastSeen.y,FN);
  if(stage.freedomGateX){const gx=stage.freedomGateX-camX;if(gx>-140&&gx<1160)drawFreedomDoor(ctx,gx,wb,FN);}
  ctx.save();for(let i=0;i<6;i+=1){const lx=((i*193-camX*0.4+timeSec*36)%1060+1060)%1060-20,ly=96+M.sin(timeSec*1.8+i)*28+(i%3)*140;ctx.fillStyle=i%2===0?O:R;ctx.beginPath();ctx.ellipse(lx,ly,6,3.2,timeSec+i,0,tau);ctx.fill();}ctx.restore();
}
function drawFloor(ctx,id,th,wb,camX){
  ln(ctx,0,wb,1024,wb,K,3.5);ctx.fillStyle=th.floorA;ctx.fillRect(0,wb,1024,640-wb);
  const sh=((camX%176)+176)%176,off=M.floor(camX/88);let y0=wb,row=0;
  ctx.strokeStyle=id===5?'rgba(30,23,19,0.22)':'rgba(30,23,19,0.16)';ctx.lineWidth=2;
  while(y0<640){
    const s0=1+(y0-wb)/190,y1=M.min(640,y0+26*s0),s1=1+(y1-wb)/190;
    for(let c=-9;c<=9;c+=1){
      const x0=c*88-sh,x1=x0+88,alt=(((c+off+row)%2)+2)%2===0;
      ctx.fillStyle=id===5?(alt?'#F5E7CE':row%2===0?'#D46646':'#B7C4A3'):(alt?th.floorA:th.floorB);
      poly(ctx,[[512+x0*s0,y0],[512+x1*s0,y0],[512+x1*s1,y1],[512+x0*s1,y1]],1);
    }
    y0=y1;row+=1;
  }
  const seam=ctx.createLinearGradient(0,wb,0,wb+28);seam.addColorStop(0,'rgba(30,23,19,0.28)');seam.addColorStop(1,'rgba(30,23,19,0)');ctx.fillStyle=seam;ctx.fillRect(0,wb,1024,28);
}
function drawPosterVista(ctx,st,t){
  const sky=ctx.createLinearGradient(0,0,0,390);sky.addColorStop(0,st==='ESCAPED'?'#FFE29A':'#F9D898');sky.addColorStop(1,'#F3A95D');
  ctx.fillStyle=sky;ctx.fillRect(0,0,1024,640);ctx.save();const sx=st==='ESCAPED'?512:660,sy=st==='ESCAPED'?210:185;
  for(let i=0;i<12;i+=1){const a=-M.PI+i*0.28+M.sin(t)*0.01;tri(ctx,sx,sy,sx+M.cos(a)*900,sy+M.sin(a)*600,sx+M.cos(a+0.14)*900,sy+M.sin(a+0.14)*600,'rgba(255,244,210,0.42)',0);}
  dot(ctx,sx,sy,62,G,0);for(let px=-20;px<1060;px+=52)tri(ctx,px,315,px+26,239-(px*7%48),px+52,315,'#3B583A',0);
  ctx.fillStyle=S;ctx.beginPath();ctx.moveTo(0,325);ctx.quadraticCurveTo(320,275,680,315);ctx.quadraticCurveTo(880,338,1024,295);ctx.lineTo(1024,640);ctx.lineTo(0,640);ctx.fill();
  ctx.fillStyle='#C9965B';ctx.strokeStyle=K;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(470,640);ctx.quadraticCurveTo(560,460,745,340);ctx.lineTo(790,340);ctx.quadraticCurveTo(720,480,710,640);ctx.fill();ctx.stroke();
  const hx=st==='ESCAPED'?68:710,hy=st==='ESCAPED'?196:210;box(ctx,hx+114,hy-10,18,36,'#8A4230');
  [0,1,2].forEach((i)=>dot(ctx,hx+124+i*10,hy-20-i*13,8+i*3,'rgba(247,238,219,0.75)',0));
  box(ctx,hx,hy+46,152,92,C);tri(ctx,hx-14,hy+48,hx+76,hy,hx+166,hy+48,R,1);box(ctx,hx+54,hy+78,42,60,K);
  [hx+16,hx+110].forEach((wx)=>{box(ctx,wx,hy+72,26,26,G);ln(ctx,wx+13,hy+72,wx+13,hy+98,K,2.5);ln(ctx,wx,hy+85,wx+26,hy+85,K,2.5);});
  dot(ctx,hx+28,hy+132,16,O,2.6);dot(ctx,hx+138,hy+134,14,O,2.6);ctx.restore();
}
function drawKitchen(ctx,wb,t,FN){
  ctx.fillStyle='#F3DFBE';ctx.fillRect(0,56,1024,wb-56);ctx.strokeStyle=K;ctx.lineWidth=2.8;box(ctx,0,310,1024,wb-310,'#DFC092');
  for(let vx=32;vx<1024;vx+=48)ln(ctx,vx,310,vx,wb,'rgba(30,23,19,0.18)',1.5);
  box(ctx,0,54,1024,14,'#6B3E26');const bc=[O,R,G,S];for(let bx=24;bx<1000;bx+=42)tri(ctx,bx,68,bx+18,90,bx+36,68,bc[M.floor(bx/42)%4],1);
  ctx.fillStyle='#F2D8AE';ctx.fillRect(382,182,266,wb-182);for(let by=202;by<wb;by+=20){ln(ctx,382,by,648,by,'rgba(168,94,56,0.16)',1.4);for(let bx=398+((by/20)%2)*22;bx<642;bx+=44)ln(ctx,bx,by-20,bx,by,'rgba(168,94,56,0.16)',1.4);}
  ctx.strokeStyle=K;ctx.lineWidth=2.8;box(ctx,26,86,166,140,'#F9DB9E');dot(ctx,84,148,25,O,0);dot(ctx,134,134,24,R,0);dot(ctx,112,178,20,S,0);
  ln(ctx,109,86,109,226,K,3);ln(ctx,26,156,192,156,K,3);box(ctx,18,226,182,10,'#8F5A36');
  [22,168].forEach((cx)=>{box(ctx,cx,86,26,140,C);ctx.fillStyle=R;for(let gy=88;gy<224;gy+=16)ctx.fillRect(cx+((gy/16)%2)*12,gy,13,14);});
  [246,302,354].forEach((px,i)=>{ln(ctx,px,68,px,i===1?108:96,K,2.8);if(i===2)rbox(ctx,px-5,96,10,18,4,'#5A504C');else dot(ctx,px,i===1?122:112,i===1?16:13,'#C96E36',2.8);});
  box(ctx,224,186,130,9,'#6B3E26');[[234,R],[264,S],[294,G],[324,C]].forEach(([jx,jc])=>{rbox(ctx,jx,156,20,30,4,jc);box(ctx,jx-1,152,22,5,'#6B3E26');});
  box(ctx,456,102,142,66,'#2E4332');ctx.font=`900 10.5px ${FN}`;ctx.textAlign='center';ctx.fillStyle=C;ctx.fillText('HARVEST NOV 28',527,121);ctx.fillText('ROAST BRAMBLE?',527,137);ctx.fillStyle=G;ctx.fillText('NOT TONIGHT!',527,154);
  box(ctx,812,306,180,wb-306,'#8F5A36');box(ctx,822,276,22,30,R);rbox(ctx,944,278,26,28,6,C);box(ctx,942,274,30,6,'#6B3E26');
  ctx.fillStyle=G;ctx.beginPath();ctx.ellipse(892,302,34,11,0,0,tau);ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,0.75)';ctx.beginPath();ctx.moveTo(886,286);ctx.quadraticCurveTo(892+M.sin(t*5)*4,270,886,256);ctx.stroke();ctx.strokeStyle=K;
}
function drawBarnCellar(ctx,id,wb,FN){
  const sky=ctx.createLinearGradient(0,0,0,wb);sky.addColorStop(0,'#242F58');sky.addColorStop(0.46,'#734B7A');sky.addColorStop(1,'#F29F57');ctx.fillStyle=sky;ctx.fillRect(0,0,1024,wb);
  dot(ctx,276,94,38,'rgba(255,216,122,0.22)',0);[[130,88],[210,72],[330,94],[640,76],[710,92]].forEach(([sx,sy])=>dot(ctx,sx,sy,2.4,G,0));dot(ctx,276,94,18,G,0);dot(ctx,284,90,15,'#2A284F',0);ctx.strokeStyle=K;ctx.lineWidth=3;
  box(ctx,410,118,560,wb-118,id===2?'#9C5E38':'#78482B');tri(ctx,386,120,690,68,994,120,'#6B3A22',1);box(ctx,512,138,104,62,'#FFE29A');ln(ctx,512,138,616,200,K,2.5);ln(ctx,616,138,512,200,K,2.5);
  rbox(ctx,838,148,120,wb-148,[44,44,0,0],'#FFE29A');ctx.fillStyle=K;ctx.font=`900 12px ${FN}`;ctx.textAlign='center';ctx.fillText('EXIT: BARN DOOR',898,192);
  const bg=ctx.createRadialGradient(898,wb,20,898,wb+40,260);bg.addColorStop(0,'rgba(255,226,154,0.45)');bg.addColorStop(1,'rgba(255,226,154,0)');ctx.fillStyle=bg;ctx.fillRect(620,wb-80,404,240);
  [78,152,232,326,466,756].forEach((px,i)=>{const r=i%2===0?19:15;dot(ctx,px,wb-r+2,r,O,2.6);dot(ctx,px-4,wb-r-2,r*0.45,'#FF9E57',0);box(ctx,px-3,wb-r*2-4,6,8,S);});
}
function drawPantry(ctx,camX,wb){
  ctx.fillStyle='#EED6B0';ctx.fillRect(0,80,1024,wb-80);ctx.strokeStyle=K;ctx.lineWidth=3;
  for(let x=-(camX*0.5)%240-240;x<1200;x+=240){box(ctx,x+20,166,190,10,'#6B3E26');box(ctx,x+20,236,190,10,'#6B3E26');box(ctx,x+36,138,22,28,R);box(ctx,x+84,136,24,30,S);box(ctx,x+136,206,26,30,G);}
}
function drawFarmyard(ctx,camX,wb){
  ctx.save();for(let i=0;i<7;i+=1){const a=-2.8+i*0.42;tri(ctx,760,130,760+M.cos(a)*520,130+M.sin(a)*280,760+M.cos(a+0.16)*520,130+M.sin(a+0.16)*280,'rgba(255,216,122,0.35)',0);}
  ctx.fillStyle=S;ctx.beginPath();ctx.moveTo(0,wb);for(let hx=0;hx<=1024;hx+=64)ctx.lineTo(hx,228+M.sin((hx+camX*0.12)*0.01)*20);ctx.lineTo(1024,wb);ctx.fill();ctx.restore();ctx.strokeStyle=K;ctx.lineWidth=3;
  for(let x=-(camX*0.48)%300-300;x<1260;x+=300){poly(ctx,[[x+18,204],[x+70,152],[x+122,204],[x+122,wb],[x+18,wb]],1,R);dot(ctx,x+182,200,34,O,3);ctx.fillStyle='#6B3E26';ctx.fillRect(x+177,232,10,wb-232);ctx.fillRect(x+132,264,150,8);dot(ctx,x+236,wb-16,17,O,2.6);}
}
function drawLastSeen(ctx,lx,ly,FN){
  ctx.save();ctx.translate(lx,ly-16);ctx.strokeStyle=G;ctx.fillStyle='rgba(255,216,122,0.24)';ctx.lineWidth=2.4;ctx.setLineDash([4,3]);
  [[-18,-8,12,16,-0.5],[0,0,18,14,0],[14,-14,9,9,0]].forEach(([x,y,a,b,r])=>{ctx.beginPath();ctx.ellipse(x,y,a,b,r,0,tau);ctx.fill();ctx.stroke();});
  poly(ctx,[[22,-16],[31,-13],[22,-10]],1);ctx.setLineDash([]);ctx.fillStyle=G;ctx.font=`900 11px ${FN}`;ctx.textAlign='center';ctx.fillText('LAST SEEN',2,-32);ctx.restore();
}
function drawFreedomDoor(ctx,gx,wb,FN){
  ctx.save();const sp=ctx.createLinearGradient(gx,wb,gx-56,wb+84);sp.addColorStop(0,'rgba(255,226,154,0.52)');sp.addColorStop(1,'rgba(255,226,154,0)');ctx.fillStyle=sp;
  poly(ctx,[[gx-38,wb],[gx+38,wb],[gx+6,wb+84],[gx-94,wb+84]],0);ctx.strokeStyle=K;ctx.lineWidth=3.5;rbox(ctx,gx-48,wb-186,96,186,[12,12,0,0],'#8F5A36');
  box(ctx,gx-36,wb-150,72,150,C);box(ctx,gx-26,wb-140,52,68,'#FFE29A');dot(ctx,gx-8,wb-92,16,S,0);dot(ctx,gx+12,wb-98,14,O,0);
  ln(ctx,gx,wb-140,gx,wb-72,K,2.2);ln(ctx,gx-26,wb-106,gx+26,wb-106,K,2.2);box(ctx,gx-26,wb-64,52,56,'#C9965B');dot(ctx,gx+18,wb-36,4,G,1.8);
  ctx.fillStyle=G;ctx.font=`900 10px ${FN}`;ctx.textAlign='center';ctx.fillText('FREEDOM PORCH',gx,wb-172);ctx.fillStyle=C;ctx.fillText('6m TO GO ->',gx,wb-158);ctx.restore();
}
function poly(ctx,pts,st,fill){if(fill)ctx.fillStyle=fill;ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();if(st)ctx.stroke();}
function box(ctx,x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);ctx.strokeRect(x,y,w,h);}
function rbox(ctx,x,y,w,h,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();ctx.stroke();}
function dot(ctx,x,y,r,fill,lw){ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();if(lw)ctx.stroke();}
function ln(ctx,x1,y1,x2,y2,col,lw){ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function tri(ctx,x1,y1,x2,y2,x3,y3,fill,st){poly(ctx,[[x1,y1],[x2,y2],[x3,y3]],st,fill);}
