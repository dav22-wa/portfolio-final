import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Search, X, Star, FolderKanban } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
  getFeaturedProjects,
} from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';
import { ContactPrefill } from './Contact';

interface ProjectsProps {
  onNavigate?: (page: string, prefill?: ContactPrefill) => void;
}

type FilterTab = 'All' | 'Featured' | ProjectCategory;

export function Projects({ onNavigate }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featuredProjects = useMemo(() => getFeaturedProjects(), []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      All: PROJECTS.length,
      Featured: featuredProjects.length,
    };
    PROJECT_CATEGORIES.forEach((cat) => {
      counts[cat] = PROJECTS.filter((p) => p.category === cat).length;
    });
    return counts;
  }, [featuredProjects.length]);

  const orderedProjects = useMemo(() => {
    // Prioritize featured projects first when browsing All, then keep remaining numbered order
    const featuredSet = new Map<string, number>(featuredProjects.map((p, i) => [p.id, i]));
    return [...PROJECTS].sort((a, b) => {
      const aFeat = featuredSet.get(a.id);
      const bFeat = featuredSet.get(b.id);
      if (aFeat !== undefined && bFeat !== undefined) return aFeat - bFeat;
      if (aFeat !== undefined) return -1;
      if (bFeat !== undefined) return 1;
      return a.number - b.number;
    });
  }, [featuredProjects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orderedProjects.filter((project) => {
      const matchesFilter =
        activeFilter === 'All'
          ? true
          : activeFilter === 'Featured'
          ? project.featured
          : project.category === activeFilter;

      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        (project.platform && project.platform.toLowerCase().includes(q)) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));

      return matchesFilter && matchesSearch;
    });
  }, [orderedProjects, activeFilter, searchQuery]);

  const clearFilters = () => {
    setActiveFilter('All');
    setSearchQuery('');
  };

  const filterTabs: FilterTab[] = ['All', 'Featured', ...PROJECT_CATEGORIES];

  return (
    <section id="projects" className="py-24 lg:py-32 w-full bg-[#060813] text-[#d4d4d4] min-h-screen">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <span className="section-kicker">COMPLETE PROJECT PORTFOLIO</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white leading-tight mb-4 uppercase tracking-tight">
            ENGINEERED <span className="text-[#00a8ff]">PROJECTS</span>.
          </h1>
          <p className="text-base sm:text-lg text-[#94a3b8] font-sans leading-relaxed">
            A complete archive of {PROJECTS.length} software, AI, automation, marketplace, hospitality, and business technology builds across Kenya and beyond.
          </p>
        </div>

        {/* Search + Filter Controls */}
        <div className="mb-12 space-y-6">
          {/* Search Input */}
          <div className="max-w-xl mx-auto relative">
            <Search className="w-4 h-4 text-[#00a8ff] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search all ${PROJECTS.length} projects by name, category, or focus...`}
              aria-label="Search projects"
              className="w-full bg-[#0e1424] border border-[#1e293b] focus:border-[#00a8ff] rounded-full pl-11 pr-10 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors shadow-lg"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 rounded-full cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Bar */}
          <div className="flex flex-wrap justify-center gap-2">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#00a8ff] text-black shadow-md'
                      : 'bg-[#0e1424] text-[#94a3b8] border border-[#1e293b] hover:text-white hover:border-[#00a8ff]'
                  }`}
                >
                  {tab === 'Featured' && <Star className="w-3 h-3 fill-current" />}
                  <span>{tab}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-black/15 text-black' : 'bg-[#060813] text-slate-400'
                    }`}
                  >
                    {categoryCounts[tab]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Results Summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94a3b8] border-b border-[#1e293b] pb-3">
            <span>
              Showing <strong className="text-white">{filteredProjects.length}</strong> of{' '}
              <strong className="text-white">{PROJECTS.length}</strong> projects
              {activeFilter !== 'All' ? ` in ${activeFilter}` : ''}
              {searchQuery ? ` matching "${searchQuery}"` : ''}
            </span>
            {(activeFilter !== 'All' || searchQuery) && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[#00a8ff] hover:text-white font-bold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Project Grid or Empty State */}
        {filteredProjects.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
              />
            ))}
          </motion.div>
        ) : (
          <div className="py-20 text-center bg-[#0e1424] border border-[#1e293b] rounded-3xl p-8 max-w-xl mx-auto">
            <FolderKanban className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-xl font-display font-bold text-white uppercase mb-2">
              No Matching Projects
            </h3>
            <p className="text-sm text-slate-400 font-sans mb-6">
              No projects matched {searchQuery ? `"${searchQuery}"` : 'your current selection'} in {activeFilter}.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="px-6 py-2.5 bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors cursor-pointer"
            >
              View All {PROJECTS.length} Projects
            </button>
          </div>
        )}
      </div>

      {/* Reusable Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={onNavigate}
      />
    </section>
  );
}
