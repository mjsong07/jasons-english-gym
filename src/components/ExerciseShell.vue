<script setup lang="ts">
import MediaCard from "./MediaCard.vue";
import type { MediaItem, TopicConfig } from "../types/practice";

defineProps<{
  media: MediaItem | null;
  topic: TopicConfig;
}>();
</script>

<template>
  <article class="exercise-card">
    <MediaCard :media="media" :topic="topic" />
    <div class="prompt-card">
      <slot />
    </div>
  </article>
</template>
