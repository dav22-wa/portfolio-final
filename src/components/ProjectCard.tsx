import React from 'react';
import { ArrowRight, ArrowUpRight, Github, Star, Image as ImageIcon } from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(project)}
      className="group flex flex-col justify-between bg-[#0e1424] p-6 sm:p-8 transition-all duration-300 relative border border-[#1e293b] hover:border-[#00a8ff]/60 rounded-2xl shadow-xl hover:-translate-y-1.5 cursor-pointer text-left"
    >
      <div>
        <div className="flex items-start justify-between gap-2 text-xs font-sans text-[#94a3b8] mb-4">
          <span className="font-medium leading-snug">{project.category}</span>
          {project.featured && (
            <span className="inline-flex items-center gap-1 text-[#00a8ff] font-bold bg-[#00a8ff]/10 border border-[#00a8ff]/30 px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider shrink-0">
              <Star className="w-3 h-3 fill-current" />
              Featured
            </span>
          )}
        </div>

        {(project.platform || project.updatedAt) && (
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-sans text-[#38bdf8] font-medium mb-2">
            {project.platform && <span>{project.platform}</span>}
            {project.platform && project.updatedAt && <span aria-hidden="true">·</span>}
            {project.updatedAt && <span>Updated {project.updatedAt}</span>}
          </div>
        )}

        <h3 className="text-xl sm:text-2xl font-display font-extrabold text-white uppercase tracking-tight leading-tight group-hover:text-[#00a8ff] transition-colors mb-3">
          {project.title}
        </h3>

        {project.technologies.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#00a8ff] font-medium font-sans mb-3">
            {project.technologies.map((tech, idx) => (
              <span key={tech}>
                {tech}
                {idx < project.technologies.length - 1 ? ' ·' : ''}
              </span>
            ))}
          </div>
        )}

        {project.summary ? (
          <p className="font-sans text-[#94a3b8] text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
            {project.summary}
          </p>
        ) : (
          <p className="font-sans text-slate-500 italic text-xs sm:text-sm leading-relaxed mb-6">
            Detailed overview and links can be added in portfolio data.
          </p>
        )}
      </div>

      <div className="pt-4 border-t border-[#1e293b] mt-auto flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(project);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#00a8ff] transition-colors cursor-pointer"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform text-[#00a8ff]" />
        </button>

        <div className="flex items-center gap-3">
          {project.screenshots.length > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#94a3b8]">
              <ImageIcon className="w-3.5 h-3.5 text-[#00a8ff]" />
              {project.screenshots.length}
            </span>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#00a8ff] hover:text-white transition-colors"
            >
              <span>Live</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#94a3b8] hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};
