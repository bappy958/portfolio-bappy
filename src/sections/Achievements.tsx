"use client";
import { motion } from "framer-motion";
import { Trophy, Users, Star } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/content";

const icons: Record<string, React.ElementType> = {
  "SPIIT Club Mentor": Users,
  "Co-Founder of SPI Blood Bank": Users,
  "2nd Position - Science Fair Asset Project 2026": Trophy,
  "District-level Science Fair participation": Star,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-20 lg:py-32 px-6 bg-background-secondary">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Achievements & Activities
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-neon-purple mx-auto mt-6 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-neon-purple/40 to-transparent -translate-x-1/2" />

          {ACHIEVEMENTS.map((a, i) => {
            const Icon = icons[a.title] ?? Trophy;
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={a.id}
                className="relative flex"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="absolute left-1/2 -top-2.5 -translate-x-1/2 w-5 h-5 rounded-full bg-neon-purple border-2 border-background flex items-center justify-center z-10 shadow-[0_0_15px_rgba(139,92,246,0.6)]">
                  <Icon size={14} className="text-background" />
                </div>

                <div className={`w-1/2 ${isEven ? "pr-12 text-right" : "pl-12 ml-auto"}`}>
                  <div className="glass p-6 rounded-2xl neon-border hover:border-neon-purple/60 transition-all">
                    <span className="text-xs text-muted font-mono tracking-widest">{a.year}</span>
                    <h3 className="font-bold mt-1 mb-2">{a.title}</h3>
                    <p className="text-sm text-muted">{a.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
