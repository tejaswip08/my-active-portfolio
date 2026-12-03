"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Copy, Check, Send, ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";
import { Icons, Burst, Reveal } from "./ui";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(`Hi Tejaswi, I'm ${name}.\n\n${msg}`);
    window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, "_blank");
  };

  const socials = [
    { label: "GitHub", href: profile.links.github, Icon: Icons.github },
    { label: "LinkedIn", href: profile.links.linkedin, Icon: Icons.linkedin },
    { label: "Devpost", href: profile.links.devpost, Icon: Icons.devpost },
  ];

  return (
    <section id="contact" className="scroll-mt-24 px-6 pb-10 pt-28">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-lime p-8 text-ink md:p-14">
        <motion.div className="absolute -right-16 -top-16 h-56 w-56 opacity-90" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}>
          <Burst color="var(--color-violet)" className="h-full w-full" />
        </motion.div>

        <div className="relative grid gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm">{"// let's talk"}</p>
            <h2 className="mt-3 text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
              Got an idea?
              <br />
              Let&apos;s build it.
            </h2>
            <p className="mt-6 max-w-md text-ink/75">
              I&apos;m open to frontend and React Native roles, freelance work and hackathon collabs. My inbox is always open.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-lime transition-transform hover:scale-105">
                <Mail size={18} /> {profile.email}
              </a>
              <button onClick={copy} className="inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink transition-colors hover:bg-ink hover:text-lime" aria-label="Copy email">
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>

            <div className="mt-8 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4, rotate: -6 }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-lime"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <Reveal>
            <form onSubmit={sendWhatsApp} className="rounded-3xl bg-ink p-6 text-white md:p-8">
              <p className="text-lg font-semibold">Quick message on WhatsApp</p>
              <p className="mt-1 text-sm text-mute">Opens WhatsApp with your message ready to send.</p>
              <label className="mt-6 block text-sm text-mute">
                Your name
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-xl border border-line bg-ink-2 px-4 py-3 text-white outline-none transition-colors focus:border-lime"
                  placeholder="Jane from Acme"
                />
              </label>
              <label className="mt-4 block text-sm text-mute">
                Message
                <textarea
                  required
                  rows={4}
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="mt-2 w-full resize-none rounded-xl border border-line bg-ink-2 px-4 py-3 text-white outline-none transition-colors focus:border-lime"
                  placeholder="We'd love to chat about a frontend role…"
                />
              </label>
              <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-ink transition-transform hover:scale-[1.02]">
                <Send size={17} /> Send on WhatsApp
              </button>
            </form>
          </Reveal>
        </div>
      </div>

      <footer className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-mute sm:flex-row">
        <p>© {new Date().getFullYear()} Tejaswi P · Built with Next.js, Tailwind &amp; Motion</p>
        <a href="#top" className="inline-flex items-center gap-1 hover:text-lime">
          Back to top <ArrowUp size={15} />
        </a>
      </footer>
    </section>
  );
}
