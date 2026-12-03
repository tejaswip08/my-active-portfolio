"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, animate, type MotionValue } from "motion/react";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile, stats } from "@/lib/data";
import { Sparkle, Burst } from "./ui";
import { Magnetic } from "./fx";

function RoleRotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.3em] items-start overflow-hidden pb-1 align-bottom leading-[1.2]">
      <AnimatePresence mode="wait">
        <motion.span
          key={profile.roles[i]}
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="block whitespace-nowrap text-violet"
        >
          {profile.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Counter({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const c = animate(0, value, { duration: 1.6, delay: 0.6, ease: "easeOut", onUpdate: setV });
    return () => c.stop();
  }, [value]);
  return (
    <>
      {v.toFixed(decimals)}
      {suffix}
    </>
  );
}

const floaters = [
  { label: "</>", className: "left-[-6%] top-[8%] bg-lime text-ink", depth: 30, delay: 0 },
  { label: "React", className: "right-[-8%] top-[4%] bg-ink-2 text-sky border border-line", depth: 45, delay: 0.4 },
  { label: "Vue", className: "right-[-4%] bottom-[30%] bg-ink-2 text-lime border border-line", depth: 25, delay: 0.8 },
  { label: "React Native", className: "left-[-10%] bottom-[18%] bg-pink text-ink", depth: 40, delay: 1.2 },
  { label: "Next.js", className: "left-[30%] bottom-[-5%] bg-ink-2 text-white border border-line", depth: 20, delay: 0.6 },
];

function Floater({ f, sx, sy }: { f: (typeof floaters)[number]; sx: MotionValue<number>; sy: MotionValue<number> }) {
  const x = useTransform(sx, [-0.5, 0.5], [-f.depth, f.depth]);
  const y = useTransform(sy, [-0.5, 0.5], [-f.depth, f.depth]);
  return (
    <motion.span
      className={`absolute rounded-2xl px-4 py-2 font-mono text-sm font-semibold shadow-lg ${f.className}`}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8 + f.delay * 0.5, type: "spring" }}
    >
      <motion.span className="block" animate={{ y: [0, -8, 0] }} transition={{ duration: 3 + f.delay, repeat: Infinity, ease: "easeInOut" }}>
        {f.label}
      </motion.span>
    </motion.span>
  );
}

export default function Hero() {
  const [run, setRun] = useState(0);
  useEffect(() => {
    const replay = () => setRun((r) => r + 1);
    window.addEventListener("intro-done", replay);
    return () => window.removeEventListener("intro-done", replay);
  }, []);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const rotX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const rotY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  return (
    <section
      key={run}
      id="top"
      className="relative overflow-hidden px-6 pb-20 pt-36 md:pt-44"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
    >
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <motion.div
        className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full bg-violet/25 blur-[120px]"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-ink-2 px-3 py-1.5 text-sm text-mute"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
            </span>
            Open to frontend roles
            <span className="text-line">|</span>
            <MapPin size={14} /> {profile.location}
          </motion.div>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            {["Hi, I'm", "Tejaswi"].map((w, idx) => (
              <motion.span
                key={w}
                className="block"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + idx * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                {idx === 1 ? (
                  <>
                    {w.split("").map((ch, k) => (
                      <motion.span key={k} className="inline-block" whileHover={{ y: -14, color: "#d7f75b", rotate: -6 }} transition={{ type: "spring", stiffness: 500, damping: 12 }}>
                        {ch}
                      </motion.span>
                    ))}{" "}
                    <span className="text-outline">P.</span>
                    <motion.span
                      className="ml-3 inline-block align-middle"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkle className="h-10 w-10 md:h-14 md:w-14" color="var(--color-lime)" />
                    </motion.span>
                  </>
                ) : (
                  w
                )}
              </motion.span>
            ))}
            <motion.span
              className="mt-2 block text-[26px] sm:text-4xl md:text-5xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45 }}
            >
              <RoleRotator />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-6 max-w-xl text-lg text-mute"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic><a href="#work" data-cursor="Go" className="group inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-ink transition-transform hover:scale-105">
              See my work <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
            </a></Magnetic>
            <Magnetic><a href={profile.resume} download data-cursor="PDF" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold transition-colors hover:border-pink hover:text-pink">
              <Download size={18} /> Download resume
            </a></Magnetic>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 + i * 0.08 }}>
                <div className="text-3xl font-bold">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs leading-snug text-mute">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ rotateX: rotX, rotateY: rotY, transformPerspective: 1000 }}
          className="relative mx-auto w-full max-w-md"
        >
          <motion.div
            className="absolute -right-10 -top-10 h-28 w-28"
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          >
            <Burst color="var(--color-pink)" className="h-full w-full" />
          </motion.div>
          <div className="absolute -bottom-8 -right-6 h-40 w-40 rounded-3xl border-2 border-dashed border-line" />

          <div className="relative overflow-hidden rounded-[28px] border border-line bg-violet p-3 shadow-2xl shadow-violet/30">
            <div className="flex items-center justify-between px-2 pb-3">
              <div className="flex gap-1.5">
                <span className="h-3 w-3 rounded-full bg-ink/40" />
                <span className="h-3 w-3 rounded-full bg-ink/40" />
                <span className="h-3 w-3 rounded-full bg-ink/40" />
              </div>
              <span className="rounded-full bg-ink/25 px-3 py-0.5 font-mono text-xs text-white/90">tejaswi.tsx</span>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image src="/hero.jpg" alt="Tejaswi P working at his desk" fill priority sizes="(max-width: 768px) 90vw, 448px" className="object-cover object-[60%_30%]" />
              <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-ink/90 to-transparent p-4 pb-10 font-mono text-xs text-lime">
                <span className="text-pink">const</span> me = {"{"} builds: <span className="text-white">&quot;things people click&quot;</span> {"}"}
                <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                  ▍
                </motion.span>
              </div>
            </div>
          </div>

          {floaters.map((f) => (
            <Floater key={f.label} f={f} sx={sx} sy={sy} />
          ))}

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.4 }}
            className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-line bg-ink-2 px-4 py-3 shadow-xl"
          >
            <span className="text-2xl">🏅</span>
            <div>
              <div className="text-sm font-semibold">Shortlisted</div>
              <div className="text-xs text-mute">RevenueCat Shipaton 2026</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
