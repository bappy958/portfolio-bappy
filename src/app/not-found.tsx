"use client";
import { motion } from "framer-motion";
import { XCircle } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-[#050816] text-center px-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <XCircle size={48} className="text-neon-cyan mb-6 animate-pulse" />
        <h1 className="text-6xl md:text-8xl font-bold mb-2 tracking-tight">404</h1>
        <p className="text-xl text-muted mb-8">System path not found</p>
        <a
          href="#hero"
          className="px-8 py-3 bg-neon-cyan text-black rounded-full font-semibold hover:opacity-90 transition-all"
        >
          Return to interface
        </a>
      </motion.div>
    </main>
  );
}
