export interface Project {
  id: string;
  title: string;
  type: string;
  location: string;
  scale: string;
  year: string;
  style: string;
  materials: string[];
  description: string;
  imageBefore: string;
  imageAfter: string;
  gallery: string[];
}

export const projectsData: Project[] = [
  {
    id: "vinhomes-riverside",
    title: "Biệt thự Vinhomes Riverside",
    type: "Biệt thự",
    location: "Long Biên, Hà Nội",
    scale: "650 m²",
    year: "2024",
    style: "Luxury Modern & Glass Architecture",
    materials: [
      "Kính điện thông minh đổi màu tự động",
      "Kính hộp Low-E cách âm cách nhiệt cản tia UV",
      "Hệ vách kính thông tầng Slim Profile cao 7m"
    ],
    description: "Công trình thiết kế thông tầng siêu sang tại Vinhomes Riverside sử dụng hệ vách kính hộp cường lực cao kịch trần kết hợp giải pháp kính điện thông minh tự động mờ/trong bằng điều khiển giọng nói, tối ưu hóa toàn bộ tầm nhìn ra dòng sông nội khu và mang lại sự riêng tư tối thượng.",
    imageBefore: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2000",
    imageAfter: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "penthouse-ciputra",
    title: "Penthouse Skylight Ciputra",
    type: "Penthouse",
    location: "Tây Hồ, Hà Nội",
    scale: "420 m²",
    year: "2024",
    style: "Hi-Tech Ultra-Minimalist",
    materials: [
      "Trần gương vô cực phản cực cao bỉ",
      "Lan can kính uốn cong 3D không trụ đỡ",
      "Hệ thống kính hộp cách nhiệt Low-E chống chói"
    ],
    description: "Căn hộ Penthouse áp mái tại Ciputra sở hữu tầm nhìn panorama triệu đô ra Hồ Tây. Chúng tôi thiết kế hệ trần gương vô cực lớn phản chiếu mây trời lộng lẫy kết hợp các đường cong kính uốn nghệ thuật mềm mại, tạo nên hiệu ứng không gian rộng mở không giới hạn.",
    imageBefore: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=2000",
    imageAfter: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=80&w=2000",
    gallery: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1618219942940-11e11ec7249a?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "duplex-sun-grand",
    title: "Duplex Sun Grand City",
    type: "Căn hộ cao cấp",
    location: "Thụy Khuê, Hà Nội",
    scale: "280 m²",
    year: "2023",
    style: "Neo-Classical Contemporary",
    materials: [
      "Gương bỉ nghệ thuật mài vát tay độc bản",
      "Vách ngăn kính nghệ thuật hoa văn sóng nước",
      "Kính cường lực Ultra-Clear truyền sáng 92%"
    ],
    description: "Dự án Duplex đương đại kết hợp tinh tế giữa phong cách tân cổ điển quý tộc và vật liệu kính cao cấp. Điểm nhấn là vách gương trang trí mài tay thủ công hình quả trám sang trọng cùng các tấm vách ngăn kính gợn sóng nước khuếch tán ánh sáng ấm áp lung linh.",
    imageBefore: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=2000",
    imageAfter: "https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&q=80&w=2000",
    gallery: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200"
    ]
  },
  {
    id: "techcombank-office",
    title: "Văn phòng Techcombank VIP Lounge",
    type: "Văn phòng",
    location: "Quang Trung, Hà Nội",
    scale: "800 m²",
    year: "2023",
    style: "Sustainable & Smart Workspaces",
    materials: [
      "Vách kính cách âm chuyên dụng Double-Glazed 42dB",
      "Kính điện mờ phân vùng thông minh cảm biến chuyển động",
      "Bảng viết kính màu âm tường cao cấp"
    ],
    description: "Khu vực tiếp khách VIP đẳng cấp của ngân hàng với thiết kế không gian mở linh hoạt. Sử dụng hệ vách kính hộp cách âm tối đa kết hợp kính điện phân vùng thông minh tự động mờ đi khi có khách bước vào phòng họp VIP, tạo môi trường giao dịch an toàn và bảo mật cao.",
    imageBefore: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000",
    imageAfter: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80&w=2000",
    gallery: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&q=80&w=1200"
    ]
  }
];
