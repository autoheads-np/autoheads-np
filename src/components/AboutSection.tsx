import { Handshake } from "lucide-react";

const AboutSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
            Who We <span className="text-primary">Are</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-8">
            <strong className="text-foreground">autoheads.np</strong> is a car-enthusiast social media page dedicated to sharing stunning car and bike photography from Nepal and beyond. We're passionate petrolheads building a community around automotive culture.
          </p>
          <p className="text-muted-foreground leading-relaxed mb-10">
            We have plans to grow autoheads.np into a full franchise in the future. We're working hard and building the foundation for something bigger.
          </p>

          <div className="inline-flex items-center gap-3 bg-muted px-6 py-4 rounded-lg border border-border">
            <Handshake className="w-6 h-6 text-primary flex-shrink-0" />
            <p className="text-sm text-muted-foreground">
              Currently in collaboration with <strong className="text-foreground">digira.inc</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
