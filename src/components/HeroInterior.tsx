"use client";
import { useEffect, useRef } from 'react';
import Editable from './Editable';
import EditableImage from './EditableImage';

export default function HeroInterior() {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-primary">
      {/* Background Video/Image Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/90 via-brand-primary/40 to-transparent z-10"></div>
        <EditableImage 
          id="home.hero.bg"
          defaultSrc="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=100&w=2500" 
          alt="Interior Luxury"
          className="w-full h-full object-cover opacity-90 scale-105"
          fill
        />
        {/* Floating Abstract Element */}
        <div className="absolute top-1/4 right-10 w-64 h-64 bg-brand-accent/20 rounded-full blur-[100px] animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full pt-32 pb-20 md:py-0">
        <div className="max-w-4xl">
          <span className="inline-block text-brand-accent font-black tracking-[0.4em] text-[9px] md:text-[10px] uppercase mb-6 bg-brand-accent/10 px-4 py-2 rounded-full drop-shadow-sm">
            <Editable id="home.hero.badge">Premium Interior Solutions</Editable>
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-7xl font-bold text-white leading-[0.9] tracking-tighter mb-8 drop-shadow-2xl">
            <Editable id="home.hero.title_part1">LUX</Editable>
            <span className="text-brand-accent italic font-light">
              <Editable id="home.hero.title_part2">GLASS</Editable>
            </span>{" "}
            <br className="hidden sm:block" />
            <Editable id="home.hero.title_part3">HOME</Editable>
            <span className="sr-only"> - Thiết Kế &amp; Thi Công Gương Kính &amp; Nội Thất Biệt Thự Cao Cấp</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 mb-10">
            <p className="text-white/80 text-sm md:text-base max-w-md font-medium leading-relaxed drop-shadow-md">
              <Editable id="home.hero.desc" multiline>Định nghĩa lại không gian sống thượng lưu bằng nghệ thuật chế tác kính và tư duy kiến trúc hiện đại.</Editable>
            </p>
            <div className="hidden sm:flex gap-4">
               <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center">
                  <div className="w-2 h-2 bg-brand-accent rounded-full animate-ping"></div>
               </div>
               <span className="text-[9px] text-white/40 font-bold uppercase tracking-widest self-center">
                 <Editable id="home.hero.available" multiline>Available for {"\n"} projects 2024</Editable>
               </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <button className="btn-brand !px-10">
              <Editable id="home.hero.btn">Khám phá dự án</Editable>
            </button>
            <div className="flex -space-x-3 items-center">
               {[1,2,3].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-primary bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Client" />
                 </div>
               ))}
               <span className="pl-6 text-[10px] text-white/60 font-bold uppercase tracking-widest">
                  <Editable id="home.hero.customers">+1.2k khách hàng tin tưởng</Editable>
               </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Side Element */}
      <div className="hidden xl:block absolute right-20 bottom-20 z-10">
         <div className="flex flex-col gap-4 items-center">
            <div className="w-[1px] h-32 bg-white/10"></div>
            <span className="text-[10px] text-white/40 font-bold uppercase tracking-[0.5em] rotate-90 my-10">SCROLL</span>
            <div className="w-6 h-10 rounded-full border border-white/20 flex justify-center p-1">
               <div className="w-1 h-2 bg-brand-accent rounded-full animate-bounce"></div>
            </div>
         </div>
      </div>
    </section>
  );
}
