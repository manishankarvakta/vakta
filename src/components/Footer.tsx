"use client";

import { Facebook, Github, Instagram, MessageCircle, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { motion } from "framer-motion";
import manishankarFooter from "../../attached_assets/image.webp";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { isMobile } = useBreakpoint();

  const cols = [
    {
      heading: "Quick Links",
      links: [
        { label: "Home",      href: "#" },
        { label: "About",     href: "#about" },
        { label: "Skills",    href: "#skills" },
        { label: "Services",  href: "#services" },
        { label: "Portfolio", href: "#portfolio" },
        { label: "Contact",   href: "#contact" },
      ],
    },
    {
      heading: "Services",
      links: [
        { label: "Full Stack Apps",    href: "#services" },
        { label: "Scalable Backends",  href: "#services" },
        { label: "E-Commerce Engines", href: "#services" },
        { label: "Cloud Architecture", href: "#services" },
        { label: "System Security",    href: "#services" },
        { label: "DevOps & CI/CD",     href: "#services" },
      ],
    },
    {
      heading: "Expertise",
      links: [
        { label: "React & Next.js",    href: "#skills" },
        { label: "Node.js & Go",       href: "#skills" },
        { label: "SQL & NoSQL",        href: "#skills" },
        { label: "GraphQL & gRPC",     href: "#skills" },
        { label: "Microservices",      href: "#skills" },
        { label: "Cloud Native",       href: "#skills" },
      ],
    },
    {
      heading: "Connect",
      links: [
        { label: "Parthosamadder00@gmail.com", href: "mailto:Parthosamadder00@gmail.com" },
        { label: "+880 1735484800",            href: "tel:+8801735484800" },
        { label: "Uttara, Dhaka, Bangladesh",  href: "#" },
        { label: "GitHub",                     href: "https://github.com/partho018/" },
        { label: "Facebook",                   href: "https://www.facebook.com/Partho800" },
        { label: "Instagram",                  href: "https://www.instagram.com/partho_018" },
      ],
    },
  ];

  return (
    <div style={{ backgroundColor: "#E8E4DC" }}>
    <footer style={{ backgroundColor: "#0B0B0A", color: "#E8E4DC", borderRadius: "30px 30px 0 0" }}>
      <div style={{ padding: `${isMobile ? 40 : 72}px ${isMobile ? "20px" : "clamp(50px, 5vw, 80px)"} 0` }}>

        {/* 4-column grid — 2-col on mobile */}
        <div style={{
          display: "grid",
          gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
          gap: isMobile ? "28px 20px" : 40,
          paddingBottom: isMobile ? 40 : 64,
        }}>
          {cols.map((col, i) => (
            <motion.div
              key={col.heading}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <h4 style={{
                fontSize: isMobile ? 12 : 14,
                fontWeight: 800,
                color: "#E8E4DC",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                margin: "0 0 16px",
              }}>
                {col.heading}
              </h4>
              <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: isMobile ? 10 : 14 }}>
                {col.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      style={{
                        fontSize: isMobile ? 12 : 14,
                        color: "rgba(232,228,220,0.45)",
                        textDecoration: "none",
                        transition: "color 0.2s",
                        display: "inline-block",
                        wordBreak: "break-word",
                        overflowWrap: "anywhere",
                        lineHeight: 1.5,
                      }}
                      onMouseEnter={e => { e.currentTarget.style.color = "#E8E4DC"; }}
                      onMouseLeave={e => { e.currentTarget.style.color = "rgba(232,228,220,0.45)"; }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Copyright bar */}
        <div style={{
          borderTop: "1px solid rgba(232,228,220,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: isMobile ? "center" : "space-between",
          flexDirection: isMobile ? "column" : "row",
          textAlign: isMobile ? "center" : "left",
          padding: isMobile ? "14px 0" : "16px 0",
          gap: isMobile ? 4 : 8,
        }}>
          <p style={{ fontSize: isMobile ? 11 : 14, color: "rgba(232,228,220,0.30)", margin: 0 }}>
            © {currentYear} Manishankar. All rights reserved.
          </p>
          <p style={{ fontSize: isMobile ? 11 : 14, color: "rgba(232,228,220,0.30)", margin: 0 }}>
            Senior Full Stack Engineering · Bangladesh
          </p>
        </div>

        {/* PARTHO image — full-width at footer bottom */}
        <div style={{
          marginLeft  : isMobile ? "-20px" : "calc(-1 * clamp(50px, 5vw, 80px))",
          marginRight : isMobile ? "-20px" : "calc(-1 * clamp(50px, 5vw, 80px))",
          marginBottom: 0,
          overflow    : "hidden",
          lineHeight  : 0,
        }}>
          <img
            src={manishankarFooter.src}
            alt="MANISHANKAR"
            style={{
              width          : "100%",
              display        : "block",
              objectFit      : "cover",
              objectPosition : "center",
              opacity        : 0.92,
              maxHeight      : isMobile ? 140 : "none",
            }}
          />
        </div>
        {isMobile && (
          <div style={{
            height: 110,
            backgroundColor: "#D6CABD",
            marginLeft: "-20px",
            marginRight: "-20px",
          }} />
        )}
      </div>
    </footer>
    </div>
  );
};

export default Footer;
