// Drawing tools. Everything on the page is flat 2D canvas: ink, dots, paint, pixels, paper.
const TAU=Math.PI*2,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
const rnd=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let PX=1; // drawing units per screen pixel, so dots keep one size on every screen

// halftone: f(x,y) says how dark, 0 to 1
function tone(g,x,y,w,h,f,c,a=.5,p=6){const s=p*PX,ca=Math.cos(a),sa=Math.sin(a),R=Math.hypot(w,h)/2,cx=x+w/2,cy=y+h/2,n=Math.ceil(R/s);g.fillStyle=c;g.beginPath();
 for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const X=cx+(i*ca-j*sa)*s,Y=cy+(i*sa+j*ca)*s;if(X<x-s||X>x+w+s||Y<y-s||Y>y+h+s)continue;const v=f(X,Y);if(v<=.015)continue;const r=s*.76*Math.sqrt(Math.min(1,v));g.moveTo(X+r,Y);g.arc(X,Y,r,0,TAU)}g.fill()}
const poly=p=>{const d=new Path2D();p.forEach((q,i)=>i?d.lineTo(q[0],q[1]):d.moveTo(q[0],q[1]));d.closePath();return d};
function curve(p,closed=true){const d=new Path2D(),n=p.length,P=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)];d.moveTo(...p[0]);for(let i=0;i<(closed?n:n-1);i++){const a=P(i-1),b=P(i),c=P(i+1),e=P(i+2);d.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6,c[0],c[1])}if(closed)d.closePath();return d}
function spline(p,n=24){const o=[],m=p.length-1;for(let k=0;k<=n;k++){const u=k/n*m,i=Math.min(m-1,u|0),t=u-i,a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],e=p[Math.min(m,i+2)];o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-e[q])*t*t+(3*b[q]-a[q]-3*c[q]+e[q])*t*t*t)))}return o}
// a brush line: thick in the middle, thin at the ends
function brush(g,p,w,c,a=.35,b=.5,n=20){const s=spline(p,n),L=[],R=[];s.forEach((q,i)=>{const u=s[Math.max(0,i-1)],v=s[Math.min(n,i+1)],A=Math.atan2(v[1]-u[1],v[0]-u[0])+Math.PI/2,t=i/n,k=w/2*Math.pow(clamp(t/a)*clamp((1-t)/b),.75)*(.9+.2*Math.sin(i*2.1+w));L.push([q[0]+Math.cos(A)*k,q[1]+Math.sin(A)*k]);R.push([q[0]-Math.cos(A)*k,q[1]-Math.sin(A)*k])});g.fillStyle=c;g.fill(poly(L.concat(R.reverse())))}
const line=(g,d,w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.lineJoin='round';g.lineCap='round';g.stroke(d)};
const inkline=(g,d,w,c)=>{line(g,d,w,c);g.save();g.translate(w*.32,w*.38);line(g,d,w*.8,c);g.restore()}; // heavier on the shadow side
const clip=(g,d,f)=>{g.save();g.clip(d);f();g.restore()};
const at=(g,x,y,r,k,f)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);f();g.restore()};
const circ=(x,y,r,q=r)=>{const d=new Path2D();d.ellipse(x,y,r,q,0,0,TAU);return d};
const rect=(x,y,w,h)=>{const d=new Path2D();d.rect(x,y,w,h);return d};
function rough(p,amp,step,r){const o=[];p.forEach((a,i)=>{const b=p[(i+1)%p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/step));for(let k=0;k<n;k++){const t=k/n;o.push([lerp(a[0],b[0],t)+(r()-.5)*amp,lerp(a[1],b[1],t)+(r()-.5)*amp])}});return o}
// wet paint: many thin sheets of one ragged shape
function paint(g,pts,c,o={}){const{n=26,a=.055,v=.5,r=Math.random}=o,gs=()=>(r()+r()+r()-1.5)*1.15;const def=(p,k)=>{const q=[];for(let i=0;i<p.length;i++){const A=p[i],B=p[(i+1)%p.length],l=Math.hypot(B[0]-A[0],B[1]-A[1]);q.push(A,[(A[0]+B[0])/2+gs()*l*k,(A[1]+B[1])/2+gs()*l*k])}return q};
 let b=def(def(pts,v*.55),v*.5);g.fillStyle=c;g.globalAlpha=a;for(let i=0;i<n;i++){let q=def(b,v*.6);q=def(q,v*.45);g.fill(poly(q))}g.globalAlpha=1}
const ring=(x,y,r,q=r,n=12)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*r,y+Math.sin(i/n*TAU)*q]);

function lines(g,t,x,y,s,f,al='center',lh=1.08){g.font=f.replace('$',s);g.textAlign=al;g.textBaseline='middle';const L=t.split('\n');L.forEach((q,i)=>g.fillText(q,x,y+(i-(L.length-1)/2)*s*lh));return Math.max(...L.map(q=>g.measureText(q).width))}
const HAND='400 $px "Patrick Hand SC","Comic Neue",sans-serif';
function bubble(g,t,x,y,s,tail,o={}){const{f='#ece7f2',k='#07060b',e}=o;g.font=HAND.replace('$',s);const L=t.split('\n'),w=Math.max(...L.map(q=>g.measureText(q).width))/2+s*.95,h=L.length*s*.54+s*.62,P=[];
 for(let i=0;i<28;i++){const a=i/28*TAU,c=Math.cos(a),q=Math.sin(a);P.push([x+Math.sign(c)*Math.pow(Math.abs(c),.72)*w,y+Math.sign(q)*Math.pow(Math.abs(q),.72)*h])}
 const d=curve(P),dx=tail[0]-x,dy=tail[1]-y,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,bx=x+dx/l*Math.min(w,h)*.55,by=y+dy/l*Math.min(w,h)*.55,T=poly([[bx+nx*s*.55,by+ny*s*.55],tail,[bx-nx*s*.55,by-ny*s*.55]]);
 if(e){g.save();g.translate(s*.16,s*.18);g.fillStyle=e;g.fill(d);g.restore()}line(g,T,s*.22,k);line(g,d,s*.22,k);g.fillStyle=f;g.fill(T);g.fill(d);g.fillStyle=k;lines(g,t,x,y+s*.03,s,HAND)}
function caption(g,t,x,y,s,f,k='#07060b',a=-.02){g.save();g.translate(x,y);g.rotate(a);g.font=HAND.replace('$',s);const w=g.measureText(t).width+s*1.1,h=s*1.5;g.fillStyle=k;g.fillRect(s*.16,s*.18,w,h);g.fillStyle=f;g.fillRect(0,0,w,h);g.lineWidth=s*.11;g.strokeStyle=k;g.strokeRect(0,0,w,h);g.fillStyle=k;lines(g,t,s*.55,h/2+s*.04,s,HAND,'left');g.restore()}
function sfx(g,t,x,y,s,a,f,k='#07060b',e,font='400 $px "Reggae One",Impact'){g.save();g.translate(x,y);g.rotate(a);g.transform(1,0,-.18,1,0,0);g.font=font.replace('$',s);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(e){g.fillStyle=g.strokeStyle=e;g.lineWidth=s*.12;g.strokeText(t,s*.07,s*.08);g.fillText(t,s*.07,s*.08)}g.strokeStyle=k;g.lineWidth=s*.17;g.strokeText(t,0,0);g.fillStyle=f;g.fillText(t,0,0);g.restore()}

/* the small spider that falls through every universe. Head down, on a thread. */
function spider(g,x,y,k,t,o){const{c='#ece7f2',l='#07060b',lw=4,eye='#ff3b57',th=c,tw=3,j=0,wave=0,cute=0}=o,r=rnd(Math.floor(t*12)*7+3),q=()=>(r()-.5)*j;
 if(th){g.strokeStyle=th;g.lineWidth=tw;g.beginPath();g.moveTo(x+Math.sin(t*.8)*4,-200);g.quadraticCurveTo(x-Math.sin(t*1.3)*7,y*.5,x,y-26*k);g.stroke()}
 g.save();g.translate(x,y);g.rotate(Math.sin(t*1.7)*.12);g.scale(k,k);
 for(const pass of[0,1])for(const s of[-1,1])for(let i=0;i<4;i++){const a=[-1.05,-.42,.22,.85][i]+Math.sin(t*6+i*1.7+s)*.07,up=wave&&s>0&&i===3?-1.5+Math.sin(t*9)*.4:0,K=[s*(28+q()),Math.sin(a)*30-4+q()],F=[s*(up?44:38+i%2*5+q()),up?-34+Math.sin(t*9)*9:Math.sin(a)*52+(a<0?-12:14)+q()];
  g.beginPath();g.moveTo(s*6,2+i*3-4);g.lineTo(...K);g.lineTo(...F);g.lineJoin='round';g.lineCap='round';g.lineWidth=pass?4.5:4.5+lw*2;g.strokeStyle=pass?c:l;g.stroke()}
 const ab=circ(0,-13,15,18),hd=circ(0,13,11.5,10.5);for(const d of[ab,hd]){g.lineWidth=lw*2;g.strokeStyle=l;g.stroke(d)}g.fillStyle=c;g.fill(ab);g.fill(hd);
 g.fillStyle=l;g.beginPath();g.moveTo(-6,-22);g.lineTo(6,-22);g.lineTo(-5,-5);g.lineTo(5,-5);g.closePath();g.fill();
 for(const s of[-1,1]){if(cute){const b=t%3.6>3.42?.12:1;g.fillStyle=l;g.fill(circ(s*5.2,13.5,5.6,5.8*b));if(b===1){g.fillStyle=eye;g.fill(circ(s*5.2,13.5,4,4.2));g.fillStyle=l;g.fill(circ(s*4.6,14,2.2,2.6));g.fillStyle='#fff';g.fill(circ(s*5.2+1.5,15.6,1.2))}}else{g.fillStyle=l;g.fill(circ(s*5,14,4.6));g.fillStyle=eye;g.fill(circ(s*5,14.6,3))}}g.restore()}

/* flat night city, used on the roof and at the end */
function tower(g,x,y,w,h,o,r){const f=w*.68,{F,S,L,rim,win,d=.25,lw=5,c=[24,34]}=o;g.fillStyle=F;g.fillRect(x,y-h,f,h+400);g.fillStyle=S;g.fillRect(x+f,y-h,w-f,h+400);
 for(const[X,W,k]of[[x+10,f-18,1],[x+f+8,w-f-14,0]]){const n=Math.max(1,Math.floor(W/(c[0]*(k?1:.8)))),cw=W/n;for(let j=0;j<(h+60)/c[1]-1;j++)for(let i=0;i<n;i++){const q=r(),lit=q<d*(k?1:.7);g.fillStyle=lit?win[Math.floor(r()*win.length)]:k?S:L;const X0=X+i*cw+cw*.2,Y0=y-h+c[1]*(.75+j);g.fillRect(X0,Y0,cw*.6,c[1]*.55);if(lit&&r()<.3){g.fillStyle=L;g.fillRect(X0,Y0,cw*.6,c[1]*.55*r()*.7)}}}
 g.fillStyle=L;g.fillRect(x-6,y-h-4,w+12,14);g.fillStyle=rim;g.fillRect(x-6,y-h-8,f+8,5);
 const X=x+w*.3,Y=y-h-8,q=r();
 if(q<.38&&w>90){const s=Math.min(1.5,w/120);at(g,X,Y,0,s,()=>{g.strokeStyle=L;g.lineWidth=5;g.beginPath();for(const a of[-18,0,18]){g.moveTo(a,0);g.lineTo(a*.9,-26)}g.moveTo(-18,-4);g.lineTo(18,-22);g.stroke();g.fillStyle=S;g.fillRect(-24,-72,48,48);g.fillStyle=F;g.fillRect(-24,-72,26,48);g.strokeRect(-24,-72,48,48);g.fillStyle=L;g.beginPath();g.moveTo(-31,-70);g.lineTo(0,-98);g.lineTo(31,-70);g.fill();g.fillStyle=rim;g.beginPath();g.moveTo(-31,-71);g.lineTo(0,-99);g.lineTo(-3,-90);g.lineTo(-22,-71);g.fill()})}
 else if(q<.7){g.fillStyle=L;g.fillRect(X,Y-20-r()*70,5,100);g.fillRect(X-13,Y-30,31,4);g.fillRect(X-9,Y-44,23,4)}
 else{g.fillStyle=L;g.fillRect(X-w*.12,Y-22,w*.42,24);g.fillStyle=rim;g.fillRect(X-w*.12,Y-24,w*.3,4)}
 line(g,rect(x,y-h,w,h+400),lw,L);g.fillStyle=rim;g.fillRect(x-1,y-h,4,h*.8)}
function row(g,W,y,o,r){for(let x=-40+r()*30;x<W+40;){const w=lerp(o.w[0],o.w[1],r());tower(g,x,y,w,lerp(o.h[0],o.h[1],r())*(o.shape?o.shape(x/W):1),o,r);x+=w*(.86+r()*.2)}}
function moon(g,x,y,R,c='#a99fc4',d='#5a4a86'){const m=circ(x,y,R),r=rnd(5);g.fillStyle=c;g.fill(m);const cr=Array.from({length:11},()=>{const a=r()*TAU,q=Math.sqrt(r())*R*.85;return[x+Math.cos(a)*q,y+Math.sin(a)*q,R*(.08+r()*.2)]});clip(g,m,()=>tone(g,x-R,y-R,R*2,R*2,(X,Y)=>{let v=clamp((X-x+(Y-y)*.5)/R*.75-.05);for(const[a,b,q]of cr){const e=Math.hypot(X-a,Y-b)/q;if(e<1)v=Math.max(v,.5)}return v},d,.4))}
