import WorkflowUI from '@/components/WorkflowUI';
import { Sparkles, Compass, ShieldCheck, ArrowUpRight, Award, Users, Gem } from 'lucide-react';
import type { Metadata } from 'next';
import Editable from '@/components/Editable';
import EditableImage from '@/components/EditableImage';

export const metadata: Metadata = {
  title: 'Giới Thiệu LUXGLASS HOME | Triết Lý Chế Tác Gương Kính Độc Bản',
  description: 'Tìm hiểu về LUXGLASS HOME - Thương hiệu hàng đầu trong thiết kế & thi công nội thất kính, gương nghệ thuật phôi Bỉ AGC tinh xảo cho Penthouse và biệt thự cao cấp.',
};

export default function AboutPage() {
  const coreValues = [
    {
      icon: <Gem className="text-brand-accent" size={24} />,
      title: "Triết lý Độc Bản",
      subtitle: "Bespoke Philosophy",
      desc: "Chúng tôi tuyệt đối từ chối các thiết kế rập khuôn. Mỗi mảng tường gương, mỗi không gian nội thất đều là một tác phẩm được đo ni đóng giày riêng biệt theo phong cách sống duy mỹ của gia chủ."
    },
    {
      icon: <Compass className="text-brand-accent" size={24} />,
      title: "Kỹ Nghệ Tinh Xảo",
      subtitle: "Master Craftsmanship",
      desc: "Sự khác biệt nằm ở chi tiết. Nơi các nghệ nhân chế tác giàu kinh nghiệm mài vát từng góc gương phôi Bỉ nhập khẩu với độ chính xác tiệm cận tuyệt đối, mang lại đường phản chiếu hoàn hảo."
    },
    {
      icon: <Sparkles className="text-brand-accent" size={24} />,
      title: "Vật Liệu Tương Lai",
      subtitle: "Smart Glass Integration",
      desc: "Tiên phong ứng dụng các công nghệ kính điện thông minh PDLC, kính hộp Double-Glazed Low-E cản 99% tia UV và cách âm chuyên dụng cho các không gian sống thượng lưu."
    }
  ];

  const stats = [
    {
      value: "12+",
      label: "Năm kiến tạo",
      subLabel: "Độc bản nghệ thuật"
    },
    {
      value: "850+",
      label: "Penthouse & Biệt thự",
      subLabel: "Khẳng định đẳng cấp"
    },
    {
      value: "30+",
      label: "Nghệ nhân bậc thầy",
      subLabel: "Chế tác thủ công tinh xảo"
    },
    {
      value: "100%",
      label: "Phôi Gương Bỉ AGC",
      subLabel: "Nhập khẩu chính ngạch 8 lớp"
    }
  ];

  return (
    <div className="bg-[#050505] text-white min-h-screen pt-20 overflow-hidden relative">
      
      {/* Decorative Radial Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-[150px] -mr-48 -mt-48 z-0"></div>
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-white/2 rounded-full blur-[180px] -ml-64 z-0"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-accent/3 rounded-full blur-[130px] z-0"></div>

      <div className="relative z-10">
        
        {/* 1. Hero Section: Asymmetric Typography & Fine Art Image */}
        <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
            
            {/* Left Side Text Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[10px] block">
                  <Editable id="about.heritage.badge">LUXGLASS HOME HERITAGE</Editable>
                </span>
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[0.9] text-white">
                  <Editable id="about.heritage.title_part1">Kiến tạo </Editable><br />
                  <span className="text-brand-accent italic font-light font-serif lowercase tracking-normal">
                    <Editable id="about.heritage.title_part2">tác phẩm</Editable>
                  </span> <br />
                  <Editable id="about.heritage.title_part3">phản chiếu</Editable>
                  <span className="sr-only"> - Câu Chuyện Thương Hiệu LUXGLASS HOME</span>
                </h1>
              </div>
              
              <div className="w-16 h-[2px] bg-brand-accent shadow-[0_0_10px_rgba(0,194,224,0.5)]"></div>
              
              <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-xl font-medium">
                <Editable id="about.heritage.story" multiline>Chúng tôi không chỉ thi công nội thất kính. Chúng tôi là những người điều khiển ánh sáng và không gian. Bằng việc kết hợp kỹ nghệ thủ công mài vát gương của nghệ nhân bậc thầy và các giải pháp kính điện thông minh tương lai, LUXGLASS HOME biến mỗi căn biệt thự và penthouse thành một kiệt tác kiến trúc nghệ thuật trường tồn.</Editable>
              </p>
              
              <div className="pt-4 flex flex-wrap gap-6 items-center">
                <a 
                  href="/du-an" 
                  className="bg-brand-accent hover:bg-white text-brand-primary font-black uppercase tracking-widest text-[10px] py-4 px-8 rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(0,194,224,0.2)] hover:shadow-white/20 hover:-translate-y-0.5 flex items-center gap-2 group"
                >
                  <Editable id="about.heritage.btn1">Xem kiệt tác thực tế</Editable>
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <a 
                  href="/dich-vu" 
                  className="text-white/80 hover:text-brand-accent font-black uppercase tracking-widest text-[10px] py-4 px-6 transition-colors duration-300"
                >
                  <Editable id="about.heritage.btn2">Tìm hiểu quy chuẩn dịch vụ</Editable>
                </a>
              </div>
            </div>

            {/* Right Side Immersive Image Grid */}
            <div className="lg:col-span-5 relative group">
              <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden border border-white/10 shadow-2xl relative bg-slate-900">
                <EditableImage 
                  id="about.heritage.image"
                  defaultSrc="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200" 
                  alt="Luxglass premium space design" 
                  className="w-full h-full object-cover opacity-80"
                  fill
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"></div>
                
                {/* Floating badge inside image */}
                <div className="absolute bottom-8 left-8 right-8 bg-black/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex items-center justify-between z-20">
                  <div className="space-y-1">
                    <p className="text-[8px] font-black tracking-widest text-brand-accent uppercase">Signature Project</p>
                    <h4 className="text-xs font-black uppercase text-white">
                      <Editable id="about.heritage.image_caption_title">Penthouse Sunshine City</Editable>
                    </h4>
                  </div>
                  <span className="text-[10px] font-black text-brand-accent border border-brand-accent/30 rounded-full px-3 py-1 uppercase">
                    <Editable id="about.heritage.image_caption_badge">100% Gương Bỉ</Editable>
                  </span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 2. Philosophy: The Triad of Space */}
        <section className="py-20 md:py-28 border-t border-white/5 bg-[#080808]">
          <div className="max-w-7xl mx-auto px-6">
            <header className="max-w-2xl mb-20 space-y-4">
              <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[10px] block">
                <Editable id="about.philosophy.badge">OUR PHILOSOPHY</Editable>
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter text-white">
                <Editable id="about.philosophy.title_part1">Tam trụ kiến tạo </Editable><br />
                <span className="text-brand-accent italic font-light font-serif lowercase tracking-normal">
                  <Editable id="about.philosophy.title_part2">không gian nghệ thuật</Editable>
                </span>
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {coreValues.map((val, idx) => (
                <div 
                  key={idx} 
                  className="group bg-white/[0.02] border border-white/5 p-8 md:p-10 rounded-[2.5rem] space-y-6 hover:border-brand-accent/40 hover:bg-white/[0.04] transition-all duration-500 shadow-xl"
                >
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
                    {val.icon}
                  </div>
                  <div className="space-y-3">
                    <span className="text-[8px] font-black tracking-widest text-white/40 uppercase block">
                      <Editable id={`about.philosophy.value_${idx}.subtitle`}>{val.subtitle}</Editable>
                    </span>
                    <h3 className="text-lg font-black tracking-tight uppercase text-white group-hover:text-brand-accent transition-colors duration-300">
                      <Editable id={`about.philosophy.value_${idx}.title`}>{val.title}</Editable>
                    </h3>
                    <p className="text-white/50 group-hover:text-white/70 text-xs leading-relaxed font-medium transition-colors duration-300">
                      <Editable id={`about.philosophy.value_${idx}.desc`} multiline>{val.desc}</Editable>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Bento Stats Grid: Visualizing Power in Numbers */}
        <section className="py-20 md:py-28 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Stat Text Banner */}
              <div className="lg:col-span-4 flex flex-col justify-center space-y-6">
                <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[10px] block">
                  <Editable id="about.stats.badge">LUXGLASS IN NUMBERS</Editable>
                </span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter text-white leading-tight">
                  <Editable id="about.stats.title_part1">Tự hào </Editable><br />
                  <span className="text-brand-accent italic font-light font-serif lowercase tracking-normal">
                    <Editable id="about.stats.title_part2">bảo chứng</Editable>
                  </span> <br />
                  <Editable id="about.stats.title_part3">bởi số liệu thực</Editable>
                </h2>
                <p className="text-white/50 text-xs leading-relaxed font-medium max-w-sm">
                  <Editable id="about.stats.desc" multiline>Chúng tôi không dùng lời nói hoa mỹ để bán sản phẩm. Chất lượng được định nghĩa bởi hàng trăm kiệt tác đã đi vào vận hành thực tế tại Việt Nam.</Editable>
                </p>
              </div>

              {/* Bento Grid */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {stats.map((stat, idx) => (
                  <div 
                    key={idx} 
                    className="bg-white/[0.02] border border-white/5 p-8 md:p-10 rounded-[2rem] hover:border-brand-accent/30 transition-all duration-500 shadow-lg flex flex-col justify-between"
                  >
                    <div className="text-4xl md:text-5xl lg:text-6xl font-black text-brand-accent tracking-tighter mb-6 font-serif">
                      <Editable id={`about.stats.stat_${idx}.value`}>{stat.value}</Editable>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs font-black uppercase text-white tracking-tight">
                        <Editable id={`about.stats.stat_${idx}.label`}>{stat.label}</Editable>
                      </h4>
                      <p className="text-white/40 text-[10px] font-semibold uppercase tracking-wider">
                        <Editable id={`about.stats.stat_${idx}.subLabel`}>{stat.subLabel}</Editable>
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* 4. Workflow Journey */}
        <WorkflowUI />

      </div>
    </div>
  );
}
