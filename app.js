'use strict';
const el = id => document.getElementById(id);
const viewer = el('viewer');
const params = new URLSearchParams(location.search);
let lang = params.get('lang') === 'vi' ? 'vi' : 'en';
const filtersByView = {awards:awardLabels, papers:paperLabels, gallery:galleryLabels, all:labels};
function viewFor(key) {
  if (key==='story' || key==='team') return key;
  return Object.keys(filtersByView).find(view => Object.hasOwn(filtersByView[view],key));
}
const initial = location.hash.slice(1).split('/')[0];
const papers = stories.filter(s => s.type==='papers');
const awardCount = stories.filter(s => s.type==='awards').length;
const initialType = stories.find(s=>s.id===initial)?.type;
let filter = viewFor(initial) ? initial : (['video','papers','awards'].includes(initialType) ? initialType : 'all');
let current = '';
const t = value => Array.isArray(value) ? value[lang === 'en' ? 1 : 0] : value;
const tr = (vi, en) => t([vi, en]);
const icon = path => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
const arrow = icon('<path d="M5 19 19 5M5.5 5H19v13.5"/>');
const play = icon('<path d="M6 3.8 20 12 6 20.2Z" fill="currentColor" stroke="none"/>');
const zoom = icon('<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 7v6M7 10h6"/>');
const screenIcon = icon('<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v3m-4 0h8"/>');
const pitchLink = () => `<a class="out" href="#pitching-apisi">${play}${tr('Xem pitching APISI','Watch the APISI pitch')}</a>`;
const demoTitle = 'EVIRA Demo';
const mediaRoot = 'assets/';
const mediaUrl = file => mediaRoot + file;
const isDetail = key => key==='about' || stories.some(s=>s.id===key);
const external = (href, name) => `<a class="out" href="${href}" target="_blank" rel="noopener noreferrer">${name} ${arrow}</a>`;
const cardSizes = '(max-width:365px) calc(100vw - 52px), (max-width:767px) calc(100vw - 62px), (max-width:991px) 300px, (min-width:1440px) 420px, 390px';
// Keep the original as fallback. Offscreen cards get no network URL until nearby.
function previewImage(file, sizes, priority = 'defer', alt = '') {
  const [width, height, ...widths] = imageInfo[file] || [];
  const prefix = priority==='defer' && window.IntersectionObserver ? 'data-' : '';
  const base = 'assets/previews/' + file.replace(/\.[^.]+$/, '');
  const candidates = priority==='strip' ? widths.slice(0,1) : widths;
  const set = candidates.map(w => base+'-'+w+'.webp '+w+'w').join(', ');
  const responsive = set ? `sizes="${sizes}" ${prefix}srcset="${set}"` : '';
  const dimensions = width ? `width="${width}" height="${height}"` : '';
  const loading = priority==='high' ? 'fetchpriority="high"' : prefix ? '' : 'loading="lazy"';
  return `<img ${dimensions} alt="${alt}" decoding="async" ${loading} ${responsive} ${prefix}src="assets/${file}">`;
}
function cta(s) {
  if (s.type === 'video') return tr('Xem video','Watch video');
  if (s.type === 'news') return tr('Xem bài báo','View coverage');
  if (s.type === 'papers') return tr('Xem nghiên cứu và minh chứng','View research and evidence');
  return tr('Xem minh chứng','View evidence');
}
function paperCard(s, i) {
  const chapter = papers.indexOf(s);
  const focused = viewFor(filter)==='papers';
  const label = s.label + (s.invitation ? ' · Poster '+s.paperId : '');
  const proof = s.invitation || s.proof;
  const back = 'assets/previews/'+proof.replace(/\.[^.]+$/, '')+'-320.webp';
  const [w,h] = imageInfo[proof] || [3,4];
  const title = t(s.title);
  return `<article class="entry papers${s.invitation?' has-poster':''}${!focused && chapter%2?' reverse':''}" id="item-${s.id}">
    <div class="copy">
      <div class="meta">
        <span class="tag">${label}</span>${arrow}
      </div>
      <h2><a href="#${s.id}" aria-haspopup="dialog" aria-label="${cta(s)} · ${title}"><span lang="en">${title}</span></a></h2>
      ${focused ? `<p class="byline">${s.authors}</p>` : ''}
      <p class="finding">${t(focused ? s.finding : s.demo.summary)}</p>
      <a class="related-demo" href="#gallery/${s.demo.number}" aria-haspopup="dialog">${screenIcon}${t(s.demo.label)}</a>
    </div>
    <div class="paper-scene" aria-hidden="true">
      <div class="paper-stack">
        <div class="back-sheet" style="--sheet:url('${back}');aspect-ratio:${w}/${h}"></div>
        <div class="thumb" style="aspect-ratio:${s.size[0]}/${s.size[1]}">
          ${previewImage(s.image, s.invitation?'280px':'340px', i===0 ? 'high' : 'defer')}
        </div>
      </div>
    </div>
  </article>`;
}
function card(s, i) {
  if (s.type==='papers') return paperCard(s,i);
  const isVideo = s.type === 'video';
  const sizes = s.id==='surf' ? '244px' : cardSizes;
  const highlight = s.milestone && filter!=='news';
  const label = highlight ? s.milestone.label : t(s.label);
  const title = t(highlight ? s.milestone.title : s.title);
  return `<article class="entry ${s.type}" id="item-${s.id}">
    <div class="copy">
      <div class="meta"><span class="tag">${label}</span>${arrow}</div>
      <h2><a href="#${s.id}" aria-haspopup="dialog" aria-label="${cta(s)} · ${title}">${s.prize?t(s.prize):title}</a></h2>
      ${s.event?`<p class="event-name">${t(s.event)}</p>`:''}
    </div>
    <div class="thumb" style="aspect-ratio:${s.size[0]}/${s.size[1]}">
      ${previewImage(s.image, sizes, i===0 ? 'high' : 'defer')}
      ${isVideo?`<span class="duration">${play}${s.duration}</span>`:''}
    </div>
  </article>`;
}
function render() {
  document.documentElement.lang = lang;
  const view = viewFor(filter);
  const gallery = view==='gallery', team = view==='team', story = view==='story';
  el('skip').textContent = tr('Đến nội dung', 'Skip to content');
  el('skip').href = team || story ? '#entries' : '#filters';
  const active = key => view===key ? 'class="active" aria-current="page"' : '';
  const teamTitle = tr('Đội ngũ','Team');
  el('nav').setAttribute('aria-label',tr('Điều hướng chính','Main navigation'));
  document.querySelector('.languages').setAttribute('aria-label',tr('Ngôn ngữ','Language'));
  el('pointer').firstElementChild.textContent = tr('Xem demo','View demo');
  el('nav').innerHTML = `
    <a href="#about">${tr('Giới thiệu','About')}</a>
    <a ${active('story')} href="#story">${tr('Câu chuyện','Story')}</a>
    <a ${active('team')} href="#team">${teamTitle}</a>
    <a ${active('all')} href="#all">Portfolio</a>
    <a ${active('awards')} href="#awards">R&amp;D</a>
    <a ${active('papers')} href="#papers">Publications</a>
    <a ${active('gallery')} href="#gallery">${demoTitle}</a>
    <a href="#video">${play}Video</a>`;
  el('entries').classList.toggle('grid',gallery);
  el('entries').classList.toggle('team',team);
  el('entries').classList.toggle('story',story);
  el('filters').hidden = team || story;
  const groups = filtersByView[view] || {};
  document.querySelectorAll('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed',btn.dataset.lang===lang));
  el('filters').setAttribute('aria-label', view==='awards' ? tr('Lọc theo cấp cuộc thi','Filter by competition level') :
    view==='papers' ? tr('Lọc theo hội thảo','Filter by conference') : tr('Lọc theo danh mục','Filter by category'));
  const shortLabels = {papers:view==='all' && tr('Nghiên cứu','Papers'), analysis:tr('Phân tích','Analysis'), insights:tr('Thị trường','Insights'), studio:tr('Sáng tạo','Studio')};
  el('filters').innerHTML = Object.keys(groups).map(id => {
    const label = t(groups[id]);
    const text = shortLabels[id] ? `<span class="wide-label">${label}</span><span class="small-label">${shortLabels[id]}</span>` : label;
    return `<button data-filter="${id}" aria-label="${label}" aria-pressed="${filter===id}">${text}</button>`;
  }).join('');
  el('return').textContent = tr('Về đầu trang', 'Back to top');
  el('explore').href = gallery ? '#papers' : '#gallery';
  el('explore').innerHTML = (gallery ? tr('Nghiên cứu','Research') : demoTitle)+' '+arrow;
  el('close').setAttribute('aria-label',tr('Đóng','Close'));
  renderList();
}
function renderList(filterChange = false) {
  const view = viewFor(filter);
  const resume = storyView.unmount();
  el('entries').classList.toggle('research',view==='papers');
  if (!filterChange) {
    const overview = view==='all';
    const title = view==='story' ? tr('Câu chuyện','EVIRA Story') :
      view==='team' ? tr('Đội ngũ','Team') : view==='gallery' ? demoTitle :
      view==='awards' ? 'R&D' : view==='papers' ? 'Publications' : 'EVIRA';
    document.querySelector('h1').textContent = title;
    document.title = overview ? tr('EVIRA — AI phân tích video thương mại điện tử', 'EVIRA — AI for e-commerce video analytics') :
      view==='story' ? tr('Câu chuyện EVIRA','EVIRA Story') : 'EVIRA — '+title;
    const quickLink = document.querySelector('.quick-demo');
    quickLink.href = view==='gallery' || view==='story' ? '#all' : overview ? '#story' : '#gallery';
    quickLink.textContent = quickLink.hash==='#all' ? 'Portfolio' : overview ? tr('Câu chuyện','Story') : demoTitle;
    el('subtitle').textContent = view==='story' ? tr('Từ video tiệm bánh dài 37 giây đến ý tưởng kịch bản mới','From a 37-second bakery video to a new script idea') :
      view==='team' ? tr('EVIRA tại Đại học Đà Nẵng','EVIRA at the University of Danang') :
      view==='gallery' ? tr('Giao diện EVIRA qua 12 hình ảnh','12 screenshots of EVIRA in action') :
      view==='awards' ? tr('Giải thưởng khởi nghiệp và đổi mới sáng tạo','Startup and innovation awards') :
      view==='papers' ? tr('Nghiên cứu của EVIRA tại AICON và DEFI','EVIRA research at AICON and DEFI') :
      tr('AI giúp người bán hiểu điều gì thu\u00a0hút người xem trong video TikTok.', 'AI helps sellers understand what draws viewers to their TikTok videos.');
    el('hero-actions').hidden = !overview;
    el('hero-actions').innerHTML = overview ? `
      <a href="#gallery">${screenIcon}${tr('Xem demo','View demo')}</a>
      <a href="#pitching-apisi" aria-haspopup="dialog">${play}${tr('Pitching APISI','APISI pitch')}</a>` : '';
    el('highlights').hidden = !overview;
    el('highlights').innerHTML = overview ? `
      <a href="#awards"><b>${awardCount}</b> ${tr('giải thưởng','awards')}${arrow}</a>
      <a href="#papers"><b>${papers.length}</b> ${tr('bài báo được chấp nhận','accepted papers')}${arrow}</a>` : '';
  }
  if (view==='all') {
    const navKey = filter==='video' ? '#video' : '#all';
    for (const link of el('nav').querySelectorAll('a')) {
      link.classList.toggle('active',link.hash===navKey);
      if (link.hash===navKey) link.setAttribute('aria-current','page');
      else link.removeAttribute('aria-current');
    }
  }
  if (filterChange) motion.moveUnderline(el('filters'), filter);
  document.querySelectorAll('[data-filter]').forEach(btn => btn.setAttribute('aria-pressed',btn.dataset.filter === filter));
  if (filter==='story') storyView.mount(resume);
  else if (filter==='team') renderTeam();
  else if (Object.hasOwn(galleryLabels,filter)) renderGallery();
  else {
    const selected = stories.filter(s => filter==='all' || s.type===filter || s.category===filter);
    el('entries').innerHTML = selected.map(card).join('');
    el('status').textContent = t(filtersByView[view][filter])+' · '+selected.length+tr(' mục',' entries');
  }
  motion.watchList(filterChange);
}
function evidence(file, caption, actions = '') {
  const [width,height] = imageInfo[file] || [];
  const size = width ? `width="${width}" height="${height}"` : '';
  const action = tr('Phóng to','Zoom in');
  const heading = `<button class="reader-launch" aria-haspopup="dialog" aria-label="${action} · ${caption}">${zoom}${caption}</button>`;
  return `<figure><figcaption>${heading}${actions ? '<span class="links">'+actions+'</span>' : ''}</figcaption>
    <a class="proof" aria-haspopup="dialog" href="assets/${file}" target="_blank" rel="noopener" aria-label="${action} · ${caption}">
      <img ${size} loading="lazy" decoding="async" src="assets/${file}" alt="${caption}">
    </a></figure>`;
}
// A separate native dialog preserves the active evidence tab and its scroll position.
viewer.addEventListener('click', event => {
  const trigger = event.target.closest('.reader-launch,.proof[aria-haspopup="dialog"],#screen-open');
  if (!trigger || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const photo = current==='photo' && album[slide];
  const source = photo ? el('screen-open') : trigger.closest('figure').querySelector('.proof');
  const image = source.querySelector('img');
  const panel = source.closest('.doc-panel');
  const tab = panel && el(panel.getAttribute('aria-labelledby'));
  const title = tab && !image.alt.startsWith(tab.textContent) ? tab.textContent+' · '+image.alt : image.alt;
  const reader = document.createElement('dialog');
  reader.className = 'proof-reader';
  reader.setAttribute('aria-labelledby','reader-title');
  reader.innerHTML = `<div class="reader-bar">
      <span id="reader-title">${title}</span>
      <div class="reader-controls">
        <button data-zoom="-1" aria-label="${tr('Thu nhỏ','Zoom out')}">−</button>
        <button data-zoom="0" title="${tr('Vừa khung','Fit to view')}" aria-label="${tr('Vừa khung','Fit to view')}">100%</button>
        <button data-zoom="1" aria-label="${tr('Phóng to','Zoom in')}">+</button>
      </div>
      ${external(source.getAttribute('href'),tr('Ảnh gốc','Original'))}
      <button class="reader-close" aria-label="${tr('Đóng bản phóng to','Close zoom view')}">${icon('<path d="M5 5l14 14M19 5L5 19"/>')}</button>
    </div>
    ${photo?.illustration ? `<p class="demo-note">${t(photo.desc)}</p>` : ''}
    <div class="reader-window" tabindex="0" autofocus aria-label="${title}">
      <div class="reader-page"><img src="${image.src}" alt="${image.alt}" draggable="false"></div>
    </div>`;
  const pane = reader.querySelector('.reader-window');
  const page = reader.querySelector('.reader-page');
  if (panel?.classList.contains('schedule')) page.style.cssText = panel.style.cssText;
  const width = image.getAttribute('width') || image.naturalWidth;
  const height = image.getAttribute('height') || image.naturalHeight;
  page.style.setProperty('--ratio',width/height);
  const [minus,reset,plus] = reader.querySelectorAll('[data-zoom]');
  const levels = [1,1.5,2,3,4];
  let level = 0;
  function resize(next, point) {
    if (!levels[next]) return;
    const frame = pane.getBoundingClientRect();
    const before = page.getBoundingClientRect();
    const x = point?.clientX ?? frame.left+pane.clientWidth/2;
    const y = point?.clientY ?? frame.top+pane.clientHeight/2;
    level = next;
    page.style.setProperty('--magnify',levels[level]);
    reset.textContent = levels[level]*100+'%';
    minus.disabled = level===0;
    plus.disabled = level===levels.length-1;
    const after = page.getBoundingClientRect();
    pane.scrollBy(after.left-x+(x-before.left)*after.width/before.width,
      after.top-y+(y-before.top)*after.height/before.height);
  }
  minus.disabled = true;
  minus.onclick = () => resize(level-1);
  plus.onclick = () => resize(level+1);
  reset.onclick = () => resize(0);
  // Touch uses native scrolling. With a mouse, drag to pan or click to toggle zoom.
  let dragged = false;
  page.onpointerdown = e => {
    dragged = false;
    if (!level || e.pointerType!=='mouse' || e.button!==0) return;
    page.setPointerCapture(e.pointerId);
    page.onpointermove = move => {
      if (!dragged && Math.hypot(move.clientX-e.clientX,move.clientY-e.clientY)<4) return;
      dragged = true;
      pane.scrollBy(-move.movementX,-move.movementY);
    };
  };
  page.onlostpointercapture = () => {page.onpointermove=null};
  page.onclick = e => {if (!dragged) resize(level ? 0 : 2, e)};
  reader.onkeydown = e => {
    if (e.metaKey || e.ctrlKey || e.altKey || !['+','=','-','0'].includes(e.key)) return;
    e.preventDefault();
    resize(e.key==='0' ? 0 : level+(e.key==='-' ? -1 : 1));
  };
  const close = () => photo && history.state?.galleryZoom ? history.back() : reader.close();
  if (photo) {
    if (!history.state?.galleryZoom) history.pushState({...history.state,galleryZoom:true},'');
    reader.oncancel = e => {e.preventDefault();close()};
  }
  reader.querySelector('.reader-close').onclick = close;
  reader.onclick = e => {if (e.target===reader) close()};
  window.addEventListener('hashchange',close);
  reader.onclose = () => {
    window.removeEventListener('hashchange',close);
    reader.remove();
    if (trigger.isConnected && viewer.open) trigger.focus({preventScroll:true});
  };
  document.body.append(reader);
  reader.showModal();
  // A landscape screenshot already fills the narrow slide. Enlarge it on the first tap.
  if (photo && pane.clientWidth<768) resize(2);
});
function projectPhoto() {
  const title = tr('Các thành viên dự án EVIRA, tháng 9/2026','EVIRA project members, September 2026');
  return `<figure class="project-photo">
    <a class="proof" href="assets/press/evira-hv.jpg" target="_blank" rel="noopener" aria-label="${tr('Xem ảnh gốc','View original image')} · ${title}">
      ${previewImage('press/evira-dnes.jpg','545px','native',title)}<span>${zoom}</span>
    </a>
    <figcaption>${title} · ${external(press[1].url,tr('Ảnh H.V, Báo Đà Nẵng','Photo by H.V, Báo Đà Nẵng'))}</figcaption>
  </figure>`;
}
function showAbout() {
  el('bar-title').textContent = tr('Giới thiệu','About');
  el('content').innerHTML = `<h2 id="detail-title">EVIRA</h2>
    <p>${tr('Khi lên ý tưởng cho một video bán hàng trên TikTok, bạn nên giới thiệu sản phẩm ngay từ đầu hay mở bằng một câu chuyện? EVIRA giúp người bán và công ty quảng cáo đối chiếu lời thoại, hình ảnh và phản hồi của người xem để chọn cách mở đầu cho chiến dịch tiếp theo.', 'Should a TikTok ad show the product immediately or open with a story? EVIRA helps sellers and agencies compare scripts, visuals and viewer feedback to choose an opening for their next campaign.')}</p>
    <div class="links"><a class="out" href="#gallery">${screenIcon}${demoTitle}</a>${pitchLink()}<a class="out" href="#phong-su">${play}${tr('Xem phóng sự','Watch the feature')}</a></div>
    <p>${tr('Nhóm sinh viên Đại học Đà Nẵng phát triển EVIRA và được chọn vào nhóm 15 dự án ươm tạo tại DNES năm 2026. Nhóm đề xuất thu phí qua các gói thuê bao, gói lượt sử dụng và quyền truy cập API.', 'Students at the University of Danang built EVIRA. DNES selected it for its 2026 cohort of 15 projects. The team proposes subscriptions, prepaid credits and usage-based API fees.')}</p>
    <details class="paper-info about-research"><summary>${tr('Nhóm nghiên cứu và ứng dụng AI như thế nào?', 'How does the team use AI?')}</summary>
      <p>${tr('Nhóm tự huấn luyện và đánh giá các mô hình để tìm video nổi bật trên từng kênh và phân tích yếu tố liên quan đến tương tác. Ba nghiên cứu tại AICON và DEFI trình bày kết quả, dữ liệu và giới hạn của từng thử nghiệm.', 'The team trains and evaluates models to identify standout videos on each channel and study factors related to engagement. Three AICON and DEFI papers describe the datasets, results and limits of these experiments.')}</p>
      <p>${tr('EVIRA dùng các dịch vụ của OpenAI và ElevenLabs để xử lý nội dung video và giọng nói. Nhóm cũng thử nghiệm tạo video quảng cáo bằng Seedance.', 'EVIRA uses services from OpenAI and ElevenLabs for video and speech processing. The team also experiments with Seedance to create ads.')}</p>
    </details>
    <div class="links"><a class="out" href="#papers">${tr('Xem nghiên cứu','Explore research')} ${arrow}</a><a class="out" href="#dnes">${tr('Ươm tạo tại DNES','DNES incubator')} ${arrow}</a><a class="out" href="#team">${tr('Đội ngũ EVIRA','EVIRA team')} ${arrow}</a></div>
    ${projectPhoto()}`;
}
function renderTeam() {
  const title = tr('Đội ngũ EVIRA','EVIRA team');
  el('status').textContent = title;
  el('entries').innerHTML = `<section class="team-members" aria-label="${title}">
      <ul class="roster">${teamMembers.map(([name,role,school,photo],i)=>
        `<li style="--order:${i}">
          ${photo.includes('.') ? `<div class="portrait">${previewImage('team/'+photo,'66px','native')}</div>` :
            `<div class="portrait team-sheet ${photo}"></div>`}
          <div class="member"><b>${name}</b><span>${t(school)}</span></div>
          <span class="role">${t(role)}</span>
        </li>`).join('')}</ul>
      <h2 class="mentors">${tr('Giảng viên hướng dẫn','Academic advisors')}</h2>
      <div class="advisors">${advisors.map(([name,photo])=>
        `<div class="advisor"><div class="portrait">${previewImage('team/'+photo,'54px','native')}</div>
          <span>${tr('TS.','Dr.')} ${name}</span></div>`).join('')}</div>
    </section>`;
}
function videoBody(s) {
  const extra = s.url ? external(s.url,tr('Bản gốc trên Facebook','Original on Facebook')) :
    `<a class="out" href="#apisi">${tr('Giải Nhất APISI 2026','First prize at APISI 2026')} ${arrow}</a>`;
  return `<video controls playsinline preload="metadata" aria-label="${t(s.title)}" poster="assets/${s.image}" src="${mediaUrl(s.file)}"></video>
    <div class="chapters">${s.chapters.map(([at,time,label])=>`<button data-time="${at}"><strong>${time}</strong>${t(label)}</button>`).join('')}</div>
    <div class="links">${extra}<a class="out" href="#video">${tr('Tất cả video','All videos')} ${arrow}</a></div>`;
}
function awardBody(s) {
  const caption = s.certificate ? t(s.certificate) : tr('Giấy chứng nhận','Certificate');
  const source = s.source ? external(s.source[1],tr('Tin từ ','Report by ')+s.source[0]) : '';
  return (s.team ? `<p class="credits"><b>${tr('Thành viên tại','Team at')} ${s.id.toUpperCase()} 2026</b> · ${s.team}<br><b>${tr('Giảng viên hướng dẫn','Supervisors')}</b> · ${s.mentors}</p>` : '')+
    `<div class="links">${s.id==='apisi'?pitchLink():''}${external(s.url,tr('Tin từ Đại học Đà Nẵng','University of Danang report'))}${source}${s.id==='surf'?external(press[8].url,tr('Nguồn ảnh','Photo source')):''}</div>`+
    evidence(s.proof || s.image,caption) +
    (s.proof ? evidence(s.image,t(s.photoCaption)) : '') +
    (s.clipping ? evidence(s.clipping,tr('Trích thông báo của Đại học Đà Nẵng','Excerpt from the University of Danang')) : '') +
    (s.id==='surf' ? evidence('press/surf-ued-excerpt.jpg',tr('Top 10 bảng Sinh viên · Trường Đại học Sư phạm, Đại học Đà Nẵng','Student top 10 · University of Danang, University of Science and Education')) : '');
}
function pressLinks(s) {
  const sources = s.id==='dnes' ? [...s.sources,1] : s.sources;
  return `<div class="press-links">${sources.map(n => {
    const src = press[n];
    return external(src.url,tr('Đọc trên ','Read on ')+src.name);
  }).join('')}</div>`;
}
function pressBody(s) {
  const clippings = s.sources.map(n => {
    const src = press[n];
    return `<section class="clipping">${evidence(src.image,src.name)}</section>`;
  }).join('');
  if (s.id==='dnes') return clippings + `<section class="clipping">
    ${evidence('press/dnes-selection.jpg',tr('Danh sách ươm tạo gồm 15 dự án · Báo Đà Nẵng','The 15-project cohort · Báo Đà Nẵng'))}</section>` + projectPhoto();
  if (s.id==='youth') return clippings +
    evidence(s.image,tr('Nhóm EVIRA thuyết trình tại VKU · Ảnh Đoàn Đại học Đà Nẵng','EVIRA presenting at VKU · University of Danang Youth Union')) +
    evidence('press/evira-booth.jpg',tr('Gian trưng bày EVIRA tại PISI 2026 · Ảnh Đoàn Đại học Đà Nẵng','EVIRA’s booth at PISI 2026 · University of Danang Youth Union'));
  return clippings;
}
// Each dialog owns just the documents of the selected paper.
function paperDocuments(files) {
  return `<div class="doc-switch" role="tablist" aria-label="${tr('Minh chứng nghiên cứu','Research evidence')}">
    ${files.map(({label},i)=>`<button role="tab" id="tab-${i}" data-doc="${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" aria-controls="doc-${i}">${label}</button>`).join('')}
  </div>
  ${files.map(({file,caption,actions,note,highlight},i)=>`
    <div class="doc-panel${highlight?' schedule':''}" role="tabpanel" id="doc-${i}" aria-labelledby="tab-${i}" ${highlight||''} ${i?'hidden':''}>
      ${note?`<p class="paper-note">${note}</p>`:''}
      ${evidence(file,caption,actions)}
    </div>`).join('')}`;
}
function defiBody(s, summary) {
  // The same official page lists both posters. Mark only the current row.
  const program = 'defi-program.jpg';
  const height = imageInfo[program][1];
  const [top,bottom] = s.scheduleRow;
  const poster = 'Poster '+s.paperId;
  const invitationNote = s.id==='defi-hook' ? tr(
    'Thư mời ghi “Viral Score”. Poster và chương trình chính thức dùng tên cập nhật “Engagement Score”.',
    'The invitation uses “Viral Score”. The poster and final program use the updated title “Engagement Score”.') : '';
  return `<div class="session"><b>${tr('Đã chấp nhận','Accepted')}</b><span>${s.date}</span><span>${s.time} (GMT+7)</span><span>${s.session}</span></div>
    <details class="paper-info"><summary>${tr('Tác giả và kết quả nghiên cứu','Authors and findings')}</summary>
      ${summary}
      <p>${t(s.result)}</p>
      <p class="paper-note">${tr('DEFI chấp nhận bài báo để trình bày dưới dạng poster tại Đà Nẵng.', 'Accepted for poster presentation at DEFI in Da Nang.')}</p>
    </details>` + paperDocuments([
      {file:s.image, label:'Poster', caption:poster,
        actions:external('assets/'+s.image,tr('Poster gốc','Original poster'))+external(s.repository,'GitHub')},
      {file:s.invitation, label:tr('Thư mời','Invitation'), caption:poster, note:invitationNote,
        actions:external('assets/'+s.pdf,tr('Mở PDF','Open PDF'))+
          `<a class="out" href="assets/${s.pdf}" download="DEFI-2026-Poster-${s.paperId}.pdf">${tr('Tải PDF','Download PDF')} ${icon('<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>')}</a>`},
      {file:program, label:tr('Lịch poster','Schedule'), caption:poster+' · '+s.time,
        note:tr('Lịch chung của DEFI 2026. Khung màu cam đánh dấu bài '+s.paperId+'.','DEFI 2026 poster schedule. The orange outline marks paper '+s.paperId+'.'),
        actions:external(s.program,tr('Chương trình hội nghị','Conference program')),
        highlight:`style="--row-top:${100*top/height}%;--row-height:${100*(bottom-top)/height}%"`}
    ]);
}
function aiconBody(s) {
  return `<details class="paper-info"><summary>${tr('Kết quả mô hình','Model results')}</summary><p>${t(s.result)}</p></details>
    <div class="session"><b>${tr('Bài','Paper')} ${s.paperId}</b><span>${s.session}</span><span>${s.time} (GMT+7)</span></div>
    <p class="paper-note">${tr('EAI AICON chấp nhận bài báo để trình bày tại Phú Quốc và đăng trong kỷ yếu Springer LNICST.', 'Accepted for oral presentation in Phu Quoc and for publication in the Springer LNICST proceedings.')}</p>
    <div class="links">
      ${external(s.program,tr('Chương trình hội nghị','Conference program'))}
      ${external(s.book,'Book of Abstracts')}
      ${external('assets/'+s.pdf,tr('Chứng nhận PDF','Certificate PDF'))}
      <a class="out" href="assets/${s.pdf}" download>${tr('Tải PDF','Download PDF')}</a>
    </div>` + paperDocuments([
      {file:s.image, label:tr('Tóm tắt','Abstract'), caption:tr('Book of Abstracts · Trang 49–50','Book of Abstracts · Pages 49–50')},
      {file:s.proof, label:tr('Chứng nhận','Certificate'), caption:'Certificate of Acceptance · '+s.paperId}
    ]);
}
function showDetail(id) {
  viewer.querySelector('video')?.pause();
  const s = stories.find(story => story.id===id);
  current = id;
  const defi = s?.type==='papers' && !!s.invitation;
  viewer.classList.toggle('defi',defi);
  if (id==='about') showAbout();
  else {
    if (defi) el('bar-title').innerHTML = `<b>${s.label} · Poster ${s.paperId}</b><span>${t(s.shortTitle)}</span>`;
    else {
      const dateLabel = s.id==='siec' ? tr('Chung kết','Final') : s.id==='surf' ? tr('Trao giải','Awards ceremony') : '';
      el('bar-title').textContent = [t(s.label),dateLabel,s.date].filter(Boolean).join('  /  ');
    }
    const summary = `${s.authors?'<p class="credits">'+s.authors+'</p>':''}<p>${t(s.desc)}</p>`;
    let body;
    if (s.type === 'awards') body = awardBody(s);
    if (s.type === 'news') body = pressBody(s);
    if (s.type === 'video') body = videoBody(s);
    if (s.type === 'papers') body = defi ? defiBody(s,summary) : aiconBody(s);
    const detail = `<h2 id="detail-title"${s.type==='papers'?' lang="en"':''}>${t(s.title)}</h2>${s.type==='news'?pressLinks(s):''}${defi?'':summary}${body}`;
    el('content').innerHTML = s.type==='papers' ? `<div id="paper-detail">${detail}</div>` : detail;
  }
  viewer.classList.toggle('film',s?.type==='video');
  if (!viewer.open) viewer.showModal();
  viewer.scrollTop=0;
  el('close').focus({preventScroll:true});
}
function selectDocument(btn) {
  const group = btn.closest('.doc-switch');
  const active = group.querySelector('[aria-selected=true]');
  if (btn===active) return;
  const direction = Math.sign(Number(btn.dataset.doc)-Number(active.dataset.doc));
  for (const tab of group.querySelectorAll('[data-doc]')) {
    tab.setAttribute('aria-selected',tab===btn);
    tab.tabIndex = tab===btn ? 0 : -1;
    el(tab.getAttribute('aria-controls')).hidden = tab!==btn;
  }
  const panel = el(btn.getAttribute('aria-controls'));
  // A sticky tab bar can still be visible far down a tall poster.
  const offset = panel.getBoundingClientRect().top-group.getBoundingClientRect().bottom;
  if (offset<0) viewer.scrollTop+=offset;
  motion.enterPanel(panel,direction);
}
function route() {
  const [key, number] = (location.hash.slice(1) || 'all').split('/');
  if (isDetail(key)) {
    showDetail(key);
    return;
  }
  const returning = viewer.open && filter===key;
  if (viewer.open) dismissViewer();
  // Keep the original list mounted while previewing a related product screen.
  // Opening the same URL in another tab still loads the full gallery.
  if (key==='gallery' && history.state?.paperFilter===filter && screens[number-1]) {
    album = screens;
    openGalleryPhoto(number-1);
    return;
  }
  if (viewFor(key) && filter!==key) {
    const changeView = viewFor(filter)!==viewFor(key);
    filter=key;
    if (changeView) {
      render();
      motion.replayHeading();
    }
    else renderList(true);
  }
  if (key==='story' && !returning) {
    const saved=history.state?.storyChapter;
    storyView.jump(saved?.slug || number, false, saved?.offset);
  }
  if (viewFor(key)==='gallery' && /^\d+$/.test(number) && number>=1 && number<=album.length) {
    openGalleryPhoto(Number(number)-1);
  }
}
function dismissViewer() {
  viewer.querySelector('video')?.pause();
  viewer.close();
  viewer.classList.remove('lightbox','film','defi');
  el('content').replaceChildren();
  current='';
}
function closeDetail() {
  if (!current) return;
  if (history.state?.overlay) history.back();
  else {
    history.replaceState(null,'','#'+filter);
    route();
  }
}
function toggleMenu(open) {
  el('menu').setAttribute('aria-expanded',String(open));
  el('nav').classList.toggle('expanded',open);
}
el('nav').addEventListener('focusout', event=>{
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && event.relatedTarget!==el('menu')) toggleMenu(false);
});
viewer.addEventListener('keydown',event=>{
  const tab = event.target.closest('[data-doc]');
  if (!tab || event.altKey || event.metaKey || event.ctrlKey) return;
  const tabs = [...tab.parentElement.querySelectorAll('[data-doc]')];
  const index = tabs.indexOf(tab);
  const next = {ArrowLeft:(index+tabs.length-1)%tabs.length, ArrowRight:(index+1)%tabs.length, Home:0, End:tabs.length-1}[event.key];
  if (next===undefined) return;
  event.preventDefault();
  tabs[next].focus({preventScroll:true});
  selectDocument(tabs[next]);
});
document.addEventListener('keydown',event=>{
  if (event.key==='Escape' && el('nav').classList.contains('expanded')) {
    toggleMenu(false);
    el('menu').focus();
  }
});
document.addEventListener('click', event => {
  if (event.target.closest('#menu')) {
    toggleMenu(!el('nav').classList.contains('expanded'));
    return;
  }
  toggleMenu(false);
  const a = event.target.closest('a[href^="#"]');
  if (a && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    const key = a.hash.slice(1);
    if (filter==='story' && !viewer.open && key!=='top' && a.id!=='skip') storyView.remember();
    if (isDetail(key)) {
      event.preventDefault();
      if (viewer.open) history.replaceState(history.state,'',a.hash);
      else history.pushState({overlay:true},'',a.hash);
      route();
    } else if (a.classList.contains('related-demo')) {
      event.preventDefault();
      history.pushState({overlay:true,paperFilter:filter},'',a.hash);
      route();
    } else if (a.closest('#story-index')) {
      event.preventDefault();
      if (a.hash!==location.hash) history.pushState(null,'',a.hash);
      storyView.jump(key.split('/')[1], true);
    } else if (viewFor(key)) {
      event.preventDefault();
      if (viewer.open) history.replaceState(null,'',a.hash);
      else if (location.hash!==a.hash) history.pushState(null,'',a.hash);
      route();
      window.scrollTo(0,0);
    } else if (key==='top' || a.id==='skip') {
      event.preventDefault();
      const target = key==='top' ? document.querySelector('.brand') : el(key);
      target.focus({preventScroll:true});
      window.scrollTo({top:key==='top' ? 0 : target.getBoundingClientRect().top+window.scrollY,behavior:motion.scrollBehavior()});
    }
  }
  const btn = event.target.closest('button');
  if (!btn) return;
  if (btn.hasAttribute('data-doc')) selectDocument(btn);
  if (btn.dataset.lang) {
    lang=btn.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set('lang',lang);
    try { history.replaceState(history.state,'',url); } catch { /* File previews may restrict URL changes. */ }
    render();
  }
  if (btn.dataset.filter) {
    const changeView = viewFor(btn.dataset.filter)!==viewFor(filter);
    history[changeView ? 'pushState' : 'replaceState'](null,'','#'+btn.dataset.filter);
    route();
    if (changeView) window.scrollTo(0,0);
  }
  if (btn.dataset.time) {
    const player = viewer.querySelector('video');
    // A fast tap can arrive before mobile browsers know the video's duration.
    player.onloadedmetadata = null;
    const seek = () => {
      player.onloadedmetadata = null;
      if (player.isConnected) player.currentTime = Number(btn.dataset.time);
    };
    if (player.readyState>=1) seek();
    else player.onloadedmetadata = seek;
    player.play().catch(()=>player.focus());
  }
});
viewer.addEventListener('cancel', e=>{e.preventDefault();closeDetail()});
viewer.addEventListener('click', e=>{if (e.target===viewer) closeDetail()});
el('close').addEventListener('click', closeDetail);
window.addEventListener('hashchange',route);
render();
route();
motion.replayHeading();
