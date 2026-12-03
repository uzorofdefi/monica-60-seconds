
"use client";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  Volume2,
  VolumeX,
  Pause,
  Play,
  Captions,
  RotateCcw,
} from "lucide-react";

import OpeningScene from "@/components/scenes/OpeningScene";
import StudentScene from "@/components/scenes/StudentScene";
import GraduationScene from "@/components/scenes/GraduationScene";
import JourneyScenes from "@/components/scenes/JourneyScenes";
import ShareExperience from "@/components/sharing/ShareExperience";

import { STORY_SCENES } from "@/lib/story";

import {
  unlockAudio,
  playSceneAudio,
  stopAudio,
  pauseNarration,
  resumeNarration,
  preloadVoiceovers,
  isNarrationPlaying,
} from "@/lib/audio";

import useStoryPlayback from "@/hooks/useStoryPlayback";

export default function Home() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);

  const activeAudioScene = useRef<string | null>(null);
  const pendingAdvance = useRef(false);

  const reducedMotion = useReducedMotion();

  const scene = STORY_SCENES[sceneIndex];

  const isLastScene =
    sceneIndex === STORY_SCENES.length - 1;

  // Preload ElevenLabs recordings
  useEffect(() => {
    preloadVoiceovers();

    return () => {
      stopAudio();
    };
  }, []);

  // Stop and reset audio before changing scenes
  const resetSceneAudio = useCallback(() => {
    stopAudio();
    activeAudioScene.current = null;
    pendingAdvance.current = false;
  }, []);

  const nextScene = useCallback(() => {
    resetSceneAudio();

    setSceneIndex((current) =>
      Math.min(
        current + 1,
        STORY_SCENES.length - 1
      )
    );
  }, [resetSceneAudio]);

  const previousScene = useCallback(() => {
    resetSceneAudio();

    setSceneIndex((current) =>
      Math.max(current - 1, 0)
    );
  }, [resetSceneAudio]);

  // Wait for narration before automatically advancing
  const autoNextScene = useCallback(() => {
    if (
      soundEnabled &&
      isNarrationPlaying()
    ) {
      pendingAdvance.current = true;
      return;
    }

    nextScene();
  }, [soundEnabled, nextScene]);

  const { progress } = useStoryPlayback(
    sceneIndex,
    sceneIndex === 0 ? 0 : scene.duration,
    playing,
    autoNextScene
  );

  // Finish the current narration before changing scenes
  useEffect(() => {
    if (
      !playing ||
      sceneIndex === 0 ||
      isLastScene
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      if (
        pendingAdvance.current &&
        (!soundEnabled || !isNarrationPlaying())
      ) {
        pendingAdvance.current = false;
        nextScene();
      }
    }, 100);

    return () => {
      window.clearInterval(timer);
    };
  }, [
    playing,
    soundEnabled,
    sceneIndex,
    isLastScene,
    nextScene,
  ]);

  // Manage scene narration
  useEffect(() => {
    if (
      sceneIndex === 0 ||
      isLastScene ||
      !soundEnabled
    ) {
      stopAudio();
      activeAudioScene.current = null;
      return;
    }

    if (!playing) {
      pauseNarration();
      return;
    }

    if (activeAudioScene.current === scene.id) {
      resumeNarration();
      return;
    }

    playSceneAudio(scene.id, scene.narration);
    activeAudioScene.current = scene.id;
  }, [
    sceneIndex,
    scene.id,
    scene.narration,
    playing,
    soundEnabled,
    isLastScene,
  ]);

  function startExperience(sound: boolean) {
    resetSceneAudio();

    if (sound) {
      unlockAudio();

      const firstScene = STORY_SCENES[1];

      playSceneAudio(
        firstScene.id,
        firstScene.narration
      );

      activeAudioScene.current = firstScene.id;
    }

    setSoundEnabled(sound);
    setPlaying(true);
    setSceneIndex(1);
  }

  function toggleSound() {
    if (soundEnabled) {
      stopAudio();
      activeAudioScene.current = null;
      setSoundEnabled(false);
      return;
    }

    unlockAudio();

    if (
      playing &&
      sceneIndex !== 0 &&
      !isLastScene
    ) {
      playSceneAudio(scene.id, scene.narration);
      activeAudioScene.current = scene.id;
    }

    setSoundEnabled(true);
  }

  function togglePlayback() {
    if (playing) {
      pauseNarration();
      setPlaying(false);
      return;
    }

    if (soundEnabled) {
      unlockAudio();

      if (activeAudioScene.current === scene.id) {
        resumeNarration();
      } else if (!isLastScene && sceneIndex !== 0) {
        playSceneAudio(scene.id, scene.narration);
        activeAudioScene.current = scene.id;
      }
    }

    setPlaying(true);
  }

  function replay() {
    resetSceneAudio();
    setPlaying(false);
    setSceneIndex(0);
  }

  return (
    <AnimatePresence mode="wait">
      {sceneIndex === 0 ? (
        <motion.div
          key="opening"
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
          }}
        >
          <OpeningScene onStart={startExperience} />
        </motion.div>
      ) : (
        <motion.section
          key={scene.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0 : 0.4,
          }}
          style={{
            backgroundColor: scene.background,
            color: scene.foreground,
          }}
          className="relative flex min-h-svh flex-col overflow-hidden px-5 py-5 md:px-10 md:py-6"
        >
          {/* Experience controls */}
          <header className="flex items-center justify-between gap-3">
            <span className="text-2xl font-black tracking-tight md:text-3xl">
              monica.
            </span>

            <div className="flex items-center gap-2">
              {!isLastScene && (
                <button
                  onClick={togglePlayback}
                  aria-label={
                    playing
                      ? "Pause playback"
                      : "Resume playback"
                  }
                  title={playing ? "Pause" : "Resume"}
                  className="rounded-full border border-current p-2.5 transition-opacity hover:opacity-60"
                >
                  {playing ? (
                    <Pause size={20} />
                  ) : (
                    <Play size={20} />
                  )}
                </button>
              )}

              <button
                onClick={toggleSound}
                aria-label={
                  soundEnabled
                    ? "Mute sound"
                    : "Enable sound"
                }
                title={
                  soundEnabled
                    ? "Mute sound"
                    : "Enable sound"
                }
                className="rounded-full border border-current p-2.5 transition-opacity hover:opacity-60"
              >
                {soundEnabled ? (
                  <Volume2 size={20} />
                ) : (
                  <VolumeX size={20} />
                )}
              </button>

              <button
                onClick={() =>
                  setShowCaptions((current) => !current)
                }
                aria-label="Toggle subtitles"
                aria-pressed={showCaptions}
                title="Toggle subtitles"
                className="rounded-full border border-current p-2.5 transition-opacity hover:opacity-60"
                style={{
                  opacity: showCaptions ? 1 : 0.45,
                }}
              >
                <Captions size={20} />
              </button>
            </div>
          </header>

          {/* Animated story progress */}
          <div className="mt-5 flex gap-1.5">
            {STORY_SCENES.slice(1).map((item, index) => {
              const chapterIndex = index + 1;

              const width =
                chapterIndex < sceneIndex
                  ? 100
                  : chapterIndex === sceneIndex
                    ? isLastScene
                      ? 100
                      : Math.min(progress, 100)
                    : 0;

              return (
                <div
                  key={item.id}
                  className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-current/20"
                >
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-current"
                    style={{
                      width: `${width}%`,
                      transition: reducedMotion
                        ? "none"
                        : "width 100ms linear",
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Story scenes */}
          <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center py-6 text-center">
            {isLastScene ? (
              <ShareExperience />
            ) : scene.id === "student" ? (
              <StudentScene />
            ) : scene.id === "graduation" ? (
              <GraduationScene />
            ) : scene.id === "deadline" ||
              scene.id === "payday" ||
              scene.id === "pressure" ||
              scene.id === "discovery" ||
              scene.id === "conversion" ||
              scene.id === "payment" ? (
              <JourneyScenes sceneId={scene.id} />
            ) : (
              <>
                <motion.h1
                  initial={{
                    opacity: 0,
                    y: reducedMotion ? 0 : 30,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  className="text-6xl font-black leading-none tracking-tight md:text-9xl"
                >
                  {scene.title}
                </motion.h1>

                <p className="mt-6 text-2xl font-bold md:text-4xl">
                  {scene.subtitle}
                </p>
              </>
            )}
          </main>

          {/* Subtitles */}
          {showCaptions && scene.narration && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative z-20 mx-auto mb-5 max-w-3xl rounded-2xl bg-black/85 px-5 py-3 text-center text-sm leading-relaxed text-white md:text-base"
            >
              {scene.narration}
            </motion.div>
          )}

          {/* Navigation */}
          <footer className="relative z-20 flex items-center justify-between gap-3">
            <button
              onClick={previousScene}
              className="flex items-center gap-2 rounded-xl border border-current px-4 py-3 font-medium"
            >
              <ArrowLeft size={18} />
              Back
            </button>

            <span className="text-xs font-medium md:text-sm">
              {sceneIndex} / {STORY_SCENES.length - 1}
            </span>

            <button
              onClick={isLastScene ? replay : nextScene}
              className="flex items-center gap-2 rounded-xl border border-current px-4 py-3 font-medium"
            >
              {isLastScene ? "Replay" : "Continue"}

              {isLastScene ? (
                <RotateCcw size={18} />
              ) : (
                <ArrowRight size={18} />
              )}
            </button>
          </footer>

          <p className="mt-4 text-center text-[11px] opacity-70">
            Fictional dramatization · Created by Uzor
          </p>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
