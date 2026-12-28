'use strict';

// Each new set of results gets its own reveal, including when a filter changes
// without a scroll. Content remains usable if motion or the observer is unavailable.
const motion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = document.getElementById('pointer');
  const heading = document.querySelector('.hero');
  const footer = document.querySelector('footer');
  const list = document.getElementById('entries');
  let cards, nearby;
  function loadImage(img) {
    if (img.dataset.srcset) {
      img.srcset = img.dataset.srcset;
      delete img.dataset.srcset;
    }
    img.src = img.dataset.src;
    delete img.dataset.src;
  }
  // A slow image can finish after its card has entered the viewport.
  list.addEventListener('load', event => {
    if (event.target.matches('.thumb img, .preview img')) event.target.classList.add('ready');
  }, true);
  document.addEventListener('error', event => {
    const img = event.target;
    if (img instanceof HTMLImageElement && img.srcset) img.removeAttribute('srcset');
  }, true);
  window.addEventListener('beforeprint', () => list.querySelectorAll('img[data-src]').forEach(loadImage));
  function reveal(records, observer) {
    for (const {target, isIntersecting, intersectionRatio} of records) {
      if (!isIntersecting || intersectionRatio < observer.thresholds[0]) continue;
      observer.unobserve(target);
      target.classList.replace('pending', 'arrived');
    }
  }
  function observe(observer, target) {
    target.classList.add('pending');
    observer.observe(target);
  }
  function watchList(filterChange) {
    cards?.disconnect();
    nearby?.disconnect();
    list.classList.toggle('filtered',filterChange);
    if (list.classList.contains('story')) {
      if (window.IntersectionObserver && !reduced.matches) {
        cards = new IntersectionObserver(reveal);
        for (const video of list.querySelectorAll('.home-feature')) observe(cards,video);
        if (!footer.classList.contains('arrived')) observe(cards,footer);
      } else footer.classList.remove('pending');
      return;
    }
    if (!window.IntersectionObserver) return;
    // Preload one short distance ahead, independent of animation preferences.
    // Observe the frame itself so content-visibility can skip its children.
    nearby = new IntersectionObserver((records, observer) => {
      for (const {target, isIntersecting} of records) {
        if (!isIntersecting || !target.isConnected) continue;
        observer.unobserve(target);
        const img = target.querySelector('img[data-src]');
        if (img) loadImage(img);
      }
    }, {rootMargin:list.classList.contains('grid') ? '160px 0px' : '240px 0px'});
    const animate = !reduced.matches;
    if (animate) cards = new IntersectionObserver(reveal, {rootMargin:'24px 0px'});
    for (const item of list.children) {
      const revealLater = animate && (item!==list.firstElementChild || filterChange || !item.classList.contains('entry'));
      if (revealLater) observe(cards, item);
      else if (animate) item.classList.add('arrived');
      const thumb = item.querySelector('.thumb, .preview');
      if (!thumb) continue;
      if (thumb.querySelector('img[data-src]')) nearby.observe(thumb);
      if (revealLater) observe(cards, thumb);
      else if (animate) thumb.classList.add('arrived');
    }
    if (animate && !footer.classList.contains('arrived')) observe(cards, footer);
  }
  function moveUnderline(group, key) {
    if (reduced.matches) return;
    const from = group.querySelector('[aria-pressed="true"]');
    const to = group.querySelector('[data-filter="'+key+'"]');
    if (!from || !to || !to.offsetWidth) return;
    const sameRow = from.offsetTop===to.offsetTop;
    to.style.setProperty('--line-x', (sameRow ? from.offsetLeft-to.offsetLeft : 0)+'px');
    to.style.setProperty('--line-scale', sameRow ? from.offsetWidth/to.offsetWidth : 0);
  }
  function enterPanel(node, direction=0) {
    if (reduced.matches || !node.animate) return;
    for (const effect of node.getAnimations()) effect.cancel();
    const start = direction ? 'translateX('+direction*26+'px)' : 'translateY(12px)';
    node.animate([{opacity:.4,transform:start},{opacity:1,transform:'none'}],
      {duration:320,easing:'cubic-bezier(.2,.7,.2,1)'});
  }
  function replayHeading() {
    if (reduced.matches || !heading.animate) return;
    for (const node of heading.children) {
      for (const animation of node.getAnimations()) animation.cancel();
      const x = node === heading.firstElementChild ? -24 : 24;
      node.animate([{opacity:0,transform:'translateX('+x+'px)'},{opacity:1,transform:'none'}],
        {duration:520, easing:'cubic-bezier(.165,.84,.44,1)'});
    }
  }
  // Wait for real mouse coordinates before showing the ring.
  let x, y, tx, ty, frame;
  function follow() {
    const ease = reduced.matches ? 1 : .5;
    x += (tx-x) * ease;
    y += (ty-y) * ease;
    pointer.style.transform = 'translate3d('+x+'px,'+y+'px,0)';
    frame = Math.abs(tx-x)+Math.abs(ty-y)>0.25 ? requestAnimationFrame(follow) : 0;
  }
  function hide() {
    pointer.classList.remove('visible');
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function trackPointer(event) {
    if (reduced.matches || event.pointerType !== 'mouse' ||
        event.clientX >= document.documentElement.clientWidth ||
        event.clientY >= document.documentElement.clientHeight) {
      hide();
      return;
    }
    tx = event.clientX;
    ty = event.clientY;
    if (!pointer.hasAttribute('data-tracked')) pointer.setAttribute('data-tracked','');
    if (!pointer.classList.contains('visible')) {
      x = tx;
      y = ty;
      pointer.classList.add('visible');
    }
    if (!frame) follow();
  }
  document.addEventListener('pointermove', trackPointer, {passive:true});
  document.addEventListener('pointerdown', trackPointer, {passive:true});
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('resize', hide);
  document.addEventListener('pointercancel', hide);
  // A modal is painted above the rest of the document, including fixed layers.
  const dialog = document.getElementById('viewer');
  new MutationObserver(() => {
    (dialog.open ? dialog : document.body).append(pointer);
  }).observe(dialog, {attributes:true, attributeFilter:['open']});
  reduced.addEventListener('change', () => {
    hide();
    if (!reduced.matches) return;
    cards?.disconnect();
    for (const node of document.querySelectorAll('.pending')) node.classList.remove('pending');
    for (const effect of document.getAnimations()) effect.cancel();
  });
  return {watchList, loadImage, replayHeading, moveUnderline, enterPanel, scrollBehavior:()=>reduced.matches?'instant':'smooth'};
})();
