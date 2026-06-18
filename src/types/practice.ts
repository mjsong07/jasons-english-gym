export type ExerciseMode = "picture" | "blank" | "sentence";

export type FeedbackKind = "idle" | "good" | "bad";

export interface MediaItem {
  id: string;
  title: string;
  shortTitle: string;
  caption: string;
  tags: string[];
  kind: "image" | "video" | "online" | "song";
  thumbnail: string;
  sourceUrl?: string;
  videoUrl?: string;
  imageFit?: "contain" | "cover";
  quote?: string;
  quoteEnglish?: string;
  artist?: string;
  contentLabel?: string;
}

export interface PictureOption {
  text: string;
  explain: string;
}

export interface PictureExercise {
  question: string;
  answer: string;
  options: PictureOption[];
  cn: string;
  tip: string;
  mediaPool?: string;
}

export interface BlankBankItem {
  word: string;
  explain: string;
}

export interface BlankExercise {
  sentence: string[];
  answer: string;
  bank: BlankBankItem[];
  cn: string;
  tip: string;
  mediaPool?: string;
}

export interface SentenceExercise {
  cn: string;
  words: string[];
  answer: string;
  pattern: string;
  tip: string;
  mediaPool?: string;
}

export interface TopicConfig {
  label: string;
  keywords: string;
  mediaPool: string;
  image: string;
  imageFit?: "contain" | "cover";
  caption: string;
  visualTags: string[];
  materials: string[];
  picture: PictureExercise[];
  blank: BlankExercise[];
  sentence: SentenceExercise[];
}

export interface OnlineTopicState {
  loading: boolean;
  loadedAt: Date | null;
  count: number;
  error: string;
  requestId: number;
}

export interface FeedbackState {
  kind: FeedbackKind;
  lines: string[];
  analysisLines: string[];
  analysisLoading: boolean;
}

export interface OnlineAnalysisPayload {
  type: "blank" | "sentence";
  typed: string;
  expected: string;
  attemptedSentence?: string;
  correctSentence?: string;
  cn?: string;
  pattern?: string;
  tip?: string;
}
