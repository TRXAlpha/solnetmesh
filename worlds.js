// One universe per project. Each has its own hand. Units: 1000 wide, 1100 high.
const W0=1000,H0=1100,BG=(g,c)=>{g.fillStyle=c;g.fillRect(-300,-200,1600,1500)};
const STATE={yes:false},DATA={};
const WORLDS={};

/* ---------- Ghost: noir. Black, dirty white, one violet. ---------- */
{const K='#050407',P='#e9e3d6',Vi='#8a74ff';
 const hem=t=>[[-205,-15],[-160,30],[-105,-20],[-55,35],[0,-20],[55,35],[110,-25],[150,30],[205,-10]].map(([x,y],i)=>[x+Math.sin(t*2+i)*7,y+Math.sin(t*3+i*1.4)*11]);
 const body=t=>curve([[-20,-560],[-95,-530],[-150,-440],[-160,-300],[-175,-150],...hem(t),[170,-150],[155,-300],[140,-440],[80,-535]]);
 const hat=[[-96,-552],[-92,-624],[-70,-684],[-22,-664],[26,-676],[70,-690],[88,-622],[92,-556]];
 const edge=y=>84+Math.sin(y*.011+.6)*30;
 WORLDS.ghost={edge:'clean',line:P,cut:[[0,.035],[1,0],[1,.965],[0,1]],sx:170,sy:560,sp:{c:P,l:K,eye:Vi,th:P},
 layers:[[.25,g=>{BG(g,K);const r=rnd(3);
   tone(g,-60,-80,1120,1000,(x,y)=>clamp(1.02-Math.hypot(x-300,(y-430)*1.05)/720),P,.5,7);
   g.strokeStyle=K;g.lineWidth=6;for(let j=0;j<21;j++){const y=-60+j*46;g.beginPath();g.moveTo(-60,y);g.lineTo(1060,y);g.stroke();for(let i=0;i<13;i++){const x=-60+i*96+(j%2)*48+(r()-.5)*6;if(r()<.86){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+46);g.stroke()}}}
   g.save();g.translate(330,400);g.rotate(-.13);for(let i=-7;i<8;i++){g.fillStyle=K;g.fillRect(-640,i*74,1500,31)}g.fillRect(-10,-600,36,1200);g.restore();
   // the shadow on the wall is bigger than he is
   at(g,820,930,.06,1.28,()=>{g.fillStyle=K;g.fill(body(0));g.fill(curve(hat));g.fill(circ(-5,-548,190,34))});
   g.fillStyle=K;g.fillRect(-60,905,1120,400);for(let i=0;i<46;i++){const x=r()*1000,y=925+r()*220,w=30+r()*150*(y-880)/200;brush(g,[[x,y],[x+w/2,y+(r()-.5)*5],[x+w,y]],3+r()*6,r()<.16?Vi:P)}}]],
 live(g,t,p){const b=body(t);at(g,590,935,Math.sin(t*1.1)*.012,1,()=>{
   g.fillStyle=P;g.fill(b);clip(g,b,()=>{const r=rnd(8),R=[[420,-620],[420,80]];for(let y=80;y>-620;y-=20)R.push([edge(y),y]);g.fillStyle=K;g.fill(poly(R));
     for(let y=-545;y<60;y+=13){const e=edge(y)+14,l=30+r()*70;brush(g,[[e,y],[e-l*.5,y+6],[e-l,y+16]],8.5,K,.05,.9,8)}
     for(const f of[[[-92,-330],[-112,-190],[-104,-20]],[[-40,-260],[-52,-130],[-30,10]],[[-140,-250],[-150,-120],[-158,-10]],[[10,-180],[-2,-70],[26,20]]])brush(g,f,11,K,.6,.3);
     brush(g,[[70,-525],[126,-440],[146,-280],[160,-130],[192,0]],26,Vi,.15,.3);brush(g,[[112,-300],[120,-160],[108,-10]],7,Vi)});
   line(g,b,13,K);line(g,b,4.5,P);
   const bl=t%4.4>4.2;for(const s of[-1,1]){const x=s*60-26,y=-404;if(bl){brush(g,[[x-26,y],[x,y+9],[x+26,y]],11,K);continue}g.fillStyle=K;g.fill(circ(x,y,27,43));g.fillStyle=Vi;g.fill(circ(x+(STATE.yes?0:-5),y+3,15,24));g.fillStyle=P;g.fill(circ(x-8,y-15,7,10))}
   if(STATE.yes){brush(g,[[-66,-322],[-26,-294],[14,-324]],13,K)}else{g.fillStyle=K;g.fill(circ(-26,-314,15,19))}
   const br=curve([[-196,-534],[-104,-560],[0,-568],[104,-564],[192,-552],[128,-520],[0,-508],[-128,-508]]);g.fillStyle=K;g.fill(curve(hat));g.fill(br);line(g,curve(hat),5,P);clip(g,curve(hat),()=>{g.fillStyle=Vi;g.fill(poly([[-120,-590],[120,-598],[120,-548],[-120,-540]]));brush(g,[[-74,-660],[-84,-620],[-86,-560]],14,P);tone(g,-110,-700,110,150,(x)=>clamp(.55-(x+92)/100),P,.5,6)});g.fillStyle=K;g.fill(br);line(g,br,5,P);brush(g,[[-180,-532],[-94,-548],[40,-553]],9,P)});
   const r=rnd(Math.floor(t*12));for(let i=0;i<54;i++){const x=r()*1200-60,y=r()*1200-100,l=60+r()*130;brush(g,[[x,y],[x-l*.09,y+l*.5],[x-l*.18,y+l]],2.2+r()*2.4,P,.5,.5,2)}},
 top(g,t){caption(g,'In a darker universe',46,62,40,P,K);bubble(g,STATE.yes?'Thank you.\nI wrote it down.':'I want to delete\na file. May I?',245,235,46,[425,540],{f:P,k:K,e:Vi})}}}

/* ---------- Mini TARS: a page from a notebook. The lines come from his real print files. ---------- */
{const K='#1a120d',P='#e6d3ae',Rd='#c4583c',H='700 $px Caveat,cursive',ya=-32*Math.PI/180,pi=13*Math.PI/180;
 const pr=(x,y,z,s)=>{const c=Math.cos(s),n=Math.sin(s),y1=128+(y-128)*c-z*n,z1=(y-128)*n+z*c,x2=x*Math.cos(ya)+z1*Math.sin(ya),z2=-x*Math.sin(ya)+z1*Math.cos(ya);return[x2,-(y1*Math.cos(pi)-z2*Math.sin(pi))]};
 const quad=(a,s)=>poly(a.map(q=>pr(...q,s)));
 const slab=(x0,x1,s)=>[quad([[x0,0,14.5],[x1,0,14.5],[x1,132.8,14.5],[x0,132.8,14.5]],s),quad([[x1,0,14.5],[x1,0,-14.5],[x1,132.8,-14.5],[x1,132.8,14.5]],s),quad([[x0,132.8,14.5],[x1,132.8,14.5],[x1,132.8,-14.5],[x0,132.8,-14.5]],s)];
 const sk=(g,a,b,w,c,r,j=3)=>{g.strokeStyle=c;g.lineCap='round';for(let k=0;k<2;k++){const e=.012+r()*.02;g.lineWidth=k?w*.5:w;g.beginPath();g.moveTo(a[0]-(b[0]-a[0])*e+(r()-.5)*j,a[1]-(b[1]-a[1])*e+(r()-.5)*j);g.quadraticCurveTo((a[0]+b[0])/2+(r()-.5)*j*1.6,(a[1]+b[1])/2+(r()-.5)*j*1.6,b[0]+(b[0]-a[0])*e+(r()-.5)*j,b[1]+(b[1]-a[1])*e+(r()-.5)*j);g.stroke()}};
 const dim=(g,a,b,t,x,y,r)=>{sk(g,a,b,2.5,Rd,r);const A=Math.atan2(b[1]-a[1],b[0]-a[0]);for(const[q,s]of[[a,1],[b,-1]])for(const d of[-.4,.4])sk(g,q,[q[0]+Math.cos(A+d)*20*s,q[1]+Math.sin(A+d)*20*s],2.5,Rd,r);g.fillStyle=Rd;lines(g,t,x,y,46,H)};
 WORLDS.tars={edge:'chalk',line:P,cut:[[0,0],[1,.03],[1,1],[0,.97]],sx:930,sy:560,sp:{c:K,l:P,lw:1.6,eye:Rd,th:P,tw:2.5,j:3},
 layers:[[.2,g=>{BG(g,K);const r=rnd(4);for(let i=0;i<9;i++)paint(g,ring(r()*1000,r()*1100,120+r()*180,90+r()*150,9),r()<.5?'#3a2618':'#0d0806',{n:10,a:.05,r});tone(g,-60,-80,1120,1260,(x,y)=>.10*clamp(Math.hypot(x-500,y-560)/500-.5),'#6a4a30',.3,6);
   g.globalAlpha=.4;for(const R of[395,300])for(let k=0;k<3;k++)line(g,circ(555+(r()-.5)*7,560+(r()-.5)*7,R+(r()-.5)*6),1.8,P);sk(g,[555,60],[555,1070],2,P,r);sk(g,[30,560],[960,560],2,P,r);sk(g,[275,280],[835,840],1.6,P,r);sk(g,[835,280],[275,840],1.6,P,r);line(g,circ(560,945,380,62),2,P);line(g,circ(557,948,380,60),1.5,P);g.globalAlpha=1;
   // the two servos that died
   const gear=(x,y,R,br)=>{const n=16,q=[];for(let i=0;i<n;i++)for(const[a,b]of[[0,1],[.28,1.2],[.55,1.2],[.8,1]]){const A=(i+a)/n*TAU,d=br&&i>10?.9+r()*.12:b;q.push([x+Math.cos(A)*R*d,y+Math.sin(A)*R*d])}q.forEach((a,i)=>sk(g,a,q[(i+1)%q.length],2.4,P,r,2));for(let k=0;k<2;k++)line(g,circ(x+(r()-.5)*3,y,R*.38),2.2,P);if(br)for(let i=0;i<7;i++)sk(g,[x+R*(.9+r()*.5),y-R*(.5+r()*.7)],[x+R*(1+r()*.5),y-R*(.5+r()*.6)],3,Rd,r)};
   gear(128,190,62,1);gear(236,256,42,1);g.fillStyle=P;lines(g,'servos 1 and 2.\nThey died\nfor this.',172,392,42,H,'center',.92);sk(g,[60,470],[280,464],2,Rd,r);
   }]],
 live(g,t,p){const L=DATA.tars;if(!L)return;const k=Math.floor(t*5)%6,sw=.24*Math.sin(k/6*TAU),S=4.9,X=552,Y=922,r=rnd(Math.floor(t*6)+9),T=q=>[X+q[0]*S,Y+q[1]*S];
   g.globalAlpha=.2;for(const s of L[(k+3)%6].slice(0,34))sk(g,[X-118+s[0]*S,Y+s[1]*S],[X-118+s[2]*S,Y+s[3]*S],2,P,r);g.globalAlpha=1;
   g.save();g.translate(X,Y);g.scale(S,S);for(const[a,b,s]of[[-33.2,-17.2,sw],[-16.4,16.4,0],[17.2,33.2,-sw]]){const F=slab(a,b,s);g.fillStyle='#241910';F.forEach(f=>g.fill(f));
     const h=(f,c,st,w)=>clip(g,f,()=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let i=-60;i<90;i+=st){const j=(r()-.5)*.5;g.moveTo(-80,i*2+j);g.lineTo(80,i*2-64+j)}g.stroke()});h(F[1],P,1.05,.42);if(a<-20||a===-16.4)h(F[0],'#6b523a',2.3,.4)}g.restore();
   L[k].forEach((s,i)=>sk(g,T([s[0],s[1]]),T([s[2],s[3]]),i<30?4.6:3,P,r,3));
   const bl=t%3.8>3.6;for(const x of[-6,6]){const h=bl?.6:3.4,q=[[x-3,81-h,12],[x+3,81-h,12],[x+3,81+h,12],[x-3,81+h,12]].map(a=>T(pr(...a,0)));g.fillStyle='#bfe6f2';g.fill(poly(q));line(g,poly(q),2.5,P)}
   const q=rnd(5);dim(g,[838,276],[838,890],'142.6',906,845,q);dim(g,[384,952],[652,984],'66.4',498,1003,q);dim(g,[700,984],[800,950],'29 mm',800,1000,q);
   sk(g,[60,925],[160,890],3,Rd,r);sk(g,[160,890],[262,925],3,Rd,r);sk(g,[262,925],[236,898],3,Rd,r);g.fillStyle=Rd;lines(g,'7 mm/s,\nin the\nsimulator',165,800,42,H,'center',.92)},
 top(g){caption(g,'From a stolen notebook',560,58,40,P,K,.015)}}}

/* ---------- IGNIS: wet paint. ---------- */
{const drop=[[0,-330],[34,-250],[88,-150],[122,-40],[108,60],[52,118],[-52,118],[-108,60],[-122,-40],[-84,-150],[-22,-240]];let SP=null;
 const spr=(f,k)=>{const c=document.createElement('canvas');c.width=c.height=Math.round(620/PX*k);const g=c.getContext('2d');g.scale(c.width/620,c.height/620);g.translate(310,380);f(g);return c};
 WORLDS.ignis={edge:'paint',line:'#0b1020',cut:[[.01,.03],[.99,.0],[.985,.98],[.0,.995]],sx:500,sy:330,sp:{c:'#dfe9ff',l:'#0c1534',lw:3,eye:'#ff7a2e',th:'#8fb1e8',tw:4},
 layers:[[.3,g=>{BG(g,'#0a1026');const r=rnd(12),B=['#1b3a86','#12506e','#2a2a78','#0d1c48'];for(let i=0;i<20;i++)paint(g,ring(r()*1000,r()*1000,120+r()*220,90+r()*200,8),B[i%4],{n:14,a:.05,r});
   for(let i=0;i<6;i++)paint(g,ring(720+(r()-.5)*200,470+(r()-.5)*260,150+r()*110,150+r()*120,9),['#7a2a14','#a33c12','#5a1c2c'][i%3],{n:14,a:.045,r});for(let i=0;i<4;i++)paint(g,ring(265+(r()-.5)*90,480+(r()-.5)*120,190,180,9),'#1f63c4',{n:12,a:.045,r});
   // drips and spatter
   for(let i=0;i<17;i++){const x=40+r()*930,y=r()*420,l=90+r()*330;g.globalAlpha=.4;brush(g,[[x,y],[x+(r()-.5)*8,y+l*.6],[x,y+l]],5+r()*8,B[i%3],.1,.04);g.fillStyle=B[i%3];g.fill(circ(x,y+l,5+r()*5,8+r()*6));g.globalAlpha=1}
   for(let i=0;i<110;i++){const a=r()*TAU,d=130+r()*r()*420,o=r()<.5;g.globalAlpha=.35+r()*.5;g.fillStyle=o?['#e8641c','#ffb04a'][i%2]:['#4f9bff','#a9d4ff'][i%2];g.fill(circ((o?720:265)+Math.cos(a)*d,470+Math.sin(a)*d*.9,1.5+r()*r()*9))}g.globalAlpha=1;
   for(const[x,c]of[[720,'#c7b9a6'],[265,'#a9c3e2']])for(let i=0;i<5;i++){g.globalAlpha=.5;brush(g,[[x+(r()-.5)*16,590],[x+(r()-.5)*12,720],[x+(r()-.5)*16,850]],38,c,.03,.03);g.globalAlpha=1}
   for(const x of[720,265])for(let i=0;i<4;i++){g.globalAlpha=.55;brush(g,[[x-150,852+r()*12],[x,862+r()*12],[x+150,850+r()*12]],34,'#26356e',.12,.12);g.globalAlpha=1}}]],
 prep(){SP=[0,1,2,3].map(k=>{const r=rnd(40+k),w=(P,a)=>P.map(([x,y])=>[x+(y<-60?(-60-y)*.16*Math.sin(k*1.6+y*.01):0)+(r()-.5)*a,y+(y<-200?(r()-.5)*50:0)]);
   return[spr(g=>{const s=(q,o=0)=>w(drop,14).map(([x,y])=>[x*q,y*q+o]);paint(g,s(1.12),'#8c1f10',{n:16,a:.07,v:.4,r});paint(g,s(1),'#e2521a',{n:30,a:.09,v:.3,r});paint(g,s(.74,18),'#ff9430',{n:26,a:.1,v:.28,r});paint(g,s(.44,40),'#ffe08a',{n:26,a:.13,v:.25,r})},1),
    spr(g=>{g.translate(0,-70);paint(g,ring(0,0,215),'#143a9c',{n:16,a:.055,v:.35,r});paint(g,ring(0,0,165),'#2a72ea',{n:28,a:.075,v:.26,r});paint(g,ring(0,0,120),'#6db4ff',{n:22,a:.075,v:.24,r});paint(g,ring(4,6,62),'#e4f3ff',{n:22,a:.085,v:.24,r})},1)]})},
 live(g,t){if(!SP)return;const k=Math.floor(t*7)%4;g.drawImage(SP[k][0],720-310,560-380,620,620);const q=1+Math.sin(t*1.4)*.03;g.save();g.translate(265,500);g.scale(q,q);g.drawImage(SP[(k+2)%4][1],-310,-310,620,620);g.restore();
   const F='400 $px "Caveat Brush",Caveat,cursive';for(const[x,a,b,c]of[[720,'on Earth','15.4%','#ffb26a'],[265,'in orbit','13.6%','#9fccff']]){g.fillStyle=c;lines(g,b,x,932,100,F);lines(g,a,x,1000,52,F)}},
 top(g){caption(g,'Meanwhile, in orbit',44,70,40,'#c9d9f5','#0a1026')}}}

/* ---------- Ghostwall: eight bits deep. ---------- */
{const N=125,M=140,c=document.createElement('canvas');c.width=N;c.height=M;const q=c.getContext('2d');
 const R=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(Math.round(x),Math.round(y),w,h)};
 const F={B:'656 56'.replace(' ',''),};const G35={B:['11.','1.1','11.','1.1','11.'],L:['1..','1..','1..','1..','111'],O:['111','1.1','1.1','1.1','111'],C:['111','1..','1..','1..','111'],K:['1.1','1.1','11.','1.1','1.1'],E:['111','1..','11.','1..','111'],D:['11.','1.1','1.1','1.1','11.'],'!':['1','1','1','.','1']};
 const word=(t,x,y,f)=>{for(const ch of t){const a=G35[ch];a.forEach((l,j)=>[...l].forEach((b,i)=>b==='1'&&R(x+i,y+j,1,1,f)));x+=a[0].length+1}};
 const pt=(P,s)=>{let l=0;for(let i=1;i<P.length;i++){const a=P[i-1],b=P[i],d=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);if(s<=l+d){const k=(s-l)/d;return[lerp(a[0],b[0],k),lerp(a[1],b[1],k)]}l+=d}return null};
 const RT=[62,41],OUT=[[62,41],[62,37],[88,37],[88,8]],dev=[[34,74],[92,72],[38,104]],cam=[98,92],path=d=>[d,[d[0],d[1]<84?80:115],[62,d[1]<84?80:115],RT,...OUT.slice(1)];
 const SH=['.1111111.','111111111','111111111','111111111','111111111','.1111111.','.1111111.','..11111..','...111...','....1....'],GH=['..11111..','.1111111.','111111111','11.111.11','11.111.11','111111111','111111111','111111111','1.11.11.1'];
 WORLDS.ghostwall={edge:'pixel',line:'#2fb5a4',cut:[[0,0],[1,0],[1,1],[0,1]],sx:112,sy:0,
 layers:[],
 live(g,t,p,P){const k=Math.floor(t*12),cy=k%132,shut=clamp((cy-62)/4)*clamp((131-cy)/4),alarm=cy>44&&cy<126,r=rnd(6);
  R(0,0,N,M,'#080b1a');R(0,46,N,40,'#0c1128');R(0,70,N,70,'#121838');for(let i=0;i<52;i++){const x=r()*N,y=r()*66;R(x,y,1,1,(k>>3)%9===i%9?'#1a2350':['#8f9bd8','#4a5598','#2fb5a4'][i%3])}
  for(const[a,b,w]of[[8,11,9],[7,13,11],[7,14,11],[8,16,9]])R(a+1,b,w,a===7?1:2,'#8d86b8');R(12,12,2,2,'#6a6398');R(9,15,2,1,'#6a6398');
  for(let i=0,x=-2;x<N;i++){const w=9+r()*9,h=20+r()*30;R(x,118-h,w,h,'#0e1330');for(let y=118-h+3;y<114;y+=5)for(let a=2;a<w-2;a+=4)if(r()<.3)R(x+a,y,1,2,'#3c3a68');x+=w+1}
  R(0,118,N,30,'#0a0d20');R(0,118,N,1,'#2a3368');for(let x=0;x<N;x+=12)R(x+(k>>1)*0,128,6,1,'#3a4170');
  // roof, floors, rooms
  for(let i=0;i<17;i++)R(16+i*2.75,34-i*1,92-i*5.5,1,i%4===3?'#5a2348':'#7a2f55');R(12,34,100,3,'#a34468');R(12,37,100,1,'#3a1430');R(17,38,90,80,'#2a1f48');R(19,40,86,12,'#191332');
  const room=(x,y,w,h,a,b)=>{R(x,y,w,h,a);R(x,y+h-3,w,3,b);for(let i=0;i<w;i+=2)for(let j=(i>>1)%2;j<8;j+=2)R(x+i,y+h-11+j,1,1,b)};
  room(19,55,41,26,'#4a3352','#38254a');room(64,55,41,26,'#1d4350','#163540');room(19,85,41,31,'#54402f','#403024');room(64,85,41,31,shut?'#3a0f22':alarm&&(k>>2)%2?'#54152e':'#2c2a52',shut?'#2a0a18':'#222044');
  R(17,53,90,1,'#8a78b8');R(17,83,90,1,'#8a78b8');
  // things: bed, lamp, laptop, plant, tv, sofa, door, camera
  R(22,73,18,5,'#7f6bd0');R(22,70,6,4,'#d6d2f0');R(20,68,2,11,'#241a3c');R(33,72,3,4,'#0c0f1e');R(34,73,1,2,'#7fe8d8');R(50,62,1,16,'#241a3c');R(47,59,7,4,'#e0a83c');
  R(80,74,20,2,'#0d2730');R(82,76,2,5,'#0d2730');R(96,76,2,5,'#0d2730');R(87,67,10,7,'#0a141c');R(88,68,8,5,(k>>3)%5?'#58c8bc':'#7fe0d4');R(89,69,4+(k>>2)%3,1,'#0a141c');R(89,71,3+(k>>3)%4,1,'#0a141c');R(68,68,4,10,'#3f8a4e');R(67,70,6,4,'#54a862');R(68,77,4,3,'#a34468');
  R(30,96,18,11,'#0c0f1e');R(31,97,16,9,['#5a7de0','#7a5ad0','#4a9ad8'][(k>>4)%3]);R(34+(k>>1)%9,100,3,3,'#e8e4ff');R(37,107,4,3,'#0c0f1e');R(28,110,22,2,'#241810');R(22,104,3,10,'#a34468');
  R(70,95,11,21,'#5a3a2a');R(71,96,9,20,'#734a34');R(78,106,1,2,'#e0a83c');R(95,90,8,4,'#d8d6ee');R(93,91,2,2,'#6a6790');R(102,87,1,4,'#6a6790');R(94,91,1,1,(k%12)<5||alarm?'#ff3b57':'#5a1420');
  // the box that watches
  R(56,43,13,7,'#c23a5e');R(57,44,11,5,'#7d1f42');R(66,45,1,1,'#7fe8d8');R(58,45,1,1,alarm?'#ff3b57':'#7fe8d8');for(const[a,b,w,h]of[[88,9,1,30],[84,12,9,1],[85,16,7,1]])R(a,b,w,h,'#8d86b8');
  const bx=36,by=40+(k>>3)%2;GH.forEach((l,j)=>[...l].forEach((b,i)=>b==='1'&&R(bx+i,by+j,1,1,alarm?'#ffd0d8':'#dcd8f4')));R(alarm?bx+8:bx+2,by+3,alarm?1:1,2,'#191332');if(alarm){word('!',bx+13,41,'#ff3b57')}
  // traffic
  dev.forEach((d,i)=>{for(let n=0;n<3;n++){const s=((k*1.5+i*47+n*61)%184),o=pt(path(d),s);if(o)R(o[0],o[1],2,2,'#7fe8d8')}});
  for(let n=0;n<5;n++){const s=(cy-n*12)*2.4;if(s<0)continue;const o=pt(path(cam),s);if(o&&!(cy>62&&s<60)&&cy<100)R(o[0]-1,o[1]-1,3,3,'#ff3b57')}
  if(shut>0){const h=Math.round(31*shut);for(let x=66;x<105;x+=6){R(x,85,2,h,'#aeb4d8');R(x+1,85,1,h,'#5a6090')}R(64,85+h-2,41,2,'#aeb4d8');if(shut>=1){R(69,97,31,9,'#080b1a');word('BLOCKED',71,99,'#ff3b57')}}
  // the spider, in this universe
  const y=clamp((p+.75)/1.0)*88-10;for(let i=0;i<y-3;i+=1)R(116,i,1,1,'#59629c');['1...1...1','.1.111.1.','..11111..','111111111','..12121..','.1.111.1.','1.......1'].forEach((l,j)=>[...l].forEach((b,i)=>b!=='.'&&R(112+i,y-4+j,1,1,b==='2'?'#ff3b57':'#dcd8f4')));
  g.imageSmoothingEnabled=false;const w=P.w,h=P.h,s=Math.max(w/N,h/M);g.setTransform(P.D,0,0,P.D,P.m*P.D,P.m*P.D);g.drawImage(c,(w-N*s)/2,(h-M*s)/2,N*s,M*s);g.imageSmoothingEnabled=true},
 top(g){caption(g,'At home, eight bits deep',44,950,40,'#a8e6dc','#080b1a',0)}}}

/* ---------- Chronon: cosmic. Big energy, black dots. ---------- */
{const C=['#1f9dff','#ff2d8c','#ffae2b'],V=[[-1,-.25],[.85,-.75],[.3,1]];let S=null;const R=318;
 const krack=(g,pts,n,s,r,c='#05020d')=>{g.fillStyle=c;const q=spline(pts,60);g.beginPath();for(let i=0;i<n;i++){const a=q[Math.floor(r()*60)],e=(r()+r()-1)*s,f=(r()+r()-1)*s,z=4+r()*r()*30*(1-Math.min(.8,Math.hypot(e,f)/s/1.5));g.moveTo(a[0]+e+z,a[1]+f);g.arc(a[0]+e,a[1]+f,z,0,TAU)}g.fill()};
 WORLDS.chronon={edge:'clean',line:'#e8dcff',cut:[[0,0],[1,.035],[1,.97],[0,1]],sx:905,sy:300,sp:{c:'#ffd9a0',l:'#05020d',eye:'#ff2d8c',th:'#e8dcff'},
 layers:[[.35,g=>{BG(g,'#07031a');const r=rnd(21);for(let i=0;i<130;i++){g.fillStyle=['#e8dcff','#7f6bd0','#4f8ad8'][i%3];g.fill(circ(r()*1000,r()*1100,1+r()*3.4))}
   const band=(a,w,c)=>{const s=spline(a,40),L=[],Q=[];s.forEach((p,i)=>{const u=s[Math.max(0,i-1)],v=s[Math.min(40,i+1)],A=Math.atan2(v[1]-u[1],v[0]-u[0])+Math.PI/2,k=w*(.7+.35*Math.sin(i*.7));L.push([p[0]+Math.cos(A)*k,p[1]+Math.sin(A)*k]);Q.push([p[0]-Math.cos(A)*k,p[1]-Math.sin(A)*k])});g.fillStyle=c;g.fill(curve(L.concat(Q.reverse())))};
   const A=[[-120,300],[180,120],[520,60],[860,190],[1120,60]],B=[[-120,980],[200,900],[480,1010],[800,900],[1120,1010]];for(const Q of[A,B]){band(Q,150,'#2a1066');band(Q,104,'#6a1590');band(Q,62,'#c81f86');band(Q,26,'#ff8a5c');krack(g,Q.map(([x,y])=>[x,y+96]),150,78,r);krack(g,Q.map(([x,y])=>[x,y-96]),150,78,r);krack(g,Q,46,120,r)}
   tone(g,-60,-80,1120,1260,(x,y)=>.3*clamp(1-Math.abs(Math.hypot(x-500,y-560)-430)/120),'#3f2ba8',.4,7)}]],
 prep(){const m=DATA.maps;if(!m)return;S=C.map((c,i)=>{const k=document.createElement('canvas'),z=R*2+80;k.width=k.height=Math.round(z/PX);const g=k.getContext('2d');g.scale(k.width/z,k.width/z);g.translate(z/2,z/2);const d=circ(0,0,R);
   const val=(x,y)=>{const u=clamp((x/R*.5+.5)*127,0,126.9),v=clamp((y/R*.5+.5)*127,0,126.9),a=u|0,b=v|0,f=u-a,h=v-b,q=(X,Y)=>m[(Y*128+X)*4+i]/255;return lerp(lerp(q(a,b),q(a+1,b),f),lerp(q(a,b+1),q(a+1,b+1),f),h)};
   clip(g,d,()=>tone(g,-R,-R,R*2,R*2,(x,y)=>.05+1.1*ease(clamp((val(x,y)-.36)/.4)),c,[.26,1.31,.79][i],7));line(g,d,13,c);line(g,circ(0,0,R+20),4,c);for(let a=0;a<48;a++){const A=a/48*TAU;g.lineWidth=a%4?3:7;g.beginPath();g.moveTo(Math.cos(A)*(R+20),Math.sin(A)*(R+20));g.lineTo(Math.cos(A)*(R+(a%4?28:36)),Math.sin(A)*(R+(a%4?28:36)));g.stroke()}return k})},
 live(g,t,p){if(!S)return;const k=ease(clamp((Math.abs(p)-.10)/.62)),z=R*2+80,X=500,Y=570,hx=X+(95.4/127-.5)*2*R,hy=Y+(36.8/127-.5)*2*R;g.fillStyle='rgb(5 2 13/.86)';V.forEach(v=>g.fill(circ(X+v[0]*k*250,Y+v[1]*k*250,R)));
   g.globalCompositeOperation='lighter';V.forEach((v,i)=>g.drawImage(S[i],X+v[0]*k*250-z/2,Y+v[1]*k*250-z/2,z,z));g.globalCompositeOperation='source-over';
   if(k<.02){const r=rnd(Math.floor(t*12)%4);for(let i=0;i<26;i++){const a=i/26*TAU+r()*.12,q=92+r()*20,e=170+r()*150;brush(g,[[hx+Math.cos(a)*q,hy+Math.sin(a)*q],[hx+Math.cos(a)*(q+e)/1.5,hy+Math.sin(a)*(q+e)/1.5],[hx+Math.cos(a)*e,hy+Math.sin(a)*e]],13,'#fff6e2',.05,.95,4)}line(g,circ(hx,hy,84+Math.sin(t*4)*4),9,'#05020d');line(g,circ(hx,hy,84+Math.sin(t*4)*4),5,'#fff6e2')}},
 top(g,t,p){if(Math.abs(p)<.13)sfx(g,'0.95',400,150,150,-.08,'#ffd9a0','#05020d','#ff2d8c','400 $px "Bungee Inline",Impact');caption(g,'In a sky we made up',44,945,40,'#e8dcff','#05020d')}}}

/* ---------- FTC: manga. Black, white, screentone, one yellow. ---------- */
// The hive is built from the BIOBUZZ manual, section 9.6, in inches, then flattened to ink:
// pivot 43.95 high, frame 49.46 x 38.95, each hive 42.91 long with a 20 x 14 house-shaped cell at both ends, tilted 30 degrees.
{const K='#0a090c',P='#eae7e2',Yl='#e9a91f',G='#8d8a90',RED='#c42a3e',BLU='#3459cc',TAG=['0000000000011100011100100110010001101100000001000110001000000000', '0000000001010110001011000101000000111000010101100111001000000000', '0000000001001000011101100011000001011100011111000110101000000000', '0000000001011100011001000000100000011010010010000111101000000000', '0000000001101110010111000010101000100000010010100001011000000000', '0000000001010000000110000110100000101000001111000011011000000000', '0000000000010100010001000001110001010110010110000100111000000000', '0000000000100110011011000011111001101000010110100011111000000000'].slice(0,4);
 DATA.tags=TAG;
 const X0=656,Y0=948,S=10.5,ca=Math.cos(.62),sa=Math.sin(.62),cp=Math.cos(.10),sp=Math.sin(.10),EYE=[-sa*cp,sp,ca*cp];
 const V=(x,y,z)=>{const d=-x*sa+z*ca;return[X0+(x*ca+z*sa)*S,Y0-(y*cp-d*sp)*S]},Q=a=>poly(a.map(q=>V(...q)));
 const PH=43.95,YB=-1.4,IN=9.42,OUT=21.46,HZ=12.75,SEC=[[-10,YB],[10,YB],[10,YB+7.61],[0,YB+14],[-10,YB+7.61]];
 const arm=(th,z0)=>{const c=Math.cos(th),n=Math.sin(th);return(x,y,z)=>[x*c-y*n,PH+x*n+y*c,z0+z]}; // hive to field
 const bar=(g,a,b,w,c)=>{const d=new Path2D();d.moveTo(...V(...a));d.lineTo(...V(...b));line(g,d,w+8,K);line(g,d,w,c)};
 // does this face look at us? m is a point inside the cell
 const facing=(a,m)=>{const u=[0,1,2].map(i=>a[1][i]-a[0][i]),v=[0,1,2].map(i=>a[2][i]-a[0][i]);let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const o=[0,1,2].reduce((s,i)=>s+n[i]*(a[0][i]-m[i]),0)<0?-1:1;return[0,1,2].reduce((s,i)=>s+n[i]*o*EYE[i],0)};
 function cell(g,L,s,col,balls,tags,r){const A=SEC.map(([z,y])=>L(s*IN,y,z)),B=SEC.map(([z,y])=>L(s*OUT,y,z)),rg=(R,w)=>{const d=Q(R);line(g,d,w+9,K);line(g,d,w,col);line(g,d,2.4,'rgb(255 255 255/.35)')};
  const m=L(s*(IN+OUT)/2,YB+6,0),mouth=facing(B,m)>0,W=SEC.map((_,i)=>{const k=(i+1)%5,q=[A[i],B[i],B[k],A[k]];return{q,f:facing(q,m)>0,i}});
  const back=()=>{g.fillStyle=mouth?'#17151b':'#3a373f';g.fill(Q(A));if(!mouth){clip(g,Q(A),()=>tone(g,X0-330,120,660,560,()=>.35,K,.79,6))}rg(A,9)};
  if(mouth)back();else rg(B,9);
  for(const w of W)if(!w.f){g.fillStyle='#1d1b22';g.fill(Q(w.q));line(g,Q(w.q),3,'#6b6872')}
  if(mouth&&balls)balls();
  for(const w of W)if(w.f){const d=Q(w.q);g.fillStyle=w.i===0?'rgb(214 210 204/.92)':'rgb(214 212 220/.24)';g.fill(d);clip(g,d,()=>{const b=w.q.map(v=>V(...v)),x=Math.min(...b.map(v=>v[0])),y=Math.min(...b.map(v=>v[1])),X=Math.max(...b.map(v=>v[0])),Y=Math.max(...b.map(v=>v[1]));if(w.i===0)tone(g,x,y,X-x,Y-y,(u,v)=>clamp((v-y)/(Y-y))*.42,K,.79,6);else{const e=(u,v)=>[lerp(b[u][0],b[u+1][0],v),lerp(b[u][1],b[u+1][1],v)],f=v=>[lerp(b[3][0],b[2][0],v),lerp(b[3][1],b[2][1],v)];for(const[u,v]of[[.2,.36],[.43,.49]]){g.fillStyle='rgb(255 255 255/.3)';g.fill(poly([e(0,u),e(0,v),f(v+.16),f(u+.16)]))}}});line(g,d,3.4,'#cfccd4')}
  // the four tags live under the cell, on one sticker
  if(tags&&W[0].f){const T=(x,z)=>L(s*x,YB-.12,z),sq=(x,z,h,f)=>{g.fillStyle=f;g.fill(Q([T(x,z),T(x+h,z),T(x+h,z+h),T(x,z+h)]))};g.fillStyle='#fbfaf7';g.fill(Q([T(10.6,-8.6),T(15.6,-8.6),T(15.6,8.6),T(10.6,8.6)]));TAG.forEach((b,i)=>{const z=[-6.5,-2.75,2.75,6.5][i]-1.625,x=11.6,u=3.25/8;sq(x,z,3.25,'#08070a');for(let y=1;y<7;y++)for(let k=1;k<7;k++)if(b[y*8+k]==='1')sq(x+(7-y)*u-.02,z+k*u-.02,u+.04,'#fbfaf7')})}
  if(W[0].f){const T=(x,z)=>L(s*x,YB-.3,z),d=Q([T(IN,-.8),T(OUT,-.8),T(OUT,.8),T(IN,.8)]);g.fillStyle='#b9b6bd';g.fill(d);line(g,d,3.5,K)}
  if(mouth)rg(B,10);else back()}
 function hive(g,th,z0,col,balls,tags){const L=arm(th,z0),H=[[-IN,YB],[-6,YB-.2],[-2.4,1.1],[0,1.6],[2.4,1.1],[6,YB-.2],[IN,YB]],pt=(x,y)=>V(...L(x,y,0));
  const beam=()=>{const d=new Path2D();H.forEach((q,i)=>i?d.lineTo(...pt(...q)):d.moveTo(...pt(...q)));line(g,d,23,K);line(g,d,14,'#b9b6bd');const o=circ(...pt(0,0),12);g.fillStyle=K;g.fill(o);line(g,o,4,P)};
  cell(g,L,1,col,null,0);beam();cell(g,L,-1,col,balls,tags)}
 const foot=[19.475,24.73],top=14;
 const tri=(g,s,c)=>{bar(g,[-foot[0],.8,s*foot[1]],[foot[0],.8,s*foot[1]],15,c);for(const x of[-1,1])bar(g,[x*foot[0],.8,s*foot[1]],[0,PH-.6,s*top],14,c)};
 // shots: three into the mouth, one too weak
 const TH=Math.PI/6,LR=arm(-TH,HZ),mouthAt=V(...LR(-19.5,YB+5,0)),A=[262,662],REST=[[-11.4,-4.6],[-11.4,.2],[-11.6,4.8]],T0=1.2,GAP=.95,TIP=4.55;
 const E=[mouthAt,mouthAt,mouthAt,V(-14.2,12,foot[1]*.86)],AP=[185,225,170,110];
 const pos=(i,q)=>[lerp(A[0],E[i][0],q),lerp(A[1],E[i][1],q)-Math.sin(q*Math.PI)*AP[i]];
 const tilt=c=>{const k=clamp((c-TIP)/.42),b=clamp((c-8.85)/.4);let th=-TH+2*TH*k*k;if(k===1&&b===0)th=TH-Math.abs(Math.sin((c-TIP-.42)*11))*Math.exp(-(c-TIP-.42)*5)*.12;if(b>0)th=lerp(TH,-TH,ease(b));return th};
 WORLDS.ftc={edge:'double',line:P,cut:[[0,.03],[1,0],[1,1],[0,.97]],sx:70,sy:300,sp:{c:P,l:K,eye:Yl,th:P},
 layers:[[.2,g=>{BG(g,K);const r=rnd(9),X=mouthAt[0],Y=mouthAt[1];for(let i=0;i<150;i++){const a=r()*TAU,e=250+r()*r()*470,o=1400,w=.004+r()*.017;g.fillStyle=r()<.82?'#cfccd2':G;g.globalAlpha=.62;g.fill(poly([[X+Math.cos(a)*e,Y+Math.sin(a)*e],[X+Math.cos(a+w)*o,Y+Math.sin(a+w)*o],[X+Math.cos(a-w)*o,Y+Math.sin(a-w)*o]]))}g.globalAlpha=1;
   tone(g,-60,560,1120,460,(x,y)=>clamp((y-600)/420)*.55,'#4c4950',.79,6);g.fillStyle=K;g.fillRect(-60,925,1120,400);g.fillStyle=P;g.fillRect(-60,921,1120,6);tone(g,-60,930,1120,230,(x,y)=>clamp(.42-(y-930)/520),'#5d5a62',.79,6);
   // foam tiles
   g.strokeStyle='#5d5a62';g.lineWidth=4;g.beginPath();for(let i=-6;i<9;i++){g.moveTo(X0+i*150,925);g.lineTo(X0+i*150+(i-1)*130,1240)}for(const y of[968,1040])g.moveTo(-60,y),g.lineTo(1060,y);g.stroke()}],
  [.2,g=>{ // the frame and the blue hive stand still
   tri(g,-1,'#8b8890');hive(g,TH,-HZ,BLU,null,0);bar(g,[0,PH-.6,-top],[0,PH-.6,top],17,'#b9b6bd');
   const pz=h=>lerp(foot[1],top,h/PH)*.98,px=h=>-foot[0]*(1-h/PH)-.4,N=Q([[px(42.6),42.6,-pz(42.6)],[px(42.6),42.6,pz(42.6)],[px(35.4),35.4,pz(35.4)],[px(35.4),35.4,-pz(35.4)]]);g.fillStyle=Yl;g.fill(N);clip(g,N,()=>{for(let i=-9;i<10;i++)for(let k=0;k<4;k++){const z=i*2.6+(k%2)*1.3,h=35.6+k*2.25,o=Q(Array.from({length:6},(_,q)=>{const a=q/6*TAU+Math.PI/6,hh=h+Math.sin(a)*1.4;return[px(hh),hh,z+Math.cos(a)*1.4]}));if(Math.abs(i)>4){g.fillStyle=(i+k)%3?'#f4c64e':'#8a5a0c';g.fill(o)}line(g,o,2.4,'#7a4a08')}});inkline(g,N,6,K);tri(g,1,P)}]],
 live(g,t){const c=t%9.4,th=tilt(c),L=arm(th,HZ),r=0;
   const n=[0,1,2].filter(i=>c>=T0+i*GAP+1.0),out=c-TIP-.16;
   const inside=()=>n.forEach((i,k)=>{const q=clamp((out-k*.07)/.34),x=lerp(REST[i][0],-22,q*q);if(q<1||out<0){const s=clamp((c-T0-i*GAP-1.0)/.16),w=L(lerp(-19.5,x,s),YB+1.9+(1-s)*2.4,REST[i][1]);ball(g,...V(...w),23)}});
   hive(g,th,HZ,RED,inside,1);
   // and out they pour
   n.forEach((i,k)=>{const q=out-k*.07-.34;if(q<=0||c>8.95)return;const M=arm(TH,HZ)(-22,YB+1.9,REST[i][1]),f=.42+k*.03;let h,x;const v=-20-k*9;x=M[0]+v*[1,.55,.78][i]*Math.min(q,1.9)*(1-.22*Math.min(q,1.9));if(q<f)h=lerp(M[1],1.6,(q/f)**2);else{const u=(q-f)/.5;h=1.6+(u<1?Math.sin(u*Math.PI)*8:u<1.6?Math.sin((u-1)/.6*Math.PI)*2.4:0)}ball(g,...V(x,h,M[2]+(i-1)*q*5*(q<1.6?1:1.6/q)),24)});
   // robot
   const kick=(c-1.2)%.95<.14&&c>1.2&&c<4.9?1:0;at(g,172,925,kick*-.02,.80,()=>{const D=(d,f,v,w=7)=>{g.fillStyle=f;g.fill(d);if(v)clip(g,d,()=>tone(g,-260,-460,560,480,v,K,.79,6));inkline(g,d,w,K)};
     D(poly([[-168,-150],[150,-150],[172,-118],[172,-62],[-176,-62],[-176,-118]]),P,(x,y)=>clamp((y+140)/130));D(rect(-120,-182,214,34),Yl,(x,y)=>clamp((x+20)/190));D(rect(-60,-246,132,64),G,x=>clamp((x+20)/120));D(rect(-78,-148,156,42),K,null,3);g.fillStyle=P;lines(g,'17860',0,-126,40,'400 $px "Reggae One",Impact');
     g.save();g.translate(14,-262);g.rotate(-1.02+Math.sin(t*2)*.02);g.translate(-kick*20,0);D(poly([[-52,-46],[150,-36],[150,36],[-52,46]]),P,(x,y)=>clamp((y+10)/60));D(rect(132,-46,26,92),Yl);g.restore();D(circ(14,-262,52),G,(x,y)=>clamp((x+y+262)/80));D(circ(14,-262,20),K);
     D(rect(76,-262,66,46),K);g.fillStyle='#ff4a3d';g.fill(circ(112,-239,13));g.fillStyle=P;g.fill(circ(108,-243,4));
     for(const x of[-112,0,112]){D(circ(x,-50,51),'#2a282e',null,8);D(circ(x,-50,27),P);for(let i=0;i<6;i++){const a=i/6*TAU+t*0;line(g,poly([[x+Math.cos(a)*8,-50+Math.sin(a)*8],[x+Math.cos(a)*25,-50+Math.sin(a)*25]]),5,K)}for(let i=0;i<14;i++){const a=i/14*TAU;line(g,poly([[x+Math.cos(a)*38,-50+Math.sin(a)*38],[x+Math.cos(a)*46,-50+Math.sin(a)*46]]),5,G)}}});
   for(let i=0;i<4;i++){const q=(c-T0-i*GAP)/1.0;if(q>=0&&q<1){const T=[.16,.11,.055,0].map(d=>pos(i,Math.max(0,q-d)));brush(g,T,44,P,.95,.02);brush(g,T.map(([x,y])=>[x,y+16]),13,K,.95,.05);ball(g,...pos(i,q),26)}else if(i===3&&q>=1&&c<8.95){const k=q-1,[x,y]=E[3],f=.42;let Y,X=x-Math.min(k,2)*70*(1-.2*Math.min(k,2));if(k<f)Y=lerp(y,905,(k/f)**2);else{const u=(k-f)/.45;Y=905-(u<1?Math.sin(u*Math.PI)*62:u<1.6?Math.sin((u-1)/.6*Math.PI)*18:0)}ball(g,X,Y,26)}}},
 top(g,t){const c=t%9.4;caption(g,'Autonomous. Nobody is driving.',40,60,40,P,K);for(let i=0;i<4;i++){const q=c-T0-i*GAP;if(q>=0&&q<.42)sfx(g,'FWUMP',200,520,88,-.16,P,K,Yl);if(i<3&&q>=1&&q<1.5)sfx(g,'TOK',mouthAt[0]-70,mouthAt[1]-150+i*8,92,-.1,Yl,K,P)}if(c>TIP+.36&&c<TIP+1.15)sfx(g,'KLONK',610,205,128,-.05,Yl,K,P);if(c>T0+3*GAP+1&&c<T0+3*GAP+1.6)sfx(g,'tik',E[3][0]-30,E[3][1]-60,70,.1,P,K);if(c>5.9&&c<9)bubble(g,'The flywheel\nisn’t heavy enough!',258,380,42,[232,640],{f:P,k:K,e:Yl})}};
 // pollen: a yellow plastic ball with holes
 function ball(g,x,y,R){const d=circ(x,y,R);g.fillStyle=Yl;g.fill(d);clip(g,d,()=>{tone(g,x-R,y-R,R*2,R*2,(a,b)=>clamp((a-x+b-y)/R*.6+.1),'#7a3f08',.79,5);for(const[a,b,e,f]of[[-.42,-.38,.2,.24],[.3,-.5,.22,.18],[.05,.12,.24,.26],[-.6,.3,.16,.22],[.62,.22,.16,.24],[.12,.72,.22,.14]]){g.fillStyle='#5e2f06';g.fill(circ(x+a*R,y+b*R,e*R,f*R))}});inkline(g,d,5,K)}}

/* ---------- Cluster Robotics: punk. Torn paper, tape, photocopies. ---------- */
{const K='#0d080c',P='#d8d0c4',Rd='#a3163c',Bl='#1f4a78',Yl='#c9921f';
 const torn=(w,h,r,a=9)=>rough([[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],a,17,r);
 const cut=(g,p,c,f)=>{const d=poly(p);g.save();g.translate(9,12);g.fillStyle='rgb(5 2 5/.75)';g.fill(d);g.restore();g.fillStyle=P;g.fill(poly(p.map(([x,y])=>[x*1.035+2,y*1.035+2])));g.fillStyle=c;g.fill(d);clip(g,d,f)};
 const tape=(g,x,y,a,w=120)=>at(g,x,y,a,1,()=>{g.globalAlpha=.62;g.fillStyle='#b9a878';g.fill(poly([[-w/2,-17],[-w/2+6,-8],[-w/2,0],[-w/2+6,9],[-w/2,18],[w/2,18],[w/2-6,8],[w/2,0],[w/2-6,-9],[w/2,-17]]));g.globalAlpha=1});
 const gear=(R,n)=>{const q=[];for(let i=0;i<n;i++)for(const[a,b]of[[0,.82],[.2,1],[.5,1],[.7,.82]]){const A=(i+a)/n*TAU;q.push([Math.cos(A)*R*b,Math.sin(A)*R*b])}return q};
 WORLDS.teams={edge:'torn',line:P,cut:[[.005,.015],[.99,.0],[1,.985],[.0,1]],sx:930,sy:380,sp:{c:K,l:P,lw:5,eye:'#ff3b57',th:P,tw:4},
 layers:[[.2,g=>{BG(g,K);const r=rnd(17);tone(g,-60,-80,1120,1260,(x,y)=>.16+.14*Math.sin(x*.011)*Math.sin(y*.013),'#4a1428',.2,6);
   for(const[x,y,w,h,a,c]of[[260,250,760,330,-.12,Rd],[760,880,720,360,.09,Bl],[180,900,460,300,-.2,'#3a2030'],[800,300,380,420,.16,'#2a2026']])at(g,x,y,a,1,()=>cut(g,torn(w,h,r,16),c,()=>{tone(g,-w/2,-h/2,w,h,(X,Y)=>clamp(.12+(X/w+.5)*.5*(Y/h+.5)+.1),K,.79,7)}));
   at(g,820,250,.16,1,()=>{g.fillStyle='#8c857c';for(let i=0;i<17;i++)g.fillRect(-140,-150+i*21,170+r()*100,6)});
   for(let i=0;i<40;i++){const a=r()*TAU,d=r()*r()*260;g.fillStyle=Rd;g.fill(circ(150+Math.cos(a)*d,760+Math.sin(a)*d*.8,2+r()*13))}
   g.strokeStyle=P;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(700,560);g.lineTo(716,486);g.lineTo(752,532);g.lineTo(782,470);g.lineTo(812,530);g.lineTo(852,478);g.lineTo(862,556);g.closePath();g.stroke();for(let i=0;i<3;i++){g.beginPath();g.moveTo(80,1010+i*14);g.lineTo(380+i*20,985+i*16);g.stroke()}}]],
 live(g,t){const r=rnd(33),b=Math.floor(t*4),J=i=>{const q=rnd(b*7+i*13);return[(q()-.5)*7,(q()-.5)*7,(q()-.5)*.04]};const put=(i,x,y,a,k,f)=>{const j=J(i);at(g,x+j[0],y+j[1],a+j[2],k,f)};
   put(11,860,700,Math.floor(t*6)*.13,1,()=>{cut(g,gear(150,12),'#6b6660',()=>tone(g,-150,-150,300,300,(x,y)=>clamp((x+y)/300+.25),K,.79,7));g.fillStyle=K;g.fill(circ(0,0,44))});put(12,110,560,-Math.floor(t*6)*.16,1,()=>{cut(g,gear(112,10),Yl,()=>tone(g,-120,-120,240,240,(x,y)=>clamp((x-y)/300+.2),K,.79,7));g.fillStyle=K;g.fill(circ(0,0,32))});
   const D=[['1',190,330,-.13,150,300,P,K,'Anton'],['2',352,350,.07,190,270,Rd,P,'"Reggae One"'],['6',530,322,-.05,200,300,K,P,'"Dela Gothic One"'],['1',692,350,.1,140,280,Yl,K,'"Bungee Inline"'],['3',842,336,-.09,190,290,P,Rd,'Anton']];
   D.forEach(([c,x,y,a,w,h,bg,f,fo],i)=>put(i,x,y,a,1,()=>{cut(g,torn(w,h,rnd(50+i),12),bg,()=>{if(i%2)tone(g,-w/2,-h/2,w,h,(X,Y)=>clamp((Y/h+.5)*.4),K,.79,7)});g.fillStyle=f;g.save();g.scale(1,i===2?1.15:1);lines(g,c,0,8,[270,235,225,215,265][i],`400 $px ${fo},Impact`);g.restore()}));
   put(6,505,560,-.03,1,()=>{cut(g,torn(520,96,rnd(70),8),K,()=>{});g.fillStyle=P;lines(g,'FRC. We started it.',0,4,62,'400 $px "Permanent Marker",cursive')});
   const hex=(i,x,y,a,c,n,num)=>put(i,x,y,a,1,()=>{const q=rough(Array.from({length:6},(_,k)=>[Math.cos(k/6*TAU+Math.PI/6)*205,Math.sin(k/6*TAU+Math.PI/6)*205]),7,20,rnd(80+i));cut(g,q,c,()=>tone(g,-210,-210,420,420,(X,Y)=>clamp((X+Y)/520+.12),K,.79,7));g.fillStyle=P;lines(g,num,0,-18,118,'400 $px Anton,Impact');g.save();g.rotate(-.06);lines(g,n,0,78,62,'400 $px "Permanent Marker",cursive');g.restore()});
   hex(7,300,835,-.08,'#7a4a10','Helix','17860');hex(8,672,860,.07,'#4a2a78','Hex','19143');tape(g,200,172,-.5);tape(g,850,176,.35);tape(g,300,628,.1,150);tape(g,690,655,-.12,150)},
 top(g){caption(g,'Backstage, before the match',50,56,40,P,K,-.03)}}}

/* ---------- the roof at the end ---------- */
const NIGHT={far:{F:'#1c1546',S:'#150f38',L:'#0e0a28',rim:'#3a2a78',win:['#5a3f8a','#7a4a7e'],d:.16,lw:3,c:[17,24]},mid:{F:'#241a52',S:'#120c30',L:'#080516',rim:'#8a2f8c',win:['#d08a3c','#8a4a86','#4f8fae'],d:.2,lw:5},near:{F:'#140e2e',S:'#0a071c',L:'#040209',rim:'#c4266e',win:['#e09a44','#b8427a','#5fa5bd'],d:.2,lw:7,c:[34,48]}};
function sky(g,W,H,hz){g.fillStyle='#090720';g.fillRect(-100,-200,W+200,H+500);tone(g,-60,-100,W+120,hz+160,(x,y)=>clamp((y-hz*.12)/(hz*.95))*.95,'#2a1560',.5,7);tone(g,-60,hz*.3,W+120,hz*.8,(x,y)=>clamp((y-hz*.5)/(hz*.6))*.8,'#6e1a66',1.1,7);const r=rnd(2);for(let i=0;i<60;i++){g.fillStyle='#8f86c8';g.fill(circ(r()*W,r()*hz*.6,1+r()*2.6))}}
WORLDS.contact={edge:'clean',line:'#c9bfe8',cut:[[0,.03],[1,0],[1,1],[0,.97]],sx:540,sy:480,big:1,sp:{c:'#e4def4',l:'#07051a',lw:3,eye:'#ff3b57',th:'#c9bfe8',wave:1,cute:1},
 layers:[[.1,g=>{sky(g,1000,1100,820);moon(g,560,430,270)}],[.5,g=>{const r=rnd(31);row(g,1000,900,{...NIGHT.far,w:[60,120],h:[150,420],shape:x=>.5+Math.abs(x-.55)*1.5},r)}],[1,g=>{const r=rnd(8);row(g,1000,1080,{...NIGHT.mid,w:[110,190],h:[120,430],shape:x=>.35+Math.abs(x-.55)*1.7},r);g.fillStyle='#040209';g.fillRect(-60,1010,1120,300);g.fillStyle='#c4266e';g.fillRect(-60,1004,1120,6)}]],
 live(){},top(g){caption(g,'Back on the roof',44,66,40,'#c9bfe8','#07051a')}};

/* ---------- covers for the prizes ---------- */
const COVER=(bg,f)=>({edge:'none',cut:[[0,0],[1,0],[1,1],[0,1]],layers:[[0,g=>{BG(g,bg);f(g)}]],live(){},top(){}});
WORLDS.davinci=COVER('#0a1030',g=>{const r=rnd(3),K='#05060f',P='#d9d6e4';for(let i=0;i<90;i++){g.fillStyle=['#d9d6e4','#5a78d0'][i%2];g.fill(circ(r()*1000,r()*1100,1.5+r()*4))}tone(g,0,500,1000,700,(x,y)=>clamp((y-560)/520),'#1f3f9c',.5,9);
 const sh=curve([[150,1160],[190,960],[330,880],[500,870],[670,880],[810,960],[850,1160]]);g.fillStyle='#c85a1e';g.fill(sh);clip(g,sh,()=>tone(g,100,850,800,350,(x,y)=>clamp((x-420)/420),K,.79,9));inkline(g,sh,14,K);const h=circ(500,610,285,290);g.fillStyle=P;g.fill(h);clip(g,h,()=>tone(g,200,300,600,620,(x,y)=>clamp((x+y-1080)/420),'#4a4a7a',.79,9));inkline(g,h,15,K);const v=curve([[290,600],[330,460],[500,410],[670,460],[710,600],[670,750],[500,790],[330,750]]);g.fillStyle='#0d1c58';g.fill(v);clip(g,v,()=>{tone(g,280,400,440,400,(x,y)=>clamp((780-y)/420)*.7,'#2f6fd8',.4,9);g.fillStyle='#3aa0c8';g.fill(circ(610,760,170));tone(g,440,590,340,220,(x,y)=>clamp((x-600)/140),K,.4,9);g.fillStyle='#fff';g.fill(poly([[340,600],[372,480],[430,440],[390,520],[366,620]]));for(let i=0;i<14;i++)g.fill(circ(320+r()*330,440+r()*170,2+r()*4))});inkline(g,v,13,K);
 for(let i=0;i<3;i++){g.fillStyle=['#1f3f9c','#d8a51f','#b01c34'][i];g.fillRect(600+i*34,985,34,60)}line(g,rect(600,985,102,60),8,K)});
WORLDS.utech=COVER('#2a0f1e',g=>{const K='#090407',P='#d8d0c4',r=rnd(6);for(let i=0;i<60;i++){const a=i/60*TAU;g.fillStyle=i%2?'#5a1a34':'#3a1228';g.fill(poly([[500,640],[500+Math.cos(a)*1300,640+Math.sin(a)*1300],[500+Math.cos(a+TAU/60)*1300,640+Math.sin(a+TAU/60)*1300]]))}
 const nk=poly([[430,400],[570,400],[590,520],[410,520]]);g.fillStyle='#a8765a';g.fill(nk);clip(g,nk,()=>tone(g,400,390,200,140,(x)=>clamp((x-470)/110),K,.79,9));inkline(g,nk,13,K);for(const s of[-1,1]){const e=circ(500+s*122,345,26,40);g.fillStyle=s<0?'#b98568':'#6e4638';g.fill(e);inkline(g,e,12,K)}const hd=curve([[378,330],[390,235],[500,190],[610,235],[622,330],[596,430],[500,462],[404,430]]);g.fillStyle='#4a4158';g.fill(hd);clip(g,hd,()=>{tone(g,370,180,260,290,(x)=>clamp((x-470)/150),K,.79,9);for(let i=0;i<13;i++){const x=400+i*17;brush(g,[[500+(x-500)*.3,215],[500+(x-500)*1.05,310],[500+(x-500)*.95,445]],i%3?4:8,i%3?K:'#8379a0')}});inkline(g,hd,13,K);const col=curve([[385,470],[500,508],[615,470],[640,540],[500,585],[360,540]]);g.fillStyle=P;g.fill(col);inkline(g,col,12,K);const b=curve([[90,1180],[130,720],[230,520],[410,430],[590,430],[770,520],[870,720],[910,1180]]);g.fillStyle='#33426e';g.fill(b);clip(g,b,()=>{tone(g,60,420,880,760,(x,y)=>clamp((x-460)/430),K,.79,9);brush(g,[[500,440],[506,760],[498,1160]],12,K,.1,.1);brush(g,[[230,560],[290,760],[270,1000]],15,K);brush(g,[[770,560],[715,760],[735,1000]],15,K)});inkline(g,b,15,K);
 at(g,500,730,-.14,1,()=>{const h=poly(Array.from({length:6},(_,k)=>[Math.cos(k/6*TAU+Math.PI/6)*165,Math.sin(k/6*TAU+Math.PI/6)*165]));g.save();g.translate(10,13);g.fillStyle=K;g.fill(h);g.restore();g.fillStyle=P;g.fill(h);line(g,h,9,K);g.scale(.82,.82);g.fillStyle='#d8a51f';g.fill(h);g.fillStyle=K;lines(g,'TEAM',0,4,112,'400 $px "Permanent Marker",cursive')});for(let i=0;i<9;i++){const a=-2.7+i*.28;brush(g,[[500+Math.cos(a)*215,730+Math.sin(a)*215],[500+Math.cos(a)*285,730+Math.sin(a)*285]],15,P)}sfx(g,'TAP',745,480,130,.14,'#d8a51f',K,P)});
WORLDS.hacks=COVER('#0b0d1a',g=>{const K='#04050b',P='#d6d8ea',r=rnd(4);tone(g,0,0,1000,1100,(x,y)=>clamp(1-Math.hypot(x-500,y-520)/620)*.9,'#3a1f78',.5,9);
 const T=[['#1f9dff',400,470],['#ff2d8c',530,400],['#ffae2b',590,530]];g.globalCompositeOperation='lighter';T.forEach(([c,x,y])=>{g.globalAlpha=.8;clip(g,circ(x,y,150),()=>tone(g,x-150,y-150,300,300,(X,Y)=>clamp(1.15-Math.hypot(X-510,Y-465)/150),c,x*.01,9));line(g,circ(x,y,150),11,c)});g.globalAlpha=1;g.globalCompositeOperation='source-over';
 const f=curve([[500,300],[540,380],[585,470],[580,560],[500,610],[420,560],[415,470],[462,390]]);g.fillStyle='#e2521a';g.fill(f);inkline(g,f,11,K);const q=curve([[500,430],[530,500],[525,560],[500,585],[475,560],[470,500]]);g.fillStyle='#ffe08a';g.fill(q);
 for(const s of[-1,1]){const X=500+s*190,l=poly([[X-170,690],[X+170,690],[X+170+s*10,905],[X-170+s*10,905]]);g.fillStyle='#20233c';g.fill(l);clip(g,l,()=>{g.fillStyle=s<0?'#ff9a4a':'#5fb0ff';for(let i=0;i<8;i++)g.fillRect(X-140+(i%3)*22,715+i*23,70+r()*140,10)});inkline(g,l,13,K);const b=poly([[X-200,905],[X+200,905],[X+235,968],[X-235,968]]);g.fillStyle=P;g.fill(b);clip(g,b,()=>tone(g,X-240,900,480,80,(x)=>clamp((x-X+120)/360),K,.79,9));inkline(g,b,13,K)}});
WORLDS.rosef=COVER('#1c0d2c',g=>{const K='#07040c',P='#e2dace',r=rnd(12);for(let i=0;i<48;i++){g.fillStyle=i%2?'#351446':'#260f38';const a=i/48*TAU;g.fill(poly([[500,650],[500+Math.cos(a)*1300,650+Math.sin(a)*1300],[500+Math.cos(a+TAU/48)*1300,650+Math.sin(a+TAU/48)*1300]]))}tone(g,0,0,1000,1200,(x,y)=>clamp(1-Math.hypot(x-500,y-640)/600)*.8,'#8a3a2a',.5,9);
 at(g,540,890,-.13,1,()=>{const e=rect(-350,-190,700,380);g.save();g.translate(16,18);g.fillStyle=K;g.fill(e);g.restore();g.fillStyle=P;g.fill(e);clip(g,e,()=>{for(let i=-14;i<44;i++){g.fillStyle=['#b8323a','#e2dace','#2f5fb0','#e2dace'][(i+16)%4];g.fill(poly([[i*34-520,-190],[i*34-486,-190],[i*34-600,190],[i*34-634,190]]))}g.fillStyle=P;g.fillRect(-316,-156,632,312);tone(g,-350,-190,700,380,(x,y)=>clamp((y+x*.3-60)/300),'#6a5a78',.79,9)});g.lineJoin='round';brush(g,[[-316,-156],[-120,-20],[0,50]],11,K,.05,.05);brush(g,[[316,-156],[120,-20],[0,50]],11,K,.05,.05);inkline(g,e,14,K);
  at(g,232,70,.16,1,()=>{g.globalAlpha=.85;line(g,circ(0,0,62),7,'#2f5fb0');line(g,circ(0,0,46),4,'#2f5fb0');line(g,circ(0,0,18,46),4,'#2f5fb0');for(const y of[-18,18])brush(g,[[-44,y],[0,y],[44,y]],4,'#2f5fb0',.9,.9);g.globalAlpha=1})});
 for(const s of[-1,1]){const b=poly([[500+s*190,120],[500+s*74,120],[500-s*52,470],[500+s*62,500]]);g.fillStyle=s<0?'#2f5fb0':'#b8323a';g.fill(b);clip(g,b,()=>{brush(g,[[500+s*150,110],[500+s*60,330],[500+s*16,500]],17,P,.9,.9);tone(g,280,110,440,400,(x,y)=>clamp((y-230)/260),K,.79,9)});inkline(g,b,13,K)}
 const m=circ(500,600,196);g.save();g.translate(12,16);g.fillStyle=K;g.fill(m);g.restore();g.fillStyle='#c8743a';g.fill(m);clip(g,m,()=>{tone(g,300,400,400,410,(x,y)=>clamp((x+y-1080)/300),'#5a2412',.79,9);brush(g,[[350,560],[392,470],[480,428]],22,'#f3c08a',.4,.4)});inkline(g,m,15,K);line(g,circ(500,600,154),8,'#5a2412');g.save();g.fillStyle='#5a2412';lines(g,'3',507,612,250,'400 $px Bangers');g.fillStyle='#ffe2b8';lines(g,'3',498,602,250,'400 $px Bangers');g.restore();
 for(const[x,y,z]of[[250,430,30],[748,520,22],[300,700,16],[705,392,15]]){g.fillStyle='#ffe2b8';g.fill(poly([[x,y-z],[x+z*.24,y-z*.24],[x+z,y],[x+z*.24,y+z*.24],[x,y+z],[x-z*.24,y+z*.24],[x-z,y],[x-z*.24,y-z*.24]]))}});
WORLDS.cua=COVER('#04181c',g=>{const K='#030a0d',P='#d9e6e2',r=rnd(9);tone(g,0,0,1000,1250,(x,y)=>clamp((y-420)/800),'#0f5a58',.5,9);for(let i=0;i<26;i++){g.fillStyle='#0c3436';g.fillRect(30+(i*37)%900,40+i*44,60+r()*240,9)}
 at(g,500,430,-.05,1,()=>{const d=poly([[-200,-250],[118,-250],[200,-168],[200,230],[-200,230]]);g.save();g.translate(15,18);g.fillStyle=K;g.fill(d);g.restore();g.fillStyle=P;g.fill(d);clip(g,d,()=>{for(let i=0;i<11;i++){g.fillStyle=['#2b8f86','#8aa7a8','#8aa7a8','#d8663a'][Math.floor(r()*4)];g.fillRect(-160+[0,34,34,68][i%4],-196+i*38,90+r()*140,13)}tone(g,-200,-250,400,480,(x,y)=>clamp((x+y-60)/330),'#47646a',.79,9)});inkline(g,d,14,K);const c=poly([[118,-250],[200,-168],[118,-168]]);g.fillStyle='#8aa7a8';g.fill(c);inkline(g,c,9,K);
  at(g,6,-6,-.2,1,()=>{const b=rect(-188,-68,376,136);g.fillStyle='rgb(217 230 226/.82)';g.fill(b);line(g,b,13,'#c9283c');g.fillStyle='#c9283c';lines(g,'BUSY',0,6,124,'400 $px "Permanent Marker",cursive')})});
 const A=[[215,700],[230,800],[330,880],[480,935],[500,1010],[500,1240]],B=[[785,690],[770,800],[670,880],[520,935],[500,1010],[500,1240]],tube=(p,c,w)=>{const q=curve(p,false);g.lineCap='round';line(g,q,w+20,K);line(g,q,w,c)};
 tube(A,'#3fd0b0',30);tube(B,'#ff8a4a',30);line(g,curve([[500,985],[500,1080],[500,1240]],false),30,P);
 for(const[x,y,c]of[[215,700,'#3fd0b0'],[785,690,'#ff8a4a'],[262,842,'#3fd0b0'],[738,842,'#ff8a4a']]){const n=circ(x,y,31);g.fillStyle=K;g.fill(circ(x,y,42));g.fillStyle=c;g.fill(n);g.fillStyle=K;g.fill(circ(x,y,12))}
 const st=[];for(let i=0;i<28;i++){const a=i/28*TAU,q=i%2?74:128+r()*34;st.push([500+Math.cos(a)*q,962+Math.sin(a)*q])}const S=poly(st);g.fillStyle='#ffd45a';g.fill(S);inkline(g,S,11,K);const n=circ(500,962,47);g.fillStyle=P;g.fill(n);inkline(g,n,11,K);brush(g,[[478,962],[495,982],[528,940]],15,'#1d8f78',.9,.9)});
