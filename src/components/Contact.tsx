"use client";

import { Mail, MapPin, Phone, Send, Facebook, Github, Instagram, MessageCircle, Linkedin, Twitter, Loader2, CheckCircle, ArrowUpRight, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useBreakpoint } from "@/hooks/useBreakpoint";

const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { isMobile } = useBreakpoint();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const serviceRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", service: "", message: "",
  });

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (serviceRef.current && !serviceRef.current.contains(e.target as Node)) {
        setServiceOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const res = await fetch("/api/send-contact-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send");
      setIsSuccess(true);
      toast({ title: "Message Sent!", description: "I'll get back to you soon." });
      setTimeout(() => {
        setFormData({ name: "", email: "", phone: "", service: "", message: "" });
        setIsSuccess(false);
      }, 3000);
    } catch {
      toast({ title: "Error", description: "Failed to send. Please try again.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const serviceOptions = [
    { value: "basic",       label: t("service.basic") },
    { value: "business",    label: t("service.business") },
    { value: "ecommerce",   label: t("service.ecommerce") },
    { value: "custom",      label: t("service.custom") },
    { value: "maintenance", label: t("service.maintenance") },
    { value: "seo",         label: t("service.seo") },
  ];

  const socials = [
    { icon: Facebook,  href: "https://www.facebook.com/Partho800",                          label: "Facebook",  cls: "social-facebook"  },
    { icon: Twitter,   href: "https://x.com/PARTHO73261465",                                  label: "X",         cls: "social-x"         },
    { icon: Github,    href: "https://github.com/partho018/",                               label: "GitHub",    cls: "social-github"    },
    { icon: Instagram, href: "https://www.instagram.com/partho_018?igsh=eTlscHB6d20xOWUx", label: "Instagram", cls: "social-instagram" },
    { icon: Linkedin,  href: "https://www.linkedin.com/in/partho-samadder-216a3b350",       label: "LinkedIn",  cls: "social-linkedin"  },
  ];

  return (
    <section id="contact" style={{ backgroundColor: "#E8E4DC", padding: isMobile ? "60px 0" : "100px 0", overflowX: "hidden" }}>
      <div style={{ padding: isMobile ? "0 16px" : "0 clamp(50px,5vw,80px)", width: "100%", boxSizing: "border-box" }}>

        {/* ── HEADER ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: isMobile ? 36 : 72 }}
        >
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: isMobile ? "clamp(30px, 10vw, 52px)" : 70,
            fontWeight: 400,
            lineHeight: 0.9,
            color: "#1f1f1d",
            margin: 0,
          }}>
            Let's Work Together
          </h2>
        </motion.div>

        {/* ── MAIN CONTENT: form left, info right ── */}
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 360px", gap: isMobile ? 16 : 32, alignItems: "stretch", width: "100%", minWidth: 0 }}>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ background: "#F2F0EC", borderRadius: 20, padding: isMobile ? "24px 18px" : "48px 44px", border: "1px solid rgba(31,31,29,0.08)", boxShadow: "0 4px 24px rgba(31,31,29,0.06)", minWidth: 0, boxSizing: "border-box", overflow: "hidden" }}
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 0", textAlign: "center" }}
                >
                  <div style={{ width: 80, height: 80, borderRadius: "50%", border: "2px solid #10B981", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                    <CheckCircle style={{ width: 40, height: 40, color: "#10B981" }} />
                  </div>
                  <h4 style={{ fontSize: 28, fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, color: "#1f1f1d", margin: "0 0 10px", letterSpacing: "0.05em" }}>Message Sent!</h4>
                  <p style={{ color: "rgba(31,31,29,0.5)", fontSize: 15 }}>Thank you. I'll be in touch soon.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 0 }}>

                  {/* Name + Email */}
                  <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 24 }}>
                    {[
                      { label: "Full Name",    placeholder: "Enter Your Name",    type: "text",  key: "name"  as const },
                      { label: "Email Address",placeholder: "Enter Your Email",   type: "email", key: "email" as const },
                    ].map(f => (
                      <div key={f.key} style={{ borderBottom: "1px solid rgba(31,31,29,0.15)", paddingBottom: 20, marginBottom: 28 }}>
                        <label style={{ fontSize: 13, fontWeight: 700, color: "#1f1f1d", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>{f.label}</label>
                        <input
                          type={f.type}
                          placeholder={f.placeholder}
                          value={formData[f.key]}
                          onChange={e => setFormData({ ...formData, [f.key]: e.target.value })}
                          required
                          style={{ width: "100%", background: "transparent", border: "none", outline: "none", fontSize: 16, color: "#1f1f1d", fontFamily: "inherit", padding: 0, boxSizing: "border-box" }}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Phone + Service */}
                  <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: 24 }}>
                    <div style={{ borderBottom: "1px solid rgba(31,31,29,0.15)", paddingBottom: 20, marginBottom: 28 }}>
                      <label style={{ fontSize: 13, fontWeight: 700, color: "#1f1f1d", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Phone</label>
                      <input
                        type="tel"
                        placeholder="+880 1XXXXXXXXX"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        style={{ width: "100%", background: "transparent", border: "none", outline: "none", fontSize: 16, color: "#1f1f1d", fontFamily: "inherit", padding: 0, boxSizing: "border-box" }}
                      />
                    </div>
                    <div ref={serviceRef} style={{ borderBottom: "1px solid rgba(31,31,29,0.15)", paddingBottom: 20, marginBottom: 28, position: "relative" }}>
                      <label style={{ fontSize: 13, fontWeight: 700, color: "#1f1f1d", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Service</label>
                      <button
                        type="button"
                        onClick={() => setServiceOpen(o => !o)}
                        style={{ width: "100%", background: "transparent", border: "none", outline: "none", fontSize: 16, color: formData.service ? "#1f1f1d" : "rgba(31,31,29,0.35)", fontFamily: "inherit", padding: 0, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", textAlign: "left" }}
                      >
                        <span>{formData.service ? serviceOptions.find(o => o.value === formData.service)?.label : "Select a service"}</span>
                        <ChevronDown size={16} style={{ color: "rgba(31,31,29,0.4)", transition: "transform 0.2s", transform: serviceOpen ? "rotate(180deg)" : "rotate(0deg)", flexShrink: 0 }} />
                      </button>
                      <AnimatePresence>
                        {serviceOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.18 }}
                            style={{ position: "absolute", top: "calc(100% + 8px)", left: 0, right: 0, background: "#F2F0EC", borderRadius: 14, boxShadow: "0 8px 32px rgba(31,31,29,0.12)", zIndex: 50, overflow: "hidden", border: "1px solid rgba(31,31,29,0.08)" }}
                          >
                            {serviceOptions.map((o, i) => (
                              <button
                                key={o.value}
                                type="button"
                                onClick={() => { setFormData({ ...formData, service: o.value }); setServiceOpen(false); }}
                                style={{ width: "100%", background: formData.service === o.value ? "rgba(31,31,29,0.07)" : "transparent", border: "none", borderBottom: i < serviceOptions.length - 1 ? "1px solid rgba(31,31,29,0.07)" : "none", padding: "13px 18px", textAlign: "left", fontSize: 14, color: formData.service === o.value ? "#1f1f1d" : "rgba(31,31,29,0.65)", fontFamily: "inherit", cursor: "pointer", fontWeight: formData.service === o.value ? 600 : 400, transition: "background 0.15s" }}
                                onMouseEnter={e => { e.currentTarget.style.background = "rgba(31,31,29,0.06)"; }}
                                onMouseLeave={e => { e.currentTarget.style.background = formData.service === o.value ? "rgba(31,31,29,0.07)" : "transparent"; }}
                              >
                                {o.label}
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Message */}
                  <div style={{ borderBottom: "1px solid rgba(31,31,29,0.15)", paddingBottom: 20, marginBottom: 40 }}>
                    <label style={{ fontSize: 13, fontWeight: 700, color: "#1f1f1d", letterSpacing: "0.18em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Your Message</label>
                    <textarea
                      rows={4}
                      placeholder="Tell me about your project..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                      required
                      style={{ width: "100%", background: "transparent", border: "none", outline: "none", fontSize: 16, color: "#1f1f1d", fontFamily: "inherit", padding: 0, resize: "none", boxSizing: "border-box" }}
                    />
                  </div>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={isLoading || isSuccess}
                    style={{
                      alignSelf: "flex-start",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      padding: "18px 44px",
                      borderRadius: 50,
                      backgroundColor: isSuccess ? "#10B981" : "#1f1f1d",
                      color: "#ffffff",
                      fontSize: 14,
                      fontWeight: 800,
                      border: "none",
                      cursor: isLoading || isSuccess ? "default" : "pointer",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      fontFamily: "inherit",
                      overflow: "hidden",
                      position: "relative",
                      minWidth: 180,
                      transition: "background-color 0.3s",
                    }}
                    whileHover={!isLoading && !isSuccess ? { y: -2, boxShadow: "0 12px 30px rgba(31,31,29,0.25)" } : {}}
                    whileTap={!isLoading && !isSuccess ? { scale: 0.97 } : {}}
                  >
                    <AnimatePresence mode="wait">
                      {isSuccess ? (
                        <motion.span
                          key="sent"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          style={{ display: "flex", alignItems: "center", gap: 8 }}
                        >
                          <CheckCircle style={{ width: 15, height: 15 }} /> Sent
                        </motion.span>
                      ) : isLoading ? (
                        <motion.span
                          key="sending"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          style={{ display: "flex", alignItems: "center", gap: 8 }}
                        >
                          <Loader2 style={{ width: 15, height: 15 }} className="animate-spin" /> Sending
                        </motion.span>
                      ) : (
                        <motion.span
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0, x: 60 }}
                          transition={{ duration: 0.3, ease: "easeIn" }}
                          style={{ display: "flex", alignItems: "center", gap: 8 }}
                        >
                          <motion.span
                            animate={{ x: [0, 0] }}
                            whileTap={{ x: 60, opacity: 0, transition: { duration: 0.3, ease: "easeIn" } }}
                            style={{ display: "flex", alignItems: "center" }}
                          >
                            <Send style={{ width: 15, height: 15 }} />
                          </motion.span>
                          Send Message
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* INFO SIDEBAR */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: "flex", flexDirection: "column", gap: 0, background: "#F2F0EC", borderRadius: 20, padding: isMobile ? "24px 18px" : "48px 44px", border: "1px solid rgba(31,31,29,0.08)", boxShadow: "0 4px 24px rgba(31,31,29,0.06)", minWidth: 0, boxSizing: "border-box", overflow: "hidden" }}
          >
            {/* Info items */}
            {[
              { icon: Mail,          label: "Email",    value: "Parthosamadder00@gmail.com",    href: "mailto:Parthosamadder00@gmail.com" },
              { icon: Phone,         label: "Phone",    value: "+880 1735484800",               href: "tel:+8801735484800" },
              { icon: MapPin,        label: "Location", value: "Uttara, Dhaka, Bangladesh",      href: "#" },
              { icon: MessageCircle, label: "WhatsApp", value: "Chat on WhatsApp",              href: "https://wa.me/message/ELXVDFBCMD3EG1" },
            ].map(({ icon: Icon, label, value, href }, i) => (
              <a
                key={label}
                href={href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "24px 0",
                  borderBottom: i < 3 ? "1px solid rgba(31,31,29,0.1)" : "none",
                  textDecoration: "none",
                  transition: "padding-left 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.paddingLeft = "8px"; }}
                onMouseLeave={e => { e.currentTarget.style.paddingLeft = "0"; }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, backgroundColor: "rgba(31,31,29,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon style={{ width: 18, height: 18, color: "#1f1f1d" }} />
                </div>
                <div>
                  <div style={{ fontSize: 10, color: "rgba(31,31,29,0.4)", fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 14, color: "#1f1f1d", fontWeight: 500 }}>{value}</div>
                </div>
                <ArrowUpRight style={{ width: 14, height: 14, color: "rgba(31,31,29,0.2)", marginLeft: "auto" }} />
              </a>
            ))}

            {/* Social links */}
            <div style={{ marginTop: 25 }}>
              <div style={{ fontSize: 10, color: "rgba(31,31,29,0.35)", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 16 }}>Follow</div>
              <div style={{ display: "flex", gap: 10 }}>
                {socials.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    className={`social-btn ${s.cls}`}>
                    <span className="social-tip">{s.label}</span>
                    <s.icon size={17} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
