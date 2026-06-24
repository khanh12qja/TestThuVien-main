import { MessageSquare, PenTool, Truck, Key, ArrowRight } from 'lucide-react';
import Editable from './Editable';
import EditableImage from './EditableImage';

export default function WorkflowUI() {
  const steps = [
    {
      no: "01",
      title: "Thấu hiểu & Khảo sát",
      desc: "Lắng nghe câu chuyện và đo đạc linh hồn của không gian hiện trạng.",
      icon: <MessageSquare size={20} className="text-brand-accent" />,
      details: ["Tư vấn cá nhân hóa", "Phân tích ánh sáng", "Khảo sát vật liệu"],
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    },
    {
      no: "02",
      title: "Sáng tạo & Phối cảnh",
      desc: "Hiện thực hóa giấc mơ bằng những bản vẽ 3D đầy cảm xúc nghệ thuật.",
      icon: <PenTool size={20} className="text-brand-accent" />,
      details: ["Moodboard nghệ thuật", "Phối cảnh thực tế ảo", "Giải pháp vật liệu"],
      img: "https://images.unsplash.com/photo-1616486341351-792bb4c69843?auto=format&fit=crop&q=80&w=800"
    },
    {
      no: "03",
      title: "Chế tác & Lắp đặt",
      desc: "Đội ngũ nghệ nhân tỉ mỉ trong từng đường nét thi công hoàn thiện.",
      icon: <Truck size={20} className="text-brand-accent" />,
      details: ["Kỹ thuật kính độc bản", "Giám sát nghệ thuật", "Lắp đặt tinh xảo"],
      img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000"
    },
    {
      no: "04",
      title: "Bàn giao Kiệt tác",
      desc: "Trao tay chìa khóa và bắt đầu cuộc sống thượng lưu trong không gian mới.",
      icon: <Key size={20} className="text-brand-accent" />,
      details: ["Bàn giao trọn gói", "Bảo hành nghệ thuật", "Hậu mãi đẳng cấp"],
      img: "https://images.unsplash.com/photo-1615529328331-f8917597711f?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-[#050505] text-white overflow-hidden relative">
      {/* Background Decorative */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(0,194,224,0.08)_0%,_transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-2xl">
            <span className="text-brand-accent font-black tracking-[0.5em] text-[9px] uppercase mb-6 block">
              <Editable id="workflow.header.badge">The Journey of Creation</Editable>
            </span>
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9]">
              <span className="text-white/20 block mb-2">
                <Editable id="workflow.header.title_part1">Hành trình</Editable>
              </span>
              <span className="text-brand-accent italic font-light">
                <Editable id="workflow.header.title_part2">kiến tạo kiệt tác</Editable>
              </span>
            </h2>
          </div>
          <div className="max-w-xs pb-2 border-l border-white/20 pl-6">
             <p className="text-[9px] text-white/40 uppercase tracking-widest leading-loose font-bold">
                <Editable id="workflow.header.desc" multiline>Mỗi không gian là một câu chuyện độc bản, được kể bằng ngôn ngữ của vật liệu và ánh sáng.</Editable>
             </p>
          </div>
        </header>

        {/* Mobile View: Compact Vertical Timeline */}
        <div className="md:hidden space-y-8 relative pl-6 border-l border-white/10 ml-4 mb-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-[#050505] border border-brand-accent/50 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black text-brand-accent font-serif tracking-widest">{step.no}</span>
                  <h3 className="text-xs font-black uppercase text-white tracking-wide">
                    <Editable id={`workflow.step_${idx}.title`}>{step.title}</Editable>
                  </h3>
                </div>
                <p className="text-white/50 text-[10px] leading-relaxed font-semibold">
                  <Editable id={`workflow.step_${idx}.desc`} multiline>{step.desc}</Editable>
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop View: Original Grid Layout */}
        <div className="hidden md:grid grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="group relative bg-white/[0.03] border border-white/10 rounded-[3rem] overflow-hidden p-10 md:p-12 hover:border-brand-accent/40 transition-all duration-700 h-[480px] flex flex-col justify-between shadow-2xl"
            >
              {/* Background Image Overlay */}
              <div className="absolute inset-0 z-0">
                 <EditableImage 
                    id={`workflow.step_${idx}.img`}
                    defaultSrc={step.img} 
                    alt={step.title} 
                    className="w-full h-full object-cover opacity-0 group-hover:opacity-40 group-hover:scale-110 transition-all duration-1000"
                    fill
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/20 pointer-events-none"></div>
              </div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-10">
                  <span className="text-5xl font-black text-white/10 group-hover:text-brand-accent/30 transition-colors duration-500 font-serif">
                    {step.no}
                  </span>
                  <div className="p-3 bg-white/10 rounded-2xl group-hover:bg-brand-accent transition-all duration-500">
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-xl font-black mb-4 tracking-tight uppercase text-white group-hover:text-white transition-colors leading-tight">
                  <Editable id={`workflow.step_${idx}.title`}>{step.title}</Editable>
                </h3>
                
                <p className="text-white/60 text-[11px] leading-relaxed mb-8 group-hover:text-white/90 transition-colors font-medium">
                  <Editable id={`workflow.step_${idx}.desc`} multiline>{step.desc}</Editable>
                </p>
              </div>

              <div className="relative z-10 space-y-4 translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                <div className="w-12 h-[1px] bg-brand-accent mb-6 shadow-[0_0_10px_rgba(0,194,224,0.5)]"></div>
                {step.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-brand-accent">
                    <ArrowRight size={12} strokeWidth={3} /> 
                    <Editable id={`workflow.step_${idx}.detail_${dIdx}`}>{detail}</Editable>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Philosophy Footer */}
        <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/30 italic">Luxglass Design Journal</span>
           </div>
           <div className="text-[10px] font-black uppercase tracking-widest text-brand-accent drop-shadow-sm">
              <Editable id="workflow.footer.desc">Cam kết sự hoàn mỹ trong từng điểm chạm</Editable>
           </div>
        </div>
      </div>
    </section>
  );
}
