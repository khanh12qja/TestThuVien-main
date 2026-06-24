import ProductShowcase from '@/components/ProductShowcase';
import { getProducts, getCategories } from '@/app/actions/admin';
import Editable from '@/components/Editable';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Danh Mục Sản Phẩm Gương Kính & Nội Thất Cao Cấp | LUXGLASS HOME',
  description: 'Khám phá bộ sưu tập gương nghệ thuật phôi Bỉ AGC, kính cường lực siêu trong và đồ nội thất cao cấp được chế tác tinh xảo, đo ni đóng giày bởi LUXGLASS HOME.',
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);

  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="bg-brand-primary py-10 md:py-20 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4">
            <Editable id="products.header.title">SẢN PHẨM</Editable>
            <span className="sr-only"> Gương Kính &amp; Nội Thất Cao Cấp LUXGLASS HOME</span>
          </h1>
          <p className="text-white/60 max-w-xl text-lg uppercase tracking-widest font-bold text-[10px]">
            <Editable id="products.header.desc">Khám phá bộ sưu tập vật liệu và nội thất tinh tuyển cho không gian sống thượng lưu.</Editable>
          </p>
        </div>
      </div>
      <ProductShowcase initialProducts={products} initialCategories={categories} />
    </div>
  );
}
