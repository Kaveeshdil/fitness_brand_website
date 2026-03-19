export default function About() {
  return (
    <section id="about" className="py-24 px-8 md:px-16 bg-[#0e0e0e]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center max-w-7xl mx-auto">
        <div>
          <span className="text-[#fec72c] font-headline font-bold tracking-widest uppercase block mb-4">The Monolith Philosophy</span>
          <h2 className="text-4xl md:text-6xl font-headline font-black tracking-tighter uppercase mb-8 leading-tight text-white">
            PEAK OUTPUT IS <br/>NOT AN ACCIDENT
          </h2>
          <p className="text-[#e5e2e1] text-lg leading-relaxed mb-8 font-body">
            We believe in the raw, visceral energy of human transformation. Our facility is designed to remove every obstacle between you and your absolute physical ceiling. Using data-driven biometric monitoring and elite-level sports science, we ensure every drop of sweat contributes to a superior version of yourself.
          </p>
          <div className="grid grid-cols-2 gap-8 py-8">
            <div className="border-l-4 border-[#fec72c] pl-6">
              <div className="text-4xl font-headline font-black text-white">100%</div>
              <div className="text-[#ababab] text-sm uppercase tracking-widest font-body">Focus</div>
            </div>
            <div className="border-l-4 border-[#fec72c] pl-6">
              <div className="text-4xl font-headline font-black text-white">24/7</div>
              <div className="text-[#ababab] text-sm uppercase tracking-widest font-body">Access</div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-[#fec72c]"></div>
          {/* Note: Drop an image from the Drive into the public folder and name it 'about-image.jpg' */}
          <img 
            src="/about-image.jpg" 
            alt="Intense athlete training with battle ropes" 
            className="w-full aspect-square object-cover grayscale" 
          />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-[#fec72c]"></div>
        </div>
      </div>
    </section>
  );
}