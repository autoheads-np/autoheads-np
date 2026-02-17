import { Instagram, Mail, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center text-foreground mb-12">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <div className="max-w-2xl mx-auto grid sm:grid-cols-3 gap-6">
          <a
            href="https://instagram.com/autoheads.np"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors group"
          >
            <Instagram className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="font-heading text-sm tracking-widest text-foreground">Instagram</span>
            <span className="text-xs text-muted-foreground">@autoheads.np</span>
          </a>

          <a
            href="mailto:autoheads.np@gmail.com"
            className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors group"
          >
            <Mail className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="font-heading text-sm tracking-widest text-foreground">Email</span>
            <span className="text-xs text-muted-foreground">autoheads.np@gmail.com</span>
          </a>

          <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border">
            <MapPin className="w-8 h-8 text-muted-foreground" />
            <span className="font-heading text-sm tracking-widest text-foreground">Location</span>
            <span className="text-xs text-muted-foreground">Nepal 🇳🇵</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
