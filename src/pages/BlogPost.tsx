import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Clock, User, Facebook, Twitter, Linkedin, Copy } from "lucide-react";
import { useEffect } from "react";
import { Helmet } from "react-helmet";
import { useBreakpoint } from "@/hooks/useBreakpoint";

const BlogPost = () => {
  const { id } = useParams();
  const { isMobile } = useBreakpoint();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const articles = [
    {
      id: "1",
      title: "Optimizing React for Enterprise Performance",
      category: "Performance",
      date: "Mar 28, 2024",
      readTime: "12 min read",
      image: "/blog1.png",
      description: "Learn how Manishankar optimizes large-scale React applications for maximum speed and efficient state management.",
      keywords: "Manishankar, Full Stack, React Performance, Enterprise Apps, Web Scalability",
      content: `
        <p>In today's fast-paced digital landscape, every millisecond counts. <strong>Manishankar</strong> prioritizes performance as the ultimate user experience. If your enterprise application feels sluggish, you're losing productivity and user trust.</p>
        
        <h3>1. Smart State Management</h3>
        <p>Avoid unnecessary re-renders by using atomic state libraries or specialized hooks. Profiling your components with React DevTools is essential to identify bottlenecks early.</p>
        
        <h3>2. Code Splitting & Lazy Loading</h3>
        <p>Large bundles lead to slow Time to Interactive (TTI). Implementing dynamic imports and route-based splitting ensures users only download the code they need right now.</p>
        
        <h3>3. Data Caching & Memoization</h3>
        <p>Distributed systems require efficient data fetching. Using libraries like React Query ensures your frontend stays synchronized without redundant API calls.</p>
      `
    },
    {
      id: "2",
      title: "Microservices Architecture: Scaling for Millions",
      category: "Architecture",
      date: "Mar 22, 2024",
      readTime: "15 min read",
      image: "/blog2.png",
      description: "Manishankar explains how to design resilient microservices that can handle massive traffic and distributed data.",
      keywords: "Manishankar, Architecture, Microservices, Scalability, Docker, Kubernetes",
      content: `
        <p>Scaling a monolithic application eventually hits a ceiling. For massive growth, <strong>Manishankar</strong> advocates for modular, resilient microservices built with an event-driven mindset.</p>
        
        <h3>Decoupled Communication</h3>
        <p>Using message brokers like RabbitMQ or Kafka allows services to communicate asynchronously, preventing a single failure from bringing down the entire system.</p>
        
        <h3>Containerization with Docker</h3>
        <p>Encapsulating your services ensures consistency across environments. Kubernetes provides the orchestration layer needed to manage these containers at scale.</p>
      `
    },
    {
      id: "3",
      title: "Enterprise API Security: Beyond the Basics",
      category: "Security",
      date: "Mar 15, 2024",
      readTime: "10 min read",
      image: "/blog3.png",
      description: "Security expert Manishankar shares critical insights for hardening enterprise APIs against modern threats.",
      keywords: "Manishankar, API Security, OAuth 2.0, JWT, Cyber Security, Hardening Systems",
      content: `
        <p>APIs are the heartbeat of modern software, making them prime targets. Security is a top priority for <strong>Manishankar</strong>. Protecting your data requires zero-trust architecture.</p>
        
        <h3>Robust Authentication (OAuth/JWT)</h3>
        <p>Never rely on simple API keys. Implement OAuth 2.0 flows with short-lived JWT tokens and proper refresh mechanisms to ensure session integrity.</p>
        
        <h3>Rate Limiting & Throttling</h3>
        <p>Protect your infrastructure from DDoS and brute-force attacks by implementing strict rate limiting at the API gateway level.</p>
      `
    }
  ];

  const article = articles.find(a => a.id === id);

  if (!article) return <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#E8E4DC", fontFamily: "'Bebas Neue', sans-serif", fontSize: 40 }}>Article Not Found</div>;

  return (
    <div style={{ background: "#E8E4DC", minHeight: "100vh", paddingBottom: 100 }}>
      <Helmet>
        <title>{article.title} | Manishankar - PNS Code</title>
        <meta name="description" content={article.description} />
        <meta name="keywords" content={`${article.keywords}, pnscode, pnscode.com, PNS Code, Manishankar blog`} />
        <meta name="author" content="Manishankar" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href={`https://pnscode.com/blog/${article.id}`} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://pnscode.com/blog/${article.id}`} />
        <meta property="og:title" content={`${article.title} | Manishankar - PNS Code`} />
        <meta property="og:description" content={article.description} />
        <meta property="og:image" content={`https://pnscode.com${article.image}`} />
        <meta property="og:image:alt" content={article.title} />
        <meta property="og:site_name" content="PNS Code - Manishankar" />
        <meta property="article:author" content="Manishankar" />
        <meta property="article:published_time" content={article.date} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={`https://pnscode.com/blog/${article.id}`} />
        <meta name="twitter:title" content={`${article.title} | Manishankar - PNS Code`} />
        <meta name="twitter:description" content={article.description} />
        <meta name="twitter:image" content={`https://pnscode.com${article.image}`} />
        <meta name="twitter:creator" content="@manishankar" />
      </Helmet>

      {/* Header Spacer */}
      <div style={{ height: isMobile ? 100 : 120 }}></div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: isMobile ? "0 16px" : "0 20px" }}>
        
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(31,31,29,0.5)", textDecoration: "none", fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 30 }}>
          <ArrowLeft size={14} /> Back to Home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span style={{ background: "#1f1f1d", color: "white", padding: "6px 12px", borderRadius: 8, fontSize: 10, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em" }}>
            {article.category}
          </span>
          
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: isMobile ? "clamp(30px, 8vw, 42px)" : "clamp(36px, 8vw, 76px)",
            lineHeight: 0.95,
            color: "#1f1f1d",
            marginTop: 20,
            marginBottom: 20,
            letterSpacing: "0.02em"
          }}>
            {article.title}
          </h1>

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: isMobile ? 12 : 24, marginBottom: 36, fontSize: 12, color: "rgba(31,31,29,0.45)", fontWeight: 600 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Calendar size={13} /> {article.date}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Clock size={13} /> {article.readTime}</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><User size={13} />Manishankar</span>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.8, delay: 0.2 }}
           style={{ width: "100%", aspectRatio: isMobile ? "4/3" : "16/9", overflow: "hidden", borderRadius: 24, marginBottom: isMobile ? 32 : 60, boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
        >
          <img src={article.image} alt={article.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ 
            fontSize: isMobile ? 16 : 18, 
            lineHeight: 1.7, 
            color: "#1f1f1d", 
            fontFamily: "'Inter', sans-serif" 
          }}
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Sharing */}
        <div style={{ marginTop: 60, borderTop: "1px solid rgba(0,0,0,0.06)", paddingTop: 40 }}>
          <p style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 20 }}>Share Article</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {[Facebook, Twitter, Linkedin, Copy].map((Icon, i) => (
              <div key={i} style={{ width: isMobile ? 40 : 48, height: isMobile ? 40 : 48, borderRadius: "50%", background: "white", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.3s", border: "1px solid rgba(31,31,29,0.05)" }}>
                <Icon size={isMobile ? 16 : 18} color="#1f1f1d" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default BlogPost;
