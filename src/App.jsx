import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Award, 
  ArrowUpRight, 
  CheckCircle2, 
  Wrench, 
  Droplets, 
  Flame, 
  Sparkles, 
  ChevronRight, 
  Menu, 
  X,
  FileText,
  SlidersHorizontal,
  Check,
  Building2,
  Calendar
} from 'lucide-react';

// Hero & Gallery Images
const HERO_IMAGES = [
  {
    url: '/images/scraped-01.webp',
    title: 'Precision Mechanical',
    tag: 'Master Craftsmanship',
    desc: '40+ years of high-caliber residential & commercial plumbing engineering in Northern Illinois.'
  },
  {
    url: '/images/scraped-02.webp',
    title: 'Water Systems',
    tag: 'Purification & Heaters',
    desc: 'High-efficiency tankless water heaters and customized whole-home water filtration systems.'
  },
  {
    url: '/images/scraped-03.webp',
    title: 'Infrastructure',
    tag: 'Drain & Sewer Specialist',
    desc: 'Advanced line cleaning, video inspections, and full-capacity sewer line restoration.'
  }
];

// Curated Verified Services Ledger
const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'emergency', label: 'Emergency & Urgent' },
  { id: 'heating', label: 'Water Heaters' },
  { id: 'drainage', label: 'Drains & Sewer' },
  { id: 'treatment', label: 'Water Treatment' }
];

const SERVICES_DATA = [
  {
    id: 's1',
    category: 'emergency',
    code: '01',
    title: '24/7 Emergency Plumbing Services',
    subtitle: 'Immediate dispatch for critical pipe bursts, pressure loss, and emergency shutoffs.',
    benefit: 'Rapid response time with fully equipped mobile units.',
    icon: Wrench,
    heroImageIndex: 0
  },
  {
    id: 's2',
    category: 'heating',
    code: '02',
    title: 'Tankless & Standard Water Heaters',
    subtitle: 'Energy-star certified installation, seasonal maintenance, and instant coil replacements.',
    benefit: 'Unlimited continuous hot water & reduced monthly energy draw.',
    icon: Flame,
    heroImageIndex: 1
  },
  {
    id: 's3',
    category: 'drainage',
    code: '03',
    title: 'Clogged Drain & Sewer Line Cleaning',
    subtitle: 'Heavy-duty hydro-jetting and mechanical auger clearing for main sewer drains.',
    benefit: 'Restores 100% flow velocity with zero structural damage.',
    icon: Droplets,
    heroImageIndex: 2
  },
  {
    id: 's4',
    category: 'treatment',
    code: '04',
    title: 'Water Filtration & Softener Systems',
    subtitle: 'Custom whole-house filtration, UV sterilizers, and heavy-ion water softeners.',
    benefit: 'Eliminates mineral scale, iron staining, and chemical odor.',
    icon: Sparkles,
    heroImageIndex: 1
  },
  {
    id: 's5',
    category: 'drainage',
    code: '05',
    title: 'Sump Pump & Heavy Storm Protection',
    subtitle: 'Submersible dual-pump systems with battery backup monitoring.',
    benefit: 'Guaranteed basement flood protection through severe rain events.',
    icon: ShieldCheck,
    heroImageIndex: 0
  },
  {
    id: 's6',
    category: 'emergency',
    code: '06',
    title: 'Fixture & Valve Architectural Repair',
    subtitle: 'Commercial-grade toilet, faucet, sink, and custom shower valve rebuilding.',
    benefit: 'Zero-drip warranty with authentic OEM brass components.',
    icon: CheckCircle2,
    heroImageIndex: 0
  }
];

// Verified Trust Signals
const TRUST_SIGNALS = [
  { label: 'Licensed & Insured', note: 'State-Certified Master Plumber' },
  { label: '3rd Generation Family Owned', note: 'Local Dakota Heritage' },
  { label: 'Over 40 Years Experience', note: 'Established Mechanical Craft' },
  { label: 'Rapid No-Obligation Estimates', note: 'Transparent Flat-Rate Quotes' }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Interactive Lead Form State
  const [selectedService, setSelectedService] = useState('24/7 Emergency Plumbing Services');
  const [urgency, setUrgency] = useState('Immediate / Today');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [composerSubmitted, setComposerSubmitted] = useState(false);

  // Track window scroll for glass navbar morphing
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pre-select service in quote form and scroll smoothly
  const handleSelectServiceQuote = (serviceTitle) => {
    setSelectedService(serviceTitle);
    const element = document.getElementById('quote-composer');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setComposerSubmitted(true);
    // Construct direct call / mailto fallback
    const subject = encodeURIComponent(`Estimate Request: ${selectedService}`);
    const body = encodeURIComponent(
      `Name: ${clientName}\nPhone: ${clientPhone}\nUrgency: ${urgency}\nService: ${selectedService}\nNotes: ${clientNotes}`
    );
    window.location.href = `mailto:kelly@oakleafconst.com?subject=${subject}&body=${body}`;
  };

  const filteredServices = activeCategory === 'all' 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter(s => s.category === activeCategory);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#081424] text-[#F8F4EE] font-sans selection:bg-[#D94B26] selection:text-white antialiased overflow-x-clip">
        
        {/* ------------------------------------------------------------- */}
        {/* 1. SCROLL-MORPHING FLOATING GLASS NAVBAR                       */}
        {/* ------------------------------------------------------------- */}
        <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-500">
          <div className="w-full px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
            <div className={`pointer-events-auto transition-all duration-500 ease-out ${
              scrolled 
                ? 'max-w-5xl mx-auto rounded-full surface-glass-dark px-5 sm:px-6 py-2.5 shadow-2xl border border-white/15' 
                : 'w-full max-w-7xl mx-auto bg-gradient-to-b from-[#081424]/90 via-[#081424]/50 to-transparent px-4 sm:px-6 py-3 flex items-center justify-between'
            }`}>
              <div className="flex items-center justify-between w-full">
                
                {/* Refined Brand Wordmark */}
                <a href="#" className="group flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D94B26]/20 border border-[#D94B26]/40 flex items-center justify-center text-[#D94B26] group-hover:bg-[#D94B26] group-hover:text-white transition-colors duration-300">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#F8F4EE] leading-tight">
                      Dakota <span className="italic font-light text-[#D4A373]">Plumbing</span>
                    </span>
                    <span className="font-mono text-[9px] tracking-widest text-[#D4A373] uppercase">
                      Dakota, IL · Est. 1984
                    </span>
                  </div>
                </a>

                {/* Desktop Nav Capsule Links */}
                <nav className="hidden md:flex items-center gap-1 bg-white/[0.06] p-1 rounded-full border border-white/10 backdrop-blur-md">
                  {[
                    { label: 'Atelier Services', href: '#services' },
                    { label: 'Heritage', href: '#heritage' },
                    { label: 'Estimate Composer', href: '#quote-composer' },
                  ].map((item, idx) => (
                    <a
                      key={idx}
                      href={item.href}
                      className="px-4 py-1.5 rounded-full text-xs font-medium text-[#F8F4EE]/80 hover:text-white hover:bg-white/10 transition-all duration-200"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>

                {/* Direct Action Pill */}
                <div className="hidden sm:flex items-center gap-3">
                  <a
                    href="tel:8154492481"
                    className="tap-target inline-flex items-center gap-2 rounded-full bg-[#D94B26] hover:bg-[#c23f1d] text-white px-5 py-2 text-xs font-semibold tracking-wide shadow-lg shadow-[#D94B26]/20 transition-all duration-300"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span className="tabular-nums">(815) 449-2481</span>
                  </a>
                </div>

                {/* Mobile Menu Trigger */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  aria-label="Toggle Navigation Menu"
                  className="md:hidden tap-target p-2 rounded-full surface-glass-dark text-[#F8F4EE] border border-white/10"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>

              </div>
            </div>
          </div>
        </header>

        {/* Mobile Dropdown Glass Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed inset-x-4 top-20 z-40 md:hidden surface-glass-dark rounded-3xl p-6 border border-white/15 shadow-2xl space-y-4"
            >
              <div className="space-y-2">
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-2xl text-sm font-medium hover:bg-white/10"
                >
                  Atelier Services
                </a>
                <a
                  href="#heritage"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-2xl text-sm font-medium hover:bg-white/10"
                >
                   Heritage & Craft
                </a>
                <a
                  href="#quote-composer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-4 py-3 rounded-2xl text-sm font-medium hover:bg-white/10"
                >
                  Request Fast Estimate
                </a>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
                <a
                  href="tel:8154492481"
                  className="w-full flex items-center justify-center gap-2 rounded-full bg-[#D94B26] text-white py-3 text-sm font-semibold shadow-lg"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call (815) 449-2481</span>
                </a>
                <a
                  href="mailto:kelly@oakleafconst.com"
                  className="w-full flex items-center justify-center gap-2 rounded-full surface-glass text-white py-3 text-sm font-medium border border-white/10"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Master Plumber</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ------------------------------------------------------------- */}
        {/* 2. FULL-BLEED DARK EDITORIAL HERO                              */}
        {/* ------------------------------------------------------------- */}
        <section className="relative min-h-[88vh] flex items-end surface-espresso overflow-hidden pt-32 pb-16 lg:pb-24">
          
          {/* Full-Bleed Scraped Image Background Carousel */}
          <div className="absolute inset-0 z-0">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeHeroIndex}
                src={HERO_IMAGES[activeHeroIndex].url}
                alt={HERO_IMAGES[activeHeroIndex].title}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="w-full h-full object-cover brightness-[0.38] contrast-[1.08]"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#081424] via-[#081424]/50 to-[#081424]/60" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-transparent via-[#081424]/40 to-[#081424]" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
              
              {/* Main Headline Block */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Upper Micro Eyebrow */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full surface-glass-dark border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-[#D94B26] animate-ping" />
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] text-[#D4A373]">
                    3rd Gen Family Owned · Dakota, IL
                  </span>
                </div>

                {/* Immediate High Contrast Title */}
                <h1 className="font-serif font-light text-4xl sm:text-6xl lg:text-[4.65rem] leading-[0.96] tracking-[-0.03em] text-[#F8F4EE]">
                  Master Plumbing <br />
                  <span className="italic text-[#D4A373] font-normal">Engineering & Craft.</span>
                </h1>

                {/* Lead Subtitle */}
                <p className="max-w-2xl text-base sm:text-lg text-[#F8F4EE]/80 font-normal leading-relaxed">
                  Over 40 years of uncompromised mechanical reliability in Dakota, Illinois. From emergency sewer line restorations to high-efficiency tankless water heaters.
                </p>

                {/* Action Row */}
                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="#quote-composer"
                    className="tap-target inline-flex items-center gap-3 rounded-full bg-[#D94B26] hover:bg-[#c23f1d] text-white px-7 py-3.5 text-sm font-semibold tracking-wide shadow-xl shadow-[#D94B26]/30 transition-all duration-300 group"
                  >
                    <span>Request Free Estimate</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <a
                    href="tel:8154492481"
                    className="tap-target inline-flex items-center gap-2.5 rounded-full surface-glass-dark hover:bg-white/15 text-[#F8F4EE] px-6 py-3.5 text-sm font-medium border border-white/15 transition-all duration-300"
                  >
                    <Phone className="w-4 h-4 text-[#D4A373]" />
                    <span className="tabular-nums">(815) 449-2481</span>
                  </a>
                </div>

              </div>

              {/* Interactive Thumbnail Switcher Dock (Bottom Right) */}
              <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end space-y-3">
                <div className="surface-glass-dark rounded-3xl p-3 border border-white/15 shadow-2xl backdrop-blur-xl w-full sm:w-auto">
                  <div className="text-[10px] font-mono tracking-widest text-[#D4A373] uppercase mb-2.5 px-2">
                    Project Gallery Focus
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {HERO_IMAGES.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveHeroIndex(idx)}
                        className={`relative rounded-2xl overflow-hidden aspect-[4/3] group transition-all duration-300 ${
                          activeHeroIndex === idx 
                            ? 'ring-2 ring-[#D4A373] scale-105 shadow-lg' 
                            : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img 
                          src={img.url} 
                          alt={img.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#081424] via-transparent to-transparent opacity-80" />
                        <span className="absolute bottom-1 left-1.5 text-[9px] font-medium text-white tracking-tight truncate max-w-[90%]">
                          {img.tag.split(' ')[0]}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 px-2 text-xs text-[#F8F4EE]/70 font-light truncate">
                    {HERO_IMAGES[activeHeroIndex].desc}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 3. TACTILE SANDSTONE SIGNAL STRIP                              */}
        {/* ------------------------------------------------------------- */}
        <section className="surface-stone py-5 border-y border-[#0B1F3A]/15 text-[#081424]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center divide-y md:divide-y-0 md:divide-x divide-[#081424]/10">
              {TRUST_SIGNALS.map((signal, idx) => (
                <div key={idx} className={`flex items-start gap-3 ${idx !== 0 ? 'pt-4 md:pt-0 md:pl-6' : ''}`}>
                  <ShieldCheck className="w-5 h-5 text-[#D94B26] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-medium text-sm sm:text-base text-[#081424] leading-tight">
                      {signal.label}
                    </h4>
                    <p className="text-xs text-[#081424]/70 font-sans font-normal mt-0.5">
                      {signal.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 4. SPLIT VISUAL SERVICE ATELIER                               */}
        {/* ------------------------------------------------------------- */}
        <section id="services" className="surface-linen py-20 sm:py-28 text-[#081424] relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Atelier Header */}
            <div className="max-w-3xl mb-12 sm:mb-16 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#D94B26] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D94B26]" />
                Mechanical Atelier
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight tracking-tight text-[#081424]">
                Comprehensive Plumbing Solutions <br />
                <span className="italic font-normal text-[#D94B26]">Built to Outlast.</span>
              </h2>
              <p className="text-base text-[#081424]/75 font-normal leading-relaxed">
                Every service call is executed with master precision, authentic replacement components, and transparent flat-rate billing.
              </p>
            </div>

            {/* Atelier 2-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              
              {/* Left Column: Sticky Dynamic Visual Frame */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <div className="relative aspect-[4/5] rounded-[2.25rem] overflow-hidden shadow-2xl bg-[#081424]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeCategory}
                      src={HERO_IMAGES[activeCategory === 'emergency' ? 0 : activeCategory === 'heating' ? 1 : 2]?.url || HERO_IMAGES[0].url}
                      alt="Service atelier showcase"
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-full object-cover brightness-75"
                    />
                  </AnimatePresence>

                  <div className="absolute inset-0 bg-gradient-to-t from-[#081424] via-transparent to-transparent" />

                  {/* Glass Overlay Caption Card */}
                  <div className="absolute bottom-5 left-5 right-5 surface-glass-dark rounded-2xl p-5 border border-white/15 text-[#F8F4EE]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono tracking-widest text-[#D4A373] uppercase">
                        Master Certification
                      </span>
                      <Award className="w-4 h-4 text-[#D4A373]" />
                    </div>
                    <h3 className="font-serif text-lg font-medium">Dakota Plumbing Guarantee</h3>
                    <p className="text-xs text-[#F8F4EE]/70 font-light mt-1">
                      Rapid response, licensed engineers, and clean work sites guaranteed on every service visit.
                    </p>
                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="text-[#D4A373] font-mono">Mon - Sun: 7:30am - 3:30pm</span>
                      <span className="text-white/80 font-semibold">24/7 Emergency</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Interactive Category Ledger */}
              <div className="lg:col-span-7 surface-glass rounded-[2.25rem] p-6 sm:p-10 space-y-8 border border-[#081424]/10 shadow-xl">
                
                {/* Category Pills */}
                <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#081424]/10">
                  {SERVICE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                        activeCategory === cat.id
                          ? 'bg-[#081424] text-[#F8F4EE] shadow-md'
                          : 'bg-white/50 text-[#081424]/70 hover:bg-white/80 hover:text-[#081424]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Service Ledger Rows */}
                <div className="space-y-6">
                  {filteredServices.map((service) => {
                    const IconComp = service.icon;
                    return (
                      <div 
                        key={service.id}
                        className="group border-b border-dashed border-[#081424]/15 pb-6 last:border-b-0 last:pb-0 transition-all duration-300 hover:pl-2"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4">
                            <span className="font-mono text-xs text-[#D94B26] font-bold tracking-widest pt-1 tabular-nums">
                              {service.code}
                            </span>
                            <div className="space-y-1">
                              <h3 className="font-serif font-medium text-lg text-[#081424] group-hover:text-[#D94B26] transition-colors flex items-center gap-2">
                                <span>{service.title}</span>
                                <IconComp className="w-4 h-4 text-[#D94B26] opacity-0 group-hover:opacity-100 transition-opacity" />
                              </h3>
                              <p className="text-xs text-[#081424]/70 leading-relaxed max-w-xl">
                                {service.subtitle}
                              </p>
                              <div className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-medium text-[#081424]/90">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#D94B26]" />
                                <span>{service.benefit}</span>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => handleSelectServiceQuote(service.title)}
                            className="tap-target shrink-0 inline-flex items-center gap-1 rounded-full bg-[#081424]/5 hover:bg-[#D94B26] text-[#081424] hover:text-white px-3.5 py-1.5 text-xs font-semibold transition-all duration-300"
                          >
                            <span>Request</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 surface-stone rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#081424]/10">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#D94B26]" />
                    <div className="text-xs">
                      <span className="font-semibold text-[#081424] block">Standard Operating Hours</span>
                      <span className="text-[#081424]/70">Mon - Sun: 7:30 am - 3:30 pm (24/7 Emergency Dispatch)</span>
                    </div>
                  </div>
                  <a
                    href="tel:8154492481"
                    className="shrink-0 text-xs font-bold text-[#D94B26] underline hover:text-[#081424] transition-colors"
                  >
                    Direct Line: (815) 449-2481
                  </a>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 5. BRUSHED DARK HERITAGE & INTERACTIVE QUOTE ATELIER           */}
        {/* ------------------------------------------------------------- */}
        <section id="heritage" className="surface-abyss py-20 sm:py-28 text-[#F8F4EE] relative border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Brand Story & verified Heritage */}
              <div className="lg:col-span-5 space-y-8">
                <div className="space-y-4">
                  <span className="text-xs font-mono tracking-widest text-[#D4A373] uppercase block">
                    Three Generations of Trust
                  </span>
                  <h2 className="font-serif text-3xl sm:text-5xl font-light leading-tight tracking-tight">
                    Four Decades of <br />
                    <span className="italic font-normal text-[#D4A373]">Uncompromising Mechanical Integrity.</span>
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[#F8F4EE]/80 font-normal leading-relaxed">
                  Founded in Northern Illinois, Dakota Plumbing has delivered honest, master-level plumbing services for over 40 years. We treat every home and commercial facility with the utmost mechanical rigor.
                </p>

                {/* Verified Standards List */}
                <div className="space-y-4 pt-2">
                  <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                    <span className="text-xs font-mono text-[#D4A373]">FOUNDING HERITAGE</span>
                    <span className="text-sm font-serif">3rd Generation Family Owned</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                    <span className="text-xs font-mono text-[#D4A373]">LICENSING</span>
                    <span className="text-sm font-serif">Fully Licensed & Insured</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                    <span className="text-xs font-mono text-[#D4A373]">ESTIMATES</span>
                    <span className="text-sm font-serif">Free, Rapid, No-Obligation</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                    <span className="text-xs font-mono text-[#D4A373]">SERVICE AREA</span>
                    <span className="text-sm font-serif">Dakota, IL & Surrounding Areas</span>
                  </div>
                </div>

                {/* Direct Contact Card */}
                <div className="surface-glass-dark rounded-3xl p-6 border border-white/15 space-y-4">
                  <h3 className="font-serif text-lg text-white font-medium">Verified Direct Contacts</h3>
                  
                  <div className="space-y-3 text-xs">
                    <a href="tel:8154492481" className="flex items-center gap-3 text-[#F8F4EE]/90 hover:text-white transition-colors">
                      <div className="w-8 h-8 rounded-full surface-glass flex items-center justify-center text-[#D4A373]">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#D4A373] uppercase font-mono">Direct Telephone</span>
                        <span className="font-semibold text-sm tabular-nums">(815) 449-2481</span>
                      </div>
                    </a>

                    <a href="mailto:kelly@oakleafconst.com" className="flex items-center gap-3 text-[#F8F4EE]/90 hover:text-white transition-colors">
                      <div className="w-8 h-8 rounded-full surface-glass flex items-center justify-center text-[#D4A373]">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#D4A373] uppercase font-mono">Primary Email</span>
                        <span className="font-semibold text-sm">kelly@oakleafconst.com</span>
                      </div>
                    </a>

                    <div className="flex items-center gap-3 text-[#F8F4EE]/90">
                      <div className="w-8 h-8 rounded-full surface-glass flex items-center justify-center text-[#D4A373]">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block text-[10px] text-[#D4A373] uppercase font-mono">Headquarters</span>
                        <span className="font-semibold text-sm">Dakota, IL, USA</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Interactive Lead / Quote Composer */}
              <div id="quote-composer" className="lg:col-span-7">
                <div className="surface-glass-dark rounded-[2.25rem] p-6 sm:p-10 border border-white/15 shadow-2xl relative overflow-hidden">
                  
                  <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-[#D4A373] uppercase block">
                        Interactive Quote Composer
                      </span>
                      <h3 className="font-serif text-2xl font-light text-white">
                        Request a Rapid Estimate
                      </h3>
                    </div>
                    <SlidersHorizontal className="w-5 h-5 text-[#D4A373]" />
                  </div>

                  {composerSubmitted ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="py-12 text-center space-y-4"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#D94B26]/20 border border-[#D94B26] text-[#D94B26] flex items-center justify-center mx-auto">
                        <Check className="w-8 h-8" />
                      </div>
                      <h4 className="font-serif text-2xl text-white">Estimate Request Dispatched</h4>
                      <p className="text-sm text-[#F8F4EE]/80 max-w-md mx-auto">
                        Your specifications for <strong className="text-white">{selectedService}</strong> have been prepared. If your mail client did not open automatically, call us directly at:
                      </p>
                      <div className="pt-2">
                        <a 
                          href="tel:8154492481" 
                          className="tap-target inline-flex items-center gap-2 rounded-full bg-[#D94B26] text-white px-6 py-3 font-semibold text-sm shadow-xl"
                        >
                          <Phone className="w-4 h-4" />
                          <span>Call (815) 449-2481 Now</span>
                        </a>
                      </div>
                      <button 
                        onClick={() => setComposerSubmitted(false)}
                        className="block text-xs text-[#D4A373] underline mx-auto pt-4"
                      >
                        Reset Composer Form
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      
                      {/* 1. Select Service Pill Grid */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-[#D4A373] uppercase tracking-wider block">
                          1. Select Required Discipline
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {SERVICES_DATA.map((serv) => (
                            <button
                              type="button"
                              key={serv.id}
                              onClick={() => setSelectedService(serv.title)}
                              className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 border ${
                                selectedService === serv.title
                                  ? 'bg-[#D94B26] text-white border-[#D94B26] shadow-md'
                                  : 'surface-glass text-[#F8F4EE]/80 border-white/10 hover:border-white/30'
                              }`}
                            >
                              {serv.title}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 2. Urgency Selection */}
                      <div className="space-y-2">
                        <label className="text-xs font-mono text-[#D4A373] uppercase tracking-wider block">
                          2. Service Urgency Timeline
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            'Immediate / Today',
                            'This Week',
                            'Planned Project'
                          ].map((option) => (
                            <button
                              type="button"
                              key={option}
                              onClick={() => setUrgency(option)}
                              className={`px-3 py-2 rounded-xl text-xs font-semibold text-center transition-all duration-200 border ${
                                urgency === option
                                  ? 'bg-white text-[#081424] border-white shadow-md'
                                  : 'surface-glass text-[#F8F4EE]/70 border-white/10 hover:border-white/30'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* 3. Client Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono text-[#F8F4EE]/70">Full Name</label>
                          <input
                            type="text"
                            required
                            placeholder="John Doe"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            className="w-full surface-glass rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 border border-white/10 focus:outline-none focus:border-[#D4A373]"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-xs font-mono text-[#F8F4EE]/70">Contact Phone Number</label>
                          <input
                            type="tel"
                            required
                            placeholder="(815) 000-0000"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            className="w-full surface-glass rounded-xl px-4 py-2.5 text-xs text-white placeholder-white/40 border border-white/10 focus:outline-none focus:border-[#D4A373]"
                          />
                        </div>
                      </div>

                      {/* 4. Notes */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-[#F8F4EE]/70">Project Details or Suburb Address</label>
                        <textarea
                          rows={3}
                          placeholder="Describe the issue (e.g. water heater leaking, main sewer line clogged in basement...)"
                          value={clientNotes}
                          onChange={(e) => setClientNotes(e.target.value)}
                          className="w-full surface-glass rounded-xl p-4 text-xs text-white placeholder-white/40 border border-white/10 focus:outline-none focus:border-[#D4A373]"
                        />
                      </div>

                      {/* Submit Pill CTA */}
                      <button
                        type="submit"
                        className="tap-target w-full rounded-full bg-[#D94B26] hover:bg-[#c23f1d] text-white py-3.5 px-6 text-sm font-semibold tracking-wide shadow-xl shadow-[#D94B26]/30 flex items-center justify-center gap-2 transition-all duration-300"
                      >
                        <FileText className="w-4 h-4" />
                        <span>Submit & Send Estimate Request</span>
                      </button>

                      <p className="text-[11px] text-center text-[#F8F4EE]/60 font-light">
                        Free estimates guaranteed. No obligating contracts. Direct phone line: <a href="tel:8154492481" className="underline text-[#D4A373] font-semibold">(815) 449-2481</a>
                      </p>

                    </form>
                  )}

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------- */}
        {/* 6. EDITORIAL FOOTER                                           */}
        {/* ------------------------------------------------------------- */}
        <footer className="surface-abyss border-t border-white/10 pt-16 pb-28 md:pb-16 text-[#F8F4EE]/80 font-sans">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
              
              {/* Brand Column */}
              <div className="md:col-span-5 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D94B26] text-white flex items-center justify-center">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <span className="font-serif text-xl text-white">
                    Dakota <span className="italic text-[#D4A373]">Plumbing</span>
                  </span>
                </div>
                <p className="text-xs text-[#F8F4EE]/70 font-light leading-relaxed max-w-sm">
                  Reliable mechanical plumbing solutions for homes and businesses across Dakota, Illinois and surrounding regions. 3rd Generation Family Owned.
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs font-mono text-[#D4A373]">
                  <ShieldCheck className="w-4 h-4 text-[#D94B26]" />
                  <span>Licensed, Bonded & Master Certified</span>
                </div>
              </div>

              {/* Verified Contact Details */}
              <div className="md:col-span-4 space-y-3">
                <h4 className="font-mono text-xs text-[#D4A373] uppercase tracking-widest">
                  Verified Contact
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#D94B26]" />
                    <a href="tel:8154492481" className="hover:underline text-white tabular-nums">(815) 449-2481</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#D94B26]" />
                    <a href="mailto:kelly@oakleafconst.com" className="hover:underline text-white">kelly@oakleafconst.com</a>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#D94B26]" />
                    <span>Dakota, IL, USA</span>
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="md:col-span-3 space-y-3">
                <h4 className="font-mono text-xs text-[#D4A373] uppercase tracking-widest">
                  Service Availability
                </h4>
                <div className="space-y-1.5 text-xs text-[#F8F4EE]/70">
                  <p className="text-white font-medium">Standard Hours:</p>
                  <p>Mon - Sun: 7:30 am - 3:30 pm</p>
                  <p className="text-[#D94B26] font-semibold pt-1">24/7 Emergency Services Available</p>
                </div>
              </div>

            </div>

            {/* Subtle Minimal Footer Credit */}
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F8F4EE]/50 font-light">
              <p>© {new Date().getFullYear()} Dakota Plumbing. All rights reserved.</p>
              <p className="font-mono">
                Demo preview prepared by LocalAI Systems · <a href="https://localaisystems.co.za" target="_blank" rel="noreferrer" className="underline hover:text-white transition-colors">localaisystems.co.za</a>
              </p>
            </div>
          </div>
        </footer>

        {/* ------------------------------------------------------------- */}
        {/* 7. FLOATING MOBILE GLASS DOCK                                 */}
        {/* ------------------------------------------------------------- */}
        <div className="fixed bottom-4 left-4 right-4 z-40 md:hidden surface-glass-dark rounded-full p-2 border border-white/20 shadow-2xl flex items-center justify-between gap-1 backdrop-blur-xl">
          <a
            href="#services"
            className="flex-1 tap-target rounded-full py-2 px-3 text-center text-xs font-semibold text-[#F8F4EE] hover:bg-white/10 transition-colors"
          >
            Services
          </a>
          <a
            href="#quote-composer"
            className="flex-1 tap-target rounded-full py-2 px-3 text-center text-xs font-semibold text-[#F8F4EE] hover:bg-white/10 transition-colors"
          >
            Get Quote
          </a>
          <a
            href="tel:8154492481"
            className="tap-target shrink-0 rounded-full bg-[#D94B26] text-white py-2 px-4 text-xs font-bold flex items-center gap-1.5 shadow-lg"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>Call Now</span>
          </a>
        </div>

      </div>
    </MotionConfig>
  );
}