import { useState, useEffect, useRef } from "react";
import aboutImg from './assets/pexels-wesley-novais-2150620479-35285560.jpg'

const ArcLogo = ({ width = 64, height = 32, color = "white" }) => (
  <svg width={width} height={height} viewBox="500 300 920 480" xmlns="http://www.w3.org/2000/svg">
    <path fill={color} d="M559.19,405.74v357.85c0,3.83,2.72,5.79,6.09,4.41,33.16-13.17,66.6-24.64,100.83-34.73,3.68-1.04,6.68-4.97,6.68-8.8v-173.1c0-3.83,3-7.76,6.71-8.76h0c3.71-1,6.74,1.32,6.74,5.14v173.1c0,3.83,3.02,6.14,6.77,5.18,36.51-9.28,73.39-16.21,110.62-21.9,3.99-.58,7.24-4.12,7.24-7.95v-357.85c0-3.83-3.25-6.49-7.24-5.91-82.07,12.64-161.16,33.2-238.36,63.86-3.38,1.38-6.09,5.63-6.09,9.45ZM679.5,481.02h0c-3.71,1-6.71-1.27-6.71-5.1v-47.72c0-3.83,3-7.76,6.71-8.76h0c3.71-1,6.74,1.32,6.74,5.14v47.72c0,3.83-3.03,7.72-6.74,8.72Z"/>
    <path fill={color} d="M1100.02,328.62c-89.3-9.64-177.97-9.64-267.27,0-4.05.47-7.32,3.99-7.32,7.81v357.85c0,3.83,3.27,6.53,7.32,6.05,39.4-4.28,78.64-6.79,118.27-7.63,4.23-.06,7.67-3.18,7.67-7.01v-173.1c0-3.83,3.44-6.96,7.69-6.96h0c4.25,0,7.69,3.13,7.69,6.96v173.1c0,3.83,3.44,6.95,7.67,7.01,39.63.85,78.87,3.35,118.28,7.64,4.05.47,7.32-2.22,7.32-6.05v-183.03c0-2.48-1.39-4.94-3.65-6.45-11.1-7.41-16.69-11.05-27.92-18.2-4.94-3.14-4.94-9.81,0-12.01,11.23-5.01,16.82-7.44,27.92-12.18,2.26-.97,3.65-3.08,3.65-5.56v-120.43c0-3.83-3.27-7.34-7.32-7.81ZM966.38,444.05h0c-4.25,0-7.69-3.08-7.69-6.91v-47.72c0-3.83,3.44-6.96,7.69-6.96h0c4.25,0,7.69,3.13,7.69,6.96v47.72c0,3.83-3.44,6.91-7.69,6.91Z"/>
    <path fill={color} d="M1259.98,475.92v-47.72c0-3.83-3-7.76-6.71-8.76h0c-3.71-1-6.74,1.32-6.74,5.14v232.47c0,3.83,3.03,7.72,6.74,8.72h0c3.72,1,6.71-1.27,6.71-5.1v-109.3c0-3.83,3-6.11,6.68-5.06,34.22,10.09,67.66,21.55,100.81,34.72,3.38,1.38,6.09,5.63,6.09,9.46v173.1c0,3.83-2.72,5.79-6.09,4.41-77.21-30.66-156.29-51.22-238.36-63.86-3.99-.58-7.24-4.12-7.24-7.95v-357.85c0-3.83,3.25-6.49,7.24-5.91,82.06,12.64,161.15,33.2,238.36,63.86,3.38,1.38,6.09,5.63,6.09,9.45v109.3c0,3.83-2.72,5.79-6.09,4.41-33.16-13.17-66.6-24.64-100.81-34.72-3.68-1.04-6.68-4.98-6.68-8.8Z"/>
  </svg>
);

const ChevronDown = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6"/>
  </svg>
);

const benefits = [
  {
    title: "Faster Recovery",
    desc: "Reduce muscle soreness and speed up recovery after workouts or injuries. Get back to doing what you love, sooner.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Pain & Inflammation Relief",
    desc: "A non-invasive approach to managing joint pain, stiffness, and chronic inflammation without medication.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" strokeLinecap="round"/>
        <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round"/>
        <line x1="9" y1="9" x2="9.01" y2="9" strokeLinecap="round" strokeWidth="2"/>
        <line x1="15" y1="9" x2="15.01" y2="9" strokeLinecap="round" strokeWidth="2"/>
      </svg>
    ),
  },
  {
    title: "Skin Health & Rejuvenation",
    desc: "Boost collagen production, improve skin tone, and reduce the appearance of fine lines, scars, and blemishes.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 3c-1.2 0-2.4.6-3 1.5C8.4 5.3 7.2 7 7 9c-.3 3 1.5 6 5 9 3.5-3 5.3-6 5-9-.2-2-1.4-3.7-2-4.5-.6-.9-1.8-1.5-3-1.5z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Energy & Wellbeing",
    desc: "Support your body at a cellular level. Many clients report improved energy, better sleep, and an overall sense of wellbeing.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <circle cx="12" cy="12" r="5" strokeLinecap="round"/>
        <line x1="12" y1="1" x2="12" y2="3" strokeLinecap="round"/>
        <line x1="12" y1="21" x2="12" y2="23" strokeLinecap="round"/>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" strokeLinecap="round"/>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" strokeLinecap="round"/>
        <line x1="1" y1="12" x2="3" y2="12" strokeLinecap="round"/>
        <line x1="21" y1="12" x2="23" y2="12" strokeLinecap="round"/>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" strokeLinecap="round"/>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" strokeLinecap="round"/>
      </svg>
    ),
  },
];

const steps = [
  { num: "01", title: "Book", desc: "Choose a session time that works for you and book online in seconds." },
  { num: "02", title: "Visit", desc: "Arrive at our Melbourne clinic, relax, and enjoy your session. Most take just 10 to 20 minutes." },
  { num: "03", title: "Recover", desc: "Let your body do the rest. Consistent sessions deliver the best long-term results." },
];

export default function ArcLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef(null);
  const aboutRef = useRef(null);
  const benefitsRef = useRef(null);
  const howRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');

        html { scroll-behavior: smooth; }

        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }

        .glow-line {
          background: linear-gradient(90deg, transparent, rgba(179,179,179,0.3), transparent);
          height: 1px;
        }

        .hero-gradient {
          background: radial-gradient(ellipse at 50% 0%, rgba(179,179,179,0.08) 0%, transparent 70%),
                      radial-gradient(ellipse at 80% 100%, rgba(140,140,140,0.05) 0%, transparent 50%);
        }

        .benefit-card {
          background: linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%);
          border: 1px solid rgba(255,255,255,0.06);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .benefit-card:hover {
          border-color: rgba(179,179,179,0.3);
          background: linear-gradient(135deg, rgba(179,179,179,0.05) 0%, rgba(255,255,255,0.02) 100%);
          transform: translateY(-4px);
        }

        .step-card {
          border-left: 1px solid rgba(255,255,255,0.08);
          transition: border-color 0.4s ease;
        }
        .step-card:hover {
          border-left-color: rgba(179,179,179,0.5);
        }

        .cta-btn {
          background: linear-gradient(135deg, #d4d4d4 0%, #a3a3a3 50%, #b8b8b8 100%);
          transition: all 0.3s ease;
          letter-spacing: 0.15em;
          color: #0a0a0a;
          border: 1px solid rgba(255,255,255,0.2);
        }
        .cta-btn:hover {
          background: linear-gradient(135deg, #e0e0e0 0%, #b3b3b3 50%, #c9c9c9 100%);
          transform: translateY(-2px);
          box-shadow: 0 8px 30px rgba(179,179,179,0.25);
        }

        .cta-btn-outline {
          border: 1px solid rgba(255,255,255,0.2);
          transition: all 0.3s ease;
          letter-spacing: 0.15em;
        }
        .cta-btn-outline:hover {
          border-color: rgba(179,179,179,0.6);
          background: rgba(179,179,179,0.1);
        }

        .nav-link {
          position: relative;
          letter-spacing: 0.12em;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 1px;
          background: rgba(179,179,179,0.6);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }

        .grain {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          pointer-events: none;
          opacity: 0.03;
          z-index: 9999;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        }

        .pulse-dot {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .scroll-indicator {
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(8px); }
        }
      `}</style>

      <div className="grain" />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5" : ""
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <ArcLogo width={64} height={32} color="white" />
          
          <div className="hidden md:flex items-center gap-10">
            {["About", "Benefits", "How It Works"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase().replace(/\s/g, "-"))}
                className="nav-link text-[11px] font-medium uppercase text-white/60 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollTo("booking")}
              className="cta-btn text-[11px] font-semibold uppercase px-6 py-2.5 rounded-full text-[#0a0a0a]"
            >
              Book Now
            </button>
          </div>

          <button className="md:hidden text-white/60" onClick={() => setMenuOpen(!menuOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round"/>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" strokeLinecap="round"/>
                  <line x1="4" y1="17" x2="20" y2="17" strokeLinecap="round"/>
                </>
              )}
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-lg border-t border-white/5 px-6 py-8">
            {["About", "Benefits", "How It Works", "Book Now"].map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item === "Book Now" ? "booking" : item.toLowerCase().replace(/\s/g, "-"))}
                className="block w-full text-left py-3 text-sm uppercase tracking-widest text-white/60 hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="hero-gradient relative min-h-screen flex items-center justify-center px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1920&q=80')] bg-cover bg-center opacity-[0.04]" />
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="reveal flex justify-center mb-8">
            <ArcLogo width={120} height={60} color="white" />
          </div>
          
          <p className="reveal reveal-delay-1 text-[11px] uppercase tracking-[0.3em] text-white/40 mb-6 font-medium">
            Accelerated Recovery Club
          </p>
          
          <h1 className="reveal reveal-delay-2 text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight mb-8">
            Recover Faster.{" "}
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal text-white/80">
              Feel Better.
            </span>
            <br />
            <span className="text-white/50">Glow From Within.</span>
          </h1>
          
          <p className="reveal reveal-delay-3 text-base md:text-lg text-white/40 max-w-xl mx-auto mb-12 font-light leading-relaxed">
            Melbourne's dedicated red light therapy and wellness club. Non-invasive treatments designed to help your body heal, recover, and perform at its best.
          </p>
          
          <div className="reveal reveal-delay-4 flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => scrollTo("booking")} className="cta-btn text-[11px] font-semibold uppercase px-10 py-4 rounded-full text-[#0a0a0a]">
              Book Your Session
            </button>
            <button onClick={() => scrollTo("about")} className="cta-btn-outline text-[11px] font-medium uppercase px-10 py-4 rounded-full text-white/60">
              Learn More
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 scroll-indicator">
          <ChevronDown />
        </div>
      </section>

      <div className="glow-line" />

      {/* About */}
      <section id="about" ref={aboutRef} className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">About ARC</p>
            <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight mb-8 leading-[1.15]">
              Accelerated Recovery,{" "}
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                Real Results
              </span>
            </h2>
            <p className="reveal reveal-delay-2 text-white/40 font-light leading-relaxed mb-6">
              ARC is a fitness and wellness clinic built around the science of red light therapy. Using targeted wavelengths of red and near-infrared light, our treatments stimulate your body's natural healing processes at a cellular level.
            </p>
            <p className="reveal reveal-delay-3 text-white/40 font-light leading-relaxed">
              Whether you're recovering from training, managing pain, improving your skin, or simply looking to feel your best, ARC offers a safe, relaxing, and effective way to support your health goals.
            </p>
            <div className="reveal reveal-delay-4 mt-8 flex items-center gap-3 text-white/25 text-sm">
              <span className="w-8 h-[1px] bg-white/20" />
              No UV. No downtime. Just results.
            </div>
          </div>
          
          <div className="reveal reveal-delay-2 relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-white/5">
              <img
                src={aboutImg}
                alt="Wellness and recovery"
                className="w-full h-full object-cover opacity-70"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border border-white/10 rounded-xl flex items-center justify-center bg-[#0a0a0a]">
              <div className="text-center">
                <span className="text-2xl font-light">10</span>
                <p className="text-[9px] uppercase tracking-widest text-white/40">min sessions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* Benefits */}
      <section id="benefits" ref={benefitsRef} className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">Why Red Light Therapy</p>
            <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight">
              What It Can Do{" "}
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                For You
              </span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((b, i) => (
              <div key={b.title} className={`reveal reveal-delay-${i + 1} benefit-card rounded-2xl p-8 md:p-10`}>
                <div className="text-white/30 mb-6">{b.icon}</div>
                <h3 className="text-lg font-medium tracking-tight mb-3">{b.title}</h3>
                <p className="text-white/40 font-light leading-relaxed text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* How It Works */}
      <section id="how-it-works" ref={howRef} className="py-24 md:py-36 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <p className="reveal text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 font-medium">How It Works</p>
            <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight">
              Simple. Relaxing.{" "}
              <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
                Effective.
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-0">
            {steps.map((s, i) => (
              <div key={s.num} className={`reveal reveal-delay-${i + 1} step-card p-8 md:p-10 ${i === 0 ? "border-l-0 md:border-l" : ""}`}>
                <span className="text-4xl font-extralight text-white/10 block mb-6">{s.num}</span>
                <h3 className="text-xl font-medium tracking-tight mb-3">{s.title}</h3>
                <p className="text-white/40 font-light leading-relaxed text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* CTA */}
      <section id="booking" ref={ctaRef} className="py-24 md:py-36 px-6 md:px-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(179,179,179,0.04)] to-transparent" />
        
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-white/30 mb-6 font-medium">
              <span className="pulse-dot w-2 h-2 rounded-full bg-[#b3b3b3]" />
              Now Accepting Bookings
            </span>
          </div>
          
          <h2 className="reveal reveal-delay-1 text-3xl md:text-5xl font-light tracking-tight mb-6 leading-[1.15]">
            Ready to Feel the{" "}
            <span style={{ fontFamily: "'Playfair Display', serif" }} className="italic font-normal">
              Difference?
            </span>
          </h2>
          
          <p className="reveal reveal-delay-2 text-white/40 font-light leading-relaxed mb-12 max-w-lg mx-auto">
            Your first step toward better recovery, healthier skin, and improved wellbeing starts here.
          </p>
          
          <div className="reveal reveal-delay-3">
            <a href="#" className="cta-btn inline-block text-[11px] font-semibold uppercase px-12 py-4 rounded-full text-[#0a0a0a]">
              Book Your Session
            </a>
          </div>
        </div>
      </section>

      <div className="glow-line" />

      {/* Footer */}
      <footer className="py-16 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
            <div className="flex justify-center md:justify-start mb-3">
              <ArcLogo width={56} height={28} color="white" />
            </div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/25 font-medium">
                Accelerated Recovery Club
              </p>
              <p className="text-[11px] text-white/20 mt-1">Melbourne, Australia</p>
            </div>

            <div className="flex items-center gap-8">
              {/* Instagram */}
              <a href="#" className="text-white/25 hover:text-white/60 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5"/>
                  <circle cx="12" cy="12" r="5"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                </svg>
              </a>
              {/* Facebook */}
              <a href="#" className="text-white/25 hover:text-white/60 transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/5 text-center">
            <p className="text-[10px] text-white/15 uppercase tracking-widest">
              &copy; 2026 ARC. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}