// The sample sizes belong to the individual studies. Their datasets may overlap.
const storyStudyData = [
  {
    id:'aicon', label:'EAI AICON 2026', tag:'AICON', videos:135460,
    preview:'aicon-abstract-448', width:448, height:487,
    result:['Điểm bứt phá so sánh mỗi video với các bài đăng trước của cùng kênh.',
      'The breakout score compares each video with earlier posts by the same creator.']
  },
  {
    id:'defi-shap', label:'DEFI · Poster 11', tag:'DEFI 11', videos:229946,
    preview:'defi-11-poster-360', width:360, height:540,
    result:['Mô hình dựa nhiều nhất vào phong cách nội dung để dự đoán tương tác.',
      'The model relied most on content style to predict engagement.']
  },
  {
    id:'defi-hook', label:'DEFI · Poster 87', tag:'DEFI 87', videos:7046,
    preview:'defi-87-poster-360', width:360, height:540,
    result:['Dữ liệu từ 5 giây đầu giúp mô hình xếp hạng video theo tương tác tốt hơn một chút.',
      'Cues from the first five seconds slightly improved how well models ranked videos by engagement.']
  }
];

function storyStudies() {
  const counts = new Intl.NumberFormat(tr('vi-VN','en-US'));
  return `<ul class="study-list" aria-label="${tr('Nghiên cứu và minh chứng','Studies and evidence')}">
    ${storyStudyData.map(study => `<li>
      <a class="study-link" href="#${study.id}" aria-haspopup="dialog">
        <span class="study-meta"><strong>${study.label}</strong><span>${counts.format(study.videos)} ${tr('video','videos')}</span></span>
        <span class="study-result">${t(study.result)}</span>
        <span class="sr">${tr('Xem nghiên cứu và minh chứng','View study and evidence')}</span>${arrow}
      </a>
    </li>`).join('')}
  </ul>`;
}

function storyStudyVisual() {
  return `<div class="study-fan">
    ${storyStudyData.map(study => `<a class="study-sheet" href="#${study.id}" aria-haspopup="dialog"
        aria-label="${tr('Xem minh chứng','View evidence')} · ${study.label}">
      <img data-src="assets/previews/${study.preview}.webp" width="${study.width}" height="${study.height}" decoding="async" alt="">
      <span class="study-tag" aria-hidden="true">${study.tag} ${arrow}</span>
    </a>`).join('')}
  </div>`;
}
