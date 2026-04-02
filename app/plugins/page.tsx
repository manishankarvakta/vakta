"use client";

import { motion } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import AuthModal from "@/src/components/AuthModal";
import { supabase } from "@/src/integrations/supabase/client";
import CheckoutModal from "@/src/components/CheckoutModal";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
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
  Eye,
  CreditCard,
  Send,
  Users,
  TrendingUp,
  Award,
} from "lucide-react";

import Footer from "@/src/components/Footer";
import FloatingShapes from "@/src/components/FloatingShapes";
import { usePlugins } from "@/src/contexts/PluginContext";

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

export default function PluginsPage() {
  const { plugins } = usePlugins();
  const { setTheme } = useTheme();
  const router = useRouter();
  const [selectedPlugin, setSelectedPlugin] = useState<{
    name: string;
    price: string;
    zip_url?: string;
  } | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [purchasedPlugins, setPurchasedPlugins] = useState<string[]>([]);
  const [clientCount, setClientCount] = useState(0);

  useEffect(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    setTheme(isMobile ? "light" : "dark");
    return () => setTheme("dark");
  }, [setTheme]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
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

  useEffect(() => {
    const fetchCount = async () => {
      const { data, error } = await supabase.rpc("get_profiles_count" as any);
      if (!error && data !== null) setClientCount(data as number);
    };
    fetchCount();
  }, []);

  const BASE_CLIENTS = 50;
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

  const handleBuyClick = (plugin: { name: string; price: string; zip_url?: string }) => {
    if (user) {
      setSelectedPlugin(plugin);
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background relative selection:bg-primary/30">
      <CheckoutModal plugin={selectedPlugin} onClose={() => setSelectedPlugin(null)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onSuccess={() => {}} />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.05),transparent_40%),radial-gradient(circle_at_bottom_left,hsl(var(--primary)/0.05),transparent_40%)] pointer-events-none" />
      <FloatingShapes />

      {/* Hero Section */}
      <section className="relative pt-28 md:pt-44 pb-20 md:pb-32 px-4 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <Badge className="mb-6 bg-primary/10 text-primary border border-primary/20 px-5 py-2 text-xs md:text-sm font-medium rounded-full">
            <Package className="w-3.5 h-3.5 md:w-4 md:h-4 mr-2 inline" /> Original Developed Plugins
          </Badge>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold mb-6 md:mb-8 text-foreground tracking-tight leading-[1.1]">
            Scale Your Infrastructure <br className="hidden md:block" /> with <span className="rgb-text">Enterprise Modules</span>
          </h1>
          <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 md:mb-14">
            Hand-crafted, clean-coded full-stack modules that boost your SEO, performance, and scalability.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-card/40 backdrop-blur-md border border-border/40 rounded-2xl p-4 md:p-5">
                <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-heading font-black text-foreground">
                  {stat.label === "Happy Clients" ? <CountUp end={BASE_CLIENTS + clientCount} suffix="+" /> : 
                   stat.label === "Plugins Built" ? <CountUp end={30} suffix="+" /> : 
                   stat.label === "Satisfaction" ? <CountUp end={99} suffix="%" /> : stat.value}
                </div>
                <div className="text-[10px] md:text-xs text-muted-foreground font-semibold uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plugins Grid */}
      <section className="py-16 md:py-24 px-4" id="plugins">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-7">
            {plugins.map((plugin, i) => (
              <motion.div key={plugin.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative">
                <div className="relative bg-card/50 backdrop-blur-2xl border border-border/50 hover:border-primary/40 rounded-2xl overflow-hidden transition-all duration-500 h-full flex flex-col hover:shadow-2xl">
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
                        <span className="text-2xl">{plugin.icon}</span>
                      </div>
                      <div>
                        <h3 className="text-base font-heading font-extrabold text-foreground tracking-tight">{plugin.name}</h3>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {[...Array(5)].map((_, idx) => (
                              <Star key={idx} className={`w-2.5 h-2.5 ${idx < (plugin.stars || 5) ? "text-yellow-500 fill-yellow-500" : "text-muted"}`} />
                            ))}
                          </div>
                          <span className="text-[10px] text-muted-foreground font-bold">{plugin.sales || "0+"} sales</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mb-4 line-clamp-2">{plugin.description}</p>
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/30">
                      <span className="text-xl font-heading font-black text-foreground">{plugin.price}</span>
                      <Button size="sm" onClick={() => isFreePlugin(plugin.price) ? handleDownload(plugin.zip_url) : handleBuyClick(plugin)} className="rounded-full font-bold">
                        {isFreePlugin(plugin.price) ? "Download" : "Buy Now"}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
