import React from 'react';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-slate-900/30 relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white flex items-center">
          <span className="w-12 h-[2px] bg-purple-500 mr-4"></span>
          Experience
        </h2>
        
        <div className="relative border-l border-purple-500/30 ml-3 md:ml-0">
          <div className="mb-10 ml-8 relative">
            <span className="absolute -left-10 top-1 w-4 h-4 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.7)]"></span>
            
            <div className="glass p-6 rounded-xl hover:-translate-y-1 transition-transform">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                  AI Web Development Intern
                </h3>
                <span className="text-slate-400 text-sm font-medium bg-slate-800/50 px-3 py-1 rounded-full mt-2 md:mt-0 w-fit">
                  2025
                </span>
              </div>
              
              <h4 className="text-lg font-medium text-slate-300 mb-4">HCL Tech</h4>
              
              <ul className="space-y-3">
                <li className="text-slate-400 text-sm flex items-start">
                  <span className="text-purple-500 mr-2">▹</span>
                  Worked on AI and web-based applications in a real-world development environment.
                </li>
                <li className="text-slate-400 text-sm flex items-start">
                  <span className="text-purple-500 mr-2">▹</span>
                  Applied Python, databases, and web technologies to solve practical problems.
                </li>
                <li className="text-slate-400 text-sm flex items-start">
                  <span className="text-purple-500 mr-2">▹</span>
                  Strengthened debugging, adaptability, and system design skills.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
