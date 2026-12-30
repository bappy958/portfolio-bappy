"use client";
import { motion } from "framer-motion";
import { ExternalLink, Code } from "lucide-react";
import { PROJECTS } from "@/data/content";

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl font-bold tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Featured Projects
          </motion.h2>
          <p className="text-muted mt-4 max-w-2xl mx-auto">
            A selection of projects demonstrating full-stack development, interactive UI, and real-world problem solving.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              className="glass rounded-3xl overflow-hidden neon-border hover:border-neon-cyan/60 transition-all group"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
            >
              <div className="relative h-48 bg-gradient-to-br from-[#0B1020] to-[#1a1a3a] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_50%_50%,rgba(0,245,255,0.3),transparent_70%)]" />
                <span className="relative text-6xl font-bold neon-text">{project.title.charAt(0)}</span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted text-sm mb-4 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full bg-[#050816] border border-neon-cyan/20 text-foreground/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.features && project.features.length > 0 && (
                  <ul className="text-xs text-muted mb-5 space-y-1">
                    {project.features.slice(0, 3).map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-neon-cyan" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="flex gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-neon-cyan text-black text-sm font-semibold hover:opacity-90 transition-all"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full border border-neon-cyan/40 text-sm hover:bg-neon-cyan hover:text-black transition-all"
                    >
                      <Code size={16} />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
