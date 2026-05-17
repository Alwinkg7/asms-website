import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Zap, Droplets, Hammer, Paintbrush, Wind, Sparkles, Bug, Wrench, Sofa, Scissors, Car, Shield, ArrowRight } from "lucide-react";

const CATS = [
  { i: Zap, n: "Electrician", p: 299 },
  { i: Droplets, n: "Plumber", p: 349 },
  { i: Hammer, n: "Carpenter", p: 399 },
  { i: Paintbrush, n: "Painter", p: 599 },
  { i: Wind, n: "AC Repair", p: 499 },
  { i: Sparkles, n: "Cleaning", p: 299 },
  { i: Bug, n: "Pest Control", p: 799 },
  { i: Wrench, n: "Appliance", p: 449 },
  { i: Sofa, n: "Interior", p: 999 },
  { i: Scissors, n: "Beauty", p: 599 },
  { i: Car, n: "Mechanic", p: 549 },
  { i: Shield, n: "Security", p: 899 },
];

const FEATURED = [
  { i: Zap, n: "Electrician", c: "from-amber-500/80 to-yellow-700/80", w: 247, img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=500&auto=format&fit=crop" },
  { i: Droplets, n: "Plumber", c: "from-blue-500/80 to-cyan-700/80", w: 189, img: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=500&auto=format&fit=crop" },
  { i: Hammer, n: "Carpenter", c: "from-orange-500/80 to-red-700/80", w: 156, img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=500&auto=format&fit=crop" },
  { i: Wind, n: "AC Repair", c: "from-sky-500/80 to-indigo-700/80", w: 203, img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=500&auto=format&fit=crop" },
  { i: Sparkles, n: "Cleaning", c: "from-emerald-500/80 to-teal-700/80", w: 312, img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=500&auto=format&fit=crop" },
  { i: Paintbrush, n: "Painter", c: "from-pink-500/80 to-rose-700/80", w: 134, img: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?q=80&w=500&auto=format&fit=crop" },
];

export function CategoriesSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".feat-card", 
        { y: 60, scale: 0.92 },
        {
          scrollTrigger: { trigger: ".feat-grid", start: "top 90%" },
          y: 0, scale: 1, duration: 0.7, stagger: 0.1, ease: "power3.out"
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const Row = ({ dir }: { dir: "left" | "right" }) => (
    <div className="flex gap-4 w-max" style={{ animation: `marquee-${dir} ${dir==="left"?40:50}s linear infinite` }}>
      {[...CATS, ...CATS].map((c, i) => (
        <div key={i} className="w-40 h-44 shrink-0 rounded-2xl bg-surface border border-border p-5 flex flex-col items-center justify-center gap-3 hover:border-primary hover:-translate-y-1 transition">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <c.i className="w-5 h-5 text-bg" />
          </div>
          <div className="text-sm font-semibold">{c.n}</div>
          <div className="text-xs text-accent">From ₹{c.p}</div>
        </div>
      ))}
    </div>
  );

  return (
    <section id="categories" ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <div className="text-xs tracking-[0.3em] text-accent mb-3">WHAT WE OFFER</div>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">Services for Every Need</h2>
        <p className="text-text-2 max-w-xl">Whatever your home needs — we've got the right expert.</p>
      </div>

      <div className="overflow-hidden mb-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"><Row dir="left" /></div>
      <div className="overflow-hidden mb-16 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]"><Row dir="right" /></div>

      <div className="feat-grid max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURED.map((f) => (
          <div key={f.n} className={`feat-card group relative aspect-[3/4] rounded-3xl border border-border p-7 overflow-hidden hover:-translate-y-2 transition cursor-pointer`}>
            <div className="absolute inset-0 z-0">
              <img src={f.img} alt={f.n} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            </div>
            <div className={`absolute inset-0 z-0 bg-gradient-to-br ${f.c} opacity-40 group-hover:opacity-60 transition-opacity duration-500`} />
            <div className="absolute inset-0 z-0 bg-bg/80 group-hover:bg-bg/60 transition-colors duration-500" />
            <div className="relative z-10 flex flex-col h-full">
              <div className="w-16 h-16 rounded-2xl bg-bg/80 backdrop-blur border border-border flex items-center justify-center mb-auto group-hover:scale-110 transition shadow-lg">
                <f.i className="w-7 h-7 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold mb-2 text-white">{f.n}</h3>
                <p className="text-sm text-text-2 mb-4">{f.w} workers available</p>
                <div className="flex items-center gap-2 text-sm text-accent font-semibold">Book now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" /></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
