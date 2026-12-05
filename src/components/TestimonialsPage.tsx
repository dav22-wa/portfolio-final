import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle2,
  ArrowRight,
  Clock,
  MessageSquarePlus,
  Building2,
  Mic,
  Cpu,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ContactPrefill } from './Contact';
import { submitInquiry } from '../utils/inquiry';

export function TestimonialsPage({
  onNavigate,
}: {
  onNavigate?: (page: string, prefill?: ContactPrefill) => void;
}) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'subscribed'>('idle');
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [feedbackForm, setFeedbackForm] = useState({
    name: '',
    email: '',
    roleCompany: '',
    quote: '',
  });
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus('submitting');
    const result = await submitInquiry({
      type: 'newsletter',
      email: newsletterEmail,
      subject: 'Testimonials Page Newsletter Signup',
    });
    if (result.ok) {
      setNewsletterStatus('subscribed');
      setNewsletterEmail('');
      setTimeout(() => {
        setNewsletterStatus('idle');
      }, 5000);
    } else {
      setNewsletterStatus('idle');
    }
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackForm.name.trim() || !feedbackForm.email.trim() || !feedbackForm.quote.trim()) return;
    setFeedbackStatus('submitting');
    const result = await submitInquiry({
      type: 'testimonial',
      name: feedbackForm.name,
      email: feedbackForm.email,
      subject: `Client Story Submission: ${feedbackForm.roleCompany || feedbackForm.name}`,
      message: feedbackForm.quote,
      details: { roleCompany: feedbackForm.roleCompany },
    });
    if (result.ok) {
      setFeedbackStatus('submitted');
      setFeedbackForm({ name: '', email: '', roleCompany: '', quote: '' });
    } else {
      setFeedbackStatus('idle');
    }
  };

  const upcomingCategories = [
    {
      icon: Cpu,
      title: 'AI & Business Automation',
      description: 'Verified outcomes from businesses automating customer inquiries, documents, and daily workflows.',
    },
    {
      icon: Building2,
      title: 'Websites & Software Delivery',
      description: 'Client stories from organizations launching fast, dependable web platforms with Davamos Tech.',
    },
    {
      icon: Mic,
      title: 'Speaking & Mentorship',
      description: 'Feedback from event organizers, university audiences, and young builders across Kenya.',
    },
  ];

  return (
    <div className="w-full bg-[#060813] text-[#d4d4d4] pt-24 min-h-screen flex flex-col">
      {/* 1. COMING SOON HERO SECTION */}
      <section className="relative w-full py-20 lg:py-28 border-b border-[#1e293b] overflow-hidden flex-1 flex items-center">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#00a8ff]/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#38bdf8]/5 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 w-full relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00a8ff]/10 border border-[#00a8ff]/30 text-[#00a8ff] text-xs font-bold uppercase tracking-wider mb-6">
              <Clock className="w-3.5 h-3.5" />
              <span>Coming Soon</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[1.04] mb-5">
              CLIENT TESTIMONIALS <br />
              <span className="text-[#00a8ff]">ARE COMING SOON.</span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-[#94a3b8] font-sans leading-relaxed max-w-2xl mx-auto mb-9">
              We are currently gathering verified feedback, real outcomes, and stories from businesses, event organizers, and builders we have worked with. Check back soon as they go live.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => {
                  setFeedbackStatus('idle');
                  setIsFeedbackModalOpen(true);
                }}
                className="px-8 py-4 rounded-full bg-[#00a8ff] hover:bg-white text-black font-extrabold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-2 shadow-xl"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Share Your Experience</span>
              </button>

              <button
                onClick={() => onNavigate && onNavigate('contact')}
                className="px-8 py-4 rounded-full bg-[#0e1424] hover:bg-[#131b2e] border border-[#1e293b] hover:border-[#00a8ff] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-2"
              >
                <span>Work With Dave</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Upcoming Categories Preview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 lg:mt-20">
            {upcomingCategories.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-7 rounded-2xl bg-[#0c101d] border border-[#1e293b] text-left flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#00a8ff]/10 border border-[#00a8ff]/30 flex items-center justify-center text-[#00a8ff]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#00a8ff] bg-[#00a8ff]/10 px-2.5 py-1 rounded">
                        Coming Soon
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-lg text-white uppercase tracking-tight mb-2">
                      {item.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#94a3b8] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. BOTTOM NEWSLETTER STRIP */}
      <section className="w-full bg-[#04060d] border-t border-[#1e293b] py-14">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="shrink-0">
                <BrandLogo size="lg" showWordmark={false} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white uppercase tracking-tight">
                  THE WAIHENYA METHOD
                </h3>
                <p className="text-xs sm:text-sm text-[#94a3b8]">
                  Practical notes on building software, AI tools, and ventures that matter.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleNewsletterSubmit}
              className="w-full lg:w-auto flex flex-col sm:flex-row gap-3 max-w-md"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="px-4 py-3 bg-[#0c101d] border border-[#1e293b] rounded-lg text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-[#00a8ff] flex-1 min-w-[240px]"
              />
              <button
                type="submit"
                disabled={newsletterStatus === 'submitting'}
                className="px-6 py-3 rounded-lg bg-[#00a8ff] hover:bg-[#0284c7] text-black font-bold text-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer shadow-md disabled:opacity-60"
              >
                {newsletterStatus === 'subscribed'
                  ? 'Subscribed!'
                  : newsletterStatus === 'submitting'
                  ? 'Joining...'
                  : 'Subscribe for Free'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 3. SHARE YOUR EXPERIENCE MODAL */}
      <AnimatePresence>
        {isFeedbackModalOpen && (
          <div
            className="fixed inset-0 z-[300] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setIsFeedbackModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0c101d] border border-[#1e293b] rounded-2xl w-full max-w-lg p-6 sm:p-8 shadow-2xl relative text-left"
            >
              <button
                onClick={() => setIsFeedbackModalOpen(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <p className="text-xs font-bold uppercase tracking-wider text-[#00a8ff] mb-2">
                Client &amp; Community Feedback
              </p>
              <h3 className="font-display font-extrabold text-2xl text-white uppercase tracking-tight mb-2">
                Share Your Experience
              </h3>
              <p className="text-xs text-[#94a3b8] mb-5">
                Worked with David Waihenya, Davamos Tech, or AI Solution Studio? Share your feedback to be featured when testimonials launch.
              </p>

              {feedbackStatus === 'submitted' ? (
                <div className="py-8 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#00a8ff] mx-auto" />
                  <h4 className="text-lg font-bold text-white uppercase">Thank You for Sharing</h4>
                  <p className="text-xs text-slate-300">
                    Your testimonial has been sent to David for review.
                  </p>
                  <button
                    onClick={() => setIsFeedbackModalOpen(false)}
                    className="mt-2 px-6 py-2.5 bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={feedbackForm.name}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, name: e.target.value })}
                      className="w-full bg-[#060813] border border-[#1e293b] focus:border-[#00a8ff] rounded-xl px-4 py-2.5 text-xs text-white outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your Email"
                      value={feedbackForm.email}
                      onChange={(e) => setFeedbackForm({ ...feedbackForm, email: e.target.value })}
                      className="w-full bg-[#060813] border border-[#1e293b] focus:border-[#00a8ff] rounded-xl px-4 py-2.5 text-xs text-white outline-none"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Role & Company / Organization"
                    value={feedbackForm.roleCompany}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, roleCompany: e.target.value })}
                    className="w-full bg-[#060813] border border-[#1e293b] focus:border-[#00a8ff] rounded-xl px-4 py-2.5 text-xs text-white outline-none"
                  />
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe the project or mentorship impact in your own words..."
                    value={feedbackForm.quote}
                    onChange={(e) => setFeedbackForm({ ...feedbackForm, quote: e.target.value })}
                    className="w-full bg-[#060813] border border-[#1e293b] focus:border-[#00a8ff] rounded-xl px-4 py-2.5 text-xs text-white outline-none resize-none"
                  />
                  <button
                    type="submit"
                    disabled={feedbackStatus === 'submitting'}
                    className="w-full py-3.5 bg-[#00a8ff] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {feedbackStatus === 'submitting' ? 'Submitting...' : 'Submit Your Story'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
