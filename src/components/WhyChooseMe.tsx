"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBreakpoint } from "@/hooks/useBreakpoint";

const BG = "#E8E4DC";
const TEXT = "rgb(31, 31, 29)";
const MUTED = "rgba(31,31,29,0.5)";
const BORDER = "rgba(31,31,29,0.12)";
const ACCENT = "#10B981";

const services = [
  { number: "01", title: "Full Stack Development", desc: "Building scalable, high-performance web applications using MERN stack and modern technologies. From architecture to deployment.", leftImg: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=85", rightImg: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=400&q=80" },
  { number: "02", title: "Scalable Backend & APIs", desc: "Designing robust server-side architectures and RESTful/GraphQL APIs that can handle millions of requests with efficiency.", leftImg: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=900&q=85", rightImg: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&q=80" },
  { number: "03", title: "Cloud & DevOps Solutions", desc: "Expertise in AWS, Docker, and CI/CD pipelines to ensure seamless deployment, scaling, and 99.9% uptime for your apps.", leftImg: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85", rightImg: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=400&q=80" },
  { number: "04", title: "Performance Engineering", desc: "Advanced database optimization and frontend performance tuning to achieve sub-second load times and peak efficiency.", leftImg: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=85", rightImg: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80" },
  { number: "05", title: "Frontend Orchestration", desc: "Crafting beautiful, interactive, and responsive user interfaces with React, Next.js, and advanced animation libraries.", leftImg: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=900&q=85", rightImg: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=400&q=80" },
  { number: "06", title: "Enterprise System Security", desc: "Implementing ironclad security protocols, OAuth/JWT authentication, and thorough system audits to protect your digital assets.", leftImg: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=85", rightImg: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" },
];

const VISIBLE = 3;
const ROW_PCT = `${(100 / VISIBLE).toFixed(4)}%`;

/* ─── Mobile: simple card list ─── */
const MobileServices = () => (
  <section id="services" style={{ backgroundColor: BG, padding: "64px 24px" }}>
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 15, color: MUTED, marginBottom: 16, letterSpacing: "0.04em" }}>/ My Services</p>
      <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "clamp(36px, 12vw, 52px)", lineHeight: 0.92, color: TEXT, marginBottom: 40 }}>
        What I Offer
      </h2>
    </motion.div>
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {services.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.4, delay: i * 0.07 }}
          style={{ borderRadius: 16, overflow: "hidden", backgroundColor: "rgba(31,31,29,0.04)", border: `1px solid ${BORDER}` }}
        >
          <img src={s.leftImg} alt={s.title} style={{ width: "100%", height: 180, objectFit: "cover", display: "block" }} />
          <div style={{ padding: "20px 20px 24px" }}>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 14, color: ACCENT, letterSpacing: "0.1em" }}>[{s.number}]</span>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 22, color: TEXT, letterSpacing: "-0.02em", margin: "8px 0 10px" }}>{s.title}</h3>
            <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 15, color: MUTED, lineHeight: 1.65, margin: 0 }}>{s.desc}</p>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);

/* ─── Desktop: scroll-capture sticky panel ─── */
const DesktopServices = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [scrollDir, setScrollDir] = useState<1 | -1>(1);
  const activeRef = useRef(0);
  const cooldown = useRef(false);
  const cooldownTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const deltaAcc = useRef(0);

  const n = services.length;
  const PAD = "clamp(50px, 5vw, 80px)";

  const getTargetScroll = (idx: number) => {
    const section = sectionRef.current;
    if (!section) return 0;
    const totalScrollable = section.offsetHeight - window.innerHeight;
    const EXIT = Math.round(window.innerHeight * 0.5);
    const adjustedTotal = totalScrollable - EXIT;
    const perStep = adjustedTotal / (n - 1);
    return section.offsetTop + idx * perStep;
  };

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const scrolled = -rect.top;
      const totalScrollable = section.offsetHeight - window.innerHeight;
      if (scrolled < 0 || scrolled > totalScrollable) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const atStart = activeRef.current <= 0 && dir < 0;
      const atEnd = activeRef.current >= n - 1 && dir > 0;
      if (atStart || atEnd) return;
      e.preventDefault();
      deltaAcc.current += e.deltaY;
      if ((e.deltaY > 0 && deltaAcc.current < 0) || (e.deltaY < 0 && deltaAcc.current > 0)) deltaAcc.current = e.deltaY;
      if (cooldown.current) return;
      const THRESHOLD = 50;
      if (Math.abs(deltaAcc.current) < THRESHOLD) return;
      deltaAcc.current = 0;
      cooldown.current = true;
      if (cooldownTimer.current) clearTimeout(cooldownTimer.current);
      cooldownTimer.current = setTimeout(() => { cooldown.current = false; deltaAcc.current = 0; }, 900);
      const newActive = Math.max(0, Math.min(n - 1, activeRef.current + dir));
      activeRef.current = newActive;
      setScrollDir(dir as 1 | -1);
      setActive(newActive);
      window.scrollTo({ top: getTargetScroll(newActive), behavior: "smooth" });
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [n]);

  const svc = services[active];

  return (
    <section ref={sectionRef} id="services" style={{ height: `${n * 60}vh`, position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", backgroundColor: BG, display: "grid", gridTemplateColumns: "clamp(280px,38vw,520px) 1fr" }}>
        {/* LEFT image */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "clamp(20px,3vw,40px)" }}>
          <div style={{ width: "100%", height: "clamp(340px,76vh,650px)", borderRadius: 20, overflow: "hidden", position: "relative" }}>
            <AnimatePresence mode="wait">
              <motion.img key={active} src={svc.leftImg} alt={svc.title} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            </AnimatePresence>
          </div>
        </div>

        {/* RIGHT rows */}
        <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden", paddingRight: PAD }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            style={{ padding: `clamp(20px,3vh,36px) clamp(24px,3vw,56px)`, borderBottom: `1px solid ${BORDER}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}
          >
            <p style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 500, fontSize: 35, color: MUTED, margin: 0 }}>My <em style={{ fontStyle: "italic" }}>Services</em></p>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 16, color: MUTED, letterSpacing: "0.08em" }}>{String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</span>
          </motion.div>
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            <AnimatePresence initial={false}>
              {Array.from({ length: VISIBLE }).map((_, slot) => {
                const idx = active + slot;
                if (idx >= n) return null;
                const s = services[idx];
                const isActive = slot === 0;
                const numColor = isActive ? ACCENT : slot === 1 ? "rgba(31,31,29,0.28)" : "rgba(31,31,29,0.18)";
                const titleColor = isActive ? TEXT : slot === 1 ? "rgba(31,31,29,0.30)" : "rgba(31,31,29,0.20)";
                return (
                  <motion.div key={`${active}-${slot}`} initial={{ y: scrollDir > 0 ? "100%" : "-100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: scrollDir > 0 ? "-100%" : "100%", opacity: 0 }} transition={{ duration: 0.48, ease: [0.25, 0.4, 0.25, 1] }}
                    style={{ position: "absolute", top: `calc(${slot} * ${ROW_PCT})`, left: 0, right: 0, height: ROW_PCT, display: "grid", gridTemplateColumns: "clamp(60px,7vw,100px) 1fr clamp(120px,14vw,200px)", alignItems: "center", columnGap: "clamp(12px,2vw,32px)", paddingLeft: "clamp(24px,3vw,56px)", borderBottom: `1px solid ${BORDER}` }}>
                    <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isActive ? "clamp(16px,1.5vw,22px)" : "clamp(14px,1.2vw,18px)", color: numColor, letterSpacing: "0.1em", transition: "color 0.4s" }}>[{s.number}]</span>
                    <div>
                      <h3 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: isActive ? "clamp(22px,3vw,46px)" : "clamp(16px,2vw,30px)", color: titleColor, letterSpacing: "-0.02em", lineHeight: 1.05, margin: 0, marginBottom: isActive ? 12 : 0, transition: "font-size 0.4s, color 0.4s" }}>{s.title}</h3>
                      {isActive && (
                        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.15 }}
                          style={{ fontFamily: "'Instrument Serif', serif", fontSize: "clamp(14px,1.1vw,18px)", color: MUTED, lineHeight: 1.65, margin: 0, maxWidth: 420 }}>{s.desc}</motion.p>
                      )}
                    </div>
                    <div style={{ height: isActive ? "clamp(100px,18vh,180px)" : slot === 1 ? "clamp(70px,11vh,110px)" : "clamp(55px,9vh,90px)", borderRadius: 10, overflow: "hidden", transition: "height 0.4s, opacity 0.4s", opacity: isActive ? 1 : slot === 1 ? 0.45 : 0.25 }}>
                      <img src={s.rightImg} alt={s.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseMe = () => {
  const { isMobile, isTablet } = useBreakpoint();
  if (isMobile || isTablet) return <MobileServices />;
  return <DesktopServices />;
};

export default WhyChooseMe;
