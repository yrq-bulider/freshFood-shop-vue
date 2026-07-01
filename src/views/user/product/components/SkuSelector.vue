<script setup>
import { computed } from 'vue'

const props = defineProps({
  skus: { type: Array, default: () => [] },
  // 期望: [{ id, spec, price, stock, image }]
})
const emit = defineEmits(['change'])

const selectedId = defineModel('modelValue')

const current = computed(() => props.skus.find(s => s.id === selectedId.value) ?? null)

const onSelect = (s) => {
  if (s.stock <= 0) return
  selectedId.value = s.id
  emit('change', s)
}
</script>

<template>
  <div class="sku-selector">
    <div
      v-for="s in skus"
      :key="s.id"
      class="sku-item"
      :class="{ active: s.id === selectedId, disabled: s.stock <= 0 }"
      @click="onSelect(s)"
    >
      <span class="spec">{{ s.spec }}</span>
      <span class="price">¥{{ s.price }}</span>
      <span v-if="s.stock <= 0" class="oos">缺货</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.sku-selector {
  display: flex; flex-wrap: wrap; gap: 8px;
}
.sku-item {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 13px;
  cursor: pointer;
  background: #fff;
  &.active {
    border-color: var(--color-primary);
    color: var(--color-primary);
    background: var(--color-primary-light);
  }
  &.disabled { opacity: 0.4; cursor: not-allowed; }
}
.price { color: var(--color-accent); font-size: 12px; }
.oos { font-size: 11px; color: var(--color-text-secondary); }
</style>
