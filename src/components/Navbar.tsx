import { Instagram } from "lucide-react";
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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/90 backdrop-blur-md border-b border-border shadow-lg" : "bg-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#hero" className="font-heading text-2xl font-bold tracking-wider" style={{ textTransform: "lowercase" }}>
          <span className="text-primary">auto</span>
          <span className="text-foreground">heads</span>
          <span className="text-muted-foreground text-sm">.np</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-heading text-sm tracking-widest text-muted-foreground hover:text-primary transition-colors"
              style={{ textTransform: "lowercase" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://instagram.com/autoheads.np"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <ThemeToggle />
        </div>

        {/* Mobile toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} className="text-foreground p-2 relative w-8 h-8 flex flex-col items-center justify-center gap-1.5">
            <span className={`block w-5 h-0.5 bg-foreground transition-all duration-300 ${open ? "rotate-45 translate-y-1" : ""}`} />
            <span className={`block w-5 h-0.5 bg-foreground transition-all duration-300 ${open ? "-rotate-45 -translate-y-1" : ""}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-background/95 backdrop-blur-md border-b border-border px-4 pb-4 space-y-3 pt-2">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block font-heading text-sm tracking-widest text-muted-foreground hover:text-primary transition-colors"
              style={{ textTransform: "lowercase" }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://instagram.com/autoheads.np"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            <Instagram className="w-4 h-4" /> @autoheads.np
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
