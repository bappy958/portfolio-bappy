"use client";
import { PERSONAL } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0B1020] py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-bold text-xl tracking-tight">
          <span className="neon-text">BAPPY</span>{" "}
          <span className="text-muted text-xs uppercase tracking-widest ml-2">MERN Stack Developer</span>
        </div>

        <div className="flex gap-4 text-xs text-muted font-mono tracking-widest">
          <a
            href={PERSONAL.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-cyan transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-cyan transition-colors"
          >
            LinkedIn
          </a>
          <a href={PERSONAL.links.email} className="hover:text-neon-cyan transition-colors">
            Email
          </a>
          <span>Satkhira, Bangladesh</span>
        </div>
      </div>
    </footer>
  );
}
