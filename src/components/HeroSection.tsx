import heroCar from "@/assets/hero-car.jpg";
import { Instagram } from "lucide-react";
import Car3D from "./Car3D";
import ScrollReveal from "./ScrollReveal";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroCar}
          alt="Sports car at night with red tail lights"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 pt-20">
        <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight animate-fade-in-up" style={{ textTransform: "lowercase" }}>
          <span className="text-primary">auto</span>
          <span className="text-primary-foreground">heads</span>
          <span className="text-muted-foreground text-3xl md:text-5xl">.np</span>
        </h1>
        <p className="mt-6 text-muted-foreground max-w-md mx-auto text-sm md:text-base animate-fade-in-up [animation-delay:400ms] opacity-0">
          car & bike photography from nepal. fueling the passion of every petrolhead.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4 animate-fade-in-up [animation-delay:600ms] opacity-0">
          <a
            href="https://instagram.com/autoheads.np"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-heading text-sm tracking-widest hover:opacity-90 transition-opacity"
            style={{ textTransform: "lowercase" }}
          >
            <Instagram className="w-4 h-4" />
            follow us
          </a>
          <a
            href="#submit"
            className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 rounded-md font-heading text-sm tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors"
            style={{ textTransform: "lowercase" }}
          >
            submit photo
          </a>
        </div>
      </div>

      {/* 3D Car */}
      <ScrollReveal className="relative z-10 w-full max-w-3xl mx-auto -mt-4" delay={800}>
        <Car3D />
      </ScrollReveal>
    </section>
  );
};

export default HeroSection;
