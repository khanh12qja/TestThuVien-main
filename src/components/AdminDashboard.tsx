"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  LayoutDashboard, Package, FileText, Users, Plus, 
  Trash2, X, LogOut, Edit3, FolderKanban, Image as ImageIcon, Sparkles, Sliders, SlidersHorizontal
} from 'lucide-react';
import Logo from './Logo';
import { 
  addProduct, deleteProduct, updateProduct, 
  addArticle, deleteArticle, updateArticle, 
  addProject, deleteProject, updateProject,
  saveHomeLayout, saveAttributePresets, saveCategories
} from '@/app/actions/admin';
import { logout } from '@/app/actions/auth';

export default function AdminDashboard({ 
  stats, 
  initialProducts, 
  initialArticles,
  initialProjects,
  initialLeads,
  initialLayout = [],
  initialAttributePresets = [],
  initialCategories = [],
  initialCategoryStories = {},
  initialPageContent = {}
}: { 
  stats: any, 
  initialProducts: any[], 
  initialArticles: any[],
  initialProjects: any[],
  initialLeads: any[],
  initialLayout?: string[],
  initialAttributePresets?: any[],
  initialCategories?: string[],
  initialCategoryStories?: Record<string, any>,
  initialPageContent?: Record<string, string>
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [categories, setCategories] = useState<string[]>(
    initialCategories && initialCategories.length > 0 
      ? initialCategories 
      : ["Kính & Gương", "Nội thất", "Vật liệu thô"]
  );
  const [attributePresets, setAttributePresets] = useState<any[]>(
    initialAttributePresets.length > 0 
      ? initialAttributePresets 
      : [
          { name: "Độ dày mặt kính", type: "text", optionsRaw: "8mm, 10mm, 12mm, 15mm" },
          { name: "Màu sắc phôi kính", type: "color", optionsRaw: "Siêu trong (Ultra-Clear):#ffffff, Màu trà (Bronze):#8B5A2B, Xám khói (Euro Grey):#555555, Kính Cyan Logo:#00C2E0" },
          { name: "Vật liệu khung", type: "text", optionsRaw: "Inox 304 mạ PVD, Hợp kim nhôm Anode, Gỗ sồi tự nhiên" },
          { name: "Thời hạn bảo hành", type: "text", optionsRaw: "5 năm, 10 năm" }
        ]
  );
  const [layoutOrder, setLayoutOrder] = useState<string[]>(
    initialLayout.length > 0 
      ? initialLayout 
      : ["hero", "before-after", "workflow", "products", "services", "news", "contact"]
  );
  
  // States for Product Modal
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [customAttributes, setCustomAttributes] = useState<any[]>([]);
  const [existingGallery, setExistingGallery] = useState<string[]>([]);

  // States for Article Modal
  const [showArticleModal, setShowArticleModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<any>(null);

  // States for Project Modal
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<any>(null);

  // Handlers for Products
  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    let oldDetails: any = {};
    try {
      if (product?.details) {
        oldDetails = JSON.parse(product.details) || {};
      }
    } catch (e) {
      oldDetails = {};
    }
    const gallery = oldDetails.gallery || [];
    setExistingGallery(gallery);

    const attrs = oldDetails.attributes || attributePresets.map((p: any) => {
      if (p.type === 'color') {
        const options = (p.optionsRaw || '').split(',').map((item: string) => {
          const parts = item.split(':');
          return { name: parts[0]?.trim() || '', hex: parts[1]?.trim() || '#ffffff' };
        }).filter((c: any) => c.name);
        return { name: p.name, type: 'color', options };
      } else {
        const options = (p.optionsRaw || '').split(',').map((t: string) => t.trim()).filter(Boolean);
        return { name: p.name, type: 'text', options };
      }
    });

    // Map existing attributes to a shape that has optionsRaw for easy text input editing
    const mappedAttrs = attrs.map((attr: any) => {
      if (attr.type === "color") {
        const optionsRaw = attr.options?.map((o: any) => `${o.name}:${o.hex}`).join(", ") || "";
        return { name: attr.name, type: "color", optionsRaw };
      } else {
        const optionsRaw = attr.options?.join(", ") || "";
        return { name: attr.name, type: "text", optionsRaw };
      }
    });

    setCustomAttributes(mappedAttrs);
    setShowProductModal(true);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setCustomAttributes(attributePresets);
    setExistingGallery([]);
    setShowProductModal(true);
  };

  const handleCloseProductModal = () => {
    setEditingProduct(null);
    setCustomAttributes([]);
    setExistingGallery([]);
    setShowProductModal(false);
  };

  // Handlers for Articles
  const handleEditArticle = (article: any) => {
    setEditingArticle(article);
    setShowArticleModal(true);
  };
  const handleCloseArticleModal = () => {
    setEditingArticle(null);
    setShowArticleModal(false);
  };

  // Handlers for Projects
  const handleEditProject = (project: any) => {
    setEditingProject(project);
    setShowProjectModal(true);
  };
  const handleCloseProjectModal = () => {
    setEditingProject(null);
    setShowProjectModal(false);
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-[#f8fafc] font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="w-full lg:w-64 bg-brand-primary text-white p-4 lg:p-6 flex flex-col sticky top-0 h-auto lg:h-screen z-20 gap-4 lg:gap-8 shadow-md lg:shadow-none">
        <div className="flex justify-between items-center lg:block">
          <Logo className="h-8 lg:h-10 text-white invert grayscale brightness-200" />
          {/* Mobile Profile & Logout */}
          <div className="flex items-center gap-4 lg:hidden">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-brand-primary font-black text-xs">V</div>
                <span className="text-xs font-bold">Admin</span>
             </div>
             <button onClick={() => logout()} className="p-2 text-white/60 hover:text-red-400 transition-colors">
               <LogOut size={16} />
             </button>
          </div>
        </div>
        <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-2 lg:pb-0 scrollbar-none whitespace-nowrap -mx-4 px-4 lg:mx-0 lg:px-0">
           {[
             { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
             { id: 'products', label: 'Sản phẩm', icon: Package },
             { id: 'attribute-presets', label: 'Mẫu thuộc tính', icon: Sliders },
             { id: 'projects', label: 'Dự án tiêu biểu', icon: FolderKanban },
             { id: 'news', label: 'Tin tức & Kỹ thuật', icon: FileText },
             { id: 'layout', label: 'Sắp xếp Trang chủ', icon: SlidersHorizontal },
             { id: 'leads', label: 'Khách hàng', icon: Users },
           ].map((item) => (
             <button 
               key={item.id} 
               onClick={() => setActiveTab(item.id)} 
               className={`flex items-center gap-2 lg:gap-3 p-2.5 lg:p-3 rounded-xl text-xs lg:text-sm font-bold transition-all flex-shrink-0 ${
                 activeTab === item.id 
                   ? "bg-brand-accent text-brand-primary shadow-[0_4px_12px_rgba(0,194,224,0.2)]" 
                   : "text-white/60 hover:bg-white/5"
               }`}
             >
                <item.icon size={16} className="lg:w-[18px] lg:h-[18px]" /> {item.label}
             </button>
           ))}
        </nav>
        
        {/* Sidebar Footer - Only visible on desktop */}
        <div className="hidden lg:block mt-auto pt-6 border-t border-white/10">
           <button onClick={() => logout()} className="flex items-center gap-3 w-full p-3 rounded-xl text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all text-xs font-bold mb-4">
             <LogOut size={16} /> Đăng xuất
           </button>
           <div className="flex items-center gap-3 px-2">
              <div className="w-8 h-8 rounded-full bg-brand-accent flex items-center justify-center text-brand-primary font-black text-xs">V</div>
              <div>
                <p className="text-xs font-bold">Admin Luxglass</p>
                <p className="text-[10px] text-white/40">Quản trị viên</p>
              </div>
           </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto z-10">
        {activeTab === 'dashboard' && <DashboardView stats={stats} leads={initialLeads} />}
        {activeTab === 'products' && (
          <ProductsView 
            products={initialProducts} 
            onAdd={handleAddProduct} 
            onEdit={handleEditProduct} 
          />
        )}
        {activeTab === 'projects' && (
          <ProjectsView 
            projects={initialProjects} 
            onAdd={() => setShowProjectModal(true)} 
            onEdit={handleEditProject} 
          />
        )}
        {activeTab === 'news' && (
          <NewsView 
            articles={initialArticles} 
            onAdd={() => setShowArticleModal(true)} 
            onEdit={handleEditArticle} 
          />
        )}
         {activeTab === 'leads' && <LeadsView leads={initialLeads} />}
         {activeTab === 'attribute-presets' && (
          <AttributePresetsView 
            initialPresets={attributePresets} 
            saveAttributePresets={saveAttributePresets}
            onPresetsSave={(newPresets) => setAttributePresets(newPresets)}
            initialCategories={categories}
            saveCategories={saveCategories}
            onCategoriesSave={(newCats) => setCategories(newCats)}
            initialCategoryStories={initialCategoryStories}
          />
        )}
        {activeTab === 'layout' && (
          <LayoutView 
            layoutOrder={layoutOrder} 
            setLayoutOrder={setLayoutOrder} 
            allHomeSections={[
              { id: "hero", label: "Khung giới thiệu (Hero Section)", desc: "Mở đầu trang với vách thông tầng 7m và giới thiệu về thiết kế kính siêu sang." },
              { id: "before-after", label: "So sánh Trước & Sau (Before/After)", desc: "Slider kéo trượt so sánh trực quan thực tế các căn biệt thự đã thi công." },
              { id: "workflow", label: "Quy trình thiết kế & thi công (Workflow)", desc: "Khối quy trình 5 bước tư vấn, thiết kế, chế tác, vận chuyển và thi công." },
              { id: "products", label: "Trưng bày sản phẩm (Product Showcase)", desc: "Các dòng kính và nội thất cao cấp liên kết trực tiếp từ danh mục sản phẩm." },
              { id: "services", label: "Tính năng nổi bật Bento (Bento Features)", desc: "Khối hộp phong cách Bento sang trọng mô tả dịch vụ tư vấn 1:1, bảo hành 10 năm." },
              { id: "news", label: "Góc nhìn kiến trúc (Design Journal)", desc: "Các bài viết cẩm nang xu hướng thiết kế, kỹ thuật gương và vật liệu xanh." },
              { id: "contact", label: "Báo giá & Khảo sát (Price Wizard)", desc: "Form đăng ký khảo sát và báo giá dự toán thông minh theo diện tích." },
            ]}
            saveHomeLayout={saveHomeLayout}
            initialPageContent={initialPageContent}
          />
        )}
        
        {/* ================================================================ */}
        {/* PRODUCT ADD/EDIT MODAL */}
        {showProductModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-6 text-brand-primary overflow-y-auto">
            <div className="bg-white w-full max-w-4xl rounded-3xl p-6 md:p-10 shadow-2xl relative my-auto max-h-[90vh] overflow-y-auto">
              <button onClick={handleCloseProductModal} className="absolute top-6 right-6 text-slate-400 hover:text-brand-primary"><X size={24} /></button>
              <div className="mb-8">
                <h2 className="text-3xl font-black mb-2 tracking-tighter uppercase">{editingProduct ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}</h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{editingProduct ? `Đang chỉnh sửa: ${editingProduct.name}` : "Cung cấp thông tin chi tiết cho hệ thống thư viện vật liệu"}</p>
              </div>

              <form action={async (formData) => {
                try {
                  if (editingProduct) {
                    formData.append("id", editingProduct.id.toString());
                    await updateProduct(formData);
                  } else {
                    await addProduct(formData);
                  }
                  router.refresh();
                  handleCloseProductModal();
                  alert(editingProduct ? "Đã cập nhật sản phẩm!" : "Đã thêm sản phẩm mới!");
                } catch (err: any) {
                  console.error("Lỗi khi lưu sản phẩm:", err);
                  alert("Không thể lưu sản phẩm: " + (err.message || err));
                }
              }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tên sản phẩm & Thương hiệu *</label>
                       <input name="name" defaultValue={editingProduct?.name} placeholder="Ví dụ: Kính cường lực Cyan 12mm" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-brand-accent transition-all text-xs font-bold" required />
                       <input name="brand" defaultValue={editingProduct?.details ? (JSON.parse(editingProduct.details)?.brand || "") : ""} placeholder="Thương hiệu (VD: LUXGLASS, Hafele...)" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-brand-accent transition-all text-xs font-bold" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Phân loại & Giá *</label>
                       <select name="category" defaultValue={editingProduct?.category || categories[0] || "Kính & Gương"} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold text-[#0f172a] bg-white" required>
                         {categories.map(cat => (
                           <option key={cat} value={cat}>{cat}</option>
                         ))}
                       </select>
                       <input name="price" defaultValue={editingProduct?.price} placeholder="Giá niêm yết (VD: 1.200.000đ hoặc Liên hệ)" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-brand-accent transition-all text-xs font-bold" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kích thước & Vật liệu</label>
                       <div className="grid grid-cols-2 gap-4">
                          <input name="dimensions" defaultValue={editingProduct?.details ? (JSON.parse(editingProduct.details)?.dimensions || "") : ""} placeholder="Đường kính D800 / Chiều cao H120" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" />
                          <input name="material" defaultValue={editingProduct?.details ? (JSON.parse(editingProduct.details)?.material || "") : ""} placeholder="Phôi gương AGC, Inox mạ PVD" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" />
                       </div>
                       <input name="specs" defaultValue={editingProduct?.specs} placeholder="Mô tả ngắn hiển thị ở trang danh sách *" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required />
                    </div>
                    
                    <div className="p-6 bg-brand-primary/[0.02] border-2 border-dashed border-slate-200 rounded-3xl space-y-4">
                       <label className="text-[10px] font-black uppercase tracking-widest text-brand-primary flex items-center gap-2"><ImageIcon size={14} className="text-brand-accent" /> {editingProduct ? "Cập nhật hình ảnh (Để trống để giữ cũ)" : "Tải ảnh lên hệ thống *"}</label>
                       <div className="space-y-4">
                          <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
                             <div className="space-y-0.5">
                               <span className="text-[9px] text-slate-400 block font-bold uppercase">1. Ảnh đại diện chính *</span>
                               <input type="file" name="image" accept="image/*" className="w-full text-[10px] text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[9px] file:font-black file:uppercase file:bg-brand-accent file:text-brand-primary" required={!editingProduct} />
                             </div>
                             {editingProduct?.image && (
                               <img src={editingProduct.image} className="w-12 h-12 object-cover rounded-xl border border-slate-100" alt="Preview" />
                             )}
                          </div>
                          <div className="bg-white p-4 rounded-2xl border border-slate-100 space-y-4">
                              <div>
                                <span className="text-[9px] text-slate-400 block mb-2 font-bold uppercase">2. Thư viện ảnh chi tiết (Tải nhiều ảnh)</span>
                                <input type="file" name="gallery" accept="image/*" multiple className="w-full text-[10px] text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[9px] file:font-black file:uppercase file:bg-slate-200 file:text-slate-700" />
                              </div>
                              
                              <input type="hidden" name="existingGalleryJson" value={JSON.stringify(existingGallery)} />

                              {editingProduct && existingGallery.length > 0 && (
                                <div className="space-y-2 pt-2 border-t border-slate-100">
                                  <span className="text-[8px] text-slate-400 block font-bold uppercase tracking-wider">Ảnh chi tiết hiện tại (Click thùng rác để xóa):</span>
                                  <div className="grid grid-cols-4 gap-3">
                                    {existingGallery.map((img, idx) => (
                                      <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-slate-100 group shadow-sm">
                                        <img src={img} className="w-full h-full object-cover" alt="Gallery thumbnail" />
                                        <button
                                          type="button"
                                          onClick={() => setExistingGallery(existingGallery.filter((_, i) => i !== idx))}
                                          className="absolute inset-0 bg-black/55 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white rounded-xl"
                                          title="Xóa ảnh này khỏi thư viện"
                                        >
                                          <Trash2 size={16} className="text-red-400 hover:text-red-200 hover:scale-110 transition-all" />
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                           </div>
                       </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mô tả sản phẩm chi tiết (Design Narrative) *</label>
                  <textarea name="description" defaultValue={editingProduct?.description} rows={4} placeholder="Kể câu chuyện triết lý thiết kế và chi tiết chế tác thủ công..." className="w-full p-5 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:border-brand-accent transition-all resize-none text-xs font-medium leading-relaxed" required></textarea>
                </div>

                {/* Custom Attributes Management */}
                <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-200/60 pb-3">
                    <div>
                      <h3 className="text-xs font-black uppercase tracking-widest text-slate-700 flex items-center gap-2">
                        <Sliders size={14} className="text-brand-accent" /> Thuộc tính phân loại & Cá nhân hóa
                      </h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Tạo các bộ lọc thuộc tính như độ dày, màu sắc, vật liệu...</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCustomAttributes([...customAttributes, { name: "", type: "text", optionsRaw: "" }])}
                      className="px-3 py-1.5 bg-brand-primary text-white hover:bg-brand-accent hover:text-brand-primary transition-all rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 shadow-sm"
                    >
                      <Plus size={10} /> Thêm thuộc tính
                    </button>
                  </div>

                  {/* Preset Templates Panel */}
                  <div className="flex flex-wrap items-center gap-3 p-4 bg-white/60 border border-slate-200/40 rounded-2xl">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Chọn mẫu nhanh:</span>
                    {[
                      { name: "Độ dày mặt kính", type: "text", optionsRaw: "8mm, 10mm, 12mm, 15mm" },
                      { name: "Màu sắc phôi kính", type: "color", optionsRaw: "Siêu trong (Ultra-Clear):#ffffff, Màu trà (Bronze):#8B5A2B, Xám khói (Euro Grey):#555555, Kính Cyan Logo:#00C2E0" },
                      { name: "Vật liệu khung", type: "text", optionsRaw: "Inox 304 mạ PVD, Hợp kim nhôm Anode, Gỗ sồi tự nhiên" },
                      { name: "Thời hạn bảo hành", type: "text", optionsRaw: "5 năm, 10 năm" }
                    ].map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCustomAttributes([...customAttributes, { name: preset.name, type: preset.type, optionsRaw: preset.optionsRaw }])}
                        className="px-2.5 py-1 bg-white hover:bg-slate-100 border border-slate-200 hover:border-brand-accent transition-all rounded-lg text-[9px] font-black text-slate-600 hover:text-brand-primary flex items-center gap-1"
                      >
                        <Plus size={8} /> {preset.name.replace(" mặt kính", "").replace(" phôi kính", "")}
                      </button>
                    ))}
                  </div>

                  <input type="hidden" name="customAttributesJson" value={JSON.stringify(customAttributes)} />

                  {customAttributes.length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-xs font-medium italic">Chưa có thuộc tính phân loại nào. Hãy thêm thuộc tính nếu cần.</div>
                  ) : (
                    <div className="space-y-6">
                      {customAttributes.map((attr, idx) => (
                        <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-5 relative space-y-4 shadow-sm">
                          <button
                            type="button"
                            onClick={() => setCustomAttributes(customAttributes.filter((_, i) => i !== idx))}
                            className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
                            title="Xóa thuộc tính"
                          >
                            <Trash2 size={16} />
                          </button>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                              <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Tên thuộc tính</label>
                              <input
                                type="text"
                                value={attr.name}
                                onChange={(e) => {
                                  const newAttrs = [...customAttributes];
                                  newAttrs[idx].name = e.target.value;
                                  setCustomAttributes(newAttrs);
                                }}
                                placeholder="Ví dụ: Độ dày, Màu sắc..."
                                className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-brand-accent text-xs font-bold text-[#0f172a] bg-white"
                                required
                              />
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Kiểu hiển thị</label>
                              <select
                                value={attr.type}
                                onChange={(e) => {
                                  const newAttrs = [...customAttributes];
                                  newAttrs[idx].type = e.target.value;
                                  setCustomAttributes(newAttrs);
                                }}
                                className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none text-xs font-bold text-[#0f172a] bg-white"
                              >
                                <option value="text">Nút bấm (Chữ)</option>
                                <option value="color">Bảng màu (Chọn màu)</option>
                              </select>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">
                              {attr.type === "color" 
                                ? "Tùy chọn màu sắc (Định dạng Tên:MãMàuHex, cách nhau bởi dấu phẩy)" 
                                : "Tùy chọn giá trị (Cách nhau bởi dấu phẩy)"
                              }
                            </label>
                            <textarea
                              rows={2}
                              value={attr.optionsRaw || ""}
                              onChange={(e) => {
                                  const newAttrs = [...customAttributes];
                                  newAttrs[idx].optionsRaw = e.target.value;
                                  setCustomAttributes(newAttrs);
                              }}
                              placeholder={attr.type === "color"
                                ? "Ví dụ: Siêu trong:#ffffff, Màu trà:#8B5A2B, Xám khói:#555555"
                                : "Ví dụ: 8mm, 10mm, 12mm, 15mm"
                              }
                              className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-brand-accent resize-none text-xs font-bold leading-normal text-[#0f172a] bg-white"
                              required
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={handleCloseProductModal} className="flex-1 py-4 border border-slate-100 rounded-2xl font-bold uppercase tracking-widest text-[9px] hover:bg-slate-50 transition-all">Hủy</button>
                  <button type="submit" className="flex-[2] btn-brand !py-4 shadow-xl uppercase tracking-widest text-[9px]">{editingProduct ? "Lưu thay đổi" : "Thêm vào database"}</button>
                </div>
              </form>
            </div>
          </div>
        )}
        
        {/* ================================================================ */}
        {/* ARTICLE ADD/EDIT MODAL */}
        {showArticleModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-6 text-brand-primary overflow-y-auto">
            <div className="bg-white w-full max-w-4xl rounded-3xl p-10 shadow-2xl relative my-auto max-h-[95vh] overflow-y-auto">
              <button onClick={handleCloseArticleModal} className="absolute top-6 right-6 text-slate-400 hover:text-brand-primary"><X size={24} /></button>
              <div className="mb-8">
                <h2 className="text-3xl font-black mb-2 tracking-tighter uppercase">{editingArticle ? "Cập nhật bài viết" : "Đăng bài viết mới"}</h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{editingArticle ? `Đang chỉnh sửa: ${editingArticle.title}` : "Sáng tạo nội dung tạp chí nghệ thuật cao cấp"}</p>
              </div>
              <form action={async (formData) => {
                if (editingArticle) {
                  formData.append("id", editingArticle.id.toString());
                  await updateArticle(formData);
                } else {
                  await addArticle(formData);
                }
                router.refresh();
                handleCloseArticleModal();
                alert(editingArticle ? "Đã cập nhật bài viết!" : "Đã đăng bài viết mới!");
              }} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tiêu đề bài viết *</label>
                      <input name="title" defaultValue={editingArticle?.title} placeholder="Tiêu đề bài viết" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chuyên mục *</label>
                        <select name="category" defaultValue={editingArticle?.category || "Xu hướng"} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required>
                          <option value="Xu hướng">Xu hướng</option>
                          <option value="Thiết kế">Thiết kế</option>
                          <option value="Kỹ thuật">Kỹ thuật</option>
                          <option value="Vật liệu">Vật liệu</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Thời gian đọc</label>
                        <input name="readTime" defaultValue={editingArticle?.readTime || "5 phút đọc"} placeholder="VD: 5 phút đọc" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Phụ đề bài viết *</label>
                      <input name="subtitle" defaultValue={editingArticle?.subtitle} placeholder="Dòng giới thiệu ngắn gọn cuốn hút..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tóm tắt ngắn (Summary) *</label>
                      <textarea name="summary" defaultValue={editingArticle?.summary} rows={2} placeholder="Nội dung tóm tắt in đậm đầu trang..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none resize-none text-xs font-medium leading-relaxed" required />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Hình ảnh đại diện bài viết *</label>
                      <div className="bg-slate-50 p-4 border border-slate-100 rounded-2xl flex items-center justify-between">
                        <input type="file" name="image" accept="image/*" className="w-full text-[10px] text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[9px] file:font-black file:uppercase file:bg-brand-accent file:text-brand-primary" required={!editingArticle} />
                        {editingArticle?.image && (
                          <img src={editingArticle.image} className="w-12 h-12 object-cover rounded-xl border" alt="Preview" />
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-1 space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Ký tự DropCap</label>
                        <input name="dropCap" maxLength={1} defaultValue={editingArticle?.dropCap || "K"} placeholder="K" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs text-center font-black" />
                      </div>
                      <div className="col-span-2 space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Câu trích dẫn nghệ thuật (Quote)</label>
                        <input name="quote" defaultValue={editingArticle?.quote} placeholder="VD: Ánh sáng là linh hồn..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" />
                      </div>
                    </div>

                    {/* Recommended Product Box */}
                    <div className="p-5 bg-slate-50 border border-slate-100 rounded-[2rem] space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-brand-primary flex items-center gap-2"><Sparkles size={12} className="text-brand-accent" /> Sản phẩm khuyên dùng đính kèm</label>
                      <input name="recommendedProductName" defaultValue={editingArticle?.recommendedProduct ? (JSON.parse(editingArticle.recommendedProduct)?.name || "") : ""} placeholder="Tên sản phẩm (VD: Kính thông minh LUXGLASS)" className="w-full p-3 bg-white border border-slate-100 rounded-xl outline-none text-[10px] font-bold" />
                      <input name="recommendedProductSpecs" defaultValue={editingArticle?.recommendedProduct ? (JSON.parse(editingArticle.recommendedProduct)?.specs || "") : ""} placeholder="Thông số kỹ thuật sản phẩm đính kèm..." className="w-full p-3 bg-white border border-slate-100 rounded-xl outline-none text-[10px] font-bold" />
                      <div className="bg-white p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                        <input type="file" name="recommendedProductImage" accept="image/*" className="w-full text-[9px] text-slate-400 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[8px] file:font-black file:bg-slate-200 file:text-slate-700" />
                        {editingArticle?.recommendedProduct && JSON.parse(editingArticle.recommendedProduct)?.image && (
                          <img src={JSON.parse(editingArticle.recommendedProduct).image} className="w-8 h-8 object-cover rounded-lg border" alt="Preview" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nội dung bài viết (Nhấn Enter xuống dòng để tự động ngắt đoạn văn) *</label>
                  <textarea name="content" defaultValue={editingArticle?.content ? JSON.parse(editingArticle.content).join("\n") : ""} rows={6} placeholder="Viết các đoạn văn ở đây. Mỗi đoạn văn cách nhau bằng một lần nhấn Enter xuống dòng..." className="w-full p-5 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:border-brand-accent transition-all resize-none text-xs font-medium leading-relaxed" required></textarea>
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={handleCloseArticleModal} className="flex-1 py-4 border border-slate-100 rounded-2xl font-bold uppercase tracking-widest text-[9px] hover:bg-slate-50 transition-all">Hủy</button>
                  <button type="submit" className="flex-[2] btn-brand !py-4 shadow-xl uppercase tracking-widest text-[9px]">{editingArticle ? "Lưu bài viết" : "Đăng bài viết"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* PROJECT ADD/EDIT MODAL */}
        {showProjectModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center p-6 text-brand-primary overflow-y-auto">
            <div className="bg-white w-full max-w-4xl rounded-3xl p-10 shadow-2xl relative my-auto max-h-[95vh] overflow-y-auto">
              <button onClick={handleCloseProjectModal} className="absolute top-6 right-6 text-slate-400 hover:text-brand-primary"><X size={24} /></button>
              <div className="mb-8">
                <h2 className="text-3xl font-black mb-2 tracking-tighter uppercase">{editingProject ? "Cập nhật dự án" : "Thêm dự án tiêu biểu mới"}</h2>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{editingProject ? `Đang chỉnh sửa: ${editingProject.title}` : "Cung cấp chi tiết hồ sơ thiết kế thi công biệt thự, penthouse cao cấp"}</p>
              </div>

              <form action={async (formData) => {
                if (editingProject) {
                  formData.append("id", editingProject.id.toString());
                  await updateProject(formData);
                } else {
                  await addProject(formData);
                }
                router.refresh();
                handleCloseProjectModal();
                alert(editingProject ? "Đã cập nhật dự án!" : "Đã thêm dự án mới!");
              }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tiêu đề dự án *</label>
                       <input name="title" defaultValue={editingProject?.title} placeholder="Ví dụ: Penthouse Skylight Ciputra" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Danh mục dự án *</label>
                         <select name="category" defaultValue={editingProject?.category || "Penthouse"} className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required>
                           <option value="Penthouse">Penthouse</option>
                           <option value="Biệt thự">Biệt thự</option>
                           <option value="Văn phòng">Văn phòng</option>
                           <option value="Căn hộ cao cấp">Căn hộ cao cấp</option>
                         </select>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chủ đầu tư (Client) *</label>
                         <input name="client" defaultValue={editingProject?.client} placeholder="Gia đình Anh Minh / Techcombank" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Địa điểm công trình *</label>
                         <input name="location" defaultValue={editingProject?.location} placeholder="Tây Hồ, Hà Nội" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Năm hoàn thành *</label>
                         <input name="year" defaultValue={editingProject?.year || "2024"} placeholder="2024" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required />
                      </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Thông số kỹ thuật tóm tắt (Specs) *</label>
                       <input name="specs" defaultValue={editingProject?.specs} placeholder="VD: Quy mô 420m2, Trần gương vô cực Bỉ, Lan can kính 3D..." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold" required />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-6 bg-brand-primary/[0.02] border border-slate-200 rounded-[2rem] space-y-4">
                       <label className="text-[10px] font-black uppercase tracking-widest text-brand-primary flex items-center gap-2"><ImageIcon size={14} className="text-brand-accent" /> {editingProject ? "Hình ảnh dự án (Bỏ trống nếu giữ cũ)" : "Tải ảnh công trình lên hệ thống *"}</label>
                       
                       <div className="space-y-3">
                          {/* Main Image */}
                          <div className="bg-white p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                             <div className="space-y-0.5">
                               <span className="text-[8px] text-slate-400 block font-bold uppercase">1. Ảnh đại diện chính *</span>
                               <input type="file" name="image" accept="image/*" className="text-[9px] text-slate-400 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[8px] file:font-black file:bg-brand-accent file:text-brand-primary" required={!editingProject} />
                             </div>
                             {editingProject?.image && (
                               <img src={editingProject.image} className="w-10 h-10 object-cover rounded-lg" alt="Preview" />
                             )}
                          </div>
                          
                          {/* Before/After slider images */}
                          <div className="grid grid-cols-2 gap-3">
                             <div className="bg-white p-3 rounded-xl border border-slate-100">
                               <span className="text-[8px] text-slate-400 block font-bold uppercase mb-1">2. Ảnh Trước (Before)</span>
                               <input type="file" name="beforeImage" accept="image/*" className="w-full text-[8px] text-slate-400 file:border-0 file:bg-slate-100 file:text-slate-700 rounded-lg file:text-[8px]" />
                             </div>
                             <div className="bg-white p-3 rounded-xl border border-slate-100">
                               <span className="text-[8px] text-slate-400 block font-bold uppercase mb-1">3. Ảnh Sau (After)</span>
                               <input type="file" name="afterImage" accept="image/*" className="w-full text-[8px] text-slate-400 file:border-0 file:bg-slate-100 file:text-slate-700 rounded-lg file:text-[8px]" />
                             </div>
                          </div>

                          {/* Gallery Multiple files */}
                          <div className="bg-white p-3 rounded-xl border border-slate-100">
                             <span className="text-[8px] text-slate-400 block mb-1 font-bold uppercase">4. Thư viện ảnh thực tế (Tải nhiều ảnh)</span>
                             <input type="file" name="gallery" accept="image/*" multiple className="w-full text-[9px] text-slate-400 file:mr-2 file:py-1 file:px-2 file:rounded-full file:border-0 file:text-[8px] file:font-black file:bg-slate-200 file:text-slate-700" />
                          </div>
                       </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Mô tả chi tiết dự án (Case Study Description) *</label>
                  <textarea name="description" defaultValue={editingProject?.description} rows={4} placeholder="Kể lại quy trình khảo sát, giải quyết vấn đề của chủ nhà và sự tinh tế sau hoàn thiện..." className="w-full p-5 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:border-brand-accent transition-all resize-none text-xs font-medium leading-relaxed" required></textarea>
                </div>

                <div className="flex gap-4">
                  <button type="button" onClick={handleCloseProjectModal} className="flex-1 py-4 border border-slate-100 rounded-2xl font-bold uppercase tracking-widest text-[9px] hover:bg-slate-50 transition-all">Hủy</button>
                  <button type="submit" className="flex-[2] btn-brand !py-4 shadow-xl uppercase tracking-widest text-[9px]">{editingProject ? "Lưu thay đổi" : "Lưu dự án"}</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

// ----------------------------------------------------------------------
// DASHBOARD OVERVIEW VIEW
function DashboardView({ stats, leads }: { stats: any, leads: any[] }) {
  return (
    <div className="space-y-10">
      <header className="mb-4">
        <h1 className="text-3xl font-black text-brand-primary tracking-tight uppercase">Tổng quan LUXGLASS</h1>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Hệ thống đo lường hiệu năng và dữ liệu khách hàng</p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-brand-primary">
         <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between h-48 hover:shadow-md transition-all duration-300">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Yêu cầu khảo sát / Báo giá</div>
            <div className="text-5xl font-black tracking-tighter text-brand-accent-dark font-serif">{stats?.leadCount || 0}</div>
         </div>
         <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between h-48 hover:shadow-md transition-all duration-300">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Sản phẩm trong thư viện</div>
            <div className="text-5xl font-black tracking-tighter text-brand-primary font-serif">{stats?.productCount || 0}</div>
         </div>
         <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col justify-between h-48 hover:shadow-md transition-all duration-300">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6">Bài viết tạp chí</div>
            <div className="text-5xl font-black tracking-tighter text-slate-800 font-serif">{stats?.articleCount || 0}</div>
         </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Yêu cầu đăng ký mới nhất</h3>
        <LeadsTable leads={leads.slice(0, 5)} />
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// PRODUCTS VIEW
function ProductsView({ products, onAdd, onEdit }: { products: any[], onAdd: () => void, onEdit: (p: any) => void }) {
  const router = useRouter();
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-center mb-4">
         <div>
           <h1 className="text-3xl font-black text-brand-primary tracking-tight uppercase">Thư viện vật liệu</h1>
           <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Danh mục các dòng gương kính cao cấp và nội thất</p>
         </div>
         <button onClick={onAdd} className="btn-brand flex items-center gap-2 !py-4 shadow-xl"><Plus size={16} /> Thêm vật liệu mới</button>
      </header>
      
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-x-auto">
         <table className="w-full text-left text-brand-primary min-w-[800px] lg:min-w-0">
            <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
               <tr>
                 <th className="p-6">Ảnh</th>
                 <th className="p-6">Sản phẩm</th>
                 <th className="p-6">Danh mục</th>
                 <th className="p-6">Mô tả ngắn</th>
                 <th className="p-6">Giá niêm yết</th>
                 <th className="p-6 text-right">Hành động</th>
               </tr>
            </thead>
            <tbody className="text-xs font-bold">
               {products.map((p, i) => (
                 <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="p-6">
                      {p.image ? (
                        <img src={p.image} className="w-10 h-10 object-cover rounded-xl border border-slate-100" alt={p.name} />
                      ) : (
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-300"><ImageIcon size={16} /></div>
                      )}
                    </td>
                    <td className="p-6 text-slate-900">{p.name}</td>
                    <td className="p-6">
                      <span className="px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-full text-[9px] uppercase tracking-wider text-brand-accent-dark">
                        {p.category}
                      </span>
                    </td>
                    <td className="p-6 text-slate-400 font-semibold max-w-xs truncate">{p.specs}</td>
                    <td className="p-6 text-slate-600 font-black font-serif">{p.price || "Liên hệ"}</td>
                    <td className="p-6 text-right">
                       <div className="flex justify-end gap-1">
                          <button onClick={() => onEdit(p)} className="p-2.5 text-slate-400 hover:text-brand-accent hover:bg-slate-100 rounded-xl transition-all"><Edit3 size={16}/></button>
                          <button onClick={async () => {
                            if(confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
                              await deleteProduct(p.id);
                              router.refresh();
                              alert("Đã xóa sản phẩm!");
                            }
                          }} className="p-2.5 text-red-400 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={16}/></button>
                       </div>
                    </td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// PROJECTS VIEW (NEW!)
function ProjectsView({ projects, onAdd, onEdit }: { projects: any[], onAdd: () => void, onEdit: (p: any) => void }) {
  const router = useRouter();
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-center mb-4">
         <div>
           <h1 className="text-3xl font-black text-brand-primary tracking-tight uppercase">Dự án thực tế</h1>
           <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Hồ sơ thiết kế và thi công biệt thự, penthouse tiêu biểu</p>
         </div>
         <button onClick={onAdd} className="btn-brand flex items-center gap-2 !py-4 shadow-xl"><Plus size={16} /> Đăng ký dự án mới</button>
      </header>
      
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-x-auto">
         <table className="w-full text-left text-brand-primary min-w-[800px] lg:min-w-0">
            <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
               <tr>
                 <th className="p-6">Ảnh</th>
                 <th className="p-6">Dự án</th>
                 <th className="p-6">Phân loại</th>
                 <th className="p-6">Khách hàng</th>
                 <th className="p-6">Địa điểm & Năm</th>
                 <th className="p-6 text-right">Hành động</th>
               </tr>
            </thead>
            <tbody className="text-xs font-bold">
               {projects.map((p, i) => (
                 <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="p-6">
                      <img src={p.image} className="w-12 h-10 object-cover rounded-xl border border-slate-100" alt={p.title} />
                    </td>
                    <td className="p-6 text-slate-900">
                      <div>
                        <p className="text-xs font-black">{p.title}</p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{p.specs.slice(0, 40)}...</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-[9px] uppercase tracking-wider text-slate-600">
                        {p.category}
                      </span>
                    </td>
                    <td className="p-6 text-slate-500 font-semibold">{p.client}</td>
                    <td className="p-6 text-slate-400 font-semibold">{p.location} ({p.year})</td>
                    <td className="p-6 text-right">
                       <div className="flex justify-end gap-1">
                          <button onClick={() => onEdit(p)} className="p-2.5 text-slate-400 hover:text-brand-accent hover:bg-slate-100 rounded-xl transition-all"><Edit3 size={16}/></button>
                          <button onClick={async () => {
                            if(confirm("Bạn có chắc muốn xóa dự án này?")) {
                              await deleteProject(p.id);
                              router.refresh();
                              alert("Đã xóa dự án!");
                            }
                          }} className="p-2.5 text-red-400 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={16}/></button>
                       </div>
                    </td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// NEWS / ARTICLES VIEW
function NewsView({ articles, onAdd, onEdit }: { articles: any[], onAdd: () => void, onEdit: (a: any) => void }) {
  const router = useRouter();
  return (
    <div className="space-y-10">
      <header className="flex justify-between items-center mb-4">
         <div>
           <h1 className="text-3xl font-black text-brand-primary tracking-tight uppercase">Tạp chí nghệ thuật</h1>
           <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Quản lý bài viết xu hướng, kỹ thuật và thiết kế</p>
         </div>
         <button onClick={onAdd} className="btn-brand flex items-center gap-2 !py-4 shadow-xl"><Plus size={16} /> Viết bài viết mới</button>
      </header>
      
      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-x-auto">
         <table className="w-full text-left text-brand-primary min-w-[800px] lg:min-w-0">
            <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
               <tr>
                 <th className="p-6">Ảnh</th>
                 <th className="p-6">Bài viết</th>
                 <th className="p-6">Chuyên mục</th>
                 <th className="p-6">Thời gian đọc</th>
                 <th className="p-6 text-right">Hành động</th>
               </tr>
            </thead>
            <tbody className="text-xs font-bold">
               {articles.map((a, i) => (
                 <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="p-6">
                      {a.image ? (
                        <img src={a.image} className="w-12 h-10 object-cover rounded-xl border border-slate-100" alt={a.title} />
                      ) : (
                        <div className="w-12 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-300"><ImageIcon size={16} /></div>
                      )}
                    </td>
                    <td className="p-6 text-slate-900">
                      <div>
                        <p className="text-xs font-black">{a.title}</p>
                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">{a.subtitle?.slice(0, 50)}...</p>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-full text-[9px] uppercase tracking-wider text-brand-accent-dark">
                        {a.category}
                      </span>
                    </td>
                    <td className="p-6 text-slate-400 font-semibold">{a.readTime}</td>
                    <td className="p-6 text-right">
                       <div className="flex justify-end gap-1">
                          <button onClick={() => onEdit(a)} className="p-2.5 text-slate-400 hover:text-brand-accent hover:bg-slate-100 rounded-xl transition-all"><Edit3 size={16}/></button>
                          <button onClick={async () => {
                            if(confirm("Bạn có chắc muốn xóa bài viết này?")) {
                              await deleteArticle(a.id);
                              router.refresh();
                              alert("Đã xóa bài viết!");
                            }
                          }} className="p-2.5 text-red-400 hover:bg-red-50 rounded-xl transition-all"><Trash2 size={16}/></button>
                       </div>
                    </td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
}

// ----------------------------------------------------------------------
// LEADS VIEW
function LeadsView({ leads }: { leads: any[] }) {
  return (
    <div className="space-y-10">
      <header className="mb-4">
        <h1 className="text-3xl font-black text-brand-primary tracking-tight uppercase">Thông tin khách hàng</h1>
        <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Danh sách đăng ký tư vấn khảo sát và nhận báo giá 1:1</p>
      </header>
      <LeadsTable leads={leads} />
    </div>
  );
}

// ----------------------------------------------------------------------
// LEADS TABLE COMPONENT
function LeadsTable({ leads }: { leads: any[] }) {
  return (
    <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
       <table className="w-full text-left text-brand-primary">
          <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
             <tr>
               <th className="p-6">Khách hàng</th>
               <th className="p-6">Số điện thoại</th>
               <th className="p-6">Loại dự án / Yêu cầu</th>
               <th className="p-6">Đăng ký ngày</th>
             </tr>
          </thead>
          <tbody className="text-xs font-bold">
             {leads.map((l, i) => (
               <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="p-6 text-slate-900">{l.name}</td>
                  <td className="p-6 text-slate-500 font-serif">{l.phone}</td>
                  <td className="p-6">
                    <span className="px-3 py-1 bg-brand-accent/10 border border-brand-accent/20 rounded-full text-[9px] font-black uppercase tracking-widest text-brand-accent-dark">
                      {l.projectType}
                    </span>
                  </td>
                  <td className="p-6 text-slate-400 font-semibold">{new Date(l.createdAt).toLocaleDateString("vi-VN")}</td>
               </tr>
             ))}
          </tbody>
       </table>
    </div>
  );
}

// ----------------------------------------------------------------------
// HOMEPAGE LAYOUT CONFIG VIEW
function LayoutView({ 
  layoutOrder, 
  setLayoutOrder,
  allHomeSections,
  saveHomeLayout,
  initialPageContent
}: { 
  layoutOrder: string[], 
  setLayoutOrder: React.Dispatch<React.SetStateAction<string[]>>,
  allHomeSections: { id: string; label: string; desc: string }[],
  saveHomeLayout: (layout: string[]) => Promise<void>,
  initialPageContent: Record<string, string>
}) {
  const router = useRouter();
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [beforeImage, setBeforeImage] = useState(initialPageContent["home.beforeafter.before_img"] || "");
  const [afterImage, setAfterImage] = useState(initialPageContent["home.beforeafter.after_img"] || "");
  const [uploadingBefore, setUploadingBefore] = useState(false);
  const [uploadingAfter, setUploadingAfter] = useState(false);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;
    const newOrder = [...layoutOrder];
    const draggedItem = newOrder[draggedIndex];
    newOrder.splice(draggedIndex, 1);
    newOrder.splice(index, 0, draggedItem);
    setDraggedIndex(index);
    setLayoutOrder(newOrder);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newOrder = [...layoutOrder];
    const temp = newOrder[index];
    newOrder[index] = newOrder[index - 1];
    newOrder[index - 1] = temp;
    setLayoutOrder(newOrder);
  };

  const moveDown = (index: number) => {
    if (index === layoutOrder.length - 1) return;
    const newOrder = [...layoutOrder];
    const temp = newOrder[index];
    newOrder[index] = newOrder[index + 1];
    newOrder[index + 1] = temp;
    setLayoutOrder(newOrder);
  };

  const handleSave = async () => {
    setSaving(true);
    setSuccess(false);
    try {
      await saveHomeLayout(layoutOrder);
      router.refresh();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (key: string, file: File, setUploading: (u: boolean) => void, setImage: (img: string) => void) => {
    setUploading(true);
    const formData = new FormData();
    formData.append("image", file);
    try {
      const { savePageImage } = await import('@/app/actions/content');
      const uploadedPath = await savePageImage(key, formData);
      if (uploadedPath) {
        setImage(uploadedPath);
        alert("Đã tải ảnh lên thành công!");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi khi tải ảnh: " + error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-12 max-w-4xl animate-fade-in">
      <section className="space-y-6">
        <header className="mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="text-3xl font-black text-brand-primary tracking-tight uppercase">Sắp xếp bố cục Trang chủ</h1>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Kéo thả hoặc sử dụng nút bấm để sắp xếp thứ tự hiển thị của các khối trên Trang chủ</p>
          </div>
          
          <button
            onClick={handleSave}
            disabled={saving}
            className="btn-brand shadow-lg active:scale-95 disabled:opacity-50 flex items-center gap-2 whitespace-nowrap self-end"
          >
            {saving ? "Đang lưu..." : success ? "✓ Đã lưu thành công" : "Lưu cấu trúc"}
          </button>
        </header>

        <div className="space-y-4">
          {layoutOrder.map((sectionId, index) => {
            const section = allHomeSections.find(s => s.id === sectionId);
            if (!section) return null;

            return (
              <div
                key={sectionId}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
                className={`bg-white p-6 rounded-[1.5rem] border border-slate-100 shadow-sm flex items-center justify-between transition-all duration-300 ${
                  draggedIndex === index ? "opacity-50 scale-95 border-brand-accent shadow-md" : "hover:border-slate-200 hover:shadow-md cursor-grab active:cursor-grabbing"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Drag handle icon */}
                  <div className="text-slate-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="12" r="1"/><circle cx="9" cy="5" r="1"/><circle cx="9" cy="19" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="5" r="1"/><circle cx="15" cy="19" r="1"/></svg>
                  </div>
                  
                  {/* Number index badge */}
                  <span className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center font-serif font-black text-brand-primary text-xs">
                    0{index + 1}
                  </span>

                  <div>
                    <h4 className="text-sm font-black text-slate-800 uppercase tracking-wide">{section.label}</h4>
                    <p className="text-slate-400 text-[10px] font-semibold mt-1">{section.desc}</p>
                  </div>
                </div>

                {/* Up/Down Arrow buttons */}
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveUp(index)}
                    disabled={index === 0}
                    className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-slate-400 hover:bg-slate-100 hover:text-brand-primary transition-all disabled:opacity-30 disabled:hover:bg-slate-50 disabled:hover:text-slate-400"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => moveDown(index)}
                    disabled={index === layoutOrder.length - 1}
                    className="p-2 rounded-lg bg-slate-50 border border-slate-100 text-slate-400 hover:bg-slate-100 hover:text-brand-primary transition-all disabled:opacity-30 disabled:hover:bg-slate-50 disabled:hover:text-slate-400"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BEFORE/AFTER IMAGE UPLOADER */}
      <section className="space-y-6">
        <div>
          <h3 className="text-3xl font-black text-brand-primary tracking-tight uppercase">Ảnh so sánh Trước & Sau trên Trang chủ</h3>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Thay đổi hai ảnh trước và sau thi công trong thanh trượt so sánh trên Trang chủ</p>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Before Image */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">1. Ảnh trước thi công (Before)</label>
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-4 space-y-4">
                {beforeImage ? (
                  <img src={beforeImage} className="w-full aspect-[16/9] object-cover rounded-xl border border-slate-100" alt="Before Preview" />
                ) : (
                  <div className="w-full aspect-[16/9] bg-slate-50 flex items-center justify-center text-slate-400 text-xs italic rounded-xl">Chưa có ảnh</div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  disabled={uploadingBefore}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload("home.beforeafter.before_img", file, setUploadingBefore, setBeforeImage);
                  }}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[9px] file:font-black file:uppercase file:bg-slate-200 file:text-slate-700"
                />
                {uploadingBefore && <p className="text-[10px] text-brand-accent-dark font-bold animate-pulse">Đang tải ảnh lên...</p>}
              </div>
            </div>

            {/* After Image */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">2. Ảnh sau thi công (After)</label>
              <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 rounded-2xl p-4 space-y-4">
                {afterImage ? (
                  <img src={afterImage} className="w-full aspect-[16/9] object-cover rounded-xl border border-slate-100" alt="After Preview" />
                ) : (
                  <div className="w-full aspect-[16/9] bg-slate-50 flex items-center justify-center text-slate-400 text-xs italic rounded-xl">Chưa có ảnh</div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  disabled={uploadingAfter}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload("home.beforeafter.after_img", file, setUploadingAfter, setAfterImage);
                  }}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-1.5 file:px-3 file:rounded-full file:border-0 file:text-[9px] file:font-black file:uppercase file:bg-brand-accent file:text-brand-primary"
                />
                {uploadingAfter && <p className="text-[10px] text-brand-accent-dark font-bold animate-pulse">Đang tải ảnh lên...</p>}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


// ----------------------------------------------------------------------
// ATTRIBUTE PRESETS & CATEGORIES VIEW
function AttributePresetsView({ 
  initialPresets, 
  saveAttributePresets,
  onPresetsSave,
  initialCategories,
  saveCategories,
  onCategoriesSave,
  initialCategoryStories
}: { 
  initialPresets: any[], 
  saveAttributePresets: (presets: any[]) => Promise<void>,
  onPresetsSave: (presets: any[]) => void,
  initialCategories: string[],
  saveCategories: (categories: string[]) => Promise<void>,
  onCategoriesSave: (categories: string[]) => void,
  initialCategoryStories: Record<string, any>
}) {
  const router = useRouter();
  const [presets, setPresets] = useState<any[]>(initialPresets);
  const [cats, setCats] = useState<string[]>(initialCategories);
  const [newCatInput, setNewCatInput] = useState("");
  const [categoryStories, setCategoryStories] = useState<Record<string, any>>(initialCategoryStories);

  const handleSavePresets = async () => {
    try {
      await saveAttributePresets(presets);
      onPresetsSave(presets);
      alert("Đã lưu danh sách mẫu thuộc tính thành công!");
    } catch (error) {
      console.error(error);
      alert("Lỗi khi lưu mẫu thuộc tính!");
    }
  };

  const handleSaveCategories = async () => {
    try {
      await saveCategories(cats);
      onCategoriesSave(cats);
      alert("Đã lưu danh sách danh mục sản phẩm thành công!");
    } catch (error) {
      console.error(error);
      alert("Lỗi khi lưu danh mục!");
    }
  };

  const handleAddCategory = () => {
    const trimmed = newCatInput.trim();
    if (!trimmed) return;
    if (cats.includes(trimmed)) {
      alert("Danh mục này đã tồn tại!");
      return;
    }
    setCats([...cats, trimmed]);
    setNewCatInput("");
  };

  const handleRemoveCategory = (catToRemove: string) => {
    if (confirm(`Bạn có chắc muốn xóa danh mục "${catToRemove}"? (Lưu ý: Các sản phẩm đã lưu danh mục này vẫn sẽ giữ tên danh mục cũ nhưng bộ lọc hiển thị sẽ bị xóa khỏi trang bán hàng).`)) {
      setCats(cats.filter(c => c !== catToRemove));
    }
  };

  return (
    <div className="space-y-12 text-brand-primary">
      
      {/* 1. PRODUCT CATEGORY MANAGER */}
      <section className="space-y-6">
        <header className="flex justify-between items-center mb-2">
          <div>
            <h1 className="text-3xl font-black tracking-tight uppercase">Quản lý danh mục sản phẩm</h1>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
              Thêm mới hoặc sửa đổi các danh mục phân loại sản phẩm trên website
            </p>
          </div>
        </header>

        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Thêm danh mục mới</label>
            <div className="flex gap-4">
              <input
                type="text"
                value={newCatInput}
                onChange={(e) => setNewCatInput(e.target.value)}
                placeholder="Ví dụ: Cabin tắm kính, Gương đèn led..."
                className="flex-1 p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-brand-accent text-xs font-bold text-[#0f172a]"
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddCategory(); }}
              />
              <button
                type="button"
                onClick={handleAddCategory}
                className="px-6 bg-brand-primary hover:bg-brand-accent text-white hover:text-brand-primary transition-all rounded-2xl text-xs font-black uppercase tracking-widest"
              >
                Thêm danh mục
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 space-y-4">
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Danh mục hiện tại (Click nút x để xóa)</label>
            {cats.length === 0 ? (
              <p className="text-slate-400 text-xs font-medium italic">Chưa có danh mục nào. Hãy thêm danh mục ở trên.</p>
            ) : (
              <div className="flex flex-wrap gap-3">
                {cats.map((cat, idx) => (
                  <div key={idx} className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-bold">
                    <span className="text-[#0f172a]">{cat}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCategory(cat)}
                      className="text-slate-300 hover:text-red-500 transition-colors font-black"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 flex justify-end">
            <button 
              onClick={handleSaveCategories} 
              className="px-8 py-4 bg-brand-primary hover:bg-brand-accent text-white hover:text-brand-primary transition-all duration-300 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg flex items-center gap-2"
            >
              Lưu thay đổi danh mục
            </button>
          </div>
        </div>
      </section>

      {/* 1.5. CATEGORY DESIGN STORIES MANAGER */}
      <section className="space-y-6">
        <div>
          <h2 className="text-3xl font-black tracking-tight uppercase">Đặc tính độc bản của từng danh mục</h2>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
            Cấu hình phần giới thiệu thiết kế và 3 đặc tính kỹ thuật/độc bản hiển thị ở chân trang chi tiết sản phẩm cho từng danh mục
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-8">
          {cats.length === 0 ? (
            <p className="text-slate-400 text-xs font-medium italic text-center py-6">Hãy tạo danh mục sản phẩm trước để cấu hình đặc tính.</p>
          ) : (
            <div className="space-y-8">
              {cats.map((catName) => {
                const story = categoryStories[catName] || {
                  tag: "NEW CATEGORY",
                  title: `Kỹ nghệ sản xuất ${catName}`,
                  story: `Mô tả về quy trình sản xuất và thiết kế của dòng sản phẩm ${catName}...`,
                  highlights: [
                    { title: "Đặc tính 1", desc: "Mô tả chi tiết đặc tính 1" },
                    { title: "Đặc tính 2", desc: "Mô tả chi tiết đặc tính 2" },
                    { title: "Đặc tính 3", desc: "Mô tả chi tiết đặc tính 3" }
                  ]
                };

                const updateStoryField = (field: string, value: string) => {
                  setCategoryStories(prev => ({
                    ...prev,
                    [catName]: {
                      ...story,
                      [field]: value
                    }
                  }));
                };

                const updateHighlightField = (hlIndex: number, field: string, value: string) => {
                  const newHighlights = [...story.highlights];
                  newHighlights[hlIndex] = {
                    ...newHighlights[hlIndex],
                    [field]: value
                  };
                  setCategoryStories(prev => ({
                    ...prev,
                    [catName]: {
                      ...story,
                      highlights: newHighlights
                    }
                  }));
                };

                return (
                  <div key={catName} className="bg-white border border-slate-100 rounded-2xl p-6 space-y-6 shadow-sm">
                    <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                      <h3 className="text-sm font-black text-brand-primary uppercase tracking-wide">
                        Danh mục: <span className="text-brand-accent-dark">{catName}</span>
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tag đại diện (Ví dụ: GLASS ENGINEERING)</label>
                          <input
                            type="text"
                            value={story.tag}
                            onChange={(e) => updateStoryField("tag", e.target.value)}
                            className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-brand-accent text-xs font-bold text-[#0f172a] bg-white"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tiêu đề phần giới thiệu</label>
                          <input
                            type="text"
                            value={story.title}
                            onChange={(e) => updateStoryField("title", e.target.value)}
                            className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-brand-accent text-xs font-bold text-[#0f172a] bg-white"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Câu chuyện thiết kế & Kỹ nghệ sản xuất</label>
                          <textarea
                            rows={4}
                            value={story.story}
                            onChange={(e) => updateStoryField("story", e.target.value)}
                            className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-brand-accent text-xs font-medium resize-none leading-relaxed text-[#0f172a] bg-white"
                            required
                          />
                        </div>
                      </div>

                      <div className="space-y-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-2">3 Đặc tính nổi bật (Highlights)</h4>
                        {[0, 1, 2].map((idx) => (
                          <div key={idx} className="space-y-2 border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                            <span className="text-[9px] font-black text-brand-accent-dark">Đặc tính 0{idx + 1}</span>
                            <div className="grid grid-cols-1 gap-2">
                              <input
                                type="text"
                                value={story.highlights[idx]?.title || ""}
                                onChange={(e) => updateHighlightField(idx, "title", e.target.value)}
                                placeholder="Tiêu đề đặc tính..."
                                className="w-full p-2.5 bg-white border border-slate-100 rounded-lg outline-none focus:border-brand-accent text-[11px] font-bold text-[#0f172a]"
                                required
                              />
                              <input
                                type="text"
                                value={story.highlights[idx]?.desc || ""}
                                onChange={(e) => updateHighlightField(idx, "desc", e.target.value)}
                                placeholder="Mô tả ngắn..."
                                className="w-full p-2.5 bg-white border border-slate-100 rounded-lg outline-none focus:border-brand-accent text-[10px] font-medium text-[#0f172a]"
                                required
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="pt-4 flex justify-end">
            <button 
              onClick={async () => {
                try {
                  const { saveCategoryStories } = await import('@/app/actions/admin');
                  await saveCategoryStories(categoryStories);
                  router.refresh();
                  alert("Đã lưu cấu hình đặc tính danh mục thành công!");
                } catch (error) {
                  console.error(error);
                  alert("Lỗi khi lưu cấu hình đặc tính!");
                }
              }} 
              className="px-8 py-4 bg-brand-primary hover:bg-brand-accent text-white hover:text-brand-primary transition-all duration-300 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg flex items-center gap-2"
            >
              Lưu cấu hình đặc tính danh mục
            </button>
          </div>
        </div>
      </section>

      {/* 2. ATTRIBUTE PRESETS MANAGER */}
      <section className="space-y-6">
        <header className="flex justify-between items-center mb-2">
          <div>
            <h2 className="text-3xl font-black tracking-tight uppercase">Quản lý mẫu thuộc tính</h2>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">
              Thiết lập các nhóm thuộc tính mẫu chọn nhanh khi thêm hoặc sửa sản phẩm
            </p>
          </div>
          <button 
            onClick={() => setPresets([...presets, { name: "", type: "text", optionsRaw: "" }])} 
            className="btn-brand flex items-center gap-2 !py-4 shadow-xl text-xs uppercase tracking-widest font-black"
          >
            <Plus size={16} /> Thêm mẫu mới
          </button>
        </header>

        <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-6">
          {presets.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm font-medium italic">
              Chưa có mẫu thuộc tính nào. Hãy nhấn "Thêm mẫu mới" để tạo.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {presets.map((preset, idx) => (
                <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-6 relative space-y-4 shadow-sm">
                  <button
                    onClick={() => setPresets(presets.filter((_, i) => i !== idx))}
                    className="absolute top-4 right-4 text-slate-300 hover:text-red-500 transition-colors"
                    title="Xóa mẫu này"
                  >
                    <Trash2 size={18} />
                  </button>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tên mẫu thuộc tính *</label>
                      <input
                        type="text"
                        value={preset.name}
                        onChange={(e) => {
                          const newPresets = [...presets];
                          newPresets[idx].name = e.target.value;
                          setPresets(newPresets);
                        }}
                        placeholder="Ví dụ: Độ dày mặt kính, Vật liệu khung..."
                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-brand-accent text-xs font-bold text-[#0f172a]"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Kiểu hiển thị *</label>
                      <select
                        value={preset.type}
                        onChange={(e) => {
                          const newPresets = [...presets];
                          newPresets[idx].type = e.target.value;
                          setPresets(newPresets);
                        }}
                        className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none text-xs font-bold text-[#0f172a]"
                      >
                        <option value="text">Nút bấm (Chữ)</option>
                        <option value="color">Bảng màu (Chọn màu)</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">
                      {preset.type === "color" 
                        ? "Danh sách tùy chọn màu sắc (Định dạng Tên:MãMàuHex, cách nhau bởi dấu phẩy) *" 
                        : "Danh sách tùy chọn giá trị (Cách nhau bởi dấu phẩy) *"
                      }
                    </label>
                    <textarea
                      rows={2}
                      value={preset.optionsRaw}
                      onChange={(e) => {
                        const newPresets = [...presets];
                        newPresets[idx].optionsRaw = e.target.value;
                        setPresets(newPresets);
                      }}
                      placeholder={preset.type === "color"
                        ? "Ví dụ: Siêu trong:#ffffff, Màu trà:#8B5A2B, Xám khói:#555555"
                        : "Ví dụ: 8mm, 10mm, 12mm, 15mm"
                      }
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-brand-accent resize-none text-xs font-bold leading-normal text-[#0f172a]"
                      required
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 flex justify-end">
            <button 
              onClick={handleSavePresets} 
              className="px-8 py-4 bg-brand-primary hover:bg-brand-accent text-white hover:text-brand-primary transition-all duration-300 rounded-2xl text-xs font-black uppercase tracking-widest shadow-lg flex items-center gap-2"
            >
              Lưu thay đổi mẫu thuộc tính
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
