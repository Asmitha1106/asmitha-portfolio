import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import AnimatedCounter from "./AnimatedCounter";
import { stats } from "../data";

export default function About() {
  return (
    <section id="about" className="relative py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="About"
          title="Turning curiosity into working systems"
        />

        <div className="grid md:grid-cols-[1.1fr,0.9fr] gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-3xl p-8 sm:p-10 shadow-glass"
          >
            <h3 className="font-display text-xl font-semibold mb-4">
              Hi, I'm Asmitha 👋
            </h3>
            <p className="text-muted leading-relaxed">
              I'm a final-year B.Tech student specializing in Artificial
              Intelligence and Machine Learning at Sphoorthy Engineering
              College. My work sits at the intersection of data, algorithms,
              and usable software — from training models that make sense of
              uncertainty, to shipping full stack applications that put those
              models in front of real users.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              I care about writing clean, explainable code and I'm most
              energized when a project forces me to learn something new,
              whether that's a modeling technique, a framework, or a better
              way to structure a UI. Outside of coursework, I build side
              projects to test ideas from research papers and internships in
              the real world.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Problem Solver", "Fast Learner", "Team Player", "Detail-Oriented"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full font-mono text-xs glass text-cyan"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 flex flex-col justify-center items-start shadow-glass"
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-sm text-muted leading-snug">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
