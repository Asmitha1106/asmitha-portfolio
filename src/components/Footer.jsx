import React from "react";
import { TbBrandGithub, TbBrandLinkedin, TbMail, TbArrowUpRight } from "react-icons/tb";
import { profile } from "../data";

const socialLinks = [
  { icon: TbBrandGithub, href: profile.github, label: "GitHub" },
  { icon: TbBrandLinkedin, href: profile.linkedin, label: "LinkedIn" },
  { icon: TbMail, href: `mailto:${profile.email}`, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10 px-5 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <a href="#home" className="font-display text-lg font-semibold">
            <span className="text-gradient">Asmitha</span>
            <span className="text-cyan">.</span>
          </a>
          <p className="mt-1 text-xs text-muted font-mono">
            © 2026 Asmitha. All Rights Reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="grid place-items-center w-10 h-10 rounded-full glass text-ink hover:text-cyan hover:-translate-y-1 transition-all duration-300"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>

        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#home")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="hidden sm:inline-flex items-center gap-1 text-xs font-mono text-muted hover:text-cyan transition-colors"
        >
          Back to top <TbArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
