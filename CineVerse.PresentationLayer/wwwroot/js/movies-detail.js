'use strict';

const $ = (sel, ctx = document) => ctx.querySelector(sel);

function initImageFallbacks() {
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName !== 'IMG' || !img.getAttribute('src')) return;
    if (img.closest('.cast-card__portrait, .crew-card__avatar, .director-avatar')) { img.remove(); return; }
    const holder = img.closest('.poster-card__media, .detail-poster, .media-card__thumb, .gallery-item, .detail-hero__media, .player__poster');
    if (holder) holder.classList.add('img-fallback'); else img.style.visibility = 'hidden';
  }, true);
}

function initNavbar() {
  const navbar = $('#site-navbar');
  const collapseEl = $('#primaryNav');
  const update = () => navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  update();
  window.addEventListener('scroll', update, { passive: true });
  collapseEl.addEventListener('show.bs.collapse', () => navbar.classList.add('menu-open'));
  collapseEl.addEventListener('hidden.bs.collapse', () => navbar.classList.remove('menu-open'));
}

document.addEventListener('DOMContentLoaded', () => {
  initImageFallbacks();
  initNavbar();
});
