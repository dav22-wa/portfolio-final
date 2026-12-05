import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { data } from '../data';
import { 
  ArrowRight, 
  Search, 
  X, 
  Clock, 
  Calendar, 
  Sparkles, 
  BookOpen, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import { submitInquiry } from '../utils/inquiry';

interface BlogPreviewProps {
  onSelectPost?: (postId: string) => void;
}

export function BlogPreview({ onSelectPost }: BlogPreviewProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSubmitting, setNewsletterSubmitting] = useState<boolean>(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);

  // Extract unique categories and counts from articles
  const { categories, categoryCounts } = useMemo(() => {
    const cats = ['All'];
    const counts: Record<string, number> = { All: data.blog.length };
    data.blog.forEach(p => {
      if (p.category) {
        counts[p.category] = (counts[p.category] || 0) + 1;
        if (!cats.includes(p.category)) {
          cats.push(p.category);
        }
      }
    });
    return { categories: cats, categoryCounts: counts };
  }, []);

  // Filter posts by active category and search query
  const filteredPosts = useMemo(() => {
    return data.blog.filter(p => {
      const matchesCategory = activeCategory === 'All' 
        || p.category.toLowerCase() === activeCategory.toLowerCase();
      
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch = !q 
        || p.title.toLowerCase().includes(q)
        || p.excerpt.toLowerCase().includes(q)
        || p.category.toLowerCase().includes(q)
        || (p.content && p.content.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Featured post is either explicitly marked, or the first article when viewing 'All' with no search
  const featuredPost = useMemo(() => {
    if (searchQuery.trim() !== '' || activeCategory !== 'All') {
      return null;
    }
    return data.blog.find(p => p.featured) || data.blog[0];
  }, [searchQuery, activeCategory]);

  // Secondary posts in the grid (excluding featured if featured is currently highlighted)
  const gridPosts = useMemo(() => {
    if (featuredPost) {
      return filteredPosts.filter(p => p.id !== featuredPost.id);
    }
    return filteredPosts;
  }, [filteredPosts, featuredPost]);

  const handlePostClick = (postId: string) => {
    if (onSelectPost) {
      onSelectPost(postId);
    } else {
      window.location.href = `/?post=${postId}`;
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubmitting(true);
    const result = await submitInquiry({
      type: 'newsletter',
      email: newsletterEmail,
      subject: 'Blog Dispatch Signup',
    });
    setNewsletterSubmitting(false);
    if (result.ok) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => {
        setNewsletterSubscribed(false);
      }, 5000);
    }
  };

  const clearFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <section id="blog" className="py-20 lg:py-32 w-full bg-[#060813] text-[#d4d4d4] border-t border-[#1e293b]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 lg:mb-16 gap-8">
          <div className="max-w-3xl text-left">
            <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#00a8ff] mb-3 block">
              ESSAYS &amp; FIELD NOTES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white uppercase tracking-tight leading-tight">
              THOUGHTS ON AI, <span className="text-[#00a8ff]">BUILDING</span> &amp; VENTURES.
            </h2>
            <p className="text-slate-400 font-sans text-base sm:text-lg leading-relaxed mt-4 max-w-2xl">
              Authentic field notes on machine learning systems, navigating campus to First Class Honours, and scaling software ventures from Kenya.
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="w-full lg:w-80">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Escape') setSearchQuery(''); }}
                placeholder="Search essays by keyword..."
                className="w-full bg-[#0e1424] border border-[#1e293b] rounded-full pl-10 pr-9 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00a8ff] transition-colors"
                aria-label="Search essays"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-0.5 rounded-full cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Navigation Bar (Zero-pill discipline: interactive segmented buttons with active state) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-12 border-b border-[#1e293b]/70">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map(cat => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'bg-[#00a8ff] text-black shadow-md shadow-[#00a8ff]/20'
                      : 'bg-[#0e1424] text-[#94a3b8] border border-[#1e293b] hover:text-white hover:border-[#94a3b8]'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                    isSelected ? 'bg-black/20 text-black' : 'bg-[#131b2e] text-slate-400'
                  }`}>
                    {categoryCounts[cat] || 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-sans text-slate-400 flex items-center gap-2">
            <span>Showing <strong className="text-white">{filteredPosts.length}</strong> {filteredPosts.length === 1 ? 'article' : 'articles'}</span>
            {(activeCategory !== 'All' || searchQuery) && (
              <button
                onClick={clearFilters}
                className="text-[#00a8ff] hover:underline font-semibold ml-2 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>

        {/* 1. FEATURED ARTICLE SHOWCASE (Prominent editorial priority) */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-14 lg:mb-20"
          >
            <div 
              onClick={() => handlePostClick(featuredPost.id)}
              className="bg-[#0e1424] border border-[#1e293b] hover:border-[#00a8ff]/60 rounded-3xl overflow-hidden group cursor-pointer transition-all duration-300 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-0"
            >
              {/* Featured Image */}
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto overflow-hidden bg-[#060813]">
                {!failedImages[featuredPost.id] ? (
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={() => setFailedImages(prev => ({ ...prev, [featuredPost.id]: true }))}
                  />
                ) : (
                  <div className="w-full h-full min-h-[300px] bg-gradient-to-br from-[#0e1424] to-[#131b2e] flex items-center justify-center p-8">
                    <span className="text-sm font-sans font-bold text-[#00a8ff] uppercase tracking-wider">{featuredPost.category}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1424]/90 via-transparent to-transparent lg:hidden" />
              </div>

              {/* Featured Content Details */}
              <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between text-left">
                <div>
                  {/* Quiet unboxed metadata */}
                  <div className="flex items-center gap-2.5 text-xs font-sans text-slate-400 mb-4">
                    <span className="text-[#00a8ff] font-bold uppercase tracking-wider">{featuredPost.category}</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span>{featuredPost.date}</span>
                    <span aria-hidden="true" className="text-slate-600">·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      {featuredPost.readTime || '5 min read'}
                    </span>
                  </div>

                  {/* Eyebrow Label */}
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-[#00a8ff]" />
                    <span className="text-xs font-sans font-bold uppercase tracking-wider text-slate-300">
                      FEATURED LEAD ESSAY
                    </span>
                  </div>

                  {/* Headline */}
                  <h3 className="text-2xl sm:text-3xl lg:text-3xl xl:text-4xl font-display font-extrabold text-white uppercase tracking-tight leading-tight group-hover:text-[#00a8ff] transition-colors mb-4">
                    {featuredPost.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-slate-300 font-sans text-sm sm:text-base leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                </div>

                {/* Author attribution and CTA */}
                <div className="pt-6 border-t border-[#1e293b] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-[#1e293b] bg-slate-800 shrink-0">
                      <img 
                        src="/assets/about.jpeg" 
                        alt="David Waihenya" 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.src = "/assets/hero.jpeg";
                        }}
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase font-sans">Dave Waihenya</p>
                      <p className="text-[11px] text-slate-400">First Class CS · Mozilla Winner</p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#00a8ff] group-hover:text-white transition-colors">
                    <span>Read Essay</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>

              </div>
            </div>
          </motion.div>
        )}

        {/* 2. ARTICLES GRID */}
        {gridPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {gridPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onClick={() => handlePostClick(post.id)}
                className="bg-[#0e1424] border border-[#1e293b] hover:border-[#00a8ff]/60 rounded-2xl overflow-hidden flex flex-col justify-between group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 shadow-xl text-left"
              >
                <div>
                  {/* Thumbnail container */}
                  <div className="w-full aspect-[16/10] overflow-hidden relative bg-[#060813]">
                    {!failedImages[post.id] ? (
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={() => setFailedImages(prev => ({ ...prev, [post.id]: true }))}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0e1424] to-[#131b2e] flex items-center justify-center p-6 text-center">
                        <span className="text-xs font-sans font-bold text-[#00a8ff] uppercase tracking-wider">{post.category}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0e1424] via-transparent to-transparent opacity-40" />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7">
                    {/* Quiet unboxed metadata (zero-pill discipline) */}
                    <div className="flex items-center gap-2 text-xs font-sans text-slate-400 mb-3">
                      <span className="text-[#00a8ff] font-bold uppercase tracking-wider">{post.category}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span>{post.date}</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span>{post.readTime || '5 min read'}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-display font-extrabold text-white uppercase leading-snug mb-3 group-hover:text-[#00a8ff] transition-colors">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Bottom Card Action */}
                <div className="px-6 sm:px-7 pb-6 pt-2">
                  <div className="w-full pt-4 border-t border-[#1e293b] flex items-center justify-between text-xs font-bold text-white group-hover:text-[#00a8ff] transition-colors uppercase tracking-wider">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform text-[#00a8ff]" />
                  </div>
                </div>

              </motion.article>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-20 text-center bg-[#0e1424] border border-[#1e293b] rounded-3xl p-8 max-w-xl mx-auto my-12">
            <BookOpen className="w-12 h-12 text-slate-500 mx-auto mb-4" />
            <h3 className="text-xl font-display font-bold text-white uppercase mb-2">No Essays Found</h3>
            <p className="text-sm text-slate-400 font-sans mb-6">
              No articles matched your criteria {searchQuery ? `for "${searchQuery}"` : ''} in the {activeCategory} category.
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-2.5 bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors cursor-pointer"
            >
              Reset Filters &amp; View All
            </button>
          </div>
        )}

        {/* 3. NEWSLETTER STRIP (The Waihenya Dispatch) */}
        <div className="mt-20 lg:mt-28 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0c101d] via-[#11192e] to-[#0c101d] border border-[#1e293b] relative overflow-hidden">
          <div className="max-w-2xl mx-auto text-center relative z-10">
            <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#00a8ff] mb-2 block">
              WEEKLY BLUEPRINT
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white uppercase tracking-tight mb-3">
              THE WAIHENYA DISPATCH
            </h3>
            <p className="text-sm text-slate-300 font-sans leading-relaxed mb-6">
              Join builders, software engineers, and founders receiving honest breakdowns on building scalable AI systems, venture economics, and technical execution.
            </p>

            {newsletterSubscribed ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you! You're subscribed to The Waihenya Dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="w-full bg-[#060813] border border-[#1e293b] rounded-full px-5 py-3 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#00a8ff]"
                />
                <button
                  type="submit"
                  disabled={newsletterSubmitting}
                  className="w-full sm:w-auto px-7 py-3 bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors cursor-pointer shrink-0 disabled:opacity-60"
                >
                  {newsletterSubmitting ? 'Joining...' : 'Subscribe'}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
