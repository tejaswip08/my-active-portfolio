"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Download } from "lucide-react";
import { profile } from "@/lib/data";
import { Magnetic } from "./fx";

const links = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "videos", label: "Videos" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 300) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-colors ${
          scrolled ? "border-line bg-ink/80 backdrop-blur-md" : "border-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2 font-bold">
          <span className="relative inline-flex h-6 w-11 items-center rounded-full border-2 border-lime px-0.5">
            <motion.span
              className="h-4 w-4 rounded-full bg-lime"
              animate={{ x: scrolled ? 20 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            />
          </span>
          <span>tejaswi<span className="text-lime">.dev</span></span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="relative px-4 py-2 text-sm text-mute transition-colors hover:text-white">
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ink-3" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
                )}
                <span className={`relative ${active === l.id ? "text-white" : ""}`}>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <Magnetic className="hidden md:inline-block"><a
          href={profile.resume}
          download
          className="hidden items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink transition-transform hover:scale-105 md:inline-flex"
        >
          <Download size={16} /> Resume
        </a></Magnetic>

        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-line bg-ink-2 p-4 md:hidden"
          >
            {links.map((l) => (
              <li key={l.id}>
                <a onClick={() => setOpen(false)} href={`#${l.id}`} className="block rounded-xl px-4 py-3 hover:bg-ink-3">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.resume} download className="mt-2 block rounded-xl bg-lime px-4 py-3 text-center font-semibold text-ink">
                Download resume
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
