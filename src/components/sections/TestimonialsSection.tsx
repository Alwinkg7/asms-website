import { Star } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const T = [
  { n: "Ravi Kumar", c: "Bangalore", s: "Electrician", q: "Found a certified electrician within 15 minutes. Fixed my entire panel issue. Outstanding!" },
  { n: "Priya Menon", c: "Kochi", s: "House Cleaning", q: "The team was professional, thorough, and on time. Best cleaning service I've used." },
  { n: "Arun Das", c: "Chennai", s: "Plumber", q: "Emergency leak at midnight — someone was at my door in 25 minutes. Absolute lifesaver." },
  { n: "Sneha Patel", c: "Mumbai", s: "AC Repair", q: "Transparent pricing, no surprises. The technician explained everything clearly. Will use again." },
  { n: "Vikram Shah", c: "Delhi", s: "Carpenter", q: "Custom wardrobe built in 2 days. Quality is exceptional. Worth every rupee." },
  { n: "Anita Rao", c: "Hyderabad", s: "Painter", q: "Smooth booking, great work. The painter cleaned up perfectly after finishing." },
  { n: "Karthik N.", c: "Pune", s: "Pest Control", q: "Booked, paid, done. Pest issue solved completely. Loved the simplicity." },
  { n: "Meera Joshi", c: "Ahmedabad", s: "Appliance Repair", q: "My washing machine was running again the same day. Brilliant service." },
];

const Card = ({ t }: { t: typeof T[0] }) => {
  const initials = t.n.split(" ").map(s=>s[0]).join("");
  return (
    <div className="p-6 rounded-2xl border border-border bg-surface mb-4">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-bg text-sm font-bold">{initials}</div>
        <div className="flex-1"><div className="font-semibold text-sm">{t.n}</div><div className="text-xs text-text-3">{t.c}</div></div>
        <div className="flex">{[1,2,3,4,5].map(i=><Star key={i} className="w-3 h-3 fill-accent text-accent"/>)}</div>
      </div>
      <p className="text-sm text-text-2 mb-3 leading-relaxed">"{t.q}"</p>
      <span className="text-xs px-2 py-1 rounded-full border border-border text-text-3">{t.s}</span>
    </div>
  );
};

export function TestimonialsSection() {
  const col1 = T.slice(0,4);
  const col2 = T.slice(4);
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-12">
        <div className="text-xs tracking-[0.3em] text-accent mb-3">LOVED BY THOUSANDS</div>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-3">Don't take our word for it</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 text-center">
        {[
          { n: 50000, s: "+", l: "Customers Served" },
          { n: 10000, s: "+", l: "Verified Workers" },
          { n: 4.9, s: "/5", l: "Average Rating", isFloat: true },
          { n: 98, s: "%", l: "Satisfaction Rate" },
        ].map(s => (
          <div key={s.l}>
            <div className="font-display text-3xl md:text-4xl font-bold gradient-text">
              {s.isFloat ? "4.9" : <AnimatedCounter to={s.n} />}{s.s}
            </div>
            <div className="text-xs text-text-3 mt-1 uppercase tracking-wider">{s.l}</div>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-6 max-h-[600px] overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_15%,#000_85%,transparent)]">
        <div className="space-y-0">
          <div className="animate-scroll-up">
            {[...col1, ...col1].map((t,i)=><Card key={i} t={t}/>)}
          </div>
        </div>
        <div className="space-y-0 hidden md:block">
          <div className="animate-scroll-down">
            {[...col2, ...col2].map((t,i)=><Card key={i} t={t}/>)}
          </div>
        </div>
      </div>
    </section>
  );
}
