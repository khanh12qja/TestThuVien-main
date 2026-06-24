"use client";
import { useState } from 'react';
import { MapPin, Phone, Mail, FileText, Clock, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import Editable from '@/components/Editable';
import { addLead } from '@/app/actions/admin';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    
    const data = new FormData();
    data.append("name", formData.name);
    data.append("phone", formData.phone);
    data.append("projectType", `Liên hệ tư vấn${formData.message ? ` - ${formData.message}` : ''}`);
    
    try {
      await addLead(data);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Failed to submit lead:", err);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', phone: '', message: '' });
    setIsSubmitted(false);
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen pt-24 overflow-hidden relative">
      
      {/* Decorative Light Radial Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/[0.04] rounded-full blur-[120px] -mr-32 -mt-32 z-0"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-accent/[0.02] rounded-full blur-[100px] -ml-48 z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 md:py-24">
        
        {/* Simple Page Header */}
        <header className="max-w-3xl mb-16 md:mb-20 space-y-4">
          <span className="text-brand-accent font-black uppercase tracking-[0.4em] text-[10px] block">
            CONNECT WITH LUXGLASS HOME
          </span>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-slate-900">
            <Editable id="contact.header.title_part1">Liên hệ </Editable> <br />
            <span className="text-brand-accent italic font-light font-serif lowercase tracking-normal">
              <Editable id="contact.header.title_part2">hợp tác & tư vấn</Editable>
            </span>
            <span className="sr-only"> với LUXGLASS HOME</span>
          </h1>
          <p className="text-slate-500 text-xs md:text-sm font-semibold max-w-lg leading-relaxed">
            <Editable id="contact.header.desc" multiline>Chúng tôi luôn ở đây để lắng nghe và chuyển hóa những giấc mơ về không gian sống đẳng cấp thành kiệt tác thực tế.</Editable>
          </p>
        </header>

        {/* 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Left Column: Full Corporate Profile (Builds extreme Trust) */}
          <div className="lg:col-span-7 space-y-10">
            
            <div className="space-y-4">
              <span className="text-[9px] font-black tracking-[0.3em] text-slate-400 uppercase block">Profile Doanh Nghiệp</span>
              <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-slate-900">
                <Editable id="contact.profile.company_name" multiline>CÔNG TY CỔ PHẦN NỘI THẤT VÀ KÍNH NGHỆ THUẬT LUXGLASS HOME</Editable>
              </h2>
              
              {/* Legal Tax info */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-[9px] font-black uppercase tracking-wider text-slate-600">
                <FileText size={12} className="text-brand-accent" />
                <Editable id="contact.profile.tax_info">MST: 0109988776 • Cấp bởi Sở KH&ĐT TP. Hà Nội</Editable>
              </div>
            </div>

            <div className="w-16 h-[2px] bg-brand-accent shadow-[0_0_10px_rgba(0,194,224,0.3)]"></div>

            {/* Offices & Factory Locations */}
            <div className="space-y-6">
              
              {/* HQ Hanoi */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-brand-accent flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-[9px] font-black text-brand-accent uppercase tracking-widest">
                    <Editable id="contact.profile.hq_title">Trụ sở chính & Showroom Hà Nội</Editable>
                  </h4>
                  <p className="text-xs text-slate-600 font-bold leading-relaxed">
                    <Editable id="contact.profile.hq_address" multiline>Tầng 1, Tòa nhà Sunshine Center, 16 Phạm Hùng, Mỹ Đình, Q. Nam Từ Liêm, Hà Nội.</Editable>
                  </p>
                </div>
              </div>

              {/* Showroom HCMC */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-brand-accent flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-[9px] font-black text-brand-accent uppercase tracking-widest">
                    <Editable id="contact.profile.branch_title">Chi nhánh & Showroom TP. HCM</Editable>
                  </h4>
                  <p className="text-xs text-slate-600 font-bold leading-relaxed">
                    <Editable id="contact.profile.branch_address" multiline>Số 45, Đường Song Hành, Phường Thảo Điền, Quận 2, TP. Thủ Đức, TP. Hồ Chí Minh.</Editable>
                  </p>
                </div>
              </div>

              {/* Factory */}
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-brand-accent flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-[9px] font-black text-brand-accent uppercase tracking-widest">
                    <Editable id="contact.profile.factory_title">Nhà máy chế tác CNC & Kính</Editable>
                  </h4>
                  <p className="text-xs text-slate-600 font-bold leading-relaxed">
                    <Editable id="contact.profile.factory_address" multiline>Khu công nghiệp hỗ trợ Nam Hà Nội, Huyện Phú Xuyên, TP. Hà Nội.</Editable>
                  </p>
                </div>
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-100">
              
              {/* Direct Hotline */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-brand-accent flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Hotline hỗ trợ 24/7</h4>
                  <a href="tel:0901234567" className="text-lg md:text-xl font-black text-brand-accent tracking-tight hover:underline">
                    <Editable id="contact.profile.hotline">090 123 4567</Editable>
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-brand-accent flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Email liên kết doanh nghiệp</h4>
                  <a href="mailto:contact@luxglasshome.vn" className="text-xs md:text-sm font-black text-slate-800 tracking-tight hover:text-brand-accent transition-colors">
                    <Editable id="contact.profile.email">contact@luxglasshome.vn</Editable>
                  </a>
                </div>
              </div>

            </div>

            {/* Operating Hours & Guarantee Badges */}
            <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-3 text-slate-500 text-[10px] font-bold">
                <Clock size={16} className="text-brand-accent" />
                <span>
                  <Editable id="contact.profile.hours">Giờ mở cửa: Thứ 2 - Thứ 7 (08:00 - 18:00) • Chủ nhật: Đóng cửa</Editable>
                </span>
              </div>
              <div className="flex items-center gap-2 text-brand-accent text-[9px] font-black uppercase tracking-wider">
                <ShieldCheck size={14} />
                <Editable id="contact.profile.support_badge">Hỗ trợ kỹ thuật khẩn cấp 24/7</Editable>
              </div>
            </div>

          </div>

          {/* Right Column: Simple Elegant Contact Form (Light Box) */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-[3rem] p-8 md:p-10 shadow-xl relative">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">
                    <Editable id="contact.form.title">Để lại lời nhắn</Editable>
                  </h3>
                  <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">
                    <Editable id="contact.form.subtitle">Kiến trúc sư trưởng sẽ liên hệ lại trong vòng 15 phút</Editable>
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 block">Họ và Tên *</label>
                    <input 
                      type="text" 
                      name="name" 
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Nguyễn Văn A" 
                      className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-xs font-bold text-slate-900 placeholder-slate-300 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all"
                    />
                  </div>

                  {/* Phone Input */}
                  <div className="space-y-2">
                    <label className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 block">Số Điện Thoại *</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="09xx xxx xxx" 
                      className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-xs font-bold text-slate-900 placeholder-slate-300 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all"
                    />
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-400 block">Nội Dung Yêu Cầu (Tùy Chọn)</label>
                    <textarea 
                      name="message" 
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Tôi muốn đăng ký khảo sát và báo giá gương ghép tường phòng khách..." 
                      className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-xs font-bold text-slate-900 placeholder-slate-300 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all resize-none"
                    ></textarea>
                  </div>
                </div>

                {/* Submit button */}
                <button 
                  type="submit"
                  className="w-full bg-brand-accent hover:bg-slate-900 text-brand-primary hover:text-white font-black uppercase tracking-widest text-[10px] py-5 rounded-2xl transition-all duration-300 shadow-[0_0_20px_rgba(0,194,224,0.15)] hover:shadow-slate-900/10 flex items-center justify-center gap-2 group"
                >
                  Gửi yêu cầu ngay
                  <Send size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </form>
            ) : (
              // Beautiful success state
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 bg-brand-accent/10 border border-brand-accent/20 rounded-full flex items-center justify-center mx-auto text-brand-accent animate-bounce">
                  <CheckCircle2 size={32} />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-black uppercase tracking-tight text-slate-900">Gửi thành công!</h3>
                  <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto font-medium">
                    Cảm ơn anh/chị <span className="text-brand-accent font-bold">{formData.name}</span>. Yêu cầu của bạn đã được chuyển trực tiếp tới KTS. Lê Hoàng Nam. Chúng tôi sẽ liên hệ trong 15 phút.
                  </p>
                </div>
                <button 
                  onClick={resetForm}
                  className="text-brand-accent hover:underline text-[9px] font-black uppercase tracking-widest pt-4 block mx-auto"
                >
                  Gửi yêu cầu khác
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
