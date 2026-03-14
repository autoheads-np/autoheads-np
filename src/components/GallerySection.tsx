import { Camera, Sparkles } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

const galleryImages = [
  { id: 1, alt: "Car photography 1", category: "cars" },
  { id: 2, alt: "Car photography 2", category: "cars" },
  { id: 3, alt: "Bike photography 1", category: "bikes" },
  { id: 4, alt: "Car photography 3", category: "cars" },
  { id: 5, alt: "Car photography 4", category: "cars" },
  { id: 6, alt: "Bike photography 2", category: "bikes" },
];

const GallerySection = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  const filteredImages = activeFilter === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeFilter);

  return (
    <section id="gallery" className="py-32 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-4">
              our <span className="gradient-text">gallery</span>
            </h2>
            <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              a showcase of the best car & bike photography shared by our community. follow us on instagram for more stunning shots.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter buttons */}
        <ScrollReveal delay={100} direction="scale">
          <div className="flex justify-center gap-3 mb-12 flex-wrap">
            {["all", "cars", "bikes"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`capsule-btn px-6 py-2 font-heading text-sm tracking-widest transition-all ${
                  activeFilter === filter
                    ? "bg-primary text-primary-foreground"
                    : "border-2 border-primary/30 text-muted-foreground hover:border-primary/60"
                }`}
                style={{ textTransform: "capitalize" }}
              >
                {filter}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Gallery grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredImages.map((img, i) => (
            <ScrollReveal 
              key={img.id} 
              delay={i * 80} 
              direction={i % 2 === 0 ? "up" : "scale"}
            >
              <div
                className="relative group cursor-pointer h-64 md:h-80"
                onMouseEnter={() => setHoveredId(img.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Capsule card background */}
                <div className="capsule-card absolute inset-0 p-0 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center relative">
                    {/* Placeholder with icon */}
                    <div className="text-center z-10 transition-all duration-300 group-hover:scale-75">
                      <div className="relative inline-block">
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg group-hover:blur-2xl transition-all" />
                        <Camera className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-4 text-muted-foreground group-hover:text-primary transition-colors duration-300 relative z-10 ${hoveredId === img.id ? 'scale-125' : 'scale-100'}`} />
                      </div>
                      <p className="text-sm text-muted-foreground group-hover:text-primary transition-colors">coming soon</p>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Image label */}
                    <div className="absolute inset-0 flex flex-col items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex items-center gap-2 bg-background/70 backdrop-blur-md px-3 py-1 rounded-full">
                        <Sparkles className="w-3 h-3 text-primary" />
                        <span className="text-xs font-semibold text-primary">{img.category}</span>
                      </div>
                      <span className="text-xs text-foreground/70">{img.alt}</span>
                    </div>
                  </div>
                </div>

                {/* Animated border glow */}
                {hoveredId === img.id && (
                  <div className="absolute -inset-0 bg-gradient-to-r from-primary/50 to-primary/20 rounded-[32px] -z-10 blur-xl opacity-50 animate-pulse" />
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Call to action */}
        <ScrollReveal delay={600} className="mt-16">
          <div className="text-center">
            <p className="text-muted-foreground mb-6 text-sm md:text-base">
              ready to showcase your work?
            </p>
            <a
              href="https://instagram.com/autoheads.np"
              target="_blank"
              rel="noopener noreferrer"
              className="capsule-btn inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-8 py-3 font-heading text-sm tracking-widest hover:shadow-[0_0_40px_rgba(220,38,38,0.4)]"
            >
              <Sparkles className="w-4 h-4" />
              follow us on instagram
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default GallerySection;
