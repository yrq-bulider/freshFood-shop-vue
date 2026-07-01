<script setup>
const model = defineModel({ type: Number, default: 0 })
const props = defineProps({
  size: { type: Number, default: 24 },
  readonly: { type: Boolean, default: false },
})
const stars = [1, 2, 3, 4, 5]
const onPick = (n) => { if (!props.readonly) model.value = n }
</script>

<template>
  <div class="rating-stars">
    <span
      v-for="n in stars"
      :key="n"
      class="star"
      :class="{ active: n <= model, readonly }"
      :style="{ fontSize: size + 'px' }"
      @click="onPick(n)"
    >★</span>
  </div>
</template>

<style lang="scss" scoped>
.rating-stars { display: inline-flex; gap: 4px; }
.star { color: #ddd; cursor: pointer; user-select: none; transition: color 0.15s; }
.star.active { color: #ff9500; }
.star.readonly { cursor: default; }
</style>
