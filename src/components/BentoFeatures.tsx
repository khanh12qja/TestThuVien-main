import { Box, Compass, Zap, Shield } from 'lucide-react';
import Editable from './Editable';
import EditableImage from './EditableImage';

export default function BentoFeatures() {
  const features = [
    {
      title: "Thiết kế Độc bản",
      desc: "Mỗi không gian là một tác phẩm nghệ thuật riêng biệt.",
      icon: <Compass className="w-8 h-8 text-brand-accent" />,
      className: "md:col-span-2 md:row-span-2 bg-slate-50",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Vật liệu Kính",
      desc: "Chuyên gia về giải pháp kính cường lực nghệ thuật.",
      icon: <Box className="w-8 h-8 text-brand-accent" />,
      className: "bg-brand-primary text-white",
    },
    {
      title: "Thi công Tốc độ",
      desc: "Cam kết đúng tiến độ với chất lượng hoàn hảo.",
      icon: <Zap className="w-8 h-8 text-brand-accent" />,
      className: "bg-slate-100",
    },
    {
      title: "Bảo hành 10 Năm",
      desc: "Sự an tâm tuyệt đối cho mọi công trình.",
      icon: <Shield className="w-8 h-8 text-brand-accent" />,
      className: "md:col-span-2 bg-brand-accent text-brand-primary",
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-4 block">
            <Editable id="bento.header.badge">Giá trị cốt lõi</Editable>
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-primary tracking-tighter uppercase">
            <Editable id="bento.header.title">Tại sao chọn LUXGLASS?</Editable>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 md:h-[520px]">
          {features.map((f, i) => (
            <div 
              key={i} 
              className={`p-8 md:p-12 rounded-[2rem] flex flex-col justify-between group overflow-hidden relative ${f.className}`}
            >
              {f.img && (
                <div className="absolute inset-0 w-full h-full">
                  <EditableImage 
                    id={`bento.feature_${i}.img`}
                    defaultSrc={f.img}
                    alt="" 
                    className="w-full h-full object-cover opacity-20" 
                    fill
                  />
                </div>
              )}
              <div className="relative z-10">
                <div className="mb-8">{f.icon}</div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">
                  <Editable id={`bento.feature_${i}.title`}>{f.title}</Editable>
                </h3>
                <p className={`text-sm leading-relaxed ${f.className.includes('brand-primary') ? 'text-white/60' : 'text-slate-500'}`}>
                  <Editable id={`bento.feature_${i}.desc`}>{f.desc}</Editable>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
