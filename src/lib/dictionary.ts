import type { DictionaryEntry, HskLevel } from "./types";
import { getCharactersInfo } from "./radicals";
import hsk1 from "@/data/hsk1.json";
import hsk2 from "@/data/hsk2.json";
import hsk3 from "@/data/hsk3.json";
import hsk4 from "@/data/hsk4.json";
import type { VocabWord } from "./types";

const allVocab: VocabWord[] = [
  ...(hsk1 as VocabWord[]),
  ...(hsk2 as VocabWord[]),
  ...(hsk3 as VocabWord[]),
  ...(hsk4 as VocabWord[]),
];

const vocabBySimplified = new Map<string, VocabWord>();
const vocabByLevel = new Map<HskLevel, VocabWord[]>();

for (const word of allVocab) {
  vocabBySimplified.set(word.simplified, word);
  const levelWords = vocabByLevel.get(word.hskLevel) ?? [];
  levelWords.push(word);
  vocabByLevel.set(word.hskLevel, levelWords);
}

export function getAllVocab(): VocabWord[] {
  return allVocab;
}

export function getVocabByLevel(level: HskLevel): VocabWord[] {
  return vocabByLevel.get(level) ?? [];
}

export function getVocabWord(id: string): VocabWord | undefined {
  return allVocab.find((w) => w.id === id);
}

export function lookupWord(text: string): DictionaryEntry | null {
  const trimmed = text.trim();
  if (!trimmed) return null;

  const vocab = vocabBySimplified.get(trimmed);
  if (vocab) {
    return {
      simplified: vocab.simplified,
      traditional: vocab.traditional,
      pinyin: vocab.pinyin,
      definitions: [vocab.english],
      hskLevel: vocab.hskLevel,
      characters: getCharactersInfo(vocab.simplified),
      example: vocab.example,
    };
  }

  return {
    simplified: trimmed,
    traditional: trimmed,
    pinyin: "—",
    definitions: ["No definition found — try a shorter word or check HSK vocabulary."],
    characters: getCharactersInfo(trimmed),
  };
}

export function getHskLevelForWord(text: string): HskLevel | undefined {
  return vocabBySimplified.get(text)?.hskLevel;
}
