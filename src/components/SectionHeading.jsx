import React from "react";
import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, subtitle, align = "center" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className={`mb-14 ${align === "center" ? "text-center mx-auto" : ""} max-w-2xl`}
    >
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-muted text-base leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
