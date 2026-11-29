import { useEffect, useState } from "react";
import { Wrench, Menu, X } from "lucide-react";

const links = [
  { label: "How it Works", href: "#how" },
  { label: "Categories", href: "#categories" },
  { label: "For Workers", href: "#benefits" },
  { label: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "surface-blur border-b border-border" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <img src="./header.png" alt="Logo" width={80} height={80} />
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => { 
                if (l.href.startsWith('#')) {
                  e.preventDefault(); 
                  document.querySelector(l.href)?.scrollIntoView({ behavior: "smooth" }); 
                }
              }} 
              className="text-sm text-text-2 hover:text-text-1 transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all" />
            </a>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a href="https://hireusapp-fxbdc8e2eubqfabn.southindia-01.azurewebsites.net/login" className="px-4 py-2 text-sm rounded-full border border-border hover:bg-surface transition">Sign in</a>
          <a href="https://hireusapp-fxbdc8e2eubqfabn.southindia-01.azurewebsites.net/register" className="px-4 py-2 text-sm rounded-full bg-accent text-bg font-semibold hover:scale-105 transition glow-accent">Get Started</a>
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden surface-blur border-t border-border px-6 py-6 flex flex-col gap-4 animate-in slide-in-from-top">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-text-2 hover:text-text-1">{l.label}</a>
          ))}
          <a href="https://hireusapp-fxbdc8e2eubqfabn.southindia-01.azurewebsites.net/login" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-center rounded-full border border-border">Sign in</a>
          <a href="https://hireusapp-fxbdc8e2eubqfabn.southindia-01.azurewebsites.net/register" onClick={() => setOpen(false)} className="px-4 py-2 text-sm text-center rounded-full bg-accent text-bg font-semibold">Get Started</a>
        </div>
      )}
    </header>
  );
}
