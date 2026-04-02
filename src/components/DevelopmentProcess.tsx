"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useBreakpoint } from "@/hooks/useBreakpoint";

const BG = "#E8E4DC";
const TEXT = "rgb(31, 31, 29)";
const MUTED = "rgba(31,31,29,0.6)";
const TRACK = "rgba(31,31,29,0.15)";
const GREEN = "#10B981";

const steps = [
  { number: "01.", title: "Discovery", desc: "My process begins with understanding your goals, brand identity, and target audience. I focus on identifying the key problem we're solving and your unique selling proposition, creating a strategic foundation for your success. Through in-depth conversations and research, I map out the full scope — timelines, features, and priorities — so we move forward with complete clarity and zero guesswork." },
  { number: "02.", title: "Design", desc: "Crafting wireframes and high-fidelity mockups that align with your brand identity and user experience goals. Every visual decision is purposeful, clean, and conversion-focused. I design with both aesthetics and usability in mind — intuitive layouts, consistent typography, and thoughtful spacing that guides users naturally toward action." },
  { number: "03.", title: "Development", desc: "Building your application with clean, efficient code — fully responsive and performance-optimized from the ground up. I use modern best practices to ensure speed, security, and scalability. Every component is crafted with attention to detail, following industry-leading coding standards, clean architecture, and performance-first methodologies that keep systems scalable and fast." },
  { number: "04.", title: "Testing", desc: "Rigorous QA across devices and browsers to ensure everything works flawlessly before launch. Accessibility, speed, and cross-browser compatibility are all verified. I test on real devices — mobile, tablet, and desktop — checking forms, links, animations, and page speed scores to make sure the experience is smooth and reliable for every visitor." },
  { number: "05.", title: "Launch", desc: "Deploying your project live with full support and post-launch monitoring for a smooth go-live. I stay available to resolve any issues and ensure a seamless handover. From DNS setup and SSL configuration to final QA checks and performance audits, every detail is handled with precision. I also provide complete post-launch guidance — including Google Analytics integration, caching configuration, image optimisation, sitemap submission, and SEO indexing. Speed, security, and uptime are verified before the site goes public. I walk you through the full handover so you feel confident managing your site. Ongoing support is always available if you need further updates or improvements. Your success after launch matters just as much as the build itself — and I'm here to make sure it lasts." },
];

const PIN_START = 296;
const LINE_TAIL = 210;
const DOT_SIZE_ACTIVE = 14;
const DOT_SIZE = 11;

/* ── Mobile: sticky scroll step-by-step ── */
const MobileProcess = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const n = steps.length;

  useEffect(() => {
    const onScroll = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const scrolled = -top;
      if (scrolled < 0) { setActiveStep(0); return; }
      const vh = window.innerHeight;
      const step = Math.floor(scrolled / vh);
      setActiveStep(Math.min(Math.max(step, 0), n - 1));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [n]);

  return (
    /* black wrapper so rounded corners reveal #0a0a09 */
    <div id="process" ref={wrapperRef} style={{ backgroundColor: "#0a0a09", height: `${n * 100}vh`, position: "relative" }}>
      {/* sticky viewport */}
      <div style={{
        position: "sticky", top: 0, height: "100vh",
        backgroundColor: BG, borderRadius: "20px 20px 0 0",
        overflow: "hidden", display: "flex", flexDirection: "column",
      }}>
        {/* header — always visible */}
        <div style={{ padding: "52px 24px 20px", flexShrink: 0 }}>
          <p style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 500, fontSize: 16, color: MUTED, marginBottom: 12 }}>
            My <em style={{ fontStyle: "italic" }}>Development</em> Process
          </p>
          <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "clamp(44px, 14vw, 64px)", lineHeight: 0.92, color: TEXT, margin: 0 }}>
            How I Work
          </h2>
          {/* step progress dots */}
          <div style={{ display: "flex", gap: 6, marginTop: 16 }}>
            {steps.map((_, i) => (
              <div key={i} style={{
                width: i === activeStep ? 20 : 7, height: 7, borderRadius: 99,
                backgroundColor: i === activeStep ? GREEN : TRACK,
                transition: "width 0.35s ease, background-color 0.35s ease",
              }} />
            ))}
          </div>
        </div>

        {/* divider */}
        <div style={{ height: 1, backgroundColor: TRACK, margin: "0 24px", flexShrink: 0 }} />

        {/* steps area — primary full + peek from bottom */}
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>

          {/* gradient overlay — fades the peek card at bottom */}
          <div style={{
            position: "absolute", bottom: 0, left: 0, right: 0, height: "38%",
            background: `linear-gradient(to top, ${BG} 12%, rgba(232,228,220,0.55) 55%, rgba(232,228,220,0) 100%)`,
            zIndex: 10, pointerEvents: "none",
          }} />

          {steps.map((step, i) => {
            const relPos = i - activeStep;
            // y positions: primary=0%, peek=58%, below=158%+, above=-100%
            const getY = () => {
              if (relPos === 0) return 0;
              if (relPos === 1) return 58;
              if (relPos > 1) return 58 + (relPos - 1) * 100;
              return relPos * 100;
            };
            const yPct = getY();
            const opacity = relPos === 0 ? 1 : relPos === 1 ? 0.7 : 0;

            return (
              <motion.div
                key={i}
                animate={{ y: `${yPct}%`, opacity }}
                transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                style={{
                  position: "absolute", top: 0, left: 0, right: 0, height: "100%",
                  padding: "28px 24px 16px",
                  display: "flex", flexDirection: "column",
                }}
              >
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 15, color: GREEN, letterSpacing: "0.12em", display: "block", marginBottom: 10 }}>
                  {step.number}
                </span>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 26, color: TEXT, letterSpacing: "-0.02em", lineHeight: 1.15, margin: "0 0 14px" }}>
                  {step.title}
                </h3>
                <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 16, color: MUTED, lineHeight: 1.8, margin: 0 }}>
                  {step.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* ── Desktop: sticky scroll ── */
const DesktopProcess = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [scrolled, setScrolled] = useState(0);
  const prevActive = useRef(0);

  const n = steps.length;
  const PAD = "clamp(50px, 5vw, 80px)";

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const totalScrollable = section.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const raw = -rect.top;
      if (raw < 0 || raw > totalScrollable) return;
      setScrolled(raw);
      const step = Math.min(n - 1, Math.floor(raw / window.innerHeight + 0.35));
      if (step !== prevActive.current) { prevActive.current = step; setActiveStep(step); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [n]);

  const maxScroll = (n - 1) * (typeof window !== "undefined" ? window.innerHeight : 800);
  const fullTrack = maxScroll + LINE_TAIL;
  const fillHeight = maxScroll > 0 ? Math.min(scrolled / maxScroll, 1) * fullTrack : 0;

  return (
    <section ref={sectionRef} id="process" style={{ height: `${n * 100}vh`, position: "relative" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden", backgroundColor: BG, borderRadius: "20px 20px 0 0", display: "grid", gridTemplateColumns: "2fr 36px 2.2fr", columnGap: 32 }}>
        {/* LEFT */}
        <div style={{ paddingLeft: PAD, paddingTop: 150, display: "flex", flexDirection: "column", alignItems: "flex-start", overflow: "hidden" }}>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            style={{ fontFamily: "'Instrument Serif', serif", fontWeight: 500, fontSize: 35, color: MUTED, margin: "0 0 50px", lineHeight: 1.3 }}
          >
            My <em style={{ fontStyle: "italic" }}>Development</em> Process
          </motion.p>
          <div style={{ display: "flex", fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "clamp(120px,20vw,372px)", lineHeight: 0.88, color: "rgb(23,27,39)", letterSpacing: "-0.01em", userSelect: "none", overflow: "hidden" }}>
            <span>0</span>
            <AnimatePresence mode="wait">
              <motion.span key={activeStep} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}>
                {steps[activeStep].number.slice(1)}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* CENTER timeline */}
        <div style={{ height: "100vh", overflowY: "hidden", position: "relative", WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)" }}>
          <div style={{ height: `${n * 100}vh`, position: "relative", transform: `translateY(-${scrolled}px)`, willChange: "transform" }}>
            <div style={{ position: "absolute", top: `${PIN_START}px`, left: "50%", transform: "translateX(-50%)", width: 3, height: `calc(${n - 1} * 100vh + ${LINE_TAIL}px)`, backgroundColor: TRACK, borderRadius: 2, zIndex: 1 }} />
            <div style={{ position: "absolute", top: `${PIN_START}px`, left: "50%", transform: "translateX(-50%)", width: 3, height: `${fillHeight}px`, backgroundColor: GREEN, borderRadius: 2, zIndex: 2, transition: "height 0.08s linear" }} />
            {steps.map((_, i) => {
              const isActive = i === activeStep;
              const isPassed = scrolled >= i * (typeof window !== "undefined" ? window.innerHeight : 800) - 10;
              const size = isActive ? DOT_SIZE_ACTIVE : DOT_SIZE;
              return (
                <div key={i} style={{ position: "absolute", top: `calc(${i} * 100vh + ${PIN_START}px)`, left: "50%", transform: "translate(-50%, -50%)", width: `${size}px`, height: `${size}px`, borderRadius: "50%", backgroundColor: isPassed || isActive ? GREEN : "#bbb", zIndex: 3, transition: "background-color 0.3s, width 0.3s, height 0.3s" }} />
              );
            })}
          </div>
        </div>

        {/* RIGHT steps */}
        <div style={{ height: "100vh", overflow: "hidden", paddingRight: PAD, WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)", maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)" }}>
          <div style={{ height: `${n * 100}vh`, position: "relative", transform: `translateY(-${scrolled}px)`, willChange: "transform" }}>
            {steps.map((step, i) => (
              <div key={i} style={{ position: "absolute", top: `calc(${i} * 100vh + ${PIN_START}px)`, left: 0, right: 0 }}>
                <h3 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: "clamp(32px,4.5vw,64px)", color: TEXT, marginBottom: 20, letterSpacing: "-0.02em", lineHeight: 1.05 }}>{step.title}</h3>
                <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: 25, color: MUTED, lineHeight: "40px", maxWidth: 560, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const DevelopmentProcess = () => {
  const { isMobile, isTablet } = useBreakpoint();
  if (isMobile || isTablet) return <MobileProcess />;
  return <DesktopProcess />;
};

export default DevelopmentProcess;
