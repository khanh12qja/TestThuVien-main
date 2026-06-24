export default function Logo({ className = "h-12" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Icon Cánh cửa từ Logo */}
      <svg 
        viewBox="0 0 100 120" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
      >
        <path d="M40 20L80 35V105L40 90V20Z" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" className="text-brand-primary"/>
        <path d="M50 35V95" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="text-brand-accent"/>
        <rect x="70" y="65" width="2" height="8" fill="currentColor" className="text-brand-primary"/>
      </svg>
      
      {/* Phần chữ */}
      <div className="flex flex-col justify-center">
        <span className="text-2xl font-black tracking-tighter uppercase leading-none text-brand-primary">
          LUXGLASS
        </span>
        <div className="flex items-center gap-1 -mt-0.5">
           <span className="text-[10px] text-brand-primary font-black uppercase tracking-[0.55em] ml-0.5">
             HOME
           </span>
           <div className="h-[2px] flex-1 bg-brand-accent mt-0.5"></div>
        </div>
      </div>
    </div>
  );
}
