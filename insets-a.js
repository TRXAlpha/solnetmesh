// story panels

/* ---------- Ghost, under the brim ---------- */
{const K='#050407',P='#e9e3d6',Vi='#8a74ff';
 const cam=g=>{g.translate(500,280);g.rotate(-.075);g.translate(-500,-280)};
 const brimY=x=>112+Math.pow((x-470)/520,2)*92; // the underside of the brim sags at both ends
 const brim=()=>{const p=[[-140,-220],[1140,-220]];for(let x=1140;x>=-140;x-=80)p.push([x,brimY(clamp(x,-60,1060))]);return poly(p)};
 const drips=[[104,0],[318,.7],[702,1.5],[905,.35]];
 WORLDS.ghost2={box:[1000,560],edge:'clean',line:P,cut:[[0,0],[1,.05],[1,1],[0,.94]],
 layers:[[.15,g=>{BG(g,K);cam(g);const r=rnd(61);
   // the sheet: it fills the frame
   const sheet=curve([[-60,760],[-20,380],[60,120],[240,-40],[520,-90],[790,-20],[930,170],[990,420],[1040,760]]);g.fillStyle=P;g.fill(sheet);
   clip(g,sheet,()=>{
     const edge=y=>862+Math.sin(y*.011+.6)*30+(y-280)*.1,R=[[1200,700],[1200,-60]];for(let y=-60;y<=700;y+=40)R.push([edge(y),y]);g.fillStyle=K;g.fill(poly(R));
     for(let y=120;y<600;y+=19){const e=edge(y)+22,l=40+r()*105;brush(g,[[e,y],[e-l*.5,y+6],[e-l,y+17]],13,K,.05,.9,8)}
     tone(g,-60,330,420,300,(x,y)=>clamp((y-390)/300-x/520)*.85,K,.5,11);
     for(const f of[[[96,430],[70,520],[84,640]],[[860,420],[842,520],[872,640]]])brush(g,f,16,K,.5,.3);
     brush(g,[[874,130],[940,250],[962,370],[982,480],[1020,620]],38,Vi,.15,.2);brush(g,[[916,330],[926,420],[914,520]],11,Vi);
     // the shadow of the brim
     const S=[[-100,-100],[1100,-100]];for(let x=1100;x>=-100;x-=100)S.push([x,brimY(clamp(x,-60,1060))+54]);g.fillStyle=K;g.fill(poly(S));
     tone(g,-80,120,1160,260,(x,y)=>clamp(1.06-(y-brimY(x)-46)/105),K,.5,11);
   });
   line(g,sheet,20,K);line(g,sheet,7,P)}],
  [0,g=>{cam(g);const b=brim();g.fillStyle=K;g.fill(b);
   clip(g,b,()=>{const h=[[-100,-100],[1100,-100],[1100,44],[760,8],[480,0],[200,14],[-100,52]];g.fillStyle=Vi;g.fill(poly(h));tone(g,-60,-60,620,130,x=>clamp(.62-x/720),P,.5,10);brush(g,[[-60,50],[240,16],[560,4],[900,30],[1070,52]],20,K,.1,.1)});
   line(g,b,18,K);line(g,b,7,P);brush(g,[[40,brimY(40)-24],[250,brimY(250)-22],[470,brimY(470)-22],[640,brimY(640)-20]],17,P);brush(g,[[700,brimY(700)-24],[860,brimY(860)-28],[980,brimY(980)-32]],9,Vi)}]],
 live(g,t){cam(g);
   const c=t%6,look=c<2?-1:c<2.25?-1+ease((c-2)/.25)*2:c<4.6?1:c<4.85?1-ease((c-4.6)/.25)*2:-1,shut=(c>3.95&&c<4.17)||(c>5.45&&c<5.62);
   for(const[x,y]of[[300,328],[668,328]]){
     if(shut){const d=new Path2D();d.moveTo(x-84,y-4);d.quadraticCurveTo(x,y+54,x+84,y-4);line(g,d,22,K);continue}
     const d=circ(x,y,82,124);g.fillStyle=K;g.fill(d);line(g,d,6,K);
     clip(g,d,()=>{const ix=x+look*34,iy=y+14;g.fillStyle=Vi;g.fill(circ(ix,iy,47,75));g.fillStyle='#4a36b0';g.fill(circ(ix,iy-20,47,44));g.fillStyle=Vi;g.fill(circ(ix,iy+6,47,58));g.fillStyle=K;g.fill(circ(ix+look*6,iy+4,22,38));
       g.fillStyle=P;g.fill(circ(ix-20,iy-40,21,31));g.fill(circ(ix+22,iy+40,8,11))})}
   g.fillStyle=K;g.fill(circ(492+look*8,532,34,42));
   // drips off the brim
   g.fillStyle=P;for(const[x,o]of drips){const q=((t+o)%2.2)/2.2,y=brimY(x)+4;if(q<.55){const k=q/.55;g.fill(circ(x,y+k*13,4+k*7,5+k*11))}else{const k=(q-.55)/.45;brush(g,[[x,y+k*k*440-30],[x,y+k*k*440],[x,y+k*k*440+24]],14,P,.85,.1,6)}}
   const r=rnd(Math.floor(t*12)+5);for(let i=0;i<30;i++){const x=r()*1300-100,y=r()*800-200,l=90+r()*190,w=3+r()*5;brush(g,[[x,y],[x-l*.11,y+l*.5],[x-l*.22,y+l]],w,i%9?P:Vi,.6,.3,3)}},
 top(g){caption(g,'He asks first.',34,466,50,P,K,-.04)}}}

/* ---------- Ghost, the evidence board ---------- */
{const K='#050407',P='#e9e3d6',Vi='#8a74ff',G='#8f8a80',A='400 $px Anton,Impact';
 const cam=g=>{g.translate(500,280);g.rotate(-.06);g.translate(-500,-280)};
 const hat=[[-96,-552],[-92,-624],[-70,-684],[-22,-664],[26,-676],[70,-690],[88,-622],[92,-556]];
 const num=(g,a,b,x,y,s)=>{g.fillStyle=K;g.font=A.replace('$',s);const wa=g.measureText(a).width,wb=g.measureText(b).width,m=s*.85,X=x-(wa+m+wb)/2;g.textAlign='left';g.textBaseline='middle';g.fillText(a,X,y);g.fillText(b,X+wa+m,y);
   const x0=X+wa+s*.14,x1=X+wa+m-s*.14;line(g,poly([[x0,y+4],[x1,y+4]]),s*.1,Vi);const h=new Path2D();h.moveTo(x1-s*.2,y-s*.17+4);h.lineTo(x1+s*.04,y+4);h.lineTo(x1-s*.2,y+s*.17+4);line(g,h,s*.1,Vi)};
 //           x    y    w    h   turn
 const C=[[188,322,318,236,-.07],[508,206,300,232,.045],[806,372,346,224,-.03]],pin=i=>{const[x,y,w,h,a]=C[i],d=-h/2+22;return[x-Math.sin(a)*d,y+Math.cos(a)*d]};
 const card=(g,i,f)=>{const[x,y,w,h,a]=C[i],r=rnd(20+i),d=poly(rough([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],4,30,r));at(g,x,y,a,1,()=>{g.save();g.translate(16,22);g.fillStyle='rgb(5 4 7/.88)';g.fill(d);g.restore();g.fillStyle=P;g.fill(d);
   clip(g,d,()=>tone(g,-w/2,-h/2,w,h,(X,Y)=>clamp((X/w+Y/h)*.9-.55)*.8,K,.5,9));line(g,d,7,K);f()})};
 const words=(g,t,y,s)=>{g.fillStyle=K;lines(g,t,0,y,s,HAND)};
 WORLDS.ghost3={box:[1000,560],edge:'clean',line:P,cut:[[0,.05],[1,0],[1,.95],[0,1]],
 layers:[[.2,g=>{BG(g,K);cam(g);const r=rnd(71);
   tone(g,-90,-100,1180,780,(x,y)=>clamp(1.04-Math.hypot((x-470)/1.25,y-230)/440)*.72,G,.5,11);
   for(let i=0;i<240;i++){const x=r()*1100-50,y=r()*660-50;g.fillStyle=K;g.fill(circ(x,y,1+r()*5,1+r()*3))}
   // older cuttings under the three that matter
   for(const[x,y,w,h,a]of[[150,90,190,130,.16],[860,130,200,150,-.14],[640,520,240,150,.1],[60,500,170,150,-.2]])at(g,x,y,a,1,()=>{g.fillStyle=K;g.fillRect(-w/2+10,-h/2+12,w,h);g.fillStyle='#4b4750';g.fillRect(-w/2,-h/2,w,h);g.fillStyle=K;for(let j=-h/2+22;j<h/2-12;j+=20)g.fillRect(-w/2+14,j,(w-28)*(.55+r()*.45),7);g.fillStyle=Vi;g.fill(circ(0,-h/2+10,8))})}],
  [0,g=>{cam(g);
   card(g,0,()=>{num(g,'13','23',0,-8,92);words(g,'right, of 23',74,48)});
   card(g,1,()=>{num(g,'23','0',0,-8,100);words(g,'leaks, of 40',74,48)});
   card(g,2,()=>{num(g,'7.9','0.31 s',0,-12,78);words(g,'to reply',68,50)});
   // his hat, between the lamp and the board
   at(g,628,1158,-.2,1.24,()=>{const br=curve([[-196,-534],[-104,-560],[0,-568],[104,-564],[192,-552],[128,-520],[0,-508],[-128,-508]]);g.fillStyle='rgb(5 4 7/.72)';g.fill(curve(hat));g.fill(br)});
   // the lamp
   at(g,902,88,.6,1,()=>{const sh=curve([[-44,-120],[44,-120],[60,-50],[142,30],[0,54],[-142,30],[-60,-50]]);g.fillStyle=K;g.fill(sh);line(g,sh,6,P);brush(g,[[-92,6],[-52,-42],[-34,-104]],17,P);brush(g,[[-20,-260],[-6,-180],[0,-112]],22,K,.02,.02);g.fillStyle=P;g.fill(circ(0,38,112,22));line(g,circ(0,38,112,22),6,K);g.fillStyle=Vi;g.fill(circ(0,42,56,11))})}]],
 live(g,t){cam(g);
   const R=rnd(6);for(let i=0;i<14;i++){const u=(R()+t*.012*(1+R()))%1,x=870-u*620+Math.sin(t*.7+i*2)*16,y=130+u*(150+R()*300)+Math.cos(t*.5+i)*12;g.fillStyle=P;g.fill(circ(x,y,1.5+R()*2.4))} // dust in the beam
   const S=[[0,1,38],[1,2,26],[2,-1,0]];S.forEach(([a,b,sag],i)=>{const p=pin(a),q=b<0?[1110,190]:pin(b),j=Math.sin(t*19+i*2.4)*3.2+Math.sin(t*7+i)*2,d=new Path2D();d.moveTo(...p);d.quadraticCurveTo((p[0]+q[0])/2+j,(p[1]+q[1])/2+sag+j,...q);line(g,d,13,K);line(g,d,6.5,Vi)});
   for(let i=0;i<3;i++){const[x,y]=pin(i);g.fillStyle=K;g.fill(circ(x+6,y+8,17));g.fillStyle=Vi;g.fill(circ(x,y,16));line(g,circ(x,y,16),5,K);g.fillStyle=P;g.fill(circ(x-5,y-5,5))}},
 top(){}}}

/* ---------- Mini TARS: the autopsy of a dead servo ---------- */
{const K='#1a120d',P='#e6d3ae',Rd='#c4583c',F='700 $px Caveat,cursive',AX=-.17;
 // a gear seen along the exploded axis: x is squashed, br = the arc where the teeth are gone
 const gear=(x,y,R,n,sq,br,seed)=>{const r=rnd(seed),q=[];for(let i=0;i<n;i++)for(const[a,b]of[[0,.82],[.22,1.04],[.5,1.04],[.72,.82]]){const A=(i+a)/n*TAU,u=(i+.4)/n*TAU,dead=br&&u>br[0]&&u<br[1],d=dead?.78+r()*.09:b;q.push([Math.cos(A)*R*d*sq,Math.sin(A)*R*d])}
   const c=Math.cos(AX),s=Math.sin(AX),T=([u,v])=>[x+u*c-v*s,y+u*s+v*c],front=q.map(T),back=q.map(([u,v])=>T([u-R*.3,v]));
   return{front,back,hubs:[.34,.14].map(k=>Array.from({length:14},(_,i)=>T([Math.cos(i/14*TAU)*R*k*sq,Math.sin(i/14*TAU)*R*k]))),spokes:br?[0,1,2,3,4].map(i=>{const a=i/5*TAU+.4;return Array.from({length:8},(_,j)=>{const t=j/8*TAU;return T([(Math.cos(a)*.56+Math.cos(t)*.13)*R*sq,(Math.sin(a)*.56+Math.sin(t)*.13)*R])})}):[]}};
 const G=[gear(366,258,84,14,.55,null,3),gear(596,212,156,22,.74,[.25,2.05],4),gear(852,176,86,14,.55,null,5)];
 // the servo's case
 const B={f:[[52,236],[196,212],[204,392],[60,420]],t:[[52,236],[108,186],[250,164],[196,212]],s:[[196,212],[250,164],[260,336],[204,392]],e:[[28,276],[55,271],[57,306],[30,311]],e2:[[200,248],[284,190],[286,218],[202,278]]};
 const teeth=(()=>{const r=rnd(14);return[[706,438,.5],[742,505,-.9],[796,428,2.1],[858,488,.2],[920,420,-1.8],[724,404,1],[930,515,1.3]].map(([x,y,a])=>[[-19,16],[-15,5],[-8,-19],[7,-20],[15,4],[20,15],[6,9],[-4,17]].map(([u,v])=>{u*=1.25+r()*.2;return[x+u*Math.cos(a)-v*1.3*Math.sin(a),y+u*Math.sin(a)+v*1.3*Math.cos(a)]}))})();
 const sk=(g,a,b,w,c,r,j=3.4)=>{g.strokeStyle=c;g.lineCap='round';g.lineWidth=w;const e=.02+r()*.03;g.beginPath();g.moveTo(a[0]-(b[0]-a[0])*e+(r()-.5)*j,a[1]-(b[1]-a[1])*e+(r()-.5)*j);g.quadraticCurveTo((a[0]+b[0])/2+(r()-.5)*j*1.6,(a[1]+b[1])/2+(r()-.5)*j*1.6,b[0]+(b[0]-a[0])*e+(r()-.5)*j,b[1]+(b[1]-a[1])*e+(r()-.5)*j);g.stroke()};
 const loop=(g,q,w,c,r,j)=>q.forEach((a,i)=>sk(g,a,q[(i+1)%q.length],w,c,r,j));
 const hatch=(g,d,c,st,w,a,r)=>clip(g,d,()=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();const C=Math.cos(a),S=Math.sin(a);for(let i=-900;i<900;i+=st){const x=500+S*-i,y=280+C*i;g.moveTo(x-C*900+(r()-.5)*4,y-S*900);g.lineTo(x+C*900,y+S*900+(r()-.5)*4)}g.stroke()});
 const solid=(g,q,f,h,st,a,r)=>{const d=poly(q);g.fillStyle=f;g.fill(d);if(h)hatch(g,d,h,st,2.4,a,r)};
 WORLDS.tars2={box:[1000,560],edge:'chalk',line:P,cut:[[0,.04],[1,0],[1,.97],[0,1]],
 layers:[[.2,g=>{BG(g,K);const r=rnd(44);for(let i=0;i<8;i++)paint(g,ring(r()*1000,r()*560,110+r()*150,80+r()*110,9),r()<.5?'#3a2618':'#0d0806',{n:10,a:.07,r});
   g.globalAlpha=.55;paint(g,ring(600,250,330,240,10),'#5a3a20',{n:18,a:.06,r});g.globalAlpha=.28;for(let y=40;y<600;y+=52)sk(g,[-60,y+14],[1070,y-18],2,'#9fc0c8',r);for(const R of[212,250])line(g,circ(596,236,R*.93,R),2,P);g.globalAlpha=1;
   tone(g,-90,-100,1180,780,(x,y)=>.3*clamp(Math.hypot((x-560)/1.6,y-250)/260-.7),'#000',.3,8)}],
  [0,g=>{const r=rnd(45);
   solid(g,B.e2,'#2b1d12',null);solid(g,B.f,'#2b1d12','#8a6a46',13,-.9,r);solid(g,B.t,'#4a3522','#b08a5c',15,.4,r);solid(g,B.s,'#120b07','#5a422c',7,.9,r);solid(g,B.e,'#2b1d12',null);
   for(const q of G){solid(g,q.back,'#120b07','#6a4c30',8,1.2,r);solid(g,q.front,'#3b2a1a','#a8845a',12,-.75,r);q.hubs.forEach((h,i)=>solid(g,h,i?'#0d0806':'#241810'));q.spokes.forEach(h=>solid(g,h,'#120b07'))}
   teeth.forEach(q=>solid(g,q,'#c9ae84'))}]],
 live(g,t){const r=rnd(Math.floor(t*6)%5*97+11);
   g.setLineDash([22,13]);sk(g,[18,346],[990,168],2.4,P,r,1);g.setLineDash([]);
   for(const k of['e2','f','t','s','e'])loop(g,B[k],k.length>1?3:4,P,r);
   const hub=circ(150,188,30,15);g.fillStyle='#0d0806';g.fill(hub);line(g,hub,3.5,P);
   for(const[c,o]of[[Rd,0],['#d9a441',15],['#9a8a74',30]]){const d=new Path2D();d.moveTo(84+o,414-o*.18);d.bezierCurveTo(70+o,470,10,440+o,-70,486+o);line(g,d,7,c)}
   G.forEach((q,i)=>{loop(g,q.back,2,'#a8906a',r,2.4);loop(g,q.front,i===1?4.6:3.6,P,r,2.6);q.hubs.forEach(h=>loop(g,h,2.4,P,r,2));q.spokes.forEach(h=>loop(g,h,2,P,r,2))});
   teeth.forEach(q=>loop(g,q,3,P,r,3));
   // the red pencil
   for(let k=0;k<3;k++){const N=26,q=[];for(let i=0;i<=N;i++){const a=-.9+i/N*TAU*1.03;q.push([662+Math.cos(a)*(108+k*5)+(r()-.5)*7,288+Math.sin(a)*(96+k*3)+(r()-.5)*7])}for(let i=0;i<N;i++)sk(g,q[i],q[i+1],k?2.6:6,Rd,r,2)}
   for(const[a,b]of[[[505,434],[566,374]],[[566,374],[533,381]],[[566,374],[560,408]]]){sk(g,a,b,7,Rd,r);sk(g,a,b,3,Rd,r)}},
 top(g){g.save();g.translate(30,494);g.rotate(-.03);g.font=F.replace('$',80);g.textAlign='left';g.textBaseline='middle';const a='cause of death: ',w=g.measureText(a).width;g.font=F.replace('$',108);const w2=g.measureText('gears').width;
   g.fillStyle=K;g.fill(poly(rough([[-14,-50],[w+w2+26,-58],[w+w2+20,52],[-10,48]],7,30,rnd(2))));g.font=F.replace('$',80);g.fillStyle=P;g.fillText(a,0,4);g.font=F.replace('$',108);g.fillStyle=Rd;g.fillText('gears',w,-2);brush(g,[[w,44],[w+w2*.5,36],[w+w2+8,38]],11,Rd,.1,.2);g.restore()}}}

/* ---------- Mini TARS: a flipbook of one stride ---------- */
{const K='#1a120d',P='#e6d3ae',Rd='#c4583c',W=160,H='700 $px Caveat,cursive';
 const fx=i=>20+i*(W+0),fy=i=>[0,-5,-8,-8,-5,0][i];
 const cam=g=>{g.translate(500,270);g.rotate(-.045);g.translate(-500,-270)};
 const sk=(g,a,b,r,j)=>{g.moveTo(a[0]+(r()-.5)*j,a[1]+(r()-.5)*j);g.lineTo(b[0]+(r()-.5)*j,b[1]+(r()-.5)*j)};
 WORLDS.tars3={box:[1000,560],edge:'chalk',line:P,cut:[[0,0],[1,.05],[1,.96],[0,1]],
 layers:[[.2,g=>{BG(g,K);const r=rnd(52);for(let i=0;i<9;i++)paint(g,ring(r()*1000,r()*560,110+r()*150,80+r()*110,9),r()<.5?'#3a2618':'#0d0806',{n:10,a:.07,r});
   g.globalAlpha=.25;for(const R of[150,190])line(g,circ(880+r()*9,60,R),2,P);for(let y=20;y<580;y+=46){g.beginPath();g.moveTo(-70,y+22);g.lineTo(1070,y-30);g.lineWidth=2;g.strokeStyle='#9fc0c8';g.stroke()}g.globalAlpha=1;tone(g,-90,-100,1180,780,(x,y)=>.3*clamp(Math.hypot((x-500)/1.6,y-270)/250-.8),'#000',.3,8)}],
  [0,g=>{cam(g);const r=rnd(53),top=rough([[-60,84],[1060,66]],15,24,r),strip=poly(rough([[-60,92],[1060,70],[1060,424],[-60,440]],13,24,r));
   g.save();g.translate(12,20);g.fillStyle='rgb(5 3 2/.8)';g.fill(strip);g.restore();g.fillStyle=P;g.fill(strip);
   clip(g,strip,()=>{tone(g,-80,40,1160,420,(x,y)=>clamp((y-340)/240+Math.abs(x-500)/1500-.14)*.7,'#8a6638',.4,9);for(let i=0;i<150;i++){g.fillStyle='rgb(120 85 50/.35)';g.fill(circ(r()*1000,70+r()*370,1+r()*3))}
     for(let i=0;i<=6;i++){const x=fx(i);brush(g,[[x+3,60],[x-2,250],[x+1,460]],7,K,.1,.1)}
     for(let i=0;i<6;i++){g.fillStyle=K;lines(g,String(i+1),fx(i)+27,122+fy(i),42,H);brush(g,[[fx(i)+16,394+fy(i)*.3],[fx(i)+W/2,388+fy(i)*.3],[fx(i)+W-14,393+fy(i)*.3]],7,K,.3,.3)}})
   // two bits of tape
   for(const[x,y,a]of[[34,76,-.7],[946,66,.5]])at(g,x,y,a,1,()=>{g.fillStyle='rgb(190 170 120/.72)';g.fill(poly(rough([[-66,-20],[66,-20],[66,20],[-66,20]],9,14,r)))})}]],
 live(g,t){const L=DATA.tars;if(!L)return;cam(g);const at6=Math.floor(t*2.5)%6,r=rnd(Math.floor(t*6)%5*31+3);
   for(let i=0;i<6;i++){const X=fx(i)+W/2,Y=385+fy(i)*.3,on=i===at6,S=1.55,T=(x,y)=>[X+x*S,Y+y*S];
     if(on){g.globalAlpha=.24;g.fillStyle=Rd;g.fill(poly(rough([[fx(i)+9,100+fy(i)],[fx(i)+W-9,100+fy(i)],[fx(i)+W-9,408],[fx(i)+9,408]],8,30,r)));g.globalAlpha=1}
     g.lineCap='round';g.strokeStyle=K;for(const[a,b,w]of[[0,30,4.4],[30,L[i].length,2.6]]){g.lineWidth=w;g.beginPath();for(let k=a;k<b;k++){const s=L[i][k];sk(g,T(s[0],s[1]),T(s[2],s[3]),r,2.4)}g.stroke()}}
   // the red pencil walks along the frames
   const k=t*2.5,n=Math.floor(k)%6,e=ease(clamp((k%1)*3)),px=n?lerp(fx(n-1),fx(n),e):lerp(fx(5),fx(0),e),x=px+W*.72,y=138+fy(n)-Math.sin(e*Math.PI)*34;
   at(g,x,y,.62,1,()=>{const body=poly([[-20,-52],[-20,-300],[20,-300],[20,-52]]),tip=poly([[-20,-52],[20,-52],[0,0]]);g.fillStyle=Rd;g.fill(body);g.fillStyle='#8a3626';g.fillRect(4,-300,16,248);g.fillStyle='#c9a06a';g.fill(tip);g.fillStyle=Rd;g.fill(poly([[-7,-18],[7,-18],[0,0]]));line(g,body,6,K);line(g,tip,6,K)});
   for(let j=0;j<2;j++){const d=new Path2D();for(let i=0;i<=24;i++){const a=i/24*TAU*1.06-2,q=[fx(n)+27+Math.cos(a)*27+(r()-.5)*5,122+fy(n)+Math.sin(a)*25+(r()-.5)*5];i?d.lineTo(...q):d.moveTo(...q)}line(g,d,j?2.5:5,Rd)}},
 top(g){g.save();g.translate(500,497);g.rotate(-.025);g.font=H.replace('$',68);const t='7 mm/s, in the simulator',w=g.measureText(t).width;g.fillStyle=K;g.fill(poly(rough([[-w/2-30,-40],[w/2+30,-46],[w/2+24,42],[-w/2-24,38]],7,30,rnd(8))));g.fillStyle=P;lines(g,t,0,0,68,H);brush(g,[[-w/2,34],[0,30],[w/2,32]],8,Rd,.2,.2);g.restore()}}}

/* ---------- IGNIS: the oxygen test ---------- */
{const F='400 $px "Caveat Brush",Caveat,cursive',X=[405,625,845],Y=[180,378];let SP=null;
 const drop=[[0,-118],[22,-76],[52,-34],[62,8],[48,44],[20,58],[-20,58],[-48,44],[-62,8],[-48,-36],[-14,-78]];
 const spr=f=>{const S=260,c=document.createElement('canvas');c.width=c.height=Math.round(S/PX);const g=c.getContext('2d');g.scale(c.width/S,c.height/S);g.translate(130,150);f(g);return c};
 const wick=(g,x,y,r)=>{brush(g,[[x+2,y+66],[x-2,y+30],[x,y-2]],30,'#8a7a66',.03,.05);brush(g,[[x-8,y+60],[x-10,y+20]],8,'#4a3d38',.1,.1);brush(g,[[x,y+2],[x+3,y-22],[x+19,y-33]],13,'#05060c',.05,.3);g.fillStyle='#8a2c14';g.fill(circ(x+18,y-32,6))};
 WORLDS.ignis2={box:[1000,560],edge:'paint',line:'#0b1020',cut:[[0,.02],[.99,.04],[.985,.98],[.01,.96]],
 layers:[[.2,g=>{BG(g,'#0a1026');const r=rnd(82),B=['#1b3a86','#12506e','#2a2a78','#0d1c48'];
   for(let i=0;i<18;i++)paint(g,ring(r()*1000,r()*560,100+r()*190,70+r()*130,8),B[i%4],{n:13,a:.05,r});
   for(let i=0;i<5;i++)paint(g,ring(625+(r()-.5)*420,180+(r()-.5)*60,190,110,9),['#7a2a14','#a33c12','#5a1c2c'][i%3],{n:13,a:.05,r});
   for(let i=0;i<4;i++)paint(g,ring(625+(r()-.5)*420,400+(r()-.5)*50,200,110,9),'#1f63c4',{n:11,a:.04,r});
   // the line between the two places
   brush(g,[[-60,286],[300,272],[640,284],[1070,268]],20,'#05081a',.05,.05);brush(g,[[-20,278],[320,266],[700,277],[1060,262]],6,'#a9c3e2',.3,.3);
   for(let i=0;i<9;i++){const x=40+r()*930,y=r()*200,l=60+r()*190;g.globalAlpha=.4;brush(g,[[x,y],[x+(r()-.5)*8,y+l*.6],[x,y+l]],5+r()*7,B[i%3],.1,.04);g.globalAlpha=1}
   for(let i=0;i<90;i++){g.globalAlpha=.3+r()*.5;const y=r()*560;g.fillStyle=y<275?['#e8641c','#ffb04a'][i%2]:['#4f9bff','#a9d4ff'][i%2];g.fill(circ(280+r()*720,y,1.5+r()*r()*7))}g.globalAlpha=1}],
  [0,g=>{const r=rnd(83);
   for(const x of[X[0]])brush(g,[[x,Y[0]+118],[x-2,Y[0]+88],[x,Y[0]+52]],30,'#c7b9a6',.03,.05);
   for(const x of[X[1],X[2]])wick(g,x,Y[0]+38,r);
   for(const x of X)brush(g,[[x,Y[1]+84],[x+2,Y[1]+64],[x,Y[1]+44]],28,'#a9c3e2',.03,.05);
   for(const y of[Y[0]+110,Y[1]+86])for(const x of X)brush(g,[[x-66,y+2],[x,y+8],[x+66,y]],17,'#26356e',.12,.12);
   for(const[t,y,c]of[['on\nEarth',Y[0]+8,'#ffb26a'],['in\norbit',Y[1],'#9fccff']]){g.fillStyle='#05081a';lines(g,t,140,y+5,86,F,'center',.95);g.fillStyle=c;lines(g,t,135,y,86,F,'center',.95)}
   ['17%','15%','14%'].forEach((t,i)=>{g.fillStyle='#05081a';lines(g,t,X[i]+5,511,80,F);g.fillStyle='#eef4ff';lines(g,t,X[i],507,80,F)})}]],
 prep(){SP=[0,1,2].map(k=>{const r=rnd(90+k),w=(P,a)=>P.map(([x,y])=>[x+(y<-30?(-30-y)*.22*Math.sin(k*2.1+y*.02):0)+(r()-.5)*a,y+(y<-70?(r()-.5)*24:0)]);
   return[spr(g=>{const s=(q,o=0)=>w(drop,9).map(([x,y])=>[x*q,y*q+o]);paint(g,s(1.14),'#8c1f10',{n:16,a:.08,v:.4,r});paint(g,s(1),'#e2521a',{n:28,a:.1,v:.3,r});paint(g,s(.72,12),'#ff9430',{n:22,a:.11,v:.28,r});paint(g,s(.42,24),'#ffe08a',{n:22,a:.14,v:.25,r})}),
    spr(g=>{paint(g,ring(0,0,88),'#143a9c',{n:16,a:.07,v:.35,r});paint(g,ring(0,0,68),'#2a72ea',{n:26,a:.09,v:.24,r});paint(g,ring(0,0,49),'#6db4ff',{n:20,a:.09,v:.22,r});paint(g,ring(2,4,25),'#e4f3ff',{n:20,a:.1,v:.22,r})})]})},
 live(g,t){if(!SP)return;const k=Math.floor(t*8);const put=(c,x,y,sx,sy)=>g.drawImage(c,x-130*sx,y-150*sy,260*sx,260*sy);
   put(SP[k%3][0],X[0],Y[0]-4,1,1+Math.sin(t*9)*.04);
   X.forEach((x,i)=>{const q=1+Math.sin(t*1.6+i*2)*.035;put(SP[(k+i)%3][1],x,Y[1]-3,q,q)});
   // smoke off the two dead wicks
   for(const i of[1,2]){const x=X[i]+18,y=Y[0]+5,p=[[x,y]];for(let j=1;j<=6;j++)p.push([x+Math.sin(j*1.35-t*2.6+i*2)*j*5.5,y-j*23]);g.globalAlpha=.8;brush(g,p,17,'#b9c3dc',.08,.75,26);g.globalAlpha=.45;brush(g,p.map(([a,b],j)=>[a+j*4,b+j*2]),8,'#dfe6f8',.3,.5,22);g.globalAlpha=1}},
 top(){}}}

/* ---------- IGNIS: the old papers ---------- */
{const F='400 $px "Caveat Brush",Caveat,cursive',K='#070a16';
 const grad=(g,x0,x1,c)=>{const q=g.createLinearGradient(x0,0,x1,0);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q};
 // a small flame plot, drawn on a page of size w by h centred on 0,0
 const plot=(g,w,h,r,flame)=>{const x=-w*.38,y=h*.3;brush(g,[[x,-h*.34],[x-2,0],[x,y]],6,'#14182c',.1,.1);brush(g,[[x-4,y],[0,y+2],[w*.4,y-2]],6,'#14182c',.1,.1);
   const p=[[x+8,y-h*.1],[-w*.1,y-h*.2-r()*14],[w*.12,y-h*.42],[w*.36,-h*.3]];brush(g,p,7,flame,.2,.1);g.fillStyle='#14182c';for(const[a,b]of p){g.fill(circ(a+(r()-.5)*8,b+(r()-.5)*14,5.5))}
   const fx=-w*.12,fy=-h*.2;paint(g,[[fx,fy-30],[fx+17,fy-2],[fx+12,fy+16],[fx-12,fy+16],[fx-17,fy-2]],flame,{n:10,a:.2,v:.3,r});g.fillStyle='rgb(20 24 44/.55)';for(let i=0;i<3;i++)g.fillRect(w*.08,y+14+i*13-h*.04,w*(.2+r()*.12),5)};
 const page=(g,x,y,a,w,h,f,seed,flame)=>at(g,x,y,a,1,()=>{const r=rnd(seed),d=poly(rough([[-w/2,-h/2],[w/2,-h/2+7],[w/2-6,h/2],[-w/2+8,h/2-6]],5,30,r));g.save();g.translate(8,16);g.fillStyle='rgb(4 6 14/.75)';g.fill(d);g.restore();g.fillStyle=f;g.fill(d);
   clip(g,d,()=>{const q=grad(g,-w/2,w/2,['rgb(40 110 230/.55)','rgb(120 120 160/.05)','rgb(240 110 30/.5)']);g.fillStyle=q;g.fillRect(-w,-h,w*2,h*2);tone(g,-w/2,-h/2,w,h,(X,Y)=>clamp(Y/h*.9-.08),'#1a1d38',.5,8);plot(g,w,h,r,flame);for(let i=0;i<4;i++)paint(g,ring((r()-.5)*w,(r()-.5)*h,10+r()*26,8+r()*20,8),'#7a5a2a',{n:6,a:.06,r})});line(g,d,6,K)});
 WORLDS.ignis3={box:[1000,560],edge:'paint',line:'#0b1020',cut:[[.01,.0],[.99,.03],[.98,.97],[.0,.99]],
 layers:[[.3,g=>{BG(g,'#090d20');const r=rnd(101);
   for(let i=0;i<9;i++)paint(g,ring(130+(r()-.5)*260,260+(r()-.5)*380,150+r()*130,130+r()*130,8),['#1b3a86','#1f63c4','#12506e'][i%3],{n:13,a:.05,r});
   for(let i=0;i<9;i++)paint(g,ring(880+(r()-.5)*260,260+(r()-.5)*380,150+r()*130,130+r()*130,8),['#7a2a14','#a33c12','#5a1c2c'][i%3],{n:13,a:.05,r});
   for(let i=0;i<120;i++){g.globalAlpha=.3+r()*.6;const x=r()*1000;g.fillStyle=x<500?['#4f9bff','#a9d4ff'][i%2]:['#e8641c','#ffb04a'][i%2];g.fill(circ(x,r()*560,1.5+r()*r()*7))}g.globalAlpha=1}],
  [0,g=>{const r=rnd(102);
   // the pile, seen from the floor: wide at the bottom, leaning as it goes up
   for(let y=640,i=0;y>96;i++){const u=(640-y)/544,w=lerp(300,148,u)*(.86+r()*.28),cx=500+Math.sin(u*4.2)*34+(r()-.5)*(i%7===4?150:56),t=lerp(28,14,u)*(.8+r()*.6),a=(r()-.5)*(i%6===2?.24:.1),l=cx-w,R=cx+w,dy=w*a,
       under=poly([[l,y-dy],[cx+(r()-.5)*80,y+t*1.5],[R,y+dy],[cx,y+2]]),edge=poly([[l,y-dy-t],[R,y+dy-t],[R,y+dy],[l,y-dy]]);
     g.fillStyle=grad(g,l,R,['#1d3f86','#232a55','#6a2c1a']);g.fill(under);g.fillStyle=grad(g,l,R,i%5===3?['#5d8fe0','#8d8aa0','#d97a3a']:['#a9ceff','#c9bfb4','#ffb066']);g.fill(edge);line(g,edge,4,K);
     line(g,poly([[l+12,y-dy-t*.5],[l+w*(.4+r()),y-dy*.2-t*.5]]),2,'rgb(10 14 30/.5)');
     if(i%3===1){const e=i%2?1:-1,X=e<0?l:R,Y=e<0?y-dy:y+dy,flap=curve([[X-e*110,Y-t],[X-e*20,Y-t-2],[X+e*10,Y-t+6],[X+e*(r()*14-4),Y+14+r()*20],[X-e*26,Y+4],[X-e*80,Y-2]]);g.fillStyle=e<0?'#7fa6e6':'#d98a52';g.fill(flap);line(g,flap,4.5,K)}
     y-=t+r()*2}
   // pages that slid half out, with their plots
   page(g,372,458,-.23,226,166,'#c3c0c8',5,'#2a72ea');page(g,628,366,.2,188,142,'#cfbfae',6,'#e2521a');page(g,448,244,-.11,188,132,'#c9c3c4',7,'#e2521a');page(g,612,520,.08,232,160,'#c6bcb8',8,'#2a72ea');
   const word=(n,w,x,c,a)=>{g.save();g.translate(x,250);g.rotate(a);g.fillStyle=K;lines(g,n,7,-27,160,F);lines(g,w,5,80,60,F);g.fillStyle=c;lines(g,n,0,-34,160,F);lines(g,w,0,74,60,F);brush(g,[[-105,120],[0,112],[110,116]],14,c,.2,.3);g.restore()};
   word('158','observations',180,'#a9d4ff',-.05);word('13','sources',856,'#ffb26a',.05)}]],
 live(g,t){
   // the draught takes the top page
   const u=.55+Math.sin(t*1.5)*.32+Math.sin(t*4.3)*.07,c=Math.cos(u),s=Math.sin(u),x0=410,y0=104,L=230;
   const P=(d,o)=>[x0+d*L*Math.cos(u*d*.9)+o*.2,y0-d*L*Math.sin(u*d*.9)*.55+o];
   const q=[P(0,0),P(.34,-4),P(.68,-6),P(1,-2),P(1,34),P(.68,40),P(.34,36),P(0,30)],d=poly(q);
   g.save();g.globalAlpha=.6;g.fillStyle=K;g.fill(poly([[x0,y0+30],[x0+L*.96,y0+34],[x0+L,y0+44],[x0,y0+40]]));g.restore();g.fillStyle=grad(g,x0,x0+L,['#b9d6ff','#d5cbc2','#ffb878']);g.fill(d);line(g,d,6,K);
   brush(g,[P(.1,22),P(.35,10),P(.6,18),P(.86,4)],6,'#e2521a',.1,.1);for(const o of[10,20])line(g,poly([P(.1,o-4),P(.28,o-5)]),4,'#14182c');
   for(let i=0;i<3;i++){const k=(t*.5+i/3)%1,x=200+k*190,y=110-i*28+Math.sin(k*6+i)*12;g.globalAlpha=Math.sin(k*Math.PI)*.6;brush(g,[[x,y],[x+45,y-9],[x+92,y-3]],6,'#cfe2ff',.4,.4);g.globalAlpha=1}},
 top(){}}}

/* ---------- Ghostwall: people are random, malware is not ---------- */
{const N=160,M=90,c=document.createElement('canvas');c.width=N;c.height=M;const q=c.getContext('2d');
 const R=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(Math.round(x),Math.round(y),w,h)};
 const art=(a,x,y,k,col)=>a.forEach((l,j)=>[...l].forEach((b,i)=>col[b]&&R(x+i*k,y+j*k,k,k,col[b])));
 const DEV=[[22,11],[27,17],[44,8],[63,19],[68,13],[73,7],[96,15],[115,20],[121,9]],CAM=[0,1,2,3,4,5].map(i=>24+i*19); // random, and not
 const LAP=['.11111111.','.1......1.','.1......1.','.1......1.','.11111111.','1111111111'],EYE=['..111.....','1111111...','1.....1.11','1..1..1111','1.....1.11','1111111...'];
 const GH=['...11111...','.111111111.','.111111111.','11111111111','11111111111','11111111111','11111111111','11111111111','11111111111','11111111111','11.111.11.1','1...1...1..'];
 WORLDS.ghostwall2={box:[1000,560],px:160,edge:'pixel',line:'#2fb5a4',cut:[[0,0],[1,0],[1,1],[0,1]],
 layers:[],
 live(g,t,p,P){const k=Math.floor(t*12),sx=8+(k*2.2)%134,r=rnd(8);
   R(0,0,N,M,'#080b1a');for(let i=0;i<70;i++)R(r()*N,r()*M,1,1,'#1a2350');
   // the scope
   R(3,3,128,69,'#2a3368');R(4,4,126,67,'#4a5598');R(5,5,124,65,'#05131a');
   for(let x=19;x<128;x+=14)for(let y=7;y<69;y+=3)R(x,y,1,1,'#12333a');for(let y=14;y<69;y+=14)for(let x=7;x<128;x+=3)R(x,y,1,1,'#12333a');
   for(let x=5;x<129;x+=2){R(x,38,1,1,'#2a3368')}
   art(LAP,7,21,1,{1:'#7fe8d8'});art(EYE,7,54,1,{1:'#ff3b57'});
   // blips are bright just behind the scan line, then fade to a steady glow
   const age=x=>(sx-x+134)%134;
   const blip=(x,base,h,hot,mid,dim)=>{const a=age(x),f=a<14?hot:a<80?mid:dim;R(x-1,base-h,3,h,f);R(x-2,base-2,5,2,f);R(x-1,base-h,3,2,a<14?'#ffffff':f);if(a<30){R(x-2,base-h+2,1,h-4,dim);R(x+2,base-h+2,1,h-4,dim)}};
   R(19,31,108,1,'#1d6a62');DEV.forEach(([x,h])=>blip(x,32,h,'#c8fff4','#4fd8c4','#2a8a7e'));
   R(19,62,108,1,'#7a1f34');CAM.forEach(x=>blip(x,63,19,'#ffc0ca','#ff3b57','#a82840'));
   // the same gap, every time
   for(let i=0;i<5;i++){const a=CAM[i]+2,b=CAM[i+1]-2;R(a,66,b-a+1,1,'#ff8a9a');R(a,64,1,4,'#ff8a9a');R(b,64,1,4,'#ff8a9a')}
   for(let y=6;y<69;y++){R(sx,y,1,1,'#dcd8f4');if(y%2)R(sx-1,y,1,1,'#59629c');if(y%3===0)R(sx-2,y,1,1,'#2a3368')}
   R(129,5,2,65,'#4a5598');R(131,3,1,69,'#080b1a');
   // knobs
   for(const[x,y]of[[139,9],[150,9],[139,21],[150,21]]){R(x-2,y-3,5,7,'#4a5598');R(x-3,y-2,7,5,'#4a5598');R(x-1,y-1,3,3,'#141a3a');R(x,y-2,1,2,'#c8fff4')}
   let last=CAM.filter(x=>x<=sx+1).pop();if(last===undefined)last=CAM[5];
   // the small ghost in the corner
   const gx=126,gy=38+(Math.floor(t*2)%2);art(GH,gx,gy,3,{1:'#080b1a'});art(GH,gx+1,gy-1,3,{1:'#dcd8f4'});for(let j=3;j<11;j++)R(gx+31,gy-1+j*3,3,3,'#8d86b8');
   const dx=Math.round(clamp((last-24)/95)*3),blink=t%4.3>4.1;
   for(const ex of[gx+5,gx+20]){if(blink){R(ex,gy+15,9,2,'#191332');continue}R(ex,gy+9,9,12,'#191332');R(ex+1,gy+10,7,10,'#ffffff');R(ex+1+dx,gy+14,4,6,'#ff3b57');R(ex+2+dx,gy+15,2,4,'#191332')}
   R(gx+15,gy+25,4,3,'#191332');
   g.imageSmoothingEnabled=false;const w=P.w,h=P.h,s=Math.max(w/N,h/M);g.setTransform(P.D,0,0,P.D,P.m*P.D,P.m*P.D);g.drawImage(c,(w-N*s)/2,(h-M*s)/2,N*s,M*s);g.imageSmoothingEnabled=true},
 top(g){caption(g,'People are random. Malware is not.',42,482,44,'#a8e6dc','#080b1a',0)}}}
