import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["C", "C++", "Python", "JavaScript"]
    },
    {
      title: "Frontend Development",
      skills: ["React.js", "HTML", "CSS", "Tailwind CSS", "Bootstrap"]
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "REST APIs"]
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL"]
    },
    {
      title: "Core Concepts",
      skills: ["Data Structures & Algorithms", "OOP", "Machine Learning"]
    },
    {
      title: "Tools",
      skills: ["Git", "Postman", "GitHub"]
    }
  ];

  return (
    <section id="skills" className="py-20 relative bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          Technical Skills
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div key={index} className="glass p-6 rounded-xl hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-xl font-semibold mb-4 text-purple-300">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, sIndex) => (
                  <span 
                    key={sIndex} 
                    className="px-3 py-1 bg-slate-800 text-slate-300 text-sm rounded-full border border-slate-700 hover:border-purple-500 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
