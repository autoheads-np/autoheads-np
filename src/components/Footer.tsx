import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-gradient-to-b from-background to-card border-t border-border">
      <div className="container mx-auto px-4">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-heading text-xl tracking-wider mb-2 group" style={{ textTransform: "lowercase" }}>
              <span className="gradient-text group-hover:opacity-80 transition-opacity">auto</span>
              <span className="text-foreground">heads</span>
              <span className="text-muted-foreground text-xs">.np</span>
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              celebrating automotive passion through stunning photography.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <p className="font-heading text-sm tracking-widest text-foreground mb-3" style={{ textTransform: "lowercase" }}>
              quick links
            </p>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a href="#gallery" className="hover:text-primary transition-colors">
                  gallery
                </a>
              </li>
              <li>
                <a href="#submit" className="hover:text-primary transition-colors">
                  submit
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors">
                  contact
                </a>
              </li>
            </ul>
          </div>

          {/* Collaboration */}
          <div className="text-center md:text-right">
            <p className="font-heading text-sm tracking-widest text-foreground mb-3" style={{ textTransform: "lowercase" }}>
              partners
            </p>
            <p className="text-xs text-muted-foreground">
              in collaboration with{" "}
              <strong className="text-primary hover:text-white transition-colors cursor-pointer">
                digira.inc
              </strong>
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent mb-8" />

        {/* Bottom footer */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground flex items-center justify-center gap-2 mb-2">
            made by <span className="text-primary font-semibold">digira</span> with <Heart className="w-3 h-3 text-primary fill-primary" /> for petrolheads worldwide
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} autoheads.np — all rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
