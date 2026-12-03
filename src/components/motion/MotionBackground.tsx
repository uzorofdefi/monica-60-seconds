
"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function MotionBackground() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Rotating Monica-inspired radial pattern */}
      <motion.div
        className="absolute -right-[350px] -top-[350px] h-[900px] w-[900px] rounded-full opacity-25"
        style={{
          background:
            "repeating-conic-gradient(from 0deg, #009421 0deg 15deg, transparent 15deg 30deg)",
        }}
        animate={{ rotate: reducedMotion ? 0 : 360 }}
        transition={{
          duration: 65,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating yellow ring */}
      <motion.div
        className="absolute -left-24 top-[25%] h-64 w-64 rounded-full border-[35px] border-[#FFD438] opacity-20"
        animate={{
          y: reducedMotion ? 0 : [0, -30, 0],
          rotate: reducedMotion ? 0 : [0, 15, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Organic green shape */}
      <motion.div
        className="absolute -bottom-40 -right-24 h-[420px] w-[420px] bg-[#009421] opacity-50"
        style={{ borderRadius: "45% 55% 65% 35%" }}
        animate={{
          rotate: reducedMotion ? 0 : [0, 25, 0],
          scale: reducedMotion ? 1 : [1, 1.12, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating decorative shapes */}
      {Array.from({ length: 8 }, (_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${8 + i * 12}%`,
            top: `${15 + ((i * 17) % 70)}%`,
            width: 8 + (i % 3) * 6,
            height: 8 + (i % 3) * 6,
            background: i % 2 ? "#FFD438" : "#BCE5CD",
            opacity: 0.35,
          }}
          animate={{
            y: reducedMotion ? 0 : [0, -24, 0],
          }}
          transition={{
            duration: 3 + i * 0.5,
            delay: i * 0.25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
