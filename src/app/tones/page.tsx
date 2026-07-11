"use client";

import { useMemo, useState } from "react";
import tonesData from "@/data/tones.json";
import { AudioButton } from "@/components/AudioButton";
import type { HskLevel, ToneQuestion } from "@/lib/types";

const questions = tonesData as ToneQuestion[];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function TonesPage() {
  const [level, setLevel] = useState<HskLevel>(2);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [feedback, setFeedback] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const quizQuestions = useMemo(
    () => shuffle(questions.filter((q) => q.hskLevel <= level)).slice(0, 10),
    [level]
  );

  const current = quizQuestions[currentIndex];

  const handleAnswer = (tone: number) => {
    if (!current) return;
    const correct = tone === current.tone;
    setScore((s) => ({
      correct: s.correct + (correct ? 1 : 0),
      total: s.total + 1,
    }));
    setFeedback(
      correct
        ? `Correct! ${current.syllable} = ${current.pinyin}`
        : `Not quite. ${current.syllable} is ${current.pinyin} (tone ${current.tone})`
    );

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < quizQuestions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setScore({ correct: 0, total: 0 });
    setFeedback(null);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold">Tone Trainer</h1>
      <p className="mb-6 text-zinc-600 dark:text-zinc-400">
        Listen carefully, then pick the correct tone. Mandarin has 4 main tones plus a neutral tone.
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {([1, 2, 3, 4] as HskLevel[]).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => {
              setLevel(l);
              resetQuiz();
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              level === l ? "bg-red-600 text-white" : "bg-white ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-700"
            }`}
          >
            Up to HSK {l}
          </button>
        ))}
      </div>

      <div className="mb-4 rounded-xl bg-zinc-100 px-4 py-2 text-sm dark:bg-zinc-800">
        Score: {score.correct} / {score.total}
        {currentIndex >= quizQuestions.length && score.total > 0 && (
          <span className="ml-2 font-medium text-red-600">
            — {Math.round((score.correct / score.total) * 100)}%
          </span>
        )}
      </div>

      {current && currentIndex < quizQuestions.length ? (
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="mb-2 text-sm text-zinc-500">
            Question {currentIndex + 1} of {quizQuestions.length}
          </p>
          <p className="mb-2 text-5xl font-bold">{current.syllable}</p>
          <p className="mb-6 text-sm text-zinc-500">{current.audioLabel}</p>

          <div className="mb-6 flex justify-center">
            <AudioButton text={current.syllable} label="Play tone" />
          </div>

          <p className="mb-4 font-medium">Which tone is this?</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {([1, 2, 3, 4] as const).map((tone) => (
              <button
                key={tone}
                type="button"
                onClick={() => handleAnswer(tone)}
                className="rounded-xl bg-zinc-100 py-4 text-lg font-semibold transition hover:bg-red-100 dark:bg-zinc-800 dark:hover:bg-red-950/40"
              >
                Tone {tone}
              </button>
            ))}
          </div>

          {feedback && (
            <p className={`mt-4 text-sm font-medium ${feedback.startsWith("Correct") ? "text-emerald-600" : "text-amber-600"}`}>
              {feedback}
            </p>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="mb-4 text-lg font-semibold">Quiz complete!</p>
          <p className="mb-4 text-zinc-600">
            You got {score.correct} out of {score.total} correct.
          </p>
          <button
            type="button"
            onClick={resetQuiz}
            className="rounded-xl bg-red-600 px-6 py-3 font-medium text-white hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-2 font-semibold">Tone guide</h2>
        <ul className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <li><strong>Tone 1</strong> — high and flat (mā 妈)</li>
          <li><strong>Tone 2</strong> — rising (má 麻)</li>
          <li><strong>Tone 3</strong> — dip then rise (mǎ 马)</li>
          <li><strong>Tone 4</strong> — sharp fall (mà 骂)</li>
        </ul>
      </section>
    </div>
  );
}
