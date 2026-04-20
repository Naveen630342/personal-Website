import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <a 
      href={project.github}
      target="_blank"
      rel="noreferrer"
      className="glass rounded-xl overflow-hidden group hover:-translate-y-2 transition-all duration-300 flex flex-col h-full border border-slate-700 hover:border-blue-500/50 block cursor-pointer"
    >
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-slate-400 mb-6 text-sm flex-grow">
          {project.description}
        </p>

        <ul className="space-y-2 mb-6">
          {project.features.map((feature, idx) => (
            <li key={idx} className="text-slate-300 text-xs flex items-start">
              <span className="text-blue-500 mr-2 mt-0.5">🔹</span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-700/50">
          {project.tags.map((tag, idx) => (
            <span key={idx} className="text-[10px] font-semibold tracking-wider uppercase px-2 py-1 bg-blue-500/10 text-blue-300 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
};

export default ProjectCard;
