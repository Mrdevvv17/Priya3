'use client';
import { useEffect, useMemo, useState } from 'react';

export function Hearts() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const hearts = useMemo(() => Array.from({ length: 28 }, (_, i) => ({
    id: i, left: Math.random() * 100, size: Math.random() * 1.5 + 1,
    delay: Math.random() * 5, duration: 6 + Math.random() * 6,
  })), []);

  return (
    <div aria-hidden className="absolute inset-0 overflow-hidden">
      {hearts.map(h => (
        <span key={h.id}
          className={`absolute text-pink-300/70 select-none ${ready ? 'animate-floatHeart' : ''}`}
          style={{left: `${h.left}%`, fontSize: `${h.size}rem`, animationDelay: `${h.delay}s`, animationDuration: `${h.duration}s`}}>
          ❤
        </span>
      ))}
    </div>
  );
}
