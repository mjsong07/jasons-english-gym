<script setup lang="ts">
import { computed } from "vue";
import type { FeedbackState } from "../types/practice";

const props = defineProps<{
  feedback: FeedbackState;
}>();

const analysisBody = computed(() =>
  props.feedback.analysisLines.filter((line) => line !== "联网分析（中文）：")
);
</script>

<template>
  <div class="feedback" :class="feedback.kind">
    <span v-for="line in feedback.lines" :key="line">{{ line }}</span>
    <span v-if="feedback.analysisLoading" class="online-analysis loading">
      正在联网分析，会用中文说明错因...
    </span>
    <template v-if="analysisBody.length">
      <span class="online-analysis-title">联网分析（中文）：</span>
      <span
        v-for="line in analysisBody"
        :key="line"
        class="online-analysis-line"
        :class="{
          'analysis-main': line.startsWith('重点问题：'),
          'analysis-fix': line.startsWith('怎么改：') || line.startsWith('建议分块：')
        }"
      >
        {{ line }}
      </span>
      <span class="analysis-sources">
        来源：
        <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>
        /
        <a href="https://dictionaryapi.dev" target="_blank" rel="noopener">DictionaryAPI</a>
      </span>
    </template>
  </div>
</template>
