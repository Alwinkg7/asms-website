import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { ArrowRight, Play, MapPin, Star, Zap, Droplets, Sparkles } from "lucide-react";
import { ThreeBackground } from "@/components/sections/ThreeBackground";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function HeroSection() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.from(".hero-badge", { opacity: 0, scale: 0.8, duration: 0.5 })
      .from(".hero-word", { y: 80, opacity: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "+=0.1")
      .from(".hero-sub", { opacity: 0, y: 20, duration: 0.6 }, "-=0.3")
      .from(".hero-cta", { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, "-=0.2")
      .from(".hero-trust", { opacity: 0, y: 10, duration: 0.4, stagger: 0.06 }, "-=0.2")
      .from(".hero-phone", { opacity: 0, x: 80, duration: 0.9, ease: "power3.out" }, "-=0.8");
  }, []);

  return (
    <section className="relative min-h-screen pt-24 pb-12 overflow-hidden">
      <ThreeBackground />
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-sm text-accent mb-8">
            <Zap className="w-3.5 h-3.5" /> Trusted by 50,000+ customers across India
          </div>
          <h1 ref={headlineRef} className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6">
            <span className="block overflow-hidden"><span className="hero-word inline-block">Book Trusted</span></span>
            <span className="block overflow-hidden"><span className="hero-word inline-block">Service Experts</span></span>
            <span className="block overflow-hidden"><span className="hero-word inline-block gradient-text">in Minutes</span></span>
          </h1>
          <p className="hero-sub text-lg text-text-2 max-w-xl mb-8 leading-relaxed">
            From electricians to cleaners — connect instantly with verified professionals near you. Real-time tracking, secure payments, guaranteed satisfaction.
          </p>
          <div className="flex flex-wrap gap-3 mb-8">
            <button className="hero-cta group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-accent text-bg font-semibold hover:scale-105 transition glow-accent">
              Book a Service <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </button>
            <button className="hero-cta inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-primary text-text-1 font-semibold hover:bg-primary/10 transition">
              Become a Worker
            </button>
            <button className="hero-cta inline-flex items-center gap-2 text-text-2 hover:text-text-1 transition">
              <span className="w-9 h-9 rounded-full border border-border flex items-center justify-center"><Play className="w-3.5 h-3.5 fill-current" /></span>
              Watch how it works
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {["🔒 Verified professionals", "⭐ 4.9/5 average rating", "🚀 30-min response time", "💳 Secure payments"].map((t) => (
              <span key={t} className="hero-trust text-xs px-3 py-1.5 rounded-full border border-border text-text-2">{t}</span>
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
      <motion.div
        animate={{ y: [0, -16, 0], rotateY: [8, 12, 8] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[280px] h-[560px] rounded-[3rem] bg-surface border border-border p-3 glow-primary"
      >
        <div className="w-full h-full rounded-[2.5rem] bg-bg overflow-hidden p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-lg">Book a Service</h3>
            <div className="w-8 h-8 rounded-full bg-surface-2" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {[{i:Zap,l:"Electric"},{i:Droplets,l:"Plumber"},{i:Sparkles,l:"Cleaner"}].map(({i:I,l}) => (
              <div key={l} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-2 text-xs">
                <I className="w-3 h-3 text-accent" /> {l}
              </div>
            ))}
          </div>
          <div className="h-32 rounded-xl bg-surface-2 relative overflow-hidden">
            <div className="absolute inset-0 opacity-40" style={{backgroundImage:"radial-gradient(circle at 30% 40%, #6C63FF22 0%, transparent 50%), radial-gradient(circle at 70% 60%, #00F5A022 0%, transparent 50%)"}}/>
            <MapPin className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-accent" />
          </div>
          <div className="rounded-xl bg-surface-2 p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent" />
            <div className="flex-1">
              <div className="text-sm font-semibold">John Mathew</div>
              <div className="text-xs text-text-3 flex items-center gap-1"><Star className="w-3 h-3 fill-accent text-accent"/> 4.9 · 1.2 km</div>
            </div>
          </div>
          <button className="mt-auto w-full py-3 rounded-xl bg-accent text-bg font-semibold text-sm">Book Now</button>
        </div>
      </motion.div>

      <motion.div initial={{opacity:0,scale:0.7}} animate={{opacity:1,scale:1}} transition={{delay:1.6, type:"spring"}} className="absolute -top-2 -left-16 surface-blur border border-border rounded-xl p-3 text-xs flex items-center gap-2 shadow-xl hidden md:flex">
        <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">✓</span>
        <span>John is on the way</span>
      </motion.div>
      <motion.div initial={{opacity:0,scale:0.7}} animate={{opacity:1,scale:1}} transition={{delay:1.9, type:"spring"}} className="absolute top-1/3 -right-12 surface-blur border border-border rounded-xl p-3 text-xs flex items-center gap-2 shadow-xl hidden md:flex">
        <Star className="w-4 h-4 fill-accent text-accent"/>
        <span>4.9 — Highly rated</span>
      </motion.div>
      <motion.div initial={{opacity:0,scale:0.7}} animate={{opacity:1,scale:1}} transition={{delay:2.2, type:"spring"}} className="absolute -bottom-2 -right-8 surface-blur border border-border rounded-xl p-3 text-xs flex items-center gap-2 shadow-xl hidden md:flex">
        <span className="text-accent">💳</span>
        <span>Payment secured</span>
      </motion.div>
    </div>
  );
}
