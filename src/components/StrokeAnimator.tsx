"use client";

import { useEffect, useRef } from "react";
import HanziWriter from "hanzi-writer";

interface StrokeAnimatorProps {
  character: string;
  size?: number;
}

export function StrokeAnimator({ character, size = 120 }: StrokeAnimatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  useEffect(() => {
    if (!containerRef.current || !character || character.length !== 1) return;

    containerRef.current.innerHTML = "";
    writerRef.current = HanziWriter.create(containerRef.current, character, {
      width: size,
      height: size,
      padding: 5,
      showOutline: true,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 300,
    });
    writerRef.current.animateCharacter();

    return () => {
      writerRef.current = null;
    };
  }, [character, size]);

  if (character.length !== 1) {
    return (
      <p className="text-sm text-zinc-500">Select a single character to see stroke order.</p>
    );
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
