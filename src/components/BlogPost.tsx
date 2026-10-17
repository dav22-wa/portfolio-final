import React, { useEffect, useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { data } from '../data';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  Calendar, 
  Share2, 
  Copy, 
  Check, 
  ChevronRight, 
  BookOpen, 
  User, 
  CheckCircle2,
  Bookmark,
  MessageCircle
} from 'lucide-react';

interface BlogPostProps {
  postId: string;
  onBack?: () => void;
  onSelectPost?: (postId: string) => void;
  onNavigate?: (page: string) => void;
}

function MarkdownText({ content }: { content: string }) {
  const paragraphs = content.split('\n\n').filter(p => p.trim() !== '');

  return (
    <div className="space-y-6 text-[#cbd5e1] font-sans leading-[1.85] text-base sm:text-lg">
      {paragraphs.map((para, i) => {
        // Code block (fenced with ```)
        if (para.startsWith('```')) {
          const lines = para.split('\n');
          const codeContent = lines.slice(1, lines[lines.length - 1].startsWith('```') ? -1 : undefined).join('\n');
          return (
            <div key={i} className="my-6 rounded-2xl bg-[#080c18] border border-[#1e293b] p-5 overflow-x-auto text-sm text-[#38bdf8] font-mono leading-relaxed shadow-inner">
              <pre>{codeContent}</pre>
            </div>
          );
        }
        // H3
        else if (para.startsWith('### ')) {
          return (
            <h3 
              key={i} 
              className="text-xl sm:text-2xl font-display font-extrabold text-white mt-10 mb-4 uppercase tracking-tight pt-4 border-t border-[#1e293b]/50"
            >
              {para.replace('### ', '')}
            </h3>
          );
        } 
        // H2
        else if (para.startsWith('## ')) {
          return (
            <h2 
              key={i} 
              className="text-2xl sm:text-3xl font-display font-extrabold text-white mt-12 mb-5 uppercase tracking-tight pt-6 border-t border-[#1e293b]"
            >
              {para.replace('## ', '')}
            </h2>
          );
        } 
        // Numbered list
        else if (para.match(/^\d+\.\s/)) {
          const items = para.split('\n').filter(it => it.trim() !== '');
          return (
            <ol key={i} className="my-6 space-y-4 pl-0">
              {items.map((item, j) => {
                const cleanItem = item.replace(/^\d+\.\s/, '');
                const formatted = cleanItem
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
                  .replace(/`(.*?)`/g, '<code class="bg-[#131b2e] text-[#00a8ff] px-2 py-0.5 rounded text-sm font-mono border border-[#1e293b]">$1</code>');
                
                return (
                  <li key={j} className="flex items-start gap-3.5 bg-[#0e1424] border border-[#1e293b] rounded-xl p-4 sm:p-5">
                    <span className="w-6 h-6 rounded-full bg-[#00a8ff]/10 border border-[#00a8ff]/30 text-[#00a8ff] font-sans font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {j + 1}
                    </span>
                    <div 
                      className="text-[#cbd5e1] text-sm sm:text-base leading-relaxed flex-1"
                      dangerouslySetInnerHTML={{ __html: formatted }} 
                    />
                  </li>
                );
              })}
            </ol>
          );
        } 
        // Bullet list
        else if (para.match(/^[-*]\s/)) {
          const items = para.split('\n').filter(it => it.trim() !== '');
          return (
            <ul key={i} className="my-6 space-y-3 pl-2">
              {items.map((item, j) => {
                const cleanItem = item.replace(/^[-*]\s/, '');
                const formatted = cleanItem
                  .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
                  .replace(/`(.*?)`/g, '<code class="bg-[#131b2e] text-[#00a8ff] px-2 py-0.5 rounded text-sm font-mono border border-[#1e293b]">$1</code>');
                
                return (
                  <li key={j} className="flex items-start gap-3 text-sm sm:text-base text-[#cbd5e1]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00a8ff] shrink-0 mt-2.5" />
                    <span dangerouslySetInnerHTML={{ __html: formatted }} />
                  </li>
                );
              })}
            </ul>
          );
        } 
        // Blockquote
        else if (para.startsWith('> ')) {
          return (
            <blockquote 
              key={i} 
              className="my-8 p-6 rounded-2xl bg-[#0b1020] border-l-4 border-[#00a8ff] text-white font-medium italic text-base sm:text-lg"
            >
              {para.replace('> ', '')}
            </blockquote>
          );
        }
        // Standard paragraph
        else {
          const formattedText = para
            .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-bold">$1</strong>')
            .replace(/\*(.*?)\*/g, '<em class="text-[#00a8ff] font-medium">$1</em>')
            .replace(/`(.*?)`/g, '<code class="bg-[#131b2e] text-[#00a8ff] px-2 py-0.5 rounded text-sm font-mono border border-[#1e293b]">$1</code>');
          
          return <p key={i} dangerouslySetInnerHTML={{ __html: formattedText }} className="text-slate-300 leading-[1.85]" />;
        }
      })}
    </div>
  );
}

export function BlogPost({ postId, onBack, onSelectPost, onNavigate }: BlogPostProps) {
  const [copied, setCopied] = useState<boolean>(false);
  const [readingProgress, setReadingProgress] = useState<number>(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [postId]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setReadingProgress(progress);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Resilient post lookup: supports exact ID, numeric aliases, or blog-X format
  const post = useMemo(() => {
    // 1. Direct match by ID
    let found = data.blog.find(p => p.id === postId);
    if (found) return found;

    // 2. Numeric lookup (e.g. "1" -> first post)
    const numericIndex = parseInt(postId, 10);
    if (!isNaN(numericIndex) && numericIndex >= 1 && numericIndex <= data.blog.length) {
      return data.blog[numericIndex - 1];
    }

    // 3. blog-1 format
    if (postId.startsWith('blog-')) {
      const idx = parseInt(postId.replace('blog-', ''), 10);
      if (!isNaN(idx) && idx >= 1 && idx <= data.blog.length) {
        return data.blog[idx - 1];
      }
    }

    // 4. Default to first post if invalid
    return data.blog[0];
  }, [postId]);

  // Current post index
  const currentIndex = useMemo(() => {
    return data.blog.findIndex(p => p.id === post.id);
  }, [post]);

  // Previous & Next posts for navigation
  const prevPost = useMemo(() => {
    if (currentIndex > 0) return data.blog[currentIndex - 1];
    return null;
  }, [currentIndex]);

  const nextPost = useMemo(() => {
    if (currentIndex < data.blog.length - 1) return data.blog[currentIndex + 1];
    return null;
  }, [currentIndex]);

  // Related articles (matching category or remaining)
  const relatedPosts = useMemo(() => {
    return data.blog
      .filter(p => p.id !== post.id)
      .slice(0, 3);
  }, [post]);

  const handleNav = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    } else {
      window.location.assign(`/#${page}`);
    }
  };

  const handleBackToBlog = () => {
    if (onBack) {
      onBack();
    } else {
      window.location.assign('/#blog');
    }
  };

  const handleSelectRelated = (id: string) => {
    if (onSelectPost) {
      onSelectPost(id);
    } else {
      window.location.search = `?post=${id}`;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleShareTwitter = () => {
    const text = encodeURIComponent(`"${post.title}" by @davewaihenya`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const handleShareLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank', 'noopener,noreferrer');
  };

  const handleShareWhatsApp = () => {
    const text = encodeURIComponent(`Read this essay by Dave Waihenya: "${post.title}" ${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-[#060813] text-[#d4d4d4]">
        <Navbar currentPage="blog" onNavigate={handleNav} />
        <div className="flex-1 flex flex-col justify-center items-center mt-28 px-4 text-center">
          <BookOpen className="w-12 h-12 text-[#00a8ff] mb-4" />
          <h1 className="text-3xl font-display font-bold text-white uppercase mb-4">Essay Not Found</h1>
          <p className="text-sm text-slate-400 mb-6">The article you were looking for could not be located.</p>
          <button 
            onClick={handleBackToBlog} 
            className="px-6 py-2.5 bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors cursor-pointer"
          >
            ← Return to All Essays
          </button>
        </div>
        <Footer onNavigate={handleNav} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#060813] text-[#d4d4d4] flex flex-col selection:bg-[#00a8ff] selection:text-black">
      {/* Editorial Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-[#00a8ff] z-50 transition-all duration-100 ease-out shadow-[0_0_8px_rgba(0,168,255,0.8)]"
        style={{ width: `${readingProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(readingProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      />

      <Navbar currentPage="blog" onNavigate={handleNav} />
      
      <main className="flex-1 mt-28 sm:mt-32 pb-24">
        <article className="max-w-4xl mx-auto px-6 lg:px-8">
          
          {/* Top Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-slate-400">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => handleNav('home')} 
                className="hover:text-white transition-colors cursor-pointer"
              >
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <button 
                onClick={handleBackToBlog} 
                className="hover:text-[#00a8ff] transition-colors cursor-pointer"
              >
                Essays
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
              <span className="text-slate-300 truncate max-w-[180px] sm:max-w-xs">{post.category}</span>
            </div>

            <button
              onClick={handleBackToBlog}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#94a3b8] hover:text-[#00a8ff] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to all essays</span>
            </button>
          </nav>

          {/* Article Header */}
          <motion.header
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            {/* Unboxed Metadata (Zero-pill discipline) */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-sans text-slate-400 mb-4">
              <span className="text-[#00a8ff] font-bold uppercase tracking-wider">{post.category}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                {post.date}
              </span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                {post.readTime || '5 min read'}
              </span>
            </div>

            {/* Giant Prominent Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold text-white leading-[1.08] uppercase tracking-tight mb-6">
              {post.title}
            </h1>

            {/* Author Attribution Card */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 border-y border-[#1e293b]">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#1e293b] bg-[#0e1424] shrink-0">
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
                  <div className="text-sm font-bold text-white uppercase font-sans">
                    David Waihenya
                  </div>
                  <div className="text-xs text-[#94a3b8] font-sans">
                    {post.authorRole || 'First Class CS · Mozilla Challenge Winner · AI Systems Builder'}
                  </div>
                </div>
              </div>

              {/* Social Share Buttons */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-sans mr-1 hidden sm:inline">Share:</span>
                
                <button
                  onClick={handleCopyLink}
                  title="Copy Link"
                  className="p-2 rounded-lg bg-[#0e1424] border border-[#1e293b] text-slate-400 hover:text-white hover:border-[#00a8ff] transition-all cursor-pointer relative"
                  aria-label="Copy link"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  {copied && (
                    <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-[10px] font-bold py-0.5 px-2 rounded whitespace-nowrap shadow-md">
                      Copied!
                    </span>
                  )}
                </button>

                <button
                  onClick={handleShareTwitter}
                  title="Share on X"
                  className="p-2 rounded-lg bg-[#0e1424] border border-[#1e293b] text-slate-400 hover:text-[#00a8ff] hover:border-[#00a8ff] transition-all cursor-pointer"
                  aria-label="Share on X"
                >
                  <span className="text-xs font-bold leading-none">𝕏</span>
                </button>

                <button
                  onClick={handleShareLinkedIn}
                  title="Share on LinkedIn"
                  className="p-2 rounded-lg bg-[#0e1424] border border-[#1e293b] text-slate-400 hover:text-[#00a8ff] hover:border-[#00a8ff] transition-all cursor-pointer"
                  aria-label="Share on LinkedIn"
                >
                  <span className="text-xs font-bold leading-none">in</span>
                </button>

                <button
                  onClick={handleShareWhatsApp}
                  title="Share on WhatsApp"
                  className="p-2 rounded-lg bg-[#0e1424] border border-[#1e293b] text-slate-400 hover:text-emerald-400 hover:border-emerald-500 transition-all cursor-pointer"
                  aria-label="Share on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.header>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="w-full aspect-[16/9] mb-10 overflow-hidden bg-[#0e1424] rounded-3xl border border-[#1e293b] shadow-2xl relative"
          >
            <img 
              src={post.image} 
              alt={post.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              onError={(e) => {
                const target = e.currentTarget;
                target.src = "/assets/hero.jpeg";
              }}
            />
          </motion.div>

          {/* Article Core Body */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="bg-[#0e1424] p-8 sm:p-12 lg:p-16 border border-[#1e293b] rounded-3xl shadow-2xl"
          >
            {/* Executive Summary / Lead Quote */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#080c18] border-l-4 border-[#00a8ff] mb-10 text-base sm:text-lg font-sans text-white font-medium leading-relaxed italic shadow-inner">
              "{post.excerpt}"
            </div>
            
            {/* Rendered Markdown Body */}
            <MarkdownText content={post.content} />
            
            {/* Author Sign-off Box */}
            <div className="mt-14 pt-10 border-t border-[#1e293b] flex flex-col sm:flex-row items-center gap-6 text-left bg-[#080c18] p-6 sm:p-8 rounded-2xl">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#1e293b] bg-slate-800 shrink-0">
                <img 
                  src="/assets/about.jpeg" 
                  alt="David Waihenya" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = "/assets/hero.jpeg";
                  }}
                />
              </div>
              <div className="flex-1">
                <h4 className="text-base font-display font-extrabold text-white uppercase">Written by David Waihenya</h4>
                <p className="text-xs text-slate-400 font-sans mt-1 leading-relaxed">
                  First Class Honours CS graduate from the University of Embu, global Mozilla Responsible Computing Challenge Winner 2024, and founder of Davamos Tech and AI Solution Studio.
                </p>
              </div>
              <button
                onClick={() => handleNav('story')}
                className="px-5 py-2.5 bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors cursor-pointer shrink-0"
              >
                My Full Story
              </button>
            </div>

            {/* Bottom Actions & Copy */}
            <div className="mt-8 pt-6 border-t border-[#1e293b] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-wider">
              <button 
                onClick={handleBackToBlog} 
                className="text-[#94a3b8] hover:text-[#00a8ff] transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to All Essays</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="text-slate-400 font-normal">Found this valuable?</span>
                <button
                  onClick={handleCopyLink}
                  className="text-[#00a8ff] hover:text-white transition-colors cursor-pointer flex items-center gap-1"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Essay</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Previous / Next Article Navigation */}
          {(prevPost || nextPost) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
              {prevPost ? (
                <div 
                  onClick={() => handleSelectRelated(prevPost.id)}
                  className="p-5 rounded-2xl bg-[#0e1424] border border-[#1e293b] hover:border-[#00a8ff]/60 transition-all cursor-pointer group text-left"
                >
                  <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1 mb-1 group-hover:text-[#00a8ff]">
                    <ArrowLeft className="w-3 h-3" /> Previous Essay
                  </span>
                  <h5 className="font-display font-bold text-base text-white uppercase line-clamp-2 group-hover:text-[#00a8ff] transition-colors">
                    {prevPost.title}
                  </h5>
                </div>
              ) : <div />}

              {nextPost ? (
                <div 
                  onClick={() => handleSelectRelated(nextPost.id)}
                  className="p-5 rounded-2xl bg-[#0e1424] border border-[#1e293b] hover:border-[#00a8ff]/60 transition-all cursor-pointer group text-right sm:text-right"
                >
                  <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-slate-500 flex items-center justify-end gap-1 mb-1 group-hover:text-[#00a8ff]">
                    Next Essay <ArrowRight className="w-3 h-3" />
                  </span>
                  <h5 className="font-display font-bold text-base text-white uppercase line-clamp-2 group-hover:text-[#00a8ff] transition-colors">
                    {nextPost.title}
                  </h5>
                </div>
              ) : <div />}
            </div>
          )}

          {/* Related Field Notes Section */}
          {relatedPosts.length > 0 && (
            <section className="mt-20 pt-16 border-t border-[#1e293b] text-left">
              <div className="mb-8">
                <span className="text-xs font-sans font-bold uppercase tracking-wider text-[#00a8ff] mb-1 block">
                  CONTINUE READING
                </span>
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white uppercase tracking-tight">
                  Related Field Notes &amp; Essays
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedPosts.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => handleSelectRelated(rel.id)}
                    className="bg-[#0e1424] border border-[#1e293b] hover:border-[#00a8ff]/60 rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-black relative">
                        <img 
                          src={rel.image} 
                          alt={rel.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src = "/assets/hero.jpeg";
                          }}
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-center gap-2 text-xs font-sans text-slate-400 mb-2">
                          <span className="text-[#00a8ff] font-bold uppercase tracking-wider">{rel.category}</span>
                          <span>·</span>
                          <span>{rel.readTime || '5 min read'}</span>
                        </div>
                        <h4 className="font-display font-bold text-base text-white uppercase leading-snug group-hover:text-[#00a8ff] transition-colors line-clamp-2">
                          {rel.title}
                        </h4>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#00a8ff] group-hover:text-white transition-colors flex items-center gap-1">
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </article>
      </main>
      
      <Footer onNavigate={handleNav} />
    </div>
  );
}
