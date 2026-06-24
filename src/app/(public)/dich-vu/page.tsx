import ServicesPortfolio from '@/components/ServicesPortfolio';
import Editable from '@/components/Editable';

export const metadata = {
  title: 'Dịch Vụ Thiết Kế & Thi Công Nội Thất Trọn Gói | LUXGLASS HOME',
  description: 'Các giải pháp thiết kế kiến trúc, thi công nội thất biệt thự trọn gói và chế tác lắp đặt gương kính nghệ thuật, kính thông minh cao cấp của LUXGLASS HOME.',
};

export default function ServicesPage() {
  return (
    <div className="pt-16 min-h-screen bg-slate-50">
      
      {/* Premium Luxury Header Banner */}
      <div className="bg-brand-primary py-24 text-white relative overflow-hidden border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-4">
          <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-[10px] block">
            <Editable id="services.header.badge">LUXURY ARCHITECTURAL SOLUTIONS</Editable>
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-4 uppercase leading-[0.95] text-white">
            <Editable id="services.header.title_part1">Dịch vụ </Editable>
            <span className="text-brand-accent italic font-light">
              <Editable id="services.header.title_part2">trọn gói</Editable>
            </span>
            <span className="sr-only"> Thiết Kế &amp; Thi Công Nội Thất Gương Kính Cao Cấp LUXGLASS HOME</span>
          </h1>
          <p className="text-white/60 max-w-xl uppercase tracking-widest font-bold text-[9px] leading-relaxed">
            <Editable id="services.header.desc" multiline>Từ ý tưởng sơ phác tinh bản đến nghệ thuật thi công chìa khóa trao tay. Cam kết tiến độ và chất lượng thủ công nghệ nhân hoàn mỹ.</Editable>
          </p>
        </div>

        {/* Decorative Grid Line Accents (Architect drafting vibe) */}
        <div className="absolute inset-0 opacity-10 pointer-events-none z-0">
           <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full scale-110">
              <rect x="5" y="5" width="90" height="90" stroke="white" strokeWidth="0.05" />
              <path d="M5 50H95M50 5V95" stroke="white" strokeWidth="0.05" />
              <circle cx="50" cy="50" r="40" stroke="white" strokeWidth="0.03" strokeDasharray="1 1" />
           </svg>
        </div>
      </div>

      {/* Services Interactive Dashboard */}
      <ServicesPortfolio />
    </div>
  );
}
