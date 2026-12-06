"use client";

import { Music, Pause, Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { getMusicBox } from "@/utils/musicBox";

/** Visible play/pause + mute controls. Music never starts without a tap. */
export function AudioControls({ autoStart }: { autoStart: boolean }) {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  // reflect the real state of the shared music box (film mode can change it too)
  useEffect(() => {
    const mb = getMusicBox();
    const sync = () => {
      setPlaying(mb.playing);
      setMuted(mb.isMuted);
    };
    sync();
    return mb.subscribe(sync);
  }, []);

  // music was already started inside the gift-opening tap; this only confirms it
  useEffect(() => {
    if (autoStart && !getMusicBox().playing) getMusicBox().play();
  }, [autoStart]);

  const toggle = async () => {
    const mb = getMusicBox();
    if (mb.playing) mb.pause();
    else await mb.play();
  };

  const toggleMute = () => getMusicBox().setMuted(!muted);

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        aria-pressed={playing}
        className="grid h-10 w-10 place-items-center rounded-full text-cream/80 transition hover:bg-cream/10 hover:text-champagne"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Music className="h-4 w-4" />}
      </button>
      {playing && (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute music" : "Mute music"}
          aria-pressed={muted}
          className="grid h-10 w-10 place-items-center rounded-full text-cream/80 transition hover:bg-cream/10 hover:text-champagne"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
}
