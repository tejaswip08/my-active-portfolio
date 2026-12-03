import { marquee } from "@/lib/data";
import { Sparkle } from "./ui";

export default function Marquee() {
  const row = [...marquee, ...marquee];
  return (
    <div className="relative py-6">
    <div className="absolute inset-x-0 top-1/2 rotate-2 overflow-hidden border-y border-line bg-violet py-3 text-white opacity-90">
      <div className="flex w-max animate-marquee-rev gap-8">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 font-mono text-lg uppercase">
            {t} <span className="text-lime">✦</span>
          </span>
        ))}
      </div>
    </div>
    <div className="relative -rotate-1 overflow-hidden border-y border-line bg-lime py-4 text-ink">
      <div className="flex w-max animate-marquee gap-8">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-8 text-2xl font-bold uppercase tracking-tight md:text-3xl">
            {t}
            <Sparkle className="h-5 w-5" color="var(--color-ink)" />
          </span>
        ))}
      </div>
    </div>
    </div>
  );
}
