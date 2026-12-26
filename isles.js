let PAGES_HYDRO;
/* ---------- Hydroislands: a woodblock print at night. Indigo, cream, one red. ---------- */
{const K='#0a1024',P='#e8dcc0',Rd='#c23f2c',Oc='#b98a48',F='400 $px "Potta One",Impact';
 let B=[1700,960];const wide=()=>B[0]>1200;
 const fade=(g,x,y,w,h,s)=>{const q=g.createLinearGradient(0,y,0,y+h);s.forEach(([a,c])=>q.addColorStop(a,c));g.fillStyle=q;g.fillRect(x,y,w,h)};
 // the wood shows through the ink
 const grain=(g,W,H,n,c,s=3)=>{const r=rnd(s);g.strokeStyle=c;g.lineWidth=1.6;g.beginPath();for(let i=0;i<n;i++){const y=(i+r())/n*H,a=3+r()*9,f=.002+r()*.004,o=r()*9;g.moveTo(-60,y);for(let x=-20;x<=W+60;x+=60)g.lineTo(x,y+Math.sin(x*f+o)*a)}g.stroke()};
 // long flat clouds with round ends
 const cloud=(g,x,y,w,n,k,f,l)=>{const r=rnd(Math.round(x+y));for(let i=0;i<n;i++){const W=w*(1-.18*i+r()*.12),X=x+(r()-.4)*w*.4,Y=y+i*k*1.02,d=new Path2D();d.roundRect(X-W/2,Y,W,k,k/2);g.fillStyle=f;g.fill(d);line(g,d,3.2,l)}};
 // a sea of scales. Every row is one fill and one line, so it stays cheap.
 const rowAt=u=>({y:u*u*.72+u*.28,R:lerp(13,88,u*u*.8+u*.2)});
 const scales=(g,j,n,t,hz,W,H)=>{const u=j/(n-1),q=rowAt(u),R=q.R,y=hz+q.y*(H-hz)*1.02+R*.62+Math.sin(t*1.1+j*.9)*R*.07,o=(j%2)*R+Math.sin(t*.55+j*.7)*R*.4,a=new Path2D(),b=new Path2D();for(let x=-R*3+o;x<W+R*3;x+=R*2){a.moveTo(x+R,y);a.arc(x,y,R,0,TAU);for(const k of[.74,.48,.22]){b.moveTo(x-R*k,y);b.arc(x,y,R*k,Math.PI,TAU)}}
  g.fillStyle=['#1a4a66','#143d5b','#0f3050','#0c2543'][Math.min(3,u*4|0)];g.fill(a);line(g,a,lerp(1.6,6,u),K);line(g,b,lerp(1,4.4,u),u<.45?'#4f8796':'#7fb0ae')};

 // one island: a six-sided float, a turbine, two panels. (0,0) is the water line.
 const isle=(g,t,i)=>{const hx=a=>[Math.cos(a)*205,Math.sin(a)*62],top=Array.from({length:6},(_,k)=>hx(k/6*TAU)),sk=[top[0],top[1],top[2],top[3]],side=poly([...sk.map(([x,y])=>[x,y-34]),...sk.slice().reverse().map(([x,y])=>[x*.93,y+18])]),deck=poly(top.map(([x,y])=>[x,y-34]));
  g.fillStyle='#6b3a26';g.fill(side);line(g,side,8,K);g.fillStyle=Oc;g.fill(deck);clip(g,deck,()=>{g.strokeStyle='#7a5226';g.lineWidth=3.5;g.beginPath();for(let y=-90;y<30;y+=17){g.moveTo(-210,y);g.lineTo(210,y+3)}g.stroke()});line(g,deck,8,K);
  // panels
  for(const[x,y]of[[118,-66],[40,-44]]){const q=[[x-62,y+4],[x+44,y+10],[x+66,y-58],[x-38,y-64]],d=poly(q);g.strokeStyle=K;g.lineWidth=9;g.beginPath();g.moveTo(x+40,y-10);g.lineTo(x+44,y+30);g.moveTo(x-30,y-10);g.lineTo(x-30,y+26);g.stroke();g.fillStyle='#1f4b8c';g.fill(d);g.strokeStyle='#a9cfd6';g.lineWidth=3;g.beginPath();for(let k=1;k<4;k++){const u=k/4;g.moveTo(lerp(q[0][0],q[1][0],u),lerp(q[0][1],q[1][1],u));g.lineTo(lerp(q[3][0],q[2][0],u),lerp(q[3][1],q[2][1],u))}g.moveTo((q[0][0]+q[3][0])/2,(q[0][1]+q[3][1])/2);g.lineTo((q[1][0]+q[2][0])/2,(q[1][1]+q[2][1])/2);g.stroke();line(g,d,7,K)}
  // the turbine: a barrel cut in half
  const X=-104,Y=-52,H=196,R=54,a=t*(2.1+i%3*.35)+i*1.3;g.fillStyle=K;g.fillRect(X-5,Y-H-34,10,H+40);const low=circ(X,Y,R,15);g.fillStyle='#8a5a32';g.fill(low);line(g,low,6.5,K);
  [0,1].map(j=>({c:Math.cos(a+j*Math.PI),s:Math.sin(a+j*Math.PI)})).sort((p,q)=>p.s-q.s).forEach(({c,s})=>{const x1=X+c*R*.96,b=s*13,d=new Path2D();d.moveTo(X,Y-3);d.quadraticCurveTo((X+x1)/2,Y+b*1.6,x1,Y+b*.4);d.lineTo(x1,Y-H+b*.4);d.quadraticCurveTo((X+x1)/2,Y-H+b*1.6,X,Y-H-3);d.closePath();g.fillStyle=s*c>0?P:Rd;g.fill(d);line(g,d,6.5,K)});
  const up=circ(X,Y-H-3,R,15);g.fillStyle='#8a5a32';g.fill(up);line(g,up,6.5,K)};
 // in the middle: the electrolyzer
 const cell=(g,t)=>{const d=circ(0,-30,190,60),s=poly([[-190,-30],[190,-30],[172,22],[-172,22]]);g.fillStyle='#6b2018';g.fill(s);line(g,s,8,K);g.fillStyle='#8a5a32';g.fill(d);line(g,d,8,K);const b=new Path2D();b.roundRect(-82,-214,164,190,30);g.fillStyle=Rd;g.fill(b);clip(g,b,()=>{g.fillStyle='#8e2a1e';g.fillRect(28,-220,70,210)});line(g,b,8,K);g.fillStyle=P;lines(g,'H',-16,-118,92,F);lines(g,'2',34,-96,48,F);for(let i=0;i<4;i++){const u=(t*.3+i/4)%1,c=circ(Math.sin(u*7+i)*22+i*7-10,-232-u*150,9+u*13);g.globalAlpha=1-u;g.fillStyle=P;g.fill(c);line(g,c,4,K);g.globalAlpha=1}};
 // a breaking wave, with foam like fingers
 const curl=(g,x,y,s,f,t,c)=>at(g,x+Math.sin(t*.9+x)*16,y+Math.sin(t*1.3+x)*13,Math.sin(t*.9+x)*.02,1,()=>{g.scale(f*s,s);const O=[[-2.4,1.5],[-1.6,.75],[-.95,.05],[-.3,-.52],[.35,-.72],[.92,-.52],[1.16,-.08]],I=[[.98,-.2],[.66,-.34],[.28,-.18],[.06,.22],[.12,.75],[.4,1.5]],d=curve([...O,...I]);g.fillStyle=c;g.fill(d);clip(g,d,()=>{for(let k=1;k<6;k++)line(g,curve(O.map(([a,b],i)=>[a+k*.13*(1-i*.05),b+k*.16]),false),.042,k%2?'#8fbdb6':'#2f6d86')});line(g,d,.07,K);
  const r=rnd(Math.round(x)),E=spline(O.slice(2),26),claw=[];for(let i=7;i<=26;i++){const[a,b]=E[i],u=i/26,l=(.13+r()*.15)*(.7+.5*u),A=lerp(1.75,2.5,u)+(r()-.5)*.35,e=[a+Math.cos(A)*l,b+Math.sin(A)*l],n=[-Math.sin(A)*.042,Math.cos(A)*.042],m=[a+Math.cos(A-.35)*l*.6,b+Math.sin(A-.35)*l*.6],d=new Path2D();d.moveTo(a-n[0],b-n[1]);d.quadraticCurveTo(m[0]-n[0]*.8,m[1]-n[1]*.8,...e);d.quadraticCurveTo(m[0]+n[0]*.8,m[1]+n[1]*.8,a+n[0],b+n[1]);d.closePath();claw.push(d)}
  claw.forEach(d=>line(g,d,.05,K));E.forEach(([a,b],i)=>{if(i<5)return;line(g,circ(a+(r()-.4)*.06,b-(r()-.35)*.07,.055+i*.0036+r()*.028),.05,K)});g.fillStyle=P;claw.forEach(d=>g.fill(d));E.forEach(([a,b],i)=>{if(i<5)return;g.fill(circ(a,b,.072+i*.0026))});
  g.fillStyle=P;for(let i=0;i<15;i++){const u=(t*.35+r())%1;g.fill(circ(.9+r()*.9*u+.1,-.72-r()*.45+u*u*.9,.014+r()*.024))}});

 // sixteen islands. [x, row, size]
 const N=13,PW=[[.055,1],[.20,1],[.335,1],[.47,1],[.60,1],[.93,1],[.125,3],[.285,3],[.70,3],[.865,3],[.045,5],[.395,5],[.80,5],[.61,7],[.965,7],[.225,8]],CW=[.505,4],PT=[[.08,1],[.26,1],[.44,1],[.62,1],[.94,1],[.17,2.6],[.36,2.6],[.86,2.6],[.05,4],[.30,4],[.93,4],[.71,4.9],[.14,6],[.84,6.4],[.46,7],[.22,8.6]],CT=[.54,3];
 const size=j=>lerp(.13,.98,Math.pow(clamp((j-.6)/8),1.25));
 const sea=(g,t)=>{const[W,H]=B,w=wide(),hz=H*(w?.44:.42),L=(w?PW:PT).map(([x,j],i)=>({x,j,i})),c=w?CW:CT;L.push({x:c[0],j:c[1],i:-1});g.fillStyle='#1a4a66';g.fillRect(-80,hz,W+160,H);
  for(let j=0;j<N;j++){for(const q of L.filter(q=>q.j>=j-1&&q.j<j)){const u=q.j/(N-1),y=hz+rowAt(u).y*(H-hz)*1.02+rowAt(u).R*.1,k=size(q.j)*(w?1:.86)*(q.i<0?1.12:1),b=Math.sin(t*1.1+q.j*.9)*rowAt(u).R*.09;at(g,q.x*W,y+b,Math.sin(t*.9+q.i*2)*.022,k,()=>q.i<0?cell(g,t):isle(g,t,q.i))}scales(g,j,N,t,hz,W,H)}
  curl(g,W*(w?.045:.06),H*(w?.90:.93),w?200:180,1,t,'#0f3558');curl(g,W*(w?.93:.93),H*(w?.985:.99),w?235:190,-1,t+2,'#0c2a4a')};
 const sky=(g,q)=>{const[W,H]=B,w=wide(),hz=H*(w?.44:.42);fade(g,-90,-90,W+180,hz+100,[[0,'#081028'],[.38,'#122a50'],[.68,'#2c4a66'],[.86,'#7c5a58'],[1,'#b8674a']]);grain(g,W,hz,w?26:22,'rgb(232 220 192/.10)',q);
  const s=circ(W*(w?.755:.66),hz-H*.06,H*(w?.225:.17));g.fillStyle=Rd;g.fill(s);clip(g,s,()=>{fade(g,0,hz-H*.35,W,H*.35,[[0,'#7d2220'],[.5,'#c23f2c'],[1,'#d8683c']]);grain(g,W,hz,34,'rgb(20 8 20/.16)',9)});
  // the coast, with a small lighthouse
  const c=curve([[-90,hz+30],[-90,hz-26],[W*.05,hz-40],[W*.12,hz-24],[W*.2,hz-30],[W*.29,hz-8],[W*.33,hz+30]]);g.fillStyle='#0d1c3c';g.fill(c);g.fillStyle='#0d1c3c';g.fill(poly([[W*.115,hz-20],[W*.12,hz-86],[W*.133,hz-86],[W*.138,hz-20]]));g.fillStyle='#f0c060';g.fillRect(W*.121,hz-100,W*.011,15);g.fillStyle='#0d1c3c';g.fillRect(W*.117,hz-106,W*.019,7)};
 WORLDS.hydro={box:(w,h)=>B=w>h*1.25?[1700,960]:[1000,1100],edge:'clean',line:P,cut:[[0,0],[1,0],[1,1],[0,1]],get sx(){return wide()?975:800},sy:250,sp:{c:P,l:K,eye:'#ff5a3c',th:P,lw:4},
  layers:[[.12,(g,p)=>{sky(g,3);if(!p)sea(g,0)}],[.3,g=>{const[W,H]=B,w=wide();cloud(g,W*(w?.60:.74),H*(w?.20:.17),w?430:360,3,H*.026,'#20406a','#9fb7b4');cloud(g,W*(w?.90:.30),H*(w?.315:.30),w?380:300,2,H*.026,'#3a4c6e','#c9b79a');cloud(g,W*(w?.27:.2),H*(w?.13:.10),w?460:300,2,H*.024,'#182f58','#7f9aa8')}]],
  live(g,t){sea(g,t);grain(g,B[0],B[1],w9(),'rgb(8 12 30/.13)',5)},
  top(g){const[W]=B,s=wide()?104:112,x=W-s-46,y=44;g.save();g.translate(x,y);g.rotate(.03);const d=new Path2D();d.roundRect(0,0,s,s,15);g.fillStyle=K;g.save();g.translate(6,8);g.fill(d);g.restore();g.fillStyle=Rd;g.fill(d);g.lineWidth=4;g.strokeStyle=P;const e=new Path2D();e.roundRect(9,9,s-18,s-18,9);g.stroke(e);g.fillStyle=P;lines(g,'H',s*.40,s*.50,s*.56,F);lines(g,'2',s*.73,s*.64,s*.31,F);g.restore();caption(g,'Off the coast, on paper',44,wide()?56:66,wide()?36:42,P,K)}};
 const w9=()=>wide()?44:52;

 // from above: any wind turns it the same way
 WORLDS.hydro2={box:[1000,560],edge:'clean',line:P,cut:[[0,0],[1,0],[1,1],[0,1]],layers:[[.1,g=>{fade(g,-80,-80,1160,720,[[0,'#0c1838'],[.6,'#1d4a66'],[1,'#3f7480']]);grain(g,1000,560,24,'rgb(232 220 192/.10)',8)}]],
  live(g,t){const c=t%8.8/2.2|0,q=ease(clamp((t%2.2)/.5)),A=[-.12,1.25,2.75,4.3],a=lerp(A[c]-(c?A[c]-A[c-1]:1.98),A[c],q),X=590,Y=300,R=196;
   at(g,X,Y,a,1,()=>{const r=rnd(5);for(let i=0;i<17;i++){const y=(i-8)*62+(r()-.5)*30,s=520+r()*260,x=((t*s+r()*1900)%1900)-950,l=210+r()*170;brush(g,[[x-l,y],[x-l*.4,y-10],[x,y+4]],15+r()*11,i%3?'#8fbdb6':P,.7,.1);if(i%3===0){g.strokeStyle=P;g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(x,y-13,17,1.5,-2.2,true);g.stroke()}}});
   const d=circ(X,Y,R*1.08);g.save();g.translate(11,14);g.fillStyle=K;g.fill(d);g.restore();g.fillStyle=Oc;g.fill(d);clip(g,d,()=>{g.strokeStyle='#7a5226';g.lineWidth=5;g.beginPath();for(let k=1;k<6;k++){g.moveTo(X+k*36,Y);g.arc(X,Y,k*36,0,TAU)}g.stroke()});inkline(g,d,12,K);
   at(g,X,Y,t*3.1,1,()=>{for(const s of[1,-1])at(g,0,0,s>0?0:Math.PI,1,()=>{for(const[w,k]of[[58,K],[34,s>0?P:Rd]]){g.strokeStyle=k;g.lineWidth=w;g.lineCap='round';g.beginPath();g.arc(R*.40,0,R*.52,Math.PI,TAU);g.stroke()}});const h=circ(0,0,24);g.fillStyle=K;g.fill(h);g.fillStyle=P;g.fill(circ(0,0,10))})},
  top(g){caption(g,'Wind from any side',36,40,38,P,K)}};

 // under water: two parts hydrogen, one part oxygen
 WORLDS.hydro3={box:[1000,560],edge:'clean',line:P,cut:[[0,0],[1,0],[1,1],[0,1]],layers:[[.1,g=>{fade(g,-80,-80,1160,720,[[0,'#3a7284'],[.3,'#1b4d6c'],[1,'#0a1838']]);grain(g,1000,560,26,'rgb(232 220 192/.09)',4);const r=rnd(7);for(let i=0;i<9;i++)brush(g,[[r()*1000,540+r()*30],[r()*1000,500+r()*50],[r()*1000,540+r()*30]],14,'#0d2348',.2,.2)}]],
  live(g,t){for(const[x,c,s]of[[330,Rd,1],[690,Oc,0]]){const p=new Path2D();p.roundRect(x-50,150,100,430,10);g.save();g.translate(12,10);g.fillStyle=K;g.fill(p);g.restore();g.fillStyle=c;g.fill(p);clip(g,p,()=>{g.fillStyle=s?'#8e2a1e':'#7a5226';g.fillRect(x+14,140,50,460);g.strokeStyle=K;g.lineWidth=4;g.beginPath();for(let y=196;y<580;y+=40){g.moveTo(x-50,y);g.lineTo(x+50,y)}g.stroke()});inkline(g,p,11,K);for(const[w,k]of[[24,K],[11,P]])line(g,curve([[x,150],[x+(s?-20:20),70],[x+(s?-130:130),-40]],false),w,k)}
   const bub=(x,y,r)=>{const d=circ(x,y,r);g.fillStyle='#cfe3dc';g.fill(d);clip(g,d,()=>{g.fillStyle='#7fb0ae';g.fill(circ(x+r*.35,y+r*.45,r*.95));g.fillStyle='#eaf3ea';g.fill(circ(x-r*.18,y-r*.2,r*.74))});line(g,d,6,K);g.fillStyle='#fff';g.fill(circ(x-r*.38,y-r*.4,r*.17))};
   for(let i=0;i<8;i++){const u=(t*.17+i/8)%1,s=i%2?1:-1;bub(330+s*(74+16*Math.sin(u*8+i)+u*32),540-u*560,(13+u*25)*Math.min(1,u*8))}for(let i=0;i<4;i++){const u=(t*.17+i/4)%1,s=i%2?1:-1;bub(690+s*(74+14*Math.sin(u*8+i)+u*20),540-u*560,(13+u*25)*Math.min(1,u*8))}
   for(const[x,a]of[[330,'H'],[690,'O']]){const d=new Path2D();d.roundRect(x-41,330,82,82,13);g.fillStyle=K;g.fill(d);line(g,d,5,P);g.fillStyle=P;lines(g,a,x-9,372,46,F);lines(g,'2',x+20,384,25,F)}
   const w=new Path2D();for(let x=-60+Math.sin(t*.6)*20;x<1100;x+=80){w.moveTo(x+40,-6);w.arc(x,-6,40,0,Math.PI)}},
  top(g){caption(g,'Water splits two to one',36,488,36,P,K)}};

 PAGES_HYDRO=(g,w,h,r)=>{fade(g,0,0,w,h,[[0,'#070d20'],[.5,'#0a1730'],[1,'#0b2038']]);grain(g,w,h,Math.ceil(h/30),'rgb(150 175 190/.10)',2);const k=Math.max(.55,w/1300);
  for(let j=0;j<7;j++){const R=(34+j*9)*k,y=h-(7-j)*R*.62+R*.5,a=new Path2D(),b=new Path2D();for(let x=-R+(j%2)*R;x<w+R*2;x+=R*2){a.moveTo(x+R,y);a.arc(x,y,R,0,TAU);for(const q of[.72,.44,.18]){b.moveTo(x-R*q,y);b.arc(x,y,R*q,Math.PI,TAU)}}g.fillStyle='#0c1c38';g.fill(a);line(g,a,2.6,'#060a1a');line(g,b,2,'#1f4660')}
  cloud(g,w*.86,h*.09,w*.36,3,20*k,'#0f2344','#24476a');cloud(g,w*.08,h*.56,w*.4,2,20*k,'#0d1f3c','#1f3f60')};
}
