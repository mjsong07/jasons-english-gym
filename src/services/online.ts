import { onlineTopicSources, topics } from "../data/content";
import type { MediaItem } from "../types/practice";

interface SourceItem {
  title: string;
  shortTitle?: string;
  displayTitle?: string;
  tags?: string[];
  thumbnail?: string;
  sourceUrl?: string;
  quote?: string;
  quoteEnglish?: string;
  artist?: string;
  contentLabel?: string;
}

interface WikipediaPage {
  pageid?: number;
  title: string;
  extract?: string;
  fullurl?: string;
  thumbnail?: { source?: string };
  images?: Array<{ title: string }>;
  fallbackThumbnail?: string;
  fallbackImageTitle?: string;
  fallbackImageSourceUrl?: string;
  fallbackImageFit?: "contain" | "cover";
  missing?: boolean;
}

interface ImageInfo {
  title: string;
  url: string;
  descriptionUrl?: string;
  mime?: string;
  width?: number;
  height?: number;
}

export async function fetchOnlineTopicMedia(topicKey: string, force = false) {
  const sourceConfig = onlineTopicSources[topicKey];
  if (!sourceConfig) return [];

  const sourceItems = getSourceItems(sourceConfig);
  const shift = force ? Math.floor(Math.random() * sourceItems.length) : 0;
  const rotatedItems = rotateItems(sourceItems, shift);
  const wiki = sourceConfig.wiki || "en";
  const pages = await fetchWikipediaPages(
    rotatedItems.map((item) => item.title),
    wiki
  );
  const pagesWithImages = await hydrateMissingWikipediaImages(pages, topicKey, wiki);

  return pagesWithImages.map((page, index) =>
    mapWikipediaPageToMedia(page, topicKey, rotatedItems[index], index)
  );
}

export function buildSourceOnlyMedia(topicKey: string) {
  const sourceConfig = onlineTopicSources[topicKey];
  if (!sourceConfig) return [];
  return getSourceItems(sourceConfig).map((item, index) => ({
    id: `${topicKey}-source-${slugify(item.title)}-${index}`,
    title: item.title,
    shortTitle: item.shortTitle || cleanOnlineTitle(item.title),
    caption: `${item.title} 是当前主题的备用在线素材。联网失败时先用标题卡练习，稍后可以再换题。`,
    tags: buildOnlineTags(sourceConfig.tags || [], item.title),
    kind: "online",
    thumbnail: createOnlineCardImage(topicKey, item.shortTitle || item.title, index),
    sourceUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/\s+/g, "_"))}`,
    imageFit: "contain"
  })) as MediaItem[];
}

export function mergeMediaPool(primary: MediaItem[], fallback: MediaItem[]) {
  const hydratedPrimary = primary.map((item) => hydrateGeneratedImageFromFallback(item, fallback));
  const seen = new Set<string>();
  return [...hydratedPrimary, ...fallback].filter((item) => {
    const key = item.id || item.title || item.shortTitle;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function ensureUniqueMediaImages(items: MediaItem[], topicKey: string) {
  const seenImages = new Set<string>();
  return items.map((item, index) => {
    const imageKey = normalizeImageKey(item.thumbnail);
    if (!imageKey || !seenImages.has(imageKey)) {
      if (imageKey) seenImages.add(imageKey);
      return item;
    }
    return {
      ...item,
      thumbnail: createOnlineCardImage(topicKey, item.shortTitle || item.title, index)
    };
  });
}

export function getReadableError(error: unknown) {
  const message = error instanceof Error ? error.message : String(error || "");
  if (message.includes("Failed to fetch")) return "网络请求失败";
  if (message.includes("NetworkError")) return "网络请求失败";
  if (message.includes("在线素材不足")) return "在线素材不足";
  return message || "未知错误";
}

function getSourceItems(sourceConfig: any): SourceItem[] {
  if (Array.isArray(sourceConfig.items)) return sourceConfig.items;
  return (sourceConfig.titles || []).map((title: string) => ({ title }));
}

async function fetchWikipediaPages(titles: string[], wiki = "en") {
  const params = new URLSearchParams({
    action: "query",
    titles: titles.join("|"),
    redirects: "1",
    prop: "pageimages|extracts|info|images",
    inprop: "url",
    piprop: "thumbnail",
    pithumbsize: "900",
    imlimit: "max",
    exintro: "1",
    explaintext: "1",
    format: "json",
    origin: "*"
  });

  const response = await fetch(`https://${wiki}.wikipedia.org/w/api.php?${params}`);
  const text = await response.text();

  if (!response.ok || !text.trim().startsWith("{")) {
    throw new Error(text.trim().slice(0, 80) || `HTTP ${response.status}`);
  }

  const data = JSON.parse(text);
  const normalizedTitles = new Map<string, string>(
    (data.query?.normalized || []).map((item: { from: string; to: string }) => [item.from, item.to])
  );
  const redirectTitles = new Map<string, string>(
    (data.query?.redirects || []).map((item: { from: string; to: string }) => [item.from, item.to])
  );
  const pagesByTitle = new Map(
    (Object.values(data.query?.pages || {}) as WikipediaPage[]).map((page) => [
      normalizeTitleForLookup(page.title),
      page
    ])
  );

  return titles.map((title) => {
    const normalized = resolveWikipediaTitle(title, normalizedTitles, redirectTitles);
    return pagesByTitle.get(normalizeTitleForLookup(normalized)) || { title, missing: true };
  });
}

async function hydrateMissingWikipediaImages(pages: WikipediaPage[], topicKey: string, wiki = "en") {
  const pagesNeedingImages = pages.filter((page) => shouldHydrateWikipediaImages(page));
  if (pagesNeedingImages.length === 0) return pages;

  const candidateTitles = [
    ...new Set(
      pagesNeedingImages.flatMap((page) =>
        (page.images || [])
          .map((image) => image.title)
          .filter((title) => getWikipediaImageScore(title, topicKey) > 0)
      )
    )
  ];
  if (candidateTitles.length === 0) return pages;

  try {
    const imageInfoByTitle = await fetchWikipediaImageInfo(candidateTitles, wiki);
    return pages.map((page) => {
      if (!shouldHydrateWikipediaImages(page) || !page.images?.length) return page;

      const selectedImage = pickWikipediaImage(page.images, imageInfoByTitle, topicKey);
      if (!selectedImage) return page;

      return {
        ...page,
        fallbackThumbnail: selectedImage.url,
        fallbackImageTitle: selectedImage.title,
        fallbackImageSourceUrl: selectedImage.descriptionUrl,
        fallbackImageFit: getWikipediaImageFit(selectedImage.title)
      };
    });
  } catch (error) {
    console.warn("Wikipedia image lookup failed", error);
    return pages;
  }
}

async function fetchWikipediaImageInfo(fileTitles: string[], wiki = "en") {
  const chunks = chunkItems(fileTitles, 40);
  const entries: ImageInfo[] = [];

  for (const chunk of chunks) {
    const params = new URLSearchParams({
      action: "query",
      titles: chunk.join("|"),
      prop: "imageinfo",
      iiprop: "url|mime|size",
      iiurlwidth: "900",
      format: "json",
      origin: "*"
    });
    const response = await fetch(`https://${wiki}.wikipedia.org/w/api.php?${params}`);
    const text = await response.text();

    if (!response.ok || !text.trim().startsWith("{")) {
      throw new Error(text.trim().slice(0, 80) || `HTTP ${response.status}`);
    }

    const data = JSON.parse(text);
    const pages = Object.values(data?.query?.pages || {}) as Array<{
      title: string;
      imageinfo?: Array<{
        url: string;
        thumburl?: string;
        descriptionurl?: string;
        mime?: string;
        width?: number;
        height?: number;
        thumbwidth?: number;
        thumbheight?: number;
      }>;
    }>;
    entries.push(
      ...pages
        .map((page) => {
          const info = page.imageinfo?.[0];
          return {
            title: page.title,
            url: info?.thumburl || info?.url || "",
            descriptionUrl: info?.descriptionurl,
            mime: info?.mime,
            width: info?.thumbwidth || info?.width,
            height: info?.thumbheight || info?.height
          };
        })
        .filter((item) => item.url)
    );
  }

  return new Map(entries.map((item) => [normalizeTitleForLookup(item.title), item]));
}

function pickWikipediaImage(
  images: Array<{ title: string }>,
  imageInfoByTitle: Map<string, ImageInfo>,
  topicKey: string
) {
  return images
    .map((image) => {
      const info = imageInfoByTitle.get(normalizeTitleForLookup(image.title));
      if (!info) return null;
      return {
        ...info,
        score: getWikipediaImageScore(image.title, topicKey)
      };
    })
    .filter(Boolean)
    .sort((left, right) => right!.score - left!.score)[0];
}

function getWikipediaImageScore(title: string, topicKey: string) {
  const fileName = String(title || "").replace(/^File:/i, "").toLowerCase();
  if (!fileName || isWikipediaUtilityImage(fileName)) return 0;

  const gameTopic = topicKey === "arcade" || topicKey === "console";
  const gameMatches: Array<[string, number]> = [
    ["screenshot", 120],
    ["gameplay", 112],
    ["title screen", 108],
    ["characters", 96],
    ["character", 92],
    ["cover", 88],
    ["box", 84],
    ["poster", 78],
    ["flyer", 76],
    ["cabinet", 74],
    ["logo", 70],
    ["arcade", 64]
  ];
  const generalMatches: Array<[string, number]> = [
    ["cuisine", 96],
    ["food", 94],
    ["dish", 92],
    ["hotpot", 90],
    ["oyster", 88],
    ["tofu", 86],
    ["yingge", 85],
    ["tea", 84],
    ["screenshot", 90],
    ["poster", 84],
    ["bridge", 84],
    ["cover", 82],
    ["volume", 82],
    ["temple", 82],
    ["park", 80],
    ["tvb", 80],
    ["street", 78],
    ["logo", 78],
    ["album", 76],
    ["airport", 76],
    ["single", 74],
    ["station", 74],
    ["photo", 70],
    ["manga", 70],
    ["opera", 70],
    ["dance", 68],
    ["title", 66]
  ];
  const matches = gameTopic ? gameMatches : generalMatches;
  const matchedScore = matches.find(([keyword]) => fileName.includes(keyword))?.[1];

  if (matchedScore) return matchedScore;
  if (/\.(png|jpe?g|webp)$/i.test(fileName)) return gameTopic ? 42 : 36;
  return 0;
}

function mapWikipediaPageToMedia(page: WikipediaPage, topicKey: string, sourceItem: SourceItem = { title: "" }, index = 0) {
  const rawTitle = page.title || sourceItem.title || "Online source";
  const shortTitle = sourceItem.shortTitle || sourceItem.displayTitle || cleanOnlineTitle(rawTitle);
  const title = sourceItem.displayTitle || shortTitle;
  const sourceConfig = onlineTopicSources[topicKey];
  const summary = compactText(page.extract || `Online source about ${shortTitle}.`, 112);
  const pageThumbnail = page.thumbnail?.source || "";
  const wikipediaThumbnail = page.fallbackThumbnail || (isWeakWikipediaThumbnail(pageThumbnail) ? "" : pageThumbnail);

  return {
    id: `wiki-${page.pageid || slugify(title)}`,
    title,
    shortTitle,
    caption: summary,
    tags: buildOnlineTags([...(sourceConfig.tags || []), sourceItem.contentLabel || ""].filter(Boolean), shortTitle),
    imageFit: page.fallbackImageFit || "contain",
    kind: "online",
    thumbnail: wikipediaThumbnail || sourceItem.thumbnail || createOnlineCardImage(topicKey, shortTitle, index),
    sourceUrl: page.fullurl || sourceItem.sourceUrl || `https://en.wikipedia.org/wiki/${encodeURIComponent(rawTitle)}`,
    imageSourceUrl: page.fallbackImageSourceUrl || "",
    quote: sourceItem.quote || "",
    quoteEnglish: sourceItem.quoteEnglish || "",
    artist: sourceItem.artist || "",
    contentLabel: sourceItem.contentLabel || ""
  } as MediaItem;
}

function shouldHydrateWikipediaImages(page: WikipediaPage) {
  return Boolean(
    page.images?.length &&
      (!page.thumbnail?.source || isWeakWikipediaThumbnail(page.thumbnail.source))
  );
}

function isWeakWikipediaThumbnail(url: string) {
  const imageUrl = String(url || "").toLowerCase();
  return [
    "chinesedishlogo",
    "question_book",
    "symbol_category",
    "orthographic_projection",
    "flag_of_",
    "ambox",
    "disambig",
    "commons-logo",
    "wikiquote-logo",
    "wiktionary-logo",
    "wikisource-logo",
    "wikinews-logo",
    "wikivoyage-logo"
  ].some((keyword) => imageUrl.includes(keyword));
}

function isWikipediaUtilityImage(fileName: string) {
  const lower = fileName.toLowerCase();
  return [
    "ambox",
    "chinesedishlogo",
    "question book",
    "wikidata",
    "commons-logo",
    "wikiquote-logo",
    "wiktionary-logo",
    "wikisource-logo",
    "wikinews-logo",
    "wikivoyage-logo",
    "flag of",
    "orthographic projection",
    "global thinking",
    "edit-clear",
    "oojs",
    "padlock",
    "semi-protection",
    "symbol",
    "icon",
    "stub",
    "disambig",
    "replace this image",
    "no image"
  ].some((keyword) => lower.includes(keyword));
}

function getWikipediaImageFit(titleOrUrl: string) {
  const lower = titleOrUrl.toLowerCase();
  return lower.includes("logo") || lower.endsWith(".svg") ? "contain" : "contain";
}

function cleanOnlineTitle(title: string) {
  return String(title)
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function buildOnlineTags(baseTags: string[], title: string) {
  return [...new Set([title, ...baseTags])].slice(0, 4);
}

function createOnlineCardImage(topicKey: string, title: string, index: number) {
  const label = topics[topicKey]?.label || "Online source";
  const palette = [
    ["#087f7a", "#e7a72c"],
    ["#3467d6", "#e95b4d"],
    ["#198754", "#3467d6"],
    ["#c83f49", "#087f7a"]
  ][index % 4];
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="540" viewBox="0 0 900 540">
      <rect width="900" height="540" fill="#fffdfa"/>
      <rect x="56" y="56" width="788" height="428" rx="24" fill="${palette[0]}" opacity="0.12"/>
      <circle cx="738" cy="148" r="92" fill="${palette[1]}" opacity="0.24"/>
      <text x="84" y="150" font-family="Arial, sans-serif" font-size="34" font-weight="700" fill="${palette[0]}">${escapeSvgText(label)}</text>
      <text x="84" y="280" font-family="Arial, sans-serif" font-size="56" font-weight="800" fill="#1c2430">${escapeSvgText(compactText(title, 26))}</text>
      <text x="84" y="350" font-family="Arial, sans-serif" font-size="24" fill="#657186">Wikipedia / Wikimedia source</text>
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function rotateItems<T>(items: T[], shift: number) {
  if (items.length === 0) return [];
  const offset = shift % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

function chunkItems<T>(items: T[], size: number) {
  const chunks: T[][] = [];
  for (let index = 0; index < items.length; index += size) chunks.push(items.slice(index, index + size));
  return chunks;
}

function resolveWikipediaTitle(
  title: string,
  normalizedTitles: Map<string, string>,
  redirectTitles: Map<string, string>
) {
  let resolved = normalizedTitles.get(title) || title;
  resolved = redirectTitles.get(resolved) || resolved;
  return resolved;
}

function normalizeTitleForLookup(title: string) {
  return String(title || "").replace(/_/g, " ").trim().toLowerCase();
}

function normalizeImageKey(url: string) {
  return String(url || "").split("?")[0].toLowerCase();
}

function hydrateGeneratedImageFromFallback(item: MediaItem, fallback: MediaItem[]) {
  if (!isGeneratedOnlineCard(item.thumbnail)) return item;

  const matched = fallback.find((candidate) => {
    const candidateText = `${candidate.title} ${candidate.shortTitle}`.toLowerCase();
    const itemText = `${item.title} ${item.shortTitle}`.toLowerCase();
    return (
      candidate.thumbnail &&
      !isGeneratedOnlineCard(candidate.thumbnail) &&
      (candidateText.includes(item.shortTitle.toLowerCase()) ||
        itemText.includes(candidate.shortTitle.toLowerCase()))
    );
  });

  if (!matched) return item;
  return {
    ...item,
    thumbnail: matched.thumbnail,
    imageFit: matched.imageFit || item.imageFit || "contain"
  };
}

function isGeneratedOnlineCard(url: string) {
  return String(url || "").startsWith("data:image/svg+xml");
}

function slugify(value: string) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function escapeSvgText(value: string) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function compactText(value: string, maxLength: number) {
  const text = String(value || "");
  return text.length > maxLength ? `${text.slice(0, maxLength - 1)}…` : text;
}
