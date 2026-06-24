"use client";
import { useState } from 'react';
import { Clock, Tag, ArrowRight, X, Sparkles, BookOpen, Layers, Calendar, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Editable from './Editable';

interface ArticleDetail {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  subtitle: string;
  summary: string;
  content: string[];
  dropCap: string;
  quote: string;
  recommendedProduct: {
    name: string;
    specs: string;
    image: string;
  };
}

const articlesData: ArticleDetail[] = [
  {
    id: "smart-glass-2024",
    title: "Xu hướng sử dụng kính điện thông minh trong năm 2024",
    category: "Xu hướng",
    readTime: "5 phút đọc",
    date: "12 Tháng 5, 2024",
    image: "https://images.unsplash.com/photo-1507652313519-d45301827498?auto=format&fit=crop&q=80&w=1200",
    subtitle: "Giải pháp kiến tạo không gian mở đa chiều và riêng tư linh hoạt trong kiến trúc cao cấp.",
    summary: "Kính điện thông minh đổi màu tự động đang vươn lên thành tiêu chuẩn vàng của các căn hộ Penthouse và biệt thự hiện đại, thay thế hoàn toàn các bức tường gạch thô ráp truyền thống.",
    dropCap: "K",
    content: [
      "ính điện thông minh (Switchable Smart Glass) hoạt động dựa trên công nghệ màng tinh thể lỏng Polymer Dispersed Liquid Crystal (PDLC). Khi có dòng điện chạy qua, các tinh thể xếp hàng thẳng tắp cho phép ánh sáng đi qua hoàn toàn (kính trong suốt). Khi ngắt điện, chúng phân tán ngẫu nhiên tạo nên lớp kính mờ đục chắn mọi tầm nhìn nhưng vẫn truyền dẫn ánh sáng tự nhiên đầy dịu nhẹ.",
      "Trong năm 2024, xu hướng này bùng nổ mạnh mẽ nhờ tính ứng dụng cực cao trong việc phân chia không gian master. Giờ đây, ranh giới giữa phòng tắm master quyến rũ và phòng ngủ thượng lưu được kết nối bằng hệ vách kính điện thông minh Slim Profile. Tối ưu hóa ánh sáng vào ban ngày và mang lại không gian riêng tư lãng mạn vào ban đêm chỉ bằng một cú chạm nhẹ hoặc ra lệnh bằng giọng nói.",
      "Không dừng lại ở đó, khả năng tiết kiệm năng lượng và cản tới 99% tia UV có hại của hệ kính điện hộp cách âm giúp bảo vệ tuyệt đối các đồ nội thất da, gỗ đắt tiền trong căn biệt thự đơn lập của bạn."
    ],
    quote: "Ánh sáng là linh hồn của kiến trúc, và kính điện chính là nhạc trưởng điều phối nguồn năng lượng vô giá đó một cách thông minh nhất.",
    recommendedProduct: {
      name: "Kính Điện Thông Minh LUXGLASS Switchable",
      specs: "Cường lực hộp cách âm 38dB, cảm biến đổi màu mượt mà <0.1s",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "studio-apartment-secrets",
    title: "Bí quyết tối ưu hóa diện tích cho căn hộ Studio thượng lưu",
    category: "Thiết kế",
    readTime: "8 phút đọc",
    date: "08 Tháng 5, 2024",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1200",
    subtitle: "Ứng dụng gương bỉ nghệ thuật mài vát tay và kính phản chiếu cực đại.",
    summary: "Diện tích hạn chế không còn là trở ngại nếu kiến trúc sư biết cách dẫn truyền thị giác bằng hệ trần gương vô cực và vách ngăn kính cường lực siêu truyền sáng.",
    dropCap: "T",
    content: [
      "ối ưu hóa không gian sống nhỏ đòi hỏi một tư duy thiết kế phi truyền thống. Thay vì sử dụng những vách ngăn gỗ hay thạch cao làm chia cắt, vụn vặt căn hộ, các kiến trúc sư trưởng của LUXGLASS HOME lựa chọn giải pháp gương bỉ mài vát tay khổ lớn lắp ghép nghệ thuật.",
      "Việc ốp gương trang trí mài hình quả trám tại các mảng tường phòng khách hay bàn ăn tạo ra chiều sâu ảo ảnh vô cùng chân thực, nhân đôi không gian thực tế của căn hộ. Kết hợp với hệ trần gương bóng bẩy phản chiếu ánh đèn chùm lộng lẫy, trần nhà như được đẩy cao lên không giới hạn.",
      "Bên cạnh đó, các cánh tủ quần áo hay vách cabin phòng tắm bằng kính nghệ thuật hoa văn sóng nước vừa che khuất khéo léo đồ dùng bên trong, vừa phản chiếu lấp lánh ánh sáng, tạo nên một tác phẩm nghệ thuật chuyển động tinh tế trong căn hộ của bạn."
    ],
    quote: "Gương không đơn thuần là vật dụng để soi, đó là phép thuật mở rộng chiều kích không gian kiến trúc một cách vi diệu nhất.",
    recommendedProduct: {
      name: "Gương Trang Trí Nghệ Thuật Phôi Bỉ Cao Cấp",
      specs: "Mài vát cạnh thủ công quả trám, chống ố mốc ẩm mượt mà",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "modern-minimalism-2024",
    title: "Chủ nghĩa Tối giản trong chế tác vật liệu kính nội thất",
    category: "Vật liệu",
    readTime: "6 phút đọc",
    date: "01 Tháng 5, 2024",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
    subtitle: "Khi đường nét tối giản nâng tầm không gian sống thanh lịch và sang trọng.",
    summary: "Chủ nghĩa tối giản (Minimalism) kết hợp cùng vật liệu kính Ultra-Clear không lẫn tạp chất tạo nên sự sang trọng thanh tao đầy nghệ thuật.",
    dropCap: "M",
    content: [
      "ột không gian tối giản hoàn hảo không nằm ở việc lược bỏ mọi thứ, mà nằm ở việc chọn lọc những gì tinh khiết nhất. Kính cường lực Ultra-Clear (kính siêu trong) với hàm lượng sắt cực thấp loại bỏ hoàn toàn ánh xanh rì đặc trưng của kính thường, mang lại độ truyền sáng tinh khiết lên tới 92%.",
      "Khi lắp đặt vách ngăn hay cửa đi Slim Profile siêu mỏng bằng kính Ultra-Clear, vách kính dường như biến mất hoàn toàn trong không gian. Người xem chỉ có thể cảm nhận qua đường viền nhôm Anode đen mờ cực kỳ thanh mảnh, định hình khung cảnh như một bức tranh nghệ thuật treo lơ lửng.",
      "Sự kết hợp hoàn hảo này mang lại cảm giác tĩnh lặng, thư thái tối đa cho gia chủ sau một ngày dài làm việc mệt mỏi giữa phố thị ồn ào náo nhiệt."
    ],
    quote: "Càng tối giản, độ tinh khiết của vật liệu càng trở nên đắt giá và lên tiếng đầy mạnh mẽ.",
    recommendedProduct: {
      name: "Kính Cường Lực Siêu Trong Ultra-Clear LUXGLASS",
      specs: "Độ dày 10mm-12mm, truyền sáng tinh khiết 92% loại bỏ sắc xanh",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "fluted-glass-art",
    title: "Chế tác Kính Sóng Nước - Nghệ thuật phân tách không gian đương đại",
    category: "Thiết kế",
    readTime: "6 phút đọc",
    date: "28 Tháng 4, 2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
    subtitle: "Ứng dụng kính gợn sóng nghệ thuật (Fluted Glass) để phân tách ranh giới phòng một cách nhẹ nhàng.",
    summary: "Kính gợn sóng hay kính sọc nghệ thuật là lựa chọn hàng đầu của các căn hộ penthouse để tạo sự chuyển tiếp mờ ảo đầy chất thơ giữa các gian phòng.",
    dropCap: "V",
    content: [
      "ách ngăn bằng kính sóng nước (Fluted / Ribbed Glass) sở hữu cấu trúc bề mặt là các đường sọc nổi song song chạy dọc tấm kính. Các đường sọc này đóng vai trò như những lăng kính khúc xạ ánh sáng đi qua, tạo nên hiệu ứng thị giác mờ ảo vô cùng thu hút: mọi chuyển động phía sau vách ngăn đều được làm mờ nghệ thuật như một bức tranh sơn dầu động.",
      "Trong các thiết kế phòng Master suite sang trọng, kính gợn sóng thường được sử dụng làm vách ngăn cabin tắm hoặc cửa trượt phòng thay đồ âm tường. Giải pháp này giúp căn phòng giữ được độ mở thông thoáng về mặt thị giác, nhưng đồng thời bảo mật tuyệt đối không gian cá nhân bên trong nhờ cấu trúc khúc xạ ánh sáng đặc thù.",
      "Ngoài ra, lớp phủ nano cao cấp trên bề mặt kính uốn lượn sọc còn hạn chế tối đa việc bám dấu vân tay hay vệt nước đọng, giúp việc lau chùi và bảo dưỡng vách kính nghệ thuật trở nên dễ dàng và nhanh chóng hơn bao giờ hết."
    ],
    quote: "Kính sóng nước không ngăn cách tầm nhìn, nó chỉ chuyển hóa ranh giới cứng nhắc thành một tác phẩm nghệ thuật chuyển động đa chiều.",
    recommendedProduct: {
      name: "Vách Kính Sóng Nước Cường Lực LUXGLASS Fluted",
      specs: "Độ dày 8mm-10mm mài vát cạnh tinh xảo, chống bám nước nano",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "belgium-mirror-lobby",
    title: "Nghệ thuật sắp đặt Gương Bỉ nghệ thuật trong sảnh đón 5 sao",
    category: "Xu hướng",
    readTime: "7 phút đọc",
    date: "20 Tháng 4, 2024",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200",
    subtitle: "Bí quyết ứng dụng gương tráng bạc 8 lớp nhập khẩu tạo nên ấn tượng thị giác xa hoa ngay từ sảnh đón tiếp.",
    summary: "Gương tráng bạc Bỉ cao cấp là lựa chọn hàng đầu của các khách sạn 5 sao để nhân đôi sự sang trọng và dẫn truyền ánh sáng lung linh khắp sảnh đón.",
    dropCap: "S",
    content: [
      "ảnh đón tiếp (Lobby) là bộ mặt của bất kỳ công trình thương mại hay khách sạn 5 sao nào. Để tạo ấn tượng choáng ngợp cho khách hàng ngay từ giây đầu tiên bước vào, nghệ thuật sắp đặt gương Bỉ nghệ thuật ghép tường khổ lớn đã được áp dụng như một công thức kinh điển.",
      "Gương Bỉ cao cấp được sản xuất theo tiêu chuẩn khắt khe với công nghệ tráng bạc 8 lớp nguyên chất. Điều này mang lại độ phản chiếu chân thực 100%, không bị méo hình hay chuyển sắc xanh thường gặp ở các loại gương tráng nhôm rẻ tiền. Khi ánh sáng chùm pha lê chiếu vào vách gương nghệ thuật, hàng ngàn tia sáng lấp lánh sẽ được khúc xạ và phản chiếu khắp không gian sảnh đón.",
      "Bằng cách kết hợp giữa các mảnh gương mài vát cạnh hình học đan xen thủ công, các nghệ nhân LUXGLASS HOME tạo nên các mảng tường trang trí độc bản, phản chiếu bức tranh kiến trúc một cách đa chiều đầy tinh xảo."
    ],
    quote: "Gương Bỉ tráng bạc 8 lớp là chiếc gương thần kỳ của nền kiến trúc xa hoa, biến ánh sáng đơn thuần thành bữa tiệc thị giác lộng lẫy nhất.",
    recommendedProduct: {
      name: "Vách Gương Ghép Nghệ Thuật Phôi Bỉ Nhập Khẩu",
      specs: "Độ dày 5mm tráng bạc 8 lớp nguyên chất chống ố mốc, mài vát tay tinh xảo",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "low-e-glass-eco",
    title: "Giải pháp Kính Hộp Low-E - Tiêu chuẩn cho kiến trúc xanh bền vững",
    category: "Vật liệu",
    readTime: "9 phút đọc",
    date: "15 Tháng 4, 2024",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200",
    subtitle: "Tiêu chuẩn vật liệu xanh bền vững giúp cách nhiệt kép và giảm tối đa chi phí điện năng tiêu thụ.",
    summary: "Kính hộp Low-E đang trở thành vật liệu bắt buộc cho các căn biệt thự hướng tây nhờ khả năng cách nhiệt tuyệt đối và tiết kiệm 50% chi phí điều hòa.",
    dropCap: "K",
    content: [
      "ính Low-E (Low Emissivity) được phủ một lớp hợp kim kim loại siêu mỏng có tác dụng phản xạ lại nhiệt bức xạ hồng ngoại từ mặt trời, giữ cho không gian trong nhà luôn mát mẻ vào mùa hè và ấm áp vào mùa đông. Đây được coi là trái tim của các công trình kiến trúc xanh bền vững.",
      "Khi kết cấu dưới dạng kính hộp Double-Glazed (gồm 2 lớp kính ngăn cách bởi một lớp khí trơ Argon cách nhiệt), khả năng cản nhiệt được nhân đôi đồng thời tăng cường độ cách âm lên tới 38dB. Điều này mang lại sự tĩnh lặng tuyệt hảo cho căn phòng ngủ biệt thự hướng thẳng ra mặt lộ ồn ào.",
      "Giải pháp kính hộp Low-E của LUXGLASS HOME giúp cản tới 99% tia UV cực hại, ngăn ngừa triệt để hiện tượng bạc màu đồ gỗ, hỏng hóc đồ da cao cấp trong nhà, đồng thời giúp cắt giảm hơn 50% lượng điện tiêu thụ cho hệ thống điều hòa không khí hàng tháng."
    ],
    quote: "Kiến trúc xanh không phải là xu hướng nhất thời, đó là sự cam kết bền vững với tương lai và kính Low-E là chìa khóa mở ra cánh cửa đó.",
    recommendedProduct: {
      name: "Kính Hộp Cách Âm Cách Nhiệt Low-E Double-Glazed",
      specs: "Hai lớp cường lực tích hợp khí trơ Argon cách âm 38dB, cản 99% UV",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    }
  },
  {
    id: "antique-mirror-design",
    title: "Nghệ thuật ứng dụng Gương Giả Cổ kiến tạo chiều sâu hoài niệm",
    category: "Thiết kế",
    readTime: "7 phút đọc",
    date: "10 Tháng 4, 2024",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200",
    subtitle: "Nghệ thuật ứng dụng gương giả cổ (Antique Mirror) kiến tạo chiều sâu hoài niệm đầy quý phái.",
    summary: "Gương giả cổ mài xước nghệ thuật mang đậm chất thơ của kiến trúc Châu Âu cổ điển, tạo nên điểm nhấn kiến trúc sâu lắng trong không gian hiện đại.",
    dropCap: "G",
    content: [
      "ương giả cổ (Antique / Distressed Mirror) là đỉnh cao của sự giao thoa giữa thời gian và nghệ thuật chế tác kính. Khác với những chiếc gương tráng bạc hiện đại phản chiếu rõ nét mọi chi tiết, gương giả cổ sở hữu những vết xước mờ, những đốm màu đồng trầm ấm được tạo ra bằng công nghệ oxy hóa hóa học thủ công đầy tỉ mỉ.",
      "Trong các thiết kế nội thất Modern Classic hay Neo-Classical, một bức tường gương giả cổ ghép ô quả trám tại phòng ăn hoặc mảng tường phía sau sofa phòng khách là một tuyên ngôn nghệ thuật mạnh mẽ. Nó phản chiếu ánh nến và ánh đèn vàng một cách ấm áp, huyền ảo, làm dịu đi những đường nét thô cứng của đồ đạc xung quanh.",
      "Sự kết hợp tinh tế giữa phôi gương Bỉ chất lượng cao và quy trình nhuộm màu axit độc bản của LUXGLASS HOME mang lại độ bền trọn đời, chống chịu độ ẩm mốc tối đa mà vẫn giữ vẹn nguyên chiều sâu trầm mặc đầy kiêu sa của thời gian."
    ],
    quote: "Gương giả cổ không phản chiếu thực tại, nó phản chiếu một câu chuyện hoài niệm đầy chất thơ và sang quý trong ngôi nhà của bạn.",
    recommendedProduct: {
      name: "Gương Nghệ Thuật Giả Cổ Antique LUXGLASS",
      specs: "Phôi gương bỉ tráng bạc nhập khẩu nhuộm màu axit thủ công cao cấp",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    }
  }
];

export default function DesignJournal({ initialArticles = [] }: { initialArticles?: any[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Tất cả");
  const [activeArticle, setActiveArticle] = useState<ArticleDetail | null>(null);

  const categories = ["Tất cả", "Xu hướng", "Thiết kế", "Vật liệu"];

  // Chuyển đổi dữ liệu động từ DB sang ArticleDetail interface
  const dbArticles: ArticleDetail[] = initialArticles.map((art) => {
    let contentArray: string[] = [];
    try {
      contentArray = art.content ? JSON.parse(art.content) : [];
    } catch (e) {
      contentArray = art.content ? [art.content] : [];
    }

    let recProduct = { name: "", specs: "", image: "" };
    try {
      recProduct = art.recommendedProduct ? JSON.parse(art.recommendedProduct) : { name: "", specs: "", image: "" };
    } catch (e) {
      // Keep fallback
    }

    return {
      id: String(art.id),
      title: art.title,
      category: art.category,
      readTime: art.readTime,
      date: new Date(art.createdAt).toLocaleDateString("vi-VN", { day: 'numeric', month: 'long', year: 'numeric' }),
      image: art.image || "https://images.unsplash.com/photo-1507652313519-d45301827498?auto=format&fit=crop&q=80&w=1200",
      subtitle: art.subtitle || "",
      summary: art.summary || "",
      content: contentArray,
      dropCap: art.dropCap || (art.title ? art.title[0] : "K"),
      quote: art.quote || "",
      recommendedProduct: recProduct
    };
  });

  // Combine with fallback static articlesData if DB has no dynamic articles
  const articles = dbArticles.length > 0 ? dbArticles : articlesData;

  const filteredArticles = selectedCategory === "Tất cả"
    ? articles
    : articles.filter(a => a.category === selectedCategory);

  const featuredArticle = articles[0] || articlesData[0]; // First article is always highlighted as hero
  const secondaryArticles = articles.slice(1);

  return (
    <section className="bg-slate-50 text-brand-primary">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-16">
        
        {/* 1. Navigation / Categories bar - Premium minimal Huashu Style */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6 border-b border-slate-200 pb-6">
          <div>
            <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[9px] mb-2 block">
              <Editable id="home.news.badge">Design Journal</Editable>
            </span>
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-[0.95]">
              <Editable id="home.news.title_part1">Góc nhìn </Editable>
              <span className="text-brand-accent italic font-light">
                <Editable id="home.news.title_part2">kiến trúc</Editable>
              </span>
            </h2>
          </div>

          <div className="flex overflow-x-auto pb-2 flex-nowrap scrollbar-none w-full gap-2 md:flex-wrap md:overflow-x-visible md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-[8px] font-black uppercase tracking-widest transition-all flex-shrink-0 ${
                  selectedCategory === cat 
                    ? "bg-brand-primary text-white" 
                    : "bg-transparent text-slate-400 border border-slate-200 hover:border-brand-accent hover:text-brand-accent-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Balanced Editorial Layout */}
        {/* Mobile View: Horizontal scrolling row with 2 items per view */}
        <div className="flex md:hidden overflow-x-auto pb-4 gap-4 scrollbar-none snap-x snap-mandatory mb-8">
          {filteredArticles.map((article, idx) => (
            <div 
              key={article.id}
              onClick={() => setActiveArticle(article)}
              className="group cursor-pointer bg-white p-4 rounded-[1.5rem] border border-slate-100 shadow-sm flex flex-col justify-between h-[360px] w-[calc(50%-8px)] flex-shrink-0 snap-start"
            >
              <div className="space-y-3">
                <div className="aspect-[16/10] relative overflow-hidden rounded-lg bg-slate-100 border border-slate-100">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 bg-brand-primary text-white px-2.5 py-0.5 text-[7px] font-black uppercase tracking-widest rounded-full z-10">
                    {article.category}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-slate-400 text-[7px] font-bold uppercase tracking-widest">
                    <span>{article.readTime}</span>
                    <span>•</span>
                    <span>{article.date}</span>
                  </div>
                  <h4 className="text-xs font-bold leading-snug text-brand-primary line-clamp-2 uppercase">
                    {article.title}
                  </h4>
                  <p className="text-slate-500 text-[10px] leading-relaxed line-clamp-2">
                    {article.summary}
                  </p>
                </div>
              </div>
              
              <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[8px] font-black uppercase tracking-widest">
                <span className="text-slate-300 font-serif">0{idx + 1}</span>
                <span className="text-brand-primary flex items-center gap-0.5">Đọc <ChevronRight size={10} /></span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop View: Split banner and grid */}
        <div className="hidden md:block">
          {selectedCategory === "Tất cả" ? (
            <div className="space-y-16">
              
              {/* Top Featured Split Banner (Full Width) */}
              <div 
                onClick={() => setActiveArticle(featuredArticle)}
                className="group cursor-pointer bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 aspect-[16/10] relative overflow-hidden rounded-2xl bg-slate-100 border border-slate-100 w-full">
                  <img 
                    src={featuredArticle.image || ""} 
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-brand-primary text-white px-3.5 py-1.5 text-[8px] font-black uppercase tracking-widest rounded-full z-10">
                    {featuredArticle.category}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6 flex flex-col justify-between h-full py-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-slate-400 text-[9px] font-bold uppercase tracking-widest">
                      <span className="flex items-center gap-1"><Clock size={10} /> {featuredArticle.readTime}</span>
                      <span>•</span>
                      <span>{featuredArticle.date}</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black tracking-tight text-brand-primary group-hover:text-brand-accent transition-colors duration-300 leading-snug uppercase">
                      {featuredArticle.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed line-clamp-3">
                      {featuredArticle.summary}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-300 font-serif">01 / FEATURED JOURNAL</span>
                    <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-brand-accent group/btn">
                      Đọc chuyên đề <ArrowRight size={12} className="group-hover/btn:translate-x-1.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Grid for all other articles (3 columns, perfectly proportioned) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {secondaryArticles.map((article, idx) => (
                  <div 
                    key={article.id}
                    onClick={() => setActiveArticle(article)}
                    className="group cursor-pointer bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-[450px]"
                  >
                    <div className="space-y-4">
                      <div className="aspect-[16/10] relative overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
                        <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute top-4 left-4 bg-brand-primary text-white px-2.5 py-1 text-[8px] font-black uppercase tracking-widest rounded-full z-10">
                          {article.category}
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 text-slate-400 text-[8px] font-bold uppercase tracking-widest">
                          <span>{article.readTime}</span>
                          <span>•</span>
                          <span>{article.date}</span>
                        </div>
                        <h4 className="text-base font-bold leading-snug text-brand-primary group-hover:text-brand-accent transition-colors line-clamp-2 uppercase">
                          {article.title}
                        </h4>
                        <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                          {article.summary}
                        </p>
                      </div>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                      <span className="text-slate-300 font-serif">0{idx + 2} / JOURNAL</span>
                      <span className="text-brand-primary flex items-center gap-1 hover:text-brand-accent transition-colors">Đọc bài <ChevronRight size={12} /></span>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ) : (
            /* Plain grid for filtered categories */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {filteredArticles.map((article, idx) => (
                <div 
                  key={article.id}
                  onClick={() => setActiveArticle(article)}
                  className="group cursor-pointer bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between h-[450px]"
                >
                  <div className="space-y-4">
                    <div className="aspect-[16/10] relative overflow-hidden rounded-xl bg-slate-100 border border-slate-100">
                      <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-slate-400 text-[8px] font-bold uppercase tracking-widest">
                        <span className="bg-brand-accent/10 text-brand-accent-dark px-2 py-0.5 rounded-full">{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h4 className="text-lg font-black leading-tight text-brand-primary group-hover:text-brand-accent transition-colors line-clamp-2">
                        {article.title}
                      </h4>
                      <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                        {article.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
                    <span className="text-slate-300 font-serif">0{idx + 1} / ARTICLE</span>
                    <span className="text-brand-primary flex items-center gap-1 hover:text-brand-accent transition-colors">Đọc bài <ChevronRight size={12} /></span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* 3. Fullscreen Immersive Editorial Modal - Highly engaging viewer reading experience */}
      {activeArticle && (
        <div className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-xl flex items-center justify-center p-0 md:p-6 lg:p-10 animate-fade-in">
          <div className="bg-white w-full h-full md:rounded-[3rem] overflow-hidden flex flex-col lg:flex-row relative shadow-[0_30px_100px_rgba(0,10,20,0.5)]">
            
            {/* Close Button */}
            <button 
              onClick={() => setActiveArticle(null)}
              className="absolute top-6 right-6 z-[2100] p-3 rounded-full bg-black/60 text-white hover:bg-brand-primary border border-white/10 transition-all active:scale-95 shadow-lg animate-pulse"
            >
              <X size={20} />
            </button>

            {/* Left Column: Full-Height Slow-Zoom Editorial Banner */}
            <div className="w-full lg:w-5/12 bg-slate-900 relative overflow-hidden flex flex-col justify-between p-8 md:p-12 text-white min-h-[300px] lg:min-h-0">
              <div className="absolute inset-0 z-0">
                <img 
                  src={activeArticle.image} 
                  alt={activeArticle.title}
                  className="w-full h-full object-cover opacity-70 scale-105 animate-slow-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20"></div>
              </div>

              <div className="relative z-10 flex justify-between items-center text-white/50 text-[9px] font-black uppercase tracking-widest border-b border-white/10 pb-4">
                <span className="flex items-center gap-1"><BookOpen size={12} /> LUXGLASS EDITORIAL</span>
                <span>{activeArticle.date}</span>
              </div>

              <div className="relative z-10 space-y-4">
                <span className="bg-brand-accent text-brand-primary px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-full">
                  {activeArticle.category}
                </span>
                <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-[0.95] uppercase !text-white" style={{ color: 'white' }}>
                  {activeArticle.title}
                </h3>
                <p className="text-white/70 text-xs md:text-sm italic leading-relaxed max-w-sm border-l-2 border-brand-accent pl-4">
                  {activeArticle.subtitle}
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[9px] font-bold text-white/30 tracking-[0.4em] uppercase pt-4 border-t border-white/10">
                <span>01 / ARCHITECTURE</span>
                <span>{activeArticle.readTime}</span>
              </div>
            </div>

            {/* Right Column: Immersive Editorial Narrative with large typography */}
            <div className="w-full lg:w-7/12 p-8 md:p-12 lg:p-16 overflow-y-auto flex flex-col justify-between bg-white h-full">
              <div className="space-y-8 max-w-2xl">
                
                {/* Paragraph Content with large drop-cap */}
                <div className="space-y-6 text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  {activeArticle.content.map((paragraph, i) => (
                    <p key={i} className={i === 0 ? "first-letter:text-5xl first-letter:font-black first-letter:text-brand-accent first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif" : ""}>
                      {i === 0 ? paragraph.substring(1) : paragraph}
                    </p>
                  ))}
                </div>

                {/* Big luxury Quote Accent */}
                <div className="bg-slate-50 p-8 rounded-2xl border-l-4 border-brand-accent italic text-slate-700 font-bold text-sm tracking-tight relative my-8">
                  <span className="text-6xl text-brand-accent/20 absolute -top-4 left-2 font-serif">“</span>
                  <p className="relative z-10 pl-2">
                    {activeArticle.quote}
                  </p>
                </div>

                {/* Product suggestion matching the design */}
                <div className="border-t border-slate-100 pt-8 space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                    <Layers size={12} className="text-brand-accent" /> Giải pháp vật liệu trong bài viết
                  </h4>
                  
                  <div className="flex flex-col sm:flex-row gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100 items-center justify-between">
                    <div className="flex gap-4 items-center w-full sm:w-auto">
                      <div className="w-16 h-16 relative overflow-hidden rounded-xl border border-slate-100 bg-white flex-shrink-0">
                        <img src={activeArticle.recommendedProduct.image} alt={activeArticle.recommendedProduct.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-black text-brand-primary">{activeArticle.recommendedProduct.name}</p>
                        <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">{activeArticle.recommendedProduct.specs}</p>
                      </div>
                    </div>
                    <Link 
                      href="/san-pham"
                      onClick={() => setActiveArticle(null)}
                      className="text-[9px] font-black uppercase tracking-widest text-brand-accent-dark hover:text-brand-accent transition-colors flex items-center gap-1 self-end sm:self-center whitespace-nowrap"
                    >
                      Xem sản phẩm <ChevronRight size={12} />
                    </Link>
                  </div>
                </div>

              </div>

              {/* Action Button inside modal */}
              <div className="pt-8 border-t border-slate-100 mt-8">
                <a 
                  href="#lien-he"
                  onClick={() => setActiveArticle(null)}
                  className="btn-brand w-full py-4 text-center text-[10px] font-black uppercase tracking-[0.25em] flex items-center justify-center gap-2"
                >
                  Nhận tư vấn thiết kế tương tự <Sparkles size={14} />
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
