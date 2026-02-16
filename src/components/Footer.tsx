import { Link } from "react-router-dom";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";

const footerLinks = {
  company: [
    { label: "About", path: "/about" },
    { label: "Pricing", path: "/pricing" },
    { label: "Contact", path: "/contact" },
  ],
  legal: [
    { label: "Terms of Service", path: "/terms" },
  ],
  actions: [
    { label: "Apply for Review", path: "/apply" },
  ],
};

const Footer = () => {
  return (
    <footer className="hero-gradient text-hero-foreground">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">S</span>
              </div>
              <span className="font-bold text-lg tracking-tight" style={{ fontFamily: 'Inter, sans-serif' }}>
                STRATEGY LAB
              </span>
            </div>
            <p className="text-sm text-hero-muted leading-relaxed">
              Focused diagnostic sessions to help businesses identify what's holding them back and unlock growth.
            </p>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-hero-muted mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-hero-foreground/80 hover:text-hero-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-hero-muted mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-hero-foreground/80 hover:text-hero-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-hero-muted mb-4" style={{ fontFamily: 'Inter, sans-serif' }}>Get in Touch</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-hero-foreground/80">
                <Mail className="w-4 h-4 text-gold" />
                hello@strategylab.com
              </li>
              <li className="flex items-center gap-2 text-sm text-hero-foreground/80">
                <MapPin className="w-4 h-4 text-gold" />
                Remote — Worldwide
              </li>
              <li className="mt-4">
                <Link to="/apply" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold hover:underline">
                  Apply for Review <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-hero-foreground/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-hero-muted">
            © {new Date().getFullYear()} <span className="font-semibold text-hero-foreground">STRATEGY LAB</span> — Focused on Business Growth
          </p>
          <div className="flex items-center gap-6">
            <Link to="/terms" className="text-xs text-hero-muted hover:text-hero-foreground transition-colors">Terms</Link>
            <Link to="/contact" className="text-xs text-hero-muted hover:text-hero-foreground transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
