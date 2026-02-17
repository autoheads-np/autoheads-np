import { useState } from "react";
import { Upload, CheckCircle } from "lucide-react";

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
    <section id="submit" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-xl mx-auto">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-center text-foreground mb-4">
            Submit Your <span className="text-primary">Photo</span>
          </h2>
          <p className="text-center text-muted-foreground mb-10 text-sm">
            Got an amazing car or bike photo? Submit it and we'll feature it on our page!
          </p>

          {submitted ? (
            <div className="text-center py-12 animate-fade-in-up">
              <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="font-heading text-2xl text-foreground mb-2">Thank You!</h3>
              <p className="text-muted-foreground text-sm">We'll review your submission and get back to you.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-md bg-background border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Instagram Handle</label>
                <input
                  type="text"
                  value={form.instagram}
                  onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                  className="w-full px-4 py-3 rounded-md bg-background border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  placeholder="@yourhandle"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Car/Bike Model</label>
                <input
                  type="text"
                  required
                  value={form.carModel}
                  onChange={(e) => setForm({ ...form, carModel: e.target.value })}
                  className="w-full px-4 py-3 rounded-md bg-background border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  placeholder="e.g. Toyota Supra MK4"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-md bg-background border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm resize-none"
                  placeholder="Tell us about this photo..."
                />
              </div>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  DM us the photo on{" "}
                  <a
                    href="https://instagram.com/autoheads.np"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    Instagram
                  </a>
                </p>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-3 rounded-md font-heading text-sm tracking-widest hover:opacity-90 transition-opacity"
              >
                SUBMIT
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default SubmitSection;
