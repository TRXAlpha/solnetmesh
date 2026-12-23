/* Shared helpers for the project pages: drop-in media slots, a photo viewer, tabs and scroll reveal. */
const ICON = {
  back: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>',
  next: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>',
  out: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z"/></svg>',
  close: '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/></svg>',
};
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* A photo that falls back to a labelled slot until the file exists. Drop the file at `src` and it shows up. */
function media(src, label, { ratio = '4/3', zoom = true, group = '' } = {}) {
  return `<div class="media${zoom ? ' zoom' : ''}" style="aspect-ratio:${ratio}" data-src="${esc(src)}" data-cap="${esc(label)}" data-group="${esc(group)}">
    <img src="${esc(src)}" alt="${esc(label)}" loading="lazy" onerror="this.parentNode.classList.add('missing')">
    <div class="slot"><b>Add photo: ${esc(label)}</b><code>${esc(src)}</code></div></div>`;
}

/* Photo viewer: clicking any zoomable, loaded .media opens it with its group as the browse set. */
const LB = (() => {
  const el = document.createElement('div');
  el.className = 'lb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Photo viewer');
  el.innerHTML = `<div class="stage"><img alt=""></div><div class="lb-bar"><span class="lb-cap"></span><div class="ctl">
    <button class="icon-btn" data-a="prev" aria-label="Previous photo">${ICON.back}</button>
    <button class="icon-btn" data-a="next" aria-label="Next photo">${ICON.next}</button>
    <button class="icon-btn" data-a="close" aria-label="Close photo viewer">${ICON.close}</button></div></div>`;
  let list = [], i = 0, last = null;
  const set = n => { i = (n + list.length) % list.length; const m = list[i]; const img = el.querySelector('img'); img.src = m.dataset.src; img.alt = m.dataset.cap; el.querySelector('.lb-cap').textContent = m.dataset.cap; };
  const open = m => {
    const g = m.dataset.group; list = g ? [...document.querySelectorAll(`.media.zoom:not(.missing)[data-group="${g}"]`)] : [m];
    last = document.activeElement; set(list.indexOf(m)); el.classList.add('open'); document.body.style.overflow = 'hidden'; el.querySelector('[data-a=close]').focus();
  };
  const close = () => { el.classList.remove('open'); document.body.style.overflow = ''; last && last.focus(); };
  el.addEventListener('click', e => { const a = e.target.closest('[data-a]')?.dataset.a; if (a === 'prev') set(i - 1); if (a === 'next') set(i + 1); if (a === 'close' || e.target === el) close(); });
  addEventListener('keydown', e => {
    if (!el.classList.contains('open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') set(i + 1); if (e.key === 'ArrowLeft') set(i - 1);
    if (e.key === 'Tab') { const f = [...el.querySelectorAll('button')]; const k = f.indexOf(document.activeElement); e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  document.addEventListener('click', e => { const m = e.target.closest('.media.zoom'); if (m && !m.classList.contains('missing')) open(m); });
  document.addEventListener('keydown', e => { const m = e.target.closest && e.target.closest('.media.zoom'); if (m && (e.key === 'Enter' || e.key === ' ') && !m.classList.contains('missing')) { e.preventDefault(); open(m); } });
  document.addEventListener('DOMContentLoaded', () => document.body.appendChild(el));
  return { open };
})();

/* Make loaded zoomable media keyboard-reachable once they are in the DOM. */
function armMedia(root = document) {
  root.querySelectorAll('.media.zoom').forEach(m => { m.tabIndex = 0; m.setAttribute('role', 'button'); m.setAttribute('aria-label', 'Open photo: ' + m.dataset.cap);
    m.querySelector('img').addEventListener('error', () => { m.removeAttribute('tabindex'); m.removeAttribute('role'); m.setAttribute('aria-label', 'Missing photo: ' + m.dataset.cap); }); });
}

/* Tabs: role=tablist with buttons [data-tab] controlling [data-panel]. Arrow keys move between tabs. */
function tabs(list, onChange) {
  const btns = [...list.querySelectorAll('[role=tab]')];
  const select = (b, focus) => { btns.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }); if (focus) b.focus(); onChange && onChange(b); };
  btns.forEach((b, k) => { b.onclick = () => select(b); b.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); select(btns[(k + (e.key === 'ArrowRight' ? 1 : -1) + btns.length) % btns.length], true); } }; });
  select(btns[0]);
}

function reveal() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
}
