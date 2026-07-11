"use client";

import { useCallback, useMemo, useState } from "react";
import { AudioButton } from "@/components/AudioButton";
import { WordPopup } from "@/components/WordPopup";
import { getVocabByLevel, lookupWord } from "@/lib/dictionary";
import {
  getOrCreateCard,
  recordReview,
  saveProgress,
} from "@/lib/progress";
import { useProgress } from "@/lib/useProgress";
import { getDueCards, scheduleReview } from "@/lib/srs";
import type { HskLevel, SrsRating, VocabWord } from "@/lib/types";

export default function FlashcardsPage() {
  const [level, setLevel] = useState<HskLevel>(2);
  const progress = useProgress();
  const [queue, setQueue] = useState<VocabWord[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [popupWord, setPopupWord] = useState<string | null>(null);
  const [started, setStarted] = useState(false);

  const initQueue = useCallback(() => {
    if (!progress) return;
    const levelWords = getVocabByLevel(level);
    const cards = levelWords.map((w) => getOrCreateCard(progress, w.id, w.hskLevel));
    const dueIds = new Set(getDueCards(cards).map((c) => c.wordId));

    const dueWords = levelWords.filter((w) => dueIds.has(w.id));
    const newWords = levelWords.filter((w) => !progress.cards[w.id]);
    const combined = [...dueWords, ...newWords.filter((w) => !dueIds.has(w.id))];

    setQueue(combined.length > 0 ? combined : levelWords.slice(0, 10));
    setIndex(0);
    setFlipped(false);
    setStarted(true);
  }, [progress, level]);

  const current = queue[index];

  const handleRate = (rating: SrsRating) => {
    if (!progress || !current) return;

    const card = getOrCreateCard(progress, current.id, current.hskLevel);
    const updatedCard = scheduleReview(card, rating);
    const updatedProgress = recordReview({
      ...progress,
      cards: { ...progress.cards, [current.id]: updatedCard },
    });

    saveProgress(updatedProgress);
    setFlipped(false);

    if (index < queue.length - 1) {
      setIndex(index + 1);
    } else {
      setStarted(false);
      setQueue([]);
    }
  };

  const popupEntry = useMemo(() => (popupWord ? lookupWord(popupWord) : null), [popupWord]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold">SRS Flashcards</h1>
      <p className="mb-6 text-zinc-600 dark:text-zinc-400">
        Spaced repetition helps you remember words right before you forget them.
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {([1, 2, 3, 4] as HskLevel[]).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => {
              setLevel(l);
              setStarted(false);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              level === l ? "bg-red-600 text-white" : "bg-white ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-700"
            }`}
          >
            HSK {l}
          </button>
        ))}
      </div>

      {!started && (
        <button
          type="button"
          onClick={initQueue}
          className="w-full rounded-2xl bg-red-600 py-4 text-lg font-semibold text-white hover:bg-red-700"
        >
          Start HSK {level} review ({getVocabByLevel(level).length} words)
        </button>
      )}

      {started && current && (
        <div className="space-y-4">
          <p className="text-center text-sm text-zinc-500">
            Card {index + 1} of {queue.length}
          </p>

          <button
            type="button"
            onClick={() => setFlipped(!flipped)}
            className="w-full min-h-64 rounded-2xl border-2 border-zinc-200 bg-white p-8 shadow-sm transition hover:border-red-300 dark:border-zinc-700 dark:bg-zinc-900"
          >
            {!flipped ? (
              <div>
                <p className="text-5xl font-bold">{current.simplified}</p>
                <p className="mt-4 text-sm text-zinc-500">Tap to reveal · click character for details</p>
              </div>
            ) : (
              <div className="text-left">
                <p className="text-3xl font-bold">{current.simplified}</p>
                <p className="text-xl text-red-600">{current.pinyin}</p>
                <p className="mt-2 text-lg">{current.english}</p>
                <p className="mt-4 text-zinc-600 dark:text-zinc-400">{current.example}</p>
                <p className="text-sm text-zinc-500">{current.exampleEnglish}</p>
              </div>
            )}
          </button>

          <div className="flex justify-center gap-2">
            <button
              type="button"
              onClick={() => setPopupWord(current.simplified)}
              className="rounded-lg px-3 py-1 text-sm text-red-600 ring-1 ring-red-200 hover:bg-red-50"
            >
              Word details
            </button>
            <AudioButton text={current.simplified} label="Listen" />
          </div>

          {flipped && (
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {(
                [
                  ["again", "Again", "bg-zinc-200 dark:bg-zinc-700"],
                  ["hard", "Hard", "bg-amber-200 dark:bg-amber-900"],
                  ["good", "Good", "bg-emerald-200 dark:bg-emerald-900"],
                  ["easy", "Easy", "bg-blue-200 dark:bg-blue-900"],
                ] as const
              ).map(([rating, label, color]) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => handleRate(rating)}
                  className={`rounded-xl py-3 font-medium ${color}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {started && queue.length === 0 && (
        <p className="text-center text-zinc-500">Session complete! Great work.</p>
      )}

      <WordPopup entry={popupEntry} onClose={() => setPopupWord(null)} showSave={false} />
    </div>
  );
}
