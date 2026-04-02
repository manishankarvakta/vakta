"use client";

import { motion, useInView } from "framer-motion";
import heroImage from "../../attached_assets/image (2).webp";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useEffect, useRef, useState } from "react";

/* ── Counter that animates 0 → target each time it enters view ── */
const CountUp = ({ target, prefix = "", suffix = "", duration = 1400 }: {
  target: number; prefix?: string; suffix?: string; duration?: number;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.5 });
  const [display, setDisplay] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!inView) { setDisplay(0); startRef.current = null; return; }
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    startRef.current = null;
    const step = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const progress = Math.min((ts - startRef.current) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [inView, target, duration]);

  return <span ref={ref}>{prefix}{display}{suffix}</span>;
};

const Hero = () => {
  const { isMobile, isTablet } = useBreakpoint();

  const stats = [
    { num: 10,   prefix: "",  suffix: "+", label: "Years Experience" },
    { num: 280, prefix: "",  suffix: "+", label: "Projects Delivered" },
    { num: 99,  prefix: "*", suffix: "%", label: "Client Satisfaction" },
    { num: 250, prefix: "",  suffix: "+",  label: "Clients Worldwide" },
  ];

  const features = [
    { title: "Custom Backends", desc: "Scalable APIs and architectures built from scratch for your business needs." },
    { title: "MERN Stack Expert", desc: "Professional full-stack development using MongoDB, Express, React, & Node." },
    { title: "Modern Frontends", desc: "High-performance React and Next.js applications that drive real results." },
    { title: "Cloud Deployment", desc: "Robust cloud infrastructure and DevOps pipelines to keep systems online." },
  ];

  const sidePad = "clamp(24px, 5vw, 80px)";

  if (isMobile) {
    return (
      <section id="home" style={{ backgroundColor: "#e8e4dc", minHeight: "100vh" }}>
        {/* 1. Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          style={{ padding: "48px 24px 0" }}
        >
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 26, color: "rgb(31,31,29)", marginBottom: 4 }}>Hey. I'm Manishankar,</p>
          <h1 style={{ margin: 0 }}>
            <span style={{ display: "block", fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "clamp(38px, 14vw, 64px)", lineHeight: 0.92, color: "rgb(31,31,29)" }}>A Full Stack</span>
            <span style={{ display: "block", fontFamily: "'Instrument Serif', serif", fontStyle: "italic", fontSize: "clamp(38px, 14vw, 64px)", lineHeight: 0.92, color: "rgb(31,31,29)", letterSpacing: "-0.01em" }}>Web</span>
            <span style={{ display: "block", fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "clamp(38px, 14vw, 64px)", lineHeight: 0.92, color: "rgb(31,31,29)" }}>Developer</span>
          </h1>
        </motion.div>

        {/* 2. Full photo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          style={{ width: "100%", padding: "0 24px", marginTop: 24 }}
        >
          <img
            src={heroImage}
            alt="Manishankar"
            style={{ width: "100%", height: "auto", display: "block", borderRadius: 16, objectFit: "contain" }}
          />
        </motion.div>

        {/* 3. Description + Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          style={{ padding: "24px 24px 0" }}
        >
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 15, lineHeight: "23px", color: "rgb(31,31,29)", marginBottom: 22 }}>
            Transforming ideas into resilient applications — Full stack development that captivates, engages, and scales.
          </p>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            style={{ display: "inline-flex", alignItems: "center", gap: 10, backgroundColor: "#1a1a1a", color: "#fff", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "11px 22px", borderRadius: 200, border: "none", cursor: "pointer" }}
          >
            Contact Me <span style={{ width: 22, height: 22, borderRadius: 200, backgroundColor: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>→</span>
          </motion.button>
        </motion.div>

        {/* Stats 2x2 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1px", backgroundColor: "rgba(0,0,0,0.1)", margin: "28px 24px 0", borderRadius: 12, overflow: "hidden" }}
        >
          {stats.map((s, i) => (
            <div key={i} style={{ backgroundColor: "#e8e4dc", padding: "18px 16px", textAlign: i % 2 === 0 ? "left" : "right" }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 32, color: "rgb(31,31,29)", lineHeight: 1 }}>
                <CountUp target={s.num} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: 13, color: "rgb(31,31,29)", opacity: 0.6 }}>{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Features 2x2 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: false, amount: 0.05 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, borderTop: "1px solid rgba(0,0,0,0.1)", margin: "28px 0 0", padding: "20px 24px 32px" }}
        >
          {features.map((f, i) => (
            <div key={i} style={{ paddingRight: i % 2 === 0 ? 12 : 0, paddingLeft: i % 2 === 1 ? 12 : 0, borderRight: i % 2 === 0 ? "1px solid rgba(0,0,0,0.08)" : "none", paddingBottom: i < 2 ? 16 : 0, paddingTop: i >= 2 ? 16 : 0, borderTop: i >= 2 ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
              <p style={{ fontSize: "0.6rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: "#1a1a1a", marginBottom: 4 }}>{f.title}</p>
              <p style={{ fontSize: "0.65rem", color: "#666", lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </motion.div>
      </section>
    );
  }

  return (
    <section id="home" className="relative" style={{ backgroundColor: "#e8e4dc", minHeight: "100vh", overflow: "clip" }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: isTablet
          ? "minmax(0,1fr) clamp(200px,28vw,340px) minmax(0,1fr)"
          : "minmax(0,1fr) clamp(260px,32vw,440px) minmax(0,1fr)",
        width: "100%",
        minHeight: "100vh",
        alignItems: "center",
      }}>
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.1 }}
          transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="flex flex-col"
          style={{ padding: `clamp(40px,6vh,80px) ${sidePad} 60px`, minWidth: 0, overflow: "visible", position: "relative", zIndex: 2 }}
        >
          <motion.p initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ duration: 0.5, delay: 0.1 }}
            style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontSize: isTablet ? 28 : 40, lineHeight: "48px", color: "rgb(31,31,29)", marginBottom: 6 }}>
            Hey. I'm Manishankar,
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ duration: 0.7, delay: 0.12 }}
            style={{ lineHeight: 0.92, letterSpacing: "-0.01em", marginBottom: 20 }}>
            <span style={{ display: "block", fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: isTablet ? 72 : 110, lineHeight: isTablet ? "65px" : "99px", color: "rgb(31,31,29)", whiteSpace: "nowrap" }}>A Full Stack</span>
            <span style={{ display: "block", fontFamily: "'Instrument Serif', serif", fontWeight: 400, fontStyle: "italic", fontSize: isTablet ? 72 : 110, lineHeight: isTablet ? "65px" : "99px", color: "rgb(31,31,29)", whiteSpace: "nowrap", letterSpacing: "-0.02em" }}>Web</span>
            <span style={{ display: "block", fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: isTablet ? 72 : 110, lineHeight: isTablet ? "65px" : "99px", color: "rgb(31,31,29)", whiteSpace: "nowrap" }}>Developer</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ duration: 0.6, delay: 0.22 }}
            style={{ fontFamily: "'Instrument Serif', serif", fontSize: 18, lineHeight: "28px", color: "rgb(31,31,29)", maxWidth: 280, marginBottom: 28 }}>
            Transforming ideas into resilient applications — Full stack development that captivates, engages, and scales.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ duration: 0.5, delay: 0.32 }}>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              style={{ display: "inline-flex", alignItems: "center", gap: 12, backgroundColor: "#1a1a1a", color: "#fff", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", padding: "12px 24px", borderRadius: 200, border: "none", cursor: "pointer" }}>
              Contact Me
              <span style={{ width: 26, height: 26, borderRadius: 200, backgroundColor: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem" }}>→</span>
            </motion.button>
          </motion.div>
        </motion.div>

        {/* CENTER: Photo */}
        <motion.div initial={{ opacity: 0, y: -20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ duration: 0.9, ease: [0.25, 0.4, 0.25, 1] }}
          style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", alignSelf: "start" }}>
          <div style={{ width: "100%", height: isTablet ? "clamp(360px,70vh,600px)" : "clamp(500px,88vh,820px)", borderRadius: "0 0 300px 300px", overflow: "hidden", backgroundColor: "#ccc8bf", marginTop: "-40px" }}>
            <img src={heroImage.src} alt="Manishankar" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 10%", display: "block" }} />
          </div>
        </motion.div>

        {/* RIGHT: Stats */}
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ duration: 0.7, ease: [0.25, 0.4, 0.25, 1] }}
          className="flex flex-col gap-8"
          style={{ padding: `clamp(100px,12vh,160px) ${sidePad} 60px clamp(16px,2vw,40px)` }}>
          {stats.map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: false, amount: 0.1 }} transition={{ duration: 0.4, delay: i * 0.1 }} style={{ textAlign: "right" }}>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: isTablet ? "clamp(1.8rem,3vw,2.4rem)" : "clamp(2rem,3.5vw,3.2rem)", color: "rgb(31,31,29)", lineHeight: 1, marginBottom: 2, letterSpacing: "0.02em" }}>
                <CountUp target={stat.num} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <div style={{ fontFamily: "'Instrument Serif', serif", fontSize: isTablet ? 14 : 20, lineHeight: "24px", color: "rgb(31,31,29)", marginTop: 2 }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Feature row */}
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.7 }}
        style={{ borderTop: "1px solid rgba(0,0,0,0.1)", display: "grid", gridTemplateColumns: isTablet ? "1fr 1fr" : "repeat(4,1fr)", gap: 0, maxWidth: 1400, margin: "0 auto", padding: `28px ${sidePad} 36px` }}>
        {features.map((f, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 0.4, delay: i * 0.08 }}
            style={{ paddingRight: isTablet ? (i % 2 === 0 ? "clamp(16px,3vw,48px)" : 0) : (i < 3 ? "clamp(16px,3vw,48px)" : 0), borderRight: isTablet ? (i % 2 === 0 ? "1px solid rgba(0,0,0,0.08)" : "none") : (i < 3 ? "1px solid rgba(0,0,0,0.08)" : "none"), paddingLeft: isTablet ? (i % 2 === 1 ? "clamp(16px,3vw,48px)" : 0) : (i > 0 ? "clamp(16px,3vw,48px)" : 0), paddingTop: isTablet && i >= 2 ? 20 : 0, borderTop: isTablet && i >= 2 ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
            <p style={{ fontSize: "0.65rem", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.08em", color: "#1a1a1a", marginBottom: 6 }}>{f.title}</p>
            <p style={{ fontSize: "0.7rem", color: "#666", lineHeight: 1.6 }}>{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Hero;
