import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { TbDownload, TbMail, TbBrain, TbCode, TbCpu } from "react-icons/tb";
import NeuralBackground from "./NeuralBackground";
import { profile } from "../data";

const ROLES = [
  "AI & ML Student",
  "Python Developer",
  "Full Stack Developer",
];

function useTypingEffect(words, speed = 90, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        );
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

const floatIcons = [
  { Icon: TbBrain, className: "top-[12%] left-[6%]", delay: 0 },
  { Icon: TbCode, className: "top-[68%] left-[10%]", delay: 1 },
  { Icon: TbCpu, className: "top-[22%] right-[8%]", delay: 0.5 },
];

export default function Hero() {
  const typed = useTypingEffect(ROLES);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Signature background */}
      <div className="absolute inset-0 bg-grid-lines bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)] opacity-60" />
      <NeuralBackground />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet/20 rounded-full blur-[120px]" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan/20 rounded-full blur-[120px]" />

      {floatIcons.map(({ Icon, className, delay }, i) => (
        <motion.div
          key={i}
          className={`hidden md:grid absolute ${className} place-items-center w-14 h-14 rounded-2xl glass text-cyan animate-float-slow`}
          style={{ animationDelay: `${delay}s` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 + delay, duration: 0.8 }}
        >
          <Icon size={24} />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-[1.15fr,0.85fr] gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow mb-4">Portfolio / final-year b.tech, ai &amp; ml</p>
          <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] tracking-tight">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </h1>

          <div className="mt-4 h-9 font-mono text-lg sm:text-xl text-cyan">
            <span>{typed}</span>
            <span className="border-r-2 border-cyan ml-0.5 animate-blink" />
          </div>

          <p className="mt-6 max-w-xl text-muted text-base sm:text-lg leading-relaxed">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={profile.resumeUrl}
              download
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet to-cyan font-medium text-sm text-white shadow-glow hover:shadow-glow-cyan transition-shadow duration-300"
            >
              <TbDownload
                size={18}
                className="group-hover:translate-y-0.5 transition-transform"
              />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-ink font-medium text-sm hover:text-cyan transition-colors"
            >
              <TbMail size={18} />
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 rounded-[2.2rem] bg-gradient-to-br from-violet to-cyan opacity-30 blur-2xl animate-float" />
            <div className="relative w-full h-full rounded-[2.2rem] glass-strong shadow-glass p-2">
              <div className="w-full h-full rounded-[1.8rem] overflow-hidden bg-gradient-to-br from-violet/30 to-cyan/20 grid place-items-center">
                {/* Profile photo placeholder */}
                <svg
                  viewBox="0 0 200 200"
                  className="w-3/4 h-3/4 text-ink/70"
                  fill="none"
                >
                  <circle cx="100" cy="76" r="38" fill="currentColor" opacity="0.35" />
                  <path
                    d="M30 190c0-42 31-70 70-70s70 28 70 70"
                    fill="currentColor"
                    opacity="0.35"
                  />
                </svg>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl glass-strong font-mono text-xs text-cyan shadow-glass">
              &lt;/&gt; building ideas
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
