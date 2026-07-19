import React from "react";
import { motion } from "framer-motion";
import { TbSchool } from "react-icons/tb";
import SectionHeading from "./SectionHeading";
import { education } from "../data";

export default function Education() {
  return (
    <section id="education" className="relative py-28 px-5 md:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow="Education" title="Academic journey" />

        <div className="relative pl-8 sm:pl-10">
          {/* timeline spine */}
          <div className="absolute left-[7px] sm:left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-violet via-cyan to-transparent" />

          <div className="flex flex-col gap-10">
            {education.map((item, i) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative"
              >
                <span className="absolute -left-8 sm:-left-10 top-1 grid place-items-center w-5 h-5 rounded-full bg-base border-2 border-cyan">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                </span>

                <div className="glass rounded-2xl p-6 shadow-glass">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h3 className="font-display font-semibold text-lg">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm text-cyan flex items-center gap-1.5">
                        <TbSchool size={15} />
                        {item.institute}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-muted px-3 py-1 rounded-full glass-strong whitespace-nowrap">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
