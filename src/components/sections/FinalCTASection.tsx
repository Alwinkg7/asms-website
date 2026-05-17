import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function FinalCTASection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".cta-head", 
        { y: 50, scale: 0.95 },
        {
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
          y: 0, scale: 1, duration: 0.8, ease: "power3.out"
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <span className="font-display font-extrabold text-[28vw] leading-none text-white/[0.02] select-none">SERVICE</span>
      </div>
      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <h2 className="cta-head font-display text-4xl md:text-6xl font-extrabold mb-5">Ready to get started?</h2>
        <p className="text-text-2 text-lg mb-8">Join thousands of customers and professionals already using HireUs.</p>
        <div className="flex flex-wrap gap-3 justify-center mb-5">
          <button className="px-7 py-3.5 rounded-full bg-accent text-bg font-semibold hover:scale-105 transition glow-accent">Book a Service</button>
          <button className="px-7 py-3.5 rounded-full border border-primary text-text-1 font-semibold hover:bg-primary/10 transition">Join as Worker</button>
        </div>
        <p className="text-xs text-text-3">No credit card required • Cancel anytime • Setup in under 2 minutes</p>
      </div>
    </section>
  );
}
