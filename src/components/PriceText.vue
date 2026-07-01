<script setup>
import { computed } from 'vue'
import { yuan } from '@/utils/format'

const props = defineProps({
  value: { type: [String, Number], required: true },
  size: { type: String, default: 'md' },     // sm / md / lg
  color: { type: String, default: 'danger' }, // primary / danger
  symbol: { type: Boolean, default: true },
})

const text = computed(() => yuan(props.value))
const sizeMap = { sm: '12px', md: '14px', lg: '20px' }
const colorMap = {
  primary: 'var(--color-primary)',
  danger: 'var(--color-accent)',
  regular: 'var(--color-text-regular)',
}
</script>

<template>
  <span class="price-text" :class="`size-${size}`" :style="{ color: colorMap[color] }">
    <span v-if="symbol" class="symbol">¥</span>{{ text }}
  </span>
</template>

<style lang="scss" scoped>
.price-text { font-weight: 600; }
.size-sm { font-size: 12px; }
.size-md { font-size: 14px; }
.size-lg { font-size: 20px; }
.symbol { font-size: 0.8em; margin-right: 1px; }
</style>
