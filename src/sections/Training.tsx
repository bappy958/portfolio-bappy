"use client";
import { motion } from "framer-motion";
import { Laptop, Network } from "lucide-react";
import { TRAINING } from "@/data/content";

export default function Training() {
  return (
    <section id="training" className="py-20 lg:py-32 px-6 bg-background-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Professional Training
          </motion.h2>
          <p className="text-muted mt-4">Certifications and professional training programs completed.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {TRAINING.map((t, i) => (
            <motion.div
              key={t.title}
              className="glass p-8 rounded-3xl neon-border hover:border-neon-cyan/60 transition-all group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,245,255,0.3)] ${
                  t.type === "development" ? "bg-neon-cyan/10 text-neon-cyan" : "bg-neon-purple/10 text-neon-purple"
                }`}>
                  {t.type === "development" ? <Laptop size={24} /> : <Network size={24} />}
                </div>
                <div>
                  <span className="text-[10px] uppercase text-muted font-mono tracking-widest">{t.type.toUpperCase()}</span>
                  <h3 className="text-xl font-bold mt-1">{t.title}</h3>
                </div>
              </div>
              <div className="space-y-2">
                {t.platform && (
                  <div className="flex items-start gap-3 text-sm text-muted">
                    <span className="w-4 text-neon-purple">•</span>
                    <span>
                      <span className="font-semibold text-foreground mr-1">Platform:</span> {t.platform}
                    </span>
                  </div>
                )}
                {t.batch && (
                  <div className="flex items-start gap-3 text-sm text-muted">
                    <span className="w-4 text-neon-purple">•</span>
                    <span>
                      <span className="font-semibold text-foreground mr-1">Batch:</span> {t.batch}
                    </span>
                  </div>
                )}
                {t.course && (
                  <div className="flex items-start gap-3 text-sm text-muted">
                    <span className="w-4 text-neon-purple">•</span>
                    <span>
                      <span className="font-semibold text-foreground mr-1">Course:</span> {t.course}
                    </span>
                  </div>
                )}
                {t.status && (
                  <div className="flex items-start gap-3 text-sm text-muted mt-2">
                    <span className="w-4 text-neon-cyan">•</span>
                    <span>
                      <span className="font-semibold text-foreground mr-1">Status:</span>{" "}
                      <span className="text-neon-cyan">{t.status}</span>
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
