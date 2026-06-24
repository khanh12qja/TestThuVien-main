"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import { Lock, User, ArrowRight } from 'lucide-react';
import { login } from '@/app/actions/auth';

export default function LoginPage() {
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (formData: FormData) => {
    const result = await login(formData);
    if (result.success) {
      router.push('/admin');
      router.refresh();
    } else {
      setError(result.message || 'Lỗi đăng nhập');
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <Logo className="h-12 mx-auto mb-6" />
          <h1 className="text-xl font-bold text-brand-primary uppercase tracking-tighter">Hệ thống quản trị nội bộ</h1>
        </div>
        
        <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 text-brand-primary">
          <form action={handleLogin} className="space-y-6">
            {error && <p className="text-red-500 text-[10px] font-black uppercase text-center">{error}</p>}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Tài khoản</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  name="username"
                  type="text" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-brand-accent transition-all"
                  placeholder="admin"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Mật khẩu</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                <input 
                  name="password"
                  type="password" 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:border-brand-accent transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-brand w-full py-5 flex items-center justify-center gap-2 group">
              Đăng nhập hệ thống
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
          
          <div className="mt-8 pt-8 border-t border-slate-50 text-center">
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              © 2024 LUXGLASS HOME • SECURE ACCESS
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
