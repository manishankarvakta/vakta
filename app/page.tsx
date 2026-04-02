import Hero from "@/src/components/Hero";
import About from "@/src/components/About";
import Skills from "@/src/components/Skills";
import DevelopmentProcess from "@/src/components/DevelopmentProcess";
import WhyChooseMe from "@/src/components/WhyChooseMe";
import Portfolio from "@/src/components/Portfolio";
import Testimonials from "@/src/components/Testimonials";
import Blog from "@/src/components/Blog";
import Contact from "@/src/components/Contact";
import Footer from "@/src/components/Footer";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Manishankar | Senior Full Stack Developer - PNS Code",
  description: "Manishankar — Senior Full Stack Developer at pnscode.com. Expert in modern web applications, scalable backends, MERN stack, & high-performance systems.",
  keywords: "Manishankar, pnscode, pnscode.com, Full Stack Developer, React Developer, Node.js Expert, MERN Stack Developer",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background relative">
      <main>
        <Hero />
        <About />
        <Skills />
        <DevelopmentProcess />
        <WhyChooseMe />
        <Portfolio />
        <Testimonials />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
