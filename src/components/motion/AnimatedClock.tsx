
"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function AnimatedClock() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[360px]"
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: reducedMotion ? 0 : 1.2 }}
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "repeating-conic-gradient(#FFD438 0deg 10deg, transparent 10deg 30deg)",
        }}
        animate={{ rotate: reducedMotion ? 0 : 360 }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="absolute inset-[12%] rounded-full bg-[#FFD438] shadow-[0_18px_0_#006b19]">
        <svg
          viewBox="0 0 240 240"
          className="h-full w-full"
          aria-hidden="true"
        >
          <circle
            cx="120"
            cy="120"
            r="104"
            fill="none"
            stroke="#0D2B17"
            strokeWidth="3"
          />

          {Array.from({ length: 60 }, (_, i) => (
            <line
              key={i}
              x1="120"
              y1="20"
              x2="120"
              y2={i % 5 === 0 ? "35" : "26"}
              stroke="#0D2B17"
              strokeWidth={i % 5 === 0 ? 4 : 1.5}
              transform={`rotate(${i * 6} 120 120)`}
            />
          ))}

          <line
            x1="120"
            y1="120"
            x2="120"
            y2="63"
            stroke="#0D2B17"
            strokeWidth="9"
            strokeLinecap="round"
          />

          <motion.g
            style={{ originX: "120px", originY: "120px" }}
            animate={{ rotate: reducedMotion ? 0 : 360 }}
            transition={{
              duration: 60,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <line
              x1="120"
              y1="140"
              x2="120"
              y2="37"
              stroke="#F36B12"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </motion.g>

          <circle cx="120" cy="120" r="10" fill="#0D2B17" />
        </svg>
      </div>

      <motion.div
        className="absolute -right-2 top-6 rounded-2xl bg-[#BCE5CD] px-5 py-3 text-2xl font-black text-[#0D2B17] shadow-lg"
        animate={{
          y: reducedMotion ? 0 : [0, -12, 0],
          rotate: reducedMotion ? 0 : [-8, 2, -8],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        60 SEC.
      </motion.div>

      <motion.div
        className="absolute -left-3 bottom-5 rounded-2xl bg-[#F36B12] px-5 py-3 text-xl font-black text-[#0D2B17]"
        animate={{
          y: reducedMotion ? 0 : [0, 12, 0],
          rotate: reducedMotion ? 0 : [6, -3, 6],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        Every second matters.
      </motion.div>
    </motion.div>
  );
}
