import ProjectsPortfolio from '@/components/ProjectsPortfolio';
import { getProjects } from '@/app/actions/admin';
import Editable from '@/components/Editable';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Dự Án Thi Công Gương Kính Biệt Thự & Penthouse | LUXGLASS HOME',
  description: 'Tổng hợp các công trình thiết kế và thi công gương nghệ thuật, vách kính điện thông minh cho biệt thự Vinhomes Riverside, Ciputra, Sun Grand City thực hiện bởi LUXGLASS HOME.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  
  return (
    <div className="pt-16 min-h-screen bg-slate-50">
      {/* Page Header */}
      <div className="bg-brand-primary text-white pt-20 pb-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">
            <Editable id="projects.header.badge">Exclusive Case Studies</Editable>
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-4 text-white uppercase leading-[0.95]">
            <Editable id="projects.header.title_part1">Dự án </Editable>
            <span className="text-brand-accent italic font-light">
              <Editable id="projects.header.title_part2">tiêu biểu</Editable>
            </span>
            <span className="sr-only"> Gương Kính Biệt Thự &amp; Penthouse LUXGLASS HOME</span>
          </h1>
          <p className="text-white/60 max-w-xl uppercase tracking-widest font-bold text-[9px] leading-relaxed">
            <Editable id="projects.header.desc" multiline>Minh chứng cho năng lực kiến tạo những kiệt tác không gian sống sang trọng, tích hợp công nghệ kính hiện đại bậc nhất.</Editable>
          </p>
        </div>
      </div>

      {/* Interactive Portfolio System */}
      <ProjectsPortfolio initialProjects={projects} />
    </div>
  );
}
