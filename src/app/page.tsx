"use client";

import Link from "next/link";
import { useState } from "react";
import { getDueCount } from "@/lib/progress";
import { useProgress } from "@/lib/useProgress";
import type { HskLevel } from "@/lib/types";

const modules = [
  {
    href: "/flashcards",
    title: "SRS Flashcards",
    desc: "Review HSK 1–4 vocabulary with spaced repetition",
    icon: "🃏",
    skill: "Read & Recall",
  },
  {
    href: "/reader",
    title: "Graded Reader",
    desc: "Tap any word for pinyin, radicals, strokes, and HSK level",
    icon: "📖",
    skill: "Read",
  },
  {
    href: "/shadowing",
    title: "Shadowing Studio",
    desc: "Listen and repeat native sentences at your pace",
    icon: "🎧",
    skill: "Listen & Speak",
  },
  {
    href: "/tones",
    title: "Tone Trainer",
    desc: "Train your ear on the four tones and tone pairs",
    icon: "🎵",
    skill: "Listen & Speak",
  },
];

export default function DashboardPage() {
  const progress = useProgress();
  const [focusLevel, setFocusLevel] = useState<HskLevel>(2);

  const dueAll = getDueCount(progress);
  const dueFocus = getDueCount(progress, [2, 3]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <section className="mb-8 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 p-8 text-white shadow-lg">
        <p className="mb-1 text-sm font-medium uppercase tracking-wider text-red-200">Daily practice</p>
        <h1 className="mb-2 text-3xl font-bold sm:text-4xl">你好！Ready to learn?</h1>
        <p className="max-w-xl text-red-100">
          Primary focus: HSK 2–3. Build speaking, listening, reading, and typing skills
          to communicate naturally with native speakers.
        </p>
      </section>

      <section className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500">Streak</p>
          <p className="text-3xl font-bold text-red-600">{progress.streak} days</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500">Due reviews (HSK 2–3)</p>
          <p className="text-3xl font-bold text-red-600">{dueFocus}</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500">Reviewed today</p>
          <p className="text-3xl font-bold text-red-600">{progress.wordsReviewedToday}</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-3 text-lg font-semibold">HSK focus level</h2>
        <div className="flex flex-wrap gap-2">
          {([1, 2, 3, 4] as HskLevel[]).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => setFocusLevel(level)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                focusLevel === level
                  ? "bg-red-600 text-white"
                  : "bg-white text-zinc-700 ring-1 ring-zinc-200 hover:ring-red-300 dark:bg-zinc-900 dark:text-zinc-300 dark:ring-zinc-700"
              }`}
            >
              HSK {level}
              {level === 2 || level === 3 ? " ★" : ""}
            </button>
          ))}
        </div>
        <p className="mt-2 text-sm text-zinc-500">
          ★ = primary focus. HSK 1 for review, HSK 4 for stretch goals.
        </p>
      </section>

      {dueAll > 0 && (
        <section className="mb-8">
          <Link
            href="/flashcards"
            className="flex items-center justify-between rounded-2xl border-2 border-red-200 bg-red-50 p-5 transition hover:border-red-400 dark:border-red-900 dark:bg-red-950/30"
          >
            <div>
              <p className="font-semibold text-red-800 dark:text-red-300">Today&apos;s reviews ready</p>
              <p className="text-sm text-red-600 dark:text-red-400">{dueAll} cards waiting</p>
            </div>
            <span className="text-2xl">→</span>
          </Link>
        </section>
      )}

      <section>
        <h2 className="mb-4 text-lg font-semibold">Learning modules</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {modules.map((mod) => (
            <Link
              key={mod.href}
              href={mod.href}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-red-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-2xl">{mod.icon}</span>
                <h3 className="font-semibold group-hover:text-red-600">{mod.title}</h3>
              </div>
              <p className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">{mod.desc}</p>
              <span className="text-xs font-medium uppercase tracking-wide text-red-600">{mod.skill}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-2 font-semibold">Suggested 15-minute routine</h2>
        <ol className="list-inside list-decimal space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
          <li>5 min — SRS flashcard reviews (HSK 2–3)</li>
          <li>5 min — Shadowing practice (repeat aloud)</li>
          <li>5 min — Reader or tone trainer</li>
        </ol>
      </section>
    </div>
  );
}
