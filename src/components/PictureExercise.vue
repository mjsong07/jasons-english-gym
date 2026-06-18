<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import ExerciseShell from "./ExerciseShell.vue";
import FeedbackPanel from "./FeedbackPanel.vue";
import WordChip from "./WordChip.vue";
import type { FeedbackState, MediaItem, PictureExercise, TopicConfig } from "../types/practice";
import { speak } from "../services/speech";

const props = defineProps<{
  exercise: PictureExercise;
  media: MediaItem | null;
  topic: TopicConfig;
}>();

const emit = defineEmits<{ correct: [] }>();

const selected = ref("");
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
  feedback.lines = [`翻译：${props.exercise.cn}`, `记忆点：${props.exercise.tip}`];
  feedback.analysisLines = [];
  feedback.analysisLoading = false;
}

function selectAnswer(word: string) {
  selected.value = word;
  if (feedback.kind !== "idle") reset();
}

function check() {
  const selectedOption = props.exercise.options.find((option) => option.text === selected.value);
  const correctOption = props.exercise.options.find((option) => option.text === props.exercise.answer);
  const isCorrect = selected.value === props.exercise.answer;

  if (!selected.value) {
    feedback.kind = "bad";
    feedback.lines = [
      "你还没有选择答案。",
      "错误点：先根据图片和翻译，选择一个最自然的英文表达。",
      `正确答案：${props.exercise.answer}`,
      `记忆点：${props.exercise.tip}`
    ];
    return;
  }

  if (isCorrect) {
    feedback.kind = "good";
    feedback.lines = [
      `答对了：${props.exercise.answer}`,
      `为什么对：${correctOption?.explain || "这个表达和图片语境一致。"}`,
      `记忆点：${props.exercise.tip}`
    ];
    emit("correct");
  } else {
    feedback.kind = "bad";
    feedback.lines = [
      `你选了：${selected.value}`,
      `错误点：${selectedOption?.explain || "这个选项不适合当前图片和题目语境。"}`,
      `正确答案：${props.exercise.answer}`,
      `为什么正确：${correctOption?.explain || "正确选项和当前素材语义匹配。"}`,
      `记忆点：${props.exercise.tip}`
    ];
  }

  speak(props.exercise.answer);
}

function selectByIndex(index: number) {
  const option = props.exercise.options[index - 1];
  if (!option) return false;
  selectAnswer(option.text);
  return true;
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
      <p class="question">{{ exercise.question }}</p>
      <p class="prompt-description">{{ media?.caption }}</p>
    </div>

    <div class="answer-zone" :class="{ 'has-answer': selected, 'is-empty': !selected }">
      <WordChip v-if="selected" :label="selected" selected @click="selected = ''" />
      <span v-else class="slot-placeholder">选择答案</span>
    </div>

    <div class="word-bank option-bank">
      <WordChip
        v-for="(option, optionIndex) in exercise.options"
        :key="option.text"
        :label="option.text"
        :shortcut="optionIndex + 1"
        :selected="selected === option.text"
        :state="
          feedback.kind === 'idle'
            ? ''
            : option.text === exercise.answer
              ? 'correct'
              : selected === option.text
                ? 'wrong'
                : ''
        "
        @click="selectAnswer(option.text)"
      />
    </div>

    <el-button class="check-button" type="primary" @click="check">检查答案</el-button>
    <FeedbackPanel :feedback="feedback" />
  </ExerciseShell>
</template>
