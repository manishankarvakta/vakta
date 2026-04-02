"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useBreakpoint } from "@/hooks/useBreakpoint";

const BG = "#0a0a09";
const TEXT = "#f5f4ef";

const circuitCSS = `
  .skills-trace-bg {
    stroke: #333;
    stroke-width: 1.8;
    fill: none;
  }
  .skills-trace-flow {
    stroke-width: 1.8;
    fill: none;
    stroke-dasharray: 40 400;
    stroke-dashoffset: 438;
    filter: drop-shadow(0 0 6px currentColor);
    animation: skills-flow 3s cubic-bezier(0.5, 0, 0.9, 1) infinite;
  }
  .skills-yellow { stroke: #ffea00; color: #ffea00; }
  .skills-blue   { stroke: #00ccff; color: #00ccff; }
  .skills-green  { stroke: #00ff15; color: #00ff15; }
  .skills-purple { stroke: #9900ff; color: #9900ff; }
  .skills-red    { stroke: #ff3300; color: #ff3300; }

  @keyframes skills-flow {
    to { stroke-dashoffset: 0; }
  }

  .skills-chip-glow {
    opacity: 0;
    animation: skills-chip-pulse 3s cubic-bezier(0.5, 0, 0.9, 1) infinite;
  }

  @keyframes skills-chip-pulse {
    0%   { opacity: 0; }
    55%  { opacity: 0; }
    70%  { opacity: 1; }
    85%  { opacity: 0.6; }
    100% { opacity: 0; }
  }
`;

const CircuitChip = ({ isMobile = false }: { isMobile?: boolean }) => (
  <>
    <style>{circuitCSS}</style>
    <div style={{ width: "100%", maxWidth: "1400px", margin: "0 auto" }}>
      <svg viewBox={isMobile ? "20 60 760 390" : "-120 0 1040 500"} xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "auto" }}>
        <defs>
          <linearGradient id="skillsChipGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2d2d2d" />
            <stop offset="100%" stopColor="#0f0f0f" />
          </linearGradient>
          <linearGradient id="skillsTextGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eeeeee" />
            <stop offset="100%" stopColor="#888888" />
          </linearGradient>
          <linearGradient id="skillsPinGradient" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0%" stopColor="#bbbbbb" />
            <stop offset="50%" stopColor="#888888" />
            <stop offset="100%" stopColor="#555555" />
          </linearGradient>
          <filter id="skillsGlowPurple" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor="#9900ff" floodOpacity="0.9" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="skillsGlowBlue" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor="#00ccff" floodOpacity="0.9" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="skillsGlowYellow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor="#ffea00" floodOpacity="0.9" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="skillsGlowGreen" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor="#00ff15" floodOpacity="0.9" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="skillsGlowRed" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feFlood floodColor="#ff3300" floodOpacity="0.9" result="color" />
            <feComposite in="color" in2="blur" operator="in" result="glow" />
            <feMerge><feMergeNode in="glow" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="skillsChipColorOverlay" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#00e5ff" stopOpacity="0.22" />
            <stop offset="40%"  stopColor="#7c4dff" stopOpacity="0.18" />
            <stop offset="75%"  stopColor="#00e5ff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#7c4dff" stopOpacity="0.20" />
          </linearGradient>
        </defs>

        {/* Traces */}
        <g id="traces">
          <path d="M100 100 H200 V210 H326" className="skills-trace-bg" />
          <path d="M100 100 H200 V210 H326" className="skills-trace-flow skills-purple" />
          <path d="M80 180 H180 V230 H326" className="skills-trace-bg" />
          <path d="M80 180 H180 V230 H326" className="skills-trace-flow skills-blue" />
          <path d="M60 260 H150 V250 H326" className="skills-trace-bg" />
          <path d="M60 260 H150 V250 H326" className="skills-trace-flow skills-yellow" />
          <path d="M100 350 H200 V270 H326" className="skills-trace-bg" />
          <path d="M100 350 H200 V270 H326" className="skills-trace-flow skills-green" />
          <path d="M700 90 H560 V210 H474" className="skills-trace-bg" />
          <path d="M700 90 H560 V210 H474" className="skills-trace-flow skills-blue" />
          <path d="M740 160 H580 V230 H474" className="skills-trace-bg" />
          <path d="M740 160 H580 V230 H474" className="skills-trace-flow skills-green" />
          <path d="M720 250 H590 V250 H474" className="skills-trace-bg" />
          <path d="M720 250 H590 V250 H474" className="skills-trace-flow skills-red" />
          <path d="M680 340 H570 V270 H474" className="skills-trace-bg" />
          <path d="M680 340 H570 V270 H474" className="skills-trace-flow skills-yellow" />
        </g>

        {/* Chip body */}
        <rect x={330} y={190} width={140} height={100} rx={8} ry={8}
          fill="url(#skillsChipGradient)" stroke="#222" strokeWidth={3}
          filter="drop-shadow(0 0 6px rgba(0,0,0,0.8))" />

        {/* Left pins */}
        <g>
          <rect x={322} y={205} width={8} height={10} fill="url(#skillsPinGradient)" rx={2} />
          <rect x={322} y={225} width={8} height={10} fill="url(#skillsPinGradient)" rx={2} />
          <rect x={322} y={245} width={8} height={10} fill="url(#skillsPinGradient)" rx={2} />
          <rect x={322} y={265} width={8} height={10} fill="url(#skillsPinGradient)" rx={2} />
        </g>

        {/* Right pins */}
        <g>
          <rect x={470} y={205} width={8} height={10} fill="url(#skillsPinGradient)" rx={2} />
          <rect x={470} y={225} width={8} height={10} fill="url(#skillsPinGradient)" rx={2} />
          <rect x={470} y={245} width={8} height={10} fill="url(#skillsPinGradient)" rx={2} />
          <rect x={470} y={265} width={8} height={10} fill="url(#skillsPinGradient)" rx={2} />
        </g>

        {/* Chip label */}
        <text x={400} y={240} fontFamily="Arial, sans-serif" fontSize={12}
          fill="url(#skillsTextGradient)" textAnchor="middle" alignmentBaseline="middle">
          TECHNICAL SKILL
        </text>

        {/* Endpoint dots — coloured to match their trace */}
        <circle cx={100} cy={100} r={5} fill="#9900ff" filter="url(#skillsGlowPurple)" />
        <circle cx={80}  cy={180} r={5} fill="#00ccff" filter="url(#skillsGlowBlue)" />
        <circle cx={60}  cy={260} r={5} fill="#ffea00" filter="url(#skillsGlowYellow)" />
        <circle cx={100} cy={350} r={5} fill="#00ff15" filter="url(#skillsGlowGreen)" />
        <circle cx={700} cy={90}  r={5} fill="#00ccff" filter="url(#skillsGlowBlue)" />
        <circle cx={740} cy={160} r={5} fill="#00ff15" filter="url(#skillsGlowGreen)" />
        <circle cx={720} cy={250} r={5} fill="#ff3300" filter="url(#skillsGlowRed)" />
        <circle cx={680} cy={340} r={5} fill="#ffea00" filter="url(#skillsGlowYellow)" />

        {/* Left skill labels */}
        <text x={88}  y={100} fontFamily="'Bebas Neue', Arial, sans-serif" fontSize={13} fill="#eeeeee" textAnchor="end" alignmentBaseline="middle" letterSpacing="1.5">TYPESCRIPT</text>
        <text x={68}  y={180} fontFamily="'Bebas Neue', Arial, sans-serif" fontSize={13} fill="#eeeeee" textAnchor="end" alignmentBaseline="middle" letterSpacing="1.5">REACT.JS</text>
        <text x={48}  y={260} fontFamily="'Bebas Neue', Arial, sans-serif" fontSize={13} fill="#eeeeee" textAnchor="end" alignmentBaseline="middle" letterSpacing="1.5">NEXT.JS</text>
        <text x={88}  y={350} fontFamily="'Bebas Neue', Arial, sans-serif" fontSize={13} fill="#eeeeee" textAnchor="end" alignmentBaseline="middle" letterSpacing="1.5">NODE.JS</text>

        {/* Right skill labels */}
        <text x={712} y={90}  fontFamily="'Bebas Neue', Arial, sans-serif" fontSize={13} fill="#eeeeee" textAnchor="start" alignmentBaseline="middle" letterSpacing="1.5">DOCKER & K8S</text>
        <text x={752} y={160} fontFamily="'Bebas Neue', Arial, sans-serif" fontSize={13} fill="#eeeeee" textAnchor="start" alignmentBaseline="middle" letterSpacing="1.5">AWS & CLOUD</text>
        <text x={732} y={250} fontFamily="'Bebas Neue', Arial, sans-serif" fontSize={13} fill="#eeeeee" textAnchor="start" alignmentBaseline="middle" letterSpacing="1.5">POSTGRESQL</text>
        <text x={692} y={340} fontFamily="'Bebas Neue', Arial, sans-serif" fontSize={13} fill="#eeeeee" textAnchor="start" alignmentBaseline="middle" letterSpacing="1.5">SYSTEM DESIGN</text>
      </svg>
    </div>
  </>
);

const Skills = () => {
  const { isMobile } = useBreakpoint();

  return (
    <section
      id="skills"
      style={{
        backgroundColor: BG,
        minHeight: isMobile ? "auto" : "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: isMobile ? "flex-start" : "center",
        padding: isMobile ? "70px 0" : "80px clamp(16px, 5vw, 80px)",
        gap: isMobile ? "40px" : "64px",
        borderRadius: "20px 20px 0 0",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: "center", padding: isMobile ? "0 24px" : 0 }}
      >
        <p style={{ fontFamily: "'Instrument Serif', serif", fontSize: "20px", color: "rgba(245,244,239,0.4)", marginBottom: "14px", letterSpacing: "0.05em" }}>
          / My Skills
        </p>
        <h2 style={{ fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "clamp(38px, 8vw, 110px)", lineHeight: 0.92, color: TEXT }}>
          Tools &amp; Technologies
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
        style={{ width: "100%", padding: isMobile ? "0 15px" : 0 }}
      >
        <CircuitChip isMobile={isMobile} />
      </motion.div>
    </section>
  );
};

export default Skills;
