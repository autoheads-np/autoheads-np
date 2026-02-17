import { Camera } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const galleryImages = [
  { id: 1, alt: "Car photography 1" },
  { id: 2, alt: "Car photography 2" },
  { id: 3, alt: "Bike photography 1" },
  { id: 4, alt: "Car photography 3" },
  { id: 5, alt: "Car photography 4" },
  { id: 6, alt: "Bike photography 2" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-center text-foreground mb-4">
            our <span className="text-primary">gallery</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto text-sm">
            a showcase of the best car & bike photography shared by our community. follow us on instagram for more.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <ScrollReveal key={img.id} delay={i * 100} direction={i % 2 === 0 ? "up" : "scale"}>
              <div className="aspect-square bg-muted rounded-lg overflow-hidden border border-border flex items-center justify-center group hover:border-primary/50 hover:shadow-[0_0_30px_-5px_hsl(0_72%_51%_/_0.15)] transition-all duration-300 cursor-pointer">
                <div className="text-center text-muted-foreground group-hover:scale-110 transition-transform duration-300">
                  <Camera className="w-8 h-8 mx-auto mb-2 group-hover:text-primary transition-colors" />
                  <p className="text-xs">coming soon</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={600}>
          <p className="text-center mt-8 text-sm text-muted-foreground">
            photos from our{" "}
            <a
              href="https://instagram.com/autoheads.np"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              instagram @autoheads.np
            </a>{" "}
            will be featured here soon!
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default GallerySection;
