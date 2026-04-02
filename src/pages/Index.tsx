import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import DevelopmentProcess from "@/components/DevelopmentProcess";
import WhyChooseMe from "@/components/WhyChooseMe";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

import LoadingScreen from "@/components/LoadingScreen";


const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Helmet>
        <title>Manishankar | Senior Full Stack Developer - PNS Code</title>
        <meta name="description" content="Manishankar — Senior Full Stack Developer at pnscode.com. Expert in modern web applications, scalable backends, MERN stack, & high-performance systems. 10+ years experience. Hire me today!" />
        <meta name="keywords" content="Manishankar, pnscode, pnscode.com, PNS Code, manishankar full stack, manishankar developer, Full Stack Developer Bangladesh, React Developer, Node.js Expert, MERN Stack Developer, Software Engineer, Web Developer Bangladesh, Freelance Full Stack Developer, hire full stack developer, manishankar pnscode" />
        <meta name="author" content="Manishankar" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://pnscode.com/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pnscode.com/" />
        <meta property="og:title" content="Manishankar | Senior Full Stack Developer - PNS Code" />
        <meta property="og:description" content="Manishankar — Senior Full Stack Developer at pnscode.com. Expert in modern web applications, scalable backends, and MERN stack." />
        <meta property="og:image" content="https://pnscode.com/og-image.webp" />
        <meta property="og:site_name" content="PNS Code - Manishankar" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Manishankar | Senior Full Stack Developer - PNS Code" />
        <meta name="twitter:description" content="Senior Full Stack Developer at pnscode.com. Modern web apps, MERN stack, & more." />
        <meta name="twitter:image" content="https://pnscode.com/og-image.webp" />
        <meta name="twitter:creator" content="@manishankar" />
      </Helmet>

      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" />}
      </AnimatePresence>

      <div className={`min-h-screen bg-background relative ${isLoading ? "hidden" : ""}`}>
        <main>
          {/* 1. Hero */}
          <Hero />
          {/* 2. About */}
          <About />
          {/* 3. Skills */}
          <Skills />
          {/* 4. Development Process */}
          <DevelopmentProcess />
          {/* 5. Services */}
          <WhyChooseMe />
          {/* 6. Projects */}
          <Portfolio />
          {/* 7. Client Reviews */}
          <Testimonials />
          {/* 8. Blog */}
          <Blog />
          {/* 9. Contact */}
          <Contact />
        </main>
        {/* 10. Footer */}
        <Footer />

      </div>
    </>
  );
};

export default Index;
