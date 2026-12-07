"use client";

import { useRef, useState } from "react";

/** Phones block autoplay, so guests tap once to start the couple's song. */
export function MusicButton({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  async function toggle() {
    const el = audio.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  }

  return (
    <>
      <audio ref={audio} src={src} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        className="fixed right-4 top-4 z-10 flex min-h-11 items-center gap-2 rounded-full bg-paper/90 px-4 text-sm text-ink shadow backdrop-blur"
      >
        <span aria-hidden="true">{playing ? "❚❚" : "♪"}</span>
        {playing ? "Pause music" : "Play music"}
      </button>
    </>
  );
}
