import { computed, reactive, ref } from "vue";
import {
  defaultTopic,
  localMediaPools,
  mediaPools,
  minOnlineItemsPerTopic,
  topicOrder,
  topics
} from "../data/content";
import type {
  ExerciseMode,
  MediaItem,
  OnlineTopicState,
  TopicConfig
} from "../types/practice";
import { resolveExerciseValue } from "../services/text";
import {
  buildSourceOnlyMedia,
  ensureUniqueMediaImages,
  fetchOnlineTopicMedia,
  getReadableError,
  mergeMediaPool
} from "../services/online";

const modeTitles: Record<ExerciseMode, string> = {
  picture: "看图选择正确英文",
  blank: "填空练习：补上关键词",
  sentence: "造句训练：把词组装成句子"
};

function getTodayStorageKey() {
  return `answeredKeys-${new Date().toISOString().slice(0, 10)}`;
}

function readStoredSet(key: string) {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem(key) || "[]"));
  } catch {
    return new Set<string>();
  }
}

export function usePractice() {
  const mode = ref<ExerciseMode>("picture");
  const topic = ref<string>(defaultTopic);
  const index = ref(0);
  const mediaVersion = ref(0);
  const answeredKeys = ref(readStoredSet("answeredKeys"));
  const todayKeys = ref(readStoredSet(getTodayStorageKey()));
  const onlineStates = reactive<Record<string, OnlineTopicState>>({});
  const mediaPickCache = new Map<string, MediaItem>();

  const currentTopic = computed<TopicConfig>(() => topics[topic.value]);
  const currentList = computed(() => currentTopic.value[mode.value] || []);
  const rawExercise = computed(() => currentList.value[index.value % currentList.value.length]);
  const currentQuestionOrdinal = computed(() => {
    const poolLength = mediaPools[currentTopic.value.mediaPool]?.length || currentList.value.length;
    const modeIndex = (["picture", "blank", "sentence"] as ExerciseMode[]).indexOf(mode.value);
    const modeOffset = Math.floor(poolLength / 3) * Math.max(modeIndex, 0);
    return index.value + modeOffset;
  });
  const currentMedia = computed(() => getExerciseMedia(rawExercise.value));
  const exercise = computed(() => resolveExerciseValue(rawExercise.value, currentMedia.value));
  const answerKey = computed(() => `${topic.value}-${mode.value}-${index.value}-${mediaVersion.value}`);
  const questionCount = computed(() => getCurrentModeQuestionCount());
  const progressPercent = computed(() => Math.min(100, Math.round((todayKeys.value.size / 9) * 100)));
  const drawerSummary = computed(() => `${currentTopic.value.label} · ${getShortModeTitle(mode.value)}`);
  const onlineStatus = computed(() => getOnlineStatus(topic.value));
  const isPreparingTopic = computed(() => {
    const topicState = getTopicOnlineState(topic.value);
    return topicState.loading && !topicState.loadedAt && !topicState.error;
  });

  function getTopicOnlineState(topicKey = topic.value) {
    if (!onlineStates[topicKey]) {
      onlineStates[topicKey] = {
        loading: false,
        loadedAt: null,
        count: 0,
        error: "",
        requestId: 0
      };
    }
    return onlineStates[topicKey];
  }

  function getOnlineStatus(topicKey = topic.value) {
    const topicState = getTopicOnlineState(topicKey);
    if (topicState.loading) return "题源：正在联网查询 Wikipedia / Wikimedia...";
    if (topicState.loadedAt) {
      return `题源：实时联网 ${topicState.count} 条，${formatClock(topicState.loadedAt)} 更新`;
    }
    if (topicState.error) {
      return `题源：联网失败，当前使用 ${topicState.count} 条备用题源。原因：${topicState.error}`;
    }
    return "题源：准备联网查询，离线时会使用本地备份。";
  }

  function getExerciseMedia(item = rawExercise.value) {
    const topicConfig = currentTopic.value;
    const poolName = Object.prototype.hasOwnProperty.call(item || {}, "mediaPool")
      ? item.mediaPool
      : topicConfig.mediaPool;
    if (!poolName) return null;

    const cacheKey = `${topic.value}-${mode.value}-${index.value}-${mediaVersion.value}-${poolName}`;
    if (!mediaPickCache.has(cacheKey)) {
      const pool = mediaPools[poolName] || [];
      const selected = pool.length ? pool[currentQuestionOrdinal.value % pool.length] : null;
      if (selected) mediaPickCache.set(cacheKey, selected);
    }
    return mediaPickCache.get(cacheKey) || null;
  }

  function getCurrentModeQuestionCount() {
    const poolLength = mediaPools[currentTopic.value.mediaPool]?.length || 0;
    return Math.max(currentList.value.length, Math.min(poolLength, minOnlineItemsPerTopic));
  }

  function setMode(nextMode: ExerciseMode) {
    mode.value = nextMode;
    index.value = 0;
    refreshMedia();
  }

  function setTopic(nextTopic: string) {
    topic.value = nextTopic;
    index.value = 0;
    refreshMedia();
    void loadOnlineTopic(nextTopic);
  }

  function refreshMedia() {
    mediaVersion.value += 1;
    mediaPickCache.clear();
  }

  function nextExercise() {
    index.value = (index.value + 1) % questionCount.value;
    refreshMedia();
  }

  function previousExercise() {
    index.value = (index.value - 1 + questionCount.value) % questionCount.value;
    refreshMedia();
  }

  function resetExercise() {
    refreshMedia();
  }

  function markAnswered() {
    const key = `${topic.value}-${mode.value}-${index.value}`;
    const allKeys = new Set(answeredKeys.value);
    const dayKeys = new Set(todayKeys.value);
    allKeys.add(key);
    dayKeys.add(key);
    answeredKeys.value = allKeys;
    todayKeys.value = dayKeys;
    localStorage.setItem("answeredKeys", JSON.stringify([...allKeys]));
    localStorage.setItem(getTodayStorageKey(), JSON.stringify([...dayKeys]));
  }

  async function loadOnlineTopic(topicKey = topic.value, force = false) {
    const topicConfig = topics[topicKey];
    if (!topicConfig) return;

    const topicState = getTopicOnlineState(topicKey);
    if (topicState.loading || (!force && topicState.loadedAt)) return;

    const requestId = Date.now();
    topicState.loading = true;
    topicState.error = "";
    topicState.requestId = requestId;

    try {
      const onlineItems = await fetchOnlineTopicMedia(topicKey, force);
      if (topicState.requestId !== requestId) return;
      if (onlineItems.length < 3) throw new Error("在线素材不足");

      const mergedItems = ensureUniqueMediaImages(
        mergeMediaPool(onlineItems, localMediaPools[topicConfig.mediaPool] || []),
        topicKey
      ).slice(0, minOnlineItemsPerTopic);
      mediaPools[topicConfig.mediaPool] = mergedItems;
      topicState.loading = false;
      topicState.loadedAt = new Date();
      topicState.count = mergedItems.length;
      topicState.error = "";
    } catch (error) {
      if (topicState.requestId !== requestId) return;
      const sourceOnlyItems = buildSourceOnlyMedia(topicKey);
      mediaPools[topicConfig.mediaPool] = ensureUniqueMediaImages(
        mergeMediaPool(sourceOnlyItems, localMediaPools[topicConfig.mediaPool] || []),
        topicKey
      ).slice(0, minOnlineItemsPerTopic);
      topicState.loading = false;
      topicState.loadedAt = null;
      topicState.count = mediaPools[topicConfig.mediaPool].length;
      topicState.error = getReadableError(error);
    } finally {
      mediaPickCache.clear();
      mediaVersion.value += 1;
    }
  }

  function formatClock(date: Date) {
    return date.toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  function getShortModeTitle(nextMode = mode.value) {
    return nextMode === "picture" ? "看图选择" : nextMode === "blank" ? "填空练习" : "造句训练";
  }

  return {
    mode,
    modeTitles,
    topic,
    topics,
    topicOrder,
    index,
    currentTopic,
    currentMedia,
    exercise,
    answerKey,
    questionCount,
    onlineStatus,
    isPreparingTopic,
    progressPercent,
    drawerSummary,
    todayKeys,
    getTopicOnlineState,
    setMode,
    setTopic,
    nextExercise,
    previousExercise,
    resetExercise,
    markAnswered,
    loadOnlineTopic
  };
}
