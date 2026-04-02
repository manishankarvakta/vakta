"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import { useBreakpoint } from "@/hooks/useBreakpoint";
import { useRouter } from "next/navigation";

const Blog = () => {
  const { isMobile } = useBreakpoint();
  const router = useRouter();

  const articles = [
    {
      id: 1,
      title: "Scalable Microservices with Node.js & RabbitMQ",
      excerpt: "Deep dive into designing distributed systems that handle millions of events with high availability and fault tolerance.",
      date: "Mar 28, 2024",
      readTime: "12 min read",
      category: "Architecture",
      image: "/blog1.png",
    },
    {
      id: 2,
      title: "Modern Frontend Architecture: Beyond React Components",
      excerpt: "Exploring state management, performance optimization, and modular design patterns for large-scale React applications.",
      date: "Mar 22, 2024",
      readTime: "8 min read",
      category: "Frontend",
      image: "/blog2.png",
    },
    {
      id: 3,
      title: "Enterprise Security: Hardening APIs for High-Traffic Apps",
      excerpt: "Expert-level practices for securing customer data, implementing OAuth 2.0, and preventing advanced injection attacks.",
      date: "Mar 15, 2024",
      readTime: "10 min read",
      category: "Security",
      image: "/blog3.png",
    },
  ];

  return (
    <section id="blog" style={{ backgroundColor: "#E8E4DC", padding: isMobile ? "60px 0" : "100px 0", overflow: "hidden" }}>
      <div style={{ padding: isMobile ? "0 16px" : "0 clamp(50px,5vw,80px)", width: "100%", boxSizing: "border-box" }}>
        
        <div style={{ marginBottom: isMobile ? 36 : 64 }}>
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", justifyContent: "space-between", alignItems: isMobile ? "flex-start" : "center", gap: 20 }}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: isMobile ? "clamp(30px, 10vw, 52px)" : 70,
                fontWeight: 400,
                lineHeight: 0.9,
                color: "#1f1f1d",
                margin: 0,
              }}>
                Latest Insights & Articles
              </h2>
            </motion.div>
            
            <motion.button
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                padding: "16px 36px",
                borderRadius: 50,
                border: "1px solid rgba(31,31,29,0.2)",
                background: "transparent",
                fontSize: 14,
                fontWeight: 700,
                color: "#1f1f1d",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginTop: isMobile ? 12 : 0
              }}
              whileHover={{ backgroundColor: "#1f1f1d", color: "#ffffff", borderColor: "#1f1f1d" }}
            >
              View All Posts <ArrowUpRight size={16} />
            </motion.button>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ color: "rgba(31,31,29,0.5)", fontSize: 16, marginTop: 16, maxWidth: 500 }}
          >
            Deep dives into scalable performance, distributed architectures, and secure digital infrastructure.
          </motion.p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)", gap: isMobile ? 32 : 32 }}>
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => router.push(`/blog/${article.id}`)}
              style={{ display: "flex", flexDirection: "column", gap: 24, cursor: "pointer" }}
            >
              <div style={{ position: "relative", width: "100%", aspectRatio: "16/10", overflow: "hidden", borderRadius: 20 }}>
                <motion.img
                  src={article.image}
                  alt={article.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                />
                <div style={{ 
                  position: "absolute", 
                  top: 16, 
                  left: 16, 
                  background: "#1f1f1d", 
                  color: "#ffffff",
                  padding: "7px 15px", 
                  borderRadius: 10, 
                  fontSize: 10, 
                  fontWeight: 800, 
                  textTransform: "uppercase", 
                  letterSpacing: "0.1em", 
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
                }}>
                  {article.category}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 12, color: "rgba(31,31,29,0.4)", fontWeight: 600 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Calendar size={13} /> {article.date}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Clock size={13} /> {article.readTime}</span>
                </div>
                
                <h3 style={{
                  fontSize: 24,
                  fontFamily: "'Bebas Neue', sans-serif",
                  lineHeight: 1.1,
                  color: "#1f1f1d",
                  margin: 0,
                  letterSpacing: "0.03em",
                  transition: "color 0.3s"
                }}>
                   {article.title}
                </h3>
                
                <p style={{ fontSize: 14, color: "rgba(31,31,29,0.55)", lineHeight: 1.6, margin: 0 }}>
                  {article.excerpt}
                </p>
                
                <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", color: "#1f1f1d" }}>
                  Read Article <ArrowUpRight size={14} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Blog;
