import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Faq", path: "/faq" },
  { label: "How It Works", path: "/Howitworks" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/60">
      <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between py-4">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-hover:shadow-primary/30 transition-shadow">
            <span className="text-primary-foreground font-bold text-sm">G</span>
          </div>
          <span className="font-bold text-lg tracking-tight text-foreground" style={{ fontFamily: 'Inter, sans-serif' }}>
            Growth Clarity Labs
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                location.pathname === link.path
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <Link to="/apply">
              <Button size="sm" className="font-semibold px-6 shadow-lg shadow-primary/20">
                Apply as a Business
              </Button>
            </Link>

            <Link to="/applyasafounder">
              <Button
                size="sm"
                variant="outline"
                className="font-semibold px-6 border-primary text-primary hover:bg-primary/5"
              >
                Apply as a Founder
              </Button>
            </Link>
          </div>
        </nav>

        {/* Mobile toggle */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-border/60 bg-background"
          >
            <div className="px-6 py-4 space-y-3">

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`block text-sm font-medium py-2 ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile CTA Buttons */}
              <Link to="/apply" onClick={() => setOpen(false)}>
                <Button className="w-full font-semibold mt-2">
                  Apply as a Business
                </Button>
              </Link>

              <Link to="/applyasafounder" onClick={() => setOpen(false)}>
                <Button
                  variant="outline"
                  className="w-full font-semibold mt-2 border-primary text-primary hover:bg-primary/5"
                >
                  Apply as a Founder
                </Button>
              </Link>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;