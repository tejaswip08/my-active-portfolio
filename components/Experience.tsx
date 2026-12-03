"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Briefcase, Check } from "lucide-react";
import { experience } from "@/lib/data";
import { Reveal, SectionTitle, Chip } from "./ui";

export default function Experience() {
  const listRef = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 80%", "end 60%"] });
  const line = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  return (
    <section id="experience" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="experience" title="Where I ship" accent="for a living." accentClass="text-violet" />

        {experience.map((job) => (
          <div key={job.company} className="relative grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <Reveal>
              <div className="sticky top-28 rounded-3xl border border-line bg-ink-2 p-8">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet text-white">
                  <Briefcase />
                </div>
                <p className="font-mono text-sm text-lime">{job.period}</p>
                <h3 className="mt-2 text-3xl font-bold">{job.role}</h3>
                <p className="mt-1 text-lg text-white/80">{job.company}</p>
                <p className="mt-1 text-sm text-mute">{job.place}</p>

                <div className="mt-8 rounded-2xl bg-ink-3 p-5">
                  <p className="font-mono text-xs text-pink">featured project</p>
                  <h4 className="mt-1 text-xl font-semibold">{job.highlight.title}</h4>
                  <p className="mt-2 text-sm text-mute">{job.highlight.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {job.highlight.stack.map((s) => (
                      <Chip key={s}>{s}</Chip>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <ul ref={listRef} className="relative space-y-4 pl-6">
              <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-0.5 rounded-full bg-line" />
              <motion.span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-0.5 origin-top rounded-full bg-gradient-to-b from-lime via-violet to-pink" style={{ scaleY: line }} />
              {job.points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  whileHover={{ x: 8 }}
                  className="flex gap-4 rounded-2xl border border-line bg-ink-2/60 p-5"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span className="text-white/85">{p}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
