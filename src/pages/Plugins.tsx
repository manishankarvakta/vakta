import { motion } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";
import AuthModal from "@/components/AuthModal";
import { supabase } from "@/integrations/supabase/client";
import CheckoutModal from "@/components/CheckoutModal";
import { Helmet } from "react-helmet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ShieldCheck,
  Zap,
  HeadphonesIcon,
  Download,
  Star,
  CheckCircle,
  ArrowRight,
  Package,
  Code2,
  Lock,
  RefreshCw,
  ExternalLink,
  Users,
  TrendingUp,
  Award,
  Clock,
  CreditCard,
  Send,
  Eye,
} from "lucide-react";

import Footer from "@/components/Footer";
import FloatingShapes from "@/components/FloatingShapes";
import { AnimatePresence } from "framer-motion";
import { usePlugins } from "@/contexts/PluginContext";


const ChevronDownIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const stats = [
  { value: "50+", label: "Happy Clients", icon: Users },
  { value: "30+", label: "Plugins Built", icon: Package },
  { value: "99%", label: "Satisfaction", icon: TrendingUp },
  { value: "24/7", label: "Support", icon: HeadphonesIcon },
];

const howItWorks = [
  {
    step: "01",
    icon: Eye,
    title: "Browse & Choose",
    desc: "আমাদের প্লাগিন কালেকশন থেকে আপনার পছন্দের প্লাগিনটি বেছে নিন।",
  },
  {
    step: "02",
    icon: CreditCard,
    title: "Make Payment",
    desc: "bKash বা Nagad দিয়ে সহজেই পেমেন্ট করুন। Transaction ID সেভ করুন।",
  },
  {
    step: "03",
    icon: Send,
    title: "Submit Order",
    desc: "আপনার তথ্য ও Transaction ID দিয়ে অর্ডার সাবমিট করুন।",
  },
  {
    step: "04",
    icon: Download,
    title: "Get Plugin",
    desc: "Payment verify হলে আপনার Dashboard-এ download option পেয়ে যাবেন।",
  },
];

const guarantees = [
  {
    icon: ShieldCheck,
    title: "30-Day Money Back",
    desc: "Not happy? Get a full refund within 30 days — no questions asked.",
  },
  {
    icon: RefreshCw,
    title: "Lifetime Updates",
    desc: "All modules get free lifetime updates to stay compatible with the latest frameworks.",
  },
  {
    icon: HeadphonesIcon,
    title: "Support & Installation",
    desc: "Dedicated support and free integration assistance via email & WhatsApp.",
  },
  {
    icon: Lock,
    title: "100% Secure Code",
    desc: "All modules are security audited, follow enterprise coding standards & Original License.",
  },
];

const faqs = [
  {
    question: "Are these modules original?",
    answer:
      "Yes, every module is 100% hand-coded by me (Manishankar). I don't resell or provide 'nulled' software. You get the original source code and lifetime license.",
  },
  {
    question: "Do I get updates?",
    answer:
      "Absolutely! You will receive all future updates for free. When a new version of the underlying framework is released, I test and update my modules to ensure 100% compatibility.",
  },
  {
    question: "Do you offer installation help?",
    answer:
      "Yes, if you face any issues during installation, I can help you for free. Just send me a message through the contact form or WhatsApp.",
  },
  {
    question: "Can I use them on multiple sites?",
    answer:
      "The standard license is for a single site. If you need a developer license for multiple clients, please contact me for a custom quote.",
  },
  {
    question: "Payment method কি কি সাপোর্ট করে?",
    answer:
      "বর্তমানে bKash ও Nagad Send Money সাপোর্ট করা হয়। পেমেন্ট করার পর Transaction ID দিয়ে অর্ডার সাবমিট করুন।",
  },
  {
    question: "কতক্ষণের মধ্যে plugin পাবো?",
    answer:
      "Payment verify করার পর আপনার Dashboard-এ plugin download option পেয়ে যাবেন। সাধারণত ২-৬ ঘন্টার মধ্যে verify করা হয়।",
  },
];

const CountUp = ({ end, duration = 2000, suffix = "" }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const PluginsPage = () => {
  const { plugins } = usePlugins();
  const { setTheme } = useTheme();
  const navigate = useNavigate();
  const [selectedPlugin, setSelectedPlugin] = useState<{
    name: string;
    price: string;
    zip_url?: string;
  } | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [purchasedPlugins, setPurchasedPlugins] = useState<string[]>([]);
  const [clientCount, setClientCount] = useState(0);

  // Set default theme based on device: mobile = light, desktop = dark
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    setTheme(isMobile ? "light" : "dark");

    return () => {
      // Restore dark theme when leaving the page
      setTheme("dark");
    };
  }, [setTheme]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) {
      setPurchasedPlugins([]);
      return;
    }
    const fetchOrders = async () => {
      const { data } = await supabase
        .from("orders")
        .select("plugin_name")
        .eq("user_id", user.id)
        .eq("status", "completed");
      if (data) setPurchasedPlugins(data.map((o) => o.plugin_name));
    };
    fetchOrders();
  }, [user]);

  // Fetch total registered users count
  useEffect(() => {
    const fetchCount = async () => {
      const { data, error } = await supabase.rpc("get_profiles_count" as any);
      if (!error && data !== null) setClientCount(data as number);
    };
    fetchCount();
  }, []);

  // Scroll to top button
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const BASE_CLIENTS = 50;

  const displayPlugins = plugins;
  const isFreePlugin = (price: string) => price === "Free" || price === "৳0";

  const handleDownload = (zip_url?: string) => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    if (zip_url) {
      const a = document.createElement("a");
      a.href = zip_url;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const handleBuyClick = (plugin: {
    name: string;
    price: string;
    zip_url?: string;
  }) => {
    if (user) {
      setSelectedPlugin(plugin);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <>
      <CheckoutModal
        plugin={selectedPlugin}
        onClose={() => setSelectedPlugin(null)}
      />
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {}}
      />

      <Helmet>
        <title>Enterprise Software Modules | Manishankar - Senior Full Stack</title>
        <meta name="description" content="Directly integrate enterprise-grade full-stack modules. Scalable components for SEO, Speed, Authentication, and Infrastructure with lifetime updates." />
        <meta name="keywords" content="Manishankar software, full stack modules, scalable components, enterprise software Bangladesh, node.js modules, react components, system architecture, Manishankar" />
        <meta name="author" content="Manishankar" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <link rel="canonical" href="https://pnscode.com/modules" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pnscode.com/modules" />
        <meta property="og:title" content="Enterprise Software Modules | Manishankar - Senior Full Stack" />
        <meta property="og:description" content="Enterprise-grade full-stack modules for high-performance applications. Scale your infra with tested components." />
        <meta property="og:image" content="https://pnscode.com/og-image.webp" />
        <meta property="og:site_name" content="Manishankar - Full Stack" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://pnscode.com/modules" />
        <meta name="twitter:title" content="Enterprise Software Modules | Manishankar - Senior Full Stack" />
        <meta name="twitter:description" content="Directly integrate enterprise-grade full-stack modules by Manishankar." />
        <meta name="twitter:image" content="https://pnscode.com/og-image.webp" />
        <meta name="twitter:creator" content="@manishankar" />
      </Helmet>

      <div className="min-h-screen bg-background relative selection:bg-primary/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.05),transparent_40%),radial-gradient(circle_at_bottom_left,hsl(var(--primary)/0.05),transparent_40%)] pointer-events-none" />
        <FloatingShapes />


        {/* ═══════════════════════ HERO ═══════════════════════ */}
        <section className="relative pt-28 md:pt-44 pb-20 md:pb-32 px-4 overflow-hidden">
          {/* Glow background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[500px] bg-primary/5 rounded-full blur-[150px] -z-10" />
          <div className="absolute top-20 right-0 w-72 h-72 bg-primary/10 rounded-full blur-[120px] -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[150px] -z-10" />

          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 px-5 py-2 text-xs md:text-sm font-medium rounded-full backdrop-blur-sm">
                <Package className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 inline" />
                Original Developed Plugins
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 md:mb-8 text-foreground tracking-tight leading-[1.1]"
            >
              Scale Your Infrastructure
              <br className="hidden md:block" />
              with{" "}
              <span className="rgb-text">Enterprise Modules</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 md:mb-14 leading-relaxed"
            >
              Hand-crafted, clean-coded full-stack modules that boost your SEO,
              performance, and scalability — without the typical bloat.
            </motion.p>

            {/* Trust pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3 md:gap-5 justify-center items-center mb-14"
            >
              {[
                { icon: ShieldCheck, text: "Original License" },
                { icon: RefreshCw, text: "Lifetime Updates" },
                { icon: HeadphonesIcon, text: "Free Support" },
                { icon: Award, text: "Premium Quality" },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-card/50 backdrop-blur-md border border-border/50 text-xs md:text-sm font-bold uppercase tracking-wider text-foreground/80 shadow-sm"
                >
                  <item.icon className="w-4 h-4 text-primary" />
                  {item.text}
                </motion.div>
              ))}
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
            >
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="bg-card/40 backdrop-blur-md border border-border/40 rounded-2xl p-4 md:p-5 text-center"
                >
                  <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                  <div className="text-2xl md:text-3xl font-heading font-black text-foreground">
                    {stat.label === "Happy Clients" ? (
                      <CountUp end={BASE_CLIENTS + clientCount} suffix="+" />
                    ) : stat.label === "Plugins Built" ? (
                      <CountUp end={30} suffix="+" />
                    ) : stat.label === "Satisfaction" ? (
                      <CountUp end={99} suffix="%" />
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-[10px] md:text-xs text-muted-foreground font-semibold uppercase tracking-wider mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════ PLUGINS GRID ═══════════════════════ */}
        <section className="py-16 md:py-24 px-4 relative" id="plugins">
          <div className="max-w-7xl mx-auto">
            {/* Section header */}
            <div className="text-center mb-12 md:mb-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
                  Our Collection
                </Badge>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold tracking-tight mb-4"
              >
                Explore{" "}
                <span className="text-primary">Enterprise Modules</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto"
              >
                Each plugin is hand-crafted, thoroughly tested, and optimized
                for maximum performance.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
              {displayPlugins.map((plugin, i) => (
                <motion.div
                  key={plugin.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition duration-700" />

                  <div className="relative bg-card/50 backdrop-blur-2xl border border-border/50 hover:border-primary/40 rounded-2xl overflow-hidden transition-all duration-500 h-full flex flex-col hover:shadow-2xl hover:shadow-primary/10">
                    {/* Top banner */}
                    <div className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-transparent p-5 pb-4">
                      <div className="absolute top-3 right-3">
                        <span
                          className={`text-[9px] font-bold px-2.5 py-1 rounded-full border border-border/30 backdrop-blur-md uppercase tracking-wider ${plugin.badgeColor}`}
                        >
                          {plugin.badge}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/25 to-primary/5 flex items-center justify-center border border-primary/20 flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg shadow-primary/10">
                          <span className="text-2xl">{plugin.icon}</span>
                        </div>

                        <div>
                          <h3 className="text-base font-heading font-extrabold text-foreground tracking-tight mb-1">
                            {plugin.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-0.5">
                              {[...Array(5)].map((_, idx) => (
                                <Star
                                  key={idx}
                                  className={`w-2.5 h-2.5 ${
                                    idx < (plugin.stars || 5)
                                      ? "text-yellow-500 fill-yellow-500"
                                      : "text-muted"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-[10px] text-muted-foreground font-bold opacity-70">
                              {plugin.sales || "0+"} sales
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="px-5 pt-4 pb-3 flex-grow">
                      <p className="text-xs text-muted-foreground leading-relaxed font-medium line-clamp-2 mb-3">
                        {plugin.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {[plugin.tagline].map((tag: string, idx: number) => (
                          <span
                            key={idx}
                            className="text-[8px] font-black uppercase px-2 py-0.5 bg-primary/10 text-primary border border-primary/15 rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="space-y-2 mb-4">
                        {plugin.features?.slice(0, 5).map((f: string) => (
                          <div key={f} className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <CheckCircle className="w-2.5 h-2.5 text-primary" />
                            </div>
                            <span className="text-[11px] text-foreground/80 font-semibold">
                              {f}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {plugin.techSpecs?.slice(0, 3).map((spec: string) => (
                          <span
                            key={spec}
                            className="text-[8px] font-bold uppercase bg-secondary/40 text-muted-foreground border border-border/50 px-2 py-0.5 rounded-md"
                          >
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer / Price */}
                    <div className="px-5 pb-5 mt-auto">
                      <div className="flex items-center justify-between pt-4 border-t border-border/30">
                        {isFreePlugin(plugin.price) ? (
                          <>
                            <span className="text-xl font-heading font-black text-primary">
                              Free
                            </span>
                            <Button
                              size="sm"
                              onClick={() => handleDownload(plugin.zip_url)}
                              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-5 py-2.5 text-xs gap-1.5 shadow-lg shadow-primary/25 active:scale-95 transition-all duration-300 hover:-translate-y-0.5"
                            >
                              <Download className="w-3.5 h-3.5" />
                              Download
                            </Button>
                          </>
                        ) : purchasedPlugins.includes(plugin.name) ? (
                          <>
                            <span className="text-sm font-bold text-primary flex items-center gap-1.5">
                              <CheckCircle className="w-4 h-4" /> Purchased
                            </span>
                            <Button
                              size="sm"
                              onClick={() => handleDownload(plugin.zip_url)}
                              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-5 py-2.5 text-xs gap-1.5 shadow-lg shadow-primary/25 active:scale-95 transition-all duration-300 hover:-translate-y-0.5"
                            >
                              <Download className="w-3.5 h-3.5" />
                              Download Now
                            </Button>
                          </>
                        ) : (
                          <>
                            <div>
                              <div className="flex items-baseline gap-1.5">
                                <span className="text-xl font-heading font-black text-foreground">
                                  {plugin.price}
                                </span>
                                <span className="text-[10px] text-muted-foreground line-through opacity-40 font-bold">
                                  {plugin.originalPrice}
                                </span>
                              </div>
                            </div>
                            <Button
                              size="sm"
                              onClick={() =>
                                handleBuyClick({
                                  name: plugin.name,
                                  price: plugin.price,
                                  zip_url: plugin.zip_url,
                                })
                              }
                              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-5 py-2.5 text-xs gap-1.5 shadow-lg shadow-primary/25 active:scale-95 transition-all duration-300 hover:-translate-y-0.5"
                            >
                              Buy Now
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ HOW IT WORKS ═══════════════════════ */}
        <section className="py-20 md:py-28 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.04),transparent_60%)]" />
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="text-center mb-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
                  Simple Process
                </Badge>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4"
              >
                How It <span className="text-primary">Works</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto"
              >
                মাত্র ৪টি সহজ ধাপে আপনার পছন্দের প্লাগিন পেয়ে যান।
              </motion.p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {howItWorks.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12 }}
                  className="group relative"
                >
                  <div className="relative bg-card/40 backdrop-blur-xl border border-border/40 rounded-2xl p-6 text-center hover:border-primary/40 hover:bg-card/60 transition-all duration-500 h-full">
                    {/* Step number */}
                    <div className="absolute -top-3 -right-2 text-5xl font-heading font-black text-primary/10 group-hover:text-primary/20 transition-colors select-none">
                      {item.step}
                    </div>

                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mx-auto mb-4 border border-primary/20 group-hover:scale-110 transition-transform duration-500">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>

                    <h3 className="text-lg font-heading font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                      {item.desc}
                    </p>
                  </div>

                  {/* Connector line (hidden on last) */}
                  {idx < howItWorks.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 border-t-2 border-dashed border-primary/20" />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ WHY CHOOSE SECTION ═══════════════════════ */}
        <section className="py-20 md:py-28 px-4 bg-secondary/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.05),transparent_60%)]" />
          <div className="max-w-6xl mx-auto relative z-10">
            <div className="text-center mb-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
                  Why Us
                </Badge>
              </motion.div>
               <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4"
              >
                Why Choose <span className="text-primary">Our Modules?</span>
              </motion.h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Code2,
                  title: "Clean & Optimized Code",
                  desc: "Every plugin follows WordPress coding standards with zero bloat. Optimized for speed and compatibility.",
                  gradient: "from-blue-500/20 to-cyan-500/20",
                },
                {
                  icon: Zap,
                  title: "Lightning Fast",
                  desc: "Performance-first approach. Our plugins add minimal overhead and are optimized for Core Web Vitals.",
                  gradient: "from-yellow-500/20 to-orange-500/20",
                },
                {
                  icon: ShieldCheck,
                  title: "100% Original Licensed",
                  desc: "No nulled or pirated software. Every plugin comes with a genuine license and source code.",
                  gradient: "from-green-500/20 to-emerald-500/20",
                },
                {
                  icon: RefreshCw,
                  title: "Free Lifetime Updates",
                  desc: "Buy once, get updates forever. Stay compatible with the latest WordPress and PHP versions.",
                  gradient: "from-purple-500/20 to-violet-500/20",
                },
                {
                  icon: HeadphonesIcon,
                  title: "Dedicated Support",
                  desc: "Get help via WhatsApp, email, or contact form. Free installation assistance included.",
                  gradient: "from-pink-500/20 to-rose-500/20",
                },
                {
                  icon: Lock,
                  title: "Security First",
                  desc: "All plugins are security audited with proper data sanitization, validation and nonce verification.",
                  gradient: "from-red-500/20 to-orange-500/20",
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="group"
                >
                  <div className="relative bg-card/40 backdrop-blur-xl border border-border/40 rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 h-full">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500`}
                    >
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ FAQ ═══════════════════════ */}
        <section className="py-20 md:py-28 px-4 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.03),transparent)]" />
          <div className="max-w-4xl mx-auto relative z-10">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-primary/10 text-primary border border-primary/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest">
                Help Center
              </Badge>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 tracking-tight">
                Frequently Asked{" "}
                <span className="text-primary">Questions</span>
              </h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto">
                Everything you need to know about our plugins and licensing.
              </p>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.06 }}
                  className="bg-card/40 backdrop-blur-md border border-border/40 rounded-2xl overflow-hidden cursor-pointer hover:border-primary/30 transition-all duration-300"
                  onClick={() =>
                    setExpandedFaq(expandedFaq === idx ? null : idx)
                  }
                >
                  <div className="p-5 md:p-6 flex items-center justify-between gap-4">
                    <h4 className="font-heading font-bold text-sm md:text-base text-foreground/90 pr-4 tracking-tight leading-snug">
                      {faq.question}
                    </h4>
                    <div
                      className={`w-9 h-9 rounded-full border border-primary/20 flex items-center justify-center flex-shrink-0 transition-all duration-500 bg-primary/5 ${
                        expandedFaq === idx
                          ? "rotate-180 bg-primary border-primary"
                          : ""
                      }`}
                    >
                      <ChevronDownIcon
                        className={`w-4 h-4 transition-colors duration-500 ${
                          expandedFaq === idx ? "text-primary-foreground" : "text-primary"
                        }`}
                      />
                    </div>
                  </div>
                  <AnimatePresence>
                    {expandedFaq === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="px-5 md:px-6 pb-5 md:pb-6"
                      >
                        <div className="border-t border-border/30 pt-4">
                          <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-medium">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ GUARANTEES ═══════════════════════ */}
        <section className="py-20 md:py-28 px-4 relative overflow-hidden bg-secondary/10">
          <div className="max-w-6xl mx-auto relative z-10">
            <div className="text-center mb-14">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-4 tracking-tight"
              >
                Quality <span className="text-primary">Guaranteed</span>
              </motion.h2>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
                No fine print. Just high-quality software with premium support.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {guarantees.map((g, i) => (
                <motion.div
                  key={g.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <div className="h-full p-6 md:p-8 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/40 hover:border-primary/30 hover:bg-card/60 transition-all duration-500 flex flex-col items-start text-left">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4 border border-primary/20 group-hover:scale-110 transition-transform duration-500">
                      <g.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-heading font-bold text-foreground mb-2 tracking-tight">
                      {g.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {g.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════ CUSTOM CTA ═══════════════════════ */}
        <section className="py-20 md:py-28 px-4 relative">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden border border-primary/15 bg-gradient-to-br from-[hsl(222,47%,11%)] via-[hsl(222,47%,9%)] to-[hsl(222,47%,7%)] p-10 md:p-16 lg:p-20 text-center shadow-2xl"
            >
              {/* Decorative glows */}
              <div className="absolute top-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-[120px] -translate-x-1/3 -translate-y-1/3 pointer-events-none" />
              <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/8 rounded-full blur-[120px] translate-x-1/4 translate-y-1/4 pointer-events-none" />
              
              {/* Subtle ring decorations */}
              <div className="absolute bottom-10 left-10 w-32 h-32 rounded-full border border-primary/10 pointer-events-none" />
              <div className="absolute bottom-6 left-6 w-20 h-20 rounded-full border border-primary/5 pointer-events-none" />
              <div className="absolute top-10 right-10 w-24 h-24 rounded-full border border-primary/8 pointer-events-none" />

              <div className="relative z-10">
                {/* Icon with glow */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="relative w-16 h-16 md:w-20 md:h-20 mx-auto mb-8"
                >
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl" />
                  <div className="relative w-full h-full rounded-full bg-gradient-to-br from-primary/25 to-primary/10 border border-primary/30 flex items-center justify-center backdrop-blur-sm">
                    <Code2 className="w-8 h-8 md:w-10 md:h-10 text-primary" />
                  </div>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-5 tracking-tight leading-tight"
                >
                  Have a <span className="text-primary">Custom Vision?</span>
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="text-base md:text-lg text-[hsl(215,20%,60%)] mb-10 max-w-2xl mx-auto leading-relaxed"
                >
                  If you need a plugin that doesn't exist yet, I can build it
                  from scratch. Clean, scalable, and optimized for your specific
                  business needs.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <Button
                    size="lg"
                    onClick={() => {
                      navigate("/");
                      setTimeout(() => {
                        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                      }, 300);
                    }}
                    className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-6 text-base md:text-lg gap-2 shadow-lg shadow-primary/30 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/40 active:scale-95 duration-300"
                  >
                    Hire Me for Custom Project
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        <Footer />


        {/* Scroll to top button */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-6 right-6 z-50 bg-primary text-primary-foreground rounded-full p-3 shadow-lg hover:scale-110 transition-transform"
              aria-label="Scroll to top"
            >
              <ArrowRight className="w-5 h-5 -rotate-90" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default PluginsPage;
