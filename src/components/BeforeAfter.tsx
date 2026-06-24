"use client";
import { useState, useRef } from 'react';
import Editable from './Editable';
import EditableImage from './EditableImage';

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <section id="du-an" className="py-16 md:py-20 bg-brand-muted overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-brand-primary">
          <Editable id="home.beforeafter.title_part1">Sự Thay Đổi </Editable>
          <span className="text-cyan-readable italic font-light tracking-tighter">
            <Editable id="home.beforeafter.title_part2">Kỳ Diệu</Editable>
          </span>
        </h2>
        <p className="text-slate-600 max-w-2xl mx-auto font-medium">
          <Editable id="home.beforeafter.desc" multiline>Kéo thanh trượt để chứng kiến cách chúng tôi biến đổi những không gian cũ kỹ thành những kiệt tác kiến trúc hiện đại.</Editable>
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <div 
          ref={containerRef}
          className="relative aspect-square md:aspect-[16/9] w-full overflow-hidden rounded-xl cursor-col-resize select-none border border-white/5 shadow-2xl"
          onMouseMove={handleMove}
          onTouchMove={handleMove}
        >
          {/* After Image (Background) */}
          <div className="absolute inset-0 z-0">
             <EditableImage 
               id="home.beforeafter.after_img"
               defaultSrc="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=2000"
               alt="Sau thi công"
               className="w-full h-full object-cover"
               fill
             />
          </div>
          <div className="absolute inset-0 z-10 pointer-events-none">
             <div className="absolute bottom-8 right-8 bg-brand-accent px-4 py-2 text-white font-bold text-xs tracking-widest uppercase pointer-events-auto">
               <Editable id="home.beforeafter.after_caption">Sau thi công</Editable>
             </div>
          </div>

          {/* Before Image (Overlay) */}
          <div 
            className="absolute inset-0 z-0"
            style={{ 
              clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
            }}
          >
             <EditableImage 
               id="home.beforeafter.before_img"
               defaultSrc="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=2000"
               alt="Trước thi công"
               className="w-full h-full object-cover"
               fill
             />
          </div>
          <div 
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ 
              clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
            }}
          >
             <div className="absolute bottom-8 left-8 bg-black/60 px-4 py-2 text-white font-bold text-xs tracking-widest uppercase pointer-events-auto">
               <Editable id="home.beforeafter.before_caption">Trước thi công</Editable>
             </div>
          </div>

          {/* Slider Line */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-brand-accent cursor-col-resize shadow-[0_0_30px_rgba(0,194,224,0.6)] z-20"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-accent shadow-2xl border-4 border-brand-accent">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="m18 8 4 4-4 4"/><path d="M6 8l-4 4 4 4"/></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
