"use client";

import { useEffect, useRef, useState } from "react";

interface StrokeAnimatorProps {
  character: string;
  size?: number;
}

export function StrokeAnimator({ character, size = 120 }: StrokeAnimatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<{ animateCharacter: () => void } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current || !character || character.length !== 1) return;

    let cancelled = false;
    setError(null);
    containerRef.current.innerHTML = "";

    async function loadWriter() {
      try {
        const { default: HanziWriter } = await import("hanzi-writer");
        if (cancelled || !containerRef.current) return;

        writerRef.current = HanziWriter.create(containerRef.current, character, {
          width: size,
          height: size,
          padding: 5,
          showOutline: true,
          strokeAnimationSpeed: 1,
          delayBetweenStrokes: 300,
        });
        writerRef.current.animateCharacter();
      } catch {
        if (!cancelled) {
          setError("Stroke animation unavailable (check internet connection).");
        }
      }
    }

    loadWriter();

    return () => {
      cancelled = true;
      writerRef.current = null;
    };
  }, [character, size]);

  if (character.length !== 1) {
    return (
      <p className="text-sm text-zinc-500">Select a single character to see stroke order.</p>
    );
  }

  if (error) {
    return <p className="text-sm text-amber-600">{error}</p>;
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div ref={containerRef} className="rounded-lg border border-zinc-200 bg-white p-2 dark:border-zinc-700 dark:bg-zinc-900" />
      <button
        type="button"
        className="text-xs text-red-600 hover:underline"
        onClick={() => writerRef.current?.animateCharacter()}
      >
        Replay animation
      </button>
    </div>
  );
}
