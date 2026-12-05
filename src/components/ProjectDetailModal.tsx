import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ArrowUpRight,
  Github,
  Star,
  Calendar,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  FolderKanban,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ContactPrefill } from './Contact';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate?: (page: string, prefill?: ContactPrefill) => void;
}

export function ProjectDetailModal({ project, onClose, onNavigate }: ProjectDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[260] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#0c101d] border border-[#1e293b] rounded-3xl p-6 sm:p-8 shadow-2xl my-auto text-left max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#131b2e] border border-[#1e293b] text-slate-400 hover:text-white hover:border-[#00a8ff] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Top Kicker & Badges */}
            <div className="flex flex-wrap items-center gap-2 pr-10 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00a8ff]">
                <FolderKanban className="w-3.5 h-3.5" />
                <span>{project.category}</span>
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00a8ff]/15 border border-[#00a8ff]/30 text-[#00a8ff] text-[10px] font-bold uppercase tracking-wider">
                  <Star className="w-3 h-3 fill-current" />
                  Featured Project
                </span>
              )}
              <span className="text-[11px] font-sans text-slate-500">
                #{String(project.number).padStart(2, '0')}
              </span>
            </div>

            {/* Title */}
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white uppercase tracking-tight leading-tight mb-4 pr-6">
              {project.title}
            </h2>

            {/* Verified Dates / Platform / Status */}
            {(project.platform || project.createdAt || project.updatedAt || project.status) && (
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#94a3b8] pb-4 mb-5 border-b border-[#1e293b]">
                {project.platform && (
                  <span className="inline-flex items-center gap-1.5 text-[#38bdf8] font-medium">
                    <Smartphone className="w-3.5 h-3.5" />
                    Platform: {project.platform}
                  </span>
                )}
                {project.updatedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#00a8ff]" />
                    Updated {project.updatedAt}
                  </span>
                )}
                {project.createdAt && project.createdAt !== project.updatedAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    Created {project.createdAt}
                  </span>
                )}
                {project.status && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#0e1424] border border-[#1e293b] text-white font-semibold">
                    {project.status}
                  </span>
                )}
              </div>
            )}

            {/* Image Gallery (Only rendered when verified screenshots exist) */}
            {project.screenshots.length > 0 && (
              <div className="mb-6 space-y-3">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden bg-[#060813] border border-[#1e293b]">
                  <img
                    src={project.screenshots[activeImageIdx]?.src}
                    alt={project.screenshots[activeImageIdx]?.caption || project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {project.screenshots[activeImageIdx]?.caption && (
                  <p className="text-xs text-[#94a3b8]">
                    {project.screenshots[activeImageIdx].caption}
                  </p>
                )}
                {project.screenshots.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {project.screenshots.map((shot, idx) => (
                      <button
                        key={shot.src + idx}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`w-16 h-11 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          activeImageIdx === idx
                            ? 'border-[#00a8ff] ring-1 ring-[#00a8ff]'
                            : 'border-[#1e293b] opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={shot.src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Description */}
            <div className="space-y-4 mb-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                  Project Overview
                </h3>
                {project.summary ? (
                  <p className="text-sm text-slate-300 font-sans leading-relaxed">
                    {project.summary}
                  </p>
                ) : (
                  <p className="text-sm text-slate-400 italic font-sans leading-relaxed">
                    Description, screenshots, and links for this project have not been added yet and can be updated anytime in the portfolio data file.
                  </p>
                )}
              </div>

              {project.highlights.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Key Capabilities
                  </h3>
                  <ul className="space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-[#00a8ff] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.technologies.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-2">
                    Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-[#060813] border border-[#1e293b] text-xs text-[#38bdf8] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {project.notes && (
                <p className="text-xs text-[#94a3b8] border-l-2 border-[#00a8ff] pl-3">
                  {project.notes}
                </p>
              )}
            </div>

            {/* Footer Actions */}
            <div className="pt-5 border-t border-[#1e293b] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Visit Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-[#060813] border border-[#1e293b] hover:border-[#00a8ff] text-white font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub</span>
                  </a>
                )}

                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => {
                      const title = project.title;
                      onClose();
                      onNavigate('contact', {
                        inquiryType: 'Custom Website or Software (Davamos Tech)',
                        subject: `Project Inquiry: ${title}`,
                        message: `Hi David, I saw "${title}" in your project portfolio and would like to discuss building something similar.`,
                      });
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#0e1424] border border-[#00a8ff]/40 text-[#00a8ff] hover:bg-[#00a8ff] hover:text-black font-bold text-xs uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Inquire About Similar Work</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
