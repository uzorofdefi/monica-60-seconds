
"use client";

import { motion, useReducedMotion } from "framer-motion";

type Mood = "working" | "worried" | "hopeful" | "happy" | "graduated";

interface StudentCharacterProps {
  mood?: Mood;
}

export default function StudentCharacter({
  mood = "working",
}: StudentCharacterProps) {
  const reduced = useReducedMotion();
  const graduated = mood === "graduated";
  const worried = mood === "worried";
  const happy = mood === "happy" || graduated;

  return (
    <motion.svg
      viewBox="0 0 400 440"
      className="mx-auto w-full max-w-[440px]"
      role="img"
      aria-label={`Student looking ${mood}`}
      initial={{ opacity: 0, scale: reduced ? 1 : 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <defs>
        <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A9673D" />
          <stop offset="100%" stopColor="#704126" />
        </linearGradient>

        <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3D3" />
          <stop offset="100%" stopColor="#DCCCA6" />
        </linearGradient>
      </defs>

      {/* Moving decorative background */}
      <motion.g
        style={{ transformOrigin: "200px 210px" }}
        animate={{ rotate: reduced ? 0 : 360 }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M200 210 L175 25 L225 25 Z"
            fill="#009421"
            opacity="0.15"
            transform={`rotate(${i * 30} 200 210)`}
          />
        ))}
      </motion.g>

      <circle cx="200" cy="210" r="145" fill="#BCE5CD" />

      <ellipse
        cx="200"
        cy="404"
        rx="130"
        ry="17"
        fill="#0D2B17"
        opacity="0.16"
      />

      {/* Character */}
      <motion.g
        animate={{ y: reduced ? 0 : [0, -4, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Body */}
        <path
          d="M135 245 Q200 218 265 245 L300 385
             Q200 410 100 385 Z"
          fill={graduated ? "#171D19" : "url(#shirt)"}
        />

        {/* Neck */}
        <rect
          x="178"
          y="203"
          width="44"
          height="55"
          rx="15"
          fill="#8A5030"
        />

        {/* Ears */}
        <ellipse cx="130" cy="166" rx="15" ry="22" fill="#935733" />
        <ellipse cx="270" cy="166" rx="15" ry="22" fill="#935733" />

        {/* Head */}
        <rect
          x="135"
          y="78"
          width="130"
          height="150"
          rx="60"
          fill="url(#skin)"
        />

        {/* Hair */}
        <path
          d="M134 133 L130 108
             Q127 53 200 54
             Q273 53 270 110
             L265 132 L249 111
             Q200 128 150 110 Z"
          fill="#171A17"
        />

        {Array.from({ length: 9 }, (_, i) => (
          <circle
            key={i}
            cx={143 + i * 14}
            cy={77 - Math.sin(i * Math.PI / 8) * 14}
            r="13"
            fill="#171A17"
          />
        ))}

        {/* Eyebrows */}
        <path
          d={worried ? "M153 144 L181 136" : "M153 139 Q167 133 181 139"}
          stroke="#291B13"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        <path
          d={worried ? "M219 136 L247 144" : "M219 139 Q233 133 247 139"}
          stroke="#291B13"
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Blinking eyes */}
        <motion.g
          style={{ transformOrigin: "200px 157px" }}
          animate={{
            scaleY: reduced ? 1 : [1, 1, 0.08, 1, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            times: [0, 0.87, 0.9, 0.93, 1],
          }}
        >
          <ellipse cx="168" cy="157" rx="12" ry="7" fill="#FFF3D3" />
          <ellipse cx="232" cy="157" rx="12" ry="7" fill="#FFF3D3" />
          <circle cx="170" cy="157" r="5" fill="#171A17" />
          <circle cx="230" cy="157" r="5" fill="#171A17" />
        </motion.g>

        {/* Nose */}
        <path
          d="M199 157 L191 179 Q200 184 209 179"
          stroke="#704126"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Expression */}
        {happy ? (
          <path
            d="M176 193 Q200 226 224 193 Z"
            fill="#FFF3D3"
          />
        ) : (
          <path
            d={
              worried
                ? "M182 201 Q200 185 218 201"
                : "M182 195 Q200 201 218 195"
            }
            stroke="#492719"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* Graduation outfit */}
        {graduated ? (
          <>
            <path
              d="M151 242 L183 259 L183 390 L151 378 Z"
              fill="#009421"
            />
            <path
              d="M249 242 L217 259 L217 390 L249 378 Z"
              fill="#009421"
            />

            <path
              d="M151 242 L183 259 M249 242 L217 259"
              stroke="#FFD438"
              strokeWidth="5"
            />

            <motion.g
              initial={{ y: reduced ? 0 : -40 }}
              animate={{ y: 0 }}
            >
              <path
                d="M100 70 L200 30 L300 70 L200 110 Z"
                fill="#171D19"
              />
              <path
                d="M145 85 L145 115
                   Q200 145 255 115 L255 85"
                fill="#171D19"
              />
              <path
                d="M300 70 L300 130"
                stroke="#FFD438"
                strokeWidth="5"
              />
              <circle cx="300" cy="134" r="7" fill="#FFD438" />
            </motion.g>

            {/* Graduation certificate */}
            <g transform="rotate(-12 200 340)">
              <rect
                x="132"
                y="314"
                width="136"
                height="58"
                rx="9"
                fill="#FFF3D3"
              />
              <rect x="193" y="314" width="14" height="58" fill="#F36B12" />
              <circle cx="200" cy="343" r="13" fill="#FFD438" />
            </g>
          </>
        ) : (
          <>
            {/* Arms */}
            <path
              d="M133 265 Q95 300 132 348"
              stroke="url(#skin)"
              strokeWidth="31"
              strokeLinecap="round"
              fill="none"
            />

            <path
              d="M267 265 Q305 300 268 348"
              stroke="url(#skin)"
              strokeWidth="31"
              strokeLinecap="round"
              fill="none"
            />

            {/* Laptop */}
            <path
              d="M105 302 L295 302 L275 380 L125 380 Z"
              fill="#34483A"
            />

            <rect
              x="105"
              y="377"
              width="190"
              height="12"
              rx="5"
              fill="#0D2B17"
            />

            <circle cx="200" cy="340" r="17" fill="#BCE5CD" />

            <path
              d="M193 340 L198 345 L208 334"
              stroke="#009421"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
          </>
        )}
      </motion.g>
    </motion.svg>
  );
}
