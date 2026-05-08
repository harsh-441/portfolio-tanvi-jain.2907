import { GraduationCap, Award } from 'lucide-react';

const SkillsEducation = () => {
  const skills = [
    "Communication & Interpersonal Skills",
    "Sales & Client Handling",
    "Social Media & Content Creation",
    "Basic Computer Knowledge",
    "Confidence & Presentation Skills",
    "Quick Learner & Team Player"
  ];

  return (
    <section id="skills" className="py-24 bg-brand-dark relative border-t border-gray-900 overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-copper/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Skills Area */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 rounded-full bg-brand-gray border border-gray-800 text-brand-copper">
                <Award className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-serif text-white">Core <span className="italic text-gray-500">Skills</span></h2>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, idx) => (
                <div 
                  key={idx}
                  className="px-5 py-3 rounded-full border border-gray-800 bg-[#121212] text-gray-300 text-sm hover:border-brand-copper hover:text-brand-copper transition-colors duration-300 shadow-lg"
                >
                  {skill}
                </div>
              ))}
            </div>

            <div className="mt-12">
              <h3 className="text-brand-copper tracking-widest text-xs font-semibold uppercase mb-4">Languages</h3>
              <div className="flex gap-4">
                <div className="glass-panel px-6 py-2 border-l-2 border-l-brand-copper text-gray-300">Hindi</div>
                <div className="glass-panel px-6 py-2 border-l-2 border-l-brand-copper text-gray-300">English</div>
              </div>
            </div>
          </div>

          {/* Education Area */}
          <div>
            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 rounded-full bg-brand-gray border border-gray-800 text-brand-copper">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-serif text-white">Education <span className="italic text-gray-500">Path</span></h2>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-800 before:to-transparent">
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-brand-copper bg-brand-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-5 rounded-sm bg-[#121212] border border-gray-800 group-hover:border-brand-copper/50 transition-colors">
                  <div className="font-bold text-white mb-1">Pursuing B.Com (Pvt.)</div>
                  <div className="text-sm text-gray-400">Bachelor of Commerce (Correspondence)</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-gray-600 bg-brand-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-5 rounded-sm bg-[#121212] border border-gray-800 group-hover:border-brand-copper/50 transition-colors">
                  <div className="font-bold text-white mb-1">Intermediate (CBSE Board)</div>
                  <div className="text-sm text-gray-400 italic">The Adhyaan School</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-5 h-5 rounded-full border-2 border-gray-600 bg-brand-dark shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10"></div>
                <div className="w-[calc(100%-2.5rem)] md:w-[calc(50%-1.25rem)] p-5 rounded-sm bg-[#121212] border border-gray-800 group-hover:border-brand-copper/50 transition-colors">
                  <div className="font-bold text-white mb-1">High School (CBSE Board)</div>
                  <div className="text-sm text-gray-400 italic">The Adhyaan School</div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsEducation;
