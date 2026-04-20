import React from 'react';

const Education = () => {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-white flex items-center">
          <span className="w-12 h-[2px] bg-blue-500 mr-4"></span>
          Education & Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <div className="glass p-8 rounded-xl border-t-4 border-t-blue-500">
            <h3 className="text-2xl font-bold text-white mb-2">B.Tech</h3>
            <h4 className="text-lg text-slate-300 mb-4">Computer Science and Engineering</h4>

            <div className="space-y-2 mb-6">
              <p className="text-slate-400 font-medium">SRM University-AP</p>
              <p className="text-slate-500 text-sm">2023 – 2027</p>
            </div>

            <div className="inline-block px-4 py-2 bg-blue-500/10 text-blue-300 rounded-md font-semibold border border-blue-500/20">
              CGPA: 8.8 / 10
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <div className="glass p-6 rounded-xl hover:border-purple-500/50 transition-colors">
              <div className="flex items-start">
                <div className="p-3 rounded-lg bg-purple-500/10 mr-4">
                  🏆
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Oracle Certified Professional</h4>
                  <p className="text-slate-400 text-sm mb-2">Java SE 17 Developer</p>
                  <span className="text-xs text-purple-400 font-medium">Expected 2026</span>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-xl hover:border-blue-500/50 transition-colors">
              <div className="flex items-start">
                <div className="p-3 rounded-lg bg-blue-500/10 mr-4">
                  📜
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">Internship Certificate</h4>
                  <p className="text-slate-400 text-sm mb-2">HCL Tech</p>
                  <span className="text-xs text-blue-400 font-medium">2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
