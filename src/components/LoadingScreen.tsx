import { useEffect, useState } from "react";

const LoadingScreen = ({ onLoadComplete }: { onLoadComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onLoadComplete, 500);
          return 100;
        }
        return prev + Math.random() * 30;
      });
    }, 300);

    return () => clearInterval(timer);
  }, [onLoadComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5 opacity-50" />
      
      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <img
            src="/logo.png"
            alt="autoheads.np"
            className="w-32 h-32 object-contain animate-pulse"
          />
        </div>

        {/* Title */}
        <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight mb-12" style={{ textTransform: "lowercase" }}>
          <span className="gradient-text">auto</span>
          <span className="text-primary-foreground">heads</span>
          <span className="text-muted-foreground text-2xl">.np</span>
        </h1>

        {/* Progress bar container */}
        <div className="w-64 md:w-80">
          <div className="relative h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary via-primary/80 to-primary rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <p className="mt-4 text-sm text-muted-foreground font-heading tracking-widest">
            {Math.min(Math.round(progress), 100)}%
          </p>
        </div>

        {/* Loading text */}
        <p className="mt-8 text-xs text-muted-foreground font-heading tracking-widest animate-pulse">
          loading experience...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;
