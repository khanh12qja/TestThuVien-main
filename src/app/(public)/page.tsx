import HeroInterior from '@/components/HeroInterior';
import BeforeAfter from '@/components/BeforeAfter';
import PriceWizard from '@/components/PriceWizard';
import BentoFeatures from '@/components/BentoFeatures';
import WorkflowUI from '@/components/WorkflowUI';
import Partners from '@/components/Partners';
import SchemaOrg from '@/components/SchemaOrg';
import ProductShowcase from '@/components/ProductShowcase';
import DesignJournal from '@/components/DesignJournal';
import Editable from '@/components/Editable';
import { getProducts, getHomeLayout } from '@/app/actions/admin';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const [products, layout] = await Promise.all([
    getProducts(),
    getHomeLayout()
  ]);

  const renderSection = (id: string) => {
    switch (id) {
      case 'hero':
        return <HeroInterior key={id} />;
      case 'before-after':
        return <div id="du-an" key={id}><BeforeAfter /></div>;
      case 'workflow':
        return <WorkflowUI key={id} />;
      case 'products':
        return <div id="san-pham" key={id}><ProductShowcase initialProducts={products} /></div>;
      case 'services':
        return <div id="dich-vu" key={id}><BentoFeatures /></div>;
      case 'news':
        return <div id="tin-tuc" key={id}><DesignJournal /></div>;
      case 'contact':
        return <div id="lien-he" key={id}><PriceWizard /></div>;
      default:
        return null;
    }
  };

  return (
    <>
      <SchemaOrg />
      {layout.map(renderSection)}
      
      {/* CTA cuối trang */}
      <section className="py-16 md:py-20 bg-brand-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/20 rounded-full blur-[120px] -mr-48 -mt-48"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 tracking-tighter leading-tight">
            <Editable id="home.cta.title_part1">Bạn đã sẵn sàng nâng tầm </Editable><br /> <span className="text-brand-accent italic font-light text-[#00C2E0]"><Editable id="home.cta.title_part2">không gian sống?</Editable></span>
          </h2>
          <p className="text-white/60 mb-8 text-base max-w-2xl mx-auto">
            <Editable id="home.cta.desc" multiline>Đặt lịch tư vấn riêng với các kiến trúc sư trưởng của chúng tôi ngay hôm nay để bắt đầu hành trình kiến tạo ngôi nhà mơ ước.</Editable>
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="btn-brand">
              <Editable id="home.cta.btn1">Gửi yêu cầu tư vấn</Editable>
            </button>
            <button className="px-8 py-4 border-2 border-white/20 hover:bg-white hover:text-brand-primary transition-all font-bold uppercase tracking-widest text-sm text-white">
              <Editable id="home.cta.btn2">Gọi: 090x xxx xxx</Editable>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
