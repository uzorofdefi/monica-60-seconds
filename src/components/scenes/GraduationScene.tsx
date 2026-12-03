
"use client";

import { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import StudentCharacter from "@/components/motion/StudentCharacter";

export default function GraduationScene() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const timer = window.setTimeout(() => {
      const colors = [
        "#009421",
        "#FFD438",
        "#F36B12",
        "#BCE5CD",
        "#FFF3D3",
      ];

      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.65 },
        colors,
        disableForReducedMotion: true,
      });

      confetti({
        particleCount: 65,
        angle: 60,
        spread: 70,
        origin: { x: 0, y: 0.7 },
        colors,
        disableForReducedMotion: true,
      });

      confetti({
        particleCount: 65,
        angle: 120,
        spread: 70,
        origin: { x: 1, y: 0.7 },
        colors,
        disableForReducedMotion: true,
      });
    }, 600);

    return () => {
      window.clearTimeout(timer);
      confetti.reset();
    };
  }, [reduced]);

  return (
    <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2">
      <div className="relative">
        <StudentCharacter mood="graduated" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.8 }}
        className="text-center md:text-left"
      >
        <span className="inline-block rounded-full bg-[#009421] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white">
          The unexpected ending
        </span>

        <h1 className="mt-6 text-[clamp(65px,11vw,150px)] font-black leading-[0.85] tracking-[-0.07em]">
          I made it.
        </h1>

        <p className="mt-6 text-3xl font-black text-[#006B19] md:text-5xl">
          One minute.
          <br />
          An entire year saved.
        </p>

        <p className="mt-6 max-w-lg text-lg leading-relaxed">
          To someone else, it was just a crypto transaction.
          To me, it was the difference between graduating
          and spending another year in school.
        </p>

        <div className="mt-8 inline-block rounded-2xl bg-[#0D2B17] px-6 py-4 text-xl font-bold text-[#FFD438]">
          Life moves. Money should too.
        </div>
      </motion.div>
    </div>
  );
}
