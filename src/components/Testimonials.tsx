"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

const testimonials = [
  {
    name: "Michael Johnson",
    role: "CEO, TechStart Inc.",
    content: "Manishankar built a robust enterprise architecture for our company. His code quality and technical expertise in scaling systems are truly commendable!",
    rating: 5,
    initials: "MJ",
  },
  {
    name: "Sarah Williams",
    role: "Founder, InsightData",
    content: "The real-time analytics platform Manishankar created completely transformed our business. Data processing speed increased by 500%!",
    rating: 5,
    initials: "SW",
  },
  {
    name: "David Chen",
    role: "Marketing Director, HealthPlus",
    content: "Professional, responsive, and incredibly skilled. Manishankar fully understood our complex requirements and delivered a high-performance system on time.",
    rating: 5,
    initials: "DC",
  },
  {
    name: "Emma Thompson",
    role: "Owner, BrightStore",
    content: "Absolutely fantastic work! Manishankar created a stunning, scalable platform that perfectly represents our brand. Engagement has doubled!",
    rating: 5,
    initials: "ET",
  },
  {
    name: "James Martinez",
    role: "Director, CoreBiz Agency",
    content: "Highly recommend Manishankar for any complex system integration. He delivered an enterprise dashboard with excellent performance and stability.",
    rating: 5,
    initials: "JM",
  },
  {
    name: "Priya Sharma",
    role: "Founder, Yoga Studio",
    content: "Manishankar understood exactly what I needed. The automated booking engine and beautiful UI design exceeded all my expectations!",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Robert Kim",
    role: "CTO, LaunchPad SaaS",
    content: "Manishankar delivered our scalable microservices in record time with flawless performance. Our system reliability jumped significantly immediately after launch.",
    rating: 5,
    initials: "RK",
  },
  {
    name: "Aisha Patel",
    role: "Founder, Artisan Bakes",
    content: "The distributed inventory system Manishankar built for us is powerful and fast. Operations have been seamless since launch — we couldn't be happier.",
    rating: 5,
    initials: "AP",
  },
  {
    name: "Lucas Fernandez",
    role: "CEO, RealtyPro",
    content: "Manishankar built our scalable fintech marketplace from scratch with bespoke microservices. The quality and attention to detail was outstanding.",
    rating: 5,
    initials: "LF",
  },
  {
    name: "Nina Brooks",
    role: "Head of Design, PixelAgency",
    content: "Working with Manishankar was a pleasure — deep technical understanding, pixel-perfect implementation, and high-quality architectural advice.",
    rating: 5,
    initials: "NB",
  },
];

const row1 = testimonials.slice(0, 5);
const row2 = testimonials.slice(5);

const Card = ({ t }: { t: typeof testimonials[0] }) => (
  <div
    style={{
      minWidth: 320,
      maxWidth: 320,
      padding: "24px",
      borderRadius: "16px",
      backgroundColor: "rgba(255,255,255,0.45)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      border: "none",
      boxShadow: "0 4px 24px rgba(31,31,29,0.07), inset 0 1px 0 rgba(255,255,255,0.8)",
      position: "relative",
      flexShrink: 0,
    }}
  >
    <Quote style={{ position: "absolute", top: 18, right: 18, width: 22, height: 22, color: "rgba(31,31,29,0.6)" }} />

    <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
      {[...Array(t.rating)].map((_, i) => (
        <Star key={i} style={{ width: 13, height: 13, fill: "#facc15", color: "#facc15" }} />
      ))}
    </div>

    <p style={{ fontSize: 14, lineHeight: "1.65", marginBottom: 20, fontStyle: "italic", color: "rgba(31,31,29,0.65)" }}>
      "{t.content}"
    </p>

    <div style={{ display: "flex", alignItems: "center", gap: 12, paddingTop: 16, borderTop: "1px solid rgba(31,31,29,0.1)" }}>
      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(31,31,29,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "rgba(31,31,29,0.6)", flexShrink: 0 }}>
        {t.initials}
      </div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#1f1f1d", lineHeight: 1, marginBottom: 4 }}>{t.name}</div>
        <div style={{ fontSize: 12, color: "rgba(31,31,29,0.55)" }}>{t.role}</div>
      </div>
    </div>
  </div>
);

// px per frame at 60 fps — normal and slow hover speeds
const SPEED_NORMAL = 0.62;
const SPEED_SLOW   = 0.18;
const LERP         = 0.045; // smoothing factor (lower = smoother transition)

const MarqueeRow = ({ cards, reverse = false }: { cards: typeof testimonials; reverse?: boolean }) => {
  const doubled   = [...cards, ...cards];
  const trackRef  = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const speedRef  = useRef(SPEED_NORMAL);
  const hoveredRef= useRef(false);
  const rafRef    = useRef<number | null>(null);
  const runningRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const start = () => {
      if (runningRef.current) return;
      runningRef.current = true;
      const tick = () => {
        if (!runningRef.current) return;

        const target = hoveredRef.current ? SPEED_SLOW : SPEED_NORMAL;
        speedRef.current += (target - speedRef.current) * LERP;

        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current = (offsetRef.current + speedRef.current) % halfWidth;
          const tx = reverse ? offsetRef.current - halfWidth : -offsetRef.current;
          track.style.transform = `translateX(${tx}px)`;
        }

        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    const stop = () => {
      runningRef.current = false;
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const onVisibility = () => {
      if (document.hidden) { stop(); } else { start(); }
    };

    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reverse]);

  return (
    <div
      style={{
        overflow: "hidden",
        maskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
      onMouseEnter={() => { hoveredRef.current = true; }}
      onMouseLeave={() => { hoveredRef.current = false; }}
    >
      <div
        ref={trackRef}
        style={{ display: "flex", gap: 20, width: "max-content" }}
      >
        {doubled.map((t, i) => (
          <Card key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{ backgroundColor: "#E8E4DC" }}
    >
      <div style={{ padding: "0 clamp(20px, 5vw, 80px)", position: "relative", zIndex: 10 }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(36px, 9vw, 70px)", fontWeight: 400, lineHeight: 1, color: "rgb(31,31,29)", margin: 0 }}>
            What Clients Say
          </h2>
        </motion.div>
      </div>

      {/* Row 1 — scrolls left */}
      <div style={{ marginBottom: 20 }}>
        <MarqueeRow cards={row1} />
      </div>

      {/* Row 2 — scrolls right */}
      <MarqueeRow cards={row2} reverse />
    </section>
  );
};

export default Testimonials;
