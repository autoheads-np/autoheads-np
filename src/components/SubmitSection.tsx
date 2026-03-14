import { useState } from "react";
import { Upload, CheckCircle, Sparkles, ImagePlus } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const SubmitSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", instagram: "", description: "", carModel: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", instagram: "", description: "", carModel: "" });
    }, 3000);
  };

  return (
    <section id="submit" className="py-32 bg-gradient-to-b from-background to-card relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/8 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-primary/8 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-center text-foreground mb-4">
              Submit Your <span className="gradient-text">Photo</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12 text-sm md:text-base leading-relaxed">
              got an amazing car or bike photo? submit it and we'll feature it on our page!
            </p>
          </ScrollReveal>

          {submitted ? (
            <ScrollReveal direction="scale">
              <div className="capsule-card text-center py-12 px-8 animate-fade-in-up">
                <div className="relative inline-block mb-4">
                  <div className="absolute inset-0 bg-primary/30 rounded-full blur-lg" />
                  <CheckCircle className="w-20 h-20 text-primary relative z-10" />
                </div>
                <h3 className="font-heading text-3xl text-foreground mb-2">thank you!</h3>
                <p className="text-muted-foreground text-sm">
                  we'll review your submission and get back to you soon. stay tuned!
                </p>
              </div>
            </ScrollReveal>
          ) : (
            <ScrollReveal delay={100}>
              <form onSubmit={handleSubmit} className="capsule-card p-8 md:p-10 space-y-6">
                {/* Name field */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm transition-all"
                    placeholder="john doe"
                  />
                </div>

                {/* Instagram field */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Instagram Handle</label>
                  <input
                    type="text"
                    value={form.instagram}
                    onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm transition-all"
                    placeholder="@yourhandle"
                  />
                </div>

                {/* Car/Bike Model field */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Car/Bike Model</label>
                  <input
                    type="text"
                    required
                    value={form.carModel}
                    onChange={(e) => setForm({ ...form, carModel: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm transition-all"
                    placeholder="e.g. toyota supra mk4"
                  />
                </div>

                {/* Description field */}
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Description</label>
                  <textarea
                    rows={3}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary text-sm resize-none transition-all"
                    placeholder="tell us about this photo..."
                  />
                </div>

                {/* Upload hint */}
                <div className="capsule-card p-6 text-center border-2 border-dashed border-primary/30 bg-background/50">
                  <div className="relative inline-block mb-3">
                    <div className="absolute inset-0 bg-primary/20 rounded-full blur-lg" />
                    <ImagePlus className="w-10 h-10 text-primary relative z-10" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">dm us the photo on</p>
                  <a
                    href="https://instagram.com/autoheads.np"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-semibold hover:underline transition-all"
                  >
                    instagram @autoheads.np
                  </a>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="capsule-btn w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-3 font-heading text-sm tracking-widest hover:shadow-[0_0_40px_rgba(220,38,38,0.4)] transition-all flex items-center justify-center gap-2"
                >
                  <Upload className="w-4 h-4" />
                  submit photo
                </button>

                {/* Info message */}
                <p className="text-xs text-muted-foreground text-center">
                  <Sparkles className="w-3 h-3 inline mr-1" />
                  featured submissions receive special recognition on our page
                </p>
              </form>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
};

export default SubmitSection;
