import { getProductById, getCategoryStories } from '@/app/actions/admin';
import { notFound } from 'next/navigation';
import ProductDetailClient from '@/components/ProductDetailClient';
import Link from 'next/link';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(parseInt(id));
  if (!product) return {};
  
  return {
    title: `${product.name} | Gương Kính & Nội Thất LUXGLASS HOME`,
    description: product.description || `Chi tiết sản phẩm ${product.name} - Dòng nội thất & gương kính cao cấp được thiết kế may đo riêng biệt bởi LUXGLASS HOME.`,
    openGraph: {
      title: `${product.name} | Gương Kính & Nội Thất LUXGLASS HOME`,
      description: product.description || `Chi tiết sản phẩm ${product.name} - Dòng nội thất & gương kính cao cấp được thiết kế may đo riêng biệt bởi LUXGLASS HOME.`,
      images: product.image ? [{ url: product.image }] : [],
    }
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categoryStories] = await Promise.all([
    getProductById(parseInt(id)),
    getCategoryStories()
  ]);

  if (!product) notFound();

  // JSON-LD cho SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.image,
    "description": product.description || product.specs,
    "brand": {
      "@type": "Brand",
      "name": "LUXGLASS HOME"
    },
    "offers": {
      "@type": "Offer",
      "priceCurrency": "VND",
      "price": product.price ? parseInt(product.price.replace(/\D/g,'')) : 0,
      "availability": "https://schema.org/InStock",
      "url": `https://luxglasshome.vn/san-pham/${product.id}`
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-white text-brand-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Header Breadcrumb */}
      <div className="bg-slate-50 py-4 border-b border-slate-100 mt-4">
         <div className="max-w-7xl mx-auto px-6 flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
            <Link href="/" className="hover:text-brand-accent">Trang chủ</Link> 
            <span>/</span> 
            <Link href="/san-pham" className="hover:text-brand-accent">Sản phẩm</Link> 
            <span>/</span> 
            <span className="text-brand-accent-dark">{product.name}</span>
         </div>
      </div>

      {/* Interactive Client Details Component */}
      <ProductDetailClient product={product} categoryStories={categoryStories} />
    </div>
  );
}
