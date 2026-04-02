import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <motion.button
      onClick={() => setLanguage(language === "en" ? "bn" : "en")}
      className="relative flex items-center gap-1 px-3 py-1.5 rounded-full bg-secondary border border-border hover:border-primary/30 transition-all duration-300 text-sm font-medium"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title={language === "en" ? "Switch to Bengali" : "Switch to English"}
    >
      <motion.span
        className={`transition-colors duration-300 ${language === "en" ? "text-primary" : "text-muted-foreground"}`}
      >
        EN
      </motion.span>
      <span className="text-muted-foreground">/</span>
      <motion.span
        className={`transition-colors duration-300 ${language === "bn" ? "text-primary" : "text-muted-foreground"}`}
      >
        বাং
      </motion.span>
    </motion.button>
  );
};

export default LanguageToggle;
