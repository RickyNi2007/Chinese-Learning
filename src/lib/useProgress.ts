"use client";

import { useSyncExternalStore } from "react";
import { getDefaultProgress, loadProgress } from "./progress";
import type { UserProgress } from "./types";

function subscribe(callback: () => void) {
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener("chinese-learning-progress", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("chinese-learning-progress", handler);
  };
}

function getSnapshot(): UserProgress {
  return loadProgress();
}

function getServerSnapshot(): UserProgress {
  return getDefaultProgress();
}

export function useProgress(): UserProgress {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
