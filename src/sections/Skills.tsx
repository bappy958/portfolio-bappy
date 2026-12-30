"use client";
import { motion } from "framer-motion";
import { SKILLS } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-32 px-6 bg-background-secondary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Technical Skills
          </motion.h2>
          <p className="text-muted mt-4 max-w-2xl mx-auto">
            A versatile toolkit spanning frontend, backend, tools, and networking fundamentals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {Object.entries(SKILLS).map(([category, items], ci) => (
            <motion.div
              key={category}
              className="glass p-8 rounded-3xl neon-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: ci * 0.1 }}
            >
              <h3 className="text-xl font-bold mb-6 neon-text">{category}</h3>
              <div className="flex flex-wrap gap-3">
                {items.map((skill, si) => (
                  <motion.span
                    key={skill}
                    className="px-4 py-2 rounded-full bg-[#050816] border border-neon-cyan/20 text-sm text-foreground/90 hover:border-neon-cyan hover:text-neon-cyan transition-colors cursor-default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: ci * 0.1 + si * 0.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
