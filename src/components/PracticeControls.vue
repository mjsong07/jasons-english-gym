<script setup lang="ts">
import type { ExerciseMode, TopicConfig } from "../types/practice";

defineProps<{
  mode: ExerciseMode;
  topic: string;
  topics: Record<string, TopicConfig>;
  topicOrder: string[];
}>();

const emit = defineEmits<{
  "update:mode": [mode: ExerciseMode];
  "update:topic": [topic: string];
}>();

const modeOptions = [
  { label: "看图选择", value: "picture" },
  { label: "填空练习", value: "blank" },
  { label: "造句训练", value: "sentence" }
];
</script>

<template>
  <section class="practice-controls" aria-label="练习设置">
    <el-segmented
      class="mode-tabs"
      :model-value="mode"
      :options="modeOptions"
      @update:model-value="emit('update:mode', $event as ExerciseMode)"
    />

    <aside class="lesson-list" aria-label="主题">
      <button
        v-for="topicKey in topicOrder"
        :key="topicKey"
        class="lesson-item"
        :class="{ active: topicKey === topic }"
        type="button"
        @click="emit('update:topic', topicKey)"
      >
        <span>{{ topics[topicKey].label }}</span>
        <small>{{ topics[topicKey].keywords }}</small>
      </button>
    </aside>
  </section>
</template>
