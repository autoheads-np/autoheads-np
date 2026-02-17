import { Handshake } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const AboutSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
              who we <span className="text-primary">are</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <p className="text-muted-foreground leading-relaxed mb-8">
              <strong className="text-foreground">autoheads.np</strong> is a car-enthusiast social media page dedicated to sharing stunning car and bike photography from nepal and beyond. we're passionate petrolheads building a community around automotive culture.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={300}>
            <p className="text-muted-foreground leading-relaxed mb-10">
              we have plans to grow autoheads.np into a full franchise in the future. we're working hard and building the foundation for something bigger.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={450} direction="scale">
            <div className="inline-flex items-center gap-3 bg-muted px-6 py-4 rounded-lg border border-border hover:border-primary/30 transition-colors">
              <Handshake className="w-6 h-6 text-primary flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                currently in collaboration with <strong className="text-foreground">digira.inc</strong>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
