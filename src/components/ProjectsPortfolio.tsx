"use client";
import { useState, useRef, useEffect } from 'react';
import { MapPin, Maximize2, Calendar, Palette, Layers, ArrowRight, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { projectsData, Project } from '@/data/projects';
import Editable from './Editable';

export default function ProjectsPortfolio({ initialProjects = [] }: { initialProjects?: any[] }) {
  // Convert dynamic database projects to the Project interface
  const dbProjects: Project[] = initialProjects.map((p) => {
    let galleryArray: string[] = [];
    try {
      galleryArray = p.gallery ? JSON.parse(p.gallery) : [];
    } catch (e) {
      galleryArray = [];
    }

    // Split specs to get scale and materials
    const specsParts = p.specs ? p.specs.split(',') : [];
    const scaleVal = specsParts[0]?.replace('Quy mô ', '').trim() || 'N/A';
    const materialsVal = specsParts.slice(1).map((s: string) => s.trim()).filter(Boolean) || [];

    return {
      id: String(p.id),
      title: p.title,
      type: p.category, // db has category, client has type
      location: p.location,
      scale: scaleVal,
      year: p.year,
      style: p.client || 'Hi-Tech Ultra-Minimalist',
      materials: materialsVal.length > 0 ? materialsVal : ['Kính cường lực cao cấp LUXGLASS'],
      description: p.description,
      imageBefore: p.beforeImage || p.image || '',
      imageAfter: p.afterImage || p.image || '',
      gallery: galleryArray
    };
  });

  const projects = dbProjects.length > 0 ? dbProjects : projectsData;

  const [selectedType, setSelectedType] = useState<string>("Tất cả");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);
  
  // Before-after slider state for the modal
  const [modalSliderPos, setModalSliderPos] = useState<number>(50);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  // Before-after slider state for featured card (always showing Vinhomes Riverside at first)
  const [featuredSliderPos, setFeaturedSliderPos] = useState<number>(50);
  const featuredContainerRef = useRef<HTMLDivElement>(null);

  const projectTypes = ["Tất cả", "Biệt thự", "Penthouse", "Căn hộ cao cấp", "Văn phòng"];

  const filteredProjects = selectedType === "Tất cả"
    ? projects
    : projects.filter(p => p.type === selectedType);

  const handleModalSliderMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!modalContainerRef.current) return;
    const rect = modalContainerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setModalSliderPos(Math.min(Math.max(position, 0), 100));
  };

  const handleFeaturedSliderMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!featuredContainerRef.current) return;
    const rect = featuredContainerRef.current.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setFeaturedSliderPos(Math.min(Math.max(position, 0), 100));
  };

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (activeProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeProject]);

  const openProjectDetails = (project: Project) => {
    setActiveProject(project);
    setActiveGalleryIndex(0);
    setModalSliderPos(50);
  };

  const featuredProject = projects[0] || projectsData[0]; // first dynamic project as hero, fallback to static Vinhomes Riverside

  return (
    <section className="bg-slate-50 text-brand-primary">
      {/* 1. Hero Before/After Comparison - Wow First Impression */}
      <div className="bg-brand-primary text-white py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/10 rounded-full blur-[120px] -mr-48 -mt-48 animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/20 px-4 py-1.5 rounded-full text-brand-accent text-[10px] font-black uppercase tracking-widest">
              <Sparkles size={12} /> <Editable id="projects.portfolio.hero_badge">Tiêu chuẩn bàn giao LUXGLASS</Editable>
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter leading-[0.95] uppercase">
              <Editable id="projects.portfolio.hero_title_part1">Sự Biến Đổi </Editable><br />
              <span className="text-brand-accent italic font-light">
                <Editable id="projects.portfolio.hero_title_part2">Ngoạn Mục</Editable>
              </span>
            </h2>
            <p className="text-white/60 text-sm md:text-base leading-relaxed font-medium">
              <Editable id="projects.portfolio.hero_desc_prefix">Kéo thanh trượt để chứng kiến cách chúng tôi biến đổi những bức tường gạch thô ráp, thiếu sáng thành các không gian sống kính đẳng cấp, ngập tràn ánh sáng tự nhiên tại </Editable>**{featuredProject.title}**.
            </p>
            <div className="pt-4 flex flex-wrap gap-6 items-center border-t border-white/10">
              <div>
                <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">Diện tích</p>
                <p className="text-lg font-bold text-white">{featuredProject.scale}</p>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <div>
                <p className="text-white/40 text-[9px] font-black uppercase tracking-widest">Phong cách</p>
                <p className="text-lg font-bold text-white">{featuredProject.type}</p>
              </div>
              <div className="w-px h-10 bg-white/10"></div>
              <button 
                onClick={() => openProjectDetails(featuredProject)}
                className="btn-brand !py-3 !px-6 !text-[9px]"
              >
                Xem Case Study
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div 
              ref={featuredContainerRef}
              className="relative aspect-[4/3] md:aspect-[16/9] w-full overflow-hidden rounded-[2rem] cursor-col-resize select-none border-4 border-white/10 shadow-[0_20px_50px_rgba(0,194,224,0.15)] bg-slate-900"
              onMouseMove={handleFeaturedSliderMove}
              onTouchMove={handleFeaturedSliderMove}
            >
              {/* After Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-300"
                style={{ backgroundImage: `url('${featuredProject.imageAfter}')` }}
              >
                <div className="absolute top-6 right-6 bg-brand-accent text-brand-primary px-4 py-2 font-black text-[9px] tracking-widest uppercase rounded-sm shadow-md">
                  Sau thi công
                </div>
              </div>

              {/* Before Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-300"
                style={{ 
                  backgroundImage: `url('${featuredProject.imageBefore}')`,
                  clipPath: `inset(0 ${100 - featuredSliderPos}% 0 0)`
                }}
              >
                <div className="absolute top-6 left-6 bg-black/70 text-white px-4 py-2 font-black text-[9px] tracking-widest uppercase rounded-sm shadow-md">
                  Trước thi công
                </div>
              </div>

              {/* Slider Line */}
              <div 
                className="absolute top-0 bottom-0 w-1 bg-brand-accent cursor-col-resize shadow-[0_0_30px_rgba(0,194,224,0.8)]"
                style={{ left: `${featuredSliderPos}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-accent shadow-2xl border-4 border-brand-accent">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="m18 8 4 4-4 4"/><path d="M6 8l-4 4 4 4"/></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Project List Header & Filter Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 border-b border-slate-200 pb-10">
          <div>
            <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-[10px] mb-4 block">
              <Editable id="projects.portfolio.list_badge">LUXGLASS PROJECTS</Editable>
            </span>
            <h2 className="text-4xl lg:text-6xl font-bold tracking-tighter">
              <Editable id="projects.portfolio.list_title_part1">Công trình </Editable>
              <span className="text-brand-accent italic font-light">
                <Editable id="projects.portfolio.list_title_part2">đã bàn giao</Editable>
              </span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {projectTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-5 py-2.5 text-[9px] font-black uppercase tracking-widest transition-all ${
                  selectedType === type
                    ? "bg-brand-primary text-white border-2 border-brand-primary"
                    : "bg-transparent text-slate-400 border-2 border-slate-200 hover:border-brand-accent hover:text-brand-accent-dark"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* 3. Grid of Projects with glassmorphic reveal */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => openProjectDetails(project)}
              className="group cursor-pointer bg-white overflow-hidden rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-700 relative flex flex-col justify-end aspect-[4/3] md:aspect-[16/10]"
            >
              {/* After image as primary view */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={project.imageAfter} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
              </div>

              {/* Badges on top */}
              <div className="absolute top-6 left-6 z-10 flex gap-2">
                <span className="bg-brand-accent text-brand-primary px-3.5 py-1.5 text-[8px] font-black uppercase tracking-widest rounded-full shadow-md">
                  {project.type}
                </span>
                <span className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-3.5 py-1.5 text-[8px] font-black uppercase tracking-widest rounded-full">
                  {project.year}
                </span>
              </div>

              {/* Content overlaid at the bottom */}
              <div className="p-6 md:p-10 relative z-10 text-white space-y-2 md:space-y-3 transform md:translate-y-4 md:group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex items-center gap-2 text-white/80 md:text-white/50 text-[10px] font-bold uppercase tracking-widest">
                  <MapPin size={12} className="text-brand-accent" /> {project.location}
                </div>
                <h3 className="text-xl md:text-3xl font-black tracking-tight leading-tight text-white group-hover:text-brand-accent transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-white/60 text-xs line-clamp-2 leading-relaxed hidden md:block md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-700 delay-100">
                  {project.description}
                </p>
                <div className="pt-4 flex justify-between items-center hidden md:flex md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-700 delay-150">
                  <div className="flex gap-4 text-[10px] font-black uppercase tracking-widest text-white/40">
                    <span>Diện tích: {project.scale}</span>
                  </div>
                  <span className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-brand-accent group/btn">
                    Chi tiết dự án <ArrowRight size={12} className="group-hover/btn:translate-x-1.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Fullscreen Interactive Case Study Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-[2000] bg-black/80 backdrop-blur-xl flex items-center justify-center p-0 md:p-6 lg:p-10 animate-fade-in">
          <div className="bg-white w-full h-full md:rounded-[3rem] overflow-hidden flex flex-col lg:flex-row relative shadow-[0_30px_100px_rgba(0,10,20,0.5)]">
            
            {/* Close Button */}
            <button 
              onClick={() => setActiveProject(null)}
              className="absolute top-6 right-6 z-[2100] p-3 rounded-full bg-black/60 text-white hover:bg-brand-primary border border-white/10 transition-all active:scale-95 shadow-lg"
            >
              <X size={20} />
            </button>

            {/* Left side: Interactive Visual Showcase (Before/After & Gallery) */}
            <div className="w-full lg:w-3/5 bg-slate-900 flex flex-col justify-between p-6 md:p-10 relative overflow-y-auto lg:overflow-y-hidden">
              <div className="flex items-center justify-between text-white/50 text-[10px] font-black uppercase tracking-widest mb-6">
                <span>Trải nghiệm không gian thực tế</span>
                <span className="flex items-center gap-1 bg-brand-accent/20 text-brand-accent px-3 py-1 rounded-full"><Sparkles size={10}/> Kéo thanh trượt</span>
              </div>

              {/* Main Interactive Visual Box */}
              <div className="flex-1 flex items-center justify-center">
                {activeGalleryIndex === 0 ? (
                  /* Interactive Before/After Slide */
                  <div 
                    ref={modalContainerRef}
                    className="relative aspect-video w-full overflow-hidden rounded-[2rem] cursor-col-resize select-none border border-white/10 shadow-2xl bg-black"
                    onMouseMove={handleModalSliderMove}
                    onTouchMove={handleModalSliderMove}
                  >
                    {/* After Image */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: `url('${activeProject.imageAfter}')` }}
                    />

                    {/* Before Image */}
                    <div 
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ 
                        backgroundImage: `url('${activeProject.imageBefore}')`,
                        clipPath: `inset(0 ${100 - modalSliderPos}% 0 0)`
                      }}
                    />

                    {/* Before/After Badges */}
                    <div className="absolute bottom-6 right-6 bg-brand-accent text-brand-primary px-3 py-1.5 font-black text-[8px] tracking-widest uppercase rounded-sm shadow-md z-10">
                      Sau thi công
                    </div>
                    <div className="absolute bottom-6 left-6 bg-black/70 text-white px-3 py-1.5 font-black text-[8px] tracking-widest uppercase rounded-sm shadow-md z-10">
                      Trước thi công
                    </div>

                    {/* Slider Line */}
                    <div 
                      className="absolute top-0 bottom-0 w-1 bg-brand-accent cursor-col-resize shadow-[0_0_30px_rgba(0,194,224,0.8)]"
                      style={{ left: `${modalSliderPos}%` }}
                    >
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-accent shadow-2xl border-4 border-brand-accent">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="m18 8 4 4-4 4"/><path d="M6 8l-4 4 4 4"/></svg>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Standard high-res image gallery */
                  <div className="relative aspect-video w-full overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl bg-black">
                    <img 
                      src={activeProject.gallery[activeGalleryIndex - 1]} 
                      alt={`Góc nhìn ${activeGalleryIndex}`}
                      className="w-full h-full object-cover animate-fade-in"
                    />
                  </div>
                )}
              </div>

              {/* Gallery Thumbnails Carousel */}
              <div className="mt-8 flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {/* Thumbnail 1: Before/After Slider */}
                <button 
                  onClick={() => setActiveGalleryIndex(0)}
                  className={`relative flex-shrink-0 w-28 aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                    activeGalleryIndex === 0 ? 'border-brand-accent scale-95' : 'border-white/10 hover:border-white/40'
                  }`}
                >
                  <img src={activeProject.imageAfter} className="w-full h-full object-cover opacity-60" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-[7px] text-white font-black uppercase tracking-widest text-center px-2">
                    Trước & Sau
                  </div>
                </button>

                {/* Additional gallery angles */}
                {activeProject.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveGalleryIndex(idx + 1)}
                    className={`relative flex-shrink-0 w-28 aspect-video rounded-xl overflow-hidden border-2 transition-all ${
                      activeGalleryIndex === idx + 1 ? 'border-brand-accent scale-95' : 'border-white/10 hover:border-white/40'
                    }`}
                  >
                    <img src={img} className="w-full h-full object-cover" />
                    <div className="absolute bottom-1 right-2 bg-black/60 px-1 text-[7px] font-bold text-white rounded">
                      Góc {idx + 1}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Right side: Detailed Case Study Narrative */}
            <div className="w-full lg:w-2/5 p-8 md:p-10 lg:p-12 overflow-y-auto flex flex-col justify-between h-full bg-white">
              <div className="space-y-8">
                {/* Meta details */}
                <div className="space-y-4">
                  <div className="flex gap-2">
                    <span className="bg-brand-accent/10 border border-brand-accent/20 text-brand-accent-dark px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-full">
                      {activeProject.type}
                    </span>
                    <span className="bg-slate-100 text-slate-500 px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-full">
                      Bàn giao: {activeProject.year}
                    </span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black text-brand-primary tracking-tight leading-tight">
                    {activeProject.title}
                  </h3>
                  <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                    <MapPin size={12} className="text-brand-accent" /> {activeProject.location}
                  </div>
                </div>

                {/* Grid Technical Specifications */}
                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-100">
                  <div className="space-y-1">
                    <span className="flex items-center gap-1.5 text-slate-400 text-[8px] font-black uppercase tracking-widest">
                      <Maximize2 size={10} className="text-brand-accent" /> Quy mô
                    </span>
                    <span className="text-sm font-bold text-brand-primary">{activeProject.scale}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="flex items-center gap-1.5 text-slate-400 text-[8px] font-black uppercase tracking-widest">
                      <Palette size={10} className="text-brand-accent" /> Phong cách
                    </span>
                    <span className="text-sm font-bold text-brand-primary line-clamp-1">{activeProject.style}</span>
                  </div>
                </div>

                {/* Case Study Description */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Câu chuyện thiết kế</h4>
                  <p className="text-slate-600 text-xs leading-relaxed font-medium">
                    {activeProject.description}
                  </p>
                </div>

                {/* Material Focus Tagging */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Vật liệu thi công chính</h4>
                  <ul className="space-y-2">
                    {activeProject.materials.map((mat, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-700 text-xs font-semibold">
                        <div className="w-5 h-5 rounded-full bg-brand-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 text-brand-accent">
                          <Layers size={10} strokeWidth={3} />
                        </div>
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Quote Button inside modal */}
              <div className="pt-8 border-t border-slate-100 mt-8">
                <a 
                  href="#lien-he"
                  onClick={() => setActiveProject(null)}
                  className="btn-brand w-full py-4 text-center text-[10px] font-black uppercase tracking-[0.25em] flex items-center justify-center gap-2"
                >
                  Nhận tư vấn thiết kế tương tự <ArrowRight size={14} strokeWidth={2.5}/>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
