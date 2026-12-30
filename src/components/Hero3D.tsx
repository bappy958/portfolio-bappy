"use client";
import React from "react";
import { motion } from "framer-motion";
import { Canvas } from "@react-three/fiber";
import { Stars, Float as FloatThree } from "@react-three/drei";
import { PERSONAL } from "@/data/content";

interface Hero3DProps {
  reduced: boolean;
}

export default function Hero3D({ reduced }: Hero3DProps) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-12 pb-20">
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          className="flex flex-col gap-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="text-neon-cyan text-xs tracking-[0.4em] uppercase font-mono">READY TO BUILD</span>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            HELLO,<br />
            <span className="neon-text">I&apos;M BAPPY</span>
          </h1>
          <p className="text-lg md:text-xl text-muted max-w-md leading-relaxed">
            Building Digital Experiences Through Code & Creativity.
          </p>
          <p className="text-sm md:text-base text-foreground/70 mt-3 max-w-sm font-mono tracking-widest uppercase">
            MERN STACK DEVELOPER
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#projects"
              className="group relative px-8 py-4 bg-neon-cyan text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
            >
              <span className="relative z-10">Explore My Work</span>
            </a>
            <a
              href={PERSONAL.links.email}
              className="group px-8 py-4 rounded-full border border-neon-cyan/50 text-neon-cyan font-semibold transition-all hover:bg-neon-cyan hover:text-black active:scale-95"
            >
              <span className="relative z-10">Let&apos;s Connect</span>
            </a>
          </div>

          <div className="mt-10 flex gap-4 items-center text-xs text-muted font-mono tracking-widest">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span>Available for hire & freelance projects</span>
          </div>
        </motion.div>

        <motion.div
          className="flex justify-center items-center min-h-[400px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="relative w-full max-w-md aspect-square rounded-2xl glass overflow-hidden shadow-2xl border border-neon-cyan/30">
            <Canvas className="absolute inset-0 w-full h-full" shadows camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={0.4} />
              <pointLight position={[5, 5, 5]} intensity={1} color="#00f5ff" />
              <pointLight position={[-5, -5, 5]} intensity={0.7} color="#8b5cf6" />
              <Stars radius={100} depth={50} count={4000} factor={4} saturation={0} fade speed={reduced ? 0 : 0.1} />
              <FloatThree speed={1} rotationIntensity={0.4} floatIntensity={0.05}>
                <mesh castShadow receiveShadow>
                  <icosahedronGeometry args={[1.2, 0]} />
                  <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={0.4} wireframe />
                </mesh>
              </FloatThree>
              <FloatThree speed={1.5} rotationIntensity={0.3} floatIntensity={0.04} position={[1.5, 0, 0]}>
                <mesh castShadow receiveShadow>
                  <octahedronGeometry args={[0.9, 0]} />
                  <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.3} wireframe />
                </mesh>
              </FloatThree>
              <FloatThree speed={0.8} rotationIntensity={0.5} floatIntensity={0.03} position={[-1.8, -0.8, 0]}>
                <mesh castShadow receiveShadow>
                  <torusKnotGeometry args={[0.5, 0.15, 64, 16]} />
                  <meshStandardMaterial color="#00f5ff" emissive="#00f5ff" emissiveIntensity={0.2} wireframe />
                </mesh>
              </FloatThree>
              <gridHelper args={[20, 20]} />
            </Canvas>

            <div className="absolute inset-0 flex flex-col items-center justify-end p-6 pointer-events-none">
              <span className="text-xs font-mono text-neon-cyan/70 tracking-widest animate-pulse">SYSTEM READY</span>
              <span className="text-[10px] text-muted font-mono mt-1">FUTURISTIC DEVELOPER WORKSPACE</span>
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
