"use client";
import { useState } from 'react';
import Link from 'next/link';
import Logo from '@/components/Logo';
import { Menu, X } from 'lucide-react';
import Editable from './Editable';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/du-an", label: "Dự án" },
    { href: "/san-pham", label: "Sản phẩm" },
    { href: "/tin-tuc", label: "Tin tức" },
    { href: "/dich-vu", label: "Dịch vụ" },
    { href: "/gioi-thieu", label: "Giới thiệu" },
    { href: "/lien-he", label: "Liên hệ" },
  ];

  return (
    <>
      <nav className="glass-header px-6 py-3 z-[1000]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <Logo className="h-8 md:h-12" />
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 text-[10px] font-black uppercase tracking-widest text-brand-primary/80">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="hover:text-brand-accent transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <Link href="/lien-he" className="hidden sm:block btn-brand !py-2.5 !px-6 !text-[9px]">
              <Editable id="navbar.cta">Báo giá ngay</Editable>
            </Link>
            
            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-brand-primary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>
  
      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-x-0 bottom-0 top-[60px] z-[999] p-6 overflow-y-auto"
          style={{ backgroundColor: '#ffffff', opacity: 1 }}
        >
          <div className="flex flex-col gap-6">
            {navLinks.map(link => (
              <Link 
                key={link.href} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-black uppercase tracking-tighter text-brand-primary border-b border-slate-100 pb-4"
              >
                {link.label}
              </Link>
            ))}
            <Link 
              href="/lien-he" 
              onClick={() => setIsOpen(false)}
              className="btn-brand text-center py-5 mt-4"
            >
              <Editable id="navbar.cta">Báo giá ngay</Editable>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
