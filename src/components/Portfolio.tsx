"use client";

import { ArrowUpRight } from "lucide-react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { motion } from "framer-motion";

const projects = [
  {
    category: "Enterprise SaaS",
    title: "ZenFlow — AI Task Orchestrator",
    desc: "Scalable project management tool with real-time sync, AI-driven scheduling, and multi-tenant architecture using React and Node.js.",
    stats: [{ label: "Concurrent Users", value: "10K+" }, { label: "Uptime", value: "99.99%" }],
    cta: { type: "client", avatar: "https://i.pravatar.cc/150?u=alex99", name: "Alex Turner", role: "ZenFlow Founder" },
    bgColor: "#C6CFFF",
    btnColor: "#9AABFF",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "FinTech Dashboard",
    title: "NexPay — Global Payments",
    desc: "High-performance financial analytics dashboard with Go-based backend, real-time data processing, and ironclad security protocols.",
    stats: [{ label: "TPS Capacity", value: "5,000+" }, { label: "Data Latency", value: "< 20ms" }],
    cta: { type: "client", avatar: "https://i.pravatar.cc/150?u=mike44", name: "Mike Harrison", role: "NexPay CEO" },
    bgColor: "#FFB8B0",
    btnColor: "#FE8F83",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "Developer Tools",
    title: "CodeRefine — Automated CI/CD",
    desc: "Cloud-native pipeline visualizer and automation engine for Kubernetes clusters, improving deployment speed by 40% across engineering teams.",
    stats: [{ label: "Builds/Day", value: "2,000+" }, { label: "Failure Rate", value: "< 0.1%" }],
    cta: { type: "client", avatar: "https://i.pravatar.cc/150?u=linda77", name: "Linda Chen", role: "CodeRefine Director" },
    bgColor: "#FBE8A4",
    btnColor: "#F7BB48",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "E-Learning Infrastructure",
    title: "EduStream — Scalable LMS",
    desc: "Modular learning platform supporting 50k+ concurrent users with distributed caching, video streaming optimization, and serverless handlers.",
    stats: [{ label: "Active Learners", value: "50K+" }, { label: "Course Modules", value: "2,500+" }],
    cta: { type: "client", avatar: "https://i.pravatar.cc/150?u=rahul22", name: "Rahul Sharma", role: "EduStream CTO" },
    bgColor: "#B8F0C6",
    btnColor: "#5DD882",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "Real-time Communication",
    title: "TalkSync — Encrypted Messaging",
    desc: "End-to-end encrypted messaging service using WebSockets, Redis, and a custom microservices architecture for massive scalability.",
    stats: [{ label: "Daily Messages", value: "1M+" }, { label: "Message E2EE", value: "AES-256" }],
    cta: { type: "client", avatar: "https://i.pravatar.cc/150?u=emma55", name: "Emma Watson", role: "TalkSync Founder" },
    bgColor: "#FFD9B8",
    btnColor: "#FFB067",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "Content Infrastructure",
    title: "FlexCMS — Headless Engine",
    desc: "High-performance headless CMS with GraphQL API, automated CDN invalidation, and advanced multi-role access control for enterprise teams.",
    stats: [{ label: "API Requests/Mo", value: "100M+" }, { label: "Edge Nodes", value: "250+" }],
    cta: { type: "client", avatar: "https://i.pravatar.cc/150?u=james88", name: "James Wright", role: "FlexCMS Lead" },
    bgColor: "#D4B8F0",
    btnColor: "#B086E8",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=85",
  },
  {
    category: "System Engineering",
    title: "Observa — Cloud Monitoring",
    desc: "Built a custom cloud monitoring tool with real-time alerting, log aggregation, and anomaly detection for critical production environments.",
    stats: [{ label: "Monitored Ops", value: "250K/s" }, { label: "Alert Accuracy", value: "98.5%" }],
    cta: { type: "service", label: "Hire for Architecture" },
    bgColor: "#B8E8FF",
    btnColor: "#67C8F7",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=85",
  },
];

const Portfolio = () => {
  const { isMobile } = useBreakpoint();
  return (
    <section
      id="portfolio"
      style={{
        backgroundColor: "#E8E4DC",
        width: "100%",
        borderRadius: 0,
        color: "#1a1a1a",
        position: "relative",
        zIndex: 20,
        paddingBottom: "100px",
      }}
    >
      <div style={{ padding: isMobile ? "50px 20px 0" : "70px 50px 0" }}>
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: isMobile ? "clamp(30px, 11vw, 48px)" : "70px",
            lineHeight: "1",
            fontWeight: 400,
            color: "#1f1f1d",
            margin: 0,
          }}
        >
          My Recent Project
        </motion.h2>
      </div>

      {/*
        Cards are direct children — no wrapper divs.
        margin-bottom on each card creates scroll space so sticky holds
        while the next card scrolls up from below and slides over it.
        Each successive card has a higher z-index and a slightly lower top
        value, so it visually slides on top of the previous one.
      */}
      <div style={{ padding: isMobile ? "30px 20px 0" : "60px 50px 0" }}>
        {projects.map((project, i) => (
          <div
            key={project.title}
            style={{
              position: "sticky",
              top: isMobile ? `${40 + i * 20}px` : `${50 + i * 30}px`,
              zIndex: i + 1,
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              justifyContent: "space-between",
              alignItems: isMobile ? "flex-start" : "stretch",
              borderRadius: "16px",
              overflow: "hidden",
              padding: isMobile ? "24px 20px" : "20px 20px 20px 40px",
              height: isMobile ? "auto" : "449px",
              width: "100%",
              gap: isMobile ? "20px" : "40px",
              backgroundColor: project.bgColor,
              cursor: "pointer",
              marginBottom: isMobile ? "30px" : "50px",
            }}
          >
            {/* Left: info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{ width: isMobile ? "100%" : "470px", flex: isMobile ? "unset" : "0 0 470px", display: "flex", flexDirection: "column", justifyContent: "center" }}
            >
              <p style={{ fontFamily: "'Playfair Display','Instrument Serif',serif", fontStyle: "italic", fontSize: isMobile ? "15px" : "20px", fontWeight: 700, lineHeight: "24px", color: "rgba(31,31,29,0.6)", marginBottom: "12px" }}>
                {project.category}
              </p>
              <h3 style={{ fontFamily: "'Red Hat Display','Inter',sans-serif", fontSize: isMobile ? "22px" : "32px", fontWeight: 700, lineHeight: isMobile ? "28px" : "38px", color: "rgb(10,10,10)", marginBottom: "14px" }}>
                {project.title}
              </h3>
              <p style={{ fontFamily: "'Outfit','Inter',sans-serif", fontSize: "15px", lineHeight: "24px", color: "rgb(82,82,82)", marginBottom: "20px", letterSpacing: "0.36px" }}>
                {project.desc}
              </p>
              <div style={{ display: "flex", gap: isMobile ? "32px" : "60px", marginBottom: "24px" }}>
                {project.stats.map((stat) => (
                  <div key={stat.label}>
                    <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: "14px", color: "rgb(82,82,82)", marginBottom: "6px" }}>{stat.label}</p>
                    <p style={{ fontFamily: "'Red Hat Display','Inter',sans-serif", fontSize: isMobile ? "20px" : "24px", fontWeight: 700, color: "rgb(10,10,10)" }}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* CTA badge */}
              <div style={{ display: "flex", alignItems: "center", padding: "10px 20px", borderRadius: "12px", height: "56px", gap: "12px", backgroundColor: project.btnColor, cursor: "pointer" }}>
                {project.cta.type === "client" && "name" in project.cta ? (
                  <>
                    {/* Initial circle */}
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%",
                      backgroundColor: "rgba(0,0,0,0.15)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0,
                      fontFamily: "'Outfit',sans-serif", fontSize: 15, fontWeight: 700,
                      color: "rgb(10,10,10)",
                    }}>
                      {(project.cta as any).name.charAt(0)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: "14px", fontWeight: 700, color: "rgb(10,10,10)", margin: 0, lineHeight: "18px" }}>
                        {(project.cta as any).name}
                      </p>
                      <p style={{ fontFamily: "'Outfit',sans-serif", fontSize: "12px", color: "rgba(10,10,10,0.6)", margin: 0, lineHeight: "16px" }}>
                        {(project.cta as any).role}
                      </p>
                    </div>
                  </>
                ) : (
                  <div style={{ flex: 1, fontFamily: "'Outfit',sans-serif", fontSize: "15px", fontWeight: 700, color: "rgb(10,10,10)" }}>
                    {(project.cta as any).label}
                  </div>
                )}
                <ArrowUpRight size={20} color="rgb(10,10,10)" />
              </div>
            </motion.div>

            {/* Right: image */}
            <div style={{ flex: isMobile ? "unset" : 0.9, width: isMobile ? "100%" : undefined, display: "flex", justifyContent: isMobile ? "center" : "flex-end", alignItems: "center" }}>
              <img
                src={project.image}
                alt="project visual"
                style={{ height: isMobile ? "220px" : "409px", width: "100%", maxWidth: isMobile ? "100%" : "612px", objectFit: "cover", borderRadius: "12px" }}
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Portfolio;
