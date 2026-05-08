import { Sparkles, Target } from 'lucide-react';
import frontImage from '../images/front.png';

const About = () => {
  return (
    <section id="about" className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative group">
            <div className="absolute -inset-4 bg-brand-copper/20 rounded-lg blur-lg opacity-0 group-hover:opacity-100 transition duration-1000"></div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <img 
                src={frontImage} 
                alt="Tanvi Jain Lifestyle" 
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 border border-brand-copper/30 m-4 rounded-sm pointer-events-none"></div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-6 glass-panel p-6 rounded-sm shadow-xl z-10 hidden md:block">
              <p className="font-serif text-3xl text-brand-copper mb-1">Passionate.</p>
              <p className="text-xs tracking-widest text-gray-400">MODEL & CREATOR</p>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2 space-y-10">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-[1px] bg-brand-copper"></div>
                <h2 className="text-brand-copper tracking-widest text-sm font-semibold uppercase">About Me</h2>
              </div>
              <h3 className="font-serif text-4xl md:text-5xl text-white leading-tight">
                Crafting digital <br />
                <span className="italic text-gray-400">experiences</span> & style.
              </h3>
            </div>

            <div className="space-y-6 text-gray-400 leading-relaxed font-light text-lg">
              <p>
                Motivated and confident professional seeking opportunities in sales, client handling, and digital branding where I can utilize my communication skills and industry experience while growing as a model and content creator.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-gray-800">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Target className="text-brand-copper w-5 h-5" />
                  <h4 className="text-white font-medium tracking-wide">Goal-Oriented</h4>
                </div>
                <p className="text-sm text-gray-500">Strong interest in influencer marketing and sales, always bringing a positive and confident attitude.</p>
              </div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles className="text-brand-copper w-5 h-5" />
                  <h4 className="text-white font-medium tracking-wide">Creative Spark</h4>
                </div>
                <p className="text-sm text-gray-500">Passionate about modeling, styling, and producing high-quality digital branding content.</p>
              </div>
            </div>

            <blockquote className="mt-8 border-l-2 border-brand-copper pl-6 py-2 italic text-gray-300 font-serif text-xl">
              "Passion, Confidence and Consistency are the keys to Success."
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
