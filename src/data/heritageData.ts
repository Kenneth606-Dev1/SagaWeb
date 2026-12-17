export type HeritageItem = {
  id: string;
  code: string;
  name: string;
  work: string;
  artist: string;
  feature: string;
  infoDescription: string;
  youtube: string;
};

export type Station = HeritageItem & { chapter: string };
export type Instrument = HeritageItem & { family: "day" | "hoi" | "go" };

export type Chapter = {
  id: string;
  index: string;
  label: string;
  titleLines: string[];
  intro: string;
  /** Background zone that starts at this chapter's gate. */
  zone?: "dark" | "crimson";
};

export const chapters: Chapter[] = [
  {
    id: "bac-bo",
    index: "01",
    label: "Bắc Bộ",
    titleLines: ["Bắc Bộ", "& Đất Tổ"],
    intro:
      "Từ canh hát Quan họ Kinh Bắc đến chiếu chèo, cửa đình và đền Hùng — nơi những làn điệu cổ nhất gặp nhịp điện tử.",
  },
  {
    id: "mien-trung",
    index: "02",
    label: "Miền Trung",
    titleLines: ["Miền Trung", "& Cung Đình"],
    intro:
      "Nét trang nghiêm của nhã nhạc Huế và tiếng hô hóm hỉnh của hội bài chòi cùng bước vào bản phối mới.",
    zone: "dark",
  },
  {
    id: "nam-bo",
    index: "03",
    label: "Nam Bộ",
    titleLines: ["Nam Bộ"],
    intro:
      "Miệt vườn phù sa, câu vọng cổ và tiếng đờn tài tử phóng khoáng trên nền nhịp điệu hôm nay.",
  },
  {
    id: "tay-nguyen",
    index: "04",
    label: "Tây Nguyên & Núi Bắc",
    titleLines: ["Tây Nguyên", "& Miền Núi", "Phía Bắc"],
    intro: "Cồng chiêng đại ngàn và tiếng đàn tính bản làng bùng lên thành năng lượng lễ hội.",
    zone: "crimson",
  },
];

export const stations: Station[] = [
  {
    id: "quan-ho",
    chapter: "bac-bo",
    code: "1.1",
    name: "Dân ca Quan họ Bắc Ninh",
    work: "Bắc Bling (Bắc Ninh)",
    artist: "Hòa Minzy ft. NSƯT Xuân Hinh x Masew x Tuấn Cry",
    feature:
      "Khai thác lối hát đối đáp giao duyên đặc trưng vùng Kinh Bắc cùng cách luyến láy nảy hạt mượt mà; tái hiện áo tứ thân, nón quai thao, tục mời trầu và tinh thần sinh hoạt cộng đồng rộn ràng.",
    infoDescription: 'Loại hình dân ca giao duyên nổi tiếng ở vùng Kinh Bắc, thường được thể hiện qua hình thức hát đối đáp giữa liền anh và liền chị. Quan họ nổi bật với giai điệu mượt mà và lời ca giàu tình cảm.',
    youtube: "http://www.youtube.com/watch?v=CL13X-8o4h0",
  },
  {
    id: "ca-tru",
    chapter: "bac-bo",
    code: "1.2",
    name: "Ca trù",
    work: "Lá Ngọc Cành Vàng",
    artist: "Kiều Anh x Tuấn Cry x DuongK",
    feature:
      "Kế thừa kỹ thuật thanh nhạc tinh tế (nhả chữ tròn vành, ém hơi, ngân rung, nảy hạt) dựa trên khuôn phách ca trù cổ trong không gian đài các kết hợp âm nhạc điện tử đương đại.",
    infoDescription: 'Loại hình nghệ thuật diễn xướng truyền thống kết hợp giữa ca hát, thơ ca và nhạc cụ. Ca trù thường có ca nương hát cùng đàn đáy và tiếng phách, mang tính nghệ thuật và tính bác học cao.',
    youtube: "https://www.youtube.com/watch?v=mEo5iHQifts",
  },
  {
    id: "hat-xoan",
    chapter: "bac-bo",
    code: "1.3",
    name: "Hát Xoan Phú Thọ",
    work: "Trò Chơi í a Trời Cho",
    artist: "Hà Myo x Thế Phương VBK",
    feature:
      'Đưa nguyên bản các câu hát lề lối và hát hội đặc trưng đất Tổ (tiếng đưa hơi "í a") hòa quyện cùng nhịp trống và nhạc điện tử/Rap tại Đền Hùng và đồi chè Long Cốc.',
    infoDescription: 'Loại hình dân ca nghi lễ có nguồn gốc từ vùng đất Phú Thọ, gắn với tín ngưỡng thờ cúng Hùng Vương. Hát Xoan thường được biểu diễn vào dịp đầu xuân, kết hợp hát, múa và nhạc cụ dân gian.',
    youtube: "http://www.youtube.com/watch?v=rqozqSNBgZI",
  },
  {
    id: "cheo",
    chapter: "bac-bo",
    code: "1.4",
    name: "Chèo",
    work: "Thị Mầu",
    artist: "Hòa Minzy x Masew",
    feature:
      "Khai thác hình tượng Thị Mầu đanh đá, lẳng lơ nhưng khát khao tự do cùng lối luyến láy, châm biếm duyên dáng của sân khấu chèo Bắc Bộ trên bản phối điện tử mạnh mẽ.",
    infoDescription: 'Loại hình sân khấu dân gian phổ biến ở miền Bắc Việt Nam. Chèo kết hợp hát, múa, diễn xuất và âm nhạc, thường phản ánh đời sống xã hội, tình cảm và những câu chuyện dân gian bằng hình thức hài hước, gần gũi.',
    youtube: "http://www.youtube.com/watch?v=0yHtYPeK2Jg",
  },
  {
    id: "tuong",
    chapter: "bac-bo",
    code: "1.5",
    name: "Tuồng (Hát bội)",
    work: "Tứ Phủ",
    artist: "Hoàng Thùy Linh",
    feature:
      "Tái hiện tinh thần ước lệ, tạo hình phục trang, hóa trang, ngôn ngữ hình thể uy nghi, khí phách và chiều sâu tâm linh đặc trưng giữa bối cảnh âm nhạc hiện đại.",
    infoDescription: 'Nghệ thuật sân khấu cổ truyền phát triển mạnh ở miền Trung và miền Nam. Tuồng nổi bật với hóa trang cầu kỳ, động tác ước lệ và lối diễn cách điệu, thường khai thác các câu chuyện lịch sử và đề cao đạo lý.',
    youtube: "http://www.youtube.com/watch?v=BGSMfgcC6tI",
  },
  {
    id: "nha-nhac",
    chapter: "mien-trung",
    code: "2.1",
    name: "Nhã nhạc cung đình Huế",
    work: "Lưu Thủy Kim Tiền - Xuân Phong Long Hổ",
    artist: "Sài Gòn Ơi! Band",
    feature:
      "Giữ gìn nét trang nghiêm, quy củ và hệ thống làn điệu cung đình kinh điển xứ Huế xưa qua dàn nhạc cụ dân tộc phối khí tươi mới.",
    infoDescription: 'Loại hình âm nhạc cung đình từng được biểu diễn trong các nghi lễ của triều đình phong kiến Việt Nam, đặc biệt dưới triều Nguyễn. Nhã nhạc có tính trang nghiêm, quy chuẩn và mang giá trị lịch sử, văn hóa đặc sắc.',
    youtube: "http://www.youtube.com/watch?v=X8uosGjulN8",
  },
  {
    id: "bai-choi",
    chapter: "mien-trung",
    code: "2.2",
    name: "Nghệ thuật Bài chòi",
    work: "Ngẫu Hứng Bài Chòi",
    artist: "Tố My",
    feature:
      "Đưa lối hô thai, rao bài duyên dáng, mộc mạc, hóm hỉnh của anh hiệu, chị hiệu miền Trung và không khí hội hè tương tác lên nền nhạc sôi động.",
    infoDescription: 'Loại hình nghệ thuật dân gian phổ biến ở miền Trung, kết hợp giữa âm nhạc, diễn xướng và trò chơi dân gian. Người tham gia vừa thưởng thức câu hát vừa chơi bài trong không khí lễ hội vui tươi.',
    youtube: "http://www.youtube.com/watch?v=-SsMkMso9eY",
  },
  {
    id: "don-ca-tai-tu",
    chapter: "nam-bo",
    code: "3.1",
    name: "Đờn ca tài tử Nam Bộ",
    work: "Hành Trình Trên Đất Phù Sa",
    artist: "Phương Mỹ Chi ft. Tiêu Minh Phụng",
    feature:
      "Tái hiện sự mộc mạc, phóng khoáng của sinh hoạt miệt vườn Nam Bộ qua câu luyến láy mềm mại hòa cùng tiếng đàn dân tộc trữ tình, sâu lắng.",
    infoDescription: 'Loại hình âm nhạc truyền thống của người dân Nam Bộ, kết hợp giữa đàn và ca hát. Âm nhạc mang tính ngẫu hứng, phóng khoáng, thể hiện tâm hồn và đời sống tình cảm của người miền Nam.',
    youtube: "http://www.youtube.com/watch?v=A63b8_zKxNo",
  },
  {
    id: "cai-luong",
    chapter: "nam-bo",
    code: "3.2",
    name: "Cải lương",
    work: "Mashup Túy Âm x Lục Hải Vi Vương",
    artist: "Phương Mỹ Chi x DTAP",
    feature:
      "Khai thác hơi thở vọng cổ, cách ngân nga giàu tự sự và tính kịch giàu cảm xúc của sân khấu Cải lương Nam Bộ đan xen nhịp điệu hiện đại.",
    infoDescription: 'Loại hình sân khấu truyền thống phát triển ở Nam Bộ vào đầu thế kỷ XX. Cải lương kết hợp âm nhạc, ca hát và diễn xuất, thường khai thác các câu chuyện về tình yêu, gia đình, xã hội và lịch sử.',
    youtube: "http://www.youtube.com/watch?v=cU1GSszAVi4",
  },
  {
    id: "cong-chieng-tay-nguyen",
    chapter: "tay-nguyen",
    code: "4.1",
    name: "Không gian văn hóa Cồng chiêng Tây Nguyên",
    work: "Ngày Mai (Vũ Điệu Cồng Chiêng)",
    artist: "Tóc Tiên x Touliver",
    feature:
      "Tái hiện nhịp điệu dồn dập, âm vang cộng hưởng và tinh thần lễ hội cộng đồng rực lửa của đại ngàn chuyển hóa thành năng lượng nhạc điện tử bùng nổ.",
    infoDescription: 'Không gian văn hóa đặc trưng của các dân tộc Tây Nguyên, gắn liền với cồng chiêng trong các nghi lễ, lễ hội và sinh hoạt cộng đồng. Đây không chỉ là âm nhạc mà còn thể hiện tín ngưỡng và bản sắc văn hóa của người dân nơi đây.',
    youtube: "http://www.youtube.com/watch?v=Rz4FbACtfd0",
  },
  {
    id: "then",
    chapter: "tay-nguyen",
    code: "4.2",
    name: "Thực hành Then của người Tày, Nùng, Thái",
    work: "À Lôi",
    artist: "Double2T x Masew",
    feature:
      "Khai thác âm sắc mộc mạc của đàn tính, cách hát kể nhịp nhàng và nét duyên giao duyên bản làng miền núi phía Bắc kết hợp Trap/Hip-hop.",
    infoDescription: 'Loại hình diễn xướng tín ngưỡng dân gian của các dân tộc Tày, Nùng và Thái. Then kết hợp hát, đàn tính và nghi lễ, thể hiện quan niệm tâm linh, đời sống tinh thần và ước vọng bình an của cộng đồng.',
    youtube: "http://www.youtube.com/watch?v=ZbR6dYkqorI",
  },
];

export const instrumentFamilies = [
  { id: "day", label: "Bộ Dây", range: "001–005", first: "dan-bau" },
  { id: "hoi", label: "Bộ Hơi", range: "006–008", first: "sao-truc" },
  { id: "go", label: "Bộ Gõ", range: "009–011", first: "trong" },
] as const;

export const instruments: Instrument[] = [
  {
    id: "dan-bau",
    family: "day",
    code: "001",
    name: "Đàn bầu",
    work: "Sóng Gió",
    artist: "K-ICM x Jack",
    feature:
      'Tiếng đàn đơn dây với kỹ thuật nhấn nhả, vuốt cần mềm mại tạo quãng ngân rung da diết như "tiếng lòng".',
    infoDescription: 'Nhạc cụ dân tộc độc đáo của Việt Nam, chỉ có một dây. Đàn tạo âm thanh bằng cách gảy dây kết hợp với cần đàn để thay đổi cao độ, tạo nên âm sắc mềm mại, sâu lắng và giàu cảm xúc.',
    youtube: "http://www.youtube.com/watch?v=j8U06veqxdU",
  },
  {
    id: "dan-tranh",
    family: "day",
    code: "002",
    name: "Đàn tranh",
    work: "Hết Thương Cạn Nhớ",
    artist: "Đức Phúc",
    feature:
      "Tiếng gảy thanh thoát, cú vê, rung và luyến nhanh gợi mở không gian hoài niệm trên nền Pop Ballad.",
    infoDescription: 'Nhạc cụ dây gảy truyền thống, có hình dáng dài, mặt đàn cong và nhiều dây. Âm thanh trong trẻo, thanh thoát, thường được sử dụng trong nhạc dân gian và nhạc truyền thống.',
    youtube: "http://www.youtube.com/watch?v=DZDYZ9nRHfU",
  },
  {
    id: "dan-nguyet",
    family: "day",
    code: "003",
    name: "Đàn nguyệt",
    work: "Mời Trầu",
    artist: "Masew ft. Tuấn Cry",
    feature:
      "Âm thanh vang, sáng, dứt khoát dẫn dắt giai điệu dân gian nối liền nhịp điệu điện tử hiện đại.",
    infoDescription: 'Nhạc cụ dây gảy có mặt đàn hình tròn giống mặt trăng, thường có hai dây. Đàn có âm thanh vang, sáng, thường xuất hiện trong hát Chèo, Ca trù và Đờn ca tài tử.',
    youtube: "http://www.youtube.com/watch?v=iOmXKckyAq0",
  },
  {
    id: "dan-nhi",
    family: "day",
    code: "004",
    name: "Đàn nhị",
    work: "Xẩm Hà Nội",
    artist: "Hà Myo x Thế Phương VBK",
    feature:
      "Tiếng kéo vĩ ngân dài, da diết gần gũi giọng hát dân gian khi đặt cạnh beat Rap và EDM sôi động.",
    infoDescription: 'Nhạc cụ dây kéo có hai dây, sử dụng cung vĩ để tạo âm thanh. Đàn có âm sắc da diết, giàu biểu cảm, thường dùng trong các loại hình âm nhạc dân gian Việt Nam.',
    youtube: "http://www.youtube.com/watch?v=PEVzwms9Aao",
  },
  {
    id: "dan-day",
    family: "day",
    code: "005",
    name: "Đàn đáy",
    work: "Hầu Quạt",
    artist: "Hoàng Thùy Linh, Đen",
    feature:
      "Âm trầm ấm, mộc mạc, lối đệm nâng đỡ gắn với Ca trù, Chầu văn tạo chiều sâu cổ kính, linh thiêng.",
    infoDescription: 'Nhạc cụ dây gảy có ba dây, cần đàn dài và mặt đàn hình thang. Đây là nhạc cụ đặc trưng trong nghệ thuật Ca trù, thường kết hợp với đàn đáy, phách và giọng hát.',
    youtube: "http://www.youtube.com/watch?v=iHhVEKsJBUA",
  },
  {
    id: "sao-truc",
    family: "hoi",
    code: "006",
    name: "Sáo trúc",
    work: "Lạc Trôi",
    artist: "Sơn Tùng M-TP",
    feature:
      "Tiếng sáo trong trẻo, bay bổng dệt không gian cổ trang, lãng mạn tương phản với trống điện tử.",
    infoDescription: 'Nhạc cụ hơi được làm từ ống tre hoặc trúc, tạo âm thanh bằng cách thổi qua lỗ sáo. Tiếng sáo trong trẻo, nhẹ nhàng, thường mô phỏng âm thanh thiên nhiên và cuộc sống làng quê.',
    youtube: "http://www.youtube.com/watch?v=Llw9Q6akRo4",
  },
  {
    id: "khen",
    family: "hoi",
    code: "007",
    name: "Khèn",
    work: "Để Mị Nói Cho Mà Nghe",
    artist: "Hoàng Thùy Linh",
    feature:
      "Âm thanh rộn ràng, dồn dập giàu sức sống lễ hội núi rừng Tây Bắc trong bản Pop/Dance.",
    infoDescription: "Nhạc cụ hơi đa thanh được làm từ nhiều ống tre hoặc nứa ghép với nhau. Khèn gắn bó với đời sống văn hóa của nhiều dân tộc miền núi, đặc biệt là người H'Mông, thường dùng trong lễ hội và sinh hoạt cộng đồng.",
    youtube: "http://www.youtube.com/watch?v=JAhdeizXpaQ",
  },
  {
    id: "ken-bau",
    family: "hoi",
    code: "008",
    name: "Kèn (Kèn bầu / Kèn Sona)",
    work: "Nghiêng Nước Nghiêng Thành",
    artist: "Masew x Hà Myo",
    feature:
      "Âm sắc vang, khỏe, đậm hơi thở nghi lễ tạo điểm nhấn sắc nét và nâng đỡ cao trào điện tử.",
    infoDescription: 'Nhạc cụ hơi sử dụng dăm kép để tạo âm thanh vang, khỏe và có độ ngân. Thường xuất hiện trong các nghi lễ, đám rước, lễ hội và biểu diễn nghệ thuật truyền thống.',
    youtube: "http://www.youtube.com/watch?v=QMkJOtnHp7c",
  },
  {
    id: "trong",
    family: "go",
    code: "009",
    name: "Trống",
    work: "Trống Cơm",
    artist: "Tự Long, SOOBIN, Cường Seven",
    feature:
      "Nhịp trống giữ phách, trình diễn nội lực trên sân khấu tạo lực đẩy mạnh mẽ cho bản phối hiện đại.",
    infoDescription: 'Nhạc cụ gõ có cấu tạo gồm thân trống và mặt trống, thường làm từ gỗ và da động vật. Trống tạo nhịp điệu, giữ tiết tấu và góp phần tạo không khí trong lễ hội, nghi lễ và biểu diễn dân gian.',
    youtube: "http://www.youtube.com/watch?v=nXiwlKJSkHY",
  },
  {
    id: "cong-chieng",
    family: "go",
    code: "010",
    name: "Cồng, chiêng",
    work: "Made In Vietnam",
    artist: "DTAP x NSND Thanh Hoa x Trúc Nhân x Phương Mỹ Chi",
    feature:
      "Độ vang vọng, ngân dài trang nghiêm của hợp kim đồng khơi dậy sự quy tụ và niềm tự hào cộng đồng.",
    infoDescription: 'Nhạc cụ gõ bằng đồng, có hình tròn và thường được sử dụng theo từng bộ. Cồng chiêng có âm thanh vang vọng, gắn liền với đời sống tâm linh, lễ hội và sinh hoạt cộng đồng của nhiều dân tộc Việt Nam.',
    youtube: "http://www.youtube.com/watch?v=HX3UcwUYMjM",
  },
  {
    id: "phach",
    family: "go",
    code: "011",
    name: "Phách",
    work: "Kẽo Cà Kẽo Kẹt",
    artist: "Hoàng Thùy Linh",
    feature: "Tiếng gõ tre gỗ giòn, đanh định hình nhịp phách biến tấu thành lớp bộ gõ sáng tạo.",
    infoDescription: 'Nhạc cụ gõ thường được làm từ gỗ hoặc tre, dùng để giữ nhịp và tạo tiết tấu. Phách có vai trò quan trọng trong Ca trù và một số loại hình nghệ thuật truyền thống khác.',
    youtube: "http://www.youtube.com/watch?v=bbparYMZ1tg",
  },
];

/** Milestones of the bottom scrubber, in journey order. */
export const milestones = [
  { id: "khai-mac", label: "Khai Mạc" },
  { id: "bac-bo", label: "Bắc Bộ" },
  { id: "mien-trung", label: "Miền Trung" },
  { id: "nam-bo", label: "Nam Bộ" },
  { id: "tay-nguyen", label: "Tây Nguyên & Núi Bắc" },
  { id: "nhac-cu", label: "11 Nhạc Cụ" },
  { id: "the-di-san", label: "Thẻ Di Sản" },
] as const;

/** Arena clues. They describe each instrument without naming it. */
export const instrumentClues: Record<string, { build: string; tone: string }> = {
  "dan-bau": {
    build: "Chỉ một dây căng trên thân hộp dài, đầu gắn cần tre uốn cong và bầu cộng hưởng.",
    tone: "Ngân rung da diết như tiếng lòng nhờ nhấn nhả, vuốt cần.",
  },
  "dan-tranh": {
    build: "Hộp đàn dài mặt vồng, nhiều dây căng qua một hàng ngựa đàn hình chữ A.",
    tone: "Thanh thoát, trong sáng với những cú vê, rung và luyến nhanh.",
  },
  "dan-nguyet": {
    build: "Hộp đàn tròn như vầng trăng, cần dài, hai dây.",
    tone: "Vang, sáng, dứt khoát, dẫn dắt giai điệu dân gian.",
  },
  "dan-nhi": {
    build: "Hai dây, bầu cộng hưởng nhỏ bịt da, kéo bằng cung vĩ luồn giữa hai dây.",
    tone: "Ngân dài, da diết, gần với giọng người hát.",
  },
  "dan-day": {
    build: "Thùng đàn hình thang hở đáy, cần rất dài, ba dây.",
    tone: "Trầm ấm, mộc mạc, cổ kính và linh thiêng.",
  },
  "sao-truc": {
    build: "Một ống trúc rỗng khoét hàng lỗ bấm, thổi ngang.",
    tone: "Trong trẻo, bay bổng, gợi không gian cổ trang lãng mạn.",
  },
  khen: {
    build: "Nhiều ống trúc dài ngắn ghép xuyên qua một bầu gỗ; thổi ra hay hút vào đều thành tiếng.",
    tone: "Rộn ràng, dồn dập, đầy sức sống lễ hội núi rừng Tây Bắc.",
  },
  "ken-bau": {
    build: "Thân gỗ hình ống có lỗ bấm, dăm kép và chiếc loa hình quả bầu.",
    tone: "Vang, khỏe, chói sáng, đậm hơi thở nghi lễ.",
  },
  trong: {
    build: "Tang gỗ tròn bịt mặt da, đánh bằng dùi hoặc bàn tay.",
    tone: "Dồn dập, đầy nội lực, tạo lực đẩy cho cả dàn nhạc.",
  },
  "cong-chieng": {
    build: "Đĩa hợp kim đồng đúc tròn, có núm hoặc phẳng, treo lên và gõ bằng dùi.",
    tone: "Vang vọng, ngân dài, trang nghiêm, khơi dậy sự quy tụ cộng đồng.",
  },
  phach: {
    build: "Một thanh tre hoặc gỗ đặt trên bàn, gõ bằng hai dùi nhỏ.",
    tone: "Giòn, đanh, sắc nét, định hình khuôn nhịp cho người hát.",
  },
};

/** Arena clues. They describe each art form's performance and setting without naming it. */
export const stationClues: Record<string, string> = {
  "quan-ho":
    "Liền anh, liền chị hát đối đáp giao duyên vùng Kinh Bắc trong áo tứ thân, nón quai thao, với tục mời trầu đón khách.",
  "ca-tru":
    "Ca nương vừa hát vừa gõ nhịp, kép đàn đệm cây đàn ba dây cần dài, quan viên cầm chầu trong không gian đài các.",
  "hat-xoan":
    "Hát cửa đình đầu xuân trên đất Tổ, gắn với tín ngưỡng thờ Vua Hùng và tiếng đưa hơi “í a” đặc trưng.",
  cheo: "Sân khấu chiếu sân đình Bắc Bộ giàu tiếng cười châm biếm, nổi tiếng với những vai nữ lẳng lơ mà khát khao tự do như Thị Mầu.",
  tuong:
    "Sân khấu ước lệ với hóa trang mặt nạ đậm màu, ngôn ngữ hình thể uy nghi và khí phách anh hùng.",
  "nha-nhac":
    "Âm nhạc bác học trang nghiêm, quy củ, vang lên trong các đại lễ của triều đình bên dòng sông Hương.",
  "bai-choi":
    "Hội chơi ngày xuân miền Trung: người chơi ngồi trong những lều tre, nghe anh hiệu, chị hiệu hô thai hóm hỉnh rồi xướng tên từng con bài.",
  "don-ca-tai-tu":
    "Cuộc hòa đàn, ca hát mộc mạc, phóng khoáng của người miệt vườn Nam Bộ lúc nông nhàn.",
  "cai-luong":
    "Sân khấu ca kịch Nam Bộ giàu tự sự và kịch tính, làm nên tên tuổi của bài vọng cổ.",
  "cong-chieng-tay-nguyen":
    "Lễ hội cộng đồng của đại ngàn: những vòng người quanh ánh lửa, âm vang đồng cộng hưởng dồn dập.",
  then: "Diễn xướng nghi lễ hát kể bên cây đàn tính của các bản làng miền núi phía Bắc.",
};

export type QuizQuestion = {
  id: string;
  topic: string;
  question: string;
  options: string[];
  /** Index of the right option. */
  answer: number;
  explain: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q-bac-bling",
    topic: "Tác phẩm giao thoa",
    question: "MV “Bắc Bling (Bắc Ninh)” của Hòa Minzy khai thác chất liệu của di sản nào?",
    options: ["Hát Xoan Phú Thọ", "Dân ca Quan họ Bắc Ninh", "Ca trù", "Chèo"],
    answer: 1,
    explain:
      "“Bắc Bling” đưa lối hát đối đáp giao duyên Kinh Bắc, áo tứ thân, nón quai thao và tục mời trầu của Quan họ vào một bản phối đương đại.",
  },
  {
    id: "q-unesco-2003",
    topic: "Lịch sử",
    question:
      "Di sản văn hóa phi vật thể đầu tiên của Việt Nam được UNESCO ghi danh, vào năm 2003, là gì?",
    options: [
      "Không gian văn hóa Cồng chiêng Tây Nguyên",
      "Ca trù",
      "Nhã nhạc cung đình Huế",
      "Đờn ca tài tử Nam Bộ",
    ],
    answer: 2,
    explain:
      "Nhã nhạc cung đình Huế được UNESCO ghi danh năm 2003, mở đầu danh sách di sản phi vật thể của Việt Nam; Cồng chiêng Tây Nguyên tiếp nối vào năm 2005.",
  },
  {
    id: "q-mot-day",
    topic: "Nhạc cụ",
    question: "Nhạc cụ nào chỉ có một dây, tạo quãng ngân rung nhờ kỹ thuật nhấn nhả, vuốt cần?",
    options: ["Đàn nhị", "Đàn nguyệt", "Đàn đáy", "Đàn bầu"],
    answer: 3,
    explain:
      "Đàn bầu là cây đàn đơn dây; tiếng ngân da diết như “tiếng lòng” của nó nổi bật trong “Sóng Gió” của K-ICM x Jack.",
  },
  {
    id: "q-i-a",
    topic: "Đặc trưng văn hóa",
    question: "Tiếng đưa hơi “í a” cùng các câu hát lề lối, hát hội là dấu ấn của loại hình nào?",
    options: ["Hát Xoan Phú Thọ", "Dân ca Quan họ Bắc Ninh", "Chèo", "Tuồng (Hát bội)"],
    answer: 0,
    explain:
      "Hát Xoan gắn với đất Tổ Phú Thọ. “Trò Chơi í a Trời Cho” của Hà Myo x Thế Phương VBK đưa nguyên bản tiếng “í a” vào nhạc điện tử và Rap tại Đền Hùng.",
  },
  {
    id: "q-sao-truc",
    topic: "Tác phẩm giao thoa",
    question:
      "Tiếng sáo trúc bay bổng dệt nên không gian cổ trang trong MV nào của Sơn Tùng M-TP?",
    options: ["Sóng Gió", "Lạc Trôi", "Mời Trầu", "Trống Cơm"],
    answer: 1,
    explain:
      "Trong “Lạc Trôi”, tiếng sáo trong trẻo tương phản với trống điện tử, tạo nên không gian cổ trang lãng mạn.",
  },
  {
    id: "q-anh-hieu",
    topic: "Đặc trưng văn hóa",
    question: "“Anh hiệu, chị hiệu” hô thai, rao bài hóm hỉnh là linh hồn của hội chơi nào?",
    options: ["Nhã nhạc cung đình Huế", "Cải lương", "Nghệ thuật Bài chòi", "Thực hành Then"],
    answer: 2,
    explain:
      "Bài chòi là hội chơi của miền Trung; “Ngẫu Hứng Bài Chòi” của Tố My đưa lối hô thai mộc mạc và không khí hội hè lên nền nhạc sôi động.",
  },
  {
    id: "q-bo-hoi",
    topic: "Nhạc cụ",
    question: "Nhạc cụ nào dưới đây thuộc bộ Hơi?",
    options: ["Đàn tranh", "Phách", "Cồng, chiêng", "Khèn"],
    answer: 3,
    explain:
      "Khèn thuộc bộ Hơi cùng sáo trúc và kèn bầu. Đàn tranh thuộc bộ Dây; phách và cồng, chiêng thuộc bộ Gõ.",
  },
  {
    id: "q-dan-tinh",
    topic: "Đặc trưng văn hóa",
    question: "Âm sắc mộc mạc của cây đàn tính gắn liền với di sản nào của miền núi phía Bắc?",
    options: [
      "Thực hành Then của người Tày, Nùng, Thái",
      "Không gian văn hóa Cồng chiêng Tây Nguyên",
      "Đờn ca tài tử Nam Bộ",
      "Ca trù",
    ],
    answer: 0,
    explain:
      "Then là lối hát kể bên cây đàn tính của người Tày, Nùng, Thái; “À Lôi” của Double2T x Masew kết hợp chất liệu này với Trap/Hip-hop.",
  },
  {
    id: "q-vong-co",
    topic: "Tác phẩm giao thoa",
    question:
      "“Mashup Túy Âm x Lục Hải Vi Vương” của Phương Mỹ Chi x DTAP mang hơi thở vọng cổ của sân khấu nào?",
    options: ["Chèo", "Tuồng (Hát bội)", "Cải lương", "Nghệ thuật Bài chòi"],
    answer: 2,
    explain:
      "Bản mashup khai thác hơi thở vọng cổ, cách ngân nga giàu tự sự và tính kịch của sân khấu Cải lương Nam Bộ.",
  },
  {
    id: "q-dan-day",
    topic: "Nhạc cụ",
    question: "Đàn đáy trầm ấm, cổ kính là cây đàn đệm đặc trưng của loại hình nào?",
    options: ["Dân ca Quan họ Bắc Ninh", "Ca trù", "Hát Xoan Phú Thọ", "Nhã nhạc cung đình Huế"],
    answer: 1,
    explain:
      "Lối đệm của đàn đáy gắn với Ca trù và Chầu văn; trong “Hầu Quạt” của Hoàng Thùy Linh và Đen, tiếng đàn tạo chiều sâu cổ kính, linh thiêng.",
  },
];
