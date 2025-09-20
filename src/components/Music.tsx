'use client';
import { useEffect, useRef, useState } from 'react';

export function Music({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (playing) {
      audioRef.current?.play().catch(() => {});
    } else {
      audioRef.current?.pause();
    }
  }, [playing]);

  return (
    <div className="absolute top-4 right-4 z-20">
      <audio ref={audioRef} src={src} loop preload="auto" />
      <button onClick={() => setPlaying(p => !p)} className="px-3 py-2 rounded-lg bg-pink-600/80 hover:bg-pink-500 text-white text-sm shadow">
        {playing ? '⏸ Pause Music' : '▶️ Play Music'}
      </button>
    </div>
  );
}
