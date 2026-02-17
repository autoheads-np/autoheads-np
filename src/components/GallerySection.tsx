import { Camera } from "lucide-react";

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
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-center text-foreground mb-4">
          Our <span className="text-primary">Gallery</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-lg mx-auto text-sm">
          A showcase of the best car & bike photography shared by our community. Follow us on Instagram for more.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img) => (
            <div
              key={img.id}
              className="aspect-square bg-muted rounded-lg overflow-hidden border border-border flex items-center justify-center group hover:border-primary/50 transition-colors cursor-pointer"
            >
              <div className="text-center text-muted-foreground">
                <Camera className="w-8 h-8 mx-auto mb-2 group-hover:text-primary transition-colors" />
                <p className="text-xs">Coming Soon</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-8 text-sm text-muted-foreground">
          Photos from our{" "}
          <a
            href="https://instagram.com/autoheads.np"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Instagram @autoheads.np
          </a>{" "}
          will be featured here soon!
        </p>
      </div>
    </section>
  );
};

export default GallerySection;
