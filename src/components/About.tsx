"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Star, Download, Mail, Calendar, Facebook, Twitter, Github, Instagram, Linkedin, Check } from "lucide-react";
import profilePhoto from "@assets/Partho_samadder_1774981438161.webp";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useState } from "react";

const BG = "#E8E4DC";
const TEXT = "rgb(31, 31, 29)";
const MUTED = "rgba(31,31,29,0.5)";

const socials = [
  { icon: Facebook,  href: "https://www.facebook.com/Partho800",                          label: "Facebook",  cls: "social-facebook"  },
  { icon: Twitter,   href: "https://x.com/PARTHO73261465",                                label: "X",         cls: "social-x"         },
  { icon: Github,    href: "https://github.com/partho018/",                               label: "GitHub",    cls: "social-github"    },
  { icon: Instagram, href: "https://www.instagram.com/partho_018?igsh=eTlscHB6d20xOWUx", label: "Instagram", cls: "social-instagram" },
  { icon: Linkedin,  href: "https://www.linkedin.com/in/partho-samadder-216a3b350",       label: "LinkedIn",  cls: "social-linkedin"  },
];

const EMAIL = "parthosamadder00@gmail.com";

const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <motion.button
      onClick={handleCopy}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        backgroundColor: "transparent", color: "rgb(31,31,29)",
        fontFamily: "'Instrument Serif', serif", fontSize: 14,
        padding: "9px 18px", borderRadius: 200,
        border: "1px solid rgba(31,31,29,0.28)",
        cursor: "pointer", transition: "all 0.2s",
      }}
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.span key="copied" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}
            style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Check size={14} /> Copied!
          </motion.span>
        ) : (
          <motion.span key="copy" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.2 }}
            style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Mail size={14} /> Copy email
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

const CvButton = ({ compact = false }: { compact?: boolean }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.a
      href="/Raju_Samadder_CV.pdf"
      download
      target="_blank"
      rel="noopener noreferrer"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileTap={{ scale: 0.97 }}
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: hovered ? "#1f1f1d" : "transparent",
        color: hovered ? "#fff" : "rgb(31,31,29)",
        fontFamily: "'Instrument Serif', serif",
        fontSize: 14,
        padding: compact ? "9px 18px" : "9px 58px",
        borderRadius: 200,
        border: "1px solid rgba(31,31,29,0.28)",
        textDecoration: "none",
        cursor: "pointer",
        overflow: "hidden",
        whiteSpace: "nowrap",
        transition: "background-color 0.35s, color 0.35s",
      }}
    >
      {/* Layer 1 — default: icon + text centered together */}
      <motion.span
        animate={{ opacity: hovered ? 0 : 1 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        style={{ display: "flex", alignItems: "center", gap: 8 }}
      >
        <Download size={15} />
        <span>Download CV</span>
      </motion.span>

      {/* Layer 2 — hover: only icon, absolutely centered */}
      <motion.span
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        style={{
          position: "absolute",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Download size={16} />
      </motion.span>
    </motion.a>
  );
};

const About = () => {
  const { isMobile } = useBreakpoint();

  /* ── MOBILE LAYOUT ── */
  if (isMobile) {
    return (
      <section id="about" style={{ backgroundColor: BG, overflow: "clip", borderRadius: "0 0 20px 20px", paddingBottom: 48 }}>

        {/* 1. Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }} transition={{ duration: 0.6 }}
          style={{ padding: "48px 24px 0" }}
        >
          <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 15, color: MUTED, marginBottom: 14, letterSpacing: "0.04em" }}>/ About Me</p>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "clamp(36px, 12vw, 52px)", lineHeight: 0.92, color: TEXT, margin: 0 }}>
            WordPress Expert<br />
            <span style={{ color: "rgba(31,31,29,0.3)" }}>at the Core</span>
          </h2>
        </motion.div>

        {/* 2. Full photo */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }} transition={{ duration: 0.7, delay: 0.1 }}
          style={{ padding: "24px 24px 0" }}
        >
      <CvButton compact />
    </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.05 }} transition={{ duration: 0.7, delay: 0.2 }}
          style={{ padding: "32px 24px 0" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <div style={{ display: "flex", gap: 3 }}>
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={TEXT} color={TEXT} />)}
            </div>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 14, color: TEXT }}>Trusted by over 250+ clients</span>
          </div>

          <div style={{ display: "flex", gap: 10, paddingTop: 4 }}>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                className={`social-btn ${s.cls}`}>
                <span className="social-tip">{s.label}</span>
                <s.icon size={17} />
              </a>
            ))}
          </div>
        </motion.div>
      </section>
    );
}

/* ── DESKTOP LAYOUT ── */
return (
<section id="about" style={{ backgroundColor: BG, minHeight: "100vh", overflow: "clip", borderRadius: "0 0 20px 20px" }}>
<div style={{
  display: "grid",
  gridTemplateColumns: "1fr clamp(280px,36vw,500px)",
  width: "100%",
  minHeight: "100vh",
  alignItems: "center",
}}>

  {/* LEFT: Text */}
  <motion.div
    initial={{ opacity: 0, x: -36 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: false, amount: 0.15 }}
    transition={{ duration: 0.7 }}
    style={{ padding: "clamp(80px,10vh,140px) clamp(50px,5vw,100px)" }}
  >
    <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 15, color: MUTED, marginBottom: 22, letterSpacing: "0.04em" }}>/ About Me</p>

    <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "clamp(56px,6vw,80px)", lineHeight: 0.92, color: TEXT, marginBottom: 20 }}>
      WordPress Expert<br />
      <span style={{ color: "rgba(31,31,29,0.3)" }}>at the Core</span>
    </h2>

    <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 16, color: MUTED, marginBottom: 22, letterSpacing: "0.01em" }}>Developer. Designer. Problem-solver.</p>

    <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 17, lineHeight: "27px", color: "rgba(31,31,29,0.75)", marginBottom: 14, maxWidth: 520 }}>
      With 2+ years of experience, I build fast, beautiful WordPress websites that actually convert. I bridge creativity with technical precision — custom themes, plugins, WooCommerce, and SEO-ready code.
    </p>
    <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 17, lineHeight: "27px", color: "rgba(31,31,29,0.55)", marginBottom: 36, maxWidth: 520 }}>
      My impact is measurable.
    </p>

    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
      <motion.a href="#contact" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
        style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: TEXT, color: BG, fontFamily: "'Instrument Serif', serif", fontSize: 14, padding: "9px 18px", borderRadius: 200, textDecoration: "none", cursor: "pointer" }}>
        <Calendar size={14} /> Schedule a call
      </motion.a>
      <CopyEmailButton />
      <CvButton />
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
      <div style={{ display: "flex", gap: 3 }}>
        {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={TEXT} color={TEXT} />)}
      </div>
      <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 15, color: TEXT }}>Trusted by over 250+ clients</span>
    </div>

    <div style={{ display: "flex", gap: 10, paddingTop: 4 }}>
      {socials.map((s) => (
        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
          className={`social-btn ${s.cls}`}>
          <span className="social-tip">{s.label}</span>
          <s.icon size={17} />
        </a>
      ))}
    </div>
  </motion.div>

  {/* RIGHT: Photo */}
  <motion.div
    initial={{ opacity: 0, x: 36 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: false, amount: 0.15 }}
    transition={{ duration: 0.7, delay: 0.12 }}
    style={{ alignSelf: "center", padding: "clamp(32px,4vh,60px) clamp(32px,4vw,60px) clamp(32px,4vh,60px) clamp(16px,2vw,36px)" }}
  >
    <img src={profilePhoto.src} alt="Manishankar"
      style={{ width: "100%", height: "auto", aspectRatio: "3/4", objectFit: "cover", objectPosition: "center top", borderRadius: 24, display: "block" }} />
  </motion.div>
</div>
</section>
);
};

export default About;
