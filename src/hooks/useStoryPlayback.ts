
"use client";

import { useEffect, useRef, useState } from "react";

export default function useStoryPlayback(
  sceneIndex: number,
  duration: number,
  playing: boolean,
  onComplete: () => void
) {
  const [clock, setClock] = useState({
    sceneIndex: -1,
    elapsed: 0,
  });

  const elapsedRef = useRef(0);
  const activeSceneRef = useRef(-1);
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);

  // Keep the latest completion callback
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Reset the timer when the scene changes
  useEffect(() => {
    activeSceneRef.current = sceneIndex;
    elapsedRef.current = 0;
    completedRef.current = false;
  }, [sceneIndex]);

  // Main playback timer
  useEffect(() => {
    if (!playing || duration <= 0) return;
    if (completedRef.current) return;

    let lastTime = performance.now();

    const timer = window.setInterval(() => {
      if (
        activeSceneRef.current !== sceneIndex ||
        completedRef.current
      ) {
        return;
      }

      const now = performance.now();
      const delta = (now - lastTime) / 1000;

      lastTime = now;

      elapsedRef.current = Math.min(
        elapsedRef.current + delta,
        duration
      );

      setClock({
        sceneIndex,
        elapsed: elapsedRef.current,
      });

      if (elapsedRef.current >= duration) {
        completedRef.current = true;

        window.clearInterval(timer);

        onCompleteRef.current();
      }
    }, 50);

    return () => {
      window.clearInterval(timer);
    };
  }, [sceneIndex, duration, playing]);

  const elapsed =
    clock.sceneIndex === sceneIndex
      ? Math.min(clock.elapsed, duration)
      : 0;

  const progress =
    duration > 0
      ? Math.min((elapsed / duration) * 100, 100)
      : 100;

  return {
    elapsed,
    progress,
    remaining: Math.max(0, duration - elapsed),
  };
}
