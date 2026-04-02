const FloatingShapes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Large sphere - static, no animation */}
      <div
        className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full"
        style={{
          background: "radial-gradient(circle at 30% 30%, hsl(174 72% 56% / 0.06), transparent 70%)",
          top: "10%",
          right: "-10%",
          filter: "blur(40px)",
          willChange: "auto",
        }}
      />

      {/* Torus/Ring shape - static */}
      <div
        className="absolute w-40 md:w-64 h-40 md:h-64"
        style={{ bottom: "20%", left: "10%" }}
      >
        <div
          className="w-full h-full rounded-full border-2 md:border-4 border-primary/10"
          style={{
            boxShadow: "inset 0 0 40px hsl(174 72% 56% / 0.08)",
          }}
        />
      </div>

      {/* Small static orbs */}
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 md:w-3 h-2 md:h-3 rounded-full bg-primary/20"
          style={{
            top: `${25 + i * 20}%`,
            left: `${15 + i * 25}%`,
          }}
        />
      ))}

      {/* Gradient mesh - static */}
      <div
        className="absolute w-[400px] md:w-[800px] h-[400px] md:h-[800px]"
        style={{
          bottom: "-20%",
          right: "-20%",
          background: "radial-gradient(ellipse at center, hsl(190 80% 45% / 0.04), transparent 60%)",
          filter: "blur(60px)",
        }}
      />

      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" className="text-primary" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};

export default FloatingShapes;
