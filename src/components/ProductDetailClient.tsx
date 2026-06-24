"use client";
import { useState } from 'react';
import { Layers, Info, Sparkles, Check, ShieldCheck, Ruler, Truck } from 'lucide-react';
import ProductGallery from './ProductGallery';

interface ProductData {
  id: number;
  name: string;
  category: string;
  specs: string;
  image: string | null;
  price: string | null;
  description: string | null;
  details: string | null;
}

export default function ProductDetailClient({ 
  product,
  categoryStories = {}
}: { 
  product: ProductData,
  categoryStories?: Record<string, any>
}) {
  const technicalDetails = (product.details ? JSON.parse(product.details) : null) || { gallery: [] };
  
  // Dynamic classification attributes
  const attributes = technicalDetails.attributes || [
    {
      name: "Độ dày mặt kính",
      type: "text",
      options: ["8mm", "10mm", "12mm", "15mm"]
    },
    {
      name: "Màu sắc phôi kính",
      type: "color",
      options: [
        { name: "Siêu trong (Ultra-Clear)", hex: "#ffffff" },
        { name: "Màu trà (Bronze)", hex: "#8B5A2B" },
        { name: "Xám khói (Euro Grey)", hex: "#555555" },
        { name: "Kính Cyan Logo", hex: "#00C2E0" }
      ]
    }
  ];

  const [selectedAttrs, setSelectedAttrs] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    attributes.forEach((attr: any) => {
      const firstOpt = attr.options?.[0];
      initial[attr.name] = typeof firstOpt === "object" ? firstOpt.name : firstOpt || "";
    });
    return initial;
  });

  // Dynamic design story based on product category using fuzzy matching
  const categoryStoryKey = Object.keys(categoryStories).find(key => 
    product.category && (
      product.category.toLowerCase().includes(key.toLowerCase()) || 
      key.toLowerCase().includes(product.category.toLowerCase())
    )
  );
  
  const categoryStory = categoryStoryKey ? categoryStories[categoryStoryKey] : null;
  
  const designStory = categoryStory || {
    tag: "GLASS ENGINEERING",
    title: "Kỹ nghệ gương kính nghệ thuật đỉnh cao",
    story: "Dòng gương kính nghệ thuật của LUXGLASS đại diện cho đỉnh cao chế tác vật liệu phẳng đương đại. Phôi gương Bỉ AGC nhập khẩu được tráng bạc 8 lớp tinh khiết mang lại chiều sâu phản chiếu chân thực, sâu thẩm và chống ẩm mốc vượt trội theo thời gian trong mọi môi trường.",
    highlights: [
      {
        title: "Phôi gương AGC Bỉ 8 lớp",
        desc: "Tráng bạc 8 lớp tinh khiết không chứa đồng, cho độ phản chiếu chân thực 100%, chống ố mốc và méo hình tuyệt đối."
      },
      {
        title: "Công nghệ mài vát CNC nghệ thuật",
        desc: "Các đường mài quả trám, mài vát tay bởi nghệ nhân tạo ra hiệu ứng lăng kính khúc xạ ánh sáng vô cùng lộng lẫy và huyền ảo."
      },
      {
        title: "Giải pháp lắp đặt tiệm cận 0mm",
        desc: "Sử dụng keo kết cấu chuyên dụng Dow Corning nhập khẩu Mỹ kết hợp máy cân bằng laser CNC đảm bảo độ phẳng và an toàn vĩnh viễn."
      }
    ]
  };

  const renderProductInfo = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="inline-flex items-center gap-1.5 bg-brand-accent/10 border border-brand-accent/20 px-3.5 py-1 rounded-full text-brand-accent-dark text-[8px] font-black uppercase tracking-widest">
          <Sparkles size={10} /> Dòng vật liệu cao cấp
        </span>
        <span className="text-slate-300 text-[8px] font-black tracking-widest uppercase">ID: #00{product.id}</span>
      </div>
      <h1 className="text-3xl md:text-5xl font-black tracking-tighter leading-[0.95] uppercase text-brand-primary">
        {product.name}
      </h1>
      <p className="text-xl md:text-2xl font-light text-slate-400 tracking-tight italic">
        {product.price ? product.price : "Liên hệ nhận báo giá lắp đặt trọn gói"}
      </p>
      <div className="w-20 h-1 bg-brand-accent"></div>
      
      <div className="space-y-3 pt-2">
        <h2 className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-400 flex items-center gap-2">
          <Info size={12} className="text-brand-accent" /> Mô tả giải pháp
        </h2>
        <p className="text-slate-600 text-xs leading-relaxed font-medium">
          {product.description || (
            product.category?.includes("Nội thất") 
              ? "Tác phẩm nội thất cao cấp của LUXGLASS HOME. Thiết kế may đo tinh tế, tỉ mỉ trong từng đường nét hoàn thiện và sử dụng các vật liệu thượng hạng nhằm tạo điểm nhấn đẳng cấp, cá nhân hóa sâu sắc cho không gian sống của bạn."
              : "Dòng vật liệu kính cường lực nghệ thuật tráng phủ độc bản của LUXGLASS HOME. Đáp ứng toàn bộ các tiêu chuẩn thẩm mỹ khắt khe của biệt thự thông tầng và Penthouse hạng sang, cách âm tuyệt đối và tôn vinh tối đa nguồn ánh sáng thiên nhiên vô giá."
          )}
        </p>
      </div>
    </div>
  );

  const renderConfigs = () => (
    attributes.length > 0 ? (
      <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-100 space-y-6 shadow-sm">
        <h2 className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 border-b border-slate-200 pb-3">Cấu hình cá nhân hóa</h2>
        {attributes.map((attr: any, attrIdx: number) => {
          const selectedVal = selectedAttrs[attr.name] || "";
          return (
            <div key={attrIdx} className="space-y-3">
              <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-500">
                <span>{attr.name}</span>
                <span className="text-brand-accent-dark">{selectedVal}</span>
              </div>
              {attr.type === "color" ? (
                <div className="flex flex-wrap gap-3">
                  {attr.options?.map((c: any) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedAttrs(prev => ({ ...prev, [attr.name]: c.name }))}
                      style={{ backgroundColor: c.hex }}
                      className={`w-8 h-8 rounded-full border border-slate-200 transition-all relative flex items-center justify-center ${
                        selectedVal === c.name ? "ring-2 ring-brand-accent ring-offset-2 scale-110 shadow-md" : "hover:scale-105"
                      }`}
                      title={c.name}
                    >
                      {selectedVal === c.name && (
                        <Check 
                          size={12} 
                          className={c.hex.toLowerCase() === "#ffffff" || c.name.toLowerCase().includes("clear") || c.name.toLowerCase().includes("trắng") ? "text-brand-primary" : "text-white"} 
                          strokeWidth={3} 
                        />
                      )}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {attr.options?.map((opt: string) => (
                    <button
                      key={opt}
                      onClick={() => setSelectedAttrs(prev => ({ ...prev, [attr.name]: opt }))}
                      className={`px-4 py-2 text-[9px] font-black uppercase tracking-widest border transition-all ${
                        selectedVal === opt
                          ? "bg-brand-primary text-white border-brand-primary"
                          : "bg-white text-slate-400 border-slate-200 hover:border-brand-accent"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    ) : null
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 text-brand-primary">
      {/* Unified Grid Layout - Keeps both columns flowing naturally without vertical gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-12 lg:gap-20 items-start">
        
        {/* Left Column (60% width): Media Gallery, Trust Badges, and Design Story */}
        <div className="lg:col-span-6 space-y-12">
          <ProductGallery mainImage={product.image} gallery={technicalDetails.gallery || []} />
          
          {/* Mobile-Only Info & Configs */}
          <div className="lg:hidden space-y-8">
            {renderProductInfo()}
            {renderConfigs()}
          </div>

          {/* Design Story Narrative */}
          <div className="pt-12 border-t border-slate-100 space-y-6">
            <div className="space-y-3">
              <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[9px] block">
                {designStory.tag}
              </span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter leading-[0.95] text-slate-900">
                {designStory.title}
              </h2>
            </div>
            <div className="w-16 h-[2px] bg-brand-accent shadow-[0_0_10px_rgba(0,194,224,0.3)]"></div>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-semibold">
              {designStory.story}
            </p>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-4 py-8 border-t border-slate-100">
             <div className="text-center space-y-1">
                <div className="w-10 h-10 rounded-full bg-brand-accent/10 flex items-center justify-center mx-auto text-brand-accent">
                  <ShieldCheck size={18} />
                </div>
                <span className="text-[8px] font-black uppercase tracking-widest block text-slate-400">Bảo hành</span>
                <span className="text-[9px] font-bold block">10 Năm</span>
             </div>
             <div className="text-center space-y-1">
                <div className="w-10 h-10 rounded-full bg-brand-accent/10 flex items-center justify-center mx-auto text-brand-accent">
                  <Ruler size={18} />
                </div>
                <span className="text-[8px] font-black uppercase tracking-widest block text-slate-400">Thi công</span>
                <span className="text-[9px] font-bold block">May đo 1:1</span>
             </div>
             <div className="text-center space-y-1">
                <div className="w-10 h-10 rounded-full bg-brand-accent/10 flex items-center justify-center mx-auto text-brand-accent">
                  <Truck size={18} />
                </div>
                <span className="text-[8px] font-black uppercase tracking-widest block text-slate-400">Vận chuyển</span>
                <span className="text-[9px] font-bold block">Toàn quốc</span>
             </div>
          </div>
        </div>

        {/* Right Column (40% width): Configurations, Specs Table, and Trust Highlights */}
        <div className="lg:col-span-4 space-y-10">
          
          {/* Desktop-Only Info & Configs */}
          <div className="hidden lg:block space-y-10">
            {renderProductInfo()}
            {renderConfigs()}
          </div>

          {/* Technical Specs Table */}
          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 border-b border-slate-200 pb-3">Bảng thông số kỹ thuật</h2>
            <div className="space-y-4">
              {[
                { label: "Xuất xứ vật liệu", value: technicalDetails?.origin || "Nhập khẩu phôi Bỉ / Nhật Bản" },
                { label: "Công nghệ gia công", value: "Cường lực tôi nhiệt / Mài vát CNC nghệ thuật" },
                { label: "Tiêu chuẩn chất lượng", value: product.specs },
                { label: "Nhà máy gia công", value: "LUXGLASS Glass Plant Việt Nam" },
                { label: "Thời hạn bảo hành", value: technicalDetails?.warranty || "10 Năm chính hãng" }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{item.label}</span>
                  <span className="text-xs font-bold text-brand-primary">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Highlights Grid */}
          <div className="bg-slate-50 border border-slate-100 rounded-[3rem] p-8 md:p-12 shadow-sm space-y-8">
            <div className="space-y-1 pb-4 border-b border-slate-200/60">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Đặc tính độc bản</h3>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Bảo chứng chất lượng bởi LUXGLASS HOME</p>
            </div>
            
            <div className="space-y-8">
              {designStory.highlights.map((hl: any, idx: number) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <div className="w-8 h-8 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent-dark text-[11px] font-black flex-shrink-0 mt-0.5 group-hover:bg-brand-accent group-hover:text-white transition-all duration-300">
                    0{idx + 1}
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-black uppercase text-slate-900 group-hover:text-brand-accent transition-colors duration-300">
                      {hl.title}
                    </h4>
                    <p className="text-slate-500 text-[11px] leading-relaxed font-semibold">
                      {hl.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
