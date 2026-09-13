import CanvasBackground from "@/components/CanvasBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Objectives from "@/components/Objectives";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";

export default function Home() {
  return (
    <>
      {/* 2D Canvas Animated Pixel Grid Background */}
      <CanvasBackground />

      {/* Glassmorphic Sticky Header */}
      <Navbar />

      {/* Main Sections */}
      <main className="relative z-10 w-full flex flex-col items-center">
        {/* Hero Section */}
        <Hero />

        {/* About Me Section */}
        <About />

        {/* What I Do Section */}
        <Services />

        {/* Competencies & Tools Section */}
        <Skills />

        {/* Projects Section */}
        <Projects />

        {/* Objectives Section */}
        <Objectives />

        {/* Contact Form & Social Section */}
        <Contact />
      </main>

      {/* Floating Quick Action Buttons */}
      <FloatingContact />

      {/* Footer & Interactive Mascot */}
      <Footer />
    </>
  );
}
