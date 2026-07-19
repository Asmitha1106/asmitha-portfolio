import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TbMenu2, TbX, TbSun, TbMoon } from "react-icons/tb";
import { navLinks } from "../data";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which section is in view to highlight the active nav link.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function handleNavClick(href) {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <nav
        className={`mx-auto max-w-6xl px-5 md:px-8 flex items-center justify-between rounded-2xl transition-all duration-300 ${
          scrolled ? "glass-strong shadow-glass py-2.5" : "py-1"
        }`}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="font-display text-lg font-semibold tracking-tight"
        >
          <span className="text-gradient">Asmitha</span>
          <span className="text-cyan">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-1 font-mono text-[13px]">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                  active === link.href
                    ? "text-cyan"
                    : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            className="grid place-items-center w-9 h-9 rounded-full glass text-ink hover:text-cyan transition-colors"
          >
            {theme === "dark" ? <TbSun size={17} /> : <TbMoon size={17} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="grid md:hidden place-items-center w-9 h-9 rounded-full glass text-ink"
          >
            {open ? <TbX size={18} /> : <TbMenu2 size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden mx-4 mt-2 overflow-hidden rounded-2xl glass-strong shadow-glass"
          >
            <ul className="flex flex-col p-4 gap-1 font-mono text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`block px-3 py-2.5 rounded-lg ${
                      active === link.href ? "text-cyan" : "text-muted"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
