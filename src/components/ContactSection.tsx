import { Instagram, Mail, MapPin, Phone, User } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-center text-foreground mb-4">
            get in <span className="text-primary">touch</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 text-sm max-w-md mx-auto">
            reach out to us through any of these channels
          </p>
        </ScrollReveal>

        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <ScrollReveal delay={100}>
            <a
              href="https://instagram.com/autoheads.np"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-[0_0_30px_-5px_hsl(0_72%_51%_/_0.2)] transition-all duration-300 group"
            >
              <Instagram className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-heading text-sm tracking-widest text-foreground" style={{ textTransform: "lowercase" }}>instagram</span>
              <span className="text-xs text-muted-foreground">@autoheads.np</span>
            </a>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <a
              href="https://wa.me/9779849626387"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-[0_0_30px_-5px_hsl(0_72%_51%_/_0.2)] transition-all duration-300 group"
            >
              <Phone className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-heading text-sm tracking-widest text-foreground" style={{ textTransform: "lowercase" }}>whatsapp</span>
              <span className="text-xs text-muted-foreground">+977 9849626387</span>
            </a>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <a
              href="mailto:autoheads.np@gmail.com"
              className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-[0_0_30px_-5px_hsl(0_72%_51%_/_0.2)] transition-all duration-300 group"
            >
              <Mail className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-heading text-sm tracking-widest text-foreground" style={{ textTransform: "lowercase" }}>email</span>
              <span className="text-xs text-muted-foreground">autoheads.np@gmail.com</span>
            </a>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-border">
              <MapPin className="w-8 h-8 text-muted-foreground" />
              <span className="font-heading text-sm tracking-widest text-foreground" style={{ textTransform: "lowercase" }}>location</span>
              <span className="text-xs text-muted-foreground">nepal 🇳🇵</span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={500} className="sm:col-span-2 lg:col-span-2">
            <div className="flex flex-col items-center gap-3 p-6 rounded-lg bg-card border border-primary/20 bg-gradient-to-br from-card to-primary/5">
              <User className="w-8 h-8 text-primary" />
              <span className="font-heading text-sm tracking-widest text-foreground" style={{ textTransform: "lowercase" }}>founder</span>
              <span className="text-foreground font-medium">Abhi Gautam</span>
              <a
                href="https://instagram.com/abhi_gautam1224"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:underline"
              >
                @abhi_gautam1224
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
