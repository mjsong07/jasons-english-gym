import type { MediaItem } from "../types/practice";

export const blankPlaceholder = "____";

export function normalizeText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.!?。！？,，]/g, "")
    .replace(/\s+/g, " ");
}

export function resolveExerciseValue<T>(value: T, media: MediaItem | null): T {
  if (typeof value === "string") return resolveMediaTokens(value, media) as T;
  if (Array.isArray(value)) return value.map((item) => resolveExerciseValue(item, media)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, resolveExerciseValue(item, media)])
    ) as T;
  }
  return value;
}

export function resolveMediaTokens(value: string, media: MediaItem | null) {
  if (!media) return value;
  return value.replace(/\{\{media\.([a-zA-Z]+)\}\}/g, (_, key) => getMediaToken(media, key));
}

export function getMediaToken(media: MediaItem, key: string) {
  if ((media as Record<string, string | undefined>)?.[key]) {
    return (media as Record<string, string>)[key];
  }
  const fallbackTokens: Record<string, string> = {
    quote: "唔好放弃",
    quoteEnglish: "Do not give up.",
    artist: "the singer",
    contentLabel: "节目"
  };
  return fallbackTokens[key] || "";
}

export function fillBlankPlaceholder(part: string, answer: string) {
  return hasBlankPlaceholder(part) ? part.replace(blankPlaceholder, answer) : part;
}

export function hasBlankPlaceholder(part: string) {
  return part.includes(blankPlaceholder);
}

export function getBlankSentenceWithAnswer(sentence: string[], answer: string) {
  return sentence.map((part) => fillBlankPlaceholder(part, answer || blankPlaceholder)).join(" ");
}

export function tokenizeWords(value: string) {
  return String(value || "").match(/[A-Za-z][A-Za-z'-]*/g) || [];
}

export function normalizeWord(value: string) {
  return String(value || "").toLowerCase().replace(/[^a-z'-]/g, "");
}

export function uniqueWords(words: string[]) {
  const seen = new Set<string>();
  return words.filter((word) => {
    const normalized = normalizeWord(word);
    if (!normalized || seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}

export function shuffle<T>(items: T[]) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[randomIndex]] = [items[randomIndex], items[index]];
  }
  return items;
}
