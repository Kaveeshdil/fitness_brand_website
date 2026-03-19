export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0e0e0e]">
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-bg.jpg" 
          alt="High-intensity industrial gym environment" 
          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-[#0e0e0e]/50"></div>
      </div>
      
      <div className="relative z-10 px-8 md:px-16 w-full">
        <div className="max-w-5xl">
          <h1 className="text-6xl md:text-9xl font-headline font-black tracking-tighter uppercase leading-none mb-8 text-white">
            ELITE PERFORMANCE.<br/>
            <span className="text-[#fec72c] italic">NO COMPROMISE.</span>
          </h1>
          <p className="text-[#e5e2e1] text-lg md:text-2xl max-w-2xl font-body mb-10 leading-relaxed">
            Forged in grit, engineered for excellence. KINETIC MONOLITH is more than a gym; it's the high-performance laboratory where biological potential meets relentless discipline.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <button className="kinetic-gradient text-[#594200] px-10 py-5 rounded-lg text-xl font-headline font-bold uppercase tracking-tighter shadow-2xl hover:scale-105 active:scale-95 transition-all">
              JOIN THE ELITE
            </button>
            <button className="border-2 border-[#484848] text-white px-10 py-5 rounded-lg text-xl font-headline font-bold uppercase tracking-tighter hover:bg-[#262626] transition-all">
              VIEW PROGRAMS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}