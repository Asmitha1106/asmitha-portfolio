import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  TbMail,
  TbPhone,
  TbBrandGithub,
  TbBrandLinkedin,
  TbMapPin,
  TbSend,
  TbCheck,
} from "react-icons/tb";
import SectionHeading from "./SectionHeading";
import { profile } from "../data";

const contactInfo = [
  { icon: TbMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: TbPhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: TbBrandGithub, label: "GitHub", value: "github.com/asmitha", href: profile.github },
  { icon: TbBrandLinkedin, label: "LinkedIn", value: "linkedin.com/in/asmitha", href: profile.linkedin },
  { icon: TbMapPin, label: "Location", value: profile.location, href: null },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.message.trim()) next.message = "Please add a short message.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("sending");
    // Simulated send — wire this up to EmailJS, Formspree, or your own
    // backend endpoint to make it fully live.
    setTimeout(() => {
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 500);
    }, 1200);
  }

  return (
    <section id="contact" className="relative py-28 px-5 md:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          subtitle="Open to internships, collaborations, and roles in AI/ML and full stack development."
        />

        <div className="grid md:grid-cols-[0.9fr,1.1fr] gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-4"
          >
            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <div className="glass rounded-2xl p-5 flex items-center gap-4 shadow-glass hover:-translate-y-1 transition-transform duration-300">
                  <span className="grid place-items-center w-11 h-11 rounded-xl glass-strong text-cyan shrink-0">
                    <Icon size={19} />
                  </span>
                  <span className="min-w-0">
                    <p className="text-xs font-mono text-muted">{item.label}</p>
                    <p className="text-sm font-medium truncate">{item.value}</p>
                  </span>
                </div>
              );
              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label}>{content}</div>
              );
            })}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            onSubmit={handleSubmit}
            noValidate
            className="glass rounded-3xl p-6 sm:p-8 shadow-glass flex flex-col gap-5"
          >
            <div>
              <label htmlFor="name" className="block text-xs font-mono text-muted mb-2">
                Name
              </label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm placeholder:text-muted/60 focus:border-cyan outline-none transition-colors"
              />
              {errors.name && <p className="mt-1.5 text-xs text-amber">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-mono text-muted mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm placeholder:text-muted/60 focus:border-cyan outline-none transition-colors"
              />
              {errors.email && <p className="mt-1.5 text-xs text-amber">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono text-muted mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm placeholder:text-muted/60 focus:border-cyan outline-none transition-colors resize-none"
              />
              {errors.message && <p className="mt-1.5 text-xs text-amber">{errors.message}</p>}
            </div>

            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
              whileTap={{ scale: 0.98 }}
              className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet to-cyan font-medium text-sm text-white shadow-glow hover:shadow-glow-cyan transition-shadow disabled:opacity-70"
            >
              {status === "sending" && "Sending..."}
              {status === "sent" && (
                <>
                  <TbCheck size={17} /> Message Sent
                </>
              )}
              {status === "idle" && (
                <>
                  <TbSend size={16} /> Send Message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
