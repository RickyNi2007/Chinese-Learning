"use client";

import { useState } from "react";
import readings from "@/data/readings.json";
import { ChineseText } from "@/components/ChineseText";
import {
  getOrCreateCard,
  saveProgress,
  saveWordToDeck,
} from "@/lib/progress";
import { useProgress } from "@/lib/useProgress";
import { getAllVocab } from "@/lib/dictionary";
import type { HskLevel, ReadingPassage } from "@/lib/types";

const passages = readings as ReadingPassage[];
const vocabBySimplified = new Map(getAllVocab().map((w) => [w.simplified, w]));

export default function ReaderPage() {
  const [level, setLevel] = useState<HskLevel>(2);
  const baseProgress = useProgress();
  const [localProgress, setLocalProgress] = useState<typeof baseProgress | null>(null);
  const progress = localProgress ?? baseProgress;
  const [passageIndex, setPassageIndex] = useState(0);

  const filtered = passages.filter((p) => p.hskLevel === level);
  const passage = filtered[passageIndex] ?? filtered[0];

  const handleSaveWord = (word: string) => {
    const vocab = vocabBySimplified.get(word);
    const hskLevel = vocab?.hskLevel ?? level;
    const wordId = vocab?.id ?? word;
    const updated = saveWordToDeck(progress, wordId, hskLevel);
    if (!updated.cards[wordId]) {
      getOrCreateCard(updated, wordId, hskLevel);
    }
    setLocalProgress(updated);
    saveProgress(updated);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold">Graded Reader</h1>
      <p className="mb-6 text-zinc-600 dark:text-zinc-400">
        Click any word or phrase to see pinyin, meanings, radicals, stroke order, and HSK level.
        <span className="ml-2 text-emerald-600">Green</span> = known,
        <span className="ml-1 text-amber-600">amber</span> = learning,
        <span className="ml-1">black</span> = new.
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {([1, 2, 3, 4] as HskLevel[]).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => {
              setLevel(l);
              setPassageIndex(0);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              level === l ? "bg-red-600 text-white" : "bg-white ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-700"
            }`}
          >
            HSK {l}
          </button>
        ))}
      </div>

      {passage && (
        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-1 text-xl font-semibold">{passage.title}</h2>
          <span className="mb-4 inline-block rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-700 dark:bg-red-900/40 dark:text-red-300">
            HSK {passage.hskLevel}
          </span>

          <div className="mb-4">
            <ChineseText
              text={passage.chinese}
              progress={progress}
              onSaveWord={handleSaveWord}
              large
            />
          </div>

          <details className="mb-2">
            <summary className="cursor-pointer text-sm font-medium text-zinc-500">Show pinyin</summary>
            <p className="mt-2 text-lg text-red-600">{passage.pinyin}</p>
          </details>

          <details>
            <summary className="cursor-pointer text-sm font-medium text-zinc-500">Show English</summary>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">{passage.english}</p>
          </details>
        </article>
      )}

      {filtered.length > 1 && (
        <div className="mt-4 flex justify-between">
          <button
            type="button"
            disabled={passageIndex === 0}
            onClick={() => setPassageIndex((i) => i - 1)}
            className="rounded-lg px-4 py-2 text-sm ring-1 ring-zinc-200 disabled:opacity-40 dark:ring-zinc-700"
          >
            ← Previous
          </button>
          <button
            type="button"
            disabled={passageIndex >= filtered.length - 1}
            onClick={() => setPassageIndex((i) => i + 1)}
            className="rounded-lg px-4 py-2 text-sm ring-1 ring-zinc-200 disabled:opacity-40 dark:ring-zinc-700"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
