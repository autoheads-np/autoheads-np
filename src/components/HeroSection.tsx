import heroCar from "@/assets/hero-car.jpg";
import { Instagram, Play } from "lucide-react";
import InteractiveLogo from "./InteractiveLogo";
import ScrollReveal from "./ScrollReveal";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Animated background with gradient */}
      <div className="absolute inset-0">
        <img
          src={heroCar}
          alt="Sports car at night with red tail lights"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-20 animate-pulse" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <ScrollReveal>
          <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight animate-fade-in-up" style={{ textTransform: "lowercase" }}>
            <span className="gradient-text">auto</span>
            <span className="text-primary-foreground">heads</span>
            <span className="text-muted-foreground text-3xl md:text-5xl">.np</span>
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={150}>
          <p className="mt-8 text-muted-foreground max-w-xl mx-auto text-sm md:text-base animate-fade-in-up [animation-delay:400ms] opacity-0 leading-relaxed">
            automotive passion captured through stunning car & bike photography from nepal. 
            <span className="text-primary font-semibold"> join our growing community</span> of petrolheads.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={300}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:600ms] opacity-0">
            <a
              href="https://instagram.com/autoheads.np"
              target="_blank"
              rel="noopener noreferrer"
              className="capsule-btn inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 font-heading text-sm tracking-widest"
              style={{ textTransform: "lowercase" }}
            >
              <Instagram className="w-4 h-4" />
              follow us
            </a>
            <a
              href="#submit"
              className="capsule-btn inline-flex items-center gap-2 border-2 border-primary text-primary px-8 py-3 font-heading text-sm tracking-widest hover:bg-primary hover:text-primary-foreground"
              style={{ textTransform: "lowercase" }}
            >
              <Play className="w-4 h-4" />
              submit photo
            </a>
          </div>
        </ScrollReveal>
      </div>

      {/* Interactive Logo with interactive container */}
      <ScrollReveal className="relative z-10 w-full max-w-2xl mx-auto mt-12 px-4" delay={800}>
        <div className="relative">
          {/* Capsule container for logo */}
          <div className="capsule-card p-8 md:p-12 relative transition-all duration-500">
            <InteractiveLogo />
          </div>
        </div>
      </ScrollReveal>

      {/* Scroll indicator */}
      <ScrollReveal delay={1200} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
          <span className="text-xs">scroll to explore</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default HeroSection;
