"use client";

import { useEffect, useState } from "react";
import { getDefaultProgress, loadProgress } from "./progress";
import type { UserProgress } from "./types";

export function useProgress(): UserProgress {
  const [progress, setProgress] = useState<UserProgress>(getDefaultProgress);

  useEffect(() => {
    // Load saved progress after mount to avoid server/client hydration mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional: read localStorage once on mount
    setProgress(loadProgress());

    const refresh = () => setProgress(loadProgress());
    window.addEventListener("storage", refresh);
    window.addEventListener("chinese-learning-progress", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("chinese-learning-progress", refresh);
    };
  }, []);

  return progress;
}
