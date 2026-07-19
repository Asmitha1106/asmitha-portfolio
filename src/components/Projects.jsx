import React from "react";
import { motion } from "framer-motion";
import { TbBrandGithub, TbExternalLink, TbChartInfographic } from "react-icons/tb";
import SectionHeading from "./SectionHeading";
import { projects } from "../data";

function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.12 }}
      whileHover={{ y: -8 }}
      className="group glass rounded-3xl overflow-hidden shadow-glass flex flex-col"
    >
      {/* Image placeholder */}
      <div
        className={`relative h-44 sm:h-48 bg-gradient-to-br ${project.accent} opacity-80 flex items-center justify-center overflow-hidden`}
      >
        <div className="absolute inset-0 bg-grid-lines bg-[size:24px_24px] opacity-30" />
        <TbChartInfographic className="text-white/80 group-hover:scale-110 transition-transform duration-500" size={54} />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display font-semibold text-lg leading-snug">
          {project.title}
        </h3>
        <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 rounded-full font-mono text-[11px] glass-strong text-cyan"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass-strong text-sm font-medium hover:text-cyan transition-colors"
          >
            <TbBrandGithub size={16} />
            GitHub
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet to-cyan text-sm font-medium text-white hover:shadow-glow-cyan transition-shadow"
          >
            <TbExternalLink size={16} />
            Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          subtitle="A selection of machine learning and full stack projects, from research-driven models to deployed applications."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard project={project} index={i} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  );
}
