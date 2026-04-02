import { motion } from "framer-motion";

const codeSnippets = [
  {
    code: `function createTheme() {
  register('theme', {
    name: 'Custom',
    version: '1.0.0'
  });
}`,
    position: { top: "15%", left: "5%" },
    delay: 0,
  },
  {
    code: `<?php
add_action('init', function() {
  // Custom post type
  register_post_type('portfolio');
});`,
    position: { top: "25%", right: "3%" },
    delay: 0.5,
  },
  {
    code: `.hero-section {
  display: grid;
  place-items: center;
  min-height: 100vh;
}`,
    position: { bottom: "30%", left: "2%" },
    delay: 1,
  },
  {
    code: `const api = await fetch('/wp-json/v2/posts')
  .then(res => res.json());
console.log(api);`,
    position: { bottom: "20%", right: "5%" },
    delay: 1.5,
  },
];

const FloatingCode = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Code snippets - hidden on small screens */}
      {codeSnippets.map((snippet, index) => (
        <motion.div
          key={index}
          className="absolute hidden lg:block gpu-accelerated"
          style={{
            ...snippet.position,
            fontFamily: "'Fira Code', 'Monaco', 'Consolas', monospace",
            transform: "translateZ(0)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: [0.15, 0.25, 0.15],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: snippet.delay,
          }}
        >
          <div className="relative">
            <div 
              className="absolute inset-0 blur-xl"
              style={{
                background: "hsl(174 72% 56% / 0.1)",
              }}
            />
            <pre className="relative text-[10px] leading-relaxed p-3 rounded-lg border border-primary/10 bg-card/30 backdrop-blur-sm">
              <code className="text-primary/60">
                {snippet.code}
              </code>
            </pre>
          </div>
        </motion.div>
      ))}

      {/* Floating symbols - visible on all screens, GPU accelerated */}
      {["</>", "{}", "()", "//", "=>", "&&"].map((symbol, i) => (
        <motion.span
          key={symbol}
          className="absolute text-primary/20 font-mono text-base md:text-lg gpu-accelerated"
          style={{
            top: `${15 + i * 13}%`,
            left: i % 2 === 0 ? `${85 + (i % 3) * 3}%` : `${8 + (i % 3) * 2}%`,
            transform: "translateZ(0)",
          }}
          animate={{
            y: [0, -15, 0],
            opacity: [0.2, 0.4, 0.2],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        >
          {symbol}
        </motion.span>
      ))}

      {/* Binary rain effect - GPU accelerated */}
      <div className="absolute top-0 left-[10%] hidden md:flex flex-col gap-1 opacity-10 gpu-accelerated">
        {["01101", "10010", "11001", "00110", "10101"].map((binary, i) => (
          <motion.span
            key={i}
            className="text-primary font-mono text-xs"
            style={{ transform: "translateZ(0)" }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          >
            {binary}
          </motion.span>
        ))}
      </div>

      <div className="absolute top-0 right-[15%] hidden md:flex flex-col gap-1 opacity-10 gpu-accelerated">
        {["11010", "01101", "10011", "01010", "11100"].map((binary, i) => (
          <motion.span
            key={i}
            className="text-primary font-mono text-xs"
            style={{ transform: "translateZ(0)" }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            {binary}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default FloatingCode;
