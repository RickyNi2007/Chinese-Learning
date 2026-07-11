export type HskLevel = 1 | 2 | 3 | 4;

export type SrsRating = "again" | "hard" | "good" | "easy";

export interface VocabWord {
  id: string;
  simplified: string;
  traditional: string;
  pinyin: string;
  english: string;
  hskLevel: HskLevel;
  example: string;
  examplePinyin: string;
  exampleEnglish: string;
}

export interface CharacterInfo {
  char: string;
  radical: string;
  radicalMeaning: string;
  strokeCount: number;
  decomposition: string;
}

export interface DictionaryEntry {
  simplified: string;
  traditional: string;
  pinyin: string;
  definitions: string[];
  hskLevel?: HskLevel;
  characters: CharacterInfo[];
  example?: string;
}

export interface SrsCardState {
  wordId: string;
  hskLevel: HskLevel;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: number;
  lastReviewed?: number;
}

export interface UserProgress {
  cards: Record<string, SrsCardState>;
  streak: number;
  lastStudyDate: string;
  wordsReviewedToday: number;
  minutesToday: number;
  savedWords: string[];
}

export interface ShadowingSentence {
  chinese: string;
  pinyin: string;
  english: string;
}

export interface ShadowingLesson {
  id: string;
  title: string;
  hskLevel: HskLevel;
  description: string;
  sentences: ShadowingSentence[];
}

export interface ReadingPassage {
  id: string;
  title: string;
  hskLevel: HskLevel;
  chinese: string;
  pinyin: string;
  english: string;
}

export interface ToneQuestion {
  id: string;
  syllable: string;
  pinyin: string;
  tone: 1 | 2 | 3 | 4;
  audioLabel: string;
  hskLevel: HskLevel;
}
