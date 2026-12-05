import React, { useEffect, useState } from 'react';
import { ArrowUp, Github, Linkedin, Twitter, Mail, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppUrl } from '../utils/inquiry';

interface FooterProps {
  onNavigate?: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (page: string) => {
    if (onNavigate) {
      onNavigate(page);
    } else {
      const el = document.getElementById(page);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer className="bg-[#04060d] border-t border-[#1e293b] relative pt-20 pb-12 overflow-hidden text-[#d4d4d4]">
        
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          
          {/* Top Footer Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-[#1e293b]">
            
            {/* Column 1: Explore (3 cols) */}
            <div className="col-span-1 lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#00a8ff] mb-4">
                Explore
              </h4>
              <ul className="space-y-3 text-xs font-bold uppercase tracking-wider text-[#94a3b8]">
                <li>
                  <button onClick={() => handleLinkClick('projects')} className="hover:text-white transition-colors cursor-pointer">
                    Projects
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('blog')} className="hover:text-white transition-colors cursor-pointer">
                    Blog
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('book')} className="hover:text-white transition-colors cursor-pointer">
                    Books
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('speaking')} className="hover:text-white transition-colors cursor-pointer">
                    Events
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 2: Ventures & Labs (3 cols) */}
            <div className="col-span-1 lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#00a8ff] mb-4">
                Ventures &amp; Labs
              </h4>
              <ul className="space-y-3 text-xs font-bold uppercase tracking-wider text-[#94a3b8]">
                <li>
                  <button onClick={() => handleLinkClick('what-i-do')} className="hover:text-white transition-colors cursor-pointer">
                    AI Solution Studio
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('what-i-do')} className="hover:text-white transition-colors cursor-pointer">
                    Davamos Tech
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('what-i-do')} className="hover:text-white transition-colors cursor-pointer">
                    Mozilla Agtech Lab
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('foundation')} className="hover:text-white transition-colors cursor-pointer text-[#00a8ff]">
                    Waihenya Foundation
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Company (3 cols) */}
            <div className="col-span-1 lg:col-span-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#00a8ff] mb-4">
                Company
              </h4>
              <ul className="space-y-3 text-xs font-bold uppercase tracking-wider text-[#94a3b8]">
                <li>
                  <button onClick={() => handleLinkClick('story')} className="hover:text-white transition-colors cursor-pointer">
                    About
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('what-i-do')} className="hover:text-white transition-colors cursor-pointer">
                    Ventures
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('careers')} className="hover:text-white transition-colors cursor-pointer">
                    Careers
                  </button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick('testimonials')} className="hover:text-white transition-colors cursor-pointer">
                    Testimonials
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 4: Social Icons (3 cols) */}
            <div className="col-span-1 lg:col-span-3 flex flex-col justify-start">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <a 
                  href="https://x.com/waihenya_david" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-full bg-[#0e1424] border border-[#1e293b] text-slate-300 hover:text-[#00a8ff] hover:border-[#00a8ff] flex items-center justify-center transition-all hover:-translate-y-0.5"
                  aria-label="X (Twitter)"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://github.com/dav22-wa" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-full bg-[#0e1424] border border-[#1e293b] text-slate-300 hover:text-[#00a8ff] hover:border-[#00a8ff] flex items-center justify-center transition-all hover:-translate-y-0.5"
                  aria-label="GitHub"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/david-waihenya" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded-full bg-[#0e1424] border border-[#1e293b] text-slate-300 hover:text-[#00a8ff] hover:border-[#00a8ff] flex items-center justify-center transition-all hover:-translate-y-0.5"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a 
                  href="mailto:davidwaihenya254@gmail.com" 
                  className="w-8 h-8 rounded-full bg-[#0e1424] border border-[#1e293b] text-slate-300 hover:text-[#00a8ff] hover:border-[#00a8ff] flex items-center justify-center transition-all hover:-translate-y-0.5"
                  aria-label="Email"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
              </div>

              <p className="text-xs text-slate-400 font-sans">
                Join the movement of African developers building real systems.
              </p>
            </div>

          </div>

          {/* Bottom Bar: Copyright & Terms */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#94a3b8] gap-4">
            <p>
              © {new Date().getFullYear()} David Waihenya · AI Developer &amp; Systems Builder. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <button onClick={() => setLegalModal('privacy')} className="hover:text-white transition-colors cursor-pointer">
                Privacy Policy
              </button>
              <span>·</span>
              <button onClick={() => setLegalModal('terms')} className="hover:text-white transition-colors cursor-pointer">
                Terms &amp; Conditions
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Legal Policy Modal */}
      <AnimatePresence>
        {legalModal && (
          <div
            className="fixed inset-0 z-[220] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setLegalModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#0c101d] border border-[#1e293b] rounded-2xl p-6 sm:p-8 shadow-2xl text-left"
            >
              <button
                onClick={() => setLegalModal(null)}
                aria-label="Close legal notice"
                className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-xs font-bold uppercase tracking-wider text-[#00a8ff] mb-2">
                {legalModal === 'privacy' ? 'Privacy Notice' : 'Terms of Use'}
              </p>
              <h3 className="font-display font-extrabold text-2xl text-white uppercase tracking-tight mb-4">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>

              {legalModal === 'privacy' ? (
                <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <p>
                    Details submitted through contact, speaking, foundation, or newsletter forms on this site (such as your name, email address, and project notes) are used solely to respond to your inquiry or share updates you requested.
                  </p>
                  <p>
                    We do not sell, rent, or trade your information to third parties or advertisers.
                  </p>
                  <p>
                    To update or remove your details at any time, write to{' '}
                    <a href="mailto:davidwaihenya254@gmail.com" className="text-[#00a8ff] hover:underline">
                      davidwaihenya254@gmail.com
                    </a>.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  <p>
                    All articles, playbooks, case descriptions, and brand materials published on this website belong to David Waihenya and respective ventures unless otherwise stated.
                  </p>
                  <p>
                    Project estimates, speaking availability, and book orders arranged through the site are confirmed directly in writing prior to any commitment.
                  </p>
                  <p>
                    Questions about partnerships, licensing, or permissions can be sent to{' '}
                    <a href="mailto:davidwaihenya254@gmail.com" className="text-[#00a8ff] hover:underline">
                      davidwaihenya254@gmail.com
                    </a>.
                  </p>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-[#1e293b] flex justify-end">
                <button
                  onClick={() => setLegalModal(null)}
                  className="px-6 py-2.5 bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Quick WhatsApp & Scroll-to-Top Controls */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        <a
          href={buildWhatsAppUrl("Hi David, I visited your website and would like to connect.")}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0e1424] border border-[#00a8ff]/50 text-white hover:bg-[#00a8ff] hover:text-black shadow-2xl transition-all hover:-translate-y-0.5 text-xs font-bold uppercase tracking-wider"
          aria-label="Chat with David on WhatsApp"
        >
          <MessageCircle className="w-4 h-4 text-[#00a8ff] group-hover:text-black transition-colors" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <button
          onClick={scrollToTop}
          className={`w-11 h-11 bg-[#0e1424] text-white border border-[#1e293b] rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:border-[#00a8ff] hover:text-[#00a8ff] hover:-translate-y-1 cursor-pointer ${
            showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
          }`}
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </>
  );
}
