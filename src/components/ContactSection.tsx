import { Instagram, Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

const ContactSection = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const contacts = [
    {
      id: "instagram",
      icon: Instagram,
      label: "instagram",
      value: "@autoheads.np",
      href: "https://instagram.com/autoheads.np",
      color: "from-pink-500 to-purple-500",
    },
    {
      id: "whatsapp",
      icon: Phone,
      label: "whatsapp",
      value: "+977 9849626387",
      href: "https://wa.me/9779849626387",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "email",
      icon: Mail,
      label: "email",
      value: "autoheads.np@gmail.com",
      href: "mailto:autoheads.np@gmail.com",
      color: "from-red-500 to-orange-500",
    },
    {
      id: "location",
      icon: MapPin,
      label: "location",
      value: "nepal 🇳🇵",
      href: "#",
      isStatic: true,
      color: "from-blue-500 to-cyan-500",
    },
  ];

  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-center text-foreground mb-4">
            get in <span className="gradient-text">touch</span>
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-sm md:text-base max-w-2xl mx-auto">
            reach out to us through any of these channels. we'd love to hear from you!
          </p>
        </ScrollReveal>

        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((contact, i) => {
            const Icon = contact.icon;
            const isHovered = hoveredId === contact.id;

            return (
              <ScrollReveal key={contact.id} delay={i * 100}>
                <a
                  href={contact.isStatic ? "#" : contact.href}
                  target={!contact.isStatic ? "_blank" : undefined}
                  rel={!contact.isStatic ? "noopener noreferrer" : undefined}
                  className={`capsule-card group flex flex-col items-center gap-4 p-6 md:p-8 transition-all duration-300 ${
                    !contact.isStatic ? "cursor-pointer hover:scale-105" : "cursor-default"
                  }`}
                  onMouseEnter={() => !contact.isStatic && setHoveredId(contact.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Icon with animated background */}
                  <div className="relative">
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${contact.color} rounded-full blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300 scale-75`}
                    />
                    <div className={`relative z-10 p-3 rounded-full bg-gradient-to-r ${contact.color} bg-opacity-10 group-hover:bg-opacity-20 transition-all`}>
                      <Icon className={`w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors duration-300`} />
                    </div>
                  </div>

                  {/* Label */}
                  <span
                    className="font-heading text-sm tracking-widest text-foreground group-hover:text-primary transition-colors"
                    style={{ textTransform: "lowercase" }}
                  >
                    {contact.label}
                  </span>

                  {/* Value */}
                  <div className="text-center flex-1 flex flex-col justify-center">
                    <span className="text-xs md:text-sm text-muted-foreground group-hover:text-primary/80 transition-colors break-all">
                      {contact.value}
                    </span>
                  </div>

                  {/* Arrow indicator */}
                  {!contact.isStatic && (
                    <ArrowRight
                      className={`w-4 h-4 text-muted-foreground group-hover:text-primary transition-all duration-300 transform ${
                        isHovered ? "translate-x-1" : ""
                      }`}
                    />
                  )}
                </a>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Message prompt */}
        <ScrollReveal delay={400} className="mt-16">
          <div className="text-center">
            <p className="text-muted-foreground mb-8 text-sm md:text-base">
              prefer direct communication?
            </p>
            <a
              href="mailto:autoheads.np@gmail.com"
              className="capsule-btn inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground px-8 py-3 font-heading text-sm tracking-widest hover:shadow-[0_0_40px_rgba(220,38,38,0.4)] transition-all"
            >
              <Mail className="w-4 h-4" />
              send us a message
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactSection;
