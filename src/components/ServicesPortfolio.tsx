"use client";
import { useState } from 'react';
import { ShieldCheck, Ruler, Truck, Sparkles, ChevronRight, PenTool, LayoutGrid, Hammer, CheckCircle2, UserCheck, Award, FileCheck, Phone, User, MessageSquare, Check } from 'lucide-react';
import Link from 'next/link';
import Editable from './Editable';

interface ServiceDetail {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  steps: string[];
  standards: string[];
  bgImage: string;
}

const servicesData: ServiceDetail[] = [
  {
    id: "interior-design",
    icon: <PenTool size={24} className="text-brand-accent" />,
    title: "Thiết kế Kiến trúc & Nội thất",
    subtitle: "Bespoke Architectural & Interior Concepts",
    description: "Chúng tôi không chỉ vẽ sơ đồ, chúng tôi kiến tạo linh hồn cho không gian. Mỗi đường nét thiết kế là sự đo ni đóng giày cá nhân hóa tuyệt đối cho phong cách sống thượng lưu của gia chủ.",
    features: [
      "Moodboard ý tưởng & Phân tích chất liệu nghệ thuật",
      "Phối cảnh thực tế ảo 3D VR siêu chân thực",
      "Thiết kế bản vẽ kỹ thuật chi tiết sai số < 1mm"
    ],
    steps: [
      "Khảo sát hiện trạng & đo đạc laser 3D",
      "Lên ý tưởng thiết kế Concept & phối màu",
      "Bàn giao bộ hồ sơ kỹ thuật thi công hoàn chỉnh"
    ],
    standards: [
      "Kiến trúc sư trưởng 15+ năm kinh nghiệm trực tiếp chủ trì",
      "Định nghĩa không gian mở kết nối ánh sáng tự nhiên",
      "Phối vật liệu kính & gương bỉ độc bản"
    ],
    bgImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "turnkey-construction",
    icon: <Hammer size={24} className="text-brand-accent" />,
    title: "Thi công Trọn gói \"Chìa khóa trao tay\"",
    subtitle: "Artisanal Execution & Turnkey Build",
    description: "Cam kết hiện thực hóa 100% bản vẽ thiết kế 3D thành kiệt tác ngoài đời thực với chất lượng hoàn thiện thủ công tinh xảo nhất từ các nghệ nhân lành nghề.",
    features: [
      "Quản lý & Giám sát tác quyền kiến trúc 24/7",
      "Thi công lắp ráp đồ gỗ tự nhiên & kính chịu lực cao",
      "Bàn giao căn hộ trọn gói, vệ sinh công nghiệp sẵn sàng ở"
    ],
    steps: [
      "Lập tiến độ thi công Gantt chi tiết từng ngày",
      "Sản xuất đồ gỗ nội thất & phôi kính tại xưởng CNC",
      "Thi công lắp đặt và nghiệm thu nội bộ 3 vòng"
    ],
    standards: [
      "Cam kết không phát sinh bất kỳ khoản chi phí nào",
      "Tiến độ chuẩn xác, bàn giao trọn gói đúng hạn",
      "Giám sát kỹ thuật có chứng chỉ hành nghề quốc gia"
    ],
    bgImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200"
  },
  {
    id: "glass-engineering",
    icon: <LayoutGrid size={24} className="text-brand-accent" />,
    title: "Chế tác & Lắp đặt Kính Nghệ thuật",
    subtitle: "Custom Architectural Glass Engineering",
    description: "Đơn vị tiên phong và dẫn đầu về các giải pháp kính cường lực thông minh, gương bỉ tráng bạc 8 lớp và kính hộp cách âm chuyên dụng cho Penthouse và biệt thự cao cấp.",
    features: [
      "Chế tác gương ghép nghệ thuật mài vát cạnh quả trám độc bản",
      "Giải pháp kính điện thông minh PDLC đổi màu tự động <0.1s",
      "Kính hộp Double-Glazed Low-E cản 99% UV, cách âm 38dB"
    ],
    steps: [
      "Đo đạc thực tế mảng tường bằng máy cân bằng laser CNC",
      "Chế tác phôi gương bỉ nghệ thuật mài vát tay tại xưởng",
      "Lắp ghép keo kết cấu chuyên dụng chống ẩm mốc trọn đời"
    ],
    standards: [
      "100% phôi gương Bỉ nhập khẩu chính hãng (CO/CQ đầy đủ)",
      "Sai số đo đạc và lắp đặt tiệm cận 0mm",
      "Keo kết cấu chuyên dụng Dow Corning nhập khẩu Mỹ"
    ],
    bgImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200"
  }
];

export default function ServicesPortfolio() {
  const [activeTab, setActiveTab] = useState<string>("interior-design");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', phone: '', service: 'Thiết kế & Thi công trọn gói' });

  const activeService = servicesData.find(s => s.id === activeTab) || servicesData[0];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setFormData({ name: '', phone: '', service: 'Thiết kế & Thi công trọn gói' });
    setIsSubmitted(false);
  };

  return (
    <div className="bg-slate-50 text-brand-primary">
      
      {/* 1. Interactive Tabs Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          
          {/* Left Side: Services Tabs Navigation */}
          <div className="w-full lg:w-1/3 space-y-4">
            <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-[10px] mb-2 block">
              <Editable id="services.portfolio.badge">Dịch vụ cốt lõi</Editable>
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase leading-[0.95] mb-8">
              <Editable id="services.portfolio.title_part1">Giải pháp </Editable><br />
              <span className="text-brand-accent italic font-light">
                <Editable id="services.portfolio.title_part2">độc bản</Editable>
              </span>
            </h2>
            
            <div className="flex flex-col gap-3 w-full">
              {servicesData.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveTab(s.id)}
                  className={`w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center justify-between group ${
                    activeTab === s.id
                      ? "bg-brand-primary border-brand-primary text-white shadow-xl scale-[1.02]"
                      : "bg-white border-slate-100 text-slate-500 hover:border-brand-accent hover:text-brand-primary"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl transition-colors ${
                      activeTab === s.id ? "bg-white/10 text-white" : "bg-slate-50 text-brand-primary"
                    }`}>
                      {s.icon}
                    </div>
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest opacity-40">LUXGLASS SERVICE</p>
                      <p className="text-xs font-black uppercase tracking-tight">{s.title}</p>
                    </div>
                  </div>
                  <ChevronRight size={16} className={`transition-transform ${
                    activeTab === s.id ? "translate-x-1 text-brand-accent" : "group-hover:translate-x-1"
                  }`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side: Immersive Service Case Study Details (Huashu style) */}
          <div className="w-full lg:w-2/3 bg-white p-8 md:p-12 rounded-[2.5rem] border border-slate-100 shadow-xl space-y-10 animate-fade-in" key={activeService.id}>
            
            {/* Visual banner */}
            <div className="aspect-[21/9] relative overflow-hidden rounded-2xl border border-slate-100 shadow-inner bg-slate-900">
              <img src={activeService.bgImage} alt={activeService.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white space-y-1">
                <span className="text-[8px] font-black uppercase tracking-widest text-brand-accent">{activeService.subtitle}</span>
                <h3 className="text-xl md:text-2xl font-black uppercase tracking-tight text-white">{activeService.title}</h3>
              </div>
            </div>

            {/* Narrative description */}
            <div className="space-y-4">
              <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Triết lý dịch vụ</h4>
              <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-semibold">
                {activeService.description}
              </p>
            </div>

            {/* Steps & Standards Two-Column List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
              
              {/* Process Steps */}
              <div className="space-y-4">
                <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Quy trình thực hiện</h4>
                <ul className="space-y-3">
                  {activeService.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs text-slate-700 font-bold">
                      <span className="w-6 h-6 rounded-full bg-brand-accent/15 flex items-center justify-center text-brand-accent-dark text-[10px] font-black font-serif flex-shrink-0 mt-0.5">
                        0{i+1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quality Standards */}
              <div className="space-y-4">
                <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Tiêu chuẩn chất lượng</h4>
                <ul className="space-y-3">
                  {activeService.standards.map((std, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs text-slate-700 font-bold">
                      <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-brand-accent flex-shrink-0 mt-0.5">
                        <CheckCircle2 size={14} />
                      </div>
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* 2. Trust & Commitment Section - Solidifies absolute luxury quality */}
      <div className="bg-brand-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[150px] -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent/5 rounded-full blur-[120px] -ml-48 -mb-48"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[9px] block">
              <Editable id="services.commitment.badge">LUXGLASS COMMITTMENT</Editable>
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter uppercase leading-[0.95] text-white">
              <Editable id="services.commitment.title_part1">Cam kết </Editable><span className="text-brand-accent italic font-light"><Editable id="services.commitment.title_part2">Niềm tin & Chất lượng</Editable></span>
            </h2>
            <p className="text-white/60 text-xs md:text-sm font-medium max-w-lg mx-auto leading-relaxed">
              <Editable id="services.commitment.desc" multiline>Mỗi mét vuông kính, mỗi góc cạnh thi công đều được bảo đảm bằng triết lý kinh doanh tử tế và sự nghiêm cẩn trong nghề nghiệp của chúng tôi.</Editable>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <UserCheck size={28} className="text-brand-accent" />,
                title: "100% Giám sát bản quyền",
                desc: "Đội ngũ kiến trúc sư chủ trì và giám sát kỹ thuật túc trực tại công trình 24/7 để đảm bảo sản phẩm bàn giao thực tế giống 100% bản vẽ thiết kế 3D."
              },
              {
                icon: <FileCheck size={28} className="text-brand-accent" />,
                title: "Vật liệu chính hãng CO/CQ",
                desc: "Cam kết sử dụng 100% phôi gương Bỉ nhập khẩu, kính hộp cách âm công nghệ Mỹ và gỗ tự nhiên cao cấp được kiểm định nghiêm ngặt nguồn gốc xuất xứ."
              },
              {
                icon: <Award size={28} className="text-brand-accent" />,
                title: "Bảo hành 10 Năm trọn đời",
                desc: "Chính sách bảo hành trọn đời chống ẩm mốc gương, bảo hành kết cấu 10 năm. Sự an tâm tuyệt đối và đồng hành lâu dài cùng công trình của bạn."
              }
            ].map((c, i) => (
              <div key={i} className="group bg-white/5 border border-white/10 p-8 md:p-10 rounded-[2rem] space-y-6 hover:border-brand-accent/50 hover:bg-white/[0.07] hover:-translate-y-1 transition-all duration-500 shadow-xl">
                <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-primary transition-all duration-500">
                  {c.icon}
                </div>
                <div className="space-y-3">
                  <h3 className="text-lg font-black tracking-tight uppercase text-white group-hover:text-brand-accent transition-colors duration-300">{c.title}</h3>
                  <p className="text-white/60 group-hover:text-white/80 text-xs leading-relaxed font-medium transition-colors duration-300">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Luxury Quote Consultation Request Form */}
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <div className="bg-white p-8 md:p-16 rounded-[3rem] border border-slate-100 shadow-2xl relative">
          <div className="absolute -top-4 left-12 bg-brand-primary px-6 py-2 text-white font-bold text-[9px] uppercase tracking-[0.3em] rounded-sm">
            <Editable id="services.form.badge">Yêu cầu khảo sát</Editable>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <h3 className="text-3xl font-black text-brand-primary tracking-tight">
                  <Editable id="services.form.title">Đăng ký tư vấn khảo sát 1:1</Editable>
                </h3>
                <p className="text-slate-500 text-xs font-semibold leading-relaxed">
                  <Editable id="services.form.desc" multiline>Để lại thông tin, kiến trúc sư trưởng của LUXGLASS HOME sẽ liên hệ trực tiếp đặt lịch khảo sát hiện trạng, đo đạc laser 3D hoàn toàn miễn phí cho dự án của bạn.</Editable>
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Họ và tên của bạn</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nguyễn Văn A" 
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 focus:border-brand-accent outline-none text-xs rounded-xl transition-all" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Số điện thoại (Zalo)</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="09xx xxx xxx" 
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 focus:border-brand-accent outline-none text-xs rounded-xl transition-all" 
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Dịch vụ quan tâm</label>
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 focus:border-brand-accent outline-none text-xs rounded-xl transition-all appearance-none cursor-pointer text-slate-600 font-bold"
                  >
                    <option>Thiết kế & Thi công trọn gói</option>
                    <option>Chế tác vách ngăn kính điện thông minh</option>
                    <option>Lắp đặt gương Bỉ ghép nghệ thuật</option>
                    <option>Cửa đi Slim Profile & Kính hộp cách âm</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn-brand w-full py-5 text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2"
              >
                Gửi thông tin khảo sát <ChevronRight size={14} />
              </button>
            </form>
          ) : (
            /* Premium Success Panel */
            <div className="text-center py-10 space-y-6 animate-scale-up">
              <div className="w-20 h-20 bg-brand-accent/15 border-2 border-brand-accent/30 rounded-full flex items-center justify-center mx-auto text-brand-accent shadow-lg">
                <Check size={40} strokeWidth={3.5} />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black uppercase tracking-tight text-brand-primary">Gửi thành công!</h3>
                <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed font-semibold">
                  Cảm ơn bạn **{formData.name}**. Yêu cầu đăng ký dịch vụ **{formData.service}** đã được hệ thống tiếp nhận. Kỹ sư phụ trách sẽ liên lạc qua Zalo/Điện thoại trong vòng 2 giờ!
                </p>
              </div>
              <div className="pt-6 max-w-xs mx-auto">
                <button 
                  onClick={resetForm}
                  className="btn-brand w-full !py-4.5 !text-[9px]"
                >
                  Gửi yêu cầu khảo sát khác
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
