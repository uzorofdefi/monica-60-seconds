
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2, GraduationCap, Coffee, BookOpen } from "lucide-react";
import StudentCharacter from "@/components/motion/StudentCharacter";

export default function StudentScene() {
  const reduced = useReducedMotion();

  return (
    <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, x: reduced ? 0 : -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: reduced ? 0 : 0.8 }}
        className="text-left"
      >
        <span className="mb-5 inline-block rounded-full bg-[#009421] px-4 py-2 text-xs font-bold uppercase tracking-widest text-white">
          Chapter 01 — The dream
        </span>

        <h1 className="text-[clamp(50px,8vw,110px)] font-black leading-[0.9] tracking-[-0.06em]">
          Five years.
          <span className="block text-[#009421]">
            One dream.
          </span>
        </h1>

        <p className="mt-6 max-w-md text-xl leading-relaxed">
          A final-year student by day.
          A freelance developer by night.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <div className="flex items-center gap-2 rounded-xl bg-[#BCE5CD] px-4 py-3 font-bold">
            <GraduationCap size={20} />
            Final year
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-[#FFD438] px-4 py-3 font-bold">
            <Code2 size={20} />
            Freelance developer
          </div>
        </div>
      </motion.div>

      <div className="relative">
        <motion.div
          className="absolute left-0 top-12 z-10 rounded-2xl bg-[#FFD438] p-4 shadow-lg"
          animate={{ y: reduced ? 0 : [0, -14, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Coffee size={32} />
        </motion.div>

        <motion.div
          className="absolute right-0 top-24 z-10 rounded-2xl bg-[#009421] p-4 text-white shadow-lg"
          animate={{
            y: reduced ? 0 : [0, 14, 0],
            rotate: reduced ? 0 : [-8, 8, -8],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <BookOpen size={32} />
        </motion.div>

        <StudentCharacter mood="working" />

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 0.6 }}
          className="mx-auto -mt-4 w-fit rounded-2xl bg-[#0D2B17] px-6 py-4 text-center text-[#BCE5CD]"
        >
          <p className="font-mono text-xs text-[#FFD438]">
            ~/freelance-project
          </p>
          <p className="mt-1 font-mono text-sm">
            ✓ Project delivered successfully
          </p>
        </motion.div>
      </div>
    </div>
  );
}
