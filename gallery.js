// The numbers refer to figures 5.2–5.19 of the EVIRA graduation project report.
const galleryLabels = {
  gallery:['Tất cả','All'],
  analysis:['Phân tích video','Video analysis'],
  insights:['Thị trường','Market insights'],
  studio:['Sáng tạo nội dung','Content creation']
};
const screens = [
  ['3.jpeg','analysis','Thư viện video','Video library','Sắp xếp video theo thư mục và theo dõi trạng thái phân tích của từng video.','Organize videos into folders and track the analysis status of each one.'],
  ['19.jpeg','analysis','Điểm Viral Score','Viral Score','Điểm thử nghiệm dùng dữ liệu tổng hợp để gợi ý cách cải thiện video. Điểm này không dự báo lượt xem.','This experimental score uses synthetic data to suggest changes to a video. It does not predict view counts.'],
  ['17.jpeg','studio','Livestream với người dẫn ảo','AI livestream host','Chọn người dẫn và giọng đọc để chuẩn bị phiên livestream theo kịch bản.','Choose an avatar and a voice for a scripted livestream.'],
  ['5.jpeg','analysis','Lời thoại theo thời gian','Timestamped transcript','Đọc lời thoại bên cạnh trình phát và chuyển đến đúng đoạn video cần kiểm tra.','Read the transcript alongside the player and jump to the relevant moment.'],
  ['6.jpeg','analysis','Hỏi đáp trên video','Video Q&A','Đặt câu hỏi về video và kiểm tra các mốc thời gian mà EVIRA trích dẫn khi có dữ liệu phù hợp.','Ask a question about a video and check the timestamps EVIRA cites when evidence is available.'],
  ['8.jpeg','insights','Thư viện mở đầu quảng cáo','Ad opening library','So sánh cách các video giới thiệu sản phẩm trong những giây đầu tiên.','Compare how different videos introduce a product in their first few seconds.'],
  ['9.jpeg','insights','Phân tích đoạn mở đầu','Opening analysis','Đối chiếu lời dẫn với các khung hình để xem sản phẩm xuất hiện như thế nào.','Match the opening lines to individual frames to see how the product appears.'],
  ['10.jpeg','insights','Phong cách nhà sáng tạo','Creator style','Xem các video và chỉ số tương tác theo từng nhà sáng tạo trước khi chọn đối tác cho chiến dịch.','Review content and engagement by creator when selecting a campaign partner.'],
  ['18.jpeg','insights','Xu hướng thị trường','Market trends','Tìm hiểu một chủ đề qua các video liên quan và chọn ý tưởng cho kịch bản tiếp theo.','Explore a topic through related videos and pick ideas for your next script.'],
  ['13.png','studio','Xây dựng kịch bản','Script builder','Chọn định dạng, mô tả sản phẩm và cung cấp video tham khảo để tạo kịch bản quảng cáo.','Choose a format, describe the product and add reference videos to generate an ad script.'],
  ['16.jpeg','studio','Biên tập video AI','AI video editor','Xem bản dựng cùng sơ đồ kịch bản và điều chỉnh từng cảnh trước khi tạo lại video.','Review the video beside its script and edit individual scenes before regenerating it.'],
  ['2.jpeg','analysis','Trang chủ EVIRA','EVIRA homepage','Thiết kế minh họa. Logo và thông điệp trên ảnh không xác nhận quan hệ đối tác hay khách hàng của EVIRA.','Illustrative design. The logos and messages shown do not identify confirmed EVIRA partners or customers.',true]
].map(([file,category,vi,en,description,english,illustration]) => ({
  file:'gallery/'+file, category, title:[vi,en], desc:[description,english], illustration
}));
let album=[], slide=0, startTouch=null;
function renderGallery() {
  album = screens.filter(s => filter === 'gallery' || s.category === filter);
  el('entries').innerHTML = album.map((s,i)=>`
    <button class="exhibit" data-photo="${i}" aria-haspopup="dialog" style="--order:${i%3}">
      <span class="preview">${previewImage(s.file, '(max-width:590px) 96vw, (max-width:1060px) 48vw, (min-width:1920px) 549px, 32vw', i===0 ? 'high' : 'defer')}</span>
      <span class="caption">${t(s.title)} ${zoom}</span>
      ${s.illustration ? `<span class="demo-note">${t(s.desc)}</span>` : ''}
    </button>`).join('');
  el('status').textContent = t(galleryLabels[filter])+' · '+album.length+tr(' ảnh',' images');
}
function showSlide(index, first = false) {
  const direction = index>slide ? 1 : -1;
  slide = (index+album.length)%album.length;
  const shot = album[slide];
  const group = history.state?.paperFilter ? 'gallery' : filter;
  if (!first) history.replaceState(history.state,'','#'+group+'/'+(slide+1));
  el('bar-title').textContent = demoTitle+'   /   '+(slide+1)+' '+tr('trên','of')+' '+album.length;
  el('detail-title').textContent = t(shot.title);
  el('screen-desc').textContent = t(shot.desc);
  const image = el('screen-image');
  [image.width,image.height] = imageInfo[shot.file];
  image.src = 'assets/'+shot.file;
  image.alt = t(shot.title);
  el('screen-open').setAttribute('aria-label',tr('Phóng to','Zoom in')+' · '+image.alt);
  if (!first) {
    motion.enterPanel(image, direction);
    motion.enterPanel(el('screen-desc'), direction);
  }
  el('original').href=image.src;
  el('screen-open').href=image.src;
  for (const button of viewer.querySelectorAll('[data-jump]')) {
    const selected=Number(button.dataset.jump)===slide;
    button.setAttribute('aria-pressed',selected);
    if (selected) {
      const strip=button.parentElement;
      strip.scrollTo({left:button.offsetLeft-(strip.clientWidth-button.clientWidth)/2, behavior:first?'instant':motion.scrollBehavior()});
    }
  }
}
function openGalleryPhoto(index) {
  current='photo';
  viewer.classList.add('lightbox');
  el('content').innerHTML = `
    <a id="screen-open" target="_blank" rel="noopener" aria-haspopup="dialog"><img id="screen-image" alt="" decoding="async" fetchpriority="high"></a>
    <div class="screen-meta">
      <div aria-live="polite"><h2 id="detail-title"></h2><p id="screen-desc"></p></div>
      <div class="slide-actions">
        <button class="reader-launch" aria-haspopup="dialog">${zoom} ${tr('Phóng to','Zoom in')}</button>
        <a id="original" target="_blank" rel="noopener">${tr('Ảnh gốc','Original')} ${arrow}</a>
        <button data-step="-1" aria-label="${tr('Ảnh trước','Previous image')}">${icon('<path d="M15 5 8 12l7 7"/>')}</button>
        <button data-step="1" aria-label="${tr('Ảnh sau','Next image')}">${icon('<path d="M9 5l7 7-7 7"/>')}</button>
      </div>
    </div>
    <div class="strip">${album.map((s,i)=>`<button data-jump="${i}" aria-label="${t(s.title)}">${previewImage(s.file,'80px','strip')}</button>`).join('')}</div>`;
  viewer.showModal();
  viewer.scrollTop=0;
  showSlide(index, true);
  el('close').focus({preventScroll:true});
  if (history.state?.galleryZoom) el('screen-open').click();
}
// Back and Forward can change the zoom state without changing the slide URL.
window.addEventListener('popstate', event=>{
  if (current!=='photo') return;
  const reader=document.querySelector('.proof-reader[open]');
  if (!event.state?.galleryZoom) reader?.close();
  else if (!reader) el('screen-open').click();
});
document.addEventListener('click',event=>{
  const item=event.target.closest('button');
  if (!item) return;
  if (item.hasAttribute('data-photo')) {
    history.pushState({overlay:true},'','#'+filter+'/'+(Number(item.dataset.photo)+1));
    route();
  }
  if (item.hasAttribute('data-jump')) showSlide(Number(item.dataset.jump));
  if (item.dataset.step) showSlide(slide+Number(item.dataset.step));
});
document.addEventListener('keydown',event=>{
  if (current!=='photo' || event.ctrlKey || event.altKey || event.metaKey || document.querySelector('.proof-reader[open]')) return;
  if (event.key==='ArrowRight' || event.key==='ArrowLeft') {
    event.preventDefault();
    showSlide(slide+(event.key==='ArrowRight'?1:-1));
  }
});
document.addEventListener('touchstart',event=>{
  startTouch=event.target.id==='screen-image' && event.touches.length===1 ? event.touches[0] : null;
},{passive:true});
document.addEventListener('touchend',event=>{
  if (!startTouch || current!=='photo') return;
  const dx=event.changedTouches[0].clientX-startTouch.clientX;
  const dy=event.changedTouches[0].clientY-startTouch.clientY;
  if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.4) showSlide(slide+(dx>0?-1:1));
  startTouch=null;
},{passive:true});
document.addEventListener('touchcancel',()=>{startTouch=null},{passive:true});
