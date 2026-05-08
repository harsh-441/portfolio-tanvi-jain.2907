import { Phone, Mail, AtSign, ArrowRight } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto glass-panel p-8 md:p-16 rounded-2xl border border-gray-800 relative overflow-hidden">
          {/* Glow effect */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-copper/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Let's <span className="italic text-brand-copper">Connect</span></h2>
            <p className="text-gray-400 font-light max-w-lg mx-auto">
              Open for brand collaborations, promotions, shoots, and exciting career opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            
            <a href="mailto:jaint2045@gmail.com" className="group flex items-center gap-6 p-6 rounded-xl bg-[#121212] border border-gray-800 hover:border-brand-copper transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-brand-copper group-hover:bg-brand-copper group-hover:text-[#0a0a0a] transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Email</p>
                <p className="text-white font-medium">jaint2045@gmail.com</p>
              </div>
            </a>

            <a href="tel:+918433024257" className="group flex items-center gap-6 p-6 rounded-xl bg-[#121212] border border-gray-800 hover:border-brand-copper transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-brand-copper group-hover:bg-brand-copper group-hover:text-[#0a0a0a] transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Phone</p>
                <p className="text-white font-medium">+91 8433024257</p>
              </div>
            </a>

            <a href="https://instagram.com/tanvijain290507" target="_blank" rel="noreferrer" className="group flex items-center gap-6 p-6 rounded-xl bg-[#121212] border border-gray-800 hover:border-brand-copper transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-brand-copper group-hover:bg-brand-copper group-hover:text-[#0a0a0a] transition-colors shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Instagram</p>
                <p className="text-white font-medium group-hover:text-brand-copper transition-colors">Follow My Profile</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/tanvi-jain-924365402?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="group flex items-center gap-6 p-6 rounded-xl bg-[#121212] border border-gray-800 hover:border-brand-copper transition-all duration-300">
              <div className="w-12 h-12 rounded-full bg-[#1a1a1a] flex items-center justify-center text-brand-copper group-hover:bg-brand-copper group-hover:text-[#0a0a0a] transition-colors shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect width="4" height="12" x="2" y="9"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">LinkedIn</p>
                <p className="text-white font-medium group-hover:text-brand-copper transition-colors">Connect Profile</p>
              </div>
            </a>



          </div>

          <div className="mt-16 text-center">
            <button className="bg-brand-copper text-[#0a0a0a] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white transition-colors duration-300 flex items-center gap-2 mx-auto">
              Get In Touch <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Text */}
      <div className="text-center mt-24 mb-8">
        <p className="text-gray-600 text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} Tanvi Jain. All rights reserved.
        </p>
      </div>
    </section>
  );
};

export default Contact;
