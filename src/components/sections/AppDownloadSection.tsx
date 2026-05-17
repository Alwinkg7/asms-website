import { Apple, Smartphone } from "lucide-react";

export function AppDownloadSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-bg to-bg" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/30 blur-3xl animate-orb" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent/20 blur-3xl animate-orb" style={{animationDelay:"3s"}}/>
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Take HireUs Everywhere</h2>
          <p className="text-text-2 text-lg mb-8 max-w-lg">Download our app for the best experience. Book services, track workers, and pay — all from your phone.</p>
          <div className="flex flex-wrap gap-3 mb-6">
            <a href="#" className="flex items-center gap-3 px-5 py-3 rounded-xl bg-surface border border-border hover:bg-surface-2 transition">
              <Apple className="w-7 h-7"/><div className="text-left"><div className="text-[10px] text-text-3">Download on</div><div className="text-sm font-semibold">App Store</div></div>
            </a>
            <a href="#" className="flex items-center gap-3 px-5 py-3 rounded-xl bg-surface border border-border hover:bg-surface-2 transition">
              <Smartphone className="w-7 h-7"/><div className="text-left"><div className="text-[10px] text-text-3">Get it on</div><div className="text-sm font-semibold">Google Play</div></div>
            </a>
          </div>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-24 h-24 bg-white p-2 rounded-xl">
              <div className="w-full h-full grid grid-cols-8 grid-rows-8 gap-px">
                {Array.from({length:64}).map((_,i)=><div key={i} className={(i % 2 === 0 || i % 3 === 0) ? "bg-bg" : "bg-white"}/>)}
              </div>
            </div>
            <div className="text-sm text-text-2">Scan to download<br/><span className="text-text-3 text-xs">iOS & Android</span></div>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Offline maps","Push notifications","Face ID login","Instant booking"].map(c => (
              <span key={c} className="text-xs px-3 py-1.5 rounded-full border border-border text-text-2">{c}</span>
            ))}
          </div>
        </div>
        <div className="relative h-[500px] flex justify-center items-center">
          <div className="absolute w-56 h-[440px] rounded-[2.5rem] bg-surface border border-border p-2 -translate-x-12 -rotate-12 glow-primary">
            <div className="w-full h-full rounded-[2rem] bg-bg p-4">
              <div className="text-xs text-text-3 mb-2">LIVE TRACKING</div>
              <div className="h-32 rounded-xl bg-surface-2 mb-3" style={{backgroundImage:"radial-gradient(circle at 30% 50%,#00F5A030,transparent 50%)"}}/>
              <div className="text-sm">Worker arriving in 5 min</div>
            </div>
          </div>
          <div className="relative w-60 h-[460px] rounded-[2.5rem] bg-surface border border-border p-2 translate-x-12 glow-accent">
            <div className="w-full h-full rounded-[2rem] bg-bg p-4 flex flex-col gap-3">
              <div className="font-display font-bold text-lg">Hi, Aarav</div>
              <div className="text-xs text-text-3">What do you need today?</div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {["Electric","Plumber","Cleaner","AC"].map(c=><div key={c} className="aspect-square rounded-xl bg-surface-2 p-2 text-xs">{c}</div>)}
              </div>
              <button className="mt-auto w-full py-2.5 rounded-xl bg-accent text-bg text-sm font-semibold">Browse all</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
