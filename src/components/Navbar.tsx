import { Instagram, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { label: "home", href: "#hero" },
    { label: "gallery", href: "#gallery" },
    { label: "submit", href: "#submit" },
    { label: "contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "mx-4 mt-4 rounded-full bg-background/90 backdrop-blur-md border border-border shadow-lg" 
        : "bg-transparent"
    }`}>
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-6">
        {/* Logo with image */}
        <a href="#hero" className="flex items-center gap-3 group" title="autoheads.np">
          <img 
            src="/logo.png" 
            alt="autoheads.np" 
            className="w-8 h-8 md:w-10 md:h-10 object-contain transition-transform group-hover:scale-110"
          />
          <span className="font-heading text-lg md:text-xl font-bold tracking-wider" style={{ textTransform: "lowercase" }}>
            <span className="gradient-text">auto</span><span className="text-foreground">heads</span><span className="text-muted-foreground text-xs">.np</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-heading text-sm tracking-widest text-muted-foreground hover:text-primary transition-all duration-300 relative group"
              style={{ textTransform: "lowercase" }}
            >
              {l.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <div className="hidden lg:flex items-center gap-4 ml-4 pl-4 border-l border-border/50">
            <a
              href="https://instagram.com/autoheads.np"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-all duration-300 transform hover:scale-110"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile Navigation Button */}
        <div className="flex md:hidden items-center gap-3">
          <ThemeToggle />
          <button 
            onClick={() => setOpen(!open)} 
            className="text-foreground p-2 rounded-full hover:bg-muted transition-colors"
            aria-label="Toggle menu"
          >
            {open ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${
        open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
      }`}>
        <div className="mx-4 mb-4 bg-background/95 backdrop-blur-md px-4 py-4 space-y-3 rounded-full border border-border/50">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block font-heading text-sm tracking-widest text-muted-foreground hover:text-primary transition-all duration-300 py-2 px-3 rounded-lg hover:bg-muted/50"
              style={{ textTransform: "lowercase" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://instagram.com/autoheads.np"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-heading text-sm tracking-widest text-muted-foreground hover:text-primary transition-colors py-2 px-3 rounded-lg hover:bg-muted/50"
          >
            <Instagram className="w-4 h-4" />
            instagram
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
