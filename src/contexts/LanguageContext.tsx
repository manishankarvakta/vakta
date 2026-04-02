import { createContext, useContext, useState, ReactNode, useEffect } from "react";

type Language = "en" | "bn";

interface Translations {
  [key: string]: {
    en: string;
    bn: string;
  };
}

export const translations: Translations = {
  // Navbar
  "nav.home": { en: "Home", bn: "হোম" },
  "nav.about": { en: "About", bn: "সম্পর্কে" },
  "nav.skills": { en: "Skills", bn: "দক্ষতা" },
  "nav.portfolio": { en: "Portfolio", bn: "পোর্টফোলিও" },
  "nav.testimonials": { en: "Testimonials", bn: "মতামত" },
  "nav.contact": { en: "Contact", bn: "যোগাযোগ" },
  "nav.hireMe": { en: "Hire Me", bn: "হায়ার করুন" },
  
  // Hero
  "hero.available": { en: "Available for Freelance Projects", bn: "ফ্রিল্যান্স প্রজেক্টের জন্য উপলব্ধ" },
  "hero.greeting": { en: "Hi, I'm", bn: "হাই, আমি" },
  "hero.role": { en: "Full Stack Developer", bn: "ফুল স্ট্যাক ডেভেলপার" },
  "hero.role2": { en: "React & Node.js Expert", bn: "রিঅ্যাক্ট ও নোড.জেএস এক্সপার্ট" },
  "hero.role3": { en: "MERN Stack Developer", bn: "মার্ন স্ট্যাক ডেভেলপার" },
  "hero.role4": { en: "Software Engineer", bn: "সফটওয়্যার ইঞ্জিনিয়ার" },
  "hero.description": { en: "I create robust, scalable full-stack web applications that help businesses thrive. Specializing in MERN stack, cloud architectures, and modern web technologies.", bn: "আমি শক্তিশালী, স্কেলেবল ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন তৈরি করি যা ব্যবসা বৃদ্ধিতে সাহায্য করে। মার্ন স্ট্যাক, ক্লাউড আর্কিটেকচার এবং আধুনিক ওয়েব প্রযুক্তিতে বিশেষজ্ঞ।" },
  "hero.viewWork": { en: "View My Work", bn: "আমার কাজ দেখুন" },
  "hero.contactMe": { en: "Contact Me", bn: "যোগাযোগ করুন" },
  "hero.projects": { en: "Projects Completed", bn: "সম্পন্ন প্রজেক্ট" },
  "hero.experience": { en: "Years Experience", bn: "বছরের অভিজ্ঞতা" },
  "hero.clients": { en: "Happy Clients", bn: "সন্তুষ্ট ক্লায়েন্ট" },
  "hero.scrollDown": { en: "Scroll Down", bn: "নিচে স্ক্রল করুন" },
  
  // About
  "about.subtitle": { en: "Know Who I Am", bn: "আমি কে জানুন" },
  "about.title": { en: "About Me", bn: "আমার সম্পর্কে" },
  "about.description": { en: "I'm a passionate Full Stack Developer with 10+ years of experience creating robust, scalable applications. I specialize in MERN stack, API design, and modern backends that help businesses grow online.", bn: "আমি ১০+ বছরের অভিজ্ঞতা সহ একজন আবেগী ফুল স্ট্যাক ডেভেলপার। আমি রিঅ্যাক্ট, নোড.জেএস এবং আধুনিক ব্যাকএন্ড সলিউশনে বিশেষজ্ঞ যা ব্যবসাকে অনলাইনে বৃদ্ধি করতে সাহায্য করে।" },
  "about.downloadCV": { en: "Download CV", bn: "সিভি ডাউনলোড" },
  "about.availableFreelance": { en: "Available for Freelance", bn: "ফ্রিল্যান্সের জন্য উপলব্ধ" },
  "about.highlight1": { en: "Full Stack Web Development", bn: "ফুল স্ট্যাক ওয়েব ডেভেলপমেন্ট" },
  "about.highlight2": { en: "React & Next.js Frontends", bn: "রিঅ্যাক্ট ও নেক্সট.জেএস ফ্রন্টএন্ড" },
  "about.highlight3": { en: "Node.js & Express Backends", bn: "নোড.জেএস ও এক্সপ্রেস ব্যাকএন্ড" },
  "about.highlight4": { en: "Database Design & API Development", bn: "ডেটাবেস ডিজাইন ও এপিআই ডেভেলপমেন্ট" },
  "about.highlight5": { en: "Cloud Deployment & DevOps", bn: "ক্লাউড ডেপ্লয়মেন্ট ও ডেভঅপস" },
  "about.highlight6": { en: "Scalable System Architecture", bn: "স্কেলেবল সিস্টেম আর্কিটেকচার" },
  
  // Skills
  "skills.subtitle": { en: "What I Do Best", bn: "আমি যা সবচেয়ে ভালো করি" },
  "skills.title": { en: "My Skills", bn: "আমার দক্ষতা" },
  
  // Why Choose Me
  "why.subtitle": { en: "Why Work With Me", bn: "কেন আমার সাথে কাজ করবেন" },
  "why.title": { en: "Why Choose Me", bn: "কেন আমাকে বেছে নেবেন" },
  "why.description": { en: "I do not just build websites, I provide complete digital solutions for your business growth.", bn: "আমি শুধু ওয়েবসাইট তৈরি করি না, আপনার ব্যবসার বৃদ্ধির জন্য সম্পূর্ণ ডিজিটাল সলিউশন প্রদান করি।" },
  "why.speed": { en: "Speed 95+", bn: "স্পিড ৯৫+" },
  "why.speedDesc": { en: "Your website will be super fast. Guaranteed Google PageSpeed score of 95+.", bn: "আপনার ওয়েবসাইট অতি দ্রুত হবে। গুগল পেজস্পিড স্কোর ৯৫+ গ্যারান্টেড।" },
  "why.secure": { en: "100% Secure", bn: "১০০% সুরক্ষিত" },
  "why.secureDesc": { en: "Security is my top priority. SSL, Firewall, and complete security setup included.", bn: "নিরাপত্তা আমার শীর্ষ অগ্রাধিকার। SSL, ফায়ারওয়াল এবং সম্পূর্ণ সিকিউরিটি সেটআপ অন্তর্ভুক্ত।" },
  "why.ontime": { en: "On-Time Delivery", bn: "সময়মত ডেলিভারি" },
  "why.ontimeDesc": { en: "Projects delivered on time, every time. I never miss deadlines.", bn: "প্রতিটি প্রজেক্ট সময়মতো ডেলিভারি। আমি কখনো ডেডলাইন মিস করি না।" },
  "why.support": { en: "24/7 Support", bn: "২৪/৭ সাপোর্ট" },
  "why.supportDesc": { en: "Continued support even after project completion. Always here to help.", bn: "প্রজেক্ট সম্পন্ন হওয়ার পরেও সাপোর্ট অব্যাহত। সবসময় সাহায্য করতে প্রস্তুত।" },
  "why.cleanCode": { en: "Clean Code", bn: "ক্লিন কোড" },
  "why.cleanCodeDesc": { en: "Standard and clean code practices. Easy to maintain and update in the future.", bn: "স্ট্যান্ডার্ড এবং ক্লিন কোড প্র্যাক্টিস। ভবিষ্যতে মেইনটেইন এবং আপডেট করা সহজ।" },
  "why.seo": { en: "SEO Friendly", bn: "এসইও ফ্রেন্ডলি" },
  "why.seoDesc": { en: "SEO optimized websites that help you rank higher on Google search results.", bn: "এসইও অপটিমাইজড ওয়েবসাইট যা গুগল সার্চ রেজাল্টে উচ্চ র‍্যাঙ্ক পেতে সাহায্য করে।" },
  
  // Portfolio
  "portfolio.subtitle": { en: "Recent Projects", bn: "সাম্প্রতিক প্রজেক্ট" },
  "portfolio.title": { en: "My Portfolio", bn: "আমার পোর্টফোলিও" },
  "portfolio.viewProject": { en: "View Project", bn: "প্রজেক্ট দেখুন" },
  "portfolio.ecommerce": { en: "Enterprise SaaS Platform", bn: "এন্টারপ্রাইজ SaaS প্ল্যাটফর্ম" },
  "portfolio.ecommerceDesc": { en: "Scalable multi-tenant dashboard with real-time analytics", bn: "রিয়েল-টাইম অ্যানালিটিক্স সহ স্কেলেবল মাল্টি-টেন্যান্ট ড্যাশবোর্ড" },
  "portfolio.corporate": { en: "FinTech Application", bn: "ফিনটেক অ্যাপ্লিকেশন" },
  "portfolio.corporateDesc": { en: "Secure banking solution with automated transaction processing", bn: "স্বয়ংক্রিয় লেনদেন প্রসেসিং সহ সুরক্ষিত ব্যাংকিং সলিউশন" },
  "portfolio.restaurant": { en: "Cloud Logistics System", bn: "ক্লাউড লজিস্টিক সিস্টেম" },
  "portfolio.restaurantDesc": { en: "AI-powered supply chain management and tracking", bn: "AI-চালিত সাপ্লাই চেইন ম্যানেজমেন্ট এবং ট্র্যাকিং" },
  "portfolio.realestate": { en: "Healthcare ERP", bn: "হেলথকেয়ার ERP" },
  "portfolio.realestateDesc": { en: "Centralized hospital management with patient portals", bn: "পেশেন্ট পোর্টাল সহ সেন্ট্রালাইজড হসপিটাল ম্যানেজমেন্ট" },
  "portfolio.education": { en: "LMS Microservices", bn: "LMS মাইক্রোসার্ভিস" },
  "portfolio.educationDesc": { en: "Distributed learning platform for millions of users", bn: "লক্ষ লক্ষ ইউজারের জন্য ডিস্ট্রিবিউটেড লার্নিং প্ল্যাটফর্ম" },
  "portfolio.healthcare": { en: "IoT Smart Dashboard", bn: "IoT স্মার্ট ড্যাশবোর্ড" },
  "portfolio.healthcareDesc": { en: "Real-time device monitoring and telemetry visualization", bn: "রিয়েল-টাইম ডিভাইস মনিটরিং এবং টেলিমেট্রি ভিজ্যুয়ালাইজেশন" },
  
  // Testimonials
  "testimonials.subtitle": { en: "What Clients Say", bn: "ক্লায়েন্টরা কী বলেন" },
  "testimonials.title": { en: "Client Testimonials", bn: "ক্লায়েন্ট মতামত" },
  "testimonials.description": { en: "Hear from satisfied clients about their experience working with me", bn: "সন্তুষ্ট ক্লায়েন্টদের কাছ থেকে আমার সাথে কাজ করার অভিজ্ঞতা শুনুন" },
  
  // Contact
  "contact.title": { en: "Get In Touch", bn: "যোগাযোগ করুন" },
  "contact.subtitle": { en: "Let's Work Together", bn: "একসাথে কাজ করি" },
  "contact.description": { en: "Have a project in mind? Let's discuss how I can help bring your ideas to life", bn: "একটি প্রজেক্ট মাথায় আছে? আসুন আলোচনা করি কিভাবে আমি আপনার আইডিয়া বাস্তবে আনতে পারি" },
  "contact.info": { en: "Contact Information", bn: "যোগাযোগের তথ্য" },
  "contact.followMe": { en: "Follow Me", bn: "আমাকে অনুসরণ করুন" },
  "contact.sendMessage": { en: "Send a Message", bn: "একটি বার্তা পাঠান" },
  "contact.yourName": { en: "Your Name", bn: "আপনার নাম" },
  "contact.emailAddress": { en: "Email Address", bn: "ইমেইল ঠিকানা" },
  "contact.phoneNumber": { en: "Phone Number", bn: "ফোন নম্বর" },
  "contact.selectService": { en: "Select Service", bn: "সার্ভিস নির্বাচন করুন" },
  "contact.chooseService": { en: "Choose a service", bn: "একটি সার্ভিস বেছে নিন" },
  "contact.message": { en: "Message", bn: "বার্তা" },
  "contact.send": { en: "Send Message", bn: "বার্তা পাঠান" },
  "contact.sending": { en: "Sending...", bn: "পাঠানো হচ্ছে..." },
  "contact.success": { en: "Message Sent!", bn: "বার্তা পাঠানো হয়েছে!" },
  "contact.successDesc": { en: "Thank you for reaching out. I will get back to you soon.", bn: "যোগাযোগ করার জন্য ধন্যবাদ। আমি শীঘ্রই আপনার সাথে যোগাযোগ করব।" },
  
  // Footer
  "footer.description": { en: "Senior Full Stack Engineer specializing in scalable architectures, cloud-native solutions, and enterprise engineering. Let's build something world-class together.", bn: "স্কেলেবল আর্কিটেকচার, ক্লাউড-নেটিভ সলিউশন এবং এন্টারপ্রাইজ ইঞ্জিনিয়ারিংয়ে বিশেষজ্ঞ সিনিয়র ফুল স্ট্যাক ইঞ্জিনিয়ার। আসুন একসাথে বিশ্বমানের কিছু তৈরি করি।" },
  "footer.quickLinks": { en: "Quick Links", bn: "দ্রুত লিংক" },
  "footer.services": { en: "Services", bn: "সার্ভিস" },
  "footer.themeDev": { en: "Full Stack Apps", bn: "ফুল স্ট্যাক অ্যাপ" },
  "footer.pluginDev": { en: "Scalable Backends", bn: "স্কেলেবল ব্যাকএন্ড" },
  "footer.woocommerce": { en: "System Architecture", bn: "সিস্টেম আর্কিটেকচার" },
  "footer.speedOpt": { en: "Cloud & DevOps", bn: "ক্লাউড ও ডেভঅপস" },
  "footer.maintenance": { en: "Security Audits", bn: "সিকিউরিটি অডিট" },
  "footer.copyright": { en: "Design & Engineering by | Manishankar", bn: "ডিজাইন ও ইঞ্জিনিয়ারিং | মণীশঙ্কর" },
  
  // Services
  "service.basic": { en: "MVP Development - ৳50,000+", bn: "MVP ডেভেলপমেন্ট - ৳৫০,০০০+" },
  "service.business": { en: "Enterprise Solution - ৳150,000+", bn: "এন্টারপ্রাইজ সলিউশন - ৳১৫০,০০০+" },
  "service.ecommerce": { en: "Custom SaaS Platform - ৳300,000+", bn: "কাস্টম SaaS প্ল্যাটফর্ম - ৳৩০০,০০০+" },
  "service.custom": { en: "Scalable Microservices", bn: "স্কেলেবল মাইক্রোসার্ভিস" },
  "service.maintenance": { en: "DevOps & Cloud Ops", bn: "ডেভঅপস ও ক্লাউড অপস" },
  "service.seo": { en: "Security & Performance", bn: "সিকিউরিটি ও পারফরম্যান্স" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("language");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
    // Set font family based on language
    if (language === "bn") {
      document.documentElement.style.setProperty("--font-body", "'Noto Sans Bengali', sans-serif");
      document.documentElement.style.setProperty("--font-heading", "'Noto Sans Bengali', sans-serif");
    } else {
      document.documentElement.style.setProperty("--font-body", "'Inter', sans-serif");
      document.documentElement.style.setProperty("--font-heading", "'Sora', sans-serif");
    }
  }, [language]);

  const t = (key: string): string => {
    const translation = translations[key];
    if (!translation) return key;
    return translation[language] || translation.en || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
