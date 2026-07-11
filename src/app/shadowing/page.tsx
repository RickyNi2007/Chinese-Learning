"use client";

import { useEffect, useRef, useState } from "react";
import shadowingData from "@/data/shadowing.json";
import { ChineseText } from "@/components/ChineseText";
import { AudioButton } from "@/components/AudioButton";
import { loadProgress, saveProgress, updateStreak } from "@/lib/progress";
import type { HskLevel, ShadowingLesson } from "@/lib/types";

const lessons = shadowingData as ShadowingLesson[];

export default function ShadowingPage() {
  const [level, setLevel] = useState<HskLevel>(2);
  const [lessonIndex, setLessonIndex] = useState(0);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const [showPinyin, setShowPinyin] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [looping, setLooping] = useState(false);
  const loopRef = useRef(false);

  const levelLessons = lessons.filter((l) => l.hskLevel === level);
  const lesson = levelLessons[lessonIndex] ?? levelLessons[0];
  const sentence = lesson?.sentences[sentenceIndex];

  useEffect(() => {
    loopRef.current = looping;
  }, [looping]);

  const speakSentence = (text: string, rate: number, onEnd?: () => void) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "zh-CN";
    utterance.rate = rate;
    utterance.onend = () => {
      if (loopRef.current) {
        speakSentence(text, rate, onEnd);
      } else {
        onEnd?.();
      }
    };
    window.speechSynthesis.speak(utterance);
  };

  const handlePlay = () => {
    if (!sentence) return;
    speakSentence(sentence.chinese, playbackRate * 0.85);
    const p = loadProgress();
    saveProgress(updateStreak(p));
  };

  const nextSentence = () => {
    if (!lesson) return;
    window.speechSynthesis?.cancel();
    setLooping(false);
    if (sentenceIndex < lesson.sentences.length - 1) {
      setSentenceIndex(sentenceIndex + 1);
    }
  };

  const prevSentence = () => {
    window.speechSynthesis?.cancel();
    setLooping(false);
    if (sentenceIndex > 0) setSentenceIndex(sentenceIndex - 1);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-bold">Shadowing Studio</h1>
      <p className="mb-6 text-zinc-600 dark:text-zinc-400">
        Listen to each sentence, then repeat aloud immediately. Try to match the tones and rhythm.
      </p>

      <div className="mb-6 flex flex-wrap gap-2">
        {([1, 2, 3, 4] as HskLevel[]).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => {
              setLevel(l);
              setLessonIndex(0);
              setSentenceIndex(0);
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              level === l ? "bg-red-600 text-white" : "bg-white ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-700"
            }`}
          >
            HSK {l}
          </button>
        ))}
      </div>

      {lesson && sentence && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="text-lg font-semibold">{lesson.title}</h2>
          <p className="mb-4 text-sm text-zinc-500">{lesson.description}</p>

          <p className="mb-2 text-sm text-zinc-500">
            Sentence {sentenceIndex + 1} of {lesson.sentences.length}
          </p>

          <div className="mb-4 rounded-xl bg-zinc-50 p-6 dark:bg-zinc-800">
            <ChineseText text={sentence.chinese} large />
            {showPinyin && <p className="mt-3 text-lg text-red-600">{sentence.pinyin}</p>}
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">{sentence.english}</p>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handlePlay}
              className="rounded-xl bg-red-600 px-5 py-2 font-medium text-white hover:bg-red-700"
            >
              ▶ Play
            </button>
            <AudioButton text={sentence.chinese} label="Replay" />
            <button
              type="button"
              onClick={() => setLooping(!looping)}
              className={`rounded-xl px-4 py-2 text-sm ring-1 ${
                looping ? "bg-red-100 ring-red-300" : "ring-zinc-200 dark:ring-zinc-700"
              }`}
            >
              {looping ? "Stop loop" : "Loop"}
            </button>
            <button
              type="button"
              onClick={() => setShowPinyin(!showPinyin)}
              className="rounded-xl px-4 py-2 text-sm ring-1 ring-zinc-200 dark:ring-zinc-700"
            >
              {showPinyin ? "Hide pinyin" : "Show pinyin"}
            </button>
          </div>

          <div className="mb-6">
            <label className="mb-1 block text-sm text-zinc-500">Speed: {playbackRate}x</label>
            <input
              type="range"
              min="0.5"
              max="1.25"
              step="0.25"
              value={playbackRate}
              onChange={(e) => setPlaybackRate(parseFloat(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-zinc-400">
              <span>Slow 0.5x</span>
              <span>Normal 1x</span>
              <span>Fast 1.25x</span>
            </div>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={prevSentence}
              disabled={sentenceIndex === 0}
              className="rounded-lg px-4 py-2 ring-1 ring-zinc-200 disabled:opacity-40 dark:ring-zinc-700"
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={nextSentence}
              disabled={sentenceIndex >= lesson.sentences.length - 1}
              className="rounded-lg bg-red-600 px-4 py-2 text-white disabled:opacity-40"
            >
              Next →
            </button>
          </div>
        </div>
      )}

      {levelLessons.length > 1 && (
        <div className="mt-4 flex gap-2">
          {levelLessons.map((l, i) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                setLessonIndex(i);
                setSentenceIndex(0);
              }}
              className={`rounded-lg px-3 py-1 text-sm ${
                lessonIndex === i ? "bg-red-600 text-white" : "ring-1 ring-zinc-200 dark:ring-zinc-700"
              }`}
            >
              {l.title}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
