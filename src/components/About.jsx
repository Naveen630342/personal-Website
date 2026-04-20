import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-white flex items-center">
          <span className="w-12 h-[2px] bg-purple-500 mr-4"></span>
          About Me
        </h2>
        
        <div className="glass p-8 rounded-xl shadow-2xl space-y-6 text-slate-300 leading-relaxed text-lg border-l-4 border-l-purple-500">
          <p>
            I am a Computer Science undergraduate at SRM University-AP with a strong foundation in software engineering, data structures, and machine learning. I specialize in building full-stack web applications integrated with AI-driven features.
          </p>
          <p>
            With hands-on experience as an AI Web Development Intern at HCL Tech, I have worked on practical, real-world projects that strengthened my problem-solving skills and adaptability.
          </p>
          <p>
            I am passionate about creating impactful digital solutions that combine intelligent systems with seamless user experiences. "From data to intelligent applications."
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
