import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.product.deleteMany();
  await prisma.article.deleteMany();
  await prisma.project.deleteMany();

  console.log('Clearing old data...');

  // 1. Seed Products with complete premium descriptions and structured details
  await prisma.product.createMany({
    data: [
      {
        id: 1,
        name: 'Kính Cyan 12mm Temper',
        category: 'Kính & Gương',
        specs: '12mm, Cường lực, Nano chống bám bẩn',
        price: '1.200.000đ / m2',
        image: 'https://images.unsplash.com/photo-1507652313519-d45301827498?auto=format&fit=crop&q=80&w=800',
        description: 'Kính cường lực màu xanh Cyan độc bản của LUXGLASS HOME. Sản phẩm được tôi nhiệt theo tiêu chuẩn Mỹ, bề mặt phủ nano siêu chống bám bẩn và dễ dàng vệ sinh. Đây là sự lựa chọn hoàn hảo cho các mảng kính ốp bếp, vách tắm kính cabin hoặc mặt bàn kính mang đậm dấu ấn cá nhân.',
        details: JSON.stringify({
          brand: "LUXGLASS",
          dimensions: "Theo yêu cầu khảo sát",
          material: "Kính cường lực màu cao cấp",
          warranty: "10 năm",
          origin: "Phôi kính AGC Bỉ nhập khẩu",
          gallery: []
        })
      },
      {
        id: 2,
        name: 'Tủ Gỗ Sồi Mỹ - Minimalist',
        category: 'Nội thất',
        specs: 'Gỗ sồi tự nhiên, Phụ kiện Hafele',
        price: '15.500.000đ',
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800',
        description: 'Chiếc tủ gỗ sồi Mỹ mang ngôn ngữ thiết kế tối giản đương đại. Từng thớ gỗ tự nhiên được chọn lọc kỹ càng, giữ nguyên vân gỗ mộc mạc kết hợp cùng hệ phụ kiện Hafele cao cấp giảm chấn êm ái. Một tác phẩm nội thất không chỉ lưu trữ vật dụng mà còn nâng tầm sự tinh tế cho không gian phòng khách của bạn.',
        details: JSON.stringify({
          brand: "LUXGLASS Home Furniture",
          dimensions: "1800 x 450 x 800 mm",
          material: "Gỗ sồi Mỹ tự nhiên nhập khẩu",
          warranty: "5 năm",
          origin: "Việt Nam gia công CNC cao cấp",
          gallery: []
        })
      },
      {
        id: 3,
        name: 'Bàn Trà Kính Luxury',
        category: 'Nội thất',
        specs: 'Kính 10mm, Chân Inox mạ PVD',
        price: '4.200.000đ',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800',
        description: 'Bàn trà kính Luxury là sự hòa quyện đỉnh cao giữa mặt kính cường lực siêu trong 10mm mài vát cạnh nghệ thuật và hệ khung chân Inox 304 mạ titan PVD vàng champagne cao cấp. Thiết kế bất đối xứng mỏng nhẹ mang đến vẻ đẹp sang trọng, đẳng cấp và thanh thoát tuyệt đối cho không gian sảnh đón biệt thự và Penthouse.',
        details: JSON.stringify({
          brand: "LUXGLASS Luxury Line",
          dimensions: "Đường kính D1000 x Chiều cao H420 mm",
          material: "Kính siêu trong 10mm & Inox 304 mạ PVD",
          warranty: "5 năm",
          origin: "Chế tác thủ công nghệ nhân chế tác kính",
          gallery: []
        })
      },
      {
        id: 4,
        name: 'Gương Decor Tròn Black Rim',
        category: 'Kính & Gương',
        specs: 'D800, Gương phôi Bỉ, Viền nhôm đen',
        price: '2.100.000đ',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800',
        description: 'Gương decor treo tường hình tròn viền nhôm đen mỏng nghệ thuật. Sử dụng 100% phôi gương Bỉ AGC tráng bạc 8 lớp nhập khẩu chính hãng, cho hình ảnh phản chiếu chân thực, sâu thẳm và chống ẩm mốc hoàn hảo trong môi trường ẩm ướt. Thích hợp trang trí bàn trang điểm, phòng tắm hoặc khu vực sảnh đón.',
        details: JSON.stringify({
          brand: "LUXGLASS Decor",
          dimensions: "Đường kính D800 mm",
          material: "Gương Bỉ AGC 5mm & Nhôm Anode đen",
          warranty: "10 năm",
          origin: "Nhập khẩu phôi Bỉ AGC chính hãng",
          gallery: []
        })
      },
    ],
  });

  console.log('Seeded products...');

  // 2. Seed Articles with complete rich parameters
  await prisma.article.createMany({
    data: [
      {
        id: 1,
        title: 'Xu hướng sử dụng kính điện thông minh trong năm 2024',
        category: 'Xu hướng',
        readTime: '5 phút đọc',
        image: 'https://images.unsplash.com/photo-1507652313519-d45301827498?auto=format&fit=crop&q=80&w=1200',
        subtitle: 'Giải pháp kiến tạo không gian mở đa chiều và riêng tư linh hoạt trong kiến trúc cao cấp.',
        summary: 'Kính điện thông minh đổi màu tự động đang vươn lên thành tiêu chuẩn vàng của các căn hộ Penthouse và biệt thự hiện đại, thay thế hoàn toàn các bức tường gạch thô ráp truyền thống.',
        dropCap: 'K',
        content: JSON.stringify([
          'ính điện thông minh (Switchable Smart Glass) hoạt động dựa trên công nghệ màng tinh thể lỏng Polymer Dispersed Liquid Crystal (PDLC). Khi có dòng điện chạy qua, các tinh thể xếp hàng thẳng tắp cho phép ánh sáng đi qua hoàn toàn (kính trong suốt). Khi ngắt điện, chúng phân tán ngẫu nhiên tạo nên lớp kính mờ đục chắn mọi tầm nhìn nhưng vẫn truyền dẫn ánh sáng tự nhiên đầy dịu nhẹ.',
          'Trong năm 2024, xu hướng này bùng nổ mạnh mẽ nhờ tính ứng dụng cực cao trong việc phân chia không gian master. Giờ đây, ranh giới giữa phòng tắm master quyến rũ và phòng ngủ thượng lưu được kết nối bằng hệ vách kính điện thông minh Slim Profile. Tối ưu hóa ánh sáng vào ban ngày và mang lại không gian riêng tư lãng mạn vào ban đêm chỉ bằng một cú chạm nhẹ.',
          'Không dừng lại ở đó, khả năng tiết kiệm năng lượng và cản tới 99% tia UV có hại của hệ kính điện hộp cách âm giúp bảo vệ tuyệt đối các đồ nội thất da, gỗ đắt tiền trong căn biệt thự đơn lập của bạn.'
        ]),
        quote: 'Ánh sáng là linh hồn của kiến trúc, và kính điện chính là nhạc trưởng điều phối nguồn năng lượng vô giá đó một cách thông minh nhất.',
        recommendedProduct: JSON.stringify({
          name: "Kính Điện Thông Minh LUXGLASS Switchable",
          specs: "Cường lực hộp cách âm 38dB, cảm biến đổi màu mượt mà <0.1s",
          image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
        })
      },
      {
        id: 2,
        title: 'Bí quyết tối ưu hóa diện tích cho căn hộ Studio thượng lưu',
        category: 'Thiết kế',
        readTime: '8 phút đọc',
        image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1200',
        subtitle: 'Ứng dụng gương bỉ nghệ thuật mài vát tay và kính phản chiếu cực đại.',
        summary: 'Diện tích hạn chế không còn là trở ngại nếu kiến trúc sư biết cách dẫn truyền thị giác bằng hệ trần gương vô cực và vách ngăn kính cường lực siêu truyền sáng.',
        dropCap: 'T',
        content: JSON.stringify([
          'ối ưu hóa không gian sống nhỏ đòi hỏi một tư duy thiết kế phi truyền thống. Thay vì sử dụng những vách ngăn gỗ hay thạch cao làm chia cắt, vụn vặt căn hộ, các kiến trúc sư trưởng của LUXGLASS HOME lựa chọn giải pháp gương bỉ mài vát tay khổ lớn lắp ghép nghệ thuật.',
          'Việc ốp gương trang trí mài hình quả trám tại các mảng tường phòng khách hay bàn ăn tạo ra chiều sâu ảo ảnh vô cùng chân thực, nhân đôi không gian thực tế của căn hộ. Kết hợp với hệ trần gương bóng bẩy phản chiếu ánh đèn chùm lộng lẫy, trần nhà như được đẩy cao lên không giới hạn.',
          'Bên cạnh đó, các cánh tủ quần áo hay vách cabin phòng tắm bằng kính nghệ thuật hoa văn sóng nước vừa che khuất khéo léo đồ dùng bên trong, vừa phản chiếu lấp lánh ánh sáng, tạo nên một tác phẩm nghệ thuật chuyển động tinh tế.'
        ]),
        quote: 'Gương không đơn thuần là vật dụng để soi, đó là phép thuật mở rộng chiều kích không gian kiến trúc một cách vi diệu nhất.',
        recommendedProduct: JSON.stringify({
          name: "Gương Trang Trí Nghệ Thuật Phôi Bỉ Cao Cấp",
          specs: "Mài vát cạnh thủ công quả trám, chống ố mốc ẩm mượt mà",
          image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
        })
      },
      {
        id: 3,
        title: 'Chủ nghĩa Tối giản trong chế tác vật liệu kính nội thất',
        category: 'Kỹ thuật',
        readTime: '6 phút đọc',
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
        subtitle: 'Khi đường nét tối giản nâng tầm không gian sống thanh lịch và sang trọng.',
        summary: 'Chủ nghĩa tối giản (Minimalism) kết hợp cùng vật liệu kính Ultra-Clear không lẫn tạp chất tạo nên sự sang trọng thanh tao đầy nghệ thuật.',
        dropCap: 'M',
        content: JSON.stringify([
          'ột không gian tối giản hoàn hảo không nằm ở việc lược bỏ mọi thứ, mà nằm ở việc chọn lọc những gì tinh khiết nhất. Kính cường lực Ultra-Clear (kính siêu trong) với hàm lượng sắt cực thấp loại bỏ hoàn toàn ánh xanh rì đặc trưng của kính thường, mang lại độ truyền sáng tinh khiết lên tới 92%.',
          'Khi lắp đặt vách ngăn hay cửa đi Slim Profile siêu mỏng bằng kính Ultra-Clear, vách kính dường như biến mất hoàn toàn trong không gian. Người xem chỉ có thể cảm nhận qua đường viền nhôm Anode đen mờ cực kỳ thanh mảnh, định hình khung cảnh như một bức tranh nghệ thuật treo lơ lửng.',
          'Sự kết hợp hoàn hảo này mang lại cảm giác tĩnh lặng, thư thái tối đa cho gia chủ sau một ngày dài làm việc mệt mỏi giữa phố thị ồn ào náo nhiệt.'
        ]),
        quote: 'Càng tối giản, độ tinh khiết của vật liệu càng trở nên đắt giá và lên tiếng đầy mạnh mẽ.',
        recommendedProduct: JSON.stringify({
          name: "Kính Cường Lực Siêu Trong Ultra-Clear LUXGLASS",
          specs: "Độ dày 10mm-12mm, truyền sáng tinh khiết 92% loại bỏ sắc xanh",
          image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
        })
      }
    ],
  });

  console.log('Seeded articles...');

  // 3. Seed Projects
  await prisma.project.createMany({
    data: [
      {
        id: 1,
        title: 'Biệt thự Vinhomes Riverside',
        category: 'Biệt thự',
        client: 'Gia đình Anh Minh',
        location: 'Long Biên, Hà Nội',
        year: '2024',
        specs: 'Quy mô 650m2, Kính điện thông minh & Vách thông tầng 7m',
        description: 'Công trình thiết kế thông tầng siêu sang tại Vinhomes Riverside sử dụng hệ vách kính hộp cường lực cao kịch trần kết hợp giải pháp kính điện thông minh tự động mờ/trong bằng điều khiển giọng nói, tối ưu hóa toàn bộ tầm nhìn ra dòng sông nội khu và mang lại sự riêng tư tối thượng.',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000',
        beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2000',
        afterImage: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000',
        gallery: JSON.stringify([
          'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'
        ])
      },
      {
        id: 2,
        title: 'Penthouse Skylight Ciputra',
        category: 'Penthouse',
        client: 'Doanh nhân Nguyễn Hải',
        location: 'Tây Hồ, Hà Nội',
        year: '2024',
        specs: 'Quy mô 420m2, Trần gương vô cực Bỉ, Lan can kính uốn cong 3D',
        description: 'Căn hộ Penthouse áp mái tại Ciputra sở hữu tầm nhìn panorama triệu đô ra Hồ Tây. Chúng tôi thiết kế hệ trần gương vô cực lớn phản chiếu mây trời lộng lẫy kết hợp các đường cong kính uốn nghệ thuật mềm mại, tạo nên hiệu ứng không gian rộng mở không giới hạn.',
        image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=2000',
        beforeImage: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=2000',
        afterImage: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=2000',
        gallery: JSON.stringify([
          'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1618219942940-11e11ec7249a?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200'
        ])
      },
      {
        id: 3,
        title: 'Duplex Sun Grand City Thụy Khuê',
        category: 'Biệt thự',
        client: 'Gia đình Chị Lan',
        location: 'Tây Hồ, Hà Nội',
        year: '2023',
        specs: 'Quy mô 280m2, Gương Bỉ mài vát tay quả trám, Kính sóng nước',
        description: 'Dự án Duplex đương đại kết hợp tinh tế giữa phong cách tân cổ điển quý tộc và vật liệu kính cao cấp. Điểm nhấn là vách gương trang trí mài tay thủ công hình quả trám sang trọng cùng các tấm vách ngăn kính gợn sóng nước khuếch tán ánh sáng ấm áp lung linh.',
        image: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&q=80&w=2000',
        beforeImage: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=2000',
        afterImage: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&q=80&w=2000',
        gallery: JSON.stringify([
          'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=1200',
          'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200'
        ])
      }
    ]
  });

  console.log('Seeded projects...');
  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
