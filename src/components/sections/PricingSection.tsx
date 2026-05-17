import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check } from "lucide-react";

const PLANS = [
  { badge: "Always Free", t: "Customer Account", p: "₹0", s: "No subscription ever",
    f: ["Book any service","Track in real time","Secure payment gateway","24/7 support","Review and rate workers"], cta: "Sign up free" },
  { badge: "Most Popular", t: "Worker — Starter", p: "12%", s: "Per completed job", featured: true,
    f: ["Up to 20 jobs/month","Real-time job matching","Instant payout","Profile listing","Basic support"], cta: "Join as worker" },
  { badge: "Best Value", t: "Worker — Pro", p: "8%", s: "+ ₹499/month",
    f: ["Unlimited jobs","Priority matching","Profile boost","Dedicated support","Analytics dashboard","Training resources"], cta: "Go Pro" },
];

export function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".price-card", 
        { y: 60, scale: 0.95 },
        {
          scrollTrigger: { trigger: ref.current, start: "top 80%" },
          y: 0, scale: 1, stagger: 0.15, duration: 0.7, ease: "power3.out"
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section id="pricing" ref={ref} className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-12">
        <div className="text-xs tracking-[0.3em] text-accent mb-3">PRICING</div>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">Simple, Transparent Pricing</h2>
        <p className="text-text-2">No subscriptions for customers. Workers pay only when they earn.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {PLANS.map((p) => (
          <div key={p.t} className={`price-card relative rounded-3xl p-8 border ${p.featured ? "border-primary bg-surface animate-pulse-glow scale-[1.03]" : "border-border bg-surface"}`}>
            <div className={`inline-block text-xs px-3 py-1 rounded-full mb-4 ${p.featured?"bg-accent text-bg":"border border-border text-text-2"}`}>{p.badge}</div>
            <h3 className="font-display text-xl font-bold mb-2">{p.t}</h3>
            <div className="font-display text-5xl font-extrabold mb-1 gradient-text">{p.p}</div>
            <div className="text-sm text-text-3 mb-6">{p.s}</div>
            <ul className="space-y-3 mb-8">
              {p.f.map(f => <li key={f} className="flex gap-2 text-sm"><Check className="w-4 h-4 text-accent shrink-0 mt-0.5"/>{f}</li>)}
            </ul>
            <button className={`w-full py-3 rounded-full font-semibold ${p.featured?"bg-accent text-bg glow-accent":"border border-border hover:bg-surface-2"}`}>{p.cta}</button>
          </div>
        ))}
      </div>
      <p className="text-center text-xs text-text-3 mt-8">All payments processed securely via Razorpay. Workers receive payouts within 24 hours.</p>
    </section>
  );
}
