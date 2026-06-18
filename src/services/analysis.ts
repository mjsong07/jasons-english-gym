import type { OnlineAnalysisPayload } from "../types/practice";
import { normalizeWord, tokenizeWords, uniqueWords } from "./text";

const onlineAnalysisCache = new Map<string, string[]>();

export async function runOnlineAnalysis(payload: OnlineAnalysisPayload) {
  const cacheKey = JSON.stringify(payload);
  const cached = onlineAnalysisCache.get(cacheKey);
  if (cached) return cached;

  const lines: string[] = [];
  const grammarText = payload.attemptedSentence || payload.typed;
  let grammar: any = null;
  let grammarError = "";

  try {
    grammar = await checkGrammarOnline(grammarText);
  } catch (error) {
    grammarError = getReadableError(error);
  }

  lines.push(...buildChineseOnlineAnalysis(payload, grammar, grammarError));

  const lookupWord = getLookupCandidates(payload)[0];
  if (lookupWord) {
    const lookup = await lookupWordOnline(lookupWord);
    const dictionaryLine = formatDictionaryLine(lookupWord, lookup);
    if (dictionaryLine) lines.push(dictionaryLine);
  }

  if (payload.correctSentence) lines.push(`跟读建议：${payload.correctSentence}`);
  onlineAnalysisCache.set(cacheKey, lines);
  return lines;
}

export function getSentenceDiff(typed: string, expected: string) {
  const expectedWords = tokenizeWords(expected);
  const actualWords = tokenizeWords(typed);
  const expectedNormalized = expectedWords.map(normalizeWord);
  const actualNormalized = actualWords.map(normalizeWord);
  const missing = expectedWords.filter((word) => !actualNormalized.includes(normalizeWord(word)));
  const extra = actualWords.filter((word) => !expectedNormalized.includes(normalizeWord(word)));
  const misplaced = expectedWords.filter((word, expectedIndex) => {
    const actualIndex = actualNormalized.indexOf(normalizeWord(word));
    return actualIndex >= 0 && Math.abs(actualIndex - expectedIndex) > 1;
  });

  return {
    actualWords,
    expectedWords,
    missing: uniqueWords(missing),
    extra: uniqueWords(extra),
    misplaced: uniqueWords(misplaced)
  };
}

export function describeMainSentenceProblem(diff: ReturnType<typeof getSentenceDiff>) {
  if (diff.actualWords.length === 0) return "重点问题：还没有输入完整句子，造句题不能只看词块。";
  if (diff.misplaced.length > 0 && diff.missing.length > 0) return "重点问题：词序不自然，而且少了关键词。";
  if (diff.misplaced.length > 0) return "重点问题：单词大体相关，但顺序不符合英语句型。";
  if (diff.missing.length > 0) return "重点问题：句子里少了关键词。";
  if (diff.extra.length > 0) return "重点问题：句子里多了不适合本题语境的词。";
  return "重点问题：单词基本都对，但句型、大小写或标点还要对齐正确答案。";
}

export function buildSentenceFixLines(diff: ReturnType<typeof getSentenceDiff>, expectedSentence: string) {
  const lines: string[] = [];
  if (diff.missing.length > 0) lines.push(`缺少的词：${formatWordList(diff.missing)}。`);
  if (diff.extra.length > 0) lines.push(`多出来或不合适的词：${formatWordList(diff.extra)}。`);
  if (diff.misplaced.length > 0) lines.push(`词序问题：${buildPositionHint(diff.misplaced[0], diff.expectedWords)}。`);

  const chunks = splitSentenceChunks(expectedSentence);
  if (chunks.length > 1) lines.push(`建议分块：${chunks.join(" / ")}`);
  lines.push(`怎么改：直接按正确顺序写成 ${expectedSentence}`);
  return lines;
}

function buildChineseOnlineAnalysis(payload: OnlineAnalysisPayload, grammar: any, grammarError: string) {
  const lines = ["联网分析（中文）："];

  if (payload.type === "sentence") {
    const diff = getSentenceDiff(payload.typed, payload.correctSentence || payload.expected);
    lines.push(describeMainSentenceProblem(diff));
    lines.push(...buildSentenceFixLines(diff, payload.correctSentence || payload.expected));
    if (payload.pattern) lines.push(`本题句型：${payload.pattern}`);
  } else {
    lines.push(describeBlankProblem(payload));
  }

  const matches = grammar?.matches || [];
  if (grammarError) {
    lines.push(`联网语法检查：暂时没有拿到结果，原因是${grammarError}。先按上面的中文错因修改。`);
  } else if (matches.length > 0) {
    const replacement = matches[0].replacements?.[0]?.value;
    lines.push(
      replacement
        ? `联网语法检查：可能有拼写或语法问题，建议替换为 ${replacement}。`
        : "联网语法检查：可能有拼写或语法问题，建议回到正确句子对照。"
    );
  } else {
    lines.push("联网语法检查：没有发现明显拼写错误；这类词序和语义搭配问题，在线工具不一定能抓到。");
  }

  return lines;
}

function describeBlankProblem(payload: OnlineAnalysisPayload) {
  const typed = payload.typed || "空白";
  const expected = payload.expected || "";
  return `重点问题：你填的是 ${typed}，但这个空要填 ${expected}。先看翻译，再看词性和固定搭配。`;
}

async function checkGrammarOnline(text: string) {
  const response = await fetch("https://api.languagetool.org/v2/check", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ text, language: "en-US" })
  });
  if (!response.ok) throw new Error("LanguageTool request failed");
  return response.json();
}

async function lookupWordOnline(word: string) {
  const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
  if (!response.ok) return null;

  const data = await response.json();
  const meaning = data?.[0]?.meanings?.[0];
  const definition = meaning?.definitions?.[0]?.definition;
  if (!meaning && !definition) return null;
  return {
    partOfSpeech: meaning?.partOfSpeech || "word",
    definition: definition || ""
  };
}

function getLookupCandidates(payload: OnlineAnalysisPayload) {
  const expected = payload.correctSentence || payload.expected || "";
  const diff = getSentenceDiff(payload.typed, expected);
  const words = payload.type === "blank"
    ? [payload.expected, payload.typed]
    : [...diff.missing, ...diff.extra, ...diff.misplaced];

  return uniqueWords(words).filter((word) => isMeaningfulLookupWord(normalizeWord(word))).slice(0, 2);
}

function isMeaningfulLookupWord(word: string) {
  const skipWords = new Set([
    "i",
    "you",
    "he",
    "she",
    "it",
    "we",
    "they",
    "a",
    "an",
    "the",
    "to",
    "of",
    "in",
    "on",
    "at",
    "for",
    "with",
    "my",
    "your",
    "me",
    "is",
    "am",
    "are",
    "was",
    "were",
    "can",
    "do",
    "does",
    "did",
    "this",
    "that"
  ]);
  return word.length > 1 && !skipWords.has(word);
}

function formatDictionaryLine(word: string, lookup: any) {
  const glossary: Record<string, string> = {
    cantonese: "粤语；speak Cantonese 表示说粤语。",
    english: "英语、英文；English pronunciation 表示英语发音。",
    pronunciation: "发音；注意它是名词，动词是 pronounce。",
    rhythm: "节奏；英语节奏可以说 English rhythm。",
    language: "语言；clear and simple language 表示清楚简单的语言。",
    arcade: "游戏厅；at the arcade 表示在游戏厅。",
    round: "回合；win a round 表示赢一回合。",
    combo: "连招；practice combos 表示练连招。",
    console: "游戏主机；on a console 表示在主机上玩。",
    gameplay: "玩法、游戏体验；great gameplay 表示玩法很好。",
    sentences: "句子；simple sentences 表示简单句子。",
    shenzhen: "深圳；live in Shenzhen 表示住在深圳。",
    coffee: "咖啡；drink coffee 表示喝咖啡。",
    metro: "地铁；take the metro 表示坐地铁。",
    bug: "程序错误；fix a bug 表示修复 bug。",
    response: "响应、回复；API response 表示接口响应。"
  };
  const normalized = normalizeWord(word);
  const glossaryText = glossary[normalized];
  if (glossaryText) return `词义补充：${word} 表示“${glossaryText}”`;
  if (!lookup) return "";

  const partOfSpeech = translatePartOfSpeech(lookup.partOfSpeech);
  return `词义补充：${word} 是${partOfSpeech}，具体释义可点 DictionaryAPI 查看。`;
}

function translatePartOfSpeech(value: string) {
  const map: Record<string, string> = {
    noun: "名词",
    verb: "动词",
    adjective: "形容词",
    adverb: "副词",
    pronoun: "代词",
    preposition: "介词",
    conjunction: "连词",
    interjection: "感叹词"
  };
  return map[value] || "英文单词";
}

function formatWordList(words: string[]) {
  return uniqueWords(words).join(", ");
}

function buildPositionHint(word: string, expectedWords: string[]) {
  const expectedIndex = expectedWords.findIndex((item) => normalizeWord(item) === normalizeWord(word));
  const previous = expectedWords[expectedIndex - 1];
  const next = expectedWords[expectedIndex + 1];
  if (previous && next) return `${word} 应该放在 ${previous} 和 ${next} 中间`;
  if (previous) return `${word} 应该放在 ${previous} 后面`;
  if (next) return `${word} 应该放在 ${next} 前面`;
  return `${word} 的位置不对`;
}

function splitSentenceChunks(sentence: string) {
  const text = String(sentence || "").replace(/[.!?。！？]$/g, "");
  if (text.includes(" to ")) {
    const [first, ...rest] = text.split(" to ");
    return [first, `to ${rest.join(" to ")}`];
  }
  if (text.includes(" with ")) {
    const [first, ...rest] = text.split(" with ");
    return [first, `with ${rest.join(" with ")}`];
  }
  return [text];
}

function getReadableError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error || "");
  if (message.includes("Failed to fetch")) return "网络请求失败";
  return message || "未知错误";
}
