"use client";

import ParticlesBackground from "@/components/ParticlesBackground";
import MouseFollower from "@/components/MouseFollower";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import AIProjects from "@/components/AIProjects";
import DataProjects from "@/components/DataProjects";
import DSA from "@/components/DSA";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ParticlesBackground />
      <MouseFollower />
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10 grid-bg">
        <Hero />
        <About />
        <Experience />
        <AIProjects />
        <DataProjects />
        <DSA />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
