"use client";
import { useState } from 'react';
import { 
  ShieldCheck, 
  User, 
  Phone, 
  MessageSquare, 
  Check, 
  Layers, 
  Award, 
  Calendar,
  Sparkles
} from 'lucide-react';
import Editable from './Editable';
import { addLead } from '@/app/actions/admin';

export default function PriceWizard() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', service: 'Thiết kế & Thi công trọn gói nội thất', message: '' });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    const data = new FormData();
    data.append("name", formData.name);
    data.append("phone", formData.phone);
    data.append("projectType", `${formData.service}${formData.message ? ` - ${formData.message}` : ''}`);
    
    try {
      await addLead(data);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Failed to submit lead:", err);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', phone: '', service: 'Thiết kế & Thi công trọn gói nội thất', message: '' });
    setIsSubmitted(false);
  };

  return (
    <section className="py-16 md:py-24 bg-white border-t border-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Premium Brand Sidebar (40% width) */}
          <div className="lg:col-span-4 bg-brand-primary text-white p-8 md:p-10 rounded-[2.5rem] flex flex-col justify-between shadow-xl relative overflow-hidden border border-white/5 min-h-[400px] lg:min-h-0">
            {/* Background decorative glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-accent/5 rounded-full blur-2xl -ml-16 -mb-16 pointer-events-none"></div>
            
            <div className="space-y-8 relative z-10">
              <div>
                <span className="text-brand-accent font-black uppercase tracking-[0.3em] text-[9px] mb-2 block">
                  <Editable id="home.pricewizard.badge">Tư vấn &amp; Khảo sát</Editable>
                </span>
                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                  <Editable id="home.pricewizard.sidebar_title">Đăng ký tư vấn 1:1</Editable>
                </h3>
              </div>

              <p className="text-white/60 text-xs leading-relaxed font-medium">
                <Editable id="home.pricewizard.sidebar_desc" multiline>
                  Hãy để lại thông tin liên hệ của bạn. Các kiến trúc sư trưởng và chuyên gia chế tác của LUXGLASS HOME sẽ liên hệ trực tiếp để tư vấn và đặt lịch khảo sát hiện trạng, đo đạc laser 3D hoàn toàn miễn phí tại công trình.
                </Editable>
              </p>

              <div className="h-px bg-white/10 my-6"></div>

              {/* Core Commitments */}
              <div className="space-y-4">
                <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-white/40">Cam kết dịch vụ</h4>
                
                <div className="space-y-4">
                  {[
                    { title: "100% Gương Bỉ AGC nhập khẩu", desc: "Tráng bạc 8 lớp nguyên chất chống ẩm mốc trọn đời." },
                    { title: "Bảo hành kết cấu 10 Năm", desc: "Sự đồng hành lâu dài cùng công trình của bạn." },
                    { title: "Đo đạc Laser 3D Miễn Phí", desc: "Khảo sát và lên phương án chi tiết tại công trình." }
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <div className="w-5 h-5 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent flex-shrink-0 mt-0.5">
                        <Check size={10} strokeWidth={3} />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[10px] font-black uppercase tracking-tight text-white">
                          <Editable id={`home.pricewizard.commitment_${idx}.title`}>{item.title}</Editable>
                        </p>
                        <p className="text-white/40 text-[9px] font-medium leading-relaxed">
                          <Editable id={`home.pricewizard.commitment_${idx}.desc`}>{item.desc}</Editable>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Footer */}
            <div className="pt-8 mt-8 border-t border-white/5 text-[9px] font-black uppercase tracking-widest text-white/30 relative z-10">
              © LUXGLASS CONSULTATION
            </div>
          </div>

          {/* Right Column: Direct Contact Form (60% width) */}
          <div className="lg:col-span-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 md:p-12 shadow-sm flex flex-col justify-between min-h-[420px] lg:min-h-0">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-8 flex-1 flex flex-col justify-between h-full">
                <div className="space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-2xl md:text-3xl font-black text-brand-primary uppercase tracking-tight">
                      <Editable id="home.pricewizard.form_title">Để lại lời nhắn</Editable>
                    </h3>
                    <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">
                      <Editable id="home.pricewizard.form_subtitle">Kiến trúc sư trưởng sẽ liên hệ lại trong vòng 15 phút</Editable>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Họ và tên của bạn *</label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                        <input 
                          type="text" 
                          name="name"
                          required 
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Nguyễn Văn A" 
                          className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200/80 focus:border-brand-accent outline-none rounded-xl text-xs font-bold text-slate-800 transition-all" 
                        />
                      </div>
                    </div>

                    {/* Phone Input */}
                    <div className="space-y-2">
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Số điện thoại (Zalo) *</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                        <input 
                          type="tel" 
                          name="phone"
                          required 
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="09xx xxx xxx" 
                          className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200/80 focus:border-brand-accent outline-none rounded-xl text-xs font-bold text-slate-800 transition-all" 
                        />
                      </div>
                    </div>
                  </div>

                  {/* Service Dropdown */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Hạng mục quan tâm</label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
                      <select 
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full pl-12 pr-10 py-4 bg-white border-2 border-slate-200/80 focus:border-brand-accent outline-none rounded-xl text-xs font-bold text-slate-600 appearance-none cursor-pointer"
                      >
                        <option>Thiết kế &amp; Thi công trọn gói nội thất</option>
                        <option>Chế tác vách ngăn kính điện thông minh</option>
                        <option>Lắp đặt gương Bỉ ghép nghệ thuật</option>
                        <option>Cửa đi Slim Profile &amp; Kính hộp cách âm</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                      </div>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label className="text-[9px] font-black uppercase tracking-widest text-slate-400">Yêu cầu chi tiết (Tùy chọn)</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Mô tả sơ qua về diện tích công trình, phong cách mong muốn hoặc yêu cầu cụ thể..." 
                      className="w-full bg-white border-2 border-slate-200/80 rounded-xl px-5 py-4 text-xs font-bold text-slate-800 placeholder-slate-300 focus:outline-none focus:border-brand-accent transition-all resize-none"
                    ></textarea>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn-brand w-full py-5 text-xs font-black uppercase tracking-widest mt-6"
                >
                  Gửi yêu cầu tư vấn khảo sát
                </button>
              </form>
            ) : (
              // Beautiful success state
              <div className="text-center py-10 flex-grow flex flex-col justify-between h-full">
                <div className="space-y-6">
                  <div className="w-20 h-20 bg-brand-accent/15 border-2 border-brand-accent/30 rounded-full flex items-center justify-center mx-auto text-brand-accent shadow-lg animate-bounce">
                    <Check size={40} strokeWidth={3.5} />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-black uppercase tracking-tight text-brand-primary">
                      <Editable id="home.pricewizard.success_title">Gửi thành công!</Editable>
                    </h3>
                    <p className="text-slate-500 text-xs max-w-sm mx-auto leading-relaxed font-semibold">
                      Cảm ơn anh/chị <span className="text-brand-accent-dark font-black">{formData.name}</span>. Yêu cầu đăng ký tư vấn hạng mục <span className="text-brand-primary font-black">{formData.service}</span> đã được hệ thống tiếp nhận. LUXGLASS HOME sẽ liên hệ tới số điện thoại <span className="text-brand-primary font-black">{formData.phone}</span> qua Zalo/Cuộc gọi trong vòng 15 phút.
                    </p>
                  </div>
                </div>

                <div className="pt-8">
                  <button 
                    onClick={resetForm}
                    className="btn-brand max-w-xs w-full py-4.5 text-[9px] font-black uppercase tracking-widest mx-auto block"
                  >
                    Gửi yêu cầu tư vấn khác
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
