import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Users, MapPin, CheckCircle2, Calendar, Star } from "lucide-react";

const STEPS = [
  { i: Search, t: "Describe your need", d: "Tell us what you need — choose a service category, set your location, and pick a preferred time slot.", n: "01" },
  { i: Users, t: "We match you instantly", d: "Our smart engine finds the best verified professional near you based on skill, rating, and availability.", n: "02" },
  { i: MapPin, t: "Track in real time", d: "Watch your professional navigate to you on the live map. Get SMS updates at every step.", n: "03" },
  { i: CheckCircle2, t: "Rate and pay securely", d: "Once done, pay via any method. Leave a review. Your next booking is even faster.", n: "04" },
];

export function HowItWorksSection() {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current!;
      const sections = gsap.utils.toArray<HTMLElement>(".step-panel");
      const tween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          pin: true,
          scrub: 1,
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          onUpdate: (s) => {
            if (progressRef.current) progressRef.current.style.width = `${s.progress*100}%`;
          },
        },
      });
      return () => { tween.scrollTrigger?.kill(); tween.kill(); };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="how" ref={ref} className="relative bg-surface py-24 lg:py-0 lg:h-screen overflow-hidden">
      <div className="lg:hidden max-w-2xl mx-auto px-6">
        <div className="text-xs tracking-[0.3em] text-accent mb-3">THE PROCESS</div>
        <h2 className="font-display text-4xl font-bold mb-12">From Request to Done — in 4 Steps</h2>
        <div className="space-y-8 relative">
          {STEPS.map((s, i) => (
            <div key={i} className="relative pl-16">
              <div className="absolute left-0 top-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center"><s.i className="w-5 h-5 text-bg"/></div>
              {i < STEPS.length-1 && <div className="absolute left-6 top-12 w-px h-full border-l-2 border-dashed border-border" />}
              <div className="text-xs text-text-3 mb-1">STEP {s.n}</div>
              <h3 className="font-display text-xl font-bold mb-2">{s.t}</h3>
              <p className="text-text-2 text-sm">{s.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden lg:block h-full">
        <div className="absolute top-0 inset-x-0 h-1 bg-border z-20"><div ref={progressRef} className="h-full bg-gradient-to-r from-primary to-accent w-0" /></div>
        <div className="absolute top-12 left-12 z-20">
          <div className="text-xs tracking-[0.3em] text-accent mb-2">THE PROCESS</div>
          <h2 className="font-display text-3xl font-bold">From Request to Done — in 4 Steps</h2>
        </div>
        <div ref={trackRef} className="flex h-full" style={{ width: `${STEPS.length * 100}vw` }}>
          {STEPS.map((s, i) => (
            <div key={i} className="step-panel w-screen h-screen flex items-center justify-center px-24">
              <div className="grid grid-cols-2 gap-16 max-w-6xl items-center">
                <div>
                  <div className="text-7xl font-display font-extrabold text-text-3/20 mb-4">{s.n}</div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6"><s.i className="w-7 h-7 text-bg"/></div>
                  <h3 className="font-display text-4xl font-bold mb-4">{s.t}</h3>
                  <p className="text-text-2 text-lg leading-relaxed">{s.d}</p>
                </div>
                <StepVisual step={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepVisual({ step }: { step: number }) {
  if (step === 0) return (
    <div className="rounded-3xl bg-bg border border-border p-6 space-y-3">
      <div className="text-xs text-text-3">SERVICE</div>
      <div className="rounded-xl bg-surface-2 p-3 flex items-center gap-2"><Search className="w-4 h-4 text-accent"/><span className="text-sm">Electrician</span></div>
      <div className="text-xs text-text-3">DATE & TIME</div>
      <div className="rounded-xl bg-surface-2 p-3 flex items-center gap-2"><Calendar className="w-4 h-4 text-accent"/><span className="text-sm">Today, 6:30 PM</span></div>
      <div className="text-xs text-text-3">LOCATION</div>
      <div className="rounded-xl bg-surface-2 p-3 flex items-center gap-2"><MapPin className="w-4 h-4 text-accent"/><span className="text-sm">Indiranagar, Bangalore</span></div>
    </div>
  );
  if (step === 1) return (
    <div className="relative aspect-square rounded-3xl bg-bg border border-border overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-accent flex items-center justify-center text-bg font-bold animate-pulse-glow">YOU</div>
      {[0,1,2,3].map((i) => {
        const a = (i/4)*Math.PI*2; const r = 130;
        return <div key={i} style={{left:`calc(50% + ${Math.cos(a)*r}px)`, top:`calc(50% + ${Math.sin(a)*r}px)`}} className="absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary/30 border border-primary flex items-center justify-center text-xs">W{i+1}</div>;
      })}
    </div>
  );
  if (step === 2) return (
    <div className="aspect-square rounded-3xl bg-bg border border-border relative overflow-hidden">
      <div className="absolute inset-0" style={{backgroundImage:"radial-gradient(circle at 30% 30%,#6C63FF20,transparent 50%),radial-gradient(circle at 70% 70%,#00F5A020,transparent 50%)"}}/>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
        <path d="M20,180 Q60,100 100,120 T180,30" stroke="#00F5A0" strokeWidth="2" strokeDasharray="4 4" fill="none"/>
      </svg>
      <div className="absolute top-6 right-6 w-4 h-4 rounded-full bg-accent animate-pulse-glow" />
      <div className="absolute bottom-6 left-6 w-4 h-4 rounded-full bg-primary" />
    </div>
  );
  return (
    <div className="rounded-3xl bg-bg border border-border p-8 text-center">
      <div className="w-20 h-20 mx-auto rounded-full bg-accent/20 flex items-center justify-center mb-4"><CheckCircle2 className="w-10 h-10 text-accent"/></div>
      <div className="font-display text-2xl font-bold mb-2">Payment Successful</div>
      <div className="text-text-2 text-sm mb-6">₹599 paid via UPI</div>
      <div className="flex justify-center gap-1">{[1,2,3,4,5].map(i=><Star key={i} className="w-6 h-6 fill-accent text-accent"/>)}</div>
    </div>
  );
}
