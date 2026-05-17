import { Wrench, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-xl mb-3">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6C63FF] to-[#00F5A0] flex items-center justify-center">
              <Wrench className="w-4 h-4 text-bg" />
            </span>
            <span className="gradient-text">HireUs</span>
          </div>
          <p className="text-sm text-text-2">Your city's service experts, on demand.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm text-text-2">
            <li><a href="#how">How it works</a></li>
            <li><a href="#categories">Services</a></li>
            <li><a href="#pricing">Pricing</a></li>
            <li><a href="#">About</a></li>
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
