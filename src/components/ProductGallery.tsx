"use client";
import { useState, useEffect } from 'react';

export default function ProductGallery({ mainImage, gallery }: { mainImage: string | null, gallery: string[] }) {
  const [activeImage, setActiveImage] = useState(mainImage || "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200");
  
  // Sync active image if the prop changes (e.g. from dynamic admin edits)
  useEffect(() => {
    if (mainImage) {
      setActiveImage(mainImage);
    }
  }, [mainImage]);

  // Tổng hợp tất cả ảnh (ảnh chính + ảnh gallery)
  const allImages = [mainImage, ...gallery].filter(Boolean) as string[];

  return (
    <div className="space-y-6">
      {/* Ảnh lớn đang chọn - Co dãn theo tỷ lệ gốc, giới hạn chiều cao trên màn hình nhỏ */}
      <div className="rounded-3xl overflow-hidden bg-slate-50 border border-slate-100 shadow-xl flex items-center justify-center max-h-[50vh] md:max-h-[60vh] relative p-2 md:p-4">
        <img 
          src={activeImage} 
          alt="Product Detail"
          className="max-h-[46vh] md:max-h-[55vh] w-auto h-auto max-w-full object-contain rounded-2xl transition-all duration-500"
        />
      </div>

      {/* Danh sách ảnh nhỏ (Thumbnails) - Dạng hàng ngang cuộn tự do không bị bóp méo hay đè */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
         {allImages.map((img, i) => (
           <div 
             key={i} 
             onClick={() => setActiveImage(img)}
             className={`w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden cursor-pointer border-2 transition-all flex-shrink-0 relative ${
               activeImage === img ? "border-brand-accent shadow-md scale-95" : "border-slate-100 opacity-65 hover:opacity-100"
             }`}
           >
              <img src={img} alt={`Thumbnail ${i}`} className="w-full h-full object-cover" />
           </div>
         ))}
      </div>
    </div>
  );
}
