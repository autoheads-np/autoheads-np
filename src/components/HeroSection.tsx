import heroCar from "@/assets/hero-car.jpg";
import { Instagram } from "lucide-react";

const HeroSection = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroCar}
          alt="Sports car at night with red tail lights"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 pt-16">
        <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight animate-fade-in-up">
          <span className="text-primary">AUTO</span>
          <span className="text-primary-foreground">HEADS</span>
        </h1>
        <p className="mt-2 font-heading text-lg md:text-xl tracking-[0.3em] text-primary-foreground/80 animate-fade-in-up [animation-delay:200ms] opacity-0">
          .NP
        </p>
        <p className="mt-6 text-muted-foreground max-w-md mx-auto text-sm md:text-base animate-fade-in-up [animation-delay:400ms] opacity-0">
          Car & bike photography from Nepal. Fueling the passion of every petrolhead.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4 animate-fade-in-up [animation-delay:600ms] opacity-0">
          <a
            href="https://instagram.com/autoheads.np"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-md font-heading text-sm tracking-widest hover:opacity-90 transition-opacity"
          >
            <Instagram className="w-4 h-4" />
            FOLLOW US
          </a>
          <a
            href="#submit"
            className="inline-flex items-center gap-2 border border-primary text-primary px-6 py-3 rounded-md font-heading text-sm tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            SUBMIT PHOTO
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
