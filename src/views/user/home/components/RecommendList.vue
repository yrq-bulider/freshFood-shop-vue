<script setup>
import ProductCard from '@/components/ProductCard.vue'
import EmptyState from '@/components/EmptyState.vue'

defineProps({
  products: { type: Array, default: () => [] },
})
</script>

<template>
  <div v-if="products.length" class="recommend-grid">
    <ProductCard v-for="p in products" :key="p.id" :product="p" />
  </div>
  <EmptyState v-else text="暂无推荐" />
</template>

<style lang="scss" scoped>
.recommend-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  @media (max-width: 1100px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: 640px)  { grid-template-columns: repeat(2, 1fr); }
  gap: 10px;
  padding: 4px 0 12px;
}
</style>