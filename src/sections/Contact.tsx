"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Code } from "lucide-react";
import { CONTACTS } from "@/data/content";

const iconMap = {
  Mail,
  Phone,
  MapPin,
  Github: Code,
  Linkedin: Code,
};

export default function Contact() {
  return (
    <section id="contact" className="py-20 lg:py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Get In Touch
          </motion.h2>
          <motion.div
            className="w-20 h-1 bg-neon-cyan mx-auto mt-6 rounded-full"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <motion.p
            className="text-muted mt-4 max-w-lg mx-auto"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Available for freelance work and full-time opportunities.
          </motion.p>
        </div>

        <motion.div
          className="glass p-10 rounded-3xl neon-border"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="space-y-6">
            {CONTACTS.map((c) => {
              const Icon = iconMap[c.icon as keyof typeof iconMap];
              return (
                <a
                  key={c.label}
                  href={c.href ?? undefined}
                  target={c.href && c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#0B1020]/50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#050816] border border-neon-cyan/20 flex items-center justify-center text-neon-cyan group-hover:bg-neon-cyan group-hover:text-black transition-colors">
                    <Icon size={20} />
                  </div>
                  <div>
                    <span className="block text-sm text-muted">{c.label}</span>
                    <span className="block font-medium">{c.value}</span>
                  </div>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
