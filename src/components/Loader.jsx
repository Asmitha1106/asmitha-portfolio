import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="relative w-16 h-16">
            <motion.span
              className="absolute inset-0 rounded-full border-2 border-violet/30"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
            />
            <motion.span
              className="absolute inset-0 rounded-full border-t-2 border-cyan"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
            />
          </div>
          <p className="mt-6 font-mono text-sm tracking-[0.3em] text-muted uppercase">
            initializing<span className="text-cyan">_</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
