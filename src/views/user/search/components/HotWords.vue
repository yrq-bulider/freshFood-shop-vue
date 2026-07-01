<script setup>
defineProps({
  words: { type: Array, default: () => [] },
  // 期望: [{ word, count? }] 或 string[]
})
const emit = defineEmits(['select'])

const list = (w) => (typeof w === 'string' ? w : w.word)
</script>

<template>
  <div v-if="words.length" class="hot-words">
    <div
      v-for="(w, i) in words"
      :key="i"
      class="word"
      :class="{ top: i < 3 }"
      @click="emit('select', list(w))"
    >
      <span class="rank">{{ i + 1 }}</span>
      <span>{{ list(w) }}</span>
    </div>
  </div>
  <span v-else class="muted">暂无热搜</span>
</template>

<style lang="scss" scoped>
.hot-words { display: flex; flex-wrap: wrap; gap: 8px; }
.word {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 12px;
  background: #f7f7f7;
  border-radius: var(--radius-sm);
  font-size: 13px;
  cursor: pointer;
  &:hover { background: var(--color-primary-light); color: var(--color-primary); }
}
.rank {
  display: inline-block; width: 16px; text-align: center;
  color: var(--color-text-secondary); font-size: 12px;
}
.top { color: var(--color-accent); font-weight: 500; }
.top .rank { color: var(--color-accent); }
.muted { color: var(--color-text-secondary); font-size: 13px; }
</style>
