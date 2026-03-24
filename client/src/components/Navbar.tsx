import { useState, useEffect } from "react";
import { PhoneCall, Menu, X, Dumbbell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Services", href: "#services" },
    { name: "Health Care", href: "#healthcare" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md py-3 shadow-lg shadow-black/50 border-b border-white/5" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group" data-testid="link-logo">
            <Dumbbell className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-display text-2xl tracking-wider font-bold text-white">
              FIT<span className="text-primary">LIFE</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                data-testid={`link-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm font-semibold uppercase tracking-widest text-gray-300 hover:text-white transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Call CTA */}
          <div className="hidden md:block">
            <a
              href="tel:0013159021863"
              data-testid="link-phone-header"
              className="flex items-center gap-2 px-5 py-2.5 bg-primary/10 border border-primary/30 rounded-none text-primary font-bold hover:bg-primary hover:text-white transition-all duration-300 box-glow-hover hover:-translate-y-0.5"
            >
              <PhoneCall className="w-4 h-4" />
              <span>0013159021863</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2"
            data-testid="button-mobile-menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-secondary border-b border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`link-mobile-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-lg font-display tracking-wider text-white border-b border-white/5 pb-2"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="tel:0013159021863"
                data-testid="link-phone-mobile"
                className="flex items-center justify-center gap-2 px-5 py-4 mt-4 bg-primary text-white font-bold tracking-wider uppercase rounded-sm"
              >
                <PhoneCall className="w-5 h-5" />
                <span>Call: 0013159021863</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
