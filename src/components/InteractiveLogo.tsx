import { useEffect, useRef, useState } from "react";

const InteractiveLogo = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate angle and distance from center
      const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
      const distance = 20; // Max movement distance in pixels

      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;

      setOffset({ x, y });
    };

    const handleMouseLeave = () => {
      setOffset({ x: 0, y: 0 });
    };

    window.addEventListener("mousemove", handleMouseMove);
    containerRef.current?.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      containerRef.current?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-48 h-48 md:w-64 md:h-64 mx-auto"
    >
      {/* Glowing background circle */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10 rounded-full blur-3xl animate-pulse" />

      {/* Interactive logo container */}
      <div
        ref={logoRef}
        className="absolute inset-0 flex items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px)`,
        }}
      >
        {/* Border ring */}
        <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-spin" style={{ animationDuration: "8s" }} />
        
        {/* Logo */}
        <img
          src="/logo.png"
          alt="autoheads.np Interactive Logo"
          className="w-32 h-32 md:w-48 md:h-48 object-contain drop-shadow-2xl"
        />

        {/* Hover glow effect */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/0 via-primary/10 to-primary/0 blur-xl" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-12 bg-gradient-to-b from-primary/50 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-12 bg-gradient-to-t from-primary/50 to-transparent" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-1 bg-gradient-to-r from-primary/50 to-transparent" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-1 bg-gradient-to-l from-primary/50 to-transparent" />
    </div>
  );
};

export default InteractiveLogo;
