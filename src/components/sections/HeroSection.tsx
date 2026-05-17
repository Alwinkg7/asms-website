import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { ArrowRight, Play, MapPin, Star, Zap, Droplets, Sparkles } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });
      tl.from(".hero-badge", { opacity: 0, scale: 0.8, duration: 0.5 })
        .from(".hero-word", { y: 80, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "+=0.1")
        .from(".hero-sub", { opacity: 0, y: 20, duration: 0.6 }, "-=0.3")
        .fromTo(".hero-cta", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=0.2")
        .from(".hero-trust", { opacity: 0, y: 10, duration: 0.4, stagger: 0.06 }, "-=0.2")
        .from(".hero-phone", { opacity: 0, x: 80, duration: 0.9, ease: "power3.out" }, "-=0.8");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative min-h-screen pt-32 pb-12 overflow-hidden bg-bg">
      {/* Background decorations matching the image */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4 pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      
      {/* Dot pattern */}
      <div className="absolute top-32 right-[45%] w-64 h-64 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(0,102,255,0.15) 1px, transparent 0)', backgroundSize: '24px 24px' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-[#F0F7FF] text-sm text-primary font-medium mb-8">
            <Zap className="w-4 h-4" /> Trusted by 50,000+ customers across India
          </div>
          <h1 ref={headlineRef} className="font-display font-extrabold text-5xl md:text-6xl lg:text-[76px] leading-[1.05] mb-6 text-text-1 tracking-tight">
            <span className="block overflow-hidden"><span className="hero-word inline-block">Book Trusted</span></span>
            <span className="block overflow-hidden"><span className="hero-word inline-block">Service Experts</span></span>
            <span className="block overflow-hidden"><span className="hero-word inline-block text-primary">in Minutes</span></span>
          </h1>
          <p className="hero-sub text-lg text-text-2 max-w-xl mb-8 leading-relaxed">
            From electricians to cleaners — connect instantly with verified professionals near you. Real-time tracking, secure payments, guaranteed satisfaction.
          </p>
          <div className="flex flex-wrap gap-4 mb-8">
            <button className="hero-cta group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 transition shadow-lg shadow-primary/20">
              Book Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </button>
            <button className="hero-cta inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-border text-text-1 font-semibold hover:bg-surface-2 transition cursor-pointer" onClick={(e) => { e.preventDefault(); document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" }); }} >
              Explore Services <span className="grid grid-cols-2 gap-0.5 ml-1"><span className="w-1.5 h-1.5 bg-current rounded-sm"></span><span className="w-1.5 h-1.5 bg-current rounded-sm"></span><span className="w-1.5 h-1.5 bg-current rounded-sm"></span><span className="w-1.5 h-1.5 bg-current rounded-sm"></span></span>
            </button>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              { icon: "🛡️", text: "Verified professionals" },
              { icon: "⭐", text: "4.9/5 average rating" },
              { icon: "⚡", text: "30-min response time" },
              { icon: "🔒", text: "Secure payments" }
            ].map((t) => (
              <span key={t.text} className="hero-trust flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-border bg-surface text-text-2 shadow-sm font-medium">
                <span>{t.icon}</span> {t.text}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-phone relative flex justify-center">
          <PhoneMockup />
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { v: 50, s: "K+", l: "customers" },
          { v: 10, s: "K+", l: "workers" },
          { v: 4.9, s: "★", l: "rating", float: true },
          { v: 30, s: "min", l: "avg response" },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <div className="font-display text-3xl md:text-4xl font-bold gradient-text">
              {s.float ? "4.9" : <AnimatedCounter to={s.v} />}{s.s}
            </div>
            <div className="text-xs text-text-3 mt-1 uppercase tracking-wider">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 animate-bounce-down text-text-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
      </div>
    </section>
  );
}

function PhoneMockup() {
  return (
    <div className="relative" style={{ perspective: "1000px" }}>
      {/* Background large circles behind phone to simulate the image */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <motion.div
        animate={{ y: [0, -16, 0], rotateY: [-5, -2, -5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[300px] h-[600px] rounded-[3rem] bg-white border-[8px] border-gray-900 shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="w-full h-full bg-white flex flex-col gap-4 pt-12 px-5 pb-6">
          {/* Top notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl" />
          
          <div className="text-center mb-2">
            <h3 className="font-display font-bold text-lg text-text-1">Find a Service</h3>
          </div>
          
          <div className="flex gap-2 flex-wrap justify-center mb-2">
            {[{i:Zap,l:"Electric"},{i:Droplets,l:"Plumber"},{i:Sparkles,l:"Cleaner"}].map(({i:I,l}) => (
              <div key={l} className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-border shadow-sm text-xs font-medium text-text-2">
                <I className="w-3.5 h-3.5 text-primary" /> {l}
              </div>
            ))}
          </div>
          
          <div className="h-40 rounded-2xl bg-surface-2 relative overflow-hidden border border-border">
            {/* Map lines */}
            <svg className="absolute inset-0 w-full h-full text-border" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 40 L100 0 L200 80 L300 20 M0 120 L100 80 L200 160 L300 100" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M150 80 L220 120" stroke="#0066FF" strokeWidth="2" fill="none" />
            </svg>
            <MapPin className="absolute top-[80px] left-[150px] -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-primary fill-primary" />
          </div>
          
          <div className="rounded-2xl bg-white border border-border p-4 flex items-center gap-4 shadow-sm mt-auto">
            <img src="https://ui-avatars.com/api/?name=John+Mathew&background=0066FF&color=fff" alt="Worker" className="w-12 h-12 rounded-full" />
            <div className="flex-1">
              <div className="text-sm font-bold text-text-1">John Mathew</div>
              <div className="text-xs text-text-2 flex items-center gap-1 mt-1 font-medium"><Star className="w-3.5 h-3.5 fill-primary text-primary"/> 4.9 · 1.2 km</div>
            </div>
          </div>
          
          <button className="w-full py-4 rounded-xl bg-primary text-white font-bold text-sm shadow-md shadow-primary/20 hover:bg-primary/90 transition">Book Now</button>
        </div>
      </motion.div>

      {/* Floating Badges */}
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.5, type:"spring"}} className="absolute top-12 -left-12 bg-white border border-border rounded-xl px-4 py-3 text-xs flex items-center gap-2.5 shadow-xl font-medium text-text-1 hidden md:flex z-20">
        <span className="w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center text-white"><Zap className="w-3 h-3" /></span>
        <span>John is on the way</span>
      </motion.div>
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.7, type:"spring"}} className="absolute top-1/2 -right-16 bg-white border border-border rounded-xl px-4 py-3 text-xs flex items-center gap-2.5 shadow-xl font-medium text-text-1 hidden md:flex z-20">
        <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center text-white"><Star className="w-3 h-3 fill-current"/></span>
        <span>4.9 — Highly rated</span>
      </motion.div>
      <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.9, type:"spring"}} className="absolute -bottom-6 right-4 bg-white border border-border rounded-xl px-4 py-3 text-xs flex items-center gap-2.5 shadow-xl font-medium text-text-1 hidden md:flex z-20">
        <span className="text-[#10B981]">🔒</span>
        <span>Payment secured</span>
      </motion.div>
    </div>
  );
}
