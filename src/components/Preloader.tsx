"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);

  if (done) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[9999] bg-[#050816] flex flex-col items-center justify-center"
    >
      <motion.div
        className="w-24 h-24 rounded-full border-4 border-neon-cyan/30 border-t-neon-cyan animate-spin"
        initial={{ rotate: 0 }}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-muted text-sm tracking-widest uppercase mt-8"
      >
        INITIALIZING INTERFACE
      </motion.p>
    </motion.div>
  );
}
