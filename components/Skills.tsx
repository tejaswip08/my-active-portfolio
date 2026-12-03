"use client";
import { motion } from "motion/react";
import { skills } from "@/lib/data";
import { SectionTitle } from "./ui";

const colors = ["bg-lime text-ink", "bg-violet text-white", "bg-pink text-ink", "bg-sky text-ink", "bg-ink-3 text-white"];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="toolbox" title="The stack I" accent="reach for." accentClass="text-sky" />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, gi) => (
            <motion.div
              key={g.group}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.08 }}
              className={`rounded-3xl border border-line bg-ink-2 p-7 ${gi === skills.length - 1 ? "lg:col-span-2" : ""}`}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className={`h-3 w-3 rounded-full ${colors[gi % colors.length].split(" ")[0]}`} />
                <h3 className="text-lg font-semibold">{g.group}</h3>
              </div>
              {g.note && <p className="-mt-2 mb-4 text-sm text-mute">{g.note}</p>}
              <div className="flex flex-wrap gap-2">
                {g.items.map((s, i) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: gi * 0.08 + i * 0.04 }}
                    whileHover={{ y: -4, scale: 1.06 }}
                    className={`cursor-default rounded-xl px-3.5 py-2 text-sm font-medium ${i === 0 ? colors[gi % colors.length] : "border border-line bg-ink-3 text-white/85"}`}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
