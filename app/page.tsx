'use client';
import { useState } from 'react';
import { Hearts } from '@/components/Hearts';
import { Music } from '@/components/Music';

const STEPS = [
  { title: 'I have something special for you, Priya ❤️', body: 'Close your eyes for 3 seconds… okay now open 😊' },
  { title: 'You are my favorite notification ✨', body: 'Every ping feels like a little spark in the dark.' },
  { title: 'Tiny promise', body: "I'll keep choosing you — on good days and glitch days 💖" },
  { title: 'For Priya', body: 'A soft hug, a warm coffee, and all my tomorrows. ☕️🤍' },
];

export default function Page() {
  const [i, setI] = useState(0);
  const last = i === STEPS.length - 1;

  return (
    <main className="relative min-h-dvh flex items-center justify-center overflow-hidden bg-gradient-to-b from-pink-900 to-fuchsia-950 text-white">
      <Hearts />
      {/* Use relative path so it works on GitHub Pages subpath too */}
      <Music src="love-song.mp3" />

      <section className="relative z-10 mx-6 max-w-3xl text-center">
        <h1 className="text-3xl md:text-5xl font-semibold text-pink-200 drop-shadow-sm">
          {STEPS[i].title}
        </h1>
        <p className="mt-4 text-base md:text-lg text-pink-100/80">
          {STEPS[i].body}
        </p>

        <div className="mt-10 flex items-center justify-center gap-3">
          {i > 0 && (
            <button onClick={() => setI((n) => Math.max(0, n - 1))} className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow">Back</button>
          )}
          <button onClick={() => setI((n) => (last ? 0 : n + 1))} className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow">
            {last ? 'Restart' : 'Next'}
          </button>
        </div>
      </section>
    </main>
  );
}
