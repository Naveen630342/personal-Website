import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 mt-4 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
      
      <div className="max-w-4xl mx-auto px-6 flex flex-col items-center text-center relative z-10">
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full glass border-purple-500/30 text-purple-300 text-sm font-medium tracking-wide">
          Building AI-powered web experiences
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 mb-6 drop-shadow-sm">
          Naveen Reddy Sagam
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-semibold text-slate-200 mb-8">
          AI & Full-Stack Developer
        </h2>
        
        <p className="text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed">
          Crafting intelligent, scalable web applications using MERN Stack and Artificial Intelligence to solve real-world problems. Full-stack development meets machine learning.
        </p>
        
        <div className="flex gap-4">
          <a href="#projects" className="px-8 py-3 rounded-md bg-purple-600 hover:bg-purple-700 text-white font-medium transition-all shadow-lg shadow-purple-500/25">
            View Projects
          </a>
          <a href="#contact" className="px-8 py-3 rounded-md glass hover:bg-slate-800 text-slate-200 font-medium transition-all">
            Contact Me
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-slate-400 hover:text-purple-400 transition-colors">
          <ChevronDown size={32} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
