<script setup lang="ts">
import { Link } from "@element-plus/icons-vue";
import type { MediaItem, TopicConfig } from "../types/practice";

defineProps<{
  media: MediaItem | null;
  topic: TopicConfig;
}>();
</script>

<template>
  <aside class="visual-column">
    <figure class="visual-frame">
      <img
        :src="media?.thumbnail || topic.image"
        :alt="media?.title || topic.label"
        :style="{ objectFit: media?.imageFit || topic.imageFit || 'contain' }"
      />
      <figcaption class="visual-caption">
        <strong class="media-title">{{ media?.shortTitle || topic.label }}</strong>
        <span>{{ media?.caption || topic.caption }}</span>
      </figcaption>
    </figure>

    <div class="media-actions" v-if="media?.sourceUrl || media?.videoUrl">
      <span>素材、图片和题目来自同一资料对象</span>
      <el-button
        class="media-link-button"
        :icon="Link"
        tag="a"
        :href="media.sourceUrl || media.videoUrl"
        target="_blank"
        rel="noopener"
        type="primary"
        size="small"
      >
        查看资料
      </el-button>
    </div>

    <div class="visual-tags">
      <el-tag
        v-for="tag in media?.tags?.length ? media.tags : topic.visualTags"
        :key="tag"
        effect="plain"
        round
      >
        {{ tag }}
      </el-tag>
    </div>

    <section class="source-panel">
      <h3>资料包</h3>
      <ul>
        <li v-for="item in topic.materials" :key="item">{{ item }}</li>
      </ul>
    </section>
  </aside>
</template>
