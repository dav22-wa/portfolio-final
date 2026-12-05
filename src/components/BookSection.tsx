import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  ArrowRight, 
  X, 
  Cpu
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { ContactPrefill } from './Contact';
import { submitInquiry } from '../utils/inquiry';

export function BookSection({
  isDedicatedPage = true,
  onNavigate,
}: {
  isDedicatedPage?: boolean;
  onNavigate?: (page: string, prefill?: ContactPrefill) => void;
}) {
  const [selectedBook, setSelectedBook] = useState<'book2' | 'book3' | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'subscribed'>('idle');

  const openBookModal = (bookKey: 'book2' | 'book3') => {
    setSelectedBook(bookKey);
  };

  const currentTheme = {
    book2: {
      coverBg: 'bg-gradient-to-br from-[#0c1222] via-[#0f172a] to-[#030712]',
      spineBg: 'bg-gradient-to-r from-[#030712] via-[#0c1222] to-[#1e293b]',
      borderColor: 'border-[#00a8ff]/40',
      titleColor: 'text-white',
      subtitleColor: 'text-[#38bdf8]',
      eyebrowColor: 'text-[#00a8ff]',
      accentHex: '#00a8ff',
      iconBg: 'bg-[#00a8ff]/10 text-[#00a8ff] border-[#00a8ff]/40',
      glowColor: 'bg-[#00a8ff]/30',
      buttonHover: 'hover:bg-[#00a8ff]'
    }
  };

  interface BookItem {
    id: 'book2' | 'book3';
    eyebrow: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    description: string;
    badgeText: string;
    title: string;
    subtitle: string;
    quote?: string;
    coverImage?: string;
    author: string;
    tag: string;
    accentHex: string;
    chapters: { num: string; title: string; summary: string }[];
  }

  const booksData: Record<'book2' | 'book3', BookItem> = {
    book2: {
      id: 'book2',
      eyebrow: 'THE AI BUSINESS PLAYBOOK FOR AFRICA',
      headlinePrefix: 'HOW YOUNG BUILDERS CAN USE APPLIED AI TO ',
      headlineEmphasis: 'SOLVE REAL BUSINESS PROBLEMS',
      description: 'Stop building generic demo apps. This practical manual helps African builders spot real operational bottlenecks in agriculture, retail, logistics, and finance—and create smart AI tools and automated workflows that businesses gladly pay for.',
      badgeText: 'AI BUSINESS PLAYBOOK',
      title: 'THE AI BUSINESS PLAYBOOK FOR AFRICA',
      subtitle: 'How Young Builders Can Use AI to Solve Real Business Problems',
      author: 'DAVE WAIHENYA',
      tag: 'Applied AI Builder · Winner Mozilla Challenge · AI Solution Studio',
      accentHex: currentTheme.book2.accentHex,
      chapters: [
        { num: '01', title: 'The African AI Reality: Pain Over Vanity', summary: 'Why imported demo solutions fail in emerging markets and how to find high-impact local problems.' },
        { num: '02', title: 'Practical AI for Real-World Conditions', summary: 'Building smart crop and field tools that handle dust, low light, and imperfect everyday photos.' },
        { num: '03', title: 'Offline-First AI: Eliminating High Server Bills', summary: 'Running helpful AI tools directly on affordable phones and local devices without costly dollar-priced cloud bills.' },
        { num: '04', title: 'Real Impact in Agriculture & Logistics', summary: 'Real-world case studies: early potato blight detection and automated weighbridge transit tracking.' },
        { num: '05', title: 'Business Automation That Saves Hours', summary: 'Building automatic audit trails, instant document reading, and 24/7 WhatsApp customer booking.' },
        { num: '06', title: 'Privacy, Trust & The Mozilla Framework', summary: 'Keeping customer data safe, reducing bias across local languages, and building AI communities trust.' },
        { num: '07', title: 'Pricing & Packaging AI Solutions for African Enterprises', summary: 'How to pitch decision-makers, structure pilot agreements, and guarantee measurable revenue and cost savings.' },
        { num: '08', title: 'The New Generation of Builders: Leading the Continent’s AI Wave', summary: 'From passive technology consumption to active creation: why African builders will lead the next wave.' }
      ]
    },
    book3: {
      id: 'book3',
      eyebrow: 'WHY ARE WE SELLING OUR TIME?',
      headlinePrefix: 'RETHINKING WORK, MONEY, FREEDOM AND ',
      headlineEmphasis: 'THE LIFE WE ARE TRADING AWAY',
      description: 'Your time is your life. Spend it accordingly. An honest, deeply reflective manifesto challenging the default trade of irreplaceable years for fixed paychecks—and a practical framework for reclaiming ownership through leverage, scalable systems, and intentional living.',
      badgeText: 'NEW RELEASE · TIME & FREEDOM',
      title: 'WHY ARE WE SELLING OUR TIME?',
      subtitle: 'Rethinking Work, Money, Freedom and the Life We Are Trading Away',
      quote: 'Your Time is Your Life. Spend it Accordingly.',
      coverImage: '/assets/aistudio/h_7f6d673a.jpg',
      author: 'DAVID WAIHENYA',
      tag: 'Author · AI Systems Builder · Founder, Davamos Tech',
      accentHex: '#00a8ff',
      chapters: [
        { num: '01', title: 'The Silent Transaction: Hours for Survival', summary: 'Examining the unspoken contract that turns our sharpest years into someone else’s recurring schedule.' },
        { num: '02', title: 'The Illusion of the Safe Paycheck', summary: 'Why trading time linearly caps both your income and your autonomy—and how inflation quietly erodes fixed wages.' },
        { num: '03', title: 'What Money Actually Buys: Sovereignty Over Stuff', summary: 'Reframing wealth not as luxury consumption, but as full ownership of your mornings, energy, and choices.' },
        { num: '04', title: 'The Leverage Shift: Products, Systems & Capital', summary: 'Moving from manual effort to repeatable assets—products, systems, and processes that create value while you sleep.' },
        { num: '05', title: 'Breaking the Busyness Trap', summary: 'Separating motion from progress so your best creative hours go toward assets you actually own.' },
        { num: '06', title: 'Escaping Golden Handcuffs in Emerging Markets', summary: 'Practical strategies for young builders and professionals in Kenya and beyond to transition safely from employment to ownership.' },
        { num: '07', title: 'Designing a Life You Don’t Need to Escape From', summary: 'Structuring daily work around deep craft, meaningful relationships, health, and purpose rather than burnout.' },
        { num: '08', title: 'The Final Audit: Spend Your Life Accordingly', summary: 'A clear personal compass for measuring every commitment against the one asset you can never earn back.' }
      ]
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus('submitting');
    const result = await submitInquiry({
      type: 'newsletter',
      email: newsletterEmail,
      subject: 'Book Page Newsletter Signup',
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

  return (
    <div className="w-full bg-[#060813] text-[#d4d4d4] pt-24 min-h-screen">
      
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[480px] lg:min-h-[560px] flex items-center border-b border-[#1e293b] overflow-hidden">
        {/* Background Image: Author at workspace with warm ambient lighting */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/about.jpeg"
            alt="Dave Waihenya Books & Engineering Workspace"
            className="w-full h-full object-cover object-[center_35%] filter brightness-[0.40] contrast-[1.15]"
          />
          {/* Subtle directional gradients for readable typography */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#060813] via-[#060813]/85 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060813] via-transparent to-black/60" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-12 py-16 lg:py-24 w-full">
          <div className="max-w-3xl">
            {/* Eyebrow */}
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#00a8ff] mb-3">
              BOOKS &amp; PRACTICAL PLAYBOOKS
            </p>

            {/* Headline */}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white uppercase tracking-tight leading-[1.04] mb-5">
              ROADMAPS FOR <br />
              <span className="text-[#00a8ff]">THE NEXT GENERATION.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base md:text-lg text-[#cbd5e1] font-sans leading-relaxed max-w-xl">
              Practical playbooks designed to guide African builders and ambitious professionals from raw skills to income, ventures, and lasting freedom.
            </p>
          </div>
        </div>
      </section>

      {/* 2. BOOK 2 SECTION: "THE AI BUSINESS PLAYBOOK FOR AFRICA" (Left: Bold Text & Buy button, Right: 3D Hardcover with Warm Bokeh Background) */}
      <section className="relative w-full py-20 lg:py-32 border-b border-[#1e293b] overflow-hidden bg-[#060813]">
        {/* Warm Cyan/Indigo Bokeh circles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/4 left-1/3 w-[350px] h-[350px] rounded-full bg-[#38bdf8]/10 blur-[120px]" />
          <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] rounded-full bg-[#00a8ff]/10 blur-[140px]" />
          <div className="absolute -bottom-10 left-10 w-[250px] h-[250px] rounded-full bg-[#6366f1]/10 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Eyebrow, Giant Condensed Headline, Description, Pill Buy Button */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              {/* Eyebrow */}
              <p className={`text-xs sm:text-sm font-black uppercase tracking-widest ${currentTheme.book2.eyebrowColor} mb-4 transition-colors`}>
                {booksData.book2.eyebrow}
              </p>

              {/* White Headline */}
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-white/90 uppercase tracking-tight leading-tight mb-4">
                {booksData.book2.headlinePrefix} <br className="hidden sm:inline" />
                <span className="text-white font-black">{booksData.book2.headlineEmphasis}</span>
              </h2>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#94a3b8] font-sans leading-relaxed max-w-2xl mb-8">
                {booksData.book2.description}
              </p>

              {/* White Pill Button: "Buy the Book" */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openBookModal('book2')}
                  className={`px-8 py-3.5 rounded-full bg-white text-black font-display font-extrabold text-sm uppercase tracking-wider ${currentTheme.book2.buttonHover} hover:text-white transition-all duration-300 shadow-xl cursor-pointer`}
                >
                  Buy the Book
                </button>
              </div>
            </div>

            {/* Right Column: 3D Hardcover Book Body (Charcoal Slate Hardcover with CPU icon) */}
            <div className="lg:col-span-5 flex justify-center relative order-1 lg:order-2">
              <div 
                className="relative cursor-pointer group"
                onClick={() => openBookModal('book2')}
              >
                {/* 3D Hardcover Book Body */}
                <div className="relative perspective-[1200px]">
                  {/* Ground Shadow */}
                  <div className={`absolute -bottom-8 left-1/2 -translate-x-1/2 w-[260px] h-[30px] bg-black/90 rounded-full blur-xl group-hover:scale-110 ${currentTheme.book2.glowColor} transition-all duration-500`} />

                  {/* Book 3D Box */}
                  <div 
                    className="relative w-[280px] sm:w-[320px] h-[430px] sm:h-[480px] transition-transform duration-500 ease-out transform group-hover:rotate-y-[10deg] group-hover:rotate-x-[4deg] group-hover:-translate-y-3"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Spine */}
                    <div 
                      className={`absolute left-0 top-0 bottom-0 w-[36px] ${currentTheme.book2.spineBg} border-y border-l border-white/10 flex flex-col justify-between py-6 px-1 text-center shadow-2xl rounded-l-sm`}
                      style={{
                        transform: 'rotateY(-90deg) translateZ(18px)',
                        transformOrigin: 'left center'
                      }}
                    >
                      <span className="text-[9px] font-sans font-bold tracking-wider text-[#38bdf8] uppercase rotate-90 origin-center translate-y-6">
                        WAIHENYA
                      </span>
                      <span className="text-[10px] font-display font-black tracking-widest text-white uppercase rotate-90 origin-center truncate w-[270px] translate-y-12">
                        THE AI BUSINESS PLAYBOOK FOR AFRICA
                      </span>
                      <div className="w-5 h-5 mx-auto rounded bg-black/50 border border-white/20 flex items-center justify-center">
                        <Cpu className="w-3 h-3 text-[#38bdf8]" />
                      </div>
                    </div>

                    {/* Front Cover */}
                    <div className={`absolute inset-0 ${currentTheme.book2.coverBg} border ${currentTheme.book2.borderColor} rounded-r-md rounded-l-xs shadow-[25px_25px_60px_rgba(0,0,0,0.9)] p-7 flex flex-col justify-between overflow-hidden transition-colors duration-500`}>
                      {/* Subtle Grid Texture */}
                      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
                      
                      {/* Top Growth Graphic Icon */}
                      <div className="relative z-10 flex justify-center pt-2">
                        <div className={`w-12 h-12 rounded-xl ${currentTheme.book2.iconBg} flex items-center justify-center shadow-inner`}>
                          <Cpu className="w-6 h-6 stroke-[2.5]" />
                        </div>
                      </div>

                      {/* Giant Condensed White Title */}
                      <div className="relative z-10 text-center my-auto">
                        <h3 className={`font-display font-black text-3xl sm:text-4xl lg:text-[40px] ${currentTheme.book2.titleColor} tracking-tight leading-[0.90] uppercase drop-shadow-md`}>
                          THE AI <br />
                          BUSINESS <br />
                          PLAYBOOK <br />
                          FOR AFRICA
                        </h3>

                        {/* Subtitle */}
                        <p className={`text-[10px] sm:text-[10.5px] font-sans font-bold ${currentTheme.book2.subtitleColor} tracking-tight leading-snug max-w-[230px] mx-auto mt-3.5 uppercase`}>
                          How Young Developers Can Use AI to Solve Real Business Problems
                        </p>
                      </div>

                      {/* Bottom Author Credentials */}
                      <div className="relative z-10 border-t border-white/10 pt-4 text-center">
                        <p className="text-[10px] font-display font-black tracking-widest text-white uppercase">
                          DAVE WAIHENYA
                        </p>
                        <p className="text-[9px] font-sans font-medium tracking-wider text-[#94a3b8] uppercase mt-0.5">
                          WINNER MOZILLA CHALLENGE 2024 · AI STUDIO
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3B. BOOK 3 SECTION: "WHY ARE WE SELLING OUR TIME?" (Left: 3D Hardcover with actual cover artwork, Right: Bold text & Buy button) */}
      <section className="relative w-full py-20 lg:py-32 border-b border-[#1e293b] overflow-hidden bg-[#060813]">
        {/* Subtle warm sunset & gold ambient glow matching cover art */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-[380px] h-[380px] rounded-full bg-[#00a8ff]/10 blur-[140px]" />
          <div className="absolute bottom-10 right-1/4 w-[320px] h-[320px] rounded-full bg-[#dc2626]/10 blur-[130px]" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: 3D Hardcover Book using the attached cover art */}
            <div className="lg:col-span-5 flex justify-center relative">
              <div 
                className="relative cursor-pointer group"
                onClick={() => openBookModal('book3')}
              >
                {/* 3D Hardcover Book Body */}
                <div className="relative perspective-[1200px]">
                  {/* Ground Shadow */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[260px] h-[30px] bg-[#00a8ff]/25 rounded-full blur-xl group-hover:scale-110 transition-all duration-500" />

                  {/* Book 3D Box */}
                  <div 
                    className="relative w-[280px] sm:w-[320px] h-[430px] sm:h-[480px] transition-transform duration-500 ease-out transform group-hover:rotate-y-[-10deg] group-hover:rotate-x-[4deg] group-hover:-translate-y-3"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    {/* Spine */}
                    <div 
                      className="absolute left-0 top-0 bottom-0 w-[36px] bg-gradient-to-r from-[#091224] via-[#132238] to-[#1e293b] border-y border-l border-[#00a8ff]/30 flex flex-col justify-between py-6 px-1 text-center shadow-2xl rounded-l-sm"
                      style={{
                        transform: 'rotateY(-90deg) translateZ(18px)',
                        transformOrigin: 'left center'
                      }}
                    >
                      <span className="text-[9px] font-sans font-bold tracking-wider text-[#00a8ff] uppercase rotate-90 origin-center translate-y-6">
                        WAIHENYA
                      </span>
                      <span className="text-[10px] font-display font-black tracking-widest text-white uppercase rotate-90 origin-center truncate w-[270px] translate-y-12">
                        WHY ARE WE SELLING OUR TIME?
                      </span>
                      <div className="w-5 h-5 mx-auto rounded bg-black/50 border border-[#00a8ff]/40 flex items-center justify-center">
                        <BookOpen className="w-3 h-3 text-[#00a8ff]" />
                      </div>
                    </div>

                    {/* Front Cover with Attached Book Cover Artwork */}
                    <div className="absolute inset-0 bg-[#0b1324] border border-[#00a8ff]/40 rounded-r-md rounded-l-xs shadow-[25px_25px_60px_rgba(0,0,0,0.9)] overflow-hidden">
                      <img
                        src={booksData.book3.coverImage}
                        alt="Why Are We Selling Our Time? by David Waihenya"
                        className="w-full h-full object-cover object-center"
                      />
                      {/* Paper Sheen & Spine Crease Highlights */}
                      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/15 via-transparent to-black/15 pointer-events-none" />
                      <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/45 via-black/15 to-transparent pointer-events-none" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Eyebrow, Giant Condensed Headline, Cover Quote, Description, Action Buttons */}
            <div className="lg:col-span-7">
              {/* Eyebrow */}
              <p className="text-xs sm:text-sm font-black uppercase tracking-widest text-[#00a8ff] mb-4">
                {booksData.book3.eyebrow}
              </p>

              {/* White Headline */}
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-white/90 uppercase tracking-tight leading-tight mb-4">
                {booksData.book3.headlinePrefix} <br className="hidden sm:inline" />
                <span className="text-white font-black">{booksData.book3.headlineEmphasis}</span>
              </h2>

              {/* Cover Quote Callout */}
              <p className="text-sm sm:text-base font-sans italic font-semibold text-[#00a8ff] border-l-2 border-[#00a8ff] pl-4 mb-5">
                “{booksData.book3.quote}”
              </p>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#94a3b8] font-sans leading-relaxed max-w-2xl mb-8">
                {booksData.book3.description}
              </p>

              {/* Pill Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => openBookModal('book3')}
                  className="px-8 py-3.5 rounded-full bg-white text-black font-display font-extrabold text-sm uppercase tracking-wider hover:bg-[#00a8ff] hover:text-black transition-all duration-300 shadow-xl cursor-pointer"
                >
                  Buy the Book
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. BOTTOM NEWSLETTER STRIP (THE WAIHENYA METHOD - Exactly matching screenshot footer bar) */}
      <section className="w-full bg-black border-t border-[#1e293b] py-10">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Monogram Brand Mark & Headline */}
            <div className="flex items-center gap-6">
              <div className="shrink-0">
                <BrandLogo size="lg" showWordmark={false} />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white uppercase tracking-tight">
                  THE WAIHENYA METHOD
                </h3>
                <p className="text-xs sm:text-sm text-[#00a8ff] font-medium">
                  The 5 minute email that could save you 5 years.
                </p>
              </div>
            </div>

            {/* Email Input + Sky Blue Subscribe Button */}
            <form onSubmit={handleNewsletterSubmit} className="w-full lg:w-auto flex-1 max-w-md flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full bg-[#0a0f1d] border border-[#1e293b] rounded-full px-5 py-3 text-sm text-white placeholder-[#64748b] focus:outline-none focus:border-[#00a8ff] transition-colors"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#00a8ff] text-black font-bold text-xs uppercase tracking-wider hover:bg-[#38bdf8] transition-colors shrink-0 cursor-pointer shadow-lg"
              >
                {newsletterStatus === 'subscribed' ? 'Subscribed!' : 'Subscribe for Free'}
              </button>
            </form>

          </div>
        </div>
      </section>

      {/* 5. BUY BOOK MODAL */}
      <AnimatePresence>
        {selectedBook && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedBook(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#0c101d] border border-[#1e293b] rounded-2xl overflow-hidden shadow-2xl p-6 sm:p-8"
            >
              <button
                onClick={() => setSelectedBook(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#1e293b]/60 hover:bg-[#1e293b] text-[#94a3b8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pt-2 flex flex-col items-center text-center gap-6">
                <h3 className="font-display font-extrabold text-lg text-white uppercase tracking-tight px-6">
                  {booksData[selectedBook].title}
                </h3>

                <button
                  onClick={() => {
                    const book = booksData[selectedBook];
                    setSelectedBook(null);
                    if (onNavigate) {
                      onNavigate('contact', {
                        inquiryType: 'Book Order & Inquiry',
                        budgetKES: 'Under KES 50,000 / Book Order',
                        subject: `Book Order: ${book.title}`,
                        message: `Hi David, I would like to order or inquire about "${book.title}". Please share available copies, pricing, and delivery options.`,
                      });
                    }
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#00a8ff] text-black font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider hover:bg-[#38bdf8] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <span>Order or Inquire</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
