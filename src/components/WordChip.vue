<script setup lang="ts">
defineProps<{
  label: string;
  shortcut?: number;
  selected?: boolean;
  used?: boolean;
  state?: "correct" | "wrong" | "";
  draggable?: boolean;
}>();

defineEmits<{
  click: [];
  dragstart: [event: DragEvent];
  dragend: [event: DragEvent];
  dragover: [event: DragEvent];
  drop: [event: DragEvent];
}>();
</script>

<template>
  <button
    class="word-chip"
    :class="[state, { selected, used }]"
    type="button"
    :draggable="draggable"
    :aria-disabled="used"
    @click="$emit('click')"
    @dragstart="$emit('dragstart', $event)"
    @dragend="$emit('dragend', $event)"
    @dragover="$emit('dragover', $event)"
    @drop="$emit('drop', $event)"
  >
    <span v-if="shortcut" class="shortcut-badge">{{ shortcut }}</span>
    <span>{{ label }}</span>
  </button>
</template>
