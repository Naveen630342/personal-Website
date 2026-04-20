import React from 'react';
import { Mail, ExternalLink } from 'lucide-react';

const GitHubIcon = ({ className }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ className }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
          Get In Touch
        </h2>
        <p className="text-slate-400 mb-12 max-w-xl mx-auto text-lg leading-relaxed">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 mb-12">
          <a
            href="mailto:naveenreddysagam2006@gmail.com"
            autoFocus={false}
            className="flex items-center px-8 py-4 glass rounded-lg hover:border-purple-500 hover:-translate-y-1 transition-all duration-300 min-w-[250px] justify-center group"
          >
            <Mail className="text-purple-400 mr-3 group-hover:scale-110 transition-transform" />
            <span className="text-slate-300 font-medium">Email Me</span>
          </a>

          <a
            href="https://GitHub.com/Naveen630342"
            target="_blank"
            rel="noreferrer"
            className="flex items-center px-8 py-4 glass rounded-lg hover:border-blue-500 hover:-translate-y-1 transition-all duration-300 min-w-[250px] justify-center group"
          >
            <GitHubIcon className="text-blue-400 mr-3 group-hover:scale-110 transition-transform" />
            <span className="text-slate-300 font-medium">GitHub</span>
            <ExternalLink size={14} className="ml-2 text-slate-500 group-hover:text-blue-400 opacity-0 group-hover:opacity-100 transition-all" />
          </a>

          <a
            href="https://www.linkedin.com/in/naveen-reddy-sagam"
            target="_blank"
            rel="noreferrer"
            className="flex items-center px-8 py-4 glass rounded-lg hover:border-purple-500 hover:-translate-y-1 transition-all duration-300 min-w-[250px] justify-center group"
          >
            <LinkedinIcon className="text-purple-400 mr-3 group-hover:scale-110 transition-transform" />
            <span className="text-slate-300 font-medium">LinkedIn</span>
            <ExternalLink size={14} className="ml-2 text-slate-500 group-hover:text-purple-400 opacity-0 group-hover:opacity-100 transition-all" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
