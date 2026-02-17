const Footer = () => {
  return (
    <footer className="py-8 bg-card border-t border-border">
      <div className="container mx-auto px-4 text-center">
        <p className="font-heading text-lg tracking-wider mb-2" style={{ textTransform: "lowercase" }}>
          <span className="text-primary">auto</span>
          <span className="text-foreground">heads</span>
          <span className="text-muted-foreground text-xs">.np</span>
        </p>
        <p className="text-xs text-muted-foreground mb-1">
          in collaboration with <strong className="text-foreground">digira.inc</strong>
        </p>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} autoheads.np — all rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
