"use client";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/content";

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Education
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-neon-cyan mx-auto mt-6 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        <div className="relative space-y-10">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neon-cyan/40 to-transparent -translate-x-1/2" />
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.id}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="absolute left-1/2 -top-3 -translate-x-1/2 w-6 h-6 rounded-full bg-neon-cyan border-2 border-background flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,245,255,0.6)]">
                <GraduationCap size={18} className="text-background" />
              </div>

              <div className="glass p-8 rounded-3xl neon-border border-l-4 border-l-neon-cyan">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    <span className="text-neon-cyan text-sm font-mono">{edu.institution}</span>
                  </div>
                </div>
                <p className="text-muted text-sm mb-4">{edu.department}</p>
                <div className="flex gap-4">
                  <span className="text-sm font-mono text-muted">{edu.duration}</span>
                </div>
                <p className="mt-4 text-muted leading-relaxed">{edu.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
