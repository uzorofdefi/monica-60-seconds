"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { toPng, toBlob } from "html-to-image";
import Image from "next/image";
import { MONICA_MASKS } from "../../lib/mask";

import {
  Download,
  Shuffle,
  Share2,
  Copy,
  Check,
  MessageCircle,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const cards = MONICA_MASKS.map((mask, index) => ({
  ...mask,
  foreground: "#0D2B17",
  accent: ["#009421", "#F36B12", "#0D2B17", "#009421"][index % 4],
  secondary: ["#FFD438", "#BCE5CD", "#FFF3D3", "#DCE6FA"][index % 4],
  image: `/masks/${mask.id}.png`,
}));

export default function ShareExperience() {
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const card = cards[index];

  function selectCard(nextIndex: number) {
    if (busy) return;

    setIndex((nextIndex + cards.length) % cards.length);
    setStatus("");
  }

  function generateCard() {
    if (busy) return;

    setIndex((previous) => {
      const offset =
        1 + Math.floor(Math.random() * (cards.length - 1));

      return (previous + offset) % cards.length;
    });

    setStatus("");
  }

  function getCaption() {
    return `My Monica identity is ${card.name}.

${card.headline}

${card.description}

Discover your Monica identity through 60 SECONDS: The Year That Almost Slipped Away.

${window.location.origin}

#Monica #60Seconds`;
  }

  async function prepareCard() {
    await document.fonts.ready;

    const images = cardRef.current?.querySelectorAll("img");

    if (images) {
      await Promise.all(
        Array.from(images).map((img) => img.decode())
      );
    }
  }

  async function downloadCard() {
    if (!cardRef.current || busy) return;

    setBusy(true);
    setStatus("");

    try {
      await prepareCard();

      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });

      const link = document.createElement("a");

      link.download = `monica-${card.id}.png`;
      link.href = dataUrl;
      link.click();

      setStatus("Your Monica identity card is ready!");
    } catch {
      setStatus("Unable to export the card. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function shareCard() {
    if (!cardRef.current || busy) return;

    setBusy(true);
    setStatus("");

    try {
      await prepareCard();

      const blob = await toBlob(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });

      if (!blob) throw new Error("Image export failed");

      const file = new File(
        [blob],
        `monica-${card.id}.png`,
        { type: "image/png" }
      );

      if (
        navigator.share &&
        navigator.canShare?.({ files: [file] })
      ) {
        await navigator.share({
          title: `My Monica Identity — ${card.name}`,
          text: getCaption(),
          files: [file],
        });

        setStatus("Thanks for spreading the story.");
      } else {
        setStatus(
          "Download your card and attach it to your social post."
        );
      }
    } catch (error) {
      if (
        error instanceof Error &&
        error.name === "AbortError"
      ) {
        return;
      }

      setStatus("Please download your card to share it.");
    } finally {
      setBusy(false);
    }
  }

  async function copyCaption() {
    try {
      await navigator.clipboard.writeText(getCaption());
      setStatus("Caption copied!");
    } catch {
      setStatus("Unable to copy automatically.");
    }
  }

  function shareOnX() {
    const url =
      "https://twitter.com/intent/tweet?text=" +
      encodeURIComponent(getCaption());

    window.open(url, "_blank", "noopener,noreferrer");
  }

  function shareOnWhatsApp() {
    const url =
      "https://wa.me/?text=" +
      encodeURIComponent(getCaption());

    window.open(url, "_blank", "noopener,noreferrer");
  }

  const buttonClass =
    "flex items-center justify-center gap-2 rounded-2xl border border-[#0D2B17]/25 px-4 py-3 text-sm font-bold transition hover:bg-[#0D2B17]/10 disabled:opacity-50";

  return (
    <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 py-5 text-[#0D2B17] lg:grid-cols-2">

      {/* Decorative background */}

      <motion.div
        aria-hidden="true"
        animate={{
          rotate: reduced ? 0 : 360,
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none absolute -left-20 top-0 h-40 w-40 rounded-full opacity-15"
        style={{
          background:
            "repeating-conic-gradient(#009421 0deg 15deg, transparent 15deg 30deg)",
        }}
      />

      {/* Left section */}

      <div className="relative z-10 text-left">

        <span className="inline-block rounded-full bg-[#009421] px-5 py-2 text-xs font-bold uppercase tracking-widest text-white">
          The story continues
        </span>

        <motion.h1
          initial={{ opacity: 0, y: reduced ? 0 : 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 text-[clamp(42px,6vw,80px)] font-black leading-[0.92] tracking-[-0.06em]"
        >
          Every mask.
          <br />
          <span className="text-[#009421]">
            A different story.
          </span>
        </motion.h1>

        <p className="mt-5 max-w-md text-lg leading-relaxed">
          One student. One deadline. One unexpected
          solution. But everyone has their own story.
        </p>

        <p className="mt-4 max-w-md text-sm leading-relaxed opacity-75">
          Discover the Monica mask that represents you.
          Choose your identity, explore its message,
          and share it with your community.
        </p>

        {/* Random mask generator */}

        <button
          onClick={generateCard}
          disabled={busy}
          className="mt-7 flex items-center gap-3 rounded-2xl bg-[#0D2B17] px-6 py-4 font-bold text-[#FFF3D3] transition hover:scale-[1.02] disabled:opacity-50"
        >
          <Shuffle size={21} />
          Surprise me
        </button>

        {/* Mask selector */}

        <div className="mt-7">

          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-black uppercase tracking-widest">
              Choose your mask
            </p>

            <span className="text-xs font-bold opacity-60">
              {index + 1} / {cards.length}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-2 sm:grid-cols-7 lg:grid-cols-5">

            {cards.map((item, i) => (
              <button
                key={item.id}
                disabled={busy}
                onClick={() => selectCard(i)}
                aria-label={`Select ${item.name}`}
                aria-pressed={index === i}
                title={item.name}
                className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border-2 p-2 transition hover:scale-105 disabled:opacity-50"
                style={{
                  backgroundColor: item.background,
                  borderColor:
                    index === i
                      ? "#009421"
                      : "transparent",
                  boxShadow:
                    index === i
                      ? "0 0 0 2px #009421"
                      : "none",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={80}
                  unoptimized
                  className="h-full w-full object-contain"
                />

                {index === i && (
                  <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#009421] text-white">
                    <Check size={11} />
                  </span>
                )}
              </button>
            ))}

          </div>
        </div>

        {/* Creator credit */}

        <div className="mt-8 border-t border-[#0D2B17]/15 pt-5">

          <p className="text-xs uppercase tracking-widest opacity-60">
            An independent creative experience
          </p>

          <a
            href="https://x.com/uzor_of_defi"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 font-bold"
          >
            Created by Uzor
            <ArrowUpRight size={16} />
          </a>

        </div>
      </div>

      {/* Right section */}

      <div className="relative z-10 mx-auto w-full max-w-[440px]">

        {/* Card navigation */}

        <div className="mb-4 flex items-center justify-between">

          <button
            onClick={() => selectCard(index - 1)}
            disabled={busy}
            aria-label="Previous mask"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0D2B17]/20 transition hover:bg-[#0D2B17] hover:text-white disabled:opacity-50"
          >
            <ChevronLeft size={23} />
          </button>

          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest opacity-60">
              Monica identity collection
            </p>

            <p className="mt-1 text-sm font-black">
              {String(index + 1).padStart(2, "0")} /{" "}
              {cards.length}
            </p>
          </div>

          <button
            onClick={() => selectCard(index + 1)}
            disabled={busy}
            aria-label="Next mask"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0D2B17]/20 transition hover:bg-[#0D2B17] hover:text-white disabled:opacity-50"
          >
            <ChevronRight size={23} />
          </button>

        </div>

        {/* Animated identity card */}

        <motion.div
          key={card.id}
          initial={{
            opacity: 0,
            scale: reduced ? 1 : 0.94,
            y: reduced ? 0 : 12,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: reduced ? 0 : 0.4,
          }}
        >

          {/* Exportable card */}

          <div
            ref={cardRef}
            className="relative isolate flex min-h-[460px] flex-col overflow-hidden rounded-[32px] p-6 text-left shadow-2xl sm:p-8"
            style={{
              backgroundColor: card.background,
              color: card.foreground,
            }}
          >

            {/* Decorative shapes */}

            <div
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-35"
              style={{
                backgroundColor: card.secondary,
              }}
            />

            <div
              className="absolute -bottom-20 -left-20 h-52 w-52 rounded-full opacity-15"
              style={{
                backgroundColor: card.accent,
              }}
            />

            <div
              className="absolute right-0 top-24 h-32 w-32 rotate-12 opacity-10"
              style={{
                background:
                  `repeating-linear-gradient(45deg, ${card.accent} 0px 8px, transparent 8px 16px)`,
              }}
            />

            {/* Card header */}

            <div className="relative z-10 flex items-center justify-between">

              <span className="text-3xl font-black tracking-tight">
                monica.
              </span>

              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest">
                  60 Seconds
                </p>

                <p className="mt-1 text-[9px] font-bold opacity-60">
                  Identity Collection
                </p>
              </div>

            </div>

            {/* Main mask illustration */}

            <div className="relative z-10 my-5 flex min-h-[180px] flex-1 items-center justify-center">

              <div
                className="absolute h-48 w-48 rounded-full opacity-30"
                style={{
                  background:
                    `repeating-conic-gradient(${card.accent} 0deg 12deg, transparent 12deg 24deg)`,
                }}
              />

              <div
                className="absolute h-40 w-40 rounded-full opacity-70"
                style={{
                  backgroundColor: card.secondary,
                }}
              />

              <div className="relative flex h-44 w-44 items-center justify-center">

                <Image
                  src={card.image}
                  alt={card.name}
                  width={220}
                  height={220}
                  unoptimized
                  priority
                  className="h-full w-full object-contain drop-shadow-lg"
                />

              </div>

              <div
                className="absolute right-3 top-4 h-5 w-5 rotate-45 rounded-sm"
                style={{
                  backgroundColor: card.accent,
                }}
              />

              <div
                className="absolute bottom-3 left-4 h-6 w-6 rounded-full"
                style={{
                  backgroundColor: card.accent,
                }}
              />

              <div
                className="absolute bottom-0 right-8 h-3 w-3 rounded-full"
                style={{
                  backgroundColor: card.accent,
                }}
              />

            </div>

            {/* Mask identity */}

            <div className="relative z-10">

              <p className="mb-2 text-[10px] font-black uppercase tracking-[0.2em] text-[#007C1B]">
                My Monica Identity
              </p>

              <h2 className="text-[clamp(30px,5vw,48px)] font-black leading-none tracking-[-0.05em]">
                {card.name}
              </h2>

              <p className="mt-3 text-lg font-black leading-tight">
                {card.headline}
              </p>

              <p className="mt-2 text-sm font-medium leading-relaxed">
                {card.description}
              </p>

            </div>

            {/* Card footer */}

            <div
              className="relative z-10 mt-6 flex items-center justify-between gap-3 border-t pt-4"
              style={{
                borderColor: `${card.foreground}40`,
              }}
            >

              <div>
                <p className="text-[10px] font-black uppercase tracking-widest">
                  Life moves.
                </p>

                <p className="text-[10px] font-bold">
                  Money should too.
                </p>
              </div>

              <div className="text-right">
                <p className="text-[9px] font-bold">
                  Created by Uzor
                </p>

                <p className="text-[8px] opacity-60">
                  Monica-inspired creative
                </p>
              </div>

            </div>

          </div>
        </motion.div>

        {/* Sharing controls */}

        <div className="mt-5 grid grid-cols-2 gap-3">

          <button
            onClick={downloadCard}
            disabled={busy}
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#009421] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#007c1b] disabled:opacity-50"
          >
            <Download size={18} />
            {busy ? "Preparing..." : "Download card"}
          </button>

          <button
            onClick={shareCard}
            disabled={busy}
            className={buttonClass}
          >
            <Share2 size={18} />
            Share image
          </button>

          <button
            onClick={shareOnX}
            disabled={busy}
            className={buttonClass}
          >
            <span className="text-xl font-black">𝕏</span>
            Post on X
          </button>

          <button
            onClick={shareOnWhatsApp}
            disabled={busy}
            className={buttonClass}
          >
            <MessageCircle size={18} />
            WhatsApp
          </button>

          <button
            onClick={copyCaption}
            disabled={busy}
            className={`${buttonClass} col-span-2`}
          >
            {status === "Caption copied!" ? (
              <Check size={18} />
            ) : (
              <Copy size={18} />
            )}

            Copy caption
          </button>

        </div>

        <p
          role="status"
          className="mt-3 min-h-5 text-center text-xs font-medium"
        >
          {status}
        </p>

        <p className="mt-2 text-center text-[10px] opacity-60">
          Download your identity card and attach it
          to your social post.
        </p>

      </div>
    </div>
  );
}