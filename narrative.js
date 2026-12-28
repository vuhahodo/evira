// Each pair follows the portfolio’s [Vietnamese, English] language order.
const narrativeChapters = [
  {
    slug: 'problem',
    label: ['Bài toán', 'The problem'],
    title: ['Tiệm bánh nên mở đầu video ra sao?', 'How should a bakery start its video?'],
    body: [
      'EVIRA dùng AI giúp người bán so sánh những giây đầu của các video TikTok. Một video đặt dòng chữ lớn trên hình hộp bánh. Video kia quay cận cảnh lớp vỏ vàng óng.',
      'EVIRA uses AI to help sellers compare TikTok openings. One video puts a headline over boxes of pastries. Another opens with a close-up of golden crusts.'
    ],
    caption: ['Hai cách giới thiệu bánh trong thư viện EVIRA', 'Two openings from EVIRA’s ad library']
  },
  {
    slug: 'action',
    label: ['Phân tích', 'In action'],
    title: ['“Vị nào ngon nhất vậy anh?”', '“Which flavor tastes best?”'],
    body: [
      'Bánh xuất hiện ngay ở khung hình đầu, còn câu hỏi nằm trong đoạn thoại từ giây thứ sáu. Nếu mở video bằng câu hỏi ấy thì sao?',
      'The first video opens with boxes of pastries. In the transcript, a customer’s question appears in the segment starting at six seconds. What if the video opened with that question?'
    ],
    caption: ['Năm giây đầu và lời thoại của cùng một video', 'The opening five seconds and the transcript of the same video']
  },
  {
    slug: 'science',
    label: ['Nghiên cứu', 'Research'],
    title: ['Năm giây đầu cho biết điều gì?', 'What can five seconds tell us?'],
    body: [
      'Để hiểu vì sao một video nổi bật, nhóm đã nghiên cứu cả lịch sử kênh, phong cách nội dung và cách mở đầu. Mỗi bài báo dùng một mẫu video riêng.',
      'The team studied three clues to what makes a video stand out. Each paper examines a different sample of TikTok videos.'
    ],
    caption: ['Ba bài báo được AICON và DEFI 2026 chấp nhận', 'Three papers accepted at AICON and DEFI 2026']
  },
  {
    slug: 'creation',
    label: ['Sáng tạo', 'Creation'],
    title: ['Từ ý tưởng đến từng cảnh quay', 'From a script idea to individual scenes'],
    body: [
      'Trong trình tạo kịch bản, tiệm bánh có thể thử một ý tưởng mới. Mở bằng câu hỏi chọn vị, rồi quay cận từng loại bánh. Ví dụ về quảng cáo mỹ phẩm cho thấy cách chỉnh từng cảnh sau đó.',
      'The bakery could try a new idea in the script builder. Start with the question about flavors, then show each pastry up close. A separate skincare ad shows how sellers can edit individual scenes.'
    ],
    caption: ['Trình tạo kịch bản và bản dựng quảng cáo mỹ phẩm', 'Script builder and a skincare ad in the video editor']
  },
  {
    slug: 'recognition',
    label: ['Dấu mốc', 'Milestones'],
    title: ['Bốn giải thưởng từ tháng 6 đến tháng 9', 'Four awards from June to September'],
    body: [
      'EVIRA giành giải Nhất APISI sau khi vào chung kết cùng 5 dự án khác. DNES cũng chọn EVIRA vào nhóm 15 dự án ươm tạo năm 2026.',
      'EVIRA won first prize at APISI as one of six finalists. The Da Nang Business Incubator also selected EVIRA for its 2026 cohort of 15 projects.'
    ],
    caption: ['Đại diện EVIRA nhận giải Nhất APISI tại Đà Nẵng, tháng 7/2026', 'EVIRA accepting first prize at APISI in Da Nang, July 2026']
  },
  {
    slug: 'team',
    label: ['Đội ngũ', 'Team'],
    title: ['Ai xây dựng EVIRA?', 'Who builds EVIRA?'],
    body: [
      'Chín sinh viên Đại học Đà Nẵng cùng phụ trách phân tích nghiệp vụ, phát triển phần mềm và nghiên cứu AI dưới sự hướng dẫn của hai giảng viên.',
      'Nine students at the University of Danang bring together business analysis, software engineering and AI research. Two faculty advisors guide their work.'
    ],
    caption: ['Đại diện nhóm trình bày cách EVIRA phân tích video', 'Team members presenting how EVIRA analyzes video']
  },
  {
    slug: 'next',
    label: ['Bước tiếp theo', 'Next steps'],
    title: ['Mở bằng câu hỏi có hiệu quả hơn?', 'Would opening with a question work better?'],
    body: [
      'Điểm thử nghiệm của EVIRA dựa trên dữ liệu tổng hợp và không dự báo lượt xem. Tiệm bánh có thể giữ nguyên phần còn lại của video, thử hai cách mở đầu rồi so sánh tỷ lệ người xem tiếp sau 5 giây.',
      'EVIRA’s experimental score uses synthetic data and cannot predict views. The bakery could test both openings, keep the rest of the video the same and compare the share of viewers who stay past five seconds.'
    ],
    caption: ['Video tiệm bánh đạt 45,3/100 trên thang điểm thử nghiệm', 'The bakery video’s experimental score is 45.3 out of 100']
  }
];
