import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center justify-center gap-3 mb-4">
    <div className="w-8 h-px bg-primary" />
    <span className="text-primary text-xs font-bold uppercase tracking-widest">{children}</span>
    <div className="w-8 h-px bg-primary" />
  </div>
);

const posts = [
  {
    tag: "Microservices",
    title: "Building Scalable Systems with Node.js and Docker",
    excerpt:
      "Deep dive into designing distributed systems that handle millions of events with high availability and fault tolerance using containerized architectures.",
    date: "March 15, 2024",
    readTime: "12 min read",
    color: "from-primary/20 to-primary/5",
  },
  {
    tag: "Frontend",
    title: "Modern UI Architecture: Scaling Large React Applications",
    excerpt:
      "Practical strategies from real enterprise projects — optimizing state management, modular components, and performance patterns that scale.",
    date: "February 28, 2024",
    readTime: "8 min read",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    tag: "Security",
    title: "Hardening Enterprise APIs: OAuth, JWT and Beyond",
    excerpt:
      "Step-by-step walkthrough of securing modern APIs, implementing robust authentication, and protecting critical data in high-traffic environments.",
    date: "February 10, 2024",
    readTime: "10 min read",
    color: "from-purple-500/20 to-purple-500/5",
  },
];

const Blogs = () => {
  return (
    <section id="blog" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:80px_80px]" />
      <div style={{ padding: "0 clamp(32px, 5vw, 80px)", position: "relative", zIndex: 10 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <SectionLabel>From the Blog</SectionLabel>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-black mb-4 leading-tight">
            Latest <span className="text-primary">Articles</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Engineering deep dives, architectural patterns, and insights on scalable full-stack development.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/40 transition-all duration-300"
            >
              {/* Color band */}
              <div className={`h-1.5 bg-gradient-to-r ${post.color}`} />

              <div className="p-6 flex flex-col flex-1">
                {/* Tag */}
                <div className="flex items-center gap-1.5 mb-4">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">{post.tag}</span>
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-sm leading-snug mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-5 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta + CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </span>
                  </div>
                  <button className="text-primary hover:text-primary/80 transition-colors">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
