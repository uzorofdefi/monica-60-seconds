
"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Clock,
  AlertTriangle,
  CheckCircle2,
  Wallet,
  ArrowDown,
  ArrowRight,
  XCircle,
  Smartphone,
  GraduationCap,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

import StudentCharacter from "@/components/motion/StudentCharacter";

type JourneyId =
  | "deadline"
  | "payday"
  | "pressure"
  | "discovery"
  | "conversion"
  | "payment";

const spring = {
  type: "spring" as const,
  stiffness: 120,
  damping: 18,
};

function Floating({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      animate={{ y: reduced ? 0 : [0, -12, 0] }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

function Chapter({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-5 inline-block rounded-full bg-[#0D2B17] px-5 py-2 text-xs font-bold uppercase tracking-widest text-[#FFF3D3]">
      {children}
    </span>
  );
}

function SceneHeading({
  chapter,
  title,
  subtitle,
}: {
  chapter: string;
  title: string;
  subtitle: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, x: reduced ? 0 : -35 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: reduced ? 0 : 0.7 }}
      className="text-left"
    >
      <Chapter>{chapter}</Chapter>

      <h1 className="text-[clamp(48px,7vw,105px)] font-black leading-[0.9] tracking-[-0.06em]">
        {title}
      </h1>

      <p className="mt-6 max-w-lg text-lg leading-relaxed md:text-2xl">
        {subtitle}
      </p>
    </motion.div>
  );
}

/* Simulated story countdown, not real transaction timing */

function StoryCountdown({
  start,
  end,
  duration = 10,
}: {
  start: number;
  end: number;
  duration?: number;
}) {
  const [seconds, setSeconds] = useState(start);
  const reduced = useReducedMotion();

  useEffect(() => {
    const started = performance.now();

    const timer = window.setInterval(() => {
      const elapsed = (performance.now() - started) / 1000;
      const progress = Math.min(elapsed / duration, 1);

      setSeconds(Math.round(start + (end - start) * progress));

      if (progress === 1) {
        window.clearInterval(timer);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, [start, end, duration]);

  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");

  const remainder = (seconds % 60)
    .toString()
    .padStart(2, "0");

  return (
    <motion.div
      animate={{
        scale: reduced ? 1 : [1, 1.025, 1],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
      }}
      className="rounded-[28px] bg-[#0D2B17] px-6 py-5 text-center text-[#FFD438]"
    >
      <div className="mb-2 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest">
        <Clock size={16} />
        Time remaining
      </div>

      <div className="text-6xl font-black tabular-nums md:text-8xl">
        {minutes}:{remainder}
      </div>

      <p className="mt-2 text-xs text-[#BCE5CD]">
        Simulated story countdown
      </p>
    </motion.div>
  );
}

/* SCENE 02 — THE DEADLINE */

function DeadlineScene() {
  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2">
      <div>
        <SceneHeading
          chapter="Chapter 02 — The deadline"
          title="Twenty minutes."
          subtitle="One outstanding payment stood between him and graduation."
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-7 rounded-[24px] bg-[#FFF3D3] p-5 text-[#0D2B17]"
        >
          <div className="flex items-center gap-3">
            <AlertTriangle size={26} color="#F36B12" />
            <span className="font-bold">
              Final clearance notice
            </span>
          </div>

          <p className="mt-4 text-sm">
            Outstanding school fees
          </p>

          <p className="text-5xl font-black">
            ₦23,000
          </p>

          <p className="mt-3 text-sm">
            Complete payment before the portal closes.
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <StudentCharacter mood="worried" />

        <div className="relative z-10 mx-auto -mt-12 max-w-sm">
          <StoryCountdown
            start={1200}
            end={1080}
            duration={9}
          />
        </div>
      </div>
    </div>
  );
}

/* SCENE 03 — THE CLIENT PAYMENT */

function PaydayScene() {
  const reduced = useReducedMotion();

  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2">
      <div>
        <SceneHeading
          chapter="Chapter 03 — Payday"
          title="Finally paid."
          subtitle="His client had sent the money. But it was sitting in a crypto wallet."
        />

        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 0.4 }}
          className="mt-8 rounded-[28px] bg-[#0D2B17] p-6 text-[#BCE5CD]"
        >
          <div className="flex items-center gap-3">
            <Wallet size={24} />
            <span className="font-bold">
              Incoming payment
            </span>
          </div>

          <p className="mt-4 text-5xl font-black text-[#FFD438]">
            +16.34 USDC
          </p>

          <div className="mt-4 flex items-center gap-2 text-sm">
            <CheckCircle2 size={18} />
            Freelance project payment received
          </div>
        </motion.div>
      </div>

      <div className="relative">
        <StudentCharacter mood="happy" />

        <div className="absolute right-0 top-8">
          <Floating>
            <div className="flex h-24 w-24 items-center justify-center rounded-full border-[7px] border-[#BCE5CD] bg-[#009421] text-5xl font-black text-white shadow-xl">
              $
            </div>
          </Floating>
        </div>

        <div className="absolute bottom-12 left-0">
          <Floating delay={1}>
            <div className="rounded-2xl bg-[#FFF3D3] px-5 py-4 font-bold text-[#0D2B17] shadow-lg">
              Payment received
            </div>
          </Floating>
        </div>
      </div>
    </div>
  );
}

/* SCENE 04 — P2P FRUSTRATION */

function PressureScene() {
  const reduced = useReducedMotion();

  const orders = [
    {
      title: "Merchant 01",
      status: "Order cancelled",
      color: "#F36B12",
      Icon: XCircle,
    },
    {
      title: "Merchant 02",
      status: "No response",
      color: "#FFD438",
      Icon: Clock,
    },
    {
      title: "Merchant 03",
      status: "Still waiting...",
      color: "#BCE5CD",
      Icon: MessageCircle,
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2">
      <div>
        <SceneHeading
          chapter="Chapter 04 — The pressure"
          title="Still waiting."
          subtitle="The money was there. The time wasn't."
        />

        <div className="mt-7 space-y-3">
          {orders.map(({ title, status, color, Icon }, i) => (
            <motion.div
              key={title}
              initial={{
                opacity: 0,
                x: reduced ? 0 : -40,
              }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: reduced ? 0 : i * 0.8,
                ...spring,
              }}
              className="flex items-center gap-4 rounded-2xl bg-[#FFF3D3] p-4 text-[#0D2B17]"
            >
              <div
                className="rounded-xl p-3"
                style={{ backgroundColor: color }}
              >
                <Icon size={24} />
              </div>

              <div className="text-left">
                <p className="font-bold">{title}</p>
                <p className="text-sm">{status}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <StudentCharacter mood="worried" />

        <div className="relative z-10 mx-auto -mt-10 max-w-sm">
          <StoryCountdown
            start={1080}
            end={360}
            duration={11}
          />
        </div>
      </div>
    </div>
  );
}

/* SCENE 05 — DISCOVERING MONICA */

function DiscoveryScene() {
  const reduced = useReducedMotion();

  const messages = [
    {
      text: "Guy, I have six minutes left. These P2P merchants aren't responding.",
      sender: "student",
    },
    {
      text: "Bro, have you tried Monica?",
      sender: "friend",
    },
    {
      text: "Monica? How does it work?",
      sender: "student",
    },
    {
      text: "Send your USDC to your Monica wallet. Once confirmed, it converts to naira automatically.",
      sender: "friend",
    },
    {
      text: "Let me try it now.",
      sender: "student",
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2">
      <div>
        <SceneHeading
          chapter="Chapter 05 — The discovery"
          title="One message changed everything."
          subtitle="Sometimes, the solution is closer than you think."
        />

        <div className="mt-5 max-w-[280px]">
          <StudentCharacter mood="hopeful" />
        </div>
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: reduced ? 0 : 35,
        }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto w-full max-w-[370px] rounded-[38px] border-[9px] border-[#0D2B17] bg-[#FFF3D3] p-4 text-[#0D2B17] shadow-2xl"
      >
        <div className="mx-auto mb-4 h-2 w-20 rounded-full bg-[#0D2B17]" />

        <div className="flex items-center gap-3 rounded-2xl bg-[#009421] p-4 text-white">
          <div className="rounded-full bg-[#BCE5CD] p-2 text-[#0D2B17]">
            <MessageCircle size={24} />
          </div>

          <div className="text-left">
            <p className="font-bold">My guy</p>
            <p className="text-xs">Online</p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                scale: reduced ? 1 : 0.85,
              }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: reduced ? 0 : index * 1.5,
                ...spring,
              }}
              className={`max-w-[90%] rounded-2xl p-3 text-left text-sm leading-relaxed ${
                message.sender === "student"
                  ? "ml-auto bg-[#BCE5CD]"
                  : "mr-auto bg-[#FFD438]"
              }`}
            >
              {message.text}
            </motion.div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#0D2B17]/20 p-3 text-xs">
          <Smartphone size={15} />
          Fictional conversation
        </div>
      </motion.div>
    </div>
  );
}

/* SCENE 06 — THE MONICA CONVERSION */

function ConversionScene() {
  const reduced = useReducedMotion();
  const [balance, setBalance] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    let frame = 0;

    const timer = window.setTimeout(() => {
      const started = performance.now();
      const duration = reduced ? 1 : 2200;

      function update(now: number) {
        const progress = Math.min(
          (now - started) / duration,
          1
        );

        const eased = 1 - Math.pow(1 - progress, 3);

        setBalance(23529.6 * eased);

        if (progress < 1) {
          frame = requestAnimationFrame(update);
        } else {
          setConfirmed(true);
        }
      }

      frame = requestAnimationFrame(update);
    }, reduced ? 0 : 1800);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 md:grid-cols-2">
      <div>
        <SceneHeading
          chapter="Chapter 06 — The transformation"
          title="Money moves."
          subtitle="No waiting for a buyer. No negotiations. Crypto becomes naira after confirmation."
        />

        <div className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#BCE5CD] px-5 py-3 font-bold text-[#0D2B17]">
          <ShieldCheck size={22} />
          Solana · USDC
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md">
        <motion.div
          aria-hidden="true"
          className="absolute -inset-10 rounded-full opacity-30"
          style={{
            background:
              "repeating-conic-gradient(#FFD438 0deg 12deg, transparent 12deg 30deg)",
          }}
          animate={{ rotate: reduced ? 0 : 360 }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <div className="relative z-10 rounded-[36px] bg-[#0D2B17] p-6 text-[#FFF3D3] shadow-2xl md:p-8">
          <div className="text-left text-3xl font-black text-[#BCE5CD]">
            monica.
          </div>

          <Floating>
            <div className="mx-auto mt-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/50 bg-linear-to-br from-[#BCE5CD] to-[#009421] text-5xl font-black text-[#0D2B17] shadow-xl">
              $
            </div>
          </Floating>

          <p className="mt-4 text-3xl font-black">
            16.34 USDC
          </p>

          <motion.div
            animate={{ y: reduced ? 0 : [0, 8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="my-4 flex justify-center text-[#FFD438]"
          >
            <ArrowDown size={32} />
          </motion.div>

          <div className="rounded-3xl bg-[#BCE5CD] p-5 text-[#0D2B17]">
            <p className="text-sm font-medium">
              Naira wallet
            </p>

            <p className="mt-2 text-[clamp(32px,5vw,52px)] font-black tracking-tight tabular-nums">
              ₦{balance.toLocaleString("en-NG", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>

            <p className="mt-2 text-xs">
              ₦1,440 per USDC
            </p>
          </div>

          <motion.div
            layout
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#009421] p-4 font-bold text-white"
          >
            {confirmed ? (
              <>
                <CheckCircle2 size={22} />
                Conversion successful
              </>
            ) : (
              <>
                <motion.div
                  animate={{ rotate: reduced ? 0 : 360 }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="h-5 w-5 rounded-full border-2 border-white border-t-transparent"
                />
                Processing conversion
              </>
            )}
          </motion.div>

          <p className="mt-4 text-xs text-[#BCE5CD]/80">
            Animated reconstruction using real transaction
            amounts. Timing is simulated.
          </p>
        </div>
      </div>
    </div>
  );
}

/* SCENE 07 — SCHOOL FEES PAID */

function PaymentScene() {
  const reduced = useReducedMotion();

  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2">
      <div>
        <SceneHeading
          chapter="Chapter 07 — Just in time"
          title="03:42."
          subtitle="Three minutes and forty-two seconds left. The payment was finally complete."
        />

        <motion.div
          initial={{
            opacity: 0,
            scale: reduced ? 1 : 0.8,
          }}
          animate={{ opacity: 1, scale: 1 }}
          transition={spring}
          className="mt-7 rounded-[28px] bg-[#BCE5CD] p-6 text-[#0D2B17]"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 size={32} color="#009421" />
            <p className="text-xl font-black">
              School fees paid
            </p>
          </div>

          <p className="mt-4 text-5xl font-black">
            ₦23,000
          </p>

          <div className="my-5 h-px bg-[#0D2B17]/20" />

          <div className="flex justify-between text-sm">
            <span>Remaining balance</span>
            <strong>₦529.60</strong>
          </div>

          <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#006B19]">
            <GraduationCap size={20} />
            Clearance completed
          </div>

          <p className="mt-4 text-xs opacity-70">
            Fictional school payment for this story.
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <StudentCharacter mood="happy" />

        <Floating>
          <div className="mx-auto -mt-4 flex w-fit items-center gap-3 rounded-2xl bg-[#FFD438] px-6 py-4 text-xl font-black text-[#0D2B17]">
            Next stop: Graduation
            <ArrowRight size={24} />
          </div>
        </Floating>
      </div>
    </div>
  );
}

export default function JourneyScenes({
  sceneId,
}: {
  sceneId: JourneyId;
}) {
  switch (sceneId) {
    case "deadline":
      return <DeadlineScene />;

    case "payday":
      return <PaydayScene />;

    case "pressure":
      return <PressureScene />;

    case "discovery":
      return <DiscoveryScene />;

    case "conversion":
      return <ConversionScene />;

    case "payment":
      return <PaymentScene />;
  }
}
