"use client";
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
              </span>
              Next-Gen Finance Platform
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              Manage your wealth with <span className="text-brand-accent italic">absolute</span> clarity.
            </h1>
            <p className="text-xl text-brand-secondary mb-10 leading-relaxed max-w-lg">
              The modern financial ledger designed for clarity, speed, and real-time insights. Stop guessing, start growing.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <button className="btn-primary flex items-center justify-center gap-2 group">
                Open Free Account
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="btn-secondary">View Demo</button>
            </div>

            <div className="flex items-center gap-6 text-sm text-brand-secondary font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                No Credit Card Required
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-brand-accent" />
                Encrypted & Secure
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Mockup Dashboard UI */}
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Dashboard View</div>
                <div className="w-10"></div>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="text-xs font-medium text-brand-secondary mb-1">Total Assets</div>
                    <div className="text-2xl font-bold">$142,500.00</div>
                    <div className="text-xs text-brand-accent font-bold mt-1">+12.5% this month</div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="text-xs font-medium text-brand-secondary mb-1">Monthly Spending</div>
                    <div className="text-2xl font-bold">$3,240.50</div>
                    <div className="text-xs text-red-500 font-bold mt-1">-5.2% vs last month</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-40 bg-slate-50 rounded-xl border border-slate-100 flex items-end p-4 gap-2">
                    {[40, 60, 35, 80, 55, 90, 70].map((h, i) => (
                      <div key={i} className="flex-1 bg-brand-primary/10 rounded-t-sm group relative">
                        <div style={{ height: `${h}%` }} className="bg-brand-primary rounded-t-sm transition-all group-hover:bg-brand-accent"></div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between px-2 text-[10px] font-bold text-slate-400 uppercase">
                    <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Element */}
            <div className="absolute -bottom-6 -left-6 bg-brand-accent p-4 rounded-2xl shadow-xl text-white">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <Wallet className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">Recent Income</div>
                  <div className="font-bold">+$2,400.00</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Wallet({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  );
}
