<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import ExerciseShell from "./ExerciseShell.vue";
import FeedbackPanel from "./FeedbackPanel.vue";
import WordChip from "./WordChip.vue";
import type { BlankExercise, FeedbackState, MediaItem, TopicConfig } from "../types/practice";
import { runOnlineAnalysis } from "../services/analysis";
import { speak } from "../services/speech";
import {
  blankPlaceholder,
  fillBlankPlaceholder,
  getBlankSentenceWithAnswer,
  hasBlankPlaceholder,
  normalizeText
} from "../services/text";

const props = defineProps<{
  exercise: BlankExercise;
  media: MediaItem | null;
  topic: TopicConfig;
}>();

const emit = defineEmits<{ correct: [] }>();

const selected = ref("");
const draggedWord = ref("");
const feedback = reactive<FeedbackState>({
  kind: "idle",
  lines: [],
  analysisLines: [],
  analysisLoading: false
});

watch(
  () => props.exercise,
  () => reset(),
  { immediate: true }
);

function reset() {
  selected.value = "";
  feedback.kind = "idle";
  feedback.lines = ["选择一个词块放进空格。", `记忆点：${props.exercise.tip}`];
  feedback.analysisLines = [];
  feedback.analysisLoading = false;
}

function setAnswer(word: string) {
  selected.value = word;
  if (feedback.kind !== "idle") {
    feedback.kind = "idle";
    feedback.lines = ["选择一个词块放进空格。", `记忆点：${props.exercise.tip}`];
    feedback.analysisLines = [];
    feedback.analysisLoading = false;
  }
}

async function check() {
  const typed = selected.value.trim();
  const isCorrect = normalizeText(typed) === normalizeText(props.exercise.answer);
  const selectedBankItem = props.exercise.bank.find((item) => normalizeText(item.word) === normalizeText(typed));
  const correctBankItem = props.exercise.bank.find((item) => normalizeText(item.word) === normalizeText(props.exercise.answer));
  const correctSentence = getBlankSentenceWithAnswer(props.exercise.sentence, props.exercise.answer);

  if (isCorrect) {
    feedback.kind = "good";
    feedback.lines = [
      `答对了：${props.exercise.answer}`,
      `完整句子：${correctSentence}`,
      `为什么对：${correctBankItem?.explain || "这个词块符合当前句子的语义和搭配。"}`,
      `记忆点：${props.exercise.tip}`
    ];
    feedback.analysisLines = [];
    emit("correct");
  } else {
    feedback.kind = "bad";
    feedback.lines = [
      typed ? `你填了：${typed}` : "你还没有填答案。",
      `错误点：${selectedBankItem ? selectedBankItem.explain : "这个词不在当前语境里，先看翻译和词性。"}`,
      `正确答案：${props.exercise.answer}`,
      `为什么正确：${correctBankItem?.explain || "正确词块能让句子语义完整。"}`,
      `完整句子：${correctSentence}`,
      `记忆点：${props.exercise.tip}`
    ];
    feedback.analysisLoading = true;
    feedback.analysisLines = [];
    try {
      feedback.analysisLines = await runOnlineAnalysis({
        type: "blank",
        typed,
        expected: props.exercise.answer,
        attemptedSentence: getBlankSentenceWithAnswer(props.exercise.sentence, typed),
        correctSentence,
        cn: props.exercise.cn,
        tip: props.exercise.tip
      });
    } catch {
      feedback.analysisLines = ["联网分析暂时不可用：请稍后再试。", "本地错因仍然有效，可以先按上面的正确句型复读一遍。"];
    } finally {
      feedback.analysisLoading = false;
    }
  }

  speak(correctSentence);
}

function selectByIndex(index: number) {
  const item = props.exercise.bank[index - 1];
  if (!item) return false;
  setAnswer(item.word);
  return true;
}

function onDragStart(word: string, event: DragEvent) {
  draggedWord.value = word;
  event.dataTransfer?.setData("text/plain", word);
}

function onDrop(event: DragEvent) {
  event.preventDefault();
  const word = event.dataTransfer?.getData("text/plain") || draggedWord.value;
  if (word) setAnswer(word);
  draggedWord.value = "";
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
      <div class="blank-line">
        <template v-for="(part, partIndex) in exercise.sentence" :key="`${part}-${partIndex}`">
          <span
            v-if="hasBlankPlaceholder(part)"
            class="blank-slot blank-answer-slot"
            :class="{ 'has-answer': selected, 'is-empty': !selected }"
            tabindex="0"
            @dragover.prevent
            @drop="onDrop"
          >
            <WordChip v-if="selected" :label="fillBlankPlaceholder(part, selected)" selected @click="selected = ''" />
            <span v-else class="slot-placeholder blank-placeholder-line" aria-label="待填空"></span>
          </span>
          <span v-else>{{ part }}</span>
        </template>
      </div>
    </div>

    <div class="word-bank">
      <WordChip
        v-for="(item, itemIndex) in exercise.bank"
        :key="item.word"
        :label="item.word"
        :shortcut="itemIndex + 1"
        :selected="selected === item.word"
        :state="
          feedback.kind === 'idle'
            ? ''
            : normalizeText(item.word) === normalizeText(exercise.answer)
              ? 'correct'
              : selected && normalizeText(selected) === normalizeText(item.word)
                ? 'wrong'
                : ''
        "
        draggable
        @click="setAnswer(item.word)"
        @dragstart="onDragStart(item.word, $event)"
      />
    </div>

    <el-button class="check-button" type="primary" @click="check">检查答案</el-button>
    <FeedbackPanel :feedback="feedback" />
  </ExerciseShell>
</template>
