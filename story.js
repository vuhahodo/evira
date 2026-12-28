'use strict';

// One copy of each chapter and its illustration, in reading order on every device.
const storyView = (() => {
  const sizes = '(max-width:991px) 96vw, (min-width:1440px) 800px, 51vw';
  const screenNumbers = {problem:[6], action:[7,4], creation:[10,11], next:[2]};
  const ordinal = i => String(i+1).padStart(2,'0');
  let controller;

  function timeline() {
    return `<ol class="story-dates">${['pisi','apisi','surf','dnes','siec'].map(id => {
      const item = stories.find(s => s.id===id);
      const [day,month] = item.date.split('.');
      const event = id==='dnes' ? tr('Được chọn ươm tạo','Selected for incubation') : t(item.prize);
      return `<li><a href="#${id}" aria-haspopup="dialog"><time datetime="2026-${month}-${day}">${day}.${month}</time>
        <strong>${id.toUpperCase()}</strong><span>${event}</span>${arrow}</a></li>`;
    }).join('')}</ol>`;
  }

  function links(slug) {
    if (slug==='science') return storyStudies();
    if (slug==='recognition') return timeline();
    if (slug==='team') {
      const names = advisors.map(([name]) => tr('TS. ','Dr. ')+name).join(' · ');
      return `<p class="story-advisors">${names}</p>
        <a class="out" href="#about">${tr('Gặp gỡ đội ngũ EVIRA','Meet the EVIRA team')} ${arrow}</a>`;
    }
    const demos = screenNumbers[slug].map((number, i) => `<a href="rd#demo/${number}" class="related-demo" aria-haspopup="dialog">
      ${slug==='action' ? `<time>${i?'00:06':'00:00'}</time>` : screenIcon}${t(screens[number-1].title)}${arrow}</a>`).join('');
    const end = slug==='next' ? `<div class="story-end">${pitchLink()}<a class="out" href="#all">${tr('Trang chủ','Home')} ${arrow}</a></div>` : '';
    return `<div class="story-links">${demos}</div>${end}`;
  }

  function illustration(slug, caption) {
    if (slug==='science') return storyStudyVisual();
    if (slug==='problem') {
      // Frame the two original thumbnails in the library. The link opens the entire screenshot.
      const image = `<img src="assets/${screens[5].file}" width="1600" height="832" alt="" fetchpriority="high">`;
      return `<a class="story-pair related-demo" href="rd#demo/6" aria-label="${caption}" aria-haspopup="dialog">
        <span>${image}<b>${tr('Chữ trên khung hình','On-screen text')}</b></span>
        <span>${image}<b>${tr('Cận cảnh sản phẩm','Product close-up')}</b></span>
      </a>`;
    }
    const numbers = screenNumbers[slug];
    if (!numbers) {
      const award = slug==='recognition';
      return `<a class="story-photo" href="#${award?'apisi':'youth'}" aria-label="${caption}" aria-haspopup="dialog">
        ${previewImage(award?'APISI.jpg':'press/evira-pitch.jpg',sizes)}
      </a>`;
    }
    return numbers.map(number => {
      const shot = screens[number-1];
      return `<a class="story-shot related-demo" href="rd#demo/${number}" aria-label="${t(shot.title)}" aria-haspopup="dialog">
        ${previewImage(shot.file,sizes)}
      </a>`;
    }).join('');
  }

  function markup() {
    const chaptersOnHome = narrativeChapters.filter(c=>c.slug!=='recognition');
    const index = chaptersOnHome.map(({slug,label},i) =>
      `<a href="#story/${slug}"><span>${ordinal(i)}</span>${t(label)}</a>`).join('');
    const chapters = chaptersOnHome.map(({slug,label,title,body,caption},i) => `
      <section class="story-chapter" data-slug="${slug}" aria-labelledby="chapter-${slug}">
        <div class="story-kicker"><b>${ordinal(i)}</b>${t(label)}</div>
        <h2 id="chapter-${slug}">${t(title)}</h2>
        <p class="story-body">${t(body)}</p>
        ${links(slug)}
      </section>
      <figure class="story-frame" data-slug="${slug}">
        <div class="story-visual-inner">${illustration(slug,t(caption))}</div>
        <figcaption>${t(caption)}</figcaption>
      </figure>`).join('');
    return `<div id="story-index" role="navigation" aria-label="${tr('Các chương','Story chapters')}">${index}</div>
      <div class="story-layout" style="--chapter-count:${chaptersOnHome.length}">${chapters}</div>`;
  }

  function mount(resume) {
    const list = el('entries');
    list.innerHTML = '<h2 class="lab-heading">Our Story</h2><div class="story-content">'+markup()+'</div>';
    el('status').textContent = 'Our Story · 2 videos';
    const chapters = [...list.querySelectorAll('.story-chapter')];
    const index = el('story-index');
    const steps = [...index.children];
    const frames = chapters.map(chapter => chapter.nextElementSibling);
    let active = -1, raf = 0, nearby;

    const load = frame => frame.querySelectorAll('img[data-src]').forEach(motion.loadImage);
    if (window.IntersectionObserver) {
      nearby = new IntersectionObserver(records => {
        for (const {target,isIntersecting} of records) {
          if (!isIntersecting || !target.isConnected) continue;
          load(target.nextElementSibling);
          nearby.unobserve(target);
        }
      },{rootMargin:'280px 0px'});
      chapters.forEach(chapter=>nearby.observe(chapter));
    } else frames.forEach(load);

    function select(i) {
      if (active===i) return;
      active=i;
      load(frames[i]);
      steps.forEach((step,j) => {
        if (i===j) step.setAttribute('aria-current','step');
        else step.removeAttribute('aria-current');
        chapters[j].classList.toggle('is-active',i===j);
        frames[j].classList.toggle('is-active',i===j);
      });
      const left = steps[i].offsetLeft - (index.clientWidth-steps[i].offsetWidth)/2;
      if (index.scrollWidth>index.clientWidth) index.scrollTo({left, behavior:motion.scrollBehavior()});
    }
    function sync() {
      raf=0;
      if (viewer.open) return;
      const line = Math.min(innerHeight*.41,420);
      let current = 0;
      for (let i=1;i<chapters.length;i++) {
        if (chapters[i].getBoundingClientRect().top>line) break;
        current=i;
      }
      if (scrollY+innerHeight>=document.documentElement.scrollHeight-2) current=chapters.length-1;
      select(current);
    }
    function schedule() {
      if (!raf) raf=requestAnimationFrame(sync);
    }
    // Returning from a shorter page (e.g. Team) can clamp native scroll restoration.
    // Keep the offset relative to the chapter, even if the window has since resized.
    function remember() {
      const chapter=chapters[active];
      const offset=chapter.getBoundingClientRect().top-index.getBoundingClientRect().height;
      const storyChapter={slug:chapter.dataset.slug,offset};
      history.replaceState({...history.state, storyChapter},'');
    }
    function jump(slug, animate=false, offset=0) {
      const i=chapters.findIndex(chapter=>chapter.dataset.slug===slug);
      if (i<0) return;
      const top=scrollY+chapters[i].getBoundingClientRect().top-index.getBoundingClientRect().height-offset;
      if (!animate) select(i);
      window.scrollTo({top,behavior:animate ? motion.scrollBehavior() : 'instant'});
      schedule();
    }
    addEventListener('scroll',schedule,{passive:true});
    addEventListener('resize',schedule);
    controller={jump, remember, destroy() {
      cancelAnimationFrame(raf);
      nearby?.disconnect();
      removeEventListener('scroll',schedule);
      removeEventListener('resize',schedule);
      return active>0 ? chapters[active].dataset.slug : null;
    }};
    if (resume) jump(resume);
    else sync();
  }
  function unmount() {
    const resume=controller?.destroy();
    controller=null;
    return resume;
  }
  return {mount,unmount,remember:()=>controller?.remember(),jump:(...args)=>controller?.jump(...args)};
})();
