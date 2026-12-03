"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { hobbies, education, profile } from "@/lib/data";
import { Reveal, SectionTitle } from "./ui";

const speeds = [-60, 40, -30];

function Photo({ p, i, progress }: { p: (typeof photos)[number]; i: number; progress: MotionValue<number> }) {
  const y = useTransform(progress, [0, 1], [speeds[i], -speeds[i]]);
  return (
    <motion.div style={{ y }} className={`absolute ${p.className}`}>
      <motion.div
        data-cursor="Hi!"
        className="relative aspect-[4/5] overflow-hidden rounded-3xl border-4 border-ink-3 shadow-2xl"
        initial={{ opacity: 0, y: 60, scale: 0.85, rotate: -8 }}
        whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.06, rotate: i % 2 ? 3 : -3, zIndex: 10 }}
      >
        <Image src={p.src} alt={p.alt} fill sizes="(max-width: 768px) 60vw, 320px" className={`object-cover transition-transform duration-700 hover:scale-110 ${p.pos}`} />
      </motion.div>
    </motion.div>
  );
}

const photos = [
  { src: "/about-1.jpg", alt: "Tejaswi on a rooftop café at sunset", className: "left-0 top-0 w-[58%] rotate-[-4deg]", pos: "object-[50%_45%]" },
  { src: "/about-2.jpg", alt: "Tejaswi in a palace courtyard", className: "right-0 top-[12%] w-[46%] rotate-[5deg]", pos: "object-[50%_30%]" },
  { src: "/about-3.jpg", alt: "Tejaswi looking over the hills", className: "left-[20%] bottom-0 w-[44%] rotate-[2deg]", pos: "object-[60%_40%]" },
];

export default function About() {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  return (
    <section id="about" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="about me" title="I build interfaces" accent="people love to use." />

        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div ref={photoRef} className="relative h-[460px] sm:h-[540px]">
            {photos.map((p, i) => (
              <Photo key={p.src} p={p} i={i} progress={scrollYProgress} />
            ))}
          </div>

          <div>
            <Reveal>
              <p className="text-xl leading-relaxed text-white/90">
                I&apos;m a frontend engineer at <span className="text-lime">Mobil80 Solutions</span> in Bengaluru, where I build
                enterprise Vue.js and GraphQL apps for clients. Outside work I ship hackathon projects — a{" "}
                <span className="text-pink">3D vampire tab manager</span>, <span className="text-violet">voice-driven horror stories</span> for Alexa+, a{" "}
                <span className="text-sky">stealth game</span> inside Reddit, and <span className="text-lime">CodeBridge</span> — my first React Native app, built
                for a hackathon, that my own company now uses every day. Picking up React Native showed me how far my React skills
                carry over to mobile.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 text-mute">
                I care about performance, accessibility and clean code — and about the little details that make people smile when they
                use what I build.
              </p>
            </Reveal>

            <Reveal delay={0.2} className="mt-8">
              <p className="mb-3 font-mono text-sm text-mute">when I&apos;m not coding</p>
              <div className="flex flex-wrap gap-2">
                {hobbies.map((h) => (
                  <motion.span
                    key={h.label}
                    whileHover={{ y: -4, rotate: -2 }}
                    className="rounded-full border border-line bg-ink-2 px-4 py-2 text-sm"
                  >
                    {h.emoji} {h.label}
                  </motion.span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.3} className="mt-10">
              <p className="mb-3 font-mono text-sm text-mute">education</p>
              <ul className="space-y-3">
                {education.map((e) => (
                  <li key={e.school} className="flex flex-col justify-between gap-1 rounded-2xl border border-line bg-ink-2 p-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="font-semibold">{e.degree}</div>
                      <div className="text-sm text-mute">{e.school}</div>
                    </div>
                    <span className="font-mono text-xs text-lime">{e.period}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.35} className="mt-8">
              <a href={`mailto:${profile.email}`} className="font-mono text-sm text-lime underline-offset-4 hover:underline">
                {profile.email}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
