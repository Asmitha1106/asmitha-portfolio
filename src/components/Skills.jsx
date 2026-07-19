import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { skills } from "../data";

function SkillCard({ skill, index }) {
  const Icon = skill.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, delay: (index % 6) * 0.06 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="glass rounded-2xl p-5 shadow-glass group"
    >
      <div className="flex items-center gap-3">
        <div
          className="grid place-items-center w-11 h-11 rounded-xl glass-strong text-xl"
          style={{ color: skill.color }}
        >
          <Icon />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm truncate">{skill.name}</p>
          <p className="font-mono text-xs text-muted">{skill.level}%</p>
        </div>
      </div>

      <div className="mt-4 h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, delay: (index % 6) * 0.06, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-violet to-cyan shimmer"
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Skills"
          title="Tools I use to build and ship"
          subtitle="A working toolkit spanning machine learning, data, and full stack web development."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {skills.map((skill, i) => (
            <SkillCard skill={skill} index={i} key={skill.name} />
          ))}
        </div>
      </div>
    </section>
  );
}
