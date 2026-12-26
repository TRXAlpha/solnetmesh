/* One ball runs through the whole page. It starts as the dot on the "i" and ends as the dot on the "?".
   WebGL2, no libraries. The wall is the page: 1 unit is 1 CSS pixel, and z points at you.
   Everything the ball does is a function of k, the page height it has reached. Scroll moves k. */
(() => {
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const root = document.documentElement, cv = $('#run'), STILL = /[?&]still/.test(location.search);
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches, WIDE = matchMedia('(min-width: 900px)');
const gl = cv.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: STILL });
if (!gl) { root.classList.add('flat'); return; }

const PI = Math.PI, lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const ease = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const rnd = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const rgb = h => [1, 3, 5].map(i => Math.pow(parseInt(h.substr(i, 2), 16) / 255, 2.2));
const WHITE = rgb('#fbf6ee'), INK = rgb('#17121f'), YELLOW = rgb('#ffbf12'), CORAL = rgb('#ff5a3c');

/* ---------- shapes: triangles as x y z nx ny nz ---------- */
const GLYPH = {'C': [649, '416 -161 29 -4 43 -13 32 -16 5 -2 74 147 -14 10 -29 15 -38 16 -30 8 -32 7 -35 4 -38 1 -36 -2 -35 -4 -34 -8 -32 -12 -32 -14 -29 -16 -28 -19 -26 -22 -23 -24 -21 -26 -18 -28 -15 -30 -13 -32 -9 -33 -5 -35 -1 -36 1 -36 5 -35 9 -33 13 -32 15 -31 18 -28 21 -26 23 -24 26 -22 27 -19 30 -17 31 -14 33 -12 34 -8 35 -4 36 -2 38 1 35 4 32 7 30 8 38 16 29 15 14 10 -74 147 -30 -14 -32 -12 -28 -6 -28 -3 -34 0 -32 5 -19 6 -25 11 -22 14 -19 17 -14 19 -12 21 -10 30 -5 30 0 31 5 31 7 23 10 21 14 20 17 18 21 15 24 12 19 6 30 6 23 2'], 'h': [568, '367 -421 21 3 32 9 21 9 19 11 17 14 16 17 13 19 10 22 7 25 4 28 0 16 0 248 -177 0 0 -220 -1 -18 -3 -15 -5 -14 -7 -11 -9 -9 -11 -6 -12 -4 -19 -1 -19 4 -18 9 -16 13 -12 17 -5 15 -3 22 0 218 -177 0 0 -688 177 0 0 333 6 -12 15 -16 20 -14 32 -15 30 -8 23 -2'], 'r': [414, '198 0 -178 0 0 -410 178 0 0 60 -3 0 20 -28 19 -16 24 -15 15 -6 25 -6 36 -1 27 3 45 17 11 6 -68 144 -13 -12 -16 -10 -21 -6 -26 -1 -20 3 -17 7 -13 10 -10 12 -9 18 -6 24 0 9'], 'i': [274, '42 0 0 -410 176 0 0 410'], 's': [440, '275 -421 63 11 57 19 7 3 -56 104 -41 -20 -27 -7 -37 -1 -23 6 -7 5 -3 7 1 8 5 7 14 8 64 16 38 13 23 11 19 15 12 12 9 14 7 16 4 19 2 20 -2 22 -4 20 -6 17 -8 16 -11 13 -13 12 -13 11 -24 12 -34 12 -55 10 -44 2 -46 -2 -40 -7 -46 -14 -42 -23 54 -114 36 21 22 9 22 6 30 1 28 -3 14 -6 6 -6 2 -10 -4 -9 -20 -12 -62 -16 -33 -12 -26 -17 -19 -17 -15 -21 -8 -19 -4 -21 -1 -16 2 -21 5 -19 9 -16 12 -15 15 -13 17 -12 19 -9 32 -11 35 -7 36 -3'], 'o': [522, '237 12 -32 -4 -31 -7 -28 -10 -27 -14 -24 -16 -21 -19 -18 -22 -15 -24 -12 -26 -7 -28 -4 -30 0 -32 4 -30 7 -28 12 -26 15 -25 18 -22 21 -19 24 -17 27 -14 28 -10 31 -8 32 -3 34 0 33 3 30 8 28 10 27 14 23 17 21 19 17 22 15 25 11 26 8 28 4 30 0 32 -4 30 -8 28 -11 26 -15 24 -17 22 -21 19 -23 16 -27 14 -28 10 -30 7 -33 4|269 -134 17 -5 14 -10 11 -13 7 -18 3 -25 -3 -25 -7 -17 -11 -14 -14 -10 -17 -6 -20 -1 -18 4 -16 8 -13 12 -9 15 -5 19 -1 26 4 19 9 16 11 13 15 9 18 4'], 'd': [572, '197 12 -28 -4 -26 -8 -24 -11 -22 -15 -19 -17 -17 -20 -15 -22 -11 -25 -9 -26 -6 -27 -3 -28 0 -28 3 -28 6 -27 9 -26 11 -25 15 -22 17 -20 19 -17 22 -15 24 -12 26 -7 28 -4 33 0 25 4 30 9 25 12 24 19 11 14 3 7 0 -331 177 0 0 688 -175 0 0 -62 -14 19 -24 22 -30 17 -27 10 -28 5|285 -127 20 -7 17 -11 14 -15 8 -19 4 -21 -1 -21 -6 -20 -12 -17 -15 -13 -13 -8 -16 -4 -22 -2 -21 4 -18 10 -15 13 -12 17 -6 20 -1 21 4 21 8 19 14 15 17 11 19 7 11 1'], '?': [491, '149 -228 0 -82 2 -24 4 -14 6 -13 13 -18 16 -14 51 -33 19 -18 9 -14 5 -15 0 -14 -3 -15 -4 -8 -7 -6 -12 -6 -16 -4 -24 0 -14 4 -16 9 -16 17 -18 36 -144 -56 13 -33 26 -37 27 -27 29 -21 34 -17 29 -10 33 -8 37 -3 29 0 29 3 29 5 26 7 25 10 23 12 20 14 17 16 15 18 11 20 7 22 4 23 0 24 -2 20 -6 19 -8 17 -15 24 -18 20 -52 39 -33 22 -13 13 -8 15 -5 18 -3 27 0 36'], 'y': [535, '259 -152 101 -258 172 0 -284 618 -176 0 95 -208 -172 -410 175 0'], 'e': [506, '185 -170 4 16 9 13 13 11 22 10 27 5 54 -3 49 -13 23 -13 66 110 -34 20 -33 12 -37 8 -46 5 -42 1 -33 -2 -32 -4 -30 -8 -29 -10 -26 -14 -23 -17 -20 -20 -17 -23 -8 -13 -6 -13 -6 -15 -4 -15 -4 -15 -4 -34 0 -33 3 -29 7 -27 10 -26 14 -24 16 -21 20 -19 22 -17 26 -14 28 -10 31 -8 33 -3 35 0 33 3 30 6 27 9 26 12 22 15 20 19 17 21 13 25 11 27 7 31 3 35 -1 49|306 -250 -4 -22 -9 -16 -13 -12 -14 -5 -21 -2 -20 4 -16 9 -12 14 -7 18 -2 12'], '1': [336, '109 -438 -101 50 0 -164 196 -108 79 0 0 660 -174 0'], '2': [579, '262 -523 -26 9 -40 35 -37 60 -1 3 -148 -69 28 -62 37 -47 38 -31 50 -26 48 -14 57 -7 52 1 48 8 41 13 33 18 28 22 27 34 23 45 14 62 -2 48 -10 40 -28 57 -45 57 -57 53 -57 42 -35 22 229 0 0 150 -490 0 0 -137 65 -44 62 -47 59 -47 55 -51 52 -60 19 -32 9 -30 -3 -33 -8 -19 -14 -13 -26 -10 -17 -2'], '3': [546, '29 -518 23 -50 33 -39 37 -28 47 -22 45 -11 52 -4 45 3 41 10 39 16 33 22 27 27 14 21 11 23 8 25 3 57 -10 42 -24 40 -31 25 -9 3 29 11 29 23 24 33 14 33 6 39 -2 42 -6 29 -11 28 -14 26 -28 34 -35 28 -41 22 -46 15 -51 7 -55 -2 -50 -9 -30 -10 -39 -21 -33 -24 -26 -28 -31 -49 -11 -28 160 -79 21 51 29 33 22 12 31 4 32 -7 24 -17 15 -26 3 -38 -8 -24 -23 -23 -39 -11 -23 -1 0 -122 43 -4 26 -19 13 -27 0 -26 -9 -23 -13 -14 -17 -9 -40 -4 -40 14 -42 58 -3 9']};
const glyph = ch => GLYPH[ch][1].split('|').map(c => { let x = 0, y = 0; const n = c.split(' ').map(Number), p = []; for (let i = 0; i < n.length; i += 2) p.push([x += n[i], y += n[i + 1]]); return p; });
const area = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0);
const turn = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const same = (a, b) => a[0] === b[0] && a[1] === b[1];

/* cut a polygon into triangles. Extra loops are holes. */
function cut(loops) {
  let P = loops[0].slice();
  loops.slice(1).forEach(h => {
    const j = h.reduce((m, p, i) => p[0] > h[m][0] ? i : m, 0), q = h[j]; let at = 0, d = 1e9;
    P.forEach((p, i) => { const e = Math.hypot(p[0] - q[0], 2 * (p[1] - q[1])); if (p[0] > q[0] && e < d) { d = e; at = i; } });
    P = [...P.slice(0, at + 1), ...h.slice(j), ...h.slice(0, j + 1), ...P.slice(at)];
  });
  const T = []; let guard = 4000;
  while (P.length > 2 && guard--) {
    const n = P.length; let done = false;
    for (let i = 0; i < n && !done; i++) {
      const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], t = turn(a, b, c);
      if (Math.abs(t) < 1e-9) { P.splice(i, 1); done = true; break; }
      if (t < 0 || P.some(p => !same(p, a) && !same(p, b) && !same(p, c) && turn(a, b, p) >= 0 && turn(b, c, p) >= 0 && turn(c, a, p) >= 0)) continue;
      T.push(a, b, c); P.splice(i, 1); done = true;
    }
    if (!done) P.splice(0, 1);
  }
  return T;
}
const cap = (o, loops, z) => cut((Array.isArray(loops[0][0]) ? loops : [loops]).map((l, i) => area(l) > 0 === !i ? l : l.slice().reverse())).forEach(p => o.push(p[0], p[1], z, 0, 0, 1));

/* push a polygon out of the wall from z0 to z1, with a small chamfer that catches the sun */
function prism(o, loops, z0, z1, bev = .07) {
  loops = (Array.isArray(loops[0][0]) ? loops : [loops]).map((l, i) => area(l) > 0 === !i ? l : l.slice().reverse());
  const h = z1 - bev, s = Math.SQRT1_2, tops = loops.map(L => {
    const n = L.length, N = L.map((a, i) => { const b = L[(i + 1) % n], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [y / l, -x / l]; });
    const J = L.map((a, i) => { const p = N[(i + n - 1) % n], q = N[i], x = p[0] + q[0], y = p[1] + q[1], l = Math.hypot(x, y) || 1, m = [x / l, y / l], k = bev / Math.max(.45, m[0] * q[0] + m[1] * q[1]); return { m, soft: p[0] * q[0] + p[1] * q[1] > .75, t: [a[0] - m[0] * k, a[1] - m[1] * k] }; });
    L.forEach((a, i) => {
      const j = (i + 1) % n, b = L[j], u = J[i].soft ? J[i].m : N[i], v = J[j].soft ? J[j].m : N[i], c = J[i].t, d = J[j].t;
      o.push(a[0], a[1], z0, u[0], u[1], 0, b[0], b[1], z0, v[0], v[1], 0, b[0], b[1], h, v[0], v[1], 0, a[0], a[1], z0, u[0], u[1], 0, b[0], b[1], h, v[0], v[1], 0, a[0], a[1], h, u[0], u[1], 0);
      const A = [u[0] * s, u[1] * s, s], B = [v[0] * s, v[1] * s, s];
      o.push(a[0], a[1], h, ...A, b[0], b[1], h, ...B, ...d, z1, ...B, a[0], a[1], h, ...A, ...d, z1, ...B, ...c, z1, ...A);
    });
    return J.map(q => q.t);
  });
  cut(tops).forEach(p => o.push(p[0], p[1], z1, 0, 0, 1));
}
/* turn a profile [radius, height] around an axis: out of the wall, or up the page */
function lathe(o, prof, seg, up) {
  const n = prof.length, N = prof.map((p, i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(n - 1, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; return [y / l, -x / l]; });
  const v = (i, j) => { const q = j / seg * 2 * PI, c = Math.cos(q), s = Math.sin(q), [R, h] = prof[i], [a, b] = N[i]; return up ? [R * c, -h, R * s, a * c, -b, a * s] : [R * c, R * s, h, a * c, a * s, b]; };
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) o.push(...v(i, j), ...v(i + 1, j), ...v(i + 1, j + 1), ...v(i, j), ...v(i + 1, j + 1), ...v(i, j + 1));
}
const oval = (a, b = a, n = 28, x = 0, y = 0) => Array.from({ length: n }, (_, i) => [x + a * Math.cos(i / n * 2 * PI), y + b * Math.sin(i / n * 2 * PI)]);
const box = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const soft = (w, h, q) => [[1, -1, -90], [1, 1, 0], [-1, 1, 90], [-1, -1, 180]].flatMap(([x, y, a]) => Array.from({ length: 7 }, (_, i) => { const g = (a + i * 15) * PI / 180; return [x * (w / 2 - q) + q * Math.cos(g), y * (h / 2 - q) + q * Math.sin(g)]; }));
const sphere = Array.from({ length: 25 }, (_, i) => { const a = (i / 24 - .5) * PI; return [Math.max(0, Math.cos(a)), Math.sin(a)]; });

/* ---------- shaders ---------- */
const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 p; layout(location=1) in vec3 n;
uniform vec4 uT, uQ, uV, uMap; uniform vec3 uS; uniform vec2 uF, uSh, uZ; uniform float uD, uR; uniform int uPass;
out vec3 vP, vN, vO; out float vF;
void main() {
  vec3 q = p * uS, m = n / uS; q.x += uQ.z * p.y * p.y;
  q.xy = vec2(q.x * uQ.x - q.y * uQ.y, q.x * uQ.y + q.y * uQ.x); m.xy = vec2(m.x * uQ.x - m.y * uQ.y, m.x * uQ.y + m.y * uQ.x);
  q = q * uT.w + uT.xyz; m = normalize(m); float f = 0.;
  /* inside the simulator the ball is only paint */
  if (uQ.w > .5) { f = smoothstep(uF.x - .3 * uR, uF.x, q.x) * (1. - smoothstep(uF.y, uF.y + .3 * uR, q.x)); q.z = mix(q.z, uR * .06 + q.z * .004, f); m = normalize(mix(m, vec3(0, 0, 1), f)); }
  vP = q; vN = m; vO = n; vF = f;
  if (uPass == 0) { float w = 1. - q.z / uD; gl_Position = vec4((q.x - uV.x) / uV.z, (uV.y - q.y) / uV.w, 6.333 * w - 5.866, w); }
  else gl_Position = vec4((q.xy + (uPass == 1 ? q.z * uSh : vec2(0)) - uMap.xy) * uMap.zw * 2. - 1., 1. - 2. * (q.z - uZ.x) / uZ.y, 1);
}`;
const FS = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow;
in vec3 vP, vN, vO; in float vF; out vec4 o;
uniform sampler2DShadow uSC; uniform sampler2D uSD, uAO, uTx;
uniform vec4 uMap, uCol, uB[6], uG[2]; uniform vec3 uC[6], uGc[2]; uniform vec2 uSh, uZ; uniform float uR, uFl, uDim; uniform int uKind, uN;
vec2 disc(int i, float n, float a) { float t = float(i) * 2.39996 + a; return sqrt((float(i) + .5) / n) * vec2(cos(t), sin(t)); }
vec3 wall(vec2 p) { vec3 c = uC[0]; for (int i = 1; i < uN; i++) c = mix(c, uC[i], clamp(p.y - mix(uB[i].x, uB[i].y, p.x / uB[i].z) + .5, 0., 1.)); return c; }
/* sun shadow. The edge gets softer with the distance to the thing that makes it. */
float sun(vec3 p, float a) {
  float z = (p.z - uZ.x) / uZ.y, b = 1.4 / uZ.y, s = 0., c = 0., k = uR / 20.; vec2 u = (p.xy + p.z * uSh - uMap.xy) * uMap.zw;
  for (int i = 0; i < 8; i++) { float h = 1. - textureLod(uSD, u + disc(i, 8., a) * 8. * k * uMap.zw, 0.).r; if (h > z + b) { s += h; c++; } }
  if (c < .5) return 1.;
  vec2 w = clamp((s / c - z) * uZ.y * .085, .6, 9. * k) * uMap.zw; s = 0.;
  for (int i = 0; i < 12; i++) s += texture(uSC, vec3(u + disc(i, 12., a) * w, 1. - z - b));
  return s / 12.;
}
/* less sky light reaches the wall next to tall things */
float sky(vec3 p, float a) {
  float s = 0.;
  for (int i = 0; i < 10; i++) { vec2 d = disc(i, 10., a) * 3. * uR; float h = textureLod(uAO, (p.xy + d - uMap.xy) * uMap.zw, 0.).r * uZ.y + uZ.x; s += clamp((h - p.z - 1.) / (length(d) + .5 * uR), 0., 1.3); }
  return 1. - .6 * min(1., s / 8.);
}
void main() {
  float a = 6.2832 * fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))); vec3 N = normalize(vN), W = wall(vP.xy + vec2(0, vP.z > .4 ? 1.6 : 0.)), A = uKind == 0 ? W : uCol.rgb, c;
  if (uKind == 3) {
    float f = N.z; if (f < 0.) discard;
    if (uCol.a < .5) { float rim = smoothstep(1., .45, f) * smoothstep(0., .22, f); o = vec4(pow(uCol.rgb * (.6 + rim) + rim * vec3(.16, .36, .3), vec3(1. / 2.2)), .3 * smoothstep(0., .1, f) + .66 * rim); return; }
    float low = clamp(vO.y * .9 + .45, 0., 1.); o = vec4(pow(uCol.rgb * (.62 + 1.1 * f) + pow(f, 3.) * low * vec3(.4, .95, .34), vec3(1. / 2.2)), smoothstep(0., .4, f)); return;
  }
  float bump = smoothstep(.6, .95, N.z) * (uKind == 2 ? 0. : 1.);
  if (bump > 0.) { vec3 t = texture(uTx, vP.xy / 512.).xyz * 2. - 1.; N.xy += t.xy * .125 * bump; A *= 1. + t.z * .05 * bump; }
  float l = max(0., N.z + dot(N.xy, -uSh) * 1.35), s = l > 0. ? sun(vP + N * 1.6, a) : 0., q = sky(vP, a);
  vec3 dark = vec3(.27, .235, .33) * mix(vec3(1), W / (dot(W, vec3(.3333)) + .02), .25);
  c = A * (l * s * .73 + dark * q * (.78 + .22 * N.z));
  for (int i = 0; i < 2; i++) { vec3 d = uG[i].xyz - vP; float e = dot(d, d) / (uR * uR * 30.); c += (A * .7 + .07) * uGc[i] * uG[i].w * max(0., dot(N, normalize(d)) * .6 + .4) / (1. + e * e * 1.2 + e); }
  if (uKind == 2) {
    float t = abs(dot(vO, vec3(.876, 0., .482))); vec3 K = mix(vec3(.98, .95, .9), uCol.rgb, smoothstep(.115, .15, t)), S = normalize(vec3(-uSh, 1.15));
    float df = max(0., dot(N, S)); vec3 up = mix(W * .55, vec3(.62, .68, .8), clamp(N.z * .6 + .4 - N.y * .25, 0., 1.));
    vec3 r = K * (df * s * 1.05 + up * .42 * mix(.6, 1., q)) + pow(max(0., dot(N, normalize(S + vec3(0, 0, 1)))), 110.) * 1.5 * s + pow(1. - max(0., N.z), 4.) * up * .3;
    c = mix(r, K * (s * .74 + dark), vF) * uDim;
  }
  o = vec4(pow(c * (1. + uFl) + uFl * .12, vec3(1. / 2.2)), uCol.a);
}`;
const FD = `#version 300 es
precision highp float; in vec3 vP; uniform vec2 uZ; out vec4 o; void main() { o = vec4((vP.z - uZ.x) / uZ.y); }`;
function program(fs) {
  const p = gl.createProgram();
  [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => { const q = gl.createShader(t); gl.shaderSource(q, s); gl.compileShader(q); if (!gl.getShaderParameter(q, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q)); gl.attachShader(p, q); });
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
  const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); }
  return [p, u];
}
let P, U, PD, UD, shTex, shFB, aoTex, aoFB, near, cmp;
function init() {
  [PD, UD] = program(FD); [P, U] = program(FS); gl.useProgram(P);
  const tex = (unit, f) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); Object.entries(f).forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, gl[k], v)); return t; };
  /* plaster: a 256 px tile of soft bumps (slope x, slope y, tone) */
  const n = 256, h = new Float32Array(n * n);
  [[8, 1], [16, .7], [32, .5], [64, .42], [128, .3]].forEach(([g, w], o) => { const v = Float32Array.from({ length: g * g }, (_, i) => rnd(i + o * 9973)); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const a = x / n * g, b = y / n * g, i = a | 0, j = b | 0, s = ease(0, 1, a - i), t = ease(0, 1, b - j), I = (i + 1) % g, J = (j + 1) % g; h[y * n + x] += w * lerp(lerp(v[j * g + i], v[j * g + I], s), lerp(v[J * g + i], v[J * g + I], s), t); } });
  const px = new Uint8Array(n * n * 4); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x, c = h[i], e = h[y * n + (x + 1) % n], f = h[(y + 1) % n * n + x]; px.set([128 + (c - e) * 420, 128 + (c - f) * 420, 128 + (c - 1.46) * 90, 255].map(v => clamp(v, 0, 255)), i * 4); }
  tex(3, { TEXTURE_MIN_FILTER: gl.LINEAR_MIPMAP_LINEAR, TEXTURE_MAG_FILTER: gl.LINEAR }); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, px); gl.generateMipmap(gl.TEXTURE_2D);
  const edge = { TEXTURE_WRAP_S: gl.CLAMP_TO_EDGE, TEXTURE_WRAP_T: gl.CLAMP_TO_EDGE };
  shTex = tex(0, { ...edge, TEXTURE_MIN_FILTER: gl.NEAREST, TEXTURE_MAG_FILTER: gl.NEAREST }); aoTex = tex(2, { ...edge, TEXTURE_MIN_FILTER: gl.LINEAR, TEXTURE_MAG_FILTER: gl.LINEAR });
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, shTex);
  cmp = gl.createSampler(); near = gl.createSampler();
  [[cmp, gl.LINEAR], [near, gl.NEAREST]].forEach(([s, f]) => { gl.samplerParameteri(s, gl.TEXTURE_MIN_FILTER, f); gl.samplerParameteri(s, gl.TEXTURE_MAG_FILTER, f); gl.samplerParameteri(s, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.samplerParameteri(s, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); });
  gl.samplerParameteri(cmp, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE); gl.samplerParameteri(cmp, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
  gl.bindSampler(0, cmp); gl.bindSampler(1, near);
  [['uSC', 0], ['uSD', 1], ['uAO', 2], ['uTx', 3]].forEach(([k, v]) => gl.uniform1i(U[k], v));
  shFB = gl.createFramebuffer(); aoFB = gl.createFramebuffer();
}

/* ---------- real motion ----------
   Units: 1 = the ball's radius, time in seconds, y points down.
   simulate() moves round balls through walls, hinged bars and wheels: gravity, bounce, friction, spin.
   It runs once per layout. The page then plays the recording back. */
const G = 55;
/* hinge: { x, y, ang, I, k, c, drive, shapes }. k and c: spring and damper. drive(t): moved by a motor.
   shape: [ax, ay, bx, by, q] is a bar with round ends, or a disc when a = b. Local to the hinge. */
function simulate({ balls, hinges, T = 8, stop, e = .42, mu = .35 }) {
  const dt = 1 / 960, N = Math.ceil(T / dt), rec = [], hits = [];
  const B = balls.map(b => { const [x, y] = b.hold ? b.hold(0) : [b.x, b.y]; return { vx: 0, vy: 0, w: 0, a: 0, at: 0, ...b, x0: x, y0: y }; }), J = hinges.map(h => ({ ang: 0, om: 0, I: 0, k: 0, c: 0, ...h })); let calm = 0, end = T;
  J.forEach(h => { h.home = h.ang; });
  for (let n = 0; n <= N; n++) {
    const t = n * dt; let touch = false;
    J.forEach(h => {
      if (h.drive) { const a = h.drive(t); h.om = (h.drive(t + dt) - a) / dt; h.ang = a; }
      else if (h.I) { h.om += (-h.k * (h.ang - h.home) - h.c * h.om) / h.I * dt; h.ang += h.om * dt; }
      h.C = Math.cos(h.ang); h.S = Math.sin(h.ang);
    });
    if (!n) B.forEach(b => { b.x = b.x0; b.y = b.y0; });
    if (n % 8 === 0) rec.push([...B.flatMap(b => [b.x, b.y, b.a]), ...J.map(h => h.ang)]);
    B.forEach((b, i) => {
      if (t < b.at) { if (b.hold) [b.x, b.y] = b.hold(t); return; }
      b.vy += G * dt; if (b.vy > 30) b.vy = 30; b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt;
      J.forEach(h => h.shapes.forEach(([ax, ay, bx, by, q]) => {
        const Ax = h.x + ax * h.C - ay * h.S, Ay = h.y + ax * h.S + ay * h.C, Bx = h.x + bx * h.C - by * h.S, By = h.y + bx * h.S + by * h.C;
        const ex = Bx - Ax, ey = By - Ay, l = ex * ex + ey * ey, u = l ? clamp(((b.x - Ax) * ex + (b.y - Ay) * ey) / l) : 0, px = Ax + ex * u, py = Ay + ey * u;
        let nx = b.x - px, ny = b.y - py; const d = Math.hypot(nx, ny) || 1e-6, over = 1 + q - d; if (over < 0) return; nx /= d; ny /= d;
        b.x += nx * over; b.y += ny * over; touch = true;
        const cx = b.x - nx - h.x, cy = b.y - ny - h.y, free = !h.drive && h.I ? 1 / h.I : 0, rx = b.vx + b.w * ny + h.om * cy, ry = b.vy - b.w * nx - h.om * cx, vn = rx * nx + ry * ny; if (vn >= 0) return;
        const tx = -ny, ty = nx, vt = rx * tx + ry * ty, rn = cx * ny - cy * nx, rt = cx * ty - cy * tx;
        const jn = -(1 + (vn < -2.5 ? (h.e === undefined ? e : h.e) : 0)) * vn / (1 + rn * rn * free), jt = clamp(-vt / (3.5 + rt * rt * free), -mu * jn, mu * jn);
        if (vn < -5) hits.push([t, i, -vn]);
        b.vx += jn * nx + jt * tx; b.vy += jn * ny + jt * ty; b.w -= 2.5 * jt; h.om -= (rn * jn + rt * jt) * free;
        const drag = Math.exp(-(h.drag || .5) * dt); b.vx *= drag; b.w *= drag;
      }));
      for (let k = 0; k < i; k++) { const o = B[k]; if (t < o.at) continue; const x = b.x - o.x, y = b.y - o.y, d = Math.hypot(x, y); if (d >= 2 || !d) continue; const nx = x / d, ny = y / d, p = (2 - d) / 2; b.x += nx * p; b.y += ny * p; o.x -= nx * p; o.y -= ny * p; const v = (b.vx - o.vx) * nx + (b.vy - o.vy) * ny; if (v < 0) { const q = -(1 + (v < -3 ? .5 : 0)) * v / 2; b.vx += q * nx; b.vy += q * ny; o.vx -= q * nx; o.vy -= q * ny; if (v < -5) hits.push([t, i, -v]); } }
    });
    if (stop) { const b = B[0]; calm = touch && Math.hypot(b.vx, b.vy) < .5 && t > .4 ? calm + dt : 0; if (stop(B, t) || calm > .12) { end = t; break; } }
  }
  const at = t => { const u = clamp(t, 0, end) * 120, i = Math.min(rec.length - 1, u | 0), a = rec[i], b = rec[Math.min(rec.length - 1, i + 1)], f = u - i; return a.map((v, j) => v + (b[j] - v) * f); };
  return { T: end, at, hits, balls: B };
}

/* ---------- the scene ---------- */
let W = 0, H = 0, Hc = 0, D = 0, r = 15, wide = false, dpr = 1, quality = 1, END = 0;
let volley = null, items = [], steps = [], ticks = [], walls = [], edges = [], glows = [], ball, quad, pushTo = 0, ask = null, sim = [0, 0, 0, 0], flash = 0;
const mesh = build => {
  const a = []; build(a); const d = new Float32Array(a), vao = gl.createVertexArray(), b = gl.createBuffer(); let y0 = 1e9, y1 = -1e9, R = 0;
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
  [0, 1].forEach(i => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); });
  for (let i = 0; i < d.length; i += 6) { y0 = Math.min(y0, d[i + 1]); y1 = Math.max(y1, d[i + 1]); R = Math.max(R, Math.hypot(d[i], d[i + 1])); }
  return { vao, b, n: d.length / 6, y0, y1, R };
};
/* k: 0 = painted like the wall, 1 = own colour, 2 = the ball, 3 = flame */
const item = (m, o) => { const it = { m, x: 0, y: 0, z: 0, s: r, a: 0, sx: 1, sy: 1, sz: 1, wob: 0, k: 0, c: WHITE, al: 1, dim: 1, cast: true, on: true, spin: false, ...o }; items.push(it); return it; };
const prog = s => clamp((K - s.k0) / (s.k1 - s.k0));
let K = 0;

/* ---------- one machine per project. A machine is 26 units wide. The ball has radius 1. ---------- */
const MACHINES = {
  /* Ghost keeps the gate shut until it gets a yes */
  ghost(m) {
    const a = m.shelf([.4, 5], [6.4, 6]), b = m.shelf([3.2, 13.6], [22.6, 15.3]), dark = walls[m.i].map(c => c * .12);
    const body = []; for (let i = 0; i <= 30; i++) body.push([5.4 * Math.cos(PI * (1 + i / 30)), 5.4 * Math.sin(PI * (1 + i / 30))]);
    for (let i = 0; i <= 42; i++) body.push([5.4 - 10.8 * i / 42, 10.4 + 1.3 * Math.abs(Math.sin(i / 42 * PI * 3))]);
    m.part(o => prism(o, body, 0, .85, .22), 16.6, 8.2, { k: 1 });
    const eyes = [-1.9, 1.9].map(x => m.part(o => prism(o, oval(.74, 1.12), .8, 1, .05), 16.6 + x, 7.6, { k: 1, c: dark, dx: x })), mouth = m.part(o => prism(o, oval(.62, .62), .8, .95, .04), 16.6, 10.5, { k: 1, c: dark });
    const gy = b(12.2) + 1.02, gate = m.part(o => prism(o, box(-.3, -3.3, .3, .5), .95, 2.3), 12.2, gy), key = m.part(o => prism(o, soft(6.6, 3.5, .9), 0, 1.5, .12), 6.2, 18.9);
    const word = m.part(o => text(o, 'yes', 3.3, 1.5, 1.85, .04), 6.2, 19.55, { k: 1 }), rod = m.part(o => { prism(o, box(-.16, 0, .16, 4.2), .2, .6, .04); prism(o, box(m.flip ? -.16 : -3.2, 3.9, m.flip ? 3.2 : .16, 4.2), .2, .6, .04); }, 12.2, gy + .6);
    m.fall(1, 1.7, a(1.7)); m.roll(1.1, a, 6.7); m.fall(.7, 8.3, b(8.3)); m.roll(.9, b, 10.85, { stop: 1 });
    const wait = m.hold(2.8), open = m.hold(.8); m.roll(1.7, b, 22.9); ask = { from: wait, to: m.exit(), v: 0 };
    m.tick(() => {
      const q = prog(wait), v = Math.max(ease(0, 1, prog(open)), ask.v), press = Math.max(ease(.86, 1, q), ask.v), w = ease(.22, .34, q) * (1 - v), [hx, hy] = m.at(16.6, 8);
      gate.y = rod.y = m.at(0, gy)[1] + v * 3.5 * r; rod.y += .6 * r; key.z = word.z = -1.2 * r * press;
      const lx = clamp((ball.x - hx) / r * .11, -1.2, 1.2) * (1 - w), ly = clamp((ball.y - hy) / r * .09, -.7, .8) * (1 - w), blink = 1 - .92 * Math.max(0, 1 - Math.abs(q - .52) / .035, 1 - Math.abs(q - .63) / .035);
      eyes.forEach(e => { e.x = hx + (e.dx + lx) * r; e.y = hy + (-.4 + ly) * r; e.sy = blink; }); mouth.x = hx + lx * .8 * r; mouth.y = hy + (2.6 + ly * .7) * r; mouth.sy = .45 + w * .95; mouth.sx = 1 - w * .15;
    });
  },
  /* Mini TARS can walk in the simulator. In there, everything is flat, also the ball. */
  tars(m) {
    const a = m.shelf([.3, 9.3], [3.4, 9.9]), ink = walls[m.i].map(c => c * .2); m.shelf([22.6, 12.5], [23.2, 12.65]);
    m.paint(o => cap(o, box(3.4, 2.4, 22.6, 18.2), .01), 0, 0, ink); sim = [...m.at(3.4, 0), ...m.at(22.6, 22)];
    m.paint(o => { for (let x = 5; x < 22.5; x += 1.6) cap(o, box(x - .03, 2.4, x + .03, 18.2), .015); for (let y = 4; y < 18; y += 1.6) cap(o, box(3.4, y - .03, 22.6, y + .03), .015); }, 0, 0, WHITE, .16);
    m.paint(o => { cap(o, [[3.4, 9.9], [6.6, 10.5], [6.6, 10.72], [3.4, 10.12]], .02); cap(o, [[20.8, 12.1], [22.6, 12.5], [22.6, 12.72], [20.8, 12.32]], .02); cap(o, box(4.6, 15.8, 21.4, 16.02), .02); }, 0, 0, WHITE);
    const L = 3.5, A = .33, leg = o => { cap(o, box(-.3, 0, .3, L), .02); cap(o, box(-.55, L - .32, .95, L), .02); };
    const legs = [0, 1].map(i => m.paint(leg, 0, 0, WHITE, i ? 1 : .6)), body = m.paint(o => { cap(o, [[-2.3, -2.4], [-1.95, -2.4], [-1.55, -1.7], [1.55, -1.7], [1.95, -2.4], [2.3, -2.4], [2.3, .7], [-2.3, .7]], .025); }, 0, 0, WHITE), hub = m.paint(o => { cap(o, oval(.62, .62, 20, -1.1), .03); cap(o, oval(.62, .62, 20, 1.1), .03); }, 0, 0, ink);
    const N = 4, x0 = 9.1, one = 2 * L * Math.sin(A), pose = t => { const p = clamp(t) * N, n = Math.min(N - 1, Math.floor(p)), f = ease(.08, .92, p - n), th = A - 2 * A * f; return { x: x0 + one * n + L * (Math.sin(A) - Math.sin(th)), y: 15.8 - L * Math.cos(th), th, f, n }; };
    const flat = y => x => lerp(y, y + .6, (x - 3.4) / 3.2) - 1.02, z = x0 + one * N;
    m.fall(1, 1.7, a(1.7)); m.roll(1.2, x => x < 3.4 ? a(x) : flat(9.9)(x), 6.5); const s = pose(0); m.hop(.5, s.x, s.y - 2.72, .5);
    const walk = m.go(4.2, t => { const q = pose(t); return [q.x, q.y - 2.72 - .12 * Math.abs(Math.sin(t * N * PI * 2))]; }); const e = pose(1), deck = x => lerp(12.1, 12.5, (x - 20.8) / 1.8) - 1.02, lean = m.hop(.7, 21.5, deck(21.5), 1.1, { quiet: 1 });
    m.roll(.9, deck, 23.3); m.exit();
    m.tick(() => {
      const q = pose(prog(walk)), tip = Math.sin(PI * prog(lean)) * .3; m.put(body, q.x, q.y); m.put(hub, q.x, q.y); body.a = hub.a = tip + Math.sin(q.f * PI * 2) * .02;
      legs.forEach((l, i) => { const st = q.n % 2 === i; m.put(l, q.x + (i ? 1.1 : -1.1), q.y); l.a = st ? -q.th : q.th; l.sy = st ? 1 : 1 - .16 * Math.sin(PI * q.f); });
    });
  },
  /* the ball is the oxygen level. Lower means less oxygen. */
  ignis(m) {
    m.shelf([.4, 2.7], [9.4, 3.8]); const s0 = x => lerp(2.7, 3.8, (x - .4) / 9) - 1.02;
    const A = m.shelf([11.4, 6.9], [16.4, 6.2]), B = m.shelf([9.3, 9.6], [14.3, 10.3]), C = m.shelf([11.4, 14.2], [16.4, 13.5]), E = m.shelf([9.3, 16.9], [14.3, 17.6]), F = m.shelf([10.8, 20.2], [22.9, 21.4]);
    m.paint(o => { for (let x = 1; x < 24.6; x += .8) cap(o, box(x, 11.94, x + .42, 12.06), .015); }, 0, 0, WHITE, .75); m.paint(o => { for (let x = 1; x < 24.6; x += .8) cap(o, box(x, 18.74, x + .42, 18.86), .015); }, 0, 0, WHITE, .75);
    const drop = Array.from({ length: 23 }, (_, i) => { const u = i / 22; return [.42 * Math.sin(PI * Math.pow(u, .52)) * (1 - .12 * u), u]; });
    m.part(o => prism(o, box(-1.3, 0, 1.3, 1.5), 0, 2.2, .1), 4.4, 15.4, { k: 1 }); m.part(o => { prism(o, box(-.14, 0, .14, 3), .9, 1.3, .03); prism(o, oval(.75, .75), .3, 1.9, .2); }, 21.4, 11, { k: 1 });
    const f = m.part(o => lathe(o, drop, 26, true), 4.4, 15.5, { k: 3, c: rgb('#ff5a14'), cast: false, z: 1.2 * r }), g = m.part(o => lathe(o, sphere, 30), 21.4, 11, { k: 3, c: rgb('#2f6dff'), al: 0, cast: false, z: 1.2 * r });
    m.fall(1, 1.7, s0(1.7)); m.roll(1.4, s0, 9.7); m.fall(.6, 13, A(13)); m.roll(.7, A, 11.3); m.fall(.6, 10.2, B(10.2)); m.roll(.7, B, 14.4);
    const cross = m.fall(.8, 15.5, C(15.5)); m.roll(.7, C, 11.3); m.fall(.6, 10.2, E(10.2)); m.roll(.7, E, 14.4); m.fall(.6, 15.5, F(15.5)); m.roll(1.1, F, 23.1); m.exit(22.6);
    const G = [{ p: [0, 0, 0], c: [1, .42, .1], v: 0 }, { p: [0, 0, 0], c: [.25, .5, 1], v: 0 }]; glows.push(...G);
    m.tick(now => {
      const low = clamp((ball.y - m.at(0, 0)[1]) / (22 * r)), out = 1 - ease(.25, .8, prog(cross)), t = now * .001, w = REDUCE ? 0 : Math.sin(t * 9) * .5 + Math.sin(t * 14.3) * .3;
      const h = 7.2 * (1 - low * .35) * out * (1 + w * .04); f.on = h > .05; f.sx = f.sz = h * (.98 - w * .03); f.sy = h; f.wob = w * .07 * h; const d = 2.75 - low * .75; g.sx = g.sy = g.sz = d;
      G[0].p = [f.x, f.y - h * .4 * r, 1.6 * r]; G[0].v = 5.5 * out * (1 + w * .08); G[1].p = [g.x, g.y, 1.6 * r]; G[1].v = 3.4 * (1 - low * .3);
    });
  },
  /* six devices call home now and then. One does it on a timer. */
  wall(m) {
    const n = 7, bad = 4, cx = j => 3.95 + 3 * j, tilt = .13, top = j => 13.1 + tilt * j, on = x => top((x - 3.95) / 3) - 1.02; m.shelf([1.3, 20], [24.2, 20], .5, 2.4);
    const dev = Array.from({ length: n }, (_, j) => m.part(o => { prism(o, box(-1.32, 0, 1.32, j === bad ? 6.65 : 20 - top(j)), 0, 2.2, .12); }, cx(j), top(j), j === bad ? { k: 1, c: CORAL } : {}));
    const lid = m.part(o => prism(o, box(-1.5, 0, 1.5, .34), 0, 2.36, .05), cx(bad), top(bad)), bars = m.part(o => { for (let i = -2; i < 3; i++) prism(o, box(i * .62 - .13, 0, i * .62 + .13, 6.2), 2.2, 2.6, .05); prism(o, box(-1.5, 5.9, 1.5, 6.3), 2.2, 2.65, .05); }, cx(bad), 20, { k: 1 });
    const dots = [], one = mesh(o => cap(o, oval(.3, .3, 16), .015)); for (let j = 0; j < n; j++) for (let i = 0; i < 12; i++) if (j === bad || rnd(j * 13 + i * 5) > .3) dots.push(Object.assign(m.paint(one, cx(j), 0, j === bad ? CORAL : WHITE), { j, u: j === bad ? i : i + (rnd(j * 31 + i * 7) - .5) * 1.6 }));
    m.fall(1.5, 3, on(3)); m.roll(2.1, on, cx(bad) - 2.24, { stop: 1 }); const shut = m.hold(2.2); m.roll(1.7, on, 23.8); m.exit();
    const span = [m.first(), m.last()];
    m.tick(() => {
      const q = prog(shut), cutoff = ease(.45, .7, q), run = clamp((K - span[0].k0) / (span[1].k1 - span[0].k0)) * 9 + 6, stop = (lerp(shut.k0, shut.k1, .5) - span[0].k0) / (span[1].k1 - span[0].k0) * 9 + 6;
      const hit = new Array(n).fill(0);
      dots.forEach(d => { let v = (run - d.u) % 12; if (v < 0) v += 12; const born = run - v, dead = d.j === bad && born > stop, y = top(d.j) - .9 - v * 1.12; if (!dead && v < .45) hit[d.j] = Math.max(hit[d.j], Math.sin(v / .45 * PI)); d.on = !dead && v > .12 && y > 1.8; d.y = m.at(0, y)[1]; d.sx = d.sy = Math.min(1, (v - .12) * 3) * ease(1.8, 3.2, y); });
      dev.forEach((d, j) => { d.y = m.at(0, top(j) + (j === bad ? -(.6 + hit[j] * .5) * (1 - cutoff) + cutoff * .05 : -hit[j] * .12))[1]; });
      lid.x = m.at(cx(bad) + 3.1 * (1 - ease(.55, .95, q)), 0)[0]; lid.on = q > .55; bars.y = m.at(0, 20 - 6.3 * ease(.15, .5, q))[1]; bars.on = q > .15;
    });
  },
  /* the ball plays the sun. It lands on the solar panels, sets in the sea, and hydrogen comes up. */
  isles(m) {
    const dir = m.flip ? -1 : 1, mir = l => l.map(([x, y]) => [x * dir, y]), SEA = 12.5, L0 = 2.6, L1 = 23.4, deep = rgb('#0b3a6b'), pale = rgb('#8fd8f0'), navy = rgb('#1b2f6e');
    const a = m.shelf([.4, 2.7], [5, 3.8]), fl = m.shelf([14, 20.5], [22.9, 21.5]); m.shelf([3.4, 20.6], [12.8, 20.6]);
    /* the sea is a long strip that slides behind the wall, so the waves travel */
    const strip = (amp, len, y0, z) => o => { const top = []; for (let x = L0 - 2.25; x <= L1 + 2.26; x += .25) top.push([x, y0 + amp * Math.sin(x / len * 2 * PI) + amp * .3 * Math.sin(x / len * 4 * PI + 1)]); for (let i = 0; i < top.length - 1; i++) { const p = top[i], q = top[i + 1]; o.push(p[0], 9.4, z, 0, 0, 1, q[0], 9.4, z, 0, 0, 1, q[0], q[1], z, 0, 0, 1, p[0], 9.4, z, 0, 0, 1, q[0], q[1], z, 0, 0, 1, p[0], p[1], z, 0, 0, 1); } };
    const back = m.paint(strip(.3, 4, -.42, .012), 0, SEA, rgb('#3f8fc4'), 1), sea = m.paint(strip(.24, 3.2, 0, .017), 0, SEA, deep, 1), hide = [[-3, L0], [L1, 29]].map(([p, q]) => m.paint(o => cap(o, box(p, 11, q, 22.1), .022), 0, 0, WHITE)); hide.forEach(h => { h.k = 0; });
    [back, sea].forEach(w => { w.home = w.x; });

    /* two of the sixteen islands: a float, a mast with a Savonius turbine, a solar panel */
    const isle = [7.4, 15], P0 = [-.7, -2.7], P1 = [3.2, -1.3], slope = Math.atan2(P1[1] - P0[1], P1[0] - P0[0]);
    const hull = mesh(o => { prism(o, mir([[-3.4, -.5], [3.4, -.5], [2.7, .75], [-2.7, .75]]), .1, 2.3, .12); prism(o, mir(box(-2.3, -4.9, -2.1, -.4)), .1, .5, .04); prism(o, mir(box(-3.1, -5.1, -1.3, -4.86)), .1, 1, .05); prism(o, mir(box(-3.1, -1, -1.3, -.76)), .1, 1, .05); prism(o, mir([[.1, -2.3], [.35, -2.2], [.35, -.4], [.1, -.4]]), .3, 1.6, .04); prism(o, mir([[2.4, -1.5], [2.65, -1.4], [2.65, -.4], [2.4, -.4]]), .3, 1.6, .04); });
    const n = [-Math.sin(slope), Math.cos(slope)], along = u => [lerp(P0[0], P1[0], u), lerp(P0[1], P1[1], u)], slab = (u0, u1, d0, d1) => { const p = along(u0), q = along(u1); return mir([[p[0] + n[0] * d0, p[1] + n[1] * d0], [q[0] + n[0] * d0, q[1] + n[1] * d0], [q[0] + n[0] * d1, q[1] + n[1] * d1], [p[0] + n[0] * d1, p[1] + n[1] * d1]]); };
    const panel = mesh(o => prism(o, slab(0, 1, 0, .42), .1, 2.35, .05)), cells = mesh(o => { for (let i = 0; i <= 6; i++) prism(o, slab(i / 6 * .975, i / 6 * .975 + .025, -.02, .44), .08, 2.4, .01); }), half = mesh(o => prism(o, box(-.5, -1.86, .5, 1.86), .15, .9, .16));
    const I = isle.map(cx => ({ cx, dip: 0, tip: 0, t: 0, parts: [item(hull, { k: 1 }), item(panel, { k: 1, c: navy }), item(cells, { k: 1, c: pale })], cup: [item(half, { k: 1, c: CORAL }), item(half, { k: 1 })] }));
    const seat = (i, u) => { const q = I[i], p = along(u), x = p[0] - n[0] * 1.03, y = p[1] - n[1] * 1.03, c = Math.cos(q.tip), s = Math.sin(q.tip); return [q.cx + x * c - y * s, SEA + q.dip + x * s + y * c]; };

    /* the electrolyzer on the sea floor, and one cable from each island */
    const cable = (o, pts, w = .09) => { for (let i = 0; i < pts.length - 1; i++) { const [p, q] = [pts[i], pts[i + 1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]), x = -(q[1] - p[1]) / l * w, y = (q[0] - p[0]) / l * w; cap(o, [[p[0] + x, p[1] + y], [q[0] + x, q[1] + y], [q[0] - x, q[1] - y], [p[0] - x, p[1] - y]], .026 + i * 1e-4); } };
    const EX = 8.1, wire = isle.map((cx, i) => Array.from({ length: 25 }, (_, j) => { const t = j / 24, x1 = EX + (i ? 3.1 : -2.2); return [lerp(cx, x1, t * t * (3 - 2 * t)) + (i ? 0 : -.9 * Math.sin(t * PI)), lerp(SEA + .7, 17.1, t) + (i ? 1.1 * Math.sin(t * PI) : 0)]; }));
    m.paint(o => wire.forEach(w => cable(o, w)), 0, 0, WHITE, .85); const spark = wire.flatMap((w, i) => [0, 1, 2].map(j => Object.assign(m.paint(o => cap(o, oval(.24, .24, 14), .034), 0, 0, YELLOW), { w, i, j })));
    m.part(o => { prism(o, box(-3.6, 2.7, 3.6, 3.4), 0, 2.2, .12); prism(o, box(-3.6, -.5, 3.6, -.1), 0, .5, .06); prism(o, box(-3.6, -.5, -3.25, 3), 0, 1.6, .06); prism(o, box(3.25, -.5, 3.6, 3), 0, 1.6, .06); }, EX, 17.2, { k: 1 });
    const plates = [0, 1, 2, 3, 4, 5].map(i => m.part(o => prism(o, box(-.2, 0, .2, 2.5), 0, 1.7, .06), EX - 2.5 + i, 17.3, { k: 1, c: i % 2 ? YELLOW : CORAL }));
    /* water splits two to one: big pale ones are hydrogen, small blue ones are oxygen */
    const one = mesh(o => { cap(o, oval(1, 1, 22), .045); }), bub = Array.from({ length: 33 }, (_, i) => { const oxy = i % 3 === 2; return Object.assign(m.paint(one, 0, 0, oxy ? rgb('#4fb2e8') : WHITE, oxy ? .9 : .82), { u: rnd(i * 7.3), px: EX - 2 + (i % 5) + (rnd(i * 3.1) - .5) * .5, z0: oxy ? .19 : .3 + .16 * rnd(i * 5.7), sp: .8 + .5 * rnd(i * 9.1) }); });
    const wake6 = Array.from({ length: 6 }, (_, i) => m.paint(one, 0, 0, WHITE, .7)), drops = Array.from({ length: 7 }, (_, i) => Object.assign(m.part(o => lathe(o, sphere, 12), 0, 0, { k: 1, c: pale, cast: false }), { vx: (i - 3) * 1.5 + .4, vy: -9 - 5 * rnd(i * 4.4) }));

    const u0 = .3, ride = (i, w) => m.go(w, t => seat(i, lerp(u0, 1.06, t * t * .75 + t * .25)), { free: 1, T: .95 });
    m.fall(1, 1.7, a(1.7)); m.roll(1.1, a, 5.3); const s0 = seat(0, u0), in0 = m.fall(.8, ...s0), go0 = ride(0, 1.5), e0 = seat(0, 1.06), t1 = seat(1, u0);
    const over1 = m.go(.8, t => { const p = seat(0, 1.06); return [lerp(p[0], t1[0], t), lerp(p[1], t1[1], t) - 1.5 * 4 * t * (1 - t)]; }, { hit: 1, must: 1, T: Math.sqrt(12 / G) + .12 }), go1 = ride(1, 1.5);
    const DX = 21, out = m.go(.8, t => { const p = seat(1, 1.06); return [lerp(p[0], DX, t), lerp(p[1], SEA, t) - 1.2 * 4 * t * (1 - t)]; }, { must: 1, T: .62 });
    const sink = m.go(2.6, t => [DX + .55 * Math.sin(t * 7) * (1 - t) * Math.min(1, t * 4), lerp(SEA, fl(DX), Math.min(1, 1.18 * t - .18 * t * t)), undefined, undefined, lerp(1, .86, Math.min(1, t * 5))], { must: 1, hit: 1, T: 1.9 }); m.roll(1.2, fl, 23.3); m.exit(22.6);
    const G1 = { p: [...m.at(EX, 18.6), 2.4 * r], c: [.35, .8, 1], v: .01 }; glows.push(G1); let clock = 0, was = 0, power = 0, spin2 = [0, 1.3];
    m.tick(now => {
      const dt = REDUCE ? 0 : clamp((now - was) / 1000, 0, .05); was = now; clock += dt;
      const press = [[in0, go0, over1], [over1, go1, out]].map(([i, g, o]) => ({ near: prog(i), on: prog(g), off: prog(o) }));
      I.forEach((q, i) => {
        const { near, on, off } = press[i], held = near >= 1 ? 1 - off : 0, idle = REDUCE ? 0 : 1 - (off < 1 ? near : 0), t = on * 1.5;
        q.dip = .5 * (1 - Math.exp(-5 * t) * Math.cos(8 * t)) * held + (off > 0 && off < 1 ? -.18 * Math.sin(off * PI) : 0) + idle * .13 * Math.sin(clock * 1.5 + i * 2); q.tip = held * (-.02 + .1 * on) * Math.min(1, t * 4) + idle * .025 * Math.sin(clock * 1.15 + i);
        const [x, y] = [q.cx, SEA + q.dip]; q.parts.forEach(p => { m.put(p, x, y); p.a = q.tip * dir; });
        spin2[i] += dt * (1.6 + 7 * held); const w = spin2[i] + K / r * .05, c = Math.cos(q.tip), s = Math.sin(q.tip);
        q.cup.forEach((p, j) => { const k = Math.cos(w + j * PI), lx = -2.2 + .44 * k, ly = -2.93; m.put(p, x + lx * c - ly * s, y + lx * s + ly * c); p.a = q.tip * dir; p.sx = .25 + .62 * Math.abs(k); p.z = Math.sin(w + j * PI) * .12 * r; });
      });
      const lift = Math.max(...press.map(p => p.near >= 1 ? 1 - .75 * p.off : 0)), late = prog(sink) > 0 ? .75 : 0; power += (Math.max(lift, late) - power) * (REDUCE ? 1 : Math.min(1, dt * 3)); G1.v = .25 + 2.6 * power * (1 + .06 * Math.sin(clock * 9));
      sea.x = sea.home + dir * ((clock * .55) % 3.2 - 1.6) * r; back.x = back.home - dir * ((clock * .4) % 4 - 2) * r;
      spark.forEach(p => { const u = (clock * .55 + p.j / 3) % 1, k = press[p.i].near >= 1 ? 1 : .0, q = p.w[Math.min(24, Math.floor(u * 24.99))], q2 = p.w[Math.min(24, Math.floor(u * 24.99) + 1)], f = u * 24.99 % 1; p.on = k > 0 || REDUCE; m.put(p, lerp(q[0], q2[0], f), lerp(q[1], q2[1], f)); });
      bub.forEach((b, i) => { const v = (b.u + clock * .16 * b.sp * (.55 + .45 * power)) % 1, y = lerp(17.2, SEA + .25, v), z = b.z0 * (.7 + .6 * v) * Math.min(1, v * 9) * (v > .97 ? (1 - v) * 33 : 1) * (.55 + .45 * power + (i % 2 ? 0 : .2)); m.put(b, b.px + .3 * Math.sin(v * 9 + b.u * 20) + (b.px - EX) * v * .35, y); b.sx = b.sy = z; b.on = z > .02; });
      const sp = prog(sink); wake6.forEach((b, i) => { const v = clamp(sp * 2.2 - i * .16, 0, 1), on = v > 0 && v < 1; b.on = on; if (!on) return; const from = lerp(SEA, 18, i / 8); m.put(b, DX + .5 * Math.sin(i * 2.4) + .3 * Math.sin(v * 8 + i), lerp(from + 1, SEA + .2, v)); b.sx = b.sy = .12 + .07 * (i % 3); });
      const st = sp * 1.9; drops.forEach(d => { const x = DX + d.vx * st, y = SEA - .1 + d.vy * st + 17 * st * st; d.on = st > 0 && y < SEA; m.put(d, x, y); d.sx = d.sy = d.sz = .2; });
      plates.forEach((p, i) => { p.sz = 1 + .12 * power * Math.sin(clock * 12 + i * 2); });
    });
  },
  /* three maps slide until their holes line up. Only then can the ball fall. */
  maps(m) {
    const s = m.shelf([.4, 2.6], [4.4, 3.1]), Y = [6.6, 11.8, 17], home = [2.2, -2.3, 2.3];
    const plate = Y.map((y, i) => m.part(o => { prism(o, box(-10.6, 0, -1.45, .55), 0, 2.4, .08); prism(o, box(1.45, 0, 10.6, .55), 0, 2.4, .08); }, 13, y));
    const strip = Y.map((y, i) => [0, 1].map(hot => m.paint(o => {
      if (hot) { for (let j = 0; j < 9; j++) { const q = j * 2.4, e = .34 * Math.sqrt(j); cap(o, oval(.16 + .12 * rnd(j), undefined, 12, e * Math.cos(q), -2.1 + e * Math.sin(q)), .02); } return; }
      for (let j = 0; j < (i === 1 ? 46 : 19); j++) { const x = -10 + 20 * rnd(j * 3.1 + i * 57), v = -.55 - 3.2 * rnd(j * 7.7 + i * 91); if (Math.abs(x) < 1.7) continue;
        if (i === 0) cap(o, oval(.35 + .6 * rnd(j * 5.3), .3 + .4 * rnd(j * 2.9), 18, x, v), .012 + j * 2e-4); else if (i === 1) cap(o, oval(.07 + .11 * rnd(j * 5.3), undefined, 10, x, v), .015);
        else { const g = Math.atan2(v + 2.1, x) + PI / 2, l = .55, w = .07, c = Math.cos(g), q = Math.sin(g); cap(o, [[-l, 0], [0, -w * 2], [l, 0], [0, w * 2]].map(([a, b]) => [x + a * c - b * q, v + a * q + b * c]), .015); } }
    }, 13, y, hot ? YELLOW : WHITE, hot ? 1 : i === 0 ? .3 : .75)));
    m.shelf([9.6, 20.2], [23, 21.5]); const e = x => lerp(20.2, 21.5, (x - 9.6) / 13.4) - 1.02, on = () => Y[0] - 1.02;
    m.fall(1, 1.7, s(1.7)); m.roll(.9, s, 4.7); m.fall(.7, 6.4, on()); m.roll(1.3, on, 13, { stop: 1 }); const slide = m.hold(3), drop = m.fall(1.5, 13, e(13)); m.roll(1.2, e, 23.3); m.exit(22.6);
    m.tick(() => {
      const q = prog(slide), d = 1 - ease(.1, .72, q), top = lerp(lerp(2.3 + .25 * Math.sin(q * 9) * (1 - q), 1.38, ease(.74, 1, q)), 0, ease(0, .16, prog(drop)));
      [top, -2.3 * Math.cos(q * 8) * d, 2.3 * Math.cos(q * 5) * d].forEach((v, i) => { const x = m.at(13 + v, 0)[0]; if (!i && q > 0 && q < 1) ball.extra = (x - m.at(15.3, 0)[0]) / -r; plate[i].x = x; strip[i].forEach(t => { t.x = x; }); });
    });
  },
  /* BIOBUZZ: the robot starts with four pollen. The turret finds the four tags on a cell, then fires. A full cell tips the hive.
     The volley is one simulation: the flight, the bounces, the miss, and the hive that pours them out. */
  ftc(m) {
    m.shelf([1, 19.4], [22.2, 19.4], .5); const TAGS = ['0000000000011100011100100110010001101100000001000110001000000000', '0000000001010110001011000101000000111000010101100111001000000000', '0000000001001000011101100011000001011100011111000110101000000000', '0000000001011100011001000000100000011010010010000111101000000000', '0000000001101110010111000010101000100000010010100001011000000000', '0000000001010000000110000110100000101000001111000011011000000000', '0000000000010100010001000001110001010110010110000100111000000000', '0000000000100110011011000011111001101000010110100011111000000000'];
    const wheel = [0, 1].map(() => m.part(o => { prism(o, oval(1.35), .3, 2.3, .16); for (let i = 0; i < 3; i++) { const q = i * 2.0944; prism(o, oval(.2, .2, 10, .8 * Math.cos(q), .8 * Math.sin(q)), 2.3, 2.5, .04); } }, 0, 18)), base = m.part(o => prism(o, soft(8, 1.9, .5), .2, 1.9, .12), 0, 16.6, { k: 1 });
    /* the left side of the launcher is open near the bottom: that is where the hopper feeds it */
    /* mirrored machines need a mirrored launcher and hopper */
    const face = f => o => { const t = []; f(t); if (m.flip) for (let i = 0; i < t.length; i += 6) { t[i] = -t[i]; t[i + 3] = -t[i + 3]; } for (let i = 0; i < t.length; i++) o.push(t[i]); };
    const gun = m.part(face(o => { prism(o, box(-1.55, -4.6, -1.15, -1.8), .1, 2.2); prism(o, box(1.15, -4.6, 1.55, .6), .1, 2.2); prism(o, oval(1.75), .1, .7, .1); prism(o, box(-1.55, .5, 1.55, 1), .1, 2.2); }), 0, 14.8), eye = m.part(o => { prism(o, oval(.62), 2.2, 2.7, .1); }, 0, 0, { k: 1, c: INK });
    const bar = (o, [ax, ay], [bx, by], z0 = .1, z1 = 2.2, w = .15) => { const l = Math.hypot(bx - ax, by - ay), x = -(by - ay) / l * w, y = (bx - ax) / l * w; prism(o, [[ax + x, ay + y], [bx + x, by + y], [bx - x, by - y], [ax - x, ay - y]], z0, z1, .06); };
    const hopper = m.part(face(o => { bar(o, [-1.75, -1], [-3.86, -5.3]); bar(o, [-3.86, -5.3], [-3.45, -5.9]); bar(o, [-3.86, .2], [-5.92, -4.0]); bar(o, [-5.92, -4.0], [-6.05, -4.7]); bar(o, [-3.86, .2], [-2.1, .8]); }), 0, 14.8);

    /* the hive: a beam with a cell at each end. It rests on one side or on the other. */
    const px = 15.8, py = 9.6, A0 = -.7, fire = [.3, 1.05, 1.8, 2.55], tipAt = 3.9, tilt = t => A0 + 1.95 * Math.pow(clamp((t - tipAt) / .6), 2);
    const L = s => { const c = Math.cos(.6 * s), q = Math.sin(.6 * s); return (u, w) => [s * 3.4 + u * c + w * q, u * q - w * c]; }, cell = s => { const l = L(s), side = (a, b) => [...l(...a), ...l(...b), .2]; return [side([-2.3, -.2], [2.3, -.2]), side([-2.3, -.2], [-2.3, 3.4]), side([2.3, -.2], [2.3, 3.4])]; };
    m.paint(o => { cap(o, [[px - .25, py], [px + .25, py], [px + 2.6, 19.4], [px + 2, 19.4]], .012); cap(o, [[px - .25, py], [px + .25, py], [px - 2, 19.4], [px - 2.6, 19.4]], .012); }, 0, 0, WHITE, .3);
    const blue = rgb('#3a78ff'), hive = m.part(o => { [1, -1].forEach(s => cell(s).forEach(([a, b, c, d]) => bar(o, [a, b], [c, d], 0, 2.4, .2))); bar(o, [-3.2, 0], [3.2, 0], 0, .9, .3); }, px, py, { k: 1, c: blue }), hub = m.part(o => prism(o, oval(.7), 0, 1.5, .1), px, py, { k: 1 });
    const plate = (o, s, u, w, h, z, solid) => { const l = L(s), p = [l(u, w), l(u + h, w), l(u + h, w - h), l(u, w - h)]; solid ? prism(o, p, .2, z, .05) : cap(o, p, z); }, U = [-2.45, -1.2, .1, 1.35];
    const tiles = m.part(o => [1, -1].forEach(s => U.forEach(u => plate(o, s, u, -.45, 1.12, 1.6, 1))), px, py, { k: 1 }), code = m.part(o => [1, -1].forEach((s, n) => U.forEach((u, i) => { const c = 1.12 / 10; for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if (TAGS[n * 4 + i][y * 8 + x] === '0') plate(o, s, u + (x + 1) * c, -.45 - (y + 1) * c, c * 1.02, 1.62); })), px, py, { k: 1, c: INK, cast: false });
    const line = Array.from({ length: 8 }, () => m.paint(o => cap(o, oval(.15, .15, 10), .015), 0, 0, WHITE));

    const x0 = 5.6, x1 = 6.3, g1 = .42, x = t => lerp(x0, x1, ease(0, 1, t)), swing = t => g1 * (1 - Math.exp(-6 * t) * Math.cos(9 * t)) * ease(0, .1, t), seat = (x, g, s = .54) => [x + Math.sin(g) * s, 14.8 - Math.cos(g) * s];
    /* the queue: place 0 is in the launcher, places 1 to 3 go up the hopper */
    const slot = (x, g, n) => { const P = [seat(x, g), [x - 2.7, 14.6], [x - 3.6, 12.8], [x - 4.5, 11]], i = Math.min(2, Math.floor(n)), f = n - i; return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)]; };
    const moved = t => fire.slice(0, 3).reduce((n, f) => n + ease(f - .02, f + .4, t), 0), kick = .26, wait = i => t => { const u = (t - fire[i] + kick) / kick; return u > 0 ? seat(x1, g1, lerp(.54, 4.7, u * u)) : slot(x1, g1, Math.max(0, i - moved(t))); };
    /* the second one leaves the wheel too slow. That is the whole joke. */
    const muzzle = seat(x1, g1, 4.7), speed = [32, 30.3, 32.3, 32.2], run = volley || (volley = simulate({ T: 9, balls: speed.map((v, i) => ({ x: muzzle[0], y: muzzle[1], vx: v * Math.sin(g1), vy: -v * Math.cos(g1), at: fire[i], hold: wait(i) })),
      hinges: [{ x: px, y: py, drive: tilt, e: .2, drag: 1.2, shapes: [...cell(1), ...cell(-1)] }, { x: 0, y: 0, e: .45, drag: 1.1, shapes: [[1, 19.65, 22.2, 19.65, .25], [22.2, 19.65, 22.2, 17.05, .25], [x1 - 2.3, 16.6, x1 + 4.3, 16.6, .95], [25.65, 8, 25.65, 24, .2]] }] }));
    m.st(box(21.95, 16.8, 22.45, 19.9), 0, 2.4); m.st(box(25.45, 9, 25.85, 21.5), 0, 2.4);
    let out = tipAt; while (out < 8.8 && run.at(out)[10] < 21.9) out += 1 / 120;

    m.fall(1.3, x0 - 4.5, 11); const drive = m.go(1.6, t => slot(x(t), 0, 3)), aim = m.go(2.4, t => slot(x1, swing(t * 1.3), 3));
    const shots = m.go(1, t => { const q = run.at(t * out); return [q[9], q[10], 1.15, undefined, undefined, m.flip ? -q[11] : q[11]]; }, { T: out, must: 1, vy: 24, at: run.hits.filter(h => h[1] === 3 && h[2] > 8).map(h => h[0] / out) });
    const pre = [0, 1, 2].map(() => m.part(o => lathe(o, sphere, 28), 0, 0, { k: 1, c: YELLOW, z: 1.15 * r })), foot = $('.foot', m.el);
    m.tick(() => {
      const t = K <= shots.k0 ? 0 : (K - shots.k0) / (shots.k1 - shots.k0) * out, q = run.at(t), g = swing(prog(aim) * 1.3), a = tilt(t), jolt = Math.max(0, ...fire.map(f => t > f - .1 && t < f + .25 ? .28 * Math.sin((t - f + .1) / .35 * PI) : 0)), cx = x(prog(drive)) - jolt;
      m.put(base, cx, 16.6); wheel.forEach((w, i) => { m.put(w, cx + (i ? 2.7 : -2.7), 18.05); w.a = (cx - x0) / 1.35 * (m.flip ? -1 : 1); }); m.put(gun, cx, 14.8); gun.a = m.flip ? -g : g; m.put(hopper, cx, 14.8);
      const ex = cx + Math.cos(g) * 2.3 + Math.sin(g) * 1.4, ey = 14.8 + Math.sin(g) * 2.3 - Math.cos(g) * 1.4; m.put(eye, ex, ey);
      [hive, tiles, code].forEach(i => { i.a = m.flip ? -a : a; });
      pre.forEach((p, i) => { const s = t > 0 ? [q[i * 3], q[i * 3 + 1]] : slot(cx, g, i); m.put(p, s[0], s[1]); p.a = q[i * 3 + 2]; });
      foot.classList.toggle('on', t > 2.6);
      const [tx, ty] = L(1)(0, -1), hx = px + tx * Math.cos(A0) - ty * Math.sin(A0), hy = py + tx * Math.sin(A0) + ty * Math.cos(A0), lock = ease(.2, .5, prog(aim)) * (t > .3 ? 0 : 1); line.forEach((l, i) => { const u = (i + 1.2) / 9.6; l.on = lock > i / 8; m.put(l, lerp(ex, hx, u), lerp(ey, hy, u)); });
    });
  },
  /* second place is nice. Then it goes to its friends. */
  podium(m) {
    const s = m.shelf([.4, 3.2], [3, 3.7]), floor = 14.2, deck = () => floor - 1.02; m.shelf([2.6, floor], [23, floor], .5, 2.4);
    [['2', 5.3, 9.2], ['1', 9.1, 7], ['3', 12.9, 10.8]].forEach(([c, x, y]) => { m.part(o => prism(o, box(-1.86, 0, 1.86, floor - y), 0, 2.4, .12), x, y); m.part(o => text(o, c, 3.4, 2.4, 2.75, .05), x, y + 3, { k: 1 }); });
    const pals = [['#fbf6ee', 17.2], ['#5fb4ff', 19.3], ['#ffd9c9', 21.4]].map(([c, x], i) => m.part(o => lathe(o, sphere, 40), x, deck(), { k: 2, c: rgb(c), z: 1.15 * r, a: .7 + i * 1.9, home: x }));
    m.fall(1, 1.7, s(1.7)); m.roll(.6, s, 3.2); m.fall(.9, 5.3, 8.18, { bell: 1 }); const cheer = m.go(2, t => [5.3, 8.18 - 1.1 * Math.pow(1 - t, 1.5) * Math.abs(Math.sin(t * PI * 3))]);
    m.hop(1.5, 15.6, deck(), 5.6); m.roll(2.2, deck, 23.2); m.fall(.8, 24.4, 16.6);
    m.tick(() => { const u = m.flip ? 26 - (ball.x - m.at(26, 0)[0]) / r : (ball.x - m.at(0, 0)[0]) / r, low = Math.abs(ball.y - m.at(0, deck())[1]) < 1.5 * r, q = prog(cheer);
      pals.forEach((p, i) => { const d = u - p.home, over = low && Math.abs(d) < 3.2 ? 2.75 * Math.pow(Math.cos(d / 3.2 * PI / 2), 2) : 0, glad = q > 0 && q < 1 ? .8 * Math.abs(Math.sin(q * PI * 4 + i * .9)) : 0; p.y = m.at(0, deck() - Math.max(over, glad))[1]; }); });
  },
  /* into the camera */
  lens(m) {
    const s = m.shelf([.4, 3.2], [7.4, 4.2]), metal = [.05, .047, .064], ring = (R, q, z, c) => m.part(o => prism(o, [oval(R, R, 56), oval(q, q, 48)], 0, z, .1), 14, 7, { k: 1, c });
    ring(5.7, 4.95, 2.1, metal); ring(4.8, 4.5, 1.8, CORAL); ring(4.35, 3.5, 1.3, metal); ring(3.35, 1.85, .8, metal.map(c => c * .7));
    m.paint(o => cap(o, oval(2.2, 2.2, 40), .02), 14, 7, INK); m.paint(o => { cap(o, oval(.62, .42, 24, -.65, -.75), .03); cap(o, oval(.24, .18, 16, .62, .7), .03); }, 14, 7, WHITE, .55); const leaf = Array.from({ length: 6 }, (_, i) => m.part(o => prism(o, [[0, 0], [-1.5, -2.5], [1.5, -2.5]], (.5 + i * .02), .64 + i * .02, .02), 14, 7, { k: 1, c: INK.map(c => c * 2.5), a: i * PI / 3, cast: false }));
    m.fall(1, 1.7, s(1.7)); m.roll(1.4, s, 7.7); const go = m.go(1.3, t => { const x = lerp(7.7, 14, t), y = lerp(s(7.7), 7, t) - 2.2 * 4 * t * (1 - t); return [x, y, lerp(1.15, 3.4, Math.sin(Math.min(1, t * 1.3) * PI / 2)), 1]; }, { quiet: 1 });
    const sink = m.go(.9, t => [14, 7, lerp(3.4, .1, t), lerp(1, .45, t * t), 1 - .85 * t]), click = m.go(1, () => [14, 7, .2, 0, 0], { shutter: 1 });
    m.tick(() => { const q = ease(.75, 1, prog(sink)), f = prog(click); leaf.forEach((l, i) => { const d = 1.9 * (1 - q); l.x = m.at(14, 7)[0] + Math.sin(l.a) * d * r; l.y = m.at(14, 7)[1] - Math.cos(l.a) * d * r; }); flash = f > 0 && f < 1 ? Math.pow(1 - f, 2) * 1.4 : 0; });
  },
  /* the dot lands under the question mark */
  end(m) {
    const F = 9.72, base = 17.5, x0 = 1.6 - .026 * F; let x = x0; for (const ch of 'odd?') { const l = glyph(ch).map(c => c.map(([a, b]) => [x + a * F / 1000, base + b * F / 1000])); prism(m.S, l, 0, 1.5, .1); if (ch === '?') m.q = l; x += (GLYPH[ch][0] - 10) * F / 1000; }
    const qx = x - (GLYPH['?'][0] - 10) * F / 1000, dot = [qx + .228 * F, base - .088 * F]; m.shelf([.6, dot[1] + 1.02], [25.4, dot[1] + 1.02], .42, 2.4);
    const s = m.shelf([5.6, 5.2], [14.6, 6.6]); m.st([oval(1.75, 1.75, 40, 3.4, 2.6), oval(1.25, 1.25, 36, 3.4, 2.6)], 0, .8, .1); m.paint(o => cap(o, oval(1.3, 1.3, 36), .02), 3.4, 2.6, INK);
    const hook = m.q[0], out = [], lo = Math.min(...hook.map(p => p[0])), hi = Math.max(...hook.map(p => p[0]));
    for (let u = lo + 1.6; u <= hi + .98; u += .06) out.push([u, over([hook], u, 1.02)]); const top = out[0];
    m.go(.7, t => [lerp(3.4, 3.7, t), 2.6, lerp(.3, 2.4, t), lerp(.4, 1, t), lerp(.3, 1, t)], { quiet: 1 }); m.fall(.7, 6.6, s(6.6)); m.roll(1.1, s, 14.9); m.fall(.8, top[0], top[1]); m.go(1.5, along(out)); const land = Math.min(24.2, hi + 2.2); m.fall(.9, land, dot[1]);
    m.go(1.5, t => [lerp(land, dot[0], 1 - Math.pow(1 - t, 2.2) * Math.cos(t * 5)), dot[1]]); m.go(.6, () => dot);
  }
};
/* lowest place for a ball of radius q above some outlines, at x */
const over = (loops, x, q) => { let y = 1e9; loops.forEach(L => L.forEach((a, i) => { const b = L[(i + 1) % L.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / (q * .12))); for (let j = 0; j < n; j++) { const px = lerp(a[0], b[0], j / n), d = x - px; if (Math.abs(d) < q) y = Math.min(y, lerp(a[1], b[1], j / n) - Math.sqrt(q * q - d * d)); } })); return y; };
/* walk along points at an even, slowly rising speed */
const along = pts => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); const all = L[L.length - 1]; return t => { const d = all * t * (.3 + .7 * t); let i = 1; while (i < L.length - 1 && L[i] < d) i++; const u = clamp((d - L[i - 1]) / ((L[i] - L[i - 1]) || 1)); return [lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)]; }; };
function text(o, s, em, z0, z1, bev) { let w = 0; for (const c of s) w += GLYPH[c][0]; let x = -w / 2; for (const c of s) { prism(o, glyph(c).map(l => l.map(([a, b]) => [(x + a) * em / 1000, b * em / 1000])), z0, z1, bev); x += GLYPH[c][0]; } }

function layout() {
  items.concat(quad ? [{ m: quad }] : []).forEach(({ m }) => { gl.deleteVertexArray(m.vao); gl.deleteBuffer(m.b); });
  items = []; steps = []; ticks = []; glows = []; ask = null; sim = [0, 0, 0, 0];
  wide = WIDE.matches; W = root.clientWidth; r = wide ? clamp(W * .0222, 20, 40) : Math.min(W / 26, 34); root.style.setProperty('--r', r.toFixed(3) + 'px');
  Hc = cv.offsetHeight; H = $('#ruler').offsetHeight; D = Math.max(W, H) * 1.15;
  const secs = $$('[data-wall]'), Y = e => e.getBoundingClientRect().top + scrollY, dir = i => wide && i % 2 ? 1 : -1, half = W * (wide ? .034 : .045);
  walls = secs.map(e => rgb(e.dataset.wall)); edges = secs.map((e, i) => i ? [Y(e) - dir(i) * half, Y(e) + dir(i) * half] : [-1e6, -1e6]); END = root.scrollHeight - .5 * H;
  /* the same walls in plain CSS behind the canvas, for the moment when a slow phone cannot draw in time */
  document.body.style.background = `linear-gradient(${secs.map((e, i) => `${e.dataset.wall} ${i ? Math.round(Y(e)) : 0}px ${i + 1 < secs.length ? Math.round(Y(secs[i + 1])) + 'px' : '100%'}`).join(',')})`;
  const at = (i, x) => lerp(edges[i][0], edges[i][1], x / W), T = []; let pos;
  const go = (w, f, o) => { const s = { w, f, T: w * .55, hit: 0, ...o }; T.push(s); pos = f(1); return s; };
  /* authored steps are "rest": the ball may wait there. A fall must end. A roll may run on. */
  const fall = (w, x, y, o) => { const [a, b] = pos; return go(w, t => [lerp(a, x, t), lerp(b, y, t * t)], { hit: 1, must: 1, kind: 'fall', a, b, x, y, ...o }); };
  const roll = (w, fy, x, o = {}) => { const [a, , z] = pos; return go(w, t => { const q = lerp(a, x, t); return [q, fy(q), z]; }, { free: 1, kind: 'roll', fy, a, x, z, ...o }); };
  /* give every fall and roll its real time and speed. Gravity pulls, slopes push, landings bounce. */
  let before = null;
  const motion = () => {
    /* a fall that follows a fall keeps its speed */
    T.forEach((s, i) => {
      if (s.kind !== 'fall') return; const prev = i ? T[i - 1] : before, top = 30, h = Math.max(.01, (s.y - s.b) / r), u = prev && prev.vy ? Math.min(prev.kind === 'roll' ? 0 : prev.vy, top) : 0, t0 = (top - u) / G, h0 = (top * top - u * u) / 2 / G;
      const drop = t => t < t0 ? u * t + G * t * t / 2 : h0 + (t - t0) * top; s.T = h > h0 ? t0 + (h - h0) / top : (Math.sqrt(u * u + 2 * G * h) - u) / G; s.vy = Math.min(top, u + G * s.T); s.vx = (s.x - s.a) / r / s.T; s.f = t => [lerp(s.a, s.x, t), s.b + drop(t * s.T) * r];
    });
    T.forEach((s, i) => {
      if (s.kind !== 'roll') return; const prev = i ? T[i - 1] : before, next = T[i + 1], dir = Math.sign(s.x - s.a) || 1, d = Math.abs(s.x - s.a) / r, slope = Math.max(0, (s.fy(s.x) - s.fy(s.a)) / r / (d || 1)), acc = G * slope;
      let v0 = prev && prev.kind === 'fall' ? clamp(.55 * prev.vx * dir, -1.2, 7) : 0, v1 = Math.sqrt(Math.max(0, v0 * v0) + 2 * acc * d); const level = slope < .012;
      if (s.stop && level) { v0 = Math.max(v0, d / 1.1); v1 = 0; }
      else if (next && next.kind === 'fall' && !next.post && next.vx * dir > 0) v1 = clamp(next.vx * dir, Math.min(3, v1), 12);
      v1 = Math.max(v1, s.stop ? 0 : 2.5, .3 - v0); let time = Math.min(3.4, .9 + .1 * d, 2 * d / (v0 + v1)); v1 = 2 * d / time - v0; const a = (v1 - v0) / time, back = s.stop && !level ? .2 * v1 : 0, tb = back ? 2 * back / Math.max(acc, 4) : 0;
      s.v1 = v1; s.T = time + tb; const jumps = []; let u = 0; if (prev && prev.kind === 'fall') for (let v = prev.vy * .32; v > 1.3 && jumps.length < 4; v *= .42) { const n = 2 * v / G; if (u + n > time) break; jumps.push([u, n, v]); u += n; } s.settle = u / s.T;
      s.f = t => { const q = t * s.T, w = q - time, m = q < time ? v0 * q + a * q * q / 2 : d - Math.max(0, back * w - Math.max(acc, 4) * w * w / 2), X = s.a + dir * m * r, j = jumps.find(j => q >= j[0] && q < j[0] + j[1]), up = j ? j[2] * (q - j[0]) - G * (q - j[0]) * (q - j[0]) / 2 : 0; return [X, s.fy(X) - up * r, s.z]; };
    });
    /* a post stops it: it arrives at rolling speed, hits, and drops */
    T.forEach((s, i) => { if (!s.post) return; const v = Math.max(2, i && T[i - 1].v1 || 3), d = Math.abs(s.x - s.a) / r, dir = Math.sign(s.x - s.a), f = s.f, tw = Math.min(.9 * s.T, d / v); s.at = [tw / s.T, 1]; s.f = t => { const q = t * s.T; return [s.a + dir * r * (q < tw ? d * q / tw : d - .5 * Math.sin(PI * (q - tw) / (s.T - tw))), f(t)[1]]; }; });
    before = T[T.length - 1] || before;
  };
  const flush = (a, b) => { motion(); const w = T.reduce((n, s) => n + s.T, 0); let k = a; T.forEach(s => { s.k0 = k; k += (b - a) * s.T / w; s.k1 = k; steps.push(s); }); T.length = 0; };
  const solid = (build, o) => item(mesh(build), { s: 1, ...o });

  /* the name. The dot on the "i" is missing on purpose. */
  const wd = $('.word').getBoundingClientRect(), F = 9.72 * r, by = wd.bottom + scrollY - .2 * r; let x = W / 2 + (wd.left - W / 2) * (1 - 1.5 * r / D) - .026 * F, dot, track = [];
  for (const ch of 'Chris') { const l = glyph(ch).map(c => c.map(([a, b]) => [x + a * F / 1000, by + b * F / 1000])); solid(o => prism(o, l, 0, 1.5 * r, .1 * r)); if (ch === 'i') dot = [x + .1325 * F, by - .571 * F]; if (ch === 'i' || ch === 's') track.push(l[0]); x += (GLYPH[ch][0] - 10) * F / 1000; }
  const right = Math.max(...track[1].map(p => p[0])), path = []; for (let u = dot[0]; u <= right + r * .98; u += 1) path.push([u, over(track, u, r * 1.02)]);
  pos = dot; steps.push({ k0: -1e6, k1: .5 * H + 3, f: () => dot, w: 0, T: 0 }); fall(.28, dot[0], path[0][1], { quiet: 1 }); go(1.3, along(path)); let k = .5 * H + 3; flush(k, k + .125 * H); k += .125 * H;
  if (wide) { const y0 = pos[1], y1 = at(1, right) - r, a = [right + 1.6 * r, lerp(y0, y1, .3)], b = [right + 13.5 * r, lerp(y0, y1, .63)], s1 = q => a[1] + (q - a[0]) * .1 - r, s2 = q => b[1] + (b[0] - q) * .1 - r;
    solid(o => { prism(o, [a, [a[0] + 9 * r, a[1] + .9 * r], [a[0] + 9 * r, a[1] + 1.35 * r], [a[0], a[1] + .45 * r]], 0, 2.3 * r, .08 * r); prism(o, [[b[0] - 9 * r, b[1] + .9 * r], b, [b[0], b[1] + .45 * r], [b[0] - 9 * r, b[1] + 1.35 * r]], 0, 2.3 * r, .08 * r); });
    fall(.8, a[0] + 1.4 * r, s1(a[0] + 1.4 * r)); roll(1, s1, a[0] + 9.3 * r); fall(.7, b[0] - 1.6 * r, s2(b[0] - 1.6 * r)); roll(1, s2, b[0] - 9.3 * r); }

  /* phones: while you read, the ball waits on a flap. Scroll past, the flap opens, and it drops through a toy to the next flap. */
  const TOY = { ghost: 'chimes', tars: 'paddles', ignis: 'wheels', ghostwall: 'pegs', hydro: 'chimes', chronon: 'paddles', ftc: 'wheels', teams: 'pegs', more: 'chimes', awards: 'paddles' };
  const SHUT = -.14, flapAt = t => t <= 0 ? SHUT : t < .16 ? lerp(SHUT, 1.42, (t / .16) * (t / .16)) : t < 1.05 ? 1.42 : lerp(1.42, SHUT, ease(1.05, 1.3, t));
  const toys = (kind, P) => Array.from({ length: Math.max(0, Math.floor((P - 6.1) / 2.35) + 1) }, (_, j) => {
    const y = 3.8 + j * 2.35, left = j % 2 === 1;
    if (kind === 'pegs') return { x: left ? -2.98 : -.32, y, shapes: [[0, 0, 0, 0, .48]] };
    if (kind === 'chimes') return { x: left ? -3.2 : .05, y, ang: left ? .4 : PI - .4, I: .7, k: 420, c: 7, shapes: [[0, 0, .75, 0, .2]] };
    if (kind === 'wheels') return { x: left ? -2.82 : -.1, y, I: .8, c: .5, shapes: [[0, 0, 0, 0, .74]] };
    return { x: left ? -3.2 : .05, y, ang: left ? .15 : PI - .15, I: .5, k: 16, c: 2.2, shapes: [[0, 0, 1.6, 0, .18]] };
  });
  const lane = (kind, yA, yB, k0) => {
    const X = u => W + u * r; solid(o => prism(o, box(X(-3.45), yA - r, X(-3.27), yB), 0, 1.5 * r, .05 * r));
    const y0 = yA + 4 * r, y1 = yB - 2.8 * r, sides = [{ x: 0, y: 0, shapes: [[-3.77, -60, -3.77, 60, .5], [.5, -60, .5, 60, .5]] }], flap = (y, drive) => ({ x: -3.27, y, ang: SHUT, e: .25, drag: 3, drive: drive || (() => SHUT), shapes: [[.2, 0, 2.3, 0, .2]] });
    const last = y1 - y0 < 10.5 * r, n = last ? 0 : Math.floor((y1 - y0) / (10.5 * r)), P = n ? (y1 - y0) / n / r : 0, first = last ? y1 : y0;
    const plank = mesh(o => prism(o, soft(2.5, .4, .19).map(([x, y]) => [x + 1.25, y]), .1, 2.3, .07)), flaps = Array.from({ length: n + 1 }, (_, j) => item(plank, { x: X(-3.27), y: first + j * P * r, a: SHUT, k: 1, c: WHITE }));
    const add = (a, b, s) => { steps.push({ k0: a, k1: b, w: 1, hit: 0, ...s }); }, play = [];
    const from = [(pos[0] - W) / r, (pos[1] - first) / r], drop = simulate({ balls: [{ x: from[0], y: from[1], vy: 22 }], hinges: [...sides, flap(0)], T: 6 });
    const tape = (run, y) => t => { const q = run.at(t * run.T); return [X(q[0]), y + q[1] * r, undefined, undefined, undefined, q[2]]; }, hits = run => run.hits.filter(h => h[2] > 8).map(h => h[0] / run.T);
    let k = Math.min(first + 2 * r, yB); add(k0, k, { T: drop.T, must: 1, f: tape(drop, first), at: hits(drop) }); let sit = tape(drop, first)(1).slice(0, 2);
    if (n) {
      const start = drop.at(9), run = simulate({ balls: [{ x: start[0], y: start[1] }], hinges: [...sides, flap(0, flapAt), flap(P), ...toys(kind, P)], T: 7 }), things = toys(kind, P);
      const shape = things.length ? mesh(o => { if (kind === 'wheels') { const R = .74; prism(o, [oval(R, R, 36), oval(.74 * R, .74 * R, 32)], 0, 2.1, .1); for (let i = 0; i < 3; i++) { const q = i * 2.0944, c = Math.cos(q), s = Math.sin(q), w = .11; prism(o, [[s * w, -c * w], [c * .58 + s * w, s * .58 - c * w], [c * .58 - s * w, s * .58 + c * w], [-s * w, c * w]], 0, 1.7, .05); } } else if (kind === 'pegs') prism(o, oval(.48, .48, 22), 0, 2.2, .12); else { const l = kind === 'chimes' ? 1.15 : 1.96, h = kind === 'chimes' ? .2 : .18; prism(o, soft(l, 2 * h, h * .95).map(([x, y]) => [x + l / 2 - h, y]), 0, 2.2, .07); } }) : null;
      for (let j = 0; j < n; j++) {
        const y = first + j * P * r, a = y + .32 * P * r, b = y + .86 * P * r, p = sit; add(k, a, { T: .5, f: () => p }); add(a, b, { T: run.T, must: 1, f: tape(run, y), at: hits(run) }); k = b; const s = steps[steps.length - 1]; sit = s.f(1).slice(0, 2);
        const its = things.map((h, i) => item(shape, { x: X(h.x), y: y + h.y * r, a: h.ang || 0, k: 1, c: i % 2 ? YELLOW : WHITE }));
        play.push(() => { const t = clamp((K - s.k0) / (s.k1 - s.k0)) * s.T, late = K > s.k1 ? s.T + (K - s.k1) / (s.k1 - s.k0) * s.T : t; flaps[j].a = flapAt(late); const q = run.at(t); its.forEach((it, i) => { it.a = q[3 + 3 + i]; }); });
      }
    }
    const p = sit, id = steps.length; add(k, yB, { T: .5, f: () => p }); pos = p;
    play.push(() => { const s = steps[id + 1]; flaps[n].a = s ? flapAt(clamp((K - s.k0) / (s.k1 - s.k0), 0, 3) * s.T) : SHUT; });
    ticks.push({ y0: yA - 6 * r, y1: yB + 12 * r, f: () => play.forEach(f => f()) }); before = null;
  };

  secs.forEach((e, i) => {
    if (!i) return; const d = dir(i), a = d > 0 ? -2 * r : 3.1 * r, b = d > 0 ? W - 3.1 * r : W + 2 * r, y = q => at(i, q), mx = $('.mach', e), bottom = i + 1 < secs.length ? Y(secs[i + 1]) : root.scrollHeight;
    solid(o => prism(o, [[a, y(a)], [b, y(b)], [b, y(b) + .5 * r], [a, y(a) + .5 * r]], 0, 2.35 * r, .08 * r));
    if (pos[3] !== 0) { const x0 = clamp(pos[0] + d * .5 * r, 1.6 * r, W - 1.6 * r), kk = y(x0) - r; fall(1, x0, y(x0) - r); flush(k, kk); k = kk; roll(1.7, q => y(q) - r, d > 0 ? b + .3 * r : a - .3 * r); }
    if (mx) {
      const q = mx.getBoundingClientRect(), ox = q.left + (q.width - 26 * r) / 2, oy = q.top + scrollY, flip = d > 0 && wide && mx.dataset.m !== 'end', S = [], n0 = T.length;
      const px = p => { const z = p.slice(); z[0] = ox + (flip ? 26 - p[0] : p[0]) * r; z[1] = oy + p[1] * r; if (p[2] !== undefined) z[2] = p[2] * r; return z; }, now = () => [flip ? 26 - (pos[0] - ox) / r : (pos[0] - ox) / r, (pos[1] - oy) / r];
      const m = {
        i, flip, S, px, el: mx, at: (x, y) => px([x, y]), st: (l, z0, z1, bv) => { const f = p => flip ? [26 - p[0], p[1]] : p; prism(S, Array.isArray(l[0][0]) ? l.map(c => c.map(f)) : l.map(f), z0, z1, bv); },
        shelf: (p, s, t = .45, z = 2.3) => { m.st([p, s, [s[0], s[1] + t], [p[0], p[1] + t]], 0, z, .08); return x => lerp(p[1], s[1], (x - p[0]) / (s[0] - p[0])) - 1.02; },
        part: (f, x, y, o) => { const [u, v] = px([x, y]); return item(mesh(f), { x: u, y: v, ...o }); },
        paint: (f, x, y, c, al = 1) => { const g = f.vao ? f : mesh(o => { const t = []; f(t); if (flip) for (let j = 0; j < t.length; j += 6) t[j] = -t[j]; o.push(...t); }), [u, v] = px([x, y]); return item(g, { x: u, y: v, k: 1, c, al, cast: false, flat: true }); },
        put: (it, x, y) => { [it.x, it.y] = px([x, y]); }, tick: f => ticks.push({ f, y0: oy - 8 * r, y1: oy + 32 * r }), first: () => T[n0], last: () => T[T.length - 1],
        go: (w, f, o) => go(w, t => px(f(t)), o), hold: w => { const p = pos; return go(w, () => p); }, fix: () => {},
        fall: (w, x, y, o) => fall(w, ...px([x, y]), o),
        /* a post at the right edge, and the way out */
        exit: (y = 22) => { const [, s] = now(); m.st(box(25.45, s - 2.4, 25.85, s + 3), 0, 2.4); return m.fall(1, 24.4, y, { post: 1 }); },
        hop: (w, x, y, h, o) => { const [p, s] = now(); return m.go(w, t => [lerp(p, x, t), lerp(s, y, t) - h * 4 * t * (1 - t)], { hit: 1, must: 1, T: Math.sqrt(8 * h / G), ...o }); },
        roll: (w, on, x, o) => roll(w, q => oy + on(flip ? 26 - (q - ox) / r : (q - ox) / r) * r, px([x, 0])[0], o)
      };
      MACHINES[mx.dataset.m](m); if (S.length) item(mesh(o => { for (let j = 0; j < S.length; j++) o.push(S[j]); }), { x: ox, y: oy });
      $$('[data-at]', mx).forEach(l => { const [u, v] = l.dataset.at.split(',').map(Number); l.style.left = (flip ? 26 - u : u) * r + (q.width - 26 * r) / 2 + 'px'; l.style.top = v * r + 'px'; });
      const kb = i === secs.length - 1 ? END - 4 : oy + q.height; flush(k, kb); k = kb;
      if (!wide && e.dataset.lane !== undefined) { lane(TOY[e.id], oy + q.height, bottom - half - 3 * r, k); k = bottom - half - 3 * r; }
      if (mx.dataset.m === 'lens') { const z = $('.mach', secs[i + 1]).getBoundingClientRect(), h = [z.left + (z.width - 26 * r) / 2 + 3.4 * r, z.top + scrollY + 2.6 * r, .3 * r, 0, 0], kn = z.top + scrollY - .1 * H; go(1, () => h); flush(k, kn); k = kn; }
    } else {
      const ln = $('.lane', e), q = ln.getBoundingClientRect(), y0 = q.top + scrollY, y1 = y0 + q.height;
      if (wide) { /* a stair in the margin */
        const l = q.left, w = q.width, n = Math.max(2, Math.round(q.height / (5.4 * r))), S = []; let sd = d;
        for (let j = 0; j < n; j++) { const yj = lerp(y0 + 2 * r, y1 - r, j / Math.max(1, n - 1)), a = sd > 0 ? l + w : l, b = sd > 0 ? l + 3.3 * r : l + w - 3.3 * r, f = u => yj + Math.abs(u - a) * .13; prism(S, [[a, f(a)], [b, f(b)], [b, f(b) + .45 * r], [a, f(a) + .45 * r]], 0, 2.3 * r, .08 * r); const X = sd > 0 ? l + w - 1.3 * r : l + 1.3 * r; fall(.9, X, f(X) - r); roll(1.1, u => f(u) - r, sd > 0 ? b - .3 * r : b + .3 * r); sd = -sd; }
        solid(o => { for (let j = 0; j < S.length; j++) o.push(S[j]); }); flush(k, y1); k = y1;
      } else { /* one shelf back to the lane at the right */
        const f = u => y0 + 1.6 * r + u * .11; solid(o => prism(o, [[-2 * r, f(-2 * r)], [W - 3.1 * r, f(W - 3.1 * r)], [W - 3.1 * r, f(W - 3.1 * r) + .45 * r], [-2 * r, f(-2 * r) + .45 * r]], 0, 2.3 * r, .08 * r));
        fall(.8, 1.7 * r, f(1.7 * r) - r); roll(1.6, u => f(u) - r, W - 2.9 * r); fall(.5, W - 1.6 * r, y1); flush(k, y1); k = y1; lane(TOY[e.id], y1, bottom - half - 3 * r, k); k = bottom - half - 3 * r;
      }
    }
  });
  const z = i => i.flat ? 0 : i.k === 3 ? 2 : 1; items.sort((a, b) => z(a) - z(b)); ball = item(mesh(o => lathe(o, sphere, 44)), { k: 2, c: YELLOW, spin: true }); quad = mesh(o => { [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]].forEach(p => o.push(...p, 0, 0, 0, 1)); });
  size(); wake();
}
function size() {
  dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4.6e6 / (W * Hc))) * quality; cv.width = Math.round(W * dpr); cv.height = Math.round(Hc * dpr);
  const m = 4 * r, rw = W + 2 * m, rh = Hc + 2 * m, q = Math.min(1.5, 2048 / Math.max(rw, rh)); region = { m, rw, rh, sw: Math.round(rw * q), sh: Math.round(rh * q), aw: Math.round(rw / 5), ah: Math.round(rh / 5) };
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, shTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, region.sw, region.sh, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null); gl.bindFramebuffer(gl.FRAMEBUFFER, shFB); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shTex, 0);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, aoTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, region.aw, region.ah, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); gl.bindFramebuffer(gl.FRAMEBUFFER, aoFB); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, aoTex, 0);
}
let region, at = 0, spin = 0, hop = 0, turned;
const where = q => { at = Math.min(at, steps.length - 1); while (at < steps.length - 1 && q > steps[at].k1) at++; while (at > 0 && q < steps[at].k0) at--; const s = steps[at]; return s.f(clamp((q - s.k0) / (s.k1 - s.k0))); };

/* ---------- drawing ---------- */
const sunNow = [.72, .92], sunTo = [.72, .92];
function draw(now) {
  const top = scrollY - (Hc - H) / 2, y0 = top - region.m, y1 = top + Hc + region.m, z0 = -1.4 * r, zr = 6.4 * r, px = ball.x;
  const p = where(K); ball.x = p[0]; ball.y = p[1] - hop * r; ball.z = p[2] === undefined ? 1.15 * r : p[2]; ball.sx = ball.sy = ball.sz = p[3] === undefined ? 1 : p[3]; ball.on = p[3] !== 0; ball.dim = p[4] === undefined ? 1 : p[4]; ball.extra = 0;
  if (p[5] !== undefined) { if (turned !== undefined) spin += p[5] - turned; } else if (Math.abs(ball.x - px) < 30 * r) spin += (ball.x - px) / r; turned = p[5];
  flash = 0; ticks.forEach(t => { if (t.y1 > y0 && t.y0 < y1) t.f(now); }); ball.a = spin + ball.extra;
  cv.style.transform = `translate3d(0,${top}px,0)`;
  const seen = items.filter(i => { if (!i.on) return false; const a = i.a || i.sx !== 1 ? i.m.R * Math.max(i.sx, i.sy) * i.s : 0; return a ? i.y + a > y0 && i.y - a < y1 : i.y + i.m.y1 * i.s > y0 && i.y + i.m.y0 * i.s < y1; });
  const put = (i, u) => { gl.uniform4f(u.uT, i.x, i.y, i.z, i.s); gl.uniform4f(u.uQ, Math.cos(i.a), Math.sin(i.a), i.wob, i.spin ? 1 : 0); gl.uniform3f(u.uS, i.sx, i.sy, i.sz); gl.bindVertexArray(i.m.vao); gl.drawArrays(gl.TRIANGLES, 0, i.m.n); };
  const use = (p, u, pass) => { gl.useProgram(p); gl.uniform1i(u.uPass, pass); gl.uniform4f(u.uMap, -region.m, y0, 1 / region.rw, 1 / region.rh); gl.uniform2f(u.uSh, ...sunNow); gl.uniform2f(u.uZ, z0, zr); gl.uniform1f(u.uR, r); gl.uniform2f(u.uF, ...(ball.y > sim[1] && ball.y < sim[3] ? [sim[0], sim[2]] : [-9e5, -8e5])); gl.uniform1f(u.uD, D); gl.uniform4f(u.uV, W / 2, scrollY + H / 2, W / 2, Hc / 2); };
  /* 1: height seen from the sun. 2: height seen from the front, small. 3: the picture. */
  const cast = seen.filter(i => i.cast); gl.clearDepth(1); gl.depthMask(true);
  gl.bindFramebuffer(gl.FRAMEBUFFER, shFB); gl.viewport(0, 0, region.sw, region.sh); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT); use(PD, UD, 1); cast.forEach(i => put(i, UD));
  gl.bindFramebuffer(gl.FRAMEBUFFER, aoFB); gl.viewport(0, 0, region.aw, region.ah); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendEquation(gl.MAX); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.uniform1i(UD.uPass, 2); cast.forEach(i => put(i, UD));
  gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, cv.width, cv.height); gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); use(P, U, 0); gl.uniform1f(U.uFl, flash);
  let a = 0; while (a < walls.length - 1 && Math.max(...edges[a + 1]) < y0) a++; const b = []; for (let i = a; i < walls.length && b.length < 6 && (i === a || Math.min(...edges[i]) < y1); i++) b.push(i);
  gl.uniform1i(U.uN, b.length); gl.uniform4fv(U.uB, b.flatMap(i => [...edges[i], W, 0])); gl.uniform3fv(U.uC, b.flatMap(i => walls[i]));
  const g = glows.filter(q => q.v > 0 && q.p[1] > y0 - 9 * r && q.p[1] < y1 + 9 * r), none = { p: [0, 0, 0], c: [0, 0, 0], v: 0 }; gl.uniform4fv(U.uG, [0, 1].flatMap(i => [...(g[i] || none).p, (g[i] || none).v])); gl.uniform3fv(U.uGc, [0, 1].flatMap(i => (g[i] || none).c));
  gl.disable(gl.BLEND); gl.uniform1i(U.uKind, 0); gl.uniform4f(U.uCol, 1, 1, 1, 1); gl.uniform1f(U.uDim, 1); put({ m: quad, x: 0, y: top, z: 0, s: 1, a: 0, sx: W, sy: Hc, sz: 1, wob: 0 }, U);
  seen.forEach(i => { if (i.flat || i.k === 3) gl.enable(gl.BLEND); else gl.disable(gl.BLEND); gl.uniform1i(U.uKind, i.k); gl.uniform4f(U.uCol, ...i.c, i.al); if (i.k === 2) gl.uniform1f(U.uDim, i.dim); put(i, U); });
  gl.disable(gl.BLEND);
}

/* ---------- the clock ----------
   Scroll says how far the story is. Time says how fast the ball gets there: natural speed, faster when you scroll far ahead.
   A ball in the air always finishes its fall, also when you stop. */
const find = k => { let a = 0, b = steps.length - 1; while (a < b) { const m = (a + b + 1) >> 1; if (steps[m].k0 <= k) a = m; else b = m - 1; } return a; };
const runOn = k => { let j = find(k), g = k; const far = k + .3 * H; for (; j < steps.length; j++) { const s = steps[j]; if (s.must || (s.free && s.k1 <= far && s.f(1)[1] < k + .3 * H && !(steps[j + 1] && steps[j + 1].must && steps[j + 1].f(1)[1] > k + .42 * H))) { g = s.k1; continue; } if (s.free) g = Math.max(g, s.k0 + (s.settle || 0) * (s.k1 - s.k0)); break; } return Math.min(g, END); };

/* ---------- the loop. It sleeps when nothing moves. ---------- */
let raf = 0, last = 0, spent = 0, frames = 0, was = 0, settled = false;
/* too slow? Draw fewer pixels. If that does not help (a 30 fps battery saver, for example), go back to sharp. */
function pace(t) {
  if (settled || t > .4) return; spent += t; if (++frames < 40) return; const avg = spent / frames; spent = frames = 0;
  if (avg < .024) return; if (was && avg > was * .88) { quality = Math.min(1, quality / .8); settled = true; size(); return; }
  if (quality < .55) { settled = true; return; } was = avg; quality *= .8; size();
}
function frame(now) {
  raf = 0; const raw = (now - last) / 1000, dt = clamp(raw || .016, 0, .05); last = now; pace(raw);
  const here = clamp(scrollY + .5 * H, 0, END), before = K;
  if (pushTo) { ask.v = Math.min(1, ask.v + dt * 4); pushTo = Math.min(pushTo + dt * 34 * r, ask.to.k1); if (here >= ask.to.k1 || here < ask.from.k0 - H) pushTo = 0; }
  const goal = Math.max(REDUCE ? here : runOn(here), pushTo);
  if (Math.abs(goal - K) > 1.5 * H) K = goal - Math.sign(goal - K) * .8 * H; 
  if (REDUCE) K = goal; else for (let left = dt, n = 0; left > 1e-5 && K !== goal && n < 40; n++) {
    const up = goal < K, j = find(up ? K - 1e-3 : K), s = steps[j], gap = Math.abs(goal - K), b = gap / (.16 * H), real = (s.k1 - s.k0) / (s.T || 1), v = s.T ? Math.min(real * (1 + b * b), s.must || s.free ? 1e9 : gap * 8 + 20) : gap * 8 + 20;
    const edge = Math.min(gap, up ? Math.max(1e-3, K - s.k0) : Math.max(1e-3, s.k1 - K)), t = Math.min(left, edge / v), d = v * t; left -= t; K = d >= gap - 1e-3 ? goal : up ? K - d : K + d;
  }
  if (!fine && !REDUCE) sunTo[0] = .8 * Math.cos(K * .0009); let lit = false; [0, 1].forEach(i => { const d = sunTo[i] - sunNow[i]; if (Math.abs(d) > .002) { sunNow[i] += d * (1 - Math.exp(-dt * 5)); lit = true; } });
  if (sound) steps.forEach(s => { if (s.at ? !s.quiet : s.hit && !s.quiet) (s.at || [1]).forEach(u => { const q = lerp(s.k0, s.k1, u); if (before < q && K >= q && K - before < H) ding(s); }); if (s.shutter && before < s.k0 && K >= s.k0) tap(); });
  draw(now); const live = glows.some(g => g.v > 0 && Math.abs(g.p[1] - scrollY - H / 2) < H);
  if (K !== goal || lit || hop || (live && !REDUCE)) wake();
}
function wake() { if (!raf && !STILL && !document.hidden) { if (performance.now() - last > 200) last = performance.now(); raf = requestAnimationFrame(frame); } }
/* move the pointer and you move the sun */
const fine = matchMedia('(pointer: fine)').matches && !REDUCE;
if (fine) addEventListener('pointermove', e => { sunTo[0] = clamp(-(e.clientX / innerWidth - .5) * 2.2, -1.1, 1.1); sunTo[1] = clamp(1.25 - e.clientY / innerHeight * .8, .4, 1.25); wake(); }, { passive: true });
addEventListener('scroll', wake, { passive: true }); document.addEventListener('visibilitychange', wake);

/* ---------- sound, off until you ask for it: every landing plays a note ---------- */
let sound = null, count = 0; const TUNE = [0, 7, 4, 9, 12, 7, 16, 14, 9, 12, 4, 7, 2, 9, 7, 14];
function tone(f, v, len, at = 0) { const t = sound.currentTime + at, g = sound.createGain(), o = sound.createOscillator(); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .004); g.gain.exponentialRampToValueAtTime(.0002, t + len); o.connect(g).connect(sound.destination); o.start(t); o.stop(t + len); }
function ding(s) { if (s.bell) { [[1, .16, 3.2], [2.01, .09, 2.4], [2.99, .06, 1.7], [4.2, .04, 1.1]].forEach(([q, v, l]) => tone(523.25 * q, v, l)); return; } const f = 261.63 * Math.pow(2, TUNE[count++ % TUNE.length] / 12); tone(f, .16, .8); tone(f * 3.98, .045, .12); }
const tap = () => { tone(1900, .06, .03); tone(1400, .06, .04, .07); };
const sb = $('#sound'); sb.hidden = false;
sb.addEventListener('click', () => { if (sound) { sound.close(); sound = null; } else { sound = new (window.AudioContext || window.webkitAudioContext)(); tone(523.25, .12, .6); } sb.setAttribute('aria-pressed', !!sound); sb.textContent = sound ? 'Sound on' : 'Sound off'; });
$('.yes').addEventListener('click', () => { if (!ask) return; if (sound) tone(784, .14, .5); pushTo = Math.max(K, ask.from.k0 + 1); wake(); });

try { init(); } catch (e) { console.error(e); root.classList.add('flat'); return; }
cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => { init(); quad = null; items = []; layout(); });
try { layout(); } catch (e) { console.error(e); root.classList.add('flat'); return; }
K = clamp(scrollY + .5 * H, 0, END); let tall = root.scrollHeight, broad = root.clientWidth;
new ResizeObserver(() => { if (root.scrollHeight !== tall || root.clientWidth !== broad) { tall = root.scrollHeight; broad = root.clientWidth; layout(); } }).observe(document.body);
if (document.fonts) document.fonts.ready.then(layout);
/* a small hop now and then, while the dot waits */
if (!REDUCE && !STILL) setInterval(() => { if (scrollY > 30 || document.hidden || hop) return; const t0 = performance.now(), go = () => { const t = (performance.now() - t0) / 620; hop = t < 1 ? .5 * Math.abs(Math.sin(t * PI * 2)) * (1 - t) : 0; wake(); if (t < 1) requestAnimationFrame(go); }; go(); }, 4200);
if (/[?&](still|peek)/.test(location.search)) window.stepAt = k => steps[find(k)];
if (/[?&](still|peek)/.test(location.search)) window.peek = () => ({ K, x: ball.x, y: ball.y, raf: !!raf, sun: [...sunNow], quality, pushTo });
if (STILL) window.dbg = () => ({ steps, r, H, END });
if (STILL) window.shot = (y, sx, sy) => { scrollTo(0, y); K = clamp(scrollY + .5 * H, 0, END); if (sx !== undefined) { sunNow[0] = sx; sunNow[1] = sy; } draw(900); gl.finish(); return [K, ball.x, ball.y, steps.length]; };
})();
