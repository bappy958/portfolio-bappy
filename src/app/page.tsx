"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero3D from "@/components/Hero3D";
import Preloader from "@/components/Preloader";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Education from "@/sections/Education";
import Training from "@/sections/Training";
import Projects from "@/sections/Projects";
import Achievements from "@/sections/Achievements";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="relative">
      <AnimatePresence>
        {!loaded && <Preloader key="preloader" />}
      </AnimatePresence>

      <Navbar />

      <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-[100]">
        <div className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-cyan w-full" />
      </div>

      <div className="relative z-20">
        <Hero3D reduced={false} />
        <About />
        <Skills />
        <Education />
        <Training />
        <Projects />
        <Achievements />
        <Contact />
        <Footer />
      </div>

      <motion.div
        className="fixed inset-0 bg-black opacity-0 pointer-events-none z-[9999]"
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 0 : 1 }}
        exit={{ opacity: 0 }}
      />
    </main>
  );
}
