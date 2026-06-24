import Link from 'next/link';
import Logo from './Logo';
import Editable from './Editable';

export default function Footer() {
  return (
    <footer className="py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <Logo className="h-10" />
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2 max-w-[200px]">
              <Editable id="footer.logo_desc">Kiến tạo sự hoàn mỹ trong từng không gian sống.</Editable>
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div>
              <h4 className="font-bold uppercase text-[10px] tracking-widest mb-6 text-brand-primary">Khám phá</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><Link href="/du-an" className="hover:text-brand-accent transition-colors">Dự án</Link></li>
                <li><Link href="/san-pham" className="hover:text-brand-accent transition-colors">Sản phẩm</Link></li>
                <li><Link href="/tin-tuc" className="hover:text-brand-accent transition-colors">Tin tức</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase text-[10px] tracking-widest mb-6 text-brand-primary">Công ty</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><Link href="/gioi-thieu" className="hover:text-brand-accent transition-colors">Về chúng tôi</Link></li>
                <li><Link href="/dich-vu" className="hover:text-brand-accent transition-colors">Dịch vụ</Link></li>
                <li><Link href="/lien-he" className="hover:text-brand-accent transition-colors">Liên hệ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase text-[10px] tracking-widest mb-6 text-brand-primary">Mạng xã hội</h4>
              <ul className="space-y-4 text-sm text-slate-500 font-bold uppercase tracking-widest text-[10px]">
                <li><a href="#" className="hover:text-brand-accent">Facebook</a></li>
                <li><a href="#" className="hover:text-brand-accent">Instagram</a></li>
                <li><a href="#" className="hover:text-brand-accent">Behance</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            <Editable id="footer.copyright">© 2024 LUXGLASS HOME. KIẾN TẠO SỰ HOÀN MỸ.</Editable>
          </p>
          <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            <Link href="/privacy">Bảo mật</Link>
            <Link href="/terms">Điều khoản</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
