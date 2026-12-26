/* The photos: [file, collection, width / height, large?, "focal aperture shutter iso", caption] */
const PHOTOS = [
  ["dsc_0178",0,1.78,1,"55 4.5 1/2500 100","Formation pass, coloured smoke writing across the sky."],
  ["dsc_0359",0,1.78,1,"55 4.5 1/2000 100",""],
  ["dsc_0438",0,1.78,0,"55 4.5 1/2000 100",""],
  ["dsc_0447",0,1.78,0,"55 4.5 1/2000 100",""],
  ["dsc_0567",0,1.78,1,"180 5 1/2000 100",""],
  ["dsc_0640",0,1.51,0,"135 4.8 1/2000 100",""],
  ["dsc_0641",0,1.51,0,"135 4.8 1/2000 100",""],
  ["dsc_0863",0,1.51,1,"180 5 1/2000 100","Crossing paths, two smoke trails cutting a dark blue sky."],
  ["dsc_0864",0,1.51,0,"135 4.8 1/2000 100",""],
  ["dsc_0952",0,1.78,1,"155 5 1/2500 100",""],
  ["dsc_0576",1,1.51,0,"55 4.5 1/2000 100","White-and-red jet waiting behind the crowd line."],
  ["dsc_0330",1,1.51,0,"170 5.6 1/1600 100","Aerobatic jet on the ground between sorties."],
  ["dsc_0348",1,1.51,0,"300 5.6 1/1600 100",""],
  ["dsc_0574",1,1.51,0,"270 5.6 1/2000 100",""],
  ["dsc_0594",1,1.51,0,"280 5.6 1/2000 100",""],
  ["dsc_0616",1,1.51,0,"116 5.6 1/2000 100",""],
  ["dsc_0635",1,1.51,0,"55 4.5 1/2000 100",""],
  ["dsc_0784",1,1.51,0,"68 20 1/50 100",""],
  ["dsc_0827",1,1.51,0,"240 5.3 1/2000 100",""],
  ["dsc_0834",1,1.51,0,"300 5.6 1/2000 100",""],
  ["dsc_0870",1,1.51,0,"65 4.5 1/2000 100",""],
  ["dsc_0928",1,1.51,0,"62 4.5 1/2000 100",""],
  ["dsc_0930",1,1.51,0,"62 4.5 1/2000 100",""],
  ["dsc_0753",2,0.66,0,"270 5.6 1/2000 100","Smoke team stacked vertically in grey air."],
  ["dsc_0698",2,1.78,0,"65 4.5 1/2000 100",""],
  ["dsc_0703",2,1.78,0,"165 5 1/2000 100",""],
  ["dsc_0707",2,1.51,0,"165 5 1/2000 100",""],
  ["dsc_0718",2,1.51,0,"300 5.6 1/2000 100",""],
  ["dsc_0746",2,1.78,0,"55 5 1/2000 100",""],
  ["dsc_0747",2,1.51,0,"55 5 1/2000 100",""],
  ["dsc_0768",2,0.66,0,"120 4.8 1/2000 100",""],
  ["sony-dsc01144",3,1.5,1,"9 2 1/125 3200","Fireworks finale over the airfield."],
  ["dsc_0240",3,1.51,0,"210 5.3 1/2500 100","Night silhouette, one navigation light holding the frame."],
  ["dsc_0269",3,1.51,0,"300 5.6 1/2500 100",""],
  ["dsc_0275",3,1.51,0,"220 5.3 1/2500 100",""],
  ["dsc_0277",3,1.51,0,"220 5.3 1/2500 100",""],
  ["dsc_0344",3,1.51,0,"55 4.5 1/3200 100",""],
  ["sony-dsc01102",3,1.5,0,"9 5.6 2s 125",""],
  ["sony-dsc01113",3,1.5,1,"20 2.8 1/125 3200",""],
  ["sony-dsc01118",3,1.5,0,"9 2.2 1/125 3200",""],
  ["sony-dsc01146",3,1.5,0,"9 1.8 1/125 3200",""],
  ["sony-dsc00048",4,1.5,1,"26 2.8 1/125 125",""],
  ["sony-dsc00107",4,1.5,0,"26 2.8 1/400 2000",""],
  ["sony-dsc00179",4,1.5,0,"26 2.8 1/200 2000",""],
  ["sony-dsc00128",4,1.5,0,"26 2.8 1/320 2500",""],
  ["sony-dsc00108",4,1.5,0,"26 2.8 1/400 2000",""],
  ["sony-dsc00047",4,1.5,0,"26 2.8 1/125 160",""],
  ["sony-dsc00037",4,1.5,0,"26 3.5 1/1000 125",""],
  ["sony-dsc00049",4,1.5,0,"26 2.8 1/125 160",""]
];
const SETS = ['In the air', 'On the ground', 'Rotors and ropes', 'After dark', 'Empire of the Sun'];
const INFO = {}, wallEl = document.querySelector('#wall');
PHOTOS.forEach(([id, set, r, big, ex, cap]) => {
  const [mm, f, sh, iso] = ex.split(' '), text = cap || (set === 4 ? 'Empire of the Sun at Arenele Romane.' : set === 3 ? 'BIAS 2026, after dark.' : 'Bucharest International Air Show, 2026.');
  INFO[id] = [text, id.startsWith('sony') ? 'Sony RX100 III' : 'Nikon D5100', mm + 'mm', 'f/' + f, sh, iso];
  const b = document.createElement('button'); b.type = 'button'; b.dataset.photo = id; b.dataset.c = set; b.style.cssText = `--r:${r};--k:${big ? 1.55 : 1}`;
  b.innerHTML = `<img src="photos/${id}-edited.jpg" width="720" height="${Math.round(720 / r)}" loading="lazy" alt="">`; b.firstChild.alt = text; wallEl.append(b);
});
document.querySelector('.filters').innerHTML = `<button type="button" data-f="" aria-pressed="true">All ${PHOTOS.length}</button>` + SETS.map((s, i) => `<button type="button" data-f="${i}" aria-pressed="false">${s}</button>`).join('');

/* photo filter and viewer */
(() => {
const $ = s => document.querySelector(s), wall = $('#wall'), all = [...wall.children], view = $('#view');
document.querySelectorAll('.filters button').forEach((b, _, bs) => b.onclick = () => {
  bs.forEach(x => x.setAttribute('aria-pressed', x === b)); all.forEach(p => p.hidden = !!b.dataset.f && p.dataset.c !== b.dataset.f); });
let list = [], i = 0;
function show(n) { i = (n + list.length) % list.length; const id = list[i], x = INFO[id], im = $('#v-img'); im.src = `photos/${id}-edited.jpg`; im.alt = x[0];
  $('#v-cap').textContent = x[0]; $('#v-exif').textContent = `${x[1]}, ${x[2]}, ${x[3]}, ${x[4]}${x[4].endsWith('s') ? '' : ' s'}, ISO ${x[5]}`; }
document.addEventListener('click', e => { const b = e.target.closest('[data-photo]'); if (!b) return; const shown = all.filter(p => !p.hidden).map(p => p.dataset.photo), id = b.dataset.photo;
  list = shown.includes(id) ? shown : all.map(p => p.dataset.photo); show(list.indexOf(id)); view.showModal(); });
$('#v-prev').onclick = () => show(i - 1); $('#v-next').onclick = () => show(i + 1); $('#v-close').onclick = () => view.close();
view.addEventListener('click', e => { if (e.target === view) view.close(); });
view.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
let sx = null; const im = $('#v-img'); im.addEventListener('pointerdown', e => { sx = e.clientX; e.preventDefault(); }); im.addEventListener('pointerup', e => { if (sx === null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 40) show(i + (d < 0 ? 1 : -1)); });
})();
