"use client";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project, profile } from "@/lib/data";
import { SectionTitle, Chip, Icons } from "./ui";

const accent: Record<Project["accent"], { bg: string; text: string; glow: string; ring: string }> = {
  lime: { bg: "bg-lime", text: "text-lime", ring: "ring-lime/60", glow: "group-hover:shadow-lime/20" },
  violet: { bg: "bg-violet", text: "text-violet", ring: "ring-violet/60", glow: "group-hover:shadow-violet/25" },
  pink: { bg: "bg-pink", text: "text-pink", ring: "ring-pink/60", glow: "group-hover:shadow-pink/20" },
  sky: { bg: "bg-sky", text: "text-sky", ring: "ring-sky/60", glow: "group-hover:shadow-sky/20" },
};

function Card({ p, i }: { p: Project; i: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 15 });
  const a = accent[p.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (i % 2) * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
      className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-line bg-ink-2 p-7 shadow-2xl shadow-transparent transition-shadow md:p-9 ${a.glow} ${
        p.featured ? "md:col-span-2" : ""
      }`}
    >
      <div className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40 ${a.bg}`} />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <motion.span
            whileHover={{ rotate: 12, scale: 1.12 }}
            transition={{ type: "spring", stiffness: 400, damping: 12 }}
            className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-ink-3 ring-2 ring-offset-2 ring-offset-ink-2 ${a.ring}`}
          >
            <Image src={p.logo} alt={`${p.name} logo`} fill sizes="64px" className="object-cover" />
          </motion.span>
          <div>
            <h3 className="text-2xl font-bold md:text-3xl">{p.name}</h3>
            <p className={`font-mono text-xs ${a.text}`}>{p.event}</p>
          </div>
        </div>
        {p.badge && (
          <motion.span
            initial={{ scale: 0, rotate: -10 }}
            whileInView={{ scale: 1, rotate: -3 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.4 }}
            className="rounded-full bg-lime px-4 py-1.5 text-sm font-semibold text-ink"
          >
            🏅 {p.badge}
          </motion.span>
        )}
      </div>

      <p className="relative mt-6 text-xl font-semibold">{p.tagline}</p>
      <p className={`relative mt-3 text-mute ${p.featured ? "max-w-3xl" : ""}`}>{p.description}</p>

      <div className="relative mt-6 flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>

      <div className="relative mt-auto flex flex-wrap gap-3 pt-8">
        {p.video && (
          <a
            href={`https://www.youtube.com/watch?v=${p.video}`}
            target="_blank"
            rel="noreferrer"
            data-cursor="Play"
            className="group/yt inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-transform hover:scale-105"
          >
            <Icons.youtube className="h-4 w-5 transition-transform group-hover/yt:scale-125" /> Watch demo
          </a>
        )}
        {p.links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            data-cursor="Open"
            className="group/link inline-flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-white"
          >
            {l.label}
            <ArrowUpRight size={15} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
        ))}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle kicker="selected work" title="Hackathon builds &" accent="shipped apps." accentClass="text-pink" />
          <a
            href={profile.links.devpost}
            target="_blank"
            rel="noreferrer"
            className="mb-12 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm hover:border-lime hover:text-lime"
          >
            <Icons.devpost className="h-4 w-4" /> 5 hackathons on Devpost <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Card key={p.name} p={p} i={i} />
          ))}
          <motion.a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] border-2 border-dashed border-line p-9 transition-colors hover:border-lime"
          >
            <Icons.github className="h-12 w-12 text-mute transition-colors group-hover:text-lime" />
            <div>
              <p className="text-3xl font-bold">More on GitHub</p>
              <p className="mt-2 text-mute">Client work, experiments and everything in between — 875+ contributions this year.</p>
              <span className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-lime">
                github.com/tejaswip08 <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
              </span>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
