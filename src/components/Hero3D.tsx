"use client";
import React from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { PERSONAL } from "@/data/content";
import Portrait3D from "@/components/Portrait3D";
import { useReducedMotion, useIsMobile } from "@/hooks/useReducedMotion";

export default function Hero3D() {
  const reduced = useReducedMotion();
  const mobile = useIsMobile();

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-20">
      {/* Background atmosphere */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,245,255,0.06)_0%,_transparent_60%),radial-gradient(ellipse_at_80%_20%,_rgba(139,92,246,0.08)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE: Text content */}
        <motion.div
          className="flex flex-col gap-5"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <span className="text-neon-cyan text-xs tracking-[0.4em] uppercase font-mono">HELLO, I&apos;M</span>
          <h1 className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight">
            BAPPY<br />
            <span className="neon-text">AHMMED</span>
          </h1>
          <p className="text-lg md:text-xl text-neon-cyan font-mono tracking-widest uppercase">
            MERN STACK DEVELOPER
          </p>
          <p className="text-base md:text-lg text-muted max-w-md leading-relaxed">
            Building immersive digital experiences with modern web technologies.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="group relative px-8 py-4 bg-neon-cyan text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">EXPLORE MY WORK</span>
            </a>
            <a
              href={PERSONAL.links.email}
              className="group px-8 py-4 rounded-full border border-neon-cyan/50 text-neon-cyan font-semibold transition-all hover:bg-neon-cyan hover:text-black active:scale-95"
            >
              <span className="relative z-10">LET&apos;S CONNECT</span>
            </a>
          </div>

          <div className="mt-10 flex gap-4 items-center text-xs text-muted font-mono tracking-widest">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span>Available for hire & freelance projects</span>
          </div>
        </motion.div>

        {/* RIGHT SIDE: 3D Portrait */}
        <motion.div
          className="flex justify-center items-center min-h-[420px] lg:min-h-[560px]"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        >
          <div className="relative w-full max-w-xl aspect-[4/5] rounded-3xl glass overflow-hidden shadow-2xl border border-neon-cyan/30">
            {mobile ? (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0B1020] to-[#050816]">
                <img
                  src="/images/bappy-profile.png"
                  alt="Portrait of Md. Helal Ahmmed (Bappy)"
                  className="max-h-[90%] object-contain drop-shadow-[0_0_30px_rgba(0,245,255,0.4)]"
                  width={449}
                  height={483}
                />
              </div>
            ) : (
              <Canvas className="absolute inset-0 w-full h-full" camera={{ position: [0, 0, 4.2], fov: 40 }}>
                <ambientLight intensity={0.35} />
                <pointLight position={[4, 4, 4]} intensity={1.2} color="#00f5ff" />
                <pointLight position={[-4, -2, 3]} intensity={0.9} color="#8b5cf6" />
                <pointLight position={[0, -3, 2]} intensity={0.6} color="#ffffff" />
                <Stars radius={80} depth={40} count={2000} factor={3} saturation={0} fade speed={reduced ? 0 : 0.05} />
                <Portrait3D reduced={reduced} mobile={mobile} />
              </Canvas>
            )}

            <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
              <span className="text-[10px] font-mono text-neon-cyan/70 tracking-widest">PORTRAIT.LIVE</span>
              <span className="text-[10px] font-mono text-neon-cyan/70 tracking-widest">SYSTEM READY</span>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-center pointer-events-none">
              <span className="text-[10px] font-mono text-muted tracking-widest">INTERACTIVE 3D PORTRAIT</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <span className="text-xs font-mono text-muted tracking-widest">SCROLL TO EXPLORE</span>
      </div>
    </section>
  );
}
