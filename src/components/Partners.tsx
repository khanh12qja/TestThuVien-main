import Editable from './Editable';

export default function Partners() {
  const partners = ["An Cường", "Hải Long Glass", "Hafele", "Eurotile", "Viglacera", "Toto"];
  
  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 mb-10">
          <Editable id="home.partners.title">Đối tác vật liệu chiến lược</Editable>
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-30 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
          {partners.map((name) => (
            <div key={name} className="text-2xl font-black tracking-tighter text-brand-primary">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
