'use strict';

const $ = selector => document.querySelector(selector);
const photos = [...document.querySelectorAll('.photo')];
const filters = [...document.querySelectorAll('nav button')];
const dialog = $('dialog');
const stage = $('.stage');
const image = $('#image');
const active = new Map();
let selection = photos;
let index = 0;
let loading;
let width, height, scale, x, y;
let gesture;
let backdropTap = false;

const nav = $('nav');
function updateEdges() {
  nav.classList.toggle('more-left', nav.scrollLeft > 2);
  nav.classList.toggle('more-right', nav.scrollWidth - nav.clientWidth - nav.scrollLeft > 2);
}
nav.addEventListener('scroll', updateEdges, {passive: true});
new ResizeObserver(updateEdges).observe(nav);
for (const tab of filters) {
  tab.addEventListener('click', () => {
    const group = tab.dataset.filter;
    for (const button of filters) button.setAttribute('aria-pressed', button === tab);
    for (const photo of photos.slice(1)) {
      photo.hidden = group !== '0' && photo.dataset.group !== group;
    }
    if (nav.getBoundingClientRect().top <= 0) nav.scrollIntoView();
    nav.scrollLeft = tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2;
  });
}
nav.hidden = false;

for (const photo of photos) {
  photo.addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || event.button) return;
    if (typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    // The cover starts a tour through all photos. A filtered grid stays in its section.
    selection = photo === photos[0] || filters[0].getAttribute('aria-pressed') === 'true'
      ? photos : photos.filter(item => !item.hidden && item !== photos[0]);
    dialog.showModal();
    show(selection.indexOf(photo));
  });
}

function show(next) {
  index = (next + selection.length) % selection.length;
  const photo = selection[index];
  $('#counter').textContent = (index + 1) + ' / ' + selection.length;
  $('#caption').textContent = photo.dataset.name;
  $('#original').href = photo.href;
  $('#error').hidden = true;
  image.alt = photo.dataset.name;
  image.src = photo.querySelector('img').src;
  active.clear();
  gesture = null;
  fit();

  // Keep the preview in place while decoding. Ignore stale loads after a fast switch.
  if (loading) loading.removeAttribute('src');
  const full = new Image();
  loading = full;
  full.src = photo.href;
  full.decode().then(() => {
    if (loading === full) image.src = full.src;
  }).catch(() => {
    if (loading === full) $('#error').hidden = false;
  });
}

const clamp = (value, limit) => Math.min(limit, Math.max(-limit, value));

function render() {
  x = clamp(x, Math.max(0, (width * scale - stage.clientWidth) / 2));
  y = clamp(y, Math.max(0, (height * scale - stage.clientHeight) / 2));
  image.style.transform = 'translate(-50%, -50%) translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
  stage.classList.toggle('panning', scale > 1);
  $('#scale').textContent = Math.round(scale * 100) + '%';
  $('#out').disabled = scale <= 1;
  $('#in').disabled = scale >= 6;
}

function fit() {
  if (!dialog.open) return;
  const thumb = selection[index].querySelector('img');
  const ratio = thumb.getAttribute('width') / thumb.getAttribute('height');
  width = Math.min(stage.clientWidth, stage.clientHeight * ratio);
  height = width / ratio;
  image.style.width = width + 'px';
  image.style.height = height + 'px';
  scale = 1;
  x = y = 0;
  render();
}

// Keep the point under the cursor or the midpoint of two fingers stationary.
function zoom(factor, cx = 0, cy = 0) {
  const next = Math.min(6, Math.max(1, scale * factor));
  x = cx - (cx - x) * next / scale;
  y = cy - (cy - y) * next / scale;
  scale = next;
  render();
}

function point(event) {
  const rect = stage.getBoundingClientRect();
  return {x: event.clientX - rect.left - rect.width / 2, y: event.clientY - rect.top - rect.height / 2};
}

$('#prev').onclick = () => show(index - 1);
$('#next').onclick = () => show(index + 1);
$('#dismiss').onclick = () => dialog.close();
$('#in').onclick = () => zoom(1.5);
$('#out').onclick = () => zoom(1/1.5);
$('#scale').onclick = fit;
dialog.addEventListener('close', () => {
  if (loading) loading.removeAttribute('src');
  loading = null;
  image.removeAttribute('src');
  active.clear();
  gesture = null;
});
document.addEventListener('keydown', event => {
  if (!dialog.open) return;
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  switch (event.key) {
    case 'ArrowLeft': show(index - 1); break;
    case 'ArrowRight': show(index + 1); break;
    case '+': case '=': zoom(1.5); break;
    case '-': zoom(1/1.5); break;
    case '0': fit(); break;
    default: return;
  }
  event.preventDefault();
});
new ResizeObserver(fit).observe(stage);
stage.addEventListener('wheel', event => {
  event.preventDefault();
  const p = point(event);
  zoom(Math.exp(-clamp(event.deltaY * (event.deltaMode ? 30 : 1), 140) * .0025), p.x, p.y);
}, {passive: false});
stage.addEventListener('dblclick', event => {
  const p = point(event);
  if (scale === 1) zoom(2, p.x, p.y);
  else fit();
});

function pinch() {
  const [a, b] = active.values();
  return {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))};
}

stage.addEventListener('pointerdown', event => {
  if (event.button !== 0 || active.size >= 2) return;
  backdropTap = false;
  stage.setPointerCapture(event.pointerId);
  const p = point(event);
  active.set(event.pointerId, p);
  gesture = active.size === 1 ? {start: p, backdrop: event.target === stage} : null;
});
stage.addEventListener('pointermove', event => {
  const last = active.get(event.pointerId);
  if (!last) return;
  const before = active.size === 2 ? pinch() : null;
  const p = point(event);
  active.set(event.pointerId, p);
  if (before) {
    const after = pinch();
    x += after.x - before.x;
    y += after.y - before.y;
    zoom(after.distance / before.distance, after.x, after.y);
  } else if (scale > 1) {
    x += p.x - last.x;
    y += p.y - last.y;
    render();
  }
});
stage.addEventListener('pointerup', event => {
  if (!active.delete(event.pointerId) || !gesture) return;
  const p = point(event);
  const dx = p.x - gesture.start.x;
  const dy = p.y - gesture.start.y;
  backdropTap = gesture.backdrop && Math.hypot(dx, dy) < 6;
  if (scale === 1 && Math.abs(dx) > Math.max(44, Math.abs(dy) * 1.4)) show(index - Math.sign(dx));
  gesture = null;
});
// Wait for click so the synthesized touch click cannot reach the gallery behind the dialog.
stage.addEventListener('click', () => {
  if (backdropTap) dialog.close();
  backdropTap = false;
});
stage.addEventListener('pointercancel', event => {
  active.delete(event.pointerId);
  gesture = null;
});
