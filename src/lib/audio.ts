
let audioContext: AudioContext | null = null;
let musicTimer: number | null = null;
let effectTimers: number[] = [];
let activeNodes: OscillatorNode[] = [];

let narrationAudio: HTMLAudioElement | null = null;
let narrationPlaying = false;

const voiceoverFiles: Record<string, string> = {
  student: "/voiceovers/student.mp3",
  deadline: "/voiceovers/deadline.mp3",
  payday: "/voiceovers/payday.mp3",
  pressure: "/voiceovers/pressure.mp3",
  discovery: "/voiceovers/discovery.mp3",
  conversion: "/voiceovers/conversion.mp3",
  payment: "/voiceovers/payment.mp3",
  graduation: "/voiceovers/graduation.mp3",
};

export function unlockAudio() {
  if (typeof window === "undefined") return;

  if (!audioContext) {
    audioContext = new AudioContext();
  }

  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }
}

function playTone(
  frequency: number,
  duration = 0.2,
  volume = 0.04,
  type: OscillatorType = "sine",
  delay = 0
) {
  if (!audioContext || audioContext.state !== "running") return;

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const start = audioContext.currentTime + delay;

  const adjustedVolume = narrationPlaying
    ? volume * 0.35
    : volume;

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.001, start);

  gain.gain.exponentialRampToValueAtTime(
    Math.max(0.001, adjustedVolume),
    start + 0.03
  );

  gain.gain.exponentialRampToValueAtTime(
    0.001,
    start + duration
  );

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  activeNodes.push(oscillator);

  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();

    activeNodes = activeNodes.filter(
      (node) => node !== oscillator
    );
  };

  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playNotification() {
  playTone(660, 0.15, 0.06);
  playTone(880, 0.25, 0.05, "sine", 0.15);
}

export function playSuccess() {
  [523.25, 659.25, 783.99, 1046.5].forEach(
    (note, index) => {
      playTone(note, 0.5, 0.05, "sine", index * 0.15);
    }
  );
}

export function playTick() {
  playTone(1800, 0.045, 0.055, "square");
  playTone(650, 0.06, 0.025, "triangle", 0.015);
}

export function playHeartbeat() {
  playTone(55, 0.22, 0.12, "sine");
  playTone(42, 0.18, 0.09, "sine", 0.25);
  playTone(90, 0.08, 0.025, "triangle");
}

export function playCelebration() {
  const notes = [
    523.25, 659.25, 783.99,
    1046.5, 783.99, 1046.5,
  ];

  notes.forEach((note, index) => {
    playTone(note, 0.8, 0.04, "triangle", index * 0.18);
  });
}

// ElevenLabs prerecorded narration

export function stopNarration() {
  const audio = narrationAudio;

  narrationAudio = null;
  narrationPlaying = false;

  if (audio) {
    audio.onended = null;
    audio.onerror = null;
    audio.onplay = null;
    audio.onpause = null;

    audio.pause();
    audio.currentTime = 0;
  }
}

export function playNarration(sceneId: string) {
  if (typeof window === "undefined") return;

  stopNarration();

  const file = voiceoverFiles[sceneId];

  if (!file) return;

  const audio = new Audio(file);

  narrationAudio = audio;

  audio.preload = "auto";
  audio.volume = 1;
  audio.playbackRate = 1;

  narrationPlaying = true;

  audio.onplay = () => {
    if (narrationAudio === audio) {
      narrationPlaying = true;
    }
  };

  audio.onpause = () => {
    if (narrationAudio === audio) {
      narrationPlaying = false;
    }
  };

  audio.onended = () => {
    if (narrationAudio === audio) {
      narrationPlaying = false;
    }
  };

  audio.onerror = () => {
    if (narrationAudio === audio) {
      narrationPlaying = false;
      console.warn("Voiceover failed to load:", file);
    }
  };

  void audio.play().catch((error) => {
    if (narrationAudio === audio) {
      narrationPlaying = false;
      console.warn("Voiceover playback failed:", error);
    }
  });
}

export function pauseNarration() {
  if (narrationAudio) {
    narrationAudio.pause();
  }

  narrationPlaying = false;

  if (audioContext?.state === "running") {
    void audioContext.suspend();
  }
}

export function resumeNarration() {
  unlockAudio();

  const audio = narrationAudio;

  if (!audio || audio.ended) return;

  narrationPlaying = true;

  void audio.play().catch((error) => {
    if (narrationAudio === audio) {
      narrationPlaying = false;

      console.warn(
        "Voiceover resume failed:",
        error
      );
    }
  });
}

export function isNarrationPlaying() {
  return narrationPlaying;
}

export function getNarrationDuration() {
  if (
    narrationAudio &&
    Number.isFinite(narrationAudio.duration)
  ) {
    return narrationAudio.duration;
  }

  return 0;
}

export function preloadVoiceovers() {
  if (typeof window === "undefined") return;

  Object.values(voiceoverFiles).forEach((file) => {
    const audio = new Audio();

    audio.preload = "auto";
    audio.src = file;
    audio.load();
  });
}

// Background music

export function startBackgroundMusic(sceneId: string) {
  if (typeof window === "undefined") return;

  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }

  const tense =
    sceneId === "deadline" ||
    sceneId === "pressure";

  const joyful =
    sceneId === "graduation" ||
    sceneId === "payment" ||
    sceneId === "conversion";

  const notes = tense
    ? [110, 130.81, 164.81, 130.81]
    : joyful
      ? [261.63, 329.63, 392, 523.25]
      : [130.81, 164.81, 196, 261.63];

  let index = 0;

  const play = () => {
    playTone(
      notes[index % notes.length],
      1.7,
      0.012,
      "sine"
    );

    index++;
  };

  play();

  musicTimer = window.setInterval(
    play,
    tense ? 1000 : 1800
  );
}

function scheduleEffect(
  effect: () => void,
  delay: number
) {
  effectTimers.push(
    window.setTimeout(effect, delay)
  );
}

export function playSuspense() {
  playTone(55, 2.5, 0.045, "sine");
  playTone(82.41, 2.2, 0.025, "triangle");
  playTone(110, 1.8, 0.018, "sine", 0.3);
}

export function playError() {
  playTone(220, 0.15, 0.06, "triangle");
  playTone(130, 0.3, 0.05, "triangle", 0.15);
}

export function playHope() {
  [261.63, 329.63, 392, 523.25].forEach(
    (note, index) => {
      playTone(
        note,
        1.1,
        0.035,
        "sine",
        index * 0.25
      );
    }
  );
}

export function playRiser() {
  for (let i = 0; i < 16; i++) {
    playTone(
      150 + i * 55,
      0.25,
      0.015 + i * 0.001,
      "triangle",
      i * 0.09
    );
  }
}

export function playImpact() {
  playTone(45, 0.7, 0.09, "sine");
  playTone(130, 0.25, 0.04, "triangle");
}

export function playVictory() {
  const notes = [
    261.63,
    329.63,
    392,
    523.25,
    659.25,
    783.99,
  ];

  notes.forEach((note, index) => {
    playTone(
      note,
      1.5,
      0.045,
      "triangle",
      index * 0.22
    );
  });
}

// Scene audio controller

export function playSceneAudio(
  sceneId: string,
  _narration?: string
) {
  if (typeof window === "undefined") return;

  stopAudio();
  unlockAudio();

  playNarration(sceneId);
  startBackgroundMusic(sceneId);

  switch (sceneId) {
    case "student":
      scheduleEffect(playHope, 100);
      scheduleEffect(playNotification, 3000);
      break;

    case "deadline":
      scheduleEffect(playImpact, 0);
      scheduleEffect(playSuspense, 300);

      for (let i = 0; i < 10; i++) {
        scheduleEffect(playTick, i * 1000);
      }

      scheduleEffect(playHeartbeat, 5000);
      scheduleEffect(playHeartbeat, 7500);
      break;

    case "payday":
      scheduleEffect(playNotification, 500);
      scheduleEffect(playSuccess, 1000);
      break;

    case "pressure":
      scheduleEffect(playSuspense, 0);
      scheduleEffect(playError, 300);
      scheduleEffect(playError, 1100);
      scheduleEffect(playError, 1900);

      for (let i = 0; i < 12; i++) {
        scheduleEffect(playTick, i * 850);
      }

      for (let i = 0; i < 5; i++) {
        scheduleEffect(playHeartbeat, i * 2000);
      }

      scheduleEffect(playRiser, 9500);
      break;

    case "discovery":
      for (let i = 0; i < 5; i++) {
        scheduleEffect(playNotification, i * 1500);
      }

      scheduleEffect(playHope, 6500);
      break;

    case "conversion":
      scheduleEffect(playRiser, 1500);
      scheduleEffect(playSuccess, 4000);
      scheduleEffect(playHope, 4500);
      break;

    case "payment":
      scheduleEffect(playImpact, 100);
      scheduleEffect(playSuccess, 700);
      scheduleEffect(playVictory, 1800);
      break;

    case "graduation":
      scheduleEffect(playCelebration, 600);
      scheduleEffect(playVictory, 1800);
      scheduleEffect(playHope, 5000);
      break;
  }
}

// Stop all active audio

export function stopAudio() {
  if (typeof window === "undefined") return;

  stopNarration();

  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }

  effectTimers.forEach((timer) => {
    window.clearTimeout(timer);
  });

  effectTimers = [];

  activeNodes.forEach((node) => {
    try {
      node.stop();
    } catch {
      // Node may already have stopped.
    }
  });

  activeNodes = [];

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
