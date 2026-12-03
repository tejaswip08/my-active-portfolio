"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Copy, Check, Send, ArrowUp, MessageCircle } from "lucide-react";
import { profile } from "@/lib/data";
import { Icons, Burst, Reveal } from "./ui";
import { Magnetic, SplitText } from "./fx";

type Mode = "whatsapp" | "email";

const modes: { id: Mode; label: string; Icon: typeof Mail }[] = [
  { id: "whatsapp", label: "WhatsApp", Icon: MessageCircle },
  { id: "email", label: "Email", Icon: Mail },
];

export default function Contact() {
  const [mode, setMode] = useState<Mode>("whatsapp");
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "whatsapp") {
      const text = encodeURIComponent(`Hi Tejaswi, I'm ${name}.\n\n${msg}`);
      window.open(`https://wa.me/${profile.whatsapp}?text=${text}`, "_blank");
    } else {
      const s = encodeURIComponent(subject || `Hello from ${name}`);
      const b = encodeURIComponent(`Hi Tejaswi,\n\n${msg}\n\n— ${name}`);
      window.location.href = `mailto:${profile.email}?subject=${s}&body=${b}`;
    }
    setSent(true);
    setTimeout(() => setSent(false), 2500);
  };

  const socials = [
    { label: "GitHub", href: profile.links.github, Icon: Icons.github },
    { label: "LinkedIn", href: profile.links.linkedin, Icon: Icons.linkedin },
    { label: "Devpost", href: profile.links.devpost, Icon: Icons.devpost },
  ];

  const input =
    "mt-2 w-full rounded-xl border border-line bg-ink-2 px-4 py-3 text-white outline-none transition-all focus:border-lime focus:shadow-[0_0_0_4px_rgba(215,247,91,0.12)]";

  return (
    <section id="contact" className="scroll-mt-24 px-6 pb-10 pt-28">
      <motion.div
        initial={{ clipPath: "inset(10% 10% 10% 10% round 36px)", opacity: 0 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 36px)", opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-6xl overflow-hidden rounded-[36px] bg-lime p-8 text-ink md:p-14"
      >
        <motion.div className="absolute -right-16 -top-16 h-56 w-56 opacity-90" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}>
          <Burst color="var(--color-violet)" className="h-full w-full" />
        </motion.div>
        <motion.div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full border-[28px] border-ink/10" animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 6, repeat: Infinity }} />

        <div className="relative grid gap-12 lg:grid-cols-2">
          <div>
            <p className="font-mono text-sm">{"// let's talk"}</p>
            <h2 className="mt-3 text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
              <SplitText text="Got an idea?" />
              <br />
              <SplitText text="Let's build it." delay={0.2} />
            </h2>
            <p className="mt-6 max-w-md text-ink/75">
              I&apos;m open to frontend and React Native roles, freelance work and hackathon collabs. Pick WhatsApp or email — whatever&apos;s easier for you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a href={`mailto:${profile.email}`} data-cursor="Mail" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-semibold text-lime transition-transform hover:scale-105">
                  <Mail size={18} /> {profile.email}
                </a>
              </Magnetic>
              <Magnetic>
                <button onClick={copy} className="relative inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink transition-colors hover:bg-ink hover:text-lime" aria-label="Copy email">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={copied ? "y" : "n"} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }}>
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </motion.span>
                  </AnimatePresence>
                  <AnimatePresence>
                    {copied && (
                      <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: -34 }} exit={{ opacity: 0 }} className="absolute whitespace-nowrap rounded-full bg-ink px-2 py-1 text-xs text-lime">
                        Copied!
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </Magnetic>
            </div>

            <div className="mt-8 flex gap-3">
              {socials.map(({ label, href, Icon }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  whileHover={{ y: -6, rotate: -8, scale: 1.1 }}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-lime"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <Reveal>
            <form onSubmit={submit} className="rounded-3xl bg-ink p-6 text-white md:p-8">
              <p className="text-lg font-semibold">Send me a message</p>
              <p className="mt-1 text-sm text-mute">Choose how you&apos;d like to reach me.</p>

              <div className="relative mt-5 grid grid-cols-2 rounded-full border border-line bg-ink-2 p-1">
                {modes.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMode(id)}
                    className={`relative z-10 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-colors ${mode === id ? "text-ink" : "text-mute hover:text-white"}`}
                  >
                    {mode === id && <motion.span layoutId="contact-mode" className="absolute inset-0 -z-10 rounded-full bg-lime" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                    <Icon size={16} /> {label}
                  </button>
                ))}
              </div>

              <label className="mt-6 block text-sm text-mute">
                Your name
                <input required value={name} onChange={(e) => setName(e.target.value)} className={input} placeholder="Jane from Acme" />
              </label>

              <AnimatePresence initial={false}>
                {mode === "email" && (
                  <motion.label
                    initial={{ height: 0, opacity: 0, marginTop: 0 }}
                    animate={{ height: "auto", opacity: 1, marginTop: 16 }}
                    exit={{ height: 0, opacity: 0, marginTop: 0 }}
                    className="block overflow-hidden text-sm text-mute"
                  >
                    Subject
                    <input value={subject} onChange={(e) => setSubject(e.target.value)} className={input} placeholder="Frontend role at Acme" />
                  </motion.label>
                )}
              </AnimatePresence>

              <label className="mt-4 block text-sm text-mute">
                Message
                <textarea required rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} className={`${input} resize-none`} placeholder="We'd love to chat about a frontend role…" />
              </label>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.96 }}
                className="relative mt-5 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-lime px-6 py-3 font-semibold text-ink"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={sent ? "sent" : mode}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    className="inline-flex items-center gap-2"
                  >
                    {sent ? (
                      <>
                        <Check size={17} /> Opening {mode === "whatsapp" ? "WhatsApp" : "your mail app"}…
                      </>
                    ) : (
                      <>
                        <Send size={17} /> Send via {mode === "whatsapp" ? "WhatsApp" : "Email"}
                      </>
                    )}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <p className="mt-3 text-center text-xs text-mute">
                {mode === "whatsapp" ? "Opens WhatsApp with your message ready to send." : `Opens your mail app addressed to ${profile.email}.`}
              </p>
            </form>
          </Reveal>
        </div>
      </motion.div>

      <footer className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-mute sm:flex-row">
        <p>© {new Date().getFullYear()} Tejaswi P · Built with Next.js, Tailwind &amp; Motion</p>
        <a href="#top" className="group inline-flex items-center gap-1 hover:text-lime">
          Back to top <ArrowUp size={15} className="transition-transform group-hover:-translate-y-1" />
        </a>
      </footer>
    </section>
  );
}
