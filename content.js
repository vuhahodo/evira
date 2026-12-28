// Labels are Vietnamese first, English second. Source titles and author order follow the originals.
const labels = {
  all: ['Tất cả', 'All'],
  awards: ['Giải thưởng', 'Awards'],
  papers: ['Bài báo khoa học', 'Research papers'],
  news: ['Báo chí', 'Press'],
  video: ['Video', 'Video']
};
// The first key is the section's permanent link. Other keys filter its entries.
const awardLabels = {
  awards: ['Tất cả', 'All'],
  'awards-international': ['Quốc tế', 'International'],
  'awards-city': ['Thành phố', 'City'],
  'awards-university': ['Đại học', 'University']
};
const paperLabels = {
  papers: ['Tất cả', 'All'],
  'papers-aicon': 'EAI AICON',
  'papers-defi': 'DEFI'
};
const press = [
  null,
  {"name":"Báo Đà Nẵng","url":"https://baodanang.vn/de-startup-cong-nghe-vuon-xa-3351047.html","image":"press/p1.jpg"},
  {"name":"Báo Đà Nẵng","url":"https://baodanang.vn/kien-tao-he-sinh-thai-nghien-cuu-va-khoi-nghiep-sinh-vien-asean-3343954.html","image":"press/p2.jpg"},
  {"name":"Tạp chí Đông Nam Á","url":"https://tapchidongnama.vn/cong-dong-hoc-thuat-dong-nam-a-thuc-day-chuyen-doi-so-dap-ung-sat-nhu-cau-thuc-tien-va-phat-trien-ben-vung/","image":"press/p3.jpg"},
  {"name":"DNRT · Đà Nẵng TV","url":"https://dnrt.vn/chi_tiet-188830","image":"press/p4.jpg"},
  // The same story was also at https://www.danangtv.vn/chi_tiet-188830.
  // Keep source numbers stable and point to the working DNRT copy.
  null,
  {"name":"Vietnam.vn","url":"https://www.vietnam.vn/kien-tao-he-sinh-thai-nghien-cuu-va-khoi-nghiep-sinh-vien-asean","image":"press/p6.jpg"},
  {"name":"Đại học Đà Nẵng","url":"https://www.udn.vn/tin-tuc-khac/chi-tiet/sinh-vien-dhdn-voi-du-an-cong-nghe-uom-tao-tai-vuon-uom-doanh-nghiep-dnes","image":"press/p7.jpg"},
  {"name":"Đoàn Đại học Đà Nẵng","url":"https://tuoitredhdn.udn.vn/doan-dai-hoc-da-nang/tam-guong-thanh-nien-khoi-nghiep-lap-than-lap-nghiep-tieu-bieu/tam-guong-thanh-nien-khoi-nghiep-lap-than-lap-nghiep-tieu-bieu-evira-ung-dung-ai-da-phuong-thuc-trong-phan-tich-video-thuong-mai-dien-tu-nang-cao-hieu-qua-kinh-doanh-2002.html","image":"press/p8.jpg"},
  {"name":"Sinh Viên Việt Nam · Tiền Phong","url":"https://svvn.tienphong.vn/sinh-vien-da-nang-thang-lon-cuoc-thi-y-tuong-sang-tao-va-khoi-nghiep-dong-nam-a-post1859005.tpo","image":"press/p9.jpg"}
];
const udn = 'https://www.udn.vn/tin-tuc/tin-tuc-su-kien/chi-tiet/';
const vku = ['Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn', 'Vietnam–Korea University of Information and Communication Technology'];
const due = ['Trường Đại học Kinh tế, Đại học Đà Nẵng', 'University of Economics, The University of Danang'];
const teamMembers = [
  ['Trương Công Hoàng Thành', ['Trưởng nhóm','Team lead'], vku, 'Thanh.jpg', 'thanhtch.22git@vku.udn.vn'],
  ['Nguyễn Thị Hồng Phúc', ['Phân tích nghiệp vụ','Business analyst'], due, 'Phuc.jpg', '241121325127@due.udn.vn'],
  ['Huỳnh Thị Phước', ['Phân tích nghiệp vụ','Business analyst'], vku, 'phuoc', 'phuocht.22git@vku.udn.vn'],
  ['Trương Huỳnh Mỹ Tâm', ['Phân tích nghiệp vụ','Business analyst'], vku, 'tam', 'tamthm.22git@vku.udn.vn'],
  ['Nguyễn Bảo Gia Hân', ['Phân tích nghiệp vụ','Business analyst'], vku, 'Han.jpg', 'hannbg.22im@vku.udn.vn'],
  ['Hồ Đình Tuấn Kiệt', ['Lập trình viên Fullstack','Fullstack Developer'], vku, 'kiet', 'kietdht.22ite@vku.udn.vn'],
  ['Lê Thị Ngọc Bích', ['Lập trình viên Fullstack','Fullstack Developer'], vku, 'Bich.png'],
  ['Đỗ Phúc Vũ Hà', ['Phát triển AI','AI developer'], vku, 'Ha.jpg', 'hadpv.23ai@vku.udn.vn'],
  ['Võ Lê Quang Minh', ['Phát triển AI','AI developer'], vku, 'Minh.jpg', 'minhvlq.26itb@vku.udn.vn']
];
const advisors = [
  ['Lê Phước Cửu Long','Long.png','lpclong@vku.udn.vn',
    ['Khoa Kinh tế số và Thương mại điện tử','Faculty of Digital Economy and E-Commerce']],
  ['Lê Thị Thu Nga','Nga.png','lttnga@vku.udn.vn',
    ['Khoa Khoa học máy tính','Faculty of Computer Science']]
];
const pisiStudents = 'Trương Công Hoàng Thành, Hồ Đình Tuấn Kiệt, Huỳnh Thị Phước, Trương Huỳnh Mỹ Tâm, Nguyễn Bảo Gia Hân';
const stories = [
  {
    id:'apisi', type:'awards', category:'awards-international', label:'ACIR+ · APISI 2026', date:'11.07.2026',
    title:['Giải Nhất APISI 2026', 'First Prize at APISI 2026'],
    prize:['Giải Nhất','First Prize'],
    event:['Chương trình Ươm mầm ý tưởng sáng\u00a0tạo và khởi nghiệp sinh viên Đông Nam Á','The 2nd ACIR+ Program Incubation of Start-ups and Innovation'],
    desc:['Ban tổ chức APISI chọn 6 dự án vào chung kết từ 50 hồ sơ. EVIRA giành giải Nhất với nền tảng AI phân tích video thương mại điện tử.', 'APISI selected six finalists from 50 entries. EVIRA won first prize for its AI platform for e-commerce video analytics.'],
    team:'Trương Công Hoàng Thành, Trương Huỳnh Mỹ Tâm, Huỳnh Thị Phước, Hồ Đình Tuấn Kiệt, Nguyễn Bảo Gia Hân', mentors:'TS. Lê Phước Cửu Long',
    image:'APISI.jpg', size:[1080,715], proof:'ACIR.jpg',
    photoCaption:['Đại diện EVIRA nhận giải Nhất APISI tại Đà Nẵng, ngày 11/7/2026','EVIRA representatives receiving first prize at APISI in Da Nang, July 11, 2026'],
    source:['VKU','https://vku.udn.vn/vi/vku-khang-dinh-vai-tro-tien-phong-kien-tao-he-sinh-thai-nghien-cuu-doi-moi-sang-tao-va-khoi-nghiep-sinh-vien-asean-qua-awris-apisi-2026/'],
    url:udn+'truong-dai-hoc-cong-nghe-thong-tin-va-truyen-thong-viet-han-dhdn-voi-chuoi-hoi-thao-doi-moi-sang-tao-khoi-nghiep-quoc-te-awris-apisi-2026'
  },
  {
    id:'pisi', type:'awards', category:'awards-university', label:'VKU · PISI 2026', date:'23.06.2026',
    title:['Giải Nhì PISI 2026', 'Second Prize at PISI 2026'],
    prize:['Giải Nhì','Second Prize'],
    event:['Chương trình Ươm mầm ý tưởng sáng tạo và khởi nghiệp','Student Innovation and Startup Incubation Program'],
    desc:['Từ 46 ý tưởng và dự án tham gia PISI tại VKU, ban giám khảo chọn 6 đội vào chung kết. EVIRA giành giải Nhì.', 'Of the 46 entries in VKU’s student innovation and startup program, six teams reached the final. EVIRA won second prize.'],
    team:pisiStudents, mentors:'TS. Lê Phước Cửu Long',
    image:'press/pisi-vku.jpg', size:[1620,1080], proof:'KNDMST.jpg',
    photoCaption:['EduMate nhận giải Nhất và EVIRA nhận giải Nhì tại PISI 2026 · Ảnh VKU','EduMate and EVIRA receiving first and second prizes at PISI 2026 · Photo by VKU'],
    source:['VKU','https://vku.udn.vn/vi/chung-ket-pisi-2026-lan-toa-tinh-than-doi-moi-sang-tao-ai-dan-dat-xu-huong-khoi-nghiep-cong-nghe-cua-sinh-vien/'],
    url:udn+'pisi-2026-lan-toa-tinh-than-doi-moi-sang-tao-va-khoi-nghiep-trong-sinh-vien'
  },
  {
    id:'siec', type:'awards', category:'awards-university', label:'SIEC 2026', date:'27.09.2026', size:[1240,806],
    certificate:['Giấy khen ký ngày 06/10/2026 theo Quyết định 3995/QĐ-ĐHĐN','Commendation signed on 6 October 2026 under Decision 3995/QĐ-ĐHĐN'],
    title:['Giải Khuyến khích SIEC 2026', 'Consolation Prize at SIEC 2026'],
    prize:['Giải Khuyến khích','Consolation Prize'],
    event:['Cuộc thi Khởi nghiệp đổi mới sáng tạo trong sinh viên của Đại học Đà Nẵng','University of Danang Student Innovation and Entrepreneurship Competition'],
    desc:['EVIRA là một trong 10 dự án được chọn thuyết trình tại chung kết cấp Đại học Đà Nẵng sau các vòng tuyển chọn từ gần 200 dự án và sản phẩm sinh viên. Nhóm giành giải Khuyến khích.', 'EVIRA was one of 10 projects selected from nearly 200 student entries to pitch at the University of Danang final. The team earned a consolation prize.'],
    team:'Trương Công Hoàng Thành, Hồ Đình Tuấn Kiệt, Trương Huỳnh Mỹ Tâm, Nguyễn Bảo Gia Hân, Nguyễn Thị Hồng Phúc', mentors:'TS. Lê Phước Cửu Long, TS. Lê Thị Thu Nga',
    image:'press/siec-udn.jpg', proof:'KNSV.jpg',
    photoCaption:['SoulViet và EVIRA nhận giải Khuyến khích tại SIEC 2026 · Ảnh Đại học Đà Nẵng','SoulViet and EVIRA receiving consolation prizes at SIEC 2026 · Photo by the University of Danang'],
    url:'https://www.udn.vn/tin-tuc-khac/chi-tiet/chung-ket-cuoc-thi-khoi-nghiep-doi-moi-sang-tao-trong-sinh-vien-nam-2026-be-phong-cho-cac-du-an-khoi-nghiep-vuon-cao'
  },
  {
    id:'surf', type:'awards', category:'awards-city', label:'SURF 2026', date:'19.08.2026', size:[1536,2048],
    certificate:['Giấy chứng nhận ký ngày 18/08/2026 theo Quyết định 184/QĐ-BTC','Certificate signed on 18 August 2026 under Decision 184/QĐ-BTC'],
    title:['Giải Khuyến khích SURF 2026', 'Consolation Prize at SURF 2026'],
    prize:['Giải Khuyến khích','Consolation Prize'],
    event:['Top 4 bảng Sinh viên tại Cuộc thi Khởi nghiệp đổi mới sáng tạo thành phố Đà Nẵng','Top 4 in the student category at the Da Nang Innovation Startup Competition'],
    desc:['EVIRA lọt vào Top 4 bảng Sinh viên và giành giải Khuyến khích tại chung kết Cuộc thi Khởi nghiệp đổi mới sáng tạo thành phố Đà Nẵng.', 'EVIRA reached the top 4 in the student category and received a consolation prize at the Da Nang Innovation Startup Competition.'],
    image:'press/surf-evira.jpg', proof:'SURF.jpeg', clipping:'press/surf.jpg',
    photoCaption:['Đại diện EVIRA tại lễ trao giải SURF ngày 19/08/2026 · Ảnh Đoàn Đại học Đà Nẵng','EVIRA at the SURF awards ceremony on 19 August 2026 · Photo by the University of Danang Youth Union'],
    source:['UED','https://ued.udn.vn/2026/08/19/ued-dong-hanh-cung-ngay-hoi-khoi-nghiep-doi-moi-sang-tao-thanh-pho-da-nang-surf-2026/'],
    url:udn+'du-an-khoi-nghiep-cua-sinh-vien-dhdn-xuat-sac-dat-giai-nhat-cuoc-thi-khoi-nghiep-doi-moi-sang-tao-thanh-pho-da-nang-surf-2026'
  },
  // These press stories also document milestones. Each appears only once in All.
  {
    id:'dnes', type:'news', sources:[7], date:'09.09.2026', image:'press/evira-dnes.jpg', size:[545,320],
    milestone:{label:'DNES · 2026',title:['EVIRA là một trong 15 dự án được chọn ươm tạo tại DNES','EVIRA selected for the 15-project DNES incubator cohort']},
    title:['Sinh viên ĐHĐN với Dự án công nghệ ươm tạo tại Vườn ươm doanh nghiệp DNES', 'University of Danang students join the DNES technology incubator'],
    desc:['Vườn ươm Doanh nghiệp Đà Nẵng (DNES) chọn EVIRA cùng 14 dự án khác tham gia chương trình Ươm tạo công nghệ 2026. Nhóm tập trung kiểm chứng nhu cầu của khách hàng và hoàn thiện mô hình kinh doanh.', 'The Da Nang Business Incubator (DNES) selected EVIRA and 14 other projects for its 2026 technology incubation program. The team focused on testing customer demand and refining its business model.']
  },
  {
    id:'youth', type:'news', sources:[8], date:'06.10.2026', image:'press/evira-pitch.jpg', size:[2048,1367],
    milestone:{label:'Đoàn Đại học Đà Nẵng',title:['EVIRA được giới thiệu trong chuyên mục gương thanh niên khởi nghiệp tiêu biểu','University of Danang Youth Union spotlights EVIRA in its young entrepreneurs series']},
    title:['EVIRA ứng dụng AI đa phương thức trong phân tích video thương mại điện tử','How EVIRA applies multimodal AI to e-commerce video analysis'],
    desc:['Đoàn Đại học Đà Nẵng giới thiệu hành trình nhóm sinh viên kết hợp hình ảnh, âm thanh, lời nói và phản hồi của người xem để phân tích video bán hàng.', 'The University of Danang Youth Union profiles the students behind EVIRA and their work combining visuals, audio, speech and viewer feedback to analyze shopping videos.']
  },
  {
    id:'aicon', type:'papers', category:'papers-aicon', label:'EAI AICON 2026', date:'06.12.2026',
    result:['Mô hình XGBoost đạt tương quan thứ hạng Spearman trung bình 0,1923 trong từng kênh, so với 0,1236 khi chỉ xếp theo thứ tự đăng. Hồ sơ và lịch sử của nhà sáng tạo chiếm 44,4% tổng độ quan trọng theo SHAP.', 'XGBoost achieved a mean within-creator Spearman rank correlation of 0.1923, compared with 0.1236 for posting order alone. Creator profile and history accounted for 44.4% of total SHAP importance.'],
    demo:{
      number:8, label:['Xem thống kê nhà sáng tạo','View creator stats'],
      summary:['Với 135.460 video TikTok, nhóm thử cách nhận diện video bứt phá bằng cách so sánh với các bài đăng trước của cùng kênh.', 'Using 135,460 TikTok videos, the team tested whether past posts from the same creator can help identify standout videos.']
    },
    question:['Thế nào là một video bứt phá?', 'What makes a video a breakout hit?'],
    finding:['Breakout Score cho biết một video vượt các video trước của cùng kênh đến đâu. Nhóm đã kiểm tra chỉ số này trên 135.460 video của 4.717 nhà sáng tạo.', 'The Breakout Score compares each video with earlier posts by the same creator. The team tested it on 135,460 videos from 4,717 creators.'],
    title:'Beyond Virality Prediction: An Explainable Creator-Centric Framework for Breakout Content Discovery on TikTok',
    authors:'Thanh Truong-Cong-Hoang, Bich Le-Thi-Ngoc, Ha Do-Phuc-Vu, Nga Le-Thi-Thu',
    desc:['Video nào nổi bật so với những lần đăng trước của chính nhà sáng tạo đó? Nhóm phát triển chỉ số Breakout Score và đánh giá hồi cứu trên 135.460 video TikTok của 4.717 nhà sáng tạo trong bộ dữ liệu TIDES.', 'Which videos stand out against a creator’s own past performance? The team developed a Breakout Score and evaluated it retrospectively on 135,460 TikTok videos by 4,717 creators in the TIDES dataset.'],
    session:'S4A-2', paperId:'366487', time:'08:15–08:30',
    program:'https://aicon-conf.eai-conferences.org/2026/final-program/',
    book:'https://aicon-conf.eai-conferences.org/2026/wp-content/uploads/sites/1042/2026/12/EAI-AICON-2026-Book-of-Abstracts.pdf#page=50',
    image:'aicon-abstract.png', size:[835,908], proof:'aicon.jpg', pdf:'aicon.pdf'
  },
  {
    id:'defi-hook', type:'papers', category:'papers-defi', label:'DEFI 2026', date:'30.12.2026',
    repository:'https://github.com/thanhkira16/ViTIED-Hook',
    result:['Điểm tương tác (ES) quy đổi lượt thích, bình luận, chia sẻ và lưu trên mỗi 100 lượt xem sang thang 0–100. Với CatBoost, chú thích và hashtag chiếm 59,02% tổng độ quan trọng theo SHAP, các đặc trưng mở đầu chiếm 21,13%. Nhóm chưa kiểm định ý nghĩa thống kê của mức cải thiện.', 'Engagement Score (ES) scales likes, comments, shares and saves per 100 views to 0–100. For CatBoost, captions and hashtags accounted for 59.02% of SHAP importance and opening features for 21.13%. The improvement was not tested for statistical significance.'],
    demo:{
      number:7, label:['Xem phân tích 5 giây đầu','View opening analysis'],
      summary:['Trên 7.046 video tiếng Việt, thông tin từ năm giây đầu giúp các mô hình xếp hạng mức tương tác chính xác hơn một chút.', 'Across 7,046 Vietnamese videos, cues from the opening five seconds slightly improved how well models ranked videos by engagement.']
    },
    shortTitle:['Năm giây đầu','The First Five Seconds'],
    scheduleRow:[793,895],
    question:['Năm giây đầu có giúp dự đoán tương tác?', 'Can the first five seconds help predict engagement?'],
    finding:['Trên 7.046 video tiếng Việt, dữ liệu từ năm giây mở đầu giúp cả năm mô hình xếp hạng mức tương tác tốt hơn một chút.', 'Across 7,046 Vietnamese videos, all five models ranked engagement slightly more accurately with cues from the first five seconds.'],
    title:'The First Five Seconds: Assessing Multimodal Hook Features for Engagement Score Prediction in TikTok Videos',
    authors:'Thanh Truong-Cong-Hoang, Tam Truong-Huynh-My, Bich Le-Thi-Ngoc, Phuoc Huynh-Thi, Ha Do-Phuc-Vu, Nga Le-Thi-Thu',
    desc:['Nhóm phân tích 7.046 video TikTok tiếng Việt của 358 nhà sáng tạo. Khi bổ sung 14 đặc trưng của năm giây mở đầu, tương quan Spearman trung bình của CatBoost tăng từ 0,2213 lên 0,2350. Mô hình xếp hạng video tốt hơn một chút nhưng vẫn khó dự đoán chính xác điểm tương tác.', 'The team analyzed 7,046 Vietnamese TikTok videos from 358 creators. Adding 14 features from the opening five seconds raised CatBoost’s mean Spearman correlation from 0.2213 to 0.2350. Video ranking improved modestly, while exact engagement scores remained difficult to predict.'],
    paperId:'87', time:'11:05–11:10', image:'defi-87-poster.jpg', size:[794,1191], invitation:'defi-hook.jpg', pdf:'defi-hook.pdf'
  },
  {
    id:'defi-shap', type:'papers', category:'papers-defi', label:'DEFI 2026', date:'30.12.2026',
    repository:'https://github.com/vuhahodo/DEFI-2026-TikTok',
    result:['Viral Score (VS) tính lượt thích, bình luận và chia sẻ trên 100 lượt xem. Khi chia dữ liệu ngẫu nhiên, phong cách nội dung chiếm 59,08% tổng độ quan trọng theo SHAP. R² đạt 0,6008 với cách chia này, 0,4515 khi chia theo thời gian và 0,1650 với nhà sáng tạo mới.', 'Viral Score (VS) counts likes, comments and shares per 100 views. Content style accounted for 59.08% of SHAP importance on a random split. R² was 0.6008 on that split, 0.4515 on a temporal split and 0.1650 for unseen creators.'],
    demo:{
      number:2, label:['Xem điểm thử nghiệm','View experimental score'],
      summary:['Trong nghiên cứu trên 229.946 video, mô hình dựa nhiều nhất vào phong cách nội dung và dự đoán kém chính xác hơn với các kênh mới.', 'In a study of 229,946 videos, the model relied most on content style and was less accurate for creators outside its training data.']
    },
    shortTitle:['Phân tích SHAP','SHAP Analysis'],
    scheduleRow:[710,793],
    question:['Mô hình dựa nhiều nhất vào yếu tố nào?', 'Which signals matter most to the model?'],
    finding:['Trong nghiên cứu trên 229.946 video, phong cách nội dung là nhóm đặc trưng quan trọng nhất khi dự đoán tương tác. Kết quả này nhất quán qua cả ba cách chia dữ liệu.', 'In a study of 229,946 videos, content style ranked first among feature groups for predicting engagement. That result held across all three data splits.'],
    title:'Understanding TikTok Engagement: A Robust SHAP-Based Analysis of Multimodal Factors',
    authors:'Ha Do-Phuc-Vu, Thanh Truong-Cong-Hoang, Bich Le-Thi-Ngoc, Nga Le-Thi-Thu',
    desc:['Trên 229.946 video TikTok, nhóm dùng SHAP để so sánh 145 đặc trưng. Phong cách nội dung đứng đầu trong cả ba cách chia dữ liệu. Mô hình dự đoán kém chính xác hơn với những nhà sáng tạo chưa xuất hiện trong dữ liệu huấn luyện.', 'The team used SHAP to compare 145 features across 229,946 TikTok videos. Content style ranked first as a group across all three data splits. Predictions were less accurate for creators absent from the training data.'],
    paperId:'11', time:'11:00–11:05', image:'defi-11-poster.jpg', size:[1707,2560], invitation:'defi-shap.jpg', pdf:'defi-shap.pdf'
  },
  {
    id:'svvn', type:'news', sources:[9], date:'12.07.2026', size:[1162,269],
    title:['Sinh viên Đà Nẵng thắng lớn cuộc thi ý tưởng sáng tạo và khởi nghiệp Đông Nam Á','Da Nang students win at the Southeast Asian innovation and startup competition'],
    desc:['Chuyên trang Sinh Viên Việt Nam của báo Tiền Phong đưa tin về 6 dự án vào chung kết APISI và giải Nhất của EVIRA.', 'Tiền Phong’s student publication reports on the six APISI finalists and EVIRA’s first prize.']
  },
  {
    id:'startup', type:'news', sources:[1,4], date:'05.09.2026', size:[1000,370],
    title:['Để startup công nghệ vươn xa', 'Helping technology startups go further'],
    desc:['Trưởng nhóm Trương Công Hoàng Thành giới thiệu cách EVIRA giúp doanh nghiệp phân tích video bán hàng và livestream.', 'Team lead Trương Công Hoàng Thành explains how businesses can use EVIRA to analyze sales videos and livestreams.']
  },
  {
    id:'asean', type:'news', sources:[2,6], date:'11.07.2026', size:[1000,422],
    title:['Kiến tạo hệ sinh thái nghiên cứu và khởi nghiệp sinh viên ASEAN', 'Building a research and startup ecosystem for ASEAN students'],
    desc:['Báo Đà Nẵng đưa tin về chuỗi sự kiện AWRIS và APISI tại VKU, nơi EVIRA giành giải Nhất hạng mục khởi nghiệp.', 'Báo Đà Nẵng reports on AWRIS and APISI at VKU, where EVIRA won first prize in the startup competition.']
  },
  {
    id:'dong-nam-a', type:'news', sources:[3], date:'12.07.2026', size:[1216,464],
    title:['Cộng đồng học thuật Đông Nam Á thúc đẩy chuyển đổi số, đáp ứng sát nhu cầu thực tiễn và phát triển bền vững', 'Southeast Asian academics promote digital transformation to meet practical needs and support sustainable development'],
    desc:['Tạp chí Đông Nam Á điểm lại các dự án sinh viên tại APISI 2026 và kết quả giải Nhất của EVIRA.', 'The magazine covers student projects at APISI 2026 and EVIRA’s first prize.']
  },
  {
    id:'pitching-apisi', type:'video', label:'APISI 2026', date:'11.07.2026',
    title:['EVIRA pitching tại chung kết APISI 2026','EVIRA’s pitch at the APISI 2026 final'],
    desc:['Nhóm EVIRA trình bày cách phân tích video bán hàng, dự đoán Viral Score và xây dựng mô hình doanh thu trước ban giám khảo APISI.', 'The team presents EVIRA’s approach to analyzing sales videos, predicting Viral Score and generating revenue to the APISI judges.'],
    image:'apisi-pitch.jpg', size:[1280,720], file:'apisi.mp4', duration:'11:03',
    chapters:[
      [10,'00:10',['Mở đầu','Opening act']],
      [110,'01:50',['Điểm mù dữ liệu','Data blind spots']],
      [160,'02:40',['Thị trường phân tích video','Video analytics market']],
      [205,'03:25',['Thu thập dữ liệu','Data collection']],
      [228,'03:48',['Mô hình công nghệ','Technical model']],
      [308,'05:08',['Dự đoán Viral Score','Viral Score prediction']],
      [436,'07:16',['Mô hình doanh thu','Revenue model']],
      [510,'08:30',['Chiến lược giá','Pricing strategy']]
    ]
  },
  {
    id:'phong-su', type:'video', label:['Phóng sự', 'Feature'], date:'24.12.2026',
    title:['Khởi nghiệp thời AI: Khi ý tưởng không còn là tất cả', 'Starting up in the age of AI: When an idea is no longer enough'],
    desc:['Phóng sự của Tuổi trẻ Đại học Đà Nẵng về cách EVIRA phân tích video và giúp người dùng kiểm tra kết quả trên từng đoạn phim gốc.', 'A feature by the University of Danang Youth Union on how EVIRA analyzes video and lets users check its findings against the original footage.'],
    image:'video.jpg', size:[1280,720], file:'video.mp4', duration:'10:19',
    url:'https://www.facebook.com/reel/1785558269570805/',
    chapters:[
      [34,'00:34',['EVIRA phân tích video','How EVIRA analyzes video']],
      [140,'02:20',['AI nhận diện nội dung','How AI identifies video content']],
      [200,'03:20',['Nhu cầu người dùng','Matching results to user needs']],
      [221,'03:41',['Đối chiếu với video gốc','Checking the original video']],
      [320,'05:20',['Trải nghiệm sử dụng','Improving the user experience']],
      [388,'06:28',['Công nghệ phía sau giao diện','Behind the interface']],
      [460,'07:40',['Lựa chọn công nghệ','When to use AI']],
      [540,'09:00',['Đánh giá ý tưởng','Evaluating a startup idea']]
    ]
  }
];
for (const story of stories) {
  if (story.sources) {
    const source = press[story.sources[0]];
    story.label = source.name;
    story.image ??= source.image;
  }
  if (story.id.startsWith('defi-')) {
    story.session = 'Poster A · Track 2';
    story.program = 'https://defi.vku.udn.vn/program/';
  }
}

// Topics drawn from the AICON, DEFI, CSoNet, AMI and RAIDS manuscripts.
const researchAreas = [
  'Machine Learning',
  'Explainable AI',
  'Multimodal Video Analysis',
  'Social Media Analytics',
  'Music Analytics'
];
