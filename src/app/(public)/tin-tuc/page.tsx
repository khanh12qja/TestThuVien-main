import DesignJournal from '@/components/DesignJournal';
import { getArticles } from '@/app/actions/admin';
import Editable from '@/components/Editable';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Design Journal - Xu Hướng Thiết Kế Gương Kính & Nội Thất | LUXGLASS HOME',
  description: 'Cập nhật các bài viết phân tích xu hướng thiết kế nội thất hiện đại, giải pháp kính điện thông minh và kỹ nghệ chế tác gương nghệ thuật độc quyền từ chuyên gia.',
};

export default async function NewsPage() {
  const articles = await getArticles();
  
  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <div className="bg-white py-10 md:py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl lg:text-7xl font-black tracking-tighter mb-4 text-brand-primary">
            <Editable id="news.header.title">DESIGN JOURNAL</Editable>
            <span className="sr-only"> - Tin Tức, Xu Hướng Thiết Kế &amp; Kỹ Nghệ Kính LUXGLASS</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-lg uppercase tracking-widest font-bold text-[10px]">
            <Editable id="news.header.desc">Góc nhìn kiến trúc, xu hướng vật liệu và những câu chuyện kiến tạo không gian.</Editable>
          </p>
        </div>
      </div>
      <DesignJournal initialArticles={articles} />
    </div>
  );
}
