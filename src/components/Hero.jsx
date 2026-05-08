import frontImage from '../images/front.png';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={frontImage}
          alt="Tanvi Jain Background"
          className="w-full h-full object-cover object-top opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/50 via-[#0a0a0a]/80 to-[#0a0a0a]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center mt-20">
        <p className="text-brand-copper tracking-[0.3em] text-sm md:text-base font-medium mb-4 animate-fade-in opacity-0">
          HELLO, I AM
        </p>
        <h1 className="font-serif text-6xl md:text-8xl lg:text-[10rem] leading-none text-white mb-6 tracking-tight animate-fade-in delay-100 opacity-0">
          TANVI <span className="text-brand-copper italic">JAIN</span>
        </h1>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-sm md:text-lg tracking-[0.2em] text-gray-300 font-light mb-12 animate-fade-in delay-200 opacity-0">
          <span>PROFESSIONAL</span>
          <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-brand-copper"></span>
          <span>MODEL</span>
          <span className="hidden md:block w-1.5 h-1.5 rounded-full bg-brand-copper"></span>
          <span>CONTENT CREATOR</span>
        </div>

        <a
          href="#about"
          className="inline-block border border-brand-copper text-brand-copper px-8 py-3 rounded-full uppercase tracking-widest text-xs font-semibold hover:bg-brand-copper hover:text-brand-dark transition-all duration-300 animate-fade-in delay-300 opacity-0"
        >
          Discover My Work
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-brand-copper rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
