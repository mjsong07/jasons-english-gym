<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from "vue";
import {
  Microphone,
  Refresh,
  RefreshLeft,
  Right,
  Setting,
  SwitchButton
} from "@element-plus/icons-vue";
import BlankExercise from "./components/BlankExercise.vue";
import PictureExercise from "./components/PictureExercise.vue";
import PracticeControls from "./components/PracticeControls.vue";
import SentenceExercise from "./components/SentenceExercise.vue";
import { usePractice } from "./composables/usePractice";
import type { ExerciseMode } from "./types/practice";
import { speak } from "./services/speech";

const practice = usePractice();
const controlsDrawerOpen = ref(false);
const exerciseRef = ref<any>(null);
const isMobile = ref(window.matchMedia("(max-width: 600px)").matches);
const mediaQuery = window.matchMedia("(max-width: 600px)");

const currentComponent = computed(() => {
  if (practice.mode.value === "blank") return BlankExercise;
  if (practice.mode.value === "sentence") return SentenceExercise;
  return PictureExercise;
});

const encouragement = computed(() => {
  const done = practice.todayKeys.value.size;
  if (done >= 9) return "今日目标完成，收工前可以把错题再读一遍。";
  if (done >= 6) return "已经进入节奏了，再做 3 道就能完成今天目标。";
  if (done >= 3) return "热身完成，接下来换一个熟悉主题继续。";
  return "先完成 3 道看图选择题，热身一下。";
});

function handleMode(nextMode: ExerciseMode) {
  practice.setMode(nextMode);
  closeControlsDrawerIfMobile();
}

function handleTopic(nextTopic: string) {
  practice.setTopic(nextTopic);
  closeControlsDrawerIfMobile();
}

function handleSpeak() {
  speak(practice.exercise.value?.answer || "");
}

function handleOnlineRefresh() {
  void practice.loadOnlineTopic(practice.topic.value, true);
}

function handleCorrect() {
  practice.markAnswered();
}

function handleKeyboardShortcut(event: KeyboardEvent) {
  const key = event.key;
  const typingTarget = isTypingTarget(event.target as HTMLElement);

  if ((event.metaKey || event.ctrlKey) && key === "Enter") {
    event.preventDefault();
    practice.nextExercise();
    return;
  }

  if (event.altKey && key === "ArrowRight") {
    event.preventDefault();
    practice.nextExercise();
    return;
  }

  if (event.altKey && key === "ArrowLeft") {
    event.preventDefault();
    practice.previousExercise();
    return;
  }

  if (key === "Escape" && controlsDrawerOpen.value) {
    event.preventDefault();
    controlsDrawerOpen.value = false;
    return;
  }

  if (key === "Escape") {
    event.preventDefault();
    practice.resetExercise();
    return;
  }

  if (key === "Enter") {
    event.preventDefault();
    exerciseRef.value?.check?.();
    return;
  }

  if (/^[1-9]$/.test(key)) {
    const shouldUseShortcut =
      !typingTarget || practice.mode.value === "picture" || practice.mode.value === "blank";
    if (shouldUseShortcut && exerciseRef.value?.selectByIndex?.(Number(key))) {
      event.preventDefault();
    }
  }
}

function isTypingTarget(target: HTMLElement | null) {
  return Boolean(target?.matches?.("input, textarea, [contenteditable='true'], [contenteditable='']"));
}

function closeControlsDrawerIfMobile() {
  if (isMobile.value) controlsDrawerOpen.value = false;
}

function syncViewport() {
  isMobile.value = mediaQuery.matches;
  if (!isMobile.value) controlsDrawerOpen.value = false;
}

onMounted(() => {
  document.addEventListener("keydown", handleKeyboardShortcut);
  mediaQuery.addEventListener("change", syncViewport);
  void practice.loadOnlineTopic(practice.topic.value);
});

onUnmounted(() => {
  document.removeEventListener("keydown", handleKeyboardShortcut);
  mediaQuery.removeEventListener("change", syncViewport);
});
</script>

<template>
  <main class="app-shell">
    <section class="top-panel" aria-label="学习概览">
      <div class="today-card" aria-label="今日任务">
        <div class="today-topline">
          <span>今日目标</span>
          <strong>{{ practice.todayKeys.value.size }} / 9</strong>
        </div>
        <el-progress
          :percentage="practice.progressPercent.value"
          :show-text="false"
          :stroke-width="12"
          striped
        />
        <p id="encouragement">{{ encouragement }}</p>
      </div>

      <el-button
        class="drawer-toggle"
        :icon="Setting"
        type="primary"
        plain
        @click="controlsDrawerOpen = true"
      >
        <span>练习设置</span>
        <strong>{{ practice.drawerSummary.value }}</strong>
      </el-button>
    </section>

    <section class="practice-layout">
      <PracticeControls
        class="desktop-controls"
        :mode="practice.mode.value"
        :topic="practice.topic.value"
        :topics="practice.topics"
        :topic-order="practice.topicOrder"
        @update:mode="handleMode"
        @update:topic="handleTopic"
      />

      <section class="exercise-panel" aria-live="polite">
        <div class="exercise-header">
          <div>
            <p class="eyebrow">{{ practice.currentTopic.value.label }}</p>
            <h2>{{ practice.modeTitles[practice.mode.value] }}</h2>
            <p class="online-status">{{ practice.onlineStatus.value }}</p>
          </div>

          <div class="header-actions">
            <el-button
              :icon="Refresh"
              :loading="practice.getTopicOnlineState(practice.topic.value).loading"
              @click="handleOnlineRefresh"
            >
              联网换题
            </el-button>
            <el-button :icon="RefreshLeft" @click="practice.resetExercise">重做本题</el-button>
            <el-button :icon="Right" type="primary" @click="practice.nextExercise">下一题</el-button>
            <el-button :icon="Microphone" plain @click="handleSpeak">朗读</el-button>
          </div>
        </div>

        <article v-if="practice.isPreparingTopic.value" class="exercise-card exercise-loading-card">
          <aside class="visual-column">
            <div class="visual-frame loading-visual">
              <el-skeleton animated>
                <template #template>
                  <el-skeleton-item variant="image" class="loading-image" />
                  <div class="visual-caption">
                    <el-skeleton-item variant="h3" style="width: 56%" />
                    <el-skeleton-item variant="text" style="width: 88%" />
                  </div>
                </template>
              </el-skeleton>
            </div>
          </aside>
          <div class="prompt-card loading-prompt">
            <el-skeleton animated :rows="5" />
          </div>
        </article>

        <component
          v-else
          :is="currentComponent"
          :key="practice.answerKey.value"
          ref="exerciseRef"
          :exercise="practice.exercise.value"
          :media="practice.currentMedia.value"
          :topic="practice.currentTopic.value"
          @correct="handleCorrect"
        />
      </section>
    </section>

    <el-drawer
      v-model="controlsDrawerOpen"
      direction="btt"
      size="72%"
      class="controls-drawer"
      :with-header="false"
    >
      <div class="drawer-header">
        <strong>练习设置</strong>
        <el-button :icon="SwitchButton" text @click="controlsDrawerOpen = false">关闭</el-button>
      </div>
      <PracticeControls
        :mode="practice.mode.value"
        :topic="practice.topic.value"
        :topics="practice.topics"
        :topic-order="practice.topicOrder"
        @update:mode="handleMode"
        @update:topic="handleTopic"
      />
    </el-drawer>
  </main>
</template>
