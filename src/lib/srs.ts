import type { SrsCardState, SrsRating } from "./types";

const MS_PER_DAY = 86_400_000;

export function createNewCard(wordId: string, hskLevel: SrsCardState["hskLevel"]): SrsCardState {
  return {
    wordId,
    hskLevel,
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    nextReview: Date.now(),
  };
}

/** SM-2 spaced repetition algorithm */
export function scheduleReview(card: SrsCardState, rating: SrsRating): SrsCardState {
  const now = Date.now();
  let { easeFactor, interval, repetitions } = card;

  if (rating === "again") {
    repetitions = 0;
    interval = 0;
    easeFactor = Math.max(1.3, easeFactor - 0.2);
    return {
      ...card,
      easeFactor,
      interval,
      repetitions,
      nextReview: now + MS_PER_DAY * 0.01,
      lastReviewed: now,
    };
  }

  if (rating === "hard") {
    easeFactor = Math.max(1.3, easeFactor - 0.15);
    interval = interval === 0 ? 1 : Math.max(1, interval * 1.2);
    repetitions += 1;
  } else if (rating === "good") {
    if (repetitions === 0) interval = 1;
    else if (repetitions === 1) interval = 3;
    else interval = Math.round(interval * easeFactor);
    repetitions += 1;
  } else {
    if (repetitions === 0) interval = 3;
    else if (repetitions === 1) interval = 7;
    else interval = Math.round(interval * easeFactor * 1.3);
    repetitions += 1;
    easeFactor += 0.15;
  }

  return {
    ...card,
    easeFactor,
    interval,
    repetitions,
    nextReview: now + interval * MS_PER_DAY,
    lastReviewed: now,
  };
}

export function isDue(card: SrsCardState, now = Date.now()): boolean {
  return card.nextReview <= now;
}

export function getDueCards(cards: SrsCardState[], now = Date.now()): SrsCardState[] {
  return cards.filter((c) => isDue(c, now)).sort((a, b) => a.nextReview - b.nextReview);
}
