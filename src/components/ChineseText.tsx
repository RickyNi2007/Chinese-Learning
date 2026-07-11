"use client";

import { useState } from "react";
import { segmentChinese } from "@/lib/segmenter";
import { lookupWord } from "@/lib/dictionary";
import type { DictionaryEntry, UserProgress } from "@/lib/types";
import { WordPopup } from "./WordPopup";
import { getWordStatus } from "@/lib/progress";
import { getAllVocab } from "@/lib/dictionary";

const vocabBySimplified = new Map(getAllVocab().map((w) => [w.simplified, w.id]));

interface ChineseTextProps {
  text: string;
  progress?: UserProgress;
  onSaveWord?: (word: string) => void;
  className?: string;
  large?: boolean;
}

export function ChineseText({ text, progress, onSaveWord, className = "", large = false }: ChineseTextProps) {
  const [selected, setSelected] = useState<DictionaryEntry | null>(null);
  const segments = segmentChinese(text);
  const textSize = large ? "text-2xl leading-relaxed" : "text-lg leading-relaxed";

  const handleWordClick = (word: string) => {
    const entry = lookupWord(word);
    if (entry) setSelected(entry);
  };

  return (
    <>
      <p className={`${textSize} ${className}`}>
        {segments.map((seg, i) => {
          if (!seg.isWord) {
            return <span key={`${seg.text}-${i}`}>{seg.text}</span>;
          }

          const wordId = vocabBySimplified.get(seg.text) ?? seg.text;
          const status = progress ? getWordStatus(progress, wordId) : "new";

          const colorClass =
            status === "known"
              ? "text-emerald-700 dark:text-emerald-400"
              : status === "learning"
                ? "text-amber-700 dark:text-amber-400"
                : "text-zinc-900 dark:text-zinc-100";

          return (
            <button
              key={`${seg.text}-${i}`}
              type="button"
              onClick={() => handleWordClick(seg.text)}
              className={`cursor-pointer rounded px-0.5 underline decoration-dotted decoration-red-400/60 underline-offset-4 transition hover:bg-red-50 hover:decoration-red-600 dark:hover:bg-red-950/30 ${colorClass}`}
            >
              {seg.text}
            </button>
          );
        })}
      </p>

      <WordPopup
        entry={selected}
        onClose={() => setSelected(null)}
        onSave={
          onSaveWord && selected
            ? () => {
                onSaveWord(selected.simplified);
                setSelected(null);
              }
            : undefined
        }
      />
    </>
  );
}
