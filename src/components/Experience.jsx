import { Briefcase, Camera } from 'lucide-react';

const ExperienceCard = ({ title, subtitle, details, isCurrent = false }) => (
  <div className="glass-panel p-8 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group">
    {isCurrent && (
      <div className="absolute top-0 right-0 bg-brand-copper text-[#0a0a0a] text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
        Current
      </div>
    )}
    <div className="absolute top-0 left-0 w-1 h-0 bg-brand-copper group-hover:h-full transition-all duration-500"></div>
    <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
    {subtitle && <h4 className="text-brand-copper text-sm mb-4 tracking-wide font-medium">{subtitle}</h4>}
    <ul className="space-y-2 text-gray-400 text-sm font-light">
      {details.map((detail, idx) => (
        <li key={idx} className="flex items-start gap-2">
          <span className="text-brand-copper mt-1.5 opacity-70">▹</span>
          <span>{detail}</span>
        </li>
      ))}
    </ul>
  </div>
);

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-[#0d0d0d] relative border-t border-gray-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-white mb-4">Journey & <span className="italic text-brand-copper">Expertise</span></h2>
          <div className="w-16 h-[1px] bg-brand-copper mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Professional Experience */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-full bg-brand-gray border border-gray-800 text-brand-copper">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif text-white">Professional <span className="text-gray-500 italic">Roles</span></h3>
            </div>
            <div className="space-y-6">
              <ExperienceCard 
                title="Real Estate Consultant"
                isCurrent={true}
                details={[
                  "Handling property clients and sales inquiries",
                  "Conducting site visits and assisting in property decisions",
                  "Building and maintaining long-term client relationships"
                ]}
              />
              <ExperienceCard 
                title="Business Development Executive"
                subtitle="Revopions Digital Academy"
                details={[
                  "Generated leads and handled client inquiries",
                  "Promoted services and built strong client relationships"
                ]}
              />
              <ExperienceCard 
                title="Computer Operator"
                subtitle="Kwality Publication"
                details={[
                  "Managed order entries and documentation work",
                  "Maintained accurate records and handled data efficiently"
                ]}
              />
            </div>
          </div>

          {/* Modeling Experience */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 rounded-full bg-brand-gray border border-gray-800 text-brand-copper">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif text-white">Modeling & <span className="text-gray-500 italic">Content</span></h3>
            </div>
            <div className="h-full">
              <div className="glass-panel p-8 h-full relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-copper/5 rounded-full blur-2xl group-hover:bg-brand-copper/10 transition-colors duration-500"></div>
                <h3 className="text-xl font-bold text-white mb-6 tracking-wide">CREATIVE PORTFOLIO</h3>
                <ul className="space-y-6 text-gray-400 font-light">
                  <li className="flex items-start gap-4">
                    <span className="text-brand-copper text-lg">01.</span>
                    <p>Active model and Instagram content creator</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-brand-copper text-lg">02.</span>
                    <p>Creating fashion, lifestyle, and reel-based content</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-brand-copper text-lg">03.</span>
                    <p>Skilled in posing, styling, and on-camera presentation</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-brand-copper text-lg">04.</span>
                    <p>Understanding of social media trends and audience engagement</p>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-brand-copper text-lg">05.</span>
                    <p className="text-white font-medium">Open for brand collaborations, promotions, and shoots</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
