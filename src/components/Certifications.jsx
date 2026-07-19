import React from "react";
import { motion } from "framer-motion";
import { TbCertificate } from "react-icons/tb";
import SectionHeading from "./SectionHeading";
import { certifications } from "../data";

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials & continuous learning"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="relative glass rounded-2xl p-6 shadow-glass overflow-hidden"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-violet/20 rounded-full blur-2xl" />
              <div className="relative grid place-items-center w-12 h-12 rounded-xl glass-strong text-cyan mb-4">
                <TbCertificate size={22} />
              </div>
              <h3 className="font-display font-semibold text-base leading-snug">
                {cert.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{cert.issuer}</p>
              <p className="mt-3 font-mono text-xs text-violet-soft">{cert.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
