import { Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-xl mb-3">
            <img src="./header.png" alt="Logo" width={100} height={100} />
          </div>
          <p className="text-sm text-text-2">Your city's service experts, on demand.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-text-2">
            <li><a href="#how" onClick={(e) => { e.preventDefault(); document.querySelector("#how")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-primary transition-colors">How it works</a></li>
            <li><a href="#categories" onClick={(e) => { e.preventDefault(); document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-primary transition-colors">Services</a></li>
            <li><a href="#pricing" onClick={(e) => { e.preventDefault(); document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" }); }} className="hover:text-primary transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">For Workers</h4>
          <ul className="space-y-2 text-sm text-text-2">
            <li><a href="#">Become a pro</a></li>
            <li><a href="#">Verification</a></li>
            <li><a href="#">Earnings</a></li>
            <li><a href="#">Training</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm text-text-2">
            <li>support@hireus.com</li>
            <li>+91 800 123 4567</li>
            <li>Bangalore, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-3">© 2026 HireUs. All rights reserved.</p>
          <p className="text-xs text-text-3 hover:text-primary hover:underline transition"><a target="_blank" rel="noopener noreferrer" href="https://alwinkg.vercel.app/">Developed by Alwin K G</a></p>
          <div className="flex gap-3">
            {[Twitter, Instagram, Linkedin].map((I, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition">
                <I className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
