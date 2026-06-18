<script setup lang="ts">
import { computed, reactive, ref, watch } from "vue";
import ExerciseShell from "./ExerciseShell.vue";
import FeedbackPanel from "./FeedbackPanel.vue";
import WordChip from "./WordChip.vue";
import type { FeedbackState, MediaItem, SentenceExercise, TopicConfig } from "../types/practice";
import { buildSentenceFixLines, describeMainSentenceProblem, getSentenceDiff, runOnlineAnalysis } from "../services/analysis";
import { speak } from "../services/speech";
import { normalizeText, shuffle } from "../services/text";

interface ChosenWord {
  word: string;
  tokenId: string;
}

const props = defineProps<{
  exercise: SentenceExercise;
  media: MediaItem | null;
  topic: TopicConfig;
}>();

const emit = defineEmits<{ correct: [] }>();

const shuffledWords = ref<ChosenWord[]>([]);
const chosen = ref<ChosenWord[]>([]);
const draggingChosenIndex = ref<number | null>(null);
const draggingBankItem = ref<ChosenWord | null>(null);
const placeholderIndex = ref<number | null>(null);
const feedback = reactive<FeedbackState>({
  kind: "idle",
  lines: [],
  analysisLines: [],
  analysisLoading: false
});

const typed = computed(() => chosen.value.map((item) => item.word).join(" ").trim());
const hasActiveDrag = computed(() => draggingBankItem.value || draggingChosenIndex.value !== null);

watch(
  () => props.exercise,
  () => reset(),
  { immediate: true }
);

function reset() {
  shuffledWords.value = shuffle(
    props.exercise.words.map((word, index) => ({
      word,
      tokenId: `sentence-${index}-${word}`
    }))
  );
  chosen.value = [];
  feedback.kind = "idle";
  feedback.lines = ["尽量先自己说出来，再看答案。", `记忆点：${props.exercise.tip}`];
  feedback.analysisLines = [];
  feedback.analysisLoading = false;
}

function addWord(item: ChosenWord) {
  if (chosen.value.some((chosenItem) => chosenItem.tokenId === item.tokenId)) return;
  chosen.value = [...chosen.value, item];
  clearFeedbackIfReviewed();
}

function removeWord(index: number) {
  chosen.value = chosen.value.filter((_, itemIndex) => itemIndex !== index);
  clearFeedbackIfReviewed();
}

async function check() {
  const isCorrect = normalizeText(typed.value) === normalizeText(props.exercise.answer);

  if (isCorrect) {
    feedback.kind = "good";
    feedback.lines = [
      `很好：${props.exercise.answer}`,
      `句型：${props.exercise.pattern}`,
      `记忆点：${props.exercise.tip}`
    ];
    feedback.analysisLines = [];
    emit("correct");
  } else {
    feedback.kind = "bad";
    feedback.lines = diagnoseSentence(typed.value);
    feedback.analysisLoading = true;
    feedback.analysisLines = [];
    try {
      feedback.analysisLines = await runOnlineAnalysis({
        type: "sentence",
        typed: typed.value,
        expected: props.exercise.answer,
        attemptedSentence: typed.value,
        correctSentence: props.exercise.answer,
        cn: props.exercise.cn,
        pattern: props.exercise.pattern,
        tip: props.exercise.tip
      });
    } catch {
      feedback.analysisLines = ["联网分析暂时不可用：请稍后再试。", "本地错因仍然有效，可以先按上面的正确句型复读一遍。"];
    } finally {
      feedback.analysisLoading = false;
    }
  }

  speak(props.exercise.answer);
}

function diagnoseSentence(value: string) {
  const diff = getSentenceDiff(value, props.exercise.answer);
  const lines = [
    value ? `你的句子：${value}` : "你的句子：还没有输入。",
    `正确答案：${props.exercise.answer}`
  ];

  if (!value) {
    lines.push("错误点：造句题需要先点词块组成完整英文句子。");
  } else {
    lines.push(describeMainSentenceProblem(diff));
    lines.push(...buildSentenceFixLines(diff, props.exercise.answer));
  }

  lines.push(`句型：${props.exercise.pattern}`);
  lines.push(`记忆点：${props.exercise.tip}`);
  return lines;
}

function selectByIndex(index: number) {
  const item = shuffledWords.value[index - 1];
  if (!item || isUsed(item.tokenId)) return false;
  addWord(item);
  return true;
}

function isUsed(tokenId: string) {
  return chosen.value.some((item) => item.tokenId === tokenId);
}

function clearFeedbackIfReviewed() {
  if (feedback.kind === "idle") return;
  feedback.kind = "idle";
  feedback.lines = ["尽量先自己说出来，再看答案。", `记忆点：${props.exercise.tip}`];
  feedback.analysisLines = [];
  feedback.analysisLoading = false;
}

function startChosenDrag(index: number) {
  draggingChosenIndex.value = index;
  draggingBankItem.value = null;
}

function moveChosenTo(targetIndex: number) {
  if (draggingBankItem.value) {
    addWordAt(draggingBankItem.value, targetIndex);
    draggingBankItem.value = null;
    return;
  }

  if (draggingChosenIndex.value === null || draggingChosenIndex.value === targetIndex) return;
  const next = [...chosen.value];
  const [moved] = next.splice(draggingChosenIndex.value, 1);
  const normalizedTargetIndex =
    draggingChosenIndex.value < targetIndex ? targetIndex - 1 : targetIndex;
  next.splice(Math.max(0, Math.min(normalizedTargetIndex, next.length)), 0, moved);
  chosen.value = next;
  draggingChosenIndex.value = null;
  clearFeedbackIfReviewed();
}

function startBankDrag(item: ChosenWord, event: DragEvent) {
  if (isUsed(item.tokenId)) return;
  draggingBankItem.value = item;
  draggingChosenIndex.value = null;
  event.dataTransfer?.setData("application/json", JSON.stringify(item));
  event.dataTransfer?.setData("text/plain", item.word);
}

function addWordAt(item: ChosenWord, index = chosen.value.length) {
  if (chosen.value.some((chosenItem) => chosenItem.tokenId === item.tokenId)) return;
  const next = [...chosen.value];
  next.splice(Math.max(0, Math.min(index, next.length)), 0, item);
  chosen.value = next;
  clearFeedbackIfReviewed();
}

function dropToChosenBox(event: DragEvent) {
  event.preventDefault();
  const dropIndex = getDropIndex(event);

  if (draggingBankItem.value) {
    addWordAt(draggingBankItem.value, dropIndex);
    draggingBankItem.value = null;
    placeholderIndex.value = null;
    return;
  }

  if (draggingChosenIndex.value !== null) {
    moveChosenTo(dropIndex);
    placeholderIndex.value = null;
    return;
  }

  const json = event.dataTransfer?.getData("application/json");
  if (!json) return;

  try {
    addWordAt(JSON.parse(json), dropIndex);
  } catch {
    // Ignore malformed drag payloads from outside the app.
  } finally {
    placeholderIndex.value = null;
  }
}

function handleChosenDragOver(event: DragEvent) {
  event.preventDefault();
  if (!hasActiveDrag.value) return;
  placeholderIndex.value = getDropIndex(event);
}

function getDropIndex(event: DragEvent) {
  const box = event.currentTarget as HTMLElement;
  const chips = [...box.querySelectorAll<HTMLElement>(".sentence-answer-chip")];
  const target = event.target as HTMLElement;
  const targetChip = target.closest<HTMLElement>(".sentence-answer-chip");

  if (targetChip) {
    const targetIndex = chips.indexOf(targetChip);
    const rect = targetChip.getBoundingClientRect();
    return event.clientX > rect.left + rect.width / 2 ? targetIndex + 1 : targetIndex;
  }

  const sameRowChips = chips.filter((chip) => {
    const rect = chip.getBoundingClientRect();
    return event.clientY >= rect.top - 4 && event.clientY <= rect.bottom + 4;
  });

  const rowChips = sameRowChips.length ? sameRowChips : chips;
  const beforeChip = rowChips.find((chip) => {
    const rect = chip.getBoundingClientRect();
    return event.clientY < rect.bottom + 4 && event.clientX < rect.left + rect.width / 2;
  });

  return beforeChip ? chips.indexOf(beforeChip) : chips.length;
}

function clearDragState() {
  draggingChosenIndex.value = null;
  draggingBankItem.value = null;
  placeholderIndex.value = null;
}

defineExpose({ check, selectByIndex, reset });
</script>

<template>
  <ExerciseShell :media="media" :topic="topic">
    <div class="prompt-intro">
      <a
        v-if="media?.sourceUrl || media?.videoUrl"
        class="media-context media-context-link"
        :href="media.sourceUrl || media.videoUrl"
        target="_blank"
        rel="noopener"
      >
        {{ media?.shortTitle }}
      </a>
      <span v-else class="media-context">{{ media?.shortTitle || topic.label }}</span>
      <p class="question">翻译：{{ exercise.cn }}</p>
      <p class="prompt-description">{{ media?.caption }}</p>
      <div class="sentence-target">
        <span>{{ exercise.pattern }}</span>
      </div>
    </div>

    <div class="word-bank">
      <WordChip
        v-for="(item, itemIndex) in shuffledWords"
        :key="item.tokenId"
        :label="item.word"
        :shortcut="itemIndex + 1"
        :used="isUsed(item.tokenId)"
        draggable
        @click="addWord(item)"
        @dragstart="startBankDrag(item, $event)"
        @dragend="clearDragState"
      />
    </div>

    <div
      class="chosen-words"
      tabindex="0"
      aria-label="已选择单词"
      @dragover="handleChosenDragOver"
      @dragleave.self="placeholderIndex = null"
      @drop="dropToChosenBox"
    >
      <span
        v-if="placeholderIndex === 0"
        class="sentence-drop-placeholder"
        aria-hidden="true"
      ></span>
      <template v-for="(item, itemIndex) in chosen" :key="item.tokenId">
        <WordChip
          :label="item.word"
          class="sentence-answer-chip"
          draggable
          @click="removeWord(itemIndex)"
          @dragstart="startChosenDrag(itemIndex)"
          @dragend="clearDragState"
        />
        <span
          v-if="placeholderIndex === itemIndex + 1"
          class="sentence-drop-placeholder"
          aria-hidden="true"
        ></span>
      </template>
      <span v-if="!chosen.length" class="slot-placeholder">把词块放到这里</span>
    </div>

    <el-button class="check-button" type="primary" @click="check">检查造句</el-button>
    <FeedbackPanel :feedback="feedback" />
  </ExerciseShell>
</template>
