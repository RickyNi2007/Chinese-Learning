"use client";

import { useEffect } from "react";
import type { DictionaryEntry } from "@/lib/types";
import { AudioButton } from "./AudioButton";
import { StrokeAnimator } from "./StrokeAnimator";

interface WordPopupProps {
  entry: DictionaryEntry | null;
  onClose: () => void;
  onSave?: () => void;
  showSave?: boolean;
}

export function WordPopup({ entry, onClose, onSave, showSave = true }: WordPopupProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!entry) return null;

  const primaryChar = entry.simplified[0];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center" onClick={onClose}>
      <div
        className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl dark:bg-zinc-900"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Dictionary entry for ${entry.simplified}`}
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <p className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">{entry.simplified}</p>
            {entry.traditional !== entry.simplified && (
              <p className="text-lg text-zinc-500">Traditional: {entry.traditional}</p>
            )}
            <p className="mt-1 text-xl text-red-600">{entry.pinyin}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-zinc-800"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {entry.hskLevel && (
          <span className="mb-3 inline-block rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-700 dark:bg-red-900/40 dark:text-red-300">
            HSK {entry.hskLevel}
          </span>
        )}

        <div className="mb-4">
          <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-zinc-500">Meanings</h3>
          <ul className="list-inside list-disc space-y-1 text-zinc-800 dark:text-zinc-200">
            {entry.definitions.map((def) => (
              <li key={def}>{def}</li>
            ))}
          </ul>
        </div>

        {entry.example && (
          <div className="mb-4 rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800">
            <h3 className="mb-1 text-sm font-semibold text-zinc-500">Example</h3>
            <p className="text-lg">{entry.example}</p>
          </div>
        )}

        <div className="mb-4">
          <AudioButton text={entry.simplified} label="Listen" />
        </div>

        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          {entry.characters.map((info) => (
            <div key={info.char} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-700">
              <p className="text-2xl font-bold">{info.char}</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Radical: {info.radical} ({info.radicalMeaning})
              </p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Strokes: {info.strokeCount}</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">Parts: {info.decomposition}</p>
            </div>
          ))}
        </div>

        {primaryChar && (
          <div className="mb-4">
            <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-zinc-500">Stroke Order</h3>
            <StrokeAnimator character={primaryChar} />
          </div>
        )}

        {showSave && onSave && (
          <button
            type="button"
            onClick={onSave}
            className="w-full rounded-xl bg-red-600 py-3 font-medium text-white transition hover:bg-red-700"
          >
            Save to review deck
          </button>
        )}
      </div>
    </div>
  );
}
