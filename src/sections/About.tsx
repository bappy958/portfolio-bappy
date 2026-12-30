"use client";
import { motion } from "framer-motion";
import { Code, Layers, Mail } from "lucide-react";
import { PERSONAL } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-neon-cyan mx-auto mt-6 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <motion.div
              className="glass p-8 rounded-3xl neon-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan">
                  <Code size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Full-Stack Engineer</h3>
                  <p className="text-muted text-sm">MERN Stack Specialist</p>
                </div>
              </div>
              <p className="text-muted leading-relaxed">
                I am a passionate MERN Stack Developer and Computer Science & Engineering student who enjoys building
                modern, responsive, and scalable web applications.
              </p>
            </motion.div>

            <motion.div
              className="glass p-8 rounded-3xl neon-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-neon-purple/10 flex items-center justify-center text-neon-purple">
                  <Layers size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Engineering Mindset</h3>
                  <p className="text-muted text-sm">Problem Solving</p>
                </div>
              </div>
              <p className="text-muted leading-relaxed">
                I specialize in JavaScript-based full-stack development, creating interactive frontend experiences and
                functional backend systems. I enjoy solving real-world problems through technology and continuously
                improving my engineering skills.
              </p>
            </motion.div>

            <div className="flex gap-4">
              <a
                href={PERSONAL.links.email}
                className="flex items-center gap-3 px-6 py-3 bg-neon-cyan text-black rounded-xl font-semibold hover:opacity-90 transition-all"
              >
                <Mail size={20} />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          <div className="space-y-4">
            {PERSONAL.summary.split(". ").filter(Boolean).map((s, i) => (
              <motion.div
                key={i}
                className="glass p-6 rounded-2xl neon-border border-l-4 border-l-neon-cyan"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
              >
                <p className="text-muted leading-relaxed">{s.trim()}.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
