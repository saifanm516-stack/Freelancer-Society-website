var W=1280,H=720;
function cl(x){return x<0?0:x>1?1:x}
function T(t,a,b){return cl((t-a)/(b-a))}
function eo(p){return 1-Math.pow(1-p,3)}
function eio(p){return p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2}
function eb(p){var c1=1.70158,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)}
function grid(c,a){c.strokeStyle="rgba(255,255,255,"+a+")";c.lineWidth=1;c.beginPath();for(var x=0;x<=W;x+=64){c.moveTo(x,0);c.lineTo(x,H)}for(var y=0;y<=H;y+=64){c.moveTo(0,y);c.lineTo(W,y)}c.stroke()}
function txt(c,s,x,y,size,col,al,wt){c.font=(wt||800)+" "+size+"px Arial,Helvetica,sans-serif";c.fillStyle=col;c.textAlign=al||"center";c.textBaseline="alphabetic";c.fillText(s,x,y)}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
var PTS=[[710,398],[1308,1083],[1170,1133],[843,760],[839,1247],[703,1293]];
function poly(c,cx,cy,k){c.beginPath();PTS.forEach(function(q,i){var x=cx+(q[0]-966)*k,y=cy+(q[1]-930)*k;i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath()}
/* A: logo reveal */
function sA(c,t){
 var g=c.createRadialGradient(640,330,40,640,330,800);g.addColorStop(0,"#0a22d6");g.addColorStop(1,"#020a5e");c.fillStyle=g;c.fillRect(0,0,W,H);
 grid(c,.06*eo(T(t,0,1)));
 var cx=640,cy=290,r=120,k=r/675;
 c.save();c.globalAlpha=.4*eo(T(t,1.2,2.2));var gg=c.createRadialGradient(cx,cy,r*.5,cx,cy,r*2.8);gg.addColorStop(0,"#6f8cff");gg.addColorStop(1,"rgba(111,140,255,0)");c.fillStyle=gg;c.fillRect(0,0,W,H);c.restore();
 c.save();c.globalAlpha=eo(T(t,1.1,1.8));c.beginPath();c.arc(cx,cy,r,0,6.283);c.fillStyle="#0a22d6";c.fill();c.restore();
 var p=eio(T(t,.2,1.5));c.beginPath();c.arc(cx,cy,r+3,-1.5708,-1.5708+6.283*p);c.strokeStyle="#fff";c.lineWidth=7;c.lineCap="round";c.stroke();
 var pa=eo(T(t,1.4,2.2));c.save();c.globalAlpha=pa;c.translate(0,(1-pa)*50);poly(c,cx,cy,k);c.fillStyle="#fff";c.fill();c.restore();
 c.save();c.globalAlpha=eo(T(t,1.9,2.4));txt(c,"FS",cx+19*k,cy+540*k+8,26,"#fff");c.restore();
 var ps=T(t,2.3,3.2);if(ps>0&&ps<1){c.save();c.beginPath();c.arc(cx,cy,r,0,6.283);c.clip();var sx=cx-r*1.6+ps*r*3.2,sg=c.createLinearGradient(sx-60,0,sx+60,0);sg.addColorStop(0,"rgba(255,255,255,0)");sg.addColorStop(.5,"rgba(255,255,255,.55)");sg.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=sg;c.fillRect(sx-60,cy-r-20,120,r*2+40);c.restore()}
 var s="FREELANCER SOCIETY",sp=10,ws=[],tw=0,i;c.font="700 34px Arial";for(i=0;i<s.length;i++){var w=c.measureText(s[i]).width;ws.push(w);tw+=w+sp}tw-=sp;var x=640-tw/2;
 for(i=0;i<s.length;i++){var a=eo(T(t,2.6+i*.05,3.1+i*.05));c.save();c.globalAlpha=a;txt(c,s[i],x+ws[i]/2,495+(1-a)*24,34,"#fff","center",700);c.restore();x+=ws[i]+sp}
 var lw=300*eo(T(t,3.4,4.2));c.fillStyle="rgba(255,255,255,.5)";c.fillRect(640-lw/2,520,lw,2);
 var pt=eo(T(t,3.7,4.4));c.save();c.globalAlpha=pt;txt(c,"Think.  Create.  Evolve.",640,572+(1-pt)*14,28,"#aebfff","center",500);c.restore();
}
/* B: kinetic typography */
var BE=[{w:"THINK",s:"Plan with purpose",bg:"#0a22d6",fg:"#fff",ac:"#7fa0ff"},{w:"CREATE",s:"Design with care",bg:"#f4f7ff",fg:"#020c7a",ac:"#0a22d6"},{w:"EVOLVE",s:"Grow every day",bg:"#020a5e",fg:"#fff",ac:"#4d7bff"}];
function beat(c,b,lt){
 c.fillStyle=b.bg;c.fillRect(0,0,W,H);
 c.save();c.strokeStyle=b.ac;c.globalAlpha=.2;c.lineWidth=2;for(var i=0;i<4;i++){c.beginPath();c.arc(1110,140,80+i*70+lt*24,0,6.283);c.stroke()}c.restore();
 var w=b.w,size=w.length>5?190:230;c.font="800 "+size+"px Arial";var tw=c.measureText(w).width,x=640-tw/2;
 for(i=0;i<w.length;i++){c.font="800 "+size+"px Arial";var cw=c.measureText(w[i]).width,p=eb(T(lt,.12+i*.07,.62+i*.07));c.save();c.globalAlpha=cl(p*1.3);txt(c,w[i],x+cw/2,400+(1-p)*140,size,b.fg,"center",800);c.restore();x+=cw}
 var bw=440*eo(T(lt,.65,1.2));c.fillStyle=b.ac;c.fillRect(640-bw/2,440,bw,10);
 var ps=eo(T(lt,.9,1.4));c.save();c.globalAlpha=ps;txt(c,b.s,640,525+(1-ps)*16,40,b.fg,"center",500);c.restore();
}
function sB(c,t){var i=Math.min(2,Math.floor(t/2)),lt=t-i*2;
 if(i>0&&lt<.7){beat(c,BE[i-1],2+lt);var p=eio(lt/.7);c.save();c.beginPath();c.rect(0,0,W*p,H);c.clip();beat(c,BE[i],lt);c.restore();c.fillStyle="#fff";c.fillRect(W*p-4,0,4,H)}else beat(c,BE[i],lt)}
/* C: animated infographic */
function sC(c,t){
 c.fillStyle="#f4f7ff";c.fillRect(0,0,W,H);c.fillStyle="#0a22d6";c.fillRect(0,0,W,110);c.fillStyle="#4d7bff";c.fillRect(0,106,W,6);
 var ph=eo(T(t,0,.7));c.save();c.globalAlpha=ph;txt(c,"Business Growth Report",60-(1-ph)*40,72,44,"#fff","left",800);c.restore();txt(c,"Sample data",1220,70,20,"#cfe0ff","right",500);
 c.fillStyle="#fff";rr(c,50,150,760,520,22);c.fill();c.strokeStyle="#d5def9";c.lineWidth=2;c.stroke();
 var v=[40,55,48,70,86,100],m=["Jan","Feb","Mar","Apr","May","Jun"],bx=110,bw=70,gap=38,base=610,mh=360,pts=[],i;
 c.strokeStyle="#e3e9fb";for(i=0;i<5;i++){c.beginPath();c.moveTo(90,base-i*90);c.lineTo(780,base-i*90);c.stroke()}
 for(i=0;i<6;i++){var p=eo(T(t,.6+i*.18,1.7+i*.18)),h=v[i]/100*mh*p,x=bx+i*(bw+gap),g=c.createLinearGradient(0,base-h,0,base);g.addColorStop(0,"#4d7bff");g.addColorStop(1,"#0a22d6");c.fillStyle=g;rr(c,x,base-h,bw,Math.max(h,.1),10);c.fill();txt(c,m[i],x+bw/2,base+36,22,"#5a6488","center",600);pts.push([x+bw/2,base-v[i]/100*mh-30]);
  c.save();c.globalAlpha=T(t,1.6+i*.18,2+i*.18);txt(c,v[i]+"k",x+bw/2,base-h-12,22,"#020c7a","center",700);c.restore()}
 var lp=T(t,3,4.6);if(lp>0){var n=lp*5;c.beginPath();c.strokeStyle="#f6a623";c.lineWidth=6;c.lineJoin="round";c.lineCap="round";c.moveTo(pts[0][0],pts[0][1]-50);for(i=1;i<6;i++){if(i<=n)c.lineTo(pts[i][0],pts[i][1]-50);else{var f=n-(i-1);if(f>0){var a=pts[i-1],b=pts[i];c.lineTo(a[0]+(b[0]-a[0])*f,a[1]-50+(b[1]-a[1])*f)}break}}c.stroke()}
 c.fillStyle="#fff";rr(c,850,150,380,520,22);c.fill();c.strokeStyle="#d5def9";c.stroke();
 txt(c,"Customer satisfaction",1040,205,24,"#020c7a","center",700);
 var dp=eo(T(t,1.4,4)),cx=1040,cy=385,R=110;c.lineWidth=28;c.lineCap="butt";c.strokeStyle="#e3e9fb";c.beginPath();c.arc(cx,cy,R,0,6.283);c.stroke();c.strokeStyle="#0a22d6";c.lineCap="round";c.beginPath();c.arc(cx,cy,R,-1.5708,-1.5708+6.283*.78*dp);c.stroke();
 txt(c,Math.round(78*dp)+"%",cx,cy+22,64,"#020c7a","center",800);
 [["+128%","Revenue"],["4.9","Rating"]].forEach(function(q,i){var a=eo(T(t,4.2+i*.3,4.9+i*.3));c.save();c.globalAlpha=a;c.translate(0,(1-a)*20);c.fillStyle="#eef2ff";rr(c,875+i*175,545,160,90,14);c.fill();txt(c,q[0],955+i*175,593,36,"#0a22d6","center",800);txt(c,q[1],955+i*175,620,18,"#5a6488","center",500);c.restore()});
}
/* D: video editing showcase */
function sD(c,t){
 c.fillStyle="#0b1020";c.fillRect(0,0,W,H);
 txt(c,"Video Editing Showcase",40,54,28,"#fff","left",700);
 var ph0=cl((t-2.2)/5.4),idx=ph0<.311?0:ph0<.632?1:2,px=300,py=80,pw=680,pH=382;
 var cols=[["#ff7a59","#6a1fa8"],["#2bd4c4","#0a3d91"],["#f6c23e","#d6336c"]][idx];
 c.save();rr(c,px,py,pw,pH,16);c.clip();
 var g=c.createLinearGradient(px,py,px+pw,py+pH);g.addColorStop(0,cols[0]);g.addColorStop(1,cols[1]);c.fillStyle=g;c.fillRect(px,py,pw,pH);
 var seg=(ph0*3)%1;c.beginPath();c.arc(px+pw*(.2+.6*seg),py+120,50,0,6.283);c.fillStyle="rgba(255,255,255,.85)";c.fill();
 c.fillStyle="rgba(0,0,0,.28)";c.beginPath();c.moveTo(px,py+pH);c.lineTo(px+150,py+220);c.lineTo(px+300,py+pH);c.fill();c.beginPath();c.moveTo(px+200,py+pH);c.lineTo(px+420,py+190);c.lineTo(px+680,py+pH);c.fill();
 var ta=idx==1?eo(T(ph0,.34,.4)):0;c.save();c.globalAlpha=ta;txt(c,"YOUR STORY",px+pw/2,py+pH-50,48,"#fff","center",800);c.restore();
 var ug=1-eo(T(t,4.2,4.9));c.fillStyle="rgba(120,125,140,"+(.62*ug)+")";c.fillRect(px,py,pw,pH);c.restore();
 var bg=eo(T(t,4.3,4.9));c.save();c.globalAlpha=bg;c.fillStyle="#0a22d6";rr(c,px+16,py+16,170,36,18);c.fill();txt(c,"COLOR GRADE",px+101,py+41,17,"#fff","center",700);c.restore();
 c.fillStyle="#141b36";rr(c,40,490,1200,210,18);c.fill();
 c.strokeStyle="#2a3566";c.lineWidth=1;for(var i=0;i<=50;i++){var x=120+i*21.2;c.beginPath();c.moveTo(x,510);c.lineTo(x,i%5==0?530:522);c.stroke()}
 var clips=[[0,120,330,"#2f6fe0",560],[0,460,330,"#7a4fd6",560],[0,800,380,"#e0488a",560],[1,250,200,"#f6a623",614],[1,900,220,"#2bd4c4",614],[2,120,1060,"#1f9d6a",668]];
 clips.forEach(function(q,n){var p=eo(T(t,.3+n*.25,1.1+n*.25));c.save();c.globalAlpha=p;c.translate((1-p)*300,0);c.fillStyle=q[3];rr(c,q[1],q[4],q[2],q[0]==2?30:44,8);c.fill();
  if(q[0]==2){c.fillStyle="rgba(255,255,255,.7)";for(var j=0;j<q[2]/7;j++){var hh=3+11*Math.abs(Math.sin(j*.7)*Math.cos(j*.23));c.fillRect(q[1]+4+j*7,q[4]+15-hh/2,3,hh)}}c.restore()});
 var hx=120+ph0*1060,pa=eo(T(t,1.8,2.3));c.save();c.globalAlpha=pa;c.fillStyle="#fff";c.fillRect(hx-1.5,500,3,190);c.beginPath();c.moveTo(hx-9,500);c.lineTo(hx+9,500);c.lineTo(hx,514);c.fill();c.restore();
}
function sBA(c,t){
 if(t<6){sB(c,t)}
 else if(t<6.6){sB(c,5.99);var p=eio((t-6)/.6);c.save();c.beginPath();c.rect(0,0,W*p,H);c.clip();sA(c,0);c.restore();c.fillStyle="#fff";c.fillRect(W*p-4,0,4,H)}
 else{sA(c,t-6.6)}
}
var SC={A:{dur:6,th:4.5,draw:sA},B:{dur:13,th:3.2,draw:sBA},C:{dur:7,th:5.6,draw:sC},D:{dur:8,th:6.2,draw:sD}};
