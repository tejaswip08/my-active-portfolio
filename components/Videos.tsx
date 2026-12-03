"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/lib/data";
import { SectionTitle, Icons } from "./ui";

function Player({ id, title, event, logo, i }: { id: string; title: string; event: string; logo: string; i: number }) {
  const [play, setPlay] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: i % 2 ? 2 : -2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative aspect-video overflow-hidden rounded-[24px] border border-line bg-ink-2">
        <AnimatePresence mode="wait">
          {play ? (
            <motion.iframe
              key="iframe"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={`${title} demo video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <motion.button
              key="thumb"
              exit={{ opacity: 0, scale: 1.05 }}
              onClick={() => setPlay(true)}
              data-cursor="Play"
              className="absolute inset-0 h-full w-full"
              aria-label={`Play ${title} demo video`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
              <motion.span
                className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                whileHover={{ scale: 1.15 }}
              >
                <motion.span
                  className="absolute h-24 w-24 rounded-full bg-[#FF0000]/30"
                  animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                />
                <Icons.youtube className="relative h-14 w-20 drop-shadow-2xl" />
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} alt="" className="h-10 w-10 rounded-xl object-cover" />
          <div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="font-mono text-xs text-mute">{event}</p>
          </div>
        </div>
        <a
          href={`https://www.youtube.com/watch?v=${id}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-[#FF0000]"
        >
          <Icons.youtube className="h-4 w-5" /> YouTube
        </a>
      </div>
    </motion.div>
  );
}

export default function Videos() {
  const vids = projects.filter((p) => p.video);
  return (
    <section id="videos" className="scroll-mt-24 px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle kicker="demo videos" title="See them" accent="in action." accentClass="text-[#FF4d4d]" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {vids.map((p, i) => (
            <Player key={p.video} id={p.video!} title={p.name} event={p.event} logo={p.logo} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
