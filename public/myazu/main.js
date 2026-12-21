'use strict';
const byId = id => document.getElementById(id);
const gallery = byId('gallery');
// Reuse the single original photo, including in the offline HTML and gallery.
const plate = document.querySelector('.plate');
const table = plate.querySelector('.table-photo');
const board = plate.querySelector('.plate-brown');
function assembleTable() {
  for (const layer of ['plate-wood', 'plate-rim', 'plate-turn']) {
    const copy = table.cloneNode(true);
    copy.classList.add(layer);
    copy.querySelector('img').alt = '';
    board.append(copy);
  }
  plate.classList.add('assembled');
}
const dish = table.querySelector('img');
if (dish.complete) assembleTable();
else dish.addEventListener('load', assembleTable, { once: true });
const shots = [
  ['restaurant', 'The dining room', '.interior'],
  ['dish', 'Seasonal ingredients', '.plate img'],
  ['chef', 'Inside the kitchen', '.chef img']
];
let current = 0;
function showPhoto(index) {
  current = (index + shots.length) % shots.length;
  const [name, title, selector] = shots[current];
  const photo = byId('photo');
  const original = document.querySelector(selector);
  photo.src = original.src;
  photo.alt = original.alt;
  photo.className = name;
  byId('caption').textContent = title + '  ·  ' + (current + 1) + ' / ' + shots.length;
}
document.querySelectorAll('[data-gallery]').forEach(button => {
  button.addEventListener('click', () => {
    if (byId('story').open) byId('story').close();
    showPhoto(Number(button.dataset.gallery));
    gallery.showModal();
  });
});
byId('prev').onclick = () => showPhoto(current - 1);
byId('next').onclick = () => showPhoto(current + 1);
gallery.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') showPhoto(current + 1);
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
});
let swipeStart;
gallery.addEventListener('touchstart', e => { swipeStart = e.touches[0].clientX; }, {passive:true});
gallery.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - swipeStart;
  if (Math.abs(dx) > 55) showPhoto(current - Math.sign(dx));
});
byId('read-story').onclick = () => byId('story').showModal();
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    const b = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < b.left || event.clientX > b.right ||
      event.clientY < b.top || event.clientY > b.bottom)) dialog.close();
  });
});

// The portfolio demo deliberately has no request, storage or analytics path.
const contact = byId('contact');
const form = byId('reservation');
const review = byId('review');
contact.oninput = () => contact.setCustomValidity('');
form.onsubmit = event => {
  event.preventDefault();
  const value = contact.value.trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const phone = /^\+?[0-9]{7,15}$/.test(value.replace(/[\s().-]/g, ''));
  if (!email && !phone) {
    contact.setCustomValidity('Enter a phone number or a valid email address.');
    contact.reportValidity();
    return;
  }
  byId('summary').textContent = [byId('location').value, byId('guests').value, value].join(' · ');
  review.showModal();
};
review.querySelector('.edit').onclick = () => review.close();
review.onclose = () => { byId('summary').textContent = ''; };
byId('done').onclick = () => {
  review.close();
  form.reset();
  byId('location').focus();
};

// Each canopy panel hinges about the gold cap in the 138 × 133 SVG.
// Adjacent panels share a moving rib, so they meet throughout the opening.
function prepareParasol(root) {
  const fabric = root.querySelector('.silk');
  const shaft = root.querySelector('.shaft');
  const hub = root.querySelector('.hub');
  const ray = (angle, radius) => {
    const radians = angle * Math.PI / 180;
    return [Math.sin(radians) * radius, Math.cos(radians) * radius];
  };
  const angles = [-44, -17.4, 1.65, 21.1, 44.6, 66.7, 99];
  const lengths = [74, 64, 56, 54, 54, 56, 61];
  const point = angle => {
    const [x, y] = ray(angle, 110);
    return (62 + x) / 138 * 100 + '% ' + (33 + y) / 133 * 100 + '%';
  };
  const panels = angles.slice(1).map((angle, i) => {
    const panel = fabric.cloneNode();
    panel.style.clipPath = 'polygon(44.93% 24.81%, ' +
      point(angles[i] - .55) + ', ' + point(angle + .55) + ')';
    fabric.before(panel);
    return panel;
  });
  fabric.remove();
  const openRibs = angles.map((a, i) => ray(a, lengths[i]));
  function setOpening(progress) {
    shaft.style.transform = 'rotate(' + (-14.5 * (1 - progress)) + 'deg)';
    hub.style.transform = 'translate(' + (-3.3 * (1 - progress)) + '%, ' + (4 * (1 - progress)) + '%)';
    const ribs = angles.map((angle, i) => {
      const folded = -29 + i * 2;
      return ray(folded + (angle - folded) * progress, 68 + (lengths[i] - 68) * progress);
    });
    panels.forEach((panel, i) => {
      // Map the two original edge vectors to their current positions.
      const [a, b] = openRibs[i], [c, d] = openRibs[i + 1];
      const [x, y] = ribs[i], [u, v] = ribs[i + 1];
      const det = a * d - b * c;
      const matrix = [(x*d-u*b)/det, (y*d-v*b)/det, (a*u-c*x)/det, (a*v-c*y)/det, 0, 0];
      panel.style.transform = 'matrix(' + matrix.join(',') + ')';
    });
  }
  setOpening(0);
  return function openParasol() {
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, Math.max(0, (now - start - 110) / 1320));
      // Ease out of the folded position, then let the ribs settle under tension.
      const p = t < .82 ? 1.022 * (1 - Math.cos(Math.PI * t / .82)) / 2
        : 1 + .011 * (1 + Math.cos(Math.PI * (t - .82) / .18));
      setOpening(p);
      if (t < 1) requestAnimationFrame(tick);
      else root.classList.remove('staged');
    }
    requestAnimationFrame(tick);
  };
}

function stageIllustrations() {
  if (!('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pagoda = document.querySelector('.pagoda');
  const parasol = document.querySelector('.parasol');
  const openParasol = prepareParasol(parasol);
  const play = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio < .55) continue;
      const art = entry.target;
      play.unobserve(art);
      if (art === parasol) openParasol();
      else art.classList.add('building');
    }
  }, {threshold: .55});
  for (const art of [pagoda, parasol]) {
    art.classList.add('staged');
    play.observe(art);
  }
}
stageIllustrations();
