/* The sky. One WebGL2 particle system: seven planes type a word in smoke, then the same
   smoke is blown into a drawing for every project, and ends as fireworks.
   Each drawing is a list of parts: [weight, () => [x, y, z, tone]]. y points up. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const small = () => innerWidth < 900;
const N = small() ? 9000 : 16000;

/* seeded random, so every visitor sees the same smoke */
let sd = 7; const R = () => { sd = (sd + 0x6D2B79F5) | 0; let t = Math.imul(sd ^ sd >>> 15, 1 | sd); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const G = (s = 1) => { let u = 0; while (!u) u = R(); return s * Math.sqrt(-2 * Math.log(u)) * Math.cos(6.28318 * R()); };
const TAU = Math.PI * 2, U = (a, b) => a + (b - a) * R();

function build(parts) {
  const tot = parts.reduce((s, p) => s + p[0], 0), out = new Float32Array(N * 4); let k = 0, acc = 0;
  parts.forEach(([w, f]) => { acc += w; const end = Math.round(N * acc / tot); for (; k < end; k++) out.set(f(), k * 4); });
  /* shuffle, so smoke crosses over instead of moving in blocks */
  for (let i = N - 1; i > 0; i--) { const j = (R() * (i + 1)) | 0; for (let c = 0; c < 4; c++) { const t = out[i * 4 + c]; out[i * 4 + c] = out[j * 4 + c]; out[j * 4 + c] = t; } }
  return out;
}
const seg = (a, b, s = .012, tone = 0) => () => { const t = R(); return [a[0] + (b[0] - a[0]) * t + G(s), a[1] + (b[1] - a[1]) * t + G(s), (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * t + G(s), tone]; };
const blob = (x, y, z, s, tone = 0) => () => [x + G(s), y + G(s), z + G(s), tone];
const ball = (x, y, z, r, tone = 0) => () => { const u = U(-1, 1), a = R() * TAU, q = Math.sqrt(1 - u * u), k = r * Math.pow(R(), .18); return [x + k * q * Math.cos(a), y + k * u, z + k * q * Math.sin(a), tone]; };

/* 5x7 font, the kind small OLED screens use. One byte per column, low bit on top. */
const F = {' ':'0000000000','!':'00005F0000',"'":'0005030000','+':'08083E0808',',':'0050300000','-':'0808080808','.':'0060600000','/':'2010080402','0':'3E5149453E','1':'00427F4000','2':'4261514946','3':'2141454B31','4':'1814127F10','5':'2745454539','6':'3C4A494930','7':'0171090503','8':'3649494936','9':'064949291E',':':'0036360000','<':'0814224100','>':'0041221408','?':'0201510906','&':'3649552250','#':'147F147F14','=':'1414141414',
A:'7E1111117E',B:'7F49494936',C:'3E41414122',D:'7F4141221C',E:'7F49494941',F:'7F09090901',G:'3E4149497A',H:'7F0808087F',I:'00417F4100',J:'2040413F01',K:'7F08142241',L:'7F40404040',M:'7F020C027F',N:'7F0408107F',O:'3E4141413E',P:'7F09090906',Q:'3E4151215E',R:'7F09192946',S:'4649494931',T:'01017F0101',U:'3F4040403F',V:'1F2040201F',W:'3F4038403F',X:'6314081463',Y:'0708700807',Z:'6151494543'};
let word = { cols: 29 };
function typed(text) {
  const t = text.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), dots = [], cols = t.length * 6 - 1, s = 2 / cols;
  [...t].forEach((ch, i) => { const h = F[ch] || F['?']; for (let c = 0; c < 5; c++) { const b = parseInt(h.substr(c * 2, 2), 16); for (let r = 0; r < 7; r++) if (b >> r & 1) dots.push([(i * 6 + c + .5) * s - 1, (3 - r) * s]); } });
  word = { cols, s, text: t };
  FIG.word.ext = [1.02, s * 3.9]; FIG.word.puff = s * .95;
  return build(dots.map(d => [1, () => [d[0] + G(s * .2), d[1] + G(s * .2), G(s * .3), 0]]));
}

/* AprilTag 36h11, id 38: 0 is a black cell */
const TAG = ['00000000','00011100','01110010','01100100','01101100','00000100','01100010','00000000'];
const ERS = {"s":[99.9,74.9,68.1,71.8,78.1,87.6,90.0,66.6,55.7,64.5,66.9,44.7,39.6,43.3,46.9,55.8,63.5,63.9,39.2,34.5,36.9,21.6,16.1,19.5,30.5,32.9,18.7,14.6,18.1,21.7,32.6,36.3,32.8,12.4,16.5,24.2,22.7,14.1,17.6,21.2,24.6,31.9,41.0,42.4,17.3,18.0,20.4,12.9,16.5,20.1,31.0,33.3,20.4,14.4,18.2,21.7,34.2,36.5,30.0,12.9,19.4,24.4,18.2,14.7,18.4,22.1,25.7,37.9,41.7,34.9,12.3,18.8,20.3,14.4,18.1,21.5,32.0,34.2,12.3,15.4,18.9,22.7,34.8,37.2,22.6,14.2,22.8,25.2,12.1,15.8,19.3,22.9,26.6,39.9,42.2,29.2,14.8,19.3,16.4,15.0,18.6,26.1,32.5,29.0,13.2,16.6,20.2,26.9,35.6,37.5,13.4,15.2,23.6,26.1,13.3,16.9,20.2,23.6,27.3,40.5,42.9,24.8,17.3,19.6,12.0,15.5,18.9,25.3,32.5,30.1,13.2,16.7,20.1,26.2,35.5,38.0,12.7,15.2,23.4,25.8,13.0,16.4,20.0,23.6,27.3,40.4,42.7,26.7,15.1,19.5,13.2,15.4,19.0,27.2,32.4,30.8,12.8,16.2,19.9,25.8,35.4,37.7,16.8,14.9,23.4,25.7,12.9,16.4,20.0,23.6,27.1,40.1,42.5,25.2,16.9,19.6,12.0,15.5,18.9,27.0,32.6,28.5,12.9,16.6,20.2,27.2,35.6,37.9,15.7,14.8,23.2,25.5,12.4,15.9,19.7,23.4,26.8,39.8,42.3,30.1,14.8,19.4,16.0,14.9,18.4,25.0,32.4,29.9,12.9,16.5,20.0,24.9,35.3,37.6,17.8,14.5,23.0,25.3,12.4,15.8,19.5,23.1,26.7,40.1,42.4,29.9,12.7,19.0,17.8,14.7,18.2,21.7,32.0,34.4,12.3,15.9,19.6,23.3,35.1,37.4,21.0,14.1,22.7,25.2,12.1,15.8,19.4,22.9,26.5,39.8,42.2,30.8,12.8,19.1,18.5,14.4,18.1,21.5,31.7,34.3],"e":[0.098,0.198,0.297,0.396,0.497,0.597,0.697,0.798,0.899,1.0],"lo":[18.9,23.8,23.7,23.6,23.3,21.1,23.5,21.1,22.1,22.4],"hi":[37.0,42.3,51.6,32.4,40.1,44.4,53.1,55.1,63.5,70.2]};

const FIG = {
  word: { ext: [1.02, .27], puff: .06, a: .2 },

  /* two flames: a teardrop in gravity, a dome without it */
  ignis: { ext: [1.35, 1], puff: .1, a: .075, spin: .25, make: () => {
    const flame = (r0, tone) => () => { const h = Math.pow(R(), .8), y = -.52 + h * 1.35, w = r0 * Math.pow(h + .02, .45) * Math.pow(1 - h, .85) * 2, a = R() * TAU, k = Math.sqrt(R()); return [-.74 + w * k * Math.cos(a), y, w * k * Math.sin(a), tone]; };
    const dome = (r, tone, s) => () => { const u = U(-.62, 1), a = R() * TAU, q = Math.sqrt(1 - u * u), k = r + G(s); return [.7 + k * q * Math.cos(a), -.22 + k * u, k * q * Math.sin(a), tone]; };
    const rod = x => () => { const a = R() * TAU; return [x + .055 * Math.cos(a), U(-.98, -.5), .055 * Math.sin(a), 0]; };
    return build([[2.2, flame(.31, 1)], [1, flame(.15, 0)], [3.4, dome(.5, 2, .018)], [.8, dome(.33, 2, .05)], [.5, blob(.7, -.36, 0, .07, 1)], [.7, rod(-.74)], [.7, rod(.7)]]); } },

  /* a home network with one device cut off */
  wall: { ext: [1.12, 1.05], puff: .085, a: .11, spin: .5, make: () => {
    const p = [[.4, ball(0, 0, 0, .2)], [1.6, ball(0, 0, 0, .2)]], n = 9;
    for (let i = 0; i < n; i++) { const a = i / n * TAU + .3, r = i % 2 ? .92 : .78, z = .25 * Math.sin(i * 2.4), x = r * Math.cos(a), y = r * Math.sin(a), bad = i === 1;
      p.push([.62, ball(x, y, z, bad ? .125 : .085, bad ? 1 : 0)]);
      p.push([bad ? .3 : .75, seg([x * .27, y * .27, z * .27], bad ? [x * .48, y * .48, z * .48] : [x * .88, y * .88, z * .88], .008)]);
      if (bad) for (let k = 0; k < 2; k++) p.push([1.1, () => { const b = a + U(-.42, .42), q = .56 + k * .07; return [q * Math.cos(b) + G(.007), q * Math.sin(b) + G(.007), z * .6, 1]; }]); }
    return build(p); } },

  /* the demo run of ersinfer: sawtooth is the true charge, columns are the estimated range at each lap end */
  ers: { ext: [1.12, .72], puff: .036, a: .5, tidy: 1, make: () => {
    const X = t => t * 2.1 - 1.05, Y = v => v / 100 * 1.3 - .65, p = [], s = ERS.s;
    for (let i = 1; i < s.length; i++) { const a = [X((i - 1) / (s.length - 1)), Y(s[i - 1])], b = [X(i / (s.length - 1)), Y(s[i])]; p.push([.02 + Math.hypot(b[0] - a[0], b[1] - a[1]), seg(a, b, .005)]); }
    ERS.e.forEach((e, i) => p.push([.55 * (ERS.hi[i] - ERS.lo[i]) / 25 + .3, () => [X(e) + G(.016), Y(U(ERS.lo[i], ERS.hi[i])), U(-.05, .05), 1]]));
    p.push([.9, seg([-1.05, -.67], [1.05, -.67], .003, 2)]);
    return build(p); } },

  /* a ghost */
  ghost: { ext: [.86, 1.06], puff: .1, a: .1, spin: .45, make: () => {
    const eye = (x, y, z) => z > 0 && Math.hypot((Math.abs(x) - .22) / .1, (y - .33) / .15) < 1;
    const body = tone => () => { for (;;) { const a = R() * TAU, h = U(-.95, .95); let r = h > .3 ? Math.sqrt(Math.max(0, 1 - ((h - .3) / .65) ** 2)) * .66 : .66 + .1 * (.3 - h) / 1.25;
      const hem = -.78 + .13 * Math.cos(a * 5); if (h < hem) continue; const x = r * Math.cos(a), z = r * Math.sin(a); if (eye(x, h, z)) continue; return [x + G(.012), h + G(.012), z * .7 + G(.012), tone]; } };
    return build([[8, body(0)], [.5, blob(-.22, .33, .5, .035, 1)], [.5, blob(.22, .33, .5, .035, 1)]]); } },

  /* one electrolyzer, sixteen platforms with a turbine and a panel each, one sea */
  isles: { ext: [1.5, 1.05], puff: .042, a: .34, pitch: .6, spin: .3, make: () => {
    const hex = (cx, cz, r, y, h, tone) => () => { const k = (R() * 6) | 0, a = k / 6 * TAU, b = (k + 1) / 6 * TAU, t = R(), top = R() < .5, q = top ? Math.sqrt(R()) : 1;
      return [cx + r * q * (Math.cos(a) * (1 - t) + Math.cos(b) * t), y + (top ? h : U(0, h)), cz + r * q * (Math.sin(a) * (1 - t) + Math.sin(b) * t), tone]; };
    const p = [[2.1, hex(0, 0, .2, 0, .13, 1)], [.55, ball(0, .3, 0, .1, 1)], [.3, seg([0, .13, 0], [0, .24, 0], .008, 1)]];
    for (let i = 0; i < 16; i++) { const out = i > 5, n = out ? 10 : 6, a = (out ? i - 6 : i) / n * TAU + (out ? .1 : .4), q = out ? 1.08 : .6, x = q * Math.cos(a), z = q * Math.sin(a);
      p.push([.62, hex(x, z, .115, 0, .05, 2)]);
      p.push([.62, () => { const t = U(0, 1), s = R() < .5 ? 1 : -1, w = R() * Math.PI, c = t * 2.2 + a; return [x - .035 + s * (.03 * Math.cos(c) + .03 * Math.cos(c + w)), .06 + t * .27, z + s * (.03 * Math.sin(c) + .03 * Math.sin(c + w)), 2]; }]);
      p.push([.17, seg([x * (out ? .66 : .36), .02, z * (out ? .66 : .36)], [x * .88, .02, z * .88], .004, 1)]); }
    p.push([5.2, () => { const x = U(-1.45, 1.45), k = Math.round(U(-8, 8)) / 8, z = k * 1.3 + G(.008); return [x, -.1 + .045 * Math.sin(x * 5 + k * 4) + G(.005), z, 0]; }]);
    return build(p); } },

  /* three maps of one universe. The same clump sits in all three */
  chronon: { ext: [1.5, 1.42], puff: .055, a: .26, pitch: .62, spin: .5, make: () => {
    const p = []; [-.72, 0, .72].forEach((y, k) => { const c = Array.from({ length: 26 }, () => [U(-.85, .85), U(-.85, .85), U(.03, .1)]);
      p.push([3, () => { for (;;) { const q = c[(R() * 26) | 0], x = q[0] + G(q[2]), z = q[1] + G(q[2]); if (Math.abs(x) < .92 && Math.abs(z) < .92) return [x, y, z, 0]; } }]);
      const e = .95, C = [[-e, -e], [e, -e], [e, e], [-e, e]]; C.forEach((a, i) => { const b = C[(i + 1) % 4]; p.push([.42, seg([a[0], y, a[1]], [b[0], y, b[1]], .004)]); });
      p.push([.85, () => { const a = R() * TAU, r = .15 + G(.012); return [.3 + r * Math.cos(a), y, .22 + r * Math.sin(a), 1]; }], [.5, () => [.3 + G(.045), y, .22 + G(.045), 1]]); });
    p.push([.5, seg([.3, -.72, .22], [.3, .72, .22], .004, 1)]);
    return build(p); } },

  /* an AprilTag the robot camera can lock on to */
  tag: { ext: [1.12, 1.12], puff: .075, a: .24, spin: .55, make: () => {
    const p = [], n = 10, s = 2 / n;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) { const edge = !r || !c || r === 9 || c === 9; if (edge || TAG[r - 1][c - 1] === '1') p.push([1, () => [(c + R()) * s - 1, 1 - (r + R()) * s, G(.012), 0]]); }
    return build(p); } },

  /* a delivery route, seen on the dispatcher's map */
  route: { ext: [1.36, .98], puff: .05, a: .3, pitch: .75, spin: .3, make: () => {
    const P = t => [t * 2 - 1, 0, .55 * Math.sin(t * 7.2) * (1 - .35 * t) + .12 * Math.sin(t * 19)], p = [];
    p.push([4.5, () => { const q = P(Math.pow(R(), .9)); return [q[0] + G(.012), 0, q[2] + G(.012), 0]; }]);
    for (let k = -4; k <= 4; k++) p.push([.42, seg([-1.1, -.02, k / 4], [1.1, -.02, k / 4], .002, 2)], [.42, seg([k / 4 * 1.1, -.02, -1], [k / 4 * 1.1, -.02, 1], .002, 2)]);
    [[0, .34, 0], [.42, .22, 0], [1, .5, 1]].forEach(([t, h, tone]) => { const q = P(t); p.push([.35, seg([q[0], 0, q[2]], [q[0], h, q[2]], .006, tone)], [.95, ball(q[0], h + .08, q[2], .09, tone)]); });
    const v = P(.68); p.push([.9, ball(v[0], .06, v[2], .07, 1)], [.7, () => { const a = R() * TAU, r = .19 + G(.006); return [v[0] + r * Math.cos(a), .02, v[2] + r * Math.sin(a), 1]; }]);
    return build(p); } },

  /* a hobby servo: case, mounting ears, shaft and horn */
  servo: { ext: [1.25, 1.15], puff: .05, a: .3, pitch: .35, spin: .5, make: () => { const p = [], box = (x0, x1, y0, y1, z, w, tone = 0) => { const C = k => [[x0, y0, k], [x1, y0, k], [x1, y1, k], [x0, y1, k]]; const f = C(-z), k = C(z); f.forEach((a, i) => { p.push([w, seg(a, f[(i + 1) % 4], .006, tone)], [w, seg(k[i], k[(i + 1) % 4], .006, tone)], [w * .5, seg(a, k[i], .006, tone)]); }); }; box(-.72, .72, -.95, .25, .34, .5); box(-1.02, -.72, -.05, .07, .34, .18); box(.72, 1.02, -.05, .07, .34, .18); p.push([.9, () => { const a = R() * TAU; return [.3 + .2 * Math.cos(a), U(.25, .48), .2 * Math.sin(a), 0]; }]); box(.18, 1.12, .5, .66, .11, .55, 1); p.push([.6, ball(.3, .58, 0, .1, 1)]); return build(p); } },

  /* one planet, one orbit, 51.6 degrees */
  orbit: { ext: [1.1, 1.02], puff: .05, a: .24, spin: .35, make: () => {
    const inc = 51.6 * Math.PI / 180, O = (a, r) => { const x = r * Math.cos(a), y = r * Math.sin(a); return [x, y * Math.sin(inc), y * Math.cos(inc)]; }, p = [];
    for (let k = -4; k <= 4; k++) { const la = k / 5 * Math.PI / 2; p.push([.9 * Math.cos(la), () => { const a = R() * TAU; return [.62 * Math.cos(la) * Math.cos(a), .62 * Math.sin(la), .62 * Math.cos(la) * Math.sin(a), 0]; }]); }
    for (let k = 0; k < 7; k++) p.push([.62, () => { const a = R() * TAU, b = k / 7 * Math.PI; return [.62 * Math.cos(a) * Math.cos(b), .62 * Math.sin(a), .62 * Math.cos(a) * Math.sin(b), 0]; }]);
    p.push([2.4, () => [...O(R() * TAU, .98).map(v => v + G(.005)), 1]], [.9, ball(...O(.9, .98), .055, 1)]);
    return build(p); } },

  /* open sky, so the photos have it to themselves */
  clear: { ext: [1, 1], puff: .1, a: 0, make: () => build([[1, () => [U(-1.6, 1.6), U(-1.6, 1.6), G(.4), 0]]]) },

  /* fireworks: direction in xyz, burst number in tone */
  fire: { ext: [1.1, 1], puff: .016, a: .9, fire: 1, make: () => build(Array.from({ length: 6 }, (_, b) => { const rays = Array.from({ length: 74 }, () => { const u = U(-1, 1), a = R() * TAU, q = Math.sqrt(1 - u * u), k = b % 2 ? U(.6, 1) : U(.88, 1); return [k * q * Math.cos(a), k * u, k * q * Math.sin(a)]; });
    return [1, () => { const d = rays[(R() * 74) | 0]; return [d[0] + G(.006), d[1] + G(.006), d[2], b]; }]; })) },
};

const VS = `#version 300 es
precision highp float;
in vec4 a, b, s;
uniform vec2 uRes; uniform vec4 uRa, uRb; uniform vec4 uSa, uSb; /* s: puff px, alpha, pitch, yaw */
uniform float uMix, uT, uFly, uK, uDpr; uniform vec2 uFire, uTidy; uniform vec4 uPtr; uniform vec3 uCa[3], uCb[3];
out vec4 vC;
vec3 turn(vec3 p, float pitch, float yaw){ float c=cos(yaw), n=sin(yaw); p.xz=mat2(c,-n,n,c)*p.xz; c=cos(pitch); n=sin(pitch); p.yz=mat2(c,n,-n,c)*p.yz; return p; }
vec3 swirl(vec3 p){ return vec3(sin(p.y*2.1+p.z*1.3)+.5*sin(p.y*4.7-p.x*1.9), cos(p.x*1.7-p.z*2.3)+.5*cos(p.x*4.1+p.y*2.9), sin(p.x*2.7+p.y*1.1)); }
/* returns screen px in xy, depth scale in z, visibility in w */
vec4 place(vec4 f, vec4 r, vec4 sz, float fire){
  if(fire>.5){
    float g=f.w, t=fract(uT*.16+g*.169), n=floor(uT*.16+g*.169);
    vec2 c=vec2(sin(g*2.4+n*1.7)*.62, .12+.42*fract(g*.618+n*.37));
    float lag=s.y*s.y, u=t*(1.-.42*lag), grow=1.-exp(-5.*u), R=.42+.22*fract(g*.77+n*.3);
    vec3 p=vec3(c,0.)+f.xyz*grow*R; p.y-=.4*u*u;
    float lift=1.; return vec4(r.xy+vec2(p.x,-p.y)*r.z, 1., smoothstep(.0,.07,t)*pow(1.-t,1.5)*(1.-.8*lag)*lift);
  }
  vec3 p=turn(f.xyz, sz.z, sz.w); float k=1./(1.-p.z*.22);
  return vec4(r.xy+vec2(p.x,-p.y)*r.z*k, k, 1.);
}
void main(){
  vec4 A=place(a,uRa,uSa,uFire.x), B=place(b,uRb,uSb,uFire.y);
  float d=s.x*.42, m=smoothstep(d,d+.58,uMix), way=4.*m*(1.-m);
  vec2 p=mix(A.xy,B.xy,m);
  vec3 q=vec3(p/260., s.z)+vec3(uT*.07,-uT*.05,uT*.03);
  vec3 w=swirl(q)+.5*swirl(q*2.3+7.);
  float unit=mix(uRa.z,uRb.z,m), still=1.-mix(uFire.x,uFire.y,m);
  float wisp=smoothstep(.8,1.,s.z)*(1.-mix(uTidy.x,uTidy.y,m)); vec2 loose=(vec2(s.x,s.y)-.5)*wisp*unit*.16+w.xy*wisp*unit*.05;
  p+=loose*still*(1.-way)*(uFly<90.&&uMix<.02?.35:1.);
  p+=w.xy*(way*unit*.3 + still*mix(uSa.x,uSb.x,m)*.1);
  vec2 e=p-uPtr.xy; float near=exp(-dot(e,e)/(2.*uK*uK));
  p+=near*(normalize(e+.001)*uK*.55*uPtr.w + vec2(s.y-.5,s.z-.5)*uK*.9*uPtr.w);
  float px=mix(uSa.x*A.z,uSb.x*B.z,m)*(1.+1.5*way)*mix(.65,1.35,s.y);
  float al=mix(uSa.y*A.w,uSb.y*B.w,m)*mix(1.,.34,way)*mix(1.,.45,wisp*still)/(1.+near*uPtr.w);
  if(uFly<90. && uMix<.02){ float age=uFly-a.x; al*=step(0.,age)*mix(2.2,1.,smoothstep(0.,.35,age)); px*=mix(.4,1.,smoothstep(0.,.45,age)); }
  int ta=int(uFire.x>.5?mod(a.w,3.):a.w), tb=int(uFire.y>.5?mod(b.w,3.):b.w);
  vC=vec4(mix(uCa[ta],uCb[tb],m), al);
  gl_Position=vec4(p/uRes*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  gl_PointSize=clamp(px*uDpr,1.5,220.);
}`;
const FS = `#version 300 es
precision mediump float; in vec4 vC; uniform float uAdd; out vec4 o;
void main(){ vec2 c=gl_PointCoord-.5; float r=dot(c,c)*4.; if(r>1.) discard;
 float al=(1.-r)*(1.-r)*vC.a; vec3 col=vC.rgb*mix(.86,1.,smoothstep(.75,.2,gl_PointCoord.y)); al=min(al,1.); o=vec4(col*al, al*(1.-uAdd)); }`;

const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16) / 255);
const canvas = $('#sky'), gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
if (!gl) { document.documentElement.classList.add('no-sky'); return; }

let prog, loc = {}, buf = {}, sbuf;
function init() {
  const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x)); return x; };
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog); gl.useProgram(prog);
  ['uRes', 'uRa', 'uRb', 'uSa', 'uSb', 'uMix', 'uT', 'uFly', 'uK', 'uDpr', 'uFire', 'uTidy', 'uPtr', 'uCa', 'uCb', 'uAdd'].forEach(n => loc[n] = gl.getUniformLocation(prog, n));
  ['a', 'b', 's'].forEach(n => { loc[n] = gl.getAttribLocation(prog, n); gl.enableVertexAttribArray(loc[n]); });
  const s = new Float32Array(N * 4).map(() => R()); sbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sbuf); gl.bufferData(gl.ARRAY_BUFFER, s, gl.STATIC_DRAW); gl.vertexAttribPointer(loc.s, 4, gl.FLOAT, false, 0, 0);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); buf = {};
}
function upload(k, data) { buf[k] = buf[k] || gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf[k]); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); }
const need = k => { if (!buf[k]) upload(k, k === 'word' ? typed(word.text || 'CHRIS') : FIG[k].make()); return buf[k]; };

/* where each drawing sits on the page */
const els = $$('[data-fig]'); let spots = [], W = 0, H = 0, dpr = 1;
const tint = els.map(e => (e.dataset.smoke || '#ffffff').split(' ').map(hex)).map(c => [c[0], c[1] || c[0], c[2] || c[0]].flat());
function measure() {
  dpr = Math.min(devicePixelRatio || 1, small() ? 1.5 : 1.75); W = document.documentElement.clientWidth; H = canvas.clientHeight || innerHeight;
  const cw = Math.round(W * dpr), ch = Math.round(H * dpr); if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
  spots = els.map(e => { const r = e.getBoundingClientRect(), f = FIG[e.dataset.fig]; return { k: e.dataset.fig, x: r.left + r.width / 2, y: r.top + scrollY + r.height / 2, w: r.width, h: r.height, add: e.dataset.add ? 1 : 0, f }; });
}

/* the seven planes */
const planes = $('#planes'); let flying = false; const FLY = 5.2; let flyFrom = 0;
function takeoff() { flyFrom = performance.now(); flying = true; }
const land = () => { if (flying) { flying = false; planes.style.opacity = 0; } };
function flyBy(now, sp) {
  if (!flying) return 99; const flyT = Math.max(0, now - flyFrom) / 1000 / FLY, x = -1.25 + flyT * 2.9;
  const s = Math.min(sp.w / 2 / sp.f.ext[0], sp.h / 2 / sp.f.ext[1]), pitch = word.s * s, sz = Math.max(13, Math.min(pitch * 1.15, 54));
  planes.style.opacity = 1;
  [...planes.children].forEach((p, i) => { const lag = Math.abs(i - 3) * .028; p.style.width = sz + 'px'; p.style.transform = `translate(${sp.w / 2 + (x - lag + .02) * s}px,${sp.h / 2 + (i - 3) * pitch}px) translate(-15%,-50%)`; });
  if (flyT > 1.25) { land(); return 99; } return x - .06;
}

const ptr = { x: -999, y: -999, k: 0 };
addEventListener('pointermove', e => { const v = Math.hypot(e.clientX - ptr.x, e.clientY - ptr.y); ptr.x = e.clientX; ptr.y = e.clientY; ptr.k = Math.min(1, ptr.k + Math.min(v, 60) / 160); }, { passive: true });

let t0 = performance.now(), raf = 0, clock = 0;
const bind = (n, k) => { const b = need(k); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(loc[n], 4, gl.FLOAT, false, 0, 0); };
function frame(now) {
  raf = 0; const dt = Math.min(.05, (now - t0) / 1000); t0 = now; if (!REDUCE) clock += dt; ptr.k *= Math.exp(-dt * 1.6);
  const y0 = scrollY, lead = small() ? .5 : .5, yc = y0 + H * lead; let i = 0; while (i < spots.length - 2 && spots[i + 1].y < yc) i++;
  const A = spots[i], B = spots[i + 1], t = (yc - A.y) / (B.y - A.y), [lo, hi] = small() ? [.55, .9] : [.3, .72];
  let m = Math.max(0, Math.min(1, (t - lo) / (hi - lo))); if (REDUCE) m = m > .5 ? 1 : 0;
  const fly = i === 0 ? flyBy(now, A) : (land(), 99);
  gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  if (!(A.f.a === 0 && m === 0) && !(B.f.a === 0 && m === 1)) {
    const R4 = s => [s.x, s.y - y0, Math.min(s.w / 2 / s.f.ext[0], s.h / 2 / s.f.ext[1]), 0];
    const S4 = (s, r) => [Math.max(s.f.puff * r[2], s.f.fire ? 3.4 : 2.2), s.f.a, s.f.pitch || 0, (s.f.spin || 0) * Math.sin(clock * .32 + s.y)];
    const ra = R4(A), rb = R4(B); bind('a', A.k); bind('b', B.k);
    gl.uniform2f(loc.uRes, W, H); gl.uniform4fv(loc.uRa, ra); gl.uniform4fv(loc.uRb, rb); gl.uniform4fv(loc.uSa, S4(A, ra)); gl.uniform4fv(loc.uSb, S4(B, rb));
    gl.uniform1f(loc.uMix, m); gl.uniform1f(loc.uT, REDUCE ? 2.2 : clock); gl.uniform1f(loc.uFly, fly); gl.uniform1f(loc.uK, small() ? 60 : 95); gl.uniform1f(loc.uDpr, dpr);
    gl.uniform2f(loc.uTidy, A.f.tidy || 0, B.f.tidy || 0); gl.uniform2f(loc.uFire, A.f.fire ? 1 : 0, B.f.fire ? 1 : 0); gl.uniform4f(loc.uPtr, ptr.x, ptr.y, 0, ptr.k);
    gl.uniform3fv(loc.uCa, tint[i]); gl.uniform3fv(loc.uCb, tint[i + 1]); gl.uniform1f(loc.uAdd, A.add * (1 - m) + B.add * m);
    gl.drawArrays(gl.POINTS, 0, N);
  }
  if (!document.hidden && !REDUCE) raf = requestAnimationFrame(frame);
}
const wake = () => { if (!raf && !document.hidden) { t0 = performance.now(); raf = requestAnimationFrame(frame); } };

function write(text) { upload('word', typed(text)); measure(); if (!REDUCE) takeoff(); wake(); }
init(); write('CHRIS');
addEventListener('scroll', wake, { passive: true }); document.addEventListener('visibilitychange', wake);
new ResizeObserver(() => { measure(); wake(); }).observe(document.body); addEventListener('resize', () => { measure(); wake(); });
canvas.addEventListener('webglcontextlost', e => e.preventDefault()); canvas.addEventListener('webglcontextrestored', () => { init(); measure(); wake(); });
/* build the other drawings while nothing else is happening */
const idle = window.requestIdleCallback || (f => setTimeout(f, 60)); const todo = els.map(e => e.dataset.fig).filter(k => k !== 'word');
(function next() { const k = todo.shift(); if (k) idle(() => { need(k); next(); }); })();

const form = $('#write'), field = $('#write-text'), said = $('#write-said');
form.hidden = false;
$$('a[href="#top"]').forEach(a => a.addEventListener('click', () => write(word.text)));
form.addEventListener('submit', e => { e.preventDefault(); const v = field.value.trim().slice(0, 12); if (!v) { field.focus(); return; } write(v); said.textContent = 'The planes are writing ' + v + '.'; field.blur(); scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' }); });
})();
