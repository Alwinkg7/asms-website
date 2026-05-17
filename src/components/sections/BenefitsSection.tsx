import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, MapPin, Star } from "lucide-react";

const CUSTOMERS = [
  { t: "Verified & background-checked", d: "Every professional passes ID + skill verification." },
  { t: "Real-time GPS tracking", d: "See exactly when your worker arrives." },
  { t: "Transparent pricing", d: "No hidden fees, ever." },
  { t: "Secure payments", d: "Pay only when you're satisfied." },
  { t: "24/7 customer support", d: "Help is always one tap away." },
  { t: "Satisfaction guarantee", d: "Money back if not happy." },
];
const WORKERS = [
  { t: "Earn ₹500–₹2000 per job", d: "Flexible hours, your schedule." },
  { t: "Verified job requests", d: "No cold calling. Real customers." },
  { t: "Real-time job alerts", d: "Get matched with nearby jobs." },
  { t: "Instant payouts", d: "Money in your bank in 24h." },
  { t: "Build your reputation", d: "Reviews boost your visibility." },
  { t: "Training & upskilling", d: "Free resources to grow." },
];

export function BenefitsSection() {
  const [tab, setTab] = useState<"c" | "w">("c");
  const items = tab === "c" ? CUSTOMERS : WORKERS;
  return (
    <section id="benefits" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-12">
        <div className="text-xs tracking-[0.3em] text-accent mb-3">BUILT FOR EVERYONE</div>
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">Whichever side you're on</h2>
        <div className="inline-flex p-1 rounded-full border border-border bg-surface">
          {[{k:"c",l:"For Customers"},{k:"w",l:"For Workers"}].map(b => (
            <button key={b.k} onClick={()=>setTab(b.k as "c"|"w")} className={`px-6 py-2 rounded-full text-sm font-semibold transition ${tab===b.k?"bg-accent text-bg":"text-text-2"}`}>{b.l}</button>
          ))}
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <AnimatePresence mode="wait">
          <motion.div key={tab+"l"} initial={{opacity:0,x:-30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:30}} transition={{duration:0.4}} className={tab==="w"?"order-2":""}>
            {tab==="c" ? <CustomerMockup/> : <WorkerMockup/>}
          </motion.div>
          <motion.div key={tab+"r"} initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-30}} transition={{duration:0.4}} className="space-y-4">
            {items.map((it, i) => (
              <motion.div key={it.t} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.06}} className="flex gap-4 p-4 rounded-xl border border-border bg-surface hover:border-primary/50 transition">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-accent/20 flex items-center justify-center"><Check className="w-4 h-4 text-accent"/></div>
                <div><div className="font-semibold mb-1">{it.t}</div><div className="text-sm text-text-2">{it.d}</div></div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function CustomerMockup() {
  return (
    <div className="rounded-3xl bg-surface border border-border p-6 max-w-sm mx-auto">
      <div className="text-xs text-text-3 mb-2">BOOKING CONFIRMED</div>
      <div className="font-display text-xl font-bold mb-4">John is on the way</div>
      <div className="rounded-2xl bg-bg p-4 mb-3 flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent" />
        <div className="flex-1">
          <div className="font-semibold text-sm">John Mathew</div>
          <div className="flex items-center gap-1 text-xs text-text-3"><Star className="w-3 h-3 fill-accent text-accent"/>4.9 · Electrician</div>
        </div>
        <div className="text-accent text-xs font-semibold">5 min</div>
      </div>
      <div className="rounded-2xl bg-bg p-4 h-40 relative overflow-hidden">
        <div className="absolute inset-0" style={{backgroundImage:"radial-gradient(circle at 30% 50%,#6C63FF30,transparent 50%)"}}/>
        <MapPin className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-accent"/>
      </div>
    </div>
  );
}
function WorkerMockup() {
  return (
    <div className="rounded-3xl bg-surface border border-border p-6 max-w-sm mx-auto">
      <div className="text-xs text-text-3 mb-2">THIS WEEK</div>
      <div className="flex items-baseline gap-2 mb-4"><span className="font-display text-3xl font-bold gradient-text">₹14,500</span><span className="text-xs text-accent">+23%</span></div>
      <div className="flex items-end gap-2 h-24 mb-4">
        {[40,60,35,80,55,90,70].map((h,i) => <div key={i} style={{height:`${h}%`}} className="flex-1 rounded-t bg-gradient-to-t from-primary to-accent"/>)}
      </div>
      <div className="rounded-xl bg-bg p-3">
        <div className="text-xs text-text-3 mb-1">NEW REQUEST</div>
        <div className="flex items-center justify-between"><span className="text-sm font-semibold">Plumbing — ₹650</span><span className="px-2 py-1 rounded-full bg-accent text-bg text-xs font-semibold">Accept</span></div>
      </div>
    </div>
  );
}
