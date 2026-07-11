"use client";

import type { HskLevel, SrsCardState, UserProgress } from "./types";
import { createNewCard } from "./srs";

const STORAGE_KEY = "chinese-learning-progress";

export function getDefaultProgress(): UserProgress {
  return {
    cards: {},
    streak: 0,
    lastStudyDate: "",
    wordsReviewedToday: 0,
    minutesToday: 0,
    savedWords: [],
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === "undefined") return getDefaultProgress();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    return { ...getDefaultProgress(), ...JSON.parse(raw) };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new Event("chinese-learning-progress"));
}

export function getOrCreateCard(
  progress: UserProgress,
  wordId: string,
  hskLevel: HskLevel
): SrsCardState {
  if (!progress.cards[wordId]) {
    progress.cards[wordId] = createNewCard(wordId, hskLevel);
  }
  return progress.cards[wordId];
}

export function updateStreak(progress: UserProgress): UserProgress {
  const today = new Date().toISOString().slice(0, 10);
  if (progress.lastStudyDate === today) return progress;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().slice(0, 10);

  const streak =
    progress.lastStudyDate === yesterdayStr ? progress.streak + 1 : 1;

  return {
    ...progress,
    streak,
    lastStudyDate: today,
    wordsReviewedToday: progress.lastStudyDate === today ? progress.wordsReviewedToday : 0,
    minutesToday: progress.lastStudyDate === today ? progress.minutesToday : 0,
  };
}

export function recordReview(progress: UserProgress): UserProgress {
  const updated = updateStreak(progress);
  return {
    ...updated,
    wordsReviewedToday: updated.wordsReviewedToday + 1,
  };
}

export function getDueCount(progress: UserProgress, hskLevels?: HskLevel[]): number {
  const now = Date.now();
  return Object.values(progress.cards).filter((card) => {
    const levelMatch = !hskLevels || hskLevels.includes(card.hskLevel);
    return levelMatch && card.nextReview <= now;
  }).length;
}

export function saveWordToDeck(progress: UserProgress, wordId: string, hskLevel: HskLevel): UserProgress {
  const savedWords = progress.savedWords.includes(wordId)
    ? progress.savedWords
    : [...progress.savedWords, wordId];

  const cards = { ...progress.cards };
  if (!cards[wordId]) {
    cards[wordId] = createNewCard(wordId, hskLevel);
  }

  return { ...progress, savedWords, cards };
}

export function getWordStatus(
  progress: UserProgress,
  wordId: string
): "new" | "learning" | "known" {
  const card = progress.cards[wordId];
  if (!card) return "new";
  if (card.repetitions >= 3 && card.interval >= 7) return "known";
  return "learning";
}
