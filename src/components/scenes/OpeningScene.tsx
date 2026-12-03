
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Headphones, Volume2, VolumeX } from "lucide-react";
import MotionBackground from "@/components/motion/MotionBackground";
import AnimatedClock from "@/components/motion/AnimatedClock";

interface OpeningSceneProps {
  onStart: (sound: boolean) => void;
}

export default function OpeningScene({
  onStart,
}: OpeningSceneProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0D2B17] text-[#FFF3D3]">
      <MotionBackground />

      <header className="relative z-10 flex items-center justify-between px-6 py-7 md:px-14">
        <span className="text-3xl font-black tracking-tight text-[#BCE5CD]">
          monica.
        </span>

        <span className="max-w-[150px] text-right text-[10px] font-bold uppercase tracking-[0.18em] text-[#BCE5CD] md:max-w-none md:text-xs">
          The Art of the Unexpected
        </span>
      </header>

      <main className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-6 py-10 md:grid-cols-2 md:px-14">
        <motion.div
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 35,
          }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.9 }}
        >
          <div className="mb-6 inline-flex rounded-full border border-[#BCE5CD]/40 px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#BCE5CD]">
            An interactive short story
          </div>

          <h1 className="font-black leading-[0.82] tracking-[-0.075em] text-[#FFD438]">
            <span className="block text-[clamp(100px,17vw,220px)]">
              60
            </span>
            <span className="block text-[clamp(45px,7vw,95px)]">
              SECONDS.
            </span>
          </h1>

          <h2 className="mt-7 max-w-xl text-3xl font-bold leading-tight md:text-5xl">
            The Year That Almost Slipped Away.
          </h2>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-[#BCE5CD]">
            Five years of hard work. Twenty minutes of uncertainty.
            One minute that changed everything.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:max-w-sm">
            <motion.button
              whileHover={reducedMotion ? undefined : { scale: 1.03 }}
              whileTap={reducedMotion ? undefined : { scale: 0.97 }}
              onClick={() => onStart(true)}
              className="flex items-center justify-between rounded-2xl bg-[#FFD438] px-6 py-5 font-bold text-[#0D2B17]"
            >
              <span className="flex items-center gap-3">
                <Volume2 size={21} />
                Begin with sound
              </span>
              <ArrowRight size={22} />
            </motion.button>

            <button
              onClick={() => onStart(false)}
              className="flex items-center justify-center gap-3 rounded-2xl border border-[#BCE5CD]/30 px-6 py-4 font-medium text-[#BCE5CD] transition-colors hover:bg-white/10"
            >
              <VolumeX size={19} />
              Continue without sound
            </button>
          </div>

          <div className="mt-5 flex items-center gap-2 text-sm text-[#BCE5CD]/80">
            <Headphones size={16} />
            Best experienced with headphones.
          </div>
        </motion.div>

        <div className="px-5 py-8 md:px-0">
          <AnimatedClock />
        </div>
      </main>

      <footer className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-[#BCE5CD]/70 md:px-14">
        <span>Monica Creator Challenge · Season 1</span>
        <span>Created by Uzor</span>
      </footer>
    </section>
  );
}
