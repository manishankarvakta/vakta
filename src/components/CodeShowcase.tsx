import { motion } from "framer-motion";
import { MotionWrapper, StaggerContainer, StaggerItem } from "./ui/motion-wrapper";
import { Code, Copy, Check } from "lucide-react";
import { useState } from "react";

const nodeExample = {
  title: "Scalable Express API",
  language: "JavaScript",
  filename: "server.js",
  code: `import express from 'express';
import helmet from 'helmet';

const app = express();
app.use(helmet());
app.use(express.json());

// Main API Route
app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        status: 'online',
        uptime: process.uptime()
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});`,
};

const reactExample = {
  title: "Custom React Hook",
  language: "JavaScript",
  filename: "useFetch.js",
  code: `// Custom Fetch Hook with Cache
import { useState, useEffect } from 'react';

export function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();
        
        fetch(url, { signal: controller.signal })
            .then(res => res.json())
            .then(data => {
                setData(data);
                setLoading(false);
            })
            .catch(() => {});

        return () => controller.abort();
    }, [url]);

    return { data, loading };
}`
};

type CodeExample = {
  title: string;
  language: string;
  filename: string;
  code: string;
};

const CodeBlock = ({ example }: { example: CodeExample }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(example.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLanguageColor = (lang: string) => {
    switch (lang) {
      case "PHP":
        return "bg-purple-500/20 text-purple-400";
      case "JavaScript":
        return "bg-yellow-500/20 text-yellow-400";
      case "CSS":
        return "bg-blue-500/20 text-blue-400";
      default:
        return "bg-primary/20 text-primary";
    }
  };

  return (
    <StaggerItem>
      <motion.div
        className="group rounded-xl overflow-hidden border border-border bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 max-w-full min-w-0"
        whileHover={{ y: -5, scale: 1.01 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-secondary/50 border-b border-border">
          <div className="flex items-center gap-3">
            {/* Mac-style dots */}
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <span className="text-sm text-muted-foreground font-mono">
              {example.filename}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${getLanguageColor(example.language)}`}>
              {example.language}
            </span>
            <motion.button
              onClick={handleCopy}
              className="p-1.5 rounded-lg hover:bg-primary/10 transition-colors"
              whileTap={{ scale: 0.9 }}
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground hover:text-primary" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Title */}
        <div className="px-4 py-2 border-b border-border/50">
          <h3 className="font-heading font-semibold text-foreground">{example.title}</h3>
        </div>

        {/* Code */}
        <div className="p-4 overflow-x-auto max-w-full">
          <pre className="text-xs sm:text-sm leading-relaxed font-mono min-w-0">
            <code className="text-muted-foreground block">
              {example.code.split('\n').map((line, i) => (
                <div key={i} className="flex min-w-0">
                  <span className="select-none text-primary/30 w-6 sm:w-8 text-right pr-2 sm:pr-4 flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-foreground/80 whitespace-pre overflow-x-auto">
                    {highlightCode(line, example.language)}
                  </span>
                </div>
              ))}
            </code>
          </pre>
        </div>
      </motion.div>
    </StaggerItem>
  );
};

// Simple syntax highlighting - returns plain text, no HTML injection
const highlightCode = (line: string, language: string): React.ReactNode => {
  // Check for comments first
  const trimmedLine = line.trim();
  if (trimmedLine.startsWith('//') || trimmedLine.startsWith('/*') || trimmedLine.startsWith('*')) {
    return <span className="text-muted-foreground/60 italic">{line}</span>;
  }

  // Just return plain text - no fancy highlighting to avoid broken HTML
  return <span>{line}</span>;
};

const CodeShowcase = () => {
  return (
    <section id="code" className="code-no-underline py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
        style={{
          background: "radial-gradient(circle, hsl(174 72% 56% / 0.03), transparent 60%)",
          filter: "blur(100px)",
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container px-4 md:px-6 relative z-10">
        {/* Section header */}
        <MotionWrapper className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <Code className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">Code Examples</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6">
            My <span className="text-gradient">Code</span> Showcase
          </h2>
          <p className="text-muted-foreground text-lg">
            Real-world code examples from my full-stack engineering projects. Clean, architecture-first, and highly scalable.
          </p>
        </MotionWrapper>

        {/* Code grid - 2 columns on PC, stacked on mobile */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.1}>
          <CodeBlock example={nodeExample} />
          <CodeBlock example={reactExample} />
        </StaggerContainer>

        {/* Bottom decoration */}
        <motion.div 
          className="flex justify-center mt-12 gap-4 text-primary/30 font-mono text-2xl"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span>{"<"}</span>
          <span>{"/"}</span>
          <span>{">"}</span>
        </motion.div>
      </div>
    </section>
  );
};

export default CodeShowcase;
