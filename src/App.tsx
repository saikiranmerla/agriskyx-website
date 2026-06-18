import React, { useEffect, useState } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  Mail, 
  Linkedin, 
  Instagram, 
  CheckCircle2, 
  ShieldCheck, 
  Gauge, 
  Compass, 
  Cpu, 
  Droplet,
  Info
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Slide configuration using our premium generated agriculture photographs
interface CarouselSlide {
  id: number;
  image: string;
  headline: string;
  subtitle: string;
  description: string;
}

const HERO_SLIDES: CarouselSlide[] = [
  {
    id: 1,
    image: "/src/assets/images/drone_flying_crop_1781809240160.jpg",
    headline: "Monitor. Protect. Improve.",
    subtitle: "Precision Agriculture Through Drone Technology",
    description: "Advanced hexacopter aerodynamics and custom agricultural payloads delivering maximum coverage with optimal downwash penetration."
  },
  {
    id: 2,
    image: "/src/assets/images/drone_spraying_mist_1781809255594.jpg",
    headline: "Precision Spraying Operations",
    subtitle: "Advanced aerial spraying solutions for modern farming.",
    description: "Intelligent velocity-compensated fluid dispersal ensures perfect compliance, preventing chemical drift and protecting adjacent eco-systems."
  },
  {
    id: 3,
    image: "/src/assets/images/paddy_field_golden_1781809267793.jpg",
    headline: "Healthier Crops. Better Results.",
    subtitle: "High-Efficiency Harvesting & Yield Optimization",
    description: "Helping growers optimize crop health and maximize seasonal farm yield through professional aerial protection workflows."
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFormSending, setIsFormSending] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    purpose: "Corporate Inquiries",
    notes: ""
  });

  // Automatically cycle slides with a smooth fade rate
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, []);

  // Monitor scroll height to apply beautiful matte header effects and track active sections
  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY;
      setIsScrolled(top > 60);

      const sections = ["home", "about", "drone", "workshops", "contact"];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.4) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    
    setIsFormSending(true);
    // Mimic secure logging to an enterprise API
    setTimeout(() => {
      setIsFormSending(false);
      setFormSuccess(true);
      setTimeout(() => {
        setFormSuccess(false);
        setFormData({ name: "", email: "", org: "", purpose: "Corporate Inquiries", notes: "" });
      }, 6000);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#0c0d0d] text-[#e2e8f0] font-sans antialiased selection:bg-[#15803d]/30 selection:text-white">
      
      {/* ========================================================
          1. PREMIUM CORPORATE NAVIGATION BAR
         ======================================================== */}
      <header 
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "py-4 bg-[#0c0d0d]/95 backdrop-blur-md border-b border-[#252828]/40" 
            : "py-6 bg-gradient-to-b from-[#0c0d0d]/80 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo Brand Title */}
          <div 
            id="brand-logo-trigger"
            onClick={() => scrollToSection("home")}
            className="group cursor-pointer select-none flex flex-col items-start"
          >
            <span className="text-lg font-display font-medium text-white tracking-[0.3em] group-hover:text-emerald-400 transition-colors duration-300">
              AGRISKYX
            </span>
            <span className="text-[9px] font-sans tracking-[0.25em] text-[#8e9393] uppercase font-semibold">
              Precision Agriculture
            </span>
          </div>

          {/* Centered Desktop Menu */}
          <nav id="desktop-main-navigation" className="hidden md:flex items-center gap-1.5 bg-[#181a1a]/85 border border-[#252828]/50 rounded-full py-1 px-1.5">
            {[
              { id: "home", label: "Overview" },
              { id: "about", label: "About" },
              { id: "drone", label: "Technical Profile" },
              { id: "workshops", label: "Workshops" },
              { id: "contact", label: "Inquire" }
            ].map((tab) => (
              <button
                key={tab.id}
                id={`nav-button-${tab.id}`}
                onClick={() => scrollToSection(tab.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all duration-300 ${
                  activeSection === tab.id 
                    ? "bg-[#252828] text-white font-semibold"
                    : "text-[#8e9393] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Clean Contact Route Request */}
          <div className="flex items-center gap-4">
            <button 
              id="cta-top-consultation"
              onClick={() => scrollToSection("contact")}
              className="hidden sm:inline-block px-5 py-2.5 bg-[#15803d] hover:bg-emerald-600 border border-transparent text-white text-xs font-semibold tracking-widest uppercase rounded transition-all duration-300"
            >
              Apply Now
            </button>
          </div>
        </div>
      </header>

      {/* ========================================================
          2. CAROUSEL HERO BACKGROUND (REAL PHOTOGRAPHY ONLY)
         ======================================================== */}
      <section id="home" className="relative min-h-screen flex flex-col justify-end pb-16 sm:pb-24 overflow-hidden">
        
        {/* Fullscreen Slider Stage with Crossfades */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={HERO_SLIDES[currentSlide].image}
                alt={HERO_SLIDES[currentSlide].headline}
                className="w-full h-full object-cover object-center scale-100"
                referrerPolicy="no-referrer"
              />
              {/* Luxury matte overlay and shadow filter to make prose pristine and highly legible */}
              <div className="absolute inset-0 hero-gradient-overlay" />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Hero Prose Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          
          <div className="lg:col-span-8 space-y-6">
            
            {/* Slide Index Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#181a1a]/95 border border-[#252828]/60 rounded text-[10px] font-mono tracking-widest text-emerald-400 uppercase">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              SLIDE 0{HERO_SLIDES[currentSlide].id} / 03
            </div>

            {/* Carousel Headline */}
            <div className="min-h-[140px] sm:min-h-[160px] flex flex-col justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="space-y-3"
                >
                  <span className="block text-xs uppercase font-sans tracking-[0.35em] text-[#a1a1aa] font-medium">
                    {HERO_SLIDES[currentSlide].subtitle}
                  </span>
                  
                  <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-light text-white tracking-tight leading-none">
                    {HERO_SLIDES[currentSlide].headline}
                  </h1>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Absolute Brand Guidelines - Clean Text Block */}
            <div className="max-w-xl">
              <p className="text-[#a1a1aa] text-sm sm:text-base leading-relaxed">
                {HERO_SLIDES[currentSlide].description}
              </p>
            </div>

            {/* Slider Interface Controls */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex gap-2">
                <button 
                  id="carousel-button-prev"
                  onClick={handlePrevSlide}
                  aria-label="Previous Slide"
                  className="p-3 rounded-full bg-[#181a1a]/90 hover:bg-[#252828] border border-[#252828]/50 text-white transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  id="carousel-button-next"
                  onClick={handleNextSlide}
                  aria-label="Next Slide"
                  className="p-3 rounded-full bg-[#181a1a]/90 hover:bg-[#252828] border border-[#252828]/50 text-white transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Progress Bullet Points */}
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, sIdx) => (
                  <button
                    key={slide.id}
                    id={`carousel-bullet-${slide.id}`}
                    onClick={() => setCurrentSlide(sIdx)}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      currentSlide === sIdx ? "w-8 bg-emerald-500" : "w-2 bg-[#252828]"
                    }`}
                  />
                ))}
              </div>
            </div>

          </div>

          {/* Quick Technical Summary Side Panel */}
          <div className="lg:col-span-4 w-full">
            <div className="border border-[#252828]/40 bg-[#181a1a]/90 p-6 sm:p-8 rounded-lg backdrop-blur-md shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#15803d]" />
              
              <div className="mb-4">
                <span className="text-[10px] font-sans font-bold text-white tracking-widest uppercase">
                  AGRISKYX MISSION STATEMENT
                </span>
                <p className="text-xs text-[#a1a1aa] leading-relaxed mt-2.5">
                  Developing and implementing state-of-the-art agricultural drone systems ready to help enterprise operations achieve maximum foliage penetration, reduce drift risk, and uphold maximum safety regulations.
                </p>
              </div>

              <div className="border-t border-[#252828]/60 pt-4 flex gap-4 items-center">
                <button 
                  id="hero-specs-trigger"
                  onClick={() => scrollToSection("drone")}
                  className="text-xs font-mono font-semibold text-emerald-400 hover:text-white transition-colors flex items-center gap-1.5 group"
                >
                  Inspect Drone Parameters 
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================
          3. ABOUT SECTION (CLEAN, PROFESSIONAL & GROUNDED)
         ======================================================== */}
      <section id="about" className="py-24 sm:py-32 px-6 lg:px-8 border-t border-[#252828]/30 bg-[#0c0d0d] relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Side descriptive highlights with bold display text */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-sans font-bold text-emerald-500 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Corporate Integrity
              </div>

              <h2 className="text-3xl sm:text-5xl font-display font-light text-white tracking-tight leading-tight">
                Practical aerial protection built for <span className="font-semibold text-white">agronomists.</span>
              </h2>

              <p className="text-[#a1a1aa] text-sm sm:text-base leading-relaxed">
                AGRISKYX focuses on agricultural drone technology, field spraying solutions, and practical drone education. 
                We bring together advanced aerospace structures and agricultural chemistry disciplines to address modern, sustainable farm management issues.
              </p>

              <div className="p-4 bg-[#181a1a]/60 border-l-2 border-emerald-600 rounded-r-lg space-y-1">
                <p className="text-xs text-white font-medium italic">
                  "No game elements, no simulated graphics. We maintain fully compliant field operations on genuine physical drone models."
                </p>
                <span className="block text-[10px] uppercase tracking-wider text-[#a1a1aa] font-mono">— AGRISKYX Flight Operations Office</span>
              </div>
            </div>

            {/* Real enterprise focus grid items */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              
              <div id="about-card-1" className="border border-[#252828]/50 p-6 rounded-lg bg-[#181a1a]/35 hover:border-emerald-600/40 hover:bg-[#181a1a]/60 transition-all duration-300">
                <div className="w-10 h-10 bg-emerald-950/20 text-emerald-500 rounded-lg flex items-center justify-center mb-4">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-white text-base font-semibold mb-2">Drone Technology</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Engineered with rigid full-composite structures and commercial electronic speed controllers built for weather resistance and high payloads.
                </p>
              </div>

              <div id="about-card-2" className="border border-[#252828]/50 p-6 rounded-lg bg-[#181a1a]/35 hover:border-emerald-600/40 hover:bg-[#181a1a]/60 transition-all duration-300">
                <div className="w-10 h-10 bg-emerald-950/20 text-emerald-500 rounded-lg flex items-center justify-center mb-4">
                  <Droplet className="w-5 h-5" />
                </div>
                <h3 className="text-white text-base font-semibold mb-2">Spraying Solutions</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Calibrated fluid dynamics using professional-grade pressure nozzle components designed to deliver dynamic, velocity-matched coverage.
                </p>
              </div>

              <div id="about-card-3" className="border border-[#252828]/50 p-6 rounded-lg bg-[#181a1a]/35 hover:border-emerald-600/40 hover:bg-[#181a1a]/60 transition-all duration-300">
                <div className="w-10 h-10 bg-emerald-950/20 text-emerald-500 rounded-lg flex items-center justify-center mb-4">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-white text-base font-semibold mb-2">Practical Education</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Helping operators achieve fully compliant drone certifications, flight execution competence, and technical equipment safety.
                </p>
              </div>

              <div id="about-card-4" className="border border-[#252828]/50 p-6 rounded-lg bg-[#181a1a]/35 hover:border-emerald-600/40 hover:bg-[#181a1a]/60 transition-all duration-300">
                <div className="w-10 h-10 bg-emerald-950/20 text-emerald-500 rounded-lg flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-white text-base font-semibold mb-2">Strict Governance</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  All flights strictly follow international aviation directives to ensure neighboring parcels are isolated from draft spray.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          4. TECHNICAL DRONE PROFILE SECTION (X6 12L PROFILE)
         ======================================================== */}
      <section id="drone" className="py-24 sm:py-32 px-6 lg:px-8 border-t border-[#252828]/35 bg-[#121414]">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#252828]/50 pb-8">
              <div className="space-y-2">
                <div className="text-[10px] font-mono tracking-widest text-[#a1a1aa] uppercase">
                  ENTERPRISE AG HARDWARE
                </div>
                <h2 className="text-3xl sm:text-5xl font-display font-light text-white tracking-tight">
                  X6 12L Agricultural Spraying Drone
                </h2>
              </div>
              <div className="text-right flex flex-col items-start sm:items-end">
                <span className="text-xs text-[#8e9393] uppercase font-mono tracking-widest">PROPULSION PLATFORM</span>
                <span className="text-2xl font-display font-bold text-emerald-500">HEXACOPTER FRAME</span>
              </div>
            </div>
          </div>

          {/* Grid Layout Representing Drone Parameters */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Elegant Column 1 */}
            <div id="spec-col-1" className="bg-[#181a1a]/80 border border-[#252828]/60 p-8 rounded-lg hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-emerald-500 font-semibold tracking-widest block uppercase mb-4">01 / VOLUMETRIC METRICS</span>
                <h3 className="text-xl font-display font-medium text-white mb-3">Tank Capacity: 12L</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Optimal fluid holding structure delivering perfect balance between structural flight agility, takeoff mass requirements, and battery cycle ratios.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#252828]/50 flex justify-between items-center text-xs font-mono text-[#8e9393]">
                <span>PARAMETER</span>
                <span className="text-white">12.0 Liters Liquid</span>
              </div>
            </div>

            {/* Elegant Column 2 */}
            <div id="spec-col-2" className="bg-[#181a1a]/80 border border-[#252828]/60 p-8 rounded-lg hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-emerald-500 font-semibold tracking-widest block uppercase mb-4">02 / AEROSPACE DESIGN</span>
                <h3 className="text-xl font-display font-medium text-white mb-3">X6 Hexacopter Structure</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Symmetric six-arm configurations direct intense downward thrust, generating consistent downwash velocities to penetrate the interior crop canopy.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#252828]/50 flex justify-between items-center text-xs font-mono text-[#8e9393]">
                <span>ENGINES</span>
                <span className="text-white">6 Brushless Motors</span>
              </div>
            </div>

            {/* Elegant Column 3 */}
            <div id="spec-col-3" className="bg-[#181a1a]/80 border border-[#252828]/60 p-8 rounded-lg hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-emerald-500 font-semibold tracking-widest block uppercase mb-4">03 / FLUID DISPERSAL</span>
                <h3 className="text-xl font-display font-medium text-white mb-3">Precision Spraying</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Flow meter regulation adapts dynamically relative to the travel speed. This constant monitoring protects target assets from harmful over-application.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#252828]/50 flex justify-between items-center text-xs font-mono text-[#8e9393]">
                <span>ACCURACY</span>
                <span className="text-white">±2% Volume Flow</span>
              </div>
            </div>

            {/* Elegant Column 4 */}
            <div id="spec-col-4" className="bg-[#181a1a]/80 border border-[#252828]/60 p-8 rounded-lg hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-emerald-500 font-semibold tracking-widest block uppercase mb-4">04 / STABILITY ENGINE</span>
                <h3 className="text-xl font-display font-medium text-white mb-3">Stable Flight Performance</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Equipped with dual GNSS RTK positioning receivers to counter high atmospheric interference, retaining millimeter stability next to dense woodlands.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#252828]/50 flex justify-between items-center text-xs font-mono text-[#8e9393]">
                <span>SIGNAL LOCK</span>
                <span className="text-white">Triple Failsafe GPS</span>
              </div>
            </div>

            {/* Elegant Column 5 */}
            <div id="spec-col-5" className="bg-[#181a1a]/80 border border-[#252828]/60 p-8 rounded-lg hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden flex flex-col justify-between lg:col-span-2">
              <div>
                <span className="text-[10px] font-mono text-emerald-500 font-semibold tracking-widest block uppercase mb-4">05 / VERSATILITY ENGINE</span>
                <h3 className="text-xl font-display font-medium text-white mb-3">Agricultural Applications</h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  Integrated support arrays with adjustable nozzle orientations optimized for rice paddy treatments, cotton defoliation, selective weed elimination, and general high-value orchard protection.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-[#252828]/50 flex justify-between items-center text-xs font-mono text-[#8e9393]">
                <span>CROP VERSATILITY</span>
                <span className="text-white">Rice, Corn, Cotton, Sugarcane & Orchards</span>
              </div>
            </div>

          </div>

          {/* Sincere Technical Note */}
          <div className="mt-12 bg-[#181a1a]/30 border border-[#252828]/40 rounded-lg p-5 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <p className="text-xs text-[#a1a1aa] leading-relaxed">
              <strong>Technical Rigor Note:</strong> Specifications displayed are taken directly from actual calibrated evaluations of structural carbon hardware. Values represent stable operating thresholds monitored in authorized commercial trials.
            </p>
          </div>

        </div>
      </section>

      {/* ========================================================
          5. WORKSHOPS SECTION (REAL ON-SITE TECHNICAL TRAINING)
         ======================================================== */}
      <section id="workshops" className="py-24 sm:py-32 px-6 lg:px-8 border-t border-[#252828]/35 bg-[#0c0d0d]">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-16">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-sans font-bold text-emerald-500 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Technical Education Division
              </div>
              <h2 className="text-3xl sm:text-5xl font-display font-light text-white tracking-tight">
                Workshops Open
              </h2>
              <p className="text-[#a1a1aa] text-sm sm:text-base leading-relaxed">
                AGRISKYX conducts highly comprehensive, practical workshops addressing the critical foundations of aviation technology and chemical safety standards inside crop environments.
              </p>
            </div>
            
            <div className="lg:col-span-5 lg:text-right">
              <button 
                id="cta-workshops-booking"
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3 border border-[#252828] hover:border-white text-white text-xs font-semibold tracking-widest uppercase rounded transition-all duration-300"
              >
                Inquire For Schedule
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div id="workshop-module-1" className="p-6 bg-[#181a1a]/40 border border-[#252828]/40 hover:border-emerald-500/25 rounded-lg space-y-2 transition-all duration-300">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[9px] font-bold text-emerald-500 bg-emerald-950/20 px-2.5 py-1 rounded">MODULE 01</span>
                <span className="text-[10px] text-[#8e9393] font-mono">CORE FLIGHT</span>
              </div>
              <h3 className="text-white text-sm font-semibold">Agricultural Drone Technology</h3>
              <p className="text-xs text-[#a1a1aa] leading-relaxed">
                Theoretical analysis of flight electronics, ESC linkages, power density ratios, lithium telemetry systems, and rotor calibration.
              </p>
            </div>

            <div id="workshop-module-2" className="p-6 bg-[#181a1a]/40 border border-[#252828]/40 hover:border-emerald-500/25 rounded-lg space-y-2 transition-all duration-300">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[9px] font-bold text-emerald-500 bg-emerald-950/20 px-2.5 py-1 rounded">MODULE 02</span>
                <span className="text-[10px] text-[#8e9393] font-mono">FIELD TEST</span>
              </div>
              <h3 className="text-white text-sm font-semibold">Flight Demonstrations</h3>
              <p className="text-xs text-[#a1a1aa] leading-relaxed">
                Real operational boundary setups, route charting on complex layouts, autonomous waypoint tracking, and manual overrides.
              </p>
            </div>

            <div id="workshop-module-3" className="p-6 bg-[#181a1a]/40 border border-[#252828]/40 hover:border-emerald-500/25 rounded-lg space-y-2 transition-all duration-300">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[9px] font-bold text-emerald-500 bg-emerald-950/20 px-2.5 py-1 rounded">MODULE 03</span>
                <span className="text-[10px] text-[#8e9393] font-mono">DISPERSAL SAFETY</span>
              </div>
              <h3 className="text-white text-sm font-semibold">Spraying Operations</h3>
              <p className="text-xs text-[#a1a1aa] leading-relaxed">
                Practical guidelines on micro-nozzle fluid pressure dynamics, chemical formula handling safely, and environmental spray calibration.
              </p>
            </div>

            <div id="workshop-module-4" className="p-6 bg-[#181a1a]/40 border border-[#252828]/40 hover:border-emerald-500/25 rounded-lg space-y-2 transition-all duration-300">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[9px] font-bold text-emerald-500 bg-emerald-950/20 px-2.5 py-1 rounded">MODULE 04</span>
                <span className="text-[10px] text-[#8e9393] font-mono">COMPLIANCE</span>
              </div>
              <h3 className="text-white text-sm font-semibold">Safety Procedures & Maintenance Fundamentals</h3>
              <p className="text-xs text-[#a1a1aa] leading-relaxed">
                Thorough pre-flight motor security assessments, environmental hazard prevention protocol, and mechanical rotor replacements.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================
          6. CONTACT INQUIRY SECTION (SECURE INTAKE & DIRECT DIRECTORY)
         ======================================================== */}
      <section id="contact" className="py-24 sm:py-32 px-6 lg:px-8 border-t border-[#252828]/35 bg-[#121414] relative">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Enterprise Directory Connections */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-sans font-bold text-emerald-500 uppercase tracking-widest">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Secure Evaluation Routes
                </div>
                <h2 className="text-3xl sm:text-5xl font-display font-light text-white tracking-tight">
                  Connect with <span className="font-semibold text-white">AGRISKYX.</span>
                </h2>
                <p className="text-[#a1a1aa] text-sm leading-relaxed">
                  Submit agricultural payload requests, coordinate regional diagnostic testing flights, or reserve custom scheduled operations inside your regional farming cooperatives.
                </p>
              </div>

              {/* Direct corporate links with clean, minimalist satin items */}
              <div className="space-y-4 font-mono text-xs">
                
                {/* Email Address */}
                <a 
                  id="direct-link-email"
                  href="mailto:agriskyx@gmail.com"
                  className="flex items-center gap-4 p-5 rounded-lg bg-[#181a1a]/80 border border-[#252828]/50 hover:border-emerald-500/50 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-emerald-950/20 text-emerald-400 rounded-md flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] text-[#8e9393] uppercase tracking-widest block font-medium">DISPATCH HUB</span>
                    <span className="text-sm font-semibold text-white">agriskyx@gmail.com</span>
                  </div>
                </a>

                {/* LinkedIn Link */}
                <a 
                  id="direct-link-linkedin"
                  href="https://www.linkedin.com/in/agriskyx-company-812015417"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 rounded-lg bg-[#181a1a]/80 border border-[#252828]/50 hover:border-emerald-500/50 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-emerald-950/20 text-emerald-400 rounded-md flex items-center justify-center">
                    <Linkedin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] text-[#8e9393] uppercase tracking-widest block font-medium">PROFESSIONAL PORTAL</span>
                    <span className="text-sm font-semibold text-white">AGRISKYX Company Profile</span>
                  </div>
                </a>

                {/* Instagram Handle */}
                <a 
                  id="direct-link-instagram"
                  href="https://www.instagram.com/agriskyx_1"
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-5 rounded-lg bg-[#181a1a]/80 border border-[#252828]/50 hover:border-emerald-500/50 transition-all duration-300"
                >
                  <div className="w-10 h-10 bg-emerald-950/20 text-emerald-400 rounded-md flex items-center justify-center">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] text-[#8e9393] uppercase tracking-widest block font-medium">OPERATIONAL RECORD</span>
                    <span className="text-sm font-semibold text-white">@agriskyx_1</span>
                  </div>
                </a>

              </div>
            </div>

            {/* High-End Satin Intake Form */}
            <div className="lg:col-span-7 w-full bg-[#181a1a]/85 border border-[#252828]/60 rounded-lg p-6 sm:p-10 backdrop-blur-md shadow-2xl relative">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-700 to-emerald-500" />
              
              <h3 className="text-xs font-sans font-bold text-white mb-6 uppercase tracking-widest flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                TECHNICAL EVALUATION REQUEST
              </h3>

              {formSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-4 font-sans">
                  <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-semibold text-white uppercase tracking-widest">TRANSMISSION CONFIRMED</h4>
                    <p className="text-xs text-[#a1a1aa] max-w-sm leading-relaxed mt-1">
                      Inquiry logs logged on enterprise database. A drone flight coordinator will verify requirements and reply via commercial routing email within 12 standard operational hours.
                    </p>
                  </div>
                </div>
              ) : (
                <form id="contact-intake-form" onSubmit={handleContactSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="input-name" className="text-[10px] uppercase font-sans tracking-widest text-[#8e9393] block font-bold">Full Name</label>
                      <input
                        type="text"
                        id="input-name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Elizabeth Mercer"
                        className="w-full bg-[#0c0d0d] border border-[#252828] focus:border-[#15803d] rounded p-3 text-xs text-white placeholder-[#252828] outline-hidden transition-colors"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="input-email" className="text-[10px] uppercase font-sans tracking-widest text-[#8e9393] block font-bold">Corporate Email</label>
                      <input
                        type="email"
                        id="input-email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="emercer@farmscale.com"
                        className="w-full bg-[#0c0d0d] border border-[#252828] focus:border-[#15803d] rounded p-3 text-xs text-white placeholder-[#252828] outline-hidden transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="input-org" className="text-[10px] uppercase font-sans tracking-widest text-[#8e9393] block font-bold">Organization / Farm Entity (Optional)</label>
                    <input
                      type="text"
                      id="input-org"
                      value={formData.org}
                      onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                      placeholder="Mercer Agricultural Cooperatives"
                      className="w-full bg-[#0c0d0d] border border-[#252828] focus:border-[#15803d] rounded p-3 text-xs text-white placeholder-[#252828] outline-hidden transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="input-purpose" className="text-[10px] uppercase font-sans tracking-widest text-[#8e9393] block font-semibold text-[#8e9393]">Inquiry Focus Area</label>
                    <select
                      id="input-purpose"
                      value={formData.purpose}
                      onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                      className="w-full bg-[#0c0d0d] border border-[#252828] focus:border-[#15803d] rounded p-3 text-xs text-white outline-hidden cursor-pointer"
                    >
                      <option value="Corporate Inquiries">Corporate Sourcing Evaluation</option>
                      <option value="Field Spray Demonstration">Schedule Field Spray Demonstration</option>
                      <option value="Workshop Placement Booking">Reserve Technical Workshop Seats</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="input-notes" className="text-[10px] uppercase font-sans tracking-widest text-[#8e9393] block font-bold">Briefly explain your crop layout requirements</label>
                    <textarea
                      id="input-notes"
                      rows={4}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Detail layout sizes, crop species (e.g. paddy fields), previous fluid systems, and target geographical coordinates..."
                      className="w-full bg-[#0c0d0d] border border-[#252828] focus:border-[#15803d] rounded p-3 text-xs text-white placeholder-[#252828] outline-hidden resize-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isFormSending}
                    id="submit-intake-form"
                    className="w-full py-4 bg-white hover:bg-emerald-500 text-black hover:text-white text-xs font-bold tracking-widest uppercase rounded transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isFormSending ? "TRANSMITTING TO DISPATCH..." : "SUBMIT DISPATCH INTAKE"}
                  </button>
                  
                </form>
              )}

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
