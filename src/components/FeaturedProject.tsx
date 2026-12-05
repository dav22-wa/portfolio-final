import { ExternalLink, Terminal } from 'lucide-react';

interface FeaturedProjectProps {
  onNavigate?: (page: string) => void;
}

export function FeaturedProject({ onNavigate }: FeaturedProjectProps) {
  const handleContact = () => {
    if (onNavigate) {
      onNavigate('contact');
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="featured-project" className="py-24 lg:py-32 w-full bg-[#060813] text-[#d4d4d4] border-t border-[#1e293b] relative overflow-hidden">
      
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#e5b927]/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl text-left">
            <span className="section-kicker">FLAGSHIP SYSTEM SPOTLIGHT</span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-white uppercase tracking-tight leading-tight">
              SYNERGY: <span className="text-[#e5b927]">MULTI-AGENT INTELLIGENCE</span> &amp; VISION.
            </h2>
            <p className="text-[#94a3b8] font-sans text-base sm:text-lg leading-relaxed mt-4">
              Instead of static web apps, I architect autonomous systems. SYNERGY is my flagship intelligence platform uniting multi-agent research, edge computer vision for agriculture, and low-latency speech moderation.
            </p>
          </div>
        </div>

        {/* Architecture Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#0e1424] border border-[#1e293b] rounded-3xl p-8 sm:p-12 shadow-2xl relative">
            
            {/* Left Column: User Impact Overview Card */}
            <div className="lg:col-span-6 w-full">
              <div className="bg-[#060813] border border-[#1e293b] rounded-2xl overflow-hidden shadow-2xl">
                
                {/* Card Header */}
                <div className="px-5 py-3.5 bg-[#0a0e1a] border-b border-[#1e293b] flex items-center justify-between">
                  <span className="text-xs font-sans font-semibold text-white">SYNERGY Impact Overview</span>
                  <span className="text-xs font-sans text-[#e5b927] bg-[#e5b927]/10 border border-[#e5b927]/20 px-2.5 py-0.5 rounded-full font-semibold uppercase">
                    Active Platform
                  </span>
                </div>

                {/* Real-World Outcomes */}
                <div className="p-6 text-xs sm:text-sm space-y-4 text-slate-300 font-sans">
                  <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-3">
                    <span>Field Availability</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Works Offline &amp; On Low Bandwidth
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <p className="text-[#e5b927]">• Early crop disease screening protecting smallholder harvests</p>
                    <p className="text-emerald-400">• Real-time voice safety screening for healthier online spaces</p>
                    <p className="text-amber-200">• Fast business knowledge lookup from existing company documents</p>
                  </div>

                  <div className="flex items-center gap-2 text-slate-400 text-xs pt-2 border-t border-slate-800">
                    <Terminal className="w-3.5 h-3.5 text-[#e5b927]" />
                    <span>Designed for Kenyan agricultural cooperatives and growing teams</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Column: Breakdown & Action Buttons */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div>
                <span className="text-xs font-sans font-bold tracking-wider text-[#e5b927] uppercase">
                  REAL-WORLD IMPACT
                </span>
                <h3 className="text-3xl sm:text-4xl font-display font-extrabold text-white uppercase mt-1">
                  BUILT FOR RELIABILITY AND EVERYDAY SPEED.
                </h3>
                <p className="text-sm sm:text-base text-[#94a3b8] mt-3 leading-relaxed">
                  SYNERGY brings together crop health diagnostics, real-time audio safety, and practical business automation in tools anyone can use—even in low-connectivity areas.
                </p>
              </div>

              {/* Stat Counters */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#060813] border border-[#1e293b]">
                  <p className="text-2xl sm:text-3xl font-display font-extrabold text-[#e5b927]">98.4%</p>
                  <p className="text-[11px] text-slate-400 uppercase font-bold mt-1">Blight Detection</p>
                </div>
                <div className="p-4 rounded-xl bg-[#060813] border border-[#1e293b]">
                  <p className="text-2xl sm:text-3xl font-display font-extrabold text-white">Instant</p>
                  <p className="text-[11px] text-slate-400 uppercase font-bold mt-1">Audio Screening</p>
                </div>
                <div className="p-4 rounded-xl bg-[#060813] border border-[#1e293b]">
                  <p className="text-2xl sm:text-3xl font-display font-extrabold text-[#e5b927]">3</p>
                  <p className="text-[11px] text-slate-400 uppercase font-bold mt-1">Active Solutions</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href="https://ai-solution-studio.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 bg-[#e5b927] text-black font-extrabold text-xs uppercase tracking-wider rounded-full hover:bg-white transition-all shadow-[0_0_20px_rgba(229, 185, 39,0.4)] flex items-center gap-2"
                >
                  <span>Launch Live Studio Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  onClick={handleContact}
                  className="px-6 py-3.5 bg-[#131b2e] border border-[#1e293b] text-white font-extrabold text-xs uppercase tracking-wider rounded-full hover:border-[#e5b927] hover:text-[#e5b927] transition-all"
                >
                  Inquire About Custom AI
                </button>
              </div>

            </div>

          </div>

      </div>
    </section>
  );
}
