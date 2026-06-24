"use client";
import { useState } from 'react';
import { Layers, Eye, ShieldCheck, Sparkles, CheckCircle2, ChevronRight, Info, X, Zap } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types/admin';
import Editable from './Editable';

export default function ProductShowcase({ 
  initialProducts, 
  initialCategories 
}: { 
  initialProducts: Product[], 
  initialCategories?: string[] 
}) {
  const categories = ["Tất cả", ...(initialCategories || ["Nội thất", "Kính & Gương", "Vật liệu thô"])];
  const [activeTab, setActiveTab] = useState("Tất cả");

  const filteredProducts = activeTab === "Tất cả" 
    ? initialProducts 
    : initialProducts.filter(p => p.category === activeTab);

  return (
    <section id="san-pham" className="py-16 md:py-24 bg-white text-brand-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        {/* 2. Collection Header with Filter Chips */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-slate-100 pb-8">
          <div>
            <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">
              <Editable id="home.showcase.badge">Bộ sưu tập tinh tuyển</Editable>
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tighter">
              <Editable id="home.showcase.title_part1">Sản phẩm </Editable>
              <span className="text-brand-accent italic font-light">
                <Editable id="home.showcase.title_part2">độc quyền</Editable>
              </span>
            </h2>
          </div>
          
          {/* Premium Filter Chips */}
          <div className="flex overflow-x-auto pb-2 flex-nowrap scrollbar-none w-full gap-2 md:flex-wrap md:overflow-x-visible md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-5 py-2.5 text-[9px] font-black uppercase tracking-widest border-2 transition-all flex-shrink-0 ${
                  activeTab === cat 
                  ? "bg-brand-primary text-white border-brand-primary" 
                  : "bg-transparent text-slate-400 border-slate-200 hover:border-brand-accent hover:text-brand-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Grid of Products with high-end hover zoom and Quick View options */}
        <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-none snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-8 md:overflow-x-visible md:pb-0">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group relative flex flex-col justify-between w-[calc(50%-8px)] flex-shrink-0 snap-start md:w-auto">
              
              {/* Product Card Visuals */}
              <Link 
                href={`/san-pham/${product.id}`}
                className="aspect-[3/4] overflow-hidden bg-slate-50 mb-6 relative rounded-[2rem] border border-slate-100 shadow-sm group-hover:shadow-xl transition-all duration-500 block"
              >
                <img 
                  src={product.image || "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                
                {/* Visual Glassmorphic Hover Overlay */}
                <div className="absolute inset-0 bg-brand-primary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-center items-center gap-4 z-10">
                  <span
                    className="bg-white text-brand-primary hover:bg-brand-accent hover:text-brand-primary px-6 py-3 text-[9px] font-black uppercase tracking-widest rounded-full transition-all active:scale-95 shadow-lg flex items-center gap-2"
                  >
                    Chi tiết sản phẩm
                  </span>
                </div>
                
                {/* Tech Badge */}
                <div className="absolute bottom-4 left-4 bg-brand-primary text-white text-[8px] font-black uppercase tracking-[0.2em] px-3.5 py-1.5 flex items-center gap-2 rounded-full border border-white/10 z-10">
                   <Layers className="w-3 h-3 text-brand-accent" />
                   {product.category}
                </div>
              </Link>

              {/* Product Metadata */}
              <div className="px-2 pt-2 space-y-2">
                <h3 className="text-sm font-bold tracking-tight text-brand-primary group-hover:text-brand-accent transition-colors leading-snug line-clamp-1">
                  <Link href={`/san-pham/${product.id}`}>
                    {product.name}
                  </Link>
                </h3>
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400 font-semibold truncate uppercase tracking-wider" title={product.specs}>
                    {product.specs}
                  </p>
                  <p className="text-sm font-black text-brand-accent-dark whitespace-nowrap">
                    {product.price || "Liên hệ"}
                  </p>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </div>



    </section>
  );
}
