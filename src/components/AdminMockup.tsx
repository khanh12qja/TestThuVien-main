"use client";
import { LayoutDashboard, Package, FileText, Users, ArrowUpRight, Plus } from 'lucide-react';

export default function AdminMockup() {
  return (
    <div className="flex min-h-screen bg-[#f8fafc] font-sans">
      {/* Sidebar - Huashu Style */}
      <aside className="w-64 bg-brand-primary text-white p-6 flex flex-col gap-8">
        <div className="flex items-center gap-2 px-2">
           <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center text-brand-primary font-black">L</div>
           <span className="font-bold tracking-tighter uppercase">LUXGLASS Admin</span>
        </div>
        
        <nav className="flex flex-col gap-2">
           <button className="flex items-center gap-3 bg-white/10 p-3 rounded-xl text-brand-accent text-sm font-bold">
              <LayoutDashboard size={18} /> Dashboard
           </button>
           <button className="flex items-center gap-3 hover:bg-white/5 p-3 rounded-xl text-white/60 text-sm font-bold transition-all">
              <Package size={18} /> Sản phẩm
           </button>
           <button className="flex items-center gap-3 hover:bg-white/5 p-3 rounded-xl text-white/60 text-sm font-bold transition-all">
              <FileText size={18} /> Tin tức & Dự án
           </button>
           <button className="flex items-center gap-3 hover:bg-white/5 p-3 rounded-xl text-white/60 text-sm font-bold transition-all">
              <Users size={18} /> Khách hàng (Leads)
           </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10">
        <header className="flex justify-between items-center mb-10">
           <h1 className="text-2xl font-bold text-brand-primary">Tổng quan hệ thống</h1>
           <button className="btn-brand flex items-center gap-2 !py-3">
              <Plus size={16} /> Đăng tin mới
           </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
           <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Yêu cầu báo giá mới</span>
                 <span className="bg-green-100 text-green-600 p-1 rounded-md"><ArrowUpRight size={12}/></span>
              </div>
              <div className="text-3xl font-bold text-brand-primary">24</div>
           </div>
           <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Tổng sản phẩm</span>
              </div>
              <div className="text-3xl font-bold text-brand-primary">128</div>
           </div>
           <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Lượt xem trang</span>
              </div>
              <div className="text-3xl font-bold text-brand-primary">1.2k</div>
           </div>
        </div>

        {/* Recent Leads Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h3 className="font-bold">Khách hàng mới nhất (Từ Price Wizard)</h3>
           </div>
           <table className="w-full text-left">
              <thead className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400">
                 <tr>
                    <th className="p-4">Họ tên</th>
                    <th className="p-4">Số điện thoại</th>
                    <th className="p-4">Dự án quan tâm</th>
                    <th className="p-4">Thời gian</th>
                 </tr>
              </thead>
              <tbody className="text-sm">
                 <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold">Nguyễn Văn A</td>
                    <td className="p-4 text-slate-500">090xxxxxxx</td>
                    <td className="p-4"><span className="bg-brand-accent/10 text-brand-accent px-2 py-1 rounded text-[10px] font-bold">Biệt thự</span></td>
                    <td className="p-4 text-slate-400">2 giờ trước</td>
                 </tr>
                 <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-bold">Trần Thị B</td>
                    <td className="p-4 text-slate-500">091xxxxxxx</td>
                    <td className="p-4"><span className="bg-brand-accent/10 text-brand-accent px-2 py-1 rounded text-[10px] font-bold">Chung cư</span></td>
                    <td className="p-4 text-slate-400">5 giờ trước</td>
                 </tr>
              </tbody>
           </table>
        </div>
      </main>
    </div>
  );
}
