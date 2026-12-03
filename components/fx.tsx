"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, animate } from "motion/react";

/* ---------- Intro loader ---------- */
export function Loader() {
  const [done, setDone] = useState(false);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (sessionStorage.getItem("intro-seen")) {
      setDone(true);
      return;
    }
    document.documentElement.style.overflow = "hidden";
    const c = animate(0, 100, { duration: 1.6, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)) });
    const t = setTimeout(() => {
      setDone(true);
      sessionStorage.setItem("intro-seen", "1");
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new Event("intro-done"));
    }, 2100);
    return () => {
      c.stop();
      clearTimeout(t);
      document.documentElement.style.overflow = "";
    };
  }, []);
  const name = "TEJASWI";
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex overflow-hidden text-6xl font-bold tracking-tight md:text-9xl">
            {name.split("").map((ch, i) => (
              <motion.span
                key={i}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={i === 3 ? "text-lime" : ""}
              >
                {ch}
              </motion.span>
            ))}
          </div>
          <div className="mt-8 h-1 w-56 overflow-hidden rounded-full bg-ink-3">
            <motion.div className="h-full bg-lime" style={{ width: `${n}%` }} />
          </div>
          <p className="mt-4 font-mono text-sm text-mute">loading portfolio · {n}%</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------- Custom cursor ---------- */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 300, damping: 28, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 300, damping: 28, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as HTMLElement).closest("a,button,input,textarea,[data-cursor]") as HTMLElement | null;
      setHover(!!t);
      setLabel(t?.dataset.cursor ?? "");
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;
  return (
    <>
      <motion.div className="pointer-events-none fixed left-0 top-0 z-[90] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime" style={{ x, y }} />
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[89] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-lime/70 font-mono text-[10px] font-bold uppercase text-ink mix-blend-difference"
        style={{ x: rx, y: ry }}
        animate={{ width: label ? 84 : hover ? 56 : 32, height: label ? 84 : hover ? 56 : 32, backgroundColor: label ? "#d7f75b" : "rgba(215,247,91,0)" }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        {label}
      </motion.div>
    </>
  );
}

/* ---------- Scroll progress ---------- */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-lime via-violet to-pink" style={{ scaleX }} />;
}

/* ---------- Magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className}`}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Word-by-word reveal ---------- */
export function SplitText({ text, className = "", delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 6 }}
            whileInView={{ y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: delay + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ---------- Scramble text on hover/appear ---------- */
const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";
export function Scramble({ text, className = "" }: { text: string; className?: string }) {
  const [out, setOut] = useState(text);
  const run = () => {
    let frame = 0;
    const total = text.length * 3;
    const id = setInterval(() => {
      frame++;
      setOut(
        text
          .split("")
          .map((c, i) => (c === " " ? " " : i < frame / 3 ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join("")
      );
      if (frame >= total) clearInterval(id);
    }, 28);
  };
  return (
    <motion.span className={className} onViewportEnter={run} onMouseEnter={run} viewport={{ once: true }}>
      {out}
    </motion.span>
  );
}

/* ---------- Ambient background ---------- */
export function Ambient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-40 top-[10%] h-[500px] w-[500px] rounded-full bg-violet/20 blur-[140px]"
        animate={{ x: [0, 120, 0], y: [0, 80, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-40 top-[45%] h-[420px] w-[420px] rounded-full bg-lime/10 blur-[140px]"
        animate={{ x: [0, -100, 0], y: [0, -60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-10%] left-[30%] h-[420px] w-[420px] rounded-full bg-pink/10 blur-[140px]"
        animate={{ x: [0, 80, 0], y: [0, -40, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="noise absolute inset-0 opacity-[0.035]" />
    </div>
  );
}
