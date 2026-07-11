import { getAllVocab } from "./dictionary";

const vocabWords = getAllVocab()
  .map((w) => w.simplified)
  .sort((a, b) => b.length - a.length);

export interface TextSegment {
  text: string;
  isWord: boolean;
}

/** Greedy longest-match segmentation using known vocabulary */
export function segmentChinese(text: string): TextSegment[] {
  const segments: TextSegment[] = [];
  let i = 0;

  while (i < text.length) {
    const ch = text[i];

    if (/[\s，。！？、；：""''（）\n]/.test(ch)) {
      segments.push({ text: ch, isWord: false });
      i += 1;
      continue;
    }

    if (!/[\u4e00-\u9fff]/.test(ch)) {
      segments.push({ text: ch, isWord: false });
      i += 1;
      continue;
    }

    let matched = ch;
    for (const word of vocabWords) {
      if (text.slice(i, i + word.length) === word && word.length > matched.length) {
        matched = word;
      }
    }

    segments.push({ text: matched, isWord: /[\u4e00-\u9fff]/.test(matched) });
    i += matched.length;
  }

  return segments;
}
