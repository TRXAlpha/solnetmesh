// story panels

/* ---------- FTC 2: the eye finds the tag ---------- */
{const K='#0a090c',P='#eae7e2',Yl='#e9a91f',G='#8d8a90',CX=385,CY=292,R=305,TX=40,TY=-4;
 // the glass bends whatever it reflects
 const bend=(x,y)=>{const d=Math.hypot(x,y)/215,k=1.08-.2*d*d;return[CX+x*k,CY+y*k]};
 const quad=(g,x,y,w,h,c)=>{const q=[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],o=[];q.forEach((a,i)=>{const b=q[(i+1)%4];for(let k=0;k<8;k++)o.push(bend(lerp(a[0],b[0],k/8),lerp(a[1],b[1],k/8)))});g.fillStyle=c;g.fill(poly(o))};
 const arc=(g,r,a,b,w,c)=>{const q=Array.from({length:7},(_,i)=>{const A=lerp(a,b,i/6);return[CX+Math.cos(A)*r,CY+Math.sin(A)*r]});brush(g,q,w,c,.3,.3,28)};
 WORLDS.ftc2={box:[1000,560],edge:'double',line:P,cut:[[0,.05],[1,0],[1,.96],[0,1]],
 layers:[[.18,g=>{g.fillStyle=K;g.fillRect(-80,-80,1160,720);const r=rnd(19);
   for(let i=0;i<120;i++){const a=r()*TAU,e=310+r()*r()*300,o=1200,w=.004+r()*.016;g.fillStyle=r()<.8?P:G;g.fill(poly([[CX+Math.cos(a)*e,CY+Math.sin(a)*e],[CX+Math.cos(a+w)*o,CY+Math.sin(a+w)*o],[CX+Math.cos(a-w)*o,CY+Math.sin(a-w)*o]]))}
   // camera body
   at(g,CX,CY,-.11,1,()=>{const B=poly([[-560,-258],[180,-292],[286,-210],[292,222],[196,300],[-560,330]]);g.fillStyle=P;g.fill(B);clip(g,B,()=>{tone(g,-560,-300,880,640,(x,y)=>clamp((y+x*.25)/300+.3),K,.79,8);g.fillStyle=K;g.fillRect(-560,205,900,160);g.fillRect(-520,-258,190,600)});inkline(g,B,13,K);
     for(const[w,c]of[[46,K],[24,'#3a3840']])brush(g,[[-330,150],[-420,235],[-520,215],[-640,120]],w,c,.02,.02);g.fillStyle=K;for(let i=0;i<5;i++)g.fill(poly([[170+i*22,-150],[182+i*22,-150],[182+i*22,150],[170+i*22,150]]));for(const[x,y]of[[-292,-226],[-292,265],[232,-200],[232,208]]){g.fillStyle=G;g.fill(circ(x,y,20));inkline(g,circ(x,y,20),6,K);brush(g,[[x-12,y+7],[x,y],[x+12,y-7]],8,K)}})}]],
 live(g,t){const c=t%5.4,snap=ease(clamp((c-2.5)/.2)),r=rnd(4);
   // barrel
   const O=(r,f)=>{g.fillStyle=f;g.fill(circ(CX,CY,r))};O(R,K);O(R-12,P);O(R-24,K);
   g.strokeStyle=G;g.lineWidth=11;g.beginPath();for(let i=0;i<74;i++){const a=i/74*TAU;g.moveTo(CX+Math.cos(a)*(R-58),CY+Math.sin(a)*(R-58));g.lineTo(CX+Math.cos(a)*(R-30),CY+Math.sin(a)*(R-30))}g.stroke();
   O(R-66,P);O(R-78,K);O(R-92,'#2a2830');O(R-100,'#121016');
   arc(g,R-44,2.6,4.6,18,P);arc(g,R-86,.2,1.7,9,Yl);
   // glass and what it sees
   const gl=circ(CX,CY,205);clip(g,gl,()=>{g.fillStyle='#24222a';g.fill(gl);g.fillStyle='#4a4750';g.fill(poly([bend(-230,85),bend(-70,70),bend(100,92),bend(230,75),[CX+230,CY+230],[CX-230,CY+230]]));
     // the underside of a hive cell: red rims, clear wall, one sticker with four tags, the arm in the middle
     const U=16.5;quad(g,TX-178,TY-112,356,224,'#6d6a73');quad(g,TX-178,TY-112,356,26,'#c42a3e');quad(g,TX-178,TY+86,356,28,'#c42a3e');quad(g,TX-8.9*U,TY-2.7*U,17.8*U,5.4*U,'#f4f1ea');quad(g,TX-8.9*U,TY+2.1*U,17.8*U,.6*U,'#c42a3e');
     (DATA.tags||[]).forEach((b,n)=>{const z=[-6.5,-2.75,2.75,6.5][n]*U,s=3.5*U,e=s/8;quad(g,TX+z-s/2,TY-s/2-3,s,s,K);for(let y=1;y<7;y++)for(let x=1;x<7;x++)if(b[y*8+x]==='1')quad(g,TX+z-s/2+x*e-.3,TY-s/2-3+y*e-.3,e+.6,e+.6,'#f4f1ea')});
     quad(g,TX-.85*U-4,TY-124,1.7*U+8,340,K);quad(g,TX-.85*U,TY-124,1.7*U,340,'#b9b6bd');
     tone(g,CX-210,CY-210,420,420,(x,y)=>clamp((Math.hypot(x-CX-TX*.9,y-CY-TY+14)-152)/80),K,.79,9);g.globalAlpha=.13;g.fillStyle=P;g.fill(poly([[CX-230,CY+40],[CX+60,CY-230],[CX+135,CY-230],[CX-230,CY+120]]));g.globalAlpha=1});
   line(g,gl,9,K);
   // wet shine
   g.fillStyle=P;at(g,CX-108,CY-112,-.72,1,()=>g.fill(circ(0,0,78,30)));g.fill(circ(CX-162,CY-28,17,13));at(g,CX+112,CY+128,-.72,1,()=>{g.globalAlpha=.75;g.fill(circ(0,0,44,13));g.globalAlpha=1});arc(g,183,-1.25,-.2,13,P);
   // reticle: hunts, then snaps
   const hx=TX+Math.sin(c*3.7)*135+Math.sin(c*9)*22,hy=TY+Math.cos(c*4.9)*105+Math.sin(c*11)*16,[X,Y]=bend(lerp(hx,TX,snap),lerp(hy,TY,snap)),q=lerp(122+Math.sin(c*8)*18,128,snap),w=lerp(13,20,snap),spin=(1-snap)*c*2.4,qx=q*lerp(1,1.30,snap),qy=q*lerp(1,.74,snap);
   at(g,X,Y,spin,1,()=>{for(const[W,col]of[[w+12,K],[w,Yl]]){g.lineWidth=W;g.strokeStyle=col;g.lineCap='square';g.beginPath();for(const a of[-1,1])for(const b of[-1,1]){g.moveTo(a*qx,b*(qy-46));g.lineTo(a*qx,b*qy);g.lineTo(a*(qx-46),b*qy)}for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){g.moveTo(a*(qx-(snap===1?18:34)),b*(qy-(snap===1?18:34)));g.lineTo(a*(qx+34),b*(qy+34))}g.stroke()}
     if(snap===1){g.fillStyle=K;g.fill(circ(0,0,17));g.fillStyle=Yl;g.fill(circ(0,0,10))}});
   if(c>=2.5&&c<3.1){const k=(c-2.5)/.6;for(let i=0;i<14;i++){const a=i/14*TAU+.2,d=185+k*70;brush(g,[[X+Math.cos(a)*d,Y+Math.sin(a)*d],[X+Math.cos(a)*(d+45),Y+Math.sin(a)*(d+45)],[X+Math.cos(a)*(d+100*(1-k)+40),Y+Math.sin(a)*(d+100*(1-k)+40)]],17,Yl,.1,.8,6)}}},
 top(g,t){const c=t%5.4;if(c>=2.6){const k=1+.3*(1-ease(clamp((c-2.6)/.2)));sfx(g,'LOCK',800,395,150*k,-.14,Yl,K,P)}}}}

/* ---------- FTC 3: hands off ---------- */
{const K='#0a090c',P='#eae7e2',Yl='#e9a91f',G='#8d8a90',D='#4c4950';let H=null;
 const sh=(g,d,f,v,w=9,c=K)=>{g.fillStyle=f;g.fill(d);if(v)clip(g,d,()=>tone(g,-400,-400,800,800,v,c,.79,8));inkline(g,d,w,K)};
 // a gloved right hand, palm to us, fingers up. 0,0 is the wrist.
 const hand=g=>{const shade=(x,y)=>clamp((x+y*.22-30)/170)*.85;
   const finger=(x,y,a,l,w)=>at(g,x,y,a,1,()=>{const d=curve([[-w,20],[-w*.96,-l*.45],[-w*1.04,-l*.62],[-w*.86,-l],[0,-l-w*.9],[w*.86,-l],[w*1.04,-l*.62],[w*.96,-l*.45],[w,20]]);sh(g,d,P,shade);brush(g,[[-w*.8,-l*.52],[0,-l*.46],[w*.8,-l*.54]],7,K)});
   finger(-66,-132,-.34,88,22);finger(-24,-158,-.1,118,24);finger(28,-160,.09,128,25);finger(76,-138,.3,108,24);
   const palm=curve([[-66,10],[-88,-62],[-94,-140],[-62,-172],[0,-184],[66,-176],[100,-138],[90,-58],[64,10]]);sh(g,palm,P,shade);
   const th=curve([[46,-14],[96,-48],[136,-96],[166,-116],[184,-96],[166,-66],[126,-14],[72,26]]);
   const T=curve([[-46,-10],[-90,-44],[-134,-82],[-168,-118],[-156,-146],[-126,-142],[-92,-108],[-58,-92],[-30,-60]]);sh(g,T,P,(x,y)=>clamp((x+y+210)/150));brush(g,[[-28,-28],[-64,-62],[-62,-112]],9,K);
   const pad=curve([[-34,-120],[14,-134],[62,-116],[66,-56],[30,-22],[-12,-40]]);sh(g,pad,P,(x,y)=>clamp((x+y+60)/170)*.6,6);
   for(const x of[-52,-6,40])brush(g,[[x-14,-160],[x,-151],[x+18,-160]],6,K);
   // cuff
   const cuff=curve([[-78,-4],[0,8],[78,-4],[84,52],[0,66],[-84,52]]);sh(g,cuff,Yl,x=>clamp((x-10)/100),10,'#7a3f08');for(const y of[14,40])brush(g,[[-74,y],[0,y+12],[74,y]],6,K)};
 const arm=(g,s,w)=>{g.save();g.scale(s,1);const d=curve([[w[0]-48,w[1]+30],[w[0]+48,w[1]+24],[340,336],[316,398],[250,416],[178,372],[112,336],[132,262],[196,286],[252,328]]);sh(g,d,D,(x,y)=>clamp((y-330)/70),11);brush(g,[[w[0]-32,w[1]+40],[268,330],[240,358],[150,310]],11,P);brush(g,[[270,372],[300,362],[316,336]],9,K);g.restore()};
 WORLDS.ftc3={box:[1000,560],edge:'double',line:P,cut:[[0,0],[1,.045],[1,1],[0,.97]],
 layers:[[.2,g=>{g.fillStyle=P;g.fillRect(-80,-80,1160,720);const r=rnd(8);
   tone(g,-80,-80,1160,620,(x,y)=>clamp((Math.hypot(x-500,(y-250)*1.3)-190)/420),G,.79,8);
   for(let i=0;i<90;i++){const a=r()*TAU,e=330+r()*260,o=1100,w=.003+r()*.012;g.fillStyle=K;g.fill(poly([[500+Math.cos(a)*e,230+Math.sin(a)*e*.75],[500+Math.cos(a+w)*o,230+Math.sin(a+w)*o],[500+Math.cos(a-w)*o,230+Math.sin(a-w)*o]]))}
   // the driver, from below
   at(g,500,14,0,1,()=>{const body=curve([[-196,520],[-176,330],[-128,252],[-52,228],[0,240],[52,228],[128,252],[176,330],[196,520]]);sh(g,body,K,null,12);clip(g,body,()=>tone(g,-200,220,190,300,(x,y)=>clamp((-x-60)/130),G,.79,8));
     brush(g,[[-56,240],[0,300],[56,240]],13,P);brush(g,[[0,296],[4,370],[0,450]],8,D);
     const neck=poly([[-40,245],[-34,190],[34,190],[40,245],[0,272]]);sh(g,neck,P,()=>.45);
     const head=curve([[-70,110],[-66,54],[0,30],[66,54],[70,110],[46,188],[0,212],[-46,188]]);g.save();g.translate(0,0);sh(g,head,P,(x,y)=>clamp((x-30)/70+(y>188?.4:0)));g.restore();
     const hair=curve([[-82,118],[-86,46],[-40,6],[30,4],[82,42],[84,120],[66,86],[52,62],[20,80],[24,56],[-18,78],[-16,58],[-50,82],[-64,76]]);sh(g,hair,K,null,8);brush(g,[[-66,70],[-30,26],[26,20]],9,D);
     for(const s of[-1,1]){brush(g,[[s*48,108],[s*30,98],[s*10,110]],10,K);g.fillStyle=K;g.fill(circ(s*29,125,9,12));g.fillStyle=P;g.fill(circ(s*29-3,120,3.5))}
     brush(g,[[-20,170],[-4,164],[10,171],[22,165]],8,K);
     for(const s of[-1,1])arm(g,s,[348,258])});
   // the table, seen from just above its edge
   const top=poly([[115,388],[885,388],[1160,600],[-160,600]]);g.fillStyle=G;g.fill(top);clip(g,top,()=>{tone(g,-80,390,1160,260,(x,y)=>clamp(.75-(y-388)/90),K,.79,8);for(const x of[-60,180,820,1060])brush(g,[[500+(x-500)*.6,390],[500+(x-500)*1.35,610]],6,D);
     g.save();g.translate(16,18);g.globalAlpha=.55;at(g,500,440,0,.95,()=>{g.fillStyle=K;g.fill(curve([[-200,-60],[0,-55],[200,-60],[240,110],[150,125],[60,45],[-60,45],[-150,125],[-240,110]]))});g.restore();g.globalAlpha=1});
   line(g,poly([[115,388],[885,388]]),13,K);brush(g,[[120,395],[500,395],[880,395]],7,P);
   // the gamepad, left alone
   for(const[w,c]of[[20,K],[8,P]])brush(g,[[500,412],[530,370],[610,388],[700,428],[880,412],[1080,440]],w,c,.02,.02);
   at(g,500,434,-.035,.93,()=>{const pad=curve([[-112,-62],[-52,-70],[0,-58],[52,-70],[112,-62],[170,-28],[218,58],[212,100],[172,106],[104,40],[44,32],[-44,32],[-104,40],[-172,106],[-212,100],[-218,58],[-170,-28]]);
     g.save();g.translate(0,15);sh(g,pad,G,null,12);g.restore();sh(g,pad,P,(x,y)=>clamp((y-40)/130+(Math.abs(x)-160)/160)*.8,13);brush(g,[[-200,92],[-172,103],[-112,52]],7,P);brush(g,[[-214,60],[-178,-20],[-112,-55]],6,G);
     for(const s of[-1,1])sh(g,curve([[s*88,-66],[s*108,-86],[s*146,-74],[s*152,-50]]),D,null,8);
     sh(g,rect(-52,-42,104,46),K,null,6);brush(g,[[-38,-30],[0,-33],[30,-30]],7,G);
     g.fillStyle=K;g.fill(circ(-120,-14,37));for(const d of[[-9,-27,18,54],[-27,-9,54,18]]){g.fillStyle=P;g.fillRect(-120+d[0],-14+d[1],d[2],d[3])}
     for(const[x,y]of[[120,-38],[144,-14],[120,10],[96,-14]]){sh(g,circ(x,y,14),Yl,null,6)}
     for(const x of[-56,56]){sh(g,circ(x,26,32),K,null,6);sh(g,circ(x,19,23),D,null,6);brush(g,[[x-14,13],[x,7],[x+12,11]],5,P)}})}]],
 prep(){H=document.createElement('canvas');H.width=Math.round(440/PX);H.height=Math.round(440/PX);const g=H.getContext('2d');g.scale(H.width/440,H.width/440);g.translate(220,350);hand(g)},
 live(g,t){if(!H)return;const r=rnd(Math.floor(t*12)+3);for(const s of[-1,1]){const x=500+s*348+(r()-.5)*5,y=262+(r()-.5)*5;g.save();g.translate(x,y);g.rotate(s*.16);g.scale(s*.79,.79);g.drawImage(H,-220,-350,440,440);g.restore();
     for(let i=0;i<3;i++){const a=-1.57+s*(.55+i*.3),d=178+(Math.floor(t*6)%2)*8;brush(g,[[x+s*26+Math.cos(a)*d*.8,y-62+Math.sin(a)*d*.8],[x+s*26+Math.cos(a)*(d*.8+22),y-62+Math.sin(a)*(d*.8+22)],[x+s*26+Math.cos(a)*(d*.8+46),y-62+Math.sin(a)*(d*.8+46)]],11,K,.2,.4,6)}}
   // one drop of sweat
   const k=(t%2.6)/2.6;at(g,612+k*4,112+ease(k)*80,-.12,1,()=>{const d=curve([[0,-44],[13,-14],[24,8],[15,27],[0,31],[-15,27],[-24,8],[-13,-14]]);g.fillStyle=P;g.fill(d);line(g,d,8,K);brush(g,[[-12,2],[-12,16],[0,22]],7,G)})},
 top(g){caption(g,'First 30 seconds: hands off.',196,20,46,P,K,-.025)}}}

/* ---------- Chronon 2: a hundred ordinary universes ---------- */
{const K='#05020d',W='#fff6e2',HX=802,HY=218,HR=112;
 const krack=(g,n,r,d0,d1,z0)=>{g.fillStyle=K;g.beginPath();for(let i=0;i<n;i++){const a=r()*TAU,d=lerp(d0,d1,r()*r()),z=2+z0*r()*r()*(1-(d-d0)/(d1-d0)*.6),x=HX+Math.cos(a)*d,y=HY+Math.sin(a)*d;g.moveTo(x+z,y);g.arc(x,y,z,0,TAU)}g.fill()};
 WORLDS.chronon2={box:[1000,560],edge:'clean',line:'#e8dcff',cut:[[0,0],[1,.05],[1,.96],[0,1]],
 layers:[[.22,g=>{g.fillStyle='#07031a';g.fillRect(-80,-80,1160,720);const r=rnd(61);for(let i=0;i<170;i++){g.fillStyle=['#e8dcff','#7f6bd0','#4f8ad8'][i%3];g.fill(circ(r()*1160-80,r()*720-80,.8+r()*r()*3))}
     tone(g,-80,-80,1160,720,(x,y)=>.55*clamp(1-Math.abs((y-150)-(x-500)*-.16)/200),'#2a1066',.4,8);
     // 10 x 10, back row first
     for(let j=9;j>=0;j--){const z=1+.3*j,y=22+466/z,R=43/Math.pow(z,.86);for(let i=0;i<10;i++){const x=482+(i-4.5)*99/z-3.1*j*j,d=circ(x,y,R),A=Math.atan2(HY-y,HX-x),v=(i*7+j*3)%5<2;
       g.fillStyle=K;g.fill(circ(x,y,R+3.5/Math.sqrt(z)));g.fillStyle=v?'#3b2184':'#1d3484';g.fill(d);clip(g,d,()=>{g.fillStyle=v?'#7a52d8':'#4478d8';g.fill(circ(x+Math.cos(A)*R*.36,y+Math.sin(A)*R*.36,R*.8));g.fillStyle=v?'#3b2184':'#1d3484';g.fill(circ(x+Math.cos(A)*R*.02,y+Math.sin(A)*R*.02,R*.76));if(j<5)tone(g,x-R,y-R,R*2,R*2,(a,b)=>clamp(-((a-x)*Math.cos(A)+(b-y)*Math.sin(A))/R+.15),K,.5,6)});
       const lit=clamp((470-Math.hypot(x-HX,y-HY))/200);if(lit){g.globalAlpha=lit;brush(g,[-1,-.5,0,.5,1].map(u=>[x+Math.cos(A+u)*R*.86,y+Math.sin(A+u)*R*.86]),R*.2,'#ff7a2e',.3,.3,10);g.globalAlpha=1}
       g.fillStyle='#b9c8ff';g.fill(circ(x+Math.cos(A)*R*.55,y+Math.sin(A)*R*.55,R*.13))}}}],
   [.34,g=>{const halo=(R,c,v)=>tone(g,HX-R,HY-R,R*2,R*2,(x,y)=>clamp((1-Math.hypot(x-HX,y-HY)/R)*v),c,.4,8);halo(285,'#c81f86',1.5);halo(230,'#ff7a2e',2);halo(175,'#ffae2b',2.6)}]],
 live(g,t){const r=rnd(77),q=rnd(Math.floor(t*12)%6+3),pulse=1+Math.sin(t*3)*.025;
   for(let i=0;i<34;i++){const a=i/34*TAU+r()*.14+Math.sin(t*1.5+i)*.02,d=HR+6+q()*14,e=HR+55+r()*r()*230+q()*22;brush(g,[[HX+Math.cos(a)*d,HY+Math.sin(a)*d],[HX+Math.cos(a)*(d+e)/2,HY+Math.sin(a)*(d+e)/2],[HX+Math.cos(a)*e,HY+Math.sin(a)*e]],9+r()*15,i%3?'#ffae2b':W,.06,.9,5)}
   at(g,HX,HY,t*.12,pulse,()=>{g.translate(-HX,-HY);krack(g,260,rnd(5),HR+2,HR+118,20)});
   for(const[R,c]of[[HR+7,K],[HR,W],[HR-13,'#ffae2b'],[HR-30,'#ff7a2e'],[HR-45,'#ffd9a0'],[HR-70,W]]){g.fillStyle=c;const p=ring(HX,HY,R*pulse,R*pulse,16).map(([x,y])=>[x+(q()-.5)*(R<HR?17:4),y+(q()-.5)*(R<HR?17:4)]);g.fill(curve(p))}
   g.fillStyle=K;g.beginPath();for(let i=0;i<22;i++){const a=r()*TAU+t*.4,d=60+r()*42,z=2+r()*r()*11;g.moveTo(HX+Math.cos(a)*d+z,HY+Math.sin(a)*d);g.arc(HX+Math.cos(a)*d,HY+Math.sin(a)*d,z,0,TAU)}g.fill()},
 top(g){caption(g,'100 ordinary universes. No match.',30,30,46,'#e8dcff',K,-.025)}}}

/* ---------- Chronon 3: we hide a pattern ---------- */
{const K='#05020d',W='#fff6e2',Or='#ffae2b',Sk='#c2876e',Sh='#5c2350',SX=398,SY=318;let H=null;
 const PAT=[[92,214],[168,352],[246,238],[SX,SY]];
 // a tapering limb: points [x,y,half width]
 const limb=p=>{const s=spline(p.map(q=>[q[0],q[1]]),24),L=[],R=[];s.forEach((q,i)=>{const u=s[Math.max(0,i-1)],v=s[Math.min(24,i+1)],A=Math.atan2(v[1]-u[1],v[0]-u[0]),k=i/24*(p.length-1),j=Math.min(p.length-2,k|0),w=lerp(p[j][2],p[j+1][2],k-j);L.push([q[0]-Math.sin(A)*w,q[1]+Math.cos(A)*w]);R.push([q[0]+Math.sin(A)*w,q[1]-Math.cos(A)*w])});
   const e=s[24],b=s[23],A=Math.atan2(e[1]-b[1],e[0]-b[0]),w=p[p.length-1][2],cap=[];for(let i=1;i<8;i++){const a=A+Math.PI/2-i/8*Math.PI;cap.push([e[0]+Math.cos(a)*w,e[1]+Math.sin(a)*w])}return poly(L.concat(cap,R.reverse()))};
 const skin=(g,d,v,w=13)=>{line(g,d,w*1.7,K);g.fillStyle=Sk;g.fill(d);clip(g,d,()=>tone(g,250,0,900,600,v,Sh,.79,8))};
 const hand=g=>{
   // three fingers tucked behind
   for(const[p,f]of[[[[706,208,42],[640,292,34],[668,352,24]],0],[[[664,196,45],[574,268,37],[592,338,25]],1],[[[626,184,46],[520,230,39],[522,308,26]],2]]){const d=limb(p);skin(g,d,()=>.55);brush(g,[[p[1][0]-22,p[1][1]-12],[p[1][0]+2,p[1][1]+4],[p[1][0]+26,p[1][1]+2]],9,K)}
   const idx=limb([[662,168,62],[548,168,48],[478,212,39],[434,272,32],[420,322,23]]);skin(g,idx,(x,y)=>clamp((y-x*.55+70)/120)*.7);
   brush(g,[[520,160],[532,190],[530,212]],9,K);brush(g,[[454,226],[476,244],[496,250]],8,K);
   const palm=curve([[608,128],[702,84],[800,70],[864,146],[830,246],[746,300],[668,278],[628,210]]);skin(g,palm,(x,y)=>clamp((x*.3+y-390)/120));
   brush(g,[[634,140],[698,150],[770,120]],7,K);brush(g,[[642,176],[700,200],[786,190]],6,Sh);
   const th=limb([[772,222,62],[668,330,52],[570,382,37],[500,398,30],[446,404,22]]);skin(g,th,(x,y)=>clamp((y-372)/52));
   brush(g,[[590,352],[584,382],[592,414]],9,K);brush(g,[[730,200],[700,260],[650,292]],10,K);
   // nails and the light of the star
   for(const[x,y,a]of[[424,300,-1.25],[466,388,.12]])at(g,x,y,a,1,()=>{g.fillStyle='#e6b9a4';g.fill(circ(0,0,24,13));line(g,circ(0,0,24,13),5,K)});
   for(const p of[[[556,140],[490,180],[438,236],[403,310]],[[600,400],[520,434],[450,424]],[[544,208],[512,260],[505,316]]])brush(g,p,10,Or);
   brush(g,[[800,80],[700,92],[606,132],[520,122]],9,'#8a6cff');
   // forearm, then the rolled sleeve
   const arm=limb([[786,180,92],[880,108,96],[966,48,104]]);skin(g,arm,(x,y)=>clamp((y+x*.72-800)/110));brush(g,[[812,96],[880,48],[944,8]],8,'#8a6cff');for(let i=0;i<11;i++){const x=846+i*11,y=196-i*7+(i%3)*9;brush(g,[[x,y],[x+9,y-12],[x+22,y-18]],4,K)}
   const sl=curve([[862,-40],[936,-12],[1000,64],[1038,172],[1180,120],[1140,-220],[940,-200]]);line(g,sl,20,K);g.fillStyle='#4a3cc0';g.fill(sl);clip(g,sl,()=>tone(g,820,-200,400,420,(x,y)=>clamp((x+y-1060)/200),K,.79,8));
   for(const[dx,w]of[[0,30],[34,27],[66,25]]){const p=[[864+dx,-34-dx*.5],[912+dx,-2-dx*.5],[982+dx,66-dx*.5],[1024+dx,166-dx*.5]];brush(g,p,w+15,K,.06,.06);brush(g,p,w,dx%68?'#2b2378':'#453aa8',.08,.08)}};
 const star=(g,x,y,R,c,rot=0,k=.17)=>{const q=[];for(let i=0;i<16;i++){const a=i/16*TAU+rot,d=i%4===0?R:i%2===0?R*.42:R*k;q.push([x+Math.cos(a)*d,y+Math.sin(a)*d])}g.fillStyle=c;g.fill(poly(q))};
 WORLDS.chronon3={box:[1000,560],edge:'clean',line:'#e8dcff',cut:[[0,.05],[1,0],[1,1],[0,.95]],
 layers:[[.25,g=>{g.fillStyle='#07031a';g.fillRect(-80,-80,1160,720);const r=rnd(31);
     tone(g,-80,-80,1160,720,(x,y)=>.75*clamp(1-Math.hypot(x-SX,(y-SY)*1.3)/470),'#2a1066',.4,9);
     // the chart
     g.save();g.translate(330,500);g.rotate(-.16);g.scale(1,.56);for(let i=1;i<9;i++)line(g,circ(0,0,i*112),i%3?2.6:5,'#4a3a9a');for(let i=0;i<22;i++){const a=i/22*TAU;line(g,poly([[Math.cos(a)*112,Math.sin(a)*112],[Math.cos(a)*1000,Math.sin(a)*1000]]),2.4,'#3a2c80')}for(let i=0;i<180;i++){const a=i/180*TAU,e=448;line(g,poly([[Math.cos(a)*e,Math.sin(a)*e],[Math.cos(a)*(e+(i%5?13:26)),Math.sin(a)*(e+(i%5?13:26))]]),3.5,'#7f6bd0')}g.restore();
     for(let i=0;i<190;i++){const x=r()*1100-50,y=r()*660-50,s=r();g.fillStyle=['#e8dcff','#7f6bd0','#4f8ad8'][i%3];g.fill(circ(x,y,1+s*s*4.5));if(i%23===0)star(g,x,y,13+s*9,'#b9c8ff')}
     tone(g,SX-210,SY-210,420,420,(x,y)=>clamp((1-Math.hypot(x-SX,y-SY)/205)*1.9),'#ff2d8c',.4,8);tone(g,SX-150,SY-150,300,300,(x,y)=>clamp((1-Math.hypot(x-SX,y-SY)/145)*2.3),Or,1.1,8);
     for(let i=1;i<PAT.length;i++)line(g,poly([PAT[i-1],PAT[i]]),12,K);for(let i=1;i<PAT.length;i++)line(g,poly([PAT[i-1],PAT[i]]),5,'#ff2d8c');
     for(const[x,y]of PAT.slice(0,3)){g.fillStyle=K;g.fill(circ(x,y,22));star(g,x,y,42,Or);g.fillStyle=W;g.fill(circ(x,y,10))}
     g.fillStyle=K;for(let i=0;i<95;i++){const a=r()*TAU,d=88+r()*r()*120,z=2+r()*r()*17*(1-(d-88)/170);g.fill(circ(SX+Math.cos(a)*d,SY+Math.sin(a)*d,z))}}]],
 prep(){H=document.createElement('canvas');H.width=Math.round(900/PX);H.height=Math.round(700/PX);const g=H.getContext('2d');g.scale(H.width/900,H.width/900);g.translate(-250,120);hand(g)},
 live(g,t){if(!H)return;const k=Math.sin(t*1.3),b=1+Math.sin(t*5)*.06;const r=rnd(8);
   for(let i=0;i<18;i++){const a=i/18*TAU+r()*.2,d=78+((t*26+i*17)%34),e=d+30+r()*90;brush(g,[[SX+Math.cos(a)*d,SY+Math.sin(a)*d],[SX+Math.cos(a)*(d+e)/2,SY+Math.sin(a)*(d+e)/2],[SX+Math.cos(a)*e,SY+Math.sin(a)*e]],11,i%2?W:Or,.1,.9,4)}
   g.fillStyle=K;g.fill(circ(SX,SY,45));star(g,SX,SY,112*b,Or,.2);star(g,SX,SY,84*b,W,.2,.3);g.fillStyle=W;g.fill(circ(SX,SY,30*b));
   g.save();g.translate(SX+k*3,SY+k*5);g.scale(.83,.83);g.translate(-398,-372);g.drawImage(H,250,-120,900,700);g.restore()},
 top(g){caption(g,'We hid one pattern ourselves.',38,462,46,'#e8dcff',K,.012)}}}

/* ---------- Ghostwall 3: eighty-three bugs ---------- */
{const N=160,M=90,c=document.createElement('canvas');c.width=N;c.height=M;const q=c.getContext('2d');
 const R=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(Math.round(x),Math.round(y),w,h)};
 const spr=(a,x,y,col)=>a.forEach((l,j)=>{for(let i=0;i<l.length;i++)if(l[i]!=='.')R(x+i,y+j,1,1,col[l[i]])});
 const BUG=[['..1...1..','...111...','1.11111.1','.1121211.','..11111..','.1.111.1.','1.......1'],['.1.....1.','...111...','..11111..','11121211.','..11111.1','11.111.1.','...1.1..1']];
 const GH=['...11111...','.111111111.','11111111111','11221112211','11231112311','11111111111','11111111111','11111111111','11.11.11.11'];
 // exactly 44 of the 83 are caught
 const CAUGHT=(()=>{const r=rnd(83),a=Array.from({length:83},(_,i)=>i);for(let i=82;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return new Set(a.slice(0,44))})();
 WORLDS.ghostwall3={box:[1000,560],edge:'pixel',px:160,line:'#2fb5a4',cut:[[0,0],[1,0],[1,1],[0,1]],
 layers:[],
 live(g,t,p,P){const k=Math.floor(t*12),r=rnd(4);
  R(0,0,N,M,'#080b1a');for(let i=0;i<50;i++){const x=r()*N,y=r()*M;R(x,y,1,1,(k>>3)%9===i%9?'#141c40':'#2a3368')}
  R(0,78,N,12,'#121838');R(0,78,N,1,'#2a3368');for(let x=0;x<N;x+=10)R(x,88,6,1,'#3a4170');
  for(let n=0;n<83;n++){const col=n%12,rw=Math.floor(n/12),x=9+col*12+(rw===6?6:0),y=15+rw*9;
   if(CAUGHT.has(n)){spr(BUG[0],x,y,{1:'#55536e',2:'#2a2942'});const F='#ff3b57';R(x+4,y-1,1,2,F);R(x+4,y+5,1,2,F);R(x-1,y+3,3,1,F);R(x+7,y+3,3,1,F);R(x+4,y+3,1,1,F)}
   else{const a=((k>>1)+n*5)%4,f=a%2;spr(BUG[f],x+(a===1?1:a===3?-1:0),y-(f&&n%3===0?1:0),{1:n%4?'#4ee07a':'#8cf58a',2:'#082018'})}}
  // the ghost on patrol
  const u=(t*17)%268,dir=u<134?1:-1,x=Math.round(7+(u<134?u:268-u)),y=78+((k>>2)%2);
  for(let i=0;i<14;i++){const bx=dir>0?x+12+i:x-2-i;if((i+k)%3===0)R(bx,y+4-(i>>2),1,1,'#7fe8d8'),R(bx,y+5+(i>>2),1,1,'#7fe8d8')}
  spr(GH,x,y,{1:'#dcd8f4',2:'#dcd8f4',3:'#191332'});R(x+(dir>0?3:2),y+3,2,2,'#191332');R(x+(dir>0?8:7),y+3,2,2,'#191332');
  g.imageSmoothingEnabled=false;const w=P.w,h=P.h,s=Math.max(w/N,h/M);g.setTransform(P.D,0,0,P.D,P.m*P.D,P.m*P.D);g.drawImage(c,(w-N*s)/2,(h-M*s)/2,N*s,M*s);g.imageSmoothingEnabled=true},
 top(g){caption(g,'83 real infections. 53% caught by habit alone.',42,14,42,'#a8e6dc','#080b1a',0)}}}

/* ---------- Teams 2: build it ---------- */
{const K='#0d080c',P='#d8d0c4',Rd='#a3163c',Bl='#1f4a78',Yl='#c9921f',HX=690,HY=300;let F=null;
 const torn=(w,h,r,a=9)=>rough([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],a,17,r);
 const cut=(g,p,c,f)=>{const d=poly(p);g.save();g.translate(9,12);g.fillStyle='rgb(5 2 5/.75)';g.fill(d);g.restore();g.lineWidth=11;g.strokeStyle=P;g.lineJoin='round';g.stroke(d);g.fillStyle=c;g.fill(d);if(f)clip(g,d,f)};
 const tape=(g,x,y,a,w=130)=>at(g,x,y,a,1,()=>{g.globalAlpha=.66;g.fillStyle='#b9a878';g.fill(poly([[-w/2,-21],[-w/2+7,-10],[-w/2,0],[-w/2+7,11],[-w/2,22],[w/2,22],[w/2-7,10],[w/2,0],[w/2-7,-11],[w/2,-21]]));g.globalAlpha=1});
 // ragged hole: spikes of torn paper bent towards us
 const hole=(()=>{const r=rnd(23);return Array.from({length:18},(_,i)=>{const a=i/18*TAU+(r()-.5)*.12,d=i%2?150+r()*35:235+r()*55;return[HX+40+Math.cos(a)*d*1.08,HY+40+Math.sin(a)*d*.95]})})();
 const flap=(g,i,len,col,r)=>{const a=hole[(i+17)%18],b=hole[(i+1)%18],m=hole[i],cx=HX+40,cy=HY+40,A=Math.atan2(m[1]-cy,m[0]-cx),tip=[m[0]+Math.cos(A+(r()-.5)*.5)*len,m[1]+Math.sin(A+(r()-.5)*.5)*len];
   cut(g,rough([a,tip,b,m],8,20,r),col,()=>tone(g,tip[0]-260,tip[1]-260,520,520,(x,y)=>clamp(1-Math.hypot(x-m[0],y-m[1])/120),K,.79,8))};
 // a photocopy of a fist round a wrench
 const art=g=>{const copy=(d,v,light=P)=>{g.fillStyle=light;g.fill(d);clip(g,d,()=>tone(g,-320,-340,640,800,v,K,.79,8));inkline(g,d,11,K)};
   const q=[[-44,-302],[-44,-232],[-24,-208],[24,-208],[44,-232],[44,-302]];for(let i=0;i<=16;i++){const a=lerp(-1.13,4.27,i/16);q.push([Math.cos(a)*104,-216+Math.sin(a)*96])}
   const head=poly(q),shaft=poly([[-34,-140],[34,-140],[30,250],[-30,250]]),end=circ(0,268,56),arm=curve([[-20,40],[92,-20],[190,90],[320,200],[470,290],[350,500],[210,360],[90,220],[-30,130]]);
   for(const d of[head,arm,shaft,end]){g.lineWidth=34;g.strokeStyle=P;g.lineJoin='round';g.stroke(d)}
   copy(arm,(x,y)=>clamp((y-x*.62-90)/110+.1));brush(g,[[110,110],[220,205],[360,300]],10,K);brush(g,[[160,60],[260,140],[390,245]],7,K);const steel=(x,y)=>clamp(x/90+.3+(y>-175&&y<-140?.4:0));copy(shaft,steel,'#aaa49c');copy(end,steel,'#aaa49c');g.fillStyle=K;g.fill(circ(0,272,22));copy(head,(x,y)=>clamp((x+(y+216)*.4)/120+.25),'#aaa49c');
   brush(g,[[-70,-264],[-90,-212],[-68,-158]],17,P);brush(g,[[0,-130],[-6,0],[-4,120]],9,P);
   
   const back=curve([[20,-86],[108,-76],[140,-10],[124,70],[60,108],[0,90]]);g.lineWidth=34;g.strokeStyle=P;g.stroke(back);copy(back,(x,y)=>clamp((x-40)/100+.15));
   // four fingers wrapped round the handle
   [[-72,-96,.02],[-22,-108,0],[28,-102,-.02],[76,-84,-.05]].forEach(([y,x,a],i)=>at(g,0,y,a,1,()=>{const d=curve([[x,0],[x+14,-25],[x+60,-28],[40,-25],[78,-20],[82,18],[40,27],[x+60,27],[x+14,23]]);g.lineWidth=30;g.strokeStyle=P;g.stroke(d);copy(d,(X,Y)=>clamp(Y/34+.1+(X-10)/200));brush(g,[[x+44,-20],[x+54,0],[x+46,20]],8,K);brush(g,[[x+10,-8],[x+22,-14],[x+36,-14]],7,K)}));
   const th=curve([[132,-20],[96,-66],[40,-84],[-22,-76],[-46,-50],[-24,-28],[26,-34],[60,-6],[82,50],[128,56]]);g.lineWidth=16;g.strokeStyle=K;g.stroke(th);copy(th,(x,y)=>clamp((y+x*.5+6)/90));brush(g,[[-30,-60],[-14,-66],[4,-62]],8,K);brush(g,[[52,-52],[72,-34],[82,-10]],9,K)};
 WORLDS.teams2={box:[1000,560],edge:'torn',line:P,cut:[[0,0],[.995,.03],[.985,1],[.008,.97]],
 layers:[[.2,g=>{g.fillStyle=K;g.fillRect(-80,-80,1160,720);const r=rnd(41);tone(g,-80,-80,1160,720,(x,y)=>.2+.16*Math.sin(x*.012)*Math.sin(y*.015),'#4a1428',.2,8);
   at(g,330,330,-.13,1,()=>cut(g,torn(860,400,r,26),Rd,()=>tone(g,-440,-210,880,420,(X,Y)=>clamp(.08+(X/860+.5)*.4*(Y/400+.5)+.12),K,.79,8)));
   at(g,800,110,.2,1,()=>cut(g,torn(520,300,r,30),'#211a20',()=>{g.fillStyle='#8c857c';for(let i=0;i<9;i++)g.fillRect(-210,-110+i*26,200+r()*180,7)}));
   at(g,180,570,.07,1,()=>cut(g,torn(560,190,r,22),Bl,()=>tone(g,-280,-95,560,190,(X,Y)=>clamp(.2+(Y/190)*.6),K,.79,8)));
   const blot=(x,y,R,n,col)=>{g.fillStyle=col;g.fill(curve(ring(x,y,R,R,14).map(([a,b])=>[a+(r()-.5)*R*.5,b+(r()-.5)*R*.5])));for(let i=0;i<n;i++){const a=r()*TAU,d=R*(1+r()*r()*2.4);g.fill(circ(x+Math.cos(a)*d,y+Math.sin(a)*d,3+r()*R*.18*(1-(d-R)/R/2.6)))}};blot(90,70,46,26,K);blot(470,500,34,22,K);blot(920,470,40,24,Yl);
   // the hole
   const h=poly(rough(hole,14,22,r));g.fillStyle='#050205';g.fill(h);
   for(let i=0;i<18;i+=2)flap(g,i,70+r()*70,i%4?'#211a20':Rd,r);
   for(const[a,b]of[[[HX-210,HY-190],[HX-330,HY-280]],[[HX+270,HY-120],[HX+400,HY-190]],[[HX-190,HY+200],[HX-260,HY+290]]])brush(g,[a,b],17,P)}]],
 prep(){F=document.createElement('canvas');F.width=Math.round(700/PX);F.height=Math.round(900/PX);const g=F.getContext('2d');g.scale(F.width/700,F.width/700);g.translate(350,350);art(g)},
 live(g,t){if(!F)return;const b=Math.floor(t*4),J=(i,a=8)=>{const q=rnd(b*7+i*13+1);return[(q()-.5)*a,(q()-.5)*a,(q()-.5)*.035]};
   let j=J(1,12);at(g,HX+j[0],HY+j[1],-.36+j[2],.9,()=>g.drawImage(F,-350,-350,700,900));
   // the flaps in front of the arm
   const r=rnd(90);j=J(2,5);g.save();g.translate(j[0],j[1]);for(const i of[1,3,5]){const a=hole[i-1],m=hole[i],c=hole[i+1],mx=(a[0]+c[0])/2,my=(a[1]+c[1])/2;cut(g,rough([a,[m[0]+(m[0]-HX-40)*.15,m[1]+(m[1]-HY-40)*.15],c,[lerp(mx,HX+40,.2),lerp(my,HY+40,.2)]],9,24,r),i===3?'#211a20':Rd,()=>tone(g,mx-200,my-200,400,400,(x,y)=>clamp(1-Math.hypot(x-mx,y-my)/170),K,.79,9))}g.restore();
   [['B','#d8d0c4',K,'Anton',95,178,-.12],['U',K,P,'"Dela Gothic One"',185,168,.08],['I',Yl,K,'"Bungee Inline"',263,188,-.04],['L',Rd,P,'"Reggae One"',337,170,.11],['D',P,K,'"Dela Gothic One"',428,184,-.08],['I',K,P,'Anton',190,370,-.09],['T',P,Rd,'"Reggae One"',305,358,.08]].forEach(([ch,bg,fg,font,x,y,a],i)=>{const big=i>4,w=ch==='I'?(big?100:68):(big?142:94),h=big?190:150,[dx,dy,da]=J(i+5,6);
     at(g,x+dx,y+dy,a+da,1,()=>{cut(g,torn(w,h,rnd(60+i),9),bg);g.fillStyle=fg;lines(g,ch,0,6,big?155:ch==='U'||ch==='D'?92:118,`400 $px ${font},Impact`)})});
   j=J(20,4);tape(g,112+j[0],92+j[1],-.55);tape(g,372+j[0],438+j[1],-.2,150)},
 top(){}}}
