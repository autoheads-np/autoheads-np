import { Handshake, Zap, Target, Users } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

const AboutSection = () => {
  const [activeTab, setActiveTab] = useState("mission");
  const [prevTab, setPrevTab] = useState("mission");
  const [isAnimating, setIsAnimating] = useState(false);

  const tabs = [
    {
      id: "mission",
      label: "mission",
      icon: Target,
      content: "autoheads.np is a car-enthusiast social media page dedicated to sharing stunning car and bike photography from nepal and beyond. we're passionate petrolheads building a community around automotive culture.",
    },
    {
      id: "vision",
      label: "vision",
      icon: Zap,
      content: "we have plans to grow autoheads.np into a full franchise in the future. we're working hard and building the foundation for something bigger that celebrates automotive passion worldwide.",
    },
    {
      id: "community",
      label: "community",
      icon: Users,
      content: "our community consists of car enthusiasts, photographers, and petrolheads from nepal and beyond. together, we celebrate automotive excellence and create meaningful connections through shared passion.",
    },
  ];

  const handleTabClick = (tabId: string) => {
    if (activeTab !== tabId) {
      setPrevTab(activeTab);
      setIsAnimating(true);
      setTimeout(() => {
        setActiveTab(tabId);
        setIsAnimating(false);
      }, 250);
    }
  };

  return (
    <section className="py-32 bg-gradient-to-b from-card to-background relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6 text-center">
              who we <span className="gradient-text">are</span>
            </h2>
          </ScrollReveal>

          {/* Tab buttons */}
          <ScrollReveal delay={100} direction="scale">
            <div className="flex gap-3 justify-center mb-12 flex-wrap">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => handleTabClick(tab.id)}
                    className={`capsule-btn flex items-center gap-2 px-6 py-3 font-heading text-sm tracking-widest transition-all ${
                      isActive
                        ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                        : "border-2 border-primary/30 text-muted-foreground hover:border-primary/60"
                    }`}
                    style={{ textTransform: "capitalize" }}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>

          {/* Content area */}
          <ScrollReveal delay={200} direction="scale">
            <div className="capsule-card p-8 md:p-12 mb-12">
              <div className="min-h-32 relative">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  const isPrev = prevTab === tab.id && isAnimating;
                  
                  if (!isActive && !isPrev) return null;
                  
                  return (
                    <div
                      key={tab.id}
                      className={`absolute inset-0 ${
                        isActive ? "text-wipe-enter" : "text-wipe-exit"
                      }`}
                    >
                      <p className="text-muted-foreground leading-relaxed text-center md:text-lg">
                        <strong className="text-foreground">autoheads.np</strong> {tab.content}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Collaboration badge */}
          <ScrollReveal delay={300} direction="scale">
            <div className="capsule-card inline-flex items-center gap-3 px-8 py-4 mx-auto block">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/30 rounded-full blur-lg" />
                  <Handshake className="w-6 h-6 text-primary relative z-10 flex-shrink-0" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-muted-foreground">
                    currently in collaboration with
                  </p>
                  <p className="text-foreground font-semibold tracking-wide">digira.inc</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Stats */}
          <ScrollReveal delay={400}>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-16">
              {[
                { label: "followers", value: "growing" },
                { label: "posts", value: "100+" },
                { label: "countries", value: "3+" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="capsule-card p-6 text-center group hover:scale-105"
                >
                  <p className="text-2xl md:text-3xl font-heading text-primary font-bold group-hover:text-white transition-colors">
                    {stat.value}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground mt-2 tracking-widest" style={{ textTransform: "capitalize" }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
